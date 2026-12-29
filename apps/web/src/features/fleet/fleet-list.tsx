import { Link } from 'react-router-dom';
import { formattedDate } from '../../app/format-date';
import { StatusPill } from '../../app/status-pill';
import { ComplianceStatusLabel } from '../compliance/compliance-status-label';
import type { ComplianceQueueItem } from '../compliance/compliance.types';
import type { Vessel } from './fleet.types';

export interface VesselComplianceLookup {
  readonly status: 'loading' | 'success' | 'error';
  readonly items: ReadonlyMap<string, ComplianceQueueItem>;
}

function certificateCells(vessel: Vessel, compliance: VesselComplianceLookup) {
  if (vessel.status === 'ARCHIVED') return { status: 'Not checked', expiry: '—' };
  const item = compliance.items.get(vessel.id);
  if (item)
    return {
      status: <ComplianceStatusLabel status={item.status} />,
      expiry: item.nextExpiryOn ? formattedDate(item.nextExpiryOn) : 'No certificate',
    };
  return compliance.status === 'loading'
    ? { status: 'Checking…', expiry: '…' }
    : { status: 'Unavailable', expiry: '—' };
}

export function FleetList({
  vessels,
  compliance,
}: {
  readonly vessels: readonly Vessel[];
  readonly compliance: VesselComplianceLookup;
}) {
  const rows = vessels.map((vessel) => ({
    vessel,
    certificates: certificateCells(vessel, compliance),
  }));
  return (
    <div className="fleet-register">
      <div className="fleet-table-wrap">
        <table className="fleet-table">
          <caption className="visually-hidden">Registered synthetic vessels</caption>
          <thead>
            <tr>
              <th scope="col">Vessel</th>
              <th scope="col">Registry number</th>
              <th scope="col">Status</th>
              <th scope="col">Certificates</th>
              <th scope="col">Next expiry</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ vessel, certificates }) => (
              <tr key={vessel.id}>
                <th scope="row">
                  <Link className="vessel-link" to={`/app/vessels/${vessel.id}`}>
                    {vessel.name}
                  </Link>
                </th>
                <td className="registry-number">{vessel.registryNumber}</td>
                <td>
                  <StatusPill status={vessel.status} />
                </td>
                <td>{certificates.status}</td>
                <td>{certificates.expiry}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="fleet-cards" aria-label="Registered synthetic vessels">
        {rows.map(({ vessel, certificates }) => (
          <li key={vessel.id}>
            <div>
              <p className="eyebrow">{vessel.registryNumber}</p>
              <h3>
                <Link className="vessel-link" to={`/app/vessels/${vessel.id}`}>
                  {vessel.name}
                </Link>
              </h3>
            </div>
            <dl>
              <div>
                <dt>Certificates</dt>
                <dd>{certificates.status}</dd>
              </div>
              <div>
                <dt>Next expiry</dt>
                <dd>{certificates.expiry}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  <StatusPill status={vessel.status} />
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
