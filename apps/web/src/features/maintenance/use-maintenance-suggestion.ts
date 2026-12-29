import { useEffect, useRef, useState } from 'react';
import { useAuthSession } from '../../auth/auth-context';
import {
  MaintenanceApiError,
  maintenancePath,
  suggestMaintenance,
} from './maintenance.api';
import type {
  MaintenanceSuggestionAvailability,
  MaintenanceSuggestionResult,
} from './maintenance.types';
import { useMaintenanceRead } from './use-maintenance-read';

export type SuggestedOrder = NonNullable<MaintenanceSuggestionResult['suggestion']>;

export function useMaintenanceSuggestion(vesselId: string) {
  const session = useAuthSession();
  const availability = useMaintenanceRead<MaintenanceSuggestionAvailability>(
    `${maintenancePath(vesselId)}/suggestions`,
  );
  const [suggestion, setSuggestion] = useState<SuggestedOrder>();
  const [pending, setPending] = useState(false);
  const [problem, setProblem] = useState<string>();
  const request = useRef<AbortController | null>(null);
  useEffect(
    () => () => {
      request.current?.abort();
      request.current = null;
      setPending(false);
    },
    [session, vesselId],
  );
  async function suggest(report: string) {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setProblem(undefined);
    setSuggestion(undefined);
    try {
      const token = await session.getAccessToken();
      if (controller.signal.aborted) return;
      if (!token)
        throw new MaintenanceApiError(401, 'SESSION_ENDED', 'Sign in again to continue.');
      const result = await suggestMaintenance(token, vesselId, report, controller.signal);
      if (controller.signal.aborted) return;
      if (result.suggestion) setSuggestion(result.suggestion);
      else
        setProblem(
          'No maintenance work found in this text. Say what needs attention, or complete the form yourself.',
        );
    } catch (failure) {
      if (!controller.signal.aborted)
        setProblem(
          failure instanceof MaintenanceApiError
            ? failure.message
            : 'Suggestions could not be reached. Complete the form yourself.',
        );
    } finally {
      if (!controller.signal.aborted) {
        request.current = null;
        setPending(false);
      }
    }
  }
  return {
    available: availability.status === 'success' && availability.data.enabled === true,
    suggestion,
    pending,
    problem,
    suggest,
    clear: () => setSuggestion(undefined),
  };
}
