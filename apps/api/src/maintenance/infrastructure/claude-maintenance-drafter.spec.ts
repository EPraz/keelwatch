import Anthropic from '@anthropic-ai/sdk';
import { describe, expect, it, vi } from 'vitest';
import { ClaudeMaintenanceDrafter } from './claude-maintenance-drafter';

const answer = {
  suggestion: {
    title: 'Repair leaking deck pump',
    category: 'CORRECTIVE',
    priority: 'NORMAL',
    targetDate: null,
  },
};

function reply(content: object[], stopReason = 'end_turn') {
  return Response.json({
    id: 'msg_synthetic',
    type: 'message',
    role: 'assistant',
    model: 'claude-haiku-5-5',
    content,
    stop_reason: stopReason,
    stop_sequence: null,
    usage: { input_tokens: 10, output_tokens: 10 },
  });
}
const text = (value: string) => ({ type: 'text', text: value, citations: null });

function setup(respond: () => Promise<Response>) {
  const fetch = vi.fn<typeof globalThis.fetch>(respond);
  const client = new Anthropic({
    apiKey: 'synthetic-test-key',
    baseURL: 'https://provider.example.test',
    maxRetries: 0,
    fetch,
  });
  return { fetch, drafter: new ClaudeMaintenanceDrafter(client) };
}

describe('ClaudeMaintenanceDrafter', () => {
  it('sends the report as user text and reads the answer after a thinking block', async () => {
    const { drafter, fetch } = setup(() =>
      Promise.resolve(
        reply([
          { type: 'thinking', thinking: '', signature: 'synthetic' },
          text(JSON.stringify(answer)),
        ]),
      ),
    );
    await expect(drafter.draft('The deck pump leaks.')).resolves.toEqual(answer);
    const body = JSON.parse(fetch.mock.calls[0]?.[1]?.body as string) as {
      system: string;
    };
    expect(body).toMatchObject({
      model: 'claude-haiku-5-5',
      messages: [{ role: 'user', content: 'The deck pump leaks.' }],
      output_config: { effort: 'low', format: { type: 'json_schema' } },
    });
    expect(body.system).not.toContain('deck pump');
  });

  it.each(['refusal', 'max_tokens', 'schema_enforcement_failed'])(
    'discards an answer that stopped with %s',
    async (stopReason) => {
      const { drafter } = setup(() =>
        Promise.resolve(reply([text(JSON.stringify(answer))], stopReason)),
      );
      await expect(drafter.draft('The deck pump leaks.')).rejects.toMatchObject({
        reason: `stop_${stopReason}`,
      });
    },
  );

  it.each([[[]], [[text('not JSON')]]])('rejects unreadable content', async (content) => {
    const { drafter } = setup(() => Promise.resolve(reply(content)));
    await expect(drafter.draft('The deck pump leaks.')).rejects.toMatchObject({
      reason: 'invalid_json',
    });
  });

  it.each([400, 401, 429, 500])('makes one attempt after HTTP %s', async (status) => {
    const { drafter, fetch } = setup(() =>
      Promise.resolve(
        Response.json({ type: 'error', error: { message: 'secret detail' } }, { status }),
      ),
    );
    await expect(drafter.draft('The deck pump leaks.')).rejects.toMatchObject({
      reason: `provider_${status}`,
    });
    expect(fetch).toHaveBeenCalledOnce();
  });

  it('reports a connection failure without its details', async () => {
    const { drafter } = setup(() => Promise.reject(new Error('secret detail')));
    const failure = drafter.draft('The deck pump leaks.');
    await expect(failure).rejects.toMatchObject({ reason: 'provider_unreachable' });
    await expect(failure).rejects.not.toThrow('secret detail');
  });
});
