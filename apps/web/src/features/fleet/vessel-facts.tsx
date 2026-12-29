import { formattedDateTime } from '../../app/format-date';
import { StatusPill } from '../../app/status-pill';
import type { VesselDetail } from './fleet.types';

export function VesselFacts({ vessel }: { readonly vessel: VesselDetail }) {
  return (
    <section className="vessel-facts" aria-labelledby="vessel-facts-heading">
      <p className="eyebrow">Current record</p>
      <h2 id="vessel-facts-heading">Vessel details</h2>
      <dl>
        <div>
          <dt>Registry number</dt>
          <dd className="registry-number">{vessel.registryNumber}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            <StatusPill status={vessel.status} />
          </dd>
        </div>
        <div>
          <dt>Registered</dt>
          <dd>{formattedDateTime(vessel.createdAt)}</dd>
        </div>
        <div>
          <dt>Last updated</dt>
          <dd>{formattedDateTime(vessel.updatedAt)}</dd>
        </div>
      </dl>
    </section>
  );
}
