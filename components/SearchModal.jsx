"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Search, X, BookOpen, FileText, ArrowRight, Loader2, Sparkles, Wrench } from 'lucide-react';

const POPULAR_TAGS = [
  'Productividad',
  'Finanzas',
  'Python',
  'Salud Mental',
  'Inteligencia Emocional',
  'JavaScript',
  'Hábitos'
];

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ articles: [], guides: [], tools: [] });
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  // Auto-focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setQuery('');
      setResults({ articles: [], guides: [], tools: [] });
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Debounced search
  useEffect(() => {
    if (!query.trim() || query.trim().length < 2) {
      setResults({ articles: [], guides: [], tools: [] });
      setLoading(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data);
        }
      } catch (err) {
        console.error('Error buscando:', err);
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  const totalResults =
    (results.articles?.length || 0) +
    (results.guides?.length || 0) +
    (results.tools?.length || 0);
  const hasSearched = query.trim().length >= 2;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
          <Search className="w-5 h-5 text-indigo-600 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por tema, guía o palabra clave..."
            className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 text-base sm:text-lg font-medium outline-none"
          />
          {loading && <Loader2 className="w-5 h-5 text-indigo-600 animate-spin flex-shrink-0" />}
          {query && !loading && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition"
              aria-label="Borrar búsqueda"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={onClose}
            className="text-[11px] font-bold uppercase tracking-wider text-slate-400 hover:text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg shadow-sm transition"
          >
            ESC
          </button>
        </div>

        {/* Results / Suggestions Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
          {!hasSearched && (
            <div>
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                Búsquedas Populares
              </div>
              <div className="flex flex-wrap gap-2">
                {POPULAR_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="text-xs font-semibold px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {hasSearched && !loading && totalResults === 0 && (
            <div className="py-12 text-center">
              <p className="text-slate-500 font-medium text-base mb-1">
                No se encontraron resultados para &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-slate-400">
                Prueba buscando términos generales como <em>finanzas</em>, <em>productividad</em>, <em>python</em> o <em>hábitos</em>.
              </p>
            </div>
          )}

          {/* Herramientas Results */}
          {results.tools && results.tools.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                <span className="flex items-center gap-2 text-amber-600">
                  <Wrench className="w-4 h-4" />
                  Herramientas Interactivas ({results.tools.length})
                </span>
                <Link
                  href="/herramientas"
                  onClick={onClose}
                  className="text-slate-400 hover:text-indigo-600 transition font-bold"
                >
                  Ver todas →
                </Link>
              </div>
              <div className="space-y-2">
                {results.tools.map((t) => (
                  <Link
                    key={t.slug}
                    href={`/herramientas/${t.slug}`}
                    onClick={onClose}
                    className="group flex items-start justify-between p-3.5 rounded-2xl hover:bg-amber-50/60 border border-transparent hover:border-amber-100 transition"
                  >
                    <div className="pr-4">
                      <h4 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition">
                        {t.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{t.description}</p>
                    </div>
                    <span className="flex-shrink-0 text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100">
                      {t.category}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Guías Maestras Results */}
          {results.guides.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                <span className="flex items-center gap-2 text-indigo-600">
                  <BookOpen className="w-4 h-4" />
                  Guías Maestras ({results.guides.length})
                </span>
                <Link 
                  href="/guias" 
                  onClick={onClose}
                  className="text-slate-400 hover:text-indigo-600 transition font-bold"
                >
                  Ver todas →
                </Link>
              </div>
              <div className="space-y-2">
                {results.guides.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/guias/${g.slug}`}
                    onClick={onClose}
                    className="group flex items-start justify-between p-3.5 rounded-2xl hover:bg-indigo-50/60 border border-transparent hover:border-indigo-100 transition"
                  >
                    <div className="pr-4">
                      <h4 className="font-bold text-slate-900 text-sm group-hover:text-indigo-600 transition">
                        {g.title}
                      </h4>
                      {g.excerpt && (
                        <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                          {g.excerpt}
                        </p>
                      )}
                    </div>
                    <span className="flex-shrink-0 text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                      {g.readTime || 'Guía'}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Artículos Results */}
          {results.articles.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
                <span className="flex items-center gap-2 text-slate-700">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  Artículos ({results.articles.length})
                </span>
                <Link 
                  href={`/articulos?q=${encodeURIComponent(query)}`}
                  onClick={onClose}
                  className="text-slate-400 hover:text-indigo-600 transition font-bold"
                >
                  Ver en feed →
                </Link>
              </div>
              <div className="space-y-2">
                {results.articles.map((a) => (
                  <Link
                    key={a.slug}
                    href={`/articulos/${a.slug}`}
                    onClick={onClose}
                    className="group flex items-center justify-between p-3.5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition"
                  >
                    <div className="pr-4">
                      <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md mr-2">
                        {a.category}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm inline group-hover:text-indigo-600 transition">
                        {a.title}
                      </h4>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 px-6 flex items-center justify-between text-[11px] text-slate-400">
          <span>Pulsa <kbd className="font-mono bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-600">ESC</kbd> para salir</span>
          <span className="hidden sm:inline">Explorando AldiaDeTodo</span>
        </div>
      </div>
    </div>
  );
}
