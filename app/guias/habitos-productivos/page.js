import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Clock, Target, Activity, Compass
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import FormulaCard from '@/components/guias/FormulaCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
  { term: "Bucle del Hábito", definition: "Ciclo automático compuesto por Señal disparadora, Antojo/Impulso, Respuesta conductual y Recompensa.", example: "Aburrimiento → abrir redes → estímulo rápido" },
  { term: "Fricción Conductual", definition: "Esfuerzo de pasos, tiempo o distancia necesario para iniciar o detener una conducta.", example: "Dejar zapatillas junto a la puerta reduce fricción" },
  { term: "Regla de los 2 Minutos", definition: "Reducir el inicio de cualquier hábito nuevo a una acción de máximo dos minutos para vencer la inercia inicial.", example: "'Abrir el documento y escribir 3 líneas'" },
  { term: "Intención de Implementación", definition: "Compromiso previo explícito con formato 'Cuando ocurra X situación, haré Y conducta en lugar Z'.", example: "Lunes a las 08:00, 20 min en escritorio" },
  { term: "Apilamiento de Hábitos", definition: "Conectar una conducta nueva inmediatamente después de un hábito ya automático en tu rutina.", example: "Tras servirme café → reviso mis 3 prioridades" },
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
    "dateModified": "2026-12-07",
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
              <div className="font-black text-white text-base">6 Plantillas + Revisión</div>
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
            <a href="#proyectos" className="text-slate-800 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Plantillas y Hojas</a>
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
            La motivación es un combustible emocional excelente para empezar un domingo por la tarde después de leer un libro inspirador, pero pésimo para sostener conductas un martes lluvioso con seis horas de sueño y tres problemas en la oficina. Cuando un cambio personal depende de &ldquo;tener ganas&rdquo; cada día, el resultado queda a merced de tu cansancio, tu hambre y tu estado de ánimo.
          </p>
          <p>
            Las metas sirven para elegir dirección —&ldquo;correr 10 kilómetros&rdquo; o &ldquo;leer veinte libros&rdquo;—, pero únicamente los <strong>sistemas</strong> producen progreso real semana tras semana. Además, las metas crean una trampa paradójica: quien alcanza una meta sin sistema suele volver a sus costumbres anteriores en dos meses. Un sistema bien armado elimina el debate interno repetitivo: define de antemano hora, lugar, material preparado y versión mínima para que ejecutar el hábito sea más fácil que inventar una excusa.
          </p>
          <ScenarioCompareCard
            title="Depender de fuerza de voluntad frente a operar con un sistema"
            subtitle="Por qué el diseño previo supera siempre al esfuerzo heroico improvisado"
            accentColor="slate"
            scenarios={[
              {
                label: "Enfoque basado en motivación",
                badge: "Frágil",
                tone: "rose",
                metrics: [
                  { label: "Decisión diaria", value: "Negociar cansado a las 19:00" },
                  { label: "Entorno", value: "Material guardado, móvil a mano" },
                  { label: "Duración habitual", value: "7 – 14 días" },
                ],
                summary: "Agota tu autocontrol en decisiones triviales y colapsa en cuanto llega una semana laboral complicada.",
              },
              {
                label: "Sistema cotidiano estable",
                badge: "Duradero",
                tone: "emerald",
                metrics: [
                  { label: "Decisión diaria", value: "Ya decidida (martes, jueves, sábado)" },
                  { label: "Entorno", value: "Libro o ropa lista a la vista" },
                  { label: "Duración habitual", value: "Meses y años" },
                ],
                summary: "Reduce la fricción inicial a casi cero y mantiene la conducta rodando incluso cuando el entusiasmo baja.",
              },
            ]}
            takeaway="No te falta carácter: te sobran micro-decisiones diarias antes de empezar lo que te importa."
          />
          <MythVsEvidenceCard
            title="Creer que la constancia depende de superpoderes genéticos de disciplina"
            mythLabel="Mito frecuente"
            myth="«Las personas constantes tienen una fuerza de voluntad sobrehumana; yo no tengo disciplina, soy un caso perdido.»"
            consequence="Lleva a rendirse rápido y a interpretar cada fallo de diseño como un defecto moral personal."
            evidenceLabel="Evidencia conductual"
            evidence="Los estudios de autocontrol en vida real muestran que quienes sostienen más hábitos no resisten más tentaciones, sino que estructuran su entorno para exponerse a menos tentaciones."
            explanation="Cambiar las pistas visibles en tu mesa y en tu teléfono cambia tu conducta diaria sin librar batallas mentales agotadoras."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Elige una meta que abandonaste el año pasado y tradúcela ahora en un sistema semanal repetible de exactamente 3 bloques concretos (día, momento y acción física)."
            ]}
            solutionText={`Meta antigua: «Mejorar mi nivel de inglés este año.»\nSistema semanal nuevo: «Lunes, miércoles y viernes de 08:15 a 08:30 escuchar un episodio breve de audio durante el trayecto al trabajo y anotar 3 expresiones en una libreta.»`}
            solutionExplanation="Pasar de un deseo abstracto a una cita física concreta elimina la niebla mental que bloquea la acción."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-01" accentColor="slate" objective="Sustituir fuerza de voluntad puntual por sistemas cotidianos estables." />

          {/* CAP 02 */}
          <h2 id="bucle-del-habito" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-slate-700 shrink-0" /> 2. El bucle del hábito: señal, antojo, respuesta y recompensa inmediata
          </h2>
          <p>
            Todo hábito —tanto salir a caminar después de comer como abrir redes sociales cada vez que te atascas con un correo— opera sobre el mismo circuito de cuatro piezas: una <strong>señal</strong> que capta tu atención, un <strong>antojo</strong> de cambiar de estado interno, una <strong>respuesta</strong> concreta y una <strong>recompensa</strong> que indica al cerebro que merece la pena repetir la secuencia mañana.
          </p>
          <p>
            Aquí aparece el gran obstáculo de los hábitos saludables y productivos: sus premios mayores (forma física, ahorro, dominio de un idioma) llegan meses o años después, mientras que los malos hábitos ofrecen alivio instantáneo en tres segundos. Para cerrar esa brecha temporal necesitas diseñar una pequeña <strong>recompensa inmediata</strong> alineada con tu meta —marcar un check visible, disfrutar un buen café tras el bloque o escuchar tu podcast favorito solo mientras caminas—.
          </p>
          <ProtocolCard
            title="Anatomía práctica del bucle en 4 fases"
            subtitle="Usa estos cuatro pasos para construir un hábito útil o diagnosticar uno que te sabotea"
            duration="5 min diseño"
            intensity="Arquitectura"
            accentColor="slate"
            steps={[
              {
                label: "1. Señal clara e inconfundible",
                detail: "Define el disparador físico exacto: terminar el café, cerrar el portátil o ver las zapatillas junto a la puerta.",
                cue: "Sin señal externa visible, el hábito depende de tu memoria agotada.",
              },
              {
                label: "2. Antojo o cambio de estado buscado",
                detail: "Asocia la acción a un alivio atractivo: despejar la pesadez de sobremesa, bajar tensión o sentir control de la mañana.",
                cue: "Emparejar la actividad con algo que disfrutas (música o audio exclusivo) eleva el deseo.",
              },
              {
                label: "3. Respuesta de mínima resistencia",
                detail: "Asegura que la acción principal pueda iniciarse en menos de dos minutos sin preparativos engorrosos.",
                cue: "Ejemplo: caminar 12 minutos por la manzana en lugar de planear una ruta de 90 minutos.",
              },
              {
                label: "4. Recompensa inmediata coherente",
                detail: "Cierra el circuito con una señal positiva al terminar: tachar la casilla en papel, ducha tibia o pausa sin culpa.",
                cue: "El cerebro repite lo que termina en sensación satisfactoria, no lo que termina en reproche.",
              },
            ]}
          />
          <MythVsEvidenceCard
            title="Premiar un hábito sano con una recompensa que contradice tu objetivo"
            mythLabel="Error frecuente"
            myth="«Caminé 20 minutos, así que ahora me merezco comer tres bollos o pasar dos horas extra en el sofá con el móvil.»"
            consequence="Anula el beneficio físico o mental del hábito y crea una relación de castigo-premio que impide consolidar una identidad coherente."
            evidenceLabel="Práctica recomendada"
            evidence="Elegir recompensas inmediatas alineadas con el estilo de vida que construyes: una infusión o café de calidad, música reservada para entrenar o registrar tu avance visible."
            explanation="La recompensa más estable refuerza la identidad que deseas mantener, no la sabotea."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Desmonta en las cuatro fases (señal, antojo, respuesta y recompensa) un hábito automático que repites cada tarde sin proponértelo."
            ]}
            solutionText={`Señal: Bajón de energía a las 16:00 tras responder correos.\nAntojo: Descansar la vista y cambiar de estímulo.\nRespuesta actual: Abrir noticias y redes durante 25 minutos.\nRespuesta sustituta: Levantarme a beber un vaso de agua y estirar 4 minutos mirando por la ventana.\nRecompensa: Vuelvo despejado sin culpa ni fatiga visual.`}
            solutionExplanation="Ver las cuatro piezas por separado te permite conservar el descanso real cambiando únicamente la respuesta improductiva."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-02" accentColor="slate" objective="Identificar señal, impulso, acción y recompensa de cualquier hábito." />

          {/* CAP 03 */}
          <h2 id="entorno-y-fricion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-slate-700 shrink-0" /> 3. Diseño del entorno y fricción: hacer obvio lo útil e incómodo lo inútil
          </h2>
          <p>
            Tu habitación, tu cocina y tu escritorio toman decisiones por ti mucho antes de que intervenga el pensamiento consciente. El principio conocido como la <strong>regla de los 20 segundos</strong> muestra un patrón consistente: si empezar una conducta útil requiere más de un paso previo (sacar la guitarra de una funda en el armario, buscar el libro en otra sala), tu cerebro cansado elegirá la alternativa más cómoda al alcance de la mano.
          </p>
          <p>
            La misma palanca funciona a la inversa contra tus peores distractores. Dejar el cargador del móvil fuera del dormitorio, cerrar sesión en redes sociales en el ordenador o retirar snacks de la encimera añade esos veinte segundos de fricción silenciosa que apagan impulsos automáticos antes de que secuestren tu atención. Un <em>reset nocturno de dos minutos</em> dejando la mesa lista para tu primera tarea del día siguiente multiplica el cumplimiento sin esfuerzo extra.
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
          <InteractiveChecklistCard
            storageKey="habitos-auditoria-entorno"
            title="Auditoría física de fricción y reset nocturno (2 minutos)"
            subtitle="Aplica estos ajustes físicos hoy para que tu entorno trabaje a tu favor toda la semana"
            accentColor="slate"
            items={[
              { id: "env-1", label: "Cargador del móvil movido fuera del dormitorio o lejos de la cama", detail: "Usa un despertador básico para evitar iniciar y terminar el día mirando notificaciones.", tag: "Descanso" },
              { id: "env-2", label: "Herramienta de tu hábito principal visible y lista en ≤ 1 paso", detail: "Libro sobre la mesa, botella llena junto al teclado o ropa deportiva preparada la noche antes.", tag: "Baja fricción" },
              { id: "env-3", label: "Notificaciones no humanas desactivadas en móvil y escritorio", detail: "Conserva solo llamadas y avisos críticos; elimina badges rojos y alertas de noticias.", tag: "Alta fricción" },
              { id: "env-4", label: "Sesión cerrada en redes sociales dentro del navegador laboral", detail: "Tener que introducir contraseña corta el 80 % de las aperturas por reflejo automático.", tag: "Barrera 20 s" },
              { id: "env-5", label: "Reset nocturno de 2 minutos en el escritorio al cerrar el día", detail: "Deja abierta solo la libreta o el documento con el que arrancarás mañana por la mañana.", tag: "Reset" },
            ]}
          />
          <MythVsEvidenceCard
            title="Confiar en que vas a ignorar un teléfono encendido junto al codo"
            mythLabel="Error frecuente"
            myth="«Tengo el móvil boca arriba con WhatsApp Web en una esquina, pero yo sé controlarme y no lo miro.»"
            consequence="La simple presencia visual del dispositivo consume capacidad cognitiva continua y activa vigilancia pasiva aunque no toques la pantalla."
            evidenceLabel="Práctica recomendada"
            evidence="Retirar físicamente el teléfono a otra habitación o dentro de un cajón cerrado durante bloques de foco y cerrar pestañas de mensajería."
            explanation="Fuera de tu campo visual y auditivo significa cero gasto continuo de autocontrol."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Ejecuta hoy mismo un cambio físico de fricción que te tome menos de 2 minutos en tu dormitorio o en tu mesa de trabajo."
            ]}
            solutionText={`Cambio de mayor retorno inmediato: Mover el cargador del móvil a un enchufe del salón y colocar un libro en papel en la mesita de noche.\nEfecto directo: Elimina el scroll nocturno y recupera 20 minutos de lectura serena desde el primer día.`}
            solutionExplanation="Un ajuste físico hecho una sola vez trabaja en silencio cada noche sin pedirte disciplina extra."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-03" accentColor="slate" objective="Optimizar tu entorno físico bajando fricción al hábito útil y subiéndola al distractor." />

          {/* CAP 04 */}
          <h2 id="regla-dos-minutos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 4. La regla de los 2 minutos: escalar hacia abajo para empezar siempre
          </h2>
          <p>
            Cuando miras con honestidad por qué llevas semanas sin empezar un proyecto, el muro casi nunca es la hora completa de trabajo: es el paso de cero a uno. Ante un objetivo formulado como &ldquo;escribir el informe completo&rdquo; o &ldquo;entrenar una hora intensa&rdquo;, un cerebro cansado percibe amenaza y pospone el inicio indefinidamente.
          </p>
          <p>
            La <strong>regla de los 2 minutos</strong> resuelve este bloqueo reduciendo el umbral de entrada a una acción casi ridícula por pequeña: abrir el documento y redactar tres frases, repasar cinco tarjetas de idioma, ponerse las zapatillas y bajar al portal o recoger solo lo que hay sobre la mesa. Una vez cruzado ese umbral desaparece la resistencia psicológica más fuerte y la propia inercia del movimiento suele llevarte más lejos. Primero estandarizas el hecho de presentarte cada día; únicamente cuando el hábito ya es automático optimizas su duración o intensidad.
          </p>
          <DialogueCompareCard
            title="Escalar hacia abajo: ambición paralizante frente a puerta de 2 minutos"
            context="Llegas cansado a las 19:30 después de una jornada densa y te toca avanzar en tu hábito de lectura o escritura."
            beforeLabel="Mentalidad todo-o-nada"
            beforeText={`«Si no tengo una hora entera despejada para escribir 1.500 palabras en condiciones, no tiene sentido sentarme. Mejor lo dejo para el sábado por la mañana.»`}
            afterLabel="Regla de los 2 minutos"
            afterText={`«Mi único compromiso hoy es abrir el archivo, escribir tres frases sin editar y cerrar si sigo agotado. Dos minutos caben en cualquier martes.»`}
            whyItWorks="Rompe la inercia inicial sin activar resistencia emocional; en la mayoría de los días, una vez cruzados los dos minutos, continúas diez o quince minutos más sin esfuerzo."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Pensar que una sesión de 3 a 5 minutos «no cuenta para nada»"
            mythLabel="Error frecuente"
            myth="«Como hoy solo tengo 10 minutos libres y no puedo ir una hora al gimnasio, mejor me quedo en el sofá.»"
            consequence="El perfeccionismo todo-o-nada convierte un día apretado en una semana en blanco y destruye la continuidad del hábito."
            evidenceLabel="Práctica recomendada"
            evidence="Hacer diez flexiones, veinte sentadillas o tres minutos de movilidad en casa para mantener vivo el voto de identidad y proteger la frecuencia semanal."
            explanation="No se puede optimizar un hábito que todavía no existe de forma regular; primero asegura presencia, después volumen."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Traduce el hábito que más te cuesta arrancar ahora mismo a una versión literal que dure ≤ 120 segundos y ejecútala hoy mismo."
            ]}
            solutionText={`Hábito grande: «Ordenar por completo mis finanzas personales.»\nPuerta de 2 minutos: «Abrir la hoja mensual y anotar únicamente el saldo actual de la cuenta y los gastos de hoy.»`}
            solutionExplanation="Hacer la entrada tan ligera que resulte imposible rechazarla convierte la constancia en algo natural."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-04" accentColor="slate" objective="Eliminar la resistencia inicial escalando cada hábito a un arranque de 2 minutos." />

          {/* CAP 05 */}
          <h2 id="apilamiento-habitos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 5. Apilamiento de hábitos e intenciones de implementación con hora y lugar
          </h2>
          <p>
            Decir &ldquo;esta semana voy a meditar o estudiar más&rdquo; falla por una razón simple: tu cerebro no recibe ninguna pista sobre cuándo ni dónde ejecutar esa intención. Las investigaciones sobre <strong>intenciones de implementación</strong> (Peter Gollwitzer) demuestran que especificar explícitamente momento, ubicación y acción concreta multiplica las tasas de cumplimiento real frente a propósitos genéricos.
          </p>
          <p>
            Una forma todavía más fiable consiste en el <strong>apilamiento de hábitos</strong>: conectar una conducta nueva inmediatamente después de una rutina que ya haces en piloto automático todos los días (apagar la cafetera, cepillarte los dientes, cerrar la tapa del ordenador al acabar la jornada). En lugar de inventar un hueco nuevo en la agenda, aprovechas las vías neuronales ya consolidadas como locomotora para el nuevo hábito.
          </p>
          <EditorialTemplateCard
            title="Fórmula de Apilamiento e Intención de Implementación"
            category="Diseño de disparadores"
            accentColor="slate"
            template={`FÓRMULA 1 — APILAMIENTO SOBRE ANCLA AUTOMÁTICA:
«Inmediatamente después de [HÁBITO QUE YA CUMPLO EL 95 % DE LOS DÍAS],
haré [ACCIÓN NUEVA DE 2–10 MINUTOS] en [LUGAR EXACTO].»

Ejemplos probados:
• Después de servir el café matinal → escribiré mis 1–3 prioridades del día en la libreta de la cocina.
• Después de cerrar la tapa del portátil a las 18:00 → prepararé la ropa deportiva junto a la puerta.
• Después de cepillarme los dientes por la noche → leeré 5 páginas en papel antes de apagar la luz.

FÓRMULA 2 — INTENCIÓN CON DÍA, HORA Y LUGAR:
«Los [DÍAS] a las [HORA] haré [CONDUCTA ESPECÍFICA] durante [MINUTOS] en [ESPACIO].»
• Ejemplo: «Lunes, miércoles y viernes a las 19:00 estudiaré 25 minutos del curso en el escritorio sin móvil.»`}
            usageTip="Elige solo anclas inamovibles (despertar, comer, cepillar dientes, terminar turno); nunca apiles un hábito nuevo detrás de otro que aún no dominas."
          />
          <MythVsEvidenceCard
            title="Encadenar un hábito joven detrás de un ancla inestable"
            mythLabel="Error frecuente"
            myth="«Después de hacer 30 minutos de yoga al amanecer (que apenas cumplo dos veces al mes), escribiré mi diario y estudiaré alemán.»"
            consequence="En cuanto falla el primer eslabón débil, se derrumba la cadena completa y sientes que arruinaste todo el día."
            evidenceLabel="Práctica recomendada"
            evidence="Enganchar cada hábito nuevo a gestos cotidianos con cumplimiento ≥ 95 % (ducha, comida, llegada a casa, cierre de jornada)."
            explanation="Un ancla sólida absorbe las variaciones del día y mantiene el disparador activo incluso en semanas con horarios cambiantes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Redacta dos fórmulas de apilamiento usando únicamente anclas que hayas cumplido los siete días de la última semana."
            ]}
            solutionText={`1. Después de cerrar el ordenador al terminar mi jornada laboral, anotaré en un post-it la prioridad número uno de mañana.\n2. Después de fregar los platos de la cena, dejaré la botella de agua llena junto al escritorio.`}
            solutionExplanation="Ese cierre breve crea una frontera psicológica limpia entre trabajo y descanso, y despeja el arranque de la mañana siguiente."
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
            Pasar el día tachando veinte recados pequeños mientras el único entregable que cambia tu mes sigue intacto a las seis de la tarde es la trampa productiva más frecuente. Las listas interminables con dieciocho pendientes no te organizan: te saturan visualmente y empujan al cerebro a refugiar su ansiedad en tareas fáciles de poco impacto para sentir el alivio rápido de tachar algo.
          </p>
          <p>
            La <strong>regla 1–3</strong> impone un límite físico honesto antes de empezar la jornada: exactamente <strong>una prioridad crítica</strong> que define si el día valió la pena y un máximo de <strong>dos tareas medianas</strong> complementarias. Acotar el horizonte visual a tres líneas elimina la fatiga de elección entre veinte opciones y garantiza que tu mejor energía se invierta en entregables con impacto real. Todo lo demás vive en una lista secundaria guardada fuera de tu vista hasta que la prioridad número uno haya avanzado de forma tangible.
          </p>
          <EditorialTemplateCard
            title="Tarjeta Diaria 1–3 (Cabe en un Post-it)"
            category="Priorización matinal"
            accentColor="slate"
            template={`FECHA: [DD/MM/AAAA]

[ 1 ] PRIORIDAD IMPRESCINDIBLE (bloque protegido antes del correo):
→ [Ej. Terminar el borrador completo de la propuesta para el cliente X]

[ 2 ] TAREA IMPORTANTE A:
→ [Ej. Revisar factura pendiente y confirmar cobro]

[ 3 ] TAREA IMPORTANTE B:
→ [Ej. Preparar guion de 5 puntos para la reunión del jueves]

--- BANCO SECUNDARIO (solo si sobra margen tras cerrar el bloque 1) ---
• Responder mensajes no urgentes / archivar documentos / recados menores`}
            usageTip="Escríbela la tarde anterior en cinco líneas; al empezar la mañana solo miras el punto [1] durante los primeros 45–60 minutos."
          />
          <MythVsEvidenceCard
            title="Arrancar la mañana abriendo el correo y dejando que terceros dicten tu agenda"
            mythLabel="Error frecuente"
            myth="«A las 09:00 abro la bandeja de entrada para ponerme al día y paso dos horas respondiendo peticiones ajenas antes de tocar lo mío.»"
            consequence="Llegas a tu proyecto clave a media tarde con fatiga de decisión y la sensación constante de trabajar mucho sin avanzar."
            evidenceLabel="Práctica recomendada"
            evidence="Dedicar los primeros 45–60 minutos de la jornada a tu prioridad número uno antes de revisar bandejas o chats, salvo en puestos de atención en vivo."
            explanation="Casi ningún correo requiere respuesta instantánea a las 09:01, pero proteger esa primera hora transforma toda tu semana."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Toma tu lista actual de pendientes, selecciona tu prioridad 1 y máximo 2 tareas secundarias para mañana en una hoja aparte y guarda el resto fuera de tu campo visual."
            ]}
            solutionText={`Prioridad 1: Redactar las secciones 1 a 3 del informe trimestral (09:00–10:30).\nSecundaria A: Confirmar fechas con proveedor.\nSecundaria B: Actualizar calendario de entregas.\nResultado: Reducir el campo visual a tres líneas baja la ansiedad y dispara la tasa real de cierre.`}
            solutionExplanation="Una lista corta y ejecutable produce cierre real; una lista infinita solo produce culpa al atardecer."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-06" accentColor="slate" objective="Filtrar tu agenda diaria eligiendo 1 prioridad clave y 2 secundarias." />

          {/* CAP 07 */}
          <h2 id="energia-y-cronotipo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-slate-700 shrink-0" /> 7. Gestión de energía y cronotipo: alinear tareas difíciles con tu pico
          </h2>
          <p>
            No todas las horas del reloj rinden igual. Noventa minutos de análisis, escritura o resolución de problemas durante tu pico biológico de alerta suelen producir mejor trabajo que cuatro horas arrastrándote al final de la tarde. La gestión del tiempo clásica falla cuando coloca tareas mecánicas en las mejores horas del día y deja el trabajo creativo para el momento de menor lucidez.
          </p>
          <p>
            Cada persona tiene un <strong>cronotipo</strong> propio: algunos piensan con mayor nitidez entre las 08:00 y las 11:30, mientras que otros alcanzan su mejor tramo a media tarde. Antes de buscar trucos complejos, protege los tres cimientos biológicos que sostienen toda productividad sostenible —dormir entre 7 y 8 horas reales, caminar 20–30 minutos con luz natural y descansar lejos de pantallas cada 60–90 minutos— y alinea tu tarea exigente con tu franja más despejada.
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
          <ScenarioCompareCard
            title="Misma jornada de 8 horas: desalineada vs. alineada a tu pico cognitivo"
            subtitle="Reordenar el cuándo suele aportar más rendimiento que añadir horas extra"
            accentColor="slate"
            scenarios={[
              {
                label: "Agenda desalineada (reactiva)",
                badge: "Desgaste",
                tone: "rose",
                metrics: [
                  { label: "09:00 – 11:30 (Pico)", value: "40 correos y administración" },
                  { label: "14:30 – 16:00 (Valle)", value: "Reuniones densas sin foco" },
                  { label: "17:30 – 19:30 (Fatiga)", value: "Intentar informe estratégico" },
                ],
                summary: "Desperdicia tu mejor combustible cerebral en rutina mecánica y alarga la jornada con errores evitables.",
              },
              {
                label: "Agenda alineada al cronotipo",
                badge: "Eficiente",
                tone: "emerald",
                metrics: [
                  { label: "09:00 – 10:30 (Pico)", value: "Bloque protegido prioridad 1" },
                  { label: "11:30 y 15:00 (Valle)", value: "Lotes de correo y recados" },
                  { label: "16:30 – 18:00 (Repunte)", value: "Colaboración y cierre limpio" },
                ],
                summary: "Cierra lo importante a mediodía, reduce el estrés vespertino y preserva energía real para tu vida personal.",
              },
            ]}
            takeaway="Bloquea tu pico cognitivo en el calendario igual que una cita con un cliente importante: lo que no proteges lo ocupan urgencias ajenas."
          />
          <MythVsEvidenceCard
            title="Forzar madrugones extremos recortando horas de sueño"
            mythLabel="Error frecuente"
            myth="«Para ser productivo tengo que levantarme a las 05:00 aunque me acueste a medianoche.»"
            consequence="El déficit acumulado de sueño reduce memoria de trabajo, creatividad y control de impulsos, anulando cualquier hora ganada al reloj."
            evidenceLabel="Práctica recomendada"
            evidence="Respetar tus 7–8 horas reales de descanso y proteger tus mejores 90–120 minutos naturales según tu propio horario biológico."
            explanation="La calidad de tus horas despiertas depende directamente de la calidad de tu descanso nocturno."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Observa durante tres días en qué franja piensas con mayor claridad y reserva ese tramo en tu calendario bajo el título «Ocupado — Bloque de Enfoque»."
            ]}
            solutionText={`Registro de 3 días: Mi mayor lucidez ocurre de 09:30 a 11:30; de 14:30 a 16:00 baja mucho mi precisión.\nAjuste: Bloque recurrente de lunes a viernes 09:30–11:00 reservado para creación y análisis; correos y llamadas administrativas movidas a las 14:45.`}
            solutionExplanation="Proteger tu mejor franja duplica la calidad del trabajo sin añadir una sola hora extra al día."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-07" accentColor="slate" objective="Ubicar tareas de alta exigencia en tu franja biológica más despejada." />

          {/* CAP 08 */}
          <h2 id="trabajo-profundo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 8. Bloques de trabajo profundo frente a multitarea fragmentada
          </h2>
          <p>
            Lo que llamamos &ldquo;multitarea&rdquo; en tareas cognitivas complejas es en realidad un cambio rápido y costoso de contexto. La investigadora Sophie Leroy demostró que, cada vez que saltas de un informe para contestar un chat de treinta segundos, parte de tu atención queda pegada al mensaje anterior —fenómeno llamado <strong>residuo de atención</strong>—, obligando al cerebro a reconstruir el hilo mental una y otra vez.
          </p>
          <p>
            Por eso un solo bloque limpio de cincuenta minutos sin notificaciones, con una única ventana abierta y un descanso físico real de diez minutos al terminar, suele producir más trabajo sólido que tres horas salpicadas de avisos. Incluso mirar el teléfono veinte segundos durante una pausa breve reactiva el circuito de alerta y empeora el rendimiento del siguiente bloque. Agrupar la comunicación en dos o tres ventanas fijas al día te permite seguir siendo puntual y colaborador sin triturar tu concentración.
          </p>
          <ProtocolCard
            title="Protocolo de Bloque de Trabajo Profundo (50 / 10)"
            subtitle="Estructura limpia para concentrarte sin residuo de atención en tu tarea más exigente"
            duration="60 min ciclo"
            intensity="Foco limpio"
            accentColor="slate"
            steps={[
              {
                label: "Definir un entregable observable (2 min antes)",
                detail: "Escribe exactamente qué quedará terminado al sonar el temporizador: «borrador de 600 palabras» o «revisión completa de 3 hojas».",
                cue: "Los objetivos vagos («avanzar proyecto») invitan a abrir pestañas irrelevantes.",
              },
              {
                label: "Blindar el entorno digital y físico",
                detail: "Cierra correo y mensajería, deja abiertas solo las pestañas imprescindibles y coloca el móvil en modo avión fuera de tu mesa.",
                cue: "Si necesitas buscar un dato en internet, anótalo en papel y búscalo al final del bloque.",
              },
              {
                label: "Ejecutar 50 minutos sin saltos de contexto",
                detail: "Mantente en una única línea de trabajo; cuando surja una idea ajena, apúntala en una hoja auxiliar sin cambiar de ventana.",
                cue: "Anotar la distracción en papel calma al cerebro sin romper el flujo.",
              },
              {
                label: "Descanso real de 10 minutos sin pantalla",
                detail: "Levántate, bebe agua, estira espalda y mira a un punto lejano por la ventana; evita revisar redes durante la pausa.",
                cue: "Mirar el móvil en la pausa satura el mismo circuito visual que acabas de esforzar.",
              },
            ]}
          />
          <FormulaCard
            title="Coste real del cambio de contexto y las interrupciones"
            formula="Minutos útiles = (Horas × 60) − (Interrupciones/h × Horas × 8 min)"
            variables={[
              { symbol: "Horas", label: "Duración teórica dedicada a una tarea compleja" },
              { symbol: "Interrupciones/h", label: "Número de avisos, chats o cambios de pestaña por hora" },
              { symbol: "8 min", label: "Peaje medio conservador entre distracción y recuperación del hilo" },
            ]}
            example={{
              title: "Bloque de 2 horas con 4 interrupciones por hora",
              inputs: ["Duración: 2 horas (120 min)", "Avisos: 4 por hora (8 en total)", "Peaje por salto: 8 min"],
              calculation: "120 min − (4 × 2 × 8 min) = 120 − 64 = 56 minutos útiles reales",
              result: "Solo 56 min efectivos de 120 min (pierdes el 53 % del bloque)",
            }}
            takeaway="Eliminar apenas 3 o 4 interrupciones por hora duplica tu rendimiento efectivo sin alargar la jornada."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Creer que responder chats al segundo mientras trabajas te vuelve más ágil"
            mythLabel="Error frecuente"
            myth="«Mantengo Slack y WhatsApp parpadeando en una esquina para demostrar disponibilidad constante.»"
            consequence="Cada parpadeo rompe el modelo mental en curso, eleva errores tontos y duplica el tiempo necesario para cerrar entregas serias."
            evidenceLabel="Práctica recomendada"
            evidence="Agrupar mensajería y correo en tres ventanas claras (por ejemplo 11:00, 14:00 y 17:30) y avisar al equipo cuándo estás en bloque de concentración."
            explanation="Responder en lotes ordenados te mantiene igual de fiable para tus colegas mientras proteges la calidad de tu trabajo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Ejecuta hoy un único bloque cronometrado de 45–50 minutos con el teléfono en otra habitación y todas las pestañas no relacionadas cerradas."
            ]}
            solutionText={`Preparación: Objetivo escrito en papel + móvil en la cocina + temporizador a 50 minutos.\nObservación: La mayoría de personas se sorprende al comprobar que en un solo bloque limpio avanza tanto como en media mañana interrumpida.`}
            solutionExplanation="Una sola sesión de trabajo profundo al día transforma la sensación de control de toda tu semana laboral."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-08" accentColor="slate" objective="Eliminar multitarea agrupando avisos y protegiendo bloques de enfoque." />

          {/* CAP 09 */}
          <h2 id="procrastinacion-emocional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 9. Por qué procrastinamos: regulación emocional, no simple pereza
          </h2>
          <p>
            Las investigaciones de Timothy Pychyl y Fuschia Sirois muestran una realidad liberadora: procrastinar rara vez es un problema de organización o de pereza moral, sino una estrategia fallida de <strong>regulación emocional a corto plazo</strong>. Aplazamos un informe, una llamada o un trámite porque esa tarea despierta aburrimiento, ambigüedad sobre cómo empezar o miedo silencioso a que nuestro resultado sea juzgado como mediocre.
          </p>
          <p>
            El cerebro busca alivio inmediato escapando hacia tareas agradables o triviales (ordenar carpetas, mirar vídeos, limpiar el correo). Insultarte por ello empeora el malestar interno y dispara aún más deseo de evasión. La salida eficaz combina autocompasión práctica —nombrar la emoción sin dramatizar— con dos herramientas concretas: dividir la tarea ambigua en el primer paso físico diminuto y redactar un <strong>borrador deliberadamente imperfecto</strong> separando crear de corregir.
          </p>
          <DialogueCompareCard
            title="Desbloquear la procrastinación: culpa paralizante frente a borrador imperfecto"
            context="Llevas tres días evitando empezar una presentación clave porque temes que no quede a la altura."
            beforeLabel="Autocrítica que alimenta la evasión"
            beforeText={`«Soy un vago inútil, otra vez perdí la mañana mirando vídeos en lugar de trabajar. Tiene que quedar impecable a la primera, pero ahora ya estoy demasiado bloqueado para empezar.»`}
            afterLabel="Diagnóstico emocional + borrador feo de 10 min"
            afterText={`«Noto inseguridad porque quiero que salga perfecto a la primera. Voy a poner 10 minutos en el reloj para escribir un índice sucio y feo sin corregir una sola coma; editar vendrá en un segundo bloque.»`}
            whyItWorks="Quita la presión de la perfección simultánea, baja la alarma emocional y permite entrar en movimiento; una vez existe un borrador imperfecto, corregirlo cuesta una fracción del esfuerzo."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Usar la culpa y el autocastigo como motor para ponerse a trabajar"
            mythLabel="Error frecuente"
            myth="«Si soy duro conmigo mismo y me siento culpable por aplazar, por fin reaccionaré y me pondré serio.»"
            consequence="La culpa incrementa el estrés emocional —precisamente el detonante que empujó a evitar la tarea—, atrapándote en un círculo vicioso de más distracción."
            evidenceLabel="Evidencia psicológica"
            evidence="Reconocer el bloqueo sin insultarte, perdonar el retraso anterior y comprometerte a 10 minutos de primer borrador con permiso explícito de parar al sonar el aviso."
            explanation="Estudios universitarios demuestran que quienes se perdonan haber procrastinado un examen aplazan significativamente menos en el siguiente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Toma la tarea que llevas más días esquivando, nombra en una palabra qué emoción te dispara (ambigüedad, tedio o miedo a fallar) y haz exactamente 10 minutos de borrador sucio sin editar."
            ]}
            solutionText={`Tarea evitada: Enviar presupuesto a un cliente exigente.\nEmoción detectada: Miedo a equivocarme en el precio o recibir un no.\nAcción de 10 min: Escribir en un documento vacío los 4 conceptos del trabajo y una horquilla aproximada sin redactar aún el correo final.`}
            solutionExplanation="El movimiento concreto desinfla el miedo mucho mejor que seguir dándole vueltas en abstracto."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-09" accentColor="slate" objective="Vencer bloqueos atacando ambigüedad y perfeccionismo en vez de usar culpa." />

          {/* CAP 10 */}
          <h2 id="registro-minimo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 10. Registro mínimo viable sin caer en obsesión de aplicaciones complejas
          </h2>
          <p>
            Dedicar todo un fin de semana a construir un panel multicolor con fórmulas, etiquetas y dieciséis hábitos simultáneos es una forma sofisticada de procrastinar. Un buen registro funciona como un andamio ligero mientras construyes un hábito nuevo, no como un trabajo administrativo nocturno que te quita diez minutos cada día.
          </p>
          <p>
            Una cuadrícula mínima de papel pegada junto al escritorio o tres filas en una nota sencilla bastan para ofrecer retroalimentación visual inmediata y reforzar tu identidad con cada casilla marcada. Ver cinco o seis marcas seguidas en tu campo visual aporta una pequeña dosis de satisfacción inmediata que sustituye la recompensa lejana del hábito. Limita el seguimiento activo a un máximo de <strong>dos o tres hábitos en construcción</strong>; cuando uno ya se ejecuta sin pensar durante un par de meses, sácalo del registro para dejar espacio limpio.
          </p>
          <EditorialTemplateCard
            title="Tracker Visual de 7 Días (Máximo 3 Hábitos Activos)"
            category="Seguimiento ligero"
            accentColor="slate"
            template={`SEMANA DEL: [DD/MM] AL [DD/MM]
Leyenda: [X] Cumplido   [M] Versión mínima (2–5 min)   [—] Fallo aislado (retomar mañana)

HÁBITO ACTIVO                               | L | M | X | J | V | S | D | Total
--------------------------------------------|---|---|---|---|---|---|---|------
1. Movimiento 20 min (mín: 5 min movilidad) |   |   |   |   |   |   |   |  /7
2. Bloque profundo 50 min antes del correo  |   |   |   |   |   |   |   |  /5
3. Lectura 10 min en papel sin pantalla     |   |   |   |   |   |   |   |  /7

NOTA DE AJUSTE DEL VIERNES:
• ¿Qué fricción apareció? → [___________________________________________]
• ¿Qué cambio mínimo haré la próxima semana? → [________________________]`}
            usageTip="Imprímelo o cópialo en una tarjeta de papel junto al café; marcar con bolígrafo a la vista refuerza el circuito sin depender de batería ni apps."
          />
          <MythVsEvidenceCard
            title="Rastrear 14 hábitos diarios en una app compleja o obsesionarse con rachas artificiales"
            mythLabel="Error frecuente"
            myth="«Cada noche paso 15 minutos marcando 14 casillas en el teléfono; si pierdo una racha perfecta siento que todo se arruinó.»"
            consequence="El sistema de registro pesa más que los hábitos mismos y la ley de Goodhart distorsiona el objetivo: haces cosas mecánicas solo por salvar el número."
            evidenceLabel="Práctica recomendada"
            evidence="Seguir ≤ 3 hábitos en formación real, celebrar una tasa de cumplimiento sostenible (por ejemplo 80 % mensual) y retirar del tracker los hábitos ya automáticos."
            explanation="El registro es una herramienta temporal al servicio de tu bienestar, nunca un examen diario del que dependa tu ánimo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Dibuja en media hoja o tarjeta una cuadrícula sencilla para esta semana con tus 2 únicos hábitos prioritarios y colócala en un lugar visible."
            ]}
            solutionText={`Tarjeta semanal en mi escritorio:\n1. Bloque 50 min prioridad 1 (L–V).\n2. Caminar 20 min sin móvil (L–D).\nRegla: Marcar la casilla justo al terminar cada bloque, nunca al día siguiente.`}
            solutionExplanation="Menos fricción visual y menos elementos activos se traducen en seguimiento real durante meses."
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
            Nadie tiene un año perfecto: llegan resfriados, viajes imprevistos, noches sin dormir y emergencias familiares. En el estudio longitudinal de Phillippa Lally sobre formación de hábitos, omitir una sola ocasión no tuvo ningún impacto negativo relevante en la consolidación a largo plazo. Lo que realmente destruye un hábito no es el primer fallo, sino el efecto dominó del segundo día.
          </p>
          <p>
            La regla de <strong>nunca fallar dos veces seguidas</strong> convierte la recuperación rápida en tu verdadera métrica de consistencia. Si ayer no pudiste entrenar, leer o hacer tu bloque profundo, hoy tu prioridad no es compensar con el doble de esfuerzo, sino reenganchar con una versión mínima limpia de dos o cinco minutos para impedir que la pausa aislada se transforme en un nuevo hábito de abandono. Mantener esa promesa sencilla durante doce meses produce resultados extraordinarios sin rigidez agotadora.
          </p>
          <DialogueCompareCard
            title="Qué decirte al día siguiente de romper tu rutina"
            context="Ayer tuviste una jornada imprevista de doce horas y te saltaste por completo tu hábito de ejercicio y lectura."
            beforeLabel="Efecto dominó o castigo compensatorio"
            beforeText={`«Ya rompí la racha de esta semana; o me mato hoy haciendo el doble de tiempo para compensar, o ya vuelvo a empezar bien el lunes que viene.»`}
            afterLabel="Regla de nunca fallar dos veces"
            afterText={`«Un día en blanco no borra nada. Hoy no pago intereses por ayer: hago mi versión mínima de 8 minutos en casa para mantener el hilo encendido y mañana retomo el ritmo normal.»`}
            whyItWorks="Evita tanto la lesión y el hastío del sobreesfuerzo compensatorio como el abandono de dos semanas por perfeccionismo."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Castigarte recuperando el doble tras un día fallado"
            mythLabel="Error frecuente"
            myth="«Como ayer no salí a correr 30 minutos, hoy me obligo a correr 60 aunque esté agotado.»"
            consequence="Asocia dolor, fatiga extrema o riesgo de lesión al gesto de retomar el hábito, provocando que la próxima vez tardes mucho más en volver."
            evidenceLabel="Práctica recomendada"
            evidence="Volver al tamaño normal —o a la versión mínima— sin intentar pagar deudas del día anterior."
            explanation="Un mes con 24 de 30 días cumplidos produce prácticamente el mismo resultado anual que un 30/30, con una fracción del estrés."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Escribe tu protocolo personal de retorno en ≤ 48 horas para el hábito que más te importa, definiendo exactamente qué acción breve harás al día siguiente de un fallo."
            ]}
            solutionText={`Hábito: Estudio de idioma 20 min diarios.\nProtocolo tras un día en blanco: Al día siguiente, sin culpa, abrir la app o libreta durante exactamente 3 minutos tras el desayuno para cerrar la brecha y volver al ritmo habitual.`}
            solutionExplanation="La consistencia real no es ausencia de fallos, sino velocidad y amabilidad al retomar."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-11" accentColor="slate" objective="Recuperar cualquier interrupción en el siguiente intento sin culpabilidad." />

          {/* CAP 12 */}
          <h2 id="habitos-elasticos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 12. Hábitos elásticos: versión mínima para semanas caóticas o viajes
          </h2>
          <p>
            Un hábito rígido —&ldquo;cuarenta y cinco minutos exactos en el gimnasio a las siete de la mañana&rdquo;— funciona únicamente durante las semanas tranquilas del año, que suelen ser menos de la mitad. En cuanto llega un viaje de trabajo, un pico de entregas o un hijo enfermo, el molde rígido se rompe y el hábito desaparece hasta el mes siguiente.
          </p>
          <p>
            Diseñar <strong>hábitos elásticos</strong> consiste en preparar tres marchas predefinidas para la misma conducta: una marcha <strong>mínima</strong> para días caóticos, una marcha <strong>estándar</strong> para jornadas normales y una marcha <strong>alta</strong> para días despejados. Esta elasticidad elimina la culpa en semanas de viaje o picos laborales y protege la continuidad psicológica sin sacrificar ambición en los días con energía alta. Así nunca negocias si haces o no haces el hábito; únicamente eliges qué marcha encaja con tu energía y agenda reales de hoy.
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
          <ProtocolCard
            title="Selector rápido de marcha elástica en 15 segundos"
            subtitle="Elige tu escalón según tu energía real (1–5) y el hueco disponible hoy, sin culpa"
            duration="15 s"
            intensity="Adaptable"
            accentColor="slate"
            steps={[
              {
                label: "Energía ≤ 2/5 o tiempo disponible < 15 min → Marcha Mínima",
                detail: "Activa el escalón de mantenimiento (2–10 minutos) y márcalo con orgullo como día cumplido en tu registro.",
                cue: "Mantener el hilo vivo en un día difícil vale más que brillar en un día fácil.",
              },
              {
                label: "Energía 3/5 y jornada normal → Marcha Estándar",
                detail: "Ejecuta tu bloque habitual sostenible (20–35 minutos) sin buscar récords innecesarios.",
                cue: "La marcha estándar es el motor silencioso que genera el 80 % de tus resultados anuales.",
              },
              {
                label: "Energía ≥ 4/5 y margen ≥ 45 min → Marcha Alta",
                detail: "Aprovecha el impulso natural para extender sesión, tomar notas o profundizar un nivel extra.",
                cue: "Acelerar solo cuando el cuerpo y la agenda acompañan evita lesiones y agotamiento.",
              },
            ]}
          />
          <MythVsEvidenceCard
            title="Menospreciar la versión mínima durante viajes o semanas de guardia"
            mythLabel="Error frecuente"
            myth="«Diez minutos de caminata o estiramientos en la habitación del hotel son una tontería comparados con mi rutina normal.»"
            consequence="Corta el puente mental entre tu semana atípica y tu vuelta a casa, haciendo mucho más difícil retomar la rutina después del viaje."
            evidenceLabel="Práctica recomendada"
            evidence="Valorar la marcha mínima como una victoria estratégica que protege la continuidad psicológica del hábito todo el año."
            explanation="Un sistema flexible se dobla ante el viento sin romperse; un sistema rígido se quiebra al primer imprevisto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Define por escrito las tres marchas (mínima, estándar y alta) para tu hábito prioritario de salud, estudio o trabajo creativo."
            ]}
            solutionText={`Hábito: Escritura de artículos técnicos.\n- Mínima (día caótico): 5 minutos anotando 3 viñetas del siguiente apartado.\n- Estándar (día normal): 35 minutos redactando una sección completa.\n- Alta (día despejado): 60 minutos de redacción + revisión final.`}
            solutionExplanation="Tener la marcha mínima decidida de antemano impide que el cansancio improvise excusas."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-12" accentColor="slate" objective="Diseñar hábitos en tres niveles adaptables a picos de trabajo o viajes." />

          {/* CAP 13 */}
          <h2 id="romper-malos-habitos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 13. Cómo desmontar malos hábitos subiendo fricción y cambiando señales
          </h2>
          <p>
            Intentar eliminar un hábito perjudicial dejando un vacío en su lugar casi siempre fracasa al tercer o cuarto día, porque la señal original —estrés al salir del trabajo, cansancio visual o aburrimiento a las diez de la noche— sigue presentándose puntualmente. Si quitas el comportamiento pero dejas la necesidad de alivio sin alternativa, el cerebro volverá al camino conocido por inercia.
          </p>
          <p>
            Para desmontar un mal hábito con eficacia conviene invertir las palancas del bucle en tres movimientos coordinados: <strong>ocultar la señal</strong> que lo dispara, <strong>multiplicar la fricción</strong> física o digital para ejecutarlo y <strong>preparar un sustituto agradable de baja energía</strong> que cubra la misma necesidad de desconexión sin dejar resaca mental al día siguiente.
          </p>
          <DialogueCompareCard
            title="Desmontar el scroll nocturno: prohibición vacía frente a fricción + sustituto"
            context="Cada noche a las 22:30 te sientas agotado en el sofá y terminas perdiendo 75 minutos saltando entre vídeos cortos."
            beforeLabel="Prohibición en seco sin reemplazo"
            beforeText={`«A partir de hoy prohíbo tocar el teléfono después de las 22:00. Me quedo sentado mirando la pared intentando aguantar con fuerza de voluntad.»`}
            afterLabel="Invertir fricción + sustituto agradable listo"
            afterText={`«A las 21:45 dejo el móvil cargando en el pasillo en escala de grises y tengo preparada en la mesa una infusión caliente junto a una novela ligera o un programa de radio tranquilo.»`}
            whyItWorks="No intenta borrar un circuito viejo a la fuerza: bloquea el acceso automático y ofrece al cerebro cansado un alivio real y placentero que sí respeta tu sueño."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Confiar en la pura prohibición sin preparar un sustituto de baja energía"
            mythLabel="Error frecuente"
            myth="«Voy a dejar el picoteo nocturno o las redes simplemente prometiéndome no hacerlo más.»"
            consequence="El aburrimiento y el agotamiento de última hora derrotan rápidamente la promesa abstracta y disparan recaídas seguidas de frustración."
            evidenceLabel="Práctica recomendada"
            evidence="Sacar el distractor de la vista, añadir pasos extra (desloguear, poner límite con código o guardar lejos) y tener a mano una alternativa apetecible que exija cero esfuerzo."
            explanation="Los circuitos habituales rara vez se borran de golpe; se sobrescriben con una respuesta mejor ante la misma señal."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Elige un hábito que te robe tiempo o descanso por la noche, identifica qué señal real lo dispara (estrés, soledad, cansancio) y deja preparado su sustituto físico esta misma tarde."
            ]}
            solutionText={`Hábito a desmontar: Mirar redes en la cama de 23:00 a 00:15.\nSeñal real: Necesidad de desconectar tras un día denso.\nFricción: Cargador en el salón + apps movidas fuera de la pantalla principal.\nSustituto listo: Lector electrónico en modo cálido o revista en papel sobre la almohada.`}
            solutionExplanation="Hacer más cómoda la alternativa sana que el antiguo distractor reduce las recaídas sin esfuerzo heroico."
          />
          <ChapterCompleteButton guideSlug="habitos-productivos" chapterId="hab-13" accentColor="slate" objective="Desactivar hábitos distractores aumentando fricción y sustituyendo respuestas." />

          {/* CAP 14 */}
          <h2 id="revision-semanal" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 14. Revisión semanal de 15 minutos para recalibrar antes de saturarte
          </h2>
          <p>
            Incluso el mejor sistema personal acumula polvo en cinco días laborables: notas sueltas en el móvil, correos a medio contestar, tareas que ya perdieron sentido y compromisos de calendario que se amontonan para el lunes. Sin un ritual breve de mantenimiento, llegas a la semana siguiente con sensación constante de retraso y apagas fuegos desde el primer minuto.
          </p>
          <p>
            Una <strong>revisión semanal de 15 minutos</strong> cada viernes a última hora o domingo por la tarde devuelve orden y paz mental de golpe. Además, dejar cerrados los compromisos abiertos antes del fin de semana desactiva el efecto Zeigarnik —esa tendencia mental a repasar tareas inconclusas durante el descanso—. En lugar de convertirla en un juicio sobre lo que quedó sin tachar, empiezas siempre reconociendo dos avances reales de la semana, podas sin piedad tareas caducadas, detectas una sola fricción a corregir y eliges las tres prioridades grandes de la semana entrante.
          </p>
          <InteractiveChecklistCard
            storageKey="habitos-revision-semanal"
            title="Guion interactivo de Revisión Semanal (15 minutos)"
            subtitle="Ejecuta estos 5 pasos cada viernes al cerrar tu jornada para empezar el lunes despejado"
            accentColor="slate"
            items={[
              { id: "rev-1", label: "Min 1–3: Vaciar capturas sueltas (notas, papeles, descargas y bandeja)", detail: "Reúne todo en un único sitio y elimina o delega de inmediato lo que ya no requiere tu acción.", tag: "3 min" },
              { id: "rev-2", label: "Min 4–6: Anotar 2 victorias reales cerradas esta semana", detail: "Reconocer progreso tangible mantiene el ritual agradable y evita el sesgo de mirar solo lo pendiente.", tag: "3 min" },
              { id: "rev-3", label: "Min 7–9: Podar sin culpa tareas caducadas o de bajo impacto", detail: "Si una tarea lleva 3 semanas moviéndose sin consecuencias, bórrala o pásala a una lista 'Algún día'.", tag: "3 min" },
              { id: "rev-4", label: "Min 10–12: Diagnosticar 1 cuello de botella y su ajuste de fricción", detail: "Ejemplo: «El martes perdí foco por el chat → la próxima semana silencio avisos de 09:00 a 11:00.»", tag: "3 min" },
              { id: "rev-5", label: "Min 13–15: Elegir las 3 prioridades grandes de la semana próxima y bloquear sus huecos", detail: "Dejar definido el bloque principal del lunes te regala un fin de semana mentalmente libre.", tag: "3 min" },
            ]}
          />
          <MythVsEvidenceCard
            title="Convertir la revisión semanal en un inventario de culpas"
            mythLabel="Error frecuente"
            myth="«Reviso la semana solo para señalar todo lo que no alcancé a hacer y añadir veinte obligaciones más a la lista.»"
            consequence="El cerebro asocia el cierre semanal con malestar y en pocas semanas empiezas a saltarte la revisión."
            evidenceLabel="Práctica recomendada"
            evidence="Abrir siempre celebrando avances concretos, recortar compromisos irreales y limitar la semana entrante a tres objetivos principales."
            explanation="Soltar tareas que ya no importan genera tanta claridad y alivio como completarlas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Crea ahora mismo un evento recurrente de 15 minutos todos los viernes a última hora titulado «Cierre y Claridad Semanal»."
            ]}
            solutionText={`Cita recurrente: Viernes 17:15 – 17:30.\nBeneficio psicológico: Cerrar los cabos sueltos el viernes evita que el cerebro siga repasando pendientes durante el sábado y el domingo (efecto Zeigarnik).`}
            solutionExplanation="Cuando tu mente sabe que todo quedó anotado y priorizado para el lunes, te permite descansar de verdad."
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
            La productividad tiene sentido únicamente como medio para vivir con más calma, cuidar tu salud, disfrutar a tu gente y avanzar en proyectos que merezcan la pena. Cuando la obsesión por optimizar cada minuto te genera culpa al descansar o al leer una novela por puro placer, el sistema dejó de servirte y pasó a gobernar tu ánimo (<strong>productividad tóxica</strong>).
          </p>
          <p>
            La estrategia más sólida a lo largo de doce meses es la <strong>construcción secuencial por trimestres</strong>: elegir uno —o como máximo dos— hábitos clave cada seis a doce semanas, dejar que se vuelvan automáticos con fricción baja y solo entonces añadir el siguiente pilar. Respetar los tiempos reales de consolidación que observó la ciencia conductual (una mediana cercana a dos meses por hábito) reduce drásticamente el abandono. Al cerrar el año habrás consolidado cuatro transformaciones reales y estables, sin haberte quemado en febrero intentando cambiar diez áreas de golpe.
          </p>
          <ScenarioCompareCard
            title="Revolución masiva de enero vs. construcción secuencial por trimestres"
            subtitle="Por qué avanzar de uno en uno produce cuatro veces más resultados al final del año"
            accentColor="slate"
            scenarios={[
              {
                label: "Plan sobrecargado (enero)",
                badge: "Abandono rápido",
                tone: "rose",
                metrics: [
                  { label: "Hábitos simultáneos", value: "6 – 10 a la vez" },
                  { label: "Carga de decisión", value: "Extrema cada día" },
                  { label: "Hábitos vivos en diciembre", value: "0 – 1" },
                ],
                summary: "Agota la energía de cambio en tres semanas y deja una falsa sensación de incapacidad personal.",
              },
              {
                label: "Hoja de ruta trimestral (Q1–Q4)",
                badge: "Sostenible",
                tone: "emerald",
                metrics: [
                  { label: "Hábitos simultáneos", value: "1 cada 6–12 semanas" },
                  { label: "Carga de decisión", value: "Baja y predecible" },
                  { label: "Hábitos vivos en diciembre", value: "4 pilares sólidos" },
                ],
                summary: "Q1 sueño y lectura → Q2 bloque profundo 50 min → Q3 fuerza 3 días/sem → Q4 revisión semanal y desconexión.",
              },
            ]}
            takeaway="Un sistema maduro sabe acelerar con foco cuando importa y apagar el trabajo con tranquilidad cuando toca descansar."
          />
          <MythVsEvidenceCard
            title="Medir tu valor personal por cuántas casillas tachaste hoy"
            mythLabel="Error frecuente"
            myth="«Si en vacaciones o durante una gripe no cumplo mis métricas productivas, siento angustia y que perdí el día.»"
            consequence="Alimenta el agotamiento crónico y vacía de disfrute el tiempo libre que supuestamente estabas ganando con tus hábitos."
            evidenceLabel="Práctica recomendada"
            evidence="Integrar el descanso sin pantallas, las tardes lentas y la recuperación física como componentes obligatorios del rendimiento sostenible."
            explanation="Igual que el músculo crece durante el reposo y no durante la serie intensa, la claridad mental necesita pausas limpias sin culpa."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Define qué único hábito pilar vas a consolidar durante las próximas 6 semanas antes de incorporar ningún otro, y anota tu horario diario de desconexión protegida."
            ]}
            solutionText={`Pilar de las próximas 6 semanas: Bloque profundo de 50 minutos a las 09:00 antes de abrir correo.\nLímite de descanso protegido: Cierre del portátil a las 18:30 sin revisar mensajes laborales hasta el día siguiente.`}
            solutionExplanation="Despacio, con continuidad y descansando bien, se llega muchísimo más lejos que corriendo sin aliento en enero."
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
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 6 Plantillas y Hojas de Sistemas Productivos
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas copiables listas para usar en tu libreta o app de notas: apilamiento con entrada de 2 minutos, hábito elástico en 3 marchas, tarjeta diaria 1–3, auditoría de fricción, tracker de 7 días y guion de revisión semanal.
          </p>

          <EditorialTemplateCard
            title="1. Hoja de Apilamiento y Arranque de 2 Minutos"
            category="Nivel: Principiante • Arranque"
            accentColor="slate"
            template={`HÁBITO QUE QUIERO CONSOLIDAR (próximas 6 semanas):
[Ej. Escribir / Leer / Estudiar idioma / Entrenar]

• ANCLA AUTOMÁTICA (cumplimiento ≥ 95 %): [Ej. Servirme el café matinal]
• PUERTA DE ENTRADA (≤ 2 minutos): [Ej. Abrir el documento y redactar 3 líneas]
• LUGAR EXACTO: [Ej. Mesa despejada del salón, móvil en otra habitación]
• RECOMPENSA INMEDIATA: [Ej. Marcar casilla verde y disfrutar el café tranquilo]

FRASE DE COMPROMISO:
«Inmediatamente después de [ANCLA], haré [PUERTA DE 2 MIN] en [LUGAR].»`}
            usageTip="Pega esta frase en un lugar visible durante las primeras dos semanas hasta que el disparador actúe solo."
          />

          <EditorialTemplateCard
            title="2. Plantilla de Hábito Elástico en 3 Marchas"
            category="Nivel: Principiante • Elasticidad"
            accentColor="slate"
            template={`HÁBITO: [Ej. Entrenamiento físico y movilidad]

1. MARCHA MÍNIMA (día caótico, viaje o energía ≤ 2/5):
   → [Ej. 8 minutos de movilidad y sentadillas en casa — cuenta como cumplido]

2. MARCHA ESTÁNDAR (día normal, energía 3/5):
   → [Ej. 35 minutos de rutina completa de fuerza]

3. MARCHA ALTA (día despejado, energía ≥ 4/5):
   → [Ej. 50 minutos de fuerza + 20 minutos de caminata al aire libre]

REGLA: Nunca discuto si lo hago; solo elijo la marcha que cabe hoy.`}
            usageTip="Ten las tres marchas definidas antes de que empiece una semana complicada o un viaje."
          />

          <EditorialTemplateCard
            title="3. Tarjeta Diaria 1–3 (Filtro Anti-Sobrecarga Matinal)"
            category="Nivel: Intermedio • Priorización"
            accentColor="slate"
            template={`PLAN DIARIO — FECHA: [DD/MM/AAAA]

★ PRIORIDAD CRÍTICA (máximo 1 — ejecutar en pico cognitivo):
  [ ] [Ej. Cerrar borrador del reporte Q4 antes de revisar correo]

• TAREAS SECUNDARIAS (máximo 2):
  [ ] [Ej. Responder propuesta de cliente]
  [ ] [Ej. Revisar factura mensual]

• VENTANAS DE CORREO Y CHAT: [11:30] y [16:30]
• HORA DE CIERRE DEL DÍA: [18:30]`}
            usageTip="Si intentas escribir dos prioridades críticas, recorta una al banco semanal: proteger una sola prioridad eleva drásticamente tus cierres."
          />

          <EditorialTemplateCard
            title="4. Auditoría de Fricción del Entorno (Casa y Escritorio)"
            category="Nivel: Intermedio • Entorno"
            accentColor="slate"
            template={`HÁBITO ÚTIL A FACILITAR (objetivo: ≤ 1 paso para empezar):
- Hábito: [Ej. Leer 15 min antes de dormir]
- Fricción actual que lo frena: [Ej. Libro en otra sala, luz incómoda]
- Ajuste físico hoy: [Ej. Libro abierto sobre la almohada + lámpara cálida lista]

DISTRACTOR A FRENAR (objetivo: ≥ 20 segundos de barrera):
- Distractor: [Ej. Scroll nocturno en redes sociales]
- Señal que lo activa: [Ej. Móvil junto a la mano al sentarme cansado]
- Ajuste físico hoy: [Ej. Cargador en el pasillo + sesión cerrada + escala de grises]
- Sustituto agradable listo: [Ej. Infusión + novela o radio tranquila]`}
            usageTip="Revisa esta hoja una vez al mes; cada mejora física ahorra cientos de micro-decisiones futuras."
          />

          <EditorialTemplateCard
            title="5. Tracker de 7 Días con Alerta de Doble Fallo"
            category="Nivel: Intermedio • Continuidad"
            accentColor="slate"
            template={`SEMANA: [__/__] — REGLA DE ORO: NUNCA FALLAR DOS DÍAS SEGUIDOS

Hábito 1: [_______________________]  L[ ] M[ ] X[ ] J[ ] V[ ] S[ ] D[ ]
Hábito 2: [_______________________]  L[ ] M[ ] X[ ] J[ ] V[ ] S[ ] D[ ]

SEMÁFORO DE RECUPERACIÓN:
• Cumplí ayer → Seguir marcha normal hoy.
• Fallé ayer (1 día) → ALERTA SUAVE: prioridad hoy hacer versión de 2 minutos.
• Fallé 2 días seguidos → Revisar tamaño del hábito (hacerlo más pequeño) o cambiar de ancla.`}
            usageTip="Si acumulas tres fallos seguidos en el mismo hábito, no te culpes: el hábito es demasiado grande o está en mala franja horaria."
          />

          <EditorialTemplateCard
            title="6. Guion de Revisión Semanal de Viernes (15 Minutos)"
            category="Nivel: Intermedio-Avanzado • Calibración"
            accentColor="slate"
            template={`CIERRE SEMANAL — VIERNES [DD/MM/AAAA]

1. DOS VICTORIAS REALES QUE CELEBRAR ESTA SEMANA:
   - [Ej. 4 mañanas con bloque profundo de 50 min antes del correo]
   - [Ej. Entregada fase 1 sin trabajar el fin de semana]

2. PRINCIPAL BLOQUEO O FRICCIÓN DETECTADA:
   - Qué falló: [Ej. Chat abierto el martes robó 2 horas de foco]
   - Ajuste concreto para el lunes: [Ej. Silenciar avisos de 09:00 a 11:00]

3. TAREAS PODADAS (eliminadas o pospuestas sin culpa):
   - [Ej. Informe interno redundante]

4. TOP 3 PRIORIDADES DE LA PRÓXIMA SEMANA:
   1) [________________________________________]
   2) [________________________________________]
   3) [________________________________________]`}
            usageTip="Completa esta ficha en 15 minutos antes de cerrar el ordenador el viernes y guarda el historial para ver tu evolución trimestral."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> Glosario de Hábitos y Sistemas (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="slate" />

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

        <AuthorBox datePublished="2026-05-13" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="habitos-productivos" category="crecimiento" />
      </main>
    </div>
  );
}
