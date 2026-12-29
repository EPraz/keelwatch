import { useState, type FormEvent } from 'react';

export function FleetSearch({
  search,
  onApply,
}: {
  readonly search: string;
  readonly onApply: (search: string) => void;
}) {
  const [value, setValue] = useState(search);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onApply(value.trim());
  };
  return (
    <form
      className="compliance-queue-filters fleet-search"
      role="search"
      aria-label="Search the fleet"
      onSubmit={submit}
    >
      <div className="form-field">
        <label htmlFor="fleet-search">Search vessel</label>
        <input
          id="fleet-search"
          type="search"
          maxLength={80}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Name or registry number"
        />
      </div>
      <div className="fleet-search__actions">
        <button className="button button--primary" type="submit">
          Search
        </button>
        {search ? (
          <button
            className="button button--secondary"
            type="button"
            onClick={() => onApply('')}
          >
            Clear search
          </button>
        ) : null}
      </div>
    </form>
  );
}
