// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import App from './App';

afterEach(cleanup);

it('identifica a demonstração como sintética e mostra média e cobertura iniciais', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Data Intelligence Platform');
  expect(screen.getByText(/Demonstração local · Dados fictícios/i)).toBeTruthy();
  expect(screen.getByText(/R\$\s115,00/)).toBeTruthy();
  expect(screen.getByText('66,7%')).toBeTruthy();
});

it('filtra a região, preserva zero e não calcula média quando todos os valores faltam', () => {
  render(<App />);
  const select = screen.getByRole('combobox', { name: 'Região' });
  fireEvent.change(select, { target: { value: 'Sul' } });
  expect(screen.getByText(/R\$\s60,00/)).toBeTruthy();
  expect(screen.getByText(/R\$\s0,00/)).toBeTruthy();
  expect(screen.queryByText('AM-04')).toBeNull();
  fireEvent.change(select, { target: { value: 'Nordeste' } });
  expect(screen.getByText('Sem média')).toBeTruthy();
  expect(screen.getByText('0%')).toBeTruthy();
  expect(screen.getByRole('status').textContent).toContain('Nenhuma leitura válida');
  expect(screen.getByText('AM-06')).toBeTruthy();
});
