import { yearsOf, defaultYear, parseSheet } from './SmartSheet';

const sheet = dates => ({ headers: ['Date', 'Outlet'], rows: dates.map(Date => ({ Date, Outlet: 'RTÉ' })) });

test('finds the years in a sheet from its date column', () => {
  expect(yearsOf(sheet(['03/01/2025', '17/06/2025', '03/02/2026'])).years).toEqual([2025, 2026]);
});

test('opens on this year, or the latest past year if this year has no rows', () => {
  expect(defaultYear([2024, 2025, 2026, 2027], 2026)).toBe(2026);
  expect(defaultYear([2024, 2025, 2027], 2026)).toBe(2025);
});

test('reads a tracker with a title line and dates without a year, using the year in the file name', () => {
  const XLSX = require('xlsx');
  const csv = 'Press,,\nDate,Outlet,Topic\nQ1,,CergenX\n20-Jan,Irish Times,FDA\n,HRB,Action plan\n';
  const book = XLSX.read(csv, { type: 'string', raw: true });
  const parsed = parseSheet(XLSX, 'Sheet1', book.Sheets.Sheet1, { fileName: '2025 Press Tracker.csv', tidy: true });
  expect(parsed.headers).toEqual(['Date', 'Outlet', 'Topic', 'Year']);
  expect(parsed.rows.map(r => [r.Date, r.Outlet, r.Year])).toEqual([['2025-01-20', 'Irish Times', 2025], [null, 'HRB', 2025]]);
});