type Tone = 'positive' | 'active' | 'warning' | 'neutral';

const TONES: Readonly<Record<string, Tone>> = {
  ACTIVE: 'positive',
  CURRENT: 'positive',
  OPEN: 'active',
  PLANNED: 'active',
  IN_PROGRESS: 'active',
  SCHEDULED: 'active',
  BLOCKED: 'warning',
};

/** Finished or retired states stay neutral, so color always means work or attention. */
export function StatusPill({ status }: { readonly status: string }) {
  return (
    <span className="status-pill" data-tone={TONES[status] ?? 'neutral'}>
      {status.replaceAll('_', ' ').toLowerCase()}
    </span>
  );
}
