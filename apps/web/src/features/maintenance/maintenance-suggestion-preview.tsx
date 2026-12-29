import { formattedDate } from '../../app/format-date';
import { maintenanceFieldLabels } from './maintenance-draft';
import { maintenanceLabel } from './maintenance-options';
import type { SuggestedOrder } from './use-maintenance-suggestion';

export function MaintenanceSuggestionPreview({
  suggestion,
  onUse,
  onDiscard,
}: {
  suggestion: SuggestedOrder;
  onUse: () => void;
  onDiscard: () => void;
}) {
  const values = {
    title: suggestion.title,
    category: maintenanceLabel(suggestion.category),
    priority: maintenanceLabel(suggestion.priority),
    targetDate: suggestion.targetDate
      ? formattedDate(suggestion.targetDate)
      : 'None stated; the date in the form will not change.',
  };
  return (
    <section
      className="maintenance-review"
      aria-labelledby="maintenance-suggestion-heading"
    >
      <h4 id="maintenance-suggestion-heading">Suggested order</h4>
      <p className="field-hint">
        AI can be wrong. Nothing is saved until you check the form and create the order.
      </p>
      <dl className="crew-records">
        {(Object.keys(values) as (keyof typeof values)[]).map((field) => (
          <div key={field}>
            <dt>{maintenanceFieldLabels[field]}</dt>
            <dd>{values[field]}</dd>
          </div>
        ))}
      </dl>
      <div className="assignment-history__actions">
        <button type="button" className="button button--secondary" onClick={onUse}>
          Use suggestion
        </button>
        <button type="button" className="button button--secondary" onClick={onDiscard}>
          Discard
        </button>
      </div>
    </section>
  );
}
