"use client";

import { useState, useEffect, useCallback } from 'react';
import { Check, CheckCircle2, RotateCcw, Layers, ArrowRight } from 'lucide-react';

const ACCENT_MAP = {
  green: {
    bar: 'bg-emerald-500',
    badgeDone: 'bg-emerald-500 text-white border-emerald-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    labelAccent: 'text-emerald-400',
    doneCard: 'bg-emerald-950/35 border-emerald-500/40 hover:border-emerald-400',
    arrowHover: 'group-hover:text-emerald-400',
    pillHover: 'hover:border-emerald-500/50',
    btnActive: 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-emerald-200 bg-emerald-50/70',
    boxIcon: 'text-emerald-600',
  },
  indigo: {
    bar: 'bg-indigo-500',
    badgeDone: 'bg-indigo-500 text-white border-indigo-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    labelAccent: 'text-indigo-400',
    doneCard: 'bg-indigo-950/35 border-indigo-500/40 hover:border-indigo-400',
    arrowHover: 'group-hover:text-indigo-400',
    pillHover: 'hover:border-indigo-500/50',
    btnActive: 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-indigo-200 bg-indigo-50/70',
    boxIcon: 'text-indigo-600',
  },
  amber: {
    bar: 'bg-amber-500',
    badgeDone: 'bg-amber-500 text-slate-950 border-amber-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    labelAccent: 'text-amber-400',
    doneCard: 'bg-amber-950/35 border-amber-500/40 hover:border-amber-400',
    arrowHover: 'group-hover:text-amber-400',
    pillHover: 'hover:border-amber-500/50',
    btnActive: 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-amber-200 bg-amber-50/70',
    boxIcon: 'text-amber-600',
  },
  blue: {
    bar: 'bg-blue-500',
    badgeDone: 'bg-blue-500 text-white border-blue-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    labelAccent: 'text-blue-400',
    doneCard: 'bg-blue-950/35 border-blue-500/40 hover:border-blue-400',
    arrowHover: 'group-hover:text-blue-400',
    pillHover: 'hover:border-blue-500/50',
    btnActive: 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-blue-200 bg-blue-50/70',
    boxIcon: 'text-blue-600',
  },
  violet: {
    bar: 'bg-violet-500',
    badgeDone: 'bg-violet-500 text-white border-violet-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    labelAccent: 'text-violet-400',
    doneCard: 'bg-violet-950/35 border-violet-500/40 hover:border-violet-400',
    arrowHover: 'group-hover:text-violet-400',
    pillHover: 'hover:border-violet-500/50',
    btnActive: 'bg-violet-600 hover:bg-violet-700 text-white border-violet-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-violet-200 bg-violet-50/70',
    boxIcon: 'text-violet-600',
  },
  teal: {
    bar: 'bg-teal-500',
    badgeDone: 'bg-teal-500 text-white border-teal-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    labelAccent: 'text-teal-400',
    doneCard: 'bg-teal-950/35 border-teal-500/40 hover:border-teal-400',
    arrowHover: 'group-hover:text-teal-400',
    pillHover: 'hover:border-teal-500/50',
    btnActive: 'bg-teal-600 hover:bg-teal-700 text-white border-teal-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-teal-200 bg-teal-50/70',
    boxIcon: 'text-teal-600',
  },
  orange: {
    bar: 'bg-orange-500',
    badgeDone: 'bg-orange-500 text-white border-orange-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    labelAccent: 'text-orange-400',
    doneCard: 'bg-orange-950/35 border-orange-500/40 hover:border-orange-400',
    arrowHover: 'group-hover:text-orange-400',
    pillHover: 'hover:border-orange-500/50',
    btnActive: 'bg-orange-600 hover:bg-orange-700 text-white border-orange-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-orange-200 bg-orange-50/70',
    boxIcon: 'text-orange-600',
  },
  slate: {
    bar: 'bg-slate-400',
    badgeDone: 'bg-slate-600 text-white border-slate-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-slate-500/20 text-slate-200 border-slate-500/40',
    labelAccent: 'text-slate-300',
    doneCard: 'bg-slate-800/70 border-slate-500/50 hover:border-slate-400',
    arrowHover: 'group-hover:text-slate-300',
    pillHover: 'hover:border-slate-500/50',
    btnActive: 'bg-slate-700 hover:bg-slate-800 text-white border-slate-700',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-slate-300 bg-slate-100/80',
    boxIcon: 'text-slate-700',
  },
  emerald: {
    bar: 'bg-emerald-500',
    badgeDone: 'bg-emerald-500 text-white border-emerald-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    labelAccent: 'text-emerald-400',
    doneCard: 'bg-emerald-950/35 border-emerald-500/40 hover:border-emerald-400',
    arrowHover: 'group-hover:text-emerald-400',
    pillHover: 'hover:border-emerald-500/50',
    btnActive: 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-emerald-200 bg-emerald-50/70',
    boxIcon: 'text-emerald-600',
  },
  red: {
    bar: 'bg-red-500',
    badgeDone: 'bg-red-500 text-white border-red-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-red-500/15 text-red-300 border-red-500/30',
    labelAccent: 'text-red-400',
    doneCard: 'bg-red-950/35 border-red-500/40 hover:border-red-400',
    arrowHover: 'group-hover:text-red-400',
    pillHover: 'hover:border-red-500/50',
    btnActive: 'bg-red-600 hover:bg-red-700 text-white border-red-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-red-200 bg-red-50/70',
    boxIcon: 'text-red-600',
  },
  rose: {
    bar: 'bg-rose-500',
    badgeDone: 'bg-rose-500 text-white border-rose-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    labelAccent: 'text-rose-400',
    doneCard: 'bg-rose-950/35 border-rose-500/40 hover:border-rose-400',
    arrowHover: 'group-hover:text-rose-400',
    pillHover: 'hover:border-rose-500/50',
    btnActive: 'bg-rose-600 hover:bg-rose-700 text-white border-rose-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-rose-200 bg-rose-50/70',
    boxIcon: 'text-rose-600',
  },
  pink: {
    bar: 'bg-pink-500',
    badgeDone: 'bg-pink-500 text-white border-pink-500',
    badgePending: 'bg-slate-800 text-slate-300 border-slate-700',
    levelTag: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    labelAccent: 'text-pink-400',
    doneCard: 'bg-pink-950/35 border-pink-500/40 hover:border-pink-400',
    arrowHover: 'group-hover:text-pink-400',
    pillHover: 'hover:border-pink-500/50',
    btnActive: 'bg-pink-600 hover:bg-pink-700 text-white border-pink-600',
    btnIdle: 'bg-slate-900 hover:bg-slate-800 text-white border-slate-900',
    boxBorder: 'border-pink-200 bg-pink-50/70',
    boxIcon: 'text-pink-600',
  },
};

function readProgress(storageKey) {
  try {
    const raw = window.localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeProgress(storageKey, guideSlug, list) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(list));
    window.dispatchEvent(
      new CustomEvent('guide-progress-update', { detail: { guideSlug } })
    );
  } catch {
    // ignore storage errors (private mode)
  }
}

export function GuideProgressIndex({
  guideSlug,
  levels = [],
  accentColor = 'green',
}) {
  const storageKey = `aldiadetodo_guide_progress_${guideSlug}`;
  const [completed, setCompleted] = useState([]);
  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.green;

  const sync = useCallback(() => {
    setCompleted(readProgress(storageKey));
  }, [storageKey]);

  useEffect(() => {
    sync();
    const handler = (e) => {
      if (!e.detail || e.detail.guideSlug === guideSlug) {
        sync();
      }
    };
    window.addEventListener('guide-progress-update', handler);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('guide-progress-update', handler);
      window.removeEventListener('storage', sync);
    };
  }, [guideSlug, sync]);

  const totalChapters = levels.reduce((acc, lvl) => acc + lvl.chapters.length, 0);
  const completedCount = completed.filter((id) =>
    levels.some((lvl) => lvl.chapters.some((c) => c.id === id))
  ).length;
  const pct = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  const toggleChapter = (chapterId, e) => {
    e.preventDefault();
    e.stopPropagation();
    const current = readProgress(storageKey);
    const next = current.includes(chapterId)
      ? current.filter((x) => x !== chapterId)
      : [...current, chapterId];
    setCompleted(next);
    writeProgress(storageKey, guideSlug, next);
  };

  const resetProgress = () => {
    setCompleted([]);
    writeProgress(storageKey, guideSlug, []);
  };

  return (
    <div className="not-prose guide-widget bg-slate-950 rounded-3xl p-6 sm:p-10 mb-16 border border-slate-800 shadow-2xl relative overflow-hidden">
      <div className="relative z-10">
        {/* Header + Progress Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-slate-800">
          <div>
            <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-2 ${theme.labelAccent}`}>
              <Layers className="w-4 h-4" /> Ruta de Aprendizaje Progresiva
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-outfit tracking-tight">
              Índice Interactivo ({totalChapters} Capítulos)
            </h2>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl px-4 py-3 min-w-[230px]">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1.5">
              <span>Progreso: {completedCount} de {totalChapters}</span>
              <span className={`font-bold ${theme.labelAccent}`}>{pct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${theme.bar}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetProgress}
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> Reiniciar progreso
              </button>
            )}
          </div>
        </div>

        {/* Grouped Levels */}
        <div className="space-y-8">
          {levels.map((lvl) => (
            <div key={lvl.levelNumber} className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${theme.levelTag}`}>
                  Nivel {lvl.levelNumber}
                </span>
                <h3 className="text-lg font-bold text-white font-outfit">
                  {lvl.title}
                </h3>
                {lvl.subtitle && (
                  <span className="text-xs text-slate-400">{lvl.subtitle}</span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {lvl.chapters.map((ch) => {
                  const isDone = completed.includes(ch.id);
                  return (
                    <a
                      key={ch.id}
                      href={ch.href}
                      className={`group flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-all ${
                        isDone
                          ? theme.doneCard
                          : 'bg-slate-900/90 border-slate-800 hover:border-slate-600 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={(e) => toggleChapter(ch.id, e)}
                          title={isDone ? 'Desmarcar capítulo' : 'Marcar como completado'}
                          className={`w-7 h-7 rounded-lg border text-xs font-black flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                            isDone ? theme.badgeDone : theme.badgePending
                          }`}
                        >
                          {isDone ? <Check className="w-4 h-4" /> : ch.num}
                        </button>
                        <span className="text-sm font-semibold text-slate-100 group-hover:text-white leading-snug">
                          {ch.label}
                        </span>
                      </div>
                      <ArrowRight className={`w-4 h-4 text-slate-500 ${theme.arrowHover} group-hover:translate-x-0.5 transition-all shrink-0`} />
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Extra Quick Anchors */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-3 text-xs font-semibold">
          <span className="text-slate-400 uppercase tracking-wider">Además incluye:</span>
          <a href="#proyectos" className={`px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 ${theme.pillHover} hover:text-white transition-colors`}>
            6 Proyectos Prácticos
          </a>
          <a href="#glosario" className={`px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 ${theme.pillHover} hover:text-white transition-colors`}>
            Glosario Interactivo
          </a>
          <a href="#faq" className={`px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 ${theme.pillHover} hover:text-white transition-colors`}>
            Preguntas Frecuentes
          </a>
          <a href="#recursos" className={`px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 ${theme.pillHover} hover:text-white transition-colors`}>
            Recursos Oficiales
          </a>
        </div>
      </div>
    </div>
  );
}

export function ChapterCompleteButton({
  guideSlug,
  chapterId,
  objective,
  accentColor = 'green',
}) {
  const storageKey = `aldiadetodo_guide_progress_${guideSlug}`;
  const [isDone, setIsDone] = useState(false);
  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.green;

  const sync = useCallback(() => {
    const current = readProgress(storageKey);
    setIsDone(current.includes(chapterId));
  }, [storageKey, chapterId]);

  useEffect(() => {
    sync();
    const handler = (e) => {
      if (!e.detail || e.detail.guideSlug === guideSlug) {
        sync();
      }
    };
    window.addEventListener('guide-progress-update', handler);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('guide-progress-update', handler);
      window.removeEventListener('storage', sync);
    };
  }, [guideSlug, sync]);

  const handleToggle = () => {
    const current = readProgress(storageKey);
    const next = current.includes(chapterId)
      ? current.filter((x) => x !== chapterId)
      : [...current, chapterId];
    setIsDone(!isDone);
    writeProgress(storageKey, guideSlug, next);
  };

  return (
    <div className={`not-prose guide-widget mt-6 mb-12 rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${theme.boxBorder}`}>
      <div className="flex items-start gap-3">
        <CheckCircle2 className={`w-5 h-5 mt-0.5 shrink-0 ${theme.boxIcon}`} />
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
            Objetivo del capítulo
          </span>
          <p className="text-sm font-medium text-slate-800">{objective}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleToggle}
        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer shrink-0 ${
          isDone ? theme.btnActive : theme.btnIdle
        }`}
      >
        <Check className="w-4 h-4" />
        <span>{isDone ? 'Capítulo completado' : 'Marcar como completado'}</span>
      </button>
    </div>
  );
}
