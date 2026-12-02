"use client";

import { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

const KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
  'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for',
  'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'match', 'case',
  'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with',
  'yield', 'const', 'let', 'var', 'function', 'export', 'default', 'new',
  'interface', 'type', 'enum', 'implements', 'extends', 'readonly', 'public',
  'private', 'protected', 'typeof', 'keyof', 'switch', 'throw', 'catch', 'null',
  'undefined', 'true', 'false', 'of', 'satisfies', 'unknown', 'never', 'void',
  'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'OUTER', 'GROUP',
  'BY', 'ORDER', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE',
  'TABLE', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'NOT', 'NULL', 'AS', 'ON',
  'HAVING', 'LIMIT', 'OFFSET', 'DISTINCT', 'INDEX', 'BEGIN', 'COMMIT', 'ROLLBACK',
  'CASE', 'WHEN', 'THEN', 'END', 'DESC', 'ASC', 'WITH', 'VIEW', 'EXPLAIN',
  'BETWEEN', 'LIKE', 'AND', 'OR', 'IN', 'IS', 'OVER', 'PARTITION',
  'fn', 'mut', 'pub', 'struct', 'impl', 'trait', 'use', 'mod', 'loop', 'where',
  'ref', 'move', 'package', 'func', 'chan', 'defer', 'go', 'select', 'nil',
  'map', 'final', 'late', 'required', 'super', 'this', 'static', 'abstract',
  'WORKDIR', 'COPY', 'RUN', 'EXPOSE', 'CMD', 'ENTRYPOINT', 'ENV', 'ARG', 'USER',
  'HEALTHCHECK', 'apiVersion', 'kind', 'metadata', 'spec', 'containers', 'replicas',
  'selector', 'ports', 'services', 'volumes', 'jobs', 'steps', 'uses', 'needs',
  'permissions', 'strategy', 'matrix', 'POST', 'PUT', 'PATCH', 'HGET', 'HGETALL',
  'RPOP', 'SADD', 'INCR', 'DEL', 'SETEX'
]);

const BUILTINS = new Set([
  'print', 'len', 'type', 'range', 'input', 'int', 'str', 'float', 'bool',
  'list', 'dict', 'set', 'tuple', 'open', 'enumerate', 'zip', 'sum', 'min',
  'max', 'round', 'sorted', 'isinstance', 'abs', 'any', 'all', 'console', 'log',
  'useState', 'useEffect', 'useMemo', 'useRef', 'useContext', 'fetch', 'document',
  'window', 'JSON', 'Array', 'Object', 'Promise', 'Map', 'Set', 'Math', 'Date',
  'Number', 'String', 'Boolean', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'COALESCE',
  'ROW_NUMBER', 'RANK', 'INT', 'VARCHAR', 'DECIMAL', 'DATE', 'BOOLEAN', 'SERIAL',
  'println', 'format', 'Vec', 'Option', 'Result', 'Some', 'Ok', 'Err',
  'fmt', 'Println', 'Printf', 'make', 'append', 'cap', 'error',
  'Widget', 'BuildContext', 'StatelessWidget', 'StatefulWidget', 'State',
  'setState', 'Scaffold', 'AppBar', 'Column', 'Row', 'Text', 'ElevatedButton',
  'ListView', 'Navigator',
  'docker', 'kubectl', 'helm', 'mongosh', 'redis', 'git', 'curl', 'trivy',
  'gitleaks', 'semgrep', 'npm', 'pytest', 'find', 'findOne', 'insertOne', 'insertMany',
  'updateOne', 'deleteOne', 'aggregate', 'createIndex', 'explain', 'GET', 'EXPIRE',
  'HSET', 'LPUSH', 'ZADD', 'TTL',
  'np', 'pd', 'DataFrame', 'Pipeline', 'StandardScaler', 'train_test_split',
  'torch', 'nn', 'AsyncOpenAI', 'OpenAI', 'zod'
]);

// Single-pass tokenizer returning React spans (no dangerouslySetInnerHTML)
function tokenizeLine(line, language) {
  const isShell = language === 'bash' || language === 'shell' || language === 'terminal';
  const tokenRegex = isShell
    ? /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b)/g
    : /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`[^`]*`|--[^\n]*|#[^\n]*|\/\/[^\n]*|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;

  const nodes = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = null;

    if (token.startsWith('#') || token.startsWith('//') || token.startsWith('--')) {
      cls = 'text-slate-400 italic';
    } else if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith('`') ||
      token.startsWith('"""') ||
      token.startsWith("'''")
    ) {
      cls = 'text-amber-300';
    } else if (token.startsWith('@')) {
      cls = 'text-pink-400';
    } else if (/^\d/.test(token)) {
      cls = 'text-orange-300';
    } else if (KEYWORDS.has(token)) {
      cls = 'text-violet-300 font-semibold';
    } else if (BUILTINS.has(token)) {
      cls = 'text-sky-300';
    }

    if (cls) {
      nodes.push(
        <span key={key++} className={cls}>
          {token}
        </span>
      );
    } else {
      nodes.push(token);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : ' ';
}

export default function CodeBlock({
  code = '',
  language = 'python',
  title,
  output,
  highlightLines = [],
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.replace(/\n$/, '').split('\n');
  const highlightSet = new Set(highlightLines);

  return (
    <div className="not-prose guide-widget my-6 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">
            {language}
          </span>
          {title && (
            <span className="text-xs font-medium text-slate-400 truncate">
              {title}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copiar código"
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-300">Copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-400" />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>

      {/* Code Content */}
      <pre className="p-4 sm:p-5 overflow-x-auto text-sm leading-relaxed text-slate-100 bg-slate-950 font-mono">
        <code className="block bg-transparent p-0 text-inherit font-normal">
          {lines.map((line, idx) => {
            const lineNum = idx + 1;
            const isHighlighted = highlightSet.has(lineNum);
            return (
              <div
                key={idx}
                className={
                  isHighlighted
                    ? 'bg-emerald-500/15 -mx-4 px-4 border-l-2 border-emerald-400'
                    : ''
                }
              >
                {tokenizeLine(line, language)}
              </div>
            );
          })}
        </code>
      </pre>

      {/* Optional Console Output */}
      {output !== undefined && output !== null && output !== '' && (
        <div className="border-t border-slate-800 bg-slate-900/70 px-4 sm:px-5 py-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>Salida en consola</span>
          </div>
          <pre className="text-xs sm:text-sm font-mono text-emerald-300 whitespace-pre-wrap overflow-x-auto bg-transparent p-0">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
}
