import Link from 'next/link';
import Image from 'next/image';
import {
  Terminal, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Code, Zap, Layers,
  Cpu, ShieldCheck, HelpCircle, ArrowRight, Database, Globe, Bot, Wrench, FolderGit2,
  Rocket, ExternalLink, FileCode2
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
  title: "Python desde Cero: Guía Completa para Aprender a Programar Paso a Paso (2026)",
  description: "Aprende Python desde cero con esta guía progresiva en 15 capítulos: instalación, variables, condicionales, bucles, funciones, estructuras de datos, POO, librerías, ejercicios resueltos y 6 proyectos prácticos.",
  openGraph: {
    title: "Python desde Cero: Guía Completa para Aprender a Programar Paso a Paso (2026)",
    description: "Guía educativa progresiva en 4 niveles y 15 capítulos para pasar de cero conocimientos a construir tus propios programas en Python.",
    url: "https://aldiadetodo.com/guias/python-moderno",
    type: "article",
    images: [{ url: '/images/guias/python.png' }]
  },
  alternates: { canonical: '/guias/python-moderno' },
};

const chapters = [
  { id: "01", label: "¿Qué es Python y para qué sirve?", href: "#que-es-python" },
  { id: "02", label: "Instalación y entorno de trabajo", href: "#instalacion" },
  { id: "03", label: "Tu primer programa en Python", href: "#primer-programa" },
  { id: "04", label: "Variables, constantes y tipos de datos", href: "#variables-tipos" },
  { id: "05", label: "Operadores aritméticos, comparación y lógicos", href: "#operadores" },
  { id: "06", label: "Condicionales: if, elif y else", href: "#condicionales" },
  { id: "07", label: "Bucles: for, while y range()", href: "#bucles" },
  { id: "08", label: "Funciones, parámetros y return", href: "#funciones" },
  { id: "09", label: "Listas, tuplas, conjuntos y diccionarios", href: "#estructuras-datos" },
  { id: "10", label: "Manejo de cadenas de texto", href: "#cadenas-texto" },
  { id: "11", label: "Manejo de excepciones (try/except)", href: "#excepciones" },
  { id: "12", label: "Archivos TXT, CSV y JSON", href: "#archivos" },
  { id: "13", label: "Programación orientada a objetos (POO)", href: "#poo" },
  { id: "14", label: "Módulos, pip y entornos virtuales", href: "#modulos-entornos" },
  { id: "15", label: "Librerías, automatización y áreas reales", href: "#librerias-aplicaciones" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos de Python",
    subtitle: "Primer contacto, entorno y bases del lenguaje",
    chapters: [
      { id: "cap-01", num: "01", label: "¿Qué es Python y para qué sirve?", href: "#que-es-python" },
      { id: "cap-02", num: "02", label: "Instalación y entorno", href: "#instalacion" },
      { id: "cap-03", num: "03", label: "Tu primer programa", href: "#primer-programa" },
      { id: "cap-04", num: "04", label: "Variables y tipos de datos", href: "#variables-tipos" },
      { id: "cap-05", num: "05", label: "Operadores en Python", href: "#operadores" },
    ],
  },
  {
    levelNumber: 2,
    title: "Lógica y Estructuras de Programación",
    subtitle: "Decisiones, repeticiones, funciones y colecciones",
    chapters: [
      { id: "cap-06", num: "06", label: "Condicionales if / elif / else", href: "#condicionales" },
      { id: "cap-07", num: "07", label: "Bucles for y while", href: "#bucles" },
      { id: "cap-08", num: "08", label: "Funciones y parámetros", href: "#funciones" },
      { id: "cap-09", num: "09", label: "Listas, tuplas, sets y dicts", href: "#estructuras-datos" },
      { id: "cap-10", num: "10", label: "Cadenas de texto", href: "#cadenas-texto" },
    ],
  },
  {
    levelNumber: 3,
    title: "Programación Intermedia",
    subtitle: "Errores controlados, archivos, objetos y proyectos ordenados",
    chapters: [
      { id: "cap-11", num: "11", label: "Manejo de excepciones", href: "#excepciones" },
      { id: "cap-12", num: "12", label: "Archivos y datos JSON/CSV", href: "#archivos" },
      { id: "cap-13", num: "13", label: "Programación orientada a objetos", href: "#poo" },
      { id: "cap-14", num: "14", label: "Módulos y entornos virtuales", href: "#modulos-entornos" },
    ],
  },
  {
    levelNumber: 4,
    title: "Python Aplicado",
    subtitle: "Ecosistema profesional y camino hacia tus proyectos",
    chapters: [
      { id: "cap-15", num: "15", label: "Librerías y áreas de aplicación", href: "#librerias-aplicaciones" },
    ],
  },
];

const glossaryTerms = [
  {
    term: "Algoritmo",
    definition: "Secuencia ordenada y finita de pasos lógicos que resuelven un problema específico antes de escribir código.",
    example: "1. Pedir precio -> 2. Sumar IVA -> 3. Mostrar total"
  },
  {
    term: "Variable",
    definition: "Nombre simbólico que apunta a un dato guardado en memoria cuyo valor puede cambiar durante el programa.",
    example: 'usuario = "Lucía"'
  },
  {
    term: "Tipo de dato",
    definition: "Clasificación que indica qué clase de valor guarda una variable y qué operaciones permite (texto, entero, decimal, booleano).",
    example: "type(25)  # <class 'int'>"
  },
  {
    term: "Indentación",
    definition: "Sangría obligatoria al inicio de una línea (por convención 4 espacios en Python) que define qué instrucciones pertenecen a un bloque.",
    example: "if edad >= 18:\n    print('Mayor')"
  },
  {
    term: "Booleano (bool)",
    definition: "Tipo lógico que únicamente puede tomar dos valores exactos: True (verdadero) o False (falso).",
    example: "tiene_descuento = True"
  },
  {
    term: "Bucle (Loop)",
    definition: "Estructura de control que repite un bloque de código varias veces, ya sea recorriendo una colección (for) o mientras una condición se cumpla (while).",
    example: "for n in range(5): print(n)"
  },
  {
    term: "Función (def)",
    definition: "Bloque de código reutilizable con un nombre propio que puede recibir datos de entrada (parámetros) y devolver un resultado (return).",
    example: "def doble(x): return x * 2"
  },
  {
    term: "Parámetro y Argumento",
    definition: "El parámetro es la variable definida en la firma de la función; el argumento es el valor real que pasas al llamarla.",
    example: "def saludar(nombre): ...  # parámetro"
  },
  {
    term: "Lista (list)",
    definition: "Colección ordenada y mutable que permite guardar múltiples elementos (incluso repetidos) entre corchetes.",
    example: 'tareas = ["Estudiar", "Practicar"]'
  },
  {
    term: "Tupla (tuple)",
    definition: "Colección ordenada pero inmutable: una vez creada entre paréntesis, no puedes añadir ni modificar sus elementos.",
    example: "coordenadas = (40.4168, -3.7038)"
  },
  {
    term: "Diccionario (dict)",
    definition: "Estructura que almacena pares clave-valor entre llaves para buscar información al instante por nombre en lugar de por posición.",
    example: 'producto = {"nombre": "Monitor", "precio": 220}'
  },
  {
    term: "Conjunto (set)",
    definition: "Colección no ordenada que elimina automáticamente elementos duplicados y permite operaciones matemáticas de conjuntos.",
    example: "etiquetas = {'python', 'web'}"
  },
  {
    term: "Excepción",
    definition: "Evento de error detectado durante la ejecución de un programa (como dividir por cero) que puede capturarse con try/except sin cerrar el script.",
    example: "except ValueError:\n    print('Número inválido')"
  },
  {
    term: "JSON",
    definition: "Formato ligero de texto basado en pares clave-valor y listas, muy usado para guardar configuraciones e intercambiar datos en internet.",
    example: '{"activo": true, "puntos": 120}'
  },
  {
    term: "Clase (class)",
    definition: "Molde o plantilla en Programación Orientada a Objetos que agrupa atributos (datos) y métodos (acciones) bajo un mismo concepto.",
    example: "class Usuario:\n    def __init__(self, nombre): ..."
  },
  {
    term: "Instancia (Objeto)",
    definition: "Cada ejemplar concreto creado a partir de una clase, con sus propios datos independientes en memoria.",
    example: 'ana = Usuario("Ana")'
  },
  {
    term: "Módulo y Paquete",
    definition: "Un módulo es un archivo .py reutilizable; un paquete es una carpeta con varios módulos organizados juntos.",
    example: "import math\nfrom datetime import date"
  },
  {
    term: "Entorno Virtual (venv / uv)",
    definition: "Carpeta aislada por proyecto que guarda sus propias versiones de librerías sin mezclar ni romper otros programas en tu computadora.",
    example: "python -m venv .venv"
  }
];

const faqs = [
  {
    q: "¿Necesito saber matemáticas avanzadas para empezar a programar en Python?",
    a: "No. Para aprender fundamentos, automatización, desarrollo web o crear aplicaciones cotidianas solo necesitas aritmética básica (sumar, restar, porcentajes) y lógica ordenada. Las matemáticas más avanzadas únicamente aparecen si más adelante te especializas en ciencia de datos, gráficos 3D o inteligencia artificial."
  },
  {
    q: "¿Qué versión de Python debo instalar hoy: Python 3.12, 3.13 o Python 2?",
    a: "Instala siempre Python 3 (cualquier versión reciente 3.12, 3.13 o superior descargada desde python.org). Python 2 quedó obsoleto y sin soporte hace años. Todo lo que aprendas en esta guía funciona perfectamente en Python 3 moderno."
  },
  {
    q: "¿Cuánto tiempo toma aprender lo suficiente para hacer proyectos propios?",
    a: "Con una práctica constante de 45 a 60 minutos diarios, en 3 o 4 semanas dominarás variables, condiciones, bucles, funciones y archivos para automatizar tareas pequeñas. Llegar a construir proyectos web, análisis de datos o aplicaciones medianas toma entre 3 y 6 meses practicando con proyectos reales."
  },
  {
    q: "¿Es mejor empezar usando Visual Studio Code o PyCharm?",
    a: "Para empezar, Visual Studio Code (con la extensión oficial de Microsoft para Python) es ligero, gratuito y sirve también si luego aprendes HTML, CSS, JavaScript o SQL. PyCharm Community también es excelente y viene muy completo de serie para proyectos puramente Python; cualquiera de los dos es una gran elección."
  },
  {
    q: "¿Sirve igual Windows que Mac o Linux para aprender Python?",
    a: "Sí. El código Python es idéntico en los tres sistemas. La única diferencia inicial está en el comando de consola para abrirlo (en Windows suele usarse python o py, mientras en macOS y Linux suele usarse python3) y en marcar la casilla 'Add python.exe to PATH' durante la instalación en Windows."
  },
  {
    q: "¿Cuál es la diferencia práctica entre una lista y una tupla?",
    a: "Una lista ([1, 2, 3]) puede crecer, reducirse o cambiar valores después de crearse; úsala para carritos de compra, tareas o historiales. Una tupla ((1, 2, 3)) es inmutable; úsala para datos fijos como coordenadas geográficas, días o configuraciones que no deben alterarse por accidente."
  },
  {
    q: "¿Qué proyecto me conviene construir primero para no quedarme solo en la teoría?",
    a: "Empieza con programas pequeños de consola que resuelvan algo útil para ti: una calculadora de gastos o propinas, una lista de tareas que guarde los datos en un archivo JSON o un organizador automático de archivos en tu carpeta de Descargas."
  },
  {
    q: "¿Cómo paso de hacer ejercicios sueltos a conseguir un trabajo o proyectos freelance?",
    a: "El salto ocurre cuando eliges un área aplicada (por ejemplo backend con FastAPI/Django, automatización con scripts o análisis de datos con Pandas), publicas 3 o 4 proyectos bien documentados en GitHub explicando qué problema resuelven y acompañas tus scripts con pruebas básicas y manejo de errores."
  }
];

export default function GuiaPythonCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Python desde Cero: Guía Completa para Aprender a Programar Paso a Paso (2026)',
    description: 'Curso y guía progresiva de Python en 15 capítulos y 4 niveles: fundamentos, estructuras, POO, librerías, ejercicios resueltos y 6 proyectos reales.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/python-moderno',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-green-50 to-white py-20 md:py-24 border-b border-green-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-green-700 hover:text-green-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-green-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-green-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-green-200 rotate-3 border-4 border-white">
              <Terminal className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Python desde Cero: <span className="text-green-600">De Tus Primeras Líneas a Proyectos Reales</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Guía progresiva diseñada para aprender haciendo: 15 capítulos divididos en 4 niveles, más de 30 ejemplos ejecutables, errores comunes resueltos, ejercicios paso a paso y 6 proyectos finales.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-green-600" /> 15 capítulos progresivos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-green-600" /> Nivel: Cero a Intermedio</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-green-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-green-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Python desde Cero: Guía Completa" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/python.png" alt="Aprende Python desde cero paso a paso" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-green-500 pl-6 bg-green-50/80 py-6 rounded-r-3xl pr-6">
            Aprender a programar no consiste en memorizar definiciones sueltas. En esta guía avanzarás paso a paso desde instalar Python en tu computadora hasta leer archivos, manejar errores, diseñar tus propias clases y construir programas reales completos.
          </p>

          <p className="mb-10 text-slate-700 leading-relaxed">
            Si nunca has escrito una línea de código, empieza por el <strong>Capítulo 1</strong> y sigue el orden numérico. Si ya conoces lo básico, usa el <strong>Índice Interactivo</strong> inferior para saltar directo a estructuras de datos, manejo de archivos o a la sección de <strong>6 Proyectos Prácticos</strong>, marcando tu avance conforme completes los objetivos de cada bloque.
          </p>

          <GuideProgressIndex guideSlug="python-moderno" levels={levels} accentColor="green" />

          {/* ==================== NIVEL 1 ==================== */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de Python</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: qué es, instalación, primer programa, variables y operadores.</p>
            </div>
          </div>

          {/* CAPITULO 1 */}
          <h2 id="que-es-python" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-green-600 shrink-0" /> 1. ¿Qué es Python y para qué sirve?
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de instalar nada, necesitas entender por qué Python se convirtió en el lenguaje favorito tanto de universidades como de empresas tecnológicas y científicos. En este capítulo descubrirás qué lo hace diferente y qué puertas profesionales abre.
          </p>
          <p>
            <strong>Explicación sencilla:</strong> Un lenguaje de programación es simplemente un idioma claro con reglas estrictas para darle instrucciones exactas a una computadora. Mientras algunos lenguajes antiguos requieren muchas líneas llenas de llaves, puntos y coma y declaraciones técnicas solo para mostrar una frase, Guido van Rossum diseñó Python en 1991 con una prioridad distinta: <strong>que el código se lea casi como inglés natural</strong>.
          </p>
          <p>
            Python es un lenguaje <strong>interpretado</strong> (ejecuta tu código línea por línea sin compilación manual previa), <strong>multiplataforma</strong> (funciona igual en Windows, macOS y Linux) y de <strong>propósito general</strong>: la misma base te sirve tanto para crear páginas web como para analizar hojas gigantes de Excel, automatizar descargas o entrenar modelos de inteligencia artificial.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Área real</th>
                  <th>Qué puedes construir con Python</th>
                  <th>Ejemplos conocidos o herramientas</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Automatización diaria</td>
                  <td>Renombrar cientos de archivos, generar reportes PDF, leer correos y mover datos de Excel</td>
                  <td><code>os</code>, <code>pathlib</code>, <code>openpyxl</code></td>
                </tr>
                <tr>
                  <td>Desarrollo web (Backend)</td>
                  <td>APIs rápidas, tiendas online, paneles administrativos y servidores seguros</td>
                  <td>Django, FastAPI, Flask</td>
                </tr>
                <tr>
                  <td>Ciencia y análisis de datos</td>
                  <td>Limpiar archivos CSV enormes, calcular estadísticas y dibujar gráficos claros</td>
                  <td>Pandas, NumPy, Matplotlib</td>
                </tr>
                <tr>
                  <td>Inteligencia artificial</td>
                  <td>Predicciones de ventas, clasificación de imágenes y conexión con LLMs</td>
                  <td>Scikit-learn, PyTorch, TensorFlow</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            <strong>Un vistazo real:</strong> Observa lo legible que resulta comparar dos idiomas de programación haciendo exactamente lo mismo (saludar tres veces):
          </p>
          <CodeBlock
            code={String.raw`# Así de claro se lee un programa sencillo en Python
nombre = "Lucía"

for numero in range(1, 4):
    print(f"Intento {numero}: ¡Bienvenida a Python, {nombre}!")`}
            language="python"
            title="ejemplo_legibilidad.py"
            output={String.raw`Intento 1: ¡Bienvenida a Python, Lucía!
Intento 2: ¡Bienvenida a Python, Lucía!
Intento 3: ¡Bienvenida a Python, Lucía!`}
          />

          <MistakeCard
            title="Confundir Python con una sola especialización cerrada"
            wrongCode={String.raw`# Pensar que Python "solo sirve para Inteligencia Artificial"
# y saltarse los fundamentos para copiar librerías complejas
import tensorflow as tf  # Sin saber aún listas, funciones ni bucles`}
            errorText="Resultado habitual: frustración al primer error porque no entiendes la sintaxis base."
            fixedCode={String.raw`# Camino sólido paso a paso:
# 1. Dominar variables, bucles, funciones y archivos
# 2. Elegir un área aplicada (Web, Datos o Automatización)`}
            explanation="Todas las librerías avanzadas de IA o web están escritas sobre las mismas estructuras básicas de Python. Aprender primero los fundamentos vuelve diez veces más rápido cualquier paso posterior."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Escribe en una libreta o archivo de texto 3 tareas repetitivas de tu trabajo o estudio que te gustaría automatizar.",
              "Identifica cuál de las cuatro áreas de la tabla superior te interesa más a mediano plazo (automatización, web, datos o IA).",
              "Lee en voz alta las 4 líneas del ejemplo de Lucía arriba: ¿puedes deducir qué hace 'range(1, 4)' sin haber visto aún bucles?"
            ]}
            solutionCode={String.raw`# Ejemplo de meta clara para tu aprendizaje:
objetivo = "Automatizar reportes semanales de gastos desde CSV"
print("Mi primer proyecto meta:", objetivo)`}
            solutionOutput="Mi primer proyecto meta: Automatizar reportes semanales de gastos desde CSV"
            solutionExplanation="Definir un problema real sencillo que quieras resolver desde el día 1 mantiene alta tu motivación cuando aprendas bucles y lectura de archivos."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-01"
            objective="Comprendes qué es Python, por qué destaca su legibilidad y en qué áreas prácticas se utiliza."
          />

          {/* CAPITULO 2 */}
          <h2 id="instalacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-green-600 shrink-0" /> 2. Instalación y configuración del entorno
          </h2>
          <p>
            <strong>Introducción:</strong> Para escribir y ejecutar código necesitas dos piezas: el intérprete oficial de Python (el motor que entiende tu código) y un editor de código cómodo donde escribir archivos <code>.py</code> sin pelearte con el Bloc de notas.
          </p>
          <p>
            <strong>Paso a paso según tu sistema operativo:</strong>
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>En Windows:</strong> entra a <em>python.org/downloads</em>, descarga el instalador de Python 3 más reciente y —paso crítico— marca la casilla inferior <strong>&quot;Add python.exe to PATH&quot;</strong> antes de pulsar <em>Install Now</em>. Esto permite ejecutar <code>python</code> desde cualquier carpeta en tu consola.</li>
            <li><strong>En macOS:</strong> puedes descargar el instalador oficial <code>.pkg</code> desde <em>python.org</em> o instalarlo desde terminal con Homebrew (<code>brew install python</code>). En Mac usarás el comando <code>python3</code>.</li>
            <li><strong>En Linux (Ubuntu/Debian):</strong> suele venir preinstalado. Comprueba si lo tienes abriendo la terminal o instala las herramientas necesarias con el gestor de paquetes de tu distribución.</li>
          </ul>
          <p>
            <strong>Tu editor de código (Visual Studio Code):</strong> Descarga <strong>Visual Studio Code</strong> (gratuito), ábrelo, ve al ícono de Extensiones en la barra izquierda (cuatro cuadritos), busca <strong>Python (de Microsoft)</strong> y pulsa Instalar. Eso activará autocompletado, coloreado de sintaxis y un botón verde de &quot;Play&quot; en la esquina superior derecha para ejecutar cualquier archivo con un clic.
          </p>
          <p>
            <strong>Comprobación en la terminal:</strong> Abre la terminal integrada de VS Code (menú <em>Terminal -&gt; New Terminal</em>) y ejecuta uno de los siguientes comandos para confirmar que todo quedó listo:
          </p>
          <CodeBlock
            code={String.raw`# En Windows:
python --version

# En macOS o Linux:
python3 --version`}
            language="bash"
            title="Verificación en terminal"
            output="Python 3.13.2"
          />
          <CodeBlock
            code={String.raw`# Comprueba también que pip (el instalador de librerías) responde
python -m pip --version`}
            language="bash"
            title="Verificar gestor de paquetes pip"
            output="pip 25.0 from ...\site-packages\pip (python 3.13)"
          />

          <MistakeCard
            title="Olvidar marcar 'Add python.exe to PATH' en Windows"
            language="bash"
            wrongCode={String.raw`C:\Users\Ana> python --version`}
            errorText="'python' no se reconoce como un comando interno o externo, programa o archivo por lotes ejecutable."
            fixedCode={String.raw`# Opción A: Probar el lanzador oficial de Windows:
py --version

# Opción B (recomendada): Volver a ejecutar el instalador -> Modify
# y marcar "Add Python to environment variables" (PATH).`}
            explanation="Sin Python registrado en la variable PATH del sistema, Windows no sabe en qué carpeta buscar python.exe cuando escribes su nombre en la consola."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Instala Python 3 en tu computadora (recordando marcar 'Add python.exe to PATH' si usas Windows).",
              "Abre tu terminal o símbolo del sistema y verifica qué versión exacta responde con python --version o python3 --version.",
              "Crea una carpeta nueva llamada curso-python en tu escritorio o Documentos y ábrela dentro de Visual Studio Code."
            ]}
            solutionCode={String.raw`# Secuencia recomendada en terminal dentro de VS Code:
mkdir curso-python
cd curso-python
python --version`}
            language="bash"
            solutionOutput="Python 3.13.2"
            solutionExplanation="Trabajar desde una carpeta dedicada mantiene ordenados todos los ejercicios y proyectos que irás creando capítulo tras capítulo."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-02"
            objective="Tienes Python 3 instalado, verificado en terminal y un editor configurado listo para escribir archivos .py."
          />

          {/* CAPITULO 3 */}
          <h2 id="primer-programa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-green-600 shrink-0" /> 3. Tu primer programa en Python
          </h2>
          <p>
            <strong>Introducción:</strong> Es momento de escribir y ejecutar tu primer archivo real de Python desde cero, mostrar mensajes en pantalla y pedir datos al usuario por teclado.
          </p>
          <p>
            <strong>Explicación y sintaxis:</strong> Crea un archivo nuevo llamado <code>hola.py</code> dentro de tu carpeta de trabajo. Dos funciones integradas forman tus primeros superpoderes en Python:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><code>print(...)</code>: imprime texto o resultados en la pantalla de la consola. Todo texto debe ir encerrado entre comillas simples (<code>&#39;...&#39;</code>) o dobles (<code>&quot;...&quot;</code>).</li>
            <li><code>input(&quot;Pregunta: &quot;)</code>: detiene el programa, muestra la pregunta y espera a que el usuario escriba algo y pulse Enter.</li>
            <li><code># Comentario</code>: cualquier línea que empieza con almohadilla (<code>#</code>) es ignorada por Python; sirve para dejar notas humanas para ti o tu equipo.</li>
          </ul>
          <CodeBlock
            code={String.raw`# Mi primer programa interactivo en Python
print("¡Hola! Bienvenido al mundo de Python.")

# Pedimos el nombre al usuario y lo guardamos
nombre = input("¿Cómo te llamas? ")

# Mostramos un saludo personalizado
print("Mucho gusto,", nombre, "- ya eres programador.")`}
            language="python"
            title="hola.py"
            output={String.raw`¡Hola! Bienvenido al mundo de Python.
¿Cómo te llamas? Carlos
Mucho gusto, Carlos - ya eres programador.`}
          />
          <p>
            <strong>Aplicación práctica con separadores y saltos de línea:</strong> Puedes controlar cómo <code>print()</code> separa valores usando <code>sep</code> o imprime varias líneas con <code>\n</code>:
          </p>
          <CodeBlock
            code={String.raw`print("01", "12", "2026", sep="/")
print("Línea 1\nLínea 2")`}
            language="python"
            title="formato_print.py"
            output={String.raw`01/12/2026
Línea 1
Línea 2`}
          />
          <p>
            <strong>Cómo ejecutarlo:</strong> Guarda el archivo con <code>Ctrl + S</code> (o <code>Cmd + S</code> en Mac) y ejecuta en la terminal <code>python hola.py</code> (o pulsa el botón de reproducir en VS Code).
          </p>

          <MistakeCard
            title="Ejecutar el archivo sin guardarlo o escribir print con mayúscula"
            wrongCode={String.raw`Print("Hola mundo")   # P mayúscula -> Python distingue mayúsculas
# O editar el archivo en VS Code y olvidar Ctrl + S antes de ejecutar`}
            errorText="NameError: name 'Print' is not defined"
            fixedCode={String.raw`print("Hola mundo")   # Siempre en minúsculas exactas`}
            explanation="Python es sensible a mayúsculas y minúsculas (case-sensitive). Print y print son nombres totalmente distintos. Además, si ves un punto blanco en la pestaña de VS Code, tu archivo aún tiene cambios sin guardar."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Crea un archivo presentacion.py que imprima tu nombre en una línea y tu ciudad en otra usando dos llamadas a print().",
              "Agrega un comentario # al inicio del archivo explicando qué hace el programa.",
              "Usa input() para preguntar cuál es la comida favorita del usuario y respóndele en pantalla usando lo que escribió."
            ]}
            solutionCode={String.raw`# Programa de bienvenida y gustos personales
print("Hola, me llamo Elena")
print("Estoy aprendiendo Python desde cero")

comida = input("¿Cuál es tu comida favorita? ")
print("¡Qué rico! A mí también me encanta:", comida)`}
            solutionOutput={String.raw`Hola, me llamo Elena
Estoy aprendiendo Python desde cero
¿Cuál es tu comida favorita? Tacos al pastor
¡Qué rico! A mí también me encanta: Tacos al pastor`}
            solutionExplanation="input() captura cualquier respuesta del usuario como texto y la guarda en una variable lista para reutilizarse en print()."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-03"
            objective="Sabes crear un archivo .py, añadir comentarios, mostrar textos con print(), pedir datos con input() y ejecutarlo en consola."
          />

          {/* CAPITULO 4 */}
          <h2 id="variables-tipos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Database className="w-8 h-8 text-green-600 shrink-0" /> 4. Variables, constantes y tipos de datos
          </h2>
          <p>
            <strong>Introducción:</strong> Ningún programa útil trabaja con datos fijos para siempre. Necesitas cajas etiquetadas donde guardar precios, edades, nombres o estados (encendido/apagado). En este capítulo dominarás las variables y los 8 tipos esenciales de Python.
          </p>
          <p>
            <strong>¿Qué es una variable?</strong> Es un nombre que etiqueta un valor en memoria usando el signo igual (<code>=</code>). A diferencia de otros lenguajes, en Python <strong>no necesitas declarar antes el tipo de dato</strong>: Python lo deduce automáticamente según el valor asignado (tipado dinámico). Por convención (PEP 8), los nombres de variables van en <code>snake_case</code> (minúsculas separadas por guion bajo) y las constantes que no deberían cambiar se escriben en <code>MAYUSCULAS</code> (por ejemplo <code>IVA = 0.21</code>).
          </p>
          <CodeBlock
            code={String.raw`nombre = "Carlos"      # str (texto)
edad = 25              # int (entero)
altura = 1.75          # float (decimal con punto)
es_estudiante = True   # bool (verdadero o falso)
TASA_IVA = 0.21        # Convención para constantes

print(nombre, edad, altura, es_estudiante)
print(type(nombre))
print(type(edad))
print(type(altura))`}
            language="python"
            title="variables_basicas.py"
            output={String.raw`Carlos 25 1.75 True
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>`}
          />

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Nombre completo</th>
                  <th>Qué representa</th>
                  <th>Ejemplo real</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>str</code></td>
                  <td>String (Cadena)</td>
                  <td>Texto entre comillas simples o dobles</td>
                  <td><code>&quot;Hola mundo&quot;</code></td>
                </tr>
                <tr>
                  <td><code>int</code></td>
                  <td>Integer (Entero)</td>
                  <td>Números exactos positivos, negativos o cero</td>
                  <td><code>25</code>, <code>-10</code>, <code>0</code></td>
                </tr>
                <tr>
                  <td><code>float</code></td>
                  <td>Flotante (Decimal)</td>
                  <td>Números con parte decimal separados por punto</td>
                  <td><code>19.90</code>, <code>3.14</code></td>
                </tr>
                <tr>
                  <td><code>bool</code></td>
                  <td>Booleano</td>
                  <td>Solo dos valores lógicos posibles (con mayúscula inicial)</td>
                  <td><code>True</code>, <code>False</code></td>
                </tr>
                <tr>
                  <td><code>list</code></td>
                  <td>Lista</td>
                  <td>Colección ordenada y modificable</td>
                  <td><code>[1, 2, 3]</code></td>
                </tr>
                <tr>
                  <td><code>tuple</code></td>
                  <td>Tupla</td>
                  <td>Colección ordenada inmutable</td>
                  <td><code>(1, 2, 3)</code></td>
                </tr>
                <tr>
                  <td><code>dict</code></td>
                  <td>Diccionario</td>
                  <td>Pares clave-valor</td>
                  <td><code>&#123;&quot;nombre&quot;: &quot;Ana&quot;&#125;</code></td>
                </tr>
                <tr>
                  <td><code>set</code></td>
                  <td>Conjunto</td>
                  <td>Colección sin elementos duplicados</td>
                  <td><code>&#123;1, 2, 3&#125;</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            <strong>Conversión de tipos (Casting):</strong> Recuerda un detalle vital cuando uses <code>input()</code>: ¡siempre devuelve texto (<code>str</code>), incluso si el usuario teclea un número! Para hacer operaciones matemáticas primero conviértelo con <code>int(...)</code> o <code>float(...)</code>.
          </p>
          <CodeBlock
            code={String.raw`anio_texto = input("¿En qué año naciste? ")  # Devuelve str, ej. "1998"
anio_numero = int(anio_texto)                 # Convertimos a entero (int)
edad_aprox = 2026 - anio_numero

print("Tu edad aproximada es:", edad_aprox)`}
            language="python"
            title="conversion_tipos.py"
            output={String.raw`¿En qué año naciste? 1998
Tu edad aproximada es: 28`}
          />

          <QuickCheckQuiz
            question="¿Qué imprimirá en pantalla la función type(resultado) al ejecutar este fragmento?"
            code={String.raw`precio = "19.50"
resultado = float(precio) * 2
print(type(resultado))`}
            options={[
              "<class 'str'>",
              "<class 'int'>",
              "<class 'float'>",
              "Error de tipo (TypeError)"
            ]}
            correctIndex={2}
            explanation="Aunque precio comienza como texto ('19.50'), float(precio) lo convierte al número decimal 19.5 y multiplicarlo por 2 devuelve 39.0, cuyo tipo es float."
          />

          <MistakeCard
            title="Usar una variable sin definirla o sumar texto + número"
            wrongCode={String.raw`edad = input("Tu edad: ")
proximo_anio = edad + 1   # Error: edad es texto ("20"), no número
print(ciudad)             # Error: ciudad nunca fue creada`}
            errorText="TypeError: can only concatenate str (not 'int') to str / NameError: name 'ciudad' is not defined"
            fixedCode={String.raw`edad = int(input("Tu edad: "))
proximo_anio = edad + 1
ciudad = "Madrid"
print(ciudad, proximo_anio)`}
            explanation="Python no adivina si quieres concatenar palabras o sumar matemáticas cuando mezclas texto y entero. Convierte explícitamente con int() o float() y crea siempre la variable antes de imprimirla."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Crea tres variables: producto (texto), precio (decimal) y stock (entero).",
              "Crea una variable booleana disponible con valor True.",
              "Imprime el resultado de type() para cada una de tus cuatro variables.",
              "Pide al usuario su peso en kilogramos usando input() + float() y muestra el valor multiplicado por 2."
            ]}
            solutionCode={String.raw`producto = "Teclado mecánico"
precio = 59.99
stock = 14
disponible = True

print(type(producto), type(precio), type(stock), type(disponible))

peso = float(input("Ingresa tu peso en kg: "))
print("El doble de tu peso es:", peso * 2)`}
            solutionOutput={String.raw`<class 'str'> <class 'float'> <class 'int'> <class 'bool'>
Ingresa tu peso en kg: 70.5
El doble de tu peso es: 141.0`}
            solutionExplanation="Usamos str, float, int y bool correctamente, comprobando sus clases con type() y convirtiendo la entrada del usuario con float() antes de multiplicar."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-04"
            objective="Creas variables bien nombradas, identificas los tipos básicos con type() y conviertes entradas entre str, int y float."
          />

          {/* CAPITULO 5 */}
          <h2 id="operadores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-green-600 shrink-0" /> 5. Operadores aritméticos, comparación y lógicos
          </h2>
          <p>
            <strong>Introducción:</strong> Con los operadores puedes realizar cálculos financieros, comparar precios, validar contraseñas o comprobar si alguien cumple varias condiciones al mismo tiempo.
          </p>
          <p>
            <strong>Explicación sencilla:</strong> Existen tres grupos que usarás todos los días: los <strong>aritméticos</strong> (calculan números), los de <strong>comparación</strong> (siempre devuelven <code>True</code> o <code>False</code>) y los <strong>lógicos</strong> (combinan comparaciones con <code>and</code>, <code>or</code> y <code>not</code>).
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Grupo</th>
                  <th>Operadores clave</th>
                  <th>Ejemplo y resultado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aritméticos</td>
                  <td><code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (decimal), <code>//</code> (entera), <code>%</code> (módulo/resto), <code>**</code> (potencia)</td>
                  <td><code>10 // 3</code> -&gt; <code>3</code> | <code>10 % 3</code> -&gt; <code>1</code> | <code>2 ** 3</code> -&gt; <code>8</code></td>
                </tr>
                <tr>
                  <td>Comparación</td>
                  <td><code>==</code> (igual a), <code>!=</code> (distinto), <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code></td>
                  <td><code>5 == 5</code> -&gt; <code>True</code> | <code>7 != 7</code> -&gt; <code>False</code></td>
                </tr>
                <tr>
                  <td>Lógicos</td>
                  <td><code>and</code> (ambas ciertas), <code>or</code> (al menos una), <code>not</code> (invierte)</td>
                  <td><code>edad &gt;= 18 and tiene_entrada</code> -&gt; <code>True / False</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            <strong>Aplicación real:</strong> Calcular la propina, el resto al repartir una cuenta y verificar si un cliente aplica a envío gratis (por comprar más de 50 o ser miembro VIP):
          </p>
          <CodeBlock
            code={String.raw`subtotal = 45.0
es_vip = True

aplica_envio_gratis = subtotal >= 50 or es_vip
precio_con_impuesto = subtotal * 1.16

print("¿Envío gratis?", aplica_envio_gratis)
print("Total con IVA (16%):", round(precio_con_impuesto, 2))
print("¿17 es par?", 17 % 2 == 0)  # El operador % comprueba divisibilidad`}
            language="python"
            title="operadores_reales.py"
            output={String.raw`¿Envío gratis? True
Total con IVA (16%): 52.2
¿17 es par? False`}
          />
          <p>
            <strong>Sintaxis de potencias, división entera y negación con <code>not</code>:</strong> Muy útil al repartir paquetes exactos sin decimales ni validar sesiones cerradas:
          </p>
          <CodeBlock
            code={String.raw`cajas_llenas = 25 // 6     # Cuántas cajas completas de 6 caben en 25 unidades
sueltas = 25 % 6           # Cuántas unidades sobran
sesion_iniciada = False

print(f"Cajas completas: {cajas_llenas}, Sueltas: {sueltas}")
print("¿Mostrar botón Entrar?:", not sesion_iniciada)`}
            language="python"
            title="division_entera_y_not.py"
            output={String.raw`Cajas completas: 4, Sueltas: 1
¿Mostrar botón Entrar?: True`}
          />

          <MistakeCard
            title="Confundir asignación (=) con comparación de igualdad (==)"
            wrongCode={String.raw`nivel = 10
if nivel = 10:   # Error de sintaxis: un solo = asigna, no compara
    print("Nivel máximo")`}
            errorText="SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?"
            fixedCode={String.raw`nivel = 10
if nivel == 10:  # Doble == pregunta si ambos lados son iguales
    print("Nivel máximo")`}
            explanation="En Python, un solo igual (=) guarda un valor dentro de una variable. Dos iguales seguidos (==) preguntan si ambos valores coinciden."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Calcula el área de un rectángulo con base = 12 y altura = 5.5.",
              "Usa el operador módulo (%) para verificar en consola si el número 42 es divisible exactamente entre 2.",
              "Crea dos variables: edad = 20 y tiene_licencia = False, e imprime el resultado lógico de edad >= 18 and tiene_licencia."
            ]}
            solutionCode={String.raw`area = 12 * 5.5
es_par = (42 % 2 == 0)

edad = 20
tiene_licencia = False
puede_conducir = edad >= 18 and tiene_licencia

print("Área:", area)
print("¿42 es par?:", es_par)
print("¿Puede conducir?:", puede_conducir)`}
            solutionOutput={String.raw`Área: 66.0
¿42 es par?: True
¿Puede conducir?: False`}
            solutionExplanation="Con 'and', ambas condiciones deben ser True; como tiene_licencia es False, todo el resultado pasa a False."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-05"
            objective="Aplicas cálculos aritméticos (incluidos //, % y **), comparas valores con ==/!= y combinas condiciones con and/or/not."
          />

          {/* ==================== NIVEL 2 ==================== */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Lógica y Estructuras de Programación</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: decisiones, ciclos repetitivos, funciones, colecciones y textos.</p>
            </div>
          </div>

          {/* CAPITULO 6 */}
          <h2 id="condicionales" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-green-600 shrink-0" /> 6. Condicionales: if, elif y else
          </h2>
          <p>
            <strong>Introducción:</strong> Para que tu programa tome decisiones inteligentes según lo que ocurre (aprobar o suspender, conceder acceso si la contraseña coincide, aplicar tarifas distintas), utilizas estructuras condicionales.
          </p>
          <p>
            <strong>Explicación y regla de indentación:</strong> Python evalúa una condición tras la palabra <code>if</code> seguida de dos puntos (<code>:</code>). Todo lo que deba ejecutarse solo cuando esa condición sea verdadera lleva exactamente <strong>4 espacios de sangría (indentación)</strong> hacia la derecha. Si quieres evaluar alternativas adicionales usas <code>elif</code> (contracción de <em>else if</em>), y para el caso restante usas <code>else</code>. Python ejecuta únicamente la primera rama que se cumpla.
          </p>
          <CodeBlock
            code={String.raw`nota = 84

if nota >= 90:
    print("Sobresaliente")
elif nota >= 70:
    print("Aprobado con buen nivel")
elif nota >= 60:
    print("Aprobado por poco")
else:
    print("Necesita repasar los ejercicios")

# Desde Python 3.10+ también existe match-case para opciones exactas:
comando = "guardar"
match comando:
    case "abrir":
        print("Abriendo documento...")
    case "guardar":
        print("Cambios guardados.")
    case _:
        print("Comando desconocido")`}
            language="python"
            title="condicionales_y_match.py"
            output={String.raw`Aprobado con buen nivel
Cambios guardados.`}
          />
          <p>
            <strong>Expresión condicional en una línea (operador ternario):</strong> Útil para asignar valores simples sin escribir cuatro líneas:
          </p>
          <CodeBlock
            code={String.raw`stock = 0
estado = "Disponible" if stock > 0 else "Agotado"
print("Estado del producto:", estado)`}
            language="python"
            title="condicional_ternario.py"
            output="Estado del producto: Agotado"
          />

          <QuickCheckQuiz
            question="Si puntos = 95, ¿qué imprimirá exactamente este código?"
            code={String.raw`puntos = 95
if puntos >= 50:
    print("Nivel Bronce")
elif puntos >= 90:
    print("Nivel Oro")
else:
    print("Principiante")`}
            options={[
              "Nivel Oro",
              "Nivel Bronce",
              "Nivel Bronce y Nivel Oro",
              "Principiante"
            ]}
            correctIndex={1}
            explanation="El bloque if/elif se detiene en la PRIMERA condición verdadera. Como 95 >= 50 es verdadero primero, entra ahí y nunca llega a evaluar el elif >= 90. ¡El orden de mayor a menor importa!"
          />

          <MistakeCard
            title="Olvidar los dos puntos (:) o mezclar espacios y tabulaciones"
            wrongCode={String.raw`edad = 18
if edad >= 18
print("Puedes pasar")  # Falta : y falta indentación de 4 espacios`}
            errorText="SyntaxError: expected ':' / IndentationError: expected an indented block"
            fixedCode={String.raw`edad = 18
if edad >= 18:
    print("Puedes pasar")`}
            explanation="Sin los dos puntos (:) Python no sabe dónde termina la condición, y sin 4 espacios delante del print tampoco sabe qué instrucciones pertenecen dentro del if."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Pide al usuario su edad y muestra si es menor de edad (< 18), adulto (18–64) o adulto mayor (65+).",
              "Crea un programa sencillo de acceso que compare usuario == 'admin' y clave == '1234' mostrando 'Acceso permitido' o 'Datos incorrectos'."
            ]}
            solutionCode={String.raw`edad = int(input("¿Cuántos años tienes? "))
if edad < 18:
    print("Menor de edad")
elif edad < 65:
    print("Adulto")
else:
    print("Adulto mayor")

usuario = input("Usuario: ")
clave = input("Clave: ")
if usuario == "admin" and clave == "1234":
    print("Acceso permitido")
else:
    print("Datos incorrectos")`}
            solutionOutput={String.raw`¿Cuántos años tienes? 29
Adulto
Usuario: admin
Clave: 1234
Acceso permitido`}
            solutionExplanation="El condicional evalúa los rangos en orden lógico y la segunda comprobación valida que usuario y contraseña coincidan simultáneamente."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-06"
            objective="Controlas el flujo de tus programas usando if, elif, else e indentación correcta de 4 espacios."
          />

          {/* CAPITULO 7 */}
          <h2 id="bucles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-green-600 shrink-0" /> 7. Bucles: for, while y range()
          </h2>
          <p>
            <strong>Introducción:</strong> ¿Qué haces si necesitas enviar 50 facturas, sumar todos los precios de una lista o repetir un menú hasta que el usuario elija salir? Para no copiar y pegar código 50 veces existen los bucles.
          </p>
          <p>
            <strong>Dos herramientas complementarias:</strong>
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Bucle <code>for</code>:</strong> recorre cada elemento de una secuencia conocida (una lista, un texto o un rango numérico generado con <code>range()</code>). Si además necesitas la posición numérica junto al valor, usa <code>enumerate()</code>.</li>
            <li><strong>Bucle <code>while</code>:</strong> repite mientras una condición siga siendo verdadera (ideal cuando no sabes cuántas vueltas tomará, por ejemplo esperando que el usuario acierte un número o pulse &quot;salir&quot;).</li>
            <li><strong><code>break</code> y <code>continue</code>:</strong> <code>break</code> detiene y sale del bucle de inmediato; <code>continue</code> salta la vuelta actual y pasa a la siguiente.</li>
          </ul>
          <CodeBlock
            code={String.raw`# 1. Bucle for con enumerate() sobre una lista
frutas = ["Manzana", "Plátano", "Naranja"]
for indice, fruta in enumerate(frutas, start=1):
    print(f"{indice}. {fruta}")

# 2. Sumar números del 1 al 5 con range()
suma = 0
for n in range(1, 6):  # range(1, 6) genera 1, 2, 3, 4, 5
    suma += n
print("Suma total del 1 al 5:", suma)

# 3. Bucle while controlado por condición
intentos = 3
while intentos > 0:
    print("Intentos restantes:", intentos)
    intentos -= 1  # Vital actualizar la variable para evitar bucle infinito`}
            language="python"
            title="bucles_for_while.py"
            output={String.raw`1. Manzana
2. Plátano
3. Naranja
Suma total del 1 al 5: 15
Intentos restantes: 3
Intentos restantes: 2
Intentos restantes: 1`}
          />
          <p>
            <strong>Uso práctico de <code>continue</code> y <code>break</code> al filtrar listas:</strong>
          </p>
          <CodeBlock
            code={String.raw`numeros = [10, -5, 25, 0, 40]
for num in numeros:
    if num < 0:
        continue       # Salta negativos sin procesar
    if num == 0:
        print("Cero encontrado: deteniendo búsqueda.")
        break          # Sale por completo del bucle
    print("Procesando positivo:", num)`}
            language="python"
            title="break_y_continue.py"
            output={String.raw`Procesando positivo: 10
Procesando positivo: 25
Cero encontrado: deteniendo búsqueda.`}
          />

          <MistakeCard
            title="Crear un bucle while infinito olvidando cambiar la variable de salida"
            wrongCode={String.raw`contador = 1
while contador <= 5:
    print("Paso", contador)
# ¡Nunca sumamos 1 a contador! Siempre vale 1 <= 5 -> bucle infinito`}
            errorText="El programa se queda colgado imprimiendo 'Paso 1' sin parar (pulsa Ctrl + C para detener)."
            fixedCode={String.raw`contador = 1
while contador <= 5:
    print("Paso", contador)
    contador += 1  # En algún momento llegará a 6 y saldrá`}
            explanation="Todo bucle while necesita garantizar dentro del bloque una instrucción que acerque la condición a False (como sumar/restar un contador o pedir nuevo input al usuario)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Usa un bucle for con range(1, 11) para imprimir la tabla de multiplicar del 7.",
              "Recorre la lista gastos = [12, 35, 8, 50] sumando el total en una variable acumuladora sin usar sum().",
              "Escribe un bucle while que pida una palabra al usuario y solo termine cuando escriba 'salir'."
            ]}
            solutionCode={String.raw`for i in range(1, 11):
    print(f"7 x {i} = {7 * i}")

gastos = [12, 35, 8, 50]
total = 0
for gasto in gastos:
    total += gasto
print("Gasto acumulado:", total)

while True:
    comando = input("Escribe un texto (o 'salir'): ")
    if comando.lower() == "salir":
        print("Programa finalizado.")
        break`}
            solutionOutput={String.raw`7 x 1 = 7
...
7 x 10 = 70
Gasto acumulado: 105`}
            solutionExplanation="Combinar while True con if ... break es un patrón clásico muy limpio para menús de consola."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-07"
            objective="Sabes recorrer colecciones con for/enumerate(), generar series con range() y controlar repeticiones con while, break y continue."
          />

          {/* CAPITULO 8 */}
          <h2 id="funciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-green-600 shrink-0" /> 8. Funciones, parámetros y return
          </h2>
          <p>
            <strong>Introducción:</strong> Conforme tus scripts crecen más allá de 30 líneas, dividir tareas en bloques pequeños con nombre propio vuelve tu código ordenado, reutilizable y fácil de corregir. Para eso sirven las funciones.
          </p>
          <p>
            <strong>Sintaxis esencial:</strong> Se definen con <code>def nombre_funcion(parametros):</code>. Una función puede recibir parámetros (incluso con valores por defecto) y devolver un valor calculado con <code>return</code>. Añadir anotaciones de tipo opcionales (como <code>precio: float -&gt; float</code>) y un breve comentario triple (<em>docstring</em>) documenta exactamente qué espera y qué entrega tu función.
          </p>
          <CodeBlock
            code={String.raw`def calcular_precio_final(precio_base: float, descuento: float = 0.0) -> float:
    """Aplica un porcentaje de descuento y devuelve el total redondeado."""
    monto_descuento = precio_base * (descuento / 100)
    total = precio_base - monto_descuento
    return round(total, 2)

# Reutilizamos la misma función con distintos argumentos:
camisa = calcular_precio_final(40.0)             # Usa descuento=0.0 por defecto
portatil = calcular_precio_final(900.0, 15.0)    # 15% de descuento

print("Camisa:", camisa)
print("Portátil con descuento:", portatil)`}
            language="python"
            title="funciones_reutilizables.py"
            output={String.raw`Camisa: 40.0
Portátil con descuento: 765.0`}
          />
          <p>
            <strong>Ámbito local vs. global:</strong> Las variables creadas dentro de una función son <strong>locales</strong>: nacen cuando la función se llama y desaparecen al terminar. Devolver resultados mediante <code>return</code> en lugar de modificar variables globales mantiene tus programas predecibles y libres de efectos secundarios sorpresa. Además, una función puede devolver varios valores a la vez empaquetados como tupla:
          </p>
          <CodeBlock
            code={String.raw`def resumen_lista(valores: list[float]) -> tuple[float, float]:
    """Devuelve el mínimo y máximo de una lista."""
    return min(valores), max(valores)

minimo, maximo = resumen_lista([14.5, 9.2, 27.0, 18.4])
print(f"Mínimo: {minimo} | Máximo: {maximo}")`}
            language="python"
            title="retorno_multiple.py"
            output="Mínimo: 9.2 | Máximo: 27.0"
          />

          <MistakeCard
            title="Usar print() dentro de la función creyendo que devuelve el valor (return)"
            wrongCode={String.raw`def sumar(a, b):
    print(a + b)   # Solo muestra en pantalla, devuelve None

doble = sumar(3, 4) * 2  # Falla al intentar multiplicar None * 2`}
            errorText="TypeError: unsupported operand type(s) for *: 'NoneType' and 'int'"
            fixedCode={String.raw`def sumar(a, b):
    return a + b   # Entrega el número real para poder seguir operando

doble = sumar(3, 4) * 2
print("El doble es:", doble)`}
            explanation="print() es solo una ventana visual hacia la consola; return es la salida matemática o de datos que la función entrega al resto del programa."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Crea una función es_mayor_de_edad(edad) que devuelva True si edad >= 18 o False en caso contrario.",
              "Crea una función celsius_a_fahrenheit(c) usando la fórmula (c * 9 / 5) + 32 y muestra el resultado para 25 grados."
            ]}
            solutionCode={String.raw`def es_mayor_de_edad(edad: int) -> bool:
    return edad >= 18

def celsius_a_fahrenheit(c: float) -> float:
    return round((c * 9 / 5) + 32, 1)

print("¿20 años es mayor?:", es_mayor_de_edad(20))
print("25°C en Fahrenheit:", celsius_a_fahrenheit(25))`}
            solutionOutput={String.raw`¿20 años es mayor?: True
25°C en Fahrenheit: 77.0`}
            solutionExplanation="Fíjate en que edad >= 18 ya evalúa directamente a True o False, por lo que no hace falta escribir un if extra para devolver el booleano."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-08"
            objective="Defines funciones limpias con def, parámetros por defecto, return y comprendes el alcance local de las variables."
          />

          {/* CAPITULO 9 */}
          <h2 id="estructuras-datos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-green-600 shrink-0" /> 9. Listas, tuplas, conjuntos y diccionarios
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando pasas de manejar un solo dato a guardar carritos de compra, agendas de contactos o inventarios completos, necesitas elegir la colección adecuada. Usar la estructura correcta vuelve tu código mucho más rápido y claro.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Estructura</th>
                  <th>Sintaxis</th>
                  <th>Ordenada / Mutable</th>
                  <th>¿Admite duplicados?</th>
                  <th>Cuándo elegirla</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Lista (<code>list</code>)</td>
                  <td><code>[1, 2, 3]</code></td>
                  <td>Sí / Sí (editable)</td>
                  <td>Sí</td>
                  <td>Carritos, historiales, tareas en orden</td>
                </tr>
                <tr>
                  <td>Tupla (<code>tuple</code>)</td>
                  <td><code>(1, 2, 3)</code></td>
                  <td>Sí / No (fija)</td>
                  <td>Sí</td>
                  <td>Coordenadas, fechas fijas, retorno múltiple</td>
                </tr>
                <tr>
                  <td>Conjunto (<code>set</code>)</td>
                  <td><code>&#123;1, 2, 3&#125;</code></td>
                  <td>No / Sí</td>
                  <td>No (los elimina)</td>
                  <td>Quitar duplicados o verificar pertenencia rápida</td>
                </tr>
                <tr>
                  <td>Diccionario (<code>dict</code>)</td>
                  <td><code>&#123;&quot;k&quot;: &quot;v&quot;&#125;</code></td>
                  <td>Por inserción / Sí</td>
                  <td>Claves únicas</td>
                  <td>Fichas de usuarios, configuraciones, JSON</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={String.raw`# Listas: .append(), acceso por índice [0] y slicing
notas = [8, 9, 7]
notas.append(10)
print("Primera nota:", notas[0], "| Última:", notas[-1])

# Comprensión de listas: transformar una lista en una sola línea legible
aprobadas = [n for n in notas if n >= 8]
print("Notas altas:", aprobadas)

# Diccionarios: acceso seguro con .get()
usuario = {"nombre": "Laura", "pais": "Perú", "activo": True}
usuario["rol"] = "editor"
print("Usuario:", usuario.get("nombre"), "| Teléfono:", usuario.get("telefono", "No registrado"))

# Conjuntos: eliminar repetidos al instante
correos = ["a@mail.com", "b@mail.com", "a@mail.com"]
unicos = set(correos)
print("Correos sin duplicados:", unicos)`}
            language="python"
            title="colecciones_en_accion.py"
            output={String.raw`Primera nota: 8 | Última: 10
Notas altas: [8, 9, 10]
Usuario: Laura | Teléfono: No registrado
Correos sin duplicados: {'a@mail.com', 'b@mail.com'}`}
          />
          <p>
            <strong>Cómo recorrer un diccionario clave por clave en situaciones reales:</strong> Usa <code>.items()</code> para imprimir listas de precios o reportes ordenados:
          </p>
          <CodeBlock
            code={String.raw`precios = {"Café": 2.5, "Té": 2.0, "Jugo": 3.5}
for bebida, precio in precios.items():
    print(f"{bebida}: \${precio:.2f}")`}
            language="python"
            title="recorrer_diccionario.py"
            output={String.raw`Café: \$2.50
Té: \$2.00
Jugo: \$3.50`}
          />

          <QuickCheckQuiz
            question="¿Qué sucede al intentar acceder a una clave que no existe usando diccionario['clave'] frente a diccionario.get('clave')?"
            code={String.raw`producto = {"nombre": "Mouse", "precio": 25}`}
            options={[
              "Ambos devuelven None sin errores",
              "producto['stock'] lanza KeyError, mientras producto.get('stock') devuelve None",
              "Ambos lanzan KeyError",
              "producto.get('stock') crea automáticamente la clave"
            ]}
            correctIndex={1}
            explanation="Los corchetes producto['stock'] detienen el programa con KeyError si falta la clave. El método .get('stock', 0) devuelve None (o tu valor por defecto) sin romper la ejecución."
          />

          <MistakeCard
            title="Salirse del índice de la lista (IndexError) o modificar una tupla"
            wrongCode={String.raw`colores = ["rojo", "verde", "azul"]
print(colores[3])   # Solo existen índices 0, 1 y 2

punto = (10, 20)
punto[0] = 99       # Las tuplas no permiten reasignación`}
            errorText="IndexError: list index out of range / TypeError: 'tuple' object does not support item assignment"
            fixedCode={String.raw`colores = ["rojo", "verde", "azul"]
print(colores[-1])  # -1 accede de forma segura al último elemento

punto = [10, 20]    # Si necesitas modificar valores, usa lista en vez de tupla
punto[0] = 99`}
            explanation="En Python los índices empiezan a contarse en 0, por lo que una lista de 3 elementos ocupa las posiciones 0, 1 y 2."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Crea una lista compras con 3 alimentos, añade uno nuevo al final con .append() e imprime cuántos elementos tiene usando len().",
              "Crea un diccionario libro con las claves 'titulo', 'autor' y 'paginas', e imprime una frase leyendo esos datos.",
              "Convierte [1, 2, 2, 3, 3, 3] a un set para quedarte solo con los valores únicos."
            ]}
            solutionCode={String.raw`compras = ["pan", "huevos", "leche"]
compras.append("café")
print("Total artículos:", len(compras))

libro = {"titulo": "Python Práctico", "autor": "Ana Gómez", "paginas": 240}
print(f"{libro['titulo']} de {libro['autor']} ({libro['paginas']} págs.)")

unicos = set([1, 2, 2, 3, 3, 3])
print("Valores únicos:", unicos)`}
            solutionOutput={String.raw`Total artículos: 4
Python Práctico de Ana Gómez (240 págs.)
Valores únicos: {1, 2, 3}`}
            solutionExplanation="Cada estructura cumple su papel: lista para elementos ordenados agregables, diccionario para fichas descriptivas y set para deduplicar."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-09"
            objective="Sabes cuándo elegir listas, tuplas, conjuntos o diccionarios y manipulas sus elementos sin errores de índice ni clave."
          />

          {/* CAPITULO 10 */}
          <h2 id="cadenas-texto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FileCode2 className="w-8 h-8 text-green-600 shrink-0" /> 10. Manejo de cadenas de texto
          </h2>
          <p>
            <strong>Introducción:</strong> Casi toda la información que entra por formularios web, correos o archivos viene como texto sucio (espacios extra al inicio, mayúsculas mezcladas, comas mal puestas). Limpiar y formatear cadenas con elegancia te ahorrará horas de problemas.
          </p>
          <p>
            <strong>Herramientas esenciales de texto:</strong>
          </p>
          <CodeBlock
            code={String.raw`entrada_sucia = "  juan.perez@GMAIL.com  "
correo_limpio = entrada_sucia.strip().lower()  # Quita espacios extremos y pasa a minúsculas

# f-strings con formato de decimales y alineación:
total = 129.4567
resumen = f"Correo: {correo_limpio} | Total a pagar: \${total:.2f}"
print(resumen)

# Slicing (rebanadas), split (dividir) y join (unir)
etiquetas_raw = "python,web,datos"
lista_etiquetas = etiquetas_raw.split(",")
print("Lista dividida:", lista_etiquetas)
print("Unidas con guion:", " - ".join(lista_etiquetas))
print("Primeros 6 caracteres:", "Programación"[0:6])`}
            language="python"
            title="metodos_cadenas.py"
            output={String.raw`Correo: juan.perez@gmail.com | Total a pagar: \$129.46
Lista dividida: ['python', 'web', 'datos']
Unidas con guion: python - web - datos
Primeros 6 caracteres: Progra`}
          />
          <p>
            <strong>Validaciones rápidas con <code>in</code> y <code>.startswith()</code>:</strong> Ideal para comprobar extensiones de archivos o enlaces seguros sin expresiones complicadas:
          </p>
          <CodeBlock
            code={String.raw`archivo = "reporte_mensual.pdf"
enlace = "https://aldiadetodo.com"

print("¿Es PDF?:", archivo.endswith(".pdf"))
print("¿Usa HTTPS?:", enlace.startswith("https://"))
print("¿Contiene 'mensual'?:", "mensual" in archivo)`}
            language="python"
            title="validar_cadenas.py"
            output={String.raw`¿Es PDF?: True
¿Usa HTTPS?: True
¿Contiene 'mensual'?: True`}
          />

          <MistakeCard
            title="Creer que .lower() o .strip() modifican la variable original sin reasignar"
            wrongCode={String.raw`usuario = "  ANA "
usuario.strip()    # Crea un nuevo texto limpio... ¡pero nadie lo guardó!
print(usuario)     # Sigue teniendo espacios`}
            errorText="Resultado inesperado: '  ANA ' conserva espacios y mayúsculas."
            fixedCode={String.raw`usuario = "  ANA "
usuario = usuario.strip().lower()  # Guardamos el nuevo texto retornado
print(usuario)`}
            explanation="En Python los textos (str) son inmutables. Métodos como .strip(), .lower() o .replace() devuelven una copia nueva transformada; siempre debes asignarla con =."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Toma la frase '  Aprender Python es Genial  ', quita los espacios de los bordes y conviértela a minúsculas.",
              "Reemplaza la palabra 'genial' por 'poderoso' usando .replace().",
              "Divide la cadena de fechas '2026-12-01' con .split('-') para imprimir año, mes y día por separado."
            ]}
            solutionCode={String.raw`frase = "  Aprender Python es Genial  ".strip().lower()
frase_nueva = frase.replace("genial", "poderoso")
print(frase_nueva)

anio, mes, dia = "2026-12-01".split("-")
print(f"Año: {anio}, Mes: {mes}, Día: {dia}")`}
            solutionOutput={String.raw`aprender python es poderoso
Año: 2026, Mes: 12, Día: 01`}
            solutionExplanation="Desempaquetar directamente las tres partes generadas por .split('-') permite leer fechas u horas en una línea clarísima."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-10"
            objective="Limpia y formatea textos con .strip(), .lower(), .replace(), .split(), .join(), slicing y f-strings."
          />

          {/* ==================== NIVEL 3 ==================== */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-amber-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Programación Intermedia</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: errores sin cierres bruscos, archivos, objetos y entornos virtuales.</p>
            </div>
          </div>

          {/* CAPITULO 11 */}
          <h2 id="excepciones" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-green-600 shrink-0" /> 11. Manejo de excepciones (try/except)
          </h2>
          <p>
            <strong>Introducción:</strong> Tu programa funciona perfecto hasta que un usuario escribe letras donde pediste un número, intenta dividir entre cero o falta un archivo en disco. Sin manejo de excepciones, todo el script se rompe mostrando mensajes rojos confusos.
          </p>
          <p>
            <strong>Cómo blindar tus programas:</strong> Coloca el código arriesgado dentro de <code>try:</code> y captura errores concretos con <code>except TipoDeError:</code>. También puedes usar <code>else:</code> (se ejecuta solo si no hubo errores) y <code>finally:</code> (se ejecuta siempre al final, ideal para limpiar recursos).
          </p>
          <CodeBlock
            code={String.raw`def dividir_seguro():
    try:
        numerador = float(input("Ingresa el numerador: "))
        divisor = float(input("Ingresa el divisor: "))
        resultado = numerador / divisor
    except ValueError:
        print("Error: debes escribir únicamente números válidos.")
    except ZeroDivisionError:
        print("Error: matemáticamente no se puede dividir entre cero.")
    else:
        print(f"Resultado exacto: {resultado:.2f}")

dividir_seguro()`}
            language="python"
            title="excepciones_seguras.py"
            output={String.raw`Ingresa el numerador: 10
Ingresa el divisor: hola
Error: debes escribir únicamente números válidos.`}
          />
          <p>
            <strong>Lanzar errores intencionales con <code>raise</code> y usar <code>finally</code>:</strong> Muy útil cuando validas reglas de negocio propias (por ejemplo impedir edades negativas):
          </p>
          <CodeBlock
            code={String.raw`def registrar_edad(edad: int):
    if edad < 0:
        raise ValueError("La edad no puede ser negativa.")
    return f"Edad guardada: {edad}"

try:
    print(registrar_edad(-3))
except ValueError as err:
    print("Validación:", err)
finally:
    print("Fin de la comprobación.")`}
            language="python"
            title="raise_y_finally.py"
            output={String.raw`Validación: La edad no puede ser negativa.
Fin de la comprobación.`}
          />

          <MistakeCard
            title="Usar un 'except:' vacío que oculta todos los fallos"
            wrongCode={String.raw`try:
    archivo = open("datos.txt")
    valor = 10 / 0
except:
    print("Algo falló")  # ¿Qué falló? ¿Falta el archivo? ¿Error de código?`}
            errorText="Oculta bugs reales en tu código y dificulta encontrar la causa."
            fixedCode={String.raw`try:
    valor = int(input("Número: "))
except ValueError as err:
    print("Entrada inválida:", err)`}
            explanation="Captura siempre excepciones específicas (ValueError, FileNotFoundError, ZeroDivisionError) para reaccionar distinto según el problema real sin ocultar fallos imprevistos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Envuelve un input() convertido a int() dentro de try/except ValueError dentro de un bucle while hasta que el usuario introduzca una edad numérica válida.",
              "Captura IndexError al intentar mostrar una posición elegida por el usuario dentro de una lista corta."
            ]}
            solutionCode={String.raw`while True:
    try:
        edad = int(input("Ingresa tu edad en números: "))
        break
    except ValueError:
        print("Eso no es un número entero. Intenta de nuevo.")

print("Edad registrada correctamente:", edad)`}
            solutionOutput={String.raw`Ingresa tu edad en números: veinte
Eso no es un número entero. Intenta de nuevo.
Ingresa tu edad en números: 24
Edad registrada correctamente: 24`}
            solutionExplanation="Al combinar while True con try/except, el usuario no puede romper el programa ni avanzar hasta entregar un entero válido."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-11"
            objective="Proteges tus scripts contra entradas inválidas o archivos ausentes con try, except específico, else y finally."
          />

          {/* CAPITULO 12 */}
          <h2 id="archivos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-green-600 shrink-0" /> 12. Archivos y manipulación de datos (TXT, CSV y JSON)
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando cierras la consola, todo lo guardado en variables desaparece de la RAM. Para que una agenda, una lista de tareas o un registro de ventas sobreviva de un día a otro, necesitas leer y escribir archivos en disco.
          </p>
          <p>
            <strong>Regla de oro (<code>with open</code>):</strong> Usa siempre el bloque <code>with open(...)</code> con <code>encoding=&quot;utf-8&quot;</code> (para que tildes y eñes no se corrompan en Windows). El bloque <code>with</code> garantiza que el archivo se cierre automáticamente al salir, aunque ocurra un error en medio. Modos clave: <code>&quot;r&quot;</code> leer, <code>&quot;w&quot;</code> sobrescribir/crear y <code>&quot;a&quot;</code> añadir al final.
          </p>
          <CodeBlock
            code={String.raw`import json
import csv

# 1. Guardar y leer texto plano
with open("notas.txt", "w", encoding="utf-8") as archivo:
    archivo.write("Primera línea guardada en disco.\n")

# 2. Guardar datos estructurados en JSON (ideal para listas y diccionarios)
config = {"usuario": "Marta", "tema": "claro", "objetivos": ["Python", "SQL"]}
with open("config.json", "w", encoding="utf-8") as f:
    json.dump(config, f, ensure_ascii=False, indent=2)

with open("config.json", "r", encoding="utf-8") as f:
    cargado = json.load(f)
print("Leído desde JSON:", cargado["usuario"], cargado["objetivos"])`}
            language="python"
            title="archivos_json_csv.py"
            output="Leído desde JSON: Marta ['Python', 'SQL']"
          />
          <p>
            <strong>Escribir una tabla CSV compatible con Excel usando <code>csv.writer</code>:</strong>
          </p>
          <CodeBlock
            code={String.raw`import csv

filas = [
    ["Producto", "Cantidad", "Precio"],
    ["Laptop", 2, 850],
    ["Ratón", 5, 18]
]
with open("ventas.csv", "w", newline="", encoding="utf-8") as f:
    escritor = csv.writer(f)
    escritor.writerows(filas)
print("Archivo ventas.csv creado con éxito.")`}
            language="python"
            title="escribir_csv.py"
            output="Archivo ventas.csv creado con éxito."
          />

          <MistakeCard
            title="Olvidar cerrar el archivo o abrir sin encoding='utf-8'"
            wrongCode={String.raw`f = open("reporte.txt", "w")
f.write("Canción y año")  # Puede fallar o corromper tildes en Windows
# Si ocurre un error antes de f.close(), queda bloqueado en memoria`}
            errorText="UnicodeEncodeError en Windows o archivos vacíos por no vaciar el búfer."
            fixedCode={String.raw`with open("reporte.txt", "w", encoding="utf-8") as f:
    f.write("Canción y año\n")  # Se cierra solo de forma segura`}
            explanation="El gestor de contexto 'with' cierra el archivo automáticamente en cualquier circunstancia, y encoding='utf-8' preserva acentos y caracteres en español en cualquier sistema."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Crea un archivo diario.txt usando modo 'a' (append) que agregue una línea nueva cada vez que lo ejecutes sin borrar las anteriores.",
              "Guarda una lista de 2 diccionarios (productos) en un archivo productos.json usando json.dump(..., indent=2) y vuélvela a leer con json.load()."
            ]}
            solutionCode={String.raw`import json

with open("diario.txt", "a", encoding="utf-8") as f:
    f.write("Sesión de práctica completada.\n")

catalogo = [
    {"nombre": "Cuaderno", "precio": 4.5},
    {"nombre": "Bolígrafo", "precio": 1.2}
]
with open("productos.json", "w", encoding="utf-8") as f:
    json.dump(catalogo, f, ensure_ascii=False, indent=2)

with open("productos.json", "r", encoding="utf-8") as f:
    datos = json.load(f)
print("Primer producto recuperado:", datos[0]["nombre"])`}
            solutionOutput="Primer producto recuperado: Cuaderno"
            solutionExplanation="El módulo estándar json viene incluido con Python y convierte diccionarios o listas directamente en texto legible entre sesiones."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-12"
            objective="Persistes información entre ejecuciones leyendo y escribiendo archivos TXT, CSV y JSON de forma segura con with open."
          />

          {/* CAPITULO 13 */}
          <h2 id="poo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-green-600 shrink-0" /> 13. Programación orientada a objetos (POO)
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando modelas conceptos del mundo real —cuentas bancarias, estudiantes, pedidos de tienda o enemigos de un juego— la Programación Orientada a Objetos agrupa los datos (atributos) y las acciones válidas (métodos) dentro de una misma plantilla llamada <strong>clase</strong>.
          </p>
          <p>
            <strong>Las cuatro piezas clave:</strong> Una <code>class</code> es el molde; cada objeto creado a partir de ella es una <strong>instancia</strong>; <code>__init__</code> es el método constructor que se ejecuta al nacer el objeto; y <code>self</code> representa siempre a esa instancia concreta sobre la que estás trabajando. Con herencia puedes crear una clase especializada que reutilice la lógica de una clase padre.
          </p>
          <CodeBlock
            code={String.raw`class CuentaBancaria:
    def __init__(self, titular: str, saldo_inicial: float = 0.0):
        self.titular = titular
        self.saldo = saldo_inicial

    def depositar(self, monto: float):
        if monto > 0:
            self.saldo += monto

    def retirar(self, monto: float) -> bool:
        if 0 < monto <= self.saldo:
            self.saldo -= monto
            return True
        return False

    def __str__(self) -> str:
        return f"Cuenta de {self.titular} | Saldo: \${self.saldo:.2f}"

cuenta = CuentaBancaria("Sofía", 150.0)
cuenta.depositar(50.0)
cuenta.retirar(30.0)
print(cuenta)`}
            language="python"
            title="cuenta_poo.py"
            output="Cuenta de Sofía | Saldo: \$170.00"
          />
          <p>
            <strong>Ejemplo de herencia básica:</strong> Una subclase hereda todos los métodos del padre y añade comportamiento especializado sin duplicar código:
          </p>
          <CodeBlock
            code={String.raw`class CuentaAhorro(CuentaBancaria):
    def aplicar_interes(self, tasa: float):
        self.saldo += self.saldo * tasa

ahorro = CuentaAhorro("Luis", 1000.0)
ahorro.aplicar_interes(0.05)
print(ahorro)`}
            language="python"
            title="herencia_poo.py"
            output="Cuenta de Luis | Saldo: \$1050.00"
          />

          <QuickCheckQuiz
            question="¿Para qué sirve el primer parámetro llamado self dentro de los métodos de una clase?"
            options={[
              "Es una palabra opcional que solo funciona en Python 3.13",
              "Representa a la instancia concreta que llama al método para acceder a sus propios datos",
              "Hace que la variable sea privada e invisible fuera de la clase",
              "Sirve para borrar automáticamente el objeto de memoria"
            ]}
            correctIndex={1}
            explanation="Cuando llamas cuenta.depositar(50), Python pasa automáticamente 'cuenta' como primer argumento (self), permitiendo modificar self.saldo de Sofía sin mezclar el saldo de otras cuentas."
          />

          <MistakeCard
            title="Olvidar escribir self como primer parámetro en un método"
            wrongCode={String.raw`class Perro:
    def __init__(self, nombre):
        self.nombre = nombre

    def ladrar():  # ¡Falta self!
        print("¡Guau!")

rex = Perro("Rex")
rex.ladrar()`}
            errorText="TypeError: Perro.ladrar() takes 0 positional arguments but 1 was given"
            fixedCode={String.raw`class Perro:
    def __init__(self, nombre):
        self.nombre = nombre

    def ladrar(self):
        print(f"{self.nombre} dice: ¡Guau!")

rex = Perro("Rex")
rex.ladrar()`}
            explanation="Todos los métodos de instancia reciben automáticamente el objeto como primer argumento oculto; por eso la definición siempre debe comenzar por (self, ...)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Crea una clase Producto con atributos nombre, precio y stock dentro de __init__.",
              "Añade un método vender(cantidad) que reste del stock solo si hay unidades suficientes e imprima un aviso en caso contrario.",
              "Crea dos productos distintos y prueba vender unidades de uno comprobando que no altera al otro."
            ]}
            solutionCode={String.raw`class Producto:
    def __init__(self, nombre: str, precio: float, stock: int):
        self.nombre = nombre
        self.precio = precio
        self.stock = stock

    def vender(self, cantidad: int):
        if cantidad <= self.stock:
            self.stock -= cantidad
            print(f"Vendidas {cantidad} u. de {self.nombre}. Restan: {self.stock}")
        else:
            print(f"Sin stock suficiente de {self.nombre} (hay {self.stock}).")

cafe = Producto("Café Molido", 8.5, 10)
taza = Producto("Taza Cerámica", 6.0, 2)
cafe.vender(3)
taza.vender(5)`}
            solutionOutput={String.raw`Vendidas 3 u. de Café Molido. Restan: 7
Sin stock suficiente de Taza Cerámica (hay 2).`}
            solutionExplanation="Cada instancia (cafe y taza) mantiene su propio self.stock aislado sin interferir con el otro producto."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-13"
            objective="Diseñas clases con __init__, atributos y métodos usando self para organizar lógica compleja de forma limpia."
          />

          {/* CAPITULO 14 */}
          <h2 id="modulos-entornos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FolderGit2 className="w-8 h-8 text-green-600 shrink-0" /> 14. Módulos, paquetes y entornos virtuales
          </h2>
          <p>
            <strong>Introducción:</strong> Ningún proyecto real vive en un solo archivo gigante de 2,000 líneas ni instala todas las librerías del mundo en la carpeta global de tu sistema operativo. Aprender a importar módulos y aislar cada proyecto evita conflictos de versiones.
          </p>
          <p>
            <strong>Módulos propios y estándar:</strong> Python incluye decenas de módulos listos para importar (<code>math</code>, <code>random</code>, <code>datetime</code>, <code>pathlib</code>). Y cualquier archivo <code>.py</code> tuyo (por ejemplo <code>impuestos.py</code>) puede importarse desde otro archivo en la misma carpeta con <code>import impuestos</code>.
          </p>
          <p>
            <strong>Entornos virtuales y gestor de paquetes:</strong> Si el Proyecto A necesita Django 4 y el Proyecto B necesita Django 5, instalarlos directo en el Python global rompería uno de los dos. La solución profesional desde el primer día es crear un <strong>entorno virtual</strong> por proyecto con <code>venv</code> (integrado en Python), instalar ahí las librerías con <code>pip</code> y anotar las versiones en <code>requirements.txt</code>. Para proyectos más grandes o rápidos en producción actual, herramientas modernas como <code>uv</code> y el linter <code>ruff</code> cumplen la misma idea a velocidad instantánea con archivos <code>pyproject.toml</code>.
          </p>
          <CodeBlock
            code={String.raw`# 1. Crear un entorno virtual aislado dentro de tu carpeta de proyecto
python -m venv .venv

# 2. Activar el entorno virtual:
# En Windows (PowerShell):
.venv\Scripts\Activate.ps1
# En macOS / Linux:
source .venv/bin/activate

# 3. Instalar librerías externas dentro del entorno activo y guardarlas
pip install requests
pip freeze > requirements.txt`}
            language="bash"
            title="Flujo limpio con venv y pip"
            output="(.venv) PS C:\curso-python> pip install requests -> Successfully installed requests"
          />

          <MistakeCard
            title="Nombrar tu archivo igual que un módulo famoso (ej. random.py o requests.py)"
            wrongCode={String.raw`# Archivo guardado como: random.py
import random
print(random.randint(1, 10))  # Python importa ¡TU PROPIO ARCHIVO! en vez de la librería real`}
            errorText="AttributeError: partially initialized module 'random' has no attribute 'randint'"
            fixedCode={String.raw`# Renombra tu archivo a juego_dados.py o sorteo.py
import random
print(random.randint(1, 10))`}
            explanation="Cuando escribes import nombre, Python busca primero en la carpeta actual antes que en su librería estándar. Si tu script se llama igual que el módulo, se tapa a sí mismo (shadowing)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Importa el módulo estándar datetime y random para imprimir la fecha actual y elegir un ganador al azar entre tres nombres.",
              "Crea un entorno virtual .venv dentro de tu carpeta de práctica, actívalo y comprueba cómo cambia el prefijo (.venv) en tu terminal."
            ]}
            solutionCode={String.raw`import random
from datetime import date

participantes = ["Diego", "Valeria", "Marcos"]
ganador = random.choice(participantes)

print("Fecha del sorteo:", date.today())
print("Ganador elegido:", ganador)`}
            solutionOutput={String.raw`Fecha del sorteo: 2026-12-01
Ganador elegido: Valeria`}
            solutionExplanation="La librería estándar de Python te ahorra escribir desde cero lógica de fechas, matemáticas, rutas de archivos o aleatoriedad."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-14"
            objective="Sabes organizar código en módulos importables, crear entornos virtuales con venv y gestionar librerías con pip."
          />

          {/* ==================== NIVEL 4 ==================== */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Python Aplicado y Ecosistema Real</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 proyectos reales: dónde aplicar lo aprendido según tu objetivo.</p>
            </div>
          </div>

          {/* CAPITULO 15 */}
          <h2 id="librerias-aplicaciones" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-green-600 shrink-0" /> 15. Librerías, automatización y áreas de aplicación
          </h2>
          <p>
            <strong>Introducción:</strong> Llegado a este punto ya manejas el núcleo real de Python. El verdadero poder del lenguaje aparece cuando combinas esas bases con su gigantesco ecosistema de librerías gratuitas para no reinventar la rueda. Según lo que quieras construir, este es tu mapa de especialización:
          </p>

          {/* Visual Ecosystem Cards */}
          <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900 font-outfit m-0">Análisis de Datos</h3>
              </div>
              <p className="text-sm text-slate-700 mb-3">Para limpiar tablas masivas, cruzar reportes de ventas y generar gráficos ejecutivos.</p>
              <div className="flex flex-wrap gap-1.5">
                {["NumPy", "Pandas", "Matplotlib", "Seaborn"].map((lib) => (
                  <span key={lib} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800">{lib}</span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900 font-outfit m-0">Desarrollo Web</h3>
              </div>
              <p className="text-sm text-slate-700 mb-3">Para crear aplicaciones web completas, sistemas de usuarios, paneles admin y APIs REST.</p>
              <div className="flex flex-wrap gap-1.5">
                {["FastAPI", "Django", "Flask", "Pydantic"].map((lib) => (
                  <span key={lib} className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-800">{lib}</span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900 font-outfit m-0">Automatización</h3>
              </div>
              <p className="text-sm text-slate-700 mb-3">Para consultar APIs externas, automatizar tareas del navegador y procesar páginas públicas.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Requests", "BeautifulSoup", "Playwright", "PyAutoGUI"].map((lib) => (
                  <span key={lib} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800">{lib}</span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900 font-outfit m-0">Inteligencia Artificial</h3>
              </div>
              <p className="text-sm text-slate-700 mb-3">Para modelos de predicción clásicos, redes neuronales profundas e integración de LLMs.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Scikit-learn", "PyTorch", "TensorFlow", "OpenAI SDK"].map((lib) => (
                  <span key={lib} className="px-2.5 py-1 rounded-lg bg-white border border-violet-200 text-xs font-bold text-violet-800">{lib}</span>
                ))}
              </div>
            </div>
          </div>

          <p>
            <strong>Ejemplo real consultando una API pública con <code>requests</code>:</strong> Observa lo sencillo que es pedir datos en vivo de internet usando todo lo que aprendiste (módulos, diccionarios, excepciones y <code>f-strings</code>):
          </p>
          <CodeBlock
            code={String.raw`# Requiere: pip install requests
import requests

url = "https://api.github.com/repos/python/cpython"
try:
    respuesta = requests.get(url, timeout=8)
    respuesta.raise_for_status()
    datos = respuesta.json()  # Convierte la respuesta JSON a diccionario Python
    print(f"Repositorio: {datos['full_name']}")
    print(f"Estrellas actuales: {datos['stargazers_count']:,}")
except requests.RequestException as err:
    print("No se pudo conectar con la API:", err)`}
            language="python"
            title="consulta_api_real.py"
            output={String.raw`Repositorio: python/cpython
Estrellas actuales: 65,420`}
          />

          <MistakeCard
            title="Hacer peticiones web sin parámetro timeout"
            wrongCode={String.raw`respuesta = requests.get("https://servidor-lento.ejemplo/datos")
# Si el servidor nunca responde, tu script puede quedar bloqueado horas`}
            errorText="Programa colgado indefinidamente esperando respuesta de red."
            fixedCode={String.raw`respuesta = requests.get("https://servidor-lento.ejemplo/datos", timeout=10)
respuesta.raise_for_status()`}
            explanation="Poner siempre un timeout en segundos y validar raise_for_status() evita scripts bloqueados y detecta rápidamente códigos HTTP 404 o 500."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Dentro de tu entorno virtual (.venv), instala requests con pip install requests.",
              "Adapta el ejemplo anterior para consultar otro repositorio público de GitHub (por ejemplo pallets/flask o fastapi/fastapi) e imprimir su descripción.",
              "Elige cuál de las 4 rutas (Datos, Web, Automatización o IA) será tu siguiente enfoque al terminar los proyectos finales."
            ]}
            solutionCode={String.raw`import requests

resp = requests.get("https://api.github.com/repos/fastapi/fastapi", timeout=8)
resp.raise_for_status()
info = resp.json()
print("Nombre:", info["name"])
print("Descripción:", info["description"])`}
            solutionOutput={String.raw`Nombre: fastapi
Descripción: FastAPI framework, high performance, easy to learn, fast to code, ready for production`}
            solutionExplanation="Trabajar con .json() transforma respuestas web externas en diccionarios cotidianos idénticos a los del Capítulo 9."
          />

          <ChapterCompleteButton
            guideSlug="python-moderno"
            chapterId="cap-15"
            objective="Conoces el ecosistema principal de Python y sabes conectar librerías externas reales mediante pip y peticiones HTTP seguras."
          />

          {/* ==================== 6 PROYECTOS PRACTICOS ==================== */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-green-600 shrink-0" /> 6 Proyectos Prácticos para Dominar Python
          </h2>
          <p>
            La diferencia entre ver tutoriales y saber programar de verdad está en escribir programas completos de principio a fin. Aquí tienes <strong>6 proyectos progresivos</strong> con su lógica real y base funcional para copiar, probar y ampliar a tu gusto.
          </p>

          {/* Proyecto 1 */}
          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora interactiva en consola</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              <strong>Qué practicas:</strong> <code>while</code>, funciones, condicionales, operadores aritméticos y manejo de errores ante división entre cero o letras inválidas.
            </p>
            <CodeBlock
              code={String.raw`def calculadora():
    while True:
        op = input("\nOperación (+, -, *, /) o 'salir': ").strip()
        if op == "salir":
            break
        if op not in {"+", "-", "*", "/"}:
            print("Operación no válida.")
            continue
        try:
            a = float(input("Primer número: "))
            b = float(input("Segundo número: "))
            if op == "+": print("Resultado:", a + b)
            elif op == "-": print("Resultado:", a - b)
            elif op == "*": print("Resultado:", a * b)
            elif op == "/": print("Resultado:", a / b)
        except ValueError:
            print("Ingresa únicamente números.")
        except ZeroDivisionError:
            print("No se puede dividir entre cero.")

calculadora()`}
              language="python"
              title="proyecto_1_calculadora.py"
              output={String.raw`Operación (+, -, *, /) o 'salir': *
Primer número: 12.5
Segundo número: 4
Resultado: 50.0`}
            />
          </div>

          {/* Proyecto 2 */}
          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Lista de tareas persistente en JSON</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              <strong>Qué practicas:</strong> listas, diccionarios, lectura/escritura de archivos <code>json</code> y menú interactivo que recuerda tus pendientes al reiniciar.
            </p>
            <CodeBlock
              code={String.raw`import json
from pathlib import Path

ARCHIVO = Path("tareas.json")

def cargar_tareas():
    if ARCHIVO.exists():
        return json.loads(ARCHIVO.read_text(encoding="utf-8"))
    return []

def guardar_tareas(tareas):
    ARCHIVO.write_text(json.dumps(tareas, ensure_ascii=False, indent=2), encoding="utf-8")

tareas = cargar_tareas()
nueva = input("Nueva tarea (Enter para solo listar): ").strip()
if nueva:
    tareas.append({"titulo": nueva, "hecha": False})
    guardar_tareas(tareas)

for i, t in enumerate(tareas, start=1):
    estado = "✓" if t["hecha"] else " "
    print(f"{i}. [{estado}] {t['titulo']}")`}
              language="python"
              title="proyecto_2_tareas.py"
              output={String.raw`Nueva tarea (Enter para solo listar): Practicar diccionarios
1. [ ] Practicar diccionarios`}
            />
          </div>

          {/* Proyecto 3 */}
          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Sistema de inventario CRUD con clases</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              <strong>Qué practicas:</strong> Programación Orientada a Objetos, diccionarios indexados por código SKU y operaciones Crear, Leer, Actualizar y Eliminar (CRUD).
            </p>
            <CodeBlock
              code={String.raw`class Inventario:
    def __init__(self):
        self.productos = {}

    def agregar_o_actualizar(self, codigo: str, nombre: str, precio: float, stock: int):
        self.productos[codigo] = {"nombre": nombre, "precio": precio, "stock": stock}

    def eliminar(self, codigo: str):
        return self.productos.pop(codigo, None)

    def valor_total(self) -> float:
        return sum(p["precio"] * p["stock"] for p in self.productos.values())

tienda = Inventario()
tienda.agregar_o_actualizar("TEC-01", "Teclado USB", 25.0, 8)
tienda.agregar_o_actualizar("MON-02", "Monitor 24\"", 160.0, 3)
print("Valor total en almacén: \$", tienda.valor_total())`}
              language="python"
              title="proyecto_3_inventario.py"
              output="Valor total en almacén: \$ 680.0"
            />
          </div>

          {/* Proyecto 4 */}
          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Analizador de gastos CSV por categoría</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              <strong>Qué practicas:</strong> lectura real de hojas CSV exportadas del banco o Excel usando el módulo integrado <code>csv.DictReader</code> sin depender aún de librerías externas.
            </p>
            <CodeBlock
              code={String.raw`import csv
from collections import defaultdict

# Supón un archivo 'gastos.csv' con columnas: fecha,categoria,monto
totales = defaultdict(float)

with open("gastos.csv", "r", encoding="utf-8") as f:
    for fila in csv.DictReader(f):
        totales[fila["categoria"]] += float(fila["monto"])

for cat, total in sorted(totales.items(), key=lambda x: x[1], reverse=True):
    print(f"{cat:<15} \$ {total:>8.2f}")`}
              language="python"
              title="proyecto_4_analizador_csv.py"
              output={String.raw`Supermercado    \$   245.80
Transporte      \$    68.50
Suscripciones   \$    29.99`}
            />
          </div>

          {/* Proyecto 5 */}
          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Web scraper básico y respetuoso (Requests + BeautifulSoup)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              <strong>Qué practicas:</strong> peticiones HTTP seguras con <code>User-Agent</code> claro, <code>timeout</code>, lectura del árbol HTML y extracción de encabezados respetando siempre las reglas del sitio (<code>robots.txt</code>).
            </p>
            <CodeBlock
              code={String.raw`# Requiere: pip install requests beautifulsoup4
import requests
from bs4 import BeautifulSoup

headers = {"User-Agent": "BotEducativoPython/1.0"}
resp = requests.get("https://books.toscrape.com/", headers=headers, timeout=10)
resp.raise_for_status()

soup = BeautifulSoup(resp.text, "html.parser")
for libro in soup.select("article.product_pod h3 a")[:5]:
    print("-", libro["title"])`}
              language="python"
              title="proyecto_5_scraper.py"
              output={String.raw`- A Light in the Attic
- Tipping the Velvet
- Soumission
- Sharp Objects
- Sapiens: A Brief History of Humankind`}
            />
          </div>

          {/* Proyecto 6 */}
          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Aplicación de escritorio con interfaz gráfica (Tkinter)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <p className="text-sm text-slate-700 mb-4">
              <strong>Qué practicas:</strong> interfaces visuales con ventanas, botones y eventos usando <code>tkinter</code> (incluido gratis con Python; cuando quieras interfaces empresariales modernas podrás saltar fácilmente a <code>PySide6</code> o <code>PyQt6</code>).
            </p>
            <CodeBlock
              code={String.raw`import tkinter as tk

def convertir():
    try:
        km = float(entrada_km.get())
        resultado_var.set(f"{km * 0.621371:.2f} millas")
    except ValueError:
        resultado_var.set("Ingresa un número válido")

ventana = tk.Tk()
ventana.title("Conversor Km a Millas")
ventana.geometry("320x160")

tk.Label(ventana, text="Kilómetros:").pack(pady=6)
entrada_km = tk.Entry(ventana)
entrada_km.pack()

tk.Button(ventana, text="Convertir", command=convertir).pack(pady=8)
resultado_var = tk.StringVar(value="Resultado aquí")
tk.Label(ventana, textvariable=resultado_var, font=("Arial", 11, "bold")).pack()

ventana.mainloop()`}
              language="python"
              title="proyecto_6_escritorio.py"
              output="Abre una ventana gráfica nativa en Windows, Mac o Linux lista para usar."
            />
          </div>

          {/* ==================== GLOSARIO INTERACTIVO ==================== */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-green-600 shrink-0" /> Glosario Técnico de Python (18 Términos Esenciales)
          </h2>
          <p>
            ¿Olvidaste qué significaba exactamente <em>tupla</em>, <em>indentación</em> o <em>instancia</em>? Usa el buscador rápido para repasar cualquier concepto con un ejemplo en una línea.
          </p>
          <GlossarySection terms={glossaryTerms} />

          {/* ==================== FAQ ==================== */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-green-600 shrink-0" /> Preguntas Frecuentes para Empezar en Python
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-green-300 rounded-full p-1 bg-white shadow-sm shrink-0">
                    <ChevronLeft className="w-4 h-4 -rotate-90" />
                  </span>
                </summary>
                <p className="mt-4 text-slate-600 border-t border-slate-200 pt-4 leading-relaxed m-0 font-medium text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          {/* ==================== RECURSOS Y FUENTES ==================== */}
          <section id="recursos" className="not-prose mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-8">
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y lecturas recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li>
                <a href="https://docs.python.org/es/3/tutorial/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">
                  Tutorial oficial de Python 3 en español <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://peps.python.org/pep-0008/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">
                  PEP 8 — Guía de estilo oficial para escribir Python limpio <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://pypi.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">
                  PyPI — Repositorio oficial de librerías de Python <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://code.visualstudio.com/docs/python/python-tutorial" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">
                  Guía oficial de Python en Visual Studio Code <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>

            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block text-xs font-bold text-slate-800 mb-1">¿Trabajando con archivos JSON del Capítulo 12?</span>
                <span className="text-xs text-slate-600">Valida y da formato legible a tus datos al instante sin salir del sitio.</span>
              </div>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="python-moderno" />

          <div className="bg-green-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                ¿Ya terminaste Python? Continúa con Bases de Datos y Desarrollo Web
              </h2>
              <p className="text-green-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Complementa tus scripts con lógica de programación general, bases de datos SQL o desarrollo web interactivo.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/aprender-a-programar" className="no-underline bg-white text-green-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-50 transition-all shadow-lg flex items-center gap-2">
                  Aprender a Programar <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/sql-avanzado" className="no-underline bg-green-700 text-white border border-green-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-800 transition-all shadow-lg flex items-center gap-2">
                  Guía de SQL <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/javascript-es2026" className="no-underline bg-green-700 text-white border border-green-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-800 transition-all shadow-lg flex items-center gap-2">
                  JavaScript Web <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
