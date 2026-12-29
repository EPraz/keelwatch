import { Module } from '@nestjs/common';
import { AuditModule } from '../audit/audit.module';
import { FleetModule } from '../fleet/fleet.module';
import { AccessModule } from '../access/access.module';
import { MaintenanceService } from './application/maintenance.service';
import { MaintenanceController } from './http/maintenance.controller';
import { MaintenanceSuggestionService } from './application/maintenance-suggestion.service';
import { MaintenanceSuggestionController } from './http/maintenance-suggestion.controller';
import { MaintenanceSuggestionGuard } from './http/maintenance-suggestion.guard';
import { maintenanceDrafterProvider } from './infrastructure/maintenance-drafter.provider';
import { PrismaMaintenanceEditor } from './infrastructure/prisma-maintenance-editor';
import { PrismaMaintenanceLifecycle } from './infrastructure/prisma-maintenance-lifecycle';
import { MaintenanceHistoryService } from './application/maintenance-history.service';

@Module({
  imports: [AuditModule, FleetModule, AccessModule],
  // First, so GET suggestions is not read as an order id by the other controller.
  controllers: [MaintenanceSuggestionController, MaintenanceController],
  providers: [
    MaintenanceService,
    PrismaMaintenanceEditor,
    PrismaMaintenanceLifecycle,
    MaintenanceHistoryService,
    MaintenanceSuggestionService,
    MaintenanceSuggestionGuard,
    maintenanceDrafterProvider,
  ],
})
export class MaintenanceModule {}
