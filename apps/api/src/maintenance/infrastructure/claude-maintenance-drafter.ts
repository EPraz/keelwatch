import Anthropic from '@anthropic-ai/sdk';
import {
  MaintenanceDraftUnavailableError,
  type MaintenanceDrafter,
} from '../ports/maintenance-drafter';
import {
  MAINTENANCE_DRAFT_INSTRUCTIONS,
  MAINTENANCE_DRAFT_SCHEMA,
} from './maintenance-draft-request';

export class ClaudeMaintenanceDrafter implements MaintenanceDrafter {
  constructor(private readonly client: Anthropic) {}

  async draft(report: string): Promise<unknown> {
    const message = await this.request(report);
    if (message.stop_reason !== 'end_turn')
      throw new MaintenanceDraftUnavailableError(`stop_${message.stop_reason}`);
    const answer = message.content.findLast((block) => block.type === 'text');
    try {
      return JSON.parse(answer?.text ?? '') as unknown;
    } catch {
      throw new MaintenanceDraftUnavailableError('invalid_json');
    }
  }

  private async request(report: string) {
    try {
      return await this.client.messages.create({
        model: 'claude-haiku-5-5',
        // Thinking counts toward this limit, so it is larger than the short answer.
        max_tokens: 2048,
        system: MAINTENANCE_DRAFT_INSTRUCTIONS,
        messages: [{ role: 'user', content: report }],
        output_config: {
          effort: 'low',
          format: { type: 'json_schema', schema: MAINTENANCE_DRAFT_SCHEMA },
        },
      });
    } catch (error) {
      const status: unknown =
        error instanceof Anthropic.APIError ? error.status : undefined;
      throw new MaintenanceDraftUnavailableError(
        `provider_${typeof status === 'number' ? status : 'unreachable'}`,
      );
    }
  }
}
