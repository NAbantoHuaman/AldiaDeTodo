import { Columns3, Lightbulb } from 'lucide-react';

const ACCENT_MAP = {
  emerald: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    takeawayIcon: 'text-emerald-600',
  },
  teal: {
    border: 'border-teal-200',
    headerBg: 'bg-teal-50/70 border-b border-teal-100',
    iconBg: 'bg-teal-600 text-white',
    eyebrow: 'text-teal-700',
    takeawayIcon: 'text-teal-600',
  },
  green: {
    border: 'border-emerald-200',
    headerBg: 'bg-emerald-50/70 border-b border-emerald-100',
    iconBg: 'bg-emerald-600 text-white',
    eyebrow: 'text-emerald-700',
    takeawayIcon: 'text-emerald-600',
  },
  indigo: {
    border: 'border-indigo-200',
    headerBg: 'bg-indigo-50/70 border-b border-indigo-100',
    iconBg: 'bg-indigo-600 text-white',
    eyebrow: 'text-indigo-700',
    takeawayIcon: 'text-indigo-600',
  },
  violet: {
    border: 'border-violet-200',
    headerBg: 'bg-violet-50/70 border-b border-violet-100',
    iconBg: 'bg-violet-600 text-white',
    eyebrow: 'text-violet-700',
    takeawayIcon: 'text-violet-600',
  },
  blue: {
    border: 'border-blue-200',
    headerBg: 'bg-blue-50/70 border-b border-blue-100',
    iconBg: 'bg-blue-600 text-white',
    eyebrow: 'text-blue-700',
    takeawayIcon: 'text-blue-600',
  },
  amber: {
    border: 'border-amber-200',
    headerBg: 'bg-amber-50/70 border-b border-amber-100',
    iconBg: 'bg-amber-600 text-white',
    eyebrow: 'text-amber-800',
    takeawayIcon: 'text-amber-600',
  },
  orange: {
    border: 'border-orange-200',
    headerBg: 'bg-orange-50/70 border-b border-orange-100',
    iconBg: 'bg-orange-600 text-white',
    eyebrow: 'text-orange-700',
    takeawayIcon: 'text-orange-600',
  },
  rose: {
    border: 'border-rose-200',
    headerBg: 'bg-rose-50/70 border-b border-rose-100',
    iconBg: 'bg-rose-600 text-white',
    eyebrow: 'text-rose-700',
    takeawayIcon: 'text-rose-600',
  },
  pink: {
    border: 'border-pink-200',
    headerBg: 'bg-pink-50/70 border-b border-pink-100',
    iconBg: 'bg-pink-600 text-white',
    eyebrow: 'text-pink-700',
    takeawayIcon: 'text-pink-600',
  },
  slate: {
    border: 'border-slate-200',
    headerBg: 'bg-slate-50 border-b border-slate-200',
    iconBg: 'bg-slate-700 text-white',
    eyebrow: 'text-slate-600',
    takeawayIcon: 'text-slate-600',
  },
};

const TONE_MAP = {
  rose: {
    card: 'border-rose-200 bg-rose-50/30',
    header: 'bg-rose-50/90 border-b border-rose-200/80',
    title: 'text-rose-950',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    value: 'text-rose-800',
    summary: 'bg-rose-50/60 border-t border-rose-100 text-rose-950',
  },
  amber: {
    card: 'border-amber-200 bg-amber-50/30',
    header: 'bg-amber-50/90 border-b border-amber-200/80',
    title: 'text-amber-950',
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
    value: 'text-amber-900',
    summary: 'bg-amber-50/60 border-t border-amber-100 text-amber-950',
  },
  emerald: {
    card: 'border-emerald-200 bg-emerald-50/30',
    header: 'bg-emerald-50/90 border-b border-emerald-200/80',
    title: 'text-emerald-950',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    value: 'text-emerald-800',
    summary: 'bg-emerald-50/60 border-t border-emerald-100 text-emerald-950',
  },
  indigo: {
    card: 'border-indigo-200 bg-indigo-50/30',
    header: 'bg-indigo-50/90 border-b border-indigo-200/80',
    title: 'text-indigo-950',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    value: 'text-indigo-800',
    summary: 'bg-indigo-50/60 border-t border-indigo-100 text-indigo-950',
  },
  slate: {
    card: 'border-slate-200 bg-slate-50/40',
    header: 'bg-slate-100/80 border-b border-slate-200',
    title: 'text-slate-900',
    badge: 'bg-white text-slate-700 border-slate-300',
    value: 'text-slate-900',
    summary: 'bg-slate-50 border-t border-slate-200/80 text-slate-700',
  },
  teal: {
    card: 'border-teal-200 bg-teal-50/30',
    header: 'bg-teal-50/90 border-b border-teal-200/80',
    title: 'text-teal-950',
    badge: 'bg-teal-100 text-teal-800 border-teal-200',
    value: 'text-teal-800',
    summary: 'bg-teal-50/60 border-t border-teal-100 text-teal-950',
  },
  violet: {
    card: 'border-violet-200 bg-violet-50/30',
    header: 'bg-violet-50/90 border-b border-violet-200/80',
    title: 'text-violet-950',
    badge: 'bg-violet-100 text-violet-800 border-violet-200',
    value: 'text-violet-800',
    summary: 'bg-violet-50/60 border-t border-violet-100 text-violet-950',
  },
  blue: {
    card: 'border-blue-200 bg-blue-50/30',
    header: 'bg-blue-50/90 border-b border-blue-200/80',
    title: 'text-blue-950',
    badge: 'bg-blue-100 text-blue-800 border-blue-200',
    value: 'text-blue-800',
    summary: 'bg-blue-50/60 border-t border-blue-100 text-blue-950',
  },
  orange: {
    card: 'border-orange-200 bg-orange-50/30',
    header: 'bg-orange-50/90 border-b border-orange-200/80',
    title: 'text-orange-950',
    badge: 'bg-orange-100 text-orange-800 border-orange-200',
    value: 'text-orange-800',
    summary: 'bg-orange-50/60 border-t border-orange-100 text-orange-950',
  },
};

export default function ScenarioCompareCard({
  title,
  subtitle,
  accentColor = 'emerald',
  scenarios = [],
  takeaway,
}) {
  if (!Array.isArray(scenarios) || scenarios.length === 0) {
    return null;
  }

  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.emerald;
  const gridClass =
    scenarios.length >= 3
      ? 'grid-cols-1 md:grid-cols-3'
      : scenarios.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1';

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
            <Columns3 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <span
              className={`block text-[11px] font-bold uppercase tracking-wider ${theme.eyebrow}`}
            >
              Comparativa de escenarios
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
      </div>

      {/* Scenarios Grid */}
      <div className="p-5 sm:p-6">
        <div className={`grid gap-4 ${gridClass}`}>
          {scenarios.map((scenario, idx) => {
            const tone = TONE_MAP[scenario?.tone] || TONE_MAP.slate;
            const metrics = Array.isArray(scenario?.metrics) ? scenario.metrics : [];

            return (
              <div
                key={`${scenario?.label || 'escenario'}-${idx}`}
                className={`rounded-xl border overflow-hidden flex flex-col ${tone.card}`}
              >
                <div
                  className={`px-4 py-3 flex flex-wrap items-center justify-between gap-2 ${tone.header}`}
                >
                  <h5 className={`text-sm sm:text-base font-bold font-outfit ${tone.title}`}>
                    {scenario?.label}
                  </h5>
                  {scenario?.badge && (
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${tone.badge}`}
                    >
                      {scenario.badge}
                    </span>
                  )}
                </div>

                <dl className="p-4 bg-white space-y-2.5 flex-1">
                  {metrics.map((metric, mIdx) => (
                    <div
                      key={`${metric?.label || 'metric'}-${mIdx}`}
                      className="flex items-baseline justify-between gap-3 pb-2 border-b border-slate-100 last:pb-0 last:border-b-0"
                    >
                      <dt className="text-xs sm:text-sm text-slate-600 leading-snug">
                        {metric?.label}
                      </dt>
                      <dd
                        className={`text-sm sm:text-[15px] font-extrabold font-outfit tabular-nums text-right shrink-0 ${tone.value}`}
                      >
                        {metric?.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {scenario?.summary && (
                  <p className={`px-4 py-3 text-xs sm:text-sm leading-relaxed ${tone.summary}`}>
                    {scenario.summary}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Optional Takeaway */}
      {takeaway && (
        <div className="px-5 py-3.5 sm:px-6 bg-slate-50 border-t border-slate-200/80 flex items-start gap-2.5">
          <Lightbulb className={`w-4 h-4 shrink-0 mt-0.5 ${theme.takeawayIcon}`} />
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="text-slate-900 font-bold">Conclusión clave: </strong>
            {takeaway}
          </p>
        </div>
      )}
    </div>
  );
}
