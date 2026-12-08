import Link from 'next/link';
import Image from 'next/image';
import {
  Lightbulb, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Brain, Target, Activity, Compass
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ProtocolCard from '@/components/guias/ProtocolCard';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Active Recall &amp; Feynman • 6 Plantillas</span>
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
              <div className="text-slate-400">Cuaderno Práctico</div>
              <div className="font-black text-white text-base">6 Modelos + Plan</div>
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
            <a href="#proyectos" className="text-rose-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Plantillas y Modelos</a>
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
            Subrayar un manual con tres colores y releer los mismos capítulos la tarde antes del examen resulta cómodo y genera sensación inmediata de avance, pero la revisión clásica de John Dunlosky y colegas sobre diez técnicas de estudio situó tanto el subrayado como la relectura pasiva entre los métodos de menor rendimiento empírico. El motivo es simple: cuando tus ojos reconocen una frase que ya leyeron ayer, el cerebro confunde <strong>familiaridad visual</strong> con <strong>dominio real</strong>. Reconocer un concepto frente a la página abierta es barato desde el punto de vista cognitivo; evocarlo desde cero o aplicarlo ante un problema nuevo exige un circuito neuronal mucho más exigente.
          </p>
          <p>
            Esta brecha se vuelve dolorosamente obvia al cerrar el cuaderno o pausar el curso en vídeo: de repente aparece el bloqueo frente a la hoja en blanco. Para vacunar tu estudio contra la ilusión de competencia basta aplicar una regla práctica constante: <strong>si no puedes explicarlo ni reconstruir sus piezas clave mirando una hoja vacía, todavía no lo dominas</strong>. Sustituir la mitad del tiempo de consumo pasivo por pruebas breves con el libro cerrado reduce la comodidad inicial, pero multiplica lo que realmente recuerdas una semana y un mes después.
          </p>
          <ScenarioCompareCard
            title="Comparativa empírica de hábitos de estudio (Dunlosky et al.)"
            subtitle="Misma inversión semanal de 4 horas aplicada con tres estrategias distintas sobre una materia nueva."
            accentColor="rose"
            scenarios={[
              {
                label: "Relectura + subrayado",
                badge: "Baja eficacia",
                tone: "rose",
                metrics: [
                  { label: "Sensación durante estudio", value: "Alta fluidez" },
                  { label: "Retención a 14 días", value: "Baja (~20–30 %)" },
                  { label: "Transferencia práctica", value: "Muy limitada" }
                ],
                summary: "Crea familiaridad superficial con las palabras del texto, pero deja al estudiante en blanco cuando cambia el formato de la pregunta."
              },
              {
                label: "Maratón de vídeos",
                badge: "Ilusión pasiva",
                tone: "amber",
                metrics: [
                  { label: "Sensación durante estudio", value: "«Todo claro»" },
                  { label: "Retención a 14 días", value: "Baja (~15–25 %)" },
                  { label: "Transferencia práctica", value: "Casi nula" }
                ],
                summary: "Seguir la lógica bien hilada de un instructor se confunde con ser capaz de producir ese mismo razonamiento sin red."
              },
              {
                label: "Recuerdo activo + espaciado",
                badge: "Alta eficacia",
                tone: "emerald",
                metrics: [
                  { label: "Sensación durante estudio", value: "Esfuerzo moderado" },
                  { label: "Retención a 14 días", value: "Alta (~70–85 %)" },
                  { label: "Transferencia práctica", value: "Sólida y estable" }
                ],
                summary: "Obliga a extraer ideas sin apuntes y repartir repasos en varios días, revelando lagunas a tiempo para corregirlas."
              }
            ]}
            takeaway="La fluidez cómoda mientras estudias suele ser un mal indicador de aprendizaje duradero; la prueba a libro cerrado es el único termómetro fiable."
          />
          <MythVsEvidenceCard
            title="Ver diez horas seguidas de tutoriales sin pausar nunca a practicar"
            myth="Encadenar doce capítulos de un curso en vídeo en modo maratón sintiendo que cada explicación tiene sentido y que avanzas rapidísimo."
            consequence="Al abrir un documento o proyecto vacío descubres que no sabes por dónde empezar ni recuerdas el orden real de los pasos."
            evidence="Aplicar la regla 1:2 → por cada 10 minutos de explicación o lectura, dedicar 20 minutos a replicar, responder preguntas o resolver un caso pequeño sin mirar la pantalla."
            explanation="El cerebro solo fortalece las rutas neuronales que intenta reconstruir activamente por cuenta propia, no las que observa pasar en una pantalla."
            source="Dunlosky et al. (2013), Psychological Science in the Public Interest."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Toma el último tema técnico, capítulo o vídeo formativo que subrayaste o viste esta semana, cierra por completo el material y escribe de memoria en una hoja cinco ideas centrales y un ejemplo propio.",
              "Vuelve a abrir la fuente y rodea en otro color exactamente qué omitiste o confundiste."
            ]}
            solutionText={`Ejemplo de diagnóstico rápido tras cerrar el material:\n• Ideas recordadas con claridad: 3 de 5 (ya consolidándose).\n• Huecos detectados en rojo: el criterio exacto para elegir cuándo aplicar el método B frente al A.\n• Acción inmediata: redactar 2 preguntas sobre ese hueco concreto en lugar de releer las 3 ideas que ya sabías.`}
            solutionExplanation="Descubrir qué olvidaste mientras todavía estás estudiando te permite enfocar el repaso justo donde aporta valor real."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-01" accentColor="rose" objective="Detectar la ilusión de competencia reemplazando lectura pasiva por prueba activa." />

          {/* CAP 02 */}
          <h2 id="recuperacion-activa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-rose-600 shrink-0" /> 2. Recuperación activa (Active Recall): el ejercicio central de la memoria
          </h2>
          <p>
            Si el aprendizaje fuera entrenamiento físico, leer los apuntes sería mirar cómo otra persona levanta pesas y la <strong>recuperación activa</strong> sería levantarlas tú mismo. Cada vez que cierras el manual e intentas rescatar un dato, una fórmula o una explicación desde tu memoria, sometes al cerebro a una <strong>dificultad deseable</strong> que le envía una señal biológica inequívoca: esta información es relevante y merece reforzarse. Lo más llamativo de la investigación sobre el <em>efecto generación</em> es que incluso intentar responder una pregunta difícil y equivocarte antes de comprobar la respuesta produce una retención posterior superior a leer la solución directamente.
          </p>
          <p>
            Para que una sesión de estudio produzca resultados medibles, conviene vigilar una proporción sencilla: el tiempo dedicado a probar, escribir de memoria o resolver problemas debe ser igual o superior (≥ 50 %) al tiempo invertido en leer o ver explicaciones. No necesitas aplicaciones sofisticadas para lograrlo; una hoja en blanco (técnica de volcado o <em>blurting</em>), un margen doblado con preguntas o cinco ejercicios cronometrados sin apuntes convierten cualquier tarde ordinaria de estudio en una sesión de alto rendimiento cognitivo.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Método de Recuperación</th>
                  <th className="p-3.5">Cómo Se Aplica</th>
                  <th className="p-3.5">Esfuerzo vs. Retención</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Hoja en Blanco (Blurting)</td><td className="p-3.5">Volcar todo lo recordado de un capítulo sin mirar y completar después en otro color los huecos omitidos</td><td className="p-3.5">Medio / Muy alta</td></tr>
                <tr><td className="p-3.5 font-bold">Preguntas en Margen</td><td className="p-3.5">Tapar la columna de apuntes y responder en voz alta preguntas redactadas en sesiones previas</td><td className="p-3.5">Bajo–Medio / Alta</td></tr>
                <tr><td className="p-3.5 font-bold">Mini-Tests Cronometrados</td><td className="p-3.5">Resolver 5 problemas cortos mezclados sin consultar fórmulas, guías ni solucionario</td><td className="p-3.5">Alto / Máxima transferencia</td></tr>
              </tbody>
            </table>
          </div>
          <RoutineTimerCard
            title="Sesión guiada de Recuperación Activa (45 minutos)"
            subtitle="Equilibra entrada de información (≤ 45 %) con extracción cerrada y corrección precisa (≥ 55 %)."
            accentColor="rose"
            items={[
              {
                name: "Lectura enfocada y 3 preguntas clave",
                durationSeconds: 1200,
                cue: "Lee la sección sin subrayar frases largas; anota 3 preguntas que el texto responde."
              },
              {
                name: "Volcado en hoja en blanco (Blurting)",
                durationSeconds: 900,
                cue: "Cierra libro y pestañas. Responde las 3 preguntas y dibuja el esquema desde memoria."
              },
              {
                name: "Contraste y corrección en otro color",
                durationSeconds: 360,
                cue: "Abre la fuente y añade en bolígrafo distinto solo lo que faltó o expresaste con imprecisión."
              },
              {
                name: "Síntesis oral de cierre",
                durationSeconds: 240,
                cue: "Explica en voz alta los 2 puntos que más te costaron antes de cerrar la sesión."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Mirar la solución después de pensar solo quince segundos"
            myth="Leer una pregunta exigente, notar una leve incomodidad al no recordar el dato exacto y girar la página en 15 segundos para ver la respuesta."
            consequence="Interrumpes la búsqueda neuronal antes de activar el efecto de recuperación, convirtiendo el ejercicio en otra lectura pasiva."
            evidence="Sostener el esfuerzo durante 60–90 segundos escribiendo tu mejor hipótesis o paso intermedio —aunque dudes— antes de abrir el solucionario."
            explanation="El intento honesto previo activa la red de conceptos relacionados y prepara a la memoria para fijar con mucha más fuerza la corrección posterior."
            source="Roediger & Karpicke (2006), Efecto de prueba (Testing Effect)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Antes de avanzar al capítulo 3, aparta la vista de la pantalla durante 45 segundos y di en voz alta los tres métodos de la tabla y por qué equivocarse al intentar responder ayuda a recordar."
            ]}
            solutionText={`Comprobación rápida de 30 segundos:\n1. Tres métodos: hoja en blanco (blurting), preguntas en margen tapando apuntes y mini-tests cronometrados.\n2. Por qué sirve fallar intentando: el esfuerzo previo (efecto generación) activa las asociaciones mentales correctas y hace mucho más memorable la respuesta cuando la compruebas.`}
            solutionExplanation="Hacer pausas de recuerdo inmediato al cerrar cada sección corta multiplica la comprensión en lectura digital."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-02" accentColor="rose" objective="Convertir cada sesión de estudio en extracción activa desde memoria cerrada." />

          {/* CAP 03 */}
          <h2 id="repeticion-espaciada" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600 shrink-0" /> 3. Curva del olvido y repetición espaciada sin obsesión de tarjetas
          </h2>
          <p>
            Desde los experimentos pioneros de Hermann Ebbinghaus sabemos que el olvido no avanza de manera lineal: perdemos la mayor parte de un contenido nuevo durante las primeras 24 a 72 horas si jamás volvemos a evocarlo. Estudiar cuatro horas seguidas un domingo se siente heroico, pero produce una huella frágil que se desmorona al cabo de dos semanas. Distribuir exactamente esas mismas horas en bloques breves repartidos en <strong>días +1, +3, +7 y +21</strong> obliga al cerebro a reconstruir el recuerdo justo cuando empieza a desvanecerse, elevando la curva de retención de forma acumulativa.
          </p>
          <p>
            Un error muy frecuente consiste en creer que la repetición espaciada exige vivir esclavizado a miles de tarjetas digitales en Anki. Las flashcards son extraordinarias para piezas discretas y exactas —vocabulario de un idioma, anatomía, fechas legales o atajos concretos—, pero resultan torpes para comprender sistemas amplios, historia o programación. Para habilidades conceptuales funciona mucho mejor agendar cuatro bloques cortos de 10 minutos en tu calendario habitual donde resuelves un caso nuevo o re-explicas la idea central sin mirar notas.
          </p>
          <ProtocolCard
            title="Protocolo de repetición espaciada en 5 hitos (sin app obligatoria)"
            subtitle="Cómo fijar un tema exigente en memoria de largo plazo usando solo tu calendario y 10 minutos por repaso."
            duration="10–15 min/repaso"
            intensity="Retención larga"
            accentColor="rose"
            steps={[
              {
                label: "Día 0 — Primera comprensión y 3 preguntas",
                detail: "Estudia el bloque nuevo, cierra el texto y deja escritas tres preguntas clave o un mini-ejercicio representativo.",
                cue: "No guardes resúmenes largos; guarda disparadores de recuerdo."
              },
              {
                label: "Día +1 — Primer rescate rápido (24 horas después)",
                detail: "Responde tus tres preguntas sin mirar apuntes. Es el momento donde la curva del olvido cae más deprisa.",
                cue: "Si fallas una pregunta, léela de nuevo y vuelve a probarla al final del día."
              },
              {
                label: "Día +3 — Consolidación con ejemplo nuevo",
                detail: "Explica el concepto con un ejemplo distinto al del libro para evitar memorizar solo frases literales.",
                cue: "Cambiar el contexto refuerza la comprensión real."
              },
              {
                label: "Día +7 — Prueba integrada con otro tema",
                detail: "Resuelve un ejercicio breve que combine este concepto con algo aprendido semanas atrás.",
                cue: "Si respondes fluido aquí, la huella ya es estable."
              },
              {
                label: "Día +21 y +60 — Mantenimiento ligero",
                detail: "Verifica en cinco minutos si las piezas esenciales siguen intactas y corrige cualquier detalle oxidado.",
                cue: "Solo repasa a fondo lo que realmente dudaste."
              }
            ]}
            note="Reserva Anki o tarjetas digitales para datos puntuales (≤ 15–20 tarjetas nuevas al día) y usa tu calendario para habilidades amplias."
          />
          <ScenarioCompareCard
            title="Estudio masivo en un día vs. práctica distribuida (mismas 2 horas totales)"
            subtitle="Comparación de retención y fatiga invirtiendo exactamente 120 minutos en un tema nuevo."
            accentColor="rose"
            scenarios={[
              {
                label: "Atracón concentrado (1 bloque)",
                badge: "Olvido acelerado",
                tone: "rose",
                metrics: [
                  { label: "Tiempo total", value: "120 min (domingo)" },
                  { label: "Recuerdo a 30 días", value: "Bajo (~20 %)" },
                  { label: "Fatiga en última hora", value: "Alta saturación" }
                ],
                summary: "Sirve como parche de emergencia para salir del paso mañana, pero apenas construye memoria utilizable el mes siguiente."
              },
              {
                label: "Espaciado en 4 sesiones",
                badge: "Memoria estable",
                tone: "emerald",
                metrics: [
                  { label: "Tiempo total", value: "4 × 30 min (días 0, 1, 4, 10)" },
                  { label: "Recuerdo a 30 días", value: "Alto (~75 %)" },
                  { label: "Fatiga por sesión", value: "Baja y sostenible" }
                ],
                summary: "Cada intervalo obliga a recuperar desde cero, consolidando el conocimiento entre noches de sueño reparador."
              }
            ]}
            takeaway="No necesitas estudiar más horas totales para recordar el triple: necesitas separar las sesiones en el calendario."
          />
          <MythVsEvidenceCard
            title="Crear 500 tarjetas monstruosas con párrafos copiados de internet"
            myth="Copiar listas de doce viñetas completas en el reverso de cientos de tarjetas digitales durante una semana de entusiasmo inicial."
            consequence="Al tercer día se acumulan 300 repasos pendientes, cada tarjeta agota tu paciencia y terminas abandonando la herramienta por saturación."
            evidence="Regla atómica → 1 pregunta breve y precisa por tarjeta → 1 respuesta corta verificable; tope máximo de 15–20 tarjetas nuevas al día solo sobre datos clave."
            explanation="Un mazo pequeño, preciso y sostenible durante meses supera siempre a una base gigante abandonada a la segunda semana."
            source="Principios de formulación de conocimiento (Piotr Wozniak / SuperMemo)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Toma un concepto importante que hayas aprendido hoy y programa en tu calendario normal dos recordatorios de 10 minutos: uno para dentro de 3 días y otro para dentro de 7 días con el título exacto del tema."
            ]}
            solutionText={`Ejemplo de agenda sencilla:\n• Jueves 08:30 (10 min): «Recuerdo activo sin apuntes — Tema X (Día +3)».\n• Lunes 08:30 (10 min): «Aplicar Tema X en un caso práctico nuevo (Día +7)».\nUsar tu calendario habitual evita depender de nuevas aplicaciones y garantiza que el repaso ocurra de verdad.`}
            solutionExplanation="El espaciado planificado vence sistemáticamente al atracón nocturno de última hora."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-03" accentColor="rose" objective="Planificar repasos breves en intervalos crecientes antes de que opere el olvido." />

          {/* CAP 04 */}
          <h2 id="tecnica-feynman" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-rose-600 shrink-0" /> 4. La técnica Feynman: explicar simple para detectar tus lagunas reales
          </h2>
          <p>
            El físico premio Nobel Richard Feynman distinguía tajantemente entre conocer el nombre de algo y entender cómo funciona de verdad. Muchos estudiantes memorizan palabras sofisticadas —polimorfismo, elasticidad cruzada, homeostasis, asimetría de información— y creen dominar el fenómeno mientras las repiten en el orden correcto. Sin embargo, en el instante en que intentan explicarlo con lenguaje cotidiano a una persona curiosa de doce años, sin refugiarse en tecnicismos, las grietas conceptuales quedan al descubierto de inmediato.
          </p>
          <p>
            Ese tropiezo exacto no es un fracaso: es el dato más valioso de tu sesión. Allí donde tu explicación se vuelve confusa, circular o llena de palabras prestadas del manual, acabas de localizar el punto preciso al que debes regresar en el libro. Una vez corregida esa pieza y respaldada por una analogía concreta de la vida diaria, la explicación final resulta breve, transparente y prácticamente imposible de olvidar.
          </p>
          <ProtocolCard
            title="Técnica Feynman paso a paso (en una sola hoja)"
            subtitle="Método directo para exponer lagunas ocultas y transformar teoría densa en comprensión propia."
            duration="15–20 min"
            intensity="Comprensión profunda"
            accentColor="rose"
            steps={[
              {
                label: "1. Escribe el título del concepto arriba en una hoja vacía",
                detail: "Anota solo el nombre del tema y cierra libros, pestañas y resúmenes previos.",
                cue: "Empieza desde cero para evitar copiar estructuras del autor."
              },
              {
                label: "2. Explícalo con palabras llanas y una analogía cotidiana",
                detail: "Redacta o narra en voz alta cómo funciona el mecanismo como si se lo enseñaras a un principiante inteligente.",
                cue: "Prohibido usar términos técnicos sin definirlos antes con un ejemplo."
              },
              {
                label: "3. Marca los bloqueos y vuelve a la fuente",
                detail: "Subraya el punto exacto donde dudaste, diste rodeos o usaste jerga vacía; consulta únicamente ese tramo en el manual.",
                cue: "No relees todo el capítulo: reparas solo las piezas rotas."
              },
              {
                label: "4. Simplifica hasta poder explicarlo en 60 segundos",
                detail: "Reescribe la versión definitiva en 5–7 líneas limpias y verifica que cada frase conecte causa con efecto.",
                cue: "Si la explicación cabe clara en un minuto, el modelo mental ya es tuyo."
              }
            ]}
          />
          <DialogueCompareCard
            title="Definición copiada con jerga vs. explicación Feynman clara"
            context="Ejemplo real al estudiar qué es un índice en bases de datos SQL."
            beforeLabel="Definición memorizada sin digestión"
            beforeText={`«Un índice es una estructura de datos auxiliar, habitualmente un árbol B equilibrado, que optimiza la complejidad algorítmica de las operaciones de consulta sobre tuplas persistidas a costa de sobrecarga en escritura.»`}
            afterLabel="Explicación Feynman con analogía real"
            afterText={`«Un índice funciona como el índice alfabético al final de un libro de 600 páginas. Sin índice, para encontrar todos los clientes llamados "Gómez" el ordenador revisa fila por fila desde la primera hasta la última. Con índice, salta directo a la página exacta en milisegundos. ¿El coste? Cada vez que añades o editas un cliente nuevo también hay que actualizar el índice, por eso no conviene crear índices para todo.»`}
            whyItWorks="La segunda versión demuestra comprensión real del mecanismo, de su beneficio (búsqueda rápida) y de su coste (escrituras más lentas), sin depender de palabras aprendidas de memoria."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Copiar definiciones elegantes de enciclopedias creyendo que ya las entiendes"
            myth="Pegar definiciones académicas impecables de tres líneas en tus apuntes digitales sin haberlas traducido nunca a un caso concreto."
            consequence="Disfrazas lagunas conceptuales profundas bajo vocabulario prestado que no sabrás aplicar en un problema real."
            evidence="Obligarte siempre a responder por escrito: «¿Cómo se ve esto en un caso real de mi casa, trabajo o proyecto y qué ocurre si falla?»"
            explanation="Traducir una abstracción a un ejemplo propio obliga a tu cerebro a construir relaciones causales genuinas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Elige un concepto complejo de tu profesión o estudios actuales y escribe en máximo cinco líneas una explicación clara sin jerga innecesaria acompañada de una analogía cotidiana."
            ]}
            solutionText={`Modelo guía (ejemplo sobre inflación):\n«La inflación ocurre cuando hay más dinero circulando que bienes disponibles para comprar, así que cada billete compra un poco menos que el año pasado. Es como si en una subasta con diez sillas se duplicara de golpe el efectivo en los bolsillos de los asistentes: las sillas siguen siendo diez, pero el precio de cada una sube.»`}
            solutionExplanation="Cuando encuentras una analogía honesta y precisa —conociendo también sus límites— nunca vuelves a olvidar el mecanismo central."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-04" accentColor="rose" objective="Detectar puntos ciegos traduciendo ideas complejas a lenguaje llano." />

          {/* CAP 05 */}
          <h2 id="enfocado-vs-difuso" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-rose-600 shrink-0" /> 5. Modo enfocado frente a modo difuso para resolver problemas atascados
          </h2>
          <p>
            Barbara Oakley popularizó en la enseñanza moderna dos modos complementarios de funcionamiento cerebral: el <strong>modo enfocado</strong> y el <strong>modo difuso</strong>. En el modo enfocado concentras tu atención como un foco estrecho para ejecutar pasos conocidos, seguir demostraciones matemáticas o analizar un error concreto. Es imprescindible para avanzar, pero tiene un punto ciego conocido como <em>efecto Einstellung</em>: cuando te atascas en un enfoque equivocado, seguir empujando con más fuerza te encierra todavía más en ese mismo callejón sin salida.
          </p>
          <p>
            El modo difuso aparece cuando sueltas deliberadamente la concentración intensa —al caminar, ducharte, fregar platos o mirar por la ventana— y las redes neuronales de reposo conectan ideas distantes en segundo plano. Existe una condición esencial: el modo difuso solo resuelve problemas que primero cargaste en serio durante 25 a 45 minutos en modo enfocado, y requiere pausas genuinas sin pantallas. Cambiar del libro a redes sociales o noticias no activa el modo difuso porque tu atención sigue secuestrada por estímulos reactivos continuos.
          </p>
          <ProtocolCard
            title="Protocolo de alternancia para salir de bloqueos difíciles"
            subtitle="Cómo usar el efecto de incubación a tu favor en lugar de quemarte mirando la misma línea durante horas."
            duration="40 min totales"
            intensity="Resolución creativa"
            accentColor="rose"
            steps={[
              {
                label: "Cargar el problema en modo enfocado (25–30 min)",
                detail: "Trabaja sin distracciones identificando datos, restricciones y al menos dos intentos concretos de solución.",
                cue: "Si no has luchado con el problema primero, el descanso no tiene material que procesar."
              },
              {
                label: "Cortar a los 25–30 min de bloqueo circular",
                detail: "En cuanto notes que repites el mismo razonamiento en bucle, cierra el cuaderno o apártate del teclado.",
                cue: "Anota en una línea exactamente dónde te quedaste trabado."
              },
              {
                label: "Pausa analógica de 10–15 min sin teléfono",
                detail: "Sal a caminar, bebe agua, ordena la mesa o haz estiramientos suaves sin podcasts densos ni redes sociales.",
                cue: "Deja espacio mental silencioso para que emerjan asociaciones laterales."
              },
              {
                label: "Regreso breve para capturar una perspectiva nueva",
                detail: "Al volver a la silla, prueba el primer ángulo distinto que apareció antes de releer tu intento atascado anterior.",
                cue: "Muchos bloqueos lógicos ceden en los primeros 3 minutos tras cambiar de estado."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Golpearte la cabeza contra el mismo error durante tres horas seguidas"
            myth="Permanecer clavado frente a la misma ecuación, traducción o fallo técnico durante dos o tres horas con visión de túnel para demostrar fuerza de voluntad."
            consequence="El modo enfocado se aferra al mismo supuesto erróneo mientras la fatiga mental multiplica los descuidos."
            evidence="Cargar intensamente el problema durante 25–35 minutos y activar después una pausa real de 10–15 minutos caminando sin pantallas."
            explanation="El cerebro necesita alternar concentración estrecha e incubación abierta; descansar estratégicamente ahorra horas de frustración estéril."
            source="Barbara Oakley, A Mind for Numbers; investigación sobre incubación cognitiva."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "La próxima vez que lleves 25 minutos bloqueado en un ejercicio o problema laboral, levántate obligatoriamente durante 10 minutos a caminar o hacer una tarea manual simple dejando el móvil en otra habitación."
            ]}
            solutionText={`Regla práctica de bolsillo:\n• Minutos 0–25: foco total anotando qué probaste y qué falló.\n• Minutos 25–35: pausa analógica real sin pantallas ni chats.\n• Minuto 36: volver con papel limpio y replantear el supuesto inicial desde cero.`}
            solutionExplanation="Respetar los cambios de modo transforma bloqueos largos en avances rápidos y sostenibles."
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
            La estructura clásica de casi todos los libros de texto consiste en explicar una técnica y proponer veinte ejercicios idénticos seguidos (práctica en bloque: A-A-A-A). Ese diseño hace que los ejercicios cinco al veinte salgan casi en piloto automático porque ya sabes de antemano qué fórmula toca aplicar. El problema aparece en exámenes reales, entrevistas o trabajo diario: nadie te pone un cartel arriba indicando qué herramienta requiere el problema que tienes delante.
          </p>
          <p>
            La <strong>práctica intercalada</strong> consiste en mezclar dos o tres categorías relacionadas dentro de la misma sesión (A-B-C-B-A-C) una vez comprendidas las bases mínimas de cada una. Al inicio se siente ligeramente más lenta y exigente, porque obliga a tu cerebro a detenerse unos segundos para diagnosticar <em>qué tipo de problema es este</em> antes de ejecutar. Precisamente ese paso de discriminación es lo que dispara la transferencia real semanas después en matemáticas, idiomas, música, deporte y programación.
          </p>
          <ScenarioCompareCard
            title="Práctica en bloque (A-A-A-A) vs. Práctica intercalada (A-B-C-B)"
            subtitle="Ejemplo en una sesión de 45 minutos practicando idiomas, finanzas o resolución de problemas."
            accentColor="rose"
            scenarios={[
              {
                label: "Bloque repetitivo (A-A-A-A)",
                badge: "Piloto automático",
                tone: "amber",
                metrics: [
                  { label: "Aciertos hoy", value: "Muy altos (engañan)" },
                  { label: "Diagnóstico de método", value: "No se entrena" },
                  { label: "Aciertos en examen mixto", value: "Caída brusca" }
                ],
                summary: "Útil únicamente en los primeros 10–15 minutos para entender la mecánica básica de una herramienta nueva."
              },
              {
                label: "Sesión intercalada (A-B-C-B)",
                badge: "Criterio real",
                tone: "emerald",
                metrics: [
                  { label: "Aciertos hoy", value: "Moderados (dificultad sana)" },
                  { label: "Diagnóstico de método", value: "Entrenado en cada paso" },
                  { label: "Aciertos en examen mixto", value: "Netamente superiores" }
                ],
                summary: "Mezcla 3 bloques de 15 min relacionados (por ejemplo: escucha real, redacción con 2 tiempos verbales y errores de la semana pasada)."
              }
            ]}
            takeaway="Entender cómo funciona una fórmula es solo la primera mitad; saber elegirla entre varias alternativas es lo que define el dominio."
          />
          <MythVsEvidenceCard
            title="Saltar entre diez temas sin relación cada tres minutos llamándolo intercalado"
            myth="Hacer 5 minutos de física, 4 minutos de cocina, 5 minutos de inglés y 4 minutos de historia creyendo que estás aplicando intercalado."
            consequence="Eso es multitarea dispersa con coste de cambio constante, no práctica intercalada; impide alcanzar profundidad en ninguna disciplina."
            evidence="Intercalar 2 o 3 subtemas relacionados dentro de la MISMA materia (por ejemplo, distintos tipos de consultas o tiempos verbales) tras dominar lo mínimo de cada pieza."
            explanation="El valor del intercalado nace de comparar y distinguir estrategias parecidas que compiten entre sí, no de fragmentar tu atención."
            source="Rohrer, Dedrick & Stershic (2015), Journal of Educational Psychology."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Diseña tu próxima sesión práctica de 45 minutos mezclando al menos dos categorías distintas de problemas de tu materia en lugar de repetir veinte veces el mismo patrón."
            ]}
            solutionText={`Ejemplo aplicable a idiomas (45 min):\n• 15 min: escuchar un audio real breve y resumir qué entendiste.\n• 15 min: escribir 8 frases alternando pasado simple y pasado continuo.\n• 15 min: corregir 5 fallos anotados la semana anterior sin mirar la respuesta.\nEsa leve fricción al cambiar de tarea es señal directa de aprendizaje sólido.`}
            solutionExplanation="Practicar la elección del método correcto evita bloqueos cuando los problemas llegan sin etiqueta."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-06" accentColor="rose" objective="Mezclar tipos de problemas relacionados entrenando selección de estrategia." />

          {/* CAP 07 */}
          <h2 id="codificacion-dual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 7. Codificación dual: combinar palabras propias y diagramas sencillos
          </h2>
          <p>
            Según la teoría de la <strong>codificación dual</strong> propuesta por Allan Paivio, el cerebro procesa y almacena la información por dos canales complementarios: el canal verbal (palabras, definiciones, frases) y el canal visuoespacial (formas, posiciones, flechas, relaciones espaciales). Cuando estudias un concepto complejo únicamente leyendo texto lineal, utilizas una sola vía de acceso; cuando traduces esa misma idea a un boceto sencillo de cajas, líneas temporales o flechas de causa y efecto junto a tus propias palabras, creas dos caminos independientes para recuperarla meses después.
          </p>
          <p>
            No hace falta saber dibujar ni usar herramientas de diseño gráfico. De hecho, descargar una infografía preciosa hecha por otra persona retiene muy poco comparada con un garabato feo hecho por ti a bolígrafo en tres minutos. El aprendizaje no está en la estética del dibujo final, sino en las decisiones mentales que tomas mientras dibujas: decidir qué elemento va primero, qué caja depende de cuál y dónde falta una conexión lógica que creías haber entendido.
          </p>
          <ProtocolCard
            title="Protocolo de codificación dual en 5 minutos de papel"
            subtitle="Convierte cualquier párrafo denso en un esquema visual recordable sin perder tiempo decorando."
            duration="5 min"
            intensity="Doble huella mental"
            accentColor="rose"
            steps={[
              {
                label: "1. Extrae los 3 a 5 elementos protagonistas",
                detail: "Identifica las piezas nucleares del tema (actores, fases, variables o pasos) dejando fuera anécdotas secundarias.",
                cue: "Si tu esquema tiene 20 cajas, todavía no has sintetizado."
              },
              {
                label: "2. Conecta las cajas con flechas etiquetadas",
                detail: "Indica explícitamente qué relación existe en cada flecha: «causa», «filtra», «depende de» o «transforma en».",
                cue: "Las flechas sin verbo suelen ocultar relaciones poco claras."
              },
              {
                label: "3. Explica el diagrama en voz alta sin mirar el libro",
                detail: "Recorre tu propio dibujo con el dedo narrando el proceso completo con lenguaje llano.",
                cue: "Donde te detengas sin saber qué decir, ajusta el esquema."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Perder una hora eligiendo colores y tipografías para un mapa mental"
            myth="Pasar toda la tarde diseñando un mapa conceptual simétrico con cinco paletas y sombras en una app gráfica sin haber puesto a prueba si entiendes el mecanismo."
            consequence="Sustituyes el trabajo cognitivo profundo por diseño gráfico decorativo y llegas agotado sin haber practicado recuperación."
            evidence="Hacer bocetos rápidos y feos en 3 minutos a bolígrafo sobre papel limpio y luego intentar redibujarlos de memoria al día siguiente."
            explanation="Un esquema tosco que construiste entendiendo cada flecha vale diez veces más que una lámina bonita copiada sin pensar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Toma un folio en blanco y dibuja a mano alzada en dos minutos cómo interactúan las piezas principales de tu tema o proyecto actual usando máximo cinco cajas y flechas con verbo."
            ]}
            solutionText={`Prueba de claridad del boceto:\n• Si pudiste colocar las 4–5 cajas y explicar qué ocurre en cada flecha sin abrir el manual, tu comprensión estructural es sólida.\n• Si dudaste sobre hacia dónde apunta una flecha o qué dispara un paso, acabas de descubrir exactamente qué sección revisar hoy.`}
            solutionExplanation="El papel revela en segundos contradicciones ocultas que pasan inadvertidas leyendo texto corrido."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-07" accentColor="rose" objective="Crear esquemas propios combinando texto breve y relaciones visuales." />

          {/* CAP 08 */}
          <h2 id="notas-utiles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 8. Toma de notas útiles (Cornell y notas atómicas sin coleccionismo digital)
          </h2>
          <p>
            Transcribir palabra por palabra lo que dice un profesor o copiar párrafos enteros de internet en una carpeta digital convierte tus dedos en una fotocopiadora con retención mínima. Las investigaciones sobre toma de notas muestran que sintetizar con tus propias palabras —aunque escribas menos volumen— exige filtrar, priorizar y reorganizar ideas en tiempo real, produciendo una comprensión muy superior a la transcripción literal.
          </p>
          <p>
            Para escapar de la <strong>falacia del coleccionista</strong> (acumular cientos de enlaces y notas impecables que jamás repasas), aplica una regla sencilla de proporción: <strong>máximo 15 % de citas literales ajenas y al menos 85 % de síntesis propia, preguntas o ejemplos concretos</strong>. Tanto el método Cornell en clase como las notas atómicas breves de una sola idea funcionan porque convierten el archivo de apuntes en una herramienta viva de autoevaluación y no en un almacén polvoriento.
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
                <tr><td className="p-3.5 font-bold">Método Cornell</td><td className="p-3.5">Clases, ponencias, vídeos y exámenes</td><td className="p-3.5">Columna izquierda con preguntas activas para tapar los apuntes al repasar</td></tr>
                <tr><td className="p-3.5 font-bold">Notas Atómicas (1 idea)</td><td className="p-3.5">Lectura larga o base personal de consulta</td><td className="p-3.5">Redactar en 4–6 líneas propias explicando por qué importa y cómo se conecta</td></tr>
                <tr><td className="p-3.5 font-bold">Checklist Práctico</td><td className="p-3.5">Habilidades técnicas, procesos y resolución</td><td className="p-3.5">Guardar pasos verificados junto a un caso real donde ya funcionaron</td></tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Apuntes pasivos transcritos vs. Nota Cornell de recuperación activa"
            context="Transformar apuntes de un tema de estudio en un sistema que se autoevalúa en dos minutos."
            beforeLabel="Transcripción pasiva subrayada"
            beforeText={`«La memoria de trabajo tiene capacidad limitada y retiene entre cuatro y siete elementos. Sweller habló de carga cognitiva intrínseca, extrínseca y pertinente. Es importante dividir contenidos para no saturar al estudiante durante las explicaciones.» (Todo subrayado en amarillo)`}
            afterLabel="Nota Cornell lista para Active Recall"
            afterText={`[Columna de Preguntas]\n• ¿Cuántos bloques nuevos soporta la memoria operativa a la vez?\n• ¿Qué diferencia hay entre carga intrínseca y extrínseca?\n\n[Apuntes Breves]\n• Límite práctico: ~4–7 elementos nuevos simultáneos.\n• Intrínseca = complejidad propia del tema; extrínseca = ruido evitable del material.\n\n[Resumen de 2 líneas]\nPara no saturar la memoria operativa, reduce ruido externo e introduce ≤ 2 ideas complejas por bloque agrupándolas en chunks.`}
            whyItWorks="Al tapar la columna derecha, la nota se convierte al instante en un examen de recuperación activa sin necesidad de crear tarjetas aparte."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Construir grafos complejos con mil etiquetas antes de escribir veinte notas reales"
            myth="Instalar catorce complementos, plantillas visuales y sistemas de etiquetas en una app de notas durante el fin de semana antes de un examen el lunes."
            consequence="Procrastinación disfrazada de organización que consume las horas que necesitabas para comprender y practicar la materia."
            evidence="Empezar con una libreta Cornell o archivos sencillos de texto plano redactados con tus palabras y añadir orden solo cuando el volumen real lo pida."
            explanation="La mejor herramienta de notas no es la más vistosa, sino la que te permite repasar, cuestionar y recuperar ideas sin fricción."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Divide hoy una hoja de cuaderno en formato Cornell (margen izquierdo estrecho para preguntas, zona derecha para ideas breves y pie inferior para resumen de 2 líneas) en tu próxima lectura o clase.",
              "Al terminar, tapa la zona derecha con la mano y responde en voz alta cada pregunta de la izquierda."
            ]}
            solutionText={`Señal de que tu nota está viva:\n• Puedes ocultar las respuestas y ponerte a prueba en menos de 90 segundos.\n• Al menos el 85 % del texto está formulado con tus propias palabras e incluye un ejemplo o aplicación concreta.`}
            solutionExplanation="Unir toma de notas y recuperación activa en la misma hoja elimina el paso intermedio de pasar apuntes a limpio."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-08" accentColor="rose" objective="Convertir tus apuntes en preguntas activas e ideas propias útiles." />

          {/* CAP 09 */}
          <h2 id="practica-deliberada" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-rose-600 shrink-0" /> 9. Práctica deliberada: trabajar justo en el borde donde cometes errores
          </h2>
          <p>
            Repetir durante diez años las mismas tres canciones de guitarra que ya tocas sin mirar las cuerdas resulta entretenido, pero apenas mejora tu técnica. La investigación de Anders Ericsson sobre el desarrollo de habilidades complejas demostró que la mera acumulación de horas en piloto automático produce un estancamiento temprano. Para seguir mejorando hace falta <strong>práctica deliberada</strong>: aislar una sub-habilidad específica justo por encima de tu nivel actual, ejecutarla con atención plena, recibir retroalimentación rápida y corregir el tramo fallado de manera iterativa.
          </p>
          <p>
            Una de las herramientas más rentables para aplicar práctica deliberada por tu cuenta es mantener un <strong>Diario de Errores</strong> (<em>Error Log</em>). Cada vez que fallas un ejercicio, cometes un error de cálculo, pronuncias mal un sonido o confundes una regla técnica, registras en cuatro líneas qué ocurrió, por qué te equivocaste y qué verificación rápida evitará repetirlo. Revisar tus últimos cinco errores antes de cada sesión o entrega corta de raíz los fallos recurrentes que suelen costar más tiempo.
          </p>
          <EditorialTemplateCard
            title="Ficha de Diario de Errores (Error Log)"
            category="Práctica Deliberada"
            accentColor="rose"
            template={`DIARIO DE ERRORES — [MATERIA / HABILIDAD]

Fecha: [AAAA-MM-DD]
Sub-habilidad trabajada: [Ej. Pronunciación de vocales largas / Consultas SQL con JOIN]

1. Qué fallé exactamente:
   [Describe el error concreto sin vaguedades]

2. Causa real del fallo (por qué lo cometí):
   [Ej. Asumí coincidencia completa entre tablas / Confundí dos reglas parecidas]

3. Regla preventiva o pista de comprobación:
   [Ej. Verificar siempre conteo de filas antes y después de unir tablas]

4. Fecha de nueva prueba sin apuntes (Día +3):
   [AAAA-MM-DD] — Estado: [ ] Corregido en frío`}
            usageTip="Limita el registro a tus errores más frecuentes o costosos (3–5 por semana) y repásalos durante 5 minutos al arrancar la siguiente sesión."
          />
          <MythVsEvidenceCard
            title="Evitar tus puntos débiles repitiendo lo que ya dominas para sentirte bien"
            myth="Repasar cinco veces el capítulo introductorio fácil donde aciertas todo, dejando intactos los ejercicios exigentes de los capítulos intermedios."
            consequence="Produce una comodidad engañosa mientras tu verdadero cuello de botella permanece sin resolver semana tras semana."
            evidence="Dedicar el primer 60 % de tu energía mental fresca a los 2 puntos exactos donde más fallas, usando feedback inmediato y repetición lenta del tramo difícil."
            explanation="El progreso real se concentra casi siempre en corregir unos pocos patrones de error repetidos, no en pulir lo que ya sale sin pensar."
            source="Anders Ericsson & Robert Pool, Peak: Secrets from the New Science of Expertise."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Abre hoy una página titulada «Mis 5 Errores Frecuentes» en tu materia actual y registra al menos dos fallos concretos de esta semana junto con la regla exacta para detectarlos a tiempo."
            ]}
            solutionText={`Ejemplo completo de entrada útil:\n• Fallo: Mezclar correlación con causalidad al leer gráficos de negocio.\n• Causa: Saltar a una conclusión rápida sin revisar variables ocultas ni tamaño de muestra.\n• Regla preventiva: Preguntar siempre «¿qué tercer factor podría explicar ambas curvas a la vez?» antes de sacar conclusiones.`}
            solutionExplanation="Los errores analizados con serenidad son el mapa gratuito más preciso hacia el siguiente nivel de soltura."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-09" accentColor="rose" objective="Focalizar práctica en debilidades concretas usando registro de errores." />

          {/* CAP 10 */}
          <h2 id="carga-cognitiva-chunking" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-rose-600 shrink-0" /> 10. Gestión de carga cognitiva y chunking para no saturar tu memoria
          </h2>
          <p>
            Tu memoria operativa —el escritorio mental donde manipulas información nueva— es sorprendentemente estrecha: apenas sostiene entre cuatro y siete elementos inéditos al mismo tiempo antes de empezar a perder piezas. Cuando intentas absorber doce conceptos sueltos en una sola tarde mientras respondes mensajes y miras tres manuales distintos, disparas la <strong>carga cognitiva</strong> y el sistema colapsa en forma de agotamiento o bloqueo.
          </p>
          <p>
            La salida consiste en construir <strong>chunks</strong> (bloques agrupados con sentido). Un principiante en música ve cuatro notas sueltas en la partitura; un músico entrenado reconoce de golpe un acorde entero que ocupa un único espacio en su memoria operativa. Al estudiar cualquier tema denso, agrupa la lista larga en tres bloques lógicos pequeños, introduce máximo uno o dos conceptos complejos nuevos por sesión de 45 minutos y consolida cada escalón con ejemplos antes de apilar el siguiente.
          </p>
          <InteractiveChecklistCard
            storageKey="aprender-sesion-activa"
            title="Checklist de sesión de alta retención (carga cognitiva bajo control)"
            subtitle="Marca cada punto antes y durante tu bloque de estudio de 45 minutos. Tu progreso se guarda en este navegador."
            accentColor="rose"
            items={[
              {
                id: "micro-objetivo",
                label: "Definir un micro-objetivo concreto de ≤ 2 conceptos nuevos",
                detail: "Evita sentarte a «estudiar todo el tema»; elige una sub-habilidad acotada y verificable.",
                tag: "Antes"
              },
              {
                id: "entorno-limpio",
                label: "Retirar teléfono y cerrar pestañas ajenas al tema",
                detail: "Reduce carga cognitiva extrínseca para que toda tu memoria operativa trabaje en el material.",
                tag: "Foco"
              },
              {
                id: "chunking-previo",
                label: "Dividir el contenido en 3 bloques pequeños con nombre propio",
                detail: "Agrupar pasos por fases (preparar, ejecutar, verificar) multiplica la capacidad de retención.",
                tag: "Estructura"
              },
              {
                id: "bloque-recall",
                label: "Dedicar ≥ 50 % del bloque a hoja en blanco, preguntas o ejercicios",
                detail: "Sin recuperación cerrada la sesión vuelve a caer en la ilusión de competencia.",
                tag: "Activo"
              },
              {
                id: "esquema-propio",
                label: "Dibujar un esquema simple de cajas y flechas en papel",
                detail: "Activa codificación dual y expone relaciones que todavía no dominas.",
                tag: "Visual"
              },
              {
                id: "cierre-error-log",
                label: "Anotar 1 error clave y agendar el repaso de Día +3",
                detail: "Cierra el ciclo conectando la sesión de hoy con tu curva de repetición espaciada.",
                tag: "Cierre"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Saltarte fundamentos queriendo construir un sistema avanzado el primer fin de semana"
            myth="Intentar dominar una arquitectura compleja o leer tratados avanzados sin manejar todavía los conceptos básicos del bloque uno."
            consequence="Sobrepasas por completo la memoria de trabajo útil, cada paso parece arbitrario y aumenta drásticamente el abandono por frustración."
            evidence="Subir escalón por escalón: dominar cada chunk básico en ejercicios limpios hasta que salga automático y solo entonces encadenar el siguiente."
            explanation="Cuando las piezas simples se vuelven automáticas liberan espacio en tu memoria operativa para resolver problemas de orden superior."
            source="John Sweller, Teoría de la Carga Cognitiva."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Toma un temario o habilidad que hoy te resulte abrumadora y agrúpala en exactamente tres chunks claros con máximo cuatro subtemas dentro de cada bloque."
            ]}
            solutionText={`Ejemplo de agrupamiento (aprender finanzas personales):\n• Chunk 1 — Diagnóstico: ingresos netos, gastos fijos, deudas caras y fondo de emergencia.\n• Chunk 2 — Sistema automático: transferencia inicial, presupuesto simple y revisión mensual.\n• Chunk 3 — Crecimiento: inflación, fondos indexados y horizonte temporal.\nConvertir 12 conceptos dispersos en 3 bloques ordenados elimina la parálisis inicial.`}
            solutionExplanation="Estructurar por chunks reduce de inmediato la ansiedad frente a materias extensas."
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
            Estudiar intensamente durante horas y recortar después el sueño nocturno equivale a redactar un documento largo sin pulsar nunca el botón de guardar. Mientras practicas de día codificas recuerdos temporales en el hipocampo, pero la <strong>consolidación sináptica</strong> —el proceso biológico que transfiere y estabiliza esa memoria hacia redes corticales duraderas— ocurre principalmente durante el sueño profundo de ondas lentas y la fase REM. Dormir mal no solo arruina lo que estudiaste ayer; también reduce la capacidad de tu cerebro para codificar información nueva al día siguiente.
          </p>
          <p>
            El movimiento físico cumple un papel complementario igualmente respaldado por la neurociencia: realizar entre 20 y 30 minutos de actividad aeróbica moderada (caminar a paso vivo, bicicleta o trote suave) estimula el flujo sanguíneo cerebral y eleva factores neurotróficos como el BDNF, asociados directamente con la plasticidad sináptica. Integrar pausas reales, actividad física diaria y entre 7 y 8 horas de sueño estable no le quita tiempo al estudio: multiplica el retorno de cada minuto que pasas estudiando.
          </p>
          <ProtocolCard
            title="Ciclo diario de consolidación biológica del aprendizaje"
            subtitle="Los cuatro engranajes que convierten una sesión de estudio en memoria duradera."
            duration="Ciclo 24 h"
            intensity="Base fisiológica"
            accentColor="rose"
            steps={[
              {
                label: "1. Codificación activa diurna (35–50 min)",
                detail: "Ejecuta tu bloque principal de estudio usando recuperación activa, preguntas y resolución de problemas.",
                cue: "La calidad de la señal diurna determina qué priorizará el cerebro por la noche."
              },
              {
                label: "2. Movimiento aeróbico moderado (20–30 min)",
                detail: "Camina a paso firme o entrena suavemente lejos de pantallas para oxigenar el cerebro y favorecer plasticidad.",
                cue: "Excelente oportunidad para dejar reposar un problema difícil en modo difuso."
              },
              {
                label: "3. Repaso ligero previo a dormir (10 min)",
                detail: "Una hora antes de acostarte, revisa en calma tres conceptos clave o tus preguntas del día sin pantallas brillantes.",
                cue: "Activa las huellas recientes justo antes de iniciar el ciclo nocturno."
              },
              {
                label: "4. Sueño completo y regular (7–8 horas)",
                detail: "Protege tu hora de dormir incluso en víspera de entregas o exámenes exigentes.",
                cue: "El último bloque de sueño REM es clave para conectar ideas y destrezas motoras."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Quedarte hasta las 03:00 leyendo la víspera pensando que esas horas extra salvan el examen"
            myth="Dormir apenas tres horas antes de una prueba importante después de encadenar tres cafés y releer apuntes con los ojos irritados."
            consequence="Desploma tu memoria operativa, empeora la atención selectiva y provoca fallos tontos en preguntas que sí dominabas."
            evidence="Hacer un repaso activo breve de 20 minutos a última hora de la tarde y dormir 7–8 horas completas para llegar con lucidez real."
            explanation="Un cerebro descansado recupera con agilidad lo aprendido y detecta errores en tiempo real; uno privado de sueño rinde como si estuviera intoxicado."
            source="Matthew Walker, investigación sobre sueño y consolidación de memoria declarativa y procedimental."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Durante los próximos tres días, realiza un repaso ligero de 10 minutos a papel una hora antes de dormir sobre las tres ideas clave estudiadas esa jornada y respeta un mínimo de 7 horas de sueño."
            ]}
            solutionText={`Qué observar al despertar:\n• Al ponerte a prueba brevemente a la mañana siguiente notarás que los pasos o definiciones fluyen con menos esfuerzo y mayor claridad estructural.\n• Dormir forma parte activa del calendario de estudio, no es un lujo prescindible.`}
            solutionExplanation="Proteger el sueño consolida memoria y ahorra horas de re-estudio repetitivo."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-11" accentColor="rose" objective="Proteger descanso nocturno y movimiento diario como parte esencial del estudio." />

          {/* CAP 12 */}
          <h2 id="ia-como-tutor" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-rose-600 shrink-0" /> 12. Cómo usar IA como tutor socrático sin delegar el esfuerzo de pensar
          </h2>
          <p>
            Las herramientas de inteligencia artificial conversacional pueden acelerar tu aprendizaje a un ritmo inédito o atrofiarlo casi por completo; la diferencia reside en quién ejecuta el esfuerzo cognitivo. Si le pides a un modelo que resuma el capítulo por ti, redacte el ensayo completo o escriba la solución final sin que tú hayas pensado un minuto, estás externalizando exactamente el gimnasio mental que genera comprensión. Sales con un documento pulido y la mente igual de vacía que al empezar.
          </p>
          <p>
            El uso inteligente invierte por completo los papeles: configuras a la IA como un <strong>tutor socrático</strong> exigente. Le prohíbes entregar respuestas directas, le pides que te formule una sola pregunta cada vez, le envías tu propia explicación Feynman para que detecte huecos o imprecisiones y solicitas pistas graduales cuando te atascas. Así obtienes retroalimentación inmediata en cualquier horario manteniendo intacta tu autonomía intelectual y verificando siempre los datos críticos en fuentes primarias.
          </p>
          <DialogueCompareCard
            title="Prompt que atrofia tu aprendizaje vs. Prompt de Tutor Socrático"
            context="Cómo cambiar tu instrucción inicial para que la IA potencie tu recuperación activa en lugar de sustituirla."
            beforeLabel="Delegación pasiva (cero retención)"
            beforeText={`«Resúmeme el capítulo 4 de estadística sobre contraste de hipótesis en 5 puntos y resuélveme paso a paso estos 3 ejercicios para entregarlos hoy.»`}
            afterLabel="Instrucción de Tutor Socrático"
            afterText={`«Actúa como tutor socrático paciente y riguroso. Estoy estudiando contraste de hipótesis.\n1. No me des el resumen ni la solución final de golpe.\n2. Hazme 1 pregunta cada vez para evaluar si entiendo p-valor e hipótesis nula.\n3. Cuando te envíe mi explicación con mis palabras, señala exactamente qué parte es imprecisa y dame solo una pista para que yo la corrija.»`}
            whyItWorks="Mantiene el esfuerzo de generación en tu cabeza, te da feedback instantáneo sobre tus errores conceptuales y convierte el chat en práctica deliberada."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Dar por válida cualquier cifra, ley o cita bibliográfica generada por una IA"
            myth="Copiar en tus apuntes o trabajo una referencia académica, un artículo legal o un dato estadístico producido por un chat sin contrastarlo."
            consequence="Los modelos de lenguaje pueden fabricar citas verosímiles inexistentes o mezclar versiones antiguas con normas actuales."
            evidence="Usar la IA para analogías, preguntas de examen, crítica a tus explicaciones y pistas graduadas; verificar siempre cifras, leyes y APIs en documentación oficial."
            explanation="El criterio verificador propio siempre permanece por encima del asistente conversacional."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Usa la instrucción de tutor socrático en tu próximo repaso, escribe en cinco líneas tu explicación Feynman del tema que estudias y pide al asistente que encuentre los dos puntos más débiles de tu razonamiento."
            ]}
            solutionText={`Resultado habitual en 5 minutos:\n• El tutor detecta ambigüedades o pasos implícitos que tú dabas por sabidos.\n• Al responder sus dos repreguntas, corriges errores conceptuales el mismo día en lugar de arrastrarlos semanas enteras.`}
            solutionExplanation="La IA brilla evaluando tus intentos propios, nunca sustituyendo tu proceso de pensamiento."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-12" accentColor="rose" objective="Aprovechar herramientas de IA para autoevaluación y diálogo socrático verificable." />

          {/* CAP 13 */}
          <h2 id="lectura-activa-manuales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 13. Lectura activa de libros técnicos y manuales sin acumular resúmenes muertos
          </h2>
          <p>
            Uno de los motivos por los que tantos manuales técnicos acaban abandonados en la página 120 es intentar leerlos de principio a fin como si fueran novelas de misterio. Un libro formativo no está diseñado para mantener suspense hasta el final: es una caja de herramientas estructurada. Inspeccionar primero el índice, leer los subtítulos y el resumen del capítulo durante cinco minutos y formular dos preguntas concretas que deseas resolver activa tu atención selectiva antes de leer la primera línea de prosa.
          </p>
          <p>
            Igual de liberador es concederte <strong>permiso consciente para la lectura selectiva</strong>. No tienes ninguna obligación moral de terminar capítulos introductorios sobre cosas que ya dominas ni libros técnicos anticuados o mal redactados. Saltar directo a los tres capítulos que resuelven tu problema real de esta semana —y cerrar cada bloque con diez minutos de recuerdo y prueba práctica— produce mucha mayor maestría que completar cuatrocientas páginas por pura inercia.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Fase de Lectura Activa</th>
                  <th className="p-3.5">Duración</th>
                  <th className="p-3.5">Qué Hacer Concretamente</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">1. Inspección previa</td><td className="p-3.5">5 min</td><td className="p-3.5">Revisar índice, subtítulos, diagramas y conclusiones del capítulo antes de empezar</td></tr>
                <tr><td className="p-3.5 font-bold">2. Lectura orientada a preguntas</td><td className="p-3.5">20 min</td><td className="p-3.5">Leer buscando responder las 2–3 preguntas prácticas planteadas al inicio</td></tr>
                <tr><td className="p-3.5 font-bold">3. Recuerdo y prueba aplicada</td><td className="p-3.5">10 min</td><td className="p-3.5">Cerrar el libro, resumir 3 ideas en tus palabras y ejecutar una prueba real</td></tr>
              </tbody>
            </table>
          </div>
          <MythVsEvidenceCard
            title="Sentir miedo de saltarte capítulos introductorios obvios en un manual"
            myth="Leer obligatoriamente sesenta páginas básicas de instalación o definiciones que ya manejas solo para respetar el orden numérico del libro."
            consequence="Agotas tu motivación y energía mental antes de llegar a los capítulos intermedios donde realmente estaba el aprendizaje nuevo."
            evidence="Tratar los libros técnicos como caja de herramientas: consultar el índice, saltar a los capítulos relevantes para tu problema actual y volver atrás solo si falta una base."
            explanation="Leer guiado por preguntas propias multiplica la retención frente a leer por obligación lineal."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Antes de abrir tu próximo libro formativo o manual, escribe en la primera página en blanco qué dos preguntas prácticas específicas necesitas responder con su lectura."
            ]}
            solutionText={`Ejemplo de preguntas guía antes de abrir un libro de diseño o estadística:\n1. «¿Cómo decido qué métrica resume mejor una distribución con valores extremos?»\n2. «¿Qué errores frecuentes invalidan una prueba A/B con poco tráfico?»\nEstas preguntas convierten tu atención en un filtro preciso capítulo a capítulo.`}
            solutionExplanation="Preguntar antes de leer transforma la lectura pasiva en investigación activa."
          />
          <ChapterCompleteButton guideSlug="aprender-a-aprender" chapterId="apr-13" accentColor="rose" objective="Abordar textos densos mediante inspección previa y lectura orientada a preguntas." />

          {/* CAP 14 */}
          <h2 id="transferencia-a-proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-rose-600 shrink-0" /> 14. Transferencia de teoría a proyectos reales desde la semana uno
          </h2>
          <p>
            El llamado <em>purgatorio de tutoriales</em> atrapa a millones de autodidactas: encadenan un curso de iniciación tras otro esperando sentirse completamente preparados antes de construir algo por su cuenta. Ese momento mágico jamás llega porque la teoría almacenada «por si acaso» caduca rápido si no se enfrenta a decisiones reales. La verdadera transferencia ocurre cuando cambias al <strong>aprendizaje justo a tiempo</strong>: eliges un micro-proyecto propio desde la primera semana y estudias la teoría exacta que necesitas para desbloquear el paso de hoy.
          </p>
          <p>
            Un micro-proyecto eficaz no tiene que ser grande ni impresionante; tiene que ser tuyo y obligarte a resolver pequeños imprevistos sin un instructor guiando cada clic. Analizar tu propio registro mensual de gastos, redactar un informe real de una página, mantener una conversación breve de diez minutos en otro idioma o automatizar una tarea repetitiva de tu oficina fija conceptos con una intensidad que veinte horas de ejercicios genéricos nunca igualan.
          </p>
          <ProtocolCard
            title="Escalera de transferencia en 4 semanas (salir del purgatorio de tutoriales)"
            subtitle="Transición progresiva desde un ejemplo guiado hasta una pieza real creada y explicada por ti."
            duration="4 semanas"
            intensity="Transferencia real"
            accentColor="rose"
            steps={[
              {
                label: "Semanas 1–2 — Proyecto guiado con modificación propia",
                detail: "Replica un caso pequeño del curso cambiando todos los datos por un caso tuyo y añadiendo una función o criterio propio.",
                cue: "Cambiar los datos rompe la copia mecánica y despierta dudas valiosas."
              },
              {
                label: "Semana 3 — Micro-proyecto desde cero en una tarde",
                detail: "Construye una pieza diminuta sin vídeo tutorial al lado, consultando únicamente documentación o apuntes puntuales cuando te atasques.",
                cue: "Acepta que sea sencillo; lo crucial es resolver tú las decisiones intermedias."
              },
              {
                label: "Semana 4 — Publicar, enseñar o documentar errores",
                detail: "Explica a un compañero o en un documento breve qué construiste, qué falló en el camino y cómo lo arreglaste.",
                cue: "Enseñar el proceso consolida el aprendizaje y cierra el ciclo Feynman."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Esperar a terminar todo el temario completo antes de aplicar nada"
            myth="«Cuando termine este manual de 700 páginas de inglés o análisis de datos, entonces empezaré a practicar con casos reales.»"
            consequence="Para cuando llegas al capítulo final ya olvidaste los primeros diez y nunca desarrollaste el criterio para enfrentarte a problemas sin guía."
            evidence="Aplicar lo estudiado desde la primera semana en dosis reales pequeñas, consultando teoría justo a tiempo según aparezcan dudas concretas."
            explanation="Construir en pequeño genera las preguntas exactas que vuelven memorable y útil la teoría que leerás mañana."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Define hoy un entregable diminuto realizable en una sola tarde de esta semana que demuestre en la práctica lo que estás estudiando actualmente."
            ]}
            solutionText={`Ejemplo concreto de micro-entregable:\n• En lugar de ver 4 horas más de teoría sobre hojas de cálculo o análisis, tomo mis últimos 60 movimientos reales de gastos, construyo 3 categorías claras y resumo en media página dónde se concentró el 70 % del gasto variable.\nTrabajar con datos propios vuelve cada concepto inolvidable.`}
            solutionExplanation="Los proyectos con problemas y datos reales anclan el conocimiento mucho mejor que los ejercicios prefabricados."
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
            No hace falta disponer de tardes enteras libres ni sacrificar tu vida personal para cruzar el umbral más difícil de una habilidad nueva. Treinta días de <strong>40 a 45 minutos diarios limpios</strong> suman algo más de 20 horas de práctica deliberada: suficientes para pasar de principiante absoluto a manejar con soltura las piezas esenciales de un idioma básico, análisis de datos, diseño, escritura técnica o un instrumento. La clave no es la épica de los primeros tres días, sino un horario sostenible protegido como una cita fija.
          </p>
          <p>
            Un programa de 30 días bien trazado encadena todas las piezas de esta guía en cuatro semanas claras: en la primera descompones la habilidad en cuatro chunks y abres tu Diario de Errores; en la segunda mezclas ejercicios intercalados con dos explicaciones Feynman y repasos de Día +3/+7; en la tercera construyes un micro-proyecto real aplicando aprendizaje justo a tiempo; y en la cuarta pules tus cinco fallos frecuentes y explicas el resultado a otra persona. Al cerrar el mes no solo sabrás más: tendrás un método repetible para cualquier disciplina futura.
          </p>
          <InteractiveChecklistCard
            storageKey="aprender-plan-30-dias"
            title="Hoja de ruta interactiva: tu plan de aprendizaje de 30 días"
            subtitle="Marca cada hito conforme completes las cuatro semanas (35–45 minutos diarios reales)."
            accentColor="rose"
            items={[
              {
                id: "sem1-chunks",
                label: "Semana 1: Descomponer la habilidad en 4 chunks y fijar horario diario",
                detail: "Bloquea una franja realista de 40 min y abre tu cuaderno Cornell + Diario de Errores.",
                tag: "Sem 1"
              },
              {
                id: "sem1-recall",
                label: "Semana 1: Completar al menos 3 sesiones con hoja en blanco (Active Recall)",
                detail: "Asegura desde el inicio que ≥ 50 % del tiempo sea práctica cerrada y no consumo pasivo.",
                tag: "Sem 1"
              },
              {
                id: "sem2-feynman",
                label: "Semana 2: Redactar 2 explicaciones Feynman y validarlas con tutor socrático",
                detail: "Detecta tecnicismos vacíos y repáralos con ejemplos cotidianos verificados.",
                tag: "Sem 2"
              },
              {
                id: "sem2-intercalado",
                label: "Semana 2: Ejecutar 2 sesiones intercaladas + repasos espaciados Día +3 y Día +7",
                detail: "Mezcla 2–3 subtemas relacionados para entrenar la elección de estrategia.",
                tag: "Sem 2"
              },
              {
                id: "sem3-proyecto",
                label: "Semana 3: Construir un micro-proyecto propio consultando manuales justo a tiempo",
                detail: "Usa datos o necesidades reales sin depender de tutoriales paso a paso.",
                tag: "Sem 3"
              },
              {
                id: "sem4-cierre",
                label: "Semana 4: Corregir tus 5 errores frecuentes y enseñar lo aprendido",
                detail: "Comparte tu resultado en 5 minutos con alguien o redacta una guía breve de cierre.",
                tag: "Sem 4"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Planear cuatro horas diarias de estudio trabajando jornada completa"
            myth="Diseñar un horario heroico de 19:00 a 23:00 de lunes a domingo sin margen para cansancio, familia ni imprevistos."
            consequence="Al cuarto día incumples el calendario, aparece la culpa y abandonas por completo la habilidad antes de llegar a la segunda semana."
            evidence="Fijar una dosis mínima sostenible de 35–45 minutos limpios en una franja diaria estable más un repaso relajado el fin de semana."
            explanation="Treinta días consecutivos de 40 minutos con método científico rinden infinitamente más que tres maratones seguidos de un mes en blanco."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Elige hoy la única habilidad prioritaria para tus próximos 30 días, divídela en cuatro chunks escritos y bloquea en tu calendario tu franja diaria fija de 40 minutos."
            ]}
            solutionText={`Arranque inmediato hoy mismo:\n• Dedica los primeros 25 minutos al Chunk 1 con un ejemplo concreto.\n• Cierra con 10 minutos de hoja en blanco (blurting) y 5 minutos anotando las preguntas para mañana.\nEmpezar hoy en dosis pequeña pone en marcha todo el sistema sin fricción.`}
            solutionExplanation="La constancia moderada apoyada en ciencia cognitiva multiplica el rendimiento de cada hora invertida."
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
            <Wrench className="w-8 h-8 text-rose-600 shrink-0" /> 6 Plantillas y Modelos Copiables de Aprendizaje Eficaz
          </h2>
          <p className="text-slate-600 mb-8">
            Seis hojas de trabajo listas para copiar en tu cuaderno, Notion, Obsidian o calendario para planificar repasos espaciados, estructurar notas Cornell, auditar tu estudio activo y guiar sesiones Feynman con rigor.
          </p>

          <EditorialTemplateCard
            title="1. Calendario de Repetición Espaciada (5 intervalos sin app)"
            category="Nivel: Principiante • Retención"
            accentColor="rose"
            template={`CALENDARIO DE REPASO ESPACIADO
Tema / Chunk estudiado: [Nombre concreto]
Fecha de estudio inicial (Día 0): [DD/MM/AAAA]

[ ] Día +1  ([Fecha]) → 10 min: Responder 3 preguntas clave sin mirar apuntes
[ ] Día +3  ([Fecha]) → 10 min: Explicar el concepto con un ejemplo distinto al del libro
[ ] Día +7  ([Fecha]) → 15 min: Resolver 2 ejercicios mezclados con otro tema previo
[ ] Día +21 ([Fecha]) → 10 min: Revisar huecos y comprobar si las reglas clave siguen firmes
[ ] Día +60 ([Fecha]) → 5 min: Verificación rápida de mantenimiento

Regla de ajuste: si en un hito olvidas > 50 %, repite ese mismo intervalo una vez más antes de avanzar.`}
            usageTip="Anota únicamente las fechas de Día +1, +3 y +7 en tu calendario habitual al cerrar la sesión del Día 0; te tomará menos de 30 segundos."
          />

          <EditorialTemplateCard
            title="2. Plantilla de Nota Cornell orientada a Active Recall"
            category="Nivel: Principiante • Apuntes Vivos"
            accentColor="rose"
            template={`NOTA CORNELL — [TEMA / CAPÍTULO]
Fecha: [DD/MM/AAAA] | Fuente: [Libro / Clase / Manual]

COLUMNA IZQUIERDA (Preguntas para tapar la derecha y autoevaluarte):
1. ¿Qué problema concreto resuelve este concepto?
2. ¿Cuál es la diferencia clave entre [A] y [B]?
3. ¿En qué caso deja de funcionar o tiene un coste oculto?

COLUMNA DERECHA (Ideas breves con tus palabras — ≥ 85 % síntesis propia):
• [Idea nuclear 1 + ejemplo propio]
• [Idea nuclear 2 + esquema simple de causa → efecto]
• [Límite o excepción relevante]

RESUMEN INFERIOR (Máximo 2 líneas a libro cerrado):
[Resume la esencia del tema como si se lo enviaras en un mensaje breve a un colega]`}
            usageTip="Revisa tus notas Cornell tapando la columna derecha antes de empezar la siguiente sesión; convierte apuntes muertos en preguntas activas."
          />

          <EditorialTemplateCard
            title="3. Auditoría de Sesión Anti-Ilusión de Competencia"
            category="Nivel: Intermedio • Metacognición"
            accentColor="rose"
            template={`AUDITORÍA RÁPIDA DE SESIÓN DE ESTUDIO
Tema trabajado hoy: [Nombre del bloque]
Duración total: [Ej. 45 minutos]

• Minutos de consumo pasivo (leer, ver vídeo, escuchar): [Ej. 15 min]
• Minutos de esfuerzo activo (hoja en blanco, ejercicios, Feynman): [Ej. 30 min]
• Proporción activa = Minutos activos ÷ Minutos totales × 100 = [Ej. 67 %]

VEREDICTO DE CALIDAD:
[ ] ≥ 50 % activo → Sesión sólida orientada a retención real.
[ ] < 50 % activo → Exceso de consumo pasivo: mañana empieza con 10 min de recuerdo cerrado antes de leer nada nuevo.

Un hueco concreto descubierto hoy: [Anota el punto exacto donde te bloqueaste]`}
            usageTip="Aplica esta auditoría al final de dos sesiones por semana durante un mes hasta interiorizar la proporción ≥ 50 % de práctica activa."
          />

          <EditorialTemplateCard
            title="4. Hoja de Explicación Feynman de Una Página"
            category="Nivel: Intermedio • Comprensión Profunda"
            accentColor="rose"
            template={`HOJA FEYNMAN — [NOMBRE DEL CONCEPTO]

1. Explicación en lenguaje llano (sin jerga técnica sin definir):
   [Escribe 5–7 líneas como si se lo explicaras a alguien curioso fuera de tu sector]

2. Analogía cotidiana concreta (y dónde termina la analogía):
   • Se parece a: [Ejemplo real del día a día]
   • Diferencia importante: [Matiz donde la analogía ya no aplica]

3. Lagunas detectadas al escribir sin apuntes:
   • Me trabé en: [Punto exacto]
   • Aclaración encontrada en la fuente: [Respuesta corregida en 2 líneas]

4. Versión final de 60 segundos:
   [Párrafo limpio de 3 frases que sintetiza causa, mecanismo y aplicación]`}
            usageTip="Guarda solo la versión final de 60 segundos en tu archivo personal y descarta borradores largos que nunca volverás a leer."
          />

          <EditorialTemplateCard
            title="5. Guion de Sesión Intercalada en 3 Bloques de 15 Minutos"
            category="Nivel: Intermedio • Práctica Mixta"
            accentColor="rose"
            template={`SESIÓN INTERCALADA (45 MINUTOS)
Materia: [Ej. Inglés / Estadística / Programación / Finanzas]

• Subtema A (nuevo reciente): [Nombre]
• Subtema B (estudiado hace 3–7 días): [Nombre]
• Subtema C (punto débil del Diario de Errores): [Nombre]

BLOQUE 1 (00:00–15:00): Resolver 2 casos de [Subtema A] sin mirar apuntes.
BLOQUE 2 (15:00–30:00): Alternar 1 caso de [Subtema B] → 1 de [Subtema A] → 1 de [Subtema B].
BLOQUE 3 (30:00–45:00): Atacar 2 errores recurrentes de [Subtema C] + 3 min de cierre oral.

Nota de criterio: antes de resolver cada caso, escribe en 5 palabras POR QUÉ elegiste esa herramienta y no las otras dos.`}
            usageTip="Evita mezclar temas que acabas de ver por primera vez hace cinco minutos; domina primero una base mínima y luego intercala."
          />

          <EditorialTemplateCard
            title="6. Prompt de Tutor Socrático + Revisión Semanal de Transferencia"
            category="Nivel: Intermedio-Avanzado • IA y Proyectos"
            accentColor="rose"
            template={`A) PROMPT DE TUTOR SOCRÁTICO PARA IA:
«Actúa como tutor socrático exigente sobre [TEMA]. Reglas estrictas:
1. No me des explicaciones largas ni la solución final directa.
2. Hazme una sola pregunta aplicada cada vez y espera mi respuesta.
3. Cuando te envíe mi explicación o solución, señala con precisión qué parte falla o es vaga y dame una pista gradual.
4. Al final de 5 preguntas, hazme un diagnóstico breve de mis 2 lagunas principales.»

B) REVISIÓN SEMANAL DE TRANSFERENCIA (DOMINGO, 5 MIN):
• Horas de teoría/vídeos esta semana: [X h]
• Horas construyendo un micro-proyecto propio: [Y h]
• ¿He explicado al menos 1 concepto en voz alta o por escrito (Feynman)? [Sí / No]
• Decisión para la semana entrante: [Si Y < X, reducir consumo a la mitad y definir micro-entregable el lunes]`}
            usageTip="Contrasta siempre datos normativos, fechas, fórmulas sensibles o citas técnicas en documentación oficial después de practicar con IA."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> Glosario de Aprendizaje Eficaz (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="rose" />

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
