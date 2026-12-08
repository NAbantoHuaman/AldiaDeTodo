"use client";

import { useState } from 'react';
import { Search, BookA } from 'lucide-react';

const ACCENT_MAP = {
  emerald: {
    icon: 'text-emerald-600',
    inputFocus: 'focus:border-emerald-500',
    exampleLabel: 'text-emerald-700',
  },
  teal: {
    icon: 'text-teal-600',
    inputFocus: 'focus:border-teal-500',
    exampleLabel: 'text-teal-700',
  },
  green: {
    icon: 'text-emerald-600',
    inputFocus: 'focus:border-emerald-500',
    exampleLabel: 'text-emerald-700',
  },
  blue: {
    icon: 'text-blue-600',
    inputFocus: 'focus:border-blue-500',
    exampleLabel: 'text-blue-700',
  },
  indigo: {
    icon: 'text-indigo-600',
    inputFocus: 'focus:border-indigo-500',
    exampleLabel: 'text-indigo-700',
  },
  violet: {
    icon: 'text-violet-600',
    inputFocus: 'focus:border-violet-500',
    exampleLabel: 'text-violet-700',
  },
  amber: {
    icon: 'text-amber-600',
    inputFocus: 'focus:border-amber-500',
    exampleLabel: 'text-amber-800',
  },
  orange: {
    icon: 'text-orange-600',
    inputFocus: 'focus:border-orange-500',
    exampleLabel: 'text-orange-700',
  },
  rose: {
    icon: 'text-rose-600',
    inputFocus: 'focus:border-rose-500',
    exampleLabel: 'text-rose-700',
  },
  pink: {
    icon: 'text-pink-600',
    inputFocus: 'focus:border-pink-500',
    exampleLabel: 'text-pink-700',
  },
  slate: {
    icon: 'text-slate-600',
    inputFocus: 'focus:border-slate-500',
    exampleLabel: 'text-slate-800',
  },
};

export default function GlossarySection({
  terms = [],
  variant = 'code',
  accentColor = 'emerald',
}) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const theme = ACCENT_MAP[accentColor] || ACCENT_MAP.emerald;
  const isEditorial = variant === 'editorial';

  const filtered = q
    ? terms.filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q)
      )
    : terms;

  return (
    <div className="not-prose guide-widget my-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
          <BookA className={`w-4 h-4 ${theme.icon}`} />
          <span>{filtered.length} términos mostrados</span>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filtrar término..."
            aria-label="Filtrar término del glosario"
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none ${theme.inputFocus}`}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
          No encontramos términos que coincidan con &quot;{query}&quot;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.term}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between gap-3"
            >
              <div>
                <h4 className="text-base font-extrabold text-slate-900 font-outfit mb-1.5">
                  {item.term}
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.definition}
                </p>
              </div>
              {item.example && (
                <div className="pt-2.5 border-t border-slate-100">
                  {isEditorial ? (
                    <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <span className={`font-bold mr-1.5 ${theme.exampleLabel}`}>
                        Ejemplo:
                      </span>
                      <span>{item.example}</span>
                    </div>
                  ) : (
                    <code className="block text-xs font-mono bg-slate-950 text-emerald-300 px-3 py-2 rounded-lg overflow-x-auto">
                      {item.example}
                    </code>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
