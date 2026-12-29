const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});
const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'UTC',
});

/** Accepts a calendar date (`2026-12-29`) or a timestamp; both are read in UTC. */
export function formattedDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

export function formattedDateTime(value: string): string {
  return dateTimeFormatter.format(new Date(value));
}

/** Rewrites calendar dates inside an explanation sent by the API. */
export function withReadableDates(text: string): string {
  return text.replace(/\b\d{4}-\d{2}-\d{2}\b/gu, formattedDate);
}
