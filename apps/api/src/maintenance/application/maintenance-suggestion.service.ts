import { HttpStatus, Inject, Injectable, Logger } from '@nestjs/common';
import { z } from 'zod';
import { ApiException } from '../../common/http/api-exception';
import { FleetService } from '../../fleet/application/fleet.service';
import {
  MAINTENANCE_DRAFTER,
  MaintenanceDraftUnavailableError,
  type MaintenanceDrafter,
} from '../ports/maintenance-drafter';
import { requireActiveVessel } from './maintenance-values';

const draftSchema = z.strictObject({
  suggestion: z
    .strictObject({
      title: z.string().trim().min(2).max(120),
      category: z.enum(['PREVENTIVE', 'CORRECTIVE', 'INSPECTION']),
      priority: z.enum(['LOW', 'NORMAL', 'HIGH']),
      targetDate: z.iso.date().nullable(),
    })
    .nullable(),
});

@Injectable()
export class MaintenanceSuggestionService {
  private readonly logger = new Logger(MaintenanceSuggestionService.name);

  constructor(
    private readonly fleet: FleetService,
    @Inject(MAINTENANCE_DRAFTER) private readonly drafter: MaintenanceDrafter,
  ) {}

  async suggest(vesselId: string, report: string, correlationId: string) {
    requireActiveVessel(await this.fleet.findRecordById(vesselId));
    const { suggestion } = await this.validDraft(report, correlationId);
    if (!suggestion?.targetDate) return { suggestion };
    // The model must not complete a date, so the report has to state its year.
    const statesYear = report.includes(suggestion.targetDate.slice(0, 4));
    return {
      suggestion: {
        ...suggestion,
        targetDate: statesYear ? suggestion.targetDate : null,
      },
    };
  }

  private async validDraft(report: string, correlationId: string) {
    try {
      const draft = draftSchema.safeParse(await this.drafter.draft(report));
      if (draft.success) return draft.data;
      throw new MaintenanceDraftUnavailableError('invalid_output');
    } catch (error) {
      if (!(error instanceof MaintenanceDraftUnavailableError)) throw error;
      this.logger.warn(
        JSON.stringify({
          message: 'Maintenance suggestion unavailable',
          correlationId,
          reason: error.reason,
        }),
      );
      throw new ApiException(
        HttpStatus.SERVICE_UNAVAILABLE,
        'MAINTENANCE_SUGGESTION_UNAVAILABLE',
        'A suggestion is not available now. Complete the form yourself.',
      );
    }
  }
}
