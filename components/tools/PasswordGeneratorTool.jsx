'use client';

import { useState, useCallback, useEffect } from 'react';
import { KeyRound, Copy, Check, RefreshCw } from 'lucide-react';

const SETS = {
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lower: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.<>?',
};

function generateSecurePassword(len, opts) {
  let upper = SETS.upper;
  let lower = SETS.lower;
  let numbers = SETS.numbers;
  let symbols = SETS.symbols;

  if (opts.excludeAmbiguous) {
    upper = upper.replace(/[OI]/g, '');
    lower = lower.replace(/[ol]/g, '');
    numbers = numbers.replace(/[01]/g, '');
  }

  let pool = '';
  if (opts.upper) pool += upper;
  if (opts.lower) pool += lower;
  if (opts.numbers) pool += numbers;
  if (opts.symbols) pool += symbols;
  if (!pool) pool = lower;

  const arr = new Uint32Array(len);
  window.crypto.getRandomValues(arr);
  let out = '';
  for (let i = 0; i < len; i++) {
    out += pool[arr[i] % pool.length];
  }
  return out;
}

function evaluatePassword(pwd) {
  if (!pwd) return { bits: 0, label: 'Sin contraseña', color: 'bg-slate-300', text: 'text-slate-500' };
  let pool = 0;
  if (/[a-z]/.test(pwd)) pool += 26;
  if (/[A-Z]/.test(pwd)) pool += 26;
  if (/[0-9]/.test(pwd)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(pwd)) pool += 32;
  const bits = Math.round(pwd.length * Math.log2(Math.max(1, pool)));

  if (bits < 40) return { bits, label: 'Débil', color: 'bg-rose-500', text: 'text-rose-600' };
  if (bits < 64) return { bits, label: 'Aceptable', color: 'bg-amber-500', text: 'text-amber-600' };
  if (bits < 90) return { bits, label: 'Fuerte', color: 'bg-emerald-500', text: 'text-emerald-600' };
  return { bits, label: 'Muy fuerte', color: 'bg-indigo-600', text: 'text-indigo-600' };
}

export default function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState({
    upper: true,
    lower: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: false,
  });
  const [password, setPassword] = useState('');
  const [customTest, setCustomTest] = useState('');
  const [copied, setCopied] = useState(false);

  const regenerate = useCallback(() => {
    setPassword(generateSecurePassword(length, opts));
  }, [length, opts]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const copyPassword = async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const genStrength = evaluatePassword(password);
  const testStrength = evaluatePassword(customTest);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-10 space-y-8">
      {/* Generated Output */}
      <div className="bg-slate-950 rounded-3xl p-6 md:p-8 text-white space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <code className="font-mono text-lg md:text-2xl break-all text-indigo-300 font-bold">
            {password || 'Generando...'}
          </code>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={regenerate}
              className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 cursor-pointer"
              aria-label="Generar nueva contraseña"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={copyPassword}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-black uppercase tracking-widest cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copiada' : 'Copiar'}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800">
          <span className="text-slate-400">
            Entropía estimada: <strong className="text-white">{genStrength.bits} bits</strong>
          </span>
          <span className="font-bold text-emerald-400">{genStrength.label}</span>
        </div>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-500">
            <span>Longitud de contraseña</span>
            <span className="text-indigo-600">{length} caracteres</span>
          </div>
          <input
            type="range"
            min="8"
            max="64"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />

          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              { key: 'upper', label: 'Mayúsculas (A-Z)' },
              { key: 'lower', label: 'Minúsculas (a-z)' },
              { key: 'numbers', label: 'Números (0-9)' },
              { key: 'symbols', label: 'Símbolos (!@#$)' },
              { key: 'excludeAmbiguous', label: 'Sin ambiguos (0O1lI)' },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center gap-2.5 text-sm font-medium text-slate-700 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={opts[item.key]}
                  onChange={(e) =>
                    setOpts((prev) => ({ ...prev, [item.key]: e.target.checked }))
                  }
                  className="w-4 h-4 accent-indigo-600 rounded"
                />
                {item.label}
              </label>
            ))}
          </div>
        </div>

        {/* Password Strength Checker */}
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-600">
            <KeyRound className="w-4 h-4 text-indigo-600" /> Probador de fortaleza (local)
          </div>
          <input
            type="text"
            value={customTest}
            onChange={(e) => setCustomTest(e.target.value)}
            placeholder="Escribe una clave de prueba para medir su entropía..."
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm font-mono outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <div className="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              style={{ width: `${Math.min(100, (testStrength.bits / 100) * 100)}%` }}
              className={`h-full transition-all duration-300 ${testStrength.color}`}
            />
          </div>
          <div className="flex justify-between text-xs font-semibold">
            <span className={testStrength.text}>{testStrength.label}</span>
            <span className="text-slate-500">{testStrength.bits} bits de entropía</span>
          </div>
        </div>
      </div>
    </div>
  );
}
