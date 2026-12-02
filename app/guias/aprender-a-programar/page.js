import Link from 'next/link';
import Image from 'next/image';
import {
  Code, ChevronLeft, BookOpen, Layers, Cpu, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Sparkles, GitBranch, Bug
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
  title: "Aprender a Programar desde Cero: Guía Completa Paso a Paso (2026)",
  description: "Aprende lógica de programación desde cero absoluto en 15 capítulos con consola interactiva: algoritmos, variables, condicionales, bucles, funciones, estructuras, Git, pruebas y 6 proyectos reales.",
  openGraph: {
    title: "Aprender a Programar desde Cero: Guía Completa Paso a Paso (2026)",
    description: "Curso progresivo en 4 niveles para entender cómo piensan los programas, escribir código limpio y elegir tu especialidad tech.",
    url: "https://aldiadetodo.com/guias/aprender-a-programar",
    type: "article",
    images: [{ url: '/images/guias/programar.png' }]
  },
  alternates: { canonical: '/guias/aprender-a-programar' },
};

const chapters = [
  { id: "01", label: "¿Qué es programar realmente y cómo piensa un PC?", href: "#que-es-programar" },
  { id: "02", label: "Algoritmos cotidianos y pseudocódigo claro", href: "#algoritmos-pseudocodigo" },
  { id: "03", label: "Cómo elegir primer lenguaje: Python, JS o SQL", href: "#elegir-lenguaje" },
  { id: "04", label: "Variables, tipos de datos y memoria sencilla", href: "#variables-memoria" },
  { id: "05", label: "Operadores, comparaciones y lógica AND/OR/NOT", href: "#operadores-logica" },
  { id: "06", label: "Decisiones y ramificaciones con condicionales", href: "#decisiones-if" },
  { id: "07", label: "Repeticiones con bucles for y while sin bloqueos", href: "#bucles-repeticion" },
  { id: "08", label: "Divide y vencerás: funciones, parámetros y retorno", href: "#funciones-modularidad" },
  { id: "09", label: "Colecciones esenciales: listas y diccionarios", href: "#listas-diccionarios" },
  { id: "10", label: "Textos, entrada del usuario y validaciones", href: "#texto-datos" },
  { id: "11", label: "Depuración: leer errores paso a paso sin pánico", href: "#depuracion-errores" },
  { id: "12", label: "Cómo hablan las apps: archivos JSON, HTTP y APIs", href: "#archivos-apis" },
  { id: "13", label: "Git y GitHub desde cero: init, add, commit y push", href: "#git-github" },
  { id: "14", label: "Código limpio, nombres claros y primeras pruebas", href: "#testing-codigo-limpio" },
  { id: "15", label: "Tu ruta profesional y plan realista de 90 días", href: "#ruta-profesional" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Pensamiento Computacional",
    subtitle: "Algoritmos, elección de lenguaje, variables y lógica booleana",
    chapters: [
      { id: "prog-01", num: "01", label: "¿Qué es programar?", href: "#que-es-programar" },
      { id: "prog-02", num: "02", label: "Algoritmos y pseudocódigo", href: "#algoritmos-pseudocodigo" },
      { id: "prog-03", num: "03", label: "Elegir primer lenguaje", href: "#elegir-lenguaje" },
      { id: "prog-04", num: "04", label: "Variables y memoria", href: "#variables-memoria" },
      { id: "prog-05", num: "05", label: "Operadores y lógica", href: "#operadores-logica" },
    ],
  },
  {
    levelNumber: 2,
    title: "Construyendo Lógica Real",
    subtitle: "Condiciones, bucles, funciones, colecciones y validación",
    chapters: [
      { id: "prog-06", num: "06", label: "Decisiones con if/else", href: "#decisiones-if" },
      { id: "prog-07", num: "07", label: "Bucles for y while", href: "#bucles-repeticion" },
      { id: "prog-08", num: "08", label: "Funciones reutilizables", href: "#funciones-modularidad" },
      { id: "prog-09", num: "09", label: "Listas y diccionarios", href: "#listas-diccionarios" },
      { id: "prog-10", num: "10", label: "Textos y validaciones", href: "#texto-datos" },
    ],
  },
  {
    levelNumber: 3,
    title: "Hábitos de Desarrollador",
    subtitle: "Depurar errores, JSON/APIs, Git y código limpio con pruebas",
    chapters: [
      { id: "prog-11", num: "11", label: "Depurar errores sin miedo", href: "#depuracion-errores" },
      { id: "prog-12", num: "12", label: "JSON, HTTP y APIs", href: "#archivos-apis" },
      { id: "prog-13", num: "13", label: "Git y GitHub desde cero", href: "#git-github" },
      { id: "prog-14", num: "14", label: "Código limpio y tests", href: "#testing-codigo-limpio" },
    ],
  },
  {
    levelNumber: 4,
    title: "Tu Ruta Profesional",
    subtitle: "Especialidades reales y hoja de ruta en 90 días",
    chapters: [
      { id: "prog-15", num: "15", label: "Ruta tech y plan 90 días", href: "#ruta-profesional" },
    ],
  },
];

const glossaryTerms = [
  { term: "Algoritmo", definition: "Lista ordenada de pasos finitos e inequívocos para resolver cualquier problema.", example: "1. Leer precio -> 2. Aplicar descuento -> 3. Imprimir" },
  { term: "Pseudocódigo", definition: "Descripción en idioma humano cercano a la programación antes de elegir lenguaje.", example: "SI edad >= 18 ENTONCES permitir" },
  { term: "Variable", definition: "Caja etiquetada en memoria donde guardas un dato que puede leerse o cambiar.", example: 'let saldo = 100;' },
  { term: "Tipo de dato", definition: "Naturaleza del valor (texto, número, booleano) que decide qué operaciones son válidas.", example: 'typeof "Hola" // "string"' },
  { term: "Booleano", definition: "Valor lógico binario con únicamente dos estados posibles: verdadero o falso.", example: 'const conectado = true;' },
  { term: "Condicional", definition: "Bifurcación del programa que ejecuta unas líneas u otras según se cumpla una condición.", example: 'if (nota >= 60) { aprobar(); }' },
  { term: "Bucle", definition: "Estructura repetitiva que evita duplicar código procesando listas o contando hasta una meta.", example: 'for (let i = 0; i < 5; i++)' },
  { term: "Función", definition: "Subprograma con nombre propio que recibe entradas y retorna una salida reutilizable.", example: 'function sumar(a, b) { return a + b; }' },
  { term: "Array / Lista", definition: "Colección ordenada de elementos accesibles por posición comenzando desde el índice 0.", example: 'const dias = ["Lun", "Mar", "Mié"];' },
  { term: "Diccionario / Objeto", definition: "Colección de pares clave-valor ideales para describir fichas completas.", example: 'const libro = { titulo: "1984", paginas: 328 };' },
  { term: "Bug", definition: "Comportamiento incorrecto o error lógico dentro de un programa frente a lo esperado.", example: 'usar + en vez de * por descuido' },
  { term: "Debugging (Depuración)", definition: "Proceso metódico de leer mensajes de error, aislar líneas e inspeccionar valores hasta hallar la causa.", example: 'console.log("Valor aquí:", x);' },
  { term: "Refactorizar", definition: "Mejorar la claridad interna de un código que ya funciona sin cambiar su resultado externo.", example: 'Extraer 40 líneas en 2 funciones limpias' },
  { term: "JSON", definition: "Formato de texto ligero universal para guardar configuraciones o enviar datos por internet.", example: '{"usuario": "Ana", "activo": true}' },
  { term: "API", definition: "Interfaz documentada mediante la cual dos programas intercambian datos de forma segura.", example: 'fetch("https://api.ejemplo.com/clima")' },
  { term: "Git y Commit", definition: "Sistema de historial de versiones que guarda puntos de guardado seguros de tu proyecto.", example: 'git commit -m "Agrega buscador"' },
  { term: "Test Unitario", definition: "Pequeño programa automático que verifica que una función devuelva exactamente lo prometido.", example: 'if (sumar(2, 3) !== 5) throw Error()' },
  { term: "Frontend vs Backend", definition: "Frontend es la parte visual con la que interactúa el usuario; Backend es la lógica y datos en servidor.", example: 'React (Front) <-> PostgreSQL (Back)' }
];

const faqs = [
  {
    q: "¿Soy demasiado mayor o 'malo en matemáticas' para empezar a programar?",
    a: "Para nada. La inmensa mayoría de programas diarios (tiendas, aplicaciones, paneles, automatizaciones) usa sumas, restas, porcentajes y sentido común ordenado, no cálculo universitario. La edad tampoco impide aprender con constancia diaria."
  },
  {
    q: "¿Qué primer lenguaje me conviene elegir hoy: Python o JavaScript?",
    a: "Si quieres automatizar tareas, analizar datos o entrar en inteligencia artificial, empieza con Python por su sintaxis súper limpia. Si tu meta principal es crear sitios y aplicaciones web visuales, JavaScript es imprescindible. Lo que aprendas aquí aplica a ambos."
  },
  {
    q: "¿Es normal olvidarse de la sintaxis y tener que buscar cosas en Google?",
    a: "Completamente normal: ningún programador profesional recuerda de memoria todos los comandos. Lo importante es entender qué quieres lograr (un bucle, un filtro, leer JSON) y saber leer la documentación."
  },
  {
    q: "¿Cuánto tiempo al día necesito estudiar para notar avance real?",
    a: "Es mucho mejor practicar 45 minutos concentrados cinco días por semana escribiendo tus propios cambios que hacer una maratón agotadora de seis horas solo un domingo al mes."
  },
  {
    q: "¿Puedo usar IA como asistente mientras estoy aprendiendo desde cero?",
    a: "Sí, úsala como tutor que te explique por qué falló un error o te proponga ejercicios, nunca copiando y pegando soluciones completas sin entender línea por línea qué hace tu código."
  },
  {
    q: "¿Por qué la mayoría de tutoriales parecen fáciles y luego me bloqueo al empezar un archivo en blanco?",
    a: "Porque ver videos crea ilusión de fluidez pasiva. La única vacuna es escribir el algoritmo primero en español sencillo en 4 pasos y programar cada paso en bloques pequeños probando en consola."
  },
  {
    q: "¿Necesito una computadora muy potente para empezar?",
    a: "No. Cualquier portátil sencillo con 4 u 8 GB de RAM y navegador web o VS Code sirve perfectamente para programar Python, JavaScript, SQL y desarrollo web."
  },
  {
    q: "¿Cuándo debería empezar a aprender Git y GitHub?",
    a: "En cuanto lleves 2 o 3 semanas escribiendo tus primeros programas pequeños. Guardar tus avances con Git evita perder proyectos funcionando si mañana rompes algo probando una mejora."
  }
];

export default function GuiaAprenderProgramarCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Aprender a Programar desde Cero: Guía Completa Paso a Paso (2026)',
    description: 'Curso y guía progresiva de fundamentos de programación en 15 capítulos y 4 niveles con consola interactiva, Git, JSON, pruebas y 6 proyectos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/aprender-a-programar',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-violet-50 to-white py-20 md:py-24 border-b border-violet-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-violet-700 hover:text-violet-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-violet-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-violet-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-violet-200 rotate-3 border-4 border-white">
              <Code className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Aprender a Programar: <span className="text-violet-600">Lógica, Práctica y Primeros Proyectos</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Tu punto de partida sin tecnicismos intimidantes: 15 capítulos desde cómo pensar un algoritmo hasta variables, funciones, JSON, Git, consola interactiva aquí mismo y 6 proyectos reales.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-violet-600" /> 15 capítulos desde cero</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Sparkles className="w-4 h-4 text-violet-600" /> Consola interactiva en vivo</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-violet-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-violet-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Aprender a Programar desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/programar.png" alt="Guía para aprender a programar desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-violet-500 pl-6 bg-violet-50/70 py-6 rounded-r-3xl pr-6">
            Programar no consiste en escribir códigos secretos de película: consiste en partir un problema grande en instrucciones pequeñas tan claras que hasta una máquina literal pueda seguirlas sin equivocarse.
          </p>

          <GuideProgressIndex guideSlug="aprender-a-programar" levels={levels} accentColor="violet" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Pensamiento Computacional</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: algoritmos, pseudocódigo, primer lenguaje, variables y lógica booleana.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-programar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-violet-600 shrink-0" /> 1. ¿Qué es programar realmente y cómo piensa un PC?
          </h2>
          <p>
            <strong>Introducción:</strong> Una computadora es rapidísima calculando, pero no tiene sentido común: hace <em>exactamente</em> lo que le ordenas en el orden exacto en que lo escribes. Cualquier programa real responde siempre al ciclo universal <strong>Entrada -&gt; Proceso -&gt; Salida</strong>.
          </p>
          <CodeBlock
            code={`// Entrada -> Proceso -> Salida (en cualquier programa del mundo):
const precioBase = 100;           // 1. Entrada
const conIVA = precioBase * 1.21; // 2. Proceso
console.log("Total:", conIVA);    // 3. Salida`}
            language="javascript"
            title="entrada_proceso_salida.js"
            output="Total: 121"
          />
          <CodeBlock
            code={`# Exactamente la misma lógica escrita en Python:
precio_base = 100
con_iva = precio_base * 1.21
print("Total:", con_iva)`}
            language="python"
            title="entrada_proceso_salida.py"
            output="Total: 121.0"
          />

          <MistakeCard
            title="Poner la salida antes de haber calculado el resultado"
            language="javascript"
            wrongCode={`console.log("Total:", total);  // ¡total aún no existe en esta línea!
const total = 50 * 2;`}
            errorText="ReferenceError: Cannot access 'total' before initialization"
            fixedCode={`const total = 50 * 2;
console.log("Total:", total);`}
            explanation="El código se ejecuta de arriba hacia abajo línea por línea; declara y calcula siempre antes de imprimir o usar el dato."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Identifica cuál es la Entrada, el Proceso y la Salida al usar un cajero automático para retirar dinero.",
              "Escribe las 3 líneas equivalentes de Entrada -> Proceso -> Salida para calcular el promedio de 2 notas: 8 y 10."
            ]}
            solutionCode={`const nota1 = 8;
const nota2 = 10;
const promedio = (nota1 + nota2) / 2;
console.log("Promedio:", promedio);`}
            language="javascript"
            solutionOutput="Promedio: 9"
            solutionExplanation="Los paréntesis aseguran sumar primero antes de dividir entre 2."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-01" accentColor="violet" objective="Entiendes el flujo Entrada -> Proceso -> Salida y el orden secuencial de ejecución." />

          {/* CAP 2 */}
          <h2 id="algoritmos-pseudocodigo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 2. Algoritmos cotidianos y pseudocódigo claro
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de abrir tu editor y sufrir frente a la pantalla en blanco, escribe en español qué debe hacer el programa paso a paso. A ese borrador ordenado lo llamamos <strong>algoritmo</strong> o <strong>pseudocódigo</strong>.
          </p>
          <CodeBlock
            code={`// Pseudocódigo: calcular descuento si la compra supera $50
1. LEER monto_compra
2. SI monto_compra >= 50 ENTONCES
     total = monto_compra * 0.90
   SINO
     total = monto_compra
3. MOSTRAR total`}
            language="text"
            title="algoritmo_descuento.txt"
          />
          <CodeBlock
            code={`// Traducir ese algoritmo a JavaScript toma 5 líneas directas:
const montoCompra = 80;
const total = montoCompra >= 50 ? montoCompra * 0.90 : montoCompra;
console.log("Total a pagar:", total);`}
            language="javascript"
            title="traduccion_real.js"
            output="Total a pagar: 72"
          />

          <MistakeCard
            title="Empezar a picar código complejo sin haber pensado antes los pasos"
            language="text"
            wrongCode={`// Abrir VS Code y mezclar variables sueltas sin saber qué salida quieres obtener`}
            errorText="Bloqueo rápido cuando aparece el primer caso borde."
            fixedCode={`// Dedica 2 minutos en papel a anotar Entradas -> Reglas -> Salida esperada`}
            explanation="El 80 % de los bloqueos de principiantes desaparece cuando primero aclaras el problema en idioma humano."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Redacta en 4 pasos de pseudocódigo el algoritmo para decidir si llevar paraguas según la probabilidad de lluvia."
            ]}
            solutionCode={`// 1. LEER probabilidad_lluvia
// 2. SI probabilidad_lluvia >= 50 -> MOSTRAR "Lleva paraguas"
// 3. SINO -> MOSTRAR "No hace falta paraguas"`}
            language="javascript"
            solutionExplanation="Cuando el algoritmo está claro en español, escribirlo en Python o JS es pura traducción mecánica."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-02" accentColor="violet" objective="Sabes diseñar un algoritmo en pseudocódigo antes de traducirlo a un lenguaje real." />

          {/* CAP 3 */}
          <h2 id="elegir-lenguaje" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 3. Cómo elegir primer lenguaje: Python, JS o SQL
          </h2>
          <p>
            <strong>Introducción:</strong> Ningún lenguaje te encierra de por vida: aprender bien el primero hace que aprender el segundo tome la tercera parte del tiempo, porque todos comparten variables, condiciones, bucles y funciones.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Lenguaje</th>
                  <th>Dónde brilla más</th>
                  <th>Ideal si tu objetivo es...</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Python</strong></td>
                  <td>Automatización, datos, ciencia e IA, scripts</td>
                  <td>Sintaxis limpia y versatilidad general</td>
                </tr>
                <tr>
                  <td><strong>JavaScript</strong></td>
                  <td>Páginas web interactivas, apps y servidores Node</td>
                  <td>Ver resultados visuales directo en el navegador</td>
                </tr>
                <tr>
                  <td><strong>SQL</strong></td>
                  <td>Consultar y modelar bases de datos relacionales</td>
                  <td>Complemento obligatorio en backend y análisis</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`# Mismo bucle contando 1 al 3 en Python vs JavaScript:
for n in range(1, 4):
    print("Número:", n)`}
            language="python"
            title="comparativa_python.py"
            output={`Número: 1
Número: 2
Número: 3`}
          />
          <CodeBlock
            code={`// Exactamente el mismo bucle en JavaScript:
for (let n = 1; n <= 3; n++) {
  console.log("Número:", n);
}`}
            language="javascript"
            title="comparativa_js.js"
            output={`Número: 1
Número: 2
Número: 3`}
          />

          <MistakeCard
            title="Saltar de lenguaje cada semana buscando 'el mejor'"
            language="text"
            wrongCode={`Semana 1: Python -> Semana 2: C++ -> Semana 3: Rust -> Semana 4: Java`}
            errorText="Aprendes 'Hola Mundo' cinco veces pero nunca construyes un proyecto real."
            fixedCode={`Quédate con Python o JavaScript al menos 8 semanas hasta construir 3 proyectos pequeños`}
            explanation="La lógica de programación se construye resolviendo problemas medianos con un solo lenguaje primero."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Elige un único lenguaje foco para tus primeras 8 semanas (Python o JavaScript) y apunta tu motivo principal."
            ]}
            solutionCode={`// Por ejemplo: "Empiezo 8 semanas con JavaScript en el navegador + luego Python para automatizar."`}
            language="javascript"
            solutionExplanation="Comprometerte temporalmente con una herramienta evita la parálisis por análisis."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-03" accentColor="violet" objective="Comprendes en qué destaca cada lenguaje y eliges un foco inicial claro sin dispersarte." />

          {/* CAP 4 */}
          <h2 id="variables-memoria" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-violet-600 shrink-0" /> 4. Variables, tipos de datos y memoria sencilla
          </h2>
          <p>
            <strong>Introducción:</strong> Para recordar información durante la ejecución necesitas variables con nombres descriptivos y conocer sus tipos universales: texto (<code>string</code>), números (<code>int</code>/<code>float</code>) y lógicos (<code>boolean</code>). Prueba ahora mismo en nuestra consola interactiva:
          </p>
          <CodeBlock
            code={`const nombre = "Daniel";     // Texto (string)
let edad = 23;               // Número (number)
const esEstudiante = true;   // Lógico (boolean)

edad = edad + 1;             // Actualizamos variable
console.log(nombre, "ahora tiene", edad, "¿Estudia?:", esEstudiante);`}
            language="javascript"
            title="variables_universales.js"
            output="Daniel ahora tiene 24 ¿Estudia?: true"
          />

          <CodeSandbox
            title="Sandbox 1 — Practica variables y cálculos en vivo"
            initialCode={`const precio = 35;
let cantidad = 3;
const total = precio * cantidad;

console.log("Total de compra:", total);
console.log("Tipo de total:", typeof total);`}
          />

          <MistakeCard
            title="Usar nombres sin significado como a, b, x1, temp2"
            language="javascript"
            wrongCode={`const x = 150;
const y = 0.18;
const z = x * y;  // Imposible entender qué calcula dentro de 2 semanas`}
            errorText="Código críptico difícil de depurar cuando crece."
            fixedCode={`const precioNeto = 150;
const tasaImpuesto = 0.18;
const montoImpuesto = precioNeto * tasaImpuesto;`}
            explanation="Poner nombres claros explica tu código sin necesitar comentarios largos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "En el Sandbox de arriba, declara una constante salarioHora = 18 y horasMes = 160, calcula el ingreso mensual y muéstralo en consola."
            ]}
            solutionCode={`const salarioHora = 18;
const horasMes = 160;
const ingresoMensual = salarioHora * horasMes;
console.log("Ingreso mensual:", ingresoMensual);`}
            language="javascript"
            solutionOutput="Ingreso mensual: 2880"
            solutionExplanation="Separar entradas en constantes nombradas hace el cálculo transparente."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-04" accentColor="violet" objective="Almacenas y actualizas textos, números y booleanos usando nombres descriptivos." />

          {/* CAP 5 */}
          <h2 id="operadores-logica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-violet-600 shrink-0" /> 5. Operadores, comparaciones y lógica AND/OR/NOT
          </h2>
          <p>
            <strong>Introducción:</strong> La toma de decisiones en cualquier programa se construye combinando comparaciones (<code>&gt;</code>, <code>&lt;</code>, <code>===</code>) con tres operadores lógicos universales: <strong>Y</strong> (ambas ciertas), <strong>O</strong> (al menos una) y <strong>NO</strong> (invierte).
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Operación</th>
                  <th>JavaScript</th>
                  <th>Python</th>
                  <th>Resultado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Y lógico (ambas verdaderas)</td>
                  <td><code>a &amp;&amp; b</code></td>
                  <td><code>a and b</code></td>
                  <td><code>true</code> solo si ambos son verdaderos</td>
                </tr>
                <tr>
                  <td>O lógico (al menos una)</td>
                  <td><code>a || b</code></td>
                  <td><code>a or b</code></td>
                  <td><code>true</code> si cualquiera es verdadero</td>
                </tr>
                <tr>
                  <td>Negación (invierte)</td>
                  <td><code>!activo</code></td>
                  <td><code>not activo</code></td>
                  <td>Cambia verdadero por falso y viceversa</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`const edad = 22;
const tieneTicket = true;
const sancionado = false;

const puedeIngresar = edad >= 18 && tieneTicket && !sancionado;
console.log("¿Acceso concedido?:", puedeIngresar);`}
            language="javascript"
            title="logica_booleana.js"
            output="¿Acceso concedido?: true"
          />

          <MistakeCard
            title="Escribir 'edad > 18 && < 65' omitiendo repetir la variable"
            language="javascript"
            wrongCode={`if (edad > 18 && < 65) { ... }  // Sintaxis inválida: debes repetir 'edad'`}
            errorText="SyntaxError: Unexpected token '<'"
            fixedCode={`if (edad > 18 && edad < 65) {
  console.log("Rango válido");
}`}
            explanation="Cada comparación a los lados de && o || debe ser una pregunta completa con sujeto y operador."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Comprueba mediante código si el usuario cumple descuento por comprar más de $100 O tener cupón VIP."
            ]}
            solutionCode={`const monto = 65;
const esVip = true;
const descuento = monto > 100 || esVip;
console.log("¿Tiene descuento?:", descuento);`}
            language="javascript"
            solutionOutput="¿Tiene descuento?: true"
            solutionExplanation="Con || basta que una de las dos condiciones sea verdadera."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-05" accentColor="violet" objective="Construyes condiciones compuestas combinando comparaciones con AND, OR y NOT." />

          {/* NIVEL 2 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Construyendo Lógica Real</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: condicionales, bucles, funciones, colecciones y textos.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="decisiones-if" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 6. Decisiones y ramificaciones con condicionales
          </h2>
          <p>
            <strong>Introducción:</strong> Con <code>if / else if / else</code> tu programa elige caminos distintos según el dato recibido sin tener que escribir un programa separado por usuario.
          </p>
          <CodeBlock
            code={`const puntos = 82;

if (puntos >= 90) {
  console.log("Categoría A (Excelente)");
} else if (puntos >= 70) {
  console.log("Categoría B (Aprobado)");
} else {
  console.log("Categoría C (Refuerzo)");
}`}
            language="javascript"
            title="ramificaciones_if.js"
            output="Categoría B (Aprobado)"
          />
          <CodeBlock
            code={`// En Python la estructura es idéntica cambiando else if por elif:
puntos = 82
if puntos >= 90:
    print("Excelente")
elif puntos >= 70:
    print("Aprobado")
else:
    print("Refuerzo")`}
            language="python"
            title="ramificaciones_if.py"
            output="Aprobado"
          />

          <QuickCheckQuiz
            question="¿Qué orden debes seguir al escribir rangos numéricos con if / else if?"
            options={[
              "De menor a mayor siempre usando >=",
              "En orden lógico consistente (por ejemplo de mayor a menor cuando usas >=) para no atrapar casos altos en ramas bajas",
              "El orden nunca importa",
              "Escribir tres if separados sin else"
            ]}
            correctIndex={1}
            explanation="Como if/else if sale en la primera rama verdadera, poner >= 50 antes de >= 90 atraparía el 95 en la primera rama."
          />

          <MistakeCard
            title="Encadenar varios if sueltos cuando eran excluyentes"
            language="javascript"
            wrongCode={`if (nota >= 90) console.log("Oro");
if (nota >= 70) console.log("Plata");  // Si nota=95, imprime ¡AMBOS!`}
            errorText="Ejecuta múltiples ramas cuando solo querías elegir una."
            fixedCode={`if (nota >= 90) console.log("Oro");
else if (nota >= 70) console.log("Plata");`}
            explanation="else if garantiza que solo una categoría salga elegida por ejecución."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Escribe una regla de tarifas: niños (< 12 años) $5, adultos (12–64) $10, mayores (65+) $6."
            ]}
            solutionCode={`const edad = 68;
if (edad < 12) console.log("Entrada: $5");
else if (edad < 65) console.log("Entrada: $10");
else console.log("Entrada: $6");`}
            language="javascript"
            solutionOutput="Entrada: $6"
            solutionExplanation="Los rangos consecutivos cubren cualquier edad válida sin huecos."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-06" accentColor="violet" objective="Implementas decisiones excluyentes limpias con if, else if (elif) y else." />

          {/* CAP 7 */}
          <h2 id="bucles-repeticion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-violet-600 shrink-0" /> 7. Repeticiones con bucles for y while sin bloqueos
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando necesitas repetir una acción 10 veces o procesar cada pedido de una lista, un bucle ahorra copiar líneas y funciona igual para 5 o 50,000 elementos.
          </p>
          <CodeBlock
            code={`// Repetir un conteo regresivo con for:
for (let i = 3; i >= 1; i--) {
  console.log("Despegue en:", i);
}
console.log("¡En marcha!");`}
            language="javascript"
            title="bucle_for_conteo.js"
            output={`Despegue en: 3
Despegue en: 2
Despegue en: 1
¡En marcha!`}
          />

          <CodeSandbox
            title="Sandbox 2 — Prueba bucles sumando valores"
            initialCode={`const ventas = [120, 85, 240, 60];
let total = 0;

for (const v of ventas) {
  total += v;
}

console.log("Total vendido:", total);`}
          />

          <MistakeCard
            title="Bucle while infinito por olvidar actualizar la condición"
            language="javascript"
            wrongCode={`let n = 1;
while (n <= 5) {
  console.log(n);  // Nunca aumenta n -> bucle infinito que congela la pestaña
}`}
            errorText="La aplicación deja de responder."
            fixedCode={`let n = 1;
while (n <= 5) {
  console.log(n);
  n++;
}`}
            explanation="Verifica siempre qué línea dentro del while acerca la variable hacia el fin del ciclo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "En el Sandbox 2, modifica el bucle para contar cuántas ventas fueron mayores a 100."
            ]}
            solutionCode={`const ventas = [120, 85, 240, 60];
let mayores100 = 0;
for (const v of ventas) {
  if (v > 100) mayores100++;
}
console.log("Ventas > 100:", mayores100);`}
            language="javascript"
            solutionOutput="Ventas > 100: 2"
            solutionExplanation="Combinar un bucle con un contador + if resuelve la mayoría de filtros iniciales."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-07" accentColor="violet" objective="Repites tareas con bucles for y while asegurando condiciones claras de terminación." />

          {/* CAP 8 */}
          <h2 id="funciones-modularidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-violet-600 shrink-0" /> 8. Divide y vencerás: funciones, parámetros y retorno
          </h2>
          <p>
            <strong>Introducción:</strong> Una función empaqueta una tarea concreta bajo un nombre claro para llamarla diez veces desde lugares distintos sin repetir lógica ni bugs.
          </p>
          <CodeBlock
            code={`function calcularIMC(pesoKg, alturaM) {
  const imc = pesoKg / (alturaM * alturaM);
  return Number(imc.toFixed(1));
}

console.log("Persona A:", calcularIMC(70, 1.75));
console.log("Persona B:", calcularIMC(62, 1.65));`}
            language="javascript"
            title="funcion_reutilizable.js"
            output={`Persona A: 22.9
Persona B: 22.8`}
          />
          <CodeBlock
            code={`# Misma función reutilizable escrita en Python:
def calcular_imc(peso_kg, altura_m):
    return round(peso_kg / (altura_m ** 2), 1)

print("Resultado:", calcular_imc(70, 1.75))`}
            language="python"
            title="funcion_reutilizable.py"
            output="Resultado: 22.9"
          />

          <QuickCheckQuiz
            question="¿Cuál es la diferencia esencial entre imprimir dentro de una función (console.log / print) frente a usar return?"
            options={[
              "Son exactamente iguales",
              "return entrega el dato calculado al programa para guardarlo en variables o seguir operando; imprimir solo lo muestra en pantalla",
              "return solo funciona con textos",
              "Imprimir hace el programa más rápido"
            ]}
            correctIndex={1}
            explanation="Si la función solo imprime, devuelve undefined/None y no podrás sumar ni probar su resultado después."
          />

          <MistakeCard
            title="Escribir código importante DESPUÉS de return dentro de la función"
            language="javascript"
            wrongCode={`function doble(n) {
  return n * 2;
  console.log("Calculado");  // ¡Nunca se ejecuta! return termina la función
}`}
            errorText="Código muerto inalcanzable tras return."
            fixedCode={`function doble(n) {
  const res = n * 2;
  console.log("Calculado");
  return res;
}`}
            explanation="Apenas se ejecuta return, la función sale inmediatamente entregando el resultado."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Crea una función esPar(numero) que retorne true si el número es par y false en caso contrario."
            ]}
            solutionCode={`function esPar(numero) {
  return numero % 2 === 0;
}
console.log(esPar(8), esPar(7));`}
            language="javascript"
            solutionOutput="true false"
            solutionExplanation="numero % 2 === 0 ya produce directamente el booleano esperado."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-08" accentColor="violet" objective="Modularizas tus programas en funciones limpias con parámetros y retorno explícito." />

          {/* CAP 9 */}
          <h2 id="listas-diccionarios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 9. Colecciones esenciales: listas y diccionarios
          </h2>
          <p>
            <strong>Introducción:</strong> Casi todo programa maneja dos colecciones maestras: <strong>listas/arrays</strong> para guardar secuencias en orden (<code>[&quot;A&quot;, &quot;B&quot;]</code>) y <strong>objetos/diccionarios</strong> para guardar fichas con nombre de campo (<code>&#123; nombre: &quot;Ana&quot;, edad: 28 &#125;</code>).
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Colección</th>
                  <th>Cómo accedes al dato</th>
                  <th>Ejemplo típico</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Lista / Array</td>
                  <td>Por posición numérica empezando en <code>0</code></td>
                  <td>Tareas pendientes, historial de compras</td>
                </tr>
                <tr>
                  <td>Diccionario / Objeto</td>
                  <td>Por nombre de clave descriptiva</td>
                  <td>Perfil de usuario, ficha de producto</td>
                </tr>
                <tr>
                  <td>Lista de objetos</td>
                  <td>Posición + campo (<code>lista[0].nombre</code>)</td>
                  <td>Catálogo completo o filas de API JSON</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`const catalogo = [
  { id: 1, nombre: "Cuaderno", precio: 4.5 },
  { id: 2, nombre: "Bolígrafo", precio: 1.5 },
];

catalogo.push({ id: 3, nombre: "Regla", precio: 2.0 });
console.log("Segundo producto:", catalogo[1].nombre);`}
            language="javascript"
            title="lista_de_objetos.js"
            output="Segundo producto: Bolígrafo"
          />
          <CodeBlock
            code={`# En Python las estructuras lucen prácticamente idénticas:
catalogo = [
    {"id": 1, "nombre": "Cuaderno", "precio": 4.5},
    {"id": 2, "nombre": "Bolígrafo", "precio": 1.5},
]
print("Total artículos:", len(catalogo))`}
            language="python"
            title="lista_de_diccionarios.py"
            output="Total artículos: 2"
          />

          <MistakeCard
            title="Contar posiciones empezando desde 1 en lugar de 0"
            language="javascript"
            wrongCode={`const letras = ["A", "B", "C"];
console.log(letras[1]);  // Creer que devuelve "A", pero devuelve "B"`}
            errorText="Desfase de índice (off-by-one bug)."
            fixedCode={`const letras = ["A", "B", "C"];
console.log("Primero:", letras[0], "| Último:", letras[letras.length - 1]);`}
            explanation="En casi todos los lenguajes modernos los índices empiezan en 0."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Crea un array playlist con 3 canciones, agrega una cuarta al final e imprime la primera canción usando el índice 0."
            ]}
            solutionCode={`const playlist = ["Tema 1", "Tema 2", "Tema 3"];
playlist.push("Tema 4");
console.log("Primera:", playlist[0], "| Total:", playlist.length);`}
            language="javascript"
            solutionOutput="Primera: Tema 1 | Total: 4"
            solutionExplanation="Combinar listas y objetos te permite representar casi cualquier dato real (mensajes, carritos, notas)."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-09" accentColor="violet" objective="Organizas colecciones de datos reales combinando listas ordenadas y diccionarios clave-valor." />

          {/* CAP 10 */}
          <h2 id="texto-datos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 10. Textos, entrada del usuario y validaciones
          </h2>
          <p>
            <strong>Introducción:</strong> Los usuarios reales escriben espacios al final de su correo, dejan campos vacíos o escriben en mayúsculas mezcladas. Limpiar y validar entradas antes de procesarlas protege toda la aplicación.
          </p>
          <CodeBlock
            code={`function validarCorreo(entrada) {
  const limpio = entrada.trim().toLowerCase();
  if (!limpio.includes("@") || !limpio.includes(".")) {
    return { valido: false, valor: limpio };
  }
  return { valido: true, valor: limpio };
}
console.log(validarCorreo("  Pedro@MAIL.com "));`}
            language="javascript"
            title="limpiar_y_validar.js"
            output="{ valido: true, valor: 'pedro@mail.com' }"
          />
          <CodeBlock
            code={`// Convertir texto numérico a número seguro antes de operar:
const montoTexto = "49.50";
const montoNum = Number(montoTexto);
console.log("Con recargo:", montoNum + 5);`}
            language="javascript"
            title="convertir_entrada_numerica.js"
            output="Con recargo: 54.5"
          />

          <QuickCheckQuiz
            question="¿Por qué es vital llamar .trim() antes de comprobar si un campo de texto está vacío?"
            options={[
              "Convierte el texto a números",
              "Porque si el usuario escribió tres espacios '   ', .length vale 3 pero .trim().length vale 0",
              "Añade comillas al texto",
              "Borra todas las vocales"
            ]}
            correctIndex={1}
            explanation="Quitar espacios en los extremos impide que registros con puros espacios pasen por válidos."
          />

          <MistakeCard
            title="Comparar textos escritos por usuarios sin unificar mayúsculas"
            language="javascript"
            wrongCode={`if (comando === "salir") { ... } // Falla si el usuario escribe "Salir" o "SALIR"`}
            errorText="El programa ignora respuestas válidas por una mayúscula."
            fixedCode={`if (comando.trim().toLowerCase() === "salir") { ... }`}
            explanation="Normalizar con .trim().toLowerCase() evita errores de formato en comandos, correos y buscadores."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Escribe una función esContrasenaSegura(pwd) que exija al menos 8 caracteres tras quitar espacios de los bordes."
            ]}
            solutionCode={`function esContrasenaSegura(pwd) {
  return pwd.trim().length >= 8;
}
console.log(esContrasenaSegura("abc"), esContrasenaSegura("claveSegura26"));`}
            language="javascript"
            solutionOutput="false true"
            solutionExplanation="Validar entradas temprano mantiene limpias tus bases de datos y archivos."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-10" accentColor="violet" objective="Limpias y validas textos de entrada con trim(), toLowerCase() y comprobaciones tempranas." />

          {/* NIVEL 3 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Hábitos de Desarrollador</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: depurar errores sin frustración, JSON/APIs, Git/GitHub y tests.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="depuracion-errores" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Bug className="w-8 h-8 text-violet-600 shrink-0" /> 11. Depuración: leer errores paso a paso sin pánico
          </h2>
          <p>
            <strong>Introducción:</strong> Todos los programadores ven errores rojos todos los días. Un mensaje de error no es un regaño: es una pista exacta con el <strong>número de línea</strong> y el <strong>motivo</strong> para que lo resuelvas en segundos.
          </p>
          <CodeBlock
            code={`// Cómo leer un error real paso a paso:
// File "tienda.py", line 14, in calcular_total
// TypeError: unsupported operand type(s) for +: 'int' and 'str'
// -> PISTA: ve directo a la línea 14 y revisa qué tipo tiene cada variable sumada.`}
            language="text"
            title="como_leer_errores.txt"
          />
          <CodeBlock
            code={`// Técnica sencilla y poderosa: imprimir checkpoints en consola antes del fallo
function aplicarDescuento(precio, pct) {
  console.log("[DEBUG] precio:", typeof precio, precio, "| pct:", pct);
  return precio - precio * (pct / 100);
}
console.log(aplicarDescuento(100, 15));`}
            language="javascript"
            title="depuracion_checkpoints.js"
            output={`[DEBUG] precio: number 100 | pct: 15
85`}
          />

          <MistakeCard
            title="Cambiar diez líneas al azar cuando aparece un error rojo sin leer el número de línea"
            language="text"
            wrongCode={`// Modificar 4 archivos sin leer la última línea del traceback`}
            errorText="Multiplicas errores nuevos en lugar de arreglar el original."
            fixedCode={`// Lee SIEMPRE: 1) Tipo de error, 2) Número de línea, 3) Imprime las variables justo antes`}
            explanation="El diagnóstico metódico tarda 30 segundos frente a 30 minutos adivinando."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Lee este mensaje: 'ReferenceError: precioTotal is not defined at app.js:8'. ¿En qué archivo y línea debes mirar primero y qué ocurrió?"
            ]}
            solutionCode={`// Archivo: app.js | Línea: 8
// Causa: Intentaste usar la variable precioTotal antes de declararla o escribiste mal su nombre.`}
            language="javascript"
            solutionExplanation="Localizar el archivo exacto, línea y tipo convierte cualquier error en una tarea simple."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-11" accentColor="violet" objective="Lees stacktraces por tipo y línea e inspeccionas valores antes de adivinar." />

          {/* CAP 12 */}
          <h2 id="archivos-apis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 12. Cómo hablan las apps: archivos JSON, HTTP y APIs
          </h2>
          <p>
            <strong>Introducción:</strong> Tu app móvil o web consulta el clima, valida pagos o carga noticias pidiendo datos a un servidor mediante HTTP en formato <strong>JSON</strong> (el idioma universal independiente de si el servidor usa Python, Go o JavaScript).
          </p>
          <CodeBlock
            code={`// Estructura universal de un objeto JSON válido (comillas dobles obligatorias):
{
  "curso": "Aprender a Programar",
  "gratuito": true,
  "capitulos": 15,
  "temas": ["Lógica", "Funciones", "Git"]
}`}
            language="json"
            title="ejemplo_datos.json"
          />
          <CodeBlock
            code={`// Pedir ese JSON desde internet usando fetch en JavaScript:
async function consultarEjemplo() {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const tarea = await res.json();
  console.log("Título recibido:", tarea.title);
}`}
            language="javascript"
            title="consumir_api.js"
          />

          <MistakeCard
            title="Escribir comillas simples o coma final sobrante en un archivo .json"
            language="json"
            wrongCode={`{
  'nombre': 'Ana',   // JSON exige comillas dobles "" y prohíbe coma tras el último campo
}`}
            errorText="SyntaxError: Expected property name or '}' in JSON"
            fixedCode={`{
  "nombre": "Ana"
}`}
            explanation="Aunque JS permite comillas simples en objetos de código, JSON estándar exige comillas dobles."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Valida una estructura JSON usando nuestro Formateador JSON gratuito del sitio comprobando qué ocurre si dejas una coma colgante al final."
            ]}
            solutionCode={`{
  "usuario": "carlos",
  "nivel": 2,
  "completados": ["01", "02"]
}`}
            language="json"
            solutionExplanation="Conocer JSON te abre las puertas para conectar cualquier lenguaje con APIs web."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-12" accentColor="violet" objective="Comprendes cómo las apps intercambian datos en JSON a través de peticiones HTTP a APIs." />

          {/* CAP 13 */}
          <h2 id="git-github" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <GitBranch className="w-8 h-8 text-violet-600 shrink-0" /> 13. Git y GitHub desde cero: init, add, commit y push
          </h2>
          <p>
            <strong>Introducción:</strong> Olvida guardar copias llamadas <code>proyecto_final_v2_bueno_ESTE_SI.zip</code>. <strong>Git</strong> guarda cada cambio importante con fecha y descripción, y <strong>GitHub</strong> aloja tus repositorios gratis en la nube como portafolio profesional.
          </p>
          <CodeBlock
            code={`# Los 5 comandos cotidianos que usarás el 90% del tiempo:
git init                        # Inicia historial en la carpeta (solo 1 vez)
git status                      # Muestra qué archivos cambiaste
git add .                       # Prepara los cambios para fotografiar
git commit -m "Agrega calculadora"  # Guarda el punto de control con mensaje claro
git push origin main            # Sube tus commits a GitHub`}
            language="bash"
            title="flujo_diario_git.sh"
          />
          <CodeBlock
            code={`# Crea un archivo .gitignore para no subir contraseñas ni carpetas pesadas:
node_modules/
.venv/
.env`}
            language="text"
            title=".gitignore básico"
          />

          <MistakeCard
            title="Subir archivos .env con contraseñas o API keys a un repositorio público de GitHub"
            language="bash"
            wrongCode={`git add .  # Sin .gitignore sube tu archivo .env con claves secretas`}
            errorText="Bots automáticos detectan llaves filtradas en segundos."
            fixedCode={`# Agrega .env y node_modules/ dentro de .gitignore ANTES de hacer git add .`}
            explanation="Proteger tus claves y excluir dependencias instalables mantiene repositorios limpios y seguros."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Dentro de tu carpeta de práctica crea un archivo .gitignore, inicia git init y haz tu primer commit descriptivo."
            ]}
            solutionCode={`git init
git add .
git commit -m "Primer commit: ejercicios iniciales"`}
            language="bash"
            solutionExplanation="Hacer commits pequeños frecuentes facilita deshacer cambios si algo deja de funcionar."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-13" accentColor="violet" objective="Versionas proyectos con Git usando status, add, commit, .gitignore y push." />

          {/* CAP 14 */}
          <h2 id="testing-codigo-limpio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 14. Código limpio, nombres claros y primeras pruebas
          </h2>
          <p>
            <strong>Introducción:</strong> Escribir código que funcione para ti hoy es solo la mitad; escribir código legible para tu &quot;yo&quot; dentro de tres meses y verificarlo con pruebas automáticas rápidas convierte afición en oficio.
          </p>
          <CodeBlock
            code={`function aplicarIVA(monto) {
  return Number((monto * 1.21).toFixed(2));
}

// Prueba automática sencilla sin librerías externas:
console.assert(aplicarIVA(100) === 121, "Debe calcular 121 para 100");
console.log("Prueba superada con éxito.");`}
            language="javascript"
            title="primera_prueba.js"
            output="Prueba superada con éxito."
          />

          <CodeSandbox
            title="Sandbox 3 — Escribe y verifica una pequeña prueba automática"
            initialCode={`function calcularDescuento(precio, pct) {
  return precio - (precio * pct) / 100;
}

const resultado = calcularDescuento(200, 25);
console.log("Resultado:", resultado);
console.log("¿Pasó el test (esperado 150)?:", resultado === 150);`}
          />

          <QuickCheckQuiz
            question="¿Por qué conviene dividir una función gigante de 120 líneas en 4 funciones pequeñas con nombres claros?"
            options={[
              "Hace el programa más lento",
              "Cada pieza se entiende sola, se reutiliza sin duplicar y resulta muchísimo más fácil de probar y corregir",
              "Es obligatorio para que compile",
              "Reduce el tamaño del disco duro"
            ]}
            correctIndex={1}
            explanation="Funciones cortas con una sola responsabilidad reducen drásticamente los fallos ocultos."
          />

          <MistakeCard
            title="Duplicar la misma fórmula en cinco archivos distintos"
            language="javascript"
            wrongCode={`// Si mañana cambia el IVA de 21% a 18%, tendrás que buscar en 5 archivos distintos`}
            errorText="Inconsistencias garantizadas al actualizar reglas de negocio."
            fixedCode={`// Extrae UNA única función calcularImpuesto(monto) y reutilízala en todas partes`}
            explanation="Regla DRY (Don't Repeat Yourself): cambia la regla en un solo lugar y todo el proyecto queda actualizado."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "En el Sandbox 3, añade una comprobación adicional verificando calcularDescuento(50, 0) === 50."
            ]}
            solutionCode={`const sinDescuento = calcularDescuento(50, 0);
console.log("¿Pasó caso 0% (esperado 50)?:", sinDescuento === 50);`}
            language="javascript"
            solutionOutput="¿Pasó caso 0% (esperado 50)?: true"
            solutionExplanation="Probar casos borde como 0, vacíos o negativos descubre errores temprano."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-14" accentColor="violet" objective="Aplicas nombres claros, evitas duplicación de lógica y escribes tus primeras pruebas." />

          {/* NIVEL 4 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Tu Ruta Profesional</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 proyectos ejecutables: especialidades tech y plan práctico de 90 días.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ruta-profesional" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 15. Tu ruta profesional y plan realista de 90 días
          </h2>
          <p>
            <strong>Introducción:</strong> Con estas bases ya entiendes el 100 % de los ladrillos comunes de la programación. Ahora toca elegir una ruta concreta para los próximos 3 meses según lo que más disfrutes construir:
          </p>

          <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Desarrollo Web</h3>
              <p className="text-sm text-slate-700 mb-3">Sitios interactivos, paneles SaaS y servidores completos en internet.</p>
              <div className="flex flex-wrap gap-1.5">
                {["JavaScript", "TypeScript", "React", "SQL"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Datos, IA y Automatización</h3>
              <p className="text-sm text-slate-700 mb-3">Limpieza de datos, reportes automáticos, APIs y modelos predictivos.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Python", "SQL", "Pandas", "FastAPI"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Apps Móviles</h3>
              <p className="text-sm text-slate-700 mb-3">Aplicaciones nativas para Android e iOS desde un solo código.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Flutter", "Dart", "React Native"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-blue-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Backend y Sistemas</h3>
              <p className="text-sm text-slate-700 mb-3">Servicios de alto rendimiento, infraestructura cloud y herramientas CLI.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Go", "Rust", "PostgreSQL", "Docker"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <CodeBlock
            code={`// Plan realista de 90 días:
// Mes 1 -> Fundamentos en Python o JavaScript + 3 proyectos de consola.
// Mes 2 -> SQL básico + conectar una API real + subir todo a GitHub con README claro.
// Mes 3 -> Un proyecto integrador útil (web o automatización) y seguir practicando.`}
            language="text"
            title="roadmap_90_dias.txt"
          />

          <MistakeCard
            title="Pasar meses coleccionando certificados sin programar proyectos propios"
            language="text"
            wrongCode={`// 6 cursos vistos al 100% en video pero 0 repositorios propios en GitHub`}
            errorText="Bloqueo total en entrevistas prácticas o encargos reales."
            fixedCode={`// Regla 30/70: 30% leer/ver teoría y 70% escribir código y resolver fallos propios`}
            explanation="Aprendes a programar enfrentándote a problemas tuyos pequeños sin solución pegada delante."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige cuál de nuestras otras guías seguirás mañana mismo al terminar estos 6 proyectos (Python, JavaScript, SQL, Rust, Go o Flutter)."
            ]}
            solutionCode={`// Siguiente paso sugerido según tu meta:
// Web -> JavaScript -> TypeScript -> React
// Datos / Automatización -> Python -> SQL`}
            language="text"
            solutionExplanation="Seguir un camino ordenado evita saltos caóticos y multiplica tu confianza."
          />

          <ChapterCompleteButton guideSlug="aprender-a-programar" chapterId="prog-15" accentColor="violet" objective="Tienes un plan concreto de 90 días y sabes qué lenguaje especializado elegir a continuación." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 6 Proyectos Prácticos para Construir Hoy
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Conversor universal de temperatura y distancias</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function convertirKmAMillas(km) {
  return Number((km * 0.621371).toFixed(2));
}
function celsiusAFahrenheit(c) {
  return Number(((c * 9) / 5 + 32).toFixed(1));
}
console.log("10 km =", convertirKmAMillas(10), "mi | 25°C =", celsiusAFahrenheit(25), "°F");`}
              language="javascript"
              title="proyecto_1_conversor.js"
              output="10 km = 6.21 mi | 25°C = 77 °F"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Juego de adivinar el número con pistas</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function evaluarIntento(secreto, intento) {
  if (intento === secreto) return "¡Acertaste!";
  return intento < secreto ? "Más alto ↑" : "Más bajo ↓";
}
console.log(evaluarIntento(42, 30), "|", evaluarIntento(42, 42));`}
              language="javascript"
              title="proyecto_2_adivina.js"
              output="Más alto ↑ | ¡Acertaste!"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Calculadora de presupuesto 50/30/20</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Principiante-Intermedio</span>
            </div>
            <CodeBlock
              code={`function distribuirPresupuesto(ingresoMensual) {
  return {
    necesidades50: ingresoMensual * 0.5,
    deseos30: ingresoMensual * 0.3,
    ahorro20: ingresoMensual * 0.2,
  };
}
console.log(distribuirPresupuesto(2000));`}
              language="javascript"
              title="proyecto_3_presupuesto.js"
              output="{ necesidades50: 1000, deseos30: 600, ahorro20: 400 }"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Generador sencillo de contraseñas seguras</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function generarClave(longitud = 12) {
  const chars = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$";
  let clave = "";
  for (let i = 0; i < longitud; i++) {
    clave += chars[Math.floor(Math.random() * chars.length)];
  }
  return clave;
}
console.log("Clave generada:", generarClave(12));`}
              language="javascript"
              title="proyecto_4_password.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Agenda de contactos con búsqueda por nombre</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const agenda = [
  { nombre: "Carlos Ruiz", tel: "555-0101" },
  { nombre: "Laura Méndez", tel: "555-0199" },
];
function buscarContacto(q) {
  return agenda.filter((c) => c.nombre.toLowerCase().includes(q.toLowerCase()));
}
console.log(buscarContacto("laura"));`}
              language="javascript"
              title="proyecto_5_agenda.js"
              output="[ { nombre: 'Laura Méndez', tel: '555-0199' } ]"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Simulador de tienda con carrito y recibo</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const carrito = [
  { item: "Camisa", precio: 25, cant: 2 },
  { item: "Gorra", precio: 15, cant: 1 },
];
const total = carrito.reduce((acc, p) => acc + p.precio * p.cant, 0);
console.log("Artículos:", carrito.length, "| Total recibo: $" + total);`}
              language="javascript"
              title="proyecto_6_tienda.js"
              output="Artículos: 2 | Total recibo: $65"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario Esencial de Programación (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-violet-600 shrink-0" /> Preguntas Frecuentes de Quienes Empiezan
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-violet-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://code.visualstudio.com/docs" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Visual Studio Code Official Docs <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://git-scm.com/doc" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Git Official Documentation <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://developer.mozilla.org/es/docs/Learn_web_development" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">MDN — Primeros pasos en desarrollo web <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Listo para dar el salto a un lenguaje completo?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="aprender-a-programar" />

          <div className="bg-violet-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Elige tu Primer Lenguaje Práctico Ahora Mismo
              </h2>
              <p className="text-violet-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Continúa con nuestra guía paso a paso de Python (automatización, datos e IA) o JavaScript (desarrollo web interactivo).
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/python-moderno" className="no-underline bg-white text-violet-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-violet-50 transition-all shadow-lg flex items-center gap-2">
                  Python desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/javascript-es2026" className="no-underline bg-violet-700 text-white border border-violet-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-violet-800 transition-all shadow-lg flex items-center gap-2">
                  JavaScript desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
