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
  'RPOP', 'SADD', 'INCR', 'DEL', 'SETEX',
  // GDScript & C# / Unity keywords
  'signal', 'onready', 'class_name', 'preload',
  'using', 'namespace', 'override', 'virtual', 'sealed', 'foreach', 'delegate'
]);

const GDSCRIPT_KEYWORDS = new Set([
  'extends', 'func', 'signal', 'var', 'const', 'export', 'onready',
  'class_name', 'preload', 'load', 'pass', 'match', 'self', 'tool', 'enum',
  'if', 'elif', 'else', 'for', 'while', 'break', 'continue', 'return',
  'and', 'or', 'not', 'in', 'is', 'as', 'await', 'static', 'super', 'void',
  'true', 'false', 'null'
]);

const CSHARP_KEYWORDS = new Set([
  'using', 'namespace', 'public', 'private', 'protected', 'internal',
  'class', 'struct', 'interface', 'enum', 'void', 'float', 'int', 'bool',
  'string', 'double', 'decimal', 'char', 'byte', 'short', 'long', 'object',
  'override', 'virtual', 'abstract', 'sealed', 'static', 'readonly', 'const',
  'new', 'return', 'var', 'event', 'delegate', 'ref', 'out', 'in', 'params',
  'if', 'else', 'switch', 'case', 'default', 'for', 'foreach', 'while', 'do',
  'break', 'continue', 'try', 'catch', 'finally', 'throw', 'async', 'await',
  'this', 'base', 'null', 'true', 'false', 'typeof', 'nameof', 'sizeof', 'is', 'as'
]);

const CSHARP_ATTRIBUTES = new Set([
  'SerializeField', 'Header', 'Range', 'RequireComponent', 'Tooltip',
  'HideInInspector', 'CreateAssetMenu', 'ContextMenu'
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
  'torch', 'nn', 'AsyncOpenAI', 'OpenAI', 'zod',
  // GDScript / Godot 4 & C# / Unity core types and APIs
  'Vector2', 'Vector3', 'CharacterBody2D', 'Area2D', 'Node2D', 'Sprite2D',
  'RigidBody2D', 'CollisionShape2D', 'Camera2D', 'AudioStreamPlayer',
  'TileMapLayer', 'CanvasLayer', 'FileAccess', 'move_and_slide', 'is_on_floor',
  'get_node', 'queue_free', 'SerializeField', 'MonoBehaviour', 'GameObject',
  'Transform', 'Rigidbody2D', 'Collider2D', 'Quaternion', 'Mathf',
  'GetComponent', 'Instantiate', 'Destroy', 'FixedUpdate', 'Awake'
]);

const GDSCRIPT_BUILTINS = new Set([
  'Vector2', 'Vector3', 'Vector2i', 'Vector3i', 'Color', 'Rect2', 'Transform2D', 'Transform3D',
  'CharacterBody2D', 'CharacterBody3D', 'Area2D', 'Area3D', 'Node', 'Node2D', 'Node3D',
  'Sprite2D', 'Sprite3D', 'RigidBody2D', 'RigidBody3D', 'StaticBody2D', 'CollisionShape2D',
  'Camera2D', 'AudioStreamPlayer', 'AudioStreamPlayer2D', 'TileMapLayer', 'CanvasLayer',
  'Control', 'Tween', 'Timer', 'PackedScene', 'FileAccess', 'Dictionary', 'Array', 'String',
  'Input', 'Engine', 'OS', 'Time', 'JSON',
  'move_and_slide', 'move_toward', 'is_on_floor', 'is_on_wall', 'is_on_ceiling',
  'get_node', 'get_tree', 'get_parent', 'add_child', 'queue_free', 'instantiate',
  'emit', 'connect', 'lerp', 'clamp', 'randf', 'randf_range', 'randi_range',
  'create_tween', 'tween_property', 'get_vector', 'get_axis',
  'is_action_pressed', 'is_action_just_pressed', 'is_action_just_released',
  'normalized', 'stringify', 'parse_string', 'file_exists', 'get_file_as_string', 'store_string',
  '_ready', '_process', '_physics_process', '_input', '_unhandled_input',
  'delta', 'velocity', 'position', 'global_position', 'TYPE_DICTIONARY'
]);

const CSHARP_BUILTINS = new Set([
  'SerializeField', 'MonoBehaviour', 'ScriptableObject', 'GameObject', 'Transform',
  'Rigidbody', 'Rigidbody2D', 'Collider', 'Collider2D', 'BoxCollider2D', 'SpriteRenderer',
  'Animator', 'AudioSource', 'Camera', 'Vector2', 'Vector3', 'Quaternion', 'Color',
  'Mathf', 'Time', 'Input', 'Debug', 'Action', 'Func', 'List', 'Dictionary',
  'IEnumerator', 'Coroutine', 'Application', 'SceneManager', 'Physics', 'Physics2D',
  'GetComponent', 'TryGetComponent', 'AddComponent', 'FindWithTag', 'Instantiate', 'Destroy',
  'Translate', 'Rotate', 'Normalize', 'GetAxis', 'GetAxisRaw', 'GetKey', 'GetKeyDown',
  'GetButtonDown', 'Log', 'LogWarning', 'LogError', 'Invoke', 'StartCoroutine',
  'Start', 'Update', 'FixedUpdate', 'LateUpdate', 'Awake', 'OnEnable', 'OnDisable', 'OnDestroy',
  'OnTriggerEnter2D', 'OnCollisionEnter2D', 'deltaTime', 'fixedDeltaTime', 'unscaledDeltaTime',
  'transform', 'gameObject'
]);

// Single-pass tokenizer returning React spans (no dangerouslySetInnerHTML)
function tokenizeLine(line, language) {
  const lang = (language || '').toLowerCase();
  const isShell = lang === 'bash' || lang === 'shell' || lang === 'terminal';
  const isGDScript = lang === 'gdscript' || lang === 'gd';
  const isCSharp = lang === 'csharp' || lang === 'cs' || lang === 'c#';

  let tokenRegex;
  if (isShell) {
    tokenRegex = /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b)/g;
  } else if (isCSharp) {
    tokenRegex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|[@$]?"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[A-Za-z_]\w*|\b\d+(?:\.\d+)?[fFdDmMuUlL]?\b|\b[A-Za-z_]\w*\b)/g;
  } else if (isGDScript) {
    tokenRegex = /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[^\n]*|\/\/[^\n]*|@[A-Za-z_]\w*|\$[A-Za-z_][\w/]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  } else {
    tokenRegex = /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`[^`]*`|--[^\n]*|#[^\n]*|\/\/[^\n]*|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  }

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

    if (
      token.startsWith('//') ||
      token.startsWith('/*') ||
      (!isCSharp && (token.startsWith('#') || token.startsWith('--')))
    ) {
      cls = 'text-slate-400 italic';
    } else if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith('`') ||
      token.startsWith('"""') ||
      token.startsWith("'''") ||
      (isCSharp && (token.startsWith('@"') || token.startsWith('$"')))
    ) {
      cls = 'text-amber-300';
    } else if (
      token.startsWith('@') ||
      (isCSharp && (token.startsWith('#') || CSHARP_ATTRIBUTES.has(token)))
    ) {
      cls = 'text-pink-400';
    } else if (isGDScript && token.startsWith('$')) {
      cls = 'text-emerald-300';
    } else if (/^\d/.test(token)) {
      cls = 'text-orange-300';
    } else if (isCSharp) {
      if (CSHARP_KEYWORDS.has(token)) {
        cls = 'text-violet-300 font-semibold';
      } else if (CSHARP_BUILTINS.has(token)) {
        cls = 'text-sky-300';
      }
    } else if (isGDScript) {
      if (GDSCRIPT_KEYWORDS.has(token)) {
        cls = 'text-violet-300 font-semibold';
      } else if (GDSCRIPT_BUILTINS.has(token) || BUILTINS.has(token)) {
        cls = 'text-sky-300';
      }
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
