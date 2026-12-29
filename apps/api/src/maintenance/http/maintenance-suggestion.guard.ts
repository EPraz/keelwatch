import { CanActivate, ExecutionContext, HttpStatus, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Response } from 'express';
import { ApiException } from '../../common/http/api-exception';
import { UsageBudget } from '../../common/usage-budget';

/** Runs after the global access guards, so denied accounts never use the budget. */
@Injectable()
export class MaintenanceSuggestionGuard implements CanActivate {
  private readonly enabled: boolean;
  private readonly budget: UsageBudget;

  constructor(config: ConfigService) {
    this.enabled = config.getOrThrow<boolean>('AI_SUGGESTIONS_ENABLED');
    this.budget = new UsageBudget(
      config.getOrThrow<number>('AI_SUGGESTION_LIMIT'),
      config.getOrThrow<number>('AI_SUGGESTION_WINDOW_SECONDS'),
    );
  }

  canActivate(context: ExecutionContext): boolean {
    if (!this.enabled)
      throw new ApiException(
        HttpStatus.SERVICE_UNAVAILABLE,
        'MAINTENANCE_SUGGESTIONS_DISABLED',
        'Suggestions are turned off. Complete the form yourself.',
      );
    const seconds = this.budget.take();
    if (seconds !== null) {
      context.switchToHttp().getResponse<Response>().setHeader('Retry-After', seconds);
      throw new ApiException(
        HttpStatus.TOO_MANY_REQUESTS,
        'MAINTENANCE_SUGGESTION_LIMITED',
        `Suggestions are busy. Try again in ${seconds} seconds or complete the form yourself.`,
      );
    }
    return true;
  }
}
