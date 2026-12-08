import { BookOpen, CheckCircle2, Scale, XCircle } from 'lucide-react';

export default function MythVsEvidenceCard({
  title = 'Mito común vs. práctica basada en evidencia',
  mythLabel = 'Mito o error frecuente',
  myth,
  consequence,
  evidenceLabel = 'Evidencia y práctica recomendada',
  evidence,
  explanation,
  source,
}) {
  return (
    <div className="not-prose guide-widget my-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
      <div className="flex items-center gap-2.5 mb-4">
        <Scale className="w-5 h-5 text-slate-700 shrink-0" />
        <h4 className="text-base sm:text-lg font-bold text-slate-900 font-outfit">
          {title}
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Myth / Common Mistake Column */}
        <div className="rounded-xl border border-rose-200 bg-white overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 bg-rose-50 border-b border-rose-200 flex items-center gap-2">
            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider text-rose-800">
              {mythLabel}
            </span>
          </div>
          <div className="p-4 text-sm text-slate-800 leading-relaxed flex-1 whitespace-pre-line font-sans">
            {myth}
          </div>
          {consequence && (
            <div className="px-4 py-3 bg-rose-50/70 border-t border-rose-100 text-xs sm:text-sm text-rose-900 leading-relaxed">
              <strong className="font-bold">Consecuencia: </strong>
              {consequence}
            </div>
          )}
        </div>

        {/* Evidence / Recommended Practice Column */}
        <div className="rounded-xl border border-emerald-200 bg-white overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 bg-emerald-50 border-b border-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              {evidenceLabel}
            </span>
          </div>
          <div className="p-4 text-sm text-slate-800 leading-relaxed flex-1 whitespace-pre-line font-sans">
            {evidence}
          </div>
        </div>
      </div>

      {explanation && (
        <p className="mt-4 text-sm text-slate-700 leading-relaxed">
          <strong className="text-slate-900 font-bold">Por qué funciona así: </strong>
          {explanation}
        </p>
      )}

      {source && (
        <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-start gap-1.5 text-xs text-slate-500 leading-relaxed">
          <BookOpen className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
          <span>
            <strong className="font-semibold text-slate-600">Referencia: </strong>
            {source}
          </span>
        </div>
      )}
    </div>
  );
}
