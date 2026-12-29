import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiBearerAuth, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { NotADemoWrite } from '../../access/http/not-a-demo-write.decorator';
import { RequirePermissions } from '../../access/http/require-permissions.decorator';
import { CorrelationId } from '../../common/http/correlation-id.decorator';
import { MaintenanceSuggestionService } from '../application/maintenance-suggestion.service';
import {
  MaintenanceSuggestionAvailabilityDto,
  MaintenanceSuggestionResultDto,
  SuggestMaintenanceDto,
} from './maintenance-suggestion.dto';
import { MaintenanceSuggestionGuard } from './maintenance-suggestion.guard';

@ApiTags('Maintenance')
@ApiBearerAuth()
@Controller({
  path: 'vessels/:vesselId/maintenance-orders/suggestions',
  version: '1',
})
export class MaintenanceSuggestionController {
  constructor(
    private readonly suggestions: MaintenanceSuggestionService,
    private readonly config: ConfigService,
  ) {}

  /** Lets the form offer suggestions only while the server has them switched on. */
  @Get()
  @RequirePermissions('maintenance:read', 'maintenance:write', 'fleet:read')
  @ApiOkResponse({ type: MaintenanceSuggestionAvailabilityDto })
  availability() {
    return { enabled: this.config.getOrThrow<boolean>('AI_SUGGESTIONS_ENABLED') };
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  @RequirePermissions('maintenance:read', 'maintenance:write', 'fleet:read')
  @NotADemoWrite()
  @UseGuards(MaintenanceSuggestionGuard)
  @ApiOkResponse({ type: MaintenanceSuggestionResultDto })
  suggest(
    @Param('vesselId', new ParseUUIDPipe()) vesselId: string,
    @Body() body: SuggestMaintenanceDto,
    @CorrelationId() correlationId: string,
  ) {
    return this.suggestions.suggest(vesselId, body.report, correlationId);
  }
}
