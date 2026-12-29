import Anthropic from '@anthropic-ai/sdk';
import type { FactoryProvider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  MAINTENANCE_DRAFTER,
  MaintenanceDraftUnavailableError,
  type MaintenanceDrafter,
} from '../ports/maintenance-drafter';
import { ClaudeMaintenanceDrafter } from './claude-maintenance-drafter';

export const maintenanceDrafterProvider: FactoryProvider<MaintenanceDrafter> = {
  provide: MAINTENANCE_DRAFTER,
  inject: [ConfigService],
  useFactory: (config: ConfigService) =>
    config.get<boolean>('AI_SUGGESTIONS_ENABLED')
      ? new ClaudeMaintenanceDrafter(
          new Anthropic({
            apiKey: config.getOrThrow<string>('ANTHROPIC_API_KEY'),
            timeout: 15_000,
            // One allowed suggestion is one provider request; the person can try again.
            maxRetries: 0,
          }),
        )
      : {
          draft: () => Promise.reject(new MaintenanceDraftUnavailableError('disabled')),
        },
};
