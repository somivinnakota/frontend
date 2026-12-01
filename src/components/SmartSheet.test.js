import { yearsOf, defaultYear } from './SmartSheet';

const sheet = dates => ({ headers: ['Date', 'Outlet'], rows: dates.map(Date => ({ Date, Outlet: 'RTÉ' })) });

test('finds the years in a sheet from its date column', () => {
  expect(yearsOf(sheet(['03/01/2025', '17/06/2025', '03/02/2026'])).years).toEqual([2025, 2026]);
});

test('opens on this year, or the latest past year if this year has no rows', () => {
  expect(defaultYear([2024, 2025, 2026, 2027], 2026)).toBe(2026);
  expect(defaultYear([2024, 2025, 2027], 2026)).toBe(2025);
});