'use client';

import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const PROFILES = [
  { id: 'stable', label: 'Empleado estable (3–6 meses)', months: 4 },
  { id: 'standard', label: 'Estándar recomendado (6 meses)', months: 6 },
  { id: 'freelance', label: 'Freelancer / Independiente (9 meses)', months: 9 },
  { id: 'family', label: 'Con dependientes / Ingreso único (12 meses)', months: 12 },
];

export default function EmergencyFundTool() {
  const [housing, setHousing] = useState(500);
  const [food, setFood] = useState(300);
  const [utilities, setUtilities] = useState(120);
  const [transport, setTransport] = useState(100);
  const [health, setHealth] = useState(80);
  const [debts, setDebts] = useState(100);
  const [profile, setProfile] = useState('standard');
  const [currentSavings, setCurrentSavings] = useState(1500);
  const [monthlySave, setMonthlySave] = useState(300);

  const selectedProfile = PROFILES.find((p) => p.id === profile) || PROFILES[1];
  const monthlyEssential =
    (Number(housing) || 0) +
    (Number(food) || 0) +
    (Number(utilities) || 0) +
    (Number(transport) || 0) +
    (Number(health) || 0) +
    (Number(debts) || 0);

  const targetFund = monthlyEssential * selectedProfile.months;
  const remaining = Math.max(0, targetFund - (Number(currentSavings) || 0));
  const progressPct = targetFund > 0 ? Math.min(100, ((Number(currentSavings) || 0) / targetFund) * 100) : 100;
  const monthsToGoal =
    remaining === 0 ? 0 : monthlySave > 0 ? Math.ceil(remaining / monthlySave) : Infinity;

  const fmt = (n) => `$${Math.round(n).toLocaleString('es-ES')}`;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Expense Inputs */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">
            1. Tus gastos mensuales esenciales
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Vivienda / Alquiler', val: housing, set: setHousing },
              { label: 'Alimentación básica', val: food, set: setFood },
              { label: 'Servicios (luz, agua, internet)', val: utilities, set: setUtilities },
              { label: 'Transporte', val: transport, set: setTransport },
              { label: 'Salud y seguros', val: health, set: setHealth },
              { label: 'Pagos mínimos de deuda', val: debts, set: setDebts },
            ].map((item) => (
              <div key={item.label}>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {item.label}
                </label>
                <input
                  type="number"
                  min="0"
                  value={item.val}
                  onChange={(e) => item.set(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold text-slate-900"
                />
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">
              2. Perfil de riesgo y ahorro actual
            </h3>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Meses de cobertura objetivo
              </label>
              <select
                value={profile}
                onChange={(e) => setProfile(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white font-semibold"
              >
                {PROFILES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Ahorro actual ($)
                </label>
                <input
                  type="number"
                  min="0"
                  value={currentSavings}
                  onChange={(e) => setCurrentSavings(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Ahorro mensual planeado ($)
                </label>
                <input
                  type="number"
                  min="0"
                  value={monthlySave}
                  onChange={(e) => setMonthlySave(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-bold"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="p-7 rounded-3xl bg-slate-950 text-white">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-400 mb-2">
              <ShieldCheck className="w-4 h-4" /> Meta de Fondo de Emergencia
            </div>
            <p className="text-4xl md:text-5xl font-black font-outfit mb-2">{fmt(targetFund)}</p>
            <p className="text-sm text-slate-300">
              Cubre <strong>{selectedProfile.months} meses</strong> de gastos esenciales ({fmt(monthlyEssential)}/mes).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex justify-between text-sm font-bold">
              <span>Progreso actual</span>
              <span className="text-teal-700">{progressPct.toFixed(1)}%</span>
            </div>
            <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-teal-600 transition-all duration-300"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <p className="text-xs text-slate-500">Te falta ahorrar</p>
                <p className="text-xl font-black text-slate-900 font-outfit">{fmt(remaining)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Tiempo estimado</p>
                <p className="text-xl font-black text-indigo-600 font-outfit">
                  {monthsToGoal === 0
                    ? '¡Meta lograda!'
                    : monthsToGoal === Infinity
                    ? 'Define ahorro mensual'
                    : `${monthsToGoal} mes${monthsToGoal === 1 ? '' : 'es'}`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
