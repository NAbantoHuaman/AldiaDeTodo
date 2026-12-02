import Link from 'next/link';
import Image from 'next/image';
import {
  Zap, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Code, Cpu, ShieldCheck,
  HelpCircle, ArrowRight, Terminal, Layers, Activity, Lock, Globe
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "JavaScript Moderno (ES2025/ES2026): V8, Temporal API, Seguridad y Runtimes",
  description: "Guía práctica en 12 capítulos sobre JavaScript moderno: motor V8 y Event Loop, Temporal API, propuestas TC39 (Signals, Pipeline, Pattern Matching), memoria, Workers, WebAssembly, seguridad y Node.js vs Bun.",
  openGraph: {
    title: "JavaScript Moderno (ES2025/ES2026): V8, Temporal API, Seguridad y Runtimes",
    description: "Comprende cómo funciona JavaScript bajo el capó, qué APIs ya son estándar estable y qué propuestas siguen en evolución en TC39.",
    url: "https://aldiadetodo.com/guias/javascript-es2026",
    type: "article",
    images: [{ url: '/images/guias/javascript.png' }]
  },
  alternates: { canonical: '/guias/javascript-es2026' },
};

export default function GuiaJSModerno() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'JavaScript Moderno (ES2025/ES2026): V8, Temporal API, Seguridad y Runtimes',
    description: 'Manual técnico de JavaScript moderno en 12 capítulos sobre V8, reactividad, Temporal API, estado real de propuestas TC39, gestión de memoria, WebAssembly, Workers, seguridad XSS/CSP y WebGPU.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/javascript-es2026',
  };

  const chapters = [
    { id: "01", label: "Motor V8 y Event Loop", href: "#v8" },
    { id: "02", label: "Signals y Reactividad", href: "#signals" },
    { id: "03", label: "Temporal API sin Errores", href: "#temporal" },
    { id: "04", label: "Composición y Pipeline |>", href: "#pipeline" },
    { id: "05", label: "Pattern Matching e Inmutabilidad", href: "#logic" },
    { id: "06", label: "Memoria, GC y WeakRefs", href: "#memory" },
    { id: "07", label: "WebAssembly y JSPI", href: "#wasm" },
    { id: "08", label: "Web Workers y SharedArray", href: "#threads" },
    { id: "09", label: "Runtimes: Node.js, Bun, Deno", href: "#ecosystem" },
    { id: "10", label: "Seguridad: XSS, CSP & Prototype", href: "#security" },
    { id: "11", label: "WebGPU y Cómputo Paralelo", href: "#webgpu" },
    { id: "12", label: "Criterio Full-Stack JS", href: "#manifesto" },
  ];

  const faqs = [
    {
      q: "¿Qué propuestas de esta guía ya funcionan de forma nativa sin Babel ni polyfills?",
      a: "Iterator Helpers, Set methods nuevos (union, intersection), structuredClone y Web Workers llevan soporte amplio en navegadores y runtimes actuales. Temporal está en despliegue progresivo en motores modernos, mientras que Signals, Pipeline Operator y Pattern Matching siguen en el proceso TC39 y hoy se consumen vía librerías o sintaxis estándar equivalente."
    },
    {
      q: "¿Por qué Temporal resuelve problemas históricos del objeto Date?",
      a: "Date es mutable, mezcla fecha civil con instante UTC, usa meses indexados desde 0 (enero es 0) y carece de soporte robusto para zonas horarias IANA. Temporal separa explícitamente instantes exactos (Instant), fechas sin hora (PlainDate) y horas ligadas a una zona horaria real (ZonedDateTime)."
    },
    {
      q: "¿Qué causa que la interfaz web se congele aunque el código use async/await?",
      a: "async/await no mueve trabajo de CPU a otro hilo; solo pausa la función en microtasks. Si ejecutas un parseo enorme de JSON o un bucle pesado en el hilo principal, bloqueas el Event Loop y el navegador no puede pintar frames a 60 FPS."
    },
    {
      q: "¿Cómo elijo entre Node.js, Bun y Deno en un proyecto nuevo?",
      a: "Node.js (v22/v24 LTS) sigue siendo la apuesta más predecible por compatibilidad con librerías nativas y soporte en la nube. Bun destaca por velocidad de arranque, test runner integrado y ejecución directa de TypeScript; Deno aporta un modelo explícito de permisos y librería estándar curada."
    },
    {
      q: "¿Por qué innerHTML sigue siendo una vulnerabilidad frecuente en JavaScript?",
      a: "Insertar cadenas recibidas del usuario o de APIs externas en innerHTML permite ejecutar scripts arbitrarios (XSS). Usa textContent para texto plano, o sanitizadores probados junto a una Content Security Policy (CSP) estricta y Trusted Types cuando necesites renderizar HTML enriquecido."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-yellow-50 to-white py-24 border-b border-yellow-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-700 hover:text-amber-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-amber-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-amber-500 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-amber-200 rotate-3 border-4 border-white">
              <Zap className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            JavaScript <span className="text-amber-600">Moderno</span>: Runtime &amp; Estándar
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Code className="w-4 h-4 text-amber-500" /> Guía Web &amp; Runtime (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-amber-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="JavaScript ES2026+: Ecosistema" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/javascript.png" alt="JavaScript Moderno" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-amber-500 pl-8 bg-amber-50 py-8 rounded-r-3xl pr-6">
            Dominar JavaScript moderno consiste en distinguir qué ocurre en el Event Loop, qué APIs ya están listas en producción y dónde están los riesgos reales de memoria y seguridad del lenguaje más ubicuo de la web.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Alrededor de JavaScript circula mucha confusión sobre propuestas de TC39 que aún no forman parte del estándar final frente a mejoras que ya podemos usar hoy sin compiladores adicionales. En estos 12 capítulos combinamos arquitectura de ejecución (V8, microtasks, Garbage Collector, Web Workers), estado honesto del estándar, seguridad defensiva del navegador y criterios para elegir runtime en el servidor.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-amber-400" /> Currículo de JavaScript Moderno (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-amber-500/30">
                    <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-amber-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="v8" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-amber-600" /> 1. Motor V8, Hidden Classes y Event Loop
          </h2>
          <p>
            Motores modernos como V8 (Chrome, Node.js, Deno) o JavaScriptCore (Safari, Bun) arrancan interpretando bytecode con baja latencia y promueven funciones frecuentes al compilador optimizador (como Maglev/TurboFan). Para optimizar accesos a propiedades en objetos dinámicos, el motor construye formas internas (<strong>Hidden Classes / Shapes</strong>): crear todas las propiedades en el mismo orden desde el constructor hace que los accesos sean monomórficos y mucho más rápidos que mutar la forma del objeto añadiendo claves tarde.
          </p>
          <p>
            Respecto a la asincronía, recuerda la prioridad del Event Loop: al vaciarse la pila síncrona, se drenan primero <strong>todas</strong> las microtasks pendientes (promesas resueltas con <code>.then</code> / <code>await</code>) antes de ceder turno al renderizado de pantalla o al siguiente <code>setTimeout</code>.
          </p>

          <h2 id="signals" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-amber-600" /> 2. Signals y Reactividad Granular
          </h2>
          <p>
            Frameworks como Solid, Preact, Angular, Vue y Svelte popularizaron la reactividad basada en grafo fino de dependencias: cuando cambia un valor observado, solo se recalculan las computaciones y nodos DOM que lo leyeron directamente, sin reevaluar árboles enteros. La propuesta TC39 de <strong>Signals</strong> (Stage 1) busca estandarizar la primitiva base bajo frameworks para mejorar interoperabilidad sin forzar un único modelo de UI.
          </p>
          <p>
            Su ventaja arquitectónica frente a suscripciones manuales o listas de dependencias como <code>[a, b]</code> en efectos es el <strong>seguimiento automático en tiempo de lectura</strong>: si una condición deja de leer cierta propiedad, el sistema de Signals deja de notificar ese cálculo derivado sin que el programador mantenga arrays manuales ni sufra referencias obsoletas.
          </p>

          <h2 id="temporal" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-amber-600" /> 3. Temporal API: Fechas y Zonas Horarias sin Sorpresas
          </h2>
          <p>
            <code>Date</code> acumuló errores históricos desde 1995: mutabilidad silenciosa, parsing inconsistente entre navegadores y falta de aritmética segura entre cambios de horario de verano (DST). La API <code>Temporal</code> (Stage 3 en despliegue progresivo en navegadores y usable vía polyfill oficial <code>@js-temporal/polyfill</code> donde falte) introduce objetos inmutables específicos para cada necesidad.
          </p>
          <pre><code>{`// ❌ Mal: mutar Date directamente altera la referencia y complica zonas horarias
const hoy = new Date('2026-03-01');
hoy.setMonth(hoy.getMonth() + 1); // Mutación in-place

// ✅ Bien: Temporal inmutable con zona horaria IANA explícita
const citaLima = Temporal.ZonedDateTime.from({
  year: 2026,
  month: 12,
  day: 1,
  hour: 10,
  timeZone: 'America/Lima',
});
const recordatorio = citaLima.subtract({ hours: 2 });
console.log(recordatorio.toString());`}</code></pre>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Propuesta / API</th>
                  <th>Estado TC39 real</th>
                  <th>Cómo aplicarlo hoy en producción</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>Temporal</code> API</td>
                  <td>Stage 3 (implementación progresiva en motores)</td>
                  <td>Detección de soporte nativo o <code>@js-temporal/polyfill</code></td>
                </tr>
                <tr>
                  <td><code>Signals</code></td>
                  <td>Stage 1 (propuesta en diseño)</td>
                  <td>Reactividad nativa de tu framework (Angular, Solid, Preact Signals)</td>
                </tr>
                <tr>
                  <td>Pipeline Operator (<code>|&gt;</code>)</td>
                  <td>Stage 2</td>
                  <td>Funciones compuestas legibles o utilidades <code>pipe()</code> tipadas</td>
                </tr>
                <tr>
                  <td>Pattern Matching</td>
                  <td>Stage 1</td>
                  <td><code>switch</code> sobre uniones discriminadas en TypeScript o <code>ts-pattern</code></td>
                </tr>
                <tr>
                  <td>Records &amp; Tuples</td>
                  <td>Retirada (reemplazada por exploración de Composites)</td>
                  <td>Inmutabilidad con <code>Object.freeze</code> o librerías dedicadas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="pipeline" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600" /> 4. Composición Funcional y Pipeline Operator
          </h2>
          <p>
            Anidar llamadas de funciones de dentro hacia afuera (<code>formatear(validar(limpiar(x)))</code>) dificulta la lectura de flujos de transformación. Aunque el operador <code>|&gt;</code> continúa en Stage 2 del comité TC39, puedes aplicar exactamente la misma claridad hoy mediante una función auxiliar pequeña de tubería o encadenamiento limpio sobre iteradores estándar.
          </p>
          <p>
            Cuando el flujo involucra pasos asíncronos (<code>async</code>), una tubería secuencial simple con <code>for (const paso of pasos)</code> permite manejar errores con un único <code>try/catch</code> y propagar una señal <code>AbortSignal</code> para cancelar toda la cadena si el usuario navega fuera de la vista.
          </p>
          <pre><code>{`// Helper simple sin sintaxis experimental para encadenar transformaciones puras
const pipe = (valorInicial, ...pasos) => pasos.reduce((acc, fn) => fn(acc), valorInicial);

const normalizarSlug = (texto) =>
  pipe(
    texto,
    (s) => s.trim().toLowerCase(),
    (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
    (s) => s.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  );`}</code></pre>

          <h2 id="logic" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-amber-600" /> 5. Pattern Matching y Comparación Estructural Segura
          </h2>
          <p>
            En lógica compleja de respuestas HTTP o máquinas de estados, los encadenamientos largos de <code>if/else</code> olvidan ramas con facilidad. Mientras la propuesta de Pattern Matching en JS madura, combinar un objeto de despacho por clave o un <code>switch</code> estructurado sobre propiedades discriminantes mantiene la lógica plana y auditable, junto a <code>structuredClone()</code> para copias profundas seguras sin perder fechas ni mapas.
          </p>
          <pre><code>{`const HANDLERS_ESTADO = {
  200: (res) => res.json(),
  404: () => null,
  429: () => { throw new Error('Límite de tasa alcanzado'); },
};

async function leerRespuestaHttp(res) {
  const fn = HANDLERS_ESTADO[res.status];
  if (!fn) throw new Error(\`Estado inesperado: \${res.status}\`);
  return fn(res);
}`}</code></pre>

          <h2 id="memory" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-amber-600" /> 6. Gestión de Memoria, Garbage Collector y Fugas Reales
          </h2>
          <p>
            Tener recolector de basura no significa estar libre de fugas de memoria. En aplicaciones SPA y servidores Node.js de larga duración, las fugas provienen casi siempre de <strong>referencias retenidas involuntariamente</strong>: event listeners que nunca se remueven, temporizadores activos tras desmontar vistas, cachés globales en <code>Map</code> sin política LRU y closures que capturan buffers grandes. Cuando necesites asociar metadatos a objetos sin impedir que el GC los recolecte, utiliza <code>WeakMap</code> y <code>WeakSet</code>.
          </p>
          <pre><code>{`// ✅ Bien: WeakMap permite asociar metadatos a nodos DOM sin retenerlos si el nodo se elimina
const metadatosNodo = new WeakMap();

function registrarInteraccion(elementoHtml, timestamp) {
  metadatosNodo.set(elementoHtml, { ultimaVista: timestamp });
}

// Al desmontarse elementoHtml del DOM y perder otras referencias, el GC libera la entrada solo`}</code></pre>

          <h2 id="wasm" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600" /> 7. WebAssembly (Wasm) y JSPI en el Navegador
          </h2>
          <p>
            WebAssembly complementa a JavaScript ejecutando código compilado desde Rust, C++ o Go dentro del mismo sandbox con tiempos de análisis predecibles. Funciones como <code>WebAssembly.instantiateStreaming</code> permiten compilar el binario conforme llega por red, y avances como <strong>JSPI</strong> (JavaScript Promise Integration) facilitan que código síncrono compilado a Wasm suspenda su pila limpiamente cuando invoca una API web asíncrona.
          </p>
          <p>
            En rendimiento práctico ten presente el costo del puente JS↔Wasm: cruzar la frontera miles de veces dentro de un bucle pasando strings cortos suele ser más lento que escribir un lote en un buffer binario compartido de memoria lineal (<code>Uint8Array</code> sobre <code>WebAssembly.Memory</code>) y procesarlo de una sola llamada.
          </p>
          <pre><code>{`async function cargarModuloWasm(url, imports = {}) {
  const { instance } = await WebAssembly.instantiateStreaming(fetch(url), imports);
  return instance.exports;
}`}</code></pre>

          <h2 id="threads" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-amber-600" /> 8. Hilos con Web Workers y SharedArrayBuffer
          </h2>
          <p>
            Para cálculos intensivos en el navegador (compresión, indexado de búsqueda local, procesamiento de imágenes o ASTs), mueve el trabajo a un <strong>Web Worker</strong> para mantener la interfaz fluida a 60–120 Hz. Si intercambias grandes arrays binarios entre el hilo principal y el worker, pásalos como objetos transferibles (<code>postMessage(buffer, [buffer])</code>) para ceder la propiedad en tiempo O(1) sin clonar megabytes en memoria, o usa <code>SharedArrayBuffer</code> + <code>Atomics</code> cuando el entorno tenga habilitados los headers COOP/COEP.
          </p>
          <pre><code>{`// worker.js — Mantiene libre el hilo de UI durante cómputo intenso
self.onmessage = (event) => {
  const { items } = event.data;
  const total = items.reduce((acc, n) => acc + n * 2, 0);
  self.postMessage({ total });
};`}</code></pre>

          <h2 id="ecosystem" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Globe className="w-8 h-8 text-amber-600" /> 9. Runtimes en Servidor: Node.js, Bun y Deno
          </h2>
          <p>
            Gracias al grupo WinterCG (WinterTC), las APIs estándar web como <code>fetch</code>, <code>WebCrypto</code>, <code>URLPattern</code> y <code>ReadableStream</code> convergen entre navegador, Node.js, Bun, Deno y runtimes edge, reduciendo código acoplado a un solo entorno.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Módulos estándar ESM primero:</strong> evita mezclar <code>require()</code> heredado con <code>import</code> dinámico sin necesidad, y prefija los módulos internos del runtime como <code>import fs from &apos;node:fs/promises&apos;</code> para portabilidad explícita entre Node.js, Bun y Deno.</li>
            <li><strong>Tests integrados sin configuración pesada:</strong> tanto Node.js (<code>node --test</code>) como Bun (<code>bun test</code>) y Deno incluyen corredores nativos de pruebas capaces de validar la lógica pura sin arrastrar cientos de megabytes de plugins.</li>
          </ul>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Runtime</th>
                  <th>Motor JS</th>
                  <th>Fortaleza principal</th>
                  <th>Consideración de adopción</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Node.js (22/24 LTS)</td>
                  <td>V8</td>
                  <td>Máxima compatibilidad npm y soporte cloud</td>
                  <td>Requiere flags o tooling para TS avanzado con decoradores</td>
                </tr>
                <tr>
                  <td>Bun</td>
                  <td>JavaScriptCore</td>
                  <td>Arranque veloz, bundler, test runner e instalador integrados</td>
                  <td>Validar módulos nativos C++ heredados poco comunes</td>
                </tr>
                <tr>
                  <td>Deno 2</td>
                  <td>V8</td>
                  <td>Permisos explícitos por defecto y tooling integrado</td>
                  <td>Menor cuota en ecosistemas empresariales legados</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="security" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-amber-600" /> 10. Seguridad y Sandboxing: XSS, CSP y Prototype Pollution
          </h2>
          <p>
            Dos vectores clásicos siguen afectando aplicaciones JavaScript reales: la inyección XSS en el DOM y la contaminación de prototipos (<strong>Prototype Pollution</strong>) al fusionar objetos JSON recibidos del cliente mediante llaves especiales como <code>__proto__</code>, <code>constructor</code> o <code>prototype</code>.
          </p>
          <p>
            En el navegador, prioriza <code>textContent</code>, aplica cabeceras <strong>Content Security Policy (CSP)</strong> sin <code>&apos;unsafe-inline&apos;</code> y cookies de sesión con atributos <code>HttpOnly</code>, <code>Secure</code> y <code>SameSite</code>. En lógica de mezcla de objetos en servidor, filtra explícitamente claves peligrosas o trabaja con <code>Map</code> y <code>Object.create(null)</code>.
          </p>
          <pre><code>{`const CLAVES_PROHIBIDAS = new Set(['__proto__', 'constructor', 'prototype']);

// ❌ Mal: copiar claves recursivamente sin filtrar contamina Object.prototype
// target[key] = source[key];

// ✅ Bien: validar propiedad propia y rechazar llaves de prototipo
function mezclarSeguro(destino, entrada) {
  for (const clave of Object.keys(entrada)) {
    if (CLAVES_PROHIBIDAS.has(clave)) continue;
    destino[clave] = entrada[clave];
  }
  return destino;
}`}</code></pre>

          <h2 id="webgpu" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-amber-600" /> 11. WebGPU y Cómputo Paralelo en Navegador
          </h2>
          <p>
            WebGPU sucede a WebGL ofreciendo acceso moderno de baja sobrecarga a la GPU y, sobre todo, soporte de primera clase para <strong>Compute Shaders</strong> (cómputo general en GPU). Esto habilita inferencia de modelos pequeños de IA directamente en cliente (WebLLM/ONNX Web), simulaciones físicas y filtros multimedia sin enviar datos sensibles del usuario a servidores externos. Siempre implementa detección de soporte (<code>&apos;gpu&apos; in navigator</code>) con respaldo graceful cuando el dispositivo no la habilite.
          </p>
          <p>
            Antes de inicializar shaders complejos, verifica <code>await navigator.gpu.requestAdapter()</code>; en entornos sin aceleración gráfica disponible (ciertos móviles antiguos o máquinas virtuales corporativas) el adaptador devuelve <code>null</code>, por lo que conviene degradar limpiamente hacia WebGL2, CPU en Web Worker o API del servidor.
          </p>

          <h2 id="manifesto" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-amber-600" /> 12. Criterio Full-Stack: Menos Complejidad, Más Estándar Web
          </h2>
          <p>
            Muchas dependencias populares nacieron para cubrir huecos que la plataforma web ya resolvió de forma nativa. Antes de instalar cinco utilidades para clonar objetos, validar URLs o gestionar formularios, revisa <code>structuredClone</code>, <code>URLSearchParams</code>, <code>FormData</code>, <code>Intl</code> y <code>AbortController</code> para cancelar peticiones obsoletas de red de forma limpia.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Cancelación nativa:</strong> pasa <code>signal: AbortSignal.timeout(5000)</code> a <code>fetch</code> para evitar peticiones colgadas infinitamente.</li>
            <li><strong>Formateo regional cero-dependencias:</strong> usa <code>Intl.NumberFormat</code> y <code>Intl.DateTimeFormat</code> en vez de arrastrar librerías pesadas de formato.</li>
            <li><strong>Criptografía web estándar:</strong> usa <code>crypto.randomUUID()</code> y WebCrypto (<code>crypto.subtle</code>) en navegador y servidor.</li>
          </ul>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-amber-600" /> Preguntas Frecuentes sobre JavaScript Moderno
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-amber-300 rounded-full p-1 bg-white shadow-sm">
                    <ChevronLeft className="w-4 h-4 -rotate-90" />
                  </span>
                </summary>
                <p className="mt-5 text-slate-600 border-t border-slate-200 pt-5 leading-relaxed m-0 font-medium text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <section className="not-prose mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-8">
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y lecturas recomendadas</h2>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 mb-5">
              <li><a href="https://developer.mozilla.org/es/docs/Web/JavaScript" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">MDN Web Docs – Documentación de JavaScript</a></li>
              <li><a href="https://github.com/tc39/proposals" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">TC39 Finished &amp; Active Proposals (GitHub Oficial)</a></li>
              <li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">MDN – Temporal API Reference</a></li>
              <li><a href="https://nodejs.org/docs/latest/api/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Node.js Official API Documentation</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Prueba y formatea estructuras JSON al instante en tu navegador:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="javascript-es2026" />

          <div className="bg-amber-500 rounded-[40px] p-10 md:p-16 mt-20 text-slate-950 relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-slate-950 leading-tight">
                Da el salto a TypeScript avanzado y React 19
              </h2>
              <p className="text-amber-950 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Complementa el dominio del runtime con contratos estáticos en TypeScript o Server Components en React 19.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-slate-950 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl flex items-center gap-3">
                  Explorar Catálogo <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
