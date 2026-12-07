import Link from 'next/link';
import Image from 'next/image';
import {
  Lightbulb, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Brain, Target, Activity, Compass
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
  title: "Aprender a Aprender desde Cero: Recuperación Activa, Feynman y Retención Real (2026)",
  description: "Guía práctica de aprendizaje basado en evidencia en 15 capítulos: ilusión de competencia al releer, recuperación activa, repetición espaciada, técnica Feynman, modo enfocado vs difuso, intercalado, codificación dual, toma de notas, sueño consolidante, uso sano de IA tutor y 6 herramientas.",
  openGraph: {
    title: "Aprender a Aprender desde Cero: Recuperación Activa, Feynman y Retención Real (2026)",
    description: "Domina habilidades complejas en menos horas usando ciencia cognitiva real en lugar de releer pasivamente.",
    url: "https://aldiadetodo.com/guias/aprender-a-aprender",
    type: "article",
    images: [{ url: '/images/guias/aprender.png' }]
  },
  alternates: { canonical: '/guias/aprender-a-aprender' },
};

const chapters = [
  { id: "01", label: "La ilusión de competencia: por qué releer y subrayar retienen poco", href: "#ilusion-competencia" },
  { id: "02", label: "Recuperación activa (Active Recall): el ejercicio central de la memoria", href: "#recuperacion-activa" },
  { id: "03", label: "Curva del olvido y repetición espaciada sin obsesión de tarjetas", href: "#repeticion-espaciada" },
  { id: "04", label: "La técnica Feynman: explicar simple para detectar tus lagunas reales", href: "#tecnica-feynman" },
  { id: "05", label: "Modo enfocado frente a modo difuso para resolver problemas atascados", href: "#enfocado-vs-difuso" },
  { id: "06", label: "Práctica intercalada frente a estudiar un único tema en bloque largo", href: "#practica-intercalada" },
  { id: "07", label: "Codificación dual: combinar palabras propias y diagramas sencillos", href: "#codificacion-dual" },
  { id: "08", label: "Toma de notas útiles (Cornell y notas atómicas sin coleccionismo digital)", href: "#notas-utiles" },
  { id: "09", label: "Práctica deliberada: trabajar justo en el borde donde cometes errores", href: "#practica-deliberada" },
  { id: "10", label: "Gestión de carga cognitiva y chunking para no saturar tu memoria", href: "#carga-cognitiva-chunking" },
  { id: "11", label: "Sueño, ejercicio y pausas: dónde se graba de verdad lo estudiado", href: "#sueno-consolidacion" },
  { id: "12", label: "Cómo usar IA como tutor socrático sin delegar el esfuerzo de pensar", href: "#ia-como-tutor" },
  { id: "13", label: "Lectura activa de libros técnicos y manuales sin acumular resúmenes muertos", href: "#lectura-activa-manuales" },
  { id: "14", label: "Transferencia de teoría a proyectos reales desde la semana uno", href: "#transferencia-a-proyectos" },
  { id: "15", label: "Plan de estudio de 30 días para aprender una habilidad nueva desde cero", href: "#plan-30-dias-estudio" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Ciencia Básica de la Memoria",
    subtitle: "Ilusión de competencia, recuerdo activo, espaciado, Feynman y modos mentales",
    chapters: [
      { id: "apr-01", num: "01", label: "Ilusión de competencia", href: "#ilusion-competencia" },
      { id: "apr-02", num: "02", label: "Recuperación activa", href: "#recuperacion-activa" },
      { id: "apr-03", num: "03", label: "Repetición espaciada", href: "#repeticion-espaciada" },
      { id: "apr-04", num: "04", label: "Técnica Feynman", href: "#tecnica-feynman" },
      { id: "apr-05", num: "05", label: "Enfocado vs difuso", href: "#enfocado-vs-difuso" },
    ],
  },
  {
    levelNumber: 2,
    title: "Comprensión Profunda y Notas",
    subtitle: "Intercalado, codificación dual, apuntes vivos, práctica deliberada y chunks",
    chapters: [
      { id: "apr-06", num: "06", label: "Práctica intercalada", href: "#practica-intercalada" },
      { id: "apr-07", num: "07", label: "Codificación dual", href: "#codificacion-dual" },
      { id: "apr-08", num: "08", label: "Notas que sí usas", href: "#notas-utiles" },
      { id: "apr-09", num: "09", label: "Práctica deliberada", href: "#practica-deliberada" },
      { id: "apr-10", num: "10", label: "Chunking y carga", href: "#carga-cognitiva-chunking" },
    ],
  },
  {
    levelNumber: 3,
    title: "Consolidación, IA y Proyectos",
    subtitle: "Sueño consolidante, tutoría socrática con IA, lectura activa y práctica real",
    chapters: [
      { id: "apr-11", num: "11", label: "Sueño y memoria", href: "#sueno-consolidacion" },
      { id: "apr-12", num: "12", label: "IA como tutor socrático", href: "#ia-como-tutor" },
      { id: "apr-13", num: "13", label: "Lectura técnica activa", href: "#lectura-activa-manuales" },
      { id: "apr-14", num: "14", label: "Teoría a proyectos", href: "#transferencia-a-proyectos" },
    ],
  },
  {
    levelNumber: 4,
    title: "Programa de 30 Días",
    subtitle: "Ruta concreta paso a paso para interiorizar cualquier materia nueva",
    chapters: [
      { id: "apr-15", num: "15", label: "Plan 30 días", href: "#plan-30-dias-estudio" },
    ],
  },
];

const glossaryTerms = [
  { term: "Metacognición", definition: "Capacidad de supervisar tu propio aprendizaje evaluando qué comprendes de verdad y dónde sigues teniendo lagunas.", example: "Comprobar sin apuntes si sabes resolver un ejercicio" },
  { term: "Ilusión de Competencia", definition: "Falsa sensación de dominio al reconocer algo mientras lo relees o ves un vídeo, que desaparece en el examen o práctica real.", example: "Subrayar en fluorescente sin saber explicarlo luego" },
  { term: "Recuperación Activa (Active Recall)", definition: "Esfuerzo deliberado de extraer información desde la memoria cerrada (preguntas, hoja en blanco) antes de volver al libro.", example: "Cerrar manual y escribir 5 ideas clave de memoria" },
  { term: "Repetición Espaciada", definition: "Repasar conceptos en intervalos crecientes (día 1, 3, 7, 21) justo antes de olvidarlos, consolidando memoria estable.", example: "4 repasos breves en vez de 4 horas seguidas la víspera" },
  { term: "Técnica Feynman", definition: "Explicar un concepto complejo por escrito o en voz alta en lenguaje sencillo de niño/principiante para descubrir qué no entiendes.", example: "Detectar dónde empiezas a usar jerga sin saber por qué" },
  { term: "Modo Enfocado vs Difuso", definition: "Alternancia entre concentración intensa en detalles y relajación mental (paseo, ducha) que permite conexiones creativas nuevas.", example: "Dejar reposar un bug tras 45 min y ver solución al caminar" },
  { term: "Práctica Intercalada", definition: "Mezclar varios tipos de problemas o temas distintos dentro de la misma sesión en vez de repetir 20 iguales seguidos.", example: "Obliga al cerebro a elegir qué método aplicar cada vez" },
  { term: "Codificación Dual", definition: "Procesar una misma idea combinando explicación verbal propia y representación visual esquemática.", example: "Flechas de flujo junto a resumen breve" },
  { term: "Chunking (Agrupamiento)", definition: "Unir piezas pequeñas de información en bloques significativos fáciles de manipular en la memoria de trabajo.", example: "Recordar un acorde musical entero en vez de 4 notas sueltas" },
  { term: "Carga Cognitiva", definition: "Límite estrecho de elementos nuevos simultáneos (~4–7) que la memoria operativa tolera antes de saturarse.", example: "Dividir temas largos en pasos pequeños progresivos" },
  { term: "Práctica Deliberada", definition: "Entrenamiento focalizado en habilidades específicas por encima de tu comodidad actual con retroalimentación rápida.", example: "Practicar justo los errores difíciles, no lo que ya sabes" },
  { term: "Dificultad Deseable", definition: "Esfuerzo mental moderado durante el estudio (pausa para recordar, mezclar temas) que cuesta más hoy pero multiplica retención futura.", example: "Tests breves sin notas superan a relectura cómoda" },
  { term: "Método Cornell", definition: "Formato de página dividido en columna de apuntes, columna izquierda de preguntas clave y resumen inferior de 2 líneas.", example: "Convierte tus notas en autoevaluación instantánea" },
  { term: "Falacia del Coleccionista", definition: "Confundir descargar cursos, guardar enlaces y organizar notas bonitas con haber aprendido el tema.", example: "200 marcadores guardados y cero proyectos propios" },
  { term: "Efecto Generación", definition: "Recordamos mucho mejor aquello que formulamos o intentamos responder nosotros mismos (incluso fallando al inicio) que lo leído pasivamente.", example: "Intentar resolver antes de mirar la solución" },
  { term: "Consolidación Sináptica", definition: "Fijación biológica de recuerdos nuevos desde el hipocampo hacia redes corticales estables, dependiente en gran parte del sueño.", example: "Dormir bien tras estudiar vale más que trasnochar" },
  { term: "Aprendizaje en Justo a Tiempo", definition: "Estudiar lo necesario para construir un proyecto concreto hoy, frente a estudiar teoría infinita 'por si acaso' algún día.", example: "Leer capítulo de APIs al ir a conectar tu formulario" },
  { term: "Tutor Socrático", definition: "Rol educativo (humano o IA bien instruida) que guía con preguntas y pistas graduales en lugar de entregarte el ejercicio resuelto.", example: "'Dime qué hipótesis pensaste antes de ver la pista'" },
];

const faqs = [
  { q: "¿Por qué saco malas notas o olvido lo estudiado si leo los apuntes cuatro veces con subrayadores de colores?", a: "Porque releer genera familiaridad visual pasiva (ilusión de competencia), no fuerza a tu cerebro a recuperar datos desde cero. Cambiar la mitad de ese tiempo por preguntas con el libro cerrado y resúmenes de memoria dispara la retención." },
  { q: "¿Tengo que meter miles de tarjetas en Anki para usar repetición espaciada?", a: "No. Anki funciona genial para vocabulario de idiomas, anatomía o comandos exactos, pero para habilidades conceptuales o programación basta programar repasos espaciados en días 1, 3, 7 y 21 haciendo ejercicios breves o explicaciones en voz alta." },
  { q: "¿Cuánto dura realmente la concentración efectiva estudiando algo nuevo y difícil?", a: "Entre 35 y 55 minutos seguidos de trabajo concentrado seguidos de 10 minutos de pausa lejos de pantallas. Intentar estudiar 4 horas sin pausas reduce drásticamente el aprovechamiento de las dos últimas horas." },
  { q: "¿Por qué parece que avanzo más lento cuando mezclo temas (intercalado) que cuando repito el mismo ejercicio?", a: "Es una 'dificultad deseable': hacer 20 ejercicios idénticos seguidos te da sensación fácil inmediata porque vas en piloto automático, pero en exámenes o trabajo real nadie te avisa qué fórmula toca usar. Mezclar tipos de problema entrena justo elegir la herramienta correcta." },
  { q: "¿La IA como ChatGPT o Claude ayuda o perjudica al aprendizaje?", a: "Depende de quién hace el esfuerzo cognitivo. Si le pides que resuma el capítulo y te escriba el código entero, no aprendes casi nada. Si le pides que te haga preguntas de examen, critique tu explicación Feynman o dé pistas sin resolverlo entero, multiplica la velocidad de estudio." },
  { q: "¿Sirve estudiar de madrugada sin dormir antes de un examen o entrega?", a: "Casi nunca compensa. Durante el sueño profundo y REM tu cerebro consolida la memoria declarativa y motora estudiada ese día. Sacrificar sueño por 3 horas extra de lectura aturdida suele hacer perder lucidez y memoria al día siguiente." },
  { q: "¿Es verdad que cada persona tiene un estilo fijo ('visual', 'auditivo' o 'kinestésico')?", a: "Los estudios controlados han desacreditado repetidamente la hipótesis estricta de estilos de aprendizaje aislados: casi todo el mundo aprende mejor combinando codificación dual (explicación verbal clara + esquema visual + práctica real) según la materia, no según un test de estilo." },
  { q: "¿Cómo empiezo si trabajo 8 horas al día y solo tengo 30 minutos libres?", a: "Treinta minutos diarios bien estructurados (15 min teoría activa / ejemplo + 10 min prueba cerrada o mini-ejercicio + 5 min anotar pregunta para mañana) producen resultados notables en 30 días sin necesidad de fines de semana maratonianos." },
];

export default function AprenderAAprenderGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Aprender a Aprender desde Cero: Recuperación Activa, Feynman y Retención Real (2026)",
    "description": "Guía práctica de aprendizaje eficaz en 15 capítulos: Active Recall, repetición espaciada, técnica Feynman, intercalado, carga cognitiva, sueño e IA como tutor.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-04-19",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/aprender-a-aprender"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-slate-950 text-white pt-10 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Aprender a Aprender' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/30 text-rose-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" /> Ciencia del Aprendizaje 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Active Recall & Feynman • 6 Herramientas</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Aprender a Aprender: <span className="text-rose-400">Menos Relectura, Más Retención</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo asimilar materias técnicas, idiomas o nuevas habilidades profesionales en la mitad de tiempo aprovechando recuperación activa, técnica Feynman, espaciado y descanso real.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Base Empírica</div>
              <div className="font-black text-rose-300 text-base">Recall + Espaciado</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Compresión</div>
              <div className="font-black text-white text-base">Feynman + Chunks</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Scripts + Plan</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/guias/aprender.png"
            alt="Guía de metacognición y aprender a aprender con técnicas basadas en evidencia"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="aprender-a-aprender"
          levels={levels}
          accentColor="rose"
          title="Tu Ruta de Aprendizaje Eficaz (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-rose-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-rose-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-rose-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-rose-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Scripts y Plantillas</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-rose-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-rose-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-rose-700">

          {/* CAP 01 */}
          <h2 id="ilusion-competencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-rose-600 shrink-0" /> 1. La ilusión de competencia: por qué releer y subrayar retienen poco
          </h2>
          <p>
            <strong>Introducción:</strong> Subrayar un libro con tres colores y releerlo tres veces se siente cómodo y productivo, pero en decenas de estudios de psicología educativa (Dunlosky et al.) aparece sistemáticamente entre las técnicas de <em>menor</em> rendimiento real. Reconocer una frase al verla delante no significa saber evocarla ni aplicarla mañana sin ayuda.
          </p>
          <CodeBlock
            code={`// Comparativa empirica de tecnicas de estudio (Dunlosky)
const eficaciaTecnicas = {
  baja: ["releer pasivamente", "subrayar en exceso", "resumir copiando literal"],
  alta: ["practica de recuperacion activa", "distribucion espaciada en el tiempo", "intercalado"]
};
console.log(eficaciaTecnicas.alta);`}
            language="javascript"
            title="tecnicas_baja_vs_alta_eficacia.js"
          />
          <CodeBlock
            code={`// Prueba rapida contra ilusion de competencia
const reglaPrueba = "Si no puedes explicarlo mirando una hoja en blanco, todavia no lo sabes.";
console.log(reglaPrueba);`}
            language="javascript"
            title="test_hoja_en_blanco.js"
          />
          <MistakeCard
            title="Estudiar viendo diez horas seguidas de tutoriales en vídeo sin pausar nunca a resolver nada"
            language="bash"
            wrongCode={`# Ver 12 capitulos de un curso en modo Netflix sintiendo "que facil todo"`}
            errorText="Al sentarte frente al proyecto vacío en blanco descubres que no sabes por dónde empezar."
            fixedCode={`# Regla 1:2 -> por cada 10 min de explicacion, 20 min replicando o resolviendo sin mirar`}
            explanation="El cerebro solo cablea lo que intenta recuperar y construir por su cuenta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Toma el último tema que subrayaste o viste en vídeo, cierra el material y escribe de memoria cinco ideas principales antes de volver a abrirlo."
            ]}
            solutionCode={`// Los huecos exactos donde te quedaste bloqueado te muestran al instante que necesitas repasar.`}
            language="javascript"
            solutionExplanation="Descubrir qué olvidaste mientras aún estudias ahorra disgustos después."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-01" accentColor="rose" objective="Detectar la ilusión de competencia reemplazando lectura pasiva por prueba activa." />

          {/* CAP 02 */}
          <h2 id="recuperacion-activa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-rose-600 shrink-0" /> 2. Recuperación activa (Active Recall): el ejercicio central de la memoria
          </h2>
          <p>
            <strong>Introducción:</strong> Intentar sacar un dato de tu memoria cerrada cuesta más esfuerzo mental que leerlo —y exactamente ese esfuerzo (<strong>dificultad deseable</strong>) es lo que fortalece las conexiones neuronales. Incluso intentar responder y equivocarte antes de ver la respuesta mejora la retención posterior (Efecto Generación).
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Método</th>
                  <th className="p-3.5">Cómo Se Aplica</th>
                  <th className="p-3.5">Esfuerzo vs Retención</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Hoja en Blanco (Blurting)</td><td className="p-3.5">Escribir todo lo recordado de un capítulo y contrastar luego en rojo lo omitido</td><td className="p-3.5">Medio / Muy alta</td></tr>
                <tr><td className="p-3.5 font-bold">Preguntas en Margen</td><td className="p-3.5">Tapar columna derecha y responder en voz alta preguntas escritas ayer</td><td className="p-3.5">Bajo–Medio / Alta</td></tr>
                <tr><td className="p-3.5 font-bold">Mini-Tests Cronometrados</td><td className="p-3.5">5 problemas cortos sin mirar fórmulas ni apuntes</td><td className="p-3.5">Alto / Máxima transferencia</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Flujo de sesion de 45 min usando Active Recall (Blurting)
const sesionActiveRecall = {
  min0_20: "Leer o estudiar seccion nueva anotando 3 preguntas clave (no copiar frases)",
  min20_35: "Cerrar todo: volcar de memoria en papel respuestas o esquema completo",
  min35_45: "Abrir fuente y completar en otro color exactamente los huecos olvidados"
};
console.log(sesionActiveRecall.min35_45);`}
            language="javascript"
            title="flujo_active_recall_45m.js"
          />
          <CodeBlock
            code={`// Proporcion sana entre entrada pasiva y recuerdo activo
function comprobarBalance(minLeerOEscuchar, minProbarORecordar) {
  return minProbarORecordar >= minLeerOEscuchar
    ? "Estudio activo solido"
    : "Demasiado consumo pasivo: aumentar practica cerrada";
}
console.log(comprobarBalance(15, 25));`}
            language="javascript"
            title="balance_consumo_vs_prueba.js"
            output="Estudio activo solido"
          />
          <MistakeCard
            title="Mirar la solución después de pensar solo 15 segundos ante una pregunta difícil"
            language="bash"
            wrongCode={`# "Mmm no me acuerdo... a ver la respuesta rapida en la pagina siguiente"`}
            errorText="Cortar la búsqueda mental demasiado pronto impide activar el efecto de recuperación."
            fixedCode={`# Esforzarte 60-90 segundos escribiendo tu mejor aproximacion aunque dudes antes de mirar`}
            explanation="El intento sincero previo prepara la memoria para fijar el dato correcto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Al terminar de leer este capítulo, no avances al 3 todavía: di en voz alta las 3 ideas centrales sin mirar la pantalla."
            ]}
            solutionCode={`// Practicar recuerdo inmediato de 30 segundos consolida mucho mejor la lectura digital.`}
            language="javascript"
            solutionExplanation="Hacer pausas de recuerdo cada sección corta multiplica comprensión."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-02" accentColor="rose" objective="Convertir cada sesión de estudio en extracción activa desde memoria cerrada." />

          {/* CAP 03 */}
          <h2 id="repeticion-espaciada" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600 shrink-0" /> 3. Curva del olvido y repetición espaciada sin obsesión de tarjetas
          </h2>
          <p>
            <strong>Introducción:</strong> Hermann Ebbinghaus mostró que olvidamos la mayoría de información nueva en las primeras 48 horas si no la evocamos nunca. Estudiar 6 horas un domingo retiene mucho menos al mes siguiente que estudiar 30 minutos repartidos en <strong>días 1, 3, 7 y 21</strong> (mismo tiempo total, retención muy superior).
          </p>
          <CodeBlock
            code={`// Calendario sencillo de repasos espaciados sin app compleja
function fechasRepaso(diaInicio = 0) {
  const intervalosDias = [1, 3, 7, 21, 60];
  return intervalosDias.map(d => \`Dia +\${diaInicio + d}\`);
}
console.log("Agenda repasos:", fechasRepaso(0));`}
            language="javascript"
            title="intervalos_repeticion_espaciada.js"
            output='["Dia +1","Dia +3","Dia +7","Dia +21","Dia +60"]'
          />
          <CodeBlock
            code={`// Regla practica: cuando SI usar tarjetas Anki y cuando NO
const usoTarjetas = {
  usarAnki: ["vocabulario idiomas", "fechas/leyes exactas", "anatomia", "comandos clave"],
  noUsarAnki: ["leer novelas", "entender conceptos amplios (mejor Feynman y proyectos)"]
};
console.log(usoTarjetas.usarAnki);`}
            language="javascript"
            title="cuando_usar_flashcards.js"
          />
          <MistakeCard
            title="Crear 500 tarjetas enormes con párrafos copiados de internet que luego tardas dos horas diarias en repasar"
            language="bash"
            wrongCode={`# Flashcard monstruo con lista de 12 viñetas completas en el reverso`}
            errorText="Al tercer día se acumulan 300 tarjetas pendientes y borras la aplicación por agobio."
            fixedCode={`# Regla atomica: 1 pregunta corta -> 1 respuesta breve; maximo 15-20 tarjetas nuevas por dia`}
            explanation="Pocas tarjetas bien formuladas sobre hechos clave duran años sin fatiga."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Toma lo que aprendiste hoy y apunta en tu calendario una alarma rápida de 10 minutos para dentro de 3 días y otra dentro de 7 días para re-explicarlo sin apuntes."
            ]}
            solutionCode={`// Usar el calendario normal con "Repaso 10 min Tema X" evita depender de apps especializadas.`}
            language="javascript"
            solutionExplanation="El espaciado vence siempre al atracón nocturno de última hora."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-03" accentColor="rose" objective="Planificar repasos breves en intervalos crecientes antes de que opere el olvido." />

          {/* CAP 04 */}
          <h2 id="tecnica-feynman" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-rose-600 shrink-0" /> 4. La técnica Feynman: explicar simple para detectar tus lagunas reales
          </h2>
          <p>
            <strong>Introducción:</strong> El físico Richard Feynman detectaba su propia ignorancia intentando explicar cualquier concepto avanzado como si hablara con un estudiante curioso de doce años, sin esconderse tras palabras técnicas difíciles. En cuanto te atascas intentando dar un ejemplo cotidiano, acabas de encontrar exactamente el punto que debes volver a estudiar.
          </p>
          <CodeBlock
            code={`// Cuatro pasos exactos de la Tecnica Feynman
const pasosFeynman = [
  "1. Escribe el nombre del concepto arriba en hoja en blanco",
  "2. Explicalo por escrito con lenguaje llano + 1 analogia cotidiana real",
  "3. Marca donde te trabaste o repetiste tecnicismos sin definir -> vuelve a la fuente",
  "4. Simplifica la explicacion final hasta que cualquiera la entienda en 60 segundos"
];
console.log(pasosFeynman.length);`}
            language="javascript"
            title="cuatro_pasos_feynman.js"
            output="4"
          />
          <CodeBlock
            code={`// Detector de humo tecnico
const alertaJerga = "Si necesitas decir 'por sinergias cuanticas o polimorfismo intrinseco' sin ejemplo practico, aun no lo dominas.";
console.log(alertaJerga);`}
            language="javascript"
            title="detector_humo_feynman.js"
          />
          <MistakeCard
            title="Copiar definiciones elegantes de Wikipedia en tus apuntes creyendo que ya las entiendes"
            language="bash"
            wrongCode={`# Pegar definicion formal densa de tres lineas sin saber dar un solo ejemplo real`}
            errorText="Disfraza lagunas profundas bajo vocabulario prestado."
            fixedCode={`# Obligarte siempre a escribir "¿Como se ve esto en un caso real de mi casa o trabajo?"`}
            explanation="Traducir a ejemplos propios sella la comprensión verdadera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Elige un concepto complejo de tu profesión o estudios y escribe en 5 líneas una explicación clara sin usar palabras técnicas difíciles."
            ]}
            solutionCode={`// Ejemplo: "Un indice SQL es como el indice alfabetico al final de un libro: en vez de leer 500 paginas una a una, vas directo al numero exacto."`}
            language="javascript"
            solutionExplanation="Cuando encuentras una buena analogía nunca vuelves a olvidar el mecanismo."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-04" accentColor="rose" objective="Detectar puntos ciegos traduciendo ideas complejas a lenguaje llano." />

          {/* CAP 05 */}
          <h2 id="enfocado-vs-difuso" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-rose-600 shrink-0" /> 5. Modo enfocado frente a modo difuso para resolver problemas atascados
          </h2>
          <p>
            <strong>Introducción:</strong> Barbara Oakley popularizó dos estados complementarios del cerebro al aprender: el <strong>modo enfocado</strong> (atención estrecha analítica sobre pasos conocidos) y el <strong>modo difuso</strong> (mente suelta al caminar, ducharte o descansar, donde regiones alejadas conectan ideas nuevas por debajo).
          </p>
          <CodeBlock
            code={`// Regla para salir del bloqueo (Efecto Einstellung)
function manejarBloqueoTecnico(minutosAtascado) {
  if (minutosAtascado >= 25) {
    return "PARAR: caminar 10 min sin movil ni musica densa para activar modo difuso";
  }
  return "Seguir explorando en modo enfocado";
}
console.log(manejarBloqueoTecnico(30));`}
            language="javascript"
            title="activar_modo_difuso.js"
            output="PARAR: caminar 10 min sin movil ni musica densa para activar modo difuso"
          />
          <CodeBlock
            code={`// Por que no conviene empezar el dia mirando redes antes de pensar
const trampaPausa = "Mirar TikTok o noticias en una pausa sigue ocupando atencion reactiva e impide el modo difuso creativo.";
console.log(trampaPausa);`}
            language="javascript"
            title="pausa_real_sin_pantallas.js"
          />
          <MistakeCard
            title="Quedarte golpeando la cabeza contra el mismo error durante tres horas seguidas sin levantarte"
            language="bash"
            wrongCode={`# Seguir mirando la misma linea de codigo o ecuacion 2 horas con vision de tunel`}
            errorText="El modo enfocado se queda atrapado en el mismo camino equivocado una y otra vez."
            fixedCode={`# Cargar primero el problema en modo enfocado 30 min -> luego salir a caminar 15 min sin pantallas`}
            explanation="El modo difuso solo resuelve problemas que primero cargaste seriamente en modo enfocado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "La próxima vez que lleves 25 minutos atascado en un problema, párate obligatoriamente a fregar un par de platos o dar la vuelta a la manzana sin mirar el teléfono."
            ]}
            solutionCode={`// Muchisimos errores de logica se resuelven en los primeros 3 minutos tras levantarte de la silla.`}
            language="javascript"
            solutionExplanation="Alternar ambos modos ahorra horas de frustración."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Memoria y Comprensión"
            question="¿Qué combinación supera ampliamente a releer y subrayar apuntes durante cuatro horas seguidas la noche previa?"
            options={[
              "Dividir en sesiones más cortas espaciadas (días 1, 3, 7), practicar recuerdo con hoja en blanco, explicar simple con Feynman y alternar pausas sin pantallas",
              "Subrayar con cuatro colores fluorescentes leyendo cinco veces",
              "Mirar un curso de 8 horas seguidas sin pausar a practicar",
              "Memorizar definiciones técnicas sin buscar ejemplos"
            ]}
            correctIndex={0}
            explanation="Exacto: Active Recall + espaciado + Feynman + alternancia enfocado/difuso."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-05" accentColor="rose" objective="Alternar estudio intenso con pausas reales que desbloquean problemas difíciles." />

          {/* CAP 06 */}
          <h2 id="practica-intercalada" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 6. Práctica intercalada frente a estudiar un único tema en bloque largo
          </h2>
          <p>
            <strong>Introducción:</strong> Hacer 20 problemas idénticos de un mismo tema seguido enseña cómo ejecutar un truco mecánico, pero no te entrena para identificar <em>cuándo</em> aplicar qué estrategia en la vida real. Mezclar 3 categorías distintas dentro de la misma sesión (<strong>intercalado</strong>) mejora drásticamente el criterio práctico.
          </p>
          <CodeBlock
            code={`// Comparativa en practica de matematicas, codigo o idiomas
const disenoSesion = {
  enBloque: "A-A-A-A-A (facil hoy, se olvida rapido cual elegir mañana)",
  intercalado: "A-B-C-B-A-C (exige diagnosticar cada problema antes de resolver)"
};
console.log(disenoSesion.intercalado);`}
            language="javascript"
            title="practica_intercalada.js"
          />
          <CodeBlock
            code={`// Ejemplo de sesion de 45 min mezclando 3 habilidades
const sesionIdiomaIntercalada = [
  "15 min: escuchar audio real sin subtitulos",
  "15 min: redactar 8 frases aplicando 2 tiempos verbales distintos",
  "15 min: repasar tarjetas de errores de la semana pasada"
];
console.log(sesionIdiomaIntercalada.length);`}
            language="javascript"
            title="ejemplo_intercalado_idiomas.js"
            output="3"
          />
          <MistakeCard
            title="Saltar aleatoriamente entre diez temas inconexos cada 3 minutos llamándolo intercalado"
            language="bash"
            wrongCode={`# 5 min fisica, 4 min cocina, 5 min ingles, 4 min historia`}
            errorText="Eso es dispersión multitarea, no intercalado."
            fixedCode={`# Intercalar 3 subtemas relacionados dentro de la MISMA materia tras haber entendido bases minimas`}
            explanation="Primero entiende cada pieza suelta brevemente; luego mézclalas al practicar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "En tu próxima sesión de estudio práctico, mezcla al menos dos tipos distintos de problema de tu tema en lugar de repetir uno solo."
            ]}
            solutionCode={`// Notaras que cuesta un poco mas al inicio, señal segura de que el cerebro esta aprendiendo de verdad.`}
            language="javascript"
            solutionExplanation="Distinguir qué método usar es la mitad de la maestría real."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-06" accentColor="rose" objective="Mezclar tipos de problemas relacionados entrenando selección de estrategia." />

          {/* CAP 07 */}
          <h2 id="codificacion-dual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 7. Codificación dual: combinar palabras propias y diagramas sencillos
          </h2>
          <p>
            <strong>Introducción:</strong> Tu cerebro guarda por vías complementarias palabras (verbal) e imágenes espaciales (visual). Traducir un párrafo técnico denso en un garabato simple de cajas y flechas —aunque dibujes fatal— crea dos rutas de acceso para recordarlo meses después.
          </p>
          <CodeBlock
            code={`// Regla practica de codificacion dual en papel
const pasosEsquema = [
  "1. Leer concepto clave",
  "2. Dibujar 3-5 cajas conectadas por flechas de causa o secuencia",
  "3. Explicar con tus palabras que pasa en cada flecha"
];
console.log(pasosEsquema.length);`}
            language="javascript"
            title="codificacion_dual_papel.js"
            output="3"
          />
          <CodeBlock
            code={`// Por que sirve dibujar feo tu propio mapa vs descargar infografia bonita ajena
const dibujarVsDescargar = "El esfuerzo de decidir que caja conecta con cual es lo que construye comprension; mirar un PDF ajeno no.";
console.log(dibujarVsDescargar);`}
            language="javascript"
            title="construir_vs_descargar_mapas.js"
          />
          <MistakeCard
            title="Perder una hora eligiendo tipografías y colores para que el mapa mental quede bonito"
            language="bash"
            wrongCode={`# Pasar la tarde decorando un cuadro en Canva sin probar si entiendes las relaciones`}
            errorText="Sustituye comprensión profunda por diseño gráfico decorativo."
            fixedCode={`# Bocetos feos y rapidos en 3 minutos a boligrafo sobre papel sucio`}
            explanation="Feo y entendido hoy gana siempre a bonito y vacío."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Dibuja a mano alzada en dos minutos el diagrama de cómo interactúan los conceptos principales de tu proyecto actual."
            ]}
            solutionCode={`// Si no sabes donde poner una flecha, acabas de encontrar que relacion te falta aclarar.`}
            language="javascript"
            solutionExplanation="El papel revela contradicciones ocultas al instante."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-07" accentColor="rose" objective="Crear esquemas propios combinando texto breve y relaciones visuales." />

          {/* CAP 08 */}
          <h2 id="notas-utiles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 8. Toma de notas útiles (Cornell y notas atómicas sin coleccionismo digital)
          </h2>
          <p>
            <strong>Introducción:</strong> Tomar apuntes transcribiendo palabra por palabra lo que dice el profesor o el libro convierte tu mano en una impresora tonta con cero retención. Tanto el <strong>método Cornell</strong> en clase como las <strong>notas atómicas</strong> con tus propias palabras obligan a filtrar y generar preguntas útiles.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Sistema de Notas</th>
                  <th className="p-3.5">Uso Recomendado</th>
                  <th className="p-3.5">Clave para Que Funcione</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Método Cornell</td><td className="p-3.5">Clases, vídeos, exámenes</td><td className="p-3.5">Columna izquierda con preguntas para tapar apuntes</td></tr>
                <tr><td className="p-3.5 font-bold">Notas Atómicas (1 idea)</td><td className="p-3.5">Lectura larga o base personal</td><td className="p-3.5">Escribir en 4–6 líneas propias con enlace a por qué importa</td></tr>
                <tr><td className="p-3.5 font-bold">Checklist Práctico</td><td className="p-3.5">Habilidades técnicas / código</td><td className="p-3.5">Guardar fragmentos probados con caso real de uso</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Antidoto a la Falacia del Coleccionista digital
function esNotaViva(escritaConTusPalabras, tienePreguntaOEjemplo) {
  return escritaConTusPalabras && tienePreguntaOEjemplo;
}
console.log("Guardar en base personal:", esNotaViva(true, true));`}
            language="javascript"
            title="filtro_notas_vivas.js"
            output="Guardar en base personal: true"
          />
          <CodeBlock
            code={`// Regla contra copiar y pegar articulos enteros a Notion/Obsidian
const reglaResumen = "Maximo 15 % texto ajeno citado; 85 % sintesis tuya o pregunta concreta.";
console.log(reglaResumen);`}
            language="javascript"
            title="regla_85_15_notas.js"
          />
          <MistakeCard
            title="Construir grafos complicados con mil etiquetas en Obsidian antes de haber escrito veinte notas reales"
            language="bash"
            wrongCode={`# Instalar 14 plugins de productividad de notas para estudiar un examen el lunes`}
            errorText="Procrastinación sofisticada que roba tiempo real de estudio y práctica."
            fixedCode={`# Empezar con libreta Cornell o archivos simples de texto plano hasta que la necesidad real pida orden`}
            explanation="La mejor app de notas es aquella en la que repasas y entiendes sin fricción."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Divide hoy una hoja de cuaderno al estilo Cornell (columna estrecha de preguntas a la izquierda + ideas breves a la derecha + resumen de 2 líneas abajo) en tu próxima lectura."
            ]}
            solutionCode={`// Al terminar, tapa la columna derecha y responde todas las preguntas de la izquierda en voz alta.`}
            language="javascript"
            solutionExplanation="Une toma de notas y recuperación activa en la misma hoja."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-08" accentColor="rose" objective="Convertir tus apuntes en preguntas activas e ideas propias útiles." />

          {/* CAP 09 */}
          <h2 id="practica-deliberada" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-rose-600 shrink-0" /> 9. Práctica deliberada: trabajar justo en el borde donde cometes errores
          </h2>
          <p>
            <strong>Introducción:</strong> Tocar siempre las mismas tres canciones de guitarra que ya sabes suena agradable, pero diez años así no te vuelven mejor músico. La investigación de Anders Ericsson muestra que mejorar rápido exige trabajar justo en la zona incómoda donde cometes errores corregibles y recibes feedback claro.
          </p>
          <CodeBlock
            code={`// Tres requisitos de la practica deliberada real
const practicaDeliberada = {
  1_objetivoMicro: "Elegir UNA sub-habilidad debil concreta hoy (no 'practicar todo')",
  2_feedbackInmediato: "Test unitario, mentor, grabacion propia o solucionario",
  3_iteracionDirigida: "Repetir el tramo fallado lento hasta hacerlo limpio"
};
console.log(practicaDeliberada["1_objetivoMicro"]);`}
            language="javascript"
            title="tres_pilares_practica_deliberada.js"
          />
          <CodeBlock
            code={`// Cuaderno de errores (Error Log) en estudios exigentes
const errorLog = {
  queFalle: "Confundi JOIN con LEFT JOIN perdiendo filas sin ventas",
  porQueFalle: "Asumi coincidencia completa entre tablas",
  comoLoVerifico: "Revisar siempre cardinalidad y conteo de filas antes/despues"
};
console.log(errorLog.comoLoVerifico);`}
            language="javascript"
            title="diario_errores_oro.js"
          />
          <MistakeCard
            title="Evitar tus puntos débiles repitiendo una y otra vez los temas que ya dominas para sentirte bien"
            language="bash"
            wrongCode={`# Repasar cinco veces el capitulo 1 facil ignorando los problemas dificiles del capitulo 7`}
            errorText="Da satisfacción vacía mientras el cuello de botella real sigue intacto."
            fixedCode={`# Dedicar el primer 60 % de energia de estudio justo a los 2 puntos donde mas fallas`}
            explanation="Corregir tus errores recurrentes es el camino más corto a la soltura."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Abre una página llamada 'Mis 5 Errores Frecuentes' en tu tema actual y registra qué fallas más a menudo y cómo evitarlo."
            ]}
            solutionCode={`// Revisar tus ultimos 5 errores antes de cada examen o entrega corta drásticamente fallos repetidos.`}
            language="javascript"
            solutionExplanation="Los errores bien analizados son pistas gratuitas de mejora."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-09" accentColor="rose" objective="Focalizar práctica en debilidades concretas usando registro de errores." />

          {/* CAP 10 */}
          <h2 id="carga-cognitiva-chunking" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-rose-600 shrink-0" /> 10. Gestión de carga cognitiva y chunking para no saturar tu memoria
          </h2>
          <p>
            <strong>Introducción:</strong> Tu memoria operativa solo sostiene unas 4–7 piezas nuevas a la vez. Si intentas memorizar doce detalles inconexos a la fuerza, se cae la torre. La solución es crear <strong>chunks</strong> (agrupaciones lógicas con sentido) dominando un bloque pequeño antes de apilar el siguiente.
          </p>
          <CodeBlock
            code={`// Ejemplo de chunking al aprender conceptos nuevos
function agruparEnChunks(listaLargaDe12Pasos) {
  return {
    bloque1_preparar: listaLargaDe12Pasos.slice(0, 4),
    bloque2_ejecutar: listaLargaDe12Pasos.slice(4, 8),
    bloque3_verificar: listaLargaDe12Pasos.slice(8, 12)
  };
}
console.log(agruparEnChunks([1,2,3,4,5,6,7,8,9,10,11,12]).bloque2_ejecutar);`}
            language="javascript"
            title="chunking_en_bloques.js"
          />
          <CodeBlock
            code={`// Limite sano de novedades por sesion de estudio
const limiteCarga = "Introduce maximo 1 o 2 conceptos complejos nuevos por bloque de 45 min y consolidalos con ejemplos.";
console.log(limiteCarga);`}
            language="javascript"
            title="regla_carga_cognitiva.js"
          />
          <MistakeCard
            title="Saltarte fundamentos básicos queriendo construir el proyecto avanzado el primer fin de semana"
            language="bash"
            wrongCode={`# Intentar programar microservicios en Kubernetes sin entender variables ni HTTP basico`}
            errorText="Sobrepasa por completo la carga cognitiva útil y provoca abandono por frustración."
            fixedCode={`# Construir escalon por escalon dominando cada chunk basico en mini-ejercicios claros`}
            explanation="Dominar las piezas simples vuelve fácil cualquier arquitectura compleja después."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Toma un tema abrumador que estés estudiando y divídelo en exactamente 3 bloques pequeños con nombre claro."
            ]}
            solutionCode={`// Al convertir 18 temas sueltos en 3 bloques de 6 con sentido, desaparece la paralisis.`}
            language="javascript"
            solutionExplanation="Estructurar por chunks reduce inmediatamente la ansiedad ante temarios largos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Comprensión y Práctica"
            question="¿Qué práctica multiplica más tu progreso cuando estudias una habilidad compleja como programación, idiomas o finanzas?"
            options={[
              "Agrupar conceptos en chunks, dibujar esquemas propios (codificación dual), llevar notas tipo Cornell y focalizar práctica intercalada justo en tus errores frecuentes",
              "Decorar mapas conceptuales durante horas sin resolver ejercicios",
              "Copiar párrafos completos de wikipedia en tu carpeta digital",
              "Practicar únicamente lo que ya dominas para mantener alta confianza"
            ]}
            correctIndex={0}
            explanation="Correcto: chunks ordenados, esquema propio, notas interrogativas y práctica dirigida en errores."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-10" accentColor="rose" objective="Organizar temarios complejos en chunks manejables dentro de la carga cognitiva." />

          {/* CAP 11 */}
          <h2 id="sueno-consolidacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-rose-600 shrink-0" /> 11. Sueño, ejercicio y pausas: dónde se graba de verdad lo estudiado
          </h2>
          <p>
            <strong>Introducción:</strong> Estudiar sin dormir bien es como escribir un borrador largo sin pulsar nunca el botón de Guardar. Durante el sueño profundo y REM el cerebro reproduce y consolida las rutas neuronales activadas durante el día, mientras que caminar o entrenar mejora factores neurotróficos (BDNF) vinculados a plasticidad.
          </p>
          <CodeBlock
            code={`// Ciclo completo de fijacion biologica de aprendizaje
const cicloFijacion = [
  "1. Sesion de practica activa diurna (codificacion)",
  "2. Movimiento aerobico moderado 20-30 min (circulacion + BDNF)",
  "3. 7-8 horas de sueño estable nocturno (consolidacion sinaptica real)"
];
console.log(cicloFijacion.join(" | "));`}
            language="javascript"
            title="sueno_y_consolidacion.js"
          />
          <MistakeCard
            title="Quedarte hasta las 03:00 leyendo la víspera pensando que esas tres horas extra de sueño robado ayudan"
            language="bash"
            wrongCode={`# Dormir 3 horas antes de examen complejo tras beber tres cafes`}
            errorText="Desploma recuperación de memoria de trabajo, atención selectiva y control de fallos tontos."
            fixedCode={`# Repaso activo breve de 20 min antes de dormir normal 7-8h -> examen fresco`}
            explanation="Estudiar 20 minutos clave y dormir 8 horas siempre vence a trasnochar aturdido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Prueba esta semana hacer un repaso ligero de 10 minutos de conceptos clave una hora antes de acostarte y dormir completo."
            ]}
            solutionCode={`// Notaras al despertar por la mañana cuanto mas claros aparecen los conceptos estudiados.`}
            language="javascript"
            solutionExplanation="Dormir forma parte activa del estudio, no es tiempo perdido."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-11" accentColor="rose" objective="Proteger descanso nocturno y movimiento diario como parte esencial del estudio." />

          {/* CAP 12 */}
          <h2 id="ia-como-tutor" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-rose-600 shrink-0" /> 12. Cómo usar IA como tutor socrático sin delegar el esfuerzo de pensar
          </h2>
          <p>
            <strong>Introducción:</strong> Usar modelos de IA para generar resúmenes que ni lees ni pruebas te atrofia el aprendizaje. En cambio, configurarla con una instrucción clara como <strong>tutor socrático</strong> —pidiéndole que NO te dé la solución directa sino preguntas graduadas, ejemplos alternativos y crítica a tu explicación Feynman— la convierte en un acelerador increíble.
          </p>
          <CodeBlock
            code={`// Prompt exacto para convertir IA en tutor socratico real
const promptTutor = \`Actua como tutor paciente. Estoy estudiando [TEMA].
1. No me des el resumen completo ni la solucion final de golpe.
2. Hazme 1 pregunta cada vez para comprobar que comprendo.
3. Cuando te envie mi explicacion con mis palabras, señala que parte es imprecisa o incompleta y dame una pista.\`;
console.log("Longitud prompt:", promptTutor.length);`}
            language="javascript"
            title="prompt_ia_tutor_socratico.js"
          />
          <MistakeCard
            title="Dar por cierta cualquier cifra, fecha o referencia bibliográfica generada por una IA sin verificar"
            language="bash"
            wrongCode={`# Copiar cita legal o estudio citado por un chat sin contrastarlo en fuente primaria`}
            errorText="Los modelos de lenguaje pueden inventar citas plausibles o confundir versiones de librerías."
            fixedCode={`# Usar IA para comprension, analogias y tests; contrastar siempre hechos, leyes y APIs en documentacion oficial`}
            explanation="Criterio propio verificador siempre por encima del asistente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Pega el prompt de tutor socrático en tu próximo repaso, escribe tu explicación Feynman y pídele que encuentre los dos puntos más débiles."
            ]}
            solutionCode={`// Obtener critica instantanea de tu explicacion ahorra dias manteniendo errores conceptuales ocultos.`}
            language="javascript"
            solutionExplanation="La IA brilla evaluando tus intentos propios, no haciendo el trabajo por ti."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-12" accentColor="rose" objective="Aprovechar herramientas de IA para autoevaluación y diálogo socrático verificable." />

          {/* CAP 13 */}
          <h2 id="lectura-activa-manuales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 13. Lectura activa de libros técnicos y manuales sin acumular resúmenes muertos
          </h2>
          <p>
            <strong>Introducción:</strong> Leer un libro técnico de la página 1 a la 400 como si fuera una novela policial suele acabar en abandono en la página 140. Inspeccionar primero el índice, formular tres preguntas que buscas responder y probar lo aprendido capítulo a capítulo cambia completamente el resultado.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Fase de Lectura</th>
                  <th className="p-3.5">Duración</th>
                  <th className="p-3.5">Qué Hacer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">1. Inspección previa</td><td className="p-3.5">5 min</td><td className="p-3.5">Leer índice, subtítulos y resumen final del capítulo</td></tr>
                <tr><td className="p-3.5 font-bold">2. Lectura enfocada</td><td className="p-3.5">20 min</td><td className="p-3.5">Responder las 2 preguntas que te planteaste al inicio</td></tr>
                <tr><td className="p-3.5 font-bold">3. Recuerdo y prueba</td><td className="p-3.5">10 min</td><td className="p-3.5">Cerrar libro y escribir 3 ideas + 1 prueba práctica</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Permiso consciente para abandonar libros que no aportan ahora
const reglaAbandonoLibro = "No tienes obligacion moral de terminar libros tecnicos malos o fuera de momento: salta a capitulos utiles o cierra sin culpa.";
console.log(reglaAbandonoLibro);`}
            language="javascript"
            title="permiso_lectura_selectiva.js"
          />
          <MistakeCard
            title="Tener miedo de saltarte capítulos introductorios obvios en manuales de referencia"
            language="bash"
            wrongCode={`# Leer 60 paginas basicas de instalacion cuando ya tienes el entorno listo`}
            errorText="Agota tu motivación inicial antes de llegar a la parte valiosa del libro."
            fixedCode={`# Usar libros tecnicos como caja de herramientas: ir directo al problema que resuelves hoy`}
            explanation="Leer por propósito específico retiene muchísimo más que leer por inercia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Antes de abrir tu próximo libro formativo, escribe en la primera página en blanco qué dos preguntas prácticas concretas esperas resolver con él."
            ]}
            solutionCode={`// Leer con dos preguntas abiertas convierte a tu atencion en un radar selectivo.`}
            language="javascript"
            solutionExplanation="Preguntar antes de leer multiplica comprensión."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-13" accentColor="rose" objective="Abordar textos densos mediante inspección previa y lectura orientada a preguntas." />

          {/* CAP 14 */}
          <h2 id="transferencia-a-proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-rose-600 shrink-0" /> 14. Transferencia de teoría a proyectos reales desde la semana uno
          </h2>
          <p>
            <strong>Introducción:</strong> El "purgatorio de tutoriales" consiste en encadenar seis cursos de iniciación sin crear nunca nada sin guía. La transferencia real solo ocurre cuando combinas <strong>aprendizaje justo a tiempo</strong> con mini-proyectos tuyos donde tienes que consultar errores reales por ti mismo.
          </p>
          <CodeBlock
            code={`// Escalera de 3 micro-proyectos frente a 10 cursos pasivos
const escaleraProyectos = [
  "Semana 1-2: Mini-proyecto guiado cambiando datos y añadiendo 1 funcion propia",
  "Semana 3: Proyecto diminuto desde cero de 1 tarde sin video tutorial al lado",
  "Semana 4: Enseñar o publicar lo construido con errores corregidos"
];
console.log(escaleraProyectos[1]);`}
            language="javascript"
            title="salir_purgatorio_tutoriales.js"
          />
          <MistakeCard
            title="Esperar a 'terminar todo el temario completo' antes de intentar aplicar una parte en un proyecto real"
            language="bash"
            wrongCode={`# "Cuando me acabe este libro de 700 paginas de ingles entonces empezare a hablar 10 minutos"`}
            errorText="La teoría sin aplicación práctica envejece y se olvida antes de llegar al final del libro."
            fixedCode={`# Aplicar desde la primera semana en dosis reales pequeñas ajustando sobre la marcha`}
            explanation="Hacer desata las preguntas exactas que vuelven significativa la teoría siguiente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Define hoy un entregable diminuto de fin de semana que demuestre en la práctica lo que estás estudiando esta semana."
            ]}
            solutionCode={`// Ejemplo: "En vez de ver 4 horas mas de SQL, monto 3 consultas sobre mi CSV de gastos personales del ultimo mes".`}
            language="javascript"
            solutionExplanation="Proyectos con datos propios fijan conceptos mucho mejor que ejemplos genéricos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Consolidación, IA y Proyectos"
            question="¿Cómo combinar sueño, inteligencia artificial y proyectos reales para aprender una habilidad nueva sin caer en el purgatorio de tutoriales?"
            options={[
              "Alternar estudio activo con sueño completo de 7–8 h, usar IA como tutor socrático que cuestiona tus explicaciones y construir mini-proyectos reales desde la primera semana",
              "Trasnochar copiando soluciones completas de IA sin probarlas por cuenta propia",
              "Leer cuatro manuales completos antes de intentar el primer ejercicio",
              "Evitar cualquier proyecto hasta memorizar el 100 % del vocabulario"
            ]}
            correctIndex={0}
            explanation="Exacto: sueño consolidante + tutoría socrática + transferencia temprana a proyectos."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-14" accentColor="rose" objective="Romper el consumo infinito construyendo mini-proyectos desde la semana uno." />

          {/* CAP 15 */}
          <h2 id="plan-30-dias-estudio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-rose-600 shrink-0" /> 15. Plan de estudio de 30 días para aprender una habilidad nueva desde cero
          </h2>
          <p>
            <strong>Introducción:</strong> Con 45 minutos al día bien diseñados durante 30 días (~22 horas totales de alta calidad) puedes cruzar el umbral más difícil de casi cualquier habilidad práctica nueva y seguir disfrutando tu vida diaria.
          </p>
          <CodeBlock
            code={`// Plan maestro de 30 dias (45 min diarios reales)
const plan30Dias = {
  semana1_mapaYChispazo: "Deconstruir habilidad en 4 chunks basicos + 2 sesiones Active Recall + diario de errores",
  semana2_practicaIntercalada: "Mezclar ejercicios basicos + 2 explicaciones Feynman escritas + repaso dia 3/7",
  semana3_proyectoReal: "Construir proyecto propio pequeño consultando manuales justo a tiempo",
  semana4_pulidoYEnseñar: "Corregir tus 5 fallos frecuentes + explicar lo aprendido a alguien o publicarlo"
};
console.log(plan30Dias.semana3_proyectoReal);`}
            language="javascript"
            title="plan_estudio_30_dias.js"
          />
          <MistakeCard
            title="Planear cuatro horas diarias de estudio durante un mes cuando trabajas jornada completa"
            language="bash"
            wrongCode={`# Horario irreal de 19:00 a 23:00 sin descansos -> abandono en el dia 4`}
            errorText="La culpa del calendario incumplible destruye el hábito mucho antes que la dificultad del tema."
            fixedCode={`# Meta diaria realista de 35-45 min limpios en franja fija + repaso ligero el fin de semana`}
            explanation="Treinta días de 40 minutos constantes producen un salto enorme."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige hoy la habilidad concreta para tus próximos 30 días, divídela en 4 chunks y bloquea tu franja diaria fija de 40 minutos."
            ]}
            solutionCode={`// Empezar hoy mismo con el chunk 1 y 10 minutos finales de hoja en blanco pone en marcha todo el sistema.`}
            language="javascript"
            solutionExplanation="La constancia con método científico multiplica cada hora invertida."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Sistema de Estudio de 30 Días"
            question="¿Qué convierte un plan de estudio de 30 días en un éxito real para alguien con trabajo o familia?"
            options={[
              "Fijar sesiones realistas de 35–45 minutos diarios enfocadas en recuperación activa, intercalado, diario de errores y un proyecto práctico en semanas 3–4",
              "Bloques de 4 horas nocturnas quitándole horas al sueño",
              "Pasar las 4 semanas solo viendo vídeos sin tomar apuntes ni probar nada",
              "Cambiar de curso cada 5 días si cuesta un tema"
            ]}
            correctIndex={0}
            explanation="Correcto: dosis sostenible + técnicas activas probadas + aplicación en proyecto propio."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-15" accentColor="rose" objective="Completar el diseño de un programa propio de 30 días basado en ciencia cognitiva." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-rose-600 shrink-0" /> 6 Herramientas y Calculadoras de Aprendizaje Eficaz
          </h2>
          <p className="text-slate-600 mb-8">
            Utilidades en JavaScript y JSON para generar calendarios de repetición espaciada, estructurar notas Cornell, auditar balance pasivo/activo y guiar sesiones Feynman con tutor IA.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora de calendario de repasos espaciados</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function generarCalendarioRepaso(fechaISO, intervalos = [1, 3, 7, 21, 60]) {
  const base = new Date(fechaISO);
  return intervalos.map(dias => {
    const f = new Date(base);
    f.setDate(f.getDate() + dias);
    return f.toISOString().slice(0, 10);
  });
}
console.log(generarCalendarioRepaso("2026-12-07"));`}
              language="javascript"
              title="proyecto_1_calendario_espaciado.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de Nota Cornell orientada a Active Recall</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "tema": "Indices compuestos en SQL",
  "preguntasClave_Izquierda": ["¿Por que importa el orden de columnas?", "¿Cuando perjudica un indice extra?"],
  "apuntesBreves_Derecha": ["Regla prefijo izquierdo (A,B)", "Ralentiza INSERT/UPDATE si sobran"],
  "resumen2Lineas_Abajo": "Crear indices solo sobre columnas filtradas frecuentemente respetando orden selectivo."
}`}
              language="json"
              title="proyecto_2_nota_cornell.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Auditor de sesión anti-ilusión de competencia (Pasivo vs Activo)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function auditarSesionEstudio(minVideoOLectura, minHojaBlancaYPractica) {
  const total = minVideoOLectura + minHojaBlancaYPractica;
  const pctActivo = Math.round((minHojaBlancaYPractica / Math.max(1, total)) * 100);
  return { porcentajeActivo: pctActivo + "%", apruebaUmbral50: pctActivo >= 50 };
}
console.log(auditarSesionEstudio(20, 35));`}
              language="javascript"
              title="proyecto_3_auditor_estudio_activo.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Ficha JSON de Diario de Errores (Error Log)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "fecha": "2026-12-07",
  "concepto": "Promesas async/await en bucles",
  "falloCometido": "Use forEach con async esperando que esperara cada iteracion",
  "causaReal": "Array.forEach no espera promesas devueltas",
  "reglaFija": "Usar for..of secuencial o Promise.all en paralelo"
}`}
              language="json"
              title="proyecto_4_diario_errores.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Generador de sesiones intercaladas en 3 bloques</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function crearSesionIntercalada(subtemaA, subtemaB, subtemaC) {
  return [
    \`Bloque 1 (15m): practicar [\${subtemaA}] sin apuntes\`,
    \`Bloque 2 (15m): practicar [\${subtemaB}] mezclando 1 caso de A\`,
    \`Bloque 3 (15m): practicar [\${subtemaC}] + repasar Error Log\`
  ];
}
console.log(crearSesionIntercalada("Vocabulario", "Preteritos", "Audio real"));`}
              language="javascript"
              title="proyecto_5_sesion_intercalada.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Evaluador semanal de transferencia a proyecto propio</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function evaluarTransferencia(horasTeoria, horasProyectoPropio, explicoEnFeynman) {
  const superaTutoriales = horasProyectoPropio >= horasTeoria && explicoEnFeynman;
  return superaTutoriales
    ? "Aprendizaje real con transferencia solida"
    : "Salir de tutoriales: construir micro-proyecto propio hoy";
}
console.log(evaluarTransferencia(3, 5, true));`}
              language="javascript"
              title="proyecto_6_evaluador_transferencia.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> Glosario de Aprendizaje Eficaz (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-rose-600 shrink-0" /> Preguntas Frecuentes sobre Memoria y Estudio
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-rose-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes científicas y cursos recomendados</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.learningscientists.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">The Learning Scientists — Seis estrategias de aprendizaje respaldadas por evidencia <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://barbaraoakley.com/books/a-mind-for-numbers/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Barbara Oakley — Modos enfocado/difuso y chunking <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://journals.sagepub.com/doi/10.1177/1529100612453266" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Dunlosky et al. — Improving Students&apos; Learning With Effective Learning Techniques <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Lleva estas técnicas a lectura y programación:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/lectura-veloz-retencion" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-rose-600 hover:bg-rose-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Lectura y Retención
                </Link>
                <Link href="/guias/aprender-a-programar" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-rose-700 bg-rose-100 hover:bg-rose-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Aprender a Programar
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-04-19" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="aprender-a-aprender" category="crecimiento" />
      </main>
    </div>
  );
}
