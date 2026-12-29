import { useOutletContext } from 'react-router-dom';
import type { CurrentUser } from '../../access/current-user.types';
import type { VesselDetail } from './fleet.types';

export interface VesselWorkspaceContextValue {
  readonly user: CurrentUser;
  readonly vessel: VesselDetail;
  readonly refresh: () => void;
  /** Keeps a confirmed write visible even if the read after it fails. */
  readonly onSaved: (message: string) => void;
}

export function useVesselWorkspace(): VesselWorkspaceContextValue {
  return useOutletContext<VesselWorkspaceContextValue>();
}
