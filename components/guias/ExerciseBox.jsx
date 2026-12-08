"use client";

import { useState } from 'react';
import { Dumbbell, Eye, EyeOff, Sparkles } from 'lucide-react';
import CodeBlock from './CodeBlock';

export default function ExerciseBox({
  title = 'Ejercicios prácticos',
  tasks = [],
  solutionCode,
  solutionText,
  solutionOutput,
  solutionExplanation,
  language = 'python',
  variant = 'code',
}) {
  const [open, setOpen] = useState(false);
  const isEditorial = variant === 'editorial';
  const resolvedEditorialSolution = solutionText || solutionCode;
  const hasSolution = isEditorial
    ? Boolean(resolvedEditorialSolution || solutionExplanation)
    : Boolean(solutionCode);

  return (
    <div className="not-prose guide-widget my-6 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <Dumbbell className="w-4 h-4" />
          </div>
          <h4 className="text-base sm:text-lg font-bold text-slate-900 font-outfit">
            {title}
          </h4>
        </div>

        {hasSolution && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 transition-colors cursor-pointer shrink-0 shadow-xs"
          >
            {open ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Ocultar solución</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Ver solución explicada</span>
              </>
            )}
          </button>
        )}
      </div>

      <ol className="space-y-2.5">
        {tasks.map((task, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-slate-800 leading-relaxed">
            <span className="w-6 h-6 rounded-lg bg-white border border-indigo-200 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
              {idx + 1}
            </span>
            <span>{task}</span>
          </li>
        ))}
      </ol>

      {open && hasSolution && (
        <div className="mt-5 pt-5 border-t border-indigo-200/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Solución comentada</span>
          </div>
          {isEditorial ? (
            resolvedEditorialSolution && (
              <div className="bg-white rounded-xl border border-indigo-100 p-4 sm:p-5 text-sm text-slate-800 leading-relaxed whitespace-pre-line shadow-xs">
                {resolvedEditorialSolution}
              </div>
            )
          ) : (
            <CodeBlock
              code={solutionCode}
              language={language}
              title="Solución propuesta"
              output={solutionOutput}
            />
          )}
          {solutionExplanation && (
            <p className="mt-3 text-sm text-slate-700 leading-relaxed bg-white rounded-xl p-4 border border-indigo-100">
              {solutionExplanation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
