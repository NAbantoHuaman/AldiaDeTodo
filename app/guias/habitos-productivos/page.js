import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Clock, Target, Activity, Compass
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
  title: "Hábitos Productivos desde Cero: Sistemas, Fricción y Consistencia Real (2026)",
  description: "Guía práctica de hábitos y productividad sostenible en 15 capítulos: sistemas frente a fuerza de voluntad, bucle del hábito, diseño de entorno, regla de los 2 minutos, apilamiento, energía circadiana, trabajo profundo, procrastinación emocional, nunca fallar dos veces y 6 plantillas.",
  openGraph: {
    title: "Hábitos Productivos desde Cero: Sistemas, Fricción y Consistencia Real (2026)",
    description: "Construye rutinas duraderas con arquitectura del entorno y menos fricción sin depender de motivación pasajera.",
    url: "https://aldiadetodo.com/guias/habitos-productivos",
    type: "article",
    images: [{ url: '/images/guias/habitos.png' }]
  },
  alternates: { canonical: '/guias/habitos-productivos' },
};

const chapters = [
  { id: "01", label: "Por qué la motivación falla: sistemas frente a fuerza de voluntad", href: "#sistemas-vs-voluntad" },
  { id: "02", label: "El bucle del hábito: señal, antojo, respuesta y recompensa inmediata", href: "#bucle-del-habito" },
  { id: "03", label: "Diseño del entorno y fricción: hacer obvio lo útil e incómodo lo inútil", href: "#entorno-y-fricion" },
  { id: "04", label: "La regla de los 2 minutos: escalar hacia abajo para empezar siempre", href: "#regla-dos-minutos" },
  { id: "05", label: "Apilamiento de hábitos e intenciones de implementación con hora y lugar", href: "#apilamiento-habitos" },
  { id: "06", label: "Priorización realista: regla 1–3 tareas clave frente a listas infinitas", href: "#priorizacion-1-3" },
  { id: "07", label: "Gestión de energía y cronotipo: alinear tareas difíciles con tu pico", href: "#energia-y-cronotipo" },
  { id: "08", label: "Bloques de trabajo profundo frente a multitarea fragmentada", href: "#trabajo-profundo" },
  { id: "09", label: "Por qué procrastinamos: regulación emocional, no simple pereza", href: "#procrastinacion-emocional" },
  { id: "10", label: "Registro mínimo viable sin caer en obsesión de aplicaciones complejas", href: "#registro-minimo" },
  { id: "11", label: "La regla de 'nunca fallar dos veces seguidas' tras un mal día", href: "#nunca-fallar-dos-veces" },
  { id: "12", label: "Hábitos elásticos: versión mínima para semanas caóticas o viajes", href: "#habitos-elasticos" },
  { id: "13", label: "Cómo desmontar malos hábitos subiendo fricción y cambiando señales", href: "#romper-malos-habitos" },
  { id: "14", label: "Revisión semanal de 15 minutos para recalibrar antes de saturarte", href: "#revision-semanal" },
  { id: "15", label: "Tu sistema anual sostenible sin perfeccionismo ni agotamiento", href: "#sistema-anual-sostenible" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Arquitectura del Bucle y Entorno",
    subtitle: "Sistemas frente a voluntad, señal-respuesta, fricción, regla 2 min y apilamiento",
    chapters: [
      { id: "hab-01", num: "01", label: "Sistemas vs voluntad", href: "#sistemas-vs-voluntad" },
      { id: "hab-02", num: "02", label: "Bucle del hábito", href: "#bucle-del-habito" },
      { id: "hab-03", num: "03", label: "Entorno y fricción", href: "#entorno-y-fricion" },
      { id: "hab-04", num: "04", label: "Regla de 2 minutos", href: "#regla-dos-minutos" },
      { id: "hab-05", num: "05", label: "Apilamiento claro", href: "#apilamiento-habitos" },
    ],
  },
  {
    levelNumber: 2,
    title: "Foco, Energía y Procrastinación",
    subtitle: "Prioridades 1–3, picos circadianos, bloques profundos, emociones y seguimiento",
    chapters: [
      { id: "hab-06", num: "06", label: "Regla 1–3 prioridades", href: "#priorizacion-1-3" },
      { id: "hab-07", num: "07", label: "Energía y horarios", href: "#energia-y-cronotipo" },
      { id: "hab-08", num: "08", label: "Bloques profundos", href: "#trabajo-profundo" },
      { id: "hab-09", num: "09", label: "Raíz de procrastinar", href: "#procrastinacion-emocional" },
      { id: "hab-10", num: "10", label: "Registro mínimo", href: "#registro-minimo" },
    ],
  },
  {
    levelNumber: 3,
    title: "Resiliencia, Descanso y Revisión",
    subtitle: "Recuperar tras tropiezos, versiones elásticas, romper vicios y revisión semanal",
    chapters: [
      { id: "hab-11", num: "11", label: "No fallar dos veces", href: "#nunca-fallar-dos-veces" },
      { id: "hab-12", num: "12", label: "Hábitos elásticos", href: "#habitos-elasticos" },
      { id: "hab-13", num: "13", label: "Romper malos hábitos", href: "#romper-malos-habitos" },
      { id: "hab-14", num: "14", label: "Revisión semanal 15'", href: "#revision-semanal" },
    ],
  },
  {
    levelNumber: 4,
    title: "Sistema Personal Sostenible",
    subtitle: "Integración gradual a largo plazo cuidando salud y vida fuera del trabajo",
    chapters: [
      { id: "hab-15", num: "15", label: "Sistema duradero", href: "#sistema-anual-sostenible" },
    ],
  },
];

const glossaryTerms = [
  { term: "Sistema vs Meta", definition: "La meta es el resultado puntual deseado; el sistema es el proceso diario repetible que hace probable alcanzarlo.", example: "Meta: leer 20 libros; Sistema: leer 10 min al desayuno" },
  { term: "Bucle del Hábito", definition: "Ciclo automático compuesto por Señal disparadora, Antojo/Impulso, Respuesta conductual y Recompensa.", example: "Aburrimiento -> abrir redes -> estímulo rápido" },
  { term: "Fricción Conductual", definition: "Esfuerzo de pasos, tiempo o distancia necesario para iniciar o detener una conducta.", example: "Dejar zapatillas junto a la puerta reduce fricción" },
  { term: "Regla de los 2 Minutos", definition: "Reducir el inicio de cualquier hábito nuevo a una acción de máximo dos minutos para vencer la inercia inicial.", example: "'Abrir el documento y escribir 3 líneas'" },
  { term: "Intención de Implementación", definition: "Compromiso previo explícito con formato 'Cuando ocurra X situación, haré Y conducta en lugar Z'.", example: "Lunes a las 08:00, 20 min en escritorio" },
  { term: "Apilamiento de Hábitos", definition: "Conectar una conducta nueva inmediatamente después de un hábito ya automático en tu rutina.", example: "Tras servirme café -> reviso mis 3 prioridades" },
  { term: "Residuo de Atención", definition: "Fragmento mental que queda enganchado a la tarea anterior cuando saltas rápido a otra o miras chats.", example: "Tarda minutos en recuperar concentración profunda" },
  { term: "Trabajo Profundo", definition: "Bloque de tiempo ininterrumpido sin notificaciones dedicado a tareas cognitivamente exigentes.", example: "60 minutos sin correo creando una propuesta" },
  { term: "Procrastinación Emocional", definition: "Aplazar una tarea importante no por falta de tiempo, sino para evitar ansiedad, aburrimiento o miedo a fallar.", example: "Ordenar cajones en vez de mandar presupuesto" },
  { term: "Nunca Fallar Dos Veces", definition: "Regla de recuperación rápida: un fallo aislado no importa; evitar dos días seguidos sin contacto mantiene la identidad.", example: "Si ayer no hiciste nada, hoy haz 2 minutos" },
  { term: "Hábito Elástico", definition: "Diseño en tres escalones (mínimo, estándar, alto) del mismo hábito según la energía real de cada día.", example: "Lectura: 1 página / 15 min / 30 min" },
  { term: "Recompensa Inmediata", definition: "Sensación positiva cercana en el tiempo que ayuda al cerebro a consolidar hábitos cuyos beneficios reales tardan meses.", example: "Marcar casilla verde tras entrenar" },
  { term: "Cronotipo", definition: "Predisposición biológica individual a tener mayor alerta y rendimiento por la mañana, tarde o noche.", example: "Proteger tus 2 primeras horas de lucidez" },
  { term: "Carga de Decisión", definition: "Desgaste mental acumulado tras tomar decenas de micro-elecciones triviales antes de trabajar en lo importante.", example: "Dejar decidido el bloque de mañana la tarde previa" },
  { term: "Productividad Tóxica", definition: "Obsesión compulsiva por rellenar cada minuto libre sintiendo culpa constante al descansar.", example: "Genera agotamiento y peor calidad creativa" },
  { term: "Revisión Semanal", definition: "Pausa fija de 15 minutos cada viernes o domingo para limpiar pendientes, celebrar avances y ajustar la semana siguiente.", example: "Evita empezar el lunes apagando fuegos" },
  { term: "Costo de Cambio de Contexto", definition: "Tiempo perdido y fatiga cada vez que alternas entre código, correo, mensajería y llamadas.", example: "Agrupar respuestas en 2 ventanas al día" },
  { term: "Regla 1–3", definition: "Definir exactamente 1 prioridad crítica y hasta 2 tareas secundarias por jornada en lugar de 18 pendientes imposibles.", example: "Cierra el día con sensación de avance real" },
];

const faqs = [
  { q: "¿De verdad hacen falta exactamente 21 días para formar un hábito?", a: "No. El estudio clásico de Phillippa Lally (UCL) observó que consolidar un hábito automático tarda entre 18 y 254 días según su complejidad, con una mediana cercana a los 66 días. Además, fallar un día aislado no borró el progreso en los participantes." },
  { q: "¿Qué hago si soy nocturno y todas las guías dicen levantarse a las 5 a.m.?", a: "No te fuerces a madrugar quitándote sueño: dormir menos destruye atención y memoria. Lo que importa es proteger tus mejores 90–120 minutos de lucidez biológica según tu propio cronotipo." },
  { q: "¿Por qué sigo procrastinando aunque tengo listas bonitas y Notion configurado?", a: "Porque las herramientas organizativas no resuelven miedo a hacerlo mal ni confusión sobre el primer paso físico. Configura el paso más pequeño de 2 minutos sin buscar perfección y notarás cómo desaparece la parálisis." },
  { q: "¿Cuántos hábitos nuevos conviene intentar implantar al mismo tiempo?", a: "Uno o máximo dos a la vez durante las primeras 4–6 semanas. Cambiar dieta, idioma, ejercicio, sueño y lectura a la vez agota la energía de decisión al décimo día." },
  { q: "¿Sirve usar bloqueadores de aplicaciones o poner el móvil en escala de grises?", a: "Sí, porque suben la fricción conductual y reducen la recompensa visual inmediata. Combinado con dejar el teléfono en otra habitación al trabajar, reduce drásticamente el tiempo perdido." },
  { q: "¿Cómo mantengo mis hábitos si tengo hijos pequeños o turnos rotativos?", a: "Usa anclas por evento en lugar de horas fijas del reloj ('después de comer', 'al cerrar el turno') y diseña una versión mínima de 2–3 minutos para días sin margen." },
  { q: "¿Es contraproducente descansar sin hacer nada productivo?", a: "Al contrario: el descanso real y las caminatas sin pantallas permiten consolidar memoria y creatividad. Un sistema productivo incluye cierre diario claro y ocio sin culpa." },
  { q: "¿Cuándo conviene cambiar la estrategia si tras un mes no logro ser constante?", a: "Si fallas tres veces seguidas, el hábito probablemente es demasiado grande o ocurre en el momento equivocado del día. Hazlo más pequeño (versión 2 min) o muévelo tras otra rutina más sólida." },
];

export default function HabitosProductivosGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Hábitos Productivos desde Cero: Sistemas, Fricción y Consistencia Real (2026)",
    "description": "Guía práctica de 15 capítulos sobre construcción de hábitos duraderos, gestión de energía, regla de 2 minutos, trabajo profundo y hábitos elásticos.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-05-13",
    "dateModified": "2026-12-06",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/habitos-productivos"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-600/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Hábitos Productivos' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-slate-500/20 border border-slate-400/30 text-slate-200 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Sistemas Prácticos 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Fricción & Energía • 6 Plantillas</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Hábitos Productivos desde Cero: <span className="text-sky-400">Sistemas que Duran</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Deja de pelear a base de fuerza de voluntad agotada cada lunes. Aprende a diseñar tu entorno, acotar prioridades reales y sostener tus hábitos incluso en semanas difíciles.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Base</div>
              <div className="font-black text-sky-300 text-base">Entorno + Fricción</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Enfoque</div>
              <div className="font-black text-white text-base">Anti-Procrastinación</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Scripts + Revisión</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/guias/habitos.png"
            alt="Hábitos productivos sostenibles mediante sistemas y diseño de entorno"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="habitos-productivos"
          levels={levels}
          accentColor="slate"
          title="Tu Ruta de Sistemas y Hábitos (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-slate-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-slate-950 transition font-medium group">
                <span className="font-mono text-xs font-black text-slate-700 bg-slate-200 px-2 py-0.5 rounded shrink-0 group-hover:bg-slate-800 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-slate-800 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Plantillas y Scripts</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-slate-800 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-slate-800 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-slate-800">

          {/* CAP 01 */}
          <h2 id="sistemas-vs-voluntad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-slate-700 shrink-0" /> 1. Por qué la motivación falla: sistemas frente a fuerza de voluntad
          </h2>
          <p>
            <strong>Introducción:</strong> La motivación sube después de ver un vídeo inspirador y cae en picado tras dormir mal o tener un mal martes en el trabajo. Confiar un cambio anual únicamente en "echarle ganas" fracasa siempre cuando baja la energía. Un <strong>sistema</strong> hace que la acción deseada ocurra por defecto con mínimo esfuerzo de decisión.
          </p>
          <CodeBlock
            code={`// Diferencia estructural entre depender del animo vs sistema
const enfoque = {
  fuerzaVoluntad: "Decidir cada tarde con cansancio si te pones a estudiar",
  sistemaEstable: "A las 18:30 al llegar, libro abierto ya en mesa y movil en otra habitacion"
};
console.log(enfoque.sistemaEstable);`}
            language="javascript"
            title="sistema_vs_voluntad.js"
          />
          <CodeBlock
            code={`// Metas orientan, sistemas producen resultados diarios
const ejemploSistema = { meta: "correr 10 km", sistemaSemanal: "salir martes, jueves y sabado 25 min sin negociar" };
console.log(ejemploSistema.sistemaSemanal);`}
            language="javascript"
            title="meta_vs_sistema_semanal.js"
          />
          <MistakeCard
            title="Creer que las personas constantes tienen superpoderes morales"
            language="bash"
            wrongCode={`# "Yo no tengo disciplina genetica, soy un caso perdido"`}
            errorText="La psicología conductual muestra que quienes cumplen más hábitos simplemente diseñan entornos con menos tentaciones a la vista."
            fixedCode={`# Ajustar pistas visibles y fricciones fisicas en tu casa y escritorio`}
            explanation="Cambia el entorno y cambiará tu conducta sin batallas agotadoras."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Elige una meta que abandonaste el año pasado y descríbela ahora únicamente como una acción repetible de 3 veces por semana."
            ]}
            solutionCode={`// Meta: "Aprender ingles" -> Sistema: "10 min de audio en el trayecto matinal lunes a viernes".`}
            language="javascript"
            solutionExplanation="Hacer el hábito concreto elimina la niebla mental diaria."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-01" accentColor="slate" objective="Sustituir fuerza de voluntad puntual por sistemas cotidianos estables." />

          {/* CAP 02 */}
          <h2 id="bucle-del-habito" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-slate-700 shrink-0" /> 2. El bucle del hábito: señal, antojo, respuesta y recompensa inmediata
          </h2>
          <p>
            <strong>Introducción:</strong> Todo hábito —útil o perjudicial— corre sobre un circuito neurológico de cuatro fases: <strong>señal</strong> que dispara la atención, <strong>antojo</strong> de cambiar de estado, <strong>respuesta</strong> física/mental y <strong>recompensa</strong> inmediata que enseña al cerebro a repetirlo la próxima vez.
          </p>
          <CodeBlock
            code={`// Despiece practico de un habito productivo
const bucleSano = {
  1_senal: "Terminar la comida y aclarar taza",
  2_antojo: "Despejar pesadez de sobremesa",
  3_respuesta: "Caminar 12 minutos por la manzana",
  4_recompensa: "Mente mas despejada + marcar check en calendario de pared"
};
console.log(Object.keys(bucleSano).length);`}
            language="javascript"
            title="bucle_4_fases.js"
            output="4"
          />
          <CodeBlock
            code={`// Por que fallan los habitos saludables sin recompensa cercana
const reglaRecompensa = "Si el premio tarda 6 meses (salud/ahorro), añade satisfaccion visible hoy al acabar";
console.log(reglaRecompensa);`}
            language="javascript"
            title="puente_recompensa_inmediata.js"
          />
          <MistakeCard
            title="Premiar un hábito sano con lo contrario de tu objetivo (ej. atracón tras 20 min de bici)"
            language="bash"
            wrongCode={`# Caminar 15 min -> comer bollo grande "porque me lo merezco"`}
            errorText="Anula la coherencia de identidad y el balance buscado."
            fixedCode={`# Recompensas alineadas: cafe tranquilo bueno, ducha tibia, podcast favorito solo al entrenar`}
            explanation="La mejor recompensa refuerza la identidad que estás construyendo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Desmonta en las 4 fases un hábito automático que repites cada tarde sin darte cuenta."
            ]}
            solutionCode={`// Señal: aburrimiento a las 16:00 -> Respuesta: abrir noticias -> Recompensa: distraccion rapida 20 min.`}
            language="javascript"
            solutionExplanation="Ver las 4 piezas te permite cambiar la respuesta manteniendo el descanso."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-02" accentColor="slate" objective="Identificar señal, impulso, acción y recompensa de cualquier hábito." />

          {/* CAP 03 */}
          <h2 id="entorno-y-fricion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-slate-700 shrink-0" /> 3. Diseño del entorno y fricción: hacer obvio lo útil e incómodo lo inútil
          </h2>
          <p>
            <strong>Introducción:</strong> Tu entorno diseña silenciosamente tus elecciones mucho antes de que pienses conscientemente en ellas. Reducir en solo 20 segundos la fricción de un buen hábito (dejar la guitarra fuera de su funda en un soporte) dispara su uso semanal; añadir 20 segundos de fricción a un distractor lo apaga casi sin esfuerzo.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Objetivo</th>
                  <th className="p-3.5">Entorno de Alta Fricción (Fracaso)</th>
                  <th className="p-3.5">Entorno de Baja Fricción (Éxito)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Leer antes de dormir</td><td className="p-3.5">Libro en estantería y móvil cargando en mesita</td><td className="p-3.5">Libro abierto en almohada y cargador en el salón</td></tr>
                <tr><td className="p-3.5 font-bold">Beber más agua</td><td className="p-3.5">Ir a la cocina en cada pausa</td><td className="p-3.5">Botella llena visible a 30 cm del teclado</td></tr>
                <tr><td className="p-3.5 font-bold">Menos redes sociales</td><td className="p-3.5">App en barra inferior principal con sesión abierta</td><td className="p-3.5">Cerrar sesión, quitar icono de inicio, solo web</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Regla de los 20 segundos (Shawn Achor)
function probabilidadExito(pasosPreviosParaEmpezar) {
  return pasosPrevios <= 1 ? "Alta adherencia automatica" : "Riesgo alto de pereza";
}
console.log(probabilidadExito(1));`}
            language="javascript"
            title="regla_20_segundos_fricion.js"
            output="Alta adherencia automatica"
          />
          <CodeBlock
            code={`// Preparar la escena la noche anterior
const resetNocturno2Min = [
  "Dejar mesa limpia con unica libreta o archivo del primer bloque de mañana",
  "Llenar botella o preparar taza junto a cafetera",
  "Dejar ropa lista si entrenas temprano"
];
console.log("Pasos de reset nocturno:", resetNocturno2Min.length);`}
            language="javascript"
            title="reset_entorno_nocturno.js"
          />
          <MistakeCard
            title="Confiar en que vas a ignorar un plato de galletas o un móvil encendido al lado del codo"
            language="bash"
            wrongCode={`# Tener notificaciones sonando y WhatsApp web abierto mientras redactas algo complejo`}
            errorText="Gastas energía mental continua resistiendo la tentación aunque no hagas clic."
            fixedCode={`# Sacar fisicamente la distraccion de tu campo visual y auditivo`}
            explanation="Fuera de la vista significa fuera del gasto continuo de autocontrol."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Aplica hoy una mejora física de fricción de menos de 2 minutos en tu escritorio o mesita de noche."
            ]}
            solutionCode={`// Mover el cargador del telefono a un enchufe fuera del dormitorio es el cambio con mayor retorno inmediato.`}
            language="javascript"
            solutionExplanation="Mejora la mañana y el descanso desde el primer día."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-03" accentColor="slate" objective="Optimizar tu entorno físico bajando fricción al hábito útil y subiéndola al distractor." />

          {/* CAP 04 */}
          <h2 id="regla-dos-minutos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 4. La regla de los 2 minutos: escalar hacia abajo para empezar siempre
          </h2>
          <p>
            <strong>Introducción:</strong> El obstáculo casi nunca está en la hora de ejercicio o lectura; está en cruzar el umbral inicial de cero a uno. Reducir el inicio a dos minutos ("ponerse las zapatillas y salir a la acera" o "leer una página") vuelve imposible decir "hoy no tengo tiempo".
          </p>
          <CodeBlock
            code={`// Escala de entrada en 2 minutos para cualquier meta grande
const entradaDosMinutos = {
  escribirLibro: "abrir documento y redactar 2 frases",
  estudiarIdioma: "repasar 5 tarjetas de vocabulario",
  correr5k: "ponerse zapatillas y bajar al portal",
  ordenarCasa: "recoger solo lo que cabe encima de la mesa"
};
console.log(entradaDosMinutos.escribirLibro);`}
            language="javascript"
            title="regla_dos_minutos.js"
          />
          <CodeBlock
            code={`// Principio de consistencia antes de optimizacion
const ordenCorrecto = "1. Estandarizar el presentarse cada dia -> 2. Luego optimizar duracion o intensidad";
console.log(ordenCorrecto);`}
            language="javascript"
            title="estandarizar_luego_optimizar.js"
          />
          <MistakeCard
            title="Pensar que hacer solo 5 minutos 'no cuenta para nada' y entonces hacer cero"
            language="bash"
            wrongCode={`# "Como no tengo 1 hora libre para ir al gimnasio, mejor me quedo en el sofa"`}
            errorText="La mentalidad todo-o-nada destruye más hábitos que la falta real de horario."
            fixedCode={`# 10 flexiones + sentadillas en casa en 4 minutos mantienen viva la continuidad`}
            explanation="No optimices un hábito que todavía no logras hacer regular."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Traduce tu hábito más costoso ahora mismo a una versión literal que tome 120 segundos empezar y pruébala hoy."
            ]}
            solutionCode={`// Ejemplo: "Ordenar las finanzas" -> "Abrir app bancaria y anotar solo el saldo de hoy".`}
            language="javascript"
            solutionExplanation="Una vez arrancado los primeros 2 minutos, el impulso suele llevarte más lejos."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-04" accentColor="slate" objective="Eliminar la resistencia inicial escalando cada hábito a un arranque de 2 minutos." />

          {/* CAP 05 */}
          <h2 id="apilamiento-habitos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 5. Apilamiento de hábitos e intenciones de implementación con hora y lugar
          </h2>
          <p>
            <strong>Introducción:</strong> Decir "esta semana leeré más" no tiene disparador físico. Decir <strong>"después de apagar la cafetera, leeré 10 minutos sentado en el sillón verde"</strong> ata el hábito nuevo a una neurona que ya dispara cada mañana sin esfuerzo.
          </p>
          <CodeBlock
            code={`function crearApilamiento(habitoActualSolido, habitoNuevoBreve, ubicacion) {
  return \`Despues de [\${habitoActualSolido}], hare [\${habitoNuevoBreve}] en [\${ubicacion}].\`;
}
console.log(crearApilamiento("cepillarme los dientes por la noche", "dejar lista la ropa de mañana", "el dormitorio"));`}
            language="javascript"
            title="formula_apilamiento.js"
          />
          <CodeBlock
            code={`// Intencion de implementacion anti-vacio
const intencionClara = { cuando: "lunes, miercoles y viernes a las 19:00", donde: "escritorio del estudio", que: "30 min de curso" };
console.log(intencionClara.cuando);`}
            language="javascript"
            title="intencion_implementacion.js"
          />
          <MistakeCard
            title="Encadenar un hábito nuevo detrás de un ancla que tú mismo haces a horas aleatorias"
            language="bash"
            wrongCode={`# "Despues de meditar 20 min (que casi nunca hago), estudiare ingles"`}
            errorText="Si falla el primer escalón débil, se cae todo el tren."
            fixedCode={`# Anclarlo a rutinas inamovibles: despertar, cafe, comida, cepillar dientes, cerrar ordenador`}
            explanation="Usa solo anclas de cumplimiento del 95 % para sujetar hábitos jóvenes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Escribe dos fórmulas de apilamiento usando anclas cotidianas que hayas cumplido todos los días de la última semana."
            ]}
            solutionCode={`// "Despues de cerrar la tapa del portatil a las 18:00, anotare las 3 tareas de mañana en papel."`}
            language="javascript"
            solutionExplanation="Marca un cierre psicológico nítido entre trabajo y descanso."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Arquitectura del Hábito"
            question="¿Qué combinación multiplica más la probabilidad de sostener un hábito nuevo desde cero?"
            options={[
              "Bajar su fricción física en el entorno, acotarlo a una entrada de 2 minutos y apilarlo justo después de una rutina diaria fija",
              "Apuntarse cinco hábitos exigentes a la vez el primer lunes del mes",
              "Depender únicamente de estar motivado cuando terminas la jornada laboral",
              "Esconder el material del hábito en un armario alto"
            ]}
            correctIndex={0}
            explanation="Exacto: entorno favorable, barrera de entrada mínima y ancla diaria automática."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-05" accentColor="slate" objective="Enganchar hábitos nuevos a disparadores exactos de lugar y rutina." />

          {/* CAP 06 */}
          <h2 id="priorizacion-1-3" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-slate-700 shrink-0" /> 6. Priorización realista: regla 1–3 tareas clave frente a listas infinitas
          </h2>
          <p>
            <strong>Introducción:</strong> Confundir estar ocupado tachando 20 recados pequeños con avanzar en lo que cambia tu semana es la trampa productiva número uno. La regla <strong>1–3</strong> obliga a elegir antes de empezar: 1 resultado grande imprescindible y máximo 2 tareas medianas complementarias.
          </p>
          <CodeBlock
            code={`// Estructura diaria 1-3 que cabe en un post-it
const planDia = {
  1_imprescindible: "Terminar borrador presupuesto cliente X",
  2_importantes: ["Revisar factura pendiente", "Preparar guion reunion jueves"],
  bonusSiSobraTiempo: "Limpiar bandeja de correo"
};
console.log("Prioridad numero 1:", planDia["1_imprescindible"]);`}
            language="javascript"
            title="regla_1_3_diaria.js"
          />
          <CodeBlock
            code={`// Regla de presupuesto temporal realista
function verificarSobrecarga(numTareasGrandesHoy) {
  return numTareasGrandesHoy <= 1 ? "Realista para ejecutar bien" : "Riesgo de dejar todo a medias";
}
console.log(verificarSobrecarga(1));`}
            language="javascript"
            title="filtro_sobrecarga_diaria.js"
            output="Realista para ejecutar bien"
          />
          <MistakeCard
            title="Arrancar la mañana abriendo el correo y dejando que otros dicten tus prioridades del día"
            language="bash"
            wrongCode={`# 09:00 abrir email -> pasar 2 horas resolviendo urgencias ajenas de baja importancia`}
            errorText="Dejas tu tarea importante para las 17:00 cuando tienes el cerebro agotado."
            fixedCode={`# Dedicar tus primeros 45-60 min a avanzar TU prioridad numero 1 antes de revisar mensajes`}
            explanation="Salvo puestos de soporte en vivo, casi ningún correo necesita respuesta a las 09:01."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Toma tu lista actual de pendientes, escribe tus 1–3 prioridades de mañana en papel aparte y esconde el resto hasta acabar la número uno."
            ]}
            solutionCode={`// Acotar el campo visual a solo 3 elementos baja ansiedad y eleva tasa de cierre real.`}
            language="javascript"
            solutionExplanation="Lista corta equivale a cierre real."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-06" accentColor="slate" objective="Filtrar tu agenda diaria eligiendo 1 prioridad clave y 2 secundarias." />

          {/* CAP 07 */}
          <h2 id="energia-y-cronotipo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-slate-700 shrink-0" /> 7. Gestión de energía y cronotipo: alinear tareas difíciles con tu pico
          </h2>
          <p>
            <strong>Introducción:</strong> Dos horas de trabajo mental exigente a las 10:00 con mente fresca rinden como cinco horas arrastrándote a las 19:00. Gestionar únicamente minutos en el reloj ignora tu energía cognitiva real.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Franja Biológica</th>
                  <th className="p-3.5">Nivel de Foco Analítico</th>
                  <th className="p-3.5">Tipo de Tarea Óptima</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Pico Matinal (o pico propio)</td><td className="p-3.5">Alto</td><td className="p-3.5">Análisis, redacción, código complejo, estrategia</td></tr>
                <tr><td className="p-3.5 font-bold">Valle Post-Comida</td><td className="p-3.5">Bajo–Medio</td><td className="p-3.5">Recados, correo rutinario, archivo, llamadas breves</td></tr>
                <tr><td className="p-3.5 font-bold">Repunte Vespertino</td><td className="p-3.5">Medio</td><td className="p-3.5">Reuniones colaborativas, lluvia de ideas, ejercicio</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Ajuste practico entre carga cognitiva y franja del dia
function asignarFranja(requiereAltaConcentracion) {
  return requiereAltaConcentracion
    ? "Bloquear en tu franja pico de maxima energia (90 min protegidos)"
    : "Mover a tu franja valle de rutina administrativa";
}
console.log(asignarFranja(true));`}
            language="javascript"
            title="alinear_energia_tarea.js"
          />
          <CodeBlock
            code={`// Tres cimientos energeticos antes de cualquier truco productivo
const basesEnergia = ["dormir 7-8h reales", "caminar 20-30 min al aire libre", "pausas breves lejos de pantalla cada 60-90 min"];
console.log(basesEnergia.length);`}
            language="javascript"
            title="cimientos_energia_diaria.js"
            output="3"
          />
          <MistakeCard
            title="Llenar tus horas de mayor lucidez haciendo administración rutinaria y dejar lo creativo para el final"
            language="bash"
            wrongCode={`# Responder 40 emails faciles de 09:00 a 11:30 y empezar informe estrategico a las 17:30`}
            errorText="Desperdicias tu mejor combustible cerebral en tareas mecánicas."
            fixedCode={`# Invertir orden: bloque profundo 09:00-10:30 -> lote de correos 11:30`}
            explanation="Proteger tu pico cognitivo duplica tu rendimiento sin trabajar más horas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Observa durante 3 días a qué hora piensas con mayor claridad y bloquea ahí tu tarea más exigente en calendario."
            ]}
            solutionCode={`// Bloque marcado como 'Ocupado - Enfoque' evita que reuniones improvisadas te roben esa franja.`}
            language="javascript"
            solutionExplanation="Lo que no está protegido en calendario suele ser capturado por otros."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-07" accentColor="slate" objective="Ubicar tareas de alta exigencia en tu franja biológica más despejada." />

          {/* CAP 08 */}
          <h2 id="trabajo-profundo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 8. Bloques de trabajo profundo frente a multitarea fragmentada
          </h2>
          <p>
            <strong>Introducción:</strong> El cerebro humano no ejecuta dos tareas cognitivas complejas en paralelo: cambia rápidamente de una a otra pagando en cada salto un peaje de <strong>residuo de atención</strong>. Un bloque limpio de 50 minutos sin avisos supera a tres horas interrumpidas cada seis minutos.
          </p>
          <CodeBlock
            code={`// Configuracion limpia de bloque de foco (50/10)
const bloqueProfundo = {
  duracionMin: 50,
  descansoRealMin: 10, // sin pantalla: agua, estirar, mirar lejos
  pestanasAbiertas: "solo las necesarias para esta unica tarea",
  notificaciones: "silenciadas por completo"
};
console.log(bloqueProfundo.duracionMin + " min foco limpio");`}
            language="javascript"
            title="protocolo_bloque_50_10.js"
            output="50 min foco limpio"
          />
          <CodeBlock
            code={`// Medicion realista del coste de interrupciones
function minutosUtiles(horasTeoricas, interrupcionesPorHora) {
  const penalizacionTotal = interrupcionesPorHora * horasTeoricas * 8;
  return Math.max(0, horasTeoricas * 60 - penalizacionTotal);
}
console.log("Minutos reales tras 4 avisos/hora en 2h:", minutosUtiles(2, 4));`}
            language="javascript"
            title="coste_multitarea.js"
            output="Minutos reales tras 4 avisos/hora en 2h: 56"
          />
          <MistakeCard
            title="Creer que contestar rápido chats mientras redactas te hace más ágil"
            language="bash"
            wrongCode={`# Ventana de Slack/WhatsApp abierta en esquina derecha parpadeando todo el dia`}
            errorText="Cada parpadeo visual rompe el modelo mental que acababas de cargar en tu cabeza."
            fixedCode={`# Agrupar comunicacion en 3 ventanas fijas del dia (ej. 11:00, 14:00, 17:30)`}
            explanation="Responder por lotes conserva tu concentración intacta y sigue siendo puntual."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Ejecuta hoy un solo bloque de 45–50 minutos con móvil en otra habitación y pestañas irrelevantes cerradas."
            ]}
            solutionCode={`// Cronometrar 50 minutos con objetivo concreto al inicio cambia tu percepcion de cuanto avanzas en un rato.`}
            language="javascript"
            solutionExplanation="Una sola sesión limpia al día ya transforma tu semana laboral."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-08" accentColor="slate" objective="Eliminar multitarea agrupando avisos y protegiendo bloques de enfoque." />

          {/* CAP 09 */}
          <h2 id="procrastinacion-emocional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 9. Por qué procrastinamos: regulación emocional, no simple pereza
          </h2>
          <p>
            <strong>Introducción:</strong> La investigación psicológica (Pychyl, Sirois) demuestra que procrastinar no es un fallo de gestión del tiempo: es evitar una emoción incómoda asociada a la tarea (miedo al juicio, aburrimiento, ambigüedad sobre cómo empezar). Castigarte con culpa empeora la emoción negativa y alimenta más evasión.
          </p>
          <CodeBlock
            code={`// Diagnostico en 30 segundos cuando te pillas aplazando algo
function diagnosticoProcrastinacion(motivoEmocional) {
  if (motivoEmocional === "ambiguedad") return "Partir en primer paso fisico minusculo (ej. crear indice de 4 lineas)";
  if (motivoEmocional === "miedo_critica") return "Escribir primer borrador 'feo' deliberadamente sin editar";
  return "Poner temporizador 10 min con permiso de parar si quieres al sonar";
}
console.log(diagnosticoProcrastinacion("miedo_critica"));`}
            language="javascript"
            title="desbloquear_procrastinacion.js"
            output="Escribir primer borrador 'feo' deliberadamente sin editar"
          />
          <CodeBlock
            code={`// Separar crear de corregir
const reglaBorradorFeo = "Primero vuelca ideas sucias en 15 min; corregir y pulir se hace en un segundo bloque";
console.log(reglaBorradorFeo);`}
            language="javascript"
            title="borrador_feo_sin_juicio.js"
          />
          <MistakeCard
            title="Insultarte a ti mismo ('soy un vago inútil') esperando que la culpa te haga trabajar"
            language="bash"
            wrongCode={`# Pasarse la tarde sintiendo culpa mientras miras videos en lugar de avanzar`}
            errorText="La culpa sube el estrés interno y empuja al cerebro a buscar todavía más alivio rápido en distracciones."
            fixedCode={`# Autocompasion practica: "Esto me da pereza/inseguridad; voy a hacer solo 5 minutos de borrador"`}
            explanation="Estudios muestran que perdonarse un bloqueo inicial reduce significativamente la procrastinación futura."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Toma esa tarea que llevas días esquivando, nombra qué emoción genera (duda, miedo, tedio) y aplica la regla de 10 minutos de borrador sin corregir."
            ]}
            solutionCode={`// Al terminar esos 10 minutos suele desaparecer el bloqueo porque la tarea real era menos feroz que imaginarla.`}
            language="javascript"
            solutionExplanation="El movimiento despeja el miedo mucho mejor que pensar más."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-09" accentColor="slate" objective="Vencer bloqueos atacando ambigüedad y perfeccionismo en vez de usar culpa." />

          {/* CAP 10 */}
          <h2 id="registro-minimo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 10. Registro mínimo viable sin caer en obsesión de aplicaciones complejas
          </h2>
          <p>
            <strong>Introducción:</strong> Pasar tres días diseñando bases de datos de colores para registrar hábitos es procrastinación disfrazada de productividad. Una simple cuadrícula de papel en la pared o tres columnas en una nota basta para dar retroalimentación visual inmediata.
          </p>
          <CodeBlock
            code={`// Registro minimo diario de maximo 3 habitos activos
const trackerSimple = {
  habito1: "Moverme 20 min",
  habito2: "Primer bloque profundo antes de mirar chat",
  habito3: "Leer 5 paginas sin pantalla antes dormir"
};
console.log("Habitos seguidos simultaneamente:", Object.keys(trackerSimple).length);`}
            language="javascript"
            title="tracker_maximo_3_habitos.js"
            output="Habitos seguidos simultaneamente: 3"
          />
          <CodeBlock
            code={`// Regla de Goodhart aplicada a habitos
const trampaMedicion = "Cuando el numero pasa a ser el fin (rachas artificiales), dejas de cuidar la calidad real";
console.log(trampaMedicion);`}
            language="javascript"
            title="cuidado_trampa_metricas.js"
          />
          <MistakeCard
            title="Registrar 14 hábitos diarios en una app que exige 15 clics antes de acostarte"
            language="bash"
            wrongCode={`# Lista de check de 14 items cada noche -> abandono completo en 9 dias`}
            errorText="El sistema de registro pesa más que los propios hábitos."
            fixedCode={`# Seguir solo 2 o 3 habitos en construccion activa; cuando sean automaticos salen de la lista`}
            explanation="El registro es un andamio temporal para construir, no una cárcel eterna."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Dibuja en media hoja o tarjeta una cuadrícula mensual sencilla con tus 2 únicos hábitos clave de este mes."
            ]}
            solutionCode={`// Ver una fila de cruces verdes en papel junto al cafe refuerza mucho sin depender de bateria ni apps.`}
            language="javascript"
            solutionExplanation="Menos fricción visual, mayor seguimiento real."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Prioridad, Energía y Bloqueos"
            question="¿Cuál es la respuesta más eficaz si llevas tres días posponiendo una presentación importante por miedo a que no quede brillante?"
            options={[
              "Aplicar trabajo profundo en tu pico de energía matinal escribiendo un primer borrador imperfecto de 15 minutos sin corregir ni mirar el correo antes",
              "Diseñar una nueva plantilla en Notion durante dos horas para motivarte",
              "Reprenderte por falta de disciplina y empezar a las 21:00 cuando estés cansado",
              "Mantener abierto WhatsApp y correo mientras intentas concentrarte"
            ]}
            correctIndex={0}
            explanation="Correcto: protege tu mejor hora, baja el listón al borrador inicial y corta distracciones."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-10" accentColor="slate" objective="Llevar seguimiento ligero de máximo 3 hábitos activos sin burocracia." />

          {/* CAP 11 */}
          <h2 id="nunca-fallar-dos-veces" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-slate-700 shrink-0" /> 11. La regla de &apos;nunca fallar dos veces seguidas&apos; tras un mal día
          </h2>
          <p>
            <strong>Introducción:</strong> Todos enfermamos, viajamos o tenemos emergencias familiares. Lo que destruye hábitos no es el primer tropiezo, sino el segundo: la voz que dice "como ayer ya rompí la semana, da igual hasta el próximo mes".
          </p>
          <CodeBlock
            code={`// Logica binaria de recuperacion rapida
function accionRecuperacion(falloAyer) {
  return falloAyer
    ? "PRIORIDAD MAXIMA HOY: hacer version minima de 2 minutos para cortar racha negativa"
    : "Seguir ritmo normal del sistema";
}
console.log(accionRecuperacion(true));`}
            language="javascript"
            title="nunca_fallar_dos_veces.js"
            output="PRIORIDAD MAXIMA HOY: hacer version minima de 2 minutos para cortar racha negativa"
          />
          <MistakeCard
            title="Intentar castigarte recuperando el doble tras faltar un día ('ayer no corrí, hoy hago el doble')"
            language="bash"
            wrongCode={`# Duplicar duracion e intensidad tras dia de agotamiento -> lesion o hastio`}
            errorText="El castigo compensatorio asocia sufrimiento con retomar el hábito."
            fixedCode={`# Volver al tamaño normal o minimo hoy sin intentar pagar intereses por ayer`}
            explanation="Volver suave y puntual reconstruye constancia verdadera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Adopta desde hoy el compromiso de volver en menos de 48 horas con versión mínima cada vez que un imprevisto rompa tu rutina."
            ]}
            solutionCode={`// Un mes de 24/30 dias cumplidos logra casi el mismo efecto a largo plazo que 30/30 sin estresarte.`}
            language="javascript"
            solutionExplanation="La continuidad real admite días imperfectos."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-11" accentColor="slate" objective="Recuperar cualquier interrupción en el siguiente intento sin culpabilidad." />

          {/* CAP 12 */}
          <h2 id="habitos-elasticos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 12. Hábitos elásticos: versión mínima para semanas caóticas o viajes
          </h2>
          <p>
            <strong>Introducción:</strong> Un hábito rígido de "45 minutos exactos en el gimnasio a las 07:00" se rompe en cualquier semana atípica. Un <strong>hábito elástico</strong> tiene tres marchas: mínima para días imposibles, media para días normales y alta para días despejados.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Hábito</th>
                  <th className="p-3.5">Versión Mínima (Día Caótico)</th>
                  <th className="p-3.5">Versión Estándar (Normal)</th>
                  <th className="p-3.5">Versión Alta (Día Despejado)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Ejercicio</td><td className="p-3.5">10 min movilidad/caminata</td><td className="p-3.5">35 min sesión fuerza</td><td className="p-3.5">50 min + paseo largo</td></tr>
                <tr><td className="p-3.5 font-bold">Lectura</td><td className="p-3.5">2 páginas antes dormir</td><td className="p-3.5">15 páginas</td><td className="p-3.5">1 capítulo completo + notas</td></tr>
                <tr><td className="p-3.5 font-bold">Orden Casa</td><td className="p-3.5">Fregadero vacío 3 min</td><td className="p-3.5">10 min cierre cocina</td><td className="p-3.5">Revisión cajones/despensa</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`function seleccionarMarcha(energia1a5, tiempoDisponibleMin) {
  if (energia1a5 <= 2 || tiempoDisponibleMin < 15) return "Activar VERSION MINIMA y contar como dia cumplido";
  if (energia1a5 >= 4 && tiempoDisponibleMin >= 45) return "Activar VERSION ALTA";
  return "Activar VERSION ESTANDAR";
}
console.log(seleccionarMarcha(2, 10));`}
            language="javascript"
            title="habito_elastico_3_marchas.js"
            output="Activar VERSION MINIMA y contar como dia cumplido"
          />
          <MistakeCard
            title="Sentir vergüenza de activar la marcha mínima cuando tuviste 12 horas de guardia o viaje"
            language="bash"
            wrongCode={`# Despreciar 10 minutos de caminata en hotel porque en casa hacias 45 minutos`}
            errorText="Rompe la continuidad mental entre viajes y rutinas."
            fixedCode={`# Ajustar la marcha a la semana real celebrando haber mantenido el hilo encendido`}
            explanation="Flexibilidad inteligente vence siempre a rigidez frágil."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Define las 3 marchas (mínima, estándar, alta) para tu hábito principal de salud o estudio."
            ]}
            solutionCode={`// Tener escrita la marcha minima impide improvisar excusas en dias malos.`}
            language="javascript"
            solutionExplanation="Los sistemas flexibles sobreviven años enteros."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-12" accentColor="slate" objective="Diseñar hábitos en tres niveles adaptables a picos de trabajo o viajes." />

          {/* CAP 13 */}
          <h2 id="romper-malos-habitos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 13. Cómo desmontar malos hábitos subiendo fricción y cambiando señales
          </h2>
          <p>
            <strong>Introducción:</strong> Eliminar un hábito improductivo dejando un hueco vacío rara vez funciona porque la señal original (estrés, cansancio, aburrimiento) sigue apareciendo. Hay que hacer tres movimientos: ocultar la señal, multiplicar la fricción y sustituir la respuesta por algo sano equivalente.
          </p>
          <CodeBlock
            code={`// Inversion de las 4 palancas para cortar un habito no deseado
const protocoloDesmontaje = {
  1_invisible: "Sacar snack o consola de la vista habitual",
  2_pocoAtractivo: "Nombrar en frio el cansancio posterior real",
  3_altaFriccion: "Desloguear cuentas, limites de tiempo con PIN que guarde un amigo",
  4_sustitutoSano: "Cambiar scroll nocturno por infusion + libro ligero o audio tranquilo"
};
console.log(protocoloDesmontaje["4_sustitutoSano"]);`}
            language="javascript"
            title="desmontar_habito_negativo.js"
          />
          <MistakeCard
            title="Intentar dejar un mal hábito nocturno únicamente prohibiéndotelo sin poner reemplazo"
            language="bash"
            wrongCode={`# "Desde hoy a las 22:00 prohíbo tocar el movil" (quedandote mirando el techo aburrido)`}
            errorText="El aburrimiento vacío empuja de vuelta al antiguo hábito al tercer día."
            fixedCode={`# Tener listo un sustituto agradable de baja energia (revista, audio, novela, charla tranquila)`}
            explanation="No se borra un circuito viejo de golpe; se sobrescribe con una alternativa mejor."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Elige un hábito que te roba tiempo nocturno, identifica su señal real (estrés/aburrimiento) y prepara su sustituto concreto esta tarde."
            ]}
            solutionCode={`// Ejemplo: cambiar scroll en sofa por radio/podcast + te mientras preparas algo o lees papel.`}
            language="javascript"
            solutionExplanation="Hacer fácil el sustituto reduce recaídas casi sin esfuerzo."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-13" accentColor="slate" objective="Desactivar hábitos distractores aumentando fricción y sustituyendo respuestas." />

          {/* CAP 14 */}
          <h2 id="revision-semanal" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 14. Revisión semanal de 15 minutos para recalibrar antes de saturarte
          </h2>
          <p>
            <strong>Introducción:</strong> Sin pausa semanal de mantenimiento, las listas de tareas acumulan basura obsoleta y sientes que nunca terminas nada. Quince minutos cada viernes por la tarde o domingo devuelven control total sobre la semana entrante.
          </p>
          <CodeBlock
            code={`// Guion cerrado de 15 minutos los viernes a las 17:00
const revisionSemanal = [
  "Min 1-4: Vaciar papeles, capturas y bandeja de entrada pendiente",
  "Min 5-8: Reconocer 2 victorias reales cerradas esta semana",
  "Min 9-12: Detectar donde fallo friccion (que tarea se atoro y por que)",
  "Min 13-15: Elegir las 3 prioridades mayores de la semana proxima"
];
console.log("Bloques revision:", revisionSemanal.length);`}
            language="javascript"
            title="revision_semanal_15_min.js"
            output="Bloques revision: 4"
          />
          <MistakeCard
            title="Hacer la revisión semanal solo para lamentar lo que no hiciste"
            language="bash"
            wrongCode={`# Mirar la lista solo para tachar lo incumplido y añadir 20 cosas nuevas`}
            errorText="Convierte el ritual de control en un momento desagradable que terminarás evitando."
            fixedCode={`# Empezar siempre anotando lo si logrado y podar sin piedad tareas caducadas`}
            explanation="Limpiar objetivos que ya no importan libera tanta paz como completarlos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Agenda un bloque recurrente de 15 minutos todos los viernes a última hora bajo el nombre 'Cierre y Claridad'."
            ]}
            solutionCode={`// Cerrar la semana el viernes te regala un fin de semana mentalmente mucho mas libre.`}
            language="javascript"
            solutionExplanation="La mente deja de repasar pendientes si sabe que quedaron ordenados."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Resiliencia y Calibración"
            question="¿Qué combinación protege mejor un sistema de hábitos frente a semanas imprevistas de viaje o mucho trabajo?"
            options={[
              "Contar con una versión mínima elástica de 5–10 minutos, cumplir la regla de nunca fallar dos días seguidos y ajustar cada viernes en 15 minutos",
              "Compensar cada día fallado haciendo el doble de trabajo al día siguiente",
              "Prohibir descansos hasta recuperar todas las horas perdidas",
              "Abandonar el sistema completo cada vez que surge un imprevisto"
            ]}
            correctIndex={0}
            explanation="Correcto: elasticidad + retorno rápido + revisión breve mantienen vivo el sistema todo el año."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-14" accentColor="slate" objective="Sostener orden semanal mediante cierres breves de 15 minutos." />

          {/* CAP 15 */}
          <h2 id="sistema-anual-sostenible" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-slate-700 shrink-0" /> 15. Tu sistema anual sostenible sin perfeccionismo ni agotamiento
          </h2>
          <p>
            <strong>Introducción:</strong> La productividad real existe para liberar tiempo y tranquilidad para tu salud, relaciones y proyectos significativos —no para convertirte en un autómata estresado que optimiza hasta cómo lava los platos. Menos hábitos mejor elegidos superan siempre a agendas hiperoptimizadas.
          </p>
          <CodeBlock
            code={`// Principio de construccion trimestral por bloques (1 habito cada 6 semanas)
const hojaRutaAnual = {
  q1: "Consolidar sueño estable + lectura 10 min",
  q2: "Consolidar bloque profundo matinal 50 min",
  q3: "Consolidar rutina de movimiento 3 dias/semana",
  q4: "Pulir revision semanal y limites de desconexion"
};
console.log(Object.keys(hojaRutaAnual).length + " trimestres sostenibles");`}
            language="javascript"
            title="sistema_trimestral_anual.js"
            output="4 trimestres sostenibles"
          />
          <MistakeCard
            title="Medir tu valor humano por cuántas casillas marcaste hoy"
            language="bash"
            wrongCode={`# Sentir angustia en vacaciones o enfermedad por no cumplir metricas diarias`}
            errorText="La productividad tóxica daña exactamente el bienestar para el que querías organizarte."
            fixedCode={`# Recordar que el descanso y los dias lentos forman parte integral del rendimiento sano`}
            explanation="Un sistema bueno sabe acelerar cuando hace falta y parar con paz al terminar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Define qué único hábito vas a consolidar estas próximas 6 semanas antes de añadir el siguiente."
            ]}
            solutionCode={`// Un habito nuevo bien consolidado cada trimestre suma cuatro pilares enormes al final del año.`}
            language="javascript"
            solutionExplanation="Despacio y con continuidad llega mucho más lejos que deprisa en enero."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Sostenibilidad Anual"
            question="¿Cuál es la regla más sana para expandir hábitos durante todo un año sin quemarte?"
            options={[
              "Consolidar 1 o máximo 2 hábitos a la vez durante 4–6 semanas antes de añadir el siguiente, respetando descanso y ocio sin culpa",
              "Lanzar diez hábitos nuevos cada día 1 de enero",
              "Eliminar todo tiempo libre hasta cumplir el 100 % de objetivos",
              "Cambiar de aplicación organizativa cada dos semanas"
            ]}
            correctIndex={0}
            explanation="Correcto: ritmo secuencial de 1–2 hábitos a la vez con descanso protegido."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-15" accentColor="slate" objective="Integrar hábitos trimestralmente cuidando salud y descanso real." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 6 Plantillas y Scripts de Sistemas Productivos
          </h2>
          <p className="text-slate-600 mb-8">
            Utilidades en JavaScript y JSON para diseñar hábitos apilados, definir tus 3 marchas elásticas, calcular prioridades 1–3 y ejecutar tu revisión de viernes.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Constructor de apilamiento y versión de 2 minutos</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function definirHabito(anclaDiaria, version2Min, lugar) {
  return {
    regla: \`Despues de [\${anclaDiaria}], hare [\${version2Min}] en [\${lugar}]\`,
    objetivoInicial: "Presentarse todos los dias sin negociar duracion larga"
  };
}
console.log(definirHabito("servir cafe matinal", "abrir texto y escribir 3 lineas", "la mesa del salon"));`}
              language="javascript"
              title="proyecto_1_apilamiento_habitos.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de Hábito Elástico en 3 Niveles</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "habito": "Entrenamiento y movilidad",
  "minimo_diaCaotico": "8 minutos estiramientos y sentadillas en casa",
  "estandar_diaNormal": "35 minutos rutina completa de fuerza",
  "alto_diaDespejado": "50 minutos fuerza + 20 minutos caminata"
}`}
              language="json"
              title="proyecto_2_habito_elastico.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Selector diario 1–3 para limitar sobrecarga matinal</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function validarPlanDiario(prioridadesPrincipales, tareasSecundarias) {
  if (prioridadesPrincipales.length > 1) return "Recortar: elige exactamente UNA prioridad critica hoy";
  if (tareasSecundarias.length > 2) return "Mover extras al banco semanal (maximo 2 secundarias)";
  return "Plan diario equilibrado y ejecutable";
}
console.log(validarPlanDiario(["Cerrar reporte Q4"], ["Responder cliente", "Revisar factura"]));`}
              language="javascript"
              title="proyecto_3_validador_1_3.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Auditor JSON de fricción del entorno</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "habitoDeseado": { "pasosParaEmpezar": 1, "visibleEnCasa": true },
  "distractorNocturno": { "enOtraHabitacion": true, "sesionCerrada": true },
  "resultadoEsperado": "La opcion util gana por comodidad fisica"
}`}
              language="json"
              title="proyecto_4_auditor_fricion.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Detector de alerta ante doble fallo consecutivo</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function revisarRacha(cumplioAnteayer, cumplioAyer) {
  if (!cumplioAyer && !cumplioAnteayer) return "ALERTA: activar version de 2 minutos YA para reiniciar";
  if (!cumplioAyer) return "Un fallo suelto: retomar hoy normal para no fallar dos veces";
  return "Ritmo estable";
}
console.log(revisarRacha(true, false));`}
              language="javascript"
              title="proyecto_5_detector_doble_fallo.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Resumen automático de Revisión Semanal de viernes</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function cerrarSemana(logros, bloqueoPrincipal, ajusteFriccion, top3Siguiente) {
  return {
    celebrado: logros,
    aprendizaje: \`Ante [\${bloqueoPrincipal}], ajustare: [\${ajusteFriccion}]\`,
    focoLunes: top3Siguiente[0]
  };
}
console.log(cerrarSemana(["4 dias foco 50m"], "chat abierto martes", "silenciar avisos 9-11", ["Entregar fase 2"]));`}
              language="javascript"
              title="proyecto_6_revision_semanal.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> Glosario de Hábitos y Sistemas (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-slate-700 shrink-0" /> Preguntas Frecuentes sobre Hábitos y Consistencia
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-slate-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Referencias científicas y lecturas clave</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://onlinelibrary.wiley.com/doi/10.1002/ejsp.674" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Lally et al. (UCL) — How are habits formed: Modelling habit formation in the real world <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://solvingprocrastination.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Investigación sobre procrastinación y regulación emocional <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://jamesclear.com/habits" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Síntesis sobre sistemas, fricción y regla de 2 minutos <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Protege tus horas y entorno físico:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/gestion-tiempo-avanzada" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Gestión de Tiempo
                </Link>
                <Link href="/guias/minimalismo-digital" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800 bg-slate-200 hover:bg-slate-300 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Minimalismo Digital
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-05-13" dateReviewed="2026-12-06" />
        <RelatedGuides currentSlug="habitos-productivos" category="crecimiento" />
      </main>
    </div>
  );
}
