import Link from 'next/link';
import Image from 'next/image';
import {
  Atom, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Terminal, Cpu, Search,
  HelpCircle, ArrowRight, Shield, Zap, Layers, Lock, Activity, Code
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "React 19 y Server Components (RSC): Arquitectura Moderna con Next.js (2026)",
  description: "Guía completa en 12 capítulos sobre React 19: React Compiler, Server Components, Server Actions, useOptimistic, Suspense, hook use(), hidratación y seguridad.",
  openGraph: {
    title: "React 19 y Server Components (RSC): Arquitectura Moderna con Next.js (2026)",
    description: "Domina la frontera servidor-cliente, streaming HTML, mutaciones seguras y eliminación de waterfalls en aplicaciones React 19.",
    url: "https://aldiadetodo.com/guias/react-19-rsc",
    type: "article",
    images: [{ url: '/images/guias/react.png' }]
  },
  alternates: { canonical: '/guias/react-19-rsc' },
};

export default function GuiaReact() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'React 19 y Server Components (RSC): Arquitectura Moderna con Next.js (2026)',
    description: 'Manual práctico sobre React 19, React Compiler, Server Components, Server Actions, hook use(), metadatos nativos, hidratación, PPR, estado híbrido y seguridad.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-26',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/react-19-rsc',
  };

  const chapters = [
    { id: "01", label: "React Compiler Internals", href: "#compiler" },
    { id: "02", label: "Server Components (RSC)", href: "#rsc" },
    { id: "03", label: "Server Actions & Form State", href: "#actions" },
    { id: "04", label: "useOptimistic & UX Reactiva", href: "#optimistic" },
    { id: "05", label: "Streaming & Suspense", href: "#streaming" },
    { id: "06", label: "El Hook use() en Profundidad", href: "#hook-use" },
    { id: "07", label: "Metadatos Nativos y SEO", href: "#metadata" },
    { id: "08", label: "Hidratación y Mismatches", href: "#hydration" },
    { id: "09", label: "Renderizado Híbrido y PPR", href: "#ppr" },
    { id: "10", label: "Gestión de Estado Híbrido", href: "#state" },
    { id: "11", label: "Seguridad en Fronteras", href: "#security" },
    { id: "12", label: "Evitar Waterfalls de Datos", href: "#pipelines" },
  ];

  const faqs = [
    {
      q: "¿Siguen siendo obligatorios useMemo y useCallback en React 19?",
      a: "Cuando tu proyecto habilita React Compiler y respeta las Reglas de React (componentes puros e inmutabilidad de props y estado), el compilador inserta memoización granular automáticamente durante el build. Sin embargo, entender cuándo ocurre un nuevo render sigue siendo útil al integrar librerías externas o trabajar sin compilador."
    },
    {
      q: "¿Qué es exactamente el RSC Payload?",
      a: "Es el formato compacto en streaming que genera el servidor para describir el árbol renderizado de Server Components, sus props serializadas y los marcadores donde deben montarse Client Components. En navegaciones internas permite actualizar la pantalla sin recargar la página completa."
    },
    {
      q: "¿Por qué no puedo usar useState o useEffect en un Server Component?",
      a: "Porque los Server Components se ejecutan en el servidor (o durante el build) una única vez por petición y su código ni siquiera viaja al bundle del navegador. No mantienen ciclo de vida interactivo ni acceso al DOM ni a APIs de ventana."
    },
    {
      q: "¿En qué se diferencia el hook/API use() de useContext?",
      a: "A diferencia de useContext o useState, use() puede invocarse dentro de condicionales (if) y bucles tras retornos tempranos. Además, acepta Promesas directamente para suspender el componente hasta que se resuelvan mediante el límite Suspense más cercano."
    },
    {
      q: "¿Cómo protejo una Server Action si alguien intenta llamarla directamente?",
      a: "Toda función marcada con 'use server' se expone como un endpoint HTTP POST público. Nunca confíes en parámetros enviados desde el cliente: autentica la sesión, valida el esquema con Zod y verifica permisos sobre el recurso dentro de cada Server Action."
    },
    {
      q: "¿Qué causa un error de Hydration Mismatch?",
      a: "Ocurre cuando el HTML pre-renderizado en el servidor difiere de la primera renderización en el cliente. Las causas típicas son leer Date.now(), Math.random(), window.innerWidth o localStorage durante el render inicial en lugar de hacerlo dentro de useEffect."
    },
    {
      q: "¿Es obligatorio usar Next.js para aprovechar React 19?",
      a: "Las capacidades de formulario, useActionState, useOptimistic, use(), metadatos nativos y React Compiler funcionan en cualquier configuración moderna de React 19 (incluidos Vite o React Router v7). Los Server Components requieren un bundler o framework con soporte RSC integrado."
    },
    {
      q: "¿Puedo pasar funciones o fechas Date desde un Server Component a un Client Component?",
      a: "No se pueden pasar funciones arbitrarias (salvo Server Actions) ni clases complejas porque todo debe serializarse por red. Las fechas Date sí se serializan en RSC modernos o conviene convertirlas a cadenas ISO explícitas cuando se cruza con JSON clásico."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-indigo-50 to-white py-24 border-b border-indigo-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-700 hover:text-indigo-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-indigo-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-indigo-200 rotate-6 border-4 border-white">
              <Atom className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            React 19 <span className="text-indigo-600">&amp; RSC</span>: Arquitectura Híbrida
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Cpu className="w-4 h-4 text-indigo-500" /> Guía Frontend Full-Stack (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-indigo-500" /> Edición 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="React 19 & RSC" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/react.png" alt="React 19 y Server Components" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-indigo-500 pl-8 bg-indigo-50 py-8 rounded-r-3xl pr-6">
            React 19 consolida una arquitectura donde el servidor obtiene datos cerca de la base de datos con cero JavaScript adicional en el cliente, mientras las islas interactivas manejan mutaciones, optimismo y estado local sin perder continuidad visual.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            El salto de React 18 a React 19 no consiste solo en nuevos hooks; transforma cómo se reparte el trabajo entre servidor, red y navegador. En lugar de descargar un bundle gigante, esperar a que hidrate y luego lanzar múltiples peticiones <code>fetch</code> encadenadas, un diseño híbrido bien ejecutado envía HTML progresivo mediante <code>Suspense</code>, delega validaciones y escritura en <strong>Server Actions</strong> y evita re-renders superfluos mediante el compilador estático. Esta guía cubre los 12 capítulos esenciales para diseñar aplicaciones mantenibles y seguras.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-indigo-400" /> Currículo de React 19 &amp; RSC (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-indigo-500/30">
                    <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-indigo-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="compiler" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-indigo-600" /> 1. React Compiler: Memoización Automática y Pureza
          </h2>
          <p>
            Durante años, los desarrolladores llenaban sus componentes con <code>useMemo</code>, <code>useCallback</code> y <code>React.memo</code> de forma defensiva para evitar cascadas de renders. Cuando un componente es puro (mismas props y estado producen la misma salida) y no muta objetos recibidos por props, el <strong>React Compiler</strong> analiza las dependencias en tiempo de compilación y memoiza tanto cálculos como nodos JSX automáticamente.
          </p>
          <p>
            El requisito para aprovecharlo es respetar las Reglas de React: no modificar arrays u objetos recibidos como props en su lugar, no leer ni escribir <code>ref.current</code> durante el render y mantener los efectos secundarios aislados en <code>useEffect</code> o manejadores de eventos.
          </p>

          <h2 id="rsc" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600" /> 2. React Server Components (RSC): Modelo Mental
          </h2>
          <p>
            Un Server Component es un componente asíncrono que corre exclusivamente en servidor. Puede consultar directamente una base de datos con Prisma, leer variables privadas de entorno o usar librerías pesadas de formateo de Markdown sin añadir ni un byte al JavaScript que descarga el navegador.
          </p>
          <p>
            El límite se define colocando <code>&apos;use client&apos;</code> en la parte superior del archivo que necesita interactividad (formularios controlados, escuchadores de teclado, APIs del navegador). Buena práctica clave: empuja la directiva <code>&apos;use client&apos;</code> hacia las hojas del árbol (un botón o un modal), manteniendo layouts, encabezados y contenedores como Server Components.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Aspecto</th>
                  <th>Server Component (por defecto)</th>
                  <th>Client Component (<code>&apos;use client&apos;</code>)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dónde se ejecuta</td>
                  <td>Solo en servidor / build</td>
                  <td>SSR inicial + navegador</td>
                </tr>
                <tr>
                  <td>Acceso directo a BD y secretos</td>
                  <td>Sí, seguro si no se filtra a props</td>
                  <td>No; debe llamar a API o Server Action</td>
                </tr>
                <tr>
                  <td>Hooks (<code>useState</code>, <code>useEffect</code>)</td>
                  <td>No soportados</td>
                  <td>Totalmente soportados</td>
                </tr>
                <tr>
                  <td>Impacto en el bundle JS</td>
                  <td>Cero JS de librería enviado al cliente</td>
                  <td>Se empaqueta y descarga en navegador</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="actions" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600" /> 3. Actions, Server Actions y useActionState
          </h2>
          <p>
            React 19 estandariza las transiciones asíncronas en formularios mediante el atributo <code>action</code> y el hook <code>useActionState</code>. En lugar de mantener manualmente tres estados distintos (<code>isLoading</code>, <code>error</code>, <code>data</code>) y llamar <code>e.preventDefault()</code> en cada formulario, React gestiona automáticamente el estado pendiente y encadena la respuesta del servidor.
          </p>
          <pre><code>{`'use client';
import { useActionState } from 'react';
import { guardarNota } from './actions';

const estadoInicial = { ok: false, error: null };

export function FormularioNota() {
  const [state, formAction, isPending] = useActionState(guardarNota, estadoInicial);

  return (
    <form action={formAction} className="space-y-4">
      <input name="titulo" required placeholder="Título de la nota" className="border p-2 rounded" />
      <button type="submit" disabled={isPending} className="px-4 py-2 bg-indigo-600 text-white rounded">
        {isPending ? 'Guardando...' : 'Guardar nota'}
      </button>
      {state.error && <p className="text-red-600 text-sm">{state.error}</p>}
    </form>
  );
}`}</code></pre>

          <h2 id="optimistic" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600" /> 4. useOptimistic para Respuesta Visual Inmediata
          </h2>
          <p>
            En interacciones frecuentes como marcar una tarea como completada, dar favorito o publicar un comentario, esperar 250 ms al servidor hace que la interfaz se sienta lenta. El hook <code>useOptimistic</code> proyecta el estado esperado de inmediato mientras corre la petición en segundo plano, y revierte automáticamente al valor real del servidor si la operación falla.
          </p>
          <pre><code>{`'use client';
import { useOptimistic, startTransition } from 'react';

export function BotonFavorito({ inicial, onToggle }) {
  const [estadoOpt, setOpt] = useOptimistic(inicial, (actual, nuevo) => nuevo);

  function manejarClick() {
    startTransition(async () => {
      setOpt(!estadoOpt);
      await onToggle();
    });
  }

  return (
    <button onClick={manejarClick} type="button">
      {estadoOpt ? 'Guardado en favoritos' : 'Guardar'}
    </button>
  );
}`}</code></pre>

          <h2 id="streaming" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600" /> 5. Streaming HTML y Límites de Suspense
          </h2>
          <p>
            Sin streaming, la página más lenta del backend bloquea toda la respuesta HTTP (TTFB alto). Dividiendo la vista con límites <code>{'<Suspense fallback={...}>'}</code>, el servidor envía de inmediato la estructura principal y los fragmentos rápidos, mientras resuelve en paralelo las consultas lentas (por ejemplo, métricas analíticas o recomendaciones personalizadas) y las inyecta conforme quedan listas en la misma respuesta HTTP.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Ubicación de límites:</strong> coloca cada <code>Suspense</code> alrededor del componente lento o grupo visual coherente (tarjetas de métricas, comentarios), nunca envolviendo un formulario entero innecesariamente.</li>
            <li><strong>Cero saltos visuales (CLS):</strong> diseña el componente <code>fallback</code> (skeleton) con la misma altura aproximada que el contenido final para no empujar botones cuando llega el fragmento del servidor.</li>
            <li><strong>Aislamiento de errores:</strong> acompaña cada límite <code>Suspense</code> crítico con un <code>ErrorBoundary</code> cercano para que un fallo en recomendaciones no tire la ficha completa del producto.</li>
          </ul>

          <h2 id="hook-use" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600" /> 6. El Nuevo API use() para Promesas y Context Condicional
          </h2>
          <p>
            React 19 introduce <code>use(recurso)</code> para leer tanto Promesas como Contextos. Su gran ventaja frente a los hooks clásicos es la flexibilidad: puede llamarse dentro de condicionales <code>if</code> o después de retornos tempranos. Cuando le pasas una Promesa creada en un Server Component y pasada como prop a un Client Component, el cliente suspende automáticamente hasta resolver el dato sin duplicar peticiones.
          </p>
          <pre><code>{`'use client';
import { use, Suspense } from 'react';

function ListaComentarios({ comentariosPromise }) {
  // No crea la promesa en el cliente: consume la iniciada en el servidor
  const comentarios = use(comentariosPromise);
  return <ul>{comentarios.map((c) => <li key={c.id}>{c.texto}</li>)}</ul>;
}

export function SeccionComentarios({ comentariosPromise }) {
  return (
    <Suspense fallback={<p>Cargando comentarios...</p>}>
      <ListaComentarios comentariosPromise={comentariosPromise} />
    </Suspense>
  );
}`}</code></pre>

          <h2 id="metadata" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-indigo-600" /> 7. Metadatos Nativos de Documento y SEO Técnico
          </h2>
          <p>
            Antes de React 19, cambiar el título o etiquetas meta desde componentes profundos requería librerías de terceros como <code>react-helmet</code>, propensas a problemas en SSR concurrente. Ahora React eleva de manera nativa etiquetas <code>{'<title>'}</code>, <code>{'<meta>'}</code> y <code>{'<link>'}</code> renderizadas dentro de cualquier componente hacia el <code>{'<head>'}</code> del documento, evitando duplicados y respetando precedencia en streaming.
          </p>
          <p>
            Si trabajas sobre App Router de Next.js, lo ideal es seguir usando <code>export const metadata</code> o <code>generateMetadata()</code> para rutas dinámicas de base de datos, reservando las etiquetas nativas en JSX para configuraciones independientes de framework o micro-frontends React.
          </p>

          <h2 id="hydration" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-indigo-600" /> 8. Hidratación Selectiva y Depuración de Mismatches
          </h2>
          <p>
            Con hidratación selectiva, React puede priorizar hidratar primero el componente donde el usuario hizo clic aunque otro bloque envuelto en <code>Suspense</code> todavía esté descargando código. Sin embargo, para que la hidratación funcione sin destruir el DOM existente, el primer árbol renderizado en navegador debe coincidir exactamente con el HTML generado en servidor.
          </p>
          <pre><code>{`// ❌ Mal: window o toLocaleTimeString sin zona fija difieren entre servidor y cliente
function RelojInestable() {
  return <span>{new Date().toLocaleTimeString()}</span>;
}

// ✅ Bien: render inicial determinista y actualización solo tras montar en cliente
'use client';
import { useEffect, useState } from 'react';

function RelojEstable() {
  const [horaLocal, setHoraLocal] = useState(null);
  useEffect(() => {
    setHoraLocal(new Date().toLocaleTimeString('es-ES'));
  }, []);
  return <span>{horaLocal ?? 'Cargando hora local...'}</span>;
}`}</code></pre>

          <h2 id="ppr" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600" /> 9. Renderizado Híbrido y Prerenderizado Parcial (PPR)
          </h2>
          <p>
            Históricamente las rutas web elegían entre todo estático (SSG, rápido pero rígido) o todo dinámico (SSR, personalizado pero dependiente del servidor en cada clic). Los modelos híbridos actuales permiten servir desde la CDN un cascarón estático precomputado (navegación, contenido editorial principal y layout) dejando únicamente los huecos envueltos en <code>Suspense</code> —como carrito de compra o perfil de usuario— para transmisión dinámica bajo demanda.
          </p>
          <p>
            En producción, esta separación exige disciplina con las cachés e invalidación por etiquetas: cuando un administrador actualiza el precio de un artículo o publica una nueva guía, una Server Action invoca <code>revalidateTag(&apos;catalogo&apos;)</code> o <code>revalidatePath()</code> para regenerar selectivamente el fragmento estático afectado sin reconstruir todo el sitio ni mostrar datos obsoletos al visitante.
          </p>

          <h2 id="state" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600" /> 10. Gestión de Estado Híbrido: URL, Servidor y Cliente
          </h2>
          <p>
            Uno de los errores que más complejidad innecesaria introduce es meter en un store global (Redux o Zustand) datos que pertenecen al servidor o a la barra de direcciones. Al clasificar cada dato en el lugar correcto, desaparecen la mitad de los efectos secundarios y errores de desincronización.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo de estado</th>
                  <th>Ejemplos reales</th>
                  <th>Dónde debe vivir</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Estado de navegación y filtros</td>
                  <td>Búsqueda, pestaña activa, paginación, orden</td>
                  <td>URL Search Params (<code>?q=...&amp;page=2</code>)</td>
                </tr>
                <tr>
                  <td>Estado persistido del servidor</td>
                  <td>Catálogo, pedidos, perfil de usuario</td>
                  <td>Server Components + revalidación / TanStack Query</td>
                </tr>
                <tr>
                  <td>Estado efímero de interfaz</td>
                  <td>Modal abierto, texto en borrador, foco</td>
                  <td><code>useState</code> / <code>useReducer</code> local</td>
                </tr>
                <tr>
                  <td>Estado compartido de cliente puro</td>
                  <td>Cola de reproductor, lienzo interactivo</td>
                  <td>Context acotado o Zustand</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="security" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-indigo-600" /> 11. Seguridad en Fronteras: Directivas y Validación
          </h2>
          <p>
            Las Server Actions generan endpoints accesibles por HTTP aunque tu interfaz no muestre el botón. Por tanto, confiar en controles visuales del frontend o pasar el <code>userId</code> como campo oculto del formulario es una vulnerabilidad crítica de escalada de privilegios (IDOR). Además, evita pasar objetos completos de ORM desde un Server Component hacia un Client Component porque cualquier propiedad presente —como <code>passwordHash</code> o <code>internalNotes</code>— quedará serializada en el HTML/RSC Payload del navegador.
          </p>
          <pre><code>{`'use server';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const EsquemaNota = z.object({
  titulo: z.string().trim().min(3).max(120),
});

export async function guardarNota(prevState, formData) {
  // 1. Verificar sesión en el servidor siempre (nunca leer userId del formData)
  const sesion = await obtenerSesionActual();
  if (!sesion) {
    return { ok: false, error: 'Sesión requerida para realizar esta acción.' };
  }

  // 2. Validar esquema de entrada
  const parsed = EsquemaNota.safeParse({ titulo: formData.get('titulo') });
  if (!parsed.success) {
    return { ok: false, error: 'El título debe tener entre 3 y 120 caracteres.' };
  }

  await db.nota.create({ data: { titulo: parsed.data.titulo, userId: sesion.userId } });
  revalidatePath('/notas');
  return { ok: true, error: null };
}`}</code></pre>

          <h2 id="pipelines" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-indigo-600" /> 12. Composición y Patrones para Evitar Waterfalls de Datos
          </h2>
          <p>
            Incluso en Server Components es fácil caer en cascadas secuenciales si colocas dos <code>await</code> independientes seguidos o si un componente padre espera sus datos antes de montar a un hijo que hace otra consulta sin relación. La regla práctica consiste en lanzar en paralelo todas las promesas independientes mediante <code>Promise.all</code> o iniciar las promesas lo más arriba posible del árbol para consumirlas abajo con <code>Suspense</code>.
          </p>
          <pre><code>{`// ❌ Mal: waterfall secuencial (suma la latencia de ambas consultas)
async function PanelLento({ userId }) {
  const perfil = await obtenerPerfil(userId);
  const facturas = await obtenerFacturas(userId);
  return <Vista perfil={perfil} facturas={facturas} />;
}

// ✅ Bien: ejecución paralela o streaming independiente con Suspense
async function PanelRapido({ userId }) {
  const [perfil, facturas] = await Promise.all([
    obtenerPerfil(userId),
    obtenerFacturas(userId),
  ]);
  return <Vista perfil={perfil} facturas={facturas} />;
}`}</code></pre>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600" /> Preguntas Frecuentes sobre React 19 y RSC
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-indigo-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://react.dev/blog/2024/12/05/react-19" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">React v19 Release Notes – Documentación Oficial</a></li>
              <li><a href="https://react.dev/reference/rsc/server-components" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">React Server Components Reference (react.dev)</a></li>
              <li><a href="https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Next.js Docs – Server Actions, Seguridad y Mutaciones</a></li>
              <li><a href="https://react.dev/learn/react-compiler" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">React Compiler – Guía de Adopción y Reglas de Pureza</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Inspecciona respuestas de API y payloads RSC/JSON en segundos:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="react-19-rsc" />

          <div className="bg-indigo-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Lleva este modelo mental a TypeScript y JavaScript moderno
              </h2>
              <p className="text-indigo-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Complementa React 19 con tipado contractual estricto, validación con Zod y fundamentos sólidos del navegador.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl flex items-center gap-3">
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
