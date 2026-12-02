"use client";

import { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import CodeBlock from './CodeBlock';

export default function QuickCheckQuiz({
  question,
  code,
  language = 'python',
  options = [],
  correctIndex = 0,
  explanation,
}) {
  const [selected, setSelected] = useState(null);
  const answered = selected !== null;
  const isCorrect = selected === correctIndex;

  return (
    <div className="not-prose guide-widget my-6 rounded-2xl border border-amber-200 bg-amber-50/60 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
          <HelpCircle className="w-4 h-4 text-amber-600" />
          Comprueba lo aprendido
        </span>
        {answered && (
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reintentar
          </button>
        )}
      </div>

      <h4 className="text-base font-bold text-slate-900 font-outfit mb-3">
        {question}
      </h4>

      {code && <CodeBlock code={code} language={language} title="Fragmento a analizar" />}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
        {options.map((opt, idx) => {
          const isThisCorrect = idx === correctIndex;
          const isThisSelected = idx === selected;
          let btnClass =
            'bg-white hover:bg-amber-50 border-slate-200 text-slate-800';

          if (answered) {
            if (isThisCorrect) {
              btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
            } else if (isThisSelected) {
              btnClass = 'bg-rose-50 border-rose-400 text-rose-900';
            } else {
              btnClass = 'bg-white/60 border-slate-200 text-slate-400';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={answered}
              onClick={() => setSelected(idx)}
              className={`flex items-center justify-between gap-2 text-left px-4 py-3 rounded-xl border text-sm transition-all cursor-pointer disabled:cursor-default ${btnClass}`}
            >
              <span className="font-mono text-xs sm:text-sm">{opt}</span>
              {answered && isThisCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              {answered && isThisSelected && !isThisCorrect && (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {answered && explanation && (
        <div
          className={`mt-4 p-4 rounded-xl border text-sm leading-relaxed ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <strong className="font-bold block mb-1">
            {isCorrect ? '¡Correcto!' : 'Casi — revisemos por qué:'}
          </strong>
          {explanation}
        </div>
      )}
    </div>
  );
}
