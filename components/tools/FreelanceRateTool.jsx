'use client';

import { useState } from 'react';
import { Briefcase } from 'lucide-react';

export default function FreelanceRateTool() {
  const [netMonthly, setNetMonthly] = useState(2500);
  const [expensesMonthly, setExpensesMonthly] = useState(250);
  const [taxRate, setTaxRate] = useState(20);
  const [vacationWeeks, setVacationWeeks] = useState(4);
  const [billableHoursPerWeek, setBillableHoursPerWeek] = useState(25);

  const annualNetTarget = (Number(netMonthly) || 0) * 12;
  const annualExpenses = (Number(expensesMonthly) || 0) * 12;
  const taxMultiplier = 1 - Math.min(60, Math.max(0, Number(taxRate) || 0)) / 100;
  const annualGrossNeeded = (annualNetTarget + annualExpenses) / Math.max(0.1, taxMultiplier);

  const workingWeeks = Math.max(1, 52 - Math.min(20, Math.max(0, Number(vacationWeeks) || 0)));
  const billableHoursYear = workingWeeks * Math.max(1, Number(billableHoursPerWeek) || 1);

  const hourlyRate = annualGrossNeeded / billableHoursYear;
  const dailyRate = hourlyRate * 6; // 6 realistic billable hours per day
  const monthlyGross = annualGrossNeeded / 12;

  const fmt = (n) => `$${Math.round(n).toLocaleString('es-ES')}`;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-5">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
              Ingreso neto mensual deseado ($)
            </label>
            <input
              type="number"
              min="0"
              value={netMonthly}
              onChange={(e) => setNetMonthly(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold text-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                Gastos operativos / mes ($)
              </label>
              <input
                type="number"
                min="0"
                value={expensesMonthly}
                onChange={(e) => setExpensesMonthly(Math.max(0, Number(e.target.value)))}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                Impuestos estimados ({taxRate}%)
              </label>
              <input
                type="number"
                min="0"
                max="60"
                value={taxRate}
                onChange={(e) => setTaxRate(Math.max(0, Math.min(60, Number(e.target.value))))}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 font-bold"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
              <span>Semanas no laborables al año (vacaciones / enfermedad)</span>
              <span className="text-indigo-600">{vacationWeeks} sem</span>
            </div>
            <input
              type="range"
              min="0"
              max="16"
              value={vacationWeeks}
              onChange={(e) => setVacationWeeks(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
              <span>Horas facturables reales por semana</span>
              <span className="text-indigo-600">{billableHoursPerWeek} h/sem</span>
            </div>
            <input
              type="range"
              min="10"
              max="45"
              value={billableHoursPerWeek}
              onChange={(e) => setBillableHoursPerWeek(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <p className="text-xs text-slate-500 mt-1">
              Nota: un freelancer suele facturar entre 22 y 28 h/semana; el resto se va en presupuestos, administración y ventas.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
          <div className="p-8 rounded-3xl bg-slate-950 text-white">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-400 mb-2">
              <Briefcase className="w-4 h-4" /> Tarifa Mínima Recomendada
            </div>
            <p className="text-5xl font-black font-outfit mb-2">${hourlyRate.toFixed(2)} <span className="text-lg font-medium text-slate-400">/ hora</span></p>
            <p className="text-sm text-slate-300">
              Equivalente a <strong>{fmt(dailyRate)} por jornada</strong> (6 horas facturables) sobre {workingWeeks} semanas activas al año.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200">
              <p className="text-xs font-black uppercase tracking-widest text-amber-700 mb-1">
                Facturación bruta / mes
              </p>
              <p className="text-2xl font-black text-slate-900 font-outfit">{fmt(monthlyGross)}</p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">
                Horas facturables / año
              </p>
              <p className="text-2xl font-black text-slate-900 font-outfit">{billableHoursYear} h</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
