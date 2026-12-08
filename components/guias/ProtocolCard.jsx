"use client";

import { useState } from 'react';
import {
  Check,
  Clock,
  Flame,
  Info,
  ListChecks,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

const ACCENT_MAP = {
  teal: {
    border: 'border-teal-200',
    headerBg: 'bg-teal-50/70 border-b border-teal-100',
    iconBg: 'bg-teal-600 text-white',
    pill: 'bg-white border-teal-200 text-teal-800',
    bar: 'bg-teal-500',
    barTrack: 'bg-teal-100',
    progressText: 'text-teal-700',
    stepDoneBg: 'bg-teal-50/60 border-teal-200',
    stepIdleHover: 'hover:border-teal-300 hover:bg-teal-50/30',
    badgeDone: 'bg-teal-600 text-white border-teal-600',
    badgePending: 'bg-white text-teal-700 border-teal-200',
    cueBox: 'bg-teal-50/80 border-teal-100 text-teal-900',
    cueIcon: 'text-teal-600',
    noteBg: 'bg-teal-50/40 border-t border-teal-100',
    noteIcon: 'text-teal-600',
  },
  emerald: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    pill: 'bg-white border-emerald-200 text-emerald-800',
    bar: 'bg-emerald-500',
    barTrack: 'bg-emerald-100',
    progressText: 'text-emerald-700',
    stepDoneBg: 'bg-emerald-50/60 border-emerald-200',
    stepIdleHover: 'hover:border-emerald-300 hover:bg-emerald-50/30',
    badgeDone: 'bg-emerald-600 text-white border-emerald-600',
    badgePending: 'bg-white text-emerald-700 border-emerald-200',
    cueBox: 'bg-emerald-50/80 border-emerald-100 text-emerald-900',
    cueIcon: 'text-emerald-600',
    noteBg: 'bg-emerald-50/40 border-t border-emerald-100',
    noteIcon: 'text-emerald-600',
  },
  green: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    pill: 'bg-white border-emerald-200 text-emerald-800',
    bar: 'bg-emerald-500',
    barTrack: 'bg-emerald-100',
    progressText: 'text-emerald-700',
    stepDoneBg: 'bg-emerald-50/60 border-emerald-200',
    stepIdleHover: 'hover:border-emerald-300 hover:bg-emerald-50/30',
    badgeDone: 'bg-emerald-600 text-white border-emerald-600',
    badgePending: 'bg-white text-emerald-700 border-emerald-200',
    cueBox: 'bg-emerald-50/80 border-emerald-100 text-emerald-900',
    cueIcon: 'text-emerald-600',
    noteBg: 'bg-emerald-50/40 border-t border-emerald-100',
    noteIcon: 'text-emerald-600',
  },
  blue: {
    border: 'border-blue-200',
    headerBg: 'bg-blue-50/70 border-b border-blue-100',
    iconBg: 'bg-blue-600 text-white',
    pill: 'bg-white border-blue-200 text-blue-800',
    bar: 'bg-blue-500',
    barTrack: 'bg-blue-100',
    progressText: 'text-blue-700',
    stepDoneBg: 'bg-blue-50/60 border-blue-200',
    stepIdleHover: 'hover:border-blue-300 hover:bg-blue-50/30',
    badgeDone: 'bg-blue-600 text-white border-blue-600',
    badgePending: 'bg-white text-blue-700 border-blue-200',
    cueBox: 'bg-blue-50/80 border-blue-100 text-blue-900',
    cueIcon: 'text-blue-600',
    noteBg: 'bg-blue-50/40 border-t border-blue-100',
    noteIcon: 'text-blue-600',
  },
  indigo: {
    border: 'border-indigo-200',
    headerBg: 'bg-indigo-50/70 border-b border-indigo-100',
    iconBg: 'bg-indigo-600 text-white',
    pill: 'bg-white border-indigo-200 text-indigo-800',
    bar: 'bg-indigo-500',
    barTrack: 'bg-indigo-100',
    progressText: 'text-indigo-700',
    stepDoneBg: 'bg-indigo-50/60 border-indigo-200',
    stepIdleHover: 'hover:border-indigo-300 hover:bg-indigo-50/30',
    badgeDone: 'bg-indigo-600 text-white border-indigo-600',
    badgePending: 'bg-white text-indigo-700 border-indigo-200',
    cueBox: 'bg-indigo-50/80 border-indigo-100 text-indigo-900',
    cueIcon: 'text-indigo-600',
    noteBg: 'bg-indigo-50/40 border-t border-indigo-100',
    noteIcon: 'text-indigo-600',
  },
  violet: {
    border: 'border-violet-200',
    headerBg: 'bg-violet-50/70 border-b border-violet-100',
    iconBg: 'bg-violet-600 text-white',
    pill: 'bg-white border-violet-200 text-violet-800',
    bar: 'bg-violet-500',
    barTrack: 'bg-violet-100',
    progressText: 'text-violet-700',
    stepDoneBg: 'bg-violet-50/60 border-violet-200',
    stepIdleHover: 'hover:border-violet-300 hover:bg-violet-50/30',
    badgeDone: 'bg-violet-600 text-white border-violet-600',
    badgePending: 'bg-white text-violet-700 border-violet-200',
    cueBox: 'bg-violet-50/80 border-violet-100 text-violet-900',
    cueIcon: 'text-violet-600',
    noteBg: 'bg-violet-50/40 border-t border-violet-100',
    noteIcon: 'text-violet-600',
  },
  amber: {
    border: 'border-amber-200',
    headerBg: 'bg-amber-50/70 border-b border-amber-100',
    iconBg: 'bg-amber-600 text-white',
    pill: 'bg-white border-amber-200 text-amber-900',
    bar: 'bg-amber-500',
    barTrack: 'bg-amber-100',
    progressText: 'text-amber-800',
    stepDoneBg: 'bg-amber-50/60 border-amber-200',
    stepIdleHover: 'hover:border-amber-300 hover:bg-amber-50/30',
    badgeDone: 'bg-amber-600 text-white border-amber-600',
    badgePending: 'bg-white text-amber-800 border-amber-200',
    cueBox: 'bg-amber-50/80 border-amber-100 text-amber-900',
    cueIcon: 'text-amber-600',
    noteBg: 'bg-amber-50/40 border-t border-amber-100',
    noteIcon: 'text-amber-600',
  },
  orange: {
    border: 'border-orange-200',
    headerBg: 'bg-orange-50/70 border-b border-orange-100',
    iconBg: 'bg-orange-600 text-white',
    pill: 'bg-white border-orange-200 text-orange-800',
    bar: 'bg-orange-500',
    barTrack: 'bg-orange-100',
    progressText: 'text-orange-700',
    stepDoneBg: 'bg-orange-50/60 border-orange-200',
    stepIdleHover: 'hover:border-orange-300 hover:bg-orange-50/30',
    badgeDone: 'bg-orange-600 text-white border-orange-600',
    badgePending: 'bg-white text-orange-700 border-orange-200',
    cueBox: 'bg-orange-50/80 border-orange-100 text-orange-900',
    cueIcon: 'text-orange-600',
    noteBg: 'bg-orange-50/40 border-t border-orange-100',
    noteIcon: 'text-orange-600',
  },
  rose: {
    border: 'border-rose-200',
    headerBg: 'bg-rose-50/70 border-b border-rose-100',
    iconBg: 'bg-rose-600 text-white',
    pill: 'bg-white border-rose-200 text-rose-800',
    bar: 'bg-rose-500',
    barTrack: 'bg-rose-100',
    progressText: 'text-rose-700',
    stepDoneBg: 'bg-rose-50/60 border-rose-200',
    stepIdleHover: 'hover:border-rose-300 hover:bg-rose-50/30',
    badgeDone: 'bg-rose-600 text-white border-rose-600',
    badgePending: 'bg-white text-rose-700 border-rose-200',
    cueBox: 'bg-rose-50/80 border-rose-100 text-rose-900',
    cueIcon: 'text-rose-600',
    noteBg: 'bg-rose-50/40 border-t border-rose-100',
    noteIcon: 'text-rose-600',
  },
  pink: {
    border: 'border-pink-200',
    headerBg: 'bg-pink-50/70 border-b border-pink-100',
    iconBg: 'bg-pink-600 text-white',
    pill: 'bg-white border-pink-200 text-pink-800',
    bar: 'bg-pink-500',
    barTrack: 'bg-pink-100',
    progressText: 'text-pink-700',
    stepDoneBg: 'bg-pink-50/60 border-pink-200',
    stepIdleHover: 'hover:border-pink-300 hover:bg-pink-50/30',
    badgeDone: 'bg-pink-600 text-white border-pink-600',
    badgePending: 'bg-white text-pink-700 border-pink-200',
    cueBox: 'bg-pink-50/80 border-pink-100 text-pink-900',
    cueIcon: 'text-pink-600',
    noteBg: 'bg-pink-50/40 border-t border-pink-100',
    noteIcon: 'text-pink-600',
  },
  slate: {
    border: 'border-slate-200',
    headerBg: 'bg-slate-50 border-b border-slate-200',
    iconBg: 'bg-slate-700 text-white',
    pill: 'bg-white border-slate-200 text-slate-700',
    bar: 'bg-slate-600',
    barTrack: 'bg-slate-200',
    progressText: 'text-slate-700',
    stepDoneBg: 'bg-slate-50 border-slate-300',
    stepIdleHover: 'hover:border-slate-300 hover:bg-slate-50/60',
    badgeDone: 'bg-slate-700 text-white border-slate-700',
    badgePending: 'bg-white text-slate-700 border-slate-300',
    cueBox: 'bg-slate-100/80 border-slate-200 text-slate-800',
    cueIcon: 'text-slate-600',
    noteBg: 'bg-slate-50 border-t border-slate-200',
    noteIcon: 'text-slate-600',
  },
};

function normalizeStep(step) {
  if (typeof step === 'string') {
    return { label: step, detail: null, cue: null };
  }
  return {
    label: step?.label || '',
    detail: step?.detail || null,
    cue: step?.cue || null,
  };
}

export default function ProtocolCard({
  title,
  subtitle,
  duration,
  intensity,
  steps = [],
  note,
  accentColor = 'teal',
  interactive = true,
}) {
  const [completed, setCompleted] = useState([]);
  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.teal;
  const normalizedSteps = steps.map(normalizeStep);
  const totalSteps = normalizedSteps.length;
  const completedCount = completed.filter((idx) => idx < totalSteps).length;
  const pct = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const toggleStep = (index) => {
    if (!interactive) return;
    setCompleted((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div
      className={`not-prose guide-widget my-6 rounded-2xl border bg-white shadow-xs overflow-hidden ${theme.border}`}
    >
      {/* Header */}
      <div className={`px-5 py-4 sm:px-6 sm:py-5 ${theme.headerBg}`}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${theme.iconBg}`}
            >
              <ListChecks className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h4 className="text-base sm:text-lg font-bold text-slate-900 font-outfit leading-snug">
                {title}
              </h4>
              {subtitle && (
                <p className="text-sm text-slate-600 leading-relaxed mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {(duration || intensity) && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {duration && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${theme.pill}`}
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{duration}</span>
                </span>
              )}
              {intensity && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${theme.pill}`}
                >
                  <Flame className="w-3.5 h-3.5 shrink-0" />
                  <span>{intensity}</span>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Subtle Progress Bar */}
        {interactive && totalSteps > 0 && (
          <div className="mt-4 pt-3.5 border-t border-slate-200/70">
            <div className="flex items-center justify-between gap-3 text-xs mb-1.5">
              <span className="font-medium text-slate-600">
                Progreso del protocolo:{' '}
                <strong className={`font-bold ${theme.progressText}`}>
                  {completedCount}/{totalSteps}
                </strong>
              </span>
              <div className="flex items-center gap-3">
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setCompleted([])}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reiniciar</span>
                  </button>
                )}
                <span className={`font-bold tabular-nums ${theme.progressText}`}>
                  {pct}%
                </span>
              </div>
            </div>
            <div
              className={`w-full h-1.5 rounded-full overflow-hidden ${theme.barTrack}`}
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progreso de pasos del protocolo"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${theme.bar}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Steps */}
      <div className="p-5 sm:p-6">
        <ol className="space-y-3">
          {normalizedSteps.map((step, idx) => {
            const isDone = interactive && completed.includes(idx);

            const content = (
              <>
                <span
                  className={`w-6 h-6 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                    isDone ? theme.badgeDone : theme.badgePending
                  }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                </span>

                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm sm:text-[15px] font-semibold leading-snug transition-colors ${
                      isDone ? 'text-slate-500 line-through' : 'text-slate-900'
                    }`}
                  >
                    {step.label}
                  </p>
                  {step.detail && (
                    <p
                      className={`text-sm leading-relaxed mt-1 ${
                        isDone ? 'text-slate-400' : 'text-slate-600'
                      }`}
                    >
                      {step.detail}
                    </p>
                  )}
                  {step.cue && (
                    <div
                      className={`mt-2 inline-flex items-start gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs leading-snug ${theme.cueBox}`}
                    >
                      <Sparkles
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${theme.cueIcon}`}
                      />
                      <span>
                        <strong className="font-semibold">Clave:</strong>{' '}
                        {step.cue}
                      </span>
                    </div>
                  )}
                </div>
              </>
            );

            if (interactive) {
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => toggleStep(idx)}
                    aria-pressed={isDone}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isDone
                        ? theme.stepDoneBg
                        : `bg-white border-slate-200 ${theme.stepIdleHover}`
                    }`}
                  >
                    {content}
                  </button>
                </li>
              );
            }

            return (
              <li
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-white"
              >
                {content}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Optional Footer Note */}
      {note && (
        <div className={`px-5 py-3.5 sm:px-6 flex items-start gap-2.5 ${theme.noteBg}`}>
          <Info className={`w-4 h-4 shrink-0 mt-0.5 ${theme.noteIcon}`} />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            {note}
          </p>
        </div>
      )}
    </div>
  );
}
