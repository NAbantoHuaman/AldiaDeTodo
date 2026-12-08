import Link from 'next/link';
import Image from 'next/image';
import {
  Brain, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Compass, Wind, Activity, Sparkles
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ProtocolCard from '@/components/guias/ProtocolCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Mindfulness Práctico desde Cero: Atención Plena en 5 Minutos para Gente Ocupada (2026)",
  description: "Guía práctica de mindfulness en 15 capítulos: atención plena secular sin misticismo, mito de la mente en blanco, ancla respiratoria de 5 minutos, escaneo corporal breve, alimentación y caminata consciente, RAIN para emociones, adaptación trauma-sensible y 6 herramientas prácticas.",
  openGraph: {
    title: "Mindfulness Práctico desde Cero: Atención Plena en 5 Minutos para Gente Ocupada (2026)",
    description: "Entrena atención y pausa consciente en jornadas ocupadas con sesiones breves realistas y sin clichés.",
    url: "https://aldiadetodo.com/guias/mindfulness-practico",
    type: "article",
    images: [{ url: '/images/guias/mindfulness.png' }]
  },
  alternates: { canonical: '/guias/mindfulness-practico' },
};

const chapters = [
  { id: "01", label: "Qué es realmente el mindfulness secular y qué no es", href: "#que-es-mindfulness" },
  { id: "02", label: "El gran mito de la mente en blanco: por qué distraerse es entrenar", href: "#mito-mente-en-blanco" },
  { id: "03", label: "La pausa mínima viable: sesiones reales de 3 a 5 minutos", href: "#pausa-minima-5-min" },
  { id: "04", label: "Postura cómoda y despierta sin dolor de rodillas ni cojines caros", href: "#postura-practica" },
  { id: "05", label: "El ancla en la respiración y alternativa externa para quien se agobia", href: "#ancla-respiratoria" },
  { id: "06", label: "Escaneo corporal exprés para soltar hombros y mandíbula en la silla", href: "#escaneo-corporal" },
  { id: "07", label: "Mindfulness informal: café, ducha, caminata y lavado de manos", href: "#mindfulness-informal" },
  { id: "08", label: "Alimentación consciente de los primeros tres bocados", href: "#alimentacion-consciente" },
  { id: "09", label: "Etiquetado mental simple ('pensando', 'planificando', 'preocupación')", href: "#etiquetado-mental" },
  { id: "10", label: "Protocolo RAIN ante estrés, impaciencia o malestar difícil", href: "#protocolo-rain" },
  { id: "11", label: "Escucha plena en conversaciones sin preparar tu respuesta mientras hablas", href: "#escucha-plena" },
  { id: "12", label: "Micro-pausas entre reuniones y antes de abrir notificaciones", href: "#micro-pausas-trabajo" },
  { id: "13", label: "Mindfulness sensible al trauma: cuándo usar anclas externas", href: "#mindfulness-trauma-sensible" },
  { id: "14", label: "Por qué abandonamos la práctica y cómo evitar la racha perfecta", href: "#evitar-abandono" },
  { id: "15", label: "Plan de 30 días en 5 minutos diarios acoplado a tu rutina real", href: "#plan-30-dias" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Bases Seculares y Práctica de 5 Minutos",
    subtitle: "Definición clara, mito de no pensar, micro-sesión, postura y ancla segura",
    chapters: [
      { id: "min-01", num: "01", label: "Qué es y qué no es", href: "#que-es-mindfulness" },
      { id: "min-02", num: "02", label: "Mito mente en blanco", href: "#mito-mente-en-blanco" },
      { id: "min-03", num: "03", label: "Práctica de 5 minutos", href: "#pausa-minima-5-min" },
      { id: "min-04", num: "04", label: "Postura sin dolor", href: "#postura-practica" },
      { id: "min-05", num: "05", label: "Anclas de atención", href: "#ancla-respiratoria" },
    ],
  },
  {
    levelNumber: 2,
    title: "Cuerpo, Rutina Diaria y Emociones",
    subtitle: "Escaneo en silla, actividades cotidianas, comida, etiquetado y RAIN",
    chapters: [
      { id: "min-06", num: "06", label: "Escaneo en 3 minutos", href: "#escaneo-corporal" },
      { id: "min-07", num: "07", label: "Práctica informal", href: "#mindfulness-informal" },
      { id: "min-08", num: "08", label: "Primeros 3 bocados", href: "#alimentacion-consciente" },
      { id: "min-09", num: "09", label: "Etiquetado mental", href: "#etiquetado-mental" },
      { id: "min-10", num: "10", label: "Protocolo RAIN", href: "#protocolo-rain" },
    ],
  },
  {
    levelNumber: 3,
    title: "Relaciones, Trabajo y Adaptación Segura",
    subtitle: "Escucha real, pausas laborales, práctica sensible al trauma y constancia",
    chapters: [
      { id: "min-11", num: "11", label: "Escucha plena", href: "#escucha-plena" },
      { id: "min-12", num: "12", label: "Pausas entre tareas", href: "#micro-pausas-trabajo" },
      { id: "min-13", num: "13", label: "Enfoque trauma-sensible", href: "#mindfulness-trauma-sensible" },
      { id: "min-14", num: "14", label: "Sostener el hábito", href: "#evitar-abandono" },
    ],
  },
  {
    levelNumber: 4,
    title: "Plan Real de 30 Días",
    subtitle: "Integración definitiva sin convertir la calma en otra obligación estresante",
    chapters: [
      { id: "min-15", num: "15", label: "Plan 30 días × 5 min", href: "#plan-30-dias" },
    ],
  },
];

const glossaryTerms = [
  { term: "Mindfulness (Atención Plena)", definition: "Capacidad entrenable de prestar atención deliberada al momento presente con curiosidad y sin juzgarlo.", example: "Notar que te has distraído y volver con calma" },
  { term: "Repetición de Retorno", definition: "El instante exacto en que descubres tu mente divagando y la traes amablemente de vuelta al ancla.", example: "Equivale a una flexión de atención" },
  { term: "Piloto Automático", definition: "Modo habitual donde actúas, comes o respondes correos sin registrar conscientemente lo que haces.", example: "Llegar a casa sin recordar el trayecto" },
  { term: "Ancla Atencional", definition: "Sensación física estable y neutra a la que regresas cada vez que la mente divaga.", example: "El roce del aire, sonidos o contacto de los pies" },
  { term: "Ancla Externa", definition: "Punto de enfoque fuera del propio cuerpo (sonidos, vista de un punto fijo, objeto táctil) útil si observar el pecho agobia.", example: "Escuchar sonidos de la calle con ojos abiertos" },
  { term: "Escaneo Corporal (Body Scan)", definition: "Recorrido atento de distintas zonas físicas notando tensión o temperatura para liberar rigidez acumulada.", example: "Soltar mandíbula y hombros en 3 minutos" },
  { term: "Práctica Formal", definition: "Tiempo reservado específicamente para sentarte o caminar en silencio entrenando la atención.", example: "5 minutos tras el café de la mañana" },
  { term: "Práctica Informal", definition: "Integrar atención plena dentro de actividades cotidianas ya existentes sin añadir minutos extra.", example: "Ducharte sintiendo el agua sin repasar pendientes" },
  { term: "Etiquetado Mental (Noting)", definition: "Nombrar con una sola palabra neutra lo que acaba de captar tu atención para no enredarte.", example: "'Planificando', 'picor', 'preocupación'" },
  { term: "Método RAIN", definition: "Secuencia de cuatro pasos para gestionar emociones difíciles: Reconocer, Aceptar/Permitir, Investigar con amabilidad, No identificar.", example: "Aplicado ante enfado laboral" },
  { term: "MBSR", definition: "Reducción de Estrés Basada en Mindfulness, programa clínico secular desarrollado por Jon Kabat-Zinn en 1979.", example: "Estudiado en hospitales para dolor y estrés" },
  { term: "Mindfulness Sensible al Trauma", definition: "Adaptación que prioriza la elección personal, ojos abiertos y anclas externas para evitar activar malestar intenso.", example: "Elegir enfoque visual en vez de respiración si incomoda" },
  { term: "Ecuanimidad", definition: "Equilibrio interno para notar experiencias agradables o incómodas sin reaccionar de golpe.", example: "Observar una demora sin gritar" },
  { term: "Interocepción", definition: "Percepción de señales internas del cuerpo como latido, hambre, tensión o respiración.", example: "Notar sed real antes de picar por ansiedad" },
  { term: "Alimentación Consciente", definition: "Atender textura, temperatura, olor y señales reales de saciedad mientras comes sin pantallas.", example: "Saborear de verdad los 3 primeros bocados" },
  { term: "Apilamiento de Hábitos", definition: "Anclar una práctica breve justo después de una rutina diaria ya consolidada.", example: "Después de lavarme los dientes → 3 min de pausa" },
  { term: "Espacio entre Estímulo y Respuesta", definition: "Breve segundo de lucidez entrenada que permite elegir cómo contestar en lugar de dispararse automáticamente.", example: "Respirar una vez antes de replicar" },
  { term: "Sobrecarga de Calma", definition: "Frustración absurda al convertir la meditación en otra tarea exigente con puntuaciones y culpa.", example: "Sentirse mal por fallar un día de racha" },
];

const faqs = [
  { q: "¿Es un problema que me distraiga veinte veces durante 5 minutos de práctica?", a: "No, ese es literalmente el ejercicio. Nadie va al gimnasio esperando que la pesa pese cero gramos. Cada vez que notas que te fuiste a la lista de la compra y vuelves tranquilo a tu ancla, has completado una repetición exitosa." },
  { q: "¿Tengo que sentarme con piernas cruzadas en el suelo y cerrar los ojos?", a: "En absoluto. Puedes practicar sentado normalmente en tu silla de trabajo o en un banco con espalda cómoda y ojos abiertos o entreabiertos mirando un punto neutro en el suelo." },
  { q: "¿Cinco minutos al día sirven realmente para algo frente a sesiones de 45 minutos?", a: "Sí, sobre todo al empezar. La evidencia conductual demuestra que 5 minutos diarios constantes 6 días a la semana consolidan mucho mejor el hábito y la capacidad de pausa diaria que intentar 40 minutos y abandonar el día cuatro." },
  { q: "¿Qué pasa si meditar me pone más nervioso o me trae recuerdos difíciles?", a: "Es una reacción conocida en ciertas personas (por trauma previo, ansiedad alta o agotamiento). En ese caso suspende la práctica con ojos cerrados o respiración profunda, abre los ojos, mueve el cuerpo, mira el entorno o usa un ancla externa sonora, y considera apoyo psicológico si resurgen recuerdos perturbadores." },
  { q: "¿Mindfulness tiene algún componente religioso obligatorio?", a: "Aunque sus técnicas contemplativas tienen raíces históricas diversas, los programas clínicos occidentales (como MBSR o MBCT) son completamente seculares y compatibles con cualquier creencia o falta de ella." },
  { q: "¿Puedo hacer mindfulness caminando?", a: "Sí. Caminar 5 minutos a ritmo normal o ligeramente lento sintiendo el contacto sucesivo de talón, planta y dedos con el suelo es excelente para gente inquieta a la que le cuesta permanecer sentada." },
  { q: "¿Es necesario pagar una aplicación mensual para aprender?", a: "No. Un temporizador silencioso del móvil (con modo avión o no molestar) es más que suficiente una vez conoces la mecánica básica de volver al ancla." },
  { q: "¿En qué momento del día conviene practicar si tengo horario caótico?", a: "Justo antes de arrancar el trabajo o justo al cerrarlo, anclado a algo invariable (como preparar el café de la mañana o aparcar el coche al volver). Evita depender de 'cuando me acuerde'." },
];

export default function MindfulnessPracticoGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Mindfulness Práctico desde Cero: Atención Plena en 5 Minutos para Gente Ocupada (2026)",
    "description": "Guía secular y realista de atención plena en 5 minutos diarios: anclas seguras, escaneo corporal, RAIN, escucha plena y plan de 30 días.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-04-19",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/mindfulness-practico"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Bienestar', href: '/guias?cat=bienestar' },
            { label: 'Mindfulness Práctico' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5" /> Entrenamiento Secular 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • 5 Minutos/Día • 6 Plantillas</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Mindfulness Práctico: <span className="text-teal-400">Atención en 5 Minutos</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo entrenar calma atencional y menos reactividad sin inciensos, sin dejar la mente en blanco y sin necesitar una hora libre al día. Pensado para agendas reales.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Dosis Real</div>
              <div className="font-black text-teal-300 text-base">5 Minutos / Día</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Seguridad</div>
              <div className="font-black text-white text-base">Trauma-Sensible</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">Temporizadores + Plan</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-6 bg-slate-100">
          <Image
            src="/images/guias/mindfulness.png"
            alt="Mindfulness práctico en 5 minutos al día para entrenar foco y calma"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* DISCLAIMER YMYL TRAUMA-SENSIBLE */}
        <div className="not-prose bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-10 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
          <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>Nota de adaptación segura (YMYL):</strong> El entrenamiento atencional mejora la regulación cotidiana del estrés, pero no sustituye atención psicológica clínica. Si sufres trauma no resuelto, disociación o ansiedad intensa al cerrar los ojos, practica siempre con ojos abiertos, postura erguida, anclas externas (sonidos o vista de un objeto) y detén el ejercicio cuando necesites.
          </div>
        </div>

        <GuideProgressIndex
          guideSlug="mindfulness-practico"
          levels={levels}
          accentColor="teal"
          title="Tu Ruta de Mindfulness Práctico (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-teal-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-teal-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-teal-700 bg-teal-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-teal-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-teal-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Guiones y Plantillas</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-teal-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-teal-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-teal-700">

          {/* CAP 01 */}
          <h2 id="que-es-mindfulness" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-teal-600 shrink-0" /> 1. Qué es realmente el mindfulness secular y qué no es
          </h2>
          <p>
            <strong>Introducción:</strong> El mindfulness secular es, ante todo, entrenamiento atencional cotidiano. Consiste en darte cuenta de dónde está tu mente en este instante y elegir con suavidad adónde devolverla, en lugar de pasar doce horas reaccionando en piloto automático a cada notificación, comentario brusco o preocupación repetitiva.
          </p>
          <p>
            Cuando escuchamos la palabra meditación es habitual imaginar silencio absoluto, retiros en la montaña o un estado permanente de serenidad inalterable. Esa imagen hace más daño que bien porque aleja la práctica de las personas que más la necesitan: quienes trabajan bajo plazos ajustados, cuidan de su familia o llegan al final del día con la cabeza saturada. En el enfoque clínico moderno —como el programa MBSR creado en 1979 por Jon Kabat-Zinn en la Universidad de Massachusetts— la atención plena no busca desconectarte del mundo, sino devolverte presencia para navegarlo mejor.
          </p>
          <p>
            El beneficio más valioso en una semana ocupada rara vez es una sensación mística; es algo mucho más concreto y medible: ganar dos segundos de margen entre un correo tenso o una interrupción inesperada y tu contestación automática. En esos dos segundos caben una exhalación, una elección más serena y muchas menos discusiones innecesarias.
          </p>
          <ProtocolCard
            title="Brújula secular: qué entrena el mindfulness y qué deja fuera"
            subtitle="Separar expectativas realistas de promesas irreales desde el primer día"
            duration="Lectura aplicada"
            intensity="Base conceptual"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Detectar el piloto automático antes de reaccionar",
                detail: "Observas con más rapidez cuándo estás respondiendo por pura inercia, prisa o irritación acumulada.",
                cue: "Señal real: notas la tensión en el pecho antes de pulsar enviar."
              },
              {
                label: "Entrenar el regreso amable sin exigir silencio mental",
                detail: "No intentas vaciar tu mente ni suprimir pensamientos; practicas reconocerlos y regresar a un punto estable.",
                cue: "Una mente inquieta también puede practicar atención plena."
              },
              {
                label: "Elegir una respuesta proporcional en lugar de huir o explotar",
                detail: "La calma lúcida te ayuda a ver los hechos con menos niebla emocional y a actuar con firmeza.",
                cue: "Atención plena significa claridad para decidir, nunca resignación."
              }
            ]}
            note="No necesitas creer en ninguna filosofía concreta ni cambiar tu personalidad para entrenar la atención."
          />
          <MythVsEvidenceCard
            title="Claridad lúcida frente a pasividad o resignación"
            mythLabel="Mito frecuente"
            myth="Si practico atención plena tendré que sonreír, aguantar abusos laborales y aceptar en silencio situaciones injustas."
            consequence="Quienes asocian la calma con debilidad rechazan una herramienta útil o reprimen límites necesarios para proteger su salud."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Ver un problema con menos ruido emocional permite poner límites más claros, precisos y sostenibles, sin necesidad de gritar ni quedarte paralizado."
            explanation="Los programas clínicos de mindfulness entrenan la regulación de la amígdala para que la corteza prefrontal siga disponible al negociar, decir que no o resolver conflictos."
            source="American Psychological Association (APA) y programa MBSR (UMass Center for Mindfulness)"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Identifica una situación diaria en la que actúas siempre en piloto automático y te gustaría ganar dos segundos de pausa (por ejemplo: abrir el móvil nada más sonar una alerta o contestar un mensaje tenso de inmediato)."
            ]}
            solutionText="Ejemplo de objetivo realista: «Antes de desbloquear el teléfono al despertar o tras una alerta laboral, hago una sola exhalación larga y elijo conscientemente si necesito mirarlo ahora»."
            solutionExplanation="Los beneficios reales del mindfulness aparecen primero en micro-decisiones cotidianas, no en grandes gestos extraordinarios."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-01" accentColor="teal" objective="Entender el mindfulness como entrenamiento práctico de atención sin misticismo." />

          {/* CAP 02 */}
          <h2 id="mito-mente-en-blanco" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-teal-600 shrink-0" /> 2. El gran mito de la mente en blanco: por qué distraerse es entrenar
          </h2>
          <p>
            <strong>Introducción:</strong> El motivo número uno por el que casi todo principiante abandona en el día dos es pensar: «No sirvo para esto, no paro de recordar tareas pendientes». Sin embargo, tu cerebro fabrica pensamientos de forma continua igual que los pulmones respiran o el corazón late; la meta nunca es apagar la mente, sino descubrir cuándo se ha ido y traerla de vuelta sin enfadarte contigo.
          </p>
          <p>
            Imagina que vas al gimnasio para fortalecer los brazos y te quejas porque la mancuerna pesa. En atención plena ocurre exactamente lo mismo: la distracción es la resistencia con la que entrenas. Si tu mente permaneciera inmóvil durante cinco minutos sin un solo pensamiento intrusivo, apenas habría ejercicio que hacer. Es precisamente el instante en que te sorprendes planeando la cena y regresas a la sensación del aire o de tus pies lo que fortalece las redes neuronales de control atencional.
          </p>
          <p>
            Cambiar la pregunta interna después de practicar transforma toda la experiencia. En lugar de evaluarte con un severo «¿cuánto tiempo logré no pensar en nada?», pregúntate con curiosidad: «¿cuántas veces me di cuenta de que estaba en piloto automático y volví con amabilidad?». Cada retorno cuenta como una repetición completa.
          </p>
          <ProtocolCard
            title="El ciclo completo de una repetición atencional exitosa"
            subtitle="Por qué el momento de notar la distracción es el núcleo real del entrenamiento"
            duration="2–5 min"
            intensity="Muy suave"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "1. Colocas el foco en tu ancla",
                detail: "Diriges la atención a una sensación física neutra, como el roce del aire al entrar o el peso de tus pies en el suelo.",
                cue: "Sin tensión en los ojos ni en la frente."
              },
              {
                label: "2. La mente divaga hacia un pendiente o recuerdo",
                detail: "Ocurre de forma espontánea tras pocos segundos; es la red neuronal por defecto haciendo su trabajo habitual.",
                cue: "Divagar es normal y esperado, nunca un fallo."
              },
              {
                label: "3. Descubres que te habías marchado",
                detail: "En ese segundo exacto recuperas la lucidez presente: acaba de ocurrir el momento más valioso de la sesión.",
                cue: "Reconócelo con neutralidad: «ah, estaba pensando»."
              },
              {
                label: "4. Regresas al ancla sin regañarte",
                detail: "Vuelves al cuerpo con el mismo tono paciente que usarías con un niño pequeño que se distrae mirando escaparates.",
                cue: "Si te distraes 14 veces y vuelves 14 veces, hiciste 14 repeticiones."
              }
            ]}
            note="La calidad del retorno importa mucho más que la ausencia de pensamientos."
          />
          <MythVsEvidenceCard
            title="Distraerse veinte veces no significa fracasar"
            mythLabel="Error de principiante"
            myth="«Soy un desastre, me distraje veinticinco veces en cinco minutos; mi cabeza va demasiado rápido y esto no es para mí»."
            consequence="Juzgar cada distracción como un fallo convierte la práctica en una fuente de frustración y provoca el abandono en la primera semana."
            evidenceLabel="Evidencia en entrenamiento atencional"
            evidence="Notar veinticinco desvíos significa que activaste veinticinco veces la conciencia metacognitiva y entrenaste veinticinco retornos voluntarios al presente."
            explanation="Volver con tono amable reduce la activación de estrés y enseña al cerebro que regresar al presente es seguro; volver con rabia añade tensión corporal innecesaria."
            source="Hasenkamp et al. (2012), NeuroImage — Fases cognitivas del ciclo atencional en meditación"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Siéntate 2 minutos mirando el segundero de un reloj o notando tu respiración natural; cuenta con calma cuántas veces descubres un pensamiento y regresas al presente."
            ]}
            solutionText="Si hoy te distrajiste 10 o 18 veces y volviste en cada ocasión sin insultarte ni dejarlo antes de sonar el reloj, completaste una sesión impecable. Anota simplemente: «12 retornos entrenados»."
            solutionExplanation="Redefinir qué significa hacerlo bien elimina de raíz la frustración del principiante y vuelve la práctica mucho más amigable."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-02" accentColor="teal" objective="Desmontar el mito de dejar la mente vacía valorando cada retorno consciente." />

          {/* CAP 03 */}
          <h2 id="pausa-minima-5-min" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-teal-600 shrink-0" /> 3. La pausa mínima viable: sesiones reales de 3 a 5 minutos
          </h2>
          <p>
            <strong>Introducción:</strong> Prometerte empezar con treinta minutos a las seis de la mañana suele acabar en abandono antes del jueves. Comenzar con una pausa mínima viable de tres a cinco minutos encaja en casi cualquier agenda real y construye constancia diaria antes de plantearte ampliar el tiempo.
          </p>
          <p>
            Desde la psicología del comportamiento sabemos que el cerebro adopta con mucha más facilidad un gesto pequeño y predecible que una meta heroica que depende de tener el día despejado. Cinco minutos repetidos cinco o seis días por semana crean una señal cotidiana reconocible para tu sistema nervioso: un breve espacio donde no tienes que rendir, resolver ni demostrar nada.
          </p>
          <p>
            Para que esos cinco minutos funcionen de verdad, delega el reloj en un temporizador suave y pon el móvil en modo No molestar y boca abajo. Cuando confías en que una señal discreta te avisará al terminar, dejas de vigilar la hora y puedes habitar la práctica de principio a fin. Prueba ahora mismo la guía interactiva de cinco minutos que tienes debajo.
          </p>
          <RoutineTimerCard
            title="Práctica guiada de 5 minutos: pausa mínima viable"
            subtitle="Sigue las cuatro fases con temporizador integrado; puedes hacerla en tu silla con ojos abiertos o entreabiertos"
            accentColor="teal"
            items={[
              {
                name: "1. Llegada y postura cómoda",
                durationSeconds: 60,
                cue: "Apoya los pies en el suelo, deja caer los hombros y escucha dos sonidos lejanos del entorno sin juzgarlos."
              },
              {
                name: "2. Ancla en la respiración natural",
                durationSeconds: 120,
                cue: "Observa el ritmo espontáneo del aire al entrar y salir, o el contacto de tus manos sobre los muslos, sin forzarlo."
              },
              {
                name: "3. Retornos amables al presente",
                durationSeconds: 90,
                cue: "Cada vez que surja una tarea pendiente o distracción, nómbrala mentalmente como «pensamiento» y vuelve despacio."
              },
              {
                name: "4. Apertura y cierre suave",
                durationSeconds: 30,
                cue: "Amplía la atención a todo el cuerpo sentado, mueve suavemente los dedos y retoma tu día sin prisas."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Vigilar el temporizador frente a confiar en la señal final"
            mythLabel="Hábito que interrumpe la calma"
            myth="Abrir un ojo cada cuarenta segundos para comprobar en la pantalla si faltan cuatro minutos o cuarenta segundos."
            consequence="Alimenta la impaciencia, activa la mente evaluadora y te recuerda de inmediato las notificaciones pendientes en el teléfono."
            evidenceLabel="Ajuste práctico recomendado"
            evidence="Activa el modo No molestar, elige una vibración o campana suave y coloca el dispositivo boca abajo (o usa el temporizador de esta página sin mirar la cuenta atrás constantemente)."
            explanation="Soltar el control del reloj libera recursos atencionales y convierte la sesión en una pausa real en lugar de una sala de espera."
            source="Recomendaciones prácticas de adherencia en programas MBSR y psicología de hábitos"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Elige un disparador fijo que ya ocurra todos los días en tu mañana o tarde (por ejemplo: justo después de preparar tu bebida caliente o al sentarte en tu silla antes de abrir el correo) para realizar 5 minutos hoy."
            ]}
            solutionText="Fórmula de apilamiento: «Justo después de [rutina que ya hago sin pensar], me siento 5 minutos en mi silla con el temporizador suave antes de tocar el teléfono o el correo»."
            solutionExplanation="Los hábitos nuevos sobreviven a semanas complicadas cuando se enganchan a rutinas ya consolidadas en lugar de depender de la memoria o la motivación."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-03" accentColor="teal" objective="Ejecutar sesiones mínimas viables de 5 minutos integradas en la agenda." />

          {/* CAP 04 */}
          <h2 id="postura-practica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 4. Postura cómoda y despierta sin dolor de rodillas ni cojines caros
          </h2>
          <p>
            <strong>Introducción:</strong> No necesitas sentarte en flor de loto, tener flexibilidad de acróbata ni comprar cojines especiales. Una silla corriente de comedor, oficina o parque, con ambos pies bien apoyados en el suelo y la espalda erguida sin rigidez, ofrece una base excelente para practicar a diario.
          </p>
          <p>
            La idea central de la postura es equilibrar dos cualidades: comodidad para que el cuerpo no grite pidiendo auxilio y alerta suave para no caer dormido. Si estás muy cansado y practicas tumbado en la cama, es completamente natural quedarte dormido —algo estupendo si tu objetivo es conciliar el sueño, pero distinto de entrenar atención despierta durante el día.
          </p>
          <p>
            Si padeces dolor lumbar, fatiga crónica o inquietud física elevada, adapta la postura sin dudarlo: apoya toda la espalda en el respaldo con un cojín cómodo o practica de pie o caminando despacio por el pasillo. Tu cuerpo marca las condiciones, nunca una foto idealizada.
          </p>
          <ProtocolCard
            title="Ajuste postural en cuatro puntos (en cualquier silla)"
            subtitle="Estabilidad física cómoda, despierta y sin dolor articular"
            duration="30 segundos"
            intensity="Suave"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Pies firmes en el suelo",
                detail: "Apoya ambas plantas planas sin cruzar las piernas ni los tobillos para dar sensación física de sostén.",
                cue: "Nota el contacto real del talón y los dedos con el calzado o el suelo."
              },
              {
                label: "Espalda erguida y amable",
                detail: "Alarga suavemente la columna como si un hilo ligero tirara de la coronilla, apoyando la zona lumbar si notas fatiga.",
                cue: "Despierta pero sin sacar pecho ni arquear en exceso."
              },
              {
                label: "Hombros caídos y manos descansadas",
                detail: "Deja bajar los hombros lejos de las orejas y apoya las manos relajadas sobre los muslos o el regazo.",
                cue: "Suelta también la mandíbula y despega la lengua del paladar."
              },
              {
                label: "Mirada descansada o cierre suave",
                detail: "Puedes cerrar los ojos suavemente o dejarlos abiertos mirando un punto neutro a un metro en el suelo sin fijar la vista con dureza.",
                cue: "Con ojos abiertos entra menos somnolencia y resulta más seguro si te agobias."
              }
            ]}
            note="Si aparece un calambre o molestia aguda, muévete despacio prestando atención al propio gesto de recolocarte."
          />
          <MythVsEvidenceCard
            title="Cuidado corporal frente a rigidez dolorosa"
            mythLabel="Mito de disciplina extrema"
            myth="Quedarte completamente inmóvil aguantando un calambre en el tobillo o dolor agudo en la rodilla pensando que moverse arruina la sesión."
            consequence="El dolor innecesario secuestra la atención, activa señales de amenaza física y hace que tu cerebro asocie practicar con incomodidad."
            evidenceLabel="Práctica respetuosa con el cuerpo"
            evidence="Ajusta la postura con lentitud observando el movimiento; también puedes alternar entre silla, postura de pie o caminata lenta cuando el cuerpo necesite descargarse."
            explanation="El mindfulness entrena conciencia amable del cuerpo, no resistencia al dolor postural. Escuchar un aviso articular y cuidarlo ya es un acto de atención plena."
            source="Guía práctica de posturas adaptadas — NHS Mindfulness y programas clínicos MBCT"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Ajusta ahora mismo tu silla apoyando ambos pies planos, dejando caer los hombros dos centímetros y relajando la lengua dentro de la boca durante 30 segundos."
            ]}
            solutionText="Al despegar la lengua del paladar y separar ligeramente las muelas, suele aflojarse de manera refleja la tensión acumulada en sienes, cuello y base del cráneo."
            solutionExplanation="Pequeños micro-ajustes posturales desactivan tensión muscular silenciosa que arrastramos durante horas frente al ordenador."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-04" accentColor="teal" objective="Adoptar una postura erguida, indolora y sostenible en cualquier silla o de pie." />

          {/* CAP 05 */}
          <h2 id="ancla-respiratoria" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wind className="w-8 h-8 text-teal-600 shrink-0" /> 5. El ancla en la respiración y alternativa externa para quien se agobia
          </h2>
          <p>
            <strong>Introducción:</strong> La respiración suele utilizarse como ancla principal simplemente porque siempre viaja contigo, no porque sea obligatoria. Si al observar el aire en el pecho o la nariz sientes opresión, falta de aire o nerviosismo, cambia con total tranquilidad a un ancla externa como los sonidos del entorno o el contacto táctil de tus manos y pies.
          </p>
          <p>
            Muchas personas creen que meditar bien exige controlar cada inhalación y hacer respiraciones profundas de forma continua. En realidad, en la práctica de atención plena basta con dejar que el cuerpo respire a su ritmo espontáneo —exactamente igual que cuando lees tranquilo en el sofá— y limitarte a sentir cómo entra y sale el aire.
          </p>
          <p>
            En días de mucha dispersión mental, añadir un conteo discreto del uno al diez (inhalas natural, exhalas natural y cuentas uno en silencio, hasta diez y vuelves a empezar) da un pequeño apoyo a la mente para no perderse en la primera curva. Si te despistas en el cuatro, vuelves al uno con naturalidad.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Tipo de Ancla</th>
                  <th className="p-3.5">En Qué Te Fijas</th>
                  <th className="p-3.5">Cuándo Conviene Más</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Respiración Natural</td><td className="p-3.5">Aire en fosas nasales o sube y baja suave del abdomen</td><td className="p-3.5">Cuando resulta neutra, tranquila y agradable</td></tr>
                <tr><td className="p-3.5 font-bold">Contacto Táctil</td><td className="p-3.5">Peso del cuerpo en la silla, manos sobre muslos y pies en el suelo</td><td className="p-3.5">Si notar la respiración genera ansiedad, asma o agobio</td></tr>
                <tr><td className="p-3.5 font-bold">Sonidos Externos</td><td className="p-3.5">Capas de sonido cercano y lejano que aparecen y desaparecen</td><td className="p-3.5">Entornos ruidosos, sobrecarga mental o práctica trauma-sensible</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Cómo elegir tu ancla segura hoy y usar el conteo suave 1–10"
            subtitle="Flexibilidad práctica para adaptar el enfoque a tu estado real del día"
            duration="3–5 min"
            intensity="Adaptable"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Comprueba en 10 segundos si observar el aire te resulta cómodo",
                detail: "Si respirar y mirarlo se siente neutro o calmado, elige la respiración natural en nariz o abdomen.",
                cue: "Si notas tensión en el pecho, pasa directo al paso siguiente."
              },
              {
                label: "Cambia a ancla táctil o sonora sin sentir que es un «plan B»",
                detail: "Apoya las palmas sobre las piernas o escucha el paisaje sonoro del cuarto como una banda sonora que va y viene.",
                cue: "Las anclas externas entrenan exactamente la misma capacidad atencional."
              },
              {
                label: "Añade conteo suave del 1 al 10 en días muy dispersos",
                detail: "Cuenta mentalmente al final de cada exhalación natural; cuando notes que te fuiste a pensar en otra cosa, reinicia en 1.",
                cue: "Si llegas a 10, vuelve tranquilamente al 1 hasta terminar el tiempo."
              }
            ]}
            note="Contar con al menos dos anclas de confianza evita que un mal día interrumpa tu práctica."
          />
          <MythVsEvidenceCard
            title="Observar la respiración frente a forzar inhalaciones gigantes"
            mythLabel="Error frecuente"
            myth="Tomar bocanadas enormes y forzadas cada tres segundos creyendo que así te relajarás más deprisa."
            consequence="Hiperventilar ligeramente puede provocar mareo, hormigueo en los dedos y convertir una pausa serena en un esfuerzo físico incómodo."
            evidenceLabel="Evidencia en atención plena"
            evidence="Permite que el organismo regule solo el volumen de aire y limítate a percibir la temperatura, el movimiento suave y la pausa breve entre una exhalación y la siguiente inhalación."
            explanation="La observación no intrusiva reduce el esfuerzo de control; el ritmo respiratorio suele volverse más lento por sí solo en cuanto dejas de empujarlo."
            source="Jon Kabat-Zinn, Full Catastrophe Living — Fundamentos del ancla respiratoria en MBSR"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Prueba 2 minutos observando el contacto firme de tus pies con el suelo y el peso de tus manos sobre los muslos; compara si hoy te resulta más cómodo que observar la respiración en la nariz."
            ]}
            solutionText="Anota cuál de las dos anclas (táctil o respiratoria) te resultó más amable hoy y guarda ambas como opciones válidas según tu nivel de calma o cansancio."
            solutionExplanation="La flexibilidad en la elección del ancla es uno de los factores que más ayudan a sostener la práctica durante meses y años."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Fundamentos Seculares"
            question="¿Qué significa que un principiante tenga 15 distracciones durante una práctica de 5 minutos?"
            options={[
              "Que está entrenando exactamente la habilidad deseada cada vez que nota la distracción y vuelve con amabilidad a su ancla",
              "Que no sirve para practicar mindfulness y debe dejarlo",
              "Que le falta música relajante obligatoria para no pensar",
              "Que debe duplicar inmediatamente a 45 minutos sentado"
            ]}
            correctIndex={0}
            explanation="Exacto: darse cuenta del desvío y regresar sin juzgar es el músculo central del mindfulness."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-05" accentColor="teal" objective="Elegir y alternar anclas internas o externas seguras según tu estado del día." />

          {/* CAP 06 */}
          <h2 id="escaneo-corporal" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 6. Escaneo corporal exprés para soltar hombros y mandíbula en la silla
          </h2>
          <p>
            <strong>Introducción:</strong> Pasamos horas encorvados frente a pantallas apretando los dientes y subiendo los hombros sin darnos cuenta hasta que aparece el dolor de cabeza o la rigidez cervical. Un escaneo corporal exprés de tres minutos recorre cinco zonas clave para detectar esa tensión silenciosa y aflojarla aunque sea un diez por ciento.
          </p>
          <p>
            El cuerpo suele enterarse del estrés bastante antes que nuestra mente racional. Puedes creer que estás «llevando el día bien» mientras tus puños están semicerrados y tu mandíbula lleva media mañana bloqueada. Entrenar la interocepción —esa capacidad de registrar señales físicas sutiles— te ofrece un sistema de alerta temprana mucho más honesto que el agotamiento nocturno.
          </p>
          <p>
            No busques quedarte flácido de golpe ni eliminar por completo una contractura antigua en tres minutos. El objetivo realista es notar con curiosidad qué sensación hay en cada zona (presión, calor, hormigueo o neutralidad) y ofrecer un pequeño permiso de descanso al exhalar. Puedes seguir ahora mismo este recorrido guiado desde tu silla.
          </p>
          <RoutineTimerCard
            title="Escaneo corporal exprés en la silla (3 minutos)"
            subtitle="Recorrido descendente por cinco zonas donde se acumula la tensión de escritorio"
            accentColor="teal"
            items={[
              {
                name: "1. Frente, sienes y entrecejo",
                durationSeconds: 30,
                cue: "Suaviza el gesto alrededor de los ojos y deja que el entrecejo se ensanche un milímetro."
              },
              {
                name: "2. Mandíbula, dientes y lengua",
                durationSeconds: 35,
                cue: "Separa ligeramente las muelas y deja descansar la lengua en el suelo de la boca."
              },
              {
                name: "3. Hombros y base del cuello",
                durationSeconds: 40,
                cue: "Al exhalar, permite que ambos hombros caigan lejos de las orejas sin forzar la postura."
              },
              {
                name: "4. Manos, dedos y muñecas",
                durationSeconds: 35,
                cue: "Suelta cualquier agarre residual del ratón o teclado y siente la temperatura de las palmas."
              },
              {
                name: "5. Abdomen y contacto de los pies",
                durationSeconds: 40,
                cue: "Afloja ligeramente el abdomen y nota el peso estable de tus piernas y pies sobre la silla y el suelo."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Observar la tensión frente a exigir relajación inmediata"
            mythLabel="Trampa de autoexigencia corporal"
            myth="«Espalda, relájate ya, deja de tensarte ahora mismo que estoy intentando meditar»."
            consequence="Dar órdenes rígidas a una zona dolorida activa una respuesta de resistencia que tensa todavía más la musculatura."
            evidenceLabel="Enfoque somático amable"
            evidence="Describe con sencillez la sensación física («noto calor, dureza o presión aquí»), exhala suave y permite que ceda solo lo que pueda aflojarse hoy."
            explanation="El sistema nervioso parasimpático responde a señales de seguridad y permiso, no a órdenes de rendimiento. Ver la tensión oculta ya inicia gran parte del alivio."
            source="Protocolo de Body Scan en MBSR y terapia cognitiva basada en mindfulness (MBCT)"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Recorre los cinco puntos del escaneo en 90 segundos ahora mismo y elige un recordatorio visual en tu mesa (por ejemplo, cada vez que bebas agua) para revisar mandíbula y hombros."
            ]}
            solutionText="Regla práctica de escritorio: cada vez que cambies de tarea o te levantes a por agua, haz un chequeo de 10 segundos → separar muelas + soltar hombros + una exhalación suave."
            solutionExplanation="Detectar la rigidez a mitad de la mañana evita llegar a las siete de la tarde con sobrecarga cervical y fatiga visual."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-06" accentColor="teal" objective="Soltar tensión muscular invisible con escaneos breves en el trabajo." />

          {/* CAP 07 */}
          <h2 id="mindfulness-informal" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-teal-600 shrink-0" /> 7. Mindfulness informal: café, ducha, caminata y lavado de manos
          </h2>
          <p>
            <strong>Introducción:</strong> Incluso en las jornadas donde sientes que no puedes sentarte ni cinco minutos en silencio, puedes entrenar la atención dentro de actividades que ya realizas cada día: ducharte, prepararte el café, lavar los platos o caminar dos manzanas hacia el transporte. No añade un solo minuto extra a tu reloj.
          </p>
          <p>
            La práctica informal es el puente que impide que el mindfulness se quede encerrado en una burbuja matutina. Si pasas cinco minutos sereno a las ocho de la mañana pero luego vives las siguientes catorce horas haciendo tres cosas a la vez con el teléfono en la mano, tu sistema nervioso sigue operando en fragmentación continua.
          </p>
          <p>
            El secreto de estas pequeñas anclas diarias es recuperar la monotarea en franjas cortas. Si te sirves un café o una infusión durante cuatro minutos, dedica esos cuatro minutos únicamente a sentir el calor de la taza, el aroma y el sabor; los correos seguirán exactamente donde están cuando termines el último sorbo.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Modalidad</th>
                  <th className="p-3.5">Tiempo Extra Diario</th>
                  <th className="p-3.5">Función Principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Práctica Formal (5 min)</td><td className="p-3.5">5 minutos reservados</td><td className="p-3.5">Entrenar el músculo del retorno atencional en calma</td></tr>
                <tr><td className="p-3.5 font-bold">Práctica Informal</td><td className="p-3.5">0 minutos extra</td><td className="p-3.5">Trasladar la atención plena a ducha, café, paseo y comida</td></tr>
                <tr><td className="p-3.5 font-bold">Micro-pausa (45–60 s)</td><td className="p-3.5">Menos de 1 minuto</td><td className="p-3.5">Cortar el arrastre de estrés entre reuniones o tareas</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Cuatro prácticas informales de cero minutos extra"
            subtitle="Cómo transformar rutinas automáticas en descansos reales para tu atención"
            duration="0 min extra"
            intensity="Cotidiana"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Ducha sin llevar a tu jefe o pendientes dentro",
                detail: "Nota la temperatura del agua en hombros y nuca, el sonido del chorro y el aroma del jabón; cuando la mente abra la agenda laboral, vuelve a la sensación del agua.",
                cue: "Dos minutos presentes en la ducha valen más que repasar diez veces un correo mentalmente."
              },
              {
                label: "Lavado de manos consciente (20 segundos)",
                detail: "Percibe el agua fresca, la textura de la espuma entre los dedos y el contacto seco de la toalla antes de regresar a tu tarea.",
                cue: "Es el reinicio más discreto y repetible de todo el día."
              },
              {
                label: "Caminata de una manzana sin auriculares ni pantalla",
                detail: "Siente la secuencia talón, planta y dedos al pisar la acera, el balanceo natural de los brazos y el aire en el rostro.",
                cue: "Excelente para personas inquietas a quienes les cuesta quedarse sentadas."
              },
              {
                label: "Café o infusión en monotarea",
                detail: "Deja el teléfono fuera del alcance visual durante 3 minutos mientras notas calor, olor y sabor real de la bebida.",
                cue: "Una sola cosa a la vez reduce la sensación de prisa crónica."
              }
            ]}
            note="Elige solo una rutina informal esta semana para que el gesto se vuelva natural y agradable."
          />
          <MythVsEvidenceCard
            title="Micro-descansos reales frente a llenar cada espera con el teléfono"
            mythLabel="Piloto automático digital"
            myth="Sacar el móvil en automático durante doce segundos de ascensor, un semáforo en rojo o una fila corta para revisar redes y mensajes."
            consequence="Entrena fragmentación atencional constante e impide que el cerebro disfrute siquiera de medio minuto de pausa sensorial entre estímulos."
            evidenceLabel="Descanso cognitivo basado en evidencia"
            evidence="Mantener el teléfono en el bolsillo durante filas cortas y trayectos breves, dejando que la mirada descanse en el entorno real durante 30 a 60 segundos."
            explanation="Los micro-espacios sin entrada de información digital permiten consolidar memoria de trabajo y reducen sensiblemente el agotamiento mental de última hora de la tarde."
            source="Estudios de atención y fatiga cognitiva en entornos digitales (Gloria Mark, Attention Span)"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Elige hoy una transición cotidiana (ducharte, lavarte las manos o caminar del transporte a casa) para vivirla al 100 % sin auriculares ni pantalla."
            ]}
            solutionText="Si hoy empiezas solo con 20 segundos de atención plena cada vez que te lavas las manos, habrás creado entre cinco y ocho pequeñas islas de calma a lo largo de la jornada."
            solutionExplanation="Las micro-pausas frecuentes calibran el sistema nervioso de forma continua y rompen la inercia del piloto automático."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-07" accentColor="teal" objective="Practicar presencia consciente dentro de rutinas cotidianas sin gastar tiempo extra." />

          {/* CAP 08 */}
          <h2 id="alimentacion-consciente" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-teal-600 shrink-0" /> 8. Alimentación consciente de los primeros tres bocados
          </h2>
          <p>
            <strong>Introducción:</strong> Pedirte comer cada plato de la semana en silencio absoluto y cámara lenta resulta irreal cuando tienes treinta minutos para almorzar. En cambio, la regla de los <strong>tres primeros bocados</strong> te permite saborear de verdad y reconectar con la saciedad sin trastocar tu horario laboral.
          </p>
          <p>
            Cuando comemos respondiendo mensajes, leyendo noticias tensas o mirando una pantalla, el cerebro apenas registra la experiencia sensorial del alimento. El resultado es familiar: el plato queda vacío en siete minutos, te sientes pesado y, sin embargo, sigues con ganas de picar algo dulce porque tu mente siente que todavía no ha disfrutado de la comida.
          </p>
          <p>
            Además, la atención plena a la hora de comer ayuda a distinguir entre el hambre fisiológica y otros impulsos frecuentes como la sed, el aburrimiento o el estrés de media tarde. Un breve chequeo amable antes de abrir la nevera —sin culpa ni restricciones rígidas— te devuelve libertad para elegir qué necesita realmente tu cuerpo.
          </p>
          <ProtocolCard
            title="Protocolo práctico de los primeros tres bocados"
            subtitle="Una intervención mínima para saborear más y digerir mejor sin frenar tu jornada"
            duration="2–3 min"
            intensity="Muy suave"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Pausa visual de 5 segundos antes de empezar",
                detail: "Mira los colores y el aroma del plato, exhala una vez y deja a un lado la prisa de la tarea anterior.",
                cue: "Esta micro-pausa avisa al sistema digestivo de que es momento de comer."
              },
              {
                label: "Posa el cubierto durante los tres primeros bocados",
                detail: "Mastica despacio notando temperatura, textura y sabor antes de volver a cargar el tenedor o la cuchara.",
                cue: "Los primeros bocados concentran la mayor parte del placer gustativo."
              },
              {
                label: "Chequeo de saciedad a mitad del plato",
                detail: "Haz una pausa de tres segundos para preguntarte con honestidad: «¿sigo teniendo hambre o ya me siento cómodo?».",
                cue: "Escuchar la señal a tiempo evita la pesadez de sobremesa."
              },
              {
                label: "Prueba amable fuera de horas (hambre vs. cansancio)",
                detail: "Si vas a la cocina entre horas, bebe primero medio vaso de agua y pregúntate si ahora comerías algo sencillo como una fruta o un puñado de frutos secos.",
                cue: "Si la respuesta es sí, probablemente es hambre real; si solo buscas distracción, quizá necesites un descanso de 3 minutos."
              }
            ]}
            note="La alimentación consciente no es una dieta restrictiva ni una regla de culpa; es volver a disfrutar de la comida."
          />
          <MythVsEvidenceCard
            title="Comer con atención frente a devorar frente a la pantalla"
            mythLabel="Costumbre habitual"
            myth="Almorzar sistemáticamente contestando correos, mirando redes sociales o viendo series intensas con el tenedor en piloto automático."
            consequence="Disminuye el registro cerebral de saciedad, favorece comer más rápido de lo que el estómago comunica y empeora la digestión posterior."
            evidenceLabel="Evidencia en conducta alimentaria"
            evidence="Reservar al menos diez minutos diarios sin pantallas frente al plato, empezando con los tres primeros bocados atentos."
            explanation="Los ensayos sobre alimentación sin distracciones muestran mayor satisfacción sensorial con la misma cantidad de comida y menor picoteo impulsivo en las horas siguientes."
            source="Robinson et al. (2013), American Journal of Clinical Nutrition — Efecto de comer con atención en la saciedad"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Aplica hoy la regla de posar el tenedor sobre la mesa mientras masticas los tres primeros bocados de tu comida principal, con el teléfono boca abajo y fuera del plato."
            ]}
            solutionText="Notarás matices de temperatura, crujido y sabor que normalmente pasaban inadvertidos en los primeros veinte segundos, y tu ritmo posterior bajará de forma natural."
            solutionExplanation="Desacelerar únicamente el arranque de la comida mejora el disfrute y da margen a las señales naturales de saciedad."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-08" accentColor="teal" objective="Mejorar saciedad y disfrute mediante atención en los tres primeros bocados." />

          {/* CAP 09 */}
          <h2 id="etiquetado-mental" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> 9. Etiquetado mental simple (&apos;pensando&apos;, &apos;planificando&apos;, &apos;preocupación&apos;)
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un pensamiento repetitivo te atrapa, nombrarlo en silencio con una sola palabra neutra activa circuitos prefrontales que rebajan levemente la reactividad emocional. Dejas de estar fusionado con la preocupación y pasas a observarla como un evento mental pasajero.
          </p>
          <p>
            En psicología afectiva este fenómeno se conoce como etiquetado afectivo o <em>affect labeling</em>. Cuando pones una palabra breve y descriptiva a lo que ocurre en tu mente —por ejemplo «planificando», «recordando» o «preocupación»— interrumpes la película automática y recuperas un pequeño paso de distancia saludable.
          </p>
          <p>
            El tono interior es tan importante como la palabra elegida. Imagina la voz serena de un documental de naturaleza o de un controlador aéreo que simplemente registra lo que aparece en el radar sin alarmarse ni discutir con ello: «planificando… y vuelvo al aire», «ruido… y vuelvo a los pies».
          </p>
          <EditorialTemplateCard
            title="Mini-diccionario de etiquetado mental neutro (Noting)"
            category="Guía de bolsillo"
            accentColor="teal"
            template={`CUANDO TU MENTE SE VAYA, USA UNA SOLA PALABRA SUAVE Y VUELVE AL ANCLA:

• Repasar algo del pasado o una conversación antigua → «recordando»
• Organizar tareas, compras o correos pendientes → «planificando»
• Anticipar escenarios negativos o problemas futuros → «preocupación»
• Criticarte a ti mismo o juzgar la sesión → «juicio»
• Percibir un ruido, calor, picor o tensión física → «oyendo» / «sintiendo»

FÓRMULA DE RETORNO AMABLE:
«Nota mental: planificando… gracias mente, vuelvo al aire o al contacto de mis pies.»`}
            usageTip="Elige solo tres o cuatro palabras que te resulten naturales en tu habla diaria. Cuanto más breve y neutra sea la etiqueta, menos te enredarás analizando el pensamiento."
          />
          <MythVsEvidenceCard
            title="Etiqueta neutra breve frente a autocrítica disfrazada"
            mythLabel="Uso contraproducente"
            myth="«Otra vez distrayéndome con tonterías, qué torpe soy, nunca consigo concentrarme»."
            consequence="Convierte una herramienta de alivio en un nuevo juicio negativo que añade vergüenza, tensión y más ruido mental."
            evidenceLabel="Etiquetado basado en evidencia"
            evidence="Una palabra corta en tono descriptivo («pensamiento», «impaciencia», «planificando») seguida de una vuelta tranquila al ancla."
            explanation="Estudios de neuroimagen de Matthew Lieberman muestran que nombrar brevemente estados mentales y emocionales disminuye la respuesta de la amígdala y facilita la autorregulación."
            source="Lieberman et al. (2007), Psychological Science — Putting Feelings Into Words"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Durante 3 minutos sentado con tu ancla habitual, etiqueta mentalmente cada distracción con una única palabra neutra antes de regresar con suavidad."
            ]}
            solutionText="Secuencia real de ejemplo durante 3 minutos: «sonido» → volver; «planificando» → volver; «picor» → volver; «impaciencia» → volver. Sin discutir con ninguna etiqueta."
            solutionExplanation="Poner una palabra sencilla a la actividad mental crea perspectiva inmediata y evita que un pensamiento aislado se convierta en media hora de preocupación."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-09" accentColor="teal" objective="Desidentificarte de pensamientos intrusivos usando etiquetas verbales neutras." />

          {/* CAP 10 */}
          <h2 id="protocolo-rain" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-teal-600 shrink-0" /> 10. Protocolo RAIN ante estrés, impaciencia o malestar difícil
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando surge enfado, vergüenza, envidia o agobio intenso, solemos caer en uno de dos extremos: reprimir la emoción diciéndonos «no debería sentir esto» o explotar arrastrados por el impulso. El método <strong>RAIN</strong> —difundido en psicología contemplativa por Tara Brach— ofrece cuatro pasos de apenas dos minutos para atravesar el malestar con lucidez y calidez.
          </p>
          <p>
            Lo más liberador de RAIN es que saca la emoción de la narrativa repetitiva («siempre me pasa lo mismo», «esto es insoportable») y la baja al terreno concreto del cuerpo. Al preguntar dónde se siente físicamente esa irritación o tristeza —un nudo en la garganta, presión en el esternón, calor en las mejillas— el malestar deja de parecer infinito y se vuelve una sensación manejable que cambia minuto a minuto.
          </p>
          <p>
            No hace falta reservar RAIN solo para grandes crisis. Practicar su versión de sesenta segundos ante contratiempos cotidianos —una fila que no avanza, un imprevisto técnico o un mensaje seco— entrena tu capacidad de sostener emociones difíciles sin herirte ni herir a los demás.
          </p>
          <ProtocolCard
            title="Los cuatro pasos del protocolo RAIN (versión de 2 minutos)"
            subtitle="Secuencia compasiva y concreta para navegar emociones incómodas sin reprimir ni explotar"
            duration="1–2 min"
            intensity="Emocional suave"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "R — Reconocer lo que está pasando",
                detail: "Detente un momento y nombra la experiencia con honestidad: «Ahora mismo hay mucha frustración e impaciencia».",
                cue: "Sin dramatizar ni minimizar lo que sientes."
              },
              {
                label: "A — Aceptar / Permitir que esté aquí un instante",
                detail: "Deja de pelear durante unos segundos contra la sensación; ya está presente y luchar por borrarla al instante solo añade tensión.",
                cue: "Puedes decirte suavemente: «Esto es lo que hay en este momento»."
              },
              {
                label: "I — Investigar con amabilidad en el cuerpo",
                detail: "Pregúntate dónde lo sientes físicamente (pecho apretado, estómago encogido, calor en cuello) y qué necesita esa parte de ti.",
                cue: "Curiosidad cálida, nunca interrogatorio crítico."
              },
              {
                label: "N — No identificar (y Nutrir con amabilidad)",
                detail: "Recuerda que es una ola emocional pasajera atravesando tu cuerpo, no una definición permanente de quién eres ni una orden inmediata de acción.",
                cue: "Desde ahí eliges tu siguiente paso útil con más claridad."
              }
            ]}
            note="Versión exprés de 60 segundos: 1) Lo nombro («esto es estrés»). 2) No peleo. 3) Siento dónde aprieta y exhalo. 4) Actúo con calma."
          />
          <MythVsEvidenceCard
            title="Permitir la emoción interna frente a tolerar faltas de respeto"
            mythLabel="Confusión habitual con la letra A"
            myth="«Si acepto mi enfado en el paso A de RAIN, entonces tengo que quedarme callado y dejar que pisoteen mi tiempo o mi trabajo»."
            consequence="Rechazar el concepto de aceptación mantiene el bucle de lucha interna y te deja oscilando entre la explosión impulsiva y el silencio resentido."
            evidenceLabel="Práctica psicológica precisa"
            evidence="Aceptar significa reconocer durante treinta segundos que la emoción ya existe dentro de ti para bajar el ruido interno; a continuación puedes expresar un límite externo firme y sereno."
            explanation="En terapias de tercera generación (ACT y MBCT), la aceptación emocional se refiere a la experiencia interna, precisamente para actuar con mayor eficacia sobre la realidad externa."
            source="Tara Brach (RAIN) y Hayes et al. — Terapia de Aceptación y Compromiso (ACT)"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "La próxima vez que sientas una irritación cotidiana menor (una demora, un error técnico o un correo cortante), aplica los cuatro pasos de RAIN en 90 segundos antes de contestar o actuar."
            ]}
            solutionText="Ejemplo real: R («hay irritación y prisa») → A («la dejo estar sin intentar borrarla a la fuerza») → I («la noto como presión en hombros y boca del estómago») → N («es una ola pasajera; ahora elijo responder con claridad y brevedad»)."
            solutionExplanation="Localizar físicamente la emoción suele disolver buena parte de la urgencia impulsiva en menos de dos minutos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Cuerpo, Rutina y RAIN"
            question="En el método RAIN ante una emoción incómoda, ¿qué significa exactamente el paso 'A' (Aceptar / Permitir)?"
            options={[
              "Reconocer honestamente que la emoción ya está aquí sin luchar contra sentirla, para bajar tensión y decidir con claridad",
              "Resignarse pasivamente ante un problema o injusticia laboral sin hacer nada",
              "Distraerse comprando por internet o comiendo rápido frente a una pantalla",
              "Fingir que estás feliz aunque te duela el estómago"
            ]}
            correctIndex={0}
            explanation="Correcto: dejar de negar o combatir la sensación interna evita añadir estrés secundario y abre margen para actuar bien."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-10" accentColor="teal" objective="Aplicar los cuatro pasos de RAIN ante incomodidad emocional cotidiana." />

          {/* CAP 11 */}
          <h2 id="escucha-plena" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-teal-600 shrink-0" /> 11. Escucha plena en conversaciones sin preparar tu respuesta mientras hablas
          </h2>
          <p>
            <strong>Introducción:</strong> Buena parte del día no escuchamos para comprender, sino que esperamos impacientes nuestro turno mientras ensayamos la réplica en la cabeza o miramos de reojo el teléfono. Practicar apenas dos minutos de escucha plena al día transforma la calidad de las conversaciones en casa y en el trabajo.
          </p>
          <p>
            La escucha plena aplica exactamente la misma habilidad que el ancla respiratoria, pero colocada sobre la voz, el ritmo y la expresión de la persona que tienes delante. Cuando notas que tu mente ya empezó a juzgar, aconsejar o redactar una defensa antes de que el otro termine su frase, te das cuenta y regresas a escuchar lo que realmente está diciendo.
          </p>
          <p>
            A menudo subestimamos el efecto terapéutico de sentirnos escuchados sin prisa. Dejar un solo segundo de silencio limpio después de que la otra persona acabe su frase comunica respeto, evita malentendidos y reduce drásticamente el tono defensivo en conversaciones delicadas.
          </p>
          <ProtocolCard
            title="Tres gestos concretos de escucha plena"
            subtitle="Pequeños cambios visibles que devuelven presencia a cualquier conversación importante"
            duration="2–5 min"
            intensity="Relacional"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "1. Retira pantallas de la vista y orienta tu cuerpo",
                detail: "Coloca el teléfono boca abajo y en silencio, gira los hombros hacia quien habla y suelta momentáneamente el teclado.",
                cue: "La postura física envía una señal inmediata de atención genuina."
              },
              {
                label: "2. Deja terminar la frase completa y regala 1 segundo",
                detail: "Resiste el impulso de completar sus palabras; espera un segundo entero al acabar antes de empezar tu turno.",
                cue: "Ese segundo frena interrupciones automáticas y permite asimilar lo escuchado."
              },
              {
                label: "3. Refleja una idea clave antes de opinar",
                detail: "Especialmente si hay desacuerdo, resume en una línea lo esencial («si te entiendo bien, lo que más te preocupa es…»).",
                cue: "Validar que entendiste no te obliga a estar de acuerdo, pero desactiva la pelea."
              }
            ]}
            note="Cinco minutos de atención indivisa construyen más confianza que una hora conversando a medias."
          />
          <MythVsEvidenceCard
            title="Presencia indivisa frente a la ilusión de escuchar en multitarea"
            mythLabel="Distracción que daña vínculos"
            myth="«Sí, sí, sigue hablando que te estoy escuchando» mientras miras un aviso en el reloj inteligente o revisas un mensaje en el móvil."
            consequence="Comunica de forma inequívoca que la otra persona es secundaria, fragmenta la memoria de ambos y empobrece la confianza."
            evidenceLabel="Evidencia en comunicación interpersonal"
            evidence="Silenciar avisos no críticos en casa o retirar el teléfono de la mesa durante conversaciones relevantes para ofrecer presencia real."
            explanation="Estudios sobre «phubbing» (ignorar a alguien por el teléfono) demuestran caídas claras en la empatía percibida y en la satisfacción de pareja, amistad y equipos de trabajo."
            source="Przybylski & Weinstein (2013), Journal of Social and Personal Relationships — Efecto de la presencia del móvil en conversaciones"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "En tu próxima conversación presencial con un familiar, amigo o compañero, haz una pausa consciente de un segundo completo después de que termine de hablar antes de comenzar tu respuesta."
            ]}
            solutionText="Observa cómo ese segundo de silencio evita que te adelantes con soluciones prematuras y suele animar a la otra persona a expresarse con más claridad y calma."
            solutionExplanation="Escuchar sin prisa mejora la calidad de los acuerdos cotidianos y reduce la fatiga que producen las discusiones mal entendidas."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-11" accentColor="teal" objective="Practicar escucha atenta sin pantallas ni interrupciones automáticas." />

          {/* CAP 12 */}
          <h2 id="micro-pausas-trabajo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-teal-600 shrink-0" /> 12. Micro-pausas entre reuniones y antes de abrir notificaciones
          </h2>
          <p>
            <strong>Introducción:</strong> Saltar de una videollamada intensa directamente a un chat de trabajo arrastra el residuo de estrés de la reunión anterior sobre la tarea siguiente. Sesenta segundos de pausa analógica entre bloques protegen tu claridad mental durante toda la tarde.
          </p>
          <p>
            La investigación sobre neurociencia laboral ha mostrado que encadenar reuniones sin descanso eleva de forma acumulativa la actividad beta asociada al estrés y reduce la capacidad de concentración en las horas finales del día. El problema rara vez es trabajar ocho horas, sino hacerlo sin ni un solo punto y aparte entre estímulos.
          </p>
          <p>
            Una micro-pausa eficaz no consiste en cambiar de una hoja de cálculo a las redes sociales ni a las noticias: eso sigue exigiendo procesamiento visual y emocional a los mismos circuitos. Consiste en despegar la mirada de la pantalla durante un minuto, aflojar el cuerpo y volver eligiendo una sola prioridad concreta. Practícalo ahora con este temporizador de sesenta segundos.
          </p>
          <RoutineTimerCard
            title="Micro-pausa analógica entre reuniones (60 segundos)"
            subtitle="Reinicio rápido de vista, cuerpo y foco antes de abrir la siguiente tarea"
            accentColor="teal"
            items={[
              {
                name: "1. Mirada lejana por la ventana",
                durationSeconds: 20,
                cue: "Levántate un instante si puedes y enfoca un objeto situado a más de seis metros para descansar la vista."
              },
              {
                name: "2. Dos exhalaciones largas soltando hombros",
                durationSeconds: 20,
                cue: "Inhala cómodo por la nariz y exhala despacio dejando caer el peso de los brazos y la mandíbula."
              },
              {
                name: "3. Elección de una única prioridad",
                durationSeconds: 20,
                cue: "Pregúntate en silencio: «¿cuál es la única tarea relevante que quiero cuidar en los próximos 30 minutos?»."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Pausa sin pantallas frente al descanso falso en redes o correo"
            mythLabel="Descanso engañoso"
            myth="Aprovechar cinco minutos libres entre reuniones para revisar correos pendientes, chats grupales o titulares de noticias."
            consequence="El sistema atencional nunca baja revoluciones y llegas a media tarde con niebla mental, irritabilidad y sensación de saturación."
            evidenceLabel="Higiene cognitiva basada en evidencia"
            evidence="Insertar un minuto completamente analógico —sin ninguna pantalla delante— cada 50 a 60 minutos de trabajo concentrado."
            explanation="Estudios de Microsoft Human Factors Lab con electroencefalografía muestran que breves pausas de desconexión entre videollamadas evitan la acumulación de estrés y mejoran el rendimiento posterior."
            source="Microsoft Human Factors Lab (2021) — Impacto de las pausas entre reuniones en el estrés cerebral"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Programa hoy dos micro-pausas analógicas de 60 segundos entre bloques de trabajo (una antes de comer y otra a media tarde) usando una nota discreta o recordatorio silencioso."
            ]}
            solutionText="Anclaje recomendado: al colgar una reunión o cerrar una tarea importante, levántate 60 segundos, mira lejos por la ventana, haz dos exhalaciones lentas y solo después abre el correo."
            solutionExplanation="Cuidar las transiciones entre bloques evita arrastrar tensión acumulada y te permite terminar la jornada con mucha más energía disponible."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-12" accentColor="teal" objective="Limpiar residuo de estrés entre reuniones con pausas analógicas de 60 segundos." />

          {/* CAP 13 */}
          <h2 id="mindfulness-trauma-sensible" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 13. Mindfulness sensible al trauma: cuándo usar anclas externas
          </h2>
          <p>
            <strong>Introducción:</strong> Aunque la atención plena beneficia a muchísimas personas, ninguna práctica funciona igual para todo el mundo ni en cualquier momento vital. En personas con historia de trauma, duelos recientes o ansiedad muy alta, cerrar los ojos y dirigir la atención hacia dentro puede resultar abrumador o disparar sensaciones de inseguridad.
          </p>
          <p>
            El enfoque moderno de <strong>mindfulness sensible al trauma</strong> —desarrollado por el psicoterapeuta David Treleaven— parte de una premisa clara: la práctica debe estar siempre al servicio de tu seguridad y autonomía, nunca al revés. Cuando alguien siente vértigo, despersonalización, opresión intensa o recuerdos intrusivos al meditar en silencio, forzar la permanencia dentro del ejercicio empeora el cuadro en lugar de aliviarlo.
          </p>
          <p>
            Adaptar la práctica de forma segura es sencillo y respetuoso: mantén los ojos abiertos mirando un entorno estable, apoya la atención en anclas externas como los sonidos de la sala o el tacto de un objeto liso, permite el movimiento suave y recuerda en todo momento que detenerte cuando quieras es una decisión sabia. Si resurgen recuerdos traumáticos persistentes, el espacio adecuado para trabajarlos es una psicoterapia especializada.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Práctica Estándar</th>
                  <th className="p-3.5">Adaptación Trauma-Sensible</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5">Ojos cerrados obligatorios</td><td className="p-3.5">Ojos abiertos orientados a un punto neutro y seguro del entorno</td></tr>
                <tr><td className="p-3.5">Foco interno en respiración o pecho</td><td className="p-3.5">Ancla externa en sonidos, vista de objetos reales o pies firmes en el suelo</td></tr>
                <tr><td className="p-3.5">Quedarse quieto pase lo que pase</td><td className="p-3.5">Permiso absoluto para moverse, caminar despacio o parar la sesión</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Principios de práctica trauma-sensible y retorno seguro"
            subtitle="Cómo mantener siempre el control y permanecer dentro de tu ventana de tolerancia"
            duration="Según necesidad"
            intensity="Seguridad prioritaria"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "El control de la sesión es siempre tuyo",
                detail: "Puedes modificar postura, duración, ancla o pausar el ejercicio en cualquier segundo sin explicaciones ni culpa.",
                cue: "La elección consciente devuelve sensación de seguridad al sistema nervioso."
              },
              {
                label: "Si sube malestar intenso, orienta la atención hacia fuera",
                detail: "Abre los ojos, gira despacio la cabeza, nombra en silencio tres objetos reales de la habitación y apoya las manos sobre la mesa o pared.",
                cue: "El entorno presente confirma físicamente que ahora mismo estás a salvo."
              },
              {
                label: "Usa movimiento suave si estar quieto agobia",
                detail: "Levántate, sacude despacio los brazos o camina dos minutos notando el suelo bajo tus pasos en lugar de insistir sentado.",
                cue: "El movimiento regulado descarga activación atrapada."
              },
              {
                label: "Busca acompañamiento clínico si resurgen recuerdos perturbadores",
                detail: "Si la práctica despierta de forma repetida flashes traumáticos, disociación o angustia prolongada, pausa los ejercicios en solitario y consulta a un psicoterapeuta especializado.",
                cue: "La terapia informada en trauma ofrece el sostén que una práctica individual no cubre."
              }
            ]}
            note="Tú mandas sobre la herramienta; jamás la herramienta sobre ti."
          />
          <MythVsEvidenceCard
            title="Seguridad y elección frente a «aguantar» dentro de una meditación"
            mythLabel="Creencia peligrosa"
            myth="Aguantar quince minutos con mareo, sensación de irrealidad o angustia creciente pensando que «atravesarlo forma parte del proceso espiritual»."
            consequence="Forzarte fuera de tu ventana de tolerancia sensibiliza al sistema nervioso, refuerza el miedo corporal y puede agravar síntomas de ansiedad o trauma."
            evidenceLabel="Criterio clínico trauma-sensible"
            evidence="Detener de inmediato, abrir los ojos, orientarte visualmente hacia el espacio actual, mover manos o caminar suavemente, y ajustar futuras prácticas a anclas externas breves."
            explanation="La literatura sobre efectos adversos en meditación confirma que respetar la ventana de tolerancia y ofrecer opciones de ancla externa protege al practicante sin perder beneficios."
            source="David Treleaven, Trauma-Sensitive Mindfulness (2018) y Britton et al. (2021), Clinical Psychological Science"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Prueba hoy 2 minutos de práctica con los ojos completamente abiertos, dejando la mirada descansada sobre una ancla visual neutra y agradable (una planta, una taza o la luz en una pared)."
            ]}
            solutionText="Observa que puedes notar colores, formas y distancia espacial con total calma sin necesidad de cerrar los ojos. Cuando la mente se vaya a un pendiente, vuelve suavemente a mirar ese objeto."
            solutionExplanation="Practicar con ojos abiertos aporta sensación de seguridad y facilita trasladar la atención plena a la vida real diurna."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-13" accentColor="teal" objective="Aplicar adaptaciones trauma-sensibles dando prioridad a anclas externas y elección." />

          {/* CAP 14 */}
          <h2 id="evitar-abandono" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-teal-600 shrink-0" /> 14. Por qué abandonamos la práctica y cómo evitar la racha perfecta
          </h2>
          <p>
            <strong>Introducción:</strong> El perfeccionismo sabotea muchísimos más hábitos que la pereza. Cuando una semana complicada te impide practicar dos días, el pensamiento todo-o-nada susurra «ya rompí la racha, empezaré el mes que viene». La regla de <strong>no fallar dos veces seguidas</strong> o retomar con una micro-sesión de dos minutos mantiene el hábito vivo durante años.
          </p>
          <p>
            Muchas aplicaciones gamificadas convierten una herramienta de calma en otra fuente de presión: contadores de rachas que vuelven a cero, medallas y notificaciones culpabilizadoras. Si terminas agobiado porque hoy solo pudiste hacer dos minutos imperfectos, la llamada «sobrecarga de calma» ha secuestrado exactamente el alivio que buscabas.
          </p>
          <p>
            Practicar cuatro o cinco días por semana —alrededor de veinte días al mes— con flexibilidad y buen trato produce resultados mucho más profundos que diez días perfectos seguidos de seis meses de abandono. Un breve diario de dos líneas sin notas ni puntuaciones te ayuda a celebrar la constancia real.
          </p>
          <EditorialTemplateCard
            title="Diario mínimo de atención plena (sin culpa ni rachas punitivas)"
            category="Registro semanal"
            accentColor="teal"
            template={`SEMANA DEL: [fecha]
META REALISTA: 4 a 6 días esta semana (incluso 2 minutos cuentan como día practicado)

• Día: [Lunes] | Duración: [5 min / 2 min exprés]
  Ancla usada: [respiración / pies / sonidos / caminata]
  Qué noté en una frase sin juzgar: [ej. «mucha prisa al inicio, solté hombros al minuto 3»]

• Día difícil (versión de emergencia):
  Si hoy fue imposible sentarme 5 min, hago 60 segundos de pausa en la ducha o al acostarme y lo cuento como hábito vivo.

BALANCE DEL MES (≥ 20 días de 30 = hábito consolidado):
Días practicados: ___ / 30  |  Ajuste amable para el mes siguiente: _______________`}
            usageTip="Guárdalo en una libreta de mesita o en las notas del móvil. Si pasas un día en blanco, no recuperes el doble al día siguiente: simplemente haz tus 2 a 5 minutos habituales."
          />
          <MythVsEvidenceCard
            title="Consistencia flexible frente al perfeccionismo de la racha perfecta"
            mythLabel="Sobrecarga de calma"
            myth="«Hoy solo hice dos minutos y estaba medio dormido; ayer fallé, así que ya arruiné el mes entero»."
            consequence="La autoexigencia rígida genera el mismo estrés y culpa que querías reducir, empujándote a abandonar del todo."
            evidenceLabel="Evidencia en formación de hábitos"
            evidence="Dos minutos imperfectos en una jornada caótica mantienen activo el circuito del hábito y protegen tu identidad de persona que cuida su atención."
            explanation="Los estudios de Phillippa Lally sobre formación de hábitos demuestran que faltar un día aislado no perjudica significativamente la consolidación a largo plazo siempre que se retome con sencillez."
            source="Lally et al. (2010), European Journal of Social Psychology — How are habits formed"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Define ahora mismo tu versión de emergencia para días imposibles (por ejemplo: 60 segundos de respiración tranquila en la ducha o apoyando los pies en el suelo al despertar)."
            ]}
            solutionText="Mi suelo mínimo de emergencia: «En días de caos total, hago 60 segundos de pausa soltando mandíbula y hombros antes de dormir; con eso mantengo encendido el hábito sin culpa»."
            solutionExplanation="Contar con un suelo mínimo de sesenta segundos elimina la excusa del todo-o-nada durante semanas exigentes."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Trabajo, Seguridad y Continuidad"
            question="¿Cuál es la mejor respuesta si un día de mucho estrés notas ansiedad al cerrar los ojos para practicar y además rompiste tu racha ayer?"
            options={[
              "Practicar solo 2–3 minutos con ojos abiertos mirando una ancla externa segura, sin culpa ni exigencia de perfección",
              "Obligarte 30 minutos con ojos cerrados aunque empeore tu angustia",
              "Abandonar por completo hasta el mes próximo",
              "Revisar el correo entre pausa y pausa para no aburrirte"
            ]}
            correctIndex={0}
            explanation="Exacto: seguridad trauma-sensible mediante ancla externa y continuidad flexible sin perfeccionismo."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-14" accentColor="teal" objective="Mantener constancia flexible evitando perfeccionismo y culpa." />

          {/* CAP 15 */}
          <h2 id="plan-30-dias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-teal-600 shrink-0" /> 15. Plan de 30 días en 5 minutos diarios acoplado a tu rutina real
          </h2>
          <p>
            <strong>Introducción:</strong> Este plan progresa de forma amable semana tras semana dedicando exactamente cinco minutos formales al día más un único gesto informal. No necesitas cambiar tus horarios de sueño, comprar accesorios ni descargar aplicaciones de pago para construir una base sólida.
          </p>
          <p>
            La arquitectura en cuatro semanas evita el error más común al empezar: intentar aplicar a la vez respiración, escaneo corporal, alimentación consciente, RAIN y escucha plena desde el lunes por la mañana. Al incorporar una sola herramienta principal cada siete días, cada recurso tiene espacio real para asentarse antes de sumar el siguiente.
          </p>
          <p>
            Al completar el día treinta no habrás alcanzado una calma robótica ni una vida libre de problemas —eso no existe—, pero sí tendrás algo mucho más valioso: un repertorio cotidiano de cinco minutos capaz de devolverte claridad, presencia y margen de respuesta cuando el día se acelera.
          </p>
          <ProtocolCard
            title="Progresión práctica de 4 semanas × 5 minutos diarios"
            subtitle="Una técnica formal y una micro-rutina informal por semana para consolidar sin saturarte"
            duration="30 días (5 min/día)"
            intensity="Progresiva"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Semana 1 — Base estable y ancla favorita",
                detail: "5 minutos diarios sentado (o caminando) con ancla en pies, sonidos o respiración natural + ducha o café matutino sin teléfono.",
                cue: "Objetivo único: encajar el horario y celebrar cada retorno amable."
              },
              {
                label: "Semana 2 — Cuerpo y saciedad",
                detail: "5 minutos de escaneo corporal desde la frente hasta los pies + regla de los tres primeros bocados en tu comida principal.",
                cue: "Aprende a detectar tensión en mandíbula y hombros a mitad del día."
              },
              {
                label: "Semana 3 — Pensamientos y pausas laborales",
                detail: "5 minutos practicando etiquetado mental neutro («planificando», «recordando») + dos micro-pausas analógicas de 60 segundos entre tareas.",
                cue: "Recupera margen entre reuniones antes de abrir el correo."
              },
              {
                label: "Semana 4 — Emociones y relaciones",
                detail: "5 minutos de práctica libre (ancla, caminata o RAIN ante estrés) + dos minutos diarios de escucha plena con pantallas fuera de la mesa.",
                cue: "Al cerrar el mes, elige las dos prácticas que mejor encajen en tu vida."
              }
            ]}
            note="Cumplir ≥ 20 días de 30 ya representa un mes excelente; si una semana fue difícil, repite esa misma semana sin presión."
          />
          <MythVsEvidenceCard
            title="Progresión gradual frente a cambiar toda tu vida el lunes"
            mythLabel="Saturación inicial"
            myth="Intentar implementar escaneo corporal, caminata consciente, escucha plena, alimentación atenta y veinte minutos de meditación desde el primer día."
            consequence="El exceso de reglas nuevas consume demasiada energía mental y provoca agotamiento y abandono antes de llegar al miércoles."
            evidenceLabel="Implementación escalonada"
            evidence="Una única práctica formal de cinco minutos y un gesto informal suave por semana durante cuatro semanas consecutivas."
            explanation="Introducir un cambio por bloque reduce la fricción cognitiva y permite que cada gesto se vuelva automático antes de añadir el siguiente."
            source="Principios de cambio conductual gradual — BJ Fogg (Tiny Habits) y programas MBSR estructurados"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Anota hoy en tu calendario o libreta la hora exacta, el lugar y la rutina previa de tus próximos 7 días de Semana 1 (solo 5 minutos)."
            ]}
            solutionText="Compromiso concreto de Semana 1: «De lunes a sábado, a las 08:15 justo después de servir mi café, me siento 5 minutos en la silla del salón con el temporizador suave antes de abrir el ordenador»."
            solutionExplanation="Definir cuándo y dónde (intención de implementación) multiplica notablemente la probabilidad de cumplir el plan sin pelear con la fuerza de voluntad."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Hábito Integrado"
            question="¿Qué enfoque garantiza mejor éxito al iniciar un plan de mindfulness de 30 días teniendo jornada laboral intensa?"
            options={[
              "Enganchar 5 minutos diarios a una rutina fija existente e incorporar solo un ajuste informal suave por semana",
              "Empezar directamente con 45 minutos en postura estricta al amanecer",
              "Descargar 4 aplicaciones distintas y competir por rachas",
              "Practicar únicamente cuando tengas vacaciones"
            ]}
            correctIndex={0}
            explanation="Correcto: dosis mínima viable anclada a rutina y progresión semanal gradual."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-15" accentColor="teal" objective="Completar la estructura real de 30 días en 5 minutos diarios sin sobrecarga." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 6 Guiones y Plantillas Prácticas de Mindfulness
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas editoriales listas para copiar en tus notas del móvil o imprimir en papel: cómo elegir práctica según tu día, apilamiento de hábitos, tarjeta RAIN, plan de 4 semanas, chequeo trauma-sensible y registro mensual sin culpa.
          </p>

          <EditorialTemplateCard
            title="1. Guía rápida para elegir práctica según tu tiempo e inquietud"
            category="Principiante • Selector diario"
            accentColor="teal"
            template={`¿CUÁNTO TIEMPO Y CALMA TENGO HOY?

• Menos de 3 minutos disponibles (jornada a tope):
  → Micro-pausa de 60 segundos: mirar lejos por la ventana + 2 exhalaciones largas soltando hombros y mandíbula.

• 5 minutos disponibles, pero inquietud alta (≥ 7/10) o agobio sentado:
  → Caminata consciente de 5 minutos sintiendo talón-planta-dedos, o escaneo en silla con ojos abiertos y ancla en sonidos.

• 5 minutos disponibles con calma moderada (≤ 6/10):
  → Sesión clásica de 5 minutos sentado con ancla en respiración natural, pies en el suelo o conteo suave del 1 al 10.`}
            usageTip="Pega esta nota al principio de tu cuaderno o notas fijadas para no perder tiempo decidiendo qué hacer en días saturados."
          />

          <EditorialTemplateCard
            title="2. Plantilla de apilamiento de hábitos (Disparador + 5 min)"
            category="Principiante • Rutina diaria"
            accentColor="teal"
            template={`MI MAPA DIARIO DE APILAMIENTO DE HÁBITOS

• MAÑANA (práctica formal de 5 min):
  Después de [preparar el café / lavarme los dientes],
  me siento 5 minutos en [mi silla] con ancla en [pies / respiración / sonidos] antes de mirar el móvil.

• MEDIODÍA (alimentación consciente):
  Justo antes del primer bocado,
  hago 5 segundos de pausa visual y poso el cubierto durante los 3 primeros bocados sin pantalla.

• CIERRE DE JORNADA (transición):
  Al apagar el ordenador o llegar a casa,
  dedico 60 segundos a soltar mandíbula, hombros y hacer dos exhalaciones lentas antes de pasar a la tarde.`}
            usageTip="Rellena únicamente los corchetes con hábitos que ya realizas casi todos los días de forma automática."
          />

          <EditorialTemplateCard
            title="3. Tarjeta de bolsillo del protocolo RAIN para momentos tensos"
            category="Intermedio • Regulación emocional"
            accentColor="teal"
            template={`TARJETA RAIN DE 90 SEGUNDOS

R — RECONOZCO:
«Ahora mismo noto [impaciencia / frustración / miedo / cansancio] presente en mí.»

A — ACEPTO / PERMITO:
«No lucho por borrar esta sensación en este segundo; ya está aquí y puedo respirar con ella.»

I — INVESTIGO CON AMABILIDAD:
«La siento físicamente en [hombros / pecho / garganta / estómago]. ¿Qué necesito ahora mismo?»

N — NO ME IDENTIFICO:
«Esto es un estado emocional pasajero, no define quién soy ni es una orden urgente de respuesta.»`}
            usageTip="Guárdala como nota fijada o captura en tu teléfono para leerla con calma antes de contestar un mensaje que te ha irritado."
          />

          <EditorialTemplateCard
            title="4. Plan imprimible progresivo de 4 semanas × 5 minutos"
            category="Intermedio • Plan 30 días"
            accentColor="teal"
            template={`PLAN PROGRESIVO DE 30 DÍAS (5 MINUTOS DIARIOS)

• SEMANA 1 — Fundamentos
  Formal (5 min): Ancla en respiración, pies o sonidos con retornos amables.
  Informal (0 min extra): Ducha o café matutino sin teléfono.

• SEMANA 2 — Cuerpo y saciedad
  Formal (5 min): Escaneo corporal descendente en silla (frente → pies).
  Informal (0 min extra): Regla de los 3 primeros bocados atentos.

• SEMANA 3 — Mente y trabajo
  Formal (5 min): Práctica con etiquetado mental neutro («planificando», «recordando»).
  Informal (1 min): Dos micro-pausas analógicas entre reuniones o bloques.

• SEMANA 4 — Emociones y vínculos
  Formal (5 min): Elección libre diaria (ancla, caminata consciente o RAIN).
  Informal (2 min): Escucha plena diaria con pantallas fuera de la vista.`}
            usageTip="Imprímelo y colócalo junto a tu escritorio o nevera. Marca cada día cumplido con un simple círculo sin exigir perfección."
          />

          <EditorialTemplateCard
            title="5. Checklist de adaptación trauma-sensible antes de practicar"
            category="Intermedio • Seguridad práctica"
            accentColor="teal"
            template={`CHEQUEO DE PRÁCTICA SEGURA (TRAUMA-SENSIBLE)

1. ¿Me siento cómodo hoy cerrando los ojos?
   → Si no: mantengo ojos abiertos mirando un punto neutro y agradable del cuarto.

2. ¿Observar la respiración me resulta tranquilo o me agobia?
   → Si me agobia: cambio a sonidos del entorno, tacto de manos/pies o caminata suave.

3. ¿Siento vértigo, despersonalización o recuerdos perturbadores?
   → Detengo la sesión al instante, miro 3 objetos reales a mi alrededor, muevo despacio las manos o bebo agua.

4. Regla de cuidado clínico:
   → Si los recuerdos difíciles se repiten con frecuencia, suspendo la práctica en solitario y busco acompañamiento psicoterapéutico especializado.`}
            usageTip="Revísalo antes de empezar si atraviesas una etapa de estrés intenso, duelo reciente o sensibilidad corporal elevada."
          />

          <EditorialTemplateCard
            title="6. Registro mensual flexible sin culpa (meta ≥ 20 días de 30)"
            category="Intermedio-Avanzado • Continuidad"
            accentColor="teal"
            template={`BALANCE MENSUAL DE ATENCIÓN PLENA (SIN RACHAS PUNITIVAS)

Mes: [____________]   Meta realista: ≥ 20 días practicados (de 30)

• Días de práctica completa (5 min): ___
• Días de versión de emergencia (60–120 s): ___
• Total del mes: ___ / 30 días

LECTURA AMABLE DEL RESULTADO:
• Si sumas ≥ 20 días: hábito sólido y vivo sin necesitar perfección diaria.
• Si sumas 10–19 días: el hábito está en marcha; simplifica el disparador matutino.
• Si sumas ≤ 9 días: reduce temporalmente a 2 minutos fijos tras una rutina invariable.

Una cosa pequeña que sí noté este mes gracias a pausar:
______________________________________________________________`}
            usageTip="Haz este balance de dos minutos el último domingo de cada mes para ajustar tu rutina con cariño en lugar de abandonarla."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> Glosario de Mindfulness Práctico (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="teal" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-teal-600 shrink-0" /> Preguntas Frecuentes sobre Mindfulness Práctico
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-teal-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Recursos académicos y clínicos recomendados</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.apa.org/topics/mindfulness/meditation" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">American Psychological Association (APA) — Mindfulness meditation: A research-proven way to reduce stress <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.nhs.uk/mental-health/self-help/tips-and-support/mindfulness/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">NHS (UK) — Mindfulness para el bienestar cotidiano <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.umassmemorialhealthcare.org/umass-memorial-center-mindfulness" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">UMass Memorial Center for Mindfulness — Historia clínica de MBSR <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Refuerza tu descanso y manejo emocional:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/optimizacion-sueno" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-teal-600 hover:bg-teal-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Arquitectura del Sueño
                </Link>
                <Link href="/guias/primeros-auxilios-emocionales" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-teal-700 bg-teal-100 hover:bg-teal-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Primeros Auxilios Emocionales
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-04-19" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="mindfulness-practico" category="bienestar" />
      </main>
    </div>
  );
}
