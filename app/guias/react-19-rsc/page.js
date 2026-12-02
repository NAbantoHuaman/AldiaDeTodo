import Link from 'next/link';
import Image from 'next/image';
import {
  Atom, ChevronLeft, BookOpen, Code, Layers, Cpu, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, RefreshCw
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
  title: "React desde Cero: Guía Completa para Crear Aplicaciones Web Modernas (2026)",
  description: "Aprende React desde cero paso a paso en 15 capítulos: Vite/Next.js, JSX, componentes, props, listas con key, useState, formularios, useEffect, fetch, Custom Hooks, Server Components y 6 proyectos reales.",
  openGraph: {
    title: "React desde Cero: Guía Completa para Crear Aplicaciones Web Modernas (2026)",
    description: "Curso progresivo de React en 4 niveles con ejercicios resueltos, errores comunes, glosario técnico y 6 proyectos completos.",
    url: "https://aldiadetodo.com/guias/react-19-rsc",
    type: "article",
    images: [{ url: '/images/guias/react.png' }]
  },
  alternates: { canonical: '/guias/react-19-rsc' },
};

const chapters = [
  { id: "01", label: "¿Qué es React y cómo piensa en componentes?", href: "#que-es-react" },
  { id: "02", label: "Crear tu primer proyecto React (Vite y Next.js)", href: "#crear-proyecto-react" },
  { id: "03", label: "JSX paso a paso: expresiones {}, className y fragmentos", href: "#jsx-reglas" },
  { id: "04", label: "Componentes reutilizables, props y children", href: "#componentes-props" },
  { id: "05", label: "Renderizado condicional y listas con .map() y key", href: "#renderizado-listas" },
  { id: "06", label: "Manejo de eventos de clic, input y submit", href: "#eventos-react" },
  { id: "07", label: "Estado interactivo con useState e inmutabilidad", href: "#usestate" },
  { id: "08", label: "Formularios controlados y validación limpia", href: "#formularios-controlados" },
  { id: "09", label: "useEffect sin bucles infinitos y limpieza", href: "#useeffect" },
  { id: "10", label: "Levantar el estado y comunicar componentes", href: "#levantar-estado" },
  { id: "11", label: "Cargar datos de APIs (loading, error, data)", href: "#fetch-datos-react" },
  { id: "12", label: "Estado compartido con useContext y Zustand", href: "#context-estado" },
  { id: "13", label: "Custom Hooks reutilizables (useLocalStorage, useDebounce)", href: "#custom-hooks" },
  { id: "14", label: "Rutas, useRef, useMemo y errores de hidratación", href: "#rutas-rendimiento" },
  { id: "15", label: "React moderno: Server Components, Server Actions y ecosistema", href: "#ecosistema-react" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos de React",
    subtitle: "Modelo mental de componentes, entorno, JSX, props y listas",
    chapters: [
      { id: "re-01", num: "01", label: "¿Qué es React y componentes?", href: "#que-es-react" },
      { id: "re-02", num: "02", label: "Crear app con Vite / Next.js", href: "#crear-proyecto-react" },
      { id: "re-03", num: "03", label: "JSX paso a paso", href: "#jsx-reglas" },
      { id: "re-04", num: "04", label: "Props y children", href: "#componentes-props" },
      { id: "re-05", num: "05", label: "Listas .map() y key", href: "#renderizado-listas" },
    ],
  },
  {
    levelNumber: 2,
    title: "Interactividad y Estado",
    subtitle: "Eventos, useState, formularios, useEffect y flujo de datos",
    chapters: [
      { id: "re-06", num: "06", label: "Eventos onClick y onChange", href: "#eventos-react" },
      { id: "re-07", num: "07", label: "useState e inmutabilidad", href: "#usestate" },
      { id: "re-08", num: "08", label: "Formularios controlados", href: "#formularios-controlados" },
      { id: "re-09", num: "09", label: "useEffect sin errores", href: "#useeffect" },
      { id: "re-10", num: "10", label: "Levantar el estado", href: "#levantar-estado" },
    ],
  },
  {
    levelNumber: 3,
    title: "Arquitectura Intermedia",
    subtitle: "Consumo de APIs, Context, Custom Hooks y rendimiento",
    chapters: [
      { id: "re-11", num: "11", label: "APIs: loading, error, data", href: "#fetch-datos-react" },
      { id: "re-12", num: "12", label: "useContext y estado global", href: "#context-estado" },
      { id: "re-13", num: "13", label: "Custom Hooks propios", href: "#custom-hooks" },
      { id: "re-14", num: "14", label: "Rutas, useRef e hidratación", href: "#rutas-rendimiento" },
    ],
  },
  {
    levelNumber: 4,
    title: "React Moderno y Ecosistema",
    subtitle: "Server Components, Server Actions, Tailwind y herramientas",
    chapters: [
      { id: "re-15", num: "15", label: "Ecosistema React moderno", href: "#ecosistema-react" },
    ],
  },
];

const glossaryTerms = [
  { term: "Componente", definition: "Función JavaScript cuyo nombre empieza en mayúscula y retorna interfaz JSX reutilizable.", example: "function Boton() { return <button>Enviar</button>; }" },
  { term: "JSX", definition: "Extensión de sintaxis que permite escribir etiquetas visuales similares a HTML directamente dentro de JavaScript.", example: "<h1>Hola {usuario}</h1>" },
  { term: "Fragment (<></>)", definition: "Envoltorio invisible para retornar varios elementos hermanos en JSX sin ensuciar el HTML con <div> extra.", example: "<><Header /><Main /></>" },
  { term: "Props", definition: "Datos de solo lectura enviados de un componente padre hacia un componente hijo como atributos.", example: "<Tarjeta titulo='Curso' precio={20} />" },
  { term: "children", definition: "Prop especial que representa el contenido anidado entre la etiqueta de apertura y cierre de un componente.", example: "<Caja><p>Contenido</p></Caja>" },
  { term: "Prop key", definition: "Identificador único y estable (como item.id) obligatorio en listas .map() para que React actualice filas correctamente.", example: "items.map(i => <li key={i.id}>{i.nombre}</li>)" },
  { term: "Estado (State)", definition: "Memoria privada y dinámica de un componente; cuando cambia mediante su setter, React vuelve a renderizar la interfaz.", example: "const [count, setCount] = useState(0);" },
  { term: "Re-render", definition: "Proceso automático por el cual React vuelve a calcular el JSX tras actualizar un estado o recibir nuevas props.", example: "setCount(c => c + 1);" },
  { term: "Inmutabilidad", definition: "Regla clave de React: nunca modifiques arrays u objetos del estado directamente (.push); pasa una copia nueva ([...arr]).", example: "setLista([...lista, nuevo]);" },
  { term: "Componente Controlado", definition: "Input de formulario cuyo value está atado al estado React y se actualiza con onChange.", example: "<input value={txt} onChange={e => setTxt(e.target.value)} />" },
  { term: "useEffect", definition: "Hook para sincronizar un componente con sistemas externos (fetch, temporizadores, eventos globales) tras renderizar.", example: "useEffect(() => { ... }, [id]);" },
  { term: "Array de Dependencias", definition: "Segundo argumento de useEffect ([a, b]) que decide cuándo volver a ejecutarse ([] = solo al montar).", example: "useEffect(() => cargar(), []);" },
  { term: "useRef", definition: "Referencia mutable persistente entre renders útil para acceder directo a un <input> (.focus()) o guardar un ID.", example: "const inputRef = useRef(null);" },
  { term: "useContext", definition: "Mecanismo para leer datos compartidos (tema, sesión, idioma) sin pasar props manualmente por cinco niveles.", example: "const { tema } = useContext(TemaContext);" },
  { term: "Custom Hook", definition: "Función cuyo nombre inicia con 'use' que encapsula hooks de React reutilizables entre distintos componentes.", example: "function useLocalStorage(key, init) { ... }" },
  { term: "Server Component (RSC)", definition: "Componente moderno (por defecto en Next.js App Router) que se ejecuta solo en el servidor y envía HTML ligero al cliente.", example: "export default async function Page() { ... }" },
  { term: "'use client'", definition: "Directiva al inicio de un archivo en Next.js cuando ese componente usa hooks interactivos (useState, onClick).", example: '"use client";' },
  { term: "Hydration Mismatch", definition: "Error de sincronía cuando el HTML inicial renderizado en servidor no coincide con el primer render en navegador (ej. usar Math.random()).", example: "Mover lectura de localStorage a useEffect()" }
];

const faqs = [
  {
    q: "¿Qué necesito saber de JavaScript antes de empezar React?",
    a: "Con dominar variables const/let, funciones flecha, desestructuración de objetos, operador spread (...), .map(), .filter() y async/await ya puedes aprender React con total fluidez."
  },
  {
    q: "¿Conviene empezar creando proyectos con Vite o con Next.js?",
    a: "Si estás aprendiendo fundamentos de React (Capítulos 1 al 13), Vite es súper rápido, simple y sin conceptos de servidor que confundan al principio. Cuando ya domines estado, hooks y APIs o quieras SEO y backend integrado, da el salto a Next.js."
  },
  {
    q: "¿Por qué en JSX escribo className en lugar de class y htmlFor en lugar de for?",
    a: "Porque JSX en el fondo se compila a JavaScript, y en JavaScript 'class' y 'for' son palabras reservadas para clases y bucles. Por eso React usa className y htmlFor."
  },
  {
    q: "¿Por qué nunca debo usar el índice (index) como key en una lista editable?",
    a: "Si agregas, ordenas o borras elementos en medio de una lista usando el índice (0, 1, 2) como key, React reutiliza el estado o los inputs equivocados en otra fila. Usa siempre un id estable único de cada elemento."
  },
  {
    q: "¿Cuándo necesito una librería externa como Zustand o TanStack Query?",
    a: "Para formularios locales y un puñado de pantallas, useState + props + useContext bastan perfectamente. Agrega Zustand cuando tengas estado global complejo en muchas rutas, y TanStack Query para caché avanzada de peticiones API."
  },
  {
    q: "¿Por qué mi useEffect se ejecuta en bucle infinito?",
    a: "Casi siempre ocurre por dos motivos: olvidaste pasar el array de dependencias [] como segundo argumento, o actualizas un estado dentro del useEffect que a su vez forma parte de sus propias dependencias."
  },
  {
    q: "¿Qué cambia realmente con React 19 y Server Components?",
    a: "Las bases de componentes, props, useState y useEffect siguen siendo el pan de cada día. La novedad en frameworks como Next.js es poder leer bases de datos directo en Server Components sin mandar todo ese JavaScript al navegador, marcando 'use client' únicamente en widgets interactivos."
  },
  {
    q: "¿Puedo usar React con TypeScript desde el principio?",
    a: "Sí, hoy Vite y Next.js ofrecen plantillas listas con TypeScript. Si ya vienes de JavaScript, en esta guía el código JSX te servirá tanto en .jsx como añadiendo tipos de props en .tsx."
  }
];

export default function GuiaReactCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'React desde Cero: Guía Completa para Crear Aplicaciones Web Modernas (2026)',
    description: 'Guía práctica de React en 15 capítulos y 4 niveles: JSX, componentes, props, useState, useEffect, fetch, Custom Hooks, RSC y 6 proyectos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/react-19-rsc',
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
            <div className="w-20 h-20 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-indigo-200 rotate-3 border-4 border-white">
              <Atom className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            React desde Cero: <span className="text-indigo-600">Componentes, Estado y Apps Modernas</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Pasa de HTML/JS estático a construir aplicaciones web interactivas paso a paso: 15 capítulos en 4 niveles desde JSX y useState hasta APIs, Custom Hooks, Server Components y 6 proyectos completos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-indigo-600" /> 15 capítulos progresivos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-indigo-600" /> Vite + React + RSC</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-indigo-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-indigo-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="React desde Cero: Componentes y Apps Web" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/react.png" alt="Guía completa de React desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-indigo-500 pl-6 bg-indigo-50/70 py-6 rounded-r-3xl pr-6">
            En lugar de buscar botones con document.querySelector y actualizar manualmente cinco textos cada vez que algo cambia, en React describes cómo debe verse la interfaz según tus datos, y React actualiza la pantalla por ti.
          </p>

          <GuideProgressIndex guideSlug="react-19-rsc" levels={levels} accentColor="indigo" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de React</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: filosofía de componentes, crear proyecto, JSX, props y listas.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-react" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Atom className="w-8 h-8 text-indigo-600 shrink-0" /> 1. ¿Qué es React y cómo piensa en componentes?
          </h2>
          <p>
            <strong>Introducción:</strong> Piensa en piezas de LEGO: una página web moderna no se construye como un bloque monolítico de mil líneas, sino ensamblando piezas independientes (<code>Navbar</code>, <code>TarjetaProducto</code>, <code>BotonPago</code>) llamadas <strong>componentes</strong>.
          </p>
          <CodeBlock
            code={`// Un componente es simplemente una función JS que devuelve interfaz JSX:
function Saludo({ nombre }) {
  return (
    <div className="tarjeta">
      <h2>¡Hola, {nombre}!</h2>
      <p>Bienvenido a tu primera app en React.</p>
    </div>
  );
}`}
            language="javascript"
            title="Saludo.jsx"
          />
          <CodeBlock
            code={`// Composición: reutilizas la misma pieza con distintos datos
export default function App() {
  return (
    <main>
      <Saludo nombre="Lucía" />
      <Saludo nombre="Carlos" />
    </main>
  );
}`}
            language="javascript"
            title="App.jsx"
          />

          <MistakeCard
            title="Escribir el nombre de un componente con minúscula inicial"
            language="javascript"
            wrongCode={`function tarjeta() { return <p>Hola</p>; }
// React cree que <tarjeta /> es una etiqueta HTML desconocida, no tu función`}
            errorText="El componente no se renderiza o lanza advertencia de etiqueta HTML desconocida."
            fixedCode={`function Tarjeta() { return <p>Hola</p>; }
// PascalCase obligatorio: <Tarjeta />`}
            explanation="React distingue componentes propios de etiquetas HTML nativas (div, p, span) únicamente mirando si la primera letra es mayúscula."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Observa una tienda online cualquiera y divide su portada en al menos 4 nombres de componentes (ej. Header, Buscador, TarjetaProducto, Footer).",
              "Escribe la función básica de un componente PiePagina que devuelva un <footer> con tu marca."
            ]}
            solutionCode={`function PiePagina() {
  return <footer>© 2026 Mi Portal Web</footer>;
}`}
            language="javascript"
            solutionExplanation="Identificar componentes visuales antes de picar código vuelve tu proyecto modular desde el inicio."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-01" accentColor="indigo" objective="Entiendes el enfoque declarativo basado en componentes reutilizables en PascalCase." />

          {/* CAP 2 */}
          <h2 id="crear-proyecto-react" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 2. Crear tu primer proyecto React (Vite y Next.js)
          </h2>
          <p>
            <strong>Introducción:</strong> Con Node.js instalado puedes generar una aplicación React lista para editar en menos de 20 segundos.
          </p>
          <CodeBlock
            code={`# Opción 1 (ideal para aprender React puro rápido): Vite
npm create vite@latest mi-app-react -- --template react
cd mi-app-react
npm install
npm run dev`}
            language="bash"
            title="Crear app React con Vite"
            output="VITE ready in 320 ms -> Local: http://localhost:5173/"
          />
          <CodeBlock
            code={`# Opción 2 (para aplicaciones completas con rutas, SEO y backend): Next.js
npx create-next-app@latest mi-portal`}
            language="bash"
            title="Crear app full-stack con Next.js"
          />

          <MistakeCard
            title="Abrir index.html directo con doble clic (file://) en vez de usar npm run dev"
            language="bash"
            wrongCode={`// Arrastrar index.html de Vite al navegador muestra pantalla en blanco`}
            errorText="CORS / Módulos ES bloqueados y JSX sin compilar."
            fixedCode={`npm run dev  // Abre siempre http://localhost:5173 en el navegador`}
            explanation="Vite y Next.js transforman tu código JSX al vuelo mediante el servidor de desarrollo local."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Crea un proyecto React con Vite usando npm create vite@latest.",
              "Inicia el servidor con npm run dev y modifica el archivo src/App.jsx viendo cómo cambia el navegador al guardar."
            ]}
            solutionCode={`# En terminal:
npm create vite@latest practica-react -- --template react
cd practica-react && npm install && npm run dev`}
            language="bash"
            solutionExplanation="Hot Module Replacement (HMR) actualiza tus cambios en milisegundos sin perder el estado en pantalla."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-02" accentColor="indigo" objective="Sabes crear e iniciar un entorno React moderno en Vite o Next.js." />

          {/* CAP 3 */}
          <h2 id="jsx-reglas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600 shrink-0" /> 3. JSX paso a paso: expresiones &#123;&#125;, className y fragmentos
          </h2>
          <p>
            <strong>Introducción:</strong> JSX parece HTML, pero vive dentro de JavaScript y sigue 3 reglas sencillas que debes conocer desde el día uno.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>En HTML clásico</th>
                  <th>En JSX (React)</th>
                  <th>Por qué</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>class=&quot;caja&quot;</code></td>
                  <td><code>className=&quot;caja&quot;</code></td>
                  <td><code>class</code> es palabra reservada JS</td>
                </tr>
                <tr>
                  <td><code>for=&quot;email&quot;</code></td>
                  <td><code>htmlFor=&quot;email&quot;</code></td>
                  <td><code>for</code> es palabra reservada de bucles</td>
                </tr>
                <tr>
                  <td><code>&lt;img src=&quot;...&quot;&gt;</code></td>
                  <td><code>&lt;img src=&quot;...&quot; /&gt;</code></td>
                  <td>Toda etiqueta JSX debe cerrarse explícitamente</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`function Perfil() {
  const usuario = "Sofía";
  const nivel = 4;

  return (
    <>
      <h1 className="titulo">Perfil de {usuario}</h1>
      <p>Nivel actual: {nivel * 10} puntos</p>
      <img src="/avatar.png" alt="Avatar de Sofía" />
    </>
  );
}`}
            language="javascript"
            title="reglas_jsx.jsx"
          />
          <CodeBlock
            code={`// Estilos en línea opcionales: se pasan como objeto JS {{ propiedadCamelCase: valor }}
<div style={{ backgroundColor: "#eef2ff", padding: "12px", borderRadius: "8px" }}>
  Caja destacada
</div>`}
            language="javascript"
            title="estilos_jsx.jsx"
          />

          <MistakeCard
            title="Devolver dos etiquetas hermanas sin envolverlas en un Fragment <>...</>"
            language="javascript"
            wrongCode={`function Cabecera() {
  return (
    <h1>Título</h1>
    <p>Subtítulo</p>
  );  // Error: dos elementos raíz sin padre
}`}
            errorText="SyntaxError: Adjacent JSX elements must be wrapped in an enclosing tag."
            fixedCode={`function Cabecera() {
  return (
    <>
      <h1>Título</h1>
      <p>Subtítulo</p>
    </>
  );
}`}
            explanation="Una función JS solo puede retornar un único valor raíz; <>...</> agrupa elementos sin añadir un div extra al DOM."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Crea un componente FichaCurso que devuelva un <h2> y un <p> envueltos en <>...</>.",
              "Inserta entre llaves { } el cálculo de 12 * 10 y asigna className='card' al contenedor."
            ]}
            solutionCode={`function FichaCurso() {
  const lecciones = 12;
  return (
    <>
      <h2 className="card">Curso React</h2>
      <p>Minutos estimados: {lecciones * 10}</p>
    </>
  );
}`}
            language="javascript"
            solutionExplanation="Cualquier expresión JavaScript válida que retorne texto o número funciona dentro de { } en JSX."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-03" accentColor="indigo" objective="Dominas className, cierre de etiquetas, fragmentos <></> y expresiones dinámicas con {} en JSX." />

          {/* CAP 4 */}
          <h2 id="componentes-props" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 4. Componentes reutilizables, props y children
          </h2>
          <p>
            <strong>Introducción:</strong> Las <strong>props</strong> funcionan igual que los parámetros de una función: te permiten pasar título, precio, imagen o contenido anidado (<code>children</code>) a un mismo componente reutilizable.
          </p>
          <CodeBlock
            code={`function TarjetaProducto({ nombre, precio, oferta = false }) {
  return (
    <div className="border p-4 rounded-xl">
      <h3>{nombre}</h3>
      <p>Precio: \${precio}</p>
      {oferta && <span>¡En oferta!</span>}
    </div>
  );
}

// Uso desde el padre:
<TarjetaProducto nombre="Teclado" precio={45} oferta={true} />`}
            language="javascript"
            title="props_desestructuradas.jsx"
          />
          <CodeBlock
            code={`// Uso de la prop especial children para componentes contenedores:
function Alerta({ children }) {
  return <div className="p-4 border-l-4 border-indigo-500">{children}</div>;
}

<Alerta>
  <strong>Aviso:</strong> Guarda tus cambios antes de salir.
</Alerta>`}
            language="javascript"
            title="prop_children.jsx"
          />

          <MistakeCard
            title="Intentar modificar una prop recibida directamente dentro del hijo"
            language="javascript"
            wrongCode={`function Contador({ inicio }) {
  inicio = inicio + 1;  // Las props son de solo lectura (read-only)
  return <p>{inicio}</p>;
}`}
            errorText="Rompe el flujo unidireccional y nunca actualiza la UI al re-renderizar."
            fixedCode={`function Contador({ inicio }) {
  const [valor, setValor] = useState(inicio);
  return <p>{valor}</p>;
}`}
            explanation="Las props viajan de arriba hacia abajo sin mutarse. Si el hijo necesita cambiar ese dato, debe crear un useState propio inicializado con ella o pedir al padre que lo cambie."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Crea un componente Insignia que reciba props texto y color='azul' por defecto.",
              "Crea un contenedor Marco que envuelva cualquier contenido pasado mediante children."
            ]}
            solutionCode={`function Insignia({ texto, color = "azul" }) {
  return <span data-color={color}>{texto}</span>;
}
function Marco({ children }) {
  return <section className="marco">{children}</section>;
}`}
            language="javascript"
            solutionExplanation="Desestructurar props directamente en ({ prop1, prop2 = defecto }) es la convención más clara en React."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-04" accentColor="indigo" objective="Parametrizas componentes con props desestructuradas, valores por defecto y children." />

          {/* CAP 5 */}
          <h2 id="renderizado-listas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> 5. Renderizado condicional y listas con .map() y key
          </h2>
          <p>
            <strong>Introducción:</strong> En React casi nunca escribes elementos repetidos uno por uno: transformas arrays de datos en listas JSX usando <code>.map()</code> e identificas cada elemento con una <code>key</code> única.
          </p>
          <CodeBlock
            code={`const cursos = [
  { id: "py", titulo: "Python desde Cero", gratis: true },
  { id: "ts", titulo: "TypeScript Pro", gratis: true },
];

function ListaCursos() {
  if (cursos.length === 0) return <p>No hay cursos disponibles.</p>;

  return (
    <ul>
      {cursos.map((curso) => (
        <li key={curso.id}>
          {curso.titulo} — {curso.gratis ? "Gratis" : "Premium"}
        </li>
      ))}
    </ul>
  );
}`}
            language="javascript"
            title="renderizado_listas.jsx"
          />

          <QuickCheckQuiz
            question="¿Qué trampa común ocurre si escribes {cantidad && <Badge />} cuando cantidad vale 0?"
            options={[
              "No imprime nada",
              "Imprime literalmente el número 0 en pantalla",
              "Lanza error de sintaxis",
              "Muestra null"
            ]}
            correctIndex={1}
            explanation="En JS, 0 && JSX devuelve 0 y React SÍ dibuja el número 0 en el DOM. Usa {cantidad > 0 && <Badge />} o un ternario con null."
          />

          <MistakeCard
            title="Olvidar la prop key o usar el índice (i) cuando la lista permite borrar o reordenar"
            language="javascript"
            wrongCode={`{items.map((item, index) => (
  <li key={index}>{item.nombre}</li>  // Riesgo si eliminas elementos de en medio
))}`}
            errorText="Inputs o selecciones saltan de fila al borrar elementos."
            fixedCode={`{items.map((item) => (
  <li key={item.id}>{item.nombre}</li>
))}`}
            explanation="La key debe ser única y estable ligada al elemento (item.id), nunca a su posición temporal en el array."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Dado usuarios = [{ id: 1, nombre: 'Ana', admin: true }, { id: 2, nombre: 'Luis', admin: false }], renderiza una <ul> con .map() usando id como key.",
              "Muestra '(Admin)' solo junto a usuarios con admin === true sin imprimir false en pantalla."
            ]}
            solutionCode={`function ListaUsuarios({ usuarios }) {
  return (
    <ul>
      {usuarios.map((u) => (
        <li key={u.id}>
          {u.nombre} {u.admin ? "(Admin)" : null}
        </li>
      ))}
    </ul>
  );
}`}
            language="javascript"
            solutionExplanation="Usar ? ... : null siempre es seguro ante cualquier valor booleano o numérico."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-05" accentColor="indigo" objective="Renderizas listas dinámicas con .map() + key única y condiciones sin el bug del 0." />

          {/* NIVEL 2 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Interactividad y Estado</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: eventos, useState, formularios, useEffect y flujo padre-hijo.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="eventos-react" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600 shrink-0" /> 6. Manejo de eventos de clic, input y submit
          </h2>
          <p>
            <strong>Introducción:</strong> React conecta eventos directamente dentro del JSX en camelCase (<code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>) recibiendo un evento limpio unificado.
          </p>
          <CodeBlock
            code={`function BotonAccion({ onConfirmar }) {
  function manejarClic(e) {
    console.log("Botón pulsado:", e.currentTarget.textContent);
    onConfirmar?.();
  }

  return (
    <button type="button" onClick={manejarClic}>
      Guardar cambios
    </button>
  );
}`}
            language="javascript"
            title="eventos_jsx.jsx"
          />
          <CodeBlock
            code={`// Pasar argumentos a un manejador usando función flecha:
{["Rojo", "Verde"].map((color) => (
  <button key={color} onClick={() => console.log("Elegiste:", color)}>
    {color}
  </button>
))}`}
            language="javascript"
            title="evento_con_argumento.jsx"
          />

          <MistakeCard
            title="Invocar la función inmediatamente en onClick={miFuncion()}"
            language="javascript"
            wrongCode={`<button onClick={alert("Hola")}>Clic</button>  // Salta al instante al dibujar`}
            errorText="Ejecuta la función en cada render y no responde al clic."
            fixedCode={`<button onClick={() => alert("Hola")}>Clic</button>`}
            explanation="Pasa siempre una función (() => ... o manejarClic), jamás el resultado de ejecutarla ya."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Crea un botón con onClick que muestre en consola 'Pedido confirmado'.",
              "Añade un <form onSubmit={...}> que llame a e.preventDefault() para impedir recargar la página."
            ]}
            solutionCode={`function FormularioRapido() {
  const manejarEnvio = (e) => {
    e.preventDefault();
    console.log("Formulario procesado sin recarga");
  };
  return (
    <form onSubmit={manejarEnvio}>
      <button type="submit">Enviar</button>
    </form>
  );
}`}
            language="javascript"
            solutionExplanation="Un botón dentro de un <form> dispara onSubmit si es type='submit'; pon type='button' en botones secundarios."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-06" accentColor="indigo" objective="Conectas onClick, onChange y onSubmit pasando referencias o arrow functions correctamente." />

          {/* CAP 7 */}
          <h2 id="usestate" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <RefreshCw className="w-8 h-8 text-indigo-600 shrink-0" /> 7. Estado interactivo con useState e inmutabilidad
          </h2>
          <p>
            <strong>Introducción:</strong> Una variable normal <code>let contador = 0</code> se reinicia o no avisa a React para repintar la pantalla. El Hook <code>useState</code> crea una variable recordada por el componente más su función actualizadora.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Concepto</th>
                  <th>Props</th>
                  <th>State (<code>useState</code>)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>¿Quién lo controla?</td>
                  <td>El componente padre</td>
                  <td>El propio componente dueño</td>
                </tr>
                <tr>
                  <td>¿Se puede cambiar directo?</td>
                  <td>No (solo lectura)</td>
                  <td>Sí, llamando a su <code>set...</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`"use client";
import { useState } from "react";

export function Contador() {
  const [puntos, setPuntos] = useState(0);

  return (
    <div>
      <p>Puntos: {puntos}</p>
      <button onClick={() => setPuntos((prev) => prev + 1)}>+1 Punto</button>
      <button onClick={() => setPuntos(0)}>Reiniciar</button>
    </div>
  );
}`}
            language="javascript"
            title="contador_usestate.jsx"
          />
          <CodeBlock
            code={`// Actualizar arrays en estado SIEMPRE de forma inmutable (creando copia nueva):
const [etiquetas, setEtiquetas] = useState(["React", "JS"]);

const agregar = (nueva) => setEtiquetas((prev) => [...prev, nueva]);
const eliminar = (nombre) => setEtiquetas((prev) => prev.filter((t) => t !== nombre));`}
            language="javascript"
            title="estado_inmutable_arrays.jsx"
          />

          <QuickCheckQuiz
            question="¿Por qué falla hacer etiquetas.push('TS'); setEtiquetas(etiquetas);?"
            options={[
              "Porque push no existe en React",
              "Porque pasas la misma referencia de array en memoria y React cree que nada cambió, omitiendo el re-render",
              "Porque duplica los elementos",
              "Porque setEtiquetas solo acepta números"
            ]}
            correctIndex={1}
            explanation="React compara referencias con Object.is(). Si mutas el mismo array y se lo vuelves a pasar, React ve exactamente el mismo objeto y no actualiza el DOM."
          />

          <MistakeCard
            title="Llamar setCount(count + 1) dos veces seguidas esperando sumar 2"
            language="javascript"
            wrongCode={`// En un mismo evento, 'count' vale 0 en ambas líneas -> termina en 1
setCount(count + 1);
setCount(count + 1);`}
            errorText="El contador solo avanza de 1 en 1 en vez de sumar 2."
            fixedCode={`setCount((prev) => prev + 1);
setCount((prev) => prev + 1);  // Forma funcional usa siempre el valor más reciente`}
            explanation="Pasar una función actualizadora (prev => ...) garantiza leer siempre el último estado acumulado incluso en actualizaciones encadenadas."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Crea un botón interruptor (toggle) usando const [visible, setVisible] = useState(false) que muestre u oculte un párrafo secreto.",
              "Añade una lista de nombres en estado y un botón que agregue 'Nuevo invitado' usando [...prev, 'Nuevo invitado']."
            ]}
            solutionCode={`function PanelSecreto() {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <button onClick={() => setVisible((v) => !v)}>
        {visible ? "Ocultar" : "Mostrar"} mensaje
      </button>
      {visible && <p>Contenido visible al hacer clic.</p>}
    </div>
  );
}`}
            language="javascript"
            solutionExplanation="v => !v invierte limpiamente cualquier booleano sin depender de cierres antiguos."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-07" accentColor="indigo" objective="Manejas estado reactivo con useState, actualización funcional (prev => ...) e inmutabilidad en arrays y objetos." />

          {/* CAP 8 */}
          <h2 id="formularios-controlados" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600 shrink-0" /> 8. Formularios controlados y validación limpia
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando vinculas el <code>value</code> de un <code>&lt;input&gt;</code> a un estado React y lo actualizas en <code>onChange</code>, tienes control total para validar en tiempo real, deshabilitar botones o limpiar campos tras enviar.
          </p>
          <CodeBlock
            code={`import { useState } from "react";

function SuscripcionForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function enviar(e) {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Escribe un correo electrónico válido.");
      return;
    }
    setError("");
    console.log("Suscrito:", email);
    setEmail("");
  }

  return (
    <form onSubmit={enviar}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu@correo.com"
      />
      {error && <p className="text-red-600">{error}</p>}
      <button type="submit">Suscribirme</button>
    </form>
  );
}`}
            language="javascript"
            title="formulario_controlado.jsx"
          />

          <MistakeCard
            title="Escribir value={nombre} en un <input> sin añadir onChange"
            language="javascript"
            wrongCode={`<input value={nombre} />  // El usuario escribe y las teclas no aparecen`}
            errorText="Campo congelado y advertencia de React sobre componente read-only."
            fixedCode={`<input value={nombre} onChange={(e) => setNombre(e.target.value)} />`}
            explanation="Si controlas value con estado React, debes actualizar ese estado en onChange o usar defaultValue para inputs no controlados."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Construye un formulario con campos nombre y mensaje controlados con useState.",
              "Muestra un contador en vivo debajo del campo mensaje indicando cuántos caracteres quedan de un máximo de 140."
            ]}
            solutionCode={`function ComentarioForm() {
  const [texto, setTexto] = useState("");
  return (
    <div>
      <textarea value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={140} />
      <small>Quedan {140 - texto.length} caracteres</small>
    </div>
  );
}`}
            language="javascript"
            solutionExplanation="Los inputs controlados permiten calcular contadores y validaciones al vuelo sin código adicional."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-08" accentColor="indigo" objective="Construyes formularios controlados con validación limpia y retroalimentación instantánea." />

          {/* CAP 9 */}
          <h2 id="useeffect" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-indigo-600 shrink-0" /> 9. useEffect sin bucles infinitos y limpieza
          </h2>
          <p>
            <strong>Introducción:</strong> <code>useEffect</code> sirve para conectar tu componente con algo fuera de React (título de pestaña <code>document.title</code>, temporizadores, <code>localStorage</code> o APIs). Su secreto está en el segundo argumento: el <strong>array de dependencias</strong>.
          </p>
          <CodeBlock
            code={`import { useEffect, useState } from "react";

function TituloDinamico({ noLeidos }) {
  // Se ejecuta solo cuando cambia 'noLeidos'
  useEffect(() => {
    document.title = noLeidos > 0 ? \`(\${noLeidos}) Mensajes\` : "Bandeja al día";
  }, [noLeidos]);

  // Ejemplo con función de limpieza (cleanup) para intervalos:
  const [segundos, setSegundos] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSegundos((s) => s + 1), 1000);
    return () => clearInterval(id);  // Limpia al desmontar evitando fugas de memoria
  }, []);

  return <p>Tiempo en pantalla: {segundos}s</p>;
}`}
            language="javascript"
            title="useeffect_y_cleanup.jsx"
          />

          <QuickCheckQuiz
            question="Si pasas un array vacío [] como segundo parámetro de useEffect(() => { ... }, []), ¿cuándo corre?"
            options={[
              "En cada clic dentro del componente",
              "Únicamente una vez al montarse el componente en pantalla (y su cleanup al desmontar)",
              "Nunca se ejecuta",
              "Cada segundo"
            ]}
            correctIndex={1}
            explanation="[] indica que el efecto no depende de ninguna prop ni estado cambiante, ejecutándose solo al aparecer por primera vez."
          />

          <MistakeCard
            title="Usar useEffect para calcular valores simples que se derivan en render"
            language="javascript"
            wrongCode={`// Innecesario: provoca doble render cada vez que cambia precio o cantidad
const [total, setTotal] = useState(0);
useEffect(() => setTotal(precio * cantidad), [precio, cantidad]);`}
            errorText="Estado redundante y parpadeos innecesarios."
            fixedCode={`// Calcúlalo directo durante el render en una constante:
const total = precio * cantidad;`}
            explanation="Si un valor se obtiene directamente de props o estados actuales (como el total de un carrito o filtrar una lista), no uses useState + useEffect: usa una constante normal."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Usa useEffect para guardar automáticamente en localStorage cada cambio de una nota escrita por el usuario.",
              "Añade un listener de tecla Escape en window y devuelve la función cleanup con removeEventListener."
            ]}
            solutionCode={`useEffect(() => {
  const alPresionar = (e) => {
    if (e.key === "Escape") console.log("Cerrado con Escape");
  };
  window.addEventListener("keydown", alPresionar);
  return () => window.removeEventListener("keydown", alPresionar);
}, []);`}
            language="javascript"
            solutionExplanation="Siempre que registres addEventListener o setInterval en useEffect, limpia el recurso en el return."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-09" accentColor="indigo" objective="Controlas cuándo corre useEffect con dependencias exactas y limpias recursos sin memory leaks." />

          {/* CAP 10 */}
          <h2 id="levantar-estado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 10. Levantar el estado y comunicar componentes
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando dos componentes hermanos necesitan compartir el mismo dato (por ejemplo un buscador arriba y una lista filtrada abajo), mueves el <code>useState</code> al padre común y pasas el valor y la función de cambio como props.
          </p>
          <CodeBlock
            code={`function BarraBusqueda({ valor, alCambiar }) {
  return <input value={valor} onChange={(e) => alCambiar(e.target.value)} placeholder="Buscar..." />;
}

function PanelCatalogo() {
  const [busqueda, setBusqueda] = useState("");
  const productos = ["Monitor", "Teclado", "Ratón"];
  const filtrados = productos.filter((p) => p.toLowerCase().includes(busqueda.toLowerCase()));

  return (
    <div>
      <BarraBusqueda valor={busqueda} alCambiar={setBusqueda} />
      <ul>{filtrados.map((p) => <li key={p}>{p}</li>)}</ul>
    </div>
  );
}`}
            language="javascript"
            title="levantar_estado.jsx"
          />

          <MistakeCard
            title="Duplicar el mismo dato en estados independientes en padre e hijo"
            language="javascript"
            wrongCode={`// Si el padre cambia 'busqueda', el estado propio copiado en el hijo queda desfasado`}
            errorText="La interfaz muestra datos desincronizados."
            fixedCode={`// Una única fuente de verdad: el padre guarda el estado y el hijo solo lee props`}
            explanation="Mantener un solo dueño para cada pieza de estado evita tener que sincronizar copias."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Divide un selector de pestañas ('Resumen' / 'Reseñas') en un componente TabButtons y un componente TabContent sincronizados desde un padre."
            ]}
            solutionCode={`function TabsContenedor() {
  const [tab, setTab] = useState("resumen");
  return (
    <div>
      <button onClick={() => setTab("resumen")}>Resumen</button>
      <button onClick={() => setTab("resenas")}>Reseñas</button>
      <p>{tab === "resumen" ? "Detalles generales" : "Opiniones de clientes"}</p>
    </div>
  );
}`}
            language="javascript"
            solutionExplanation="Los botones modifican el estado del padre y la vista condicional refleja la pestaña activa al instante."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-10" accentColor="indigo" objective="Sincronizas componentes hermanos levantando el estado al ancestro común más cercano." />

          {/* NIVEL 3 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Arquitectura Intermedia</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: fetching de datos, Context, Custom Hooks propios y rendimiento/SSR.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="fetch-datos-react" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600 shrink-0" /> 11. Cargar datos de APIs (loading, error y data)
          </h2>
          <p>
            <strong>Introducción:</strong> Toda consulta remota pasa por tres momentos visuales obligatorios: cargando, error si falla la red y datos listos. Además, cancelar peticiones viejas con <code>AbortController</code> evita race conditions al navegar rápido.
          </p>
          <CodeBlock
            code={`function UsuarioPerfil({ userId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetch(\`https://jsonplaceholder.typicode.com/users/\${userId}\`, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error("Error HTTP");
        return r.json();
      })
      .then((json) => { setData(json); setError(""); })
      .catch((err) => { if (err.name !== "AbortError") setError(err.message); })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [userId]);

  if (loading) return <p>Cargando perfil...</p>;
  if (error) return <p>Error: {error}</p>;
  return <h3>{data.name}</h3>;
}`}
            language="javascript"
            title="fetch_con_estados.jsx"
          />

          <MistakeCard
            title="Convertir el callback directo de useEffect en async: useEffect(async () => ...)"
            language="javascript"
            wrongCode={`useEffect(async () => {
  const res = await fetch(url);  // Un callback async devuelve Promise en vez de cleanup
}, []);`}
            errorText="React espera que el retorno de useEffect sea undefined o función de limpieza, no una Promesa."
            fixedCode={`useEffect(() => {
  async function cargar() {
    const res = await fetch(url);
    setData(await res.json());
  }
  cargar();
}, []);`}
            explanation="Define la función async dentro del efecto e invócala enseguida."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Añade un botón 'Reintentar' cuando error sea distinto de cadena vacía para volver a lanzar la carga."
            ]}
            solutionCode={`// Basta incrementar un contador intento:
const [intento, setIntento] = useState(0);
// Incluir intento en dependencias [userId, intento] y botón:
// <button onClick={() => setIntento(i => i + 1)}>Reintentar</button>`}
            language="javascript"
            solutionExplanation="Cambiar intento en el estado re-dispara cleanly el fetch dentro del useEffect."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-11" accentColor="indigo" objective="Muestras estados claros de loading, error y data usando fetch seguro con AbortController." />

          {/* CAP 12 */}
          <h2 id="context-estado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 12. Estado compartido con useContext y Zustand
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un dato global (como tema oscuro o sesión de usuario) debe llegar al header, al sidebar y a una tarjeta profunda sin pasar props por cinco componentes intermedios (<em>prop drilling</em>), usas <code>Context</code>.
          </p>
          <CodeBlock
            code={`import { createContext, useContext, useState } from "react";

const TemaContext = createContext({ tema: "claro", alternar: () => {} });

export function TemaProvider({ children }) {
  const [tema, setTema] = useState("claro");
  const alternar = () => setTema((t) => (t === "claro" ? "oscuro" : "claro"));
  return (
    <TemaContext.Provider value={{ tema, alternar }}>
      {children}
    </TemaContext.Provider>
  );
}

export const useTema = () => useContext(TemaContext);`}
            language="javascript"
            title="context_tema.jsx"
          />
          <CodeBlock
            code={`// Alternativa ultraligera cuando el estado global crece (npm install zustand):
import { create } from "zustand";

const useCarritoStore = create((set) => ({
  totalItems: 0,
  agregar: () => set((s) => ({ totalItems: s.totalItems + 1 })),
}));`}
            language="javascript"
            title="zustand_store.js"
          />

          <MistakeCard
            title="Meter todo el estado de la app en un único Context enorme"
            language="javascript"
            wrongCode={`// Si pones búsqueda, notificaciones y datos de usuario juntos en un Context,
// escribir 1 letra en el buscador re-renderiza todos los componentes suscritos`}
            errorText="Lentitud al escribir en formularios grandes."
            fixedCode={`// Separa Contexts por responsabilidad (TemaContext, AuthContext) o usa Zustand con selectores`}
            explanation="Selectores de Zustand solo re-renderizan los componentes que leen el fragmento exacto que cambió."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Envuelve dos botones en <TemaProvider> y usa useTema() dentro de un componente hijo para mostrar el tema actual y alternarlo."
            ]}
            solutionCode={`function BotonTema() {
  const { tema, alternar } = useTema();
  return <button onClick={alternar}>Tema actual: {tema}</button>;
}`}
            language="javascript"
            solutionExplanation="Crear un helper useTema() evita tener que importar TemaContext y useContext en cada archivo."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-12" accentColor="indigo" objective="Evitas prop drilling compartiendo estado global limpio mediante useContext o Zustand." />

          {/* CAP 13 */}
          <h2 id="custom-hooks" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-indigo-600 shrink-0" /> 13. Custom Hooks reutilizables (useLocalStorage y useDebounce)
          </h2>
          <p>
            <strong>Introducción:</strong> Si repites la misma lógica de <code>useState</code> + <code>useEffect</code> en tres pantallas distintas, extráela a una función propia cuyo nombre empiece por <code>use...</code>.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Hook nativo</th>
                  <th>Para qué sirve</th>
                  <th>Cuándo evitarlo o tener cuidado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>useState</code></td>
                  <td>Guardar datos interactivos que re-renderizan UI</td>
                  <td>No guardes valores calculables desde otros estados</td>
                </tr>
                <tr>
                  <td><code>useEffect</code></td>
                  <td>Sincronizar con APIs, DOM externo o intervalos</td>
                  <td>Incluye siempre dependencias y limpieza <code>return () =&gt; ...</code></td>
                </tr>
                <tr>
                  <td><code>useRef</code></td>
                  <td>Enfocar inputs o guardar IDs sin re-renderizar</td>
                  <td>No leas ni escribas <code>.current</code> directo en JSX para mostrar texto</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`import { useState, useEffect } from "react";

export function useDebounce(valor, delayMs = 300) {
  const [debounced, setDebounced] = useState(valor);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(valor), delayMs);
    return () => clearTimeout(id);
  }, [valor, delayMs]);

  return debounced;
}`}
            language="javascript"
            title="useDebounce.js"
          />
          <CodeBlock
            code={`// Uso en cualquier componente buscador para no disparar 20 peticiones al teclear:
const [query, setQuery] = useState("");
const queryPausada = useDebounce(query, 400);
// Luego haces fetch únicamente cuando cambia queryPausada`}
            language="javascript"
            title="usar_debounce.jsx"
          />

          <QuickCheckQuiz
            question="¿Cuál regla de oro cumplen SIEMPRE los Hooks (useState, useEffect, Custom Hooks) en React?"
            options={[
              "Solo pueden llamarse en el nivel superior del componente o de otro Hook, nunca dentro de if o bucles for",
              "Deben ir al final después del return",
              "Solo funcionan en Next.js",
              "Se pueden llamar condicionalmente con if"
            ]}
            correctIndex={0}
            explanation="React recuerda el orden de tus hooks en un array interno entre renders; poner un useState dentro de un if rompería ese orden."
          />

          <MistakeCard
            title="Llamar useState o useEffect condicionalmente detrás de un return temprano"
            language="javascript"
            wrongCode={`function Ficha({ abierta }) {
  if (!abierta) return null;
  const [nota, setNota] = useState("");  // ¡Orden de hooks distinto cuando abierta cambia!
}`}
            errorText="Error: Rendered more hooks than during the previous render."
            fixedCode={`function Ficha({ abierta }) {
  const [nota, setNota] = useState("");  // Hooks siempre arriba antes de los return
  if (!abierta) return null;
}`}
            explanation="Coloca todos los hooks arriba de la función y deja los return condicionales después."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Escribe un Custom Hook useToggle(inicial = false) que retorne [valor, alternar]."
            ]}
            solutionCode={`function useToggle(inicial = false) {
  const [activo, setActivo] = useState(inicial);
  const alternar = () => setActivo((v) => !v);
  return [activo, alternar];
}`}
            language="javascript"
            solutionExplanation="Encapsular patrones cotidianos reduce ruido visual dentro de tus componentes."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-13" accentColor="indigo" objective="Encapsulas lógica compartida en Custom Hooks respetando las reglas de orden de los hooks." />

          {/* CAP 14 */}
          <h2 id="rutas-rendimiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-indigo-600 shrink-0" /> 14. Rutas, useRef, useMemo y errores de hidratación
          </h2>
          <p>
            <strong>Introducción:</strong> Conoce tres herramientas finales clave de apps reales: <code>useRef</code> para enfocar inputs sin causar re-render, <code>useMemo</code> únicamente para cálculos pesados reales, y cómo evitar errores de hidratación SSR en Next.js.
          </p>
          <CodeBlock
            code={`import { useRef, useMemo } from "react";

function BuscadorEnfocado({ lista, filtro }) {
  const inputRef = useRef(null);

  // Memoriza cálculos costosos reales hasta que cambie lista o filtro
  const resultados = useMemo(
    () => lista.filter((item) => item.toLowerCase().includes(filtro.toLowerCase())),
    [lista, filtro]
  );

  return (
    <div>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Enfocar</button>
      <p>Encontrados: {resultados.length}</p>
    </div>
  );
}`}
            language="javascript"
            title="useref_y_usememo.jsx"
          />
          <CodeBlock
            code={`// Evitar Hydration Mismatch al leer localStorage o window en SSR (Next.js):
const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);
// Lee window/localStorage solo dentro de useEffect tras montar en el cliente`}
            language="javascript"
            title="hidratacion_segura.jsx"
          />

          <MistakeCard
            title="Leer localStorage directo en el cuerpo del componente con SSR (Next.js)"
            language="javascript"
            wrongCode={`function Saludo() {
  const nombre = localStorage.getItem("user");  // En el servidor Node no existe localStorage
  return <p>{nombre}</p>;
}`}
            errorText="ReferenceError: localStorage is not defined / Hydration failed"
            fixedCode={`function Saludo() {
  const [nombre, setNombre] = useState("Invitado");
  useEffect(() => {
    setNombre(localStorage.getItem("user") ?? "Invitado");
  }, []);
  return <p>{nombre}</p>;
}`}
            explanation="El render inicial en servidor y en navegador deben producir el mismo HTML; mueve lecturas de navegador a useEffect."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Usa useRef para mover el foco al campo de búsqueda cuando el usuario pulse un botón 'Buscar ahora'."
            ]}
            solutionCode={`function BuscadorConRef() {
  const ref = useRef(null);
  return (
    <>
      <input ref={ref} placeholder="Escribe aquí..." />
      <button onClick={() => ref.current?.focus()}>Buscar ahora</button>
    </>
  );
}`}
            language="javascript"
            solutionExplanation="ref.current apunta directamente al nodo real del DOM sin causar renders adicionales."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-14" accentColor="indigo" objective="Aplicas useRef, memorización con criterio y evitas errores de hidratación en SSR." />

          {/* NIVEL 4 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">React Moderno y Ecosistema</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 proyectos reales: Server Components, Server Actions, Tailwind y herramientas.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-react" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-indigo-600 shrink-0" /> 15. React moderno: Server Components, Server Actions y ecosistema
          </h2>
          <p>
            <strong>Introducción:</strong> Con estas bases ya dominas cómo funciona React en el navegador. En frameworks modernos como <strong>Next.js</strong> o React 19, puedes combinar páginas de lectura rápida en servidor (<em>Server Components</em>) con piezas interactivas que llevan <code>&quot;use client&quot;</code> arriba (como tus formularios, contadores o tabs).
          </p>

          <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Frameworks React</h3>
              <p className="text-sm text-slate-700 mb-3">Rutas, SEO, carga rápida desde servidor y Server Actions.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Next.js App Router", "React Router", "Vite"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Estilos e Interfaz</h3>
              <p className="text-sm text-slate-700 mb-3">Diseño rápido, accesible y consistente en móvil y escritorio.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Tailwind CSS", "shadcn/ui", "Lucide Icons"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Formularios y Validación</h3>
              <p className="text-sm text-slate-700 mb-3">Formularios complejos sin dolor con mensajes claros y tipos TS.</p>
              <div className="flex flex-wrap gap-1.5">
                {["React Hook Form", "Zod", "Server Actions"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-blue-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Datos y Caché</h3>
              <p className="text-sm text-slate-700 mb-3">Sincronizar servidor, recargas optimistas y estado global.</p>
              <div className="flex flex-wrap gap-1.5">
                {["TanStack Query", "Zustand", "useOptimistic"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <CodeBlock
            code={`// Server Component en Next.js: lee base de datos directo en servidor (0 KB de JS enviado)
export default async function ListaArticulosPage() {
  const articulos = [{ slug: "guia-react", titulo: "React desde Cero" }];
  return (
    <main>
      <h1>Artículos</h1>
      {articulos.map((a) => <p key={a.slug}>{a.titulo}</p>)}
    </main>
  );
}`}
            language="javascript"
            title="server_component_ejemplo.jsx"
          />

          <MistakeCard
            title="Poner 'use client' en la página raíz entera sin necesidad"
            language="javascript"
            wrongCode={`"use client"; // Puesto en app/page.js impide leer datos en el servidor y aumenta el JS`}
            errorText="Bundle cliente grande y pérdida de ventajas SEO/RSC."
            fixedCode={`// Deja page.js en el servidor y mueve "use client" solo al botón o buscador interactivo`}
            explanation="Colocar las piezas interactivas en hojas pequeñas del árbol mantiene páginas ligeras y rápidas."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Clasifica estos dos componentes entre Servidor o 'use client': 1) Un artículo estático de blog; 2) Un formulario de búsqueda con useState y onChange."
            ]}
            solutionCode={`// 1) Artículo estático -> Server Component (sin "use client")
// 2) Buscador con useState + onChange -> Client Component ("use client")`}
            language="javascript"
            solutionExplanation="Usa Server Components por defecto para contenido y añade 'use client' solo donde haya eventos o hooks."
          />

          <ChapterCompleteButton guideSlug="react-19-rsc" chapterId="re-15" accentColor="indigo" objective="Comprendes cuándo combinar Server Components y Client Components dentro del ecosistema React." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-indigo-600 shrink-0" /> 6 Proyectos Prácticos en React
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Contador con historial de cambios</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function ContadorHistorial() {
  const [valor, setValor] = useState(0);
  const [historial, setHistorial] = useState([]);

  const cambiar = (delta) => {
    const siguiente = valor + delta;
    setValor(siguiente);
    setHistorial((h) => [siguiente, ...h].slice(0, 5));
  };

  return (
    <div>
      <h3>Valor: {valor}</h3>
      <button onClick={() => cambiar(1)}>+1</button>
      <button onClick={() => cambiar(-1)}>-1</button>
      <p>Últimos: {historial.join(", ")}</p>
    </div>
  );
}`}
              language="javascript"
              title="proyecto_1_contador.jsx"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. App de tareas con filtro y completado</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function TodoApp() {
  const [tareas, setTareas] = useState([]);
  const [texto, setTexto] = useState("");

  const agregar = (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    setTareas((prev) => [...prev, { id: Date.now(), titulo: texto.trim(), hecha: false }]);
    setTexto("");
  };

  const alternar = (id) =>
    setTareas((prev) => prev.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));

  return (
    <form onSubmit={agregar}>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      <button type="submit">Agregar</button>
      <ul>{tareas.map((t) => <li key={t.id} onClick={() => alternar(t.id)}>{t.hecha ? "✓ " : ""}{t.titulo}</li>)}</ul>
    </form>
  );
}`}
              language="javascript"
              title="proyecto_2_todo.jsx"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Buscador de usuarios con fetch y AbortController</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function BuscadorUsuarios() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch("https://jsonplaceholder.typicode.com/users", { signal: ctrl.signal })
      .then((r) => r.json())
      .then((lista) => setUsers(lista.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()))))
      .catch(() => {});
    return () => ctrl.abort();
  }, [query]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filtrar..." />
      <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>
    </div>
  );
}`}
              language="javascript"
              title="proyecto_3_buscador_api.jsx"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Carrito de compras con cálculo derivado</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function Carrito() {
  const [items, setItems] = useState([
    { id: 1, nombre: "Mouse", precio: 20, cant: 1 },
    { id: 2, nombre: "Pad", precio: 12, cant: 2 },
  ]);
  const total = items.reduce((sum, i) => sum + i.precio * i.cant, 0);

  const sumarUno = (id) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, cant: i.cant + 1 } : i)));

  return (
    <div>
      {items.map((i) => (
        <div key={i.id}>
          {i.nombre} x{i.cant} <button onClick={() => sumarUno(i.id)}>+</button>
        </div>
      ))}
      <strong>Total: \${total}</strong>
    </div>
  );
}`}
              language="javascript"
              title="proyecto_4_carrito.jsx"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Formulario de contacto validado paso a paso</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function ContactoValidado() {
  const [form, setForm] = useState({ nombre: "", email: "" });
  const [enviado, setEnviado] = useState(false);
  const valido = form.nombre.trim().length >= 2 && form.email.includes("@");

  const submit = (e) => {
    e.preventDefault();
    if (valido) setEnviado(true);
  };

  return (
    <form onSubmit={submit}>
      <input value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
      <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <button disabled={!valido}>Enviar</button>
      {enviado && <p>¡Mensaje enviado correctamente!</p>}
    </form>
  );
}`}
              language="javascript"
              title="proyecto_5_contacto.jsx"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Panel de notas con Custom Hook persistente</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function useNotasGuardadas(clave) {
  const [notas, setNotas] = useState([]);
  useEffect(() => {
    const raw = localStorage.getItem(clave);
    if (raw) setNotas(JSON.parse(raw));
  }, [clave]);

  const agregarNota = (texto) => {
    const siguientes = [...notas, { id: Date.now(), texto }];
    setNotas(siguientes);
    localStorage.setItem(clave, JSON.stringify(siguientes));
  };
  return { notas, agregarNota };
}`}
              language="javascript"
              title="proyecto_6_panel_notas.jsx"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> Glosario Técnico de React (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600 shrink-0" /> Preguntas Frecuentes sobre React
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
              <li><a href="https://es.react.dev/learn" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Aprende React — Documentación Oficial en Español <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Next.js App Router Documentation <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://vite.dev/guide/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Vite — Entorno de desarrollo moderno <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Inspeccionando payloads JSON de tus componentes fetch?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="react-19-rsc" />

          <div className="bg-indigo-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Completa tu Stack Web con JavaScript y TypeScript
              </h2>
              <p className="text-indigo-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Refuerza las bases del navegador con JavaScript desde cero o añade tipado seguro a tus componentes con TypeScript.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/javascript-es2026" className="no-underline bg-white text-indigo-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-lg flex items-center gap-2">
                  JavaScript desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/typescript-maestro" className="no-underline bg-indigo-700 text-white border border-indigo-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-800 transition-all shadow-lg flex items-center gap-2">
                  TypeScript desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
