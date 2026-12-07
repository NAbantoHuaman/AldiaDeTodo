import Link from 'next/link';
import Image from 'next/image';
import {
  Bot, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Rocket, ExternalLink, Zap, Webhook, Database, Terminal, Layers3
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
  title: "Automatización No-Code y Agentes IA desde Cero: n8n, Webhooks y APIs (2026)",
  description: "Domina la automatización práctica en 15 capítulos: n8n, webhooks, JSON, APIs REST, reintentos con backoff, orquestación de agentes IA con aprobación humana y 6 flujos listos para producción.",
  openGraph: {
    title: "Automatización No-Code y Agentes IA desde Cero: n8n, Webhooks y APIs (2026)",
    description: "Curso estructurado en 4 niveles para conectar apps, transformar datos JSON, autenticar APIs y desplegar agentes IA seguros con supervisión humana.",
    url: "https://aldiadetodo.com/guias/automatizacion-n8n-agentes",
    type: "article",
    images: [{ url: '/images/guias/automatizacion-ia.png' }]
  },
  alternates: { canonical: '/guias/automatizacion-n8n-agentes' },
};

const chapters = [
  { id: "01", label: "Anatomía de una automatización: Triggers, Acciones y Estado", href: "#anatomia-flujo" },
  { id: "02", label: "n8n frente a Make y Zapier: nodos, expresiones y auto-hospedaje", href: "#n8n-ecosistema" },
  { id: "03", label: "Webhooks en tiempo real: recibir eventos externos sin polling", href: "#webhooks-tiempo-real" },
  { id: "04", label: "Lectura y transformación de payloads JSON con expresiones JavaScript", href: "#transformacion-json" },
  { id: "05", label: "Consumo de APIs REST: cabeceras, query params, paginación y OAuth2", href: "#consumo-apis" },
  { id: "06", label: "Enrutamiento lógico: nodos IF, Switch, Merge y bucles por lotes", href: "#enrutamiento-logico" },
  { id: "07", label: "Manejo de errores: códigos HTTP, Dead Letter Queue y exponential backoff", href: "#manejo-errores" },
  { id: "08", label: "Idempotencia y deduplicación: evitar cobros o correos duplicados", href: "#idempotencia" },
  { id: "09", label: "Seguridad de credenciales: firmas HMAC, rotación y secretos aislados", href: "#seguridad-credenciales" },
  { id: "10", label: "Diseño de flujos deterministas frente a pasos con LLMs", href: "#flujos-vs-llm" },
  { id: "11", label: "Agentes en n8n: memoria, System Prompts y herramientas tipadas", href: "#agentes-n8n" },
  { id: "12", label: "Human-in-the-Loop: pausar flujos para aprobación antes de actuar", href: "#aprobacion-humana" },
  { id: "13", label: "Control de costos, límites de tasa y observabilidad de ejecuciones", href: "#costos-observabilidad" },
  { id: "14", label: "Versionado de workflows en Git, entornos dev/prod y respaldo", href: "#versionado-workflows" },
  { id: "15", label: "Arquitectura operativa sostenible y mantenimiento continuo", href: "#arquitectura-sostenible" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Cimientos: Webhooks, JSON y APIs",
    subtitle: "Triggers reales, arquitectura de n8n, transformación JSON y peticiones REST",
    chapters: [
      { id: "aut-01", num: "01", label: "Triggers, acciones y estado", href: "#anatomia-flujo" },
      { id: "aut-02", num: "02", label: "Ecosistema n8n y nodos", href: "#n8n-ecosistema" },
      { id: "aut-03", num: "03", label: "Webhooks en tiempo real", href: "#webhooks-tiempo-real" },
      { id: "aut-04", num: "04", label: "Transformación de JSON", href: "#transformacion-json" },
      { id: "aut-05", num: "05", label: "APIs REST y paginación", href: "#consumo-apis" },
    ],
  },
  {
    levelNumber: 2,
    title: "Fiabilidad y Flujos Robustos",
    subtitle: "Ramas lógicas, backoff ante fallos, idempotencia y verificación HMAC",
    chapters: [
      { id: "aut-06", num: "06", label: "IF, Switch, Merge y lotes", href: "#enrutamiento-logico" },
      { id: "aut-07", num: "07", label: "Errores y exponential backoff", href: "#manejo-errores" },
      { id: "aut-08", num: "08", label: "Idempotencia y deduplicación", href: "#idempotencia" },
      { id: "aut-09", num: "09", label: "Firmas HMAC y secretos", href: "#seguridad-credenciales" },
      { id: "aut-10", num: "10", label: "Determinismo vs pasos IA", href: "#flujos-vs-llm" },
    ],
  },
  {
    levelNumber: 3,
    title: "Agentes IA con Control Humano",
    subtitle: "Herramientas tipadas, aprobación humana, observabilidad y GitOps",
    chapters: [
      { id: "aut-11", num: "11", label: "Agentes y tools en n8n", href: "#agentes-n8n" },
      { id: "aut-12", num: "12", label: "Human-in-the-Loop", href: "#aprobacion-humana" },
      { id: "aut-13", num: "13", label: "Costos y trazabilidad", href: "#costos-observabilidad" },
      { id: "aut-14", num: "14", label: "Versionado Git y backups", href: "#versionado-workflows" },
    ],
  },
  {
    levelNumber: 4,
    title: "Operación Sostenible",
    subtitle: "Criterios de mantenimiento y 6 proyectos aplicables paso a paso",
    chapters: [
      { id: "aut-15", num: "15", label: "Arquitectura sostenible", href: "#arquitectura-sostenible" },
    ],
  },
];

const glossaryTerms = [
  { term: "Trigger (Disparador)", definition: "Evento inicial que arranca un flujo de trabajo: llegada de un webhook, cron programado o cambio en base de datos.", example: "Webhook POST /nuevo-lead" },
  { term: "Polling", definition: "Consultar periódicamente una API cada X minutos para verificar si hay registros nuevos; consume más cuota y añade latencia.", example: "Consultar bandeja cada 5 min" },
  { term: "Webhook", definition: "Petición HTTP saliente que una aplicación envía instantáneamente hacia tu URL cuando ocurre un evento.", example: "Stripe envía checkout.session.completed" },
  { term: "Payload JSON", definition: "Cuerpo de datos estructurado en formato JavaScript Object Notation que viaja dentro de una petición HTTP o entre nodos.", example: "{ \"event\": \"paid\", \"amount\": 49 }" },
  { term: "Nodo Code", definition: "Bloque dentro de n8n que permite ejecutar JavaScript o Python personalizado cuando una transformación visual no basta.", example: "items.map(i => ({ ...i.json }))" },
  { term: "Expresión Dinámica", definition: "Sintaxis de plantilla para inyectar datos de nodos anteriores dentro de parámetros de otro nodo.", example: "{{ $json.customer.email }}" },
  { term: "Rate Limit (HTTP 429)", definition: "Límite de peticiones por minuto o segundo impuesto por un servicio externo para proteger sus servidores.", example: "Retry-After: 30" },
  { term: "Exponential Backoff", definition: "Estrategia de reintento donde el tiempo de espera crece exponencialmente entre fallos sucesivos más un jitter aleatorio.", example: "Esperar 2s, 4s, 8s, 16s" },
  { term: "Idempotencia", definition: "Propiedad que garantiza que procesar el mismo evento más de una vez produzca exactamente el mismo resultado final sin duplicados.", example: "event_id único en PostgreSQL" },
  { term: "Dead Letter Queue (DLQ)", definition: "Buzón o tabla dedicada donde se apartan mensajes fallidos tras agotar reintentos para inspeccionarlos manualmente sin perder datos.", example: "Error Workflow → tabla failed_jobs" },
  { term: "Firma HMAC-SHA256", definition: "Sello criptográfico calculado con un secreto compartido para verificar que un webhook proviene del emisor legítimo.", example: "x-hub-signature-256" },
  { term: "OAuth 2.0", definition: "Protocolo estándar de autorización mediante tokens de acceso y refresco sin exponer la contraseña del usuario.", example: "Access token + Refresh token" },
  { term: "Split in Batches", definition: "Patrón de iteración controlada que agrupa cientos de registros en lotes pequeños para respetar límites de memoria y API.", example: "Lotes de 20 elementos" },
  { term: "Structured Output", definition: "Forzar que un modelo de IA responda conforme a un esquema JSON tipado antes de continuar al siguiente nodo.", example: "{ categoria, urgencia, resumen }" },
  { term: "Tool Calling", definition: "Capacitación de un agente IA para invocar funciones concretas (buscar CRM, crear borrador) con argumentos validados.", example: "buscar_cliente(email)" },
  { term: "Human-in-the-Loop (HITL)", definition: "Punto de pausa obligatorio donde una persona aprueba o corrige una acción de alto impacto antes de ejecutarla.", example: "Wait Node tras clic en Slack" },
  { term: "Error Workflow", definition: "Flujo auxiliar en n8n que se dispara automáticamente cuando cualquier automatización productiva lanza una excepción.", example: "Notificar canal #ops-alertas" },
  { term: "Self-Hosting", definition: "Desplegar n8n en tu propio VPS o contenedor Docker para conservar control total de datos y evitar cobros por paso.", example: "Docker Compose + PostgreSQL" },
];

const faqs = [
  {
    q: "¿Cuándo conviene elegir n8n frente a Zapier o Make en 2026?",
    a: "Zapier brilla para conexiones muy sencillas de dos o tres pasos sin equipo técnico; Make ofrece buen balance visual para marketing; n8n destaca en cuanto necesitas bucles largos, código JavaScript/Python puntual, agentes IA con memoria o desplegar en servidor propio pagando por ejecución real en lugar de por cada operación intermedia."
  },
  {
    q: "¿Cómo evito que un error de red duplique facturas o correos a mis clientes?",
    a: "Implementa idempotencia desde el día uno: registra el event_id del webhook entrante en una base de datos con restricción UNIQUE antes de ejecutar efectos secundarios. Si el emisor reintenta por timeout, tu flujo detectará el registro existente y devolverá 200 OK sin repetir el envío."
  },
  {
    q: "¿Debo usar un Agente IA para todo el flujo de automatización?",
    a: "No. Usa lógica determinista (nodos IF, Switch, código) para mover campos, validar importes, guardar en base de datos y formatear fechas. Reserva el LLM únicamente para tareas ambiguas como clasificar tickets en lenguaje natural, extraer intención de correos o redactar borradores."
  },
  {
    q: "¿Qué riesgo existe al conectar un webhook público en n8n sin validación?",
    a: "Cualquier persona o bot que descubra la URL podría inyectar payloads falsos, disparar ejecuciones costosas o falsificar pedidos pagados. Valida siempre la firma HMAC del proveedor o un token Bearer robusto antes de procesar el cuerpo."
  },
  {
    q: "¿Cómo diseño flujos con Inteligencia Artificial sin gastar presupuesto de más?",
    a: "Combina filtros deterministas previos para descartar ruido, limita max_tokens en la respuesta, usa modelos ligeros para clasificación o extracción y evita meter historiales largos cuando una sola llamada stateless resuelve el paso."
  },
  {
    q: "¿Qué pasa si una API externa cae durante 20 minutos mientras llegan pedidos?",
    a: "Configura reintentos automáticos con exponential backoff y conecta un Error Workflow que registre el payload original en una tabla de respaldo (Dead Letter Queue) o hoja segura para reprocesarlo cuando el proveedor recupere servicio."
  },
  {
    q: "¿Cómo apruebo manualmente una acción crítica generada por un agente IA?",
    a: "Utiliza un nodo Wait en modo Webhook dentro de n8n tras generar el borrador. Envía un mensaje a Slack o Telegram con botones Aprobar y Rechazar que incluyan el execution_resume_url; el flujo queda pausado en espera sin consumir recursos hasta recibir tu decisión."
  },
  {
    q: "¿Puedo versionar mis flujos de n8n en Git como software convencional?",
    a: "Sí. Todo workflow de n8n es un archivo JSON exportable. Guardar los archivos sin credenciales hardcodeadas dentro de un repositorio Git te permite revisar cambios por Pull Request y restaurar versiones estables en segundos."
  }
];

export default function GuiaAutomatizacionN8nAgentes() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Automatización No-Code y Agentes IA desde Cero: n8n, Webhooks y APIs (2026)',
    description: 'Curso completo de 15 capítulos para construir automatizaciones fiables con n8n, webhooks, APIs REST, idempotencia y agentes IA supervisados.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/automatizacion-n8n-agentes',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-indigo-50 to-white py-20 md:py-24 border-b border-indigo-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-700 hover:text-indigo-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-indigo-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-indigo-200 rotate-6 border-4 border-white">
              <Bot className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Automatización y Agentes IA desde Cero: <span className="text-indigo-600">n8n, Webhooks y APIs</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Conecta sistemas reales, domina webhooks, limpia JSON, maneja fallos de red sin duplicados y orquesta agentes de IA con aprobación humana en 15 capítulos progresivos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-indigo-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Webhook className="w-4 h-4 text-indigo-600" /> Webhooks + REST + JSON</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-indigo-600" /> 6 flujos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-indigo-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Automatización No-Code y Agentes IA desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/automatizacion-ia.png" alt="Diagrama visual de automatización de flujos, webhooks y agentes de IA en n8n" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-indigo-500 pl-6 bg-indigo-50/70 py-6 rounded-r-3xl pr-6">
            Automatizar bien no consiste en encadenar nodos frágiles que fallan en silencio; consiste en diseñar tuberías observables donde la lógica determinista mueve los datos con precisión y la IA decide solo bajo contratos JSON estrictos y supervisión humana.
          </p>

          <GuideProgressIndex guideSlug="automatizacion-n8n-agentes" levels={levels} accentColor="indigo" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Cimientos: Webhooks, JSON y APIs</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: triggers, arquitectura en n8n, payloads JSON y llamadas HTTP.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="anatomia-flujo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600 shrink-0" /> 1. Anatomía de una automatización: Triggers, Acciones y Estado
          </h2>
          <p>
            <strong>Introducción:</strong> Toda automatización fiable sigue un ciclo claro: un <strong>Trigger</strong> inicia la ejecución al detectar un evento, varios nodos transforman o enriquecen la información paso a paso y una o más acciones modifican sistemas externos registrando el <strong>estado</strong> resultante.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Mecanismo</th>
                  <th className="px-4 py-3 font-bold">Latencia típica</th>
                  <th className="px-4 py-3 font-bold">Uso recomendado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Webhook (Push)</td>
                  <td className="px-4 py-3 text-slate-700">&lt; 1 segundo</td>
                  <td className="px-4 py-3 text-slate-600">Pagos, formularios web, bots interactivos, eventos críticos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Schedule (Cron)</td>
                  <td className="px-4 py-3 text-slate-700">Según intervalo</td>
                  <td className="px-4 py-3 text-slate-600">Resúmenes diarios, conciliación nocturna, limpieza de registros</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Polling periódico</td>
                  <td className="px-4 py-3 text-slate-700">1 a 15 minutos</td>
                  <td className="px-4 py-3 text-slate-600">Servicios antiguos sin webhooks nativos</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Estructura mínima de evento normalizado antes de procesar un flujo
const eventoNormalizado = {
  eventId: "evt_2026_9941",
  source: "stripe",
  receivedAt: new Date().toISOString(),
  actorEmail: "cliente@empresa.com"
};`}
            language="javascript"
            title="contrato_evento.js"
          />
          <CodeBlock
            code={`// Regla práctica: devuelve HTTP 200 rápido en el trigger y procesa pesado después
const respuestaRapida = { ok: true, queuedEventId: eventoNormalizado.eventId };
console.log(JSON.stringify(respuestaRapida));`}
            language="javascript"
            title="ack_rapido.js"
            output='{"ok":true,"queuedEventId":"evt_2026_9941"}'
          />
          <MistakeCard
            title="Dejar el flujo sin contrato único de entrada"
            language="javascript"
            wrongCode={`// Leer req.body.email en el nodo 1 y req.payload.correo en el nodo 7`}
            errorText="Cualquier cambio menor en el formulario de origen rompe nodos posteriores."
            fixedCode={`// Añade un nodo Set/Edit Fields inicial que estandarice siempre los mismos nombres`}
            explanation="Normalizar el esquema justo después del trigger aísla el resto del flujo frente a cambios de proveedores."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={["Elige qué tipo de trigger usarías para: (a) confirmar una reserva en tiempo real y (b) enviar un resumen financiero cada viernes a las 18:00."]}
            solutionCode={`// (a) Webhook (respuesta inmediata al evento)
// (b) Cron / Schedule Trigger: "0 18 * * 5"`}
            language="javascript"
            solutionExplanation="Emparejar el tipo de disparador con la urgencia real evita desperdiciar cuota de polling."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-01" accentColor="indigo" objective="Distingues triggers push, cron y polling y normalizas entradas." />

          {/* CAP 2 */}
          <h2 id="n8n-ecosistema" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers3 className="w-8 h-8 text-indigo-600 shrink-0" /> 2. n8n frente a Make y Zapier: nodos, expresiones y auto-hospedaje
          </h2>
          <p>
            <strong>Introducción:</strong> A diferencia de plataformas que cobran por cada paso intermedio dentro de un bucle, <strong>n8n</strong> organiza los datos como un arreglo de objetos por nodo y te deja elegir entre su nube gestionada o un contenedor propio en Docker con Postgres.
          </p>
          <CodeBlock
            code={`# Levantar n8n local rápido para prácticas seguras con volúmenes persistentes
docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n n8nio/n8n`}
            language="bash"
            title="n8n_local.sh"
          />
          <CodeBlock
            code={`// En n8n cada nodo recibe un array de items con propiedad .json
const items = [
  { json: { pedidoId: 101, total: 120 } },
  { json: { pedidoId: 102, total: 85 } }
];
return items.filter(item => item.json.total >= 100);`}
            language="javascript"
            title="modelo_items_n8n.js"
          />
          <MistakeCard
            title="Correr n8n en producción sin persistir el volumen .n8n ni definir N8N_ENCRYPTION_KEY"
            language="bash"
            wrongCode={`docker run -d n8nio/n8n # Sin volumen ni clave de cifrado fija`}
            errorText="Al recrear el contenedor se pierden credenciales y workflows, o quedan ilegibles."
            fixedCode={`# Fija N8N_ENCRYPTION_KEY en variables de entorno y respalda PostgreSQL + clave`}
            explanation="n8n cifra todas tus API keys almacenadas usando N8N_ENCRYPTION_KEY."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={["Explica qué ocurre si devuelves un array vacío [] al final de un nodo Code en n8n."]}
            solutionCode={`// Los nodos siguientes no se ejecutan porque n8n detiene esa rama al no haber items.`}
            language="javascript"
            solutionExplanation="Devolver [] funciona como filtro silencioso; cuando necesites continuar usa al menos un item."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-02" accentColor="indigo" objective="Comprendes la arquitectura de items de n8n y su despliegue seguro." />

          {/* CAP 3 */}
          <h2 id="webhooks-tiempo-real" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Webhook className="w-8 h-8 text-indigo-600 shrink-0" /> 3. Webhooks en tiempo real: recibir eventos externos sin polling
          </h2>
          <p>
            <strong>Introducción:</strong> En n8n cada Webhook ofrece dos URLs distintas: la <code>Test URL</code> (solo escucha mientras pruebas el editor) y la <code>Production URL</code> (permanece activa en segundo plano cuando publicas el flujo).
          </p>
          <CodeBlock
            code={`# Probar un endpoint webhook local enviando JSON real desde terminal
curl -X POST https://tu-n8n.ejemplo.com/webhook/nuevo-lead \\
  -H "Content-Type: application/json" \\
  -H "X-Webhook-Token: secreto_demo" \\
  -d '{"nombre":"Lucía","plan":"pro","monto":49}'`}
            language="bash"
            title="test_webhook_curl.sh"
          />
          <CodeBlock
            code={`// Responder de inmediato para evitar que Stripe o Twilio marquen timeout
return [{
  json: {
    status: "accepted",
    receivedAt: Date.now()
  }
}];`}
            language="javascript"
            title="webhook_response.js"
          />
          <MistakeCard
            title="Dejar configurada la URL con /webhook-test/ dentro de la app externa en producción"
            language="text"
            wrongCode={`Webhook configurado en Stripe: https://mi-n8n.com/webhook-test/pagos`}
            errorText="Al cerrar el editor de n8n los pagos reales devuelven error 404."
            fixedCode={`// Activa el workflow y registra siempre la URL /webhook/pagos (sin -test)`}
            explanation="Usa /webhook-test/ exclusivamente durante pruebas en vivo con el navegador abierto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={["¿Por qué conviene responder al webhook antes de generar un PDF pesado que tarda 18 segundos?"]}
            solutionCode={`// Porque muchos proveedores cortan la conexión tras 5-10s y reintentan creyendo que falló.
// Responde primero con HTTP 200/202 y procesa el PDF en los nodos siguientes.`}
            language="javascript"
            solutionExplanation="Desacoplar recepción de procesamiento evita cascadas de reintentos duplicados."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-03" accentColor="indigo" objective="Sabes recibir, probar y responder webhooks sin provocar timeouts." />

          {/* CAP 4 */}
          <h2 id="transformacion-json" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600 shrink-0" /> 4. Lectura y transformación de payloads JSON con expresiones JavaScript
          </h2>
          <p>
            <strong>Introducción:</strong> Casi todos los bloqueos al automatizar nacen de acceder a propiedades anidadas ausentes o arreglos dentro de un JSON. Con expresiones seguras y un mínimo de encadenamiento opcional evitarás caídas inesperadas.
          </p>
          <CodeBlock
            code={`// Transformación limpia en un nodo Code cuando el origen trae campos inconsistentes
return $input.all().map(({ json }) => ({
  json: {
    email: String(json.customer?.email || '').trim().toLowerCase(),
    totalEur: Number(json.amount_cents || 0) / 100,
    etiquetas: Array.isArray(json.tags) ? json.tags.join(', ') : 'sin-etiqueta'
  }
}));`}
            language="javascript"
            title="limpiar_payload_json.js"
          />
          <CodeBlock
            code={`// Desdoblar un arreglo anidado (ej. líneas de un pedido) en varios items individuales
const pedido = $input.first().json;
return (pedido.items || []).map(linea => ({
  json: { pedidoId: pedido.id, sku: linea.sku, qty: linea.quantity }
}));`}
            language="javascript"
            title="expandir_array_items.js"
          />
          <MistakeCard
            title="Concatenar variables JSON manualmente dentro de un string de cuerpo HTTP"
            language="javascript"
            wrongCode={`body: '{"texto": "' + $json.comentario + '"}'`}
            errorText="Si el comentario contiene comillas dobles o saltos de línea, el JSON enviado se corrompe (HTTP 400)."
            fixedCode={`// Usa JSON.stringify({ texto: $json.comentario }) o el modo JSON nativo del nodo HTTP`}
            explanation="Serializar siempre con JSON.stringify escapa automáticamente saltos de línea, comillas y acentos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={["Escribe una expresión segura en JavaScript para extraer el primer tag en minúsculas o devolver 'general' si tags está vacío."]}
            solutionCode={`const primerTag = (json.tags?.[0] ?? 'general').toLowerCase();`}
            language="javascript"
            solutionExplanation="El encadenamiento opcional ?. combinado con ?? evita TypeError cuando falta la clave."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-04" accentColor="indigo" objective="Limpias y reestructuras payloads JSON sin romper serializaciones." />

          {/* CAP 5 */}
          <h2 id="consumo-apis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Database className="w-8 h-8 text-indigo-600 shrink-0" /> 5. Consumo de APIs REST: cabeceras, query params, paginación y OAuth2
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando falta una integración nativa en tu plataforma no-code, el nodo <strong>HTTP Request</strong> te da acceso a cualquier servicio moderno con documentación OpenAPI: solo importa controlar método, autenticación, paginación por cursor y timeouts.
          </p>
          <CodeBlock
            code={`// Patrón seguro de paginación por cursor con tope de seguridad
async function listarTodos(apiBase, token) {
  let cursor = null;
  const acumulados = [];
  for (let pagina = 0; pagina < 25; pagina++) {
    const url = new URL(\`\${apiBase}/records\`);
    if (cursor) url.searchParams.set('cursor', cursor);
    const res = await fetch(url, { headers: { Authorization: \`Bearer \${token}\` } });
    const data = await res.json();
    acumulados.push(...data.results);
    if (!data.next_cursor) break;
    cursor = data.next_cursor;
  }
  return acumulados;
}`}
            language="javascript"
            title="paginacion_cursor.js"
          />
          <CodeBlock
            code={`// Guardar tokens siempre en el gestor de credenciales (nunca dentro del URL query string)
const requestConfig = {
  method: 'GET',
  headers: { Accept: 'application/json', Authorization: 'Bearer __CREDENTIAL__' },
  timeoutMs: 15000
};`}
            language="javascript"
            title="config_http_segura.js"
          />
          <MistakeCard
            title="Dejar bucles de paginación sin límite máximo de iteraciones"
            language="javascript"
            wrongCode={`while (data.next) { /* seguir pidiendo infinito */ }`}
            errorText="Un bug de la API devolviendo el mismo cursor atrapa el flujo hasta agotar tu cuota diaria."
            fixedCode={`// Pon siempre un maxPages defensivo y registra alerta si se alcanza el tope`}
            explanation="Limitar iteraciones protege tus créditos de API y la memoria del servidor."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={["¿Dónde van normalmente los filtros de búsqueda en un GET frente a la clave Bearer?"]}
            solutionCode={`// Filtros: query string (?status=open&limit=50)
// Clave Bearer: cabecera HTTP Authorization: Bearer <token>`}
            language="javascript"
            solutionExplanation="Los query params pueden quedar en logs de proxies; las credenciales pertenecen a las cabeceras cifradas por HTTPS."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Webhooks, JSON y APIs"
            question="¿Qué sucede si un usuario escribe comillas dobles dentro de un formulario y construyes el cuerpo HTTP concatenando strings sin JSON.stringify?"
            options={[
              "El JSON queda malformado y la API externa suele rechazarlo con error HTTP 400",
              "El servidor convierte automáticamente las comillas en Markdown",
              "n8n encripta el campo y lo envía como multipart/form-data",
              "Aumenta la velocidad de respuesta del webhook"
            ]}
            correctIndex={0}
            explanation="Concatenar texto sin serialización rompe las comillas del JSON; usa JSON.stringify o mapeo de objetos en el nodo."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-05" accentColor="indigo" objective="Integras cualquier API REST paginada sin depender de conectores cerrados." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fiabilidad y Flujos Robustos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: control de ramas, manejo de fallos, idempotencia, HMAC y criterio determinista.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="enrutamiento-logico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 6. Enrutamiento lógico: nodos IF, Switch, Merge y bucles por lotes
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un flujo crece más de cinco nodos, saber dividir caminos con <strong>Switch</strong>, esperar ramas paralelas con <strong>Merge</strong> y trocear envíos masivos con <strong>Split in Batches</strong> mantiene ordenado tu diseño y evita saturar los servicios de destino.
          </p>
          <CodeBlock
            code={`// Trocear 250 contactos en lotes de 25 con pausa breve entre bloques
const lotes = [];
const tamanoLote = 25;
for (let i = 0; i < contactos.length; i += tamanoLote) {
  lotes.push(contactos.slice(i, i + tamanoLote));
}`}
            language="javascript"
            title="batch_chunking.js"
          />
          <CodeBlock
            code={`// Clasificación determinista multinivel antes de invocar cualquier IA
function enrutarPorMonto(total) {
  if (total >= 1000) return "revision_manual";
  if (total >= 100) return "flujo_estandar";
  return "auto_aprobado";
}`}
            language="javascript"
            title="switch_determinista.js"
          />
          <MistakeCard
            title="Disparar 1,000 llamadas HTTP en paralelo contra una API con límite de 10 req/seg"
            language="javascript"
            wrongCode={`await Promise.all(milRegistros.map(r => actualizarCRM(r)));`}
            errorText="Recibirás cientos de errores 429 Too Many Requests e incluso bloqueo temporal de tu IP."
            fixedCode={`// Agrupa en lotes de 10-20 con Split in Batches y Wait de 1 segundo entre bloques`}
            explanation="Controlar la concurrencia vuelve predecibles incluso integraciones con servicios lentos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={["Tienes que cruzar datos de clientes de HubSpot con sus facturas de Stripe usando email como clave. ¿Qué modo de nodo Merge elegirías?"]}
            solutionCode={`// Merge -> Combine (Match Fields: email, Keep Matches o Enrich Input 1)`}
            language="javascript"
            solutionExplanation="Combinar por clave común evita escribir bucles anidados manuales."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-06" accentColor="indigo" objective="Controlas ramas, uniones por clave y concurrencia por lotes." />

          {/* CAP 7 */}
          <h2 id="manejo-errores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 7. Manejo de errores: códigos HTTP, Dead Letter Queue y exponential backoff
          </h2>
          <p>
            <strong>Introducción:</strong> Las redes fallan y los servicios de terceros reinician servidores. La diferencia entre un prototipo y un sistema confiable está en distinguir qué errores deben reintentarse automáticamente y cuáles requieren alerta inmediata.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Código HTTP</th>
                  <th className="px-4 py-3 font-bold">Causa habitual</th>
                  <th className="px-4 py-3 font-bold">Acción en el flujo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">400 / 422</td>
                  <td className="px-4 py-3 text-slate-700">Payload malformado o campo obligatorio faltante</td>
                  <td className="px-4 py-3 text-slate-600">No reintentar; enviar a DLQ y revisar contrato JSON</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">401 / 403</td>
                  <td className="px-4 py-3 text-slate-700">Token expirado o permisos insuficientes</td>
                  <td className="px-4 py-3 text-slate-600">Alertar al responsable para renovar credencial OAuth/API</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">429 / 502 / 503</td>
                  <td className="px-4 py-3 text-slate-700">Saturación temporal o tasa excedida</td>
                  <td className="px-4 py-3 text-slate-600">Reintentar con exponential backoff y jitter</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Backoff exponencial con jitter aleatorio para evitar tormentas de reintentos
function calcularEsperaMs(intento) {
  const base = Math.min(30000, 1000 * Math.pow(2, intento));
  const jitter = Math.floor(Math.random() * 500);
  return base + jitter;
}`}
            language="javascript"
            title="backoff_jitter.js"
          />
          <CodeBlock
            code={`// Objeto estándar para registrar en una tabla Dead Letter Queue (failed_jobs)
const registroDLQ = {
  workflowName: "sync_pedidos_erp",
  executionId: "exec_7712",
  errorCode: 503,
  payloadOriginal: { pedidoId: 9082 },
  failedAt: new Date().toISOString()
};`}
            language="javascript"
            title="registro_dlq.js"
          />
          <MistakeCard
            title="Activar 'Continue On Fail' en nodos críticos sin enviar el fallo a un canal de registro"
            language="text"
            wrongCode={`Nodo Crear Factura -> Continue On Fail = true (sin rama de error conectada)`}
            errorText="El flujo termina en verde aparente mientras deja clientes sin factura ni alerta."
            fixedCode={`// Enruta la salida de error hacia Error Trigger / Slack + tabla DLQ`}
            explanation="Ignorar excepciones sin registrar el payload convierte errores recuperables en pérdida silenciosa de datos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={["Un proveedor devuelve HTTP 422 indicando que el teléfono no incluye prefijo internacional. ¿Conviene configurar 5 reintentos cada 10 segundos?"]}
            solutionCode={`// No. Un 422 es error de validación del contenido; 5 reintentos fallarán igual.
// Mándalo a DLQ o aplica una transformación previa de limpieza telefónica.`}
            language="javascript"
            solutionExplanation="Solo se reintentan fallos transitorios (429, 500, 502, 503, 504, timeouts)."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-07" accentColor="indigo" objective="Aplicas reintentos inteligentes y Dead Letter Queues." />

          {/* CAP 8 */}
          <h2 id="idempotencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Database className="w-8 h-8 text-indigo-600 shrink-0" /> 8. Idempotencia y deduplicación: evitar cobros o correos duplicados
          </h2>
          <p>
            <strong>Introducción:</strong> Los sistemas distribuidos entregan mensajes bajo la promesa <em>at-least-once</em>: tarde o temprano recibirás el mismo webhook dos veces. Hacer tus flujos <strong>idempotentes</strong> es la única vacuna definitiva contra facturas o emails repetidos.
          </p>
          <CodeBlock
            code={`-- Tabla de deduplicación mínima en PostgreSQL / Supabase
CREATE TABLE IF NOT EXISTS processed_events (
  event_id TEXT PRIMARY KEY,
  source TEXT NOT NULL,
  processed_at TIMESTAMPTZ DEFAULT NOW()
);
-- En tu nodo SQL: INSERT ... ON CONFLICT (event_id) DO NOTHING RETURNING event_id;`}
            language="sql"
            title="tabla_idempotencia.sql"
          />
          <CodeBlock
            code={`// Comprobación lógica tras intentar registrar la clave única
const fueInsertadoAhora = filasDevueltas.length === 1;
if (!fueInsertadoAhora) {
  return []; // Evento repetido: detener rama de manera segura
}`}
            language="javascript"
            title="guardia_duplicado.js"
          />
          <MistakeCard
            title="Usar una variable en memoria global o caché volátil para deduplicar entre ejecuciones"
            language="javascript"
            wrongCode={`globalThis.vistos.add(eventId); // Se borra al reiniciar o escalar workers`}
            errorText="Tras un reinicio o con varios workers el evento vuelve a ejecutarse."
            fixedCode={`// Persiste la clave en Redis con SET NX o en PostgreSQL con PRIMARY KEY`}
            explanation="La deduplicación real necesita almacenamiento compartido y atómico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={["Un evento entrante no trae campo id del emisor. ¿Cómo fabricas una clave idempotente determinista?"]}
            solutionCode={`// Concatena campos inmutables del evento (ej: email + pedidoId + tipoEvento) y genera un hash SHA-256.`}
            language="javascript"
            solutionExplanation="Una huella determinista te protege incluso frente a emisores sin event_id explícito."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-08" accentColor="indigo" objective="Previenes duplicados con llaves únicas e inserciones atómicas." />

          {/* CAP 9 */}
          <h2 id="seguridad-credenciales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 9. Seguridad de credenciales: firmas HMAC, rotación y secretos aislados
          </h2>
          <p>
            <strong>Introducción:</strong> Quien controla tu servidor de automatización suele tener acceso transversal a tu CRM, correo y base de datos. Protege ese perímetro validando origen de webhooks y aplicando el principio de mínimo privilegio en cada API key.
          </p>
          <CodeBlock
            code={`// Validar firma HMAC-SHA256 de un webhook entrante en Node.js
import crypto from 'node:crypto';
function firmaValida(rawBody, firmaRecibida, secreto) {
  const esperada = crypto.createHmac('sha256', secreto).update(rawBody).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(esperada), Buffer.from(firmaRecibida));
}`}
            language="javascript"
            title="verificar_hmac.js"
          />
          <CodeBlock
            code={`# Crear un token aislado con alcances estrictos: nunca uses la Master Key en flujos de soporte
# Ejemplo de permisos recomendados para un agente de tickets:
# - tickets:read, tickets:comment_draft
# - SIN billing:refund, SIN users:delete`}
            language="bash"
            title="alcances_minimos.txt"
          />
          <MistakeCard
            title="Pegar API keys literales dentro de nodos Code o exportar flujos con tokens dentro del JSON"
            language="javascript"
            wrongCode={`const headers = { Authorization: "Bearer sk-prod-123456abcdef" };`}
            errorText="Al compartir o versionar el workflow en Git expones tus credenciales."
            fixedCode={`// Usa siempre el Credential Manager nativo o variables de entorno externas`}
            explanation="Separar el código del flujo de sus secretos permite compartir plantillas sin riesgos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={["¿Por qué usamos crypto.timingSafeEqual en lugar de === para comparar firmas HMAC?"]}
            solutionCode={`// Porque === termina antes ante el primer carácter distinto, filtrando pistas temporales (timing attack).`}
            language="javascript"
            solutionExplanation="Comparar buffers en tiempo constante es estándar al validar secretos criptográficos."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-09" accentColor="indigo" objective="Autenticas webhooks entrantes y aíslas tus permisos por flujo." />

          {/* CAP 10 */}
          <h2 id="flujos-vs-llm" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-indigo-600 shrink-0" /> 10. Diseño de flujos deterministas frente a pasos con LLMs
          </h2>
          <p>
            <strong>Introducción:</strong> El mayor salto de madurez al automatizar con IA consiste en saber dónde <strong>NO</strong> usar un modelo de lenguaje: cada paso determinista reduce latencia, costo y margen de alucinación.
          </p>
          <CodeBlock
            code={`// Paso híbrido ideal: código calcula totales, LLM solo redacta el tono empático
const factura = { cliente: "Elena", total: 149.50, diasAtraso: 5 };
const prompt = \`Redacta un recordatorio amable de 3 líneas para \${factura.cliente} por \${factura.total} EUR.\`;`}
            language="javascript"
            title="calculo_codigo_texto_ia.js"
          />
          <CodeBlock
            code={`// Validar esquema estricto de la clasificación devuelta por la IA antes de continuar
const categoriasPermitidas = new Set(['facturacion', 'soporte_tecnico', 'baja']);
if (!categoriasPermitidas.has(salidaIA.categoria)) {
  salidaIA.categoria = 'revision_humana';
}`}
            language="javascript"
            title="validar_salida_ia.js"
          />
          <MistakeCard
            title="Dejar que el LLM calcule impuestos, fechas límite o descuentos en prosa libre"
            language="text"
            wrongCode={`Prompt: "Calcula el IVA del 21% y dime cuándo vence el pago dentro de 30 días"`}
            errorText="Un modelo probabilístico puede equivocarse en decimales o años bisiestos."
            fixedCode={`// Calcula importes y fechas en JavaScript y pásalos ya resueltos como hechos al prompt`}
            explanation="Separa cómputo exacto (código) de comprensión o síntesis (LLM)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={["De estas tareas, indica cuáles van por código y cuáles por LLM: (1) verificar si el email lleva @, (2) resumir 40 reseñas en quejas frecuentes."]}
            solutionCode={`// (1) Verificar @ -> Expresión / Código determinista
// (2) Resumir 40 reseñas -> LLM con salida JSON estructurada`}
            language="javascript"
            solutionExplanation="Usa herramientas clásicas para reglas fijas e IA para patrones semánticos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Fiabilidad y Flujos"
            question="¿Cuál es la forma correcta de garantizar que un webhook duplicado no envíe dos veces la misma factura?"
            options={[
              "Registrar el event_id como clave única en PostgreSQL o Redis antes de emitir la factura",
              "Añadir un nodo Wait de 3 segundos al principio",
              "Usar Continue On Fail en el nodo de envío de correo",
              "Desactivar HTTPS en el endpoint de n8n"
            ]}
            correctIndex={0}
            explanation="Una clave única persistente y atómica garantiza idempotencia real incluso con reintentos simultáneos."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-10" accentColor="indigo" objective="Combinas reglas exactas y LLMs en puntos precisos del pipeline." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Agentes IA con Control Humano</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: memoria, tools tipadas, aprobación humana, observabilidad y GitOps.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="agentes-n8n" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Bot className="w-8 h-8 text-indigo-600 shrink-0" /> 11. Agentes en n8n: memoria, System Prompts y herramientas tipadas
          </h2>
          <p>
            <strong>Introducción:</strong> Un agente en n8n combina un modelo de lenguaje con un conjunto acotado de <strong>Tools</strong> (consultar documentación RAG, leer un registro CRM, crear borrador) y un límite estricto de iteraciones (<code>maxIterations</code>) para resolver tareas de varios pasos sin caer en bucles infinitos.
          </p>
          <CodeBlock
            code={`// Especificación de tool segura para conectar a un AI Agent Node en n8n
const toolBuscarPedido = {
  name: "buscar_estado_pedido",
  description: "Consulta solo lectura del estado de un envío usando el código ORD-XXXX.",
  schema: { pedidoId: "string (formato ^ORD-[0-9]{4}$)" }
};`}
            language="javascript"
            title="tool_solo_lectura.js"
          />
          <MistakeCard
            title="Dar herramientas destructivas sin parámetros validados ni límite de pasos al agente"
            language="text"
            wrongCode={`Tool: ejecutar_sql_libre(query) con maxIterations sin definir`}
            errorText="Un prompt ambiguo o manipulado podría consultar tablas privadas o repetir consultas costosas."
            fixedCode={`// Expón sub-workflows parametrizados (buscarPedidoPorId) y fija maxIterations <= 5`}
            explanation="Cada herramienta debe representar una operación acotada con validación estricta de entrada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={["Diseña la descripción de una tool para consultar existencias sin exponer el catálogo entero."]}
            solutionCode={`// consultar_stock_sku(sku: string): devuelve unidades disponibles e ingreso estimado únicamente para ese SKU exacto.`}
            language="javascript"
            solutionExplanation="Una descripción clara reduce drásticamente llamadas erróneas del modelo."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-11" accentColor="indigo" objective="Configuras agentes n8n con tools tipadas y bucles acotados." />

          {/* CAP 12 */}
          <h2 id="aprobacion-humana" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 12. Human-in-the-Loop: pausar flujos para aprobación antes de actuar
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un agente redacta una respuesta sensible, aprueba un reembolso o agenda cambios en sistemas productivos, el patrón <strong>Human-in-the-Loop</strong> congela la ejecución enviando una ficha resumida al responsable hasta recibir clic de confirmación.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Nivel de riesgo</th>
                  <th className="px-4 py-3 font-bold">Ejemplos</th>
                  <th className="px-4 py-3 font-bold">Política de supervisión</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Bajo (solo lectura / etiqueta)</td>
                  <td className="px-4 py-3 text-slate-700">Resumir reunión, clasificar ticket, guardar borrador</td>
                  <td className="px-4 py-3 text-slate-600">Autónomo con log posterior</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Medio (comunicación externa)</td>
                  <td className="px-4 py-3 text-slate-700">Responder correo a cliente, publicar nota pública</td>
                  <td className="px-4 py-3 text-slate-600">Borrador preparado + clic humano de envío</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Alto (dinero / permisos)</td>
                  <td className="px-4 py-3 text-slate-700">Reembolsos, borrar usuarios, desplegar cambios</td>
                  <td className="px-4 py-3 text-slate-600">Wait Node obligatorio + verificación de rol</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Enlace de reanudación en n8n usando el nodo Wait (On Webhook Call)
const resumeApproveUrl = \`\${$execution.resumeUrl}?decision=approved\`;
const resumeRejectUrl = \`\${$execution.resumeUrl}?decision=rejected\`;
console.log({ resumeApproveUrl, resumeRejectUrl });`}
            language="javascript"
            title="hitl_resume_urls.js"
          />
          <MistakeCard
            title="Dejar ejecuciones pausadas indefinidamente sin expiración (timeout)"
            language="text"
            wrongCode={`Wait Node sin máximo de espera para solicitudes olvidadas hace 4 meses`}
            errorText="Acumulas contexto antiguo y puedes aprobar acciones obsoletas mucho después."
            fixedCode={`// Configura timeout de 24-48h en el Wait Node con ruta de cancelación limpia`}
            explanation="Toda aprobación pendiente debe caducar de manera segura."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={["Un agente propone devolver 180 EUR a un usuario molesto. ¿Qué ruta exacta deberías implementar entre propuesta y pago?"]}
            solutionCode={`// 1) Agente genera JSON con motivo y monto -> 2) Mensaje Slack al supervisor con $execution.resumeUrl -> 3) Si decision=approved recién ejecuta refund API.`}
            language="javascript"
            solutionExplanation="Separar propuesta de ejecución financiera elimina riesgos irreversibles."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-12" accentColor="indigo" objective="Diseñas pausas humanas seguras para decisiones con impacto real." />

          {/* CAP 13 */}
          <h2 id="costos-observabilidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600 shrink-0" /> 13. Control de costos, límites de tasa y observabilidad de ejecuciones
          </h2>
          <p>
            <strong>Introducción:</strong> Lo que no mides termina convirtiéndose en facturas inesperadas o silencios incómodos. Registra cuántas veces falla cada flujo, cuánto tarda cada llamada LLM y cuánto gastas por canal cada semana.
          </p>
          <CodeBlock
            code={`// Política de enrutamiento económico: clasifica barato y escala solo casos dudosos
function elegirModelo(longitudTexto, confianzaPrevia) {
  if (longitudTexto < 1200 && confianzaPrevia >= 0.8) return 'gemini-2.5-flash';
  return 'modelo-razonador-principal';
}`}
            language="javascript"
            title="model_routing_costos.js"
          />
          <MistakeCard
            title="Conservar datos completos de ejecuciones exitosas indefinidamente en PostgreSQL"
            language="bash"
            wrongCode={`EXECUTIONS_DATA_PRUNE=false # Base de datos creciendo gigabytes cada mes`}
            errorText="El disco del VPS se llena y detiene todas las automatizaciones."
            fixedCode={`# Activa EXECUTIONS_DATA_PRUNE=true y conserva solo 7 días de éxitos + 30 días de errores`}
            explanation="Guardar trazas indefinidas aporta poco valor y degrada el rendimiento de la base."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={["¿Qué datos mínimos debería enviar tu Error Workflow a Slack cuando falla un flujo nocturno?"]}
            solutionCode={`// Nombre del workflow, execution ID con enlace directo, nombre del nodo fallido, mensaje de error y extracto sin PII.`}
            language="javascript"
            solutionExplanation="Un mensaje de alerta accionable ahorra 15 minutos de búsqueda en logs."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-13" accentColor="indigo" objective="Mides costos por flujo y evitas saturación de almacenamiento." />

          {/* CAP 14 */}
          <h2 id="versionado-workflows" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600 shrink-0" /> 14. Versionado de workflows en Git, entornos dev/prod y respaldo
          </h2>
          <p>
            <strong>Introducción:</strong> Editar directamente flujos activos que atienden clientes reales es arriesgado. Exportar tus workflows en formato JSON, guardarlos en Git y probar primero con URLs de staging evita interrupciones de servicio.
          </p>
          <CodeBlock
            code={`# Exportar todos los workflows de n8n para respaldo diario en repositorio privado
npx n8n export:workflow --all --separate --output=./backups/workflows/`}
            language="bash"
            title="export_workflows_git.sh"
          />
          <MistakeCard
            title="Probar nodos que envían emails masivos apuntando directamente a la lista de producción"
            language="javascript"
            wrongCode={`const destinatarios = await obtenerTodosLosClientesReales();`}
            errorText="Una ejecución de prueba envía borradores incompletos a cientos de usuarios."
            fixedCode={`// Usa variables de entorno WORKFLOW_ENV: en 'dev' redirige todo correo al email de QA`}
            explanation="Aislar destinos externos en staging protege la reputación de tu marca."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={["Además de exportar los archivos JSON de workflows, ¿qué otro elemento indispensable debes respaldar para poder restaurar n8n en otro servidor?"]}
            solutionCode={`// La variable N8N_ENCRYPTION_KEY (sin ella las credenciales exportadas no se pueden descifrar).`}
            language="javascript"
            solutionExplanation="Prueba siempre tu restauración en un contenedor limpio al menos una vez."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Agentes y Supervisión"
            question="¿Qué mecanismo de n8n permite pausar un flujo propuesto por un agente IA hasta que un humano haga clic en Aprobar desde Slack?"
            options={[
              "Un nodo Wait configurado en modo Webhook entregando el enlace $execution.resumeUrl",
              "Aumentar la temperatura del modelo a 1.9",
              "Ejecutar un bucle while(true) durante 4 horas en un nodo Code",
              "Cambiar el trigger de Cron a Polling cada segundo"
            ]}
            correctIndex={0}
            explanation="El nodo Wait con $execution.resumeUrl hiberna el flujo sin consumir CPU y retoma exactamente donde se quedó."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-14" accentColor="indigo" objective="Versionas tus workflows en Git y aíslas staging de producción." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Operación Sostenible y Proyectos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 blueprints prácticos para llevar todo a casos reales.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="arquitectura-sostenible" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-indigo-600 shrink-0" /> 15. Arquitectura operativa sostenible y mantenimiento continuo
          </h2>
          <p>
            <strong>Introducción:</strong> El mejor catálogo de automatizaciones es aquel que cualquier miembro del equipo entiende en cinco minutos: divide flujos enormes en <strong>sub-workflows reutilizables</strong> (uno que valida cliente, otro que notifica errores), documenta notas adhesivas dentro del lienzo y revisa mensualmente conectores inactivos.
          </p>
          <CodeBlock
            code={`// Checklist antes de activar cualquier automatización en producción:
// [x] Trigger autenticado (HMAC o Bearer) + normalización JSON inicial
// [x] Idempotencia por event_id + límites en bucles y timeouts HTTP
// [x] Error Workflow conectado + pausa humana para acciones irreversibles`}
            language="javascript"
            title="checklist_produccion.js"
          />
          <MistakeCard
            title="Crear un único workflow monolítico de 65 nodos imposibles de depurar"
            language="text"
            wrongCode={`Todo en un lienzo gigante: webhook + pagos + emails + IA + Slack + CRM`}
            errorText="Un ajuste pequeño rompe tres procesos distintos sin saber qué falló."
            fixedCode={`// Divide en flujos modulares pequeños enlazados con Execute Workflow`}
            explanation="Los módulos breves son reutilizables, fáciles de probar y más baratos de mantener."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={["Identifica 3 procesos repetitivos de tu semana actual que cumplen con 'alta frecuencia + reglas claras'."]}
            solutionCode={`// Ejemplos: (1) clasificar facturas PDF de correo al drive por mes, (2) resumir notas de reunión en tareas, (3) alertar leads prioritarios en Slack.`}
            language="javascript"
            solutionExplanation="Empieza siempre automatizando flujos internos repetitivos antes de exponer procesos críticos hacia clientes."
          />

          <QuickCheckQuiz
            title="Comprobación Final — Arquitectura de Automatización"
            question="¿Cuál es la mejor estrategia para mantener manejable una automatización que combina pagos, CRM, alertas y reportes?"
            options={[
              "Dividirla en sub-workflows modulares con responsabilidades claras y un Error Workflow compartido",
              "Colocar los 80 nodos dentro de un único flujo para evitar crear carpetas",
              "Eliminar todas las validaciones de entrada para acelerar la ejecución",
              "Dejar que un agente IA decida sin esquema JSON cuándo cobrar a clientes"
            ]}
            correctIndex={0}
            explanation="La modularidad y el manejo centralizado de errores mantienen la plataforma legible y segura."
          />
          <ChapterCompleteButton guideSlug="automatizacion-n8n-agentes" chapterId="aut-15" accentColor="indigo" objective="Diseñas sistemas modulares, observables y mantenibles a largo plazo." />

          {/* SECCIÓN 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-8 border-b-2 border-indigo-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-indigo-600 shrink-0" /> 6 Flujos Aplicados Listos para Implementar
          </h2>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">1. Enrutador inteligente de leads con validación de correo</h3>
            <CodeBlock
              code={`const lead = { nombre: $json.name?.trim(), email: $json.email?.toLowerCase(), empresaTamano: Number($json.seats || 1) };
const prioridad = lead.empresaTamano >= 20 ? 'alta' : 'estandar';
return [{ json: { ...lead, prioridad } }];`}
              language="javascript"
              title="proyecto_1_clasificar_leads.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">2. Triaje de tickets de soporte con salida JSON tipada</h3>
            <CodeBlock
              code={`const promptClasificador = \`Clasifica este mensaje en JSON estricto {"area":"soporte|facturacion|ventas","urgencia":"alta|normal","resumen":"max 15 palabras"}. Mensaje: \${$json.body}\`;
return [{ json: { promptClasificador } }];`}
              language="javascript"
              title="proyecto_2_triaje_soporte.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">3. Alerta centralizada de errores (Error Workflow)</h3>
            <CodeBlock
              code={`const err = $input.first().json;
return [{
  json: {
    textoSlack: \`[ALERTA] Flujo: \${err.workflow?.name} | Nodo: \${err.execution?.lastNodeExecuted} | Error: \${err.execution?.error?.message}\`
  }
}];`}
              language="javascript"
              title="proyecto_3_error_workflow.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">4. Extractor de facturas hacia hoja contable mensual</h3>
            <CodeBlock
              code={`const fecha = new Date($json.issuedAt);
const carpetaMes = \`\${fecha.getUTCFullYear()}-\${String(fecha.getUTCMonth() + 1).padStart(2, '0')}\`;
return [{ json: { proveedor: $json.vendor, importe: Number($json.total), carpetaMes } }];`}
              language="javascript"
              title="proyecto_4_clasificar_facturas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">5. Bot de resumen matinal de métricas con límite de tokens</h3>
            <CodeBlock
              code={`const metricas = { ventasAyer: 18, ingresosEur: 940, ticketsAbiertos: 4 };
const resumenPrompt = \`Resume en 3 viñetas ejecutivas estas métricas del día: \${JSON.stringify(metricas)}\`;
return [{ json: { resumenPrompt, maxTokens: 200 } }];`}
              language="javascript"
              title="proyecto_5_resumen_diario.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">6. Flujo de aprobación humana para respuestas delicadas</h3>
            <CodeBlock
              code={`const borrador = $json.respuestaPropuesta;
return [{
  json: {
    mensajeSupervisor: \`Borrador listo:\\n\${borrador}\\nAprobar: \${$execution.resumeUrl}?ok=1\`
  }
}];`}
              language="javascript"
              title="proyecto_6_aprobacion_humana.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> Glosario de Automatización y Agentes IA (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600 shrink-0" /> Preguntas Frecuentes sobre Automatización y n8n
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-indigo-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://docs.n8n.io/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Documentación Oficial de n8n — Nodos, Webhooks y AI Agents <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://developer.mozilla.org/es/docs/Web/API/Fetch_API" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">MDN Web Docs — Peticiones HTTP y APIs modernas <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.anthropic.com/research/building-effective-agents" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Guía práctica sobre flujos deterministas frente a agentes autónomos <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Inspeccionando payloads de webhooks y respuestas JSON de APIs?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026-12-07" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="automatizacion-n8n-agentes" />

          <div className="bg-indigo-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Lleva tus Flujos e IA al Siguiente Nivel
              </h2>
              <p className="text-indigo-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Complementa este curso diseñando prompts estructurados con LLMs o leyendo nuestro análisis editorial sobre qué tareas delegar hoy a agentes sin perder criterio humano.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/ia-generativa-llm" className="no-underline bg-white text-indigo-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-lg flex items-center gap-2">
                  IA Generativa y LLMs <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/articulos/agentes-ia-trabajo-diario-2026-automatizacion-control-humano" className="no-underline bg-indigo-700 text-white border border-indigo-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-800 transition-all shadow-lg flex items-center gap-2">
                  Artículo: Agentes IA en 2026 <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
