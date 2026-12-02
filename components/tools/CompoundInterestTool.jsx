'use client';

import { useState, useMemo } from 'react';
import { TrendingUp } from 'lucide-react';

const CURRENCIES = [
  { code: 'USD', symbol: '$' },
  { code: 'EUR', symbol: '€' },
  { code: 'MXN', symbol: '$' },
  { code: 'PEN', symbol: 'S/' },
  { code: 'COP', symbol: '$' },
];

export default function CompoundInterestTool() {
  const [currency, setCurrency] = useState('USD');
  const [principal, setPrincipal] = useState(2000);
  const [monthly, setMonthly] = useState(250);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(15);
  const [freq, setFreq] = useState(12); // 12=monthly, 4=quarterly, 1=annual

  const cur = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  const schedule = useMemo(() => {
    const p0 = Math.max(0, Number(principal) || 0);
    const pm = Math.max(0, Number(monthly) || 0);
    const r = Math.max(0, Number(rate) || 0) / 100;
    const yrs = Math.min(40, Math.max(1, Number(years) || 1));

    const rows = [{ year: 0, balance: p0, contributed: p0, interest: 0 }];
    let balance = p0;
    let contributed = p0;

    for (let y = 1; y <= yrs; y++) {
      for (let m = 1; m <= 12; m++) {
        balance += pm;
        contributed += pm;
        if (freq === 12) {
          balance *= 1 + r / 12;
        } else if (freq === 4 && m % 3 === 0) {
          balance *= 1 + r / 4;
        } else if (freq === 1 && m === 12) {
          balance *= 1 + r;
        }
      }
      rows.push({
        year: y,
        balance,
        contributed,
        interest: Math.max(0, balance - contributed),
      });
    }
    return rows;
  }, [principal, monthly, rate, years, freq]);

  const finalRow = schedule[schedule.length - 1];
  const maxVal = Math.max(1, finalRow.balance);

  const fmt = (val) =>
    `${cur.symbol}${Math.round(val).toLocaleString('es-ES')}`;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10 space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
            Moneda
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-semibold"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} ({c.symbol})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
            Capital inicial ({cur.symbol})
          </label>
          <input
            type="number"
            min="0"
            value={principal}
            onChange={(e) => setPrincipal(Math.max(0, Number(e.target.value)))}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
            Aporte mensual ({cur.symbol})
          </label>
          <input
            type="number"
            min="0"
            value={monthly}
            onChange={(e) => setMonthly(Math.max(0, Number(e.target.value)))}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
            Tasa de interés anual ({rate}%)
          </label>
          <input
            type="number"
            min="0"
            max="50"
            step="0.5"
            value={rate}
            onChange={(e) => setRate(Math.max(0, Math.min(50, Number(e.target.value))))}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
            Plazo ({years} años)
          </label>
          <input
            type="range"
            min="1"
            max="40"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full accent-indigo-600 mt-3"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
            Capitalización
          </label>
          <select
            value={freq}
            onChange={(e) => setFreq(Number(e.target.value))}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-semibold"
          >
            <option value={12}>Mensual</option>
            <option value={4}>Trimestral</option>
            <option value={1}>Anual</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 rounded-2xl bg-slate-950 text-white">
          <p className="text-xs font-black uppercase tracking-widest text-indigo-300 mb-1">
            Balance final ({years} años)
          </p>
          <p className="text-3xl font-black font-outfit">{fmt(finalRow.balance)}</p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
          <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">
            Total aportado
          </p>
          <p className="text-3xl font-black text-slate-900 font-outfit">{fmt(finalRow.contributed)}</p>
        </div>
        <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200">
          <p className="text-xs font-black uppercase tracking-widest text-emerald-700 mb-1">
            Intereses generados
          </p>
          <p className="text-3xl font-black text-emerald-700 font-outfit">{fmt(finalRow.interest)}</p>
        </div>
      </div>

      {/* Bar Chart by Year */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-600 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-600" /> Evolución anual (Aportado vs. Interés)
          </h3>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-400 inline-block"></span> Aportado
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-indigo-600 inline-block"></span> Intereses
            </span>
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-52 bg-slate-50 border border-slate-100 rounded-2xl p-4 overflow-x-auto">
          {schedule.slice(1).map((row) => {
            const contribH = (row.contributed / maxVal) * 100;
            const interestH = (row.interest / maxVal) * 100;
            return (
              <div
                key={row.year}
                className="flex-1 min-w-[14px] h-full flex flex-col justify-end items-center group relative"
                title={`Año ${row.year}: ${fmt(row.balance)} (Aportado: ${fmt(row.contributed)}, Interés: ${fmt(row.interest)})`}
              >
                <div className="w-full flex flex-col justify-end h-full">
                  <div
                    style={{ height: `${interestH}%` }}
                    className="w-full bg-indigo-600 rounded-t-sm transition-all"
                  />
                  <div
                    style={{ height: `${contribH}%` }}
                    className="w-full bg-slate-400 transition-all"
                  />
                </div>
                <span className="text-[9px] text-slate-400 mt-1">{row.year}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
