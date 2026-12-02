'use client';

import { useState } from 'react';
import { Wallet, RefreshCw } from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD ($)' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)' },
  { code: 'MXN', symbol: '$', label: 'MXN ($)' },
  { code: 'PEN', symbol: 'S/', label: 'PEN (S/)' },
  { code: 'COP', symbol: '$', label: 'COP ($)' },
  { code: 'ARS', symbol: '$', label: 'ARS ($)' },
  { code: 'CLP', symbol: '$', label: 'CLP ($)' },
];

export default function Budget503020Tool() {
  const [currency, setCurrency] = useState('USD');
  const [income, setIncome] = useState(2000);
  const [needsPct, setNeedsPct] = useState(50);
  const [wantsPct, setWantsPct] = useState(30);
  const [savingsPct, setSavingsPct] = useState(20);

  const cur = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];
  const safeIncome = Math.max(0, Number(income) || 0);
  const totalPct = needsPct + wantsPct + savingsPct;
  const normFactor = totalPct > 0 ? 100 / totalPct : 0;

  const effNeeds = needsPct * normFactor;
  const effWants = wantsPct * normFactor;
  const effSavings = savingsPct * normFactor;

  const needsAmt = (safeIncome * effNeeds) / 100;
  const wantsAmt = (safeIncome * effWants) / 100;
  const savingsAmt = (safeIncome * effSavings) / 100;

  const fmt = (val) =>
    `${cur.symbol}${val.toLocaleString('es-ES', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    })}`;

  const resetDefaults = () => {
    setNeedsPct(50);
    setWantsPct(30);
    setSavingsPct(20);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <label htmlFor="currency-select" className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
              Moneda
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="monthly-income" className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
              Ingreso mensual neto ({cur.symbol})
            </label>
            <input
              id="monthly-income"
              type="number"
              min="0"
              step="50"
              value={income}
              onChange={(e) => setIncome(e.target.value === '' ? 0 : Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-300 font-bold text-xl text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-widest text-slate-500">
                Ajustar porcentajes
              </span>
              <button
                type="button"
                onClick={resetDefaults}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Restaurar 50/30/20
              </button>
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span className="text-indigo-700">Necesidades</span>
                <span>{needsPct}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                value={needsPct}
                onChange={(e) => setNeedsPct(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span className="text-amber-600">Deseos y estilo de vida</span>
                <span>{wantsPct}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="60"
                value={wantsPct}
                onChange={(e) => setWantsPct(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span className="text-emerald-600">Ahorro e inversión</span>
                <span>{savingsPct}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="70"
                value={savingsPct}
                onChange={(e) => setSavingsPct(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            {totalPct !== 100 && (
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                La suma actual es {totalPct}%. Los montos se normalizan proporcionalmente al 100% ({effNeeds.toFixed(1)}% / {effWants.toFixed(1)}% / {effSavings.toFixed(1)}%).
              </p>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          {/* Visual Stacked Bar */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-indigo-600" /> Distribución Mensual
              </span>
              <span className="text-sm font-bold text-slate-900">Total: {fmt(safeIncome)}</span>
            </div>
            <div className="w-full h-6 rounded-full overflow-hidden flex bg-slate-100 shadow-inner">
              <div
                style={{ width: `${effNeeds}%` }}
                className="bg-indigo-600 transition-all duration-300"
                title={`Necesidades: ${effNeeds.toFixed(1)}%`}
              />
              <div
                style={{ width: `${effWants}%` }}
                className="bg-amber-400 transition-all duration-300"
                title={`Deseos: ${effWants.toFixed(1)}%`}
              />
              <div
                style={{ width: `${effSavings}%` }}
                className="bg-emerald-500 transition-all duration-300"
                title={`Ahorro: ${effSavings.toFixed(1)}%`}
              />
            </div>
          </div>

          {/* 3 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-indigo-50 border border-indigo-100">
              <p className="text-xs font-black uppercase tracking-widest text-indigo-700 mb-1">
                Necesidades ({effNeeds.toFixed(0)}%)
              </p>
              <p className="text-2xl font-black text-slate-950 font-outfit mb-1">{fmt(needsAmt)}</p>
              <p className="text-xs text-slate-600 mb-2">Al año: {fmt(needsAmt * 12)}</p>
              <p className="text-[11px] text-slate-500 leading-snug">
                Vivienda, alimentación básica, servicios, transporte y salud.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-100">
              <p className="text-xs font-black uppercase tracking-widest text-amber-700 mb-1">
                Deseos ({effWants.toFixed(0)}%)
              </p>
              <p className="text-2xl font-black text-slate-950 font-outfit mb-1">{fmt(wantsAmt)}</p>
              <p className="text-xs text-slate-600 mb-2">Al año: {fmt(wantsAmt * 12)}</p>
              <p className="text-[11px] text-slate-500 leading-snug">
                Ocio, restaurantes, viajes, suscripciones y compras no esenciales.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-100">
              <p className="text-xs font-black uppercase tracking-widest text-emerald-700 mb-1">
                Ahorro / Inversión ({effSavings.toFixed(0)}%)
              </p>
              <p className="text-2xl font-black text-slate-950 font-outfit mb-1">{fmt(savingsAmt)}</p>
              <p className="text-xs text-slate-600 mb-2">Al año: {fmt(savingsAmt * 12)}</p>
              <p className="text-[11px] text-slate-500 leading-snug">
                Fondo de emergencia, pago acelerado de deudas e inversión.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 text-white text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-slate-300">Capacidad de ahorro acumulado en 5 años (sin rendimientos):</span>
            <span className="text-xl font-black text-emerald-400 font-outfit">{fmt(savingsAmt * 60)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
