import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck, ChevronLeft, BookOpen, Code, Layers, Cpu, HelpCircle, ArrowRight,
  Wrench, FolderGit2, Rocket, ExternalLink, Server, Zap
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
  title: "TypeScript desde Cero: Guía Completa para Escribir JavaScript Tipado (2026)",
  description: "Aprende TypeScript desde cero paso a paso en 15 capítulos: instalación, tipos básicos, interfaces, narrowing, genéricos, Utility Types, APIs con Zod, React/Node y 6 proyectos prácticos.",
  openGraph: {
    title: "TypeScript desde Cero: Guía Completa para Escribir JavaScript Tipado (2026)",
    description: "Guía progresiva de TypeScript en 4 niveles con ejercicios resueltos, errores comunes, glosario y 6 proyectos reales.",
    url: "https://aldiadetodo.com/guias/typescript-maestro",
    type: "article",
    images: [{ url: '/images/guias/typescript.png' }]
  },
  alternates: { canonical: '/guias/typescript-maestro' },
};

const chapters = [
  { id: "01", label: "¿Qué es TypeScript y por qué evita errores?", href: "#que-es-ts" },
  { id: "02", label: "Instalación, tsc, tsx y tsconfig.json", href: "#instalacion-ts" },
  { id: "03", label: "Tipos básicos, arrays, any vs unknown", href: "#tipos-basicos" },
  { id: "04", label: "Tipado de funciones, opcionales y void", href: "#funciones-ts" },
  { id: "05", label: "Uniones |, literales y alias type", href: "#uniones-literales" },
  { id: "06", label: "Objetos, interface vs type y readonly", href: "#objetos-interfaces" },
  { id: "07", label: "Narrowing y uniones discriminadas", href: "#narrowing" },
  { id: "08", label: "Tuplas, as const y alternativas a enum", href: "#tuplas-enums" },
  { id: "09", label: "Clases en TypeScript e implements", href: "#clases-ts" },
  { id: "10", label: "Genéricos <T> explicados con ejemplos reales", href: "#genericos" },
  { id: "11", label: "Utility Types: Partial, Pick, Omit y Record", href: "#utility-types" },
  { id: "12", label: "Async/Await, fetch tipado y Zod en runtime", href: "#async-apis-ts" },
  { id: "13", label: "DOM, eventos y null seguro con strictNullChecks", href: "#dom-eventos-ts" },
  { id: "14", label: "Módulos, archivos .d.ts y strict: true", href: "#modulos-tsconfig" },
  { id: "15", label: "Ecosistema TypeScript: React, Node, Zod y ORMs", href: "#ecosistema-ts" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos de TypeScript",
    subtitle: "Por qué existe, compilación, tipos básicos, funciones y uniones",
    chapters: [
      { id: "ts-01", num: "01", label: "¿Qué es TypeScript?", href: "#que-es-ts" },
      { id: "ts-02", num: "02", label: "Instalación y tsconfig.json", href: "#instalacion-ts" },
      { id: "ts-03", num: "03", label: "Tipos primitivos y unknown", href: "#tipos-basicos" },
      { id: "ts-04", num: "04", label: "Funciones tipadas", href: "#funciones-ts" },
      { id: "ts-05", num: "05", label: "Uniones y literales", href: "#uniones-literales" },
    ],
  },
  {
    levelNumber: 2,
    title: "Estructuras y Seguridad",
    subtitle: "Interfaces, narrowing, tuplas, clases y genéricos",
    chapters: [
      { id: "ts-06", num: "06", label: "Objetos e interface vs type", href: "#objetos-interfaces" },
      { id: "ts-07", num: "07", label: "Narrowing y uniones discriminadas", href: "#narrowing" },
      { id: "ts-08", num: "08", label: "Tuplas y as const", href: "#tuplas-enums" },
      { id: "ts-09", num: "09", label: "Clases e implements", href: "#clases-ts" },
      { id: "ts-10", num: "10", label: "Genéricos <T>", href: "#genericos" },
    ],
  },
  {
    levelNumber: 3,
    title: "Productividad en Apps Reales",
    subtitle: "Utility Types, fetch + Zod, DOM y configuración estricta",
    chapters: [
      { id: "ts-11", num: "11", label: "Utility Types esenciales", href: "#utility-types" },
      { id: "ts-12", num: "12", label: "APIs tipadas y Zod", href: "#async-apis-ts" },
      { id: "ts-13", num: "13", label: "DOM, eventos y null seguro", href: "#dom-eventos-ts" },
      { id: "ts-14", num: "14", label: "Módulos, .d.ts y strict", href: "#modulos-tsconfig" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema TypeScript",
    subtitle: "React/Next.js, Node/NestJS, Zod y Prisma/Drizzle",
    chapters: [
      { id: "ts-15", num: "15", label: "Ecosistema TS profesional", href: "#ecosistema-ts" },
    ],
  },
];

const glossaryTerms = [
  { term: "Compilación / Transpilación", definition: "Proceso en el que tsc convierte archivos .ts con anotaciones de tipos en JavaScript estándar (.js) comprensible por navegadores y Node.", example: "npx tsc --noEmit" },
  { term: "Inferencia de tipos", definition: "Capacidad de TypeScript de deducir el tipo automáticamente cuando inicializas una variable sin escribir : tipo manualmente.", example: "const edad = 28; // infiere number" },
  { term: "any", definition: "Tipo de escape que desactiva toda comprobación de tipos sobre esa variable; conviene evitarlo salvo migraciones temporales.", example: "let dato: any = 5; // peligroso" },
  { term: "unknown", definition: "Alternativa segura a any: acepta cualquier valor pero obliga a comprobar su tipo antes de usarlo.", example: "if (typeof x === 'string') x.trim();" },
  { term: "Union Type (|)", definition: "Permite que un valor acepte dos o más tipos posibles definidos de forma explícita.", example: "type ID = string | number;" },
  { term: "Literal Type", definition: "Tipo restringido a valores exactos concretos en lugar de cualquier texto o número general.", example: "type Rol = 'admin' | 'user';" },
  { term: "interface", definition: "Contrato descriptivo para definir la forma de objetos y clases; permite extenderse fácilmente.", example: "interface User { id: number; name: string; }" },
  { term: "type alias", definition: "Nombre reutilizable para cualquier tipo: objetos, uniones, tuplas o firmas de funciones.", example: "type Estado = 'idle' | 'ok';" },
  { term: "readonly", definition: "Modificador que impide reasignar una propiedad o modificar un array en tiempo de compilación.", example: "readonly id: string;" },
  { term: "Narrowing", definition: "Estrechar una unión amplia hacia un tipo concreto usando typeof, in, instanceof o if.", example: "if ('error' in res) return res.error;" },
  { term: "Discriminated Union", definition: "Patrón de objetos que comparten una propiedad literal común (ej. status o kind) para decidir casos sin fallos.", example: "{ status: 'ok'; data: T } | { status: 'err'; msg: string }" },
  { term: "Tupla", definition: "Array de longitud fija y tipos ordenados por posición exacta.", example: "const par: [string, number] = ['edad', 30];" },
  { term: "as const", definition: "Aserción constante que congela literales exactos y arrays como solo lectura.", example: "const ROLES = ['admin', 'editor'] as const;" },
  { term: "Genérico (<T>)", definition: "Parámetro de tipo reutilizable que adapta funciones, clases o respuestas API al tipo real recibido.", example: "function primero<T>(arr: T[]): T { return arr[0]; }" },
  { term: "Partial<T> / Pick / Omit", definition: "Utility Types nativos para transformar tipos existentes haciéndolos opcionales o eligiendo/quitando campos.", example: "type UpdateUser = Partial<User>;" },
  { term: "Record<K, V>", definition: "Tipo de mapa u objeto cuyas claves pertenecen a K y sus valores a V.", example: "const notas: Record<string, number> = { ana: 9 };" },
  { term: "strict: true", definition: "Opción maestra de tsconfig.json que activa strictNullChecks, noImplicitAny y máxima seguridad.", example: '"strict": true' },
  { term: "Validación Runtime (Zod)", definition: "Verificación de datos reales cuando llegan en ejecución desde APIs o formularios, ya que los tipos TS desaparecen al compilar.", example: "const user = UserSchema.parse(json);" }
];

const faqs = [
  {
    q: "¿Los navegadores ejecutan TypeScript directamente?",
    a: "Todavía no de forma universal; tanto en el navegador como en producción TypeScript se compila a JavaScript limpio eliminando los tipos. Herramientas actuales como Vite, Next.js y tsx hacen esa conversión al instante en milisegundos."
  },
  {
    q: "¿Necesito anotar manualmente : string y : number en cada línea?",
    a: "No. TypeScript tiene una inferencia excelente: si escribes const nombre = 'Ana', ya sabe que es string. Por claridad basta anotar parámetros de funciones, retornos públicos complejos e interfaces de objetos."
  },
  {
    q: "¿TypeScript reemplaza las validaciones con Zod o if en formularios y APIs?",
    a: "No, se complementan. TypeScript protege tu código mientras programas, pero al compilar a JavaScript sus tipos desaparecen. Lo que envía un usuario o una API externa en tiempo de ejecución debe validarse con if o librerías como Zod."
  },
  {
    q: "¿Debo usar interface o type para objetos?",
    a: "Para objetos simples ambos sirven casi igual. Por convención muchos equipos usan interface para objetos/contratos y type para uniones ('loading' | 'ready'), tuplas y Utility Types."
  },
  {
    q: "¿Puedo migrar un proyecto JavaScript poco a poco sin reescribir todo?",
    a: "Sí. Puedes activar allowJs: true en tsconfig.json e ir renombrando archivos críticos de .js a .ts empezando por modelos de datos y funciones utilitarias."
  },
  {
    q: "¿Qué hace realmente 'strict': true?",
    a: "Activa varias reglas protectoras clave, sobre todo impedir usar null/undefined por accidente (strictNullChecks) y prohibir parámetros con tipo implícito any. Empezar proyectos nuevos con strict: true evita dolores futuros."
  },
  {
    q: "¿Es mejor usar enum o uniones de strings + as const?",
    a: "En TypeScript moderno casi siempre conviene usar uniones literales ('pendiente' | 'pagado') o un objeto con as const, porque generan menos código JavaScript extra y se integran mejor con JSON."
  },
  {
    q: "¿Por qué tantas ofertas piden TypeScript en React y Node.js?",
    a: "Porque en equipos de 2 o más personas el autocompletado del editor y la detección temprana de errores al renombrar un campo ahorran horas de depuración en producción."
  }
];

export default function GuiaTypeScriptCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'TypeScript desde Cero: Guía Completa para Escribir JavaScript Tipado (2026)',
    description: 'Manual práctico de TypeScript en 15 capítulos y 4 niveles con ejercicios resueltos, genéricos, Zod, React/Node y 6 proyectos reales.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/typescript-maestro',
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
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            TypeScript desde Cero: <span className="text-blue-600">JavaScript Seguro y Escalable</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Aprende a evitar errores tontos antes de ejecutar tu código: 15 capítulos progresivos desde tipos básicos hasta genéricos, APIs con Zod, React/Node y 6 proyectos reales.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-blue-600" /> 15 capítulos progresivos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-blue-600" /> Nivel: Principiante a Pro</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-blue-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-blue-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="TypeScript desde Cero: Guía Completa" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/typescript.png" alt="Guía completa de TypeScript desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-blue-500 pl-6 bg-blue-50/70 py-6 rounded-r-3xl pr-6">
            Si alguna vez sufriste en JavaScript un &quot;Cannot read properties of undefined&quot; en producción, TypeScript es exactamente el cinturón de seguridad que detecta ese fallo al instante dentro de tu editor.
          </p>

          <GuideProgressIndex guideSlug="typescript-maestro" levels={levels} accentColor="blue" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de TypeScript</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: qué aporta, configuración inicial, tipos básicos, funciones y uniones.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-ts" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 1. ¿Qué es TypeScript y por qué evita errores?
          </h2>
          <p>
            <strong>Introducción:</strong> TypeScript es un superconjunto de JavaScript creado por Microsoft que añade <strong>comprobación estática de tipos</strong>. Todo archivo válido de JavaScript es válido en TypeScript, pero TypeScript te avisa con líneas rojas en VS Code antes de abrir el navegador si pasaste un texto donde iba un número o te equivocaste al escribir el nombre de una propiedad.
          </p>
          <CodeBlock
            code={`// En JS normal este error solo explota cuando el cliente entra a pagar:
// function total(precio, cantidad) { return precio * cantidad; }
// total("20 euros", 3) -> NaN

// En TypeScript el editor bloquea el error al escribir:
function calcularTotal(precio: number, cantidad: number): number {
  return precio * cantidad;
}
console.log("Total:", calcularTotal(25, 3));`}
            language="typescript"
            title="ventaja_typescript.ts"
            output="Total: 75"
          />
          <CodeBlock
            code={`// Autocompletado inteligente: TS sabe qué métodos tiene cada variable
const saludo: string = "Hola TypeScript";
console.log(saludo.toUpperCase());`}
            language="typescript"
            title="autocompletado.ts"
            output="HOLA TYPESCRIPT"
          />

          <MistakeCard
            title="Pensar que los tipos añaden peso o lentitud a la página final"
            language="typescript"
            wrongCode={`// Creer que el navegador tiene que leer interfaces y tipos en tiempo real`}
            errorText="Mito común: los tipos solo existen en desarrollo."
            fixedCode={`// Al compilar a JS, "const n: number = 5" se transforma simplemente en "const n = 5;"`}
            explanation="Todas las anotaciones : number o interface desaparecen al compilar. Tu app final pesa igual y corre igual de rápido, pero con menos errores."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Explica con tus palabras la diferencia entre un error detectado en tiempo de compilación (editor) y uno en tiempo de ejecución (navegador).",
              "Anota qué parte del código calcularTotal(precio: number) desaparecerá cuando se compile a JavaScript."
            ]}
            solutionCode={`// Código TypeScript:
const producto: string = "Monitor";
// Resultado compilado a JavaScript puro:
// const producto = "Monitor";`}
            language="typescript"
            solutionExplanation="TypeScript elimina las etiquetas de tipo tras comprobar que todo encaja correctamente."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-01" accentColor="blue" objective="Comprendes cómo TypeScript protege tu JavaScript antes de ejecutarlo." />

          {/* CAP 2 */}
          <h2 id="instalacion-ts" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 2. Instalación, tsc, tsx y tsconfig.json
          </h2>
          <p>
            <strong>Introducción:</strong> Configurar TypeScript en un proyecto nuevo toma menos de un minuto usando Node.js y npm.
          </p>
          <CodeBlock
            code={`mkdir proyecto-ts && cd proyecto-ts
npm init -y
npm install -D typescript tsx @types/node
npx tsc --init`}
            language="bash"
            title="Inicializar proyecto TypeScript"
            output="Created a new tsconfig.json"
          />
          <CodeBlock
            code={`# Ejecutar directamente un archivo .ts sin pasos manuales usando tsx:
npx tsx index.ts

# Comprobar errores de tipos sin generar archivos extra:
npx tsc --noEmit`}
            language="bash"
            title="Ejecutar y verificar tipos"
            output="Hola desde TypeScript!"
          />

          <MistakeCard
            title="Ejecutar 'node archivo.ts' en versiones antiguas esperando que entienda tipos complejos"
            language="bash"
            wrongCode={`node src/app.ts   # Falla si usas interfaces o sintaxis TS sin herramienta previa`}
            errorText="SyntaxError: Unexpected identifier / Missing initializer"
            fixedCode={`npx tsx src/app.ts   # O compilar con npx tsc && node dist/app.js`}
            explanation="Mientras Vite o Next.js compilan automáticamente tus .ts, en terminal te conviene usar tsx en desarrollo o compilar con tsc."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Crea una carpeta practica-ts e inicializa package.json, typescript y tsx.",
              "Crea un archivo hola.ts con console.log('Listo') y ejecútalo con npx tsx hola.ts."
            ]}
            solutionCode={`const lenguaje: string = "TypeScript";
console.log(\`Entorno listo con \${lenguaje}\`);`}
            language="typescript"
            solutionOutput="Entorno listo con TypeScript"
            solutionExplanation="tsx combina ejecución rápida con soporte nativo para módulos .ts modernos."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-02" accentColor="blue" objective="Sabes inicializar tsconfig.json, verificar tipos con tsc --noEmit y correr scripts con tsx." />

          {/* CAP 3 */}
          <h2 id="tipos-basicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 3. Tipos básicos, arrays, any vs unknown
          </h2>
          <p>
            <strong>Introducción:</strong> Conoce los tipos primitivos esenciales, cómo tipar arrays correctamente y por qué <code>unknown</code> es siempre mejor que <code>any</code>.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo TS</th>
                  <th>Descripción</th>
                  <th>Ejemplo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>string</code> / <code>number</code> / <code>boolean</code></td>
                  <td>Tipos primitivos cotidianos</td>
                  <td><code>let activo: boolean = true;</code></td>
                </tr>
                <tr>
                  <td><code>string[]</code> / <code>Array&lt;number&gt;</code></td>
                  <td>Arrays homogéneos de un tipo</td>
                  <td><code>const ids: number[] = [1, 2, 3];</code></td>
                </tr>
                <tr>
                  <td><code>unknown</code> vs <code>any</code></td>
                  <td><code>unknown</code> exige verificar antes de usar; <code>any</code> apaga TS</td>
                  <td><code>if (typeof x === &quot;string&quot;) x.trim();</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Inferencia automática + anotaciones en arrays
const ciudad = "Sevilla";           // TS infiere string automáticamente
const precios: number[] = [12.5, 40, 8.9];
const etiquetas: string[] = ["nuevo", "oferta"];

// Uso seguro de unknown frente a datos externos:
function imprimirMayus(valor: unknown) {
  if (typeof valor === "string") {
    console.log(valor.toUpperCase());
  } else {
    console.log("El dato no es texto válido.");
  }
}
imprimirMayus("hola mundo");`}
            language="typescript"
            title="tipos_y_unknown.ts"
            output="HOLA MUNDO"
          />
          <CodeBlock
            code={`// Evita inicializar arrays vacíos sin tipo si tienen strict activo
const nombres: string[] = [];
nombres.push("Lucía");
console.log(nombres);`}
            language="typescript"
            title="array_vacio_tipado.ts"
            output="[ 'Lucía' ]"
          />

          <MistakeCard
            title="Abusar de any para silenciar mensajes del compilador"
            language="typescript"
            wrongCode={`function procesar(dato: any) {
  return dato.metodoInexistente();  // TS te deja pasar -> explota al ejecutar
}`}
            errorText="TypeError: dato.metodoInexistente is not a function"
            fixedCode={`function procesar(dato: unknown) {
  if (typeof dato === "string") return dato.trim();
  return "";
}`}
            explanation="any desactiva la protección de TypeScript en esa variable y contamina todo lo que toque. unknown te protege obligando a comprobar qué contiene."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Declara una variable edades como array de números con 3 valores y otra colores como array de strings.",
              "Escribe una función mostrarLongitud(x: unknown) que imprima x.length solo cuando x sea string."
            ]}
            solutionCode={`const edades: number[] = [18, 25, 32];
const colores: string[] = ["azul", "verde"];

function mostrarLongitud(x: unknown) {
  if (typeof x === "string") {
    console.log("Longitud:", x.length);
  }
}
mostrarLongitud("TypeScript");`}
            language="typescript"
            solutionOutput="Longitud: 10"
            solutionExplanation="Comprobar typeof x === 'string' desbloquea de inmediato las propiedades seguras de cadena."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-03" accentColor="blue" objective="Tipas primitivos y arrays con seguridad, aprovechando inferencia y prefiriendo unknown sobre any." />

          {/* CAP 4 */}
          <h2 id="funciones-ts" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600 shrink-0" /> 4. Tipado de funciones, opcionales y void
          </h2>
          <p>
            <strong>Introducción:</strong> Las funciones son el punto más rentable para colocar tipos: garantizan que quien llama a tu función entrega los datos correctos y recibe el resultado esperado.
          </p>
          <CodeBlock
            code={`// Parámetros obligatorios, opcionales (?) y con valor por defecto
function crearSaludo(nombre: string, titulo?: string): string {
  return titulo ? \`Hola, \${titulo} \${nombre}\` : \`Hola, \${nombre}\`;
}

// void indica que la función realiza una acción (imprimir/guardar) sin retornar valor
function registrarLog(mensaje: string): void {
  console.log("[LOG]", mensaje);
}

console.log(crearSaludo("Martín"));
console.log(crearSaludo("Gómez", "Dra."));
registrarLog("Sesión iniciada");`}
            language="typescript"
            title="funciones_tipadas.ts"
            output={`Hola, Martín
Hola, Dra. Gómez
[LOG] Sesión iniciada`}
          />
          <CodeBlock
            code={`// Tipado limpio en arrow functions y callbacks
const aplicarIVA = (monto: number, tasa: number = 0.21): number => {
  return Number((monto * (1 + tasa)).toFixed(2));
};
console.log("Con IVA:", aplicarIVA(100));`}
            language="typescript"
            title="arrow_tipada.ts"
            output="Con IVA: 121"
          />

          <MistakeCard
            title="Colocar un parámetro opcional antes de uno obligatorio"
            language="typescript"
            wrongCode={`function enviar(asunto?: string, correo: string) {  // Orden inválido
  console.log(correo, asunto);
}`}
            errorText="TS1016: A required parameter cannot follow an optional parameter."
            fixedCode={`function enviar(correo: string, asunto?: string) {
  console.log(correo, asunto ?? "(Sin asunto)");
}`}
            explanation="Los parámetros opcionales (?) siempre deben ir al final después de todos los obligatorios."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Crea una función calcularArea(base: number, altura: number): number.",
              "Añade una segunda función notificar(mensaje: string, urgente?: boolean): void que imprima con prefijo '[URGENTE]' si urgente es true."
            ]}
            solutionCode={`function calcularArea(base: number, altura: number): number {
  return base * altura;
}

function notificar(mensaje: string, urgente: boolean = false): void {
  console.log(urgente ? \`[URGENTE] \${mensaje}\` : mensaje);
}

console.log("Área:", calcularArea(5, 4));
notificar("Copia completada", true);`}
            language="typescript"
            solutionOutput={`Área: 20
[URGENTE] Copia completada`}
            solutionExplanation="Los parámetros con valor por defecto también se vuelven opcionales para quien llama a la función."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-04" accentColor="blue" objective="Defines firmas claras en funciones con tipos de entrada, retorno explícito, opcionales ? y void." />

          {/* CAP 5 */}
          <h2 id="uniones-literales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 5. Uniones |, literales y alias type
          </h2>
          <p>
            <strong>Introducción:</strong> Muchas variables reales no aceptan &quot;cualquier texto del mundo&quot;; solo admiten tres opciones exactas (<code>&quot;pendiente&quot; | &quot;pagado&quot; | &quot;cancelado&quot;</code>) o un ID que puede ser número o texto.
          </p>
          <CodeBlock
            code={`type Identificador = string | number;
type EstadoPedido = "pendiente" | "enviado" | "entregado";

let idUsuario: Identificador = "usr_901";
idUsuario = 901;

let estado: EstadoPedido = "enviado";
console.log("ID:", idUsuario, "| Estado:", estado);`}
            language="typescript"
            title="uniones_y_literales.ts"
            output="ID: 901 | Estado: enviado"
          />
          <CodeBlock
            code={`// Uniones literales en parámetros previenen faltas de ortografía al instante
type Tema = "claro" | "oscuro";
function cambiarTema(tema: Tema) {
  console.log("Tema aplicado:", tema);
}
cambiarTema("oscuro");`}
            language="typescript"
            title="literales_seguros.ts"
            output="Tema aplicado: oscuro"
          />

          <QuickCheckQuiz
            question='Dado type Prioridad = "baja" | "media" | "alta", ¿qué ocurre al pasar prioridad = "urgente"?'
            options={[
              "TypeScript lo convierte automáticamente a 'alta'",
              "TypeScript marca error de compilación porque 'urgente' no pertenece a la unión",
              "Solo falla en ejecución",
              "Agrega 'urgente' al tipo"
            ]}
            correctIndex={1}
            explanation="Los tipos literales restringen exactamente las cadenas permitidas y bloquean erratas antes de ejecutar."
          />

          <MistakeCard
            title="Intentar llamar .toUpperCase() directo sobre string | number sin verificar"
            language="typescript"
            wrongCode={`function imprimirId(id: string | number) {
  console.log(id.toUpperCase());  // ¡number no tiene toUpperCase!
}`}
            errorText="Property 'toUpperCase' does not exist on type 'string | number'."
            fixedCode={`function imprimirId(id: string | number) {
  console.log(typeof id === "string" ? id.toUpperCase() : id);
}`}
            explanation="Cuando una variable es unión, solo puedes usar métodos comunes a ambos tipos salvo que verifiques cuál es primero."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Define un type MetodoPago con valores 'tarjeta', 'transferencia' o 'efectivo'.",
              "Crea una función procesarPago(monto: number, metodo: MetodoPago) que imprima ambos datos."
            ]}
            solutionCode={`type MetodoPago = "tarjeta" | "transferencia" | "efectivo";
function procesarPago(monto: number, metodo: MetodoPago) {
  console.log(\`Cobrado \$\${monto} mediante \${metodo}\`);
}
procesarPago(49.9, "tarjeta");`}
            language="typescript"
            solutionOutput="Cobrado $49.9 mediante tarjeta"
            solutionExplanation="Los alias literales convierten erratas de escritura en errores detectados al instante."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-05" accentColor="blue" objective="Modelas estados finitos y múltiples entradas válidas usando alias type, | y literales exactos." />

          {/* NIVEL 2 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Estructuras y Seguridad</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: interfaces, narrowing, tuplas, clases y genéricos.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="objetos-interfaces" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> 6. Objetos, interface vs type y readonly
          </h2>
          <p>
            <strong>Introducción:</strong> Con <code>interface</code> o <code>type</code> describes la forma exacta de usuarios, productos o facturas, marcando qué campos son obligatorios, opcionales (<code>?</code>) o de solo lectura (<code>readonly</code>).
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Característica</th>
                  <th><code>interface</code></th>
                  <th><code>type</code></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Objetos y clases (<code>implements</code>)</td>
                  <td>Excelente, muy legible</td>
                  <td>También compatible</td>
                </tr>
                <tr>
                  <td>Uniones literales y tuplas</td>
                  <td>No permitido directamente</td>
                  <td>Ideal (<code>&quot;a&quot; | &quot;b&quot;</code>, <code>[number, string]</code>)</td>
                </tr>
                <tr>
                  <td>Extensión</td>
                  <td><code>interface B extends A</code></td>
                  <td>Intersección <code>A &amp; B</code></td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`interface Usuario {
  readonly id: number;     // No se puede sobrescribir después
  nombre: string;
  email: string;
  telefono?: string;       // Opcional
}

const admin: Usuario = {
  id: 1,
  nombre: "Elena",
  email: "elena@aldiadetodo.com",
};
console.log(admin.nombre, "| Tel:", admin.telefono ?? "N/A");`}
            language="typescript"
            title="interfaces_objetos.ts"
            output="Elena | Tel: N/A"
          />
          <CodeBlock
            code={`// Herencia limpia con extends en interfaces
interface Empleado extends Usuario {
  puesto: string;
}
const dev: Empleado = { id: 2, nombre: "Carlos", email: "c@dev.com", puesto: "Frontend" };
console.log(dev.nombre, "-", dev.puesto);`}
            language="typescript"
            title="extender_interface.ts"
            output="Carlos - Frontend"
          />

          <MistakeCard
            title="Intentar sobrescribir una propiedad readonly tras crear el objeto"
            language="typescript"
            wrongCode={`const u: Usuario = { id: 10, nombre: "Ana", email: "a@mail.com" };
u.id = 99;  // Prohibido por readonly`}
            errorText="TS2540: Cannot assign to 'id' because it is a read-only property."
            fixedCode={`// Crea una nueva copia si de verdad cambian campos editables:
u.nombre = "Ana María";`}
            explanation="readonly protege identificadores únicos o fechas de creación frente a cambios accidentales en memoria."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Define una interface Articulo con readonly slug: string, titulo: string, vistas: number y resumen?: string.",
              "Instancia un objeto de tipo Articulo e imprime sus propiedades."
            ]}
            solutionCode={`interface Articulo {
  readonly slug: string;
  titulo: string;
  vistas: number;
  resumen?: string;
}
const post: Articulo = { slug: "guia-ts", titulo: "Guía TypeScript", vistas: 120 };
console.log(post.titulo, post.vistas);`}
            language="typescript"
            solutionOutput="Guía TypeScript 120"
            solutionExplanation="Marcar slug como readonly protege claves críticas de enrutamiento."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-06" accentColor="blue" objective="Modelas objetos complejos con interface, extiende contratos con extends y proteges campos con readonly." />

          {/* CAP 7 */}
          <h2 id="narrowing" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 7. Narrowing y uniones discriminadas
          </h2>
          <p>
            <strong>Introducción:</strong> El patrón más potente de TypeScript para estados de carga, respuestas de APIs o formularios son las <strong>uniones discriminadas</strong> junto al refinamiento automático (<em>narrowing</em>).
          </p>
          <CodeBlock
            code={`type RespuestaAPI =
  | { estado: "cargando" }
  | { estado: "exito"; datos: string[] }
  | { estado: "error"; mensaje: string };

function renderizar(res: RespuestaAPI) {
  switch (res.estado) {
    case "cargando":
      console.log("Cargando resultados...");
      break;
    case "exito":
      console.log("Recibidos:", res.datos.join(", "));
      break;
    case "error":
      console.log("Fallo:", res.mensaje);
      break;
  }
}
renderizar({ estado: "exito", datos: ["TS", "React"] });`}
            language="typescript"
            title="union_discriminada.ts"
            output="Recibidos: TS, React"
          />
          <CodeBlock
            code={`// Operador 'in' para distinguir objetos distintos sin campo estado
type Pez = { nadar: () => void };
type Pajaro = { volar: () => void };

function mover(animal: Pez | Pajaro) {
  if ("nadar" in animal) animal.nadar();
  else animal.volar();
}
mover({ nadar: () => console.log("Nadando en el río") });`}
            language="typescript"
            title="narrowing_con_in.ts"
            output="Nadando en el río"
          />

          <QuickCheckQuiz
            question="¿Por qué usar { estado: 'exito', datos } | { estado: 'error', mensaje } es superior a { cargando: boolean; datos?: any; error?: string }?"
            options={[
              "Hace el archivo más largo sin motivo",
              "Imposibilita estados imposibles (como cargando=true y error presente a la vez) y da autocompletado exacto en cada case",
              "Solo funciona en Angular",
              "Evita usar switch"
            ]}
            correctIndex={1}
            explanation="Con uniones discriminadas TypeScript sabe exactamente qué propiedades existen en cada rama, eliminando decenas de comprobaciones ? innecesarias."
          />

          <MistakeCard
            title="No cubrir todos los casos de una unión en un switch o retorno"
            language="typescript"
            wrongCode={`function describir(e: "ok" | "error" | "vacio"): string {
  switch (e) {
    case "ok": return "Todo bien";
    case "error": return "Fallo";
  } // Falta "vacio": retorna undefined implícitamente
}`}
            errorText="TS2366: Function lacks ending return statement and return type does not include 'undefined'."
            fixedCode={`function describir(e: "ok" | "error" | "vacio"): string {
  switch (e) {
    case "ok": return "Todo bien";
    case "error": return "Fallo";
    case "vacio": return "Sin datos";
  }
}`}
            explanation="TypeScript detecta al instante si olvidaste manejar algún estado nuevo cuando amplías una unión."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Crea una unión discriminada Forma = { tipo: 'cuadrado'; lado: number } | { tipo: 'circulo'; radio: number }.",
              "Escribe calcularAreaForma(f: Forma): number usando switch (f.tipo)."
            ]}
            solutionCode={`type Forma =
  | { tipo: "cuadrado"; lado: number }
  | { tipo: "circulo"; radio: number };

function calcularAreaForma(f: Forma): number {
  switch (f.tipo) {
    case "cuadrado": return f.lado * f.lado;
    case "circulo": return Number((Math.PI * f.radio ** 2).toFixed(2));
  }
}
console.log(calcularAreaForma({ tipo: "circulo", radio: 3 }));`}
            language="typescript"
            solutionOutput="28.27"
            solutionExplanation="Al comprobar f.tipo, TypeScript desbloquea f.lado únicamente dentro del primer case y f.radio en el segundo."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-07" accentColor="blue" objective="Usas narrowing (typeof, in, switch) y uniones discriminadas para eliminar estados imposibles." />

          {/* CAP 8 */}
          <h2 id="tuplas-enums" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 8. Tuplas, as const y alternativas limpias a enum
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un array siempre tiene exactamente dos o tres elementos de tipos concretos (como unas coordenadas <code>[lat, lng]</code> o el retorno <code>[valor, setValor]</code> de React), usas una <strong>tupla</strong>.
          </p>
          <CodeBlock
            code={`// Tupla con posición y tipos exactos
const coordenada: [number, number] = [-12.0464, -77.0428];
const respuestaHTTP: [number, string] = [200, "OK"];

console.log("Latitud:", coordenada[0], "| Estado:", respuestaHTTP[1]);`}
            language="typescript"
            title="tuplas_exactas.ts"
            output="Latitud: -12.0464 | Estado: OK"
          />
          <CodeBlock
            code={`// Alternativa moderna y ligera frente a enum tradicional: objeto + as const
const ROLES = {
  ADMIN: "admin",
  EDITOR: "editor",
  LECTOR: "lector",
} as const;

type Rol = (typeof ROLES)[keyof typeof ROLES]; // "admin" | "editor" | "lector"
const miRol: Rol = ROLES.EDITOR;
console.log("Rol asignado:", miRol);`}
            language="typescript"
            title="as_const_sin_enum.ts"
            output="Rol asignado: editor"
          />

          <MistakeCard
            title="Olvidar as const y dejar que TS infiera string general en vez del valor literal"
            language="typescript"
            wrongCode={`const config = { modo: "produccion" };
// TS infiere modo: string -> demasiado amplio para un tipo literal`}
            errorText="Error de tipo al pasarlo a una función que espera 'desarrollo' | 'produccion'."
            fixedCode={`const config = { modo: "produccion" } as const;
// Ahora modo tiene el tipo literal exacto "produccion"`}
            explanation="as const congela el objeto y conserva los literales exactos en lugar de generalizarlos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Define una tupla EntradaMenu = [string, number] para almacenar nombre de plato y precio.",
              "Crea un arreglo CONSTANTE de categorías usando as const y deriva un tipo a partir de él."
            ]}
            solutionCode={`type EntradaMenu = [string, number];
const plato: EntradaMenu = ["Ceviche", 16.5];

const CATEGORIAS = ["Tech", "Salud", "Finanzas"] as const;
type Categoria = (typeof CATEGORIAS)[number];
const cat: Categoria = "Tech";
console.log(plato[0], cat);`}
            language="typescript"
            solutionOutput="Ceviche Tech"
            solutionExplanation="(typeof ARR)[number] extrae automáticamente la unión de todos los valores literales del array constante."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-08" accentColor="blue" objective="Defines tuplas exactas y patrones constantes con as const evitando enums pesados." />

          {/* CAP 9 */}
          <h2 id="clases-ts" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600 shrink-0" /> 9. Clases en TypeScript e implements
          </h2>
          <p>
            <strong>Introducción:</strong> TypeScript enriquece las clases de JavaScript con modificadores de visibilidad (<code>public</code>, <code>private</code>) y contratos <code>implements</code> para garantizar que toda clase cumpla una interfaz.
          </p>
          <CodeBlock
            code={`interface Imprimible {
  resumen(): string;
}

class Factura implements Imprimible {
  constructor(
    public readonly numero: string,
    private total: number
  ) {}

  aplicarCargo(monto: number): void {
    if (monto > 0) this.total += monto;
  }

  resumen(): string {
    return \`Factura #\${this.numero} -> \$\${this.total.toFixed(2)}\`;
  }
}

const f = new Factura("F-104", 120);
f.aplicarCargo(30);
console.log(f.resumen());`}
            language="typescript"
            title="clases_implements.ts"
            output="Factura #F-104 -> $150.00"
          />
          <CodeBlock
            code={`// Atajo parameter properties: declarar public/private en constructor crea el campo solo
class Punto {
  constructor(public x: number, public y: number) {}
}
const p = new Punto(3, 4);
console.log("Punto:", p.x, p.y);`}
            language="typescript"
            title="constructor_conciso.ts"
            output="Punto: 3 4"
          />

          <MistakeCard
            title="Acceder desde fuera a un campo marcado como private"
            language="typescript"
            wrongCode={`console.log(f.total);  // total es private dentro de Factura`}
            errorText="TS2341: Property 'total' is private and only accessible within class 'Factura'."
            fixedCode={`console.log(f.resumen());  // Accede mediante métodos públicos seguros`}
            explanation="private evita que código externo corrompa saldos o totales internos saltándose las reglas de validación de tu clase."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Crea una interfaz Guardable con método guardar(): boolean.",
              "Implementa la clase Borrador implements Guardable con una propiedad privada contenido."
            ]}
            solutionCode={`interface Guardable {
  guardar(): boolean;
}
class Borrador implements Guardable {
  constructor(private contenido: string) {}
  guardar(): boolean {
    return this.contenido.trim().length > 0;
  }
}
console.log("¿Guardado?:", new Borrador("Notas").guardar());`}
            language="typescript"
            solutionOutput="¿Guardado?: true"
            solutionExplanation="implements obliga al compilador a verificar que la clase no olvide ningún método del contrato."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-09" accentColor="blue" objective="Construyes clases limpias con visibilidad public/private y contratos implements." />

          {/* CAP 10 */}
          <h2 id="genericos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 10. Genéricos &lt;T&gt; explicados con ejemplos reales
          </h2>
          <p>
            <strong>Introducción:</strong> Piensa en <code>&lt;T&gt;</code> como un &quot;parámetro para tipos&quot;: permite escribir una sola función o contenedor reutilizable que conserva exactamente el tipo de dato que recibió sin perder autocompletado ni usar <code>any</code>.
          </p>
          <CodeBlock
            code={`// Sin genéricos tendrías que duplicar la función o usar any:
function obtenerPrimero<T>(lista: T[]): T | undefined {
  return lista[0];
}

const primerNumero = obtenerPrimero([10, 20, 30]);         // infiere number | undefined
const primeraPalabra = obtenerPrimero(["TS", "Python"]);  // infiere string | undefined

console.log(primerNumero, primeraPalabra?.toLowerCase());`}
            language="typescript"
            title="genericos_funcion.ts"
            output="10 ts"
          />
          <CodeBlock
            code={`// Interfaz genérica ideal para envolver respuestas paginadas de tu API:
interface RespuestaPaginada<T> {
  pagina: number;
  items: T[];
}

const respuestaUsuarios: RespuestaPaginada<{ nombre: string }> = {
  pagina: 1,
  items: [{ nombre: "Laura" }],
};
console.log(respuestaUsuarios.items[0].nombre);`}
            language="typescript"
            title="interfaz_generica.ts"
            output="Laura"
          />

          <QuickCheckQuiz
            question="Si llamas obtenerPrimero([true, false]), ¿qué tipo deduce TypeScript para T?"
            options={[
              "any",
              "boolean",
              "string",
              "unknown"
            ]}
            correctIndex={1}
            explanation="TypeScript observa el array de entrada boolean[] e infiere automáticamente T = boolean, devolviendo boolean | undefined."
          />

          <MistakeCard
            title="Olvidar restricción (extends) cuando el genérico necesita leer una propiedad como .length"
            language="typescript"
            wrongCode={`function medir<T>(x: T) {
  return x.length;  // Error: T podría ser un número o boolean sin .length
}`}
            errorText="TS2339: Property 'length' does not exist on type 'T'."
            fixedCode={`function medir<T extends { length: number }>(x: T): number {
  return x.length;  // Funciona con strings y arrays de forma segura
}
console.log(medir([1, 2, 3]), medir("Hola"));`}
            explanation="Añadir extends { length: number } acepta únicamente tipos que garanticen poseer longitud numérica."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Escribe una función envolverEnArray<T>(valor: T): T[] que devuelva [valor].",
              "Define un type Caja<T> = { contenido: T } y úsalo con un número y luego con un objeto."
            ]}
            solutionCode={`function envolverEnArray<T>(valor: T): T[] {
  return [valor];
}
type Caja<T> = { contenido: T };

const cajaNum: Caja<number> = { contenido: 42 };
console.log(envolverEnArray("hola"), cajaNum.contenido);`}
            language="typescript"
            solutionOutput="[ 'hola' ] 42"
            solutionExplanation="Los genéricos evitan copiar tipos y funciones repetidas manteniendo seguridad completa."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-10" accentColor="blue" objective="Creas funciones e interfaces genéricas <T> con inferencia automática y restricciones extends." />

          {/* NIVEL 3 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Productividad en Aplicaciones Reales</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: Utility Types, APIs con Zod, DOM seguro y tsconfig profesional.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="utility-types" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600 shrink-0" /> 11. Utility Types: Partial, Pick, Omit y Record
          </h2>
          <p>
            <strong>Introducción:</strong> No dupliques interfaces cuando creas formularios de edición o respuestas públicas sin contraseña: TypeScript incluye utilidades listas para derivar tipos nuevos desde tu interfaz base.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Utility Type</th>
                  <th>Qué hace</th>
                  <th>Caso práctico</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>Partial&lt;T&gt;</code></td>
                  <td>Vuelve todas las propiedades opcionales</td>
                  <td>Actualizar parcialmente un usuario (PATCH)</td>
                </tr>
                <tr>
                  <td><code>Pick&lt;T, &quot;a&quot; | &quot;b&quot;&gt;</code></td>
                  <td>Conserva solo las claves elegidas</td>
                  <td>Tarjeta resumen mostrando solo nombre y foto</td>
                </tr>
                <tr>
                  <td><code>Omit&lt;T, &quot;password&quot;&gt;</code></td>
                  <td>Excluye campos sensibles o autogenerados</td>
                  <td>Omitir <code>id</code> al crear o <code>password</code> al enviar JSON</td>
                </tr>
                <tr>
                  <td><code>Record&lt;K, V&gt;</code></td>
                  <td>Mapa clave -&gt; valor estrictamente tipado</td>
                  <td>Diccionarios de errores de formulario o tarifas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`interface UsuarioCompleto {
  id: number;
  nombre: string;
  email: string;
  passwordHash: string;
}

type UsuarioPublico = Omit<UsuarioCompleto, "passwordHash">;
type NuevoUsuario = Omit<UsuarioCompleto, "id">;
type ActualizarUsuario = Partial<Pick<UsuarioCompleto, "nombre" | "email">>;

const publico: UsuarioPublico = { id: 1, nombre: "Sofía", email: "s@mail.com" };
const cambios: ActualizarUsuario = { nombre: "Sofía M." };
console.log(publico.nombre, "->", cambios.nombre);`}
            language="typescript"
            title="utility_types.ts"
            output="Sofía -> Sofía M."
          />
          <CodeBlock
            code={`// Record para diccionarios de configuración o traducciones:
type Idioma = "es" | "en";
const saludos: Record<Idioma, string> = {
  es: "Bienvenido",
  en: "Welcome",
};
console.log(saludos.es);`}
            language="typescript"
            title="record_mapa.ts"
            output="Bienvenido"
          />

          <MistakeCard
            title="Copiar interfaces enteras manualmente y olvidar actualizar una copia"
            language="typescript"
            wrongCode={`interface Usuario { id: number; nombre: string; rol: string; }
// Copia manual propensa a quedar desincronizada:
interface UsuarioSinId { nombre: string; }  // ¡Faltó rol!`}
            errorText="Errores silenciosos cuando agregas campos en el modelo principal."
            fixedCode={`type UsuarioSinId = Omit<Usuario, "id">;  // Se actualiza automáticamente`}
            explanation="Derivar con Omit, Pick y Partial mantiene una única fuente de verdad para tus modelos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Dada interface Producto { id: string; nombre: string; precio: number; costoInterno: number }, crea ProductoPublico excluyendo costoInterno con Omit.",
              "Crea un Record<'bajo' | 'medio' | 'alto', number> definiendo tiempos límite en minutos."
            ]}
            solutionCode={`interface Producto {
  id: string;
  nombre: string;
  precio: number;
  costoInterno: number;
}
type ProductoPublico = Omit<Producto, "costoInterno">;

const limites: Record<"bajo" | "medio" | "alto", number> = {
  bajo: 15,
  medio: 30,
  alto: 60,
};
console.log(limites.medio);`}
            language="typescript"
            solutionOutput="30"
            solutionExplanation="Omit protege secretos internos al exponer DTOs públicos, y Record garantiza no olvidar ninguna clave."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-11" accentColor="blue" objective="Transformas modelos existentes con Partial, Pick, Omit y Record sin repetir definiciones." />

          {/* CAP 12 */}
          <h2 id="async-apis-ts" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Server className="w-8 h-8 text-blue-600 shrink-0" /> 12. Async/Await, fetch tipado y validación Zod en runtime
          </h2>
          <p>
            <strong>Introducción:</strong> Recuerda siempre esta verdad práctica: TypeScript verifica tu código antes de ejecutarse, pero cuando haces <code>await fetch(url)</code> el servidor remoto podría cambiar un campo mañana. Combinar <code>Promise&lt;T&gt;</code> con validación real como <strong>Zod</strong> cierra esa brecha por completo.
          </p>
          <CodeBlock
            code={`interface Post {
  id: number;
  title: string;
}

async function obtenerPost(id: number): Promise<Post> {
  const res = await fetch(\`https://jsonplaceholder.typicode.com/posts/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const data = (await res.json()) as Post;
  return data;
}
console.log(typeof obtenerPost);`}
            language="typescript"
            title="fetch_tipado.ts"
            output="function"
          />
          <CodeBlock
            code={`// Con Zod (npm install zod) validas datos reales E infieres el tipo TS a la vez:
import { z } from "zod";

const UsuarioSchema = z.object({
  id: z.number(),
  name: z.string().min(2),
});
type UsuarioValidado = z.infer<typeof UsuarioSchema>;

const valido: UsuarioValidado = UsuarioSchema.parse({ id: 1, name: "Ana" });
console.log("Validado con Zod:", valido.name);`}
            language="typescript"
            title="validacion_zod.ts"
            output="Validado con Zod: Ana"
          />

          <QuickCheckQuiz
            question="¿Qué garantía real aporta hacer (await res.json()) as Usuario en TypeScript frente a usar Zod?"
            options={[
              "Con 'as Usuario' TS valida automáticamente cada campo al llegar por la red",
              "'as Usuario' es solo una promesa tuya al compilador y NO valida datos reales; Zod sí comprueba en runtime",
              "Ambos detienen la red si cambia un campo",
              "Zod solo sirve en Python"
            ]}
            correctIndex={1}
            explanation="La palabra clave 'as' le dice al compilador 'confía en mí', pero no ejecuta ninguna comprobación cuando llega el JSON."
          />

          <MistakeCard
            title="Confiar ciegamente en 'as MiTipo' para respuestas JSON de terceros"
            language="typescript"
            wrongCode={`const data = (await res.json()) as { precio: number };
console.log(data.precio.toFixed(2)); // Si la API cambió 'precio' a null, falla igual`}
            errorText="TypeError: Cannot read properties of undefined/null (reading 'toFixed')"
            fixedCode={`const raw: unknown = await res.json();
// Valida campos obligatorios con Zod o chequeos typeof antes de usar .toFixed()`}
            explanation="Trata cualquier JSON externo como unknown hasta validarlo con Zod o comprobaciones explícitas."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Tipa una función async cargarTareas(): Promise<string[]> que retorne un array de textos.",
              "Escribe un esquema sencillo con z.object para validar { email: z.string().email(), edad: z.number().min(18) }."
            ]}
            solutionCode={`import { z } from "zod";

async function cargarTareas(): Promise<string[]> {
  return ["Repasar TS", "Construir API"];
}

const RegistroSchema = z.object({
  email: z.string().email(),
  edad: z.number().min(18),
});
console.log(RegistroSchema.safeParse({ email: "ok@mail.com", edad: 21 }).success);`}
            language="typescript"
            solutionOutput="true"
            solutionExplanation="safeParse() nunca lanza excepciones no controladas: retorna { success: true, data } o { success: false, error }."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-12" accentColor="blue" objective="Tipas funciones asíncronas con Promise<T> y blindas entradas externas validando en runtime." />

          {/* CAP 13 */}
          <h2 id="dom-eventos-ts" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 13. DOM, eventos y null seguro con strictNullChecks
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando seleccionas un <code>&lt;input&gt;</code> o manejas un formulario en TypeScript, el compilador te avisa que <code>querySelector</code> puede devolver <code>null</code> y que un <code>HTMLElement</code> genérico no tiene <code>.value</code> si no especificas <code>HTMLInputElement</code>.
          </p>
          <CodeBlock
            code={`// Especificamos el genérico exacto HTMLInputElement en querySelector:
const inputCorreo = document.querySelector<HTMLInputElement>("#email");
const botonEnviar = document.querySelector<HTMLButtonElement>("#enviar");

if (inputCorreo && botonEnviar) {
  botonEnviar.addEventListener("click", (event: MouseEvent) => {
    event.preventDefault();
    console.log("Correo escrito:", inputCorreo.value.trim());
  });
}`}
            language="typescript"
            title="dom_seguro.ts"
          />
          <CodeBlock
            code={`// En React con TypeScript se tipan así los eventos de formulario e input:
function alCambiarTexto(e: React.ChangeEvent<HTMLInputElement>): void {
  console.log("Nuevo valor:", e.target.value);
}`}
            language="typescript"
            title="evento_react_ts.ts"
          />

          <MistakeCard
            title="Usar operador ! (non-null assertion) por costumbre en el DOM"
            language="typescript"
            wrongCode={`// Prometes con ! que jamás será null... si el HTML cambia, explota igual
const btn = document.querySelector("#guardar")!;
btn.disabled = true;`}
            errorText="TypeError en runtime si un componente ocultó #guardar."
            fixedCode={`const btn = document.querySelector<HTMLButtonElement>("#guardar");
if (btn) {
  btn.disabled = true;
}`}
            explanation="Comprobar con if (btn) toma media línea y elimina caídas cuando un botón se renderiza condicionalmente."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Selecciona un elemento <form id='registro'> tipado como HTMLFormElement usando querySelector<HTMLFormElement>.",
              "Adjunta un listener submit tipando event: SubmitEvent y llamando event.preventDefault()."
            ]}
            solutionCode={`const form = document.querySelector<HTMLFormElement>("#registro");
form?.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();
  console.log("Formulario validado");
});`}
            language="typescript"
            solutionExplanation="El encadenamiento ?. junto al genérico de elemento evita errores de compilación y de runtime."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-13" accentColor="blue" objective="Manejas elementos DOM, HTMLInputElement, eventos y null seguro bajo strictNullChecks." />

          {/* CAP 14 */}
          <h2 id="modulos-tsconfig" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FolderGit2 className="w-8 h-8 text-blue-600 shrink-0" /> 14. Módulos, archivos .d.ts y strict: true
          </h2>
          <p>
            <strong>Introducción:</strong> Importar únicamente tipos sin arrastrar código innecesario y configurar bien tu <code>tsconfig.json</code> son hábitos profesionales desde proyectos pequeños.
          </p>
          <CodeBlock
            code={`// Importar solo un tipo con 'import type' mejora compilación y tree-shaking:
import type { Usuario } from "./tipos";

export function saludarUsuario(u: Usuario): string {
  return \`Hola \${u.nombre}\`;
}`}
            language="typescript"
            title="import_type.ts"
          />
          <CodeBlock
            code={`{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "skipLibCheck": true
  }
}`}
            language="json"
            title="tsconfig.json recomendado"
          />

          <MistakeCard
            title="Importar una librería JS clásica sin instalar su paquete @types/..."
            language="bash"
            wrongCode={`import express from "express";  // TS no conoce los tipos si falta @types/express`}
            errorText="TS7016: Could not find a declaration file for module 'express'."
            fixedCode={`npm install -D @types/express`}
            explanation="Muchas librerías publican tipos incluidos; cuando no los traen, DefinitelyTyped ofrece @types/nombre-paquete."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Revisa tu tsconfig.json y asegúrate de tener '\"strict\": true'.",
              "Exporta una interface Producto en modelos.ts e impórtala usando import type { Producto } en index.ts."
            ]}
            solutionCode={`// modelos.ts
export interface Producto { id: number; nombre: string; }

// index.ts
import type { Producto } from "./modelos";
const item: Producto = { id: 1, nombre: "Libro" };
console.log(item.nombre);`}
            language="typescript"
            solutionOutput="Libro"
            solutionExplanation="import type deja claro al compilador que esa línea desaparece completamente en el JavaScript final."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-14" accentColor="blue" objective="Separar imports de tipos (.d.ts e import type) y configurar tsconfig.json con modo strict." />

          {/* NIVEL 4 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema TypeScript Profesional</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 proyectos prácticos: React, Node, validación y bases de datos tipadas.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-ts" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 15. Ecosistema TypeScript: React, Node, Zod y ORMs
          </h2>
          <p>
            <strong>Introducción:</strong> Hoy prácticamente todo el desarrollo web moderno comparte tipos de extremo a extremo (base de datos -&gt; backend -&gt; frontend), eliminando errores de sincronización cuando cambia un campo.
          </p>

          <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Frontend Tipado</h3>
              <p className="text-sm text-slate-700 mb-3">Props de componentes verificadas, rutas tipadas y autocompletado instantáneo en JSX.</p>
              <div className="flex flex-wrap gap-1.5">
                {["React + TS", "Next.js", "Astro"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Backend y APIs</h3>
              <p className="text-sm text-slate-700 mb-3">Rutas HTTP seguras con contratos compartidos entre cliente y servidor.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Fastify", "NestJS", "Hono", "tRPC"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Validación Runtime</h3>
              <p className="text-sm text-slate-700 mb-3">Esquemas declarativos que validan JSON real e infieren tipos TS automáticamente.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Zod", "Valibot", "React Hook Form"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-blue-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Bases de Datos (ORMs)</h3>
              <p className="text-sm text-slate-700 mb-3">Consultas SQL que devuelven exactamente las columnas seleccionadas con tipos TS.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Prisma", "Drizzle ORM", "Kysely"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <CodeBlock
            code={`// Ejemplo de componente React tipado limpio:
interface BotonProps {
  texto: string;
  variante?: "primario" | "secundario";
}
function Boton({ texto, variante = "primario" }: BotonProps) {
  return \`<\${variante}>\${texto}</\${variante}>\`;
}
console.log(Boton({ texto: "Guardar cambios" }));`}
            language="typescript"
            title="componente_tipado.ts"
            output="<primario>Guardar cambios</primario>"
          />

          <MistakeCard
            title="Usar tipos tan complejos e ilegibles que nadie del equipo entiende"
            language="typescript"
            wrongCode={`// Evitar condicionales anidados de 5 niveles para un formulario sencillo`}
            errorText="Tipos ilegibles que frenan al equipo con errores de compilación confusos."
            fixedCode={`// Prefiere interfaces directas, uniones discriminadas y Partial/Pick/Omit`}
            explanation="El mejor TypeScript combina máxima claridad humana con la seguridad justa para el proyecto."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Define las props tipadas para una tarjeta de artículo (titulo, resumen, fecha, opcional etiqueta).",
              "Describe qué ventaja aporta compartir una carpeta /types entre backend y frontend."
            ]}
            solutionCode={`interface CardProps {
  titulo: string;
  resumen: string;
  fecha: string;
  etiqueta?: string;
}
const card: CardProps = { titulo: "Guía TS", resumen: "Paso a paso", fecha: "2026-12-01" };
console.log(card.titulo);`}
            language="typescript"
            solutionOutput="Guía TS"
            solutionExplanation="Compartir tipos entre API y UI avisa al instante en el frontend si cambias un campo en el backend."
          />

          <ChapterCompleteButton guideSlug="typescript-maestro" chapterId="ts-15" accentColor="blue" objective="Ubicas el ecosistema TypeScript moderno en React, APIs Node/Hono, Zod y ORMs tipados." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 6 Proyectos Prácticos en TypeScript
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Validador tipado de formulario de registro</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`interface FormRegistro {
  nombre: string;
  email: string;
  password: string;
}
type ErroresForm = Partial<Record<keyof FormRegistro, string>>;

function validarRegistro(datos: FormRegistro): ErroresForm {
  const errores: ErroresForm = {};
  if (datos.nombre.trim().length < 2) errores.nombre = "Mínimo 2 caracteres";
  if (!datos.email.includes("@")) errores.email = "Correo inválido";
  if (datos.password.length < 8) errores.password = "Mínimo 8 caracteres";
  return errores;
}
console.log(validarRegistro({ nombre: "Ana", email: "ana", password: "123" }));`}
              language="typescript"
              title="proyecto_1_validador.ts"
              output="{ email: 'Correo inválido', password: 'Mínimo 8 caracteres' }"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Carrito de compras tipado con descuentos</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`interface ItemCarrito {
  id: string;
  nombre: string;
  precio: number;
  cantidad: number;
}
function calcularCarrito(items: readonly ItemCarrito[], cuponPct = 0): number {
  const bruto = items.reduce((sum, i) => sum + i.precio * i.cantidad, 0);
  return Number((bruto * (1 - cuponPct / 100)).toFixed(2));
}
console.log(calcularCarrito([{ id: "1", nombre: "Libro", precio: 20, cantidad: 2 }], 10));`}
              language="typescript"
              title="proyecto_2_carrito.ts"
              output="36"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Cliente HTTP genérico fetchJson&lt;T&gt;</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(\`Error HTTP \${res.status}\`);
  return (await res.json()) as T;
}
// Uso esperado: const user = await fetchJson<{ id: number; name: string }>("/api/me");
console.log(typeof fetchJson);`}
              language="typescript"
              title="proyecto_3_cliente_http.ts"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Gestor de tareas con estados discriminados</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`type Tarea =
  | { id: number; titulo: string; estado: "pendiente" }
  | { id: number; titulo: string; estado: "completada"; fechaCierre: string };

function resumir(t: Tarea): string {
  return t.estado === "completada"
    ? \`[HECHA \${t.fechaCierre}] \${t.titulo}\`
    : \`[PENDIENTE] \${t.titulo}\`;
}
console.log(resumir({ id: 1, titulo: "Aprender TS", estado: "completada", fechaCierre: "2026-12-01" }));`}
              language="typescript"
              title="proyecto_4_tareas_ts.ts"
              output="[HECHA 2026-12-01] Aprender TS"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Mini servicio de notas tipado</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`interface Nota { id: number; texto: string; archivada: boolean; }
class GestorNotas {
  private lista: Nota[] = [];
  crear(texto: string): Nota {
    const nota: Nota = { id: this.lista.length + 1, texto, archivada: false };
    this.lista.push(nota);
    return nota;
  }
  activas(): Nota[] { return this.lista.filter((n) => !n.archivada); }
}
const gestor = new GestorNotas();
gestor.crear("Comprar dominio");
console.log("Activas:", gestor.activas().length);`}
              language="typescript"
              title="proyecto_5_notas_api.ts"
              output="Activas: 1"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Tabla genérica tipada para datos (TablaDatos&lt;T&gt;)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`interface Columna<T> {
  clave: keyof T;
  encabezado: string;
}
function imprimirTabla<T>(filas: T[], columnas: Columna<T>[]): void {
  console.log(columnas.map((c) => c.encabezado).join(" | "));
  for (const fila of filas) {
    console.log(columnas.map((c) => String(fila[c.clave])).join(" | "));
  }
}
imprimirTabla([{ nombre: "Teclado", precio: 45 }], [
  { clave: "nombre", encabezado: "Producto" },
  { clave: "precio", encabezado: "USD" },
]);`}
              language="typescript"
              title="proyecto_6_tabla_generica.ts"
              output={`Producto | USD
Teclado | 45`}
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> Glosario Técnico de TypeScript (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600 shrink-0" /> Preguntas Frecuentes sobre TypeScript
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
              <li><a href="https://www.typescriptlang.org/docs/handbook/intro.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">TypeScript Official Handbook <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.typescriptlang.org/play/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">TypeScript Playground Online (probar código en la web) <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://zod.dev/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Zod — Validación de esquemas TypeScript-first <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Validando respuestas JSON antes de escribir sus interfaces?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="typescript-maestro" />

          <div className="bg-blue-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Aplica TypeScript en React y Bases de Datos SQL
              </h2>
              <p className="text-blue-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Combina TypeScript con componentes web modernos en React o diseña consultas relacionales limpias con nuestra guía progresiva de SQL.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/react-19-rsc" className="no-underline bg-white text-blue-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-lg flex items-center gap-2">
                  React desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/sql-avanzado" className="no-underline bg-blue-700 text-white border border-blue-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg flex items-center gap-2">
                  SQL desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
