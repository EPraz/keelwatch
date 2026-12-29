export const MAINTENANCE_DRAFTER = Symbol('MAINTENANCE_DRAFTER');

/** Returns unverified provider output. Callers must validate it before use. */
export interface MaintenanceDrafter {
  draft(report: string): Promise<unknown>;
}

/** The reason is a short code for logs. It never contains provider or report text. */
export class MaintenanceDraftUnavailableError extends Error {
  constructor(readonly reason: string) {
    super('The maintenance draft provider returned no usable answer.');
    this.name = MaintenanceDraftUnavailableError.name;
  }
}
