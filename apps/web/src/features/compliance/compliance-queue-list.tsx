import { formattedDate, withReadableDates } from '../../app/format-date';
import { Link } from 'react-router-dom';
import { ComplianceStatusLabel } from './compliance-status-label';
import type { ComplianceQueueItem } from './compliance.types';

function expiryLabel(item: ComplianceQueueItem): string {
  return item.nextExpiryOn ? formattedDate(item.nextExpiryOn) : 'No certificate';
}

export function ComplianceQueueList({
  items,
}: {
  readonly items: readonly ComplianceQueueItem[];
}) {
  return (
    <div className="compliance-queue-register">
      <div className="compliance-queue-table-wrap">
        <table className="compliance-queue-table">
          <thead>
            <tr>
              <th scope="col">Vessel</th>
              <th scope="col">Status</th>
              <th scope="col">Evidence</th>
              <th scope="col">Next expiry</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.vessel.id}>
                <th scope="row">
                  <Link
                    className="vessel-link"
                    to={`/app/vessels/${item.vessel.id}/certificates`}
                  >
                    {item.vessel.name}
                  </Link>
                  <span className="queue-registry">{item.vessel.registryNumber}</span>
                </th>
                <td>
                  <ComplianceStatusLabel status={item.status} />
                </td>
                <td>{withReadableDates(item.reason)}</td>
                <td>{expiryLabel(item)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="compliance-queue-cards">
        {items.map((item) => (
          <li key={item.vessel.id} data-status={item.status}>
            <div className="compliance-queue-card__heading">
              <div>
                <Link
                  className="vessel-link"
                  to={`/app/vessels/${item.vessel.id}/certificates`}
                >
                  {item.vessel.name}
                </Link>
                <span className="queue-registry">{item.vessel.registryNumber}</span>
              </div>
              <ComplianceStatusLabel status={item.status} />
            </div>
            <p>{withReadableDates(item.reason)}</p>
            <p className="compliance-queue-card__expiry">{expiryLabel(item)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
