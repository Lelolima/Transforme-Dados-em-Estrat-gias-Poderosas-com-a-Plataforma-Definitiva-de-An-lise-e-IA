export const REGIONS = ['Sul', 'Sudeste', 'Nordeste'] as const;
export type Region = typeof REGIONS[number];
export type Reading = { id: string; region: Region; value: number | null };

export const readings: readonly Reading[] = [
  { id: 'AM-01', region: 'Sul', value: 0 },
  { id: 'AM-02', region: 'Sul', value: 120 },
  { id: 'AM-03', region: 'Sul', value: null },
  { id: 'AM-04', region: 'Sudeste', value: 240 },
  { id: 'AM-05', region: 'Sudeste', value: 100 },
  { id: 'AM-06', region: 'Nordeste', value: null },
];

export function filterReadings(rows: readonly Reading[], region: Region | 'all') {
  return region === 'all' ? rows : rows.filter((row) => row.region === region);
}

export function summarize(rows: readonly Reading[]) {
  const valid = rows.flatMap(({ value }) => value !== null && Number.isFinite(value) ? [value] : []);
  const missing = rows.filter(({ value }) => value === null).length;
  return {
    rows: rows.length,
    valid: valid.length,
    missing,
    invalid: rows.length - valid.length - missing,
    zeros: valid.filter((value) => value === 0).length,
    coverage: rows.length > 0 ? valid.length / rows.length : null,
    mean: valid.length > 0 ? valid.reduce((sum, value) => sum + value, 0) / valid.length : null,
  };
}
