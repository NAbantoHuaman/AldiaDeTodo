"use client";

import { useState } from 'react';
import { Check, Copy, FileText, Lightbulb } from 'lucide-react';

const ACCENT_MAP = {
  violet: {
    border: 'border-violet-200',
    headerBg: 'bg-violet-50/70 border-b border-violet-100',
    iconBg: 'bg-violet-600 text-white',
    categoryPill: 'bg-white border-violet-200 text-violet-700',
    btnIdle:
      'bg-white hover:bg-violet-600 text-violet-700 hover:text-white border-violet-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-violet-400',
    tipIcon: 'text-violet-600',
  },
  indigo: {
    border: 'border-indigo-200',
    headerBg: 'bg-indigo-50/70 border-b border-indigo-100',
    iconBg: 'bg-indigo-600 text-white',
    categoryPill: 'bg-white border-indigo-200 text-indigo-700',
    btnIdle:
      'bg-white hover:bg-indigo-600 text-indigo-700 hover:text-white border-indigo-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-indigo-400',
    tipIcon: 'text-indigo-600',
  },
  blue: {
    border: 'border-blue-200',
    headerBg: 'bg-blue-50/70 border-b border-blue-100',
    iconBg: 'bg-blue-600 text-white',
    categoryPill: 'bg-white border-blue-200 text-blue-700',
    btnIdle:
      'bg-white hover:bg-blue-600 text-blue-700 hover:text-white border-blue-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-blue-400',
    tipIcon: 'text-blue-600',
  },
  teal: {
    border: 'border-teal-200',
    headerBg: 'bg-teal-50/70 border-b border-teal-100',
    iconBg: 'bg-teal-600 text-white',
    categoryPill: 'bg-white border-teal-200 text-teal-700',
    btnIdle:
      'bg-white hover:bg-teal-600 text-teal-700 hover:text-white border-teal-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-teal-400',
    tipIcon: 'text-teal-600',
  },
  emerald: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    categoryPill: 'bg-white border-emerald-200 text-emerald-700',
    btnIdle:
      'bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white border-emerald-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-emerald-400',
    tipIcon: 'text-emerald-600',
  },
  green: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    categoryPill: 'bg-white border-emerald-200 text-emerald-700',
    btnIdle:
      'bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white border-emerald-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-emerald-400',
    tipIcon: 'text-emerald-600',
  },
  amber: {
    border: 'border-amber-200',
    headerBg: 'bg-amber-50/70 border-b border-amber-100',
    iconBg: 'bg-amber-600 text-white',
    categoryPill: 'bg-white border-amber-200 text-amber-800',
    btnIdle:
      'bg-white hover:bg-amber-600 text-amber-800 hover:text-white border-amber-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-amber-400',
    tipIcon: 'text-amber-600',
  },
  orange: {
    border: 'border-orange-200',
    headerBg: 'bg-orange-50/70 border-b border-orange-100',
    iconBg: 'bg-orange-600 text-white',
    categoryPill: 'bg-white border-orange-200 text-orange-700',
    btnIdle:
      'bg-white hover:bg-orange-600 text-orange-700 hover:text-white border-orange-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-orange-400',
    tipIcon: 'text-orange-600',
  },
  rose: {
    border: 'border-rose-200',
    headerBg: 'bg-rose-50/70 border-b border-rose-100',
    iconBg: 'bg-rose-600 text-white',
    categoryPill: 'bg-white border-rose-200 text-rose-700',
    btnIdle:
      'bg-white hover:bg-rose-600 text-rose-700 hover:text-white border-rose-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-rose-400',
    tipIcon: 'text-rose-600',
  },
  pink: {
    border: 'border-pink-200',
    headerBg: 'bg-pink-50/70 border-b border-pink-100',
    iconBg: 'bg-pink-600 text-white',
    categoryPill: 'bg-white border-pink-200 text-pink-700',
    btnIdle:
      'bg-white hover:bg-pink-600 text-pink-700 hover:text-white border-pink-200',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-pink-400',
    tipIcon: 'text-pink-600',
  },
  slate: {
    border: 'border-slate-200',
    headerBg: 'bg-slate-50 border-b border-slate-200',
    iconBg: 'bg-slate-700 text-white',
    categoryPill: 'bg-white border-slate-200 text-slate-700',
    btnIdle:
      'bg-white hover:bg-slate-800 text-slate-700 hover:text-white border-slate-300',
    btnCopied: 'bg-emerald-600 text-white border-emerald-600',
    sheetAccent: 'border-l-slate-400',
    tipIcon: 'text-slate-600',
  },
};

export default function EditorialTemplateCard({
  title,
  category,
  template = '',
  usageTip,
  accentColor = 'violet',
}) {
  const [copied, setCopied] = useState(false);
  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.violet;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(template);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = template;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`not-prose guide-widget my-6 rounded-2xl border bg-[#fdfcf9] shadow-xs overflow-hidden ${theme.border}`}
    >
      {/* Header Bar */}
      <div
        className={`px-5 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${theme.headerBg}`}
      >
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${theme.iconBg}`}
          >
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            {category && (
              <span
                className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border mb-1 ${theme.categoryPill}`}
              >
                {category}
              </span>
            )}
            <h4 className="text-base sm:text-lg font-bold text-slate-900 font-outfit leading-snug">
              {title}
            </h4>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copiar plantilla al portapapeles"
          className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer shrink-0 shadow-xs ${
            copied ? theme.btnCopied : theme.btnIdle
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copiar plantilla</span>
            </>
          )}
        </button>
      </div>

      {/* Editorial Paper Sheet */}
      <div className="p-4 sm:p-6">
        <div
          className={`rounded-xl bg-white border border-slate-200/90 border-l-4 p-4 sm:p-5 shadow-xs ${theme.sheetAccent}`}
        >
          <div className="text-sm sm:text-[15px] text-slate-800 leading-relaxed whitespace-pre-line font-sans">
            {template}
          </div>
        </div>
      </div>

      {/* Optional Usage Tip */}
      {usageTip && (
        <div className="px-5 py-3.5 sm:px-6 bg-stone-50/90 border-t border-slate-200/70 flex items-start gap-2.5">
          <Lightbulb className={`w-4 h-4 shrink-0 mt-0.5 ${theme.tipIcon}`} />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-slate-900 font-bold">Cómo adaptarla: </strong>
            {usageTip}
          </p>
        </div>
      )}
    </div>
  );
}
