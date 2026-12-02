"use client";

import { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Terminal } from 'lucide-react';

function buildRunnerSrcDoc(userCode) {
  const safeCode = JSON.stringify(userCode);
  return `<!doctype html>
<html>
<head><meta charset="utf-8" /></head>
<body>
<script>
  const send = (type, text) => {
    parent.postMessage({ source: 'aldiadetodo-sandbox', type, text }, '*');
  };
  const fmt = (args) => args.map(a => {
    if (typeof a === 'object' && a !== null) {
      try { return JSON.stringify(a); } catch { return String(a); }
    }
    return String(a);
  }).join(' ');
  console.log = (...args) => send('log', fmt(args));
  console.warn = (...args) => send('warn', fmt(args));
  console.error = (...args) => send('error', fmt(args));
  window.onerror = (msg) => { send('error', String(msg)); return true; };
  try {
    const fn = new Function(${safeCode});
    fn();
    send('done', '');
  } catch (err) {
    send('error', err && err.message ? err.message : String(err));
  }
<\/script>
</body>
</html>`;
}

export default function CodeSandbox({
  initialCode = 'console.log("Hola desde el navegador");',
  title = 'Consola interactiva JavaScript',
}) {
  const [code, setCode] = useState(initialCode);
  const [logs, setLogs] = useState([]);
  const [srcDoc, setSrcDoc] = useState('');
  const [runKey, setRunKey] = useState(0);
  const iframeRef = useRef(null);

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data;
      if (!data || data.source !== 'aldiadetodo-sandbox') return;
      if (data.type === 'done') return;
      setLogs((prev) => [...prev, { type: data.type, text: data.text }]);
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const runCode = () => {
    setLogs([]);
    setSrcDoc(buildRunnerSrcDoc(code));
    setRunKey((k) => k + 1);
  };

  const resetCode = () => {
    setCode(initialCode);
    setLogs([]);
    setSrcDoc('');
  };

  return (
    <div className="not-prose guide-widget my-6 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg">
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
        <span className="text-xs font-bold text-slate-300">{title}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetCode}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restablecer
          </button>
          <button
            type="button"
            onClick={runCode}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" /> Ejecutar código
          </button>
        </div>
      </div>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        rows={6}
        aria-label={title}
        className="w-full p-4 bg-slate-950 text-slate-100 font-mono text-sm leading-relaxed focus:outline-none resize-y"
      />

      <div className="border-t border-slate-800 bg-slate-900/70 px-4 py-3">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
          <Terminal className="w-3.5 h-3.5 text-emerald-400" />
          <span>Resultado</span>
        </div>
        {logs.length === 0 ? (
          <p className="text-xs font-mono text-slate-500">
            Pulsa &quot;Ejecutar código&quot; para ver la salida aquí.
          </p>
        ) : (
          <div className="space-y-1 font-mono text-xs sm:text-sm">
            {logs.map((entry, idx) => (
              <div
                key={idx}
                className={
                  entry.type === 'error'
                    ? 'text-rose-400'
                    : entry.type === 'warn'
                    ? 'text-amber-300'
                    : 'text-emerald-300'
                }
              >
                {entry.text}
              </div>
            ))}
          </div>
        )}
      </div>

      {srcDoc && (
        <iframe
          key={runKey}
          ref={iframeRef}
          title="Sandbox de ejecución"
          sandbox="allow-scripts"
          srcDoc={srcDoc}
          className="hidden"
        />
      )}
    </div>
  );
}
