import Link from 'next/link';
import Image from 'next/image';
import {
  CloudLightning, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Globe
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import CodeBlock from '@/components/guias/CodeBlock';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import MistakeCard from '@/components/guias/MistakeCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Desarrollo Serverless y Edge desde Cero: Workers, Lambda y APIs sin Servidores (2026)",
  description: "Aprende Serverless y Edge Computing desde cero en 15 capítulos: FaaS vs VPS, Wrangler y Workers, Web Standards Request/Response, Hono, Cold Starts, KV y caché HTTP, bases Postgres serverless, R2/S3, Crons, Webhooks HMAC, costos y 6 proyectos.",
  openGraph: {
    title: "Desarrollo Serverless y Edge desde Cero: Workers, Lambda y APIs sin Servidores (2026)",
    description: "Curso práctico en 4 niveles para crear APIs y automatizaciones en Cloudflare Workers, AWS Lambda y Vercel Functions sin administrar servidores Linux.",
    url: "https://aldiadetodo.com/guias/desarrollo-serverless",
    type: "article",
    images: [{ url: '/images/guias/serverless.png' }]
  },
  alternates: { canonical: '/guias/desarrollo-serverless' },
};

const chapters = [
  { id: "01", label: "Qué es Serverless y Edge Computing (FaaS vs VPS vs Contenedores)", href: "#que-es-serverless" },
  { id: "02", label: "Entorno local con Wrangler (Cloudflare Workers) y funciones API", href: "#entorno-wrangler" },
  { id: "03", label: "Tu primera API con Web Standards (Request y Response)", href: "#primera-api-edge" },
  { id: "04", label: "Enrutado moderno con Hono, parámetros y respuestas JSON", href: "#enrutado-hono" },
  { id: "05", label: "Cold Starts, diseño stateless y límites de memoria/CPU", href: "#cold-starts-stateless" },
  { id: "06", label: "Variables de entorno, secretos y entornos dev/prod separados", href: "#secretos-entornos" },
  { id: "07", label: "Almacenamiento en el borde: KV y cabeceras Cache-Control", href: "#kv-cache-edge" },
  { id: "08", label: "Bases de datos Serverless: Neon Postgres, D1/Turso y pooling HTTP", href: "#bases-datos-serverless" },
  { id: "09", label: "Subida de archivos directa con R2/S3 y URLs prefirmadas", href: "#storage-r2-s3" },
  { id: "10", label: "Tareas programadas (Cron Triggers) y colas asíncronas (Queues)", href: "#crons-y-colas" },
  { id: "11", label: "Webhooks seguros con firma HMAC e idempotencia ante reintentos", href: "#webhooks-hmac" },
  { id: "12", label: "Rate Limiting en el borde, CORS estricto y protección de rutas", href: "#seguridad-borde" },
  { id: "13", label: "Observabilidad en la nube: logs estructurados y Request ID", href: "#observabilidad-serverless" },
  { id: "14", label: "Control de factura y cuándo migrar de Serverless hacia un VPS", href: "#costos-cuando-migrar" },
  { id: "15", label: "Ecosistema Serverless 2026: Cloudflare, AWS Lambda, Vercel y Deno", href: "#ecosistema-serverless" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos Serverless y Edge",
    subtitle: "Modelo sin servidores, Wrangler local, Web Standards, Hono y Cold Starts",
    chapters: [
      { id: "sv-01", num: "01", label: "FaaS vs VPS vs K8s", href: "#que-es-serverless" },
      { id: "sv-02", num: "02", label: "Entorno Wrangler local", href: "#entorno-wrangler" },
      { id: "sv-03", num: "03", label: "Web Request/Response", href: "#primera-api-edge" },
      { id: "sv-04", num: "04", label: "Enrutado con Hono", href: "#enrutado-hono" },
      { id: "sv-05", num: "05", label: "Cold Starts y stateless", href: "#cold-starts-stateless" },
    ],
  },
  {
    levelNumber: 2,
    title: "Datos, Caché y Colas",
    subtitle: "Secretos, KV/Cache-Control, Postgres HTTP, R2/S3, Crons y Queues",
    chapters: [
      { id: "sv-06", num: "06", label: "Secretos por entorno", href: "#secretos-entornos" },
      { id: "sv-07", num: "07", label: "KV y Cache-Control", href: "#kv-cache-edge" },
      { id: "sv-08", num: "08", label: "Bases Postgres HTTP", href: "#bases-datos-serverless" },
      { id: "sv-09", num: "09", label: "URLs prefirmadas R2/S3", href: "#storage-r2-s3" },
      { id: "sv-10", num: "10", label: "Cron Triggers y Queues", href: "#crons-y-colas" },
    ],
  },
  {
    levelNumber: 3,
    title: "Seguridad, Trazas y Costos",
    subtitle: "Webhooks HMAC, Rate Limit en borde, logging JSON y límites de costo",
    chapters: [
      { id: "sv-11", num: "11", label: "Webhooks HMAC", href: "#webhooks-hmac" },
      { id: "sv-12", num: "12", label: "Rate Limit y CORS", href: "#seguridad-borde" },
      { id: "sv-13", num: "13", label: "Logs y trazabilidad", href: "#observabilidad-serverless" },
      { id: "sv-14", num: "14", label: "Facturación y cuándo migrar", href: "#costos-cuando-migrar" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema Serverless 2026",
    subtitle: "Proveedores principales y cómo combinarlos sin quedar atrapado",
    chapters: [
      { id: "sv-15", num: "15", label: "Plataformas Serverless", href: "#ecosistema-serverless" },
    ],
  },
];

const glossaryTerms = [
  { term: "Serverless", definition: "Modelo cloud donde ejecutas funciones por petición y pagas solo por ejecución activa, sin parchear máquinas Linux.", example: "Pago por millón de invocaciones" },
  { term: "Edge Computing", definition: "Ejecutar código en cientos de nodos distribuidos cerca del usuario final para minimizar latencia de red.", example: "Cloudflare Workers / Vercel Edge" },
  { term: "Cold Start (Arranque en frío)", definition: "Retraso inicial cuando la plataforma levanta una instancia dormida tras un periodo sin tráfico.", example: "V8 Isolates: ~5ms vs contenedores: ~400ms" },
  { term: "V8 Isolate", definition: "Entorno ligero de ejecución JavaScript del motor V8 que arranca en milisegundos sin levantar un SO completo.", example: "Base de Cloudflare Workers y Deno" },
  { term: "Stateless (Sin estado)", definition: "Función que no conserva variables en memoria RAM entre peticiones de distintos usuarios.", example: "Guardar sesiones en KV/Redis, nunca en let count" },
  { term: "Web Standards API", definition: "Interfaces estándar del navegador (fetch, Request, Response, Web Crypto) portables entre distintos runtimes.", example: "export default { fetch(req) { return new Response('OK') } }" },
  { term: "Hono", definition: "Micro-framework web ultrarrápido construido sobre Web Standards que corre igual en Workers, Node, Bun y Deno.", example: "app.get('/api/ping', (c) => c.json({ ok: true }))" },
  { term: "Wrangler", definition: "CLI oficial de Cloudflare para probar Workers localmente y desplegar a producción en segundos.", example: "npx wrangler dev" },
  { term: "KV (Key-Value Edge)", definition: "Almacén clave-valor distribuido globalmente con lecturas rápidas en el borde y consistencia eventual.", example: "await env.KV.get('config:home')" },
  { term: "Connection Pooling HTTP", definition: "Proxy o driver HTTP que reutiliza conexiones hacia PostgreSQL evitando agotar límites de sockets en picos Serverless.", example: "@neondatabase/serverless / Supabase Pooler" },
  { term: "Presigned URL (URL Prefirmada)", definition: "Enlace temporal firmado que autoriza al navegador a subir archivos directo a R2 o S3 sin pasar bytes por tu Worker.", example: "Evita saturar la RAM límite del Worker" },
  { term: "Cron Trigger", definition: "Disparador horario integrado en plataforma Serverless para correr limpiezas, reportes o sincronizaciones sin crontab.", example: "crons = ['0 * * * *']" },
  { term: "Queue (Cola Asíncrona)", definition: "Buzón de mensajes que desacopla tareas lentas (emails, PDFs) de la respuesta rápida al usuario HTTP.", example: "await env.COLA.send({ tipo: 'factura', id })" },
  { term: "Idempotencia", definition: "Propiedad que garantiza que procesar el mismo evento dos veces por reintento produzca el mismo resultado sin duplicar cobros.", example: "Registrar eventId único antes de ejecutar" },
  { term: "HMAC Signature", definition: "Firma criptográfica compartida en cabeceras HTTP para comprobar que un webhook proviene realmente de Stripe o GitHub.", example: "crypto.subtle.verify('HMAC', ...)" },
  { term: "Egress Fee", definition: "Costo por gigabyte transferido fuera de la red del proveedor cloud; Cloudflare R2 destaca por cero egress.", example: "Vigilar transferencia saliente en video/imágenes" },
  { term: "Runtime Node vs Edge", definition: "El runtime Node completo soporta todas las librerías npm nativas C++; Edge prioriza velocidad global y Web APIs.", example: "Elegir según dependencias del endpoint" },
  { term: "Vendor Lock-in", definition: "Dependencia excesiva de servicios propietarios cerrados que dificulta mover tu código hacia otro proveedor o VPS.", example: "Reducir lock-in usando Web Standards y SQL estándar" },
];

const faqs = [
  {
    q: "¿Serverless significa literalmente que no hay servidores?",
    a: "Los servidores siguen existiendo, pero los gestiona el proveedor cloud (sistema operativo, parches, autoescalado a cero). Tú entregas únicamente código de rutas/funciones y lógica de negocio."
  },
  {
    q: "¿Cuándo conviene elegir Serverless frente a un VPS tradicional (Hetzner / DigitalOcean) o contenedor?",
    a: "Serverless brilla cuando tienes tráfico variable con picos, APIs ligeras, webhooks, tareas cron y quieres cero mantenimiento de servidores con costo cercano a cero al empezar. Si tienes tráfico constante muy alto, WebSockets pesados continuos o procesamiento largo (>5 min), un VPS suele salir mucho más barato y predecible."
  },
  {
    q: "¿Por qué explota PostgreSQL tradicional cuando 500 funciones Serverless se conectan a la vez?",
    a: "Porque cada instancia Serverless abre su propia conexión TCP a Postgres y las bases clásicas suelen tolerar pocas decenas o cientos de conexiones simultáneas. En Serverless usa siempre un driver HTTP (Neon, Turso/D1) o un pooler externo como PgBouncer/Hyperdrive."
  },
  {
    q: "¿Puedo guardar archivos grandes (videos o PDFs de 50 MB) pasando por una función Serverless?",
    a: "Evítalo: muchas plataformas limitan el cuerpo HTTP a 4.5-100 MB y cobran por tiempo de memoria ocupada. En su lugar, tu función genera en 5 ms una URL prefirmada hacia R2/S3 y el navegador sube el archivo directamente al almacenamiento."
  },
  {
    q: "¿Qué es un Cold Start y cómo afecta hoy en 2026?",
    a: "Es la pausa inicial cuando una instancia dormida arranca ante una petición nueva. En runtimes basados en V8 Isolates (Cloudflare Workers, Edge) ronda pocos milisegundos casi imperceptibles; en contenedores pesados con muchas librerías puede notarse entre 300 ms y más de 1 segundo."
  },
  {
    q: "¿Cómo pruebo funciones Serverless en mi PC sin desplegar cada vez?",
    a: "Tanto Cloudflare Wrangler (wrangler dev), Vercel CLI (vercel dev) como AWS SAM simulan localmente los endpoints HTTP, variables .dev.vars, colas y bases SQLite locales en tu portátil."
  },
  {
    q: "¿Por qué jamás se deben guardar contadores o caché de sesiones en variables globales let dentro de un Worker?",
    a: "Porque distintas peticiones pueden caer en instancias diferentes repartidas por el mundo o reciclarse tras segundos de inactividad. Todo estado compartido va a base de datos, KV o caché HTTP."
  },
  {
    q: "¿Cómo evito una factura sorpresa si alguien ataca mi endpoint Serverless?",
    a: "Configura límites de presupuesto/alertas en el proveedor, añade caché agresivo (Cache-Control) delante de lecturas públicas, usa Rate Limiting en el borde (WAF) y limita reintentos infinitos en colas."
  }
];

export default function GuiaDesarrolloServerlessCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Desarrollo Serverless y Edge desde Cero: Workers, Lambda y APIs sin Servidores (2026)',
    description: 'Curso práctico en 15 capítulos sobre arquitectura Serverless y Edge Computing: Wrangler, Hono, Web Standards, KV, bases Postgres HTTP, R2/S3, Crons, Webhooks HMAC y costos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-04-19',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/desarrollo-serverless',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-20 md:py-24 border-b border-blue-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-700 hover:text-blue-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-blue-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-blue-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-200 rotate-3 border-4 border-white">
              <CloudLightning className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Desarrollo Serverless y Edge desde Cero: <span className="text-blue-600">Workers y APIs</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Publica APIs globales, tareas programadas y webhooks sin mantener servidores Linux: 15 capítulos prácticos con Cloudflare Workers, Hono, bases Serverless, R2/S3, seguridad en el borde y 6 proyectos listos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Globe className="w-4 h-4 text-blue-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-blue-600" /> Workers + Hono + Web APIs</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-blue-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-blue-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Desarrollo Serverless y Edge desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/serverless.png" alt="Guía completa de desarrollo Serverless y Edge Computing" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-blue-500 pl-6 bg-blue-50/70 py-6 rounded-r-3xl pr-6">
            Con Serverless pasas de configurar NGINX, certificados y balanceadores a escribir directamente funciones web estándar que arrancan en milisegundos cerca del usuario y se apagan solas cuando nadie las llama.
          </p>

          <GuideProgressIndex guideSlug="desarrollo-serverless" levels={levels} accentColor="blue" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos Serverless y Edge</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: modelo sin servidores, Wrangler, Web Standards y Hono.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-serverless" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CloudLightning className="w-8 h-8 text-blue-600 shrink-0" /> 1. Qué es Serverless y Edge Computing (FaaS vs VPS vs Contenedores)
          </h2>
          <p>
            <strong>Introducción:</strong> Elegir infraestructura adecuada evita pagar de más o sobreingeniería desde el día uno. Serverless y Edge Computing llevan tu código a decenas de ciudades reduciendo la distancia física hacia el navegador del cliente.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Modelo</th>
                  <th className="px-4 py-3 font-bold">Escala a cero</th>
                  <th className="px-4 py-3 font-bold">Ideal para</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Edge Workers</td>
                  <td className="px-4 py-3 text-slate-700">Sí (arranque ~5 ms)</td>
                  <td className="px-4 py-3 text-slate-600">APIs JSON rápidas, auth en borde, webhooks, redirecciones</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Serverless Node/Python</td>
                  <td className="px-4 py-3 text-slate-700">Sí (~200-500 ms frío)</td>
                  <td className="px-4 py-3 text-slate-600">Jobs con librerías nativas, PDFs, integraciones</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">VPS / Contenedor fijo</td>
                  <td className="px-4 py-3 text-slate-700">No (pago mensual fijo)</td>
                  <td className="px-4 py-3 text-slate-600">WebSockets continuos, workers GPU, cargas constantes altas</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Firma universal de un Worker Edge basado en Web Standards:
export default {
  async fetch(request, env) {
    return Response.json({ servicio: 'activo', pais: request.cf?.country ?? 'local' });
  }
};`}
            language="javascript"
            title="hola_serverless_edge.js"
          />
          <MistakeCard
            title="Pensar que Serverless sirve para procesos continuos de 45 minutos sin colas"
            language="javascript"
            wrongCode={`// Intentar convertir 2 GB de video dentro de una única petición HTTP Serverless`}
            errorText="Alcanza el límite máximo de tiempo/CPU (30s-15min) y devuelve Timeout 524/504."
            fixedCode={`// Encola el trabajo en Queue / Background Worker y responde 202 Accepted al usuario en 15ms`}
            explanation="Serverless HTTP está optimizado para respuestas rápidas; tareas pesadas van asíncronas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Clasifica qué usarías (Edge Worker vs VPS fijo): (a) acortador de URLs con redirección global, (b) servidor de videojuegos en tiempo real con estado en RAM."
            ]}
            solutionCode={`// (a) Acortador -> Edge Worker (baja latencia mundial y escala a cero).
// (b) Servidor multijugador en tiempo real -> VPS / Contenedor dedicado con memoria persistente.`}
            language="javascript"
            solutionExplanation="Cada arquitectura brilla en su terreno natural."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-01" accentColor="blue" objective="Entiendes cuándo brilla Serverless/Edge frente a servidores tradicionales." />

          {/* CAP 2 */}
          <h2 id="entorno-wrangler" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 2. Entorno local con Wrangler (Cloudflare Workers) y funciones API
          </h2>
          <p>
            <strong>Introducción:</strong> Con <strong>Wrangler</strong> desarrollas y pruebas tus Workers 100 % en local antes de subir nada. Todo proyecto mínimo solo necesita dos archivos: <code>wrangler.toml</code> (configuración) y <code>src/index.js</code>.
          </p>
          <CodeBlock
            code={`# Crear proyecto nuevo rápido y levantarlo localmente en el puerto 8787
npm create cloudflare@latest mi-api-edge -- --type=hello-world
cd mi-api-edge
npx wrangler dev`}
            language="bash"
            title="iniciar_wrangler_local.sh"
            output="Ready on http://localhost:8787"
          />
          <CodeBlock
            code={`# wrangler.toml mínimo legible en Git
name = "mi-api-edge"
main = "src/index.js"
compatibility_date = "2026-11-01"`}
            language="bash"
            title="wrangler_toml.txt"
          />
          <MistakeCard
            title="Desplegar directo a producción en cada pequeño cambio sin probar con wrangler dev"
            language="bash"
            wrongCode={`npx wrangler deploy # en cada ensayo de sintaxis`}
            errorText="Ralentiza el ciclo de desarrollo y rompe URLs vivas con errores tontos."
            fixedCode={`npx wrangler dev # desarrolla en local instantáneamente y despliega solo tras probar`}
            explanation="Wrangler emula localmente KV, R2, D1 y cron triggers."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "¿Qué campo de wrangler.toml fija los comportamientos de API compatibles para evitar sorpresas tras actualizaciones del runtime?"
            ]}
            solutionCode={`compatibility_date = "2026-11-01"`}
            language="bash"
            solutionExplanation="Garantiza que tu código siga comportándose igual meses después."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-02" accentColor="blue" objective="Configuras proyectos Serverless locales reproducibles con Wrangler." />

          {/* CAP 3 */}
          <h2 id="primera-api-edge" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 3. Tu primera API con Web Standards (Request y Response)
          </h2>
          <p>
            <strong>Introducción:</strong> A diferencia de Express antiguo en Node, los runtimes modernos usan exactamente los mismos objetos <code>Request</code>, <code>Response</code>, <code>URL</code> y <code>Headers</code> del estándar web, lo que hace tu código portable entre Cloudflare, Vercel, Deno y Bun.
          </p>
          <CodeBlock
            code={`export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/api/saludo') {
      const nombre = url.searchParams.get('nombre') || 'mundo';
      return Response.json({ mensaje: \`Hola, \${nombre}\` }, { status: 200 });
    }
    return Response.json({ error: 'Ruta no encontrada' }, { status: 404 });
  }
};`}
            language="javascript"
            title="api_web_standards.js"
          />
          <CodeBlock
            code={`// Leer JSON enviado por POST capturando cuerpos inválidos con seguridad
async function leerBodyJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}`}
            language="javascript"
            title="leer_json_seguro.js"
          />
          <MistakeCard
            title="Usar fs.readFileSync o librerías exclusivas de C++ en un Worker Edge estándar"
            language="javascript"
            wrongCode={`import fs from 'node:fs'; fs.readFileSync('./plantilla.txt');`}
            errorText="Muchos runtimes Edge no tienen disco local tradicional persistente ni APIs síncronas de sistema."
            fixedCode={`// Lee assets desde Object Storage (R2/S3), KV o impórtalos como módulos estáticos`}
            explanation="Apoyarse en Web Standards (fetch, Crypto, TextEncoder) evita acoplamientos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Añade al ejemplo anterior soporte para /api/health devolviendo { ok: true } con código HTTP 200."
            ]}
            solutionCode={`if (url.pathname === '/api/health') return Response.json({ ok: true });`}
            language="javascript"
            solutionExplanation="Response.json() fija automáticamente Content-Type: application/json."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-03" accentColor="blue" objective="Construyes endpoints limpios sobre Request y Response estándar." />

          {/* CAP 4 */}
          <h2 id="enrutado-hono" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 4. Enrutado moderno con Hono, parámetros y respuestas JSON
          </h2>
          <p>
            <strong>Introducción:</strong> Escribir veinte bloques <code>if (url.pathname === ...)</code> se vuelve tedioso rápido. <strong>Hono</strong> pesa apenas ~14 KB, corre igual en Workers, Vercel y Node, y aporta parámetros de ruta, middlewares y validación limpia.
          </p>
          <CodeBlock
            code={`import { Hono } from 'hono';

const app = new Hono();

app.get('/api/productos/:id', (c) => {
  const id = c.req.param('id');
  return c.json({ id, enStock: true });
});

export default app;`}
            language="javascript"
            title="router_hono.js"
          />
          <CodeBlock
            code={`// Middleware global en Hono para medir tiempo de respuesta por petición
app.use('*', async (c, next) => {
  const t0 = Date.now();
  await next();
  c.header('X-Response-Time', \`\${Date.now() - t0}ms\`);
});`}
            language="javascript"
            title="middleware_tiempo_hono.js"
          />
          <MistakeCard
            title="Instalar Express completo (decenas de subpaquetes Node) dentro de un Worker ligero"
            language="javascript"
            wrongCode={`import express from 'express';`}
            errorText="Infla el bundle, ralentiza el arranque y falla en runtimes que no emulan toda la red Node."
            fixedCode={`import { Hono } from 'hono'; // diseñado nativamente para Web Standards`}
            explanation="Hono mantiene la familiaridad de Express con tamaño mínimo y portabilidad total."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Crea una ruta POST /api/eco en Hono que lea c.req.json() y devuelva los mismos datos con código 201."
            ]}
            solutionCode={`app.post('/api/eco', async (c) => c.json(await c.req.json(), 201));`}
            language="javascript"
            solutionExplanation="Hono simplifica lectura de body, parámetros y códigos HTTP en una sola línea."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-04" accentColor="blue" objective="Estructuras APIs portables con rutas y middlewares en Hono." />

          {/* CAP 5 */}
          <h2 id="cold-starts-stateless" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600 shrink-0" /> 5. Cold Starts, diseño stateless y límites de memoria/CPU
          </h2>
          <p>
            <strong>Introducción:</strong> Tu función puede dormir tras minutos sin tráfico o multiplicarse en 20 copias paralelas en un pico. Por eso cada función debe ser <strong>stateless</strong> (sin estado en variables globales mutables) y mantener dependencias pequeñas para arranques instantáneos.
          </p>
          <CodeBlock
            code={`// INCORRECTO: estado mutable global se pierde al dormir la instancia
// let carrito = [];

// CORRECTO: el estado persistente vive en almacenamiento externo (env.DB / env.KV)
export async function guardarEstado(env, clave, datos) {
  await env.KV.put(clave, JSON.stringify(datos), { expirationTtl: 3600 });
}`}
            language="javascript"
            title="diseno_stateless.js"
          />
          <CodeBlock
            code={`// SÍ es válido inicializar fuera del handler clientes inmutables o constantes de solo lectura
const CONFIG_ESTATICA = Object.freeze({ version: '1.2', maxItems: 50 });`}
            language="javascript"
            title="constantes_inmutables_fuera.js"
          />
          <MistakeCard
            title="Guardar caché por usuario en un Map global en RAM esperando consistencia entre peticiones"
            language="javascript"
            wrongCode={`const sesiones = new Map(); // la siguiente petición puede caer en otro datacenter distinto`}
            errorText="El usuario parece deslogueado aleatoriamente entre recargas."
            fixedCode={`// Guarda sesiones o estado compartido en KV, Redis (Upstash) o Cookies firmadas HttpOnly`}
            explanation="La única memoria compartida entre ejecuciones Serverless es una base o almacén externo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "¿Por qué pesa mucho en Cold Starts importar un SDK gigante entero en vez de importar solo el cliente puntual?"
            ]}
            solutionCode={`// Menos megabytes de JavaScript por parsear al arrancar significa milisegundos menos en frío.`}
            language="javascript"
            solutionExplanation="Usa tree-shaking y clientes ligeros HTTP para mantener bundles bajo pocos cientos de KB."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Serverless y Edge"
            question="¿Por qué falla guardar sesiones de usuarios dentro de `const sesiones = new Map()` en el módulo global de una función Serverless?"
            options={[
              "Porque cada instancia Serverless es efímera y peticiones sucesivas pueden caer en copias o regiones distintas",
              "Porque Map no funciona en JavaScript",
              "Porque Hono prohíbe Map",
              "Porque Response.json borra las variables"
            ]}
            correctIndex={0}
            explanation="Correcto: las funciones son stateless; todo estado compartido debe residir en almacenes externos o cookies firmadas."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-05" accentColor="blue" objective="Diseñas funciones verdaderamente stateless con arranque ligero." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Datos, Caché y Colas</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: secretos, KV/Cache-Control, Postgres HTTP, R2 y Crons.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="secretos-entornos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 6. Variables de entorno, secretos y entornos dev/prod separados
          </h2>
          <p>
            <strong>Introducción:</strong> Nunca pongas claves dentro de <code>wrangler.toml</code> si el archivo se sube a Git. Separa parámetros públicos (<code>[vars]</code>) de credenciales privadas cargadas vía CLI (<code>wrangler secret put</code>) y archivo local <code>.dev.vars</code> en <code>.gitignore</code>.
          </p>
          <CodeBlock
            code={`# Cargar un secreto cifrado en Cloudflare sin guardarlo en Git
npx wrangler secret put STRIPE_WEBHOOK_SECRET`}
            language="bash"
            title="subir_secreto_wrangler.sh"
          />
          <CodeBlock
            code={`// Acceder en el código siempre validando que el secreto exista (Fail Fast)
export function obtenerSecreto(env, nombre) {
  const val = env[nombre];
  if (!val) throw new Error(\`Falta secreto requerido: \${nombre}\`);
  return val;
}`}
            language="javascript"
            title="leer_env_seguro.js"
          />
          <MistakeCard
            title="Subir .dev.vars o claves de producción dentro de [vars] en wrangler.toml"
            language="bash"
            wrongCode={`[vars]
API_SECRET = "sk_live_987654"`}
            errorText="Queda guardado en texto plano en todo el historial Git del equipo."
            fixedCode={`# Pon secretos locales solo en .dev.vars (ignorado en Git) y en producción vía 'wrangler secret put'`}
            explanation="Diferenciar configuración pública de secretos protege el repositorio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "¿Qué archivo ignora Git por defecto en proyectos Cloudflare Workers para guardar secretos de prueba locales?"
            ]}
            solutionCode={`// .dev.vars`}
            language="bash"
            solutionExplanation="Wrangler lo carga automáticamente al ejecutar wrangler dev."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-06" accentColor="blue" objective="Separas secretos de producción y pruebas sin exponerlos en Git." />

          {/* CAP 7 */}
          <h2 id="kv-cache-edge" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600 shrink-0" /> 7. Almacenamiento en el borde: KV y cabeceras Cache-Control
          </h2>
          <p>
            <strong>Introducción:</strong> La llamada Serverless más rápida y barata es la que responde desde caché HTTP sin ejecutar ni una consulta a la base de datos. Combinar <code>Cache-Control</code> en respuestas públicas y almacenes <strong>KV</strong> reduce latencias a menos de 20 ms globales.
          </p>
          <CodeBlock
            code={`// Respuesta pública cacheable en CDN por 60s y revalidable en segundo plano
return Response.json(catalogoPublico, {
  headers: {
    'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300'
  }
});`}
            language="javascript"
            title="cache_control_edge.js"
          />
          <CodeBlock
            code={`// Lectura de configuración en KV (ideal para lecturas masivas con cambios poco frecuentes)
const bannerJson = await env.CONFIG_KV.get('banner_home', 'json');`}
            language="javascript"
            title="lectura_kv_edge.js"
          />
          <MistakeCard
            title="Poner Cache-Control: public en respuestas personalizadas con datos privados de un usuario"
            language="javascript"
            wrongCode={`// GET /api/mi-perfil con Cache-Control: public, s-maxage=300`}
            errorText="¡La CDN guardaría el perfil del Usuario A y se lo serviría al Usuario B!"
            fixedCode={`// Usa 'Cache-Control: private, no-store' en rutas autenticadas o sensibles`}
            explanation="Cache público CDN solo aplica a contenido idéntico para todos los visitantes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "¿Qué significa stale-while-revalidate=300 en la cabecera Cache-Control?"
            ]}
            solutionCode={`// Si el caché de 60s caducó, entrega al instante la versión previa durante hasta 300s mientras refresca en segundo plano sin hacer esperar al usuario.`}
            language="javascript"
            solutionExplanation="Mejora drásticamente la velocidad percibida en tráfico real."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-07" accentColor="blue" objective="Aceleras respuestas usando caché CDN seguro y lecturas KV." />

          {/* CAP 8 */}
          <h2 id="bases-datos-serverless" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 8. Bases de datos Serverless: Neon Postgres, D1/Turso y pooling HTTP
          </h2>
          <p>
            <strong>Introducción:</strong> Las bases de datos modernas pensadas para Serverless (<strong>Neon</strong>, <strong>Cloudflare D1</strong>, <strong>Turso</strong>, <strong>Upstash Redis</strong>) hablan sobre HTTP/WebSockets o mantienen pools gestionados para no agotar conexiones TCP cuando escalan cientos de funciones a la vez.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Motor Serverless</th>
                  <th className="px-4 py-3 font-bold">Tipo</th>
                  <th className="px-4 py-3 font-bold">Ventaja clave</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Neon / Supabase Pooler</td>
                  <td className="px-4 py-3 text-slate-700">PostgreSQL</td>
                  <td className="px-4 py-3 text-slate-600">SQL completo sobre driver HTTP o pooler sin fugas TCP</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cloudflare D1 / Turso</td>
                  <td className="px-4 py-3 text-slate-700">SQLite distribuido</td>
                  <td className="px-4 py-3 text-slate-600">Réplicas de lectura junto al Edge en milisegundos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Upstash Redis</td>
                  <td className="px-4 py-3 text-slate-700">Clave-Valor HTTP</td>
                  <td className="px-4 py-3 text-slate-600">Rate limiting y caché vía fetch estándar REST</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Consulta preparada segura sobre Cloudflare D1 (SQLite en el borde)
export async function obtenerUsuario(env, id) {
  return await env.DB
    .prepare('SELECT id, nombre FROM usuarios WHERE id = ?')
    .bind(id)
    .first();
}`}
            language="javascript"
            title="consulta_d1_serverless.js"
          />
          <CodeBlock
            code={`// Driver HTTP Serverless (Neon): funciona dentro de Edge Workers sin sockets TCP puros
// const sql = neon(env.DATABASE_URL);
// const filas = await sql\`SELECT id, titulo FROM posts LIMIT 10\`;`}
            language="javascript"
            title="driver_http_postgres.js"
          />
          <MistakeCard
            title="Abrir conexión directa TCP clásica sin pooler hacia PostgreSQL en cada invocación"
            language="javascript"
            wrongCode={`const client = new pg.Client(url); await client.connect(); // dentro de cada petición sin pool`}
            errorText="Agota max_connections de Postgres apenas suben las visitas concurrentes."
            fixedCode={`// Usa driver HTTP Serverless (neon), Hyperdrive o PgBouncer/Pooler gestionado`}
            explanation="El pooling HTTP convierte miles de invocaciones cortas en conexiones estables."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "¿Por qué Cloudflare D1 / Turso resulta tan rápido para leer catálogos públicos desde distintos países?"
            ]}
            solutionCode={`// Porque replican lecturas SQLite cerca de los nodos Edge, reduciendo viajes transoceánicos a una sola región.`}
            language="javascript"
            solutionExplanation="Acercar los datos de lectura al usuario elimina la principal causa de latencia."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-08" accentColor="blue" objective="Conectas bases SQL y caché HTTP sin saturar pools de conexiones." />

          {/* CAP 9 */}
          <h2 id="storage-r2-s3" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 9. Subida de archivos directa con R2/S3 y URLs prefirmadas
          </h2>
          <p>
            <strong>Introducción:</strong> Hacer pasar fotos o videos a través de tu función consume memoria y tiempo valioso. Con <strong>URLs prefirmadas</strong>, el cliente pide permiso a tu API, recibe un enlace válido por 60 segundos, y sube el archivo directamente al bucket R2 o S3.
          </p>
          <CodeBlock
            code={`// Flujo óptimo en 2 pasos para subir archivos desde el navegador a R2/S3:
// 1. Cliente -> POST /api/upload-url { mime: 'image/webp', size: 120000 }
// 2. Worker valida sesión/tamaño y devuelve { uploadUrlPrefirmada, fileKey }
// 3. Cliente hace PUT directo a uploadUrlPrefirmada (0 bytes de archivo pasan por el Worker)`}
            language="javascript"
            title="flujo_url_prefirmada.js"
          />
          <CodeBlock
            code={`// Guardar archivo pequeño directamente cuando usas binding nativo R2 en Cloudflare:
// await env.BUCKET.put(\`avatares/\${userId}.webp\`, bodyStream, { httpMetadata: { contentType: 'image/webp' } });`}
            language="javascript"
            title="binding_r2_nativo.js"
          />
          <MistakeCard
            title="Entregar URLs prefirmadas sin limitar Content-Type ni Content-Length máximo"
            language="javascript"
            wrongCode={`// Permitir PUT de cualquier tipo y 50 GB sobre la URL firmada`}
            errorText="Alguien puede subir ejecutables o archivos gigantes a tu factura de almacenamiento."
            fixedCode={`// Firma condiciones estrictas en la URL (contentType exacto + tamaño máximo en bytes)`}
            explanation="Las políticas firmadas del bucket validan tamaño y tipo antes de aceptar bytes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "¿Qué beneficio financiero clave aporta R2 respecto a buckets S3 tradicionales cuando sirves archivos muy descargados?"
            ]}
            solutionCode={`// Cero costos por tráfico de salida (Egress Fees = $0).`}
            language="javascript"
            solutionExplanation="En proyectos con muchas imágenes o PDFs públicos, el egress suele ser el gasto dominante."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-09" accentColor="blue" objective="Descargas peso multimedia del compute usando URLs prefirmadas." />

          {/* CAP 10 */}
          <h2 id="crons-y-colas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 10. Tareas programadas (Cron Triggers) y colas asíncronas (Queues)
          </h2>
          <p>
            <strong>Introducción:</strong> Enviar un correo de bienvenida o generar una factura PDF no debe hacer esperar 3 segundos al usuario en el checkout. Envía el evento a una <strong>Cola (Queue)</strong> y responde al instante; otro handler procesará la cola con reintentos automáticos si falla el servicio de email.
          </p>
          <CodeBlock
            code={`// Handler completo en Worker: HTTP + Cron programado + Consumidor de Cola
export default {
  async fetch(req, env) {
    await env.TAREAS_QUEUE.send({ accion: 'enviar_bienvenida', email: 'ana@mail.com' });
    return Response.json({ encolado: true }, { status: 202 });
  },
  async scheduled(event, env) {
    console.log('Limpieza horaria ejecutada:', event.cron);
  },
  async queue(batch, env) {
    for (const msg of batch.messages) {
      console.log('Procesando mensaje:', msg.body);
      msg.ack();
    }
  }
};`}
            language="javascript"
            title="worker_cron_y_queue.js"
          />
          <CodeBlock
            code={`# En wrangler.toml: declarar el cron y la cola DLQ para fallos permanentes
[triggers]
crons = ["0 */6 * * *"]

[[queues.consumers]]
queue = "tareas-queue"
max_retries = 3
dead_letter_queue = "tareas-dlq"`}
            language="bash"
            title="cron_y_dlq_toml.txt"
          />
          <MistakeCard
            title="No poner límite de reintentos ni Dead Letter Queue (DLQ) en colas Serverless"
            language="javascript"
            wrongCode={`// Un mensaje malformado falla siempre y se reintenta infinitamente cada segundo`}
            errorText="Consume millones de ejecuciones en bucle disparando la factura."
            fixedCode={`// Configura max_retries = 3 y envía los fallidos permanentes a una DLQ para inspeccionarlos luego`}
            explanation="Las colas con DLQ aíslan mensajes venenosos automáticamente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "¿Qué código HTTP conviene devolver cuando una API acepta un trabajo largo para procesarlo en una cola?"
            ]}
            solutionCode={`// HTTP 202 Accepted (indica recibido y pendiente de proceso asíncrono).`}
            language="javascript"
            solutionExplanation="Informa claramente al cliente que la petición entró sin bloquear la respuesta."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Datos y Almacenamiento"
            question="¿Cómo evitas que tu base PostgreSQL colapse por límite de conexiones cuando 500 funciones Serverless responden a la vez?"
            options={[
              "Usar drivers Serverless HTTP (Neon/Turso) o un pooler de conexiones externo como Hyperdrive/PgBouncer",
              "Poner Cache-Control: public en los datos privados de usuarios",
              "Guardar los usuarios dentro de const usuarios = [] en RAM",
              "Subir el archivo .dev.vars a GitHub"
            ]}
            correctIndex={0}
            explanation="Correcto: los poolers y drivers HTTP multiplexan cientos de funciones cortas sobre conexiones estables."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-10" accentColor="blue" objective="Automatizas tareas programadas y desacoplas procesos lentos con colas." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Seguridad, Trazas y Costos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: webhooks HMAC, seguridad en borde, logs y control de factura.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="webhooks-hmac" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 11. Webhooks seguros con firma HMAC e idempotencia ante reintentos
          </h2>
          <p>
            <strong>Introducción:</strong> Los webhooks (pagos Stripe, envíos GitHub) suelen reintentarse si hay microcortes de red. Un endpoint profesional verifica dos cosas: que la firma <strong>HMAC</strong> sobre el cuerpo crudo es auténtica, y que el <code>event.id</code> no fue procesado previamente (<strong>idempotencia</strong>).
          </p>
          <CodeBlock
            code={`// Verificar firma HMAC SHA-256 usando Web Crypto API estándar (funciona en cualquier Worker)
async function verificarFirmaHmac(rawBody, firmaHex, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  const sigBytes = Uint8Array.from(firmaHex.match(/.{1,2}/g).map((b) => parseInt(b, 16)));
  return await crypto.subtle.verify('HMAC', key, sigBytes, enc.encode(rawBody));
}`}
            language="javascript"
            title="verificar_webhook_hmac.js"
          />
          <CodeBlock
            code={`// Guardar eventId en BD con UNIQUE evita procesar dos veces el mismo pago reintentado
// INSERT INTO eventos_webhook (event_id) VALUES (?) ON CONFLICT DO NOTHING;`}
            language="sql"
            title="idempotencia_sql_webhook.sql"
          />
          <MistakeCard
            title="Parsear JSON y volver a hacer JSON.stringify(body) antes de comprobar firma HMAC"
            language="javascript"
            wrongCode={`const data = await req.json(); validar(JSON.stringify(data)); // ¡Cambia espacios y orden!`}
            errorText="La firma falla porque no coincide byte por byte con el payload original enviado."
            fixedCode={`const rawBody = await req.text(); // valida firma sobre el string crudo exacto`}
            explanation="Lee primero request.text() para verificar HMAC y haz JSON.parse() después."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si Stripe reenvía 2 veces el mismo webhook event_id='evt_99', ¿cómo evitas acreditar saldo doble?"
            ]}
            solutionCode={`// Guarda 'evt_99' con clave UNIQUE en BD/KV antes de acreditar saldo; si ya existe, responde 200 OK sin repetir acción.`}
            language="javascript"
            solutionExplanation="La clave de idempotencia vuelve seguros los reintentos."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-11" accentColor="blue" objective="Recibes webhooks reales verificados con HMAC e idempotencia." />

          {/* CAP 12 */}
          <h2 id="seguridad-borde" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 12. Rate Limiting en el borde, CORS estricto y protección de rutas
          </h2>
          <p>
            <strong>Introducción:</strong> Frenar bots y peticiones abusivas directamente en el borde (antes de despertar bases de datos o APIs de IA costosas) protege tanto tu disponibilidad como tu cartera.
          </p>
          <CodeBlock
            code={`// Responder CORS únicamente para orígenes permitidos en Hono / Workers
function cabecerasCors(origin) {
  const permitidos = new Set(['https://aldiadetodo.com']);
  return permitidos.has(origin)
    ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' }
    : {};
}`}
            language="javascript"
            title="cors_estricto_edge.js"
          />
          <CodeBlock
            code={`// Rate Limit rápido al principio de un Worker usando binding nativo o Upstash Redis
async function checkRateLimitEdge(ip, env) {
  const { success } = await env.LIMITER.limit({ key: ip });
  return success;
}`}
            language="javascript"
            title="rate_limit_borde.js"
          />
          <MistakeCard
            title="Ejecutar el Rate Limiter DESPUÉS de consultar la base de datos o el modelo LLM"
            language="javascript"
            wrongCode={`await llamarOpenAI(); if (!rateLimitOk()) return 429;`}
            errorText="Ya pagaste el costo de cómputo aunque luego devuelvas 429."
            fixedCode={`// Aplica siempre el límite de tasa al inicio de la petición antes de llamar servicios costosos`}
            explanation="Rechazar en el primer milisegundo ahorra cómputo y base de datos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "¿Qué método HTTP envía el navegador antes de un POST cross-origin con cabecera Authorization?"
            ]}
            solutionCode={`// OPTIONS (Preflight request), que debe devolver las cabeceras CORS permitidas con estado 204.`}
            language="javascript"
            solutionExplanation="Olvidar manejar OPTIONS bloquea llamadas desde el frontend."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-12" accentColor="blue" objective="Bloqueas abusos y gestionas CORS antes de tocar recursos costosos." />

          {/* CAP 13 */}
          <h2 id="observabilidad-serverless" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 13. Observabilidad en la nube: logs estructurados y Request ID
          </h2>
          <p>
            <strong>Introducción:</strong> Como no puedes entrar por SSH a ver <code>/var/log</code> en Serverless, emitir un JSON estructurado por línea con un <code>requestId</code> único y duración en milisegundos te deja filtrar al instante cualquier fallo entre miles de ejecuciones paralelas.
          </p>
          <CodeBlock
            code={`// Log estructurado limpio fácil de buscar en Logpush / CloudWatch / Axiom
console.log(JSON.stringify({
  requestId: crypto.randomUUID(),
  ruta: '/api/checkout',
  status: 200,
  duracionMs: 18
}));`}
            language="javascript"
            title="log_json_request_id.js"
          />
          <MistakeCard
            title="Depurar errores en producción sin requestId único ni captura estructurada de excepciones"
            language="javascript"
            wrongCode={`console.log('algo falló');`}
            errorText="Imposible cruzar qué petición exacta del usuario provocó ese error."
            fixedCode={`// Devuelve { error: 'Fallo interno', requestId } al cliente y guarda ese requestId en el log JSON`}
            explanation="Con un ID correlado encuentras la traza exacta en segundos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "¿Qué campos mínimos incluirías en cada log de error de una función Serverless?"
            ]}
            solutionCode={`// requestId, ruta, código HTTP, mensaje de error redactado (sin tokens/claves) y duracionMs.`}
            language="javascript"
            solutionExplanation="Conciso, filtrable y seguro."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Webhooks y Borde"
            question="¿Por qué debes leer request.text() en lugar de request.json() antes de verificar la firma HMAC de un webhook?"
            options={[
              "Porque la firma se calculó sobre los bytes exactos crudos recibidos; volver a serializar JSON puede alterar espacios u orden",
              "Porque request.json() desactiva HTTPS",
              "Porque Web Crypto solo lee URLs",
              "Porque HMAC exige Node v10"
            ]}
            correctIndex={0}
            explanation="Correcto: cualquier diferencia de formato o espacio invalida la firma criptográfica."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-13" accentColor="blue" objective="Instrumentas funciones Serverless con logs JSON correlados por requestId." />

          {/* CAP 14 */}
          <h2 id="costos-cuando-migrar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 14. Control de factura y cuándo migrar de Serverless hacia un VPS
          </h2>
          <p>
            <strong>Introducción:</strong> Serverless es baratísimo con tráfico bajo, medio o muy intermitente, pero si un proyecto crece hasta recibir decenas de millones de invocaciones pesadas continuas cada día o procesos largos de fondo, comparar la factura mensual frente a un VPS/Contenedor te evita sobrepagar.
          </p>
          <CodeBlock
            code={`// Comparación orientativa de costo según perfil de carga:
// - 500,000 req/mes ligeras en Cloudflare Workers -> Plan gratuito o USD 5/mes todo incluido
// - Proceso continuo pesado 24/7 con 8 GB RAM     -> VPS dedicado suele costar una fracción`}
            language="javascript"
            title="cuando_serverless_vs_vps.js"
          />
          <MistakeCard
            title="Crear una recursión accidental donde una función Serverless se llama a sí misma o reescribe su propio trigger"
            language="javascript"
            wrongCode={`// Subida a bucket S3 dispara Lambda que vuelve a guardar archivo en el MISMO bucket/prefijo`}
            errorText="Bucle infinito facturado por segundo hasta agotar cupo o presupuesto."
            fixedCode={`// Separa prefijos ('uploads/' -> procesa -> escribe en 'processed/') y configura alertas de gasto`}
            explanation="Aislar eventos por prefijo y poner topes de presupuesto previene sustos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Si usaste Hono sobre Web Standards (Request/Response), ¿qué cuesta mover tu API desde Serverless hacia un VPS con Docker?"
            ]}
            solutionCode={`// Cambiar únicamente el adaptador de entrada (@hono/node-server o Bun.serve) en ~5 líneas sin reescribir tus rutas.`}
            language="javascript"
            solutionExplanation="Programar sobre estándares web elimina el miedo al Vendor Lock-in."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-14" accentColor="blue" objective="Calculas costos reales y mantienes portabilidad ante crecimiento." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema Serverless 2026</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: comparar proveedores clave y elegir con criterio.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-serverless" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 15. Ecosistema Serverless 2026: Cloudflare, AWS Lambda, Vercel y Deno
          </h2>
          <p>
            <strong>Introducción:</strong> Conocer las fortalezas de cada plataforma te deja combinar lo mejor sin dogmas: <strong>Cloudflare Workers + R2</strong> para APIs globales sin costos egress, <strong>Vercel</strong> integrado con Next.js, <strong>AWS Lambda</strong> si ya vives dentro de AWS VPC y <strong>Deno Deploy</strong> para TypeScript directo sin build.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Plataforma</th>
                  <th className="px-4 py-3 font-bold">Fortaleza principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cloudflare Workers</td>
                  <td className="px-4 py-3 text-slate-700">Latencia global mínima, V8 Isolates, R2 sin egress, D1 y Queues</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Vercel Functions</td>
                  <td className="px-4 py-3 text-slate-700">Integración directa con Next.js, previews por Pull Request</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">AWS Lambda</td>
                  <td className="px-4 py-3 text-slate-700">Ecosistema profundo AWS (SQS, S3, DynamoDB, redes privadas VPC)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Exportar la misma app Hono hacia múltiples runtimes manteniendo un solo código fuente:
// Cloudflare Worker: export default app;
// Node/VPS Docker:   serve(app);`}
            language="javascript"
            title="portabilidad_hono.js"
          />
          <MistakeCard
            title="Adoptar 8 servicios propietarios complejos antes de validar si tu proyecto tiene tráfico real"
            language="bash"
            wrongCode={`# Montar EventBridge + Step Functions + DynamoDB Streams + 12 Lambdas para un formulario simple`}
            errorText="Complica depuración local y onboarding del equipo."
            fixedCode={`# Empieza con un único Worker o API Router limpio (Hono) + 1 base SQL y divide solo cuando haga falta`}
            explanation="Un monolito modular corriendo en Serverless combina simplicidad con escalado automático."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige uno de los 6 proyectos prácticos siguientes e impleméntalo con wrangler dev o Node."
            ]}
            solutionCode={`// Empieza por el Proyecto 1 (Router Hono con /health) o el Proyecto 4 (Verificador seguro de Webhooks HMAC).`}
            language="javascript"
            solutionExplanation="Desplegar tu primera API en menos de 10 minutos muestra todo el poder del Serverless moderno."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Qué ventaja te da construir tus endpoints Serverless con Hono y Web Standards frente a acoplarte a handlers propietarios?"
            options={[
              "Puedes mover la misma API entre Cloudflare Workers, Vercel, Deno o un servidor Node en Docker cambiando solo el adaptador",
              "Elimina la necesidad de comprobar firmas HMAC",
              "Convierte automáticamente SQL en NoSQL",
              "Permite subir archivos de 50 GB sin presigned URLs"
            ]}
            correctIndex={0}
            explanation="Correcto: protege tu código frente a cambios de precios o límites del proveedor."
          />
          <ChapterCompleteButton guideSlug="desarrollo-serverless" chapterId="sv-15" accentColor="blue" objective="Dominas el ecosistema Serverless moderno con diseño portable." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 6 Proyectos Prácticos Serverless y Edge
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Micro-API de estado y geolocalización en el borde</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`export default {
  fetch(req) {
    return Response.json({
      ok: true,
      pais: req.cf?.country || 'DESCONOCIDO',
      ciudad: req.cf?.city || 'Local'
    });
  }
};`}
              language="javascript"
              title="proyecto_1_geo_edge.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Acortador de enlaces ultrarrápido con KV y caché</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`export default {
  async fetch(req, env) {
    const slug = new URL(req.url).pathname.slice(1);
    const destino = await env.LINKS_KV.get(slug);
    return destino ? Response.redirect(destino, 302) : new Response('No encontrado', { status: 404 });
  }
};`}
              language="javascript"
              title="proyecto_2_acortador_kv.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Proxy seguro hacia API externa añadiendo API Key en servidor</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`export default {
  async fetch(req, env) {
    const q = encodeURIComponent(new URL(req.url).searchParams.get('q') || '');
    const r = await fetch(\`https://api.externa.com/search?q=\${q}\`, {
      headers: { Authorization: \`Bearer \${env.API_KEY_SECRETA}\` }
    });
    return Response.json(await r.json(), { headers: { 'Cache-Control': 'public, s-maxage=120' } });
  }
};`}
              language="javascript"
              title="proyecto_3_proxy_cache.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Receptor de Webhooks con HMAC + control idempotente</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`async function procesarWebhook(raw, sig, eventId, env) {
  const yaProcesado = await env.EVENTS_KV.get(eventId);
  if (yaProcesado) return { duplicado: true };
  // tras validar HMAC:
  await env.EVENTS_KV.put(eventId, '1', { expirationTtl: 86400 });
  return { procesado: true };
}`}
              language="javascript"
              title="proyecto_4_webhook_idempotente.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Monitor automático de uptime cada 5 minutos (Cron Trigger)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`export default {
  async scheduled(_event, env) {
    const r = await fetch('https://aldiadetodo.com', { signal: AbortSignal.timeout(5000) });
    if (!r.ok) await env.ALERTAS_KV.put('ultimo_fallo', new Date().toISOString());
  }
};`}
              language="javascript"
              title="proyecto_5_cron_uptime.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. API Hono CRUD sobre D1 SQLite con caché invalidable</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`import { Hono } from 'hono';
const api = new Hono();
api.get('/notas', async (c) => {
  const { results } = await c.env.DB.prepare('SELECT id, titulo FROM notas LIMIT 20').all();
  return c.json(results);
});
export default api;`}
              language="javascript"
              title="proyecto_6_hono_d1.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> Glosario Técnico Serverless y Edge (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600 shrink-0" /> Preguntas Frecuentes sobre Serverless
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-blue-300 rounded-full p-1 bg-white shadow-sm shrink-0">
                    <ChevronLeft className="w-4 h-4 -rotate-90" />
                  </span>
                </summary>
                <p className="mt-4 text-slate-600 border-t border-slate-200 pt-4 leading-relaxed m-0 font-medium text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          {/* RECURSOS */}
          <section id="recursos" className="not-prose mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-8">
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y lecturas recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://developers.cloudflare.com/workers/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Cloudflare Workers Docs — Runtime V8, KV, D1, R2 y Queues <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://hono.dev/docs/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Hono Documentation — Framework ligero Web Standards <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">MDN Web Docs — Request, Response y Web Crypto API <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Probando payloads JSON de tus Workers y Webhooks?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="desarrollo-serverless" />

          <div className="bg-blue-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Completa Tu Stack Cloud y Contenedores
              </h2>
              <p className="text-blue-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Combina funciones Edge con Docker y Kubernetes para cargas continuas o asegura tus endpoints contra fallos OWASP.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/kubernetes-escala" className="no-underline bg-white text-blue-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-lg flex items-center gap-2">
                  Docker y Kubernetes <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/seguridad-desarrolladores" className="no-underline bg-blue-700 text-white border border-blue-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg flex items-center gap-2">
                  Seguridad para Devs <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
