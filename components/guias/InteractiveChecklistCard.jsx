"use client";

import { useState, useEffect, useId, useMemo } from 'react';
import { Check, CheckCircle2, ClipboardCheck, RotateCcw } from 'lucide-react';

const ACCENT_MAP = {
  indigo: {
    border: 'border-indigo-200',
    headerBg: 'bg-indigo-50/70 border-b border-indigo-100',
    iconBg: 'bg-indigo-600 text-white',
    eyebrow: 'text-indigo-700',
    bar: 'bg-indigo-600',
    barTrack: 'bg-indigo-100',
    progressText: 'text-indigo-700',
    rowChecked: 'bg-indigo-50/60 border-indigo-200',
    rowHover: 'hover:border-indigo-300 hover:bg-indigo-50/30',
    boxChecked: 'bg-indigo-600 border-indigo-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-indigo-500',
    tag: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    doneBanner: 'bg-indigo-50/70 border-t border-indigo-100 text-indigo-900',
    doneIcon: 'text-indigo-600',
  },
  violet: {
    border: 'border-violet-200',
    headerBg: 'bg-violet-50/70 border-b border-violet-100',
    iconBg: 'bg-violet-600 text-white',
    eyebrow: 'text-violet-700',
    bar: 'bg-violet-600',
    barTrack: 'bg-violet-100',
    progressText: 'text-violet-700',
    rowChecked: 'bg-violet-50/60 border-violet-200',
    rowHover: 'hover:border-violet-300 hover:bg-violet-50/30',
    boxChecked: 'bg-violet-600 border-violet-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-violet-500',
    tag: 'bg-violet-50 text-violet-800 border-violet-200',
    doneBanner: 'bg-violet-50/70 border-t border-violet-100 text-violet-900',
    doneIcon: 'text-violet-600',
  },
  emerald: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    bar: 'bg-emerald-600',
    barTrack: 'bg-emerald-100',
    progressText: 'text-emerald-700',
    rowChecked: 'bg-emerald-50/60 border-emerald-200',
    rowHover: 'hover:border-emerald-300 hover:bg-emerald-50/30',
    boxChecked: 'bg-emerald-600 border-emerald-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-emerald-500',
    tag: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    doneBanner: 'bg-emerald-50/70 border-t border-emerald-100 text-emerald-900',
    doneIcon: 'text-emerald-600',
  },
  teal: {
    border: 'border-teal-200',
    headerBg: 'bg-teal-50/70 border-b border-teal-100',
    iconBg: 'bg-teal-600 text-white',
    eyebrow: 'text-teal-700',
    bar: 'bg-teal-600',
    barTrack: 'bg-teal-100',
    progressText: 'text-teal-700',
    rowChecked: 'bg-teal-50/60 border-teal-200',
    rowHover: 'hover:border-teal-300 hover:bg-teal-50/30',
    boxChecked: 'bg-teal-600 border-teal-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-teal-500',
    tag: 'bg-teal-50 text-teal-800 border-teal-200',
    doneBanner: 'bg-teal-50/70 border-t border-teal-100 text-teal-900',
    doneIcon: 'text-teal-600',
  },
  amber: {
    border: 'border-amber-200',
    headerBg: 'bg-amber-50/70 border-b border-amber-100',
    iconBg: 'bg-amber-600 text-white',
    eyebrow: 'text-amber-800',
    bar: 'bg-amber-500',
    barTrack: 'bg-amber-100',
    progressText: 'text-amber-800',
    rowChecked: 'bg-amber-50/60 border-amber-200',
    rowHover: 'hover:border-amber-300 hover:bg-amber-50/30',
    boxChecked: 'bg-amber-600 border-amber-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-amber-500',
    tag: 'bg-amber-50 text-amber-900 border-amber-200',
    doneBanner: 'bg-amber-50/70 border-t border-amber-100 text-amber-950',
    doneIcon: 'text-amber-600',
  },
  orange: {
    border: 'border-orange-200',
    headerBg: 'bg-orange-50/70 border-b border-orange-100',
    iconBg: 'bg-orange-600 text-white',
    eyebrow: 'text-orange-700',
    bar: 'bg-orange-600',
    barTrack: 'bg-orange-100',
    progressText: 'text-orange-700',
    rowChecked: 'bg-orange-50/60 border-orange-200',
    rowHover: 'hover:border-orange-300 hover:bg-orange-50/30',
    boxChecked: 'bg-orange-600 border-orange-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-orange-500',
    tag: 'bg-orange-50 text-orange-800 border-orange-200',
    doneBanner: 'bg-orange-50/70 border-t border-orange-100 text-orange-900',
    doneIcon: 'text-orange-600',
  },
  rose: {
    border: 'border-rose-200',
    headerBg: 'bg-rose-50/70 border-b border-rose-100',
    iconBg: 'bg-rose-600 text-white',
    eyebrow: 'text-rose-700',
    bar: 'bg-rose-600',
    barTrack: 'bg-rose-100',
    progressText: 'text-rose-700',
    rowChecked: 'bg-rose-50/60 border-rose-200',
    rowHover: 'hover:border-rose-300 hover:bg-rose-50/30',
    boxChecked: 'bg-rose-600 border-rose-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-rose-500',
    tag: 'bg-rose-50 text-rose-800 border-rose-200',
    doneBanner: 'bg-rose-50/70 border-t border-rose-100 text-rose-900',
    doneIcon: 'text-rose-600',
  },
  slate: {
    border: 'border-slate-200',
    headerBg: 'bg-slate-50 border-b border-slate-200',
    iconBg: 'bg-slate-700 text-white',
    eyebrow: 'text-slate-600',
    bar: 'bg-slate-700',
    barTrack: 'bg-slate-200',
    progressText: 'text-slate-700',
    rowChecked: 'bg-slate-50 border-slate-300',
    rowHover: 'hover:border-slate-300 hover:bg-slate-50/60',
    boxChecked: 'bg-slate-700 border-slate-700 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-slate-500',
    tag: 'bg-slate-100 text-slate-700 border-slate-200',
    doneBanner: 'bg-slate-100/80 border-t border-slate-200 text-slate-900',
    doneIcon: 'text-slate-700',
  },
  blue: {
    border: 'border-blue-200',
    headerBg: 'bg-blue-50/70 border-b border-blue-100',
    iconBg: 'bg-blue-600 text-white',
    eyebrow: 'text-blue-700',
    bar: 'bg-blue-600',
    barTrack: 'bg-blue-100',
    progressText: 'text-blue-700',
    rowChecked: 'bg-blue-50/60 border-blue-200',
    rowHover: 'hover:border-blue-300 hover:bg-blue-50/30',
    boxChecked: 'bg-blue-600 border-blue-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-blue-500',
    tag: 'bg-blue-50 text-blue-800 border-blue-200',
    doneBanner: 'bg-blue-50/70 border-t border-blue-100 text-blue-900',
    doneIcon: 'text-blue-600',
  },
  green: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    bar: 'bg-emerald-600',
    barTrack: 'bg-emerald-100',
    progressText: 'text-emerald-700',
    rowChecked: 'bg-emerald-50/60 border-emerald-200',
    rowHover: 'hover:border-emerald-300 hover:bg-emerald-50/30',
    boxChecked: 'bg-emerald-600 border-emerald-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-emerald-500',
    tag: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    doneBanner: 'bg-emerald-50/70 border-t border-emerald-100 text-emerald-900',
    doneIcon: 'text-emerald-600',
  },
  pink: {
    border: 'border-pink-200',
    headerBg: 'bg-pink-50/70 border-b border-pink-100',
    iconBg: 'bg-pink-600 text-white',
    eyebrow: 'text-pink-700',
    bar: 'bg-pink-600',
    barTrack: 'bg-pink-100',
    progressText: 'text-pink-700',
    rowChecked: 'bg-pink-50/60 border-pink-200',
    rowHover: 'hover:border-pink-300 hover:bg-pink-50/30',
    boxChecked: 'bg-pink-600 border-pink-600 text-white',
    boxUnchecked: 'bg-white border-slate-300',
    ringFocus: 'peer-focus-visible:ring-pink-500',
    tag: 'bg-pink-50 text-pink-800 border-pink-200',
    doneBanner: 'bg-pink-50/70 border-t border-pink-100 text-pink-900',
    doneIcon: 'text-pink-600',
  },
};

function readStoredIds(key) {
  if (!key) return [];
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((entry) => typeof entry === 'string')
      : [];
  } catch {
    return [];
  }
}

function writeStoredIds(key, ids) {
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // ignore storage errors (private mode / quota)
  }
}

export default function InteractiveChecklistCard({
  storageKey,
  title,
  subtitle,
  accentColor = 'indigo',
  items = [],
}) {
  const uid = useId();
  const fullStorageKey = storageKey ? `aldiadetodo_checklist_${storageKey}` : null;

  const normalizedItems = useMemo(
    () =>
      (Array.isArray(items) ? items : []).map((item, idx) => {
        if (typeof item === 'string') {
          return {
            id: `item-${idx}`,
            label: item,
            detail: null,
            tag: null,
          };
        }
        return {
          id: item?.id ? String(item.id) : `item-${idx}`,
          label: item?.label || '',
          detail: item?.detail || null,
          tag: item?.tag || null,
        };
      }),
    [items]
  );

  const [checkedIds, setCheckedIds] = useState([]);

  useEffect(() => {
    if (!fullStorageKey) return undefined;
    setCheckedIds(readStoredIds(fullStorageKey));

    const handleStorage = (event) => {
      if (event.key === fullStorageKey) {
        setCheckedIds(readStoredIds(fullStorageKey));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [fullStorageKey]);

  if (normalizedItems.length === 0) {
    return null;
  }

  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.indigo;
  const validIdSet = new Set(normalizedItems.map((it) => it.id));
  const completedCount = checkedIds.filter((id) => validIdSet.has(id)).length;
  const totalCount = normalizedItems.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isAllDone = totalCount > 0 && completedCount === totalCount;

  const toggleItem = (id) => {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    setCheckedIds(next);
    writeStoredIds(fullStorageKey, next);
  };

  const handleReset = () => {
    setCheckedIds([]);
    writeStoredIds(fullStorageKey, []);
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
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span
                className={`block text-[11px] font-bold uppercase tracking-wider ${theme.eyebrow}`}
              >
                Checklist interactivo
              </span>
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

          {completedCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>
          )}
        </div>

        {/* Progress Counter & Bar */}
        <div className="mt-4 pt-3.5 border-t border-slate-200/70">
          <div className="flex items-center justify-between gap-3 text-xs mb-1.5">
            <span className="font-medium text-slate-600">
              <strong className={`font-bold tabular-nums ${theme.progressText}`}>
                {completedCount} / {totalCount}
              </strong>{' '}
              completados
            </span>
            <span className={`font-bold tabular-nums ${theme.progressText}`}>
              {pct}%
            </span>
          </div>
          <div
            className={`w-full h-2 rounded-full overflow-hidden ${theme.barTrack}`}
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progreso del checklist"
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${theme.bar}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="p-5 sm:p-6">
        <ul className="space-y-2.5">
          {normalizedItems.map((item, idx) => {
            const isChecked = checkedIds.includes(item.id);
            const checkboxId = `${uid}-chk-${idx}`;

            return (
              <li key={`${item.id}-${idx}`}>
                <label
                  htmlFor={checkboxId}
                  className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer select-none ${
                    isChecked
                      ? theme.rowChecked
                      : `bg-white border-slate-200 ${theme.rowHover}`
                  }`}
                >
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleItem(item.id)}
                    className="sr-only peer"
                  />
                  <span
                    aria-hidden="true"
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-offset-1 ${theme.ringFocus} ${
                      isChecked ? theme.boxChecked : theme.boxUnchecked
                    }`}
                  >
                    {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm sm:text-[15px] font-semibold leading-snug transition-colors ${
                          isChecked
                            ? 'text-slate-500 line-through'
                            : 'text-slate-900'
                        }`}
                      >
                        {item.label}
                      </span>
                      {item.tag && (
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${theme.tag}`}
                        >
                          {item.tag}
                        </span>
                      )}
                    </div>
                    {item.detail && (
                      <p
                        className={`text-xs sm:text-sm leading-relaxed mt-1 ${
                          isChecked ? 'text-slate-400' : 'text-slate-600'
                        }`}
                      >
                        {item.detail}
                      </p>
                    )}
                  </div>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Completion Footer */}
      {isAllDone && (
        <div
          className={`px-5 py-3.5 sm:px-6 flex items-center gap-2.5 text-xs sm:text-sm font-semibold ${theme.doneBanner}`}
        >
          <CheckCircle2 className={`w-4 h-4 shrink-0 ${theme.doneIcon}`} />
          <span>
            Checklist completado ({totalCount}/{totalCount}). Tu progreso queda guardado en este navegador.
          </span>
        </div>
      )}
    </div>
  );
}
