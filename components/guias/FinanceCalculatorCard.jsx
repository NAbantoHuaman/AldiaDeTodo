"use client";

import { useId, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';

const ACCENT_MAP = {
  emerald: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    highlightCard: 'bg-emerald-600 text-white border-emerald-600',
    highlightSub: 'text-emerald-100',
    softCard: 'bg-emerald-50/60 border-emerald-200 text-emerald-950',
    softValue: 'text-emerald-800',
    barPrimary: 'bg-emerald-600',
    barSecondary: 'bg-teal-400',
    barTertiary: 'bg-amber-400',
    rangeAccent: 'accent-emerald-600',
    focusBorder: 'focus:border-emerald-500',
    resetHover: 'hover:text-emerald-700 hover:border-emerald-300',
  },
  teal: {
    border: 'border-teal-200',
    headerBg: 'bg-teal-50/70 border-b border-teal-100',
    iconBg: 'bg-teal-600 text-white',
    eyebrow: 'text-teal-700',
    highlightCard: 'bg-teal-600 text-white border-teal-600',
    highlightSub: 'text-teal-100',
    softCard: 'bg-teal-50/60 border-teal-200 text-teal-950',
    softValue: 'text-teal-800',
    barPrimary: 'bg-teal-600',
    barSecondary: 'bg-emerald-400',
    barTertiary: 'bg-amber-400',
    rangeAccent: 'accent-teal-600',
    focusBorder: 'focus:border-teal-500',
    resetHover: 'hover:text-teal-700 hover:border-teal-300',
  },
  green: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    highlightCard: 'bg-emerald-600 text-white border-emerald-600',
    highlightSub: 'text-emerald-100',
    softCard: 'bg-emerald-50/60 border-emerald-200 text-emerald-950',
    softValue: 'text-emerald-800',
    barPrimary: 'bg-emerald-600',
    barSecondary: 'bg-teal-400',
    barTertiary: 'bg-amber-400',
    rangeAccent: 'accent-emerald-600',
    focusBorder: 'focus:border-emerald-500',
    resetHover: 'hover:text-emerald-700 hover:border-emerald-300',
  },
  indigo: {
    border: 'border-indigo-200',
    headerBg: 'bg-indigo-50/70 border-b border-indigo-100',
    iconBg: 'bg-indigo-600 text-white',
    eyebrow: 'text-indigo-700',
    highlightCard: 'bg-indigo-600 text-white border-indigo-600',
    highlightSub: 'text-indigo-100',
    softCard: 'bg-indigo-50/60 border-indigo-200 text-indigo-950',
    softValue: 'text-indigo-800',
    barPrimary: 'bg-indigo-600',
    barSecondary: 'bg-sky-400',
    barTertiary: 'bg-amber-400',
    rangeAccent: 'accent-indigo-600',
    focusBorder: 'focus:border-indigo-500',
    resetHover: 'hover:text-indigo-700 hover:border-indigo-300',
  },
  violet: {
    border: 'border-violet-200',
    headerBg: 'bg-violet-50/70 border-b border-violet-100',
    iconBg: 'bg-violet-600 text-white',
    eyebrow: 'text-violet-700',
    highlightCard: 'bg-violet-600 text-white border-violet-600',
    highlightSub: 'text-violet-100',
    softCard: 'bg-violet-50/60 border-violet-200 text-violet-950',
    softValue: 'text-violet-800',
    barPrimary: 'bg-violet-600',
    barSecondary: 'bg-indigo-400',
    barTertiary: 'bg-amber-400',
    rangeAccent: 'accent-violet-600',
    focusBorder: 'focus:border-violet-500',
    resetHover: 'hover:text-violet-700 hover:border-violet-300',
  },
  blue: {
    border: 'border-blue-200',
    headerBg: 'bg-blue-50/70 border-b border-blue-100',
    iconBg: 'bg-blue-600 text-white',
    eyebrow: 'text-blue-700',
    highlightCard: 'bg-blue-600 text-white border-blue-600',
    highlightSub: 'text-blue-100',
    softCard: 'bg-blue-50/60 border-blue-200 text-blue-950',
    softValue: 'text-blue-800',
    barPrimary: 'bg-blue-600',
    barSecondary: 'bg-sky-400',
    barTertiary: 'bg-amber-400',
    rangeAccent: 'accent-blue-600',
    focusBorder: 'focus:border-blue-500',
    resetHover: 'hover:text-blue-700 hover:border-blue-300',
  },
  amber: {
    border: 'border-amber-200',
    headerBg: 'bg-amber-50/70 border-b border-amber-100',
    iconBg: 'bg-amber-600 text-white',
    eyebrow: 'text-amber-800',
    highlightCard: 'bg-amber-600 text-white border-amber-600',
    highlightSub: 'text-amber-100',
    softCard: 'bg-amber-50/60 border-amber-200 text-amber-950',
    softValue: 'text-amber-900',
    barPrimary: 'bg-amber-600',
    barSecondary: 'bg-emerald-500',
    barTertiary: 'bg-slate-400',
    rangeAccent: 'accent-amber-600',
    focusBorder: 'focus:border-amber-500',
    resetHover: 'hover:text-amber-800 hover:border-amber-300',
  },
  orange: {
    border: 'border-orange-200',
    headerBg: 'bg-orange-50/70 border-b border-orange-100',
    iconBg: 'bg-orange-600 text-white',
    eyebrow: 'text-orange-700',
    highlightCard: 'bg-orange-600 text-white border-orange-600',
    highlightSub: 'text-orange-100',
    softCard: 'bg-orange-50/60 border-orange-200 text-orange-950',
    softValue: 'text-orange-800',
    barPrimary: 'bg-orange-600',
    barSecondary: 'bg-amber-400',
    barTertiary: 'bg-emerald-500',
    rangeAccent: 'accent-orange-600',
    focusBorder: 'focus:border-orange-500',
    resetHover: 'hover:text-orange-700 hover:border-orange-300',
  },
  rose: {
    border: 'border-rose-200',
    headerBg: 'bg-rose-50/70 border-b border-rose-100',
    iconBg: 'bg-rose-600 text-white',
    eyebrow: 'text-rose-700',
    highlightCard: 'bg-rose-600 text-white border-rose-600',
    highlightSub: 'text-rose-100',
    softCard: 'bg-rose-50/60 border-rose-200 text-rose-950',
    softValue: 'text-rose-800',
    barPrimary: 'bg-rose-600',
    barSecondary: 'bg-amber-400',
    barTertiary: 'bg-emerald-500',
    rangeAccent: 'accent-rose-600',
    focusBorder: 'focus:border-rose-500',
    resetHover: 'hover:text-rose-700 hover:border-rose-300',
  },
  slate: {
    border: 'border-slate-200',
    headerBg: 'bg-slate-50 border-b border-slate-200',
    iconBg: 'bg-slate-800 text-white',
    eyebrow: 'text-slate-600',
    highlightCard: 'bg-slate-800 text-white border-slate-800',
    highlightSub: 'text-slate-300',
    softCard: 'bg-slate-100/80 border-slate-200 text-slate-900',
    softValue: 'text-slate-900',
    barPrimary: 'bg-slate-700',
    barSecondary: 'bg-emerald-500',
    barTertiary: 'bg-amber-400',
    rangeAccent: 'accent-slate-700',
    focusBorder: 'focus:border-slate-500',
    resetHover: 'hover:text-slate-900 hover:border-slate-400',
  },
};

const MODE_DEFAULTS = {
  compound: {
    initial: 5000,
    monthly: 300,
    years: 20,
    nominalRate: 7,
    inflation: 2.5,
    ter: 0.2,
  },
  budget503020: {
    netIncome: 2000,
    needsPct: 50,
    wantsPct: 30,
    savingsPct: 20,
  },
  retirement: {
    desiredMonthly: 2000,
    publicPension: 1300,
    withdrawalRate: 4,
  },
  freelanceRate: {
    targetNetAnnual: 36000,
    annualExpenses: 4800,
    taxPct: 28,
    billableWeeks: 44,
    billableHoursWeek: 25,
  },
  mortgage: {
    price: 180000,
    downPct: 20,
    closingPct: 10,
    interestRate: 3.5,
    years: 25,
    monthlyRent: 950,
    annualCosts: 2400,
  },
  barbell: {
    totalCapital: 50000,
    safePct: 85,
    safeYield: 3.2,
    riskyDrawdown: 50,
  },
};

const MODE_META = {
  compound: {
    defaultTitle: 'Simulador de interés compuesto real',
    eyebrow: 'Simulador interactivo',
  },
  budget503020: {
    defaultTitle: 'Calculadora de presupuesto 50 / 30 / 20',
    eyebrow: 'Simulador de presupuesto',
  },
  retirement: {
    defaultTitle: 'Calculadora de brecha de jubilación y 3 Cubos',
    eyebrow: 'Simulador de retiro',
  },
  freelanceRate: {
    defaultTitle: 'Calculadora de tarifa horaria real freelance',
    eyebrow: 'Simulador de tarifas',
  },
  mortgage: {
    defaultTitle: 'Simulador hipotecario y rentabilidad inmobiliaria',
    eyebrow: 'Simulador inmobiliario',
  },
  barbell: {
    defaultTitle: 'Simulador de cartera Barbell y suelo patrimonial',
    eyebrow: 'Simulador asimétrico',
  },
};

const INT_FMT = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0 });
const DEC1_FMT = new Intl.NumberFormat('es-ES', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const DEC2_FMT = new Intl.NumberFormat('es-ES', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function clamp(val, fallback, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function fmtMoney(n) {
  const safe = Number.isFinite(n) ? n : 0;
  return `${INT_FMT.format(Math.round(safe))} €`;
}

function fmtMoneyHourly(n) {
  const safe = Number.isFinite(n) ? n : 0;
  return `${DEC1_FMT.format(safe)} €/h`;
}

function fmtPct(n, decimals = 1) {
  const safe = Number.isFinite(n) ? n : 0;
  return `${decimals === 2 ? DEC2_FMT.format(safe) : DEC1_FMT.format(safe)} %`;
}

function simulateFutureValue(initial, monthly, years, annualPct) {
  const months = Math.max(1, Math.round(years * 12));
  const r = annualPct / 100 / 12;
  if (Math.abs(r) < 1e-9) {
    return initial + monthly * months;
  }
  const factor = Math.pow(1 + r, months);
  return initial * factor + monthly * ((factor - 1) / r);
}

function buildInitialState(mode, defaults) {
  const base = MODE_DEFAULTS[mode] || MODE_DEFAULTS.compound;
  const merged = { ...base };
  if (defaults && typeof defaults === 'object') {
    for (const key of Object.keys(base)) {
      if (defaults[key] !== undefined && Number.isFinite(Number(defaults[key]))) {
        merged[key] = Number(defaults[key]);
      }
    }
  }
  return merged;
}

function FieldInput({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix = '',
  theme,
  showSlider = true,
}) {
  const numericVal = Number.isFinite(Number(value)) ? Number(value) : min;
  const sliderMax = Math.max(max, numericVal);

  return (
    <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-semibold text-slate-700 leading-tight">
          {label}
        </label>
        <div className="relative flex items-center shrink-0">
          <input
            id={id}
            type="number"
            value={value}
            min={min}
            step={step}
            onChange={(e) => {
              const raw = e.target.value;
              onChange(raw === '' ? 0 : Number(raw));
            }}
            className={`w-24 px-2.5 py-1 rounded-lg border border-slate-200 bg-white text-right text-xs sm:text-sm font-bold text-slate-900 tabular-nums focus:outline-none ${theme.focusBorder}`}
          />
          {suffix && (
            <span className="ml-1.5 text-xs font-semibold text-slate-500">
              {suffix}
            </span>
          )}
        </div>
      </div>

      {showSlider && (
        <input
          type="range"
          aria-label={label}
          min={min}
          max={sliderMax}
          step={step}
          value={clamp(value, min, min, sliderMax)}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`w-full h-1.5 rounded-lg bg-slate-200 cursor-pointer ${theme.rangeAccent}`}
        />
      )}
    </div>
  );
}

function ProportionalBar({ segments = [] }) {
  const clean = segments.filter((s) => s.pct > 0);
  const total = clean.reduce((acc, s) => acc + s.pct, 0);

  return (
    <div className="space-y-2">
      <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden flex border border-slate-200/70">
        {clean.map((seg, idx) => {
          const width = total > 0 ? (seg.pct / total) * 100 : 0;
          return (
            <div
              key={`${seg.label}-${idx}`}
              className={`h-full transition-all duration-300 ${seg.colorClass}`}
              style={{ width: `${width}%` }}
              title={`${seg.label}: ${fmtPct(seg.pct)}`}
            />
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
        {segments.map((seg, idx) => (
          <div key={`${seg.label}-${idx}`} className="inline-flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${seg.colorClass}`} />
            <span>
              {seg.label}:{' '}
              <strong className="font-bold text-slate-800 tabular-nums">
                {seg.displayValue || fmtPct(seg.pct)}
              </strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FinanceCalculatorCard({
  mode = 'compound',
  title,
  subtitle,
  accentColor = 'emerald',
  defaults = {},
}) {
  const uid = useId();
  const safeMode = MODE_DEFAULTS[mode] ? mode : 'compound';
  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.emerald;
  const meta = MODE_META[safeMode];

  const [values, setValues] = useState(() => buildInitialState(safeMode, defaults));

  const updateField = (key, nextVal) => {
    setValues((prev) => ({
      ...prev,
      [key]: Number.isFinite(nextVal) ? nextVal : 0,
    }));
  };

  const handleReset = () => {
    setValues(buildInitialState(safeMode, defaults));
  };

  const renderCompound = () => {
    const initial = clamp(values.initial, 5000, 0, 5000000);
    const monthly = clamp(values.monthly, 300, 0, 100000);
    const years = clamp(values.years, 20, 1, 50);
    const nominalRate = clamp(values.nominalRate, 7, 0, 25);
    const inflation = clamp(values.inflation, 2.5, 0, 15);
    const ter = clamp(values.ter, 0.2, 0, 5);

    const netRate = nominalRate - ter;
    const finalNominal = simulateFutureValue(initial, monthly, years, netRate);
    const grossNominal = simulateFutureValue(initial, monthly, years, nominalRate);
    const terCost = Math.max(0, grossNominal - finalNominal);
    const totalContributed = initial + monthly * Math.round(years * 12);
    const interestGenerated = finalNominal - totalContributed;
    const inflationFactor = Math.pow(1 + inflation / 100, years);
    const realPower = inflationFactor > 0 ? finalNominal / inflationFactor : finalNominal;

    const positiveBase = Math.max(1, totalContributed + Math.max(0, interestGenerated));
    const contribPct = (totalContributed / positiveBase) * 100;
    const interestPct = (Math.max(0, interestGenerated) / positiveBase) * 100;

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <FieldInput
            id={`${uid}-initial`}
            label="Aportación inicial"
            value={values.initial}
            onChange={(v) => updateField('initial', v)}
            min={0}
            max={200000}
            step={500}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-monthly`}
            label="Aportación mensual"
            value={values.monthly}
            onChange={(v) => updateField('monthly', v)}
            min={0}
            max={5000}
            step={50}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-years`}
            label="Horizonte temporal"
            value={values.years}
            onChange={(v) => updateField('years', v)}
            min={1}
            max={45}
            step={1}
            suffix="años"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-rate`}
            label="Rentabilidad nominal"
            value={values.nominalRate}
            onChange={(v) => updateField('nominalRate', v)}
            min={0}
            max={15}
            step={0.5}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-inf`}
            label="Inflación anual"
            value={values.inflation}
            onChange={(v) => updateField('inflation', v)}
            min={0}
            max={10}
            step={0.1}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-ter`}
            label="Comisión anual (TER)"
            value={values.ter}
            onChange={(v) => updateField('ter', v)}
            min={0}
            max={3}
            step={0.05}
            suffix="%"
            theme={theme}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className={`rounded-xl border p-4 ${theme.highlightCard}`}>
            <span className={`block text-xs font-bold uppercase tracking-wider ${theme.highlightSub}`}>
              Poder adquisitivo real (hoy)
            </span>
            <p className="text-2xl sm:text-3xl font-black font-outfit tabular-nums mt-1">
              {fmtMoney(realPower)}
            </p>
            <p className={`text-xs mt-1 ${theme.highlightSub}`}>
              Ajustado por {fmtPct(inflation)} de inflación durante {years} años
            </p>
          </div>

          <div className={`rounded-xl border p-4 ${theme.softCard}`}>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Capital nominal final
            </span>
            <p className={`text-2xl sm:text-3xl font-black font-outfit tabular-nums mt-1 ${theme.softValue}`}>
              {fmtMoney(finalNominal)}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Rentabilidad neta tras TER: {fmtPct(netRate, 2)} anual
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="block text-xs font-semibold text-slate-500">Total aportado</span>
            <p className="text-base sm:text-lg font-extrabold font-outfit text-slate-900 tabular-nums mt-0.5">
              {fmtMoney(totalContributed)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="block text-xs font-semibold text-slate-500">
              Interés compuesto generado
            </span>
            <p className={`text-base sm:text-lg font-extrabold font-outfit tabular-nums mt-0.5 ${theme.softValue}`}>
              {fmtMoney(interestGenerated)}
            </p>
          </div>
          <div className="rounded-xl border border-rose-200/80 bg-rose-50/50 p-3.5">
            <span className="block text-xs font-semibold text-rose-700">
              Coste acumulado del TER
            </span>
            <p className="text-base sm:text-lg font-extrabold font-outfit text-rose-800 tabular-nums mt-0.5">
              {fmtMoney(terCost)}
            </p>
          </div>
        </div>

        <ProportionalBar
          segments={[
            {
              label: 'Capital aportado',
              pct: contribPct,
              colorClass: 'bg-slate-400',
              displayValue: `${fmtPct(contribPct)} (${fmtMoney(totalContributed)})`,
            },
            {
              label: 'Interés compuesto',
              pct: interestPct,
              colorClass: theme.barPrimary,
              displayValue: `${fmtPct(interestPct)} (${fmtMoney(Math.max(0, interestGenerated))})`,
            },
          ]}
        />
      </>
    );
  };

  const renderBudget503020 = () => {
    const netIncome = clamp(values.netIncome, 2000, 0, 100000);
    const needsPct = clamp(values.needsPct, 50, 0, 100);
    const wantsPct = clamp(values.wantsPct, 30, 0, 100);
    const savingsPct = clamp(values.savingsPct, 20, 0, 100);

    const sumPct = Math.round((needsPct + wantsPct + savingsPct) * 10) / 10;
    const isBalanced = Math.abs(sumPct - 100) < 0.05;

    const needsAmt = (netIncome * needsPct) / 100;
    const wantsAmt = (netIncome * wantsPct) / 100;
    const savingsAmt = (netIncome * savingsPct) / 100;
    const savings12m = savingsAmt * 12;
    const emergency6mTarget = needsAmt * 6;
    const monthsToEmergency =
      savingsAmt > 0 ? Math.ceil(emergency6mTarget / savingsAmt) : null;

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <FieldInput
            id={`${uid}-budget-income`}
            label="Ingreso neto mensual"
            value={values.netIncome}
            onChange={(v) => updateField('netIncome', v)}
            min={0}
            max={20000}
            step={100}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-budget-needs`}
            label="Esenciales"
            value={values.needsPct}
            onChange={(v) => updateField('needsPct', v)}
            min={0}
            max={100}
            step={1}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-budget-wants`}
            label="Estilo de vida"
            value={values.wantsPct}
            onChange={(v) => updateField('wantsPct', v)}
            min={0}
            max={100}
            step={1}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-budget-savings`}
            label="Ahorro / Inversión"
            value={values.savingsPct}
            onChange={(v) => updateField('savingsPct', v)}
            min={0}
            max={100}
            step={1}
            suffix="%"
            theme={theme}
          />
        </div>

        {!isBalanced && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              La suma de tus porcentajes es{' '}
              <strong className="font-bold tabular-nums">{fmtPct(sumPct)}</strong>.
              Ajústalos para que sumen exactamente <strong>100 %</strong> de tus ingresos netos.
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Gastos esenciales ({fmtPct(needsPct)})
            </span>
            <p className="text-xl sm:text-2xl font-black font-outfit text-slate-900 tabular-nums mt-1">
              {fmtMoney(needsAmt)}
              <span className="text-xs font-semibold text-slate-500"> / mes</span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Deseos y ocio ({fmtPct(wantsPct)})
            </span>
            <p className="text-xl sm:text-2xl font-black font-outfit text-slate-900 tabular-nums mt-1">
              {fmtMoney(wantsAmt)}
              <span className="text-xs font-semibold text-slate-500"> / mes</span>
            </p>
          </div>
          <div className={`rounded-xl border p-4 ${theme.highlightCard}`}>
            <span className={`block text-xs font-bold uppercase tracking-wider ${theme.highlightSub}`}>
              Ahorro e inversión ({fmtPct(savingsPct)})
            </span>
            <p className="text-xl sm:text-2xl font-black font-outfit tabular-nums mt-1">
              {fmtMoney(savingsAmt)}
              <span className={`text-xs font-semibold ${theme.highlightSub}`}> / mes</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className={`rounded-xl border p-4 ${theme.softCard}`}>
            <span className="block text-xs font-semibold text-slate-600">
              Ahorro acumulado en 12 meses
            </span>
            <p className={`text-xl font-extrabold font-outfit tabular-nums mt-0.5 ${theme.softValue}`}>
              {fmtMoney(savings12m)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="block text-xs font-semibold text-slate-600">
              Tiempo para fondo de emergencia (6 meses esenciales: {fmtMoney(emergency6mTarget)})
            </span>
            <p className="text-xl font-extrabold font-outfit text-slate-900 tabular-nums mt-0.5">
              {monthsToEmergency !== null
                ? `${monthsToEmergency} ${monthsToEmergency === 1 ? 'mes' : 'meses'}`
                : 'Sin ahorro mensual'}
            </p>
          </div>
        </div>

        <ProportionalBar
          segments={[
            {
              label: 'Esenciales',
              pct: needsPct,
              colorClass: 'bg-slate-600',
              displayValue: `${fmtPct(needsPct)} (${fmtMoney(needsAmt)})`,
            },
            {
              label: 'Deseos',
              pct: wantsPct,
              colorClass: 'bg-amber-400',
              displayValue: `${fmtPct(wantsPct)} (${fmtMoney(wantsAmt)})`,
            },
            {
              label: 'Ahorro',
              pct: savingsPct,
              colorClass: theme.barPrimary,
              displayValue: `${fmtPct(savingsPct)} (${fmtMoney(savingsAmt)})`,
            },
          ]}
        />
      </>
    );
  };

  const renderRetirement = () => {
    const desiredMonthly = clamp(values.desiredMonthly, 2000, 0, 50000);
    const publicPension = clamp(values.publicPension, 1300, 0, 50000);
    const withdrawalRate = clamp(values.withdrawalRate, 4, 0.5, 12);

    const monthlyGap = Math.max(0, desiredMonthly - publicPension);
    const annualGap = monthlyGap * 12;
    const targetCapital = annualGap / (withdrawalRate / 100);

    const bucket1 = Math.min(targetCapital, annualGap * 2);
    const bucket2 = Math.min(Math.max(0, targetCapital - bucket1), annualGap * 4);
    const bucket3 = Math.max(0, targetCapital - bucket1 - bucket2);

    const b1Pct = targetCapital > 0 ? (bucket1 / targetCapital) * 100 : 0;
    const b2Pct = targetCapital > 0 ? (bucket2 / targetCapital) * 100 : 0;
    const b3Pct = targetCapital > 0 ? (bucket3 / targetCapital) * 100 : 0;

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <FieldInput
            id={`${uid}-ret-desired`}
            label="Gasto mensual deseado"
            value={values.desiredMonthly}
            onChange={(v) => updateField('desiredMonthly', v)}
            min={500}
            max={12000}
            step={100}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-ret-pension`}
            label="Pensión pública estimada"
            value={values.publicPension}
            onChange={(v) => updateField('publicPension', v)}
            min={0}
            max={8000}
            step={50}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-ret-swr`}
            label="Tasa de retiro segura"
            value={values.withdrawalRate}
            onChange={(v) => updateField('withdrawalRate', v)}
            min={2}
            max={7}
            step={0.1}
            suffix="%"
            theme={theme}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className={`rounded-xl border p-4 ${theme.softCard}`}>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Brecha mensual a cubrir
            </span>
            <p className={`text-2xl sm:text-3xl font-black font-outfit tabular-nums mt-1 ${theme.softValue}`}>
              {fmtMoney(monthlyGap)}
              <span className="text-xs font-semibold text-slate-600"> / mes</span>
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {monthlyGap === 0
                ? 'Tu pensión pública cubre tu gasto objetivo mensual.'
                : `${fmtMoney(annualGap)} al año a complementar con tu cartera.`}
            </p>
          </div>

          <div className={`rounded-xl border p-4 ${theme.highlightCard}`}>
            <span className={`block text-xs font-bold uppercase tracking-wider ${theme.highlightSub}`}>
              Capital objetivo (regla {fmtPct(withdrawalRate)})
            </span>
            <p className="text-2xl sm:text-3xl font-black font-outfit tabular-nums mt-1">
              {fmtMoney(targetCapital)}
            </p>
            <p className={`text-xs mt-1 ${theme.highlightSub}`}>
              Equivalente a {(100 / withdrawalRate).toFixed(1)} veces tu brecha anual
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="block text-xs font-bold text-slate-700">
              Cubo 1 · Efectivo (2 años)
            </span>
            <p className="text-lg font-extrabold font-outfit text-slate-900 tabular-nums mt-0.5">
              {fmtMoney(bucket1)}
            </p>
            <span className="text-[11px] text-slate-500">Liquidez inmediata sin volatilidad</span>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="block text-xs font-bold text-slate-700">
              Cubo 2 · Bonos (4 años)
            </span>
            <p className="text-lg font-extrabold font-outfit text-slate-900 tabular-nums mt-0.5">
              {fmtMoney(bucket2)}
            </p>
            <span className="text-[11px] text-slate-500">Renta fija corta y media duración</span>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="block text-xs font-bold text-slate-700">
              Cubo 3 · Crecimiento (resto)
            </span>
            <p className={`text-lg font-extrabold font-outfit tabular-nums mt-0.5 ${theme.softValue}`}>
              {fmtMoney(bucket3)}
            </p>
            <span className="text-[11px] text-slate-500">Renta variable global frente a inflación</span>
          </div>
        </div>

        {targetCapital > 0 && (
          <ProportionalBar
            segments={[
              {
                label: 'Cubo 1 (Efectivo)',
                pct: b1Pct,
                colorClass: 'bg-slate-500',
                displayValue: `${fmtPct(b1Pct)} (${fmtMoney(bucket1)})`,
              },
              {
                label: 'Cubo 2 (Bonos)',
                pct: b2Pct,
                colorClass: 'bg-amber-400',
                displayValue: `${fmtPct(b2Pct)} (${fmtMoney(bucket2)})`,
              },
              {
                label: 'Cubo 3 (Crecimiento)',
                pct: b3Pct,
                colorClass: theme.barPrimary,
                displayValue: `${fmtPct(b3Pct)} (${fmtMoney(bucket3)})`,
              },
            ]}
          />
        )}
      </>
    );
  };

  const renderFreelanceRate = () => {
    const targetNetAnnual = clamp(values.targetNetAnnual, 36000, 0, 500000);
    const annualExpenses = clamp(values.annualExpenses, 4800, 0, 200000);
    const taxPct = clamp(values.taxPct, 28, 0, 70);
    const billableWeeks = clamp(values.billableWeeks, 44, 1, 52);
    const billableHoursWeek = clamp(values.billableHoursWeek, 25, 1, 60);

    const preTaxProfit = targetNetAnnual / (1 - taxPct / 100);
    const estimatedTaxes = preTaxProfit - targetNetAnnual;
    const grossBilling = preTaxProfit + annualExpenses;
    const totalBillableHours = billableWeeks * billableHoursWeek;
    const minRate = totalBillableHours > 0 ? grossBilling / totalBillableHours : 0;
    const recommendedRate = minRate * 1.2;

    const base = Math.max(1, grossBilling);
    const netPct = (targetNetAnnual / base) * 100;
    const taxesBarPct = (estimatedTaxes / base) * 100;
    const expPct = (annualExpenses / base) * 100;

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <FieldInput
            id={`${uid}-fl-net`}
            label="Neto anual objetivo"
            value={values.targetNetAnnual}
            onChange={(v) => updateField('targetNetAnnual', v)}
            min={6000}
            max={150000}
            step={1000}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-fl-exp`}
            label="Gastos anuales negocio"
            value={values.annualExpenses}
            onChange={(v) => updateField('annualExpenses', v)}
            min={0}
            max={50000}
            step={300}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-fl-tax`}
            label="Impuestos efectivos"
            value={values.taxPct}
            onChange={(v) => updateField('taxPct', v)}
            min={0}
            max={60}
            step={1}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-fl-weeks`}
            label="Semanas facturables / año"
            value={values.billableWeeks}
            onChange={(v) => updateField('billableWeeks', v)}
            min={10}
            max={52}
            step={1}
            suffix="sem"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-fl-hours`}
            label="Horas facturables / sem"
            value={values.billableHoursWeek}
            onChange={(v) => updateField('billableHoursWeek', v)}
            min={5}
            max={50}
            step={1}
            suffix="h"
            theme={theme}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Facturación bruta anual
            </span>
            <p className="text-xl sm:text-2xl font-black font-outfit text-slate-900 tabular-nums mt-1">
              {fmtMoney(grossBilling)}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {INT_FMT.format(totalBillableHours)} horas facturables al año
            </p>
          </div>

          <div className={`rounded-xl border p-4 ${theme.highlightCard}`}>
            <span className={`block text-xs font-bold uppercase tracking-wider ${theme.highlightSub}`}>
              Tarifa horaria mínima real
            </span>
            <p className="text-2xl sm:text-3xl font-black font-outfit tabular-nums mt-1">
              {fmtMoneyHourly(minRate)}
            </p>
            <p className={`text-xs mt-1 ${theme.highlightSub}`}>
              Punto de equilibrio sin margen extra
            </p>
          </div>

          <div className={`rounded-xl border p-4 ${theme.softCard}`}>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Tarifa recomendada (+20 %)
            </span>
            <p className={`text-2xl sm:text-3xl font-black font-outfit tabular-nums mt-1 ${theme.softValue}`}>
              {fmtMoneyHourly(recommendedRate)}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Absorbe huecos entre proyectos y negociación
            </p>
          </div>
        </div>

        <ProportionalBar
          segments={[
            {
              label: 'Neto objetivo',
              pct: netPct,
              colorClass: theme.barPrimary,
              displayValue: `${fmtPct(netPct)} (${fmtMoney(targetNetAnnual)})`,
            },
            {
              label: 'Impuestos',
              pct: taxesBarPct,
              colorClass: 'bg-rose-400',
              displayValue: `${fmtPct(taxesBarPct)} (${fmtMoney(estimatedTaxes)})`,
            },
            {
              label: 'Gastos fijos',
              pct: expPct,
              colorClass: 'bg-amber-400',
              displayValue: `${fmtPct(expPct)} (${fmtMoney(annualExpenses)})`,
            },
          ]}
        />
      </>
    );
  };

  const renderMortgage = () => {
    const price = clamp(values.price, 180000, 10000, 5000000);
    const downPct = clamp(values.downPct, 20, 0, 100);
    const closingPct = clamp(values.closingPct, 10, 0, 25);
    const interestRate = clamp(values.interestRate, 3.5, 0, 15);
    const years = clamp(values.years, 25, 1, 40);
    const monthlyRent = clamp(values.monthlyRent, 950, 0, 50000);
    const annualCosts = clamp(values.annualCosts, 2400, 0, 100000);

    const downPayment = (price * downPct) / 100;
    const closingCosts = (price * closingPct) / 100;
    const initialCapital = downPayment + closingCosts;
    const loanAmount = Math.max(0, price - downPayment);
    const n = Math.max(1, Math.round(years * 12));
    const r = interestRate / 100 / 12;

    let monthlyPayment = 0;
    if (loanAmount > 0) {
      if (r <= 1e-9) {
        monthlyPayment = loanAmount / n;
      } else {
        const pow = Math.pow(1 + r, n);
        monthlyPayment = (loanAmount * r * pow) / (pow - 1);
      }
    }

    const annualRent = monthlyRent * 12;
    const monthlyCosts = annualCosts / 12;
    const noi = annualRent - annualCosts;
    const monthlyCashflow = monthlyRent - monthlyCosts - monthlyPayment;
    const annualCashflow = monthlyCashflow * 12;
    const totalAcquisition = price + closingCosts;

    const grossYield = price > 0 ? (annualRent / price) * 100 : 0;
    const capRate = totalAcquisition > 0 ? (noi / totalAcquisition) * 100 : 0;
    const cashOnCash = initialCapital > 0 ? (annualCashflow / initialCapital) * 100 : 0;

    const rentBase = Math.max(1, monthlyPayment + monthlyCosts + Math.max(0, monthlyCashflow));
    const mortgagePct = (monthlyPayment / rentBase) * 100;
    const costsPct = (monthlyCosts / rentBase) * 100;
    const cfPct = (Math.max(0, monthlyCashflow) / rentBase) * 100;

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <FieldInput
            id={`${uid}-m-price`}
            label="Precio del inmueble"
            value={values.price}
            onChange={(v) => updateField('price', v)}
            min={30000}
            max={1000000}
            step={5000}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-m-down`}
            label="Entrada aportada"
            value={values.downPct}
            onChange={(v) => updateField('downPct', v)}
            min={0}
            max={100}
            step={1}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-m-close`}
            label="Impuestos y gastos compra"
            value={values.closingPct}
            onChange={(v) => updateField('closingPct', v)}
            min={0}
            max={20}
            step={0.5}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-m-rate`}
            label="Tipo de interés anual"
            value={values.interestRate}
            onChange={(v) => updateField('interestRate', v)}
            min={0}
            max={10}
            step={0.1}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-m-years`}
            label="Plazo hipoteca"
            value={values.years}
            onChange={(v) => updateField('years', v)}
            min={5}
            max={40}
            step={1}
            suffix="años"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-m-rent`}
            label="Alquiler mensual bruto"
            value={values.monthlyRent}
            onChange={(v) => updateField('monthlyRent', v)}
            min={0}
            max={6000}
            step={50}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-m-costs`}
            label="Gastos anuales (IBI, seguros, vacancia)"
            value={values.annualCosts}
            onChange={(v) => updateField('annualCosts', v)}
            min={0}
            max={20000}
            step={100}
            suffix="€"
            theme={theme}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Capital inicial necesario
            </span>
            <p className="text-xl sm:text-2xl font-black font-outfit text-slate-900 tabular-nums mt-1">
              {fmtMoney(initialCapital)}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Entrada {fmtMoney(downPayment)} + gastos {fmtMoney(closingCosts)}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Cuota hipotecaria mensual
            </span>
            <p className="text-xl sm:text-2xl font-black font-outfit text-slate-900 tabular-nums mt-1">
              {fmtMoney(monthlyPayment)}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Préstamo de {fmtMoney(loanAmount)} (fórmula francesa)
            </p>
          </div>

          <div
            className={`rounded-xl border p-4 ${
              monthlyCashflow >= 0
                ? theme.highlightCard
                : 'bg-rose-600 text-white border-rose-600'
            }`}
          >
            <span className="block text-xs font-bold uppercase tracking-wider opacity-90">
              Cashflow mensual (antes de IRPF)
            </span>
            <p className="text-xl sm:text-2xl font-black font-outfit tabular-nums mt-1">
              {monthlyCashflow > 0 ? `+${fmtMoney(monthlyCashflow)}` : fmtMoney(monthlyCashflow)}
            </p>
            <p className="text-xs opacity-90 mt-1">
              {monthlyCashflow >= 0
                ? `${fmtMoney(annualCashflow)} netos al año`
                : `Requiere aportar ${fmtMoney(Math.abs(monthlyCashflow))} al mes`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <span className="block text-xs font-semibold text-slate-500">
              Rentabilidad bruta
            </span>
            <p className="text-lg font-extrabold font-outfit text-slate-900 tabular-nums mt-0.5">
              {fmtPct(grossYield, 2)}
            </p>
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.softCard}`}>
            <span className="block text-xs font-semibold text-slate-600">
              Cap Rate (neta sobre inversión)
            </span>
            <p className={`text-lg font-extrabold font-outfit tabular-nums mt-0.5 ${theme.softValue}`}>
              {fmtPct(capRate, 2)}
            </p>
          </div>
          <div className={`rounded-xl border p-3.5 ${theme.softCard}`}>
            <span className="block text-xs font-semibold text-slate-600">
              Cash-on-Cash anual
            </span>
            <p
              className={`text-lg font-extrabold font-outfit tabular-nums mt-0.5 ${
                cashOnCash >= 0 ? theme.softValue : 'text-rose-700'
              }`}
            >
              {fmtPct(cashOnCash, 2)}
            </p>
          </div>
        </div>

        <ProportionalBar
          segments={[
            {
              label: 'Cuota hipoteca',
              pct: mortgagePct,
              colorClass: 'bg-slate-600',
              displayValue: fmtMoney(monthlyPayment),
            },
            {
              label: 'Gastos operativos',
              pct: costsPct,
              colorClass: 'bg-amber-400',
              displayValue: fmtMoney(monthlyCosts),
            },
            {
              label: 'Cashflow positivo',
              pct: cfPct,
              colorClass: theme.barPrimary,
              displayValue: fmtMoney(Math.max(0, monthlyCashflow)),
            },
          ]}
        />
      </>
    );
  };

  const renderBarbell = () => {
    const totalCapital = clamp(values.totalCapital, 50000, 0, 10000000);
    const safePct = clamp(values.safePct, 85, 0, 100);
    const safeYield = clamp(values.safeYield, 3.2, 0, 15);
    const riskyDrawdown = clamp(values.riskyDrawdown, 50, 0, 100);

    const riskyPct = 100 - safePct;
    const safeCapital = (totalCapital * safePct) / 100;
    const riskyCapital = (totalCapital * riskyPct) / 100;
    const safeAnnualIncome = (safeCapital * safeYield) / 100;
    const riskyLoss = (riskyCapital * riskyDrawdown) / 100;

    const floorWithoutYield = safeCapital + (riskyCapital - riskyLoss);
    const guaranteedFloor = floorWithoutYield + safeAnnualIncome;
    const maxTotalLossPct =
      totalCapital > 0 ? ((totalCapital - floorWithoutYield) / totalCapital) * 100 : 0;

    return (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <FieldInput
            id={`${uid}-bb-total`}
            label="Patrimonio total"
            value={values.totalCapital}
            onChange={(v) => updateField('totalCapital', v)}
            min={1000}
            max={500000}
            step={1000}
            suffix="€"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-bb-safe`}
            label="Peso pata segura"
            value={values.safePct}
            onChange={(v) => updateField('safePct', v)}
            min={0}
            max={100}
            step={1}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-bb-yield`}
            label="Rendimiento pata segura"
            value={values.safeYield}
            onChange={(v) => updateField('safeYield', v)}
            min={0}
            max={10}
            step={0.1}
            suffix="%"
            theme={theme}
          />
          <FieldInput
            id={`${uid}-bb-dd`}
            label="Caída de estrés pata riesgo"
            value={values.riskyDrawdown}
            onChange={(v) => updateField('riskyDrawdown', v)}
            min={0}
            max={100}
            step={5}
            suffix="%"
            theme={theme}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className={`rounded-xl border p-4 ${theme.highlightCard}`}>
            <span className={`block text-xs font-bold uppercase tracking-wider ${theme.highlightSub}`}>
              Suelo patrimonial garantizado (1 año)
            </span>
            <p className="text-2xl sm:text-3xl font-black font-outfit tabular-nums mt-1">
              {fmtMoney(guaranteedFloor)}
            </p>
            <p className={`text-xs mt-1 ${theme.highlightSub}`}>
              Incluye +{fmtMoney(safeAnnualIncome)}/año de colchón de la pata segura
            </p>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
            <span className="block text-xs font-bold uppercase tracking-wider text-rose-700">
              Pérdida máxima total sobre el patrimonio
            </span>
            <p className="text-2xl sm:text-3xl font-black font-outfit text-rose-800 tabular-nums mt-1">
              -{fmtPct(maxTotalLossPct)}
            </p>
            <p className="text-xs text-rose-900 mt-1">
              Si la pata asimétrica cae un {fmtPct(riskyDrawdown)} (-{fmtMoney(riskyLoss)})
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className={`rounded-xl border p-3.5 ${theme.softCard}`}>
            <span className="block text-xs font-semibold text-slate-600">
              Pata segura ({fmtPct(safePct)})
            </span>
            <p className={`text-lg font-extrabold font-outfit tabular-nums mt-0.5 ${theme.softValue}`}>
              {fmtMoney(safeCapital)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <span className="block text-xs font-semibold text-slate-600">
              Pata asimétrica ({fmtPct(riskyPct)})
            </span>
            <p className="text-lg font-extrabold font-outfit text-slate-900 tabular-nums mt-0.5">
              {fmtMoney(riskyCapital)}
            </p>
          </div>
        </div>

        <ProportionalBar
          segments={[
            {
              label: 'Pata segura',
              pct: safePct,
              colorClass: theme.barPrimary,
              displayValue: `${fmtPct(safePct)} (${fmtMoney(safeCapital)})`,
            },
            {
              label: 'Pata asimétrica',
              pct: riskyPct,
              colorClass: 'bg-amber-400',
              displayValue: `${fmtPct(riskyPct)} (${fmtMoney(riskyCapital)})`,
            },
          ]}
        />
      </>
    );
  };

  return (
    <div
      className={`not-prose guide-widget my-6 rounded-2xl border bg-white shadow-sm overflow-hidden ${theme.border}`}
    >
      {/* Header */}
      <div className={`px-5 py-4 sm:px-6 sm:py-5 ${theme.headerBg}`}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${theme.iconBg}`}
            >
              <Calculator className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${theme.eyebrow}`}
              >
                <SlidersHorizontal className="w-3 h-3" />
                {meta.eyebrow}
              </span>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 font-outfit leading-snug">
                {title || meta.defaultTitle}
              </h4>
              {subtitle && (
                <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-600 transition-colors cursor-pointer shrink-0 ${theme.resetHover}`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restaurar</span>
          </button>
        </div>
      </div>

      {/* Interactive Body */}
      <div className="p-5 sm:p-6 space-y-5">
        {safeMode === 'compound' && renderCompound()}
        {safeMode === 'budget503020' && renderBudget503020()}
        {safeMode === 'retirement' && renderRetirement()}
        {safeMode === 'freelanceRate' && renderFreelanceRate()}
        {safeMode === 'mortgage' && renderMortgage()}
        {safeMode === 'barbell' && renderBarbell()}

        <p className="text-[11px] text-slate-500 leading-relaxed pt-1 border-t border-slate-100">
          Simulación ilustrativa con fines educativos. Los resultados no constituyen asesoramiento financiero ni fiscal personalizado.
        </p>
      </div>
    </div>
  );
}
