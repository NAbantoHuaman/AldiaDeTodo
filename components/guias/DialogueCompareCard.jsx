import { ArrowLeftRight, CheckCircle2, Lightbulb, XCircle } from 'lucide-react';

const ACCENT_MAP = {
  violet: {
    border: 'border-violet-200',
    headerBg: 'bg-violet-50/70 border-b border-violet-100',
    iconBg: 'bg-violet-600 text-white',
    eyebrow: 'text-violet-700',
    afterCard: 'border-violet-200 bg-white',
    afterHeader: 'bg-violet-50/85 border-violet-200/80',
    afterIcon: 'text-violet-700',
    afterTitle: 'text-violet-900',
    afterBody: 'bg-violet-50/20',
    tipIcon: 'text-violet-600',
  },
  indigo: {
    border: 'border-indigo-200',
    headerBg: 'bg-indigo-50/70 border-b border-indigo-100',
    iconBg: 'bg-indigo-600 text-white',
    eyebrow: 'text-indigo-700',
    afterCard: 'border-indigo-200 bg-white',
    afterHeader: 'bg-indigo-50/85 border-indigo-200/80',
    afterIcon: 'text-indigo-700',
    afterTitle: 'text-indigo-900',
    afterBody: 'bg-indigo-50/20',
    tipIcon: 'text-indigo-600',
  },
  emerald: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    afterCard: 'border-emerald-200 bg-white',
    afterHeader: 'bg-emerald-50/85 border-emerald-200/80',
    afterIcon: 'text-emerald-700',
    afterTitle: 'text-emerald-900',
    afterBody: 'bg-emerald-50/20',
    tipIcon: 'text-emerald-600',
  },
  teal: {
    border: 'border-teal-200',
    headerBg: 'bg-teal-50/70 border-b border-teal-100',
    iconBg: 'bg-teal-600 text-white',
    eyebrow: 'text-teal-700',
    afterCard: 'border-teal-200 bg-white',
    afterHeader: 'bg-teal-50/85 border-teal-200/80',
    afterIcon: 'text-teal-700',
    afterTitle: 'text-teal-900',
    afterBody: 'bg-teal-50/20',
    tipIcon: 'text-teal-600',
  },
  amber: {
    border: 'border-amber-200',
    headerBg: 'bg-amber-50/70 border-b border-amber-100',
    iconBg: 'bg-amber-600 text-white',
    eyebrow: 'text-amber-800',
    afterCard: 'border-amber-200 bg-white',
    afterHeader: 'bg-amber-50/85 border-amber-200/80',
    afterIcon: 'text-amber-700',
    afterTitle: 'text-amber-950',
    afterBody: 'bg-amber-50/20',
    tipIcon: 'text-amber-600',
  },
  orange: {
    border: 'border-orange-200',
    headerBg: 'bg-orange-50/70 border-b border-orange-100',
    iconBg: 'bg-orange-600 text-white',
    eyebrow: 'text-orange-700',
    afterCard: 'border-orange-200 bg-white',
    afterHeader: 'bg-orange-50/85 border-orange-200/80',
    afterIcon: 'text-orange-700',
    afterTitle: 'text-orange-900',
    afterBody: 'bg-orange-50/20',
    tipIcon: 'text-orange-600',
  },
  rose: {
    border: 'border-rose-200',
    headerBg: 'bg-rose-50/70 border-b border-rose-100',
    iconBg: 'bg-rose-600 text-white',
    eyebrow: 'text-rose-700',
    afterCard: 'border-emerald-200 bg-white',
    afterHeader: 'bg-emerald-50/85 border-emerald-200/80',
    afterIcon: 'text-emerald-700',
    afterTitle: 'text-emerald-900',
    afterBody: 'bg-emerald-50/20',
    tipIcon: 'text-rose-600',
  },
  slate: {
    border: 'border-slate-200',
    headerBg: 'bg-slate-50 border-b border-slate-200',
    iconBg: 'bg-slate-700 text-white',
    eyebrow: 'text-slate-600',
    afterCard: 'border-emerald-200 bg-white',
    afterHeader: 'bg-emerald-50/85 border-emerald-200/80',
    afterIcon: 'text-emerald-700',
    afterTitle: 'text-emerald-900',
    afterBody: 'bg-emerald-50/20',
    tipIcon: 'text-slate-600',
  },
  blue: {
    border: 'border-blue-200',
    headerBg: 'bg-blue-50/70 border-b border-blue-100',
    iconBg: 'bg-blue-600 text-white',
    eyebrow: 'text-blue-700',
    afterCard: 'border-blue-200 bg-white',
    afterHeader: 'bg-blue-50/85 border-blue-200/80',
    afterIcon: 'text-blue-700',
    afterTitle: 'text-blue-900',
    afterBody: 'bg-blue-50/20',
    tipIcon: 'text-blue-600',
  },
  green: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    afterCard: 'border-emerald-200 bg-white',
    afterHeader: 'bg-emerald-50/85 border-emerald-200/80',
    afterIcon: 'text-emerald-700',
    afterTitle: 'text-emerald-900',
    afterBody: 'bg-emerald-50/20',
    tipIcon: 'text-emerald-600',
  },
  pink: {
    border: 'border-pink-200',
    headerBg: 'bg-pink-50/70 border-b border-pink-100',
    iconBg: 'bg-pink-600 text-white',
    eyebrow: 'text-pink-700',
    afterCard: 'border-pink-200 bg-white',
    afterHeader: 'bg-pink-50/85 border-pink-200/80',
    afterIcon: 'text-pink-700',
    afterTitle: 'text-pink-900',
    afterBody: 'bg-pink-50/20',
    tipIcon: 'text-pink-600',
  },
};

export default function DialogueCompareCard({
  title,
  context,
  beforeLabel = 'Enfoque reactivo / borrador débil',
  beforeText,
  afterLabel = 'Enfoque claro / versión mejorada',
  afterText,
  whyItWorks,
  accentColor = 'violet',
}) {
  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.violet;

  return (
    <div
      className={`not-prose guide-widget my-6 rounded-2xl border bg-white shadow-sm overflow-hidden ${theme.border}`}
    >
      {/* Header */}
      <div className={`px-5 py-4 sm:px-6 sm:py-5 ${theme.headerBg}`}>
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${theme.iconBg}`}
          >
            <ArrowLeftRight className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span
              className={`block text-[11px] font-bold uppercase tracking-wider ${theme.eyebrow}`}
            >
              Antes vs. después
            </span>
            {title && (
              <h4 className="text-base sm:text-lg font-bold text-slate-900 font-outfit leading-snug">
                {title}
              </h4>
            )}
            {context && (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                <strong className="font-semibold text-slate-800">Contexto: </strong>
                {context}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Two-column editorial comparison */}
      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Before Column */}
          <div className="rounded-xl border border-rose-200/90 bg-white overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 bg-rose-50/85 border-b border-rose-200/80 flex items-center gap-2">
              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider text-rose-800">
                {beforeLabel}
              </span>
            </div>
            <div className="p-4 text-sm sm:text-[15px] text-slate-700 leading-relaxed whitespace-pre-line font-sans flex-1 bg-rose-50/15">
              {beforeText}
            </div>
          </div>

          {/* After Column */}
          <div
            className={`rounded-xl border overflow-hidden flex flex-col ${theme.afterCard}`}
          >
            <div
              className={`px-4 py-2.5 border-b flex items-center gap-2 ${theme.afterHeader}`}
            >
              <CheckCircle2 className={`w-4 h-4 shrink-0 ${theme.afterIcon}`} />
              <span
                className={`text-xs font-bold uppercase tracking-wider ${theme.afterTitle}`}
              >
                {afterLabel}
              </span>
            </div>
            <div
              className={`p-4 text-sm sm:text-[15px] text-slate-900 leading-relaxed whitespace-pre-line font-sans flex-1 ${theme.afterBody}`}
            >
              {afterText}
            </div>
          </div>
        </div>
      </div>

      {/* Why It Works Footer */}
      {whyItWorks && (
        <div className="px-5 py-3.5 sm:px-6 bg-slate-50 border-t border-slate-200/80 flex items-start gap-2.5">
          <Lightbulb className={`w-4 h-4 shrink-0 mt-0.5 ${theme.tipIcon}`} />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-slate-900 font-bold">
              Por qué funciona mejor:{' '}
            </strong>
            {whyItWorks}
          </p>
        </div>
      )}
    </div>
  );
}
