import { expect, it } from 'vitest';
import { filterReadings, readings, summarize } from './quality';

it('trata zero como válido e ausência como falta de cobertura', () => {
  expect(summarize(filterReadings(readings, 'Sul'))).toEqual({
    rows: 3, valid: 2, missing: 1, invalid: 0, zeros: 1, coverage: 2 / 3, mean: 60,
  });
});

it('separa inválido, ausência e recorte vazio', () => {
  expect(summarize([
    { id: 'a', region: 'Sul', value: null },
    { id: 'b', region: 'Sul', value: Infinity },
  ])).toEqual({ rows: 2, valid: 0, missing: 1, invalid: 1, zeros: 0, coverage: 0, mean: null });
  expect(summarize([])).toMatchObject({ coverage: null, mean: null });
});

it('faz a média de registros, não das médias regionais', () => {
  expect(summarize(readings)).toMatchObject({ valid: 4, missing: 2, zeros: 1, mean: 115 });
});
