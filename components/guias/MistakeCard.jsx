import { AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function MistakeCard({
  title = 'Error común y cómo solucionarlo',
  wrongCode,
  errorText,
  fixedCode,
  explanation,
  language = 'python',
}) {
  return (
    <div className="not-prose guide-widget my-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
      <div className="flex items-center gap-2.5 mb-4">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
        <h4 className="text-base font-bold text-slate-900 font-outfit">
          {title}
        </h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Wrong Code Panel */}
        <div className="rounded-xl border border-rose-200 bg-white overflow-hidden">
          <div className="px-3.5 py-2 bg-rose-50 border-b border-rose-200 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
              Qué suele fallar
            </span>
            <span className="text-[11px] font-mono text-rose-500">{language}</span>
          </div>
          <pre className="p-3.5 text-xs sm:text-sm font-mono text-slate-800 bg-white overflow-x-auto leading-relaxed">
            <code className="bg-transparent p-0 text-inherit">{wrongCode}</code>
          </pre>
          {errorText && (
            <div className="px-3.5 py-2.5 bg-rose-50/70 border-t border-rose-100 text-xs font-mono text-rose-700">
              {errorText}
            </div>
          )}
        </div>

        {/* Fixed Code Panel */}
        <div className="rounded-xl border border-emerald-200 bg-white overflow-hidden">
          <div className="px-3.5 py-2 bg-emerald-50 border-b border-emerald-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Forma correcta
            </span>
          </div>
          <pre className="p-3.5 text-xs sm:text-sm font-mono text-slate-800 bg-white overflow-x-auto leading-relaxed">
            <code className="bg-transparent p-0 text-inherit">{fixedCode}</code>
          </pre>
        </div>
      </div>

      {explanation && (
        <p className="mt-4 text-sm text-slate-700 leading-relaxed">
          <strong className="text-slate-900 font-bold">Por qué ocurre: </strong>
          {explanation}
        </p>
      )}
    </div>
  );
}
