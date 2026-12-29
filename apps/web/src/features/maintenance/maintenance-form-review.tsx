import { MaintenanceConflictReview } from './maintenance-conflict-review';
import { MaintenanceCreationRecovery } from './maintenance-creation-recovery';
import { MaintenanceFailure } from './maintenance-failure';
import type { MaintenanceOrder } from './maintenance.types';
import type { useMaintenanceForm } from './use-maintenance-form';

export function MaintenanceFormReview({
  vesselId,
  form,
  selectedAssignee,
}: {
  vesselId: string;
  form: ReturnType<typeof useMaintenanceForm>;
  selectedAssignee: MaintenanceOrder['assignee'];
}) {
  return (
    <>
      {form.reviewLoading ? (
        <p role="status">Loading current order; your draft is retained…</p>
      ) : null}
      {form.reviewError ? (
        <MaintenanceFailure
          error={form.reviewError}
          onRetry={() => void form.reviewCurrent()}
        />
      ) : null}
      {form.baseline && form.currentOrder ? (
        <MaintenanceConflictReview
          baseline={form.baseline}
          current={form.currentOrder}
          draft={form.draft}
          selectedAssignee={selectedAssignee}
          onUseCurrent={form.useCurrent}
          onAccept={form.acceptReview}
        />
      ) : null}
      {!form.baseline && form.creationCheck ? (
        <MaintenanceCreationRecovery
          vesselId={vesselId}
          page={form.creationCheck}
          pending={form.reviewLoading}
          onPage={(page) => void form.reviewCurrent(page)}
          onAccept={form.acceptCreationRetry}
        />
      ) : null}
    </>
  );
}
