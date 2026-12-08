"use client";

import { useState, useEffect, useMemo } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
  Timer,
} from 'lucide-react';

const ACCENT_MAP = {
  teal: {
    border: 'border-teal-200',
    headerBg: 'bg-teal-50/70 border-b border-teal-100',
    iconBg: 'bg-teal-600 text-white',
    pill: 'bg-white border-teal-200 text-teal-800',
    stageBg: 'bg-teal-50/45 border-teal-200/80',
    timerText: 'text-teal-700',
    stepLabel: 'text-teal-700',
    bar: 'bg-teal-500',
    barTrack: 'bg-teal-100',
    btnPrimary: 'bg-teal-600 hover:bg-teal-700 text-white border-teal-600',
    btnSecondary:
      'bg-white hover:bg-teal-50 text-teal-800 border-teal-200 hover:border-teal-300',
    cueBox: 'bg-white border-teal-100 text-teal-900',
    cueIcon: 'text-teal-600',
    rowActive: 'bg-teal-50/80 border-teal-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle: 'bg-white border-slate-200 hover:border-teal-200 hover:bg-teal-50/30',
    badgeActive: 'bg-teal-600 text-white border-teal-600',
    badgeDone: 'bg-teal-100 text-teal-700 border-teal-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-teal-50 border-teal-200 text-teal-900',
    doneIcon: 'text-teal-600',
  },
  emerald: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    pill: 'bg-white border-emerald-200 text-emerald-800',
    stageBg: 'bg-emerald-50/45 border-emerald-200/80',
    timerText: 'text-emerald-700',
    stepLabel: 'text-emerald-700',
    bar: 'bg-emerald-500',
    barTrack: 'bg-emerald-100',
    btnPrimary:
      'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600',
    btnSecondary:
      'bg-white hover:bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-300',
    cueBox: 'bg-white border-emerald-100 text-emerald-900',
    cueIcon: 'text-emerald-600',
    rowActive: 'bg-emerald-50/80 border-emerald-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle:
      'bg-white border-slate-200 hover:border-emerald-200 hover:bg-emerald-50/30',
    badgeActive: 'bg-emerald-600 text-white border-emerald-600',
    badgeDone: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    doneIcon: 'text-emerald-600',
  },
  green: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    pill: 'bg-white border-emerald-200 text-emerald-800',
    stageBg: 'bg-emerald-50/45 border-emerald-200/80',
    timerText: 'text-emerald-700',
    stepLabel: 'text-emerald-700',
    bar: 'bg-emerald-500',
    barTrack: 'bg-emerald-100',
    btnPrimary:
      'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600',
    btnSecondary:
      'bg-white hover:bg-emerald-50 text-emerald-800 border-emerald-200 hover:border-emerald-300',
    cueBox: 'bg-white border-emerald-100 text-emerald-900',
    cueIcon: 'text-emerald-600',
    rowActive: 'bg-emerald-50/80 border-emerald-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle:
      'bg-white border-slate-200 hover:border-emerald-200 hover:bg-emerald-50/30',
    badgeActive: 'bg-emerald-600 text-white border-emerald-600',
    badgeDone: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    doneIcon: 'text-emerald-600',
  },
  indigo: {
    border: 'border-indigo-200',
    headerBg: 'bg-indigo-50/70 border-b border-indigo-100',
    iconBg: 'bg-indigo-600 text-white',
    pill: 'bg-white border-indigo-200 text-indigo-800',
    stageBg: 'bg-indigo-50/45 border-indigo-200/80',
    timerText: 'text-indigo-700',
    stepLabel: 'text-indigo-700',
    bar: 'bg-indigo-500',
    barTrack: 'bg-indigo-100',
    btnPrimary: 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600',
    btnSecondary:
      'bg-white hover:bg-indigo-50 text-indigo-800 border-indigo-200 hover:border-indigo-300',
    cueBox: 'bg-white border-indigo-100 text-indigo-900',
    cueIcon: 'text-indigo-600',
    rowActive: 'bg-indigo-50/80 border-indigo-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle:
      'bg-white border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/30',
    badgeActive: 'bg-indigo-600 text-white border-indigo-600',
    badgeDone: 'bg-indigo-100 text-indigo-700 border-indigo-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-indigo-50 border-indigo-200 text-indigo-900',
    doneIcon: 'text-indigo-600',
  },
  violet: {
    border: 'border-violet-200',
    headerBg: 'bg-violet-50/70 border-b border-violet-100',
    iconBg: 'bg-violet-600 text-white',
    pill: 'bg-white border-violet-200 text-violet-800',
    stageBg: 'bg-violet-50/45 border-violet-200/80',
    timerText: 'text-violet-700',
    stepLabel: 'text-violet-700',
    bar: 'bg-violet-500',
    barTrack: 'bg-violet-100',
    btnPrimary: 'bg-violet-600 hover:bg-violet-700 text-white border-violet-600',
    btnSecondary:
      'bg-white hover:bg-violet-50 text-violet-800 border-violet-200 hover:border-violet-300',
    cueBox: 'bg-white border-violet-100 text-violet-900',
    cueIcon: 'text-violet-600',
    rowActive: 'bg-violet-50/80 border-violet-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle:
      'bg-white border-slate-200 hover:border-violet-200 hover:bg-violet-50/30',
    badgeActive: 'bg-violet-600 text-white border-violet-600',
    badgeDone: 'bg-violet-100 text-violet-700 border-violet-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-violet-50 border-violet-200 text-violet-900',
    doneIcon: 'text-violet-600',
  },
  blue: {
    border: 'border-blue-200',
    headerBg: 'bg-blue-50/70 border-b border-blue-100',
    iconBg: 'bg-blue-600 text-white',
    pill: 'bg-white border-blue-200 text-blue-800',
    stageBg: 'bg-blue-50/45 border-blue-200/80',
    timerText: 'text-blue-700',
    stepLabel: 'text-blue-700',
    bar: 'bg-blue-500',
    barTrack: 'bg-blue-100',
    btnPrimary: 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600',
    btnSecondary:
      'bg-white hover:bg-blue-50 text-blue-800 border-blue-200 hover:border-blue-300',
    cueBox: 'bg-white border-blue-100 text-blue-900',
    cueIcon: 'text-blue-600',
    rowActive: 'bg-blue-50/80 border-blue-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle: 'bg-white border-slate-200 hover:border-blue-200 hover:bg-blue-50/30',
    badgeActive: 'bg-blue-600 text-white border-blue-600',
    badgeDone: 'bg-blue-100 text-blue-700 border-blue-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-blue-50 border-blue-200 text-blue-900',
    doneIcon: 'text-blue-600',
  },
  orange: {
    border: 'border-orange-200',
    headerBg: 'bg-orange-50/70 border-b border-orange-100',
    iconBg: 'bg-orange-600 text-white',
    pill: 'bg-white border-orange-200 text-orange-800',
    stageBg: 'bg-orange-50/45 border-orange-200/80',
    timerText: 'text-orange-700',
    stepLabel: 'text-orange-700',
    bar: 'bg-orange-500',
    barTrack: 'bg-orange-100',
    btnPrimary: 'bg-orange-600 hover:bg-orange-700 text-white border-orange-600',
    btnSecondary:
      'bg-white hover:bg-orange-50 text-orange-800 border-orange-200 hover:border-orange-300',
    cueBox: 'bg-white border-orange-100 text-orange-900',
    cueIcon: 'text-orange-600',
    rowActive: 'bg-orange-50/80 border-orange-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle:
      'bg-white border-slate-200 hover:border-orange-200 hover:bg-orange-50/30',
    badgeActive: 'bg-orange-600 text-white border-orange-600',
    badgeDone: 'bg-orange-100 text-orange-700 border-orange-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-orange-50 border-orange-200 text-orange-900',
    doneIcon: 'text-orange-600',
  },
  rose: {
    border: 'border-rose-200',
    headerBg: 'bg-rose-50/70 border-b border-rose-100',
    iconBg: 'bg-rose-600 text-white',
    pill: 'bg-white border-rose-200 text-rose-800',
    stageBg: 'bg-rose-50/45 border-rose-200/80',
    timerText: 'text-rose-700',
    stepLabel: 'text-rose-700',
    bar: 'bg-rose-500',
    barTrack: 'bg-rose-100',
    btnPrimary: 'bg-rose-600 hover:bg-rose-700 text-white border-rose-600',
    btnSecondary:
      'bg-white hover:bg-rose-50 text-rose-800 border-rose-200 hover:border-rose-300',
    cueBox: 'bg-white border-rose-100 text-rose-900',
    cueIcon: 'text-rose-600',
    rowActive: 'bg-rose-50/80 border-rose-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle: 'bg-white border-slate-200 hover:border-rose-200 hover:bg-rose-50/30',
    badgeActive: 'bg-rose-600 text-white border-rose-600',
    badgeDone: 'bg-rose-100 text-rose-700 border-rose-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-rose-50 border-rose-200 text-rose-900',
    doneIcon: 'text-rose-600',
  },
  pink: {
    border: 'border-pink-200',
    headerBg: 'bg-pink-50/70 border-b border-pink-100',
    iconBg: 'bg-pink-600 text-white',
    pill: 'bg-white border-pink-200 text-pink-800',
    stageBg: 'bg-pink-50/45 border-pink-200/80',
    timerText: 'text-pink-700',
    stepLabel: 'text-pink-700',
    bar: 'bg-pink-500',
    barTrack: 'bg-pink-100',
    btnPrimary: 'bg-pink-600 hover:bg-pink-700 text-white border-pink-600',
    btnSecondary:
      'bg-white hover:bg-pink-50 text-pink-800 border-pink-200 hover:border-pink-300',
    cueBox: 'bg-white border-pink-100 text-pink-900',
    cueIcon: 'text-pink-600',
    rowActive: 'bg-pink-50/80 border-pink-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle: 'bg-white border-slate-200 hover:border-pink-200 hover:bg-pink-50/30',
    badgeActive: 'bg-pink-600 text-white border-pink-600',
    badgeDone: 'bg-pink-100 text-pink-700 border-pink-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-pink-50 border-pink-200 text-pink-900',
    doneIcon: 'text-pink-600',
  },
  amber: {
    border: 'border-amber-200',
    headerBg: 'bg-amber-50/70 border-b border-amber-100',
    iconBg: 'bg-amber-600 text-white',
    pill: 'bg-white border-amber-200 text-amber-900',
    stageBg: 'bg-amber-50/45 border-amber-200/80',
    timerText: 'text-amber-800',
    stepLabel: 'text-amber-800',
    bar: 'bg-amber-500',
    barTrack: 'bg-amber-100',
    btnPrimary: 'bg-amber-600 hover:bg-amber-700 text-white border-amber-600',
    btnSecondary:
      'bg-white hover:bg-amber-50 text-amber-900 border-amber-200 hover:border-amber-300',
    cueBox: 'bg-white border-amber-100 text-amber-950',
    cueIcon: 'text-amber-600',
    rowActive: 'bg-amber-50/80 border-amber-300',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle:
      'bg-white border-slate-200 hover:border-amber-200 hover:bg-amber-50/30',
    badgeActive: 'bg-amber-600 text-white border-amber-600',
    badgeDone: 'bg-amber-100 text-amber-800 border-amber-200',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-amber-50 border-amber-200 text-amber-950',
    doneIcon: 'text-amber-600',
  },
  slate: {
    border: 'border-slate-200',
    headerBg: 'bg-slate-50 border-b border-slate-200',
    iconBg: 'bg-slate-700 text-white',
    pill: 'bg-white border-slate-200 text-slate-700',
    stageBg: 'bg-slate-50/80 border-slate-200',
    timerText: 'text-slate-900',
    stepLabel: 'text-slate-700',
    bar: 'bg-slate-700',
    barTrack: 'bg-slate-200',
    btnPrimary: 'bg-slate-800 hover:bg-slate-900 text-white border-slate-800',
    btnSecondary:
      'bg-white hover:bg-slate-100 text-slate-700 border-slate-300 hover:border-slate-400',
    cueBox: 'bg-white border-slate-200 text-slate-800',
    cueIcon: 'text-slate-600',
    rowActive: 'bg-slate-100/90 border-slate-400',
    rowDone: 'bg-slate-50/80 border-slate-200',
    rowIdle:
      'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60',
    badgeActive: 'bg-slate-800 text-white border-slate-800',
    badgeDone: 'bg-slate-200 text-slate-700 border-slate-300',
    badgePending: 'bg-white text-slate-600 border-slate-200',
    doneBanner: 'bg-slate-100 border-slate-300 text-slate-900',
    doneIcon: 'text-slate-700',
  },
};

function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatTotalLabel(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs} s`;
  if (secs === 0) return `${mins} min`;
  return `${mins} min ${secs} s`;
}

export default function RoutineTimerCard({
  title,
  subtitle,
  accentColor = 'teal',
  items = [],
}) {
  const safeItems = useMemo(
    () =>
      (Array.isArray(items) ? items : []).map((item) => ({
        name: item?.name || 'Paso',
        durationSeconds: Math.max(1, Math.round(Number(item?.durationSeconds) || 30)),
        cue: item?.cue || null,
      })),
    [items]
  );

  const [timer, setTimer] = useState(() => ({
    activeIndex: 0,
    secondsLeft: safeItems[0]?.durationSeconds ?? 0,
    isRunning: false,
    isFinished: false,
  }));

  useEffect(() => {
    if (!timer.isRunning || timer.isFinished || safeItems.length === 0) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setTimer((prev) => {
        if (!prev.isRunning || prev.isFinished) return prev;

        if (prev.secondsLeft > 1) {
          return { ...prev, secondsLeft: prev.secondsLeft - 1 };
        }

        const nextIndex = prev.activeIndex + 1;
        if (nextIndex < safeItems.length) {
          return {
            activeIndex: nextIndex,
            secondsLeft: safeItems[nextIndex].durationSeconds,
            isRunning: true,
            isFinished: false,
          };
        }

        return {
          activeIndex: prev.activeIndex,
          secondsLeft: 0,
          isRunning: false,
          isFinished: true,
        };
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [timer.isRunning, timer.isFinished, safeItems]);

  if (safeItems.length === 0) {
    return null;
  }

  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.teal;
  const boundedIndex = Math.min(timer.activeIndex, safeItems.length - 1);
  const activeItem = safeItems[boundedIndex];
  const totalSeconds = safeItems.reduce((sum, item) => sum + item.durationSeconds, 0);

  const stepDuration = activeItem.durationSeconds;
  const stepElapsed = timer.isFinished
    ? stepDuration
    : Math.max(0, Math.min(stepDuration, stepDuration - timer.secondsLeft));
  const stepPct =
    stepDuration > 0 ? Math.min(100, Math.round((stepElapsed / stepDuration) * 100)) : 100;

  const priorSeconds = safeItems
    .slice(0, boundedIndex)
    .reduce((sum, item) => sum + item.durationSeconds, 0);
  const overallElapsed = timer.isFinished ? totalSeconds : priorSeconds + stepElapsed;
  const overallPct =
    totalSeconds > 0
      ? Math.min(100, Math.round((overallElapsed / totalSeconds) * 100))
      : 100;

  const handleTogglePlay = () => {
    setTimer((prev) => {
      if (prev.isFinished) {
        return {
          activeIndex: 0,
          secondsLeft: safeItems[0].durationSeconds,
          isRunning: true,
          isFinished: false,
        };
      }
      return { ...prev, isRunning: !prev.isRunning };
    });
  };

  const handleNext = () => {
    setTimer((prev) => {
      if (prev.isFinished) return prev;
      const nextIndex = prev.activeIndex + 1;
      if (nextIndex < safeItems.length) {
        return {
          activeIndex: nextIndex,
          secondsLeft: safeItems[nextIndex].durationSeconds,
          isRunning: prev.isRunning,
          isFinished: false,
        };
      }
      return {
        activeIndex: prev.activeIndex,
        secondsLeft: 0,
        isRunning: false,
        isFinished: true,
      };
    });
  };

  const handleReset = () => {
    setTimer({
      activeIndex: 0,
      secondsLeft: safeItems[0].durationSeconds,
      isRunning: false,
      isFinished: false,
    });
  };

  const handleSelectStep = (index) => {
    const target = safeItems[index];
    if (!target) return;
    setTimer((prev) => ({
      activeIndex: index,
      secondsLeft: target.durationSeconds,
      isRunning: prev.isRunning && !prev.isFinished,
      isFinished: false,
    }));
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
              <Timer className="w-5 h-5" />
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

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${theme.pill}`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>Total: {formatTotalLabel(totalSeconds)}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Active Step Stage */}
      <div className="p-5 sm:p-6 space-y-5">
        {timer.isFinished ? (
          <div
            className={`rounded-xl border p-5 sm:p-6 text-center space-y-3 ${theme.doneBanner}`}
          >
            <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-slate-200/80 shadow-xs mx-auto">
              <CheckCircle2 className={`w-6 h-6 ${theme.doneIcon}`} />
            </div>
            <div>
              <h5 className="text-lg font-extrabold font-outfit text-slate-900">
                Rutina completada
              </h5>
              <p className="text-sm text-slate-600 mt-1">
                Completaste los {safeItems.length} pasos ({formatTotalLabel(totalSeconds)}).
              </p>
            </div>
            <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer shadow-xs ${theme.btnPrimary}`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>Iniciar de nuevo</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${theme.btnSecondary}`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            </div>
          </div>
        ) : (
          <div className={`rounded-xl border p-4 sm:p-5 space-y-4 ${theme.stageBg}`}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="min-w-0 space-y-1">
                <span
                  className={`inline-block text-xs font-bold uppercase tracking-wider ${theme.stepLabel}`}
                >
                  Paso {boundedIndex + 1} de {safeItems.length}
                </span>
                <h5 className="text-base sm:text-lg font-bold text-slate-900 font-outfit leading-snug">
                  {activeItem.name}
                </h5>
              </div>

              <div className="flex items-baseline gap-2 sm:text-right shrink-0">
                <span
                  className={`text-3xl sm:text-4xl font-black font-outfit tabular-nums tracking-tight ${theme.timerText}`}
                  aria-live="polite"
                >
                  {formatClock(timer.secondsLeft)}
                </span>
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  / {formatClock(stepDuration)}
                </span>
              </div>
            </div>

            {activeItem.cue && (
              <div
                className={`flex items-start gap-2 px-3 py-2.5 rounded-lg border text-xs sm:text-sm leading-snug ${theme.cueBox}`}
              >
                <Sparkles
                  className={`w-4 h-4 shrink-0 mt-0.5 ${theme.cueIcon}`}
                />
                <span>
                  <strong className="font-semibold">Foco:</strong> {activeItem.cue}
                </span>
              </div>
            )}

            {/* Visual Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span>Progreso del paso actual</span>
                <span className="tabular-nums">Rutina total: {overallPct}%</span>
              </div>
              <div
                className={`w-full h-2 rounded-full overflow-hidden ${theme.barTrack}`}
                role="progressbar"
                aria-valuenow={stepPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progreso del paso actual"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${theme.bar}`}
                  style={{ width: `${stepPct}%` }}
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleTogglePlay}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer shadow-xs ${theme.btnPrimary}`}
              >
                {timer.isRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pausar</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Iniciar</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleNext}
                className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${theme.btnSecondary}`}
              >
                <SkipForward className="w-4 h-4" />
                <span>Siguiente</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar</span>
              </button>
            </div>
          </div>
        )}

        {/* Clickable Steps List */}
        <div>
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            <span>Secuencia de pasos ({safeItems.length})</span>
            <span className="tabular-nums font-semibold">
              {formatClock(totalSeconds)} total
            </span>
          </div>

          <ol className="space-y-2">
            {safeItems.map((item, idx) => {
              const isDone = timer.isFinished || idx < boundedIndex;
              const isActive = !timer.isFinished && idx === boundedIndex;

              return (
                <li key={`${item.name}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? theme.rowActive
                        : isDone
                          ? theme.rowDone
                          : theme.rowIdle
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? theme.badgeActive
                            : isDone
                              ? theme.badgeDone
                              : theme.badgePending
                        }`}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold leading-snug truncate ${
                            isDone ? 'text-slate-500' : 'text-slate-900'
                          }`}
                        >
                          {item.name}
                        </p>
                        {item.cue && (
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {item.cue}
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className={`text-xs font-bold tabular-nums shrink-0 ${
                        isActive ? theme.stepLabel : 'text-slate-500'
                      }`}
                    >
                      {formatClock(item.durationSeconds)}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
