import { useState } from 'react';
import { filterReadings, readings, REGIONS, summarize, type Region } from './quality';

const amount = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const percent = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });

export default function App() {
  const [region, setRegion] = useState<Region | 'all'>('all');
  const selection = filterReadings(readings, region);
  const metrics = summarize(selection);
  const validMean = metrics.mean === null ? 'Sem média' : amount.format(metrics.mean);
  const validCoverage = metrics.coverage === null ? 'Sem cobertura' : percent.format(metrics.coverage);

  const cards = [
    { label: 'Registros no recorte', value: metrics.rows.toString(), description: 'Total de observações esperadas.' },
    { label: 'Cobertura de dados', value: validCoverage, description: `${metrics.valid} de ${metrics.rows} com valor válido.` },
    { label: 'Média dos válidos', value: validMean, description: 'Conta zero real; exclui ausências e valores inválidos.' },
    { label: 'Dados ausentes', value: metrics.missing.toString(), description: `${metrics.zeros} zero(s) explícito(s) preservado(s).` },
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-4 pb-16 pt-10 text-slate-50 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-900 to-teal-950 px-6 py-9 sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-200">Demonstração local · Dados fictícios</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Data Intelligence Platform</h1>
          <p className="mt-4 max-w-2xl text-slate-200">
            Explore como dados ausentes mudam a cobertura sem derrubar artificialmente a média.
            O recorte e os cálculos rodam no navegador, sem upload, API ou modelo de IA.
          </p>
        </header>

        <section aria-labelledby="explore" className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="explore" className="text-2xl font-semibold">Qualidade dos dados</h2>
              <p className="mt-1 text-sm text-slate-400">Valores fictícios de operações regionais.</p>
            </div>
            <div className="w-full sm:w-auto">
              <label htmlFor="region" className="block text-sm font-medium text-slate-200">Região</label>
              <select
                id="region"
                className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300 sm:w-48"
                value={region}
                onChange={(event) => {
                  const next = REGIONS.find((item) => item === event.target.value);
                  setRegion(next ?? 'all');
                }}
              >
                <option value="all">Todas as regiões</option>
                {REGIONS.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>

          <dl aria-label="Indicadores do recorte" className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
              <div key={card.label} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <dt className="text-sm font-medium text-slate-300">{card.label}</dt>
                <dd className="mt-2 text-2xl font-bold tabular-nums text-teal-200">{card.value}</dd>
                <dd className="mt-2 text-xs leading-relaxed text-slate-400">{card.description}</dd>
              </div>
            ))}
          </dl>
          <p role="status" className="mt-4 rounded-lg border border-teal-900 bg-teal-950/50 px-4 py-3 text-sm text-teal-100">
            {metrics.valid === 0
              ? 'Nenhuma leitura válida neste recorte. A média não é calculada.'
              : `Diagnóstico: ${metrics.missing} registro(s) sem valor e ${metrics.invalid} inválido(s).`}
          </p>

          <div className="mt-7 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900">
            <table className="w-full min-w-[23rem] text-left text-sm">
              <caption className="px-4 py-4 text-left font-semibold">Registros do recorte</caption>
              <thead className="border-y border-slate-700 text-slate-300">
                <tr>
                  <th scope="col" className="px-4 py-3">ID</th>
                  <th scope="col" className="px-4 py-3">Região</th>
                  <th scope="col" className="px-4 py-3">Valor</th>
                  <th scope="col" className="px-4 py-3">Qualidade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {selection.map((row) => {
                  const state = row.value === null ? 'Ausente' : Number.isFinite(row.value) ? 'Válido' : 'Inválido';
                  return (
                    <tr key={row.id}>
                      <th scope="row" className="px-4 py-3 font-medium">{row.id}</th>
                      <td className="px-4 py-3">{row.region}</td>
                      <td className="px-4 py-3 tabular-nums">{row.value !== null && state === 'Válido' ? amount.format(row.value) : '—'}</td>
                      <td className={`px-4 py-3 ${state === 'Válido' ? 'text-teal-200' : 'text-amber-200'}`}>{state}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
