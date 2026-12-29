import { expect, it } from 'vitest';
import { formattedDate, withReadableDates } from './format-date';

it('shows calendar dates in one format without shifting the day', () => {
  expect(formattedDate('2026-12-29')).toBe('Dec 29, 2026');
  expect(formattedDate('2026-12-29T23:59:00.000Z')).toBe('Dec 29, 2026');
  expect(formattedDate('not a date')).toBe('not a date');
});

it('rewrites every date in an explanation and leaves other text alone', () => {
  expect(withReadableDates('SE-2026-0001 is valid from 2026-01-02 to 2027-09-01.')).toBe(
    'SE-2026-0001 is valid from Jan 2, 2026 to Sep 1, 2027.',
  );
});
