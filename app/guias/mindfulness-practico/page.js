import Link from 'next/link';
import Image from 'next/image';
import {
  Brain, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Compass, Wind, Activity, Sparkles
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
  { term: "Apilamiento de Hábitos", definition: "Anclar una práctica breve justo después de una rutina diaria ya consolidada.", example: "Después de lavarme los dientes -> 3 min de pausa" },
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
    "dateModified": "2026-12-06",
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
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • 5 Minutos/Día • 6 Herramientas</span>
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
              <div className="font-black text-white text-base">6 Scripts + Plan</div>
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
            <a href="#proyectos" className="text-teal-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Scripts y Plantillas</a>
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
            <strong>Introducción:</strong> Mindfulness es entrenamiento atencional básico: darte cuenta de dónde está tu mente en este instante y elegir adónde devolverla, en lugar de pasar doce horas reaccionando en piloto automático a cada notificación o pensamiento molesto.
          </p>
          <CodeBlock
            code={`// Definicion secular sin rodeos
const mindfulness = {
  noEs: ["poner la mente vacia", "aceptar injusticias sin defenderte", "evadir responsabilidades"],
  siEs: ["notar distracciones rapido", "bajar reactividad impulsiva", "elegir tu respuesta con calma"]
};
console.log(mindfulness.siEs);`}
            language="javascript"
            title="definicion_secular.js"
            output='["notar distracciones rapido","bajar reactividad impulsiva","elegir tu respuesta con calma"]'
          />
          <CodeBlock
            code={`// Beneficio medible en una semana ocupada
const cambioPractico = "Ganar 2 segundos entre el comentario hiriente o correo urgente y tu contestacion";
console.log(cambioPractico);`}
            language="javascript"
            title="espacio_estimulo_respuesta.js"
          />
          <MistakeCard
            title="Creer que mindfulness te volverá pasivo o resignado ante problemas reales"
            language="bash"
            wrongCode={`# "Si practico atencion plena tengo que sonreir y aguantar abusos laborales"`}
            errorText="Confunde claridad mental con sumisión."
            fixedCode={`# Ver el problema con menos niebla emocional permite poner limites mucho mas firmes y eficaces`}
            explanation="La calma lúcida te ayuda a actuar mejor, no a rendirte."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Identifica una situación diaria en la que actúas siempre en piloto automático y te gustaría ganar dos segundos de pausa (ejemplo: abrir el móvil nada más sonar una alerta)."
            ]}
            solutionCode={`// Objetivo elegido = una pausa de 1 respiracion antes de desbloquear el telefono al despertar.`}
            language="javascript"
            solutionExplanation="Los beneficios se ven primero en pequeñas decisiones cotidianas."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-01" accentColor="teal" objective="Entender el mindfulness como entrenamiento práctico de atención sin misticismo." />

          {/* CAP 02 */}
          <h2 id="mito-mente-en-blanco" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-teal-600 shrink-0" /> 2. El gran mito de la mente en blanco: por qué distraerse es entrenar
          </h2>
          <p>
            <strong>Introducción:</strong> El motivo número uno por el que la gente abandona en el día dos es pensar: "No sirvo para esto, no paro de pensar en el trabajo". Tu cerebro fabrica pensamientos igual que el corazón bombea sangre; la meta no es apagarlo, sino notar que te fuiste y regresar sin enfadarte.
          </p>
          <CodeBlock
            code={`// El ciclo completo de UNA repeticion mental exitosa
const repeticionAtencional = [
  "1. Foco puesto en el ancla (ej. aire al respirar)",
  "2. La mente divaga hacia un pendiente (NORMAL)",
  "3. Descubres que te fuiste (EXITO DEL ENTRENO)",
  "4. Vuelves amablemente al ancla sin regañarte"
];
console.log(repeticionAtencional[2]);`}
            language="javascript"
            title="ciclo_repeticion_mental.js"
            output="3. Descubres que te fuiste (EXITO DEL ENTRENO)"
          />
          <CodeBlock
            code={`// Comparacion fisica clara
function repeticionesCompletadas(vecesQueTeDistrajisteYVolviste) {
  return \`Completaste \${vecesQueTeDistrajisteYVolviste} flexiones de atencion\`;
}
console.log(repeticionesCompletadas(14));`}
            language="javascript"
            title="contador_flexiones_atencion.js"
          />
          <MistakeCard
            title="Terminar la sesión frustrado porque pensaste mucho durante los 5 minutos"
            language="bash"
            wrongCode={`# "Soy un desastre, me distraje 25 veces, no vuelvo a intentarlo"`}
            errorText="Juzgar la distracción como fracaso desincentiva exactamente el momento más valioso del aprendizaje."
            fixedCode={`# Notaste 25 veces que estabas en piloto automatico: entrenaste 25 retornos`}
            explanation="Volver con amabilidad consolida el hábito; volver con rabia añade tensión."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Siéntate 2 minutos mirando el segundero de un reloj o notando tu respiración; cuenta mentalmente cuántas veces regresas con calma cada vez que surge un pensamiento."
            ]}
            solutionCode={`// Cambiar la pregunta de "¿pense cero?" a "¿cuantas veces me di cuenta y volvi?" transforma la practica.`}
            language="javascript"
            solutionExplanation="Redefinir qué es hacerlo bien elimina la frustración del principiante."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-02" accentColor="teal" objective="Desmontar el mito de dejar la mente vacía valorando cada retorno consciente." />

          {/* CAP 03 */}
          <h2 id="pausa-minima-5-min" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-teal-600 shrink-0" /> 3. La pausa mínima viable: sesiones reales de 3 a 5 minutos
          </h2>
          <p>
            <strong>Introducción:</strong> Intentar empezar con 30 minutos a las 6 de la mañana es la receta perfecta para abandonar el jueves. Empezar con 3 a 5 minutos encaja en cualquier agenda real y crea adherencia sólida antes de ampliar tiempo si algún día te apetece.
          </p>
          <CodeBlock
            code={`// Guion minuto a minuto de una sesion real de 5 minutos
const sesion5Min = {
  min1: "Acomoda espalda, suelta hombros y oye dos sonidos del cuarto",
  min2_a_4: "Observa entrada y salida natural del aire sin forzarla; vuelve cuando divagues",
  min5: "Abre la atencion a todo el cuerpo sentado y mueve despacio manos antes de seguir"
};
console.log(Object.keys(sesion5Min).length);`}
            language="javascript"
            title="guion_exacto_5_minutos.js"
            output="3"
          />
          <CodeBlock
            code={`// Temporizador limpio sin voces intrusivas
const reglaAlarma = { vibracionSuave: true, tonoEstridente: false, modoNoMolestar: true };
console.log(reglaAlarma);`}
            language="javascript"
            title="configurar_temporizador_simple.js"
          />
          <MistakeCard
            title="Mirar el móvil cada 40 segundos para comprobar cuánto falta de los 5 minutos"
            language="bash"
            wrongCode={`# Abrir un ojo para ver si el reloj marca 4:12 o 1:05`}
            errorText="Alimenta la ansiedad de espera e impide practicar."
            fixedCode={`# Poner temporizador boca abajo con sonido suave y confiar en que sonara al terminar`}
            explanation="Confiar en la alarma libera la necesidad de vigilar la hora."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Elige un disparador fijo de tu mañana o tarde (después de preparar tu bebida caliente o al sentarte ante el escritorio) para hacer 5 minutos hoy."
            ]}
            solutionCode={`// Regla "despues de X, hago 5 min de pausa" multiplica la constancia sin recordatorios pesados.`}
            language="javascript"
            solutionExplanation="Los hábitos nuevos sobreviven cuando se enganchan a hábitos viejos."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-03" accentColor="teal" objective="Ejecutar sesiones mínimas viables de 5 minutos integradas en la agenda." />

          {/* CAP 04 */}
          <h2 id="postura-practica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 4. Postura cómoda y despierta sin dolor de rodillas ni cojines caros
          </h2>
          <p>
            <strong>Introducción:</strong> No necesitas postura de loto ni comprar bancos de madera especiales. Una silla corriente de oficina o cocina con ambos pies firmes en el suelo y espalda erguida sin rigidez es ideal. Si estás agotado y te tumbas en la cama, lo más probable es quedarte dormido (útil para dormir, distinto de entrenar atención despierta).
          </p>
          <CodeBlock
            code={`const posturaEnSilla = {
  pies: "apoyados planos en el suelo sin cruzar piernas",
  espalda: "recta pero comoda, apoyada si tienes molestia lumbar",
  hombrosYManos: "hombros caidos lejos de orejas; manos apoyadas sobre muslos",
  mirada: "ojos cerrados suave O mirada descansada a 1 metro en el suelo"
};
console.log(posturaEnSilla.pies);`}
            language="javascript"
            title="postura_comoda_silla.js"
          />
          <CodeBlock
            code={`// Ajuste rapido si tienes dolor de espalda o fatiga
const ajusteDolor = "Apoyar completamente zona lumbar o practicar caminando despacio 5 minutos";
console.log(ajusteDolor);`}
            language="javascript"
            title="adaptacion_postural.js"
          />
          <MistakeCard
            title="Soportar un calambre agudo en el tobillo creyendo que moverse arruina la práctica"
            language="bash"
            wrongCode={`# Quedarse rigido aguantando dolor fisico intenso para "tener disciplina"`}
            errorText="El dolor agudo innecesario no entrena mejor la atención."
            fixedCode={`# Cambiar de postura lentamente observando el propio movimiento con atencion`}
            explanation="El mindfulness busca conciencia amable, no tortura postural."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Ajusta tu silla actual apoyando pies planos, soltando hombros y relajando la lengua dentro de la boca durante 30 segundos."
            ]}
            solutionCode={`// Soltar la mandibula y bajar la lengua del paladar suele relajar automaticamente cuello y sienes.`}
            language="javascript"
            solutionExplanation="Pequeños micro-ajustes desactivan tensión acumulada en minutos."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-04" accentColor="teal" objective="Adoptar una postura erguida, indolora y sostenible en cualquier silla o de pie." />

          {/* CAP 05 */}
          <h2 id="ancla-respiratoria" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wind className="w-8 h-8 text-teal-600 shrink-0" /> 5. El ancla en la respiración y alternativa externa para quien se agobia
          </h2>
          <p>
            <strong>Introducción:</strong> La respiración suele usarse como ancla porque siempre te acompaña, no porque sea obligatoria. Si al observar tu respiración sientes presión, ahogo o incomodidad, cambia tranquilamente al ancla de sonidos ambientales o contacto de manos/pies.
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
                <tr><td className="p-3.5 font-bold">Respiración Natural</td><td className="p-3.5">Aire en fosas nasales o sube/baja abdominal</td><td className="p-3.5">Cuando resulta neutra y agradable</td></tr>
                <tr><td className="p-3.5 font-bold">Contacto Táctil</td><td className="p-3.5">Peso del cuerpo en silla y pies en el suelo</td><td className="p-3.5">Si notar la respiración genera ansiedad</td></tr>
                <tr><td className="p-3.5 font-bold">Sonidos Externos</td><td className="p-3.5">Capas de sonido cercano y lejano sin juzgar</td><td className="p-3.5">Entornos ruidosos o sobrecarga mental</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Selector inteligente de ancla atencional
function elegirAncla(incomodaRespirar, entornoRuidoso) {
  if (incomodaRespirar) return "pies_y_manos_tactil";
  if (entornoRuidoso) return "sonidos_sin_etiquetar_molestia";
  return "respiracion_natural_sin_forzar";
}
console.log(elegirAncla(true, false));`}
            language="javascript"
            title="selector_ancla_segura.js"
            output="pies_y_manos_tactil"
          />
          <CodeBlock
            code={`// Conteo discreto 1-10 para dias de mucha dispersion mental
const conteoSuave = "Inhalas normal, exhalas normal (1)... hasta 10 y reinicias en 1";
console.log(conteoSuave);`}
            language="javascript"
            title="conteo_suave_1_a_10.js"
          />
          <MistakeCard
            title="Manipular forzadamente la respiración creyendo que debes respirar profundo todo el rato"
            language="bash"
            wrongCode={`# Tomar bocanadas enormes cada 3 segundos mientras observas la respiracion`}
            errorText="Puede marear ligeramente y convierte una observación pasiva en esfuerzo físico."
            fixedCode={`# Dejar que el cuerpo respire solo, como cuando lees tranquilo, y limitarte a observarlo`}
            explanation="El truco es notar cómo ocurre la respiración espontánea sin dirigirla."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Prueba 2 minutos observando el contacto de tus pies con el suelo y compara si te resulta más cómodo que observar la nariz."
            ]}
            solutionCode={`// Tener al menos dos anclas favoritas evita quedar bloqueado en un mal dia.`}
            language="javascript"
            solutionExplanation="La flexibilidad hace que la práctica dure años."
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
            <strong>Introducción:</strong> Pasamos horas encorvados apretando dientes frente a pantallas sin notarlo hasta que duele la cabeza. Un escaneo exprés de 3 minutos recorre 5 zonas rápidas para detectar rigidez y soltar un 10 % la tensión.
          </p>
          <CodeBlock
            code={`const escaneoExpres3Min = [
  "1. Frente y entrecejo (suavizar el ceño)",
  "2. Mandibula y dientes (separar ligeramente muelas)",
  "3. Hombros y cuello (dejar caer 2 cm lejos de orejas)",
  "4. Manos y muñecas (descansar dedos)",
  "5. Abdomen y pies (dejar peso sobre silla y suelo)"
];
console.log("Puntos de chequeo:", escaneoExpres3Min.length);`}
            language="javascript"
            title="escaneo_expres_silla.js"
            output="Puntos de chequeo: 5"
          />
          <CodeBlock
            code={`// Recordatorio simple durante jornada de oficina
const reglaPostIt = "Cada vez que cambies de pestaña o te sirvas agua: chequear mandibula + hombros";
console.log(reglaPostIt);`}
            language="javascript"
            title="chequeo_hombros_oficina.js"
          />
          <MistakeCard
            title="Intentar forzar relajación instantánea cuando una zona muscular duele de antes"
            language="bash"
            wrongCode={`# "Relajate ya espalda, deja de tensarte ahora mismo"`}
            errorText="Exigir relajación tensa aún más el músculo."
            fixedCode={`# Notar la sensacion ("calor, presion o dureza aqui") y exhalar suave soltando solo lo que ceda hoy`}
            explanation="El músculo cede cuando dejas de pelear contra su molestia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Recorre ahora los 5 puntos de arriba en orden descendiendo de la frente a los pies en 90 segundos."
            ]}
            solutionCode={`// Notaras de inmediato si estabas subiendo hombros o apretando dientes sin saberlo.`}
            language="javascript"
            solutionExplanation="Ver la tensión oculta es el 80 % de la solución."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-06" accentColor="teal" objective="Soltar tensión muscular invisible con escaneos breves en el trabajo." />

          {/* CAP 07 */}
          <h2 id="mindfulness-informal" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-teal-600 shrink-0" /> 7. Mindfulness informal: café, ducha, caminata y lavado de manos
          </h2>
          <p>
            <strong>Introducción:</strong> Si no tienes cinco minutos libres sentados, entrena atención dentro de tareas que haces todos los días de todas formas: ducharte, lavar platos, caminar hacia el metro o prepararte el café. Cero minutos extra en el reloj.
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
          <CodeBlock
            code={`const practicasCeroMinutos = {
  ducha: "Sentir temperatura del agua y olor del jabon sin resolver la agenda laboral",
  caminata: "Notar apoyo del pie en acera y aire en mejillas durante 1 manzana sin mirar el movil",
  lavarManos: "20 segundos sintiendo espuma, agua fresca y toalla"
};
console.log(practicasCeroMinutos.caminata);`}
            language="javascript"
            title="mindfulness_en_rutinas.js"
          />
          <CodeBlock
            code={`// Regla "una sola cosa a la vez" en tareas cortas
const monotarea = "Si tomas cafe 4 minutos, solo toma cafe; los correos esperan esos 240 segundos";
console.log(monotarea);`}
            language="javascript"
            title="regla_monotarea_cafe.js"
          />
          <MistakeCard
            title="Usar cada momento de espera o transición (ascensor, semáforo, fila) para revisar redes"
            language="bash"
            wrongCode={`# 12 segundos en ascensor -> sacar telefono automaticamente`}
            errorText="Entrena fragmentación atencional constante y no deja respirar al cerebro ni medio minuto entre estímulos."
            fixedCode={`# Guardar bolsillo cerrado en ascensores y filas cortas: 30s mirando el entorno real`}
            explanation="Recuperar micro-descansos sin pantalla baja drásticamente el agotamiento vespertino."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Elige hoy una transición diaria (caminar del transporte a casa o ducharte) para vivirla al 100 % sin auriculares ni pantalla."
            ]}
            solutionCode={`// Empezar con 30 segundos al lavarte las manos ya rompe el piloto automatico del dia.`}
            language="javascript"
            solutionExplanation="Las micro-pausas frecuentes calibran todo tu sistema nervioso."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-07" accentColor="teal" objective="Practicar presencia consciente dentro de rutinas cotidianas sin gastar tiempo extra." />

          {/* CAP 08 */}
          <h2 id="alimentacion-consciente" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-teal-600 shrink-0" /> 8. Alimentación consciente de los primeros tres bocados
          </h2>
          <p>
            <strong>Introducción:</strong> Pedirte comer cada plato entero en cámara lenta religiosa es irreal en días laborales. La regla práctica de los <strong>tres primeros bocados</strong> te permite saborear de verdad sin frenar toda la hora del almuerzo.
          </p>
          <CodeBlock
            code={`const protocolo3Bocados = [
  "1. Antes de empezar, pausa 5 segundos mirando el plato y dejando el tenedor libre de prisa",
  "2. Mastica los 3 primeros bocados dejando el cubierto sobre la mesa mientras saboreas textura y aroma",
  "3. Revisa a mitad del plato: ¿sigo teniendo hambre o ya estoy comodo?"
];
console.log(protocolo3Bocados.length);`}
            language="javascript"
            title="protocolo_3_primeros_bocados.js"
            output="3"
          />
          <CodeBlock
            code={`// Chequeo rapido antes de abrir nevera fuera de horas
function esHambreOAburrimiento(comeriaManzanaSimple) {
  return comeriaManzanaSimple ? "Hambre fisiologica probable" : "Aburrimiento, sed o estres puntual";
}
console.log(esHambreOAburrimiento(false));`}
            language="javascript"
            title="test_manzana_hambre.js"
          />
          <MistakeCard
            title="Almorzar sistemáticamente mirando series intensas o trabajando con el teclado"
            language="bash"
            wrongCode={`# Terminar un plato grande sin recordar a que sabia ni el ultimo bocado`}
            errorText="Reduce las señales cerebrales de saciedad y favorece comer de más con digestión pesada."
            fixedCode={`# Comer al menos 10 minutos al dia sin pantalla frente al plato`}
            explanation="Disfrutar con atención satisface mucho antes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Aplica hoy la regla de posar el tenedor durante los primeros 3 bocados de tu comida principal."
            ]}
            solutionCode={`// Notaras sabores que normalmente pasaban inadvertidos en 20 segundos.`}
            language="javascript"
            solutionExplanation="Menos velocidad al inicio mejora saciedad y digestión."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-08" accentColor="teal" objective="Mejorar saciedad y disfrute mediante atención en los tres primeros bocados." />

          {/* CAP 09 */}
          <h2 id="etiquetado-mental" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> 9. Etiquetado mental simple (&apos;pensando&apos;, &apos;planificando&apos;, &apos;preocupación&apos;)
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un pensamiento repetitivo te atrapa, nombrarlo brevemente con una sola palabra neutra activa regiones prefrontales que bajan levemente la reactividad emocional: pasas de ser la preocupación a estar observándola.
          </p>
          <CodeBlock
            code={`// Diccionario breve de 5 etiquetas mentales utiles
const etiquetasMentales = {
  repasarPasado: "recordando",
  organizarTareas: "planificando",
  escenarioNegativo: "preocupacion",
  criticaPropia: "juicio",
  sonidoOMovimiento: "oyendo / sintiendo"
};
console.log(etiquetasMentales.escenarioNegativo);`}
            language="javascript"
            title="diccionario_noting_mental.js"
            output="preocupacion"
          />
          <CodeBlock
            code={`// Ejemplo de retorno con etiqueta suave
const ejemploRetorno = "Nota mental: 'planificando'... y regreso suave al aire o a mis pies";
console.log(ejemploRetorno);`}
            language="javascript"
            title="frase_retorno_suave.js"
          />
          <MistakeCard
            title="Usar etiquetas largas o críticas ('soy idiota, otra vez pensando tonterías')"
            language="bash"
            wrongCode={`# "Otra vez distrayendome, que torpe soy"`}
            errorText="Convierte el etiquetado en un juicio negativo que añade carga emocional."
            fixedCode={`# Palabra corta en tono de locutor neutro: "pensamiento" y vuelta al ancla`}
            explanation="Neutro y breve siempre gana a largo y crítico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Durante 3 minutos sentado, etiqueta mentalmente cada distracción con una única palabra neutra antes de volver al ancla."
            ]}
            solutionCode={`// Ejemplo: "sonido" -> volver. "planificando" -> volver. "impaciencia" -> volver.`}
            language="javascript"
            solutionExplanation="Etiquetar da perspectiva inmediata sobre la actividad mental."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-09" accentColor="teal" objective="Desidentificarte de pensamientos intrusivos usando etiquetas verbales neutras." />

          {/* CAP 10 */}
          <h2 id="protocolo-rain" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-teal-600 shrink-0" /> 10. Protocolo RAIN ante estrés, impaciencia o malestar difícil
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando sientes enfado, envidia, vergüenza o estrés agudo, tendemos a reprimirlo ("no debería sentir esto") o explotar. El método <strong>RAIN</strong> (popularizado por Tara Brach en psicología contemplativa) ofrece cuatro pasos breves de 2 minutos para atravesar el malestar con lucidez.
          </p>
          <CodeBlock
            code={`const protocoloRain = {
  R_Reconocer: "Nombrar lo que pasa aqui: 'Hay mucha frustracion e impaciencia ahora'",
  A_Aceptar_Permitir: "Dejar de pelear un momento contra la sensacion; ya esta presente",
  I_Investigar_Cuerpo: "¿Donde la siento fisicamente? (nudo garganta, pecho apretado, calor)",
  N_No_Identificar: "Es una ola emocional pasajera en mi cuerpo, no define quien soy"
};
console.log("Pasos RAIN:", Object.keys(protocoloRain).length);`}
            language="javascript"
            title="metodo_rain_4_pasos.js"
            output="Pasos RAIN: 4"
          />
          <CodeBlock
            code={`// Version bolsillo de 60 segundos en medio del dia
const rainExpres = "1. Lo noto ('esto es estres'). 2. No peleo. 3. Siento donde aprieta y respiro una vez. 4. Paso a mi accion util.";
console.log(rainExpres);`}
            language="javascript"
            title="rain_expres_60_seg.js"
          />
          <MistakeCard
            title="Confundir 'Aceptar' (A) con aprobar que alguien te falte al respeto"
            language="bash"
            wrongCode={`# "Como acepto mi rabia entonces dejo que pisoteen mi trabajo"`}
            errorText="Aceptar en RAIN significa reconocer que la emoción existe aquí ahora en lugar de negarla, para luego poder actuar con claridad."
            fixedCode={`# Aceptar la sensacion interna en 30 segundos y luego poner el limite externo firme`}
            explanation="Aceptar tu emoción reduce el ruido interno para actuar mejor fuera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "La próxima vez que sientas irritación menor (fila lenta, correo molesto), aplica los 4 pasos de RAIN en 90 segundos antes de actuar."
            ]}
            solutionCode={`// Notar donde aprieta el cuerpo suele disolver parte de la urgencia impulsiva.`}
            language="javascript"
            solutionExplanation="Observar la emoción físicamente la convierte en manejable."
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
            <strong>Introducción:</strong> La mayoría del tiempo no escuchamos para comprender, sino que esperamos nuestro turno preparando la réplica mental o mirando de reojo el teléfono. Practicar 2 minutos de escucha plena al día mejora drásticamente relaciones laborales y familiares.
          </p>
          <CodeBlock
            code={`// Regla de los 3 gestos de escucha real
const escuchaPlena = [
  "1. Dejar movil boca abajo y cuerpo ligeramente orientado hacia quien habla",
  "2. Dejar terminar la frase completa y esperar 1 segundo antes de responder",
  "3. Resumir una idea escuchada antes de dar opinion propia si hay desacuerdo"
];
console.log(escuchaPlena.length);`}
            language="javascript"
            title="tres_gestos_escucha_plena.js"
            output="3"
          />
          <MistakeCard
            title="Mirar notificaciones en el reloj inteligente mientras tu hijo o compañero te cuenta algo importante"
            language="bash"
            wrongCode={`# "Si, te estoy escuchando, sigue hablando" (mirando la pantalla del reloj)`}
            errorText="Comunica claramente que su conversación es secundaria y fragmenta ambos cerebros."
            fixedCode={`# Silenciar avisos no criticos en casa o girar la muñeca lejos durante conversaciones importantes`}
            explanation="Cinco minutos de presencia indivisa valen más que una hora distraída."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "En tu próxima conversación presencial, haz una pausa consciente de 1 segundo entero después de que la otra persona acabe antes de empezar tú."
            ]}
            solutionCode={`// Ese segundo de silencio evita interrupciones accidentales y hace sentir escuchado al interlocutor.`}
            language="javascript"
            solutionExplanation="Escuchar sin prisa mejora calidad de acuerdos y vínculos."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-11" accentColor="teal" objective="Practicar escucha atenta sin pantallas ni interrupciones automáticas." />

          {/* CAP 12 */}
          <h2 id="micro-pausas-trabajo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-teal-600 shrink-0" /> 12. Micro-pausas entre reuniones y antes de abrir notificaciones
          </h2>
          <p>
            <strong>Introducción:</strong> Saltar de una videollamada intensa directo a un chat de trabajo deja el residuo de estrés de la reunión anterior pegado sobre la tarea nueva. Sesenta segundos de limpieza mental entre bloques protegen tu claridad toda la tarde.
          </p>
          <CodeBlock
            code={`// Protocolo de reinicio entre tareas de 45 segundos
const resetEntreReuniones = [
  "1. Levantarse un momento de la silla y mirar por ventana a punto lejano (descansa vista)",
  "2. Hacer 2 exhalaciones lentas dejando hombros caer",
  "3. Preguntar: ¿cual es mi UNICA prioridad en los proximos 30 minutos?"
];
console.log(resetEntreReuniones[2]);`}
            language="javascript"
            title="micro_pausa_45_segundos.js"
          />
          <MistakeCard
            title="Encadenar 8 horas de trabajo sin un solo minuto en blanco"
            language="bash"
            wrongCode={`# Cambiar de pestaña a correos, redes o noticias durante las pausas`}
            errorText="Cambiar de pantalla no descansa el sistema atencional."
            fixedCode={`# 1 minuto sin nada visual digital cada 50-60 minutos`}
            explanation="La mente recupera foco real en pausas reales, no en scroll."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Programa hoy dos micro-pausas de 60 segundos entre bloques de trabajo (al mediodía y a media tarde)."
            ]}
            solutionCode={`// Mirar a 6+ metros por una ventana relaja tanto musculos oculares como tension mental.`}
            language="javascript"
            solutionExplanation="Cuidar transiciones evita terminar agotado a las 17:00."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-12" accentColor="teal" objective="Limpiar residuo de estrés entre reuniones con pausas analógicas de 60 segundos." />

          {/* CAP 13 */}
          <h2 id="mindfulness-trauma-sensible" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 13. Mindfulness sensible al trauma: cuándo usar anclas externas
          </h2>
          <p>
            <strong>Introducción:</strong> Aunque el mindfulness ayuda a muchísimas personas, no todo ejercicio vale por igual para todo el mundo. En personas con historia de trauma o crisis recientes, cerrar ojos e ir hacia sensaciones internas puede resultar abrumador. La práctica moderna <strong>trauma-sensible</strong> (David Treleaven) prioriza la autonomía y la seguridad física.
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
                <tr><td className="p-3.5">Ojos cerrados obligatorios</td><td className="p-3.5">Ojos abiertos orientados al entorno seguro</td></tr>
                <tr><td className="p-3.5">Foco interno en respiración/pecho</td><td className="p-3.5">Ancla externa en sonidos, vista o pies sobre el suelo</td></tr>
                <tr><td className="p-3.5">Quedarse quieto pase lo que pase</td><td className="p-3.5">Permiso absoluto para moverse, caminar o parar</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Principio de eleccion segura en mindfulness trauma-sensible
const principiosSeguros = {
  controlSiempreTuyo: true,
  siSubeMalestarIntenso: "abrir ojos + mirar 3 objetos reales + mover manos o parar sesion",
  acompanamiento: "si persisten recuerdos perturbadores, trabajar con psicoterapeuta especializado"
};
console.log(principiosSeguros.siSubeMalestarIntenso);`}
            language="javascript"
            title="principios_trauma_sensibles.js"
          />
          <MistakeCard
            title="Creer que 'hay que aguantar dentro de una meditación' aunque te produzca vértigo o pánico"
            language="bash"
            wrongCode={`# Aguantar 15 minutos con mareo o angustia pensando que "es parte del proceso espiritual"`}
            errorText="Forzarse fuera de la ventana de tolerancia sensibiliza negativamente y empeora síntomas."
            fixedCode={`# Detener al instante, mirar alrededor, tocar pared o mesa y caminar suave`}
            explanation="Tú mandas sobre la herramienta; jamás la herramienta sobre ti."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Prueba 2 minutos de práctica con ojos completamente abiertos apoyado en una ancla visual neutra (planta, árbol por ventana, taza)."
            ]}
            solutionCode={`// Practicar con ojos abiertos tambien entrena mejor el traslado a la vida real diurna.`}
            language="javascript"
            solutionExplanation="La seguridad percibida es requisito indispensable para cualquier práctica útil."
          />
          <ChapterCompleteButton guideSlug="mindfulness-practico" chapterId="min-13" accentColor="teal" objective="Aplicar adaptaciones trauma-sensibles dando prioridad a anclas externas y elección." />

          {/* CAP 14 */}
          <h2 id="evitar-abandono" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-teal-600 shrink-0" /> 14. Por qué abandonamos la práctica y cómo evitar la racha perfecta
          </h2>
          <p>
            <strong>Introducción:</strong> El perfeccionismo sabotea más hábitos que la pereza. Si una semana fallas dos días por trabajo, la regla <strong>"nunca fallar dos veces seguidas"</strong> permite retomar al tercer día con una micro-sesión de 2 minutos sin sentir que perdiste nada.
          </p>
          <CodeBlock
            code={`// Regla de continuidad realista frente a apps de rachas punitivas
function estadoHabito(diasHechosEstaSemana) {
  if (diasHechosEstaSemana >= 4) return "Habito vivo y consolidado (aun sin racha perfecta)";
  return "Hacer 2 minutos hoy mismo para reactivar sin culpa";
}
console.log(estadoHabito(5));`}
            language="javascript"
            title="regla_sin_racha_perfecta.js"
            output="Habito vivo y consolidado (aun sin racha perfecta)"
          />
          <MistakeCard
            title="Convertir los 5 minutos de calma en otra obligación perfeccionista con culpa"
            language="bash"
            wrongCode={`# "Hoy solo hice 2 minutos y me dormi casi, ya arruine el mes"`}
            errorText="La autoexigencia agresiva genera exactamente el estrés que querías aliviar."
            fixedCode={`# Dos minutos imperfectos en un dia caotico valen oro para mantener el cable encendido`}
            explanation="La consistencia flexible a lo largo de meses pesa más que una semana perfecta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Define tu versión de emergencia para días imposibles (por ejemplo: 60 segundos de pausa respiratoria en la cama o ducha)."
            ]}
            solutionCode={`// Tener suelo minimo de 60 segundos impide el abandono total en semanas duras.`}
            language="javascript"
            solutionExplanation="Mantener la identidad de quien hace una pausa mantiene el hábito vivo."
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
            <strong>Introducción:</strong> Este plan progresa semana a semana dedicando exactamente 5 minutos al día más un micro-recordatorio informal. No necesitas ni aplicaciones caras ni cambiar tus horarios de sueño.
          </p>
          <CodeBlock
            code={`// Progresion practica en 4 semanas (5 min diarios)
const plan30Dias = {
  semana1: "5 min sentado con ancla en pies o respiracion + ducha sin pantallas",
  semana2: "5 min escaneo corporal + primeros 3 bocados atentos",
  semana3: "5 min con etiquetado mental suave + 1 micro-pausa de 45s en trabajo",
  semana4: "Practicar libre (ancla, caminata o RAIN) + 2 min escucha plena diaria"
};
console.log(plan30Dias.semana1);`}
            language="javascript"
            title="plan_30_dias_5_min.js"
          />
          <MistakeCard
            title="Intentar implementar escaneo, caminata, escucha, alimentación consciente y 20 minutos desde el día 1"
            language="bash"
            wrongCode={`# Cambiar todo el lunes y acabar agotado el miercoles`}
            errorText="La saturación de reglas nuevas mata la adherencia."
            fixedCode={`# 1 tecnica principal por semana durante 4 semanas con base de 5 minutos`}
            explanation="Al terminar las cuatro semanas tendrás un repertorio natural integrado de por vida."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Anota hoy en tu calendario o libreta la hora exacta y rutina previa de tus próximos 7 días de Semana 1 (solo 5 minutos)."
            ]}
            solutionCode={`// Ejemplo: "Lunes a sabado, 08:15 despues del cafe, 5 minutos sentado antes de encender el ordenador".`}
            language="javascript"
            solutionExplanation="Una hora y lugar concretos multiplican por tres el cumplimiento."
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
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 6 Herramientas y Guiones Prácticos de Mindfulness
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas en JavaScript y JSON para elegir anclas seguras, estructurar sesiones de 5 minutos, ejecutar micro-pausas de trabajo y seguir tus 4 semanas progresivas.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Selector automático de práctica según tu estado y tiempo disponible</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function sugerirPractica(minutosDisponibles, nivelInquietud1a10) {
  if (minutosDisponibles < 3) return "Micro-pausa 60s: 2 exhalaciones largas + relajar hombros y mirar ventana";
  if (nivelInquietud1a10 >= 7) return "Caminata consciente 5 min o escaneo en silla con ojos abiertos";
  return "Sesion clasica 5 min sentado con ancla en respiracion o sonidos";
}
console.log(sugerirPractica(5, 8));`}
              language="javascript"
              title="proyecto_1_selector_practica.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de apilamiento de hábitos (Trigger + 5 min)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "manana": "Despues de preparar cafe -> 5 min sentado en silla mirando punto neutro",
  "mediodia": "Antes del primer bocado -> 5 segundos de pausa + 3 bocados sin pantalla",
  "tarde": "Al cerrar jornada -> 45s de escaneo hombros-mandibula antes de salir"
}`}
              language="json"
              title="proyecto_2_apilamiento_habitos.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Generador de tarjeta rápida RAIN para momento tenso</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function tarjetaRain(emocion, zonaCuerpo) {
  return {
    R: \`Reconozco que hay \${emocion}\`,
    A: "No lucho por borrarla en este segundo",
    I: \`La siento fisicamente en: \${zonaCuerpo}\`,
    N: "Es un estado pasajero, no una orden de accion"
  };
}
console.log(tarjetaRain("impaciencia", "hombros y estomago"));`}
              language="javascript"
              title="proyecto_3_tarjeta_rain.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Plan JSON progresivo de 4 semanas × 5 minutos</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "semana1": { "formal": "5 min ancla", "informal": "ducha o cafe sin movil" },
  "semana2": { "formal": "5 min escaneo corporal", "informal": "3 primeros bocados atentos" },
  "semana3": { "formal": "5 min etiquetado suave", "informal": "2 micro-pausas laborales 45s" },
  "semana4": { "formal": "5 min eleccion libre o caminata", "informal": "escucha plena 2 min/dia" }
}`}
              language="json"
              title="proyecto_4_plan_4_semanas.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Verificador de práctica segura (check trauma-sensible)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function ajusteSeguro(sienteAhogoConOjosCerrados, recuerdosPerturbadores) {
  if (recuerdosPerturbadores) return "Parar practica formal solo; orientarse al entorno o consultar psicologo";
  if (sienteAhogoConOjosCerrados) return "Practicar con ojos abiertos y ancla externa en sonidos o caminata";
  return "Continuar comodamente con ancla elegida";
}
console.log(ajusteSeguro(true, false));`}
              language="javascript"
              title="proyecto_5_check_trauma_sensible.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Rastreador mensual sin culpa (meta ≥ 20 días de 30)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function balanceMes(diasPracticados, totalDias = 30) {
  const porcentaje = Math.round((diasPracticados / totalDias) * 100);
  return {
    cumplimiento: porcentaje + "%",
    estado: diasPracticados >= 20 ? "Habito solido sin necesitar perfeccion" : "Sumar micro-version 2 min"
  };
}
console.log(balanceMes(22));`}
              language="javascript"
              title="proyecto_6_balance_30_dias.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> Glosario de Mindfulness Práctico (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

        <AuthorBox datePublished="2026-04-19" dateReviewed="2026-12-06" />
        <RelatedGuides currentSlug="mindfulness-practico" category="bienestar" />
      </main>
    </div>
  );
}
