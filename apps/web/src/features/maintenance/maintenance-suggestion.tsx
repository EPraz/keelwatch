import { useRef, useState } from 'react';
import { Toast } from '../../app/toast';
import { MaintenanceSuggestionPreview } from './maintenance-suggestion-preview';
import {
  useMaintenanceSuggestion,
  type SuggestedOrder,
} from './use-maintenance-suggestion';

export function MaintenanceSuggestion({
  vesselId,
  disabled,
  onUse,
}: {
  vesselId: string;
  disabled: boolean;
  onUse: (suggestion: SuggestedOrder) => void;
}) {
  const { available, suggestion, pending, problem, suggest, clear } =
    useMaintenanceSuggestion(vesselId);
  const [report, setReport] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [used, setUsed] = useState(false);
  const reportRef = useRef<HTMLTextAreaElement>(null);
  if (!available) return null;
  const submit = () => {
    if (pending) return;
    const text = report.trim();
    setUsed(false);
    setInvalid(text.length < 5);
    if (text.length < 5) reportRef.current?.focus();
    else void suggest(text);
  };
  return (
    <fieldset className="maintenance-suggestion" disabled={disabled}>
      <legend className="visually-hidden">Optional AI suggestion</legend>
      <div className="form-field">
        <label htmlFor="order-report">Describe the problem</label>
        <textarea
          id="order-report"
          ref={reportRef}
          value={report}
          maxLength={1000}
          aria-invalid={invalid}
          aria-describedby={
            invalid ? 'order-report-hint order-report-error' : 'order-report-hint'
          }
          onChange={(event) => {
            setReport(event.target.value);
            setInvalid(false);
          }}
        />
        <p id="order-report-hint" className="field-hint">
          Optional. Your text is sent to Anthropic, an AI provider, to suggest an order.
          Do not enter real or personal information.
        </p>
        {invalid ? <p id="order-report-error">Use 5–1000 characters.</p> : null}
      </div>
      <button
        type="button"
        className="button button--secondary"
        aria-busy={pending}
        // Not "disabled": that would drop keyboard focus while the suggestion is drafted.
        aria-disabled={pending}
        onClick={submit}
      >
        {pending ? 'Drafting suggestion…' : 'Suggest order'}
      </button>
      <p role="status" className="visually-hidden">
        {suggestion ? 'Suggestion ready. Review it below.' : ''}
      </p>
      {problem ? <Toast role="alert">{problem}</Toast> : null}
      {used ? (
        <Toast role="status">
          Suggestion added to the form. Check every field before you create the order.
        </Toast>
      ) : null}
      {suggestion ? (
        <MaintenanceSuggestionPreview
          suggestion={suggestion}
          onUse={() => {
            onUse(suggestion);
            clear();
            setUsed(true);
          }}
          onDiscard={() => {
            clear();
            reportRef.current?.focus();
          }}
        />
      ) : null}
    </fieldset>
  );
}
