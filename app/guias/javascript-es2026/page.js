import Link from 'next/link';
import Image from 'next/image';
import {
  Zap, ChevronLeft, BookOpen, AlertTriangle, Code, Layers,
  Cpu, ShieldCheck, HelpCircle, ArrowRight, Globe, Wrench, FolderGit2,
  Rocket, ExternalLink, FileCode2, Server, Sparkles
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import CodeBlock from '@/components/guias/CodeBlock';
import CodeSandbox from '@/components/guias/CodeSandbox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import MistakeCard from '@/components/guias/MistakeCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "JavaScript desde Cero: Guía Completa para Aprender a Programar Web (2026)",
  description: "Aprende JavaScript desde cero en 15 capítulos con consola interactiva en el navegador: variables, funciones, arrays, DOM, eventos, async/await, fetch API y 6 proyectos reales.",
  openGraph: {
    title: "JavaScript desde Cero: Guía Completa para Aprender a Programar Web (2026)",
    description: "Curso progresivo de JavaScript en 4 niveles con consola interactiva, ejercicios resueltos y 6 proyectos prácticos.",
    url: "https://aldiadetodo.com/guias/javascript-es2026",
    type: "article",
    images: [{ url: '/images/guias/javascript.png' }]
  },
  alternates: { canonical: '/guias/javascript-es2026' },
};

const chapters = [
  { id: "01", label: "¿Qué es JavaScript y dónde se ejecuta?", href: "#que-es-js" },
  { id: "02", label: "Consola del navegador, VS Code y Node.js", href: "#entorno-js" },
  { id: "03", label: "Variables let, const y tipos primitivos", href: "#variables-tipos-js" },
  { id: "04", label: "Operadores, === vs == y lógica booleana", href: "#operadores-js" },
  { id: "05", label: "Cadenas de texto y template literals", href: "#cadenas-template" },
  { id: "06", label: "Condicionales, switch y truthy/falsy", href: "#condicionales-js" },
  { id: "07", label: "Bucles: for, while y for...of", href: "#bucles-js" },
  { id: "08", label: "Funciones, arrow functions => y scope", href: "#funciones-js" },
  { id: "09", label: "Arrays y métodos: map, filter, reduce", href: "#arrays-metodos" },
  { id: "10", label: "Objetos, desestructuración y JSON", href: "#objetos-json" },
  { id: "11", label: "El DOM: seleccionar y cambiar HTML", href: "#dom-selectores" },
  { id: "12", label: "Eventos de clic, teclado y formularios", href: "#eventos-web" },
  { id: "13", label: "Asincronía real: Promesas, async/await y fetch", href: "#asincronia-fetch" },
  { id: "14", label: "Módulos ES, errores y localStorage", href: "#modulos-errores" },
  { id: "15", label: "Ecosistema moderno: Frontend, Backend y Event Loop", href: "#ecosistema-js" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos de JavaScript",
    subtitle: "Dónde vive, herramientas, variables, operadores y textos",
    chapters: [
      { id: "js-01", num: "01", label: "¿Qué es JS y dónde se ejecuta?", href: "#que-es-js" },
      { id: "js-02", num: "02", label: "Consola, VS Code y Node.js", href: "#entorno-js" },
      { id: "js-03", num: "03", label: "Variables let/const y tipos", href: "#variables-tipos-js" },
      { id: "js-04", num: "04", label: "Operadores y === vs ==", href: "#operadores-js" },
      { id: "js-05", num: "05", label: "Cadenas y template literals", href: "#cadenas-template" },
    ],
  },
  {
    levelNumber: 2,
    title: "Lógica y Estructuras de Datos",
    subtitle: "Control de flujo, funciones, arrays y objetos JSON",
    chapters: [
      { id: "js-06", num: "06", label: "Condicionales y truthy/falsy", href: "#condicionales-js" },
      { id: "js-07", num: "07", label: "Bucles for, while y for...of", href: "#bucles-js" },
      { id: "js-08", num: "08", label: "Funciones y arrow functions", href: "#funciones-js" },
      { id: "js-09", num: "09", label: "Arrays: map, filter y reduce", href: "#arrays-metodos" },
      { id: "js-10", num: "10", label: "Objetos, spread y JSON", href: "#objetos-json" },
    ],
  },
  {
    levelNumber: 3,
    title: "Web Interactiva y Asincronía",
    subtitle: "DOM, eventos, fetch API, módulos y almacenamiento",
    chapters: [
      { id: "js-11", num: "11", label: "El DOM y querySelector", href: "#dom-selectores" },
      { id: "js-12", num: "12", label: "Eventos e interacción real", href: "#eventos-web" },
      { id: "js-13", num: "13", label: "Promesas, async/await y fetch", href: "#asincronia-fetch" },
      { id: "js-14", num: "14", label: "Módulos ES, try/catch y storage", href: "#modulos-errores" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema Moderno",
    subtitle: "Frameworks web, servidores Node/Bun y Event Loop",
    chapters: [
      { id: "js-15", num: "15", label: "Ecosistema JS moderno", href: "#ecosistema-js" },
    ],
  },
];

const glossaryTerms = [
  { term: "ECMAScript (ES)", definition: "Especificación oficial que define las reglas y nuevas características del lenguaje JavaScript año tras año.", example: "const activo = true; // Estándar ES6+" },
  { term: "const y let", definition: "Palabras clave modernas para declarar variables: const para valores que no se reasignan y let para los que cambian.", example: "const IVA = 0.21; let total = 0;" },
  { term: "Strict Equality (===)", definition: "Operador que compara tanto el valor como el tipo de dato sin hacer conversiones automáticas engañosas.", example: "5 === '5'  // false" },
  { term: "Template Literal", definition: "Cadena de texto entre comillas invertidas (`) que permite insertar variables con ${} y saltos de línea.", example: "`Hola ${usuario}`" },
  { term: "Truthy y Falsy", definition: "Valores que JavaScript interpreta como verdadero o falso dentro de un if sin ser booleanos estrictos (ej. '', 0, null son falsy).", example: "if ('texto') console.log('Es truthy');" },
  { term: "Arrow Function (=>)", definition: "Sintaxis corta y moderna para escribir funciones anónimas o callbacks de arrays.", example: "const doble = (n) => n * 2;" },
  { term: "Callback", definition: "Función que se pasa como argumento a otra función para ejecutarse después (por ejemplo en .map o addEventListener).", example: "nums.map((x) => x + 1);" },
  { term: "Desestructuración", definition: "Forma breve de extraer propiedades de un objeto o elementos de un array en variables directas.", example: "const { nombre, edad } = usuario;" },
  { term: "Operador Spread (...)", definition: "Expande los elementos de un array o las propiedades de un objeto para copiarlos o combinarlos sin mutar el original.", example: "const copia = [...lista, 4];" },
  { term: "DOM", definition: "Document Object Model: representación en árbol de las etiquetas HTML que JavaScript puede leer y modificar en vivo.", example: "document.querySelector('h1')" },
  { term: "Evento", definition: "Señal emitida por el navegador cuando ocurre algo (clic, tecla, envío de formulario, carga de página).", example: "btn.addEventListener('click', fn)" },
  { term: "JSON", definition: "Formato de texto estándar para enviar objetos y listas entre navegador y servidor.", example: "JSON.parse('{\"ok\":true}')" },
  { term: "Promise (Promesa)", definition: "Objeto que representa un resultado futuro de una operación lenta como consultar una API o leer un archivo.", example: "fetch(url).then(r => r.json())" },
  { term: "async / await", definition: "Sintaxis limpia para esperar promesas paso a paso como si fueran código secuencial legible.", example: "const res = await fetch(url);" },
  { term: "localStorage", definition: "Almacenamiento clave-valor persistente dentro del navegador del usuario que sobrevive al recargar la página.", example: "localStorage.setItem('tema', 'oscuro');" },
  { term: "Node.js", definition: "Entorno de ejecución que permite correr JavaScript fuera del navegador para crear servidores, scripts y herramientas.", example: "node script.js" },
  { term: "npm", definition: "Gestor de paquetes oficial donde se publican millones de librerías reutilizables de JavaScript y TypeScript.", example: "npm install dayjs" },
  { term: "Event Loop", definition: "Mecanismo de JavaScript que coordina código síncrono, temporizadores y respuestas de red sin congelar la interfaz.", example: "setTimeout(() => log('Luego'), 0);" }
];

const faqs = [
  {
    q: "¿JavaScript y Java son el mismo lenguaje?",
    a: "No, son lenguajes completamente distintos. Comparten cuatro letras en el nombre por una decisión comercial de 1995. JavaScript nació para dar interactividad a páginas web y hoy funciona tanto en navegadores como en servidores con Node.js."
  },
  {
    q: "¿Necesito aprender HTML y CSS antes de empezar con JavaScript?",
    a: "Para los Capítulos 1 al 10 (lógica, variables, funciones, arrays y objetos) puedes practicar JavaScript directamente en nuestra consola interactiva o Node.js sin saber nada de diseño. Para los Capítulos 11 al 14 (DOM y eventos) solo necesitas nociones básicas de etiquetas como button, input y div."
  },
  {
    q: "¿Por qué ya no se recomienda usar var en JavaScript moderno?",
    a: "Porque var tiene alcance de función en lugar de bloque (puede filtrarse fuera de un if o bucle for) y permite redeclaraciones silenciosas que provocan errores difíciles de detectar. Hoy se usa const por defecto y let únicamente cuando la variable deba cambiar."
  },
  {
    q: "¿Por qué existe == y === en JavaScript?",
    a: "El doble igual (==) intenta convertir los tipos automáticamente antes de comparar (por eso '5' == 5 da true y '' == 0 también da true). El triple igual (===) exige coincidencia exacta de tipo y valor, evitando sorpresas. Úsalo siempre por defecto."
  },
  {
    q: "¿Tengo que memorizar todos los métodos de arrays antes de usar React?",
    a: "No. Con dominar cinco métodos —.map(), .filter(), .find(), .some() y .reduce()— junto a const, arrow functions y desestructuración tienes más del 90 % de lo que usarás cada día en React y Next.js."
  },
  {
    q: "¿Qué diferencia hay entre frontend y backend con JavaScript?",
    a: "En frontend el código se ejecuta dentro del navegador del visitante para manipular el DOM, formularios y peticiones fetch. En backend se ejecuta en tu servidor con Node.js o Bun para conectarse con bases de datos, validar usuarios y servir APIs."
  },
  {
    q: "¿Cuándo conviene pasar de JavaScript a TypeScript?",
    a: "En cuanto domines objetos, funciones, arrays y promesas en JavaScript (tras completar esta guía). TypeScript añade comprobación de tipos encima de exactamente esta misma sintaxis."
  },
  {
    q: "¿Puedo probar código JavaScript sin instalar nada en mi computadora?",
    a: "Sí: puedes usar el sandbox interactivo integrado en esta misma página, o pulsar F12 en cualquier pestaña de Chrome/Edge/Firefox e ir a la pestaña Console para ejecutar JavaScript al instante."
  }
];

export default function GuiaJavaScriptCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'JavaScript desde Cero: Guía Completa para Aprender a Programar Web (2026)',
    description: 'Guía progresiva de JavaScript en 15 capítulos y 4 niveles con consola interactiva, DOM, fetch API, ejercicios resueltos y 6 proyectos prácticos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/javascript-es2026',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-amber-50 to-white py-20 md:py-24 border-b border-amber-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-800 hover:text-amber-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-amber-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-amber-500 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-amber-200 rotate-3 border-4 border-white">
              <Zap className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            JavaScript desde Cero: <span className="text-amber-600">Web Interactiva, Lógica y Proyectos</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Aprende el lenguaje que da vida a la web paso a paso: 15 capítulos en 4 niveles, consola interactiva ejecutable aquí mismo, errores comunes resueltos, glosario y 6 proyectos prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-amber-600" /> 15 capítulos progresivos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Sparkles className="w-4 h-4 text-amber-600" /> Consola ejecutable integrada</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-amber-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-amber-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="JavaScript desde Cero: Guía Completa" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/javascript.png" alt="Guía completa de JavaScript desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-amber-500 pl-6 bg-amber-50/70 py-6 rounded-r-3xl pr-6">
            HTML pone la estructura y CSS define el diseño visual, pero JavaScript convierte una página estática en una aplicación viva capaz de responder clics, validar formularios, consultar servidores y actualizar datos sin recargar.
          </p>

          <GuideProgressIndex guideSlug="javascript-es2026" levels={levels} accentColor="amber" />

          {/* ==================== NIVEL 1 ==================== */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de JavaScript</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: dónde se ejecuta, entorno, variables, operadores y cadenas.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-js" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Globe className="w-8 h-8 text-amber-600 shrink-0" /> 1. ¿Qué es JavaScript y dónde se ejecuta?
          </h2>
          <p>
            <strong>Introducción:</strong> JavaScript es el único lenguaje de programación que entienden de forma nativa todos los navegadores web del mundo. Sin embargo, hoy va mucho más allá de animar botones en una página.
          </p>
          <p>
            <strong>Explicación sencilla:</strong> Cuando abres una web, el navegador lee el código JavaScript y reacciona al instante frente al usuario. Y gracias a entornos como <strong>Node.js</strong> o <strong>Bun</strong>, exactamente el mismo lenguaje también corre en servidores backend, scripts de automatización y herramientas de escritorio.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Entorno de ejecución</th>
                  <th>Para qué se usa</th>
                  <th>Qué tiene disponible</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Navegador web (Chrome, Firefox, Safari)</td>
                  <td>Interactividad visual, formularios, animaciones, SPAs</td>
                  <td><code>window</code>, <code>document</code> (DOM), <code>fetch</code>, <code>localStorage</code></td>
                </tr>
                <tr>
                  <td>Servidor / Terminal (Node.js o Bun)</td>
                  <td>APIs REST, bases de datos, scripts, automatización</td>
                  <td><code>fs</code> (archivos), <code>http</code>, variables de entorno, npm</td>
                </tr>
                <tr>
                  <td>Apps móviles y escritorio</td>
                  <td>Apps nativas iOS/Android o programas multiplataforma</td>
                  <td>React Native, Expo, Electron, Tauri</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Un vistazo rápido a JavaScript moderno
const usuario = "Elena";
const puntos = [12, 18, 25];
const suma = puntos.reduce((acc, n) => acc + n, 0);

console.log("Hola, " + usuario + ". Puntos totales:", suma);`}
            language="javascript"
            title="saludo.js"
            output="Hola, Elena. Puntos totales: 55"
          />
          <CodeBlock
            code={`// También corre en servidores y terminal sin abrir navegador
const inicio = Date.now();
console.log("Timestamp actual en milisegundos:", inicio);`}
            language="javascript"
            title="script_node.js"
            output="Timestamp actual en milisegundos: 1796188200000"
          />

          <MistakeCard
            title="Confundir Java con JavaScript"
            wrongCode={`// No necesitas instalar el JDK de Java para hacer páginas web
System.out.println("Hola");  // Esto es Java, fallará en el navegador`}
            errorText="ReferenceError: System is not defined"
            fixedCode={`console.log("Hola desde JavaScript");`}
            explanation="Aunque comparten palabras parecidas por historia comercial de los años noventa, Java y JavaScript tienen sintaxis, entornos y filosofías totalmente distintas."
            language="javascript"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Abre las herramientas de desarrollador de tu navegador (F12 -> pestaña Console), escribe console.log('Hola web') y pulsa Enter.",
              "Anota qué 3 cosas interactivas usas a diario en sitios web (filtros, carritos, formularios) que funcionan gracias a JavaScript."
            ]}
            solutionCode={`console.log("Mi primera prueba en la consola del navegador");
console.log(25 + 17);`}
            language="javascript"
            solutionOutput={`Mi primera prueba en la consola del navegador
42`}
            solutionExplanation="La consola del navegador evalúa JavaScript al instante sin configurar archivos previos."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-01"
            accentColor="amber"
            objective="Sabes qué papel cumple JavaScript en la web y la diferencia entre ejecutarlo en el navegador y en Node.js."
          />

          {/* CAP 2 */}
          <h2 id="entorno-js" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-amber-600 shrink-0" /> 2. Consola del navegador, VS Code y Node.js
          </h2>
          <p>
            <strong>Introducción:</strong> Para trabajar cómodamente con archivos reales necesitas un editor limpio y la capacidad de ejecutar JavaScript tanto vinculado a un HTML como directo en consola con Node.js.
          </p>
          <p>
            <strong>Configuración práctica:</strong> Descarga <strong>Visual Studio Code</strong> e instala <strong>Node.js (versión LTS)</strong> desde <em>nodejs.org</em>. Además, puedes enlazar un archivo <code>app.js</code> dentro de una página HTML colocando <code>&lt;script src=&quot;app.js&quot; defer&gt;&lt;/script&gt;</code> dentro del <code>&lt;head&gt;</code> o justo antes de cerrar <code>&lt;/body&gt;</code>. El atributo <code>defer</code> asegura que el HTML cargue primero antes de que tu script busque botones.
          </p>
          <CodeBlock
            code={`<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>Mi primera web con JS</title>
    <script src="app.js" defer></script>
  </head>
  <body>
    <h1 id="titulo">Hola Mundo</h1>
  </body>
</html>`}
            language="html"
            title="index.html"
          />
          <CodeBlock
            code={`# En la terminal de VS Code, verifica Node.js y ejecuta un script:
node --version
node app.js`}
            language="bash"
            title="Terminal con Node.js"
            output={`v22.14.0
Script ejecutado correctamente`}
          />

          <MistakeCard
            title="Cargar el script arriba sin defer y recibir null al buscar HTML"
            language="html"
            wrongCode={`<head>
  <!-- Se ejecuta ANTES de que exista el <h1> en pantalla -->
  <script src="app.js"></script>
</head>`}
            errorText="TypeError: Cannot set properties of null (setting 'textContent')"
            fixedCode={`<head>
  <script src="app.js" defer></script>
</head>`}
            explanation="Sin 'defer', el navegador pausa la lectura del HTML y corre app.js cuando el <body> todavía está vacío."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Comprueba en tu terminal si Node.js responde con node --version.",
              "Crea una carpeta practica-js con index.html y app.js enlazado mediante <script src='app.js' defer></script>."
            ]}
            solutionCode={`// Contenido inicial de app.js:
console.log("app.js conectado con éxito después de cargar el HTML");`}
            language="javascript"
            solutionOutput="app.js conectado con éxito después de cargar el HTML"
            solutionExplanation="Con defer garantizas que tu código JS siempre encuentre los elementos del HTML listos."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-02"
            accentColor="amber"
            objective="Sabes enlazar JavaScript en HTML con defer y ejecutar archivos locales con Node.js."
          />

          {/* CAP 3 */}
          <h2 id="variables-tipos-js" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-amber-600 shrink-0" /> 3. Variables let, const y tipos primitivos
          </h2>
          <p>
            <strong>Introducción:</strong> Aprende a guardar información usando las reglas modernas de JavaScript y comprueba tus primeros resultados en vivo aquí mismo.
          </p>
          <p>
            <strong>Regla práctica <code>const</code> vs. <code>let</code>:</strong> Declara siempre con <code>const</code> cuando la variable no vaya a apuntar a otro valor (precios base, nombres recibidos, funciones, arrays u objetos que vas a manipular con métodos). Usa <code>let</code> únicamente cuando necesites reasignar la variable con <code>=</code> (contadores en bucles, marcadores de juego). Evita <code>var</code> en código moderno.
          </p>
          <CodeBlock
            code={`const nombre = "Mateo";     // string
let edad = 26;              // number (enteros y decimales comparten tipo)
const altura = 1.78;        // number
const activo = true;        // boolean
let telefono = null;        // null: ausencia intencional de valor
let pendiente;              // undefined: declarada pero aún sin valor

edad = 27;                  // Válido porque se usó let
console.log(typeof nombre, typeof edad, typeof activo, typeof pendiente);`}
            language="javascript"
            title="variables_y_tipos.js"
            output="string number boolean undefined"
          />

          <p>
            <strong>Pruébalo tú mismo en el navegador:</strong> Edita los valores de abajo y pulsa <strong>Ejecutar código</strong>:
          </p>
          <CodeSandbox
            title="Sandbox 1 — Variables y typeof en vivo"
            initialCode={`const producto = "Auriculares";
let precio = 45;
const conDescuento = true;

console.log("Producto:", producto);
console.log("Tipo de precio:", typeof precio);
console.log("Nuevo precio:", precio - 5);`}
          />

          <MistakeCard
            title="Intentar reasignar una constante declarada con const"
            language="javascript"
            wrongCode={`const puntaje = 0;
puntaje = 10;   // Error: declarada como const`}
            errorText="TypeError: Assignment to constant variable."
            fixedCode={`let puntaje = 0;
puntaje = 10;
console.log(puntaje);`}
            explanation="Siempre que un valor deba sobrescribirse con = (como marcadores, contadores o totales), decláralo con let."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Declara una constante llamada pais con el nombre de tu país y una variable let llamada visitas inicializada en 0.",
              "Suma 1 a visitas y muestra ambos valores en consola junto a typeof pais."
            ]}
            solutionCode={`const pais = "Colombia";
let visitas = 0;
visitas = visitas + 1;

console.log(pais, "| Visitas:", visitas, "| Tipo:", typeof pais);`}
            language="javascript"
            solutionOutput="Colombia | Visitas: 1 | Tipo: string"
            solutionExplanation="Usar const para valores fijos y let para contadores comunica claramente tu intención a cualquiera que lea el código."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-03"
            accentColor="amber"
            objective="Distingues cuándo usar const y let e identificas los tipos primitivos con typeof."
          />

          {/* CAP 4 */}
          <h2 id="operadores-js" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-amber-600 shrink-0" /> 4. Operadores, === vs == y lógica booleana
          </h2>
          <p>
            <strong>Introducción:</strong> JavaScript tiene una trampa famosa que confunde a miles de principiantes si nadie se la explica el primer día: comparar con <code>==</code> frente a comparar con <code>===</code>.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Comparación</th>
                  <th>Resultado con <code>==</code></th>
                  <th>Resultado con <code>===</code></th>
                  <th>Por qué</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>5` == `&#39;5&#39;</code> vs <code>5 === &#39;5&#39;</code></td>
                  <td><code>true</code></td>
                  <td><code>false</code></td>
                  <td><code>==</code> convierte el texto a número antes de comparar</td>
                </tr>
                <tr>
                  <td><code>0 == false</code> vs <code>0 === false</code></td>
                  <td><code>true</code></td>
                  <td><code>false</code></td>
                  <td><code>===</code> exige que ambos lados tengan el mismo tipo</td>
                </tr>
                <tr>
                  <td><code>null == undefined</code> vs <code>===</code></td>
                  <td><code>true</code></td>
                  <td><code>false</code></td>
                  <td><code>===</code> evita ambigüedades en validaciones de formularios</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Aritmética, operadores lógicos y operador nullish coalescing (??)
const precio = 80;
const descuento = 10;
const total = precio - descuento;

const esSocio = true;
const puedeEntrar = total >= 50 && esSocio;   // && = Y lógico, || = O lógico, ! = NO

// ?? asigna un valor por defecto SOLO si la izquierda es null o undefined
const apodo = null;
const nombreMostrado = apodo ?? "Invitado";

console.log("Total:", total, "| ¿Puede entrar?:", puedeEntrar);
console.log("Nombre:", nombreMostrado);`}
            language="javascript"
            title="operadores_modernos.js"
            output={`Total: 70 | ¿Puede entrar?: true
Nombre: Invitado`}
          />
          <CodeBlock
            code={`// Módulo (%) para detectar pares y potencia (**)
console.log("¿24 es par?:", 24 % 2 === 0);
console.log("2 elevado a 4:", 2 ** 4);`}
            language="javascript"
            title="aritmetica_extra.js"
            output={`¿24 es par?: true
2 elevado a 4: 16`}
          />

          <MistakeCard
            title="Usar + cuando uno de los valores sigue siendo string"
            language="javascript"
            wrongCode={`const precioInput = "20";
console.log(precioInput + 5);  // Concatena texto en vez de sumar`}
            errorText='Salida inesperada: "205" en lugar de 25'
            fixedCode={`const precioNum = Number("20");
console.log(precioNum + 5);    // 25`}
            explanation="En JavaScript, el símbolo + sirve tanto para sumar números como para pegar textos. Convierte entradas de usuario con Number(texto) antes de operar."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Verifica en consola qué devuelve 10 === '10' frente a 10 !== '10'.",
              "Usa el operador ?? para asignar un idioma por defecto ('es') cuando idiomaUsuario sea null."
            ]}
            solutionCode={`console.log("¿Igual estricto?:", 10 === "10");
console.log("¿Distinto estricto?:", 10 !== "10");

const idiomaUsuario = null;
const idiomaFinal = idiomaUsuario ?? "es";
console.log("Idioma:", idiomaFinal);`}
            language="javascript"
            solutionOutput={`¿Igual estricto?: false
¿Distinto estricto?: true
Idioma: es`}
            solutionExplanation="Combinar ===, !== y ?? mantiene tu lógica libre de conversiones automáticas ocultas."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-04"
            accentColor="amber"
            objective="Aplicas === para comparaciones estrictas, combinas condiciones con &&/||/! y usas ?? para valores por defecto."
          />

          {/* CAP 5 */}
          <h2 id="cadenas-template" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FileCode2 className="w-8 h-8 text-amber-600 shrink-0" /> 5. Cadenas de texto y template literals
          </h2>
          <p>
            <strong>Introducción:</strong> Formatear mensajes, limpiar correos escritos con espacios extra o buscar palabras en una barra de filtro son tareas diarias en la web.
          </p>
          <CodeBlock
            code={`const correo = "  Ana.Lopez@Correo.COM ";
const limpio = correo.trim().toLowerCase();

const producto = "Laptop";
const total = 899;

// Template literal con comillas invertidas y \${...}:
const mensaje = \`Hola, enviaremos tu \${producto} al correo \${limpio}. Total: \$\${total}\`;
console.log(mensaje);
console.log("¿Es dominio .com?:", limpio.endsWith(".com"));
console.log("¿Contiene @?:", limpio.includes("@"));`}
            language="javascript"
            title="cadenas_y_plantillas.js"
            output={`Hola, enviaremos tu Laptop al correo ana.lopez@correo.com. Total: $899
¿Es dominio .com?: true
¿Contiene @?: true`}
          />
          <CodeBlock
            code={`// Dividir texto en array con .split() y unir con .join()
const tags = "js,react,web".split(",");
console.log("Array:", tags);
console.log("Texto unido:", tags.join(" | "));`}
            language="javascript"
            title="split_y_join.js"
            output={`Array: ['js', 'react', 'web']
Texto unido: js | react | web`}
          />

          <MistakeCard
            title="Usar comillas dobles creyendo que ${variable} se interpolará"
            language="javascript"
            wrongCode={`const nombre = "Sofía";
console.log("Bienvenida, \${nombre}");  // Comillas dobles no interpolan`}
            errorText="Imprime literalmente: Bienvenida, ${nombre}"
            fixedCode={`const nombre = "Sofía";
console.log(\`Bienvenida, \${nombre}\`);   // Usa comillas invertidas \``}
            explanation="La interpolación con \${...} solo funciona dentro de comillas invertidas (backticks \`), nunca dentro de comillas simples o dobles."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Limpia el texto '   JavaScript Moderno   ' con .trim() y verifica con .includes('Moderno') si contiene esa palabra.",
              "Construye una frase dinámica con backticks combinando tu ciudad y temperatura actual."
            ]}
            solutionCode={`const curso = "   JavaScript Moderno   ".trim();
console.log("Contiene 'Moderno':", curso.includes("Moderno"));

const ciudad = "Lima";
const temp = 22;
console.log(\`En \${ciudad} hay \${temp}°C hoy.\`);`}
            language="javascript"
            solutionOutput={`Contiene 'Moderno': true
En Lima hay 22°C hoy.`}
            solutionExplanation="Encadenar .trim() junto a backticks vuelve los mensajes limpios sin andar pegando signos +."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-05"
            accentColor="amber"
            objective="Formateas textos limpios con backticks \${...} y dominas .trim(), .toLowerCase(), .includes(), .split() y .join()."
          />

          {/* ==================== NIVEL 2 ==================== */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Lógica y Estructuras de Datos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: decisiones, ciclos, funciones flecha, arrays y objetos JSON.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="condicionales-js" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-amber-600 shrink-0" /> 6. Condicionales, switch y truthy/falsy
          </h2>
          <p>
            <strong>Introducción:</strong> Todo flujo de negocio —mostrar un descuento, bloquear una compra sin saldo o elegir mensajes según el estado de un envío— depende de condicionales claros.
          </p>
          <CodeBlock
            code={`const edad = 21;
if (edad >= 18) {
  console.log("Acceso permitido");
} else {
  console.log("Acceso restringido");
}

// Operador ternario ideal para textos cortos o interfaces JSX:
const saldo = 120;
const etiqueta = saldo > 0 ? "Con fondos" : "Saldo vacío";
console.log(etiqueta);`}
            language="javascript"
            title="if_else_ternario.js"
            output={`Acceso permitido
Con fondos`}
          />
          <CodeBlock
            code={`// switch con break cuando evalúas opciones exactas
const rol = "editor";
switch (rol) {
  case "admin":
    console.log("Control total");
    break;
  case "editor":
    console.log("Puede crear y editar artículos");
    break;
  default:
    console.log("Solo lectura");
}`}
            language="javascript"
            title="switch_roles.js"
            output="Puede crear y editar artículos"
          />

          <QuickCheckQuiz
            question="¿Qué imprimirá este código si cantidad = 0?"
            code={`const cantidad = 0;
if (cantidad) {
  console.log("Hay stock");
} else {
  console.log("Sin existencias");
}`}
            language="javascript"
            options={[
              "Hay stock",
              "Sin existencias",
              "0",
              "TypeError"
            ]}
            correctIndex={1}
            explanation="En JavaScript el número 0, el texto vacío '', null, undefined y NaN son valores falsy: dentro de un if se evalúan como false."
          />

          <MistakeCard
            title="Olvidar break dentro de un switch"
            language="javascript"
            wrongCode={`const dia = 1;
switch (dia) {
  case 1: console.log("Lunes");     // Sin break sigue cayendo al case 2
  case 2: console.log("Martes");
}`}
            errorText="Imprime ambos días: Lunes y Martes."
            fixedCode={`const dia = 1;
switch (dia) {
  case 1: console.log("Lunes"); break;
  case 2: console.log("Martes"); break;
}`}
            explanation="Sin la instrucción break, JavaScript continúa ejecutando los bloques siguientes hacia abajo (fall-through)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Escribe un condicional if/else if/else que clasifique una temperatura (< 10 Frío, 10–24 Templado, >= 25 Calor).",
              "Convierte una verificación simple 'si estaConectado es true muestra En línea si no Desconectado' a un operador ternario."
            ]}
            solutionCode={`const temp = 26;
if (temp < 10) console.log("Frío");
else if (temp < 25) console.log("Templado");
else console.log("Calor");

const estaConectado = true;
console.log(estaConectado ? "En línea" : "Desconectado");`}
            language="javascript"
            solutionOutput={`Calor
En línea`}
            solutionExplanation="El ternario simplifica asignaciones binarias en una sola expresión limpia."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-06"
            accentColor="amber"
            objective="Controlas condiciones con if/else, ternarios, switch con break y reconoces valores truthy y falsy."
          />

          {/* CAP 7 */}
          <h2 id="bucles-js" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-amber-600 shrink-0" /> 7. Bucles: for, while y for...of
          </h2>
          <p>
            <strong>Introducción:</strong> Recorrer listas de productos, sumar totales o contar pasos sin repetir código a mano es la esencia de los bucles.
          </p>
          <CodeBlock
            code={`// for clásico cuando controlas el contador numérico
for (let i = 1; i <= 3; i++) {
  console.log("Paso", i);
}

// for...of: la forma más limpia de recorrer arrays
const lenguajes = ["HTML", "CSS", "JavaScript"];
for (const lang of lenguajes) {
  console.log("Aprendiendo:", lang);
}`}
            language="javascript"
            title="bucles_modernos.js"
            output={`Paso 1
Paso 2
Paso 3
Aprendiendo: HTML
Aprendiendo: CSS
Aprendiendo: JavaScript`}
          />
          <CodeBlock
            code={`// while con salida controlada
let vidas = 3;
while (vidas > 0) {
  console.log("Intentos disponibles:", vidas);
  vidas--;
}`}
            language="javascript"
            title="bucle_while.js"
            output={`Intentos disponibles: 3
Intentos disponibles: 2
Intentos disponibles: 1`}
          />

          <p>
            <strong>Pruébalo en vivo:</strong> Calcula una tabla de multiplicar o filtra valores dentro del sandbox:
          </p>
          <CodeSandbox
            title="Sandbox 2 — Bucles for...of y acumuladores"
            initialCode={`const precios = [15, 32, 8, 45];
let total = 0;

for (const precio of precios) {
  total += precio;
}

console.log("Total de la compra:", total);`}
          />

          <MistakeCard
            title="Usar for...in en lugar de for...of para recorrer valores de un array"
            language="javascript"
            wrongCode={`const frutas = ["Manzana", "Pera"];
for (const x in frutas) {
  console.log(x);  // Imprime índices "0", "1" como texto, no la fruta
}`}
            errorText="Muestra posiciones en texto ('0', '1') en vez de los elementos reales."
            fixedCode={`const frutas = ["Manzana", "Pera"];
for (const fruta of frutas) {
  console.log(fruta);  // "Manzana", "Pera"
}`}
            explanation="Recuerda: for...of recorre valores de arrays; for...in recorre las claves de un objeto."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Usa un bucle for para imprimir los números pares del 2 al 10.",
              "Usa for...of para contar cuántas palabras de ['sol', 'computadora', 'mar', 'teclado'] tienen más de 4 letras."
            ]}
            solutionCode={`for (let n = 2; n <= 10; n += 2) {
  console.log(n);
}

const palabras = ["sol", "computadora", "mar", "teclado"];
let largas = 0;
for (const p of palabras) {
  if (p.length > 4) largas++;
}
console.log("Palabras con más de 4 letras:", largas);`}
            language="javascript"
            solutionOutput={`2
4
6
8
10
Palabras con más de 4 letras: 2`}
            solutionExplanation="Incrementar n += 2 en el for clásico evita condicionales innecesarios para pares."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-07"
            accentColor="amber"
            objective="Sabes cuándo elegir for clásico, while o for...of para recorrer datos sin bucles infinitos."
          />

          {/* CAP 8 */}
          <h2 id="funciones-js" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-amber-600 shrink-0" /> 8. Funciones, arrow functions =&gt; y scope
          </h2>
          <p>
            <strong>Introducción:</strong> En JavaScript las funciones son ciudadanas de primera clase: puedes guardarlas en constantes, pasarlas a botones o usarlas para transformar listas completas.
          </p>
          <CodeBlock
            code={`// 1. Función clásica declarativa
function calcularDescuento(precio, porcentaje = 10) {
  return precio - precio * (porcentaje / 100);
}

// 2. Arrow function (muy usada en React y callbacks)
const multiplicar = (a, b) => a * b;   // Retorno implícito en una línea

console.log("Con 20%:", calcularDescuento(100, 20));
console.log("Multiplicar:", multiplicar(6, 7));`}
            language="javascript"
            title="funciones_y_arrow.js"
            output={`Con 20%: 80
Multiplicar: 42`}
          />
          <CodeBlock
            code={`// Alcance léxico (scope): variables internas no escapan al exterior
function crearSaludoSeguro(nombre) {
  const prefijo = "Hola";
  return \`\${prefijo}, \${nombre}\`;
}
console.log(crearSaludoSeguro("Lucía"));`}
            language="javascript"
            title="scope_funciones.js"
            output="Hola, Lucía"
          />

          <QuickCheckQuiz
            question="Cuando usas llaves {} en una arrow function, ¿qué ocurre si olvidas la palabra return?"
            code={`const sumar = (a, b) => {
  a + b;
};
console.log(sumar(2, 3));`}
            language="javascript"
            options={[
              "Imprime 5",
              "Imprime undefined",
              "Lanza SyntaxError",
              "Imprime NaN"
            ]}
            correctIndex={1}
            explanation="El retorno implícito solo ocurre cuando omites las llaves: (a, b) => a + b. Si abres {}, debes escribir return explícitamente."
          />

          <MistakeCard
            title="Devolver un objeto literal sin paréntesis en una arrow function"
            language="javascript"
            wrongCode={`// JavaScript confunde { nombre: n } con el cuerpo de la función
const crearUsuario = (n) => { nombre: n };`}
            errorText="Devuelve undefined en lugar del objeto esperado."
            fixedCode={`const crearUsuario = (n) => ({ nombre: n });
console.log(crearUsuario("Pedro"));`}
            explanation="Envuelve el objeto entre paréntesis ({ ... }) cuando quieras retornarlo de forma directa sin usar llaves de bloque."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Escribe una arrow function llamada esMayor que reciba una edad y devuelva true si es >= 18.",
              "Crea una función saludar(nombre = 'visitante') que retorne un saludo personalizado."
            ]}
            solutionCode={`const esMayor = (edad) => edad >= 18;
function saludar(nombre = "visitante") {
  return \`Hola, \${nombre}\`;
}

console.log(esMayor(16), saludar("Marcos"), saludar());`}
            language="javascript"
            solutionOutput="false Hola, Marcos Hola, visitante"
            solutionExplanation="Los parámetros por defecto evitan errores cuando se llama a una función omitiendo argumentos opcionales."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-08"
            accentColor="amber"
            objective="Escribes funciones declarativas y arrow functions con parámetros por defecto, retorno implícito y alcance limpio."
          />

          {/* CAP 9 */}
          <h2 id="arrays-metodos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600 shrink-0" /> 9. Arrays y métodos: map, filter y reduce
          </h2>
          <p>
            <strong>Introducción:</strong> Olvida bucles largos manuales cada vez que quieras transformar o filtrar datos de una tienda o API: los métodos modernos de arrays no mutan el original y hacen tu intención transparente.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Método</th>
                  <th>Qué devuelve</th>
                  <th>Para qué se usa</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>.map()</code></td>
                  <td>Nuevo array del mismo tamaño</td>
                  <td>Transformar cada elemento (ej. precios con IVA o tarjetas JSX)</td>
                </tr>
                <tr>
                  <td><code>.filter()</code></td>
                  <td>Nuevo array con coincidencias</td>
                  <td>Quedarte solo con elementos que cumplan condición</td>
                </tr>
                <tr>
                  <td><code>.find()</code></td>
                  <td>El primer elemento (o <code>undefined</code>)</td>
                  <td>Buscar un usuario o producto único por su <code>id</code></td>
                </tr>
                <tr>
                  <td><code>.reduce()</code></td>
                  <td>Un único valor acumulado</td>
                  <td>Sumar el total de un carrito o agrupar estadísticas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`const productos = [
  { id: 1, nombre: "Teclado", precio: 45, enStock: true },
  { id: 2, nombre: "Cable", precio: 9, enStock: false },
  { id: 3, nombre: "Monitor", precio: 220, enStock: true },
];

const disponibles = productos.filter((p) => p.enStock);
const nombresMayus = disponibles.map((p) => p.nombre.toUpperCase());
const totalStock = disponibles.reduce((acc, p) => acc + p.precio, 0);

console.log("Disponibles:", nombresMayus);
console.log("Suma disponibles:", totalStock);`}
            language="javascript"
            title="metodos_arrays.js"
            output={`Disponibles: ['TECLADO', 'MONITOR']
Suma disponibles: 265`}
          />
          <CodeBlock
            code={`// Buscar un elemento único con .find() y comprobar con .some()
const monitor = productos.find((p) => p.id === 3);
const hayCaro = productos.some((p) => p.precio > 200);
console.log(monitor?.nombre, "| ¿Hay producto > 200?:", hayCaro);`}
            language="javascript"
            title="find_y_some.js"
            output="Monitor | ¿Hay producto > 200?: true"
          />

          <MistakeCard
            title="Mutar el array original con .sort() sin copiarlo primero"
            language="javascript"
            wrongCode={`const nums = [10, 2, 30];
nums.sort();  // 1) Mutó nums original, 2) Ordena alfabéticamente: [10, 2, 30]`}
            errorText="Resultado erróneo: [10, 2, 30] porque compara números como texto."
            fixedCode={`const nums = [10, 2, 30];
const ordenados = [...nums].sort((a, b) => a - b);  // [2, 10, 30] sin tocar nums`}
            explanation="Sin comparador numérico (a, b) => a - b, .sort() convierte los elementos a texto ('10' va antes que '2'). Además [...nums] evita mutar el array original."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Dado const edades = [15, 22, 17, 30, 19], usa .filter() para obtener solo las mayores o iguales a 18.",
              "A partir del array filtrado, usa .reduce() para calcular la suma total de esas edades."
            ]}
            solutionCode={`const edades = [15, 22, 17, 30, 19];
const adultas = edades.filter((e) => e >= 18);
const suma = adultas.reduce((acc, e) => acc + e, 0);

console.log("Adultas:", adultas, "| Suma:", suma);`}
            language="javascript"
            solutionOutput="Adultas: [22, 30, 19] | Suma: 71"
            solutionExplanation="Encadenar filter + reduce permite expresar transformaciones complejas sin variables intermedias mutables."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-09"
            accentColor="amber"
            objective="Transformas, filtras, buscas y agregas listas de datos usando map, filter, find y reduce sin mutar arrays originales."
          />

          {/* CAP 10 */}
          <h2 id="objetos-json" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 10. Objetos, desestructuración y JSON
          </h2>
          <p>
            <strong>Introducción:</strong> Los objetos agrupan propiedades relacionadas de una entidad (usuario, pedido, configuración) y forman la base directa del formato JSON usado en toda internet.
          </p>
          <CodeBlock
            code={`const perfil = {
  nombre: "Daniela",
  ciudad: "Bogotá",
  direccion: { calle: "Av. 9" },
};

// Desestructuración + Optional Chaining (?.) seguro
const { nombre, ciudad } = perfil;
console.log(nombre, "vive en", ciudad);
console.log("CP:", perfil.direccion?.codigoPostal ?? "No indicado");

// Copia sin mutar el original usando spread (...)
const perfilActualizado = { ...perfil, activo: true };

// Convertir a texto JSON para enviar o guardar, y volver a objeto:
const jsonTexto = JSON.stringify(perfilActualizado);
const objetoRecuperado = JSON.parse(jsonTexto);
console.log("JSON parseado:", objetoRecuperado.activo);`}
            language="javascript"
            title="objetos_y_json.js"
            output={`Daniela vive en Bogotá
CP: No indicado
JSON parseado: true`}
          />

          <QuickCheckQuiz
            question="¿Para qué sirve el operador ?. (Optional Chaining) en usuario.perfil?.avatar?"
            options={[
              "Hace obligatoria la propiedad avatar",
              "Evita un error TypeError devolviendo undefined si usuario.perfil es null o undefined",
              "Borra la propiedad perfil si está vacía",
              "Convierte el objeto a JSON"
            ]}
            correctIndex={1}
            explanation="Si intentas leer usuario.perfil.avatar cuando perfil aún no llegó de la API (undefined), el script rompe. Con ?. simplemente devuelve undefined de manera segura."
          />

          <MistakeCard
            title="Copiar objetos con = pensando que creas un clon independiente"
            language="javascript"
            wrongCode={`const original = { tema: "claro" };
const copia = original;    // Apuntan al MISMO objeto en memoria
copia.tema = "oscuro";
console.log(original.tema);  // También cambió a "oscuro"`}
            errorText="Mutación accidental del objeto original."
            fixedCode={`const original = { tema: "claro" };
const copia = { ...original, tema: "oscuro" };
console.log(original.tema, copia.tema);  // "claro" "oscuro"`}
            explanation="Asignar un objeto con = solo copia la referencia de memoria. Usa {...original} (o structuredClone para objetos profundos) para crear una copia real."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Crea un objeto coche con marca, modelo y anio. Usa desestructuración para imprimir marca y modelo.",
              "Convierte ese objeto a texto JSON con JSON.stringify() y vuelve a convertirlo con JSON.parse()."
            ]}
            solutionCode={`const coche = { marca: "Toyota", modelo: "Corolla", anio: 2024 };
const { marca, modelo } = coche;
console.log(marca, modelo);

const serializado = JSON.stringify(coche);
const recuperado = JSON.parse(serializado);
console.log("Año recuperado:", recuperado.anio);`}
            language="javascript"
            solutionOutput={`Toyota Corolla
Año recuperado: 2024`}
            solutionExplanation="JSON.stringify y JSON.parse son el puente universal entre objetos en memoria y localStorage o APIs REST."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-10"
            accentColor="amber"
            objective="Extraes datos con desestructuración, clonas objetos con spread (...), previenes fallos con ?. y serializas JSON."
          />

          {/* ==================== NIVEL 3 ==================== */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Web Interactiva y Asincronía</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: manipulación del DOM, eventos, fetch API, módulos y localStorage.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="dom-selectores" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600 shrink-0" /> 11. El DOM: seleccionar y modificar HTML
          </h2>
          <p>
            <strong>Introducción:</strong> El navegador transforma tu archivo HTML en un árbol de nodos manipulables llamado <strong>DOM</strong>. Desde JavaScript puedes cambiar textos, clases CSS, atributos y crear elementos nuevos al vuelo.
          </p>
          <CodeBlock
            code={`// Seleccionar un elemento único por selector CSS (#id, .clase o etiqueta)
const titulo = document.querySelector("#titulo");
const tarjetas = document.querySelectorAll(".tarjeta");

if (titulo) {
  titulo.textContent = "Bienvenido al panel";  // Seguro frente a XSS
  titulo.classList.add("text-amber-600");
}

// Crear e insertar un nuevo elemento en una lista
const li = document.createElement("li");
li.textContent = "Nueva tarea agregada desde JS";
document.querySelector("#lista")?.appendChild(li);`}
            language="javascript"
            title="dom_basico.js"
          />
          <CodeBlock
            code={`// Leer y modificar atributos o data-attributes HTML de forma limpia
const boton = document.querySelector("[data-id='42']");
if (boton) {
  boton.setAttribute("aria-pressed", "true");
  console.log("ID del botón:", boton.dataset.id);
}`}
            language="javascript"
            title="atributos_y_dataset.js"
          />

          <MistakeCard
            title="Usar innerHTML con textos escritos por el usuario"
            language="javascript"
            wrongCode={`// Si el usuario escribe <img src=x onerror=...> se ejecuta código ajeno (XSS)
caja.innerHTML = inputUsuario.value;`}
            errorText="Riesgo crítico de seguridad Cross-Site Scripting (XSS)."
            fixedCode={`caja.textContent = inputUsuario.value;`}
            explanation="textContent inserta texto plano seguro escapando cualquier etiqueta HTML automáticamente."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "En tu archivo app.js del Capítulo 2, selecciona el <h1 id='titulo'> usando querySelector y cambia su textContent.",
              "Alterna una clase CSS en ese título usando .classList.toggle('activo')."
            ]}
            solutionCode={`const h1 = document.querySelector("#titulo");
if (h1) {
  h1.textContent = "Título actualizado con DOM";
  h1.classList.toggle("activo");
}`}
            language="javascript"
            solutionExplanation="Comprobar siempre si el elemento existe antes de modificarlo evita errores si un selector cambia de nombre en el HTML."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-11"
            accentColor="amber"
            objective="Seleccionas nodos con querySelector, actualizas texto seguro con textContent y manipulas clases con classList."
          />

          {/* CAP 12 */}
          <h2 id="eventos-web" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-amber-600 shrink-0" /> 12. Eventos de clic, teclado y formularios
          </h2>
          <p>
            <strong>Introducción:</strong> Con <code>addEventListener</code> escuchas exactamente cuándo el usuario hace clic, escribe en un buscador o envía un formulario.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Evento</th>
                  <th>Cuándo se dispara</th>
                  <th>Detalle práctico</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>&quot;click&quot;</code></td>
                  <td>Al pulsar un botón o enlace</td>
                  <td>Sirve también con delegación en el contenedor padre</td>
                </tr>
                <tr>
                  <td><code>&quot;input&quot;</code></td>
                  <td>Con cada carácter escrito en un campo</td>
                  <td>Ideal para buscadores y validación en vivo</td>
                </tr>
                <tr>
                  <td><code>&quot;submit&quot;</code></td>
                  <td>Al enviar un <code>&lt;form&gt;</code></td>
                  <td>Llama siempre a <code>event.preventDefault()</code> si manejas el envío en JS</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`const formulario = document.querySelector("#form-contacto");
const campoNombre = document.querySelector("#nombre");

formulario?.addEventListener("submit", (event) => {
  event.preventDefault();  // Evita que la página se recargue sola
  const nombre = campoNombre.value.trim();
  if (!nombre) {
    console.log("Por favor escribe tu nombre");
    return;
  }
  console.log("Formulario enviado para:", nombre);
});`}
            language="javascript"
            title="eventos_formulario.js"
          />
          <CodeBlock
            code={`// Cerrar un modal al presionar la tecla Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    console.log("Cerrando ventana emergente...");
  }
});`}
            language="javascript"
            title="evento_teclado.js"
          />

          <MistakeCard
            title="Poner () al pasar la función a addEventListener"
            language="javascript"
            wrongCode={`function avisar() { console.log("Clic!"); }
boton.addEventListener("click", avisar());  // Se ejecuta al cargar y pasa undefined`}
            errorText="El evento se dispara al instante al cargar la web y nunca al hacer clic."
            fixedCode={`function avisar() { console.log("Clic!"); }
boton.addEventListener("click", avisar);    // Sin paréntesis: pasas la función`}
            explanation="addEventListener espera una referencia a la función para llamarla después cuando ocurra el clic, no el resultado inmediato de invocarla."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Escucha el evento 'input' en un <input> e imprime en consola cuántos caracteres lleva escritos el usuario en vivo.",
              "Intercepta un formulario con 'submit' y event.preventDefault() mostrando los valores en consola sin recargar."
            ]}
            solutionCode={`const buscador = document.querySelector("#buscador");
buscador?.addEventListener("input", (e) => {
  console.log("Caracteres:", e.target.value.length);
});`}
            language="javascript"
            solutionExplanation="e.target siempre apunta al elemento HTML exacto donde ocurrió la acción del usuario."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-12"
            accentColor="amber"
            objective="Conectas botones, inputs y formularios mediante addEventListener sin recargas involuntarias."
          />

          {/* CAP 13 */}
          <h2 id="asincronia-fetch" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Server className="w-8 h-8 text-amber-600 shrink-0" /> 13. Asincronía real: Promesas, async/await y fetch
          </h2>
          <p>
            <strong>Introducción:</strong> Pedir datos a un servidor externo puede tardar 300 milisegundos o 2 segundos. JavaScript no congela el navegador mientras espera: usa <strong>Promesas</strong> junto a <code>async/await</code> para continuar fluido y procesar la respuesta cuando llegue.
          </p>
          <CodeBlock
            code={`async function obtenerRepositorio(owner, repo) {
  try {
    const res = await fetch(\`https://api.github.com/repos/\${owner}/\${repo}\`);
    if (!res.ok) {
      throw new Error(\`Error HTTP \${res.status}\`);
    }
    const datos = await res.json();
    console.log(datos.full_name, "-> Estrellas:", datos.stargazers_count);
  } catch (error) {
    console.log("Fallo de red o servidor:", error.message);
  }
}

obtenerRepositorio("vercel", "next.js");`}
            language="javascript"
            title="fetch_async_await.js"
            output="vercel/next.js -> Estrellas: 130000"
          />

          <QuickCheckQuiz
            question="¿Qué falla si llamas fetch(url) y olvidas await antes de usar respuesta.json()?"
            options={[
              "Devuelve el JSON ya parseado igual",
              "Obtienes una Promise pendiente en lugar de la respuesta HTTP",
              "JavaScript espera solo",
              "Borra la caché del navegador"
            ]}
            correctIndex={1}
            explanation="fetch() siempre retorna una Promesa inmediatamente. Sin await (o .then), la variable contiene el objeto Promise, no los datos descargados."
          />

          <MistakeCard
            title="No comprobar response.ok tras usar fetch()"
            language="javascript"
            wrongCode={`const res = await fetch("https://api.ejemplo.com/no-existe");
const datos = await res.json();  // ¡fetch NO entra al catch en errores 404 o 500!`}
            errorText="SyntaxError al intentar leer HTML de error 404 como JSON."
            fixedCode={`const res = await fetch("https://api.ejemplo.com/no-existe");
if (!res.ok) throw new Error("Error HTTP " + res.status);
const datos = await res.json();`}
            explanation="fetch() únicamente rechaza la promesa si se corta internet; para respuestas HTTP 404 o 500 debes revisar if (!res.ok) manualmente."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Escribe una función async que consulte https://jsonplaceholder.typicode.com/users/1 y muestre name y email en consola.",
              "Simula un fallo poniendo una ruta inexistente (/users/999999) y verifica que !res.ok lance un error legible."
            ]}
            solutionCode={`async function cargarUsuario(id) {
  try {
    const res = await fetch(\`https://jsonplaceholder.typicode.com/users/\${id}\`);
    if (!res.ok) throw new Error(\`No encontrado (\${res.status})\`);
    const u = await res.json();
    console.log(u.name, "-", u.email);
  } catch (err) {
    console.log("Aviso:", err.message);
  }
}
cargarUsuario(1);`}
            language="javascript"
            solutionOutput="Leanne Graham - Sincere@april.biz"
            solutionExplanation="Combinar try/catch con !res.ok garantiza manejar tanto cortes de red como recursos inexistentes."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-13"
            accentColor="amber"
            objective="Consumes APIs JSON con fetch(), async/await, verificación !res.ok y try/catch sin congelar la interfaz."
          />

          {/* CAP 14 */}
          <h2 id="modulos-errores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FolderGit2 className="w-8 h-8 text-amber-600 shrink-0" /> 14. Módulos ES, errores y localStorage
          </h2>
          <p>
            <strong>Introducción:</strong> Ordena tu aplicación dividiéndola en archivos independientes con <code>export</code> / <code>import</code> y conserva preferencias del usuario localmente usando <code>localStorage</code>.
          </p>
          <CodeBlock
            code={`// archivo: moneda.js
export function formatearMoneda(monto) {
  return "$" + monto.toFixed(2);
}

// archivo: main.js
import { formatearMoneda } from "./moneda.js";
console.log("Total:", formatearMoneda(49.5));`}
            language="javascript"
            title="modulos_es.js"
            output="Total: $49.50"
          />

          <CodeSandbox
            title="Sandbox 3 — Manejo seguro de try/catch con JSON"
            initialCode={`const textoCorrupto = "{nombre: 'Ana'}"; // Falta comilla doble en JSON válido

try {
  const datos = JSON.parse(textoCorrupto);
  console.log(datos);
} catch (err) {
  console.log("JSON inválido capturado sin romper la app:", err.message);
}`}
          />

          <MistakeCard
            title="Guardar un array u objeto en localStorage sin JSON.stringify"
            language="javascript"
            wrongCode={`localStorage.setItem("carrito", [{ id: 1 }]);
console.log(localStorage.getItem("carrito"));`}
            errorText='Guarda literalmente el texto "[object Object]" en lugar de los datos.'
            fixedCode={`localStorage.setItem("carrito", JSON.stringify([{ id: 1 }]));
const carrito = JSON.parse(localStorage.getItem("carrito") ?? "[]");`}
            explanation="localStorage solo almacena cadenas de texto. Serializa siempre con JSON.stringify al escribir y parsea con JSON.parse al leer."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Crea una función reutilizable sumarArray(nums) exportada con export y pruébala.",
              "Guarda un objeto de preferencias { tema: 'oscuro' } serializado con JSON.stringify y recupéralo con try/catch."
            ]}
            solutionCode={`function leerPreferencias(raw) {
  try {
    return raw ? JSON.parse(raw) : { tema: "claro" };
  } catch {
    return { tema: "claro" };
  }
}
console.log(leerPreferencias('{"tema":"oscuro"}'));`}
            language="javascript"
            solutionOutput="{ tema: 'oscuro' }"
            solutionExplanation="Envolver JSON.parse dentro de try/catch evita pantallas en blanco si un dato guardado se corrompe."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-14"
            accentColor="amber"
            objective="Organizas código en módulos ES import/export, proteges parseos con try/catch y guardas JSON en localStorage."
          />

          {/* ==================== NIVEL 4 ==================== */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema Moderno y Siguiente Paso</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 proyectos prácticos: frameworks, Node/Bun, TypeScript y Event Loop.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-js" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-amber-600 shrink-0" /> 15. Ecosistema moderno: Frontend, Backend y Event Loop
          </h2>
          <p>
            <strong>Introducción:</strong> Con estas bases ya entiendes el funcionamiento real del navegador y del <strong>Event Loop</strong> (el ciclo que ejecuta código inmediato primero, luego microtareas como promesas resueltas y finalmente temporizadores). El siguiente salto es elegir las herramientas adecuadas según el proyecto que quieras construir:
          </p>

          <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Frontend Moderno</h3>
              <p className="text-sm text-slate-700 mb-3">Interfaces complejas mediante componentes reutilizables y enrutado rápido.</p>
              <div className="flex flex-wrap gap-1.5">
                {["React", "Next.js", "Vue", "Astro"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Backend y APIs</h3>
              <p className="text-sm text-slate-700 mb-3">Servidores veloces y microservicios usando el mismo lenguaje del navegador.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Node.js", "Bun", "Express", "Fastify"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Tipado Seguro</h3>
              <p className="text-sm text-slate-700 mb-3">Detección de errores antes de publicar agregando tipos encima de JavaScript.</p>
              <div className="flex flex-wrap gap-1.5">
                {["TypeScript", "Zod", "JSDoc"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-blue-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Testing y Calidad</h3>
              <p className="text-sm text-slate-700 mb-3">Pruebas automáticas unitarias y de navegador completo para no romper nada al desplegar.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Vitest", "Playwright", "ESLint"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <CodeBlock
            code={`// Orden real del Event Loop: síncrono -> microtarea (Promise) -> macrotarea (setTimeout)
console.log("1. Síncrono inicio");
setTimeout(() => console.log("4. setTimeout (macrotarea)"), 0);
Promise.resolve().then(() => console.log("3. Promise (microtarea)"));
console.log("2. Síncrono fin");`}
            language="javascript"
            title="orden_event_loop.js"
            output={`1. Síncrono inicio
2. Síncrono fin
3. Promise (microtarea)
4. setTimeout (macrotarea)`}
          />

          <MistakeCard
            title="Saltar directo a un framework gigante sin saber JavaScript base"
            language="javascript"
            wrongCode={`// Copiar código React sin comprender .map(), destructuring ni promesas`}
            errorText="Bloqueo constante ante cualquier error simple de JS dentro de JSX."
            fixedCode={`// Domina primero funciones flecha, .map/.filter, objetos y async/await;
// luego aprende React o TypeScript en una semana sin fricción.`}
            explanation="Todo React y Next.js es JavaScript estándar aplicando desestructuración, map y promesas."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Predice antes de ejecutar en qué orden saldrán tres mensajes mezclando console.log, Promise.resolve().then y setTimeout.",
              "Elige tu siguiente paso entre aprender TypeScript o React según quieras reforzar tipos primero o interfaces visuales."
            ]}
            solutionCode={`console.log("A");
Promise.resolve().then(() => console.log("B"));
setTimeout(() => console.log("C"), 0);
// Salida garantizada: A, luego B (microtarea), luego C (macrotarea)`}
            language="javascript"
            solutionOutput={`A
B
C`}
            solutionExplanation="Entender el Event Loop explica por qué las promesas siempre se resuelven antes que un setTimeout(..., 0)."
          />

          <ChapterCompleteButton
            guideSlug="javascript-es2026"
            chapterId="js-15"
            accentColor="amber"
            objective="Comprendes el Event Loop y ubicas el ecosistema moderno de frontend, backend, TypeScript y testing."
          />

          {/* ==================== 6 PROYECTOS ==================== */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-amber-600 shrink-0" /> 6 Proyectos Prácticos en JavaScript
          </h2>
          <p>
            Pon a prueba todo lo aprendido con estos <strong>6 proyectos progresivos</strong> listos para ejecutar y adaptar:
          </p>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora de propinas y división de cuenta</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function dividirCuenta(consumo, porcentajePropina, personas) {
  if (personas <= 0 || consumo < 0) return "Datos inválidos";
  const propina = consumo * (porcentajePropina / 100);
  const total = consumo + propina;
  return {
    total: Number(total.toFixed(2)),
    porPersona: Number((total / personas).toFixed(2)),
  };
}
console.log(dividirCuenta(120, 15, 4));`}
              language="javascript"
              title="proyecto_1_propinas.js"
              output="{ total: 138, porPersona: 34.5 }"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Lista de tareas en DOM + localStorage</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`let tareas = JSON.parse(localStorage.getItem("mis_tareas") ?? "[]");

function agregarTarea(texto) {
  const limpia = texto.trim();
  if (!limpia) return;
  tareas = [...tareas, { id: Date.now(), texto: limpia, hecha: false }];
  localStorage.setItem("mis_tareas", JSON.stringify(tareas));
}
agregarTarea("Repasar métodos de arrays");`}
              language="javascript"
              title="proyecto_2_tareas_dom.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Buscador en tiempo real sobre un catálogo</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const catalogo = [
  { nombre: "Curso Python", categoria: "Programación" },
  { nombre: "Teclado Mecánico", categoria: "Hardware" },
  { nombre: "Guía JavaScript", categoria: "Programación" },
];

function buscar(termino) {
  const q = termino.trim().toLowerCase();
  return catalogo.filter((item) => item.nombre.toLowerCase().includes(q));
}
console.log(buscar("script"));`}
              language="javascript"
              title="proyecto_3_buscador.js"
              output="[ { nombre: 'Guía JavaScript', categoria: 'Programación' } ]"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Consultor de países con fetch y async/await</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`async function buscarPais(nombre) {
  try {
    const res = await fetch(\`https://restcountries.com/v3.1/name/\${encodeURIComponent(nombre)}\`);
    if (!res.ok) throw new Error("País no encontrado");
    const [pais] = await res.json();
    console.log(pais.name.common, "| Capital:", pais.capital?.[0], "| Población:", pais.population);
  } catch (err) {
    console.log("Error:", err.message);
  }
}
buscarPais("peru");`}
              language="javascript"
              title="proyecto_4_paises_api.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Temporizador Pomodoro en JavaScript puro</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function iniciarTemporizador(segundos, alActualizar, alTerminar) {
  let restantes = segundos;
  const id = setInterval(() => {
    restantes--;
    alActualizar(restantes);
    if (restantes <= 0) {
      clearInterval(id);
      alTerminar();
    }
  }, 1000);
  return () => clearInterval(id);
}
iniciarTemporizador(3, (s) => console.log("Quedan:", s), () => console.log("¡Descanso!"));`}
              language="javascript"
              title="proyecto_5_pomodoro.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Mini gestor de gastos con resumen por categoría</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`const movimientos = [
  { categoria: "Comida", monto: 24 },
  { categoria: "Transporte", monto: 12 },
  { categoria: "Comida", monto: 18 },
];

const porCategoria = movimientos.reduce((acc, item) => {
  acc[item.categoria] = (acc[item.categoria] ?? 0) + item.monto;
  return acc;
}, {});

console.log(porCategoria);`}
              language="javascript"
              title="proyecto_6_gastos.js"
              output="{ Comida: 42, Transporte: 12 }"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> Glosario Técnico de JavaScript (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-amber-600 shrink-0" /> Preguntas Frecuentes sobre JavaScript
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-amber-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://developer.mozilla.org/es/docs/Web/JavaScript" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">MDN Web Docs — Documentación oficial de JavaScript en español <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://es.javascript.info/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">El Tutorial de JavaScript Moderno (javascript.info) <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://nodejs.org/en" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Node.js Official Website <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Trabajando con objetos JSON y respuestas fetch?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="javascript-es2026" />

          <div className="bg-amber-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Da el siguiente salto: TypeScript y React paso a paso
              </h2>
              <p className="text-amber-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Aplica estas mismas bases en aplicaciones con verificación estática de tipos en TypeScript o interfaces reactivas con React.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/typescript-maestro" className="no-underline bg-white text-amber-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-amber-50 transition-all shadow-lg flex items-center gap-2">
                  TypeScript desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/react-19-rsc" className="no-underline bg-amber-700 text-white border border-amber-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-amber-800 transition-all shadow-lg flex items-center gap-2">
                  React desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
