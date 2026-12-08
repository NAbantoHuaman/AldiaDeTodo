import { Calculator, Lightbulb, TrendingUp } from 'lucide-react';

const ACCENT_MAP = {
  emerald: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    formulaBox: 'bg-slate-50 border-emerald-200/80',
    symbolBadge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    exampleBox: 'bg-emerald-50/40 border-emerald-200/80',
    exampleTitle: 'text-emerald-800',
    resultBox: 'bg-emerald-600 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200/80',
    takeawayIcon: 'text-emerald-600',
  },
  teal: {
    border: 'border-teal-200',
    headerBg: 'bg-teal-50/70 border-b border-teal-100',
    iconBg: 'bg-teal-600 text-white',
    eyebrow: 'text-teal-700',
    formulaBox: 'bg-slate-50 border-teal-200/80',
    symbolBadge: 'bg-teal-100 text-teal-900 border-teal-200',
    exampleBox: 'bg-teal-50/40 border-teal-200/80',
    exampleTitle: 'text-teal-800',
    resultBox: 'bg-teal-600 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200/80',
    takeawayIcon: 'text-teal-600',
  },
  green: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    formulaBox: 'bg-slate-50 border-emerald-200/80',
    symbolBadge: 'bg-emerald-100 text-emerald-900 border-emerald-200',
    exampleBox: 'bg-emerald-50/40 border-emerald-200/80',
    exampleTitle: 'text-emerald-800',
    resultBox: 'bg-emerald-600 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200/80',
    takeawayIcon: 'text-emerald-600',
  },
  blue: {
    border: 'border-blue-200',
    headerBg: 'bg-blue-50/70 border-b border-blue-100',
    iconBg: 'bg-blue-600 text-white',
    eyebrow: 'text-blue-700',
    formulaBox: 'bg-slate-50 border-blue-200/80',
    symbolBadge: 'bg-blue-100 text-blue-900 border-blue-200',
    exampleBox: 'bg-blue-50/40 border-blue-200/80',
    exampleTitle: 'text-blue-800',
    resultBox: 'bg-blue-600 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200/80',
    takeawayIcon: 'text-blue-600',
  },
  indigo: {
    border: 'border-indigo-200',
    headerBg: 'bg-indigo-50/70 border-b border-indigo-100',
    iconBg: 'bg-indigo-600 text-white',
    eyebrow: 'text-indigo-700',
    formulaBox: 'bg-slate-50 border-indigo-200/80',
    symbolBadge: 'bg-indigo-100 text-indigo-900 border-indigo-200',
    exampleBox: 'bg-indigo-50/40 border-indigo-200/80',
    exampleTitle: 'text-indigo-800',
    resultBox: 'bg-indigo-600 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200/80',
    takeawayIcon: 'text-indigo-600',
  },
  violet: {
    border: 'border-violet-200',
    headerBg: 'bg-violet-50/70 border-b border-violet-100',
    iconBg: 'bg-violet-600 text-white',
    eyebrow: 'text-violet-700',
    formulaBox: 'bg-slate-50 border-violet-200/80',
    symbolBadge: 'bg-violet-100 text-violet-900 border-violet-200',
    exampleBox: 'bg-violet-50/40 border-violet-200/80',
    exampleTitle: 'text-violet-800',
    resultBox: 'bg-violet-600 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200/80',
    takeawayIcon: 'text-violet-600',
  },
  amber: {
    border: 'border-amber-200',
    headerBg: 'bg-amber-50/70 border-b border-amber-100',
    iconBg: 'bg-amber-600 text-white',
    eyebrow: 'text-amber-800',
    formulaBox: 'bg-slate-50 border-amber-200/80',
    symbolBadge: 'bg-amber-100 text-amber-950 border-amber-200',
    exampleBox: 'bg-amber-50/40 border-amber-200/80',
    exampleTitle: 'text-amber-900',
    resultBox: 'bg-amber-600 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200/80',
    takeawayIcon: 'text-amber-600',
  },
  orange: {
    border: 'border-orange-200',
    headerBg: 'bg-orange-50/70 border-b border-orange-100',
    iconBg: 'bg-orange-600 text-white',
    eyebrow: 'text-orange-700',
    formulaBox: 'bg-slate-50 border-orange-200/80',
    symbolBadge: 'bg-orange-100 text-orange-900 border-orange-200',
    exampleBox: 'bg-orange-50/40 border-orange-200/80',
    exampleTitle: 'text-orange-800',
    resultBox: 'bg-orange-600 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200/80',
    takeawayIcon: 'text-orange-600',
  },
  rose: {
    border: 'border-rose-200',
    headerBg: 'bg-rose-50/70 border-b border-rose-100',
    iconBg: 'bg-rose-600 text-white',
    eyebrow: 'text-rose-700',
    formulaBox: 'bg-slate-50 border-rose-200/80',
    symbolBadge: 'bg-rose-100 text-rose-900 border-rose-200',
    exampleBox: 'bg-rose-50/40 border-rose-200/80',
    exampleTitle: 'text-rose-800',
    resultBox: 'bg-rose-600 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200/80',
    takeawayIcon: 'text-rose-600',
  },
  slate: {
    border: 'border-slate-200',
    headerBg: 'bg-slate-50 border-b border-slate-200',
    iconBg: 'bg-slate-700 text-white',
    eyebrow: 'text-slate-600',
    formulaBox: 'bg-slate-50 border-slate-200',
    symbolBadge: 'bg-slate-200 text-slate-900 border-slate-300',
    exampleBox: 'bg-slate-50/80 border-slate-200',
    exampleTitle: 'text-slate-800',
    resultBox: 'bg-slate-800 text-white',
    takeawayBg: 'bg-slate-50 border-t border-slate-200',
    takeawayIcon: 'text-slate-600',
  },
};

export default function FormulaCard({
  title,
  formula,
  variables = [],
  example,
  takeaway,
  accentColor = 'emerald',
}) {
  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.emerald;

  return (
    <div
      className={`not-prose guide-widget my-6 rounded-2xl border bg-white shadow-xs overflow-hidden ${theme.border}`}
    >
      {/* Header */}
      <div className={`px-5 py-4 sm:px-6 flex items-center gap-3 ${theme.headerBg}`}>
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${theme.iconBg}`}
        >
          <Calculator className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <span
            className={`block text-[11px] font-bold uppercase tracking-wider ${theme.eyebrow}`}
          >
            Fórmula y cálculo práctico
          </span>
          <h4 className="text-base sm:text-lg font-bold text-slate-900 font-outfit leading-snug">
            {title}
          </h4>
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Highlighted Equation */}
        {formula && (
          <div
            className={`rounded-xl border px-4 py-4 sm:px-6 sm:py-5 text-center ${theme.formulaBox}`}
          >
            <p className="text-base sm:text-xl font-extrabold text-slate-900 font-outfit tracking-tight leading-relaxed break-words">
              {formula}
            </p>
          </div>
        )}

        {/* Variables Legend */}
        {variables.length > 0 && (
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Dónde cada variable representa
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {variables.map((v, idx) => (
                <div
                  key={`${v.symbol}-${idx}`}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2.5"
                >
                  <dt
                    className={`px-2 py-0.5 rounded-md border text-xs font-extrabold font-outfit shrink-0 mt-0.5 ${theme.symbolBadge}`}
                  >
                    {v.symbol}
                  </dt>
                  <dd className="text-sm text-slate-700 leading-snug">
                    {v.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Solved Numerical Example */}
        {example && (
          <div className={`rounded-xl border p-4 sm:p-5 space-y-3 ${theme.exampleBox}`}>
            <div className="flex items-center gap-2">
              <TrendingUp className={`w-4 h-4 shrink-0 ${theme.exampleTitle}`} />
              <h5
                className={`text-xs sm:text-sm font-bold uppercase tracking-wider ${theme.exampleTitle}`}
              >
                {example.title || 'Ejemplo numérico resuelto'}
              </h5>
            </div>

            {Array.isArray(example.inputs) && example.inputs.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {example.inputs.map((input, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-xs"
                  >
                    {input}
                  </span>
                ))}
              </div>
            )}

            {example.calculation && (
              <p className="text-sm text-slate-800 leading-relaxed whitespace-pre-line bg-white/90 rounded-lg border border-slate-200/80 px-3.5 py-2.5">
                {example.calculation}
              </p>
            )}

            {example.result && (
              <div
                className={`rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 ${theme.resultBox}`}
              >
                <span className="text-xs font-bold uppercase tracking-wider opacity-90">
                  Resultado
                </span>
                <span className="text-sm sm:text-base font-extrabold font-outfit">
                  {example.result}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Optional Takeaway */}
      {takeaway && (
        <div
          className={`px-5 py-3.5 sm:px-6 flex items-start gap-2.5 ${theme.takeawayBg}`}
        >
          <Lightbulb className={`w-4 h-4 shrink-0 mt-0.5 ${theme.takeawayIcon}`} />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-slate-900 font-bold">Lectura práctica: </strong>
            {takeaway}
          </p>
        </div>
      )}
    </div>
  );
}
