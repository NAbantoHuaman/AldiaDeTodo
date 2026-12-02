'use client';

import { useState } from 'react';
import { Braces, Copy, Check, Trash2, Sparkles, Minimize2, ArrowDownAZ } from 'lucide-react';

const SAMPLE_JSON = `{
  "proyecto": "AldiaDeTodo",
  "version": 2,
  "herramientas": ["50/30/20", "Interés Compuesto", "JSON Formatter"],
  "config": {
    "privacidad": "100% local",
    "idioma": "es"
  }
}`;

function sortKeysDeep(val) {
  if (Array.isArray(val)) return val.map(sortKeysDeep);
  if (val && typeof val === 'object') {
    return Object.keys(val)
      .sort()
      .reduce((acc, key) => {
        acc[key] = sortKeysDeep(val[key]);
        return acc;
      }, {});
  }
  return val;
}

function getDepth(val) {
  if (!val || typeof val !== 'object') return 0;
  const values = Array.isArray(val) ? val : Object.values(val);
  if (values.length === 0) return 1;
  return 1 + Math.max(...values.map(getDepth));
}

export default function JsonFormatterTool() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [indent, setIndent] = useState(2);
  const [copied, setCopied] = useState(false);

  let parsed = null;
  let errorMsg = '';

  if (input.trim()) {
    try {
      parsed = JSON.parse(input);
    } catch (err) {
      errorMsg = err.message || 'JSON inválido';
    }
  }

  const handleFormat = () => {
    if (!parsed && parsed !== false && parsed !== 0 && parsed !== null) return;
    if (errorMsg || !input.trim()) return;
    setInput(JSON.stringify(parsed, null, indent));
  };

  const handleMinify = () => {
    if (errorMsg || !input.trim()) return;
    setInput(JSON.stringify(parsed));
  };

  const handleSortKeys = () => {
    if (errorMsg || !input.trim()) return;
    setInput(JSON.stringify(sortKeysDeep(parsed), null, indent));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  const byteSize = new Blob([input]).size;
  const depth = parsed && !errorMsg ? getDepth(parsed) : 0;

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleFormat}
            disabled={!!errorMsg || !input.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 disabled:opacity-40 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" /> Formatear
          </button>
          <button
            type="button"
            onClick={handleMinify}
            disabled={!!errorMsg || !input.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" /> Minificar
          </button>
          <button
            type="button"
            onClick={handleSortKeys}
            disabled={!!errorMsg || !input.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 text-slate-800 rounded-xl text-xs font-bold hover:bg-slate-200 disabled:opacity-40 cursor-pointer"
          >
            <ArrowDownAZ className="w-3.5 h-3.5" /> Ordenar claves
          </button>
          <select
            value={indent}
            onChange={(e) => setIndent(Number(e.target.value))}
            aria-label="Espacios de sangría"
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white"
          >
            <option value={2}>2 espacios</option>
            <option value={4}>4 espacios</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setInput(SAMPLE_JSON)}
            className="px-3 py-2 text-xs font-bold text-indigo-600 hover:bg-indigo-50 rounded-xl cursor-pointer"
          >
            Cargar ejemplo
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copiado' : 'Copiar'}
          </button>
          <button
            type="button"
            onClick={() => setInput('')}
            className="p-2 border border-slate-300 rounded-xl text-slate-500 hover:text-rose-600 cursor-pointer"
            aria-label="Limpiar JSON"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Textarea */}
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        spellCheck={false}
        rows={14}
        placeholder="Pega aquí tu JSON para validar, formatear o minificar..."
        className="w-full font-mono text-sm p-5 rounded-2xl bg-slate-950 text-slate-100 border border-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none leading-relaxed"
      />

      {/* Status bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
        {!input.trim() ? (
          <span className="text-slate-500 font-medium">Introduce un documento JSON para validar.</span>
        ) : errorMsg ? (
          <span className="text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg font-mono">
            Error de sintaxis: {errorMsg}
          </span>
        ) : (
          <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5">
            <Braces className="w-3.5 h-3.5" /> JSON válido
          </span>
        )}

        <div className="flex items-center gap-4 text-slate-500 font-semibold">
          <span>Tamaño: {byteSize.toLocaleString('es-ES')} bytes</span>
          <span>Profundidad: {depth}</span>
        </div>
      </div>
    </div>
  );
}
