import Link from 'next/link';
import Image from 'next/image';
import {
  Users, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Clock, Target, Compass, MessageSquare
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
  title: "Liderazgo Remoto desde Cero: Asincronía, Documentación y Equipos Distribuidos (2026)",
  description: "Guía práctica de liderazgo distribuido en 15 capítulos: confianza por resultados frente a control presencial, comunicación asíncrona, cultura Handbook-First, OKRs claros, acuerdos de respuesta (SLA), husos horarios, 1-a-1 efectivos, prevención de burnout y 6 plantillas.",
  openGraph: {
    title: "Liderazgo Remoto desde Cero: Asincronía, Documentación y Equipos Distribuidos (2026)",
    description: "Coordina equipos remotos con claridad escrita, metas medibles y menos videollamadas innecesarias.",
    url: "https://aldiadetodo.com/guias/liderazgo-remoto",
    type: "article",
    images: [{ url: '/images/guias/liderazgo.png' }]
  },
  alternates: { canonical: '/guias/liderazgo-remoto' },
};

const chapters = [
  { id: "01", label: "Confianza basada en resultados frente a vigilancia del punto verde", href: "#confianza-resultados" },
  { id: "02", label: "Comunicación asíncrona por defecto: escribir claro para no interrumpir", href: "#asincronia-por-defecto" },
  { id: "03", label: "Cultura Handbook-First: documentar procesos y decisiones en una fuente única", href: "#handbook-first" },
  { id: "04", label: "Objetivos claros (OKRs) y definición de hecho sin micromanagement", href: "#okrs-sin-micromanagement" },
  { id: "05", label: "Acuerdos de tiempos de respuesta (SLAs de chat, correo y emergencia)", href: "#acuerdos-respuesta-sla" },
  { id: "06", label: "Gestión justa de husos horarios y ventanas de solapamiento rotativas", href: "#husos-horarios" },
  { id: "07", label: "Reuniones 1-a-1 de calidad en remoto centradas en carrera y bloqueos", href: "#reuniones-uno-a-uno" },
  { id: "08", label: "Facilitación inclusiva en videollamadas híbridas y equipos callados", href: "#facilitacion-inclusiva" },
  { id: "09", label: "Feedback y reconocimiento visible a distancia sin perder cercanía", href: "#feedback-a-distancia" },
  { id: "10", label: "Stack operativo limpio para evitar fatiga de diez herramientas solapadas", href: "#stack-operativo-limpio" },
  { id: "11", label: "Onboarding remoto estructurado de los primeros 30 días sin abandonar al nuevo", href: "#onboarding-remoto" },
  { id: "12", label: "Cohesión humana genuina sin juegos forzados molestos por videollamada", href: "#cohesion-genuina" },
  { id: "13", label: "Prevenir burnout remoto: señales silenciosas y derecho real a desconexión", href: "#prevencion-burnout-remoto" },
  { id: "14", label: "Contratación y evaluación en remoto midiendo escritura y autonomía", href: "#contratacion-remota" },
  { id: "15", label: "Manual operativo inicial de tu equipo distribuido en 30 días", href: "#manual-equipo-30-dias" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Cimientos Asíncronos y Claridad",
    subtitle: "Resultados vs presencialismo, asincronía, Handbook-First, OKRs y SLAs internos",
    chapters: [
      { id: "lid-01", num: "01", label: "Confianza y entregas", href: "#confianza-resultados" },
      { id: "lid-02", num: "02", label: "Asincronía primero", href: "#asincronia-por-defecto" },
      { id: "lid-03", num: "03", label: "Cultura Handbook-First", href: "#handbook-first" },
      { id: "lid-04", num: "04", label: "OKRs sin control micro", href: "#okrs-sin-micromanagement" },
      { id: "lid-05", num: "05", label: "Acuerdos de respuesta", href: "#acuerdos-respuesta-sla" },
    ],
  },
  {
    levelNumber: 2,
    title: "Coordinación Humana y Reuniones",
    subtitle: "Husos horarios justos, 1-a-1 reales, facilitación, reconocimiento y stack limpio",
    chapters: [
      { id: "lid-06", num: "06", label: "Husos horarios", href: "#husos-horarios" },
      { id: "lid-07", num: "07", label: "Reuniones 1-a-1", href: "#reuniones-uno-a-uno" },
      { id: "lid-08", num: "08", label: "Videollamadas inclusivas", href: "#facilitacion-inclusiva" },
      { id: "lid-09", num: "09", label: "Feedback y mérito", href: "#feedback-a-distancia" },
      { id: "lid-10", num: "10", label: "Stack sin ruido", href: "#stack-operativo-limpio" },
    ],
  },
  {
    levelNumber: 3,
    title: "Onboarding, Salud y Talento",
    subtitle: "Primeros 30 días de ingreso, vínculos sanos, anti-burnout y selección escrita",
    chapters: [
      { id: "lid-11", num: "11", label: "Onboarding 30 días", href: "#onboarding-remoto" },
      { id: "lid-12", num: "12", label: "Cohesión sin teatro", href: "#cohesion-genuina" },
      { id: "lid-13", num: "13", label: "Prevenir burnout", href: "#prevencion-burnout-remoto" },
      { id: "lid-14", num: "14", label: "Contratación remota", href: "#contratacion-remota" },
    ],
  },
  {
    levelNumber: 4,
    title: "Manual Operativo en 30 Días",
    subtitle: "Puesta en marcha ordenada de reglas explícitas de equipo",
    chapters: [
      { id: "lid-15", num: "15", label: "Manual del equipo", href: "#manual-equipo-30-dias" },
    ],
  },
];

const glossaryTerms = [
  { term: "Comunicación Asíncrona", definition: "Modelo en que emisor y receptor interactúan en momentos distintos aportando contexto completo sin exigir respuesta instantánea.", example: "Propuestas escritas en hilo o documento antes de votar" },
  { term: "Cultura Handbook-First", definition: "Práctica de documentar políticas, procesos y decisiones en un manual vivo accesible antes que transmitirlo solo de voz en voz.", example: "Política de vacaciones o despliegue en una URL única" },
  { term: "Presentismo Digital (Teatro del Punto Verde)", definition: "Simular disponibilidad respondiendo rápido trivialidades o moviendo el ratón sin aportar entregas reales.", example: "Mide horas conectado en vez de problemas resueltos" },
  { term: "Ventana de Solapamiento", definition: "Franja horaria reducida donde coinciden distintas zonas horarias para celebrar reuniones síncronas necesarias.", example: "15:00–17:00 UTC entre América y Europa" },
  { term: "SLA de Comunicación Interna", definition: "Acuerdo explícito de en cuánto tiempo se espera respuesta según el canal usado.", example: "Chat: 4h hábiles; Incidencia crítica: teléfono" },
  { term: "RFC (Request for Comments)", definition: "Documento breve estructurado donde alguien propone una solución y recibe objeciones o mejoras por escrito antes de decidir.", example: "Ahorra reuniones largas de debate caótico" },
  { term: "Sesgo de Cercanía", definition: "Tendencia inconsciente de líderes híbridos a valorar o promocionar más a quienes ven físicamente en la oficina frente a remotos.", example: "Se corrige evaluando entregables documentados" },
  { term: "OKR (Objectives and Key Results)", definition: "Marco trimestral que alinea objetivos inspiradores claros con 2–4 resultados clave medibles sin dictar micro-pasos.", example: "'Reducir tiempo de respuesta de soporte de 18h a 4h'" },
  { term: "Reunión 1-a-1 (One-on-One)", definition: "Encuentro periódico reservado principalmente para que la persona del equipo hable de desarrollo, bloqueos y bienestar, no reporte de estatus.", example: "30 min quincenales con agenda compartida" },
  { term: "Derecho a la Desconexión", definition: "Garantía operativa de no tener que responder mensajes laborales ni vigilar chats fuera del horario pactado.", example: "Programar envíos para las 09:00 del destinatario" },
  { term: "Single Source of Truth (SSOT)", definition: "Repositorio único oficial para cada tipo de dato evitando versiones duplicadas en cinco chats distintos.", example: "Solo lo escrito en el ticket o wiki cuenta como vigente" },
  { term: "Onboarding Remoto", definition: "Plan estructurado de acogida técnica y cultural durante las primeras cuatro semanas para quien entra a distancia.", example: "Compañero guía (Buddy) + lista de lecturas + primer logro" },
  { term: "Buddy de Bienvenida", definition: "Par del equipo encargado de resolver dudas informales del día a día a alguien recién incorporado.", example: "Evita que el nuevo sienta vergüenza por preguntar" },
  { term: "Pre-lectura (Pre-read)", definition: "Documento breve enviado 24 horas antes de una reunión para leer en silencio y dedicar la llamada solo a debatir y decidir.", example: "Reduce llamadas de 60 a 25 minutos" },
  { term: "Fatiga por Videollamadas", definition: "Agotamiento cognitivo por exceso de llamadas seguidas viendo tu propio rostro y micro-retrasos de audio.", example: "Alternar cámara opcional en chequeos informales" },
  { term: "Documentación Viva", definition: "Guías internas con responsable asignado y fecha de última revisión para evitar manuales obsoletos.", example: "Se actualiza al instante si cambia un paso en llamada" },
  { term: "Autonomía con Contexto", definition: "Dar a cada colaborador información estratégica completa para decidir bien sin pedir permiso en cada detalle.", example: "'Context, not control'" },
  { term: "Post-mortem sin Culpa", definition: "Revisión escrita tras un fallo operativo orientada exclusivamente a blindar procesos técnicos, no a señalar culpables.", example: "Fomenta reportar errores temprano antes de que crezcan" },
];

const faqs = [
  { q: "¿Cómo confío en que un equipo remoto trabaja si no los veo conectados todo el día?", a: "Midendo entregas concretas, cumplimiento de hitos acordados y claridad en la comunicación escrita, nunca por minutos del icono verde en el chat. La persona que no entrega se detecta enseguida en revisiones semanales de resultados reales." },
  { q: "¿Significa liderazgo asíncrono no hacer nunca videollamadas?", a: "No. Las videollamadas siguen siendo insustituibles para conversaciones delicadas de feedback, resolución de conflictos, lluvia de ideas creativa temprana y reuniones 1-a-1 humanas. Lo que se elimina son llamadas vacías de 'leer estatus' que caben en 5 líneas escritas." },
  { q: "¿Cómo manejamos equipos híbridos donde la mitad está en oficina y la mitad en remoto?", a: "Aplica la regla de 'si una persona es remota, la reunión es remota': cada asistente entra con su portátil y auriculares aunque varios compartan edificio, y todas las decisiones de pasillo se anotan en el canal escrito común." },
  { q: "¿Qué pasa si dos personas tienen 7 horas de diferencia horaria?", a: "Protege una única ventana fija o rotativa justa (que no sacrifique siempre la noche del mismo lado del océano) de 1–2 horas al día, y diseña entregas por relevos usando pre-lecturas y vídeos cortos grabados de pantalla." },
  { q: "¿Por qué la gente en remoto a veces acaba trabajando más horas y quemándose antes?", a: "Porque desaparece el límite físico de salir del edificio, y muchos sienten culpa silenciosa intentando demostrar que trabajan contestando de noche. Los líderes deben modelar desconexión explícita y usar envío programado." },
  { q: "¿Es buena idea pedir que tengan la cámara encendida obligatoriamente 8 horas?", a: "No. La supervisión continua por cámara destruye la confianza y provoca agotamiento visual severo. Basta usar cámara en 1-a-1 o sesiones participativas clave y dejarla opcional en charlas largas." },
  { q: "¿Cuál es la causa más común de rotación temprana en nuevos fichajes remotos?", a: "Sentirse invisible y perdido las dos primeras semanas al recibir solo enlaces genéricos sin nadie asignado para dudas cotidianas. Un plan claro de 30 días + Buddy asignado reduce muchísimo ese abandono." },
  { q: "¿Por dónde empiezo si mi empresa hoy vive saturada de reuniones y chats urgentes?", a: "Acordad por escrito tres reglas mínimas durante 30 días: definir tiempos de respuesta por canal, exigir agenda/pre-lectura antes de aceptar llamadas y mover actualizaciones de estatus a un hilo escrito los lunes y jueves." },
];

export default function LiderazgoRemotoGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Liderazgo Remoto desde Cero: Asincronía, Documentación y Equipos Distribuidos (2026)",
    "description": "Guía práctica de liderazgo remoto en 15 capítulos: asincronía, Handbook-First, OKRs, husos horarios, 1-a-1, onboarding y prevención de burnout.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-03-27",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/liderazgo-remoto"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Liderazgo Remoto' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> Equipos Distribuidos 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Asincronía & Manual • 6 Plantillas</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Liderazgo Remoto: <span className="text-indigo-400">Asincronía, Claridad y Confianza</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo dirigir y coordinar equipos distribuidos sin saturar agendas de videollamadas ni vigilar pantallas: documentación viva, metas claras, husos horarios justos y cuidado contra el burnout.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Operativa</div>
              <div className="font-black text-indigo-300 text-base">Handbook-First</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Métrica</div>
              <div className="font-black text-white text-base">Entregas vs Horas</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Plantillas + SLA</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/guias/liderazgo.png"
            alt="Guía de liderazgo remoto, comunicación asíncrona y equipos distribuidos"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="liderazgo-remoto"
          levels={levels}
          accentColor="indigo"
          title="Tu Ruta de Liderazgo Remoto (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-indigo-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-indigo-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-indigo-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Plantillas Operativas</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-indigo-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-indigo-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-indigo-700">

          {/* CAP 01 */}
          <h2 id="confianza-resultados" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 1. Confianza basada en resultados frente a vigilancia del punto verde
          </h2>
          <p>
            <strong>Introducción:</strong> El mayor error al pasar una empresa a trabajo remoto es copiar los vicios de la oficina presencial instalando software espía o midiendo quién responde en 15 segundos en Slack. Eso solo premia el teatro digital y expulsa a los profesionales autónomos que necesitan concentración profunda para producir resultados reales.
          </p>
          <CodeBlock
            code={`// Comparativa de gestion remota
const gestionRemota = {
  vigilanciaToxico: ["capturas de pantalla", "punto verde obligatorio 9-18h", "reuniones sorpresa"],
  liderazgoMaduro: ["entregables con fecha clara", "criterios de calidad explicitos", "autonomia horaria real"]
};
console.log(gestionRemota.liderazgoMaduro);`}
            language="javascript"
            title="confianza_vs_vigilancia.js"
          />
          <CodeBlock
            code={`// Indicador sano de desempeño a distancia
const evaluacionResultados = "Cumple plazos acordados + documenta bloqueos temprano + mantiene calidad tecnica";
console.log(evaluacionResultados);`}
            language="javascript"
            title="metrica_entregables.js"
          />
          <MistakeCard
            title="Evaluar compromiso por rapidez de respuesta en chat en vez de avance en proyectos clave"
            language="bash"
            wrongCode={`# "Carlos siempre contesta en 20 segundos aunque sus entregas llegan tarde; trabaja mucho"`}
            errorText="Premia a quien vive interrumpido y castiga a quien apaga notificaciones 2 horas para programar o diseñar bien."
            fixedCode={`# Evaluar semanalmente avance tangible en tablero de tareas + claridad de comunicacion escrita`}
            explanation="Cuando evalúas entregas, nadie necesita fingir movimiento de ratón."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Define para cada rol de tu equipo exactamente 3 entregables verificables que muestran una buena semana de trabajo sin mirar el reloj."
            ]}
            solutionCode={`// Ejemplo soporte: 1. Tiempo primera respuesta < 4h. 2. Base conocimiento actualizada (+2 articulos). 3. Reporte incidencias viernes.`}
            language="javascript"
            solutionExplanation="Cuando todos saben qué define un buen trabajo, la confianza fluye natural."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-01" accentColor="indigo" objective="Sustituir presencialismo digital por evaluación clara de resultados." />

          {/* CAP 02 */}
          <h2 id="asincronia-por-defecto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-indigo-600 shrink-0" /> 2. Comunicación asíncrona por defecto: escribir claro para no interrumpir
          </h2>
          <p>
            <strong>Introducción:</strong> Trabajar en remoto manteniendo la mentalidad de "tocarle el hombro al compañero cada diez minutos por chat" produce peor rendimiento que la oficina. La comunicación <strong>asíncrona por defecto</strong> entrega toda la información necesaria de una vez para que el receptor la procese en su bloque adecuado.
          </p>
          <CodeBlock
            code={`// Regla de intercambio asincrono completo (RFC breve o mensaje estructurado)
const mensajeAsincronoIdeal = {
  contexto: "Enlace a documento/ticket y resumen de 2 lineas",
  preguntaOPropuesta: "Propongo opcion A por menor riesgo",
  fechaLimite: "Si no hay objeciones antes del jueves 16:00, avanzamos con A"
};
console.log(mensajeAsincronoIdeal.fechaLimite);`}
            language="javascript"
            title="asincrono_completo.js"
          />
          <CodeBlock
            code={`// Cuando SI usar llamada sincrona inmediata
const excepcionSincrona = ["Incidente critico en produccion", "Conversacion emocional / feedback sensible", "Desbloqueo rapido tras 2 rondas escritas confusas"];
console.log("Casos sincronos reales:", excepcionSincrona.length);`}
            language="javascript"
            title="cuando_si_llamar.js"
            output="Casos sincronos reales: 3"
          />
          <MistakeCard
            title="Celebrar reuniones diarias de 45 minutos solo para que cada persona lea qué hizo ayer"
            language="bash"
            wrongCode={`# Daily de 9 personas escuchando 40 minutos cosas que ya estan en Jira/Linear`}
            errorText="Consume casi una hora de trabajo de nueve salarios diarios con atención dispersa."
            fixedCode={`# Hilo escrito automatico de 3 lineas por persona (Ayer / Hoy / Bloqueo) + llamada de 10 min solo si hay bloqueo`}
            explanation="Leer actualizaciones en 2 minutos libera el bloque de la mañana entera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Graba un video de pantalla de 3 minutos (tipo Loom o similar) para tu próxima explicación visual larga en vez de convocar media hora de llamada."
            ]}
            solutionCode={`// Quien lo recibe puede verlo a velocidad 1,5x cuando salga de su bloque de foco y repasarlo si olvido un paso.`}
            language="javascript"
            solutionExplanation="Video corto + resumen en 3 líneas es oro puro asíncrono."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-02" accentColor="indigo" objective="Adoptar asincronía estructurada reservando llamadas para momentos clave." />

          {/* CAP 03 */}
          <h2 id="handbook-first" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> 3. Cultura Handbook-First: documentar procesos y decisiones en una fuente única
          </h2>
          <p>
            <strong>Introducción:</strong> En equipos presenciales las reglas se aprenden preguntando a quien se sienta al lado. En remoto, si no está escrito en un manual vivo accesible (<strong>Handbook-First</strong>), no existe o se pierde entre mensajes olvidados de hace tres meses en el chat.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Canal</th>
                  <th className="p-3.5">Uso Correcto</th>
                  <th className="p-3.5">Error Común</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Manual / Wiki (SSOT)</td><td className="p-3.5">Políticas permanentes, procesos y decisiones finales</td><td className="p-3.5">Dejarlo sin dueño durante dos años</td></tr>
                <tr><td className="p-3.5 font-bold">Gestor de Tareas</td><td className="p-3.5">Estado de proyectos, responsables y fechas</td><td className="p-3.5">Esconder requisitos dentro de chats privados</td></tr>
                <tr><td className="p-3.5 font-bold">Chat (Slack/Teams)</td><td className="p-3.5">Coordinación diaria rápida y avisos efímeros</td><td className="p-3.5">Usarlo como archivo de documentación histórica</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Regla de oro para mantener viva la documentacion sin burocracia
const reglaDocumentacion = "Si alguien pregunta una duda operativa por chat, responde pegando el enlace al manual (y si no existia, escribelo ahi en 3 minutos).";
console.log(reglaDocumentacion);`}
            language="javascript"
            title="regla_handbook_vivo.js"
          />
          <CodeBlock
            code={`// Metadatos minimos de cada pagina del manual
const paginaManual = {
  titulo: "Proceso de aprobacion de reembolsos",
  responsable: "Finanzas / Ana",
  ultimaRevision: "2026-12-01"
};
console.log(paginaManual.ultimaRevision);`}
            language="javascript"
            title="metadatos_manual_ssot.js"
          />
          <MistakeCard
            title="Tomar decisiones importantes en una llamada o DM privado sin trasladarlas a la página oficial"
            language="bash"
            wrongCode={`# "Si, eso lo acordamos por telefono hace dos semanas, ¿no te enteraste?"`}
            errorText="Excluye a quien estaba en otro huso horario, de vacaciones o entró después al proyecto."
            fixedCode={`# Toda decision acordada en llamada se publica en el documento/ticket del proyecto en < 15 min`}
            explanation="Transparencia por defecto nivela la información para todo el equipo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Elige las tres preguntas que los compañeros hacen cada semana por chat y crea hoy mismo una página corta para cada una en vuestra wiki compartida."
            ]}
            solutionCode={`// Responder luego con el enlace directo entrena al equipo a consultar primero la fuente oficial.`}
            language="javascript"
            solutionExplanation="Ahorra decenas de interrupciones mensuales."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-03" accentColor="indigo" objective="Consolidar una única fuente oficial escrita para procesos y acuerdos." />

          {/* CAP 04 */}
          <h2 id="okrs-sin-micromanagement" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 4. Objetivos claros (OKRs) y definición de hecho sin micromanagement
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un líder se siente inseguro sin ver a su gente, suele caer en micromanagement pidiendo reporte cada dos horas. La solución profesional es dar contexto completo al principio del trimestre: qué objetivo importa, qué métrica demuestra éxito (OKR) y qué margen de decisión tiene cada persona.
          </p>
          <CodeBlock
            code={`// Ejemplo limpio de OKR trimestral de equipo distribuido
const okrTrimestral = {
  objetivo: "Acelerar incorporacion de clientes pequeños sin subir carga de soporte",
  resultadosClave: [
    "Subir tasa de activacion dia 7 de 48 % a 65 %",
    "Bajar tickets de dudas basicas en un 30 %"
  ],
  autonomiaEquipo: "El equipo elige que guias y cambios de UI ejecutar cada semana"
};
console.log(okrTrimestral.resultadosClave.length);`}
            language="javascript"
            title="okr_autonomia_equipo.js"
            output="2"
          />
          <CodeBlock
            code={`// Definicion clara de hecho (DoD) antes de empezar
const dod = ["Probado en entorno prueba", "Documentacion actualizada", "Revisado por un par"];
console.log(dod.join(" + "));`}
            language="javascript"
            title="definicion_de_hecho.js"
          />
          <MistakeCard
            title="Cambiar prioridades cada martes según el último correo recibido sin explicar por qué"
            language="bash"
            wrongCode={`# "Dejad todo lo del sprint hoy que se me ocurrio una idea nueva esta mañana"`}
            errorText="Desmoraliza enormemente al equipo remoto porque nunca ven terminar nada."
            fixedCode={`# Proteger ciclos quincenales o mensuales claros; toda idea nueva entra a revision del siguiente ciclo`}
            explanation="Estabilidad de foco permite terminar con orgullo lo empezado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Revisa tu proyecto actual con el equipo y asegúrate de que todos pueden recitar en una frase cuál es el objetivo principal del mes."
            ]}
            solutionCode={`// Si tres personas dan tres respuestas distintas sobre la prioridad del mes, toca alinear por escrito hoy mismo.`}
            language="javascript"
            solutionExplanation="Alineación clara reemplaza vigilancia constante."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-04" accentColor="indigo" objective="Alinear equipos distribuidos mediante metas medibles y autonomía clara." />

          {/* CAP 05 */}
          <h2 id="acuerdos-respuesta-sla" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-indigo-600 shrink-0" /> 5. Acuerdos de tiempos de respuesta (SLAs de chat, correo y emergencia)
          </h2>
          <p>
            <strong>Introducción:</strong> Sin reglas explícitas, cada canal suena como emergencia constante: alguien espera respuesta en dos minutos por chat mientras otro cree que tiene hasta mañana. Acordar por escrito SLAs simples por canal devuelve calma inmediata a todos.
          </p>
          <CodeBlock
            code={`// Tabla operativa clara de tiempos maximos esperados
const slaCanales = {
  emergenciaRealSistemaCaido: "Llamada telefonica / alerta Pager -> respuesta < 15 min (solo guardia)",
  chatEquipo: "Responder dentro de 4 horas hábiles (permite bloques foco de 90 min)",
  correoODocumentoRFC: "24 horas hábiles",
  fueraDeHorario: "Cero obligacion de responder hasta siguiente jornada"
};
console.log(slaCanales.chatEquipo);`}
            language="javascript"
            title="sla_canales_internos.js"
          />
          <CodeBlock
            code={`// Uso obligatorio de estados visibles de foco
const estadoChat = "🎯 En bloque profundo hasta 11:00 — respondo al salir (si urge: llamar)";
console.log(estadoChat);`}
            language="javascript"
            title="estados_visibles_foco.js"
          />
          <MistakeCard
            title="Llamar 'urgente' por chat a peticiones rutinarias o enviar mensajes en viernes a las 22:00 sin programar"
            language="bash"
            wrongCode={`# Mandar mensaje de jefe el domingo: "Oye, ve pensando esto para el martes"`}
            errorText="Aunque escribas 'no hace falta que contestes hoy', la autoridad implícita rompe el descanso ajeno."
            fixedCode={`# Usar envío programado para el lunes a las 09:00 en punto`}
            explanation="El envío programado tarda tres segundos y protege el descanso de todo tu equipo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Publica en el canal principal o manual del equipo una tabla clara con los SLAs de respuesta por herramienta y activa envíos programados fuera de jornada."
            ]}
            solutionCode={`// Acordar que "chat = 4 horas hábiles" autoriza legalmente a apagar avisos para trabajar en serio.`}
            language="javascript"
            solutionExplanation="Sin ese permiso escrito, la gente trabaja asustada."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Fundamentos Asíncronos"
            question="¿Qué tríada operativa es la más sólida para dirigir un equipo remoto sin caer en vigilancia ni en caos?"
            options={[
              "Evaluar por resultados definidos, documentar decisiones y procesos en manual único (Handbook-First) y pactar tiempos de respuesta claros por canal (SLAs)",
              "Exigir cámara encendida y punto verde continuo de 09:00 a 18:00",
              "Celebrar llamadas diarias de una hora leyendo listas de tareas",
              "Guardar todas las instrucciones importantes únicamente en chats privados"
            ]}
            correctIndex={0}
            explanation="Exacto: metas claras + fuente única documentada + reglas explícitas de canal."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-05" accentColor="indigo" objective="Definir acuerdos claros de latencia por canal protegiendo bloques y descanso." />

          {/* CAP 06 */}
          <h2 id="husos-horarios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-indigo-600 shrink-0" /> 6. Gestión justa de husos horarios y ventanas de solapamiento rotativas
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un equipo abarca Madrid, Bogotá y Ciudad de México —o equipos transoceánicos mayores—, la sede principal suele fijar todas las llamadas a su hora cómoda obligando a otros compañeros a conectarse a las 22:00 o 06:00. Repartir con justicia los horarios construye respeto duradero.
          </p>
          <CodeBlock
            code={`// Ejemplo de solapamiento justo Europa (UTC+1) y America Latina (UTC-5)
const solapamientoJusto = {
  ventanaComunDiaria: "15:00-17:00 CET / 09:00-11:00 COT-EST",
  fueraDeVentana: "Prohibido fijar llamadas recurrentes; usar pre-lectura y video corto",
  siHay3Continentes: "Rotar horario cada mes o grabar reunion para la otra franja"
};
console.log(solapamientoJusto.ventanaComunDiaria);`}
            language="javascript"
            title="solapamiento_husos_justo.js"
          />
          <CodeBlock
            code={`// Formato obligatorio al citar horas por escrito
const formatoHoraUniversal = "Nos vemos el jueves a las 15:00 UTC (16:00 Madrid / 10:00 Bogota / 09:00 CDMX)";
console.log(formatoHoraUniversal);`}
            language="javascript"
            title="citar_horas_con_zona.js"
          />
          <MistakeCard
            title="Escribir 'nos vemos a las 10' sin indicar zona horaria ni validar disponibilidad"
            language="bash"
            wrongCode={`# "Mañana a las 10h revisamos urgente"`}
            errorText="Causa ausencias accidentales y confusión semanal."
            fixedCode={`# Usar calendario con zonas visibles + especificar siempre UTC u horario local del equipo`}
            explanation="Claridad de husos evita estrés innecesario."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Calcula la ventana exacta de 2 horas hábiles donde todo tu equipo coincide cómodamente y protégela exclusivamente para llamadas necesarias."
            ]}
            solutionCode={`// Reservar esa ventana comun como 'Horario de Colaboracion' y blindar el resto para trabajo profundo individual.`}
            language="javascript"
            solutionExplanation="Mejora la calidad de vida de ambos lados del mapa."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-06" accentColor="indigo" objective="Coordinar múltiples zonas horarias con equidad y mínima fricción." />

          {/* CAP 07 */}
          <h2 id="reuniones-uno-a-uno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600 shrink-0" /> 7. Reuniones 1-a-1 de calidad en remoto centradas en carrera y bloqueos
          </h2>
          <p>
            <strong>Introducción:</strong> Sin charlas espontáneas en el pasillo ni cafés improvisados, la reunión <strong>1-a-1</strong> pasa a ser la herramienta relacional más importante del líder remoto. Si la desperdicias pidiendo reporte de avance de tareas (que ya está en el tablero), pierdes el único espacio de confianza humana.
          </p>
          <CodeBlock
            code={`// Estructura 10 / 10 / 10 de un buen 1-a-1 de 30 minutos
const guionUnoAUno = {
  min0_10_persona: "Temas que trae el colaborador (carga, dudas, conflictos, bienestar)",
  min10_20_lider: "Feedback honesto, desbloqueos organizativos y contexto de empresa",
  min20_30_futuro: "Crecimiento profesional, habilidades a entrenar este trimestre"
};
console.log(Object.keys(guionUnoAUno).length);`}
            language="javascript"
            title="guion_uno_a_uno_30min.js"
            output="3"
          />
          <CodeBlock
            code={`// Tres preguntas poderosas cuando la otra persona dice 'todo bien'
const preguntasProfundas = [
  "¿Que parte de tu semana te dreno mas energia sin aportar valor?",
  "¿Hay alguna decision mia o del equipo que aun no tenga sentido claro?",
  "¿Que te gustaria aprender o liderar en los proximos 3 meses?"
];
console.log(preguntasProfundas[0]);`}
            language="javascript"
            title="preguntas_uno_a_uno.js"
          />
          <MistakeCard
            title="Cancelar sistemáticamente las 1-a-1 cada vez que el líder está ocupado"
            language="bash"
            wrongCode={`# Mover o cancelar tres semanas seguidas el 1-a-1 por llamadas comerciales`}
            errorText="El mensaje tácito que recibe tu colaborador en remoto es 'no eres importante'."
            fixedCode={`# Reprogramar en otro hueco de la misma semana en lugar de cancelar`}
            explanation="Mantener sagrado ese espacio detecta desgaste y dudas meses antes de una renuncia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Crea un documento compartido privado por cada persona de tu equipo para ir apuntando temas de 1-a-1 durante la semana."
            ]}
            solutionCode={`// Que ambos editen la agenda antes de entrar vuelve la charla muchisimo mas util y natural.`}
            language="javascript"
            solutionExplanation="Los mejores 1-a-1 nunca se improvisan."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-07" accentColor="indigo" objective="Sostener reuniones individuales centradas en apoyo, contexto y desarrollo." />

          {/* CAP 08 */}
          <h2 id="facilitacion-inclusiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 8. Facilitación inclusiva en videollamadas híbridas y equipos callados
          </h2>
          <p>
            <strong>Introducción:</strong> En videollamadas mal facilitadas dominan las dos voces más extrovertidas y rápidas, mientras los perfiles reflexivos o quienes están en remoto dentro de una sala híbrida quedan anulados. Buenas dinámicas de facilitación extraen las mejores ideas de todo el equipo.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Escenario</th>
                  <th className="p-3.5">Fallo Habitual</th>
                  <th className="p-3.5">Técnica Inclusiva</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Llamada Híbrida</td><td className="p-3.5">5 en sala con un micro lejano + 2 en casa</td><td className="p-3.5">Todos desde su portátil o micro central con moderación activa</td></tr>
                <tr><td className="p-3.5 font-bold">Lluvia de Ideas</td><td className="p-3.5">Habla primero el jefe y condiciona</td><td className="p-3.5">Escritura silenciosa de 4 minutos antes de abrir debate</td></tr>
                <tr><td className="p-3.5 font-bold">Turno de Palabra</td><td className="p-3.5">"¿Alguien quiere añadir algo?" (silencio incómodo)</td><td className="p-3.5">Ronda breve o invitar por nombre: "Marta, ¿cómo ves riesgo técnico?"</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Dinamica de lectura silenciosa + escritura (Silent Brainstorming)
const dinamicaSilenciosa = [
  "Min 0-5: Lectura silenciosa conjunta del documento (si no hubo pre-read)",
  "Min 5-10: Todos escriben objeciones o ideas en comentarios a la vez",
  "Min 10-25: Debatir unicamente los puntos con desacuerdo real y cerrar"
];
console.log(dinamicaSilenciosa.length);`}
            language="javascript"
            title="lectura_silenciosa_reuniones.js"
            output="3"
          />
          <CodeBlock
            code={`// Regla del lider: hablar al final en debates creativos
const ordenOpinar = "Quien tiene mayor jerarquia opina al final para no anclar ni censurar ideas mejores del equipo.";
console.log(ordenOpinar);`}
            language="javascript"
            title="lider_opina_al_final.js"
          />
          <MistakeCard
            title="Seguir decidiendo cosas en la máquina de café de la oficina sin actualizar al equipo remoto"
            language="bash"
            wrongCode={`# Cambiar la fecha del lanzamiento en charla informal de pasillo presencial`}
            errorText="Destruye igualdad de oportunidades y genera resentimiento rápido (sesgo de cercanía)."
            fixedCode={`# Toda propuesta nacida en pasillo se sube a debate escrito en el canal comun antes de quedar aprobada`}
            explanation="Regla de oro híbrida: si no está en el canal común, no está decidido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Prueba en tu próxima llamada de planificación abrir 4 minutos de escritura silenciosa simultánea antes de hablar en voz alta."
            ]}
            solutionCode={`// Veras surgir el doble de puntos criticos honestos, especialmente de personas mas reservadas.`}
            language="javascript"
            solutionExplanation="Escribir en paralelo democratiza la participación."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-08" accentColor="indigo" objective="Facilitar sesiones híbridas o remotas integrando todas las voces del equipo." />

          {/* CAP 09 */}
          <h2 id="feedback-a-distancia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-indigo-600 shrink-0" /> 9. Feedback y reconocimiento visible a distancia sin perder cercanía
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando nadie te ve trabajar en la oficina, la falta de retroalimentación rápida genera inseguridad ("¿lo estaré haciendo bien o estarán molestos conmigo?"). En remoto conviene multiplicar ligeramente el reconocimiento específico por logros concretos y dar feedback correctivo siempre por voz/vídeo, nunca en hilos escritos fríos.
          </p>
          <CodeBlock
            code={`// Canal correcto segun tipo de feedback en remoto
const canalFeedback = {
  reconocimiento: "Publico en canal general destacando que hizo exactamente y su impacto real",
  correccionDelicada: "Llamada 1-a-1 con camara y tono tranquilo (nunca corregir por mensaje de texto seco)"
};
console.log(canalFeedback.correccionDelicada);`}
            language="javascript"
            title="canal_feedback_remoto.js"
          />
          <CodeBlock
            code={`// Combate directo al sesgo de cercania en promociones
const criterioPromocion = "Auditar ascensos comparando carpeta documentada de logros e impacto medible, no presencia en oficina.";
console.log(criterioPromocion);`}
            language="javascript"
            title="antidoto_sesgo_cercania.js"
          />
          <MistakeCard
            title="Enviar un 'Tenemos que hablar luego' a las 10:00 sin explicar de qué trata hasta las 17:00"
            language="bash"
            wrongCode={`# Chat del jefe: "Hola, ¿tienes un hueco a las 17:00 para hablar de tu trabajo?"`}
            errorText="Deja a la persona siete horas con taquicardia imaginando un despido."
            fixedCode={`# Dar siempre tema claro: "Hola, ¿nos vemos a las 17:00 para revisar ideas de organizacion del proximo mes?"`}
            explanation="Dar contexto evita ansiedad innecesaria en todo el equipo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Reconoce hoy en el canal público del equipo una aportación silenciosa concreta (documentar algo, ayudar a un compañero, corregir un bug complejo)."
            ]}
            solutionCode={`// Hacer visible el 'trabajo pegamento' invisible mantiene motivacion altisima en remoto.`}
            language="javascript"
            solutionExplanation="El reconocimiento específico refuerza cultura sana."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-09" accentColor="indigo" objective="Dar feedback claro usando el canal idóneo y evitando sesgo de presencialidad." />

          {/* CAP 10 */}
          <h2 id="stack-operativo-limpio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 10. Stack operativo limpio para evitar fatiga de diez herramientas solapadas
          </h2>
          <p>
            <strong>Introducción:</strong> Muchos equipos remotos no sufren falta de tecnología sino exceso: chats en Slack, tareas en Trello, otras en Notion, comentarios en Google Docs y avisos en correo. Definir un mapa claro de 4 categorías corta la fatiga de buscar información perdida.
          </p>
          <CodeBlock
            code={`// Stack minimo suficiente para equipo de 5 a 50 personas
const stackMinimo = {
  1_charlaRapida: "Un unico chat (Slack / Teams)",
  2_documentacionOficial: "Una wiki compartida (Notion / Confluence)",
  3_tareasYEntregables: "Un tablero unico (Linear / Jira / Asana)",
  4_videoYCalendario: "Videollamada + grabacion asincrona breve"
};
console.log("Herramientas base:", Object.keys(stackMinimo).length);`}
            language="javascript"
            title="stack_minimo_cuatro_piezas.js"
            output="Herramientas base: 4"
          />
          <CodeBlock
            code={`// Regla de oro para introducir cualquier software nuevo
const filtroToolNueva = "Antes de pagar una app nueva, decide que herramienta actual va a sustituir y apagar.";
console.log(filtroToolNueva);`}
            language="javascript"
            title="regla_una_entra_una_sale.js"
          />
          <MistakeCard
            title="Crear veinte canales distintos de chat donde se repite la misma pregunta tres veces"
            language="bash"
            wrongCode={`# Tener #general, #general-2, #proyectos-urgentes, #proyecto-a-chat y #avisos-varios`}
            errorText="Fragmenta la información y aumenta ansiedad FOMO revisando canales."
            fixedCode={`# Menos canales claramente nombrados (#equ-ingenieria, #proj-nombre, #social-cafe) + archivar proyectos cerrados`}
            explanation="La simplicidad arquitectónica ahorra horas colectivas cada semana."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Inventaria hoy todas las apps donde tu equipo deja mensajes o tareas y publica una tabla de 'Qué vive dónde' de 4 líneas."
            ]}
            solutionCode={`// Clarificar 'Decisiones finales siempre en Wiki, nunca solo en Chat' ordena todo el flujo en una semana.`}
            language="javascript"
            solutionExplanation="Una regla explícita vale por diez herramientas caras."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Coordinación Humana"
            question="¿Qué prácticas protegen mejor la equidad y salud operativa en un equipo distribuido con distintas zonas horarias?"
            options={[
              "Ventanas justas de solapamiento, 1-a-1 enfocados en persona y bloqueos, escritura silenciosa antes de debatir, reconocimiento público y un stack limitado a 4 piezas claras",
              "Celebrar todas las llamadas a la hora cómoda de la sede central pidiendo cámara obligatoria 8 horas",
              "Corregir errores complejos por mensaje frío de texto",
              "Usar siete aplicaciones distintas para no perder ningún aviso"
            ]}
            correctIndex={0}
            explanation="Exacto: respeto horario, cercanía en 1-a-1, facilitación participativa y simplicidad de herramientas."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-10" accentColor="indigo" objective="Simplificar herramientas reduciendo duplicidades y canales ruidosos." />

          {/* CAP 11 */}
          <h2 id="onboarding-remoto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-indigo-600 shrink-0" /> 11. Onboarding remoto estructurado de los primeros 30 días sin abandonar al nuevo
          </h2>
          <p>
            <strong>Introducción:</strong> Recibir el portátil por mensajería un lunes por la mañana y quedarse mirando un correo vacío hasta las 12:00 destruye la ilusión de cualquier contratación. Un onboarding remoto sólido diseña exactamente la primera semana, asigna un Buddy y garantiza una pequeña entrega exitosa temprana.
          </p>
          <CodeBlock
            code={`// Plan minimo 1-7-30 para incorporaciones a distancia
const planOnboarding = {
  dia1: "Equipo técnico probado antes + bienvenida 1-a-1 + presentacion con Buddy + guia lectura corta",
  semana1: "Primera tarea pequeña acotada real para conocer procesos y recibir feedback calido",
  dia30: "Revision bidireccional: que falta aclarar en el manual segun sus ojos frescos de recien llegado"
};
console.log(planOnboarding.semana1);`}
            language="javascript"
            title="onboarding_1_7_30.js"
          />
          <MistakeCard
            title="Dar 60 enlaces sueltos el primer día diciendo 'cuando termines de leer todo nos avisas'"
            language="bash"
            wrongCode={`# Abandonar al recien llegado leyendo PDFs durante cuatro dias sin hablar con nadie`}
            errorText="Aísla al nuevo y oculta dudas mínimas que en oficina resolvería en 30 segundos."
            fixedCode={`# Charlas breves de 15 min con 3 personas clave la primera semana + lista guiada dia a dia`}
            explanation="Un recién llegado aprovecha sus primeros ojos frescos para mejorar vuestra documentación."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Redacta una plantilla de checklist 'Primera Semana Remota' para la próxima persona que entre a tu área."
            ]}
            solutionCode={`// Pedir al nuevo que edite el manual cuando encuentre algo desactualizado lo convierte en coautor desde el dia 3.`}
            language="javascript"
            solutionExplanation="Mejora la retención temprana y actualiza la wiki gratis."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-11" accentColor="indigo" objective="Estructurar la bienvenida remota asegurando integración técnica y humana." />

          {/* CAP 12 */}
          <h2 id="cohesion-genuina" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600 shrink-0" /> 12. Cohesión humana genuina sin juegos forzados molestos por videollamada
          </h2>
          <p>
            <strong>Introducción:</strong> Obligar a adultos cansados un viernes a las 17:30 a jugar trivialidades incómodas por Zoom con cerveza forzada suele generar rechazo. La verdadera cohesión en remoto nace del respeto profesional diario, canales opcionales por intereses comunes y encuentros presenciales puntuales bien aprovechados si el presupuesto lo permite.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Práctica Social</th>
                  <th className="p-3.5">Impacto Real</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Emparejamientos voluntarios 15 min cada 15 días</td><td className="p-3.5">Crea amistad orgánica entre áreas que no suelen hablar</td></tr>
                <tr><td className="p-3.5 font-bold">Canales opcionales (#cocina, #mascotas, #libros)</td><td className="p-3.5">Cercanía cotidiana ligera sin obligar ni interrumpir trabajo</td></tr>
                <tr><td className="p-3.5 font-bold">Encuentro anual / semestral presencial (si aplica)</td><td className="p-3.5">Cimenta meses de confianza para trabajar luego a distancia</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Principio de voluntariedad real en actividades sociales
const reglaSocial = "Toda actividad puramente ludica en remoto es 100 % opcional, en horario laboral (no robando tardes personales) y breve.";
console.log(reglaSocial);`}
            language="javascript"
            title="cohesion_sin_obligacion.js"
          />
          <MistakeCard
            title="Confundir equipo remoto unido con obligar a pasar horas extra nocturnas en eventos sociales virtuales"
            language="bash"
            wrongCode={`# "Quedamos todos obligatoriamente a las 19:30 para hacer networking por pantalla"`}
            errorText="Quita tiempo familiar real tras 8 horas frente al monitor."
            fixedCode={`# Cuidar cercania ligera en horario laboral + excelente trato diario + respeto al tiempo libre`}
            explanation="La gente quiere buenos compañeros durante su turno y vida propia al cerrar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si notas frialdad en el equipo, dedica los primeros 3 minutos de la llamada semanal a preguntar algo ligero opcional antes de pasar al orden del día."
            ]}
            solutionCode={`// Un espacio voluntario de 15 min de cafe cada dos semanas funciona mejor que fiestas forzadas de hora y media.`}
            language="javascript"
            solutionExplanation="Pequeños gestos humanos sostenidos mantienen calidez real."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-12" accentColor="indigo" objective="Construir cercanía voluntaria genuina respetando vida personal." />

          {/* CAP 13 */}
          <h2 id="prevencion-burnout-remoto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 13. Prevenir burnout remoto: señales silenciosas y derecho real a desconexión
          </h2>
          <p>
            <strong>Introducción:</strong> En oficina ves fácilmente cuando alguien se queda mirando la pantalla agotado a las 20:00. En remoto el agotamiento ocurre en silencio detrás de un avatar normal hasta que la persona pide baja o renuncia. Detectar señales tempranas y predicar desconexión con el ejemplo es responsabilidad del liderazgo.
          </p>
          <CodeBlock
            code={`// Senales tempranas de burnout silencioso a observar en 1-a-1
const alertasBurnout = [
  "Envio frecuente de correos/commits pasada medianoche o fines de semana",
  "Caida de participacion y tono cinico o muy cortante en revisiones",
  "No tomar ningun dia libre en mas de dos trimestres seguidos"
];
console.log(alertasBurnout.length);`}
            language="javascript"
            title="senales_burnout_remoto.js"
            output="3"
          />
          <MistakeCard
            title="Predicar descanso verbalmente mientras el jefe escribe mensajes a las 23:00 y responde en vacaciones"
            language="bash"
            wrongCode={`# "Aqui respetamos tus vacaciones" (mientras te reenvia tareas en agosto esperando OK)`}
            errorText="El equipo copia siempre lo que el líder hace, nunca lo que solo dice en diapositivas."
            fixedCode={`# El lider apaga notificaciones en vacaciones con sustituto claro y usa envio programado a diario`}
            explanation="Cuando el responsable desconecta visiblemente, legitima al resto a descansar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Revisa cuándo tomó sus últimos días libres cada miembro de tu equipo y anima proactivamente a planear descansos antes de temporadas fuertes."
            ]}
            solutionCode={`// En remoto tambien conviene animar a tomar dias de descanso real sin llevar el portatil en la maleta.`}
            language="javascript"
            solutionExplanation="Equipos descansados toman mejores decisiones y rotan mucho menos."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-13" accentColor="indigo" objective="Detectar desgaste silencioso temprano modelando desconexión desde el liderazgo." />

          {/* CAP 14 */}
          <h2 id="contratacion-remota" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-indigo-600 shrink-0" /> 14. Contratación y evaluación en remoto midiendo escritura y autonomía
          </h2>
          <p>
            <strong>Introducción:</strong> Brillar improvisando carisma en una entrevista oral de 30 minutos no predice quién sabe redactar claro, documentar decisiones y desbloquearse con criterio a distancia. Evaluar comunicación escrita real y criterio autónomo es indispensable al contratar en remoto.
          </p>
          <CodeBlock
            code={`// Criterios especificos clave para contratar talento remoto
const rubricaRemota = {
  claridadEscrita: "¿Resume propuestas complejas de forma ordenada y amable?",
  proactividadConContexto: "¿Pregunta dudas concretas mostrando que investigo antes 15 minutos?",
  fiabilidadAsincrona: "¿Cumple micro-acuerdos de proceso de seleccion con puntualidad?"
};
console.log(Object.keys(rubricaRemota).length);`}
            language="javascript"
            title="rubrica_contratacion_remota.js"
            output="3"
          />
          <MistakeCard
            title="Pedir pruebas prácticas gratuitas de 15 horas de trabajo disfrazadas de selección"
            language="bash"
            wrongCode={`# Mandar diseñar toda una estrategia real de la empresa sin pagar ni dar feedback`}
            errorText="Aleja al mejor talento experimentado y daña seriamente la reputación de la empresa."
            fixedCode={`# Prueba breve realista acotada (< 90 min) O prueba corta remunerada + entrevista de caso escrito`}
            explanation="Respetar el tiempo del candidato atrae profesionales con alto estándar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Incorpora en tu próximo proceso una pregunta asíncrona breve escrita ('Cuéntanos por escrito cómo explicarías este problema a un cliente') y valora claridad."
            ]}
            solutionCode={`// En entornos remotos la escritura clara es equivalente al tono de voz en persona.`}
            language="javascript"
            solutionExplanation="Contratar buena comunicación escrita eleva la paz de todo el equipo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Onboarding, Bienestar y Selección"
            question="¿Qué conjunto de medidas evita mejor el aislamiento temprano y el burnout silencioso en equipos distribuidos?"
            options={[
              "Plan estructurado de primeros 30 días con Buddy asignado, modelar desconexión real con envíos programados y evaluar claridad escrita y autonomía al contratar",
              "Entregar 50 enlaces el día 1 y dejar que cada quien pregunte si se atreve",
              "Organizar fiestas obligatorias por cámara los viernes por la noche",
              "Medir el éxito por envíos de correos nocturnos y fines de semana"
            ]}
            correctIndex={0}
            explanation="Correcto: onboarding acompañado, desconexión ejemplar y selección alineada con trabajo autónomo."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-14" accentColor="indigo" objective="Seleccionar e incorporar personas valorando autonomía, claridad escrita y salud." />

          {/* CAP 15 */}
          <h2 id="manual-equipo-30-dias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-indigo-600 shrink-0" /> 15. Manual operativo inicial de tu equipo distribuido en 30 días
          </h2>
          <p>
            <strong>Introducción:</strong> Pasar de un remoto caótico lleno de videollamadas a un equipo asíncrono tranquilo no exige una consultora gigante: basta desplegar un ajuste semanal durante cuatro semanas y validarlo en la retrospectiva del día 30.
          </p>
          <CodeBlock
            code={`// Plan de transicion de 4 semanas para tu equipo
const planTransicion30Dias = {
  semana1: "Publicar tabla de SLAs por canal y ventanas de solapamiento horario",
  semana2: "Mover updates diarios a hilo escrito + exigir agenda/pre-read en llamadas",
  semana3: "Centralizar respuestas repetidas en Wiki unica (Handbook-First)",
  semana4: "Blindar 1-a-1 quincenales sin cancelaciones y auditar carga para evitar burnout"
};
console.log(planTransicion30Dias.semana2);`}
            language="javascript"
            title="plan_equipo_remoto_30_dias.js"
          />
          <MistakeCard
            title="Escribir un manual perfecto de 80 páginas en secreto sin contar con el equipo que lo va a usar"
            language="bash"
            wrongCode={`# Imponer 40 normas nuevas de golpe un lunes sin recoger feedback`}
            errorText="Se percibe como burocracia desconectada de la práctica real."
            fixedCode={`# Empezar por un documento vivo de 2 paginas co-editado y mejorado cada mes`}
            explanation="Los mejores acuerdos de equipo se construyen juntos y se ajustan sobre la marcha."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Redacta hoy la versión 0.1 de una sola página con los acuerdos de comunicación de tu equipo y revísala con ellos el viernes."
            ]}
            solutionCode={`// Con 1 pagina clara de canales, SLAs y reuniones, ya eliminas la mitad de las fricciones remotas.`}
            language="javascript"
            solutionExplanation="Menos fricción operativa deja tiempo libre para crear valor juntos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Sistema Distribuido Maduro"
            question="¿Cuál es la señal más clara de un equipo remoto maduro y saludable tras aplicar estas prácticas?"
            options={[
              "Hay pocas reuniones pero muy decisivas, la documentación evita repetir dudas, los horarios y descansos se respetan y el rendimiento se mide en entregas reales",
              "El chat arde continuamente cada minuto demostrando actividad",
              "Nadie habla nunca en directo ni siquiera ante conflictos",
              "Cada persona improvisa sus propias herramientas y canales"
            ]}
            correctIndex={0}
            explanation="Correcto: claridad documentada, respeto al foco y descanso, y foco en impacto real."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-15" accentColor="indigo" objective="Desplegar acuerdos escritos claros de equipo distribuido en cuatro semanas." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 6 Plantillas Operativas de Liderazgo Remoto
          </h2>
          <p className="text-slate-600 mb-8">
            Documentos y scripts en JavaScript y JSON para definir SLAs de equipo, calcular ventanas horarias justas, estructurar 1-a-1 y diseñar onboardings de 30 días.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora de solapamiento horario entre ciudades</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function calcularSolapamiento(utcOffsetA, utcOffsetB) {
  const inicioA_utc = 9 - utcOffsetA;
  const finA_utc = 18 - utcOffsetA;
  const inicioB_utc = 9 - utcOffsetB;
  const finB_utc = 18 - utcOffsetB;
  const solapInicio = Math.max(inicioA_utc, inicioB_utc);
  const solapFin = Math.min(finA_utc, finB_utc);
  return solapFin > solapInicio
    ? \`Ventana comun UTC: \${solapInicio}:00 a \${solapFin}:00 (\${solapFin - solapInicio}h)\`
    : "Sin solapamiento directo: operar 100 % asincrono";
}
console.log(calcularSolapamiento(1, -5));`}
              language="javascript"
              title="proyecto_1_solapamiento_horario.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Manual JSON mínimo de Acuerdos de Canales y SLAs</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "chatRapido": { "herramienta": "Slack", "slaHabiles": "4 horas", "emergencias": "Solo llamadas" },
  "decisionesYProcesos": { "herramienta": "Wiki SSOT", "sla": "Registro < 15 min tras acuerdo" },
  "propuestasComplejas": { "formato": "Pre-lectura / RFC", "slaRevision": "24-48 horas habiles" },
  "desconexion": "Cero obligacion fuera de franja local pactada; usar envios programados"
}`}
              language="json"
              title="proyecto_2_acuerdos_canales.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Validador previo para decidir Llamada Síncrona vs Mensaje Asíncrono</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function elegirCanal(esUrgenciaCritica, esTemaEmocionalSensible, hayDesacuerdoTras2Rondas) {
  if (esUrgenciaCritica || esTemaEmocionalSensible || hayDesacuerdoTras2Rondas) {
    return "LLAMADA SINCRONA (con agenda y notas finales escritas)";
  }
  return "ASINCRONO (RFC / hilo completo / video pantalla 3 min)";
}
console.log(elegirCanal(false, false, false));`}
              language="javascript"
              title="proyecto_3_filtro_sincrono_asincrono.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Plantilla JSON de Onboarding Remoto 1–7–30 días</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "dia1": ["Accesos verificados", "Llamada bienvenida 30m", "Presentacion con Buddy asignado"],
  "semana1": ["Cafes cortos de 15m con 3 compañeros", "Primer entregable acotado", "Notas sobre el manual"],
  "dia30": ["Revision bidireccional 1-a-1", "Actualizar guia de entrada con mejoras detectadas"]
}`}
              language="json"
              title="proyecto_4_onboarding_1_7_30.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Agenda automática para reuniones 1-a-1 productivas</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function generarAgendaUnoAUno(nombre, temasColaborador, bloqueos, metaTrimestre) {
  return {
    participante: nombre,
    bloque1_tusTemas: temasColaborador,
    bloque2_desbloqueos: bloqueos,
    bloque3_crecimiento: metaTrimestre,
    recordatorioLider: "Escuchar primero 70% y cerrar con 1-2 acciones concretas"
  };
}
console.log(generarAgendaUnoAUno("Lucia", ["Carga Q1"], ["Falta acceso diseño"], ["Liderar RFC"]));`}
              language="javascript"
              title="proyecto_5_agenda_uno_a_uno.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Detector preventivo de riesgo de burnout en equipo remoto</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function evaluarSaludCargaEquipo(horasReunionesSemana, mensajesFueraHorario, mesesSinVacaciones) {
  const riesgoAlto = horasReunionesSemana > 18 || mensajesFueraHorario > 5 || mesesSinVacaciones >= 6;
  return {
    alerta: riesgoAlto,
    accion: riesgoAlto ? "Podar llamadas recurrentes esta semana y programar descanso real" : "Ritmo sostenible"
  };
}
console.log(evaluarSaludCargaEquipo(22, 8, 7));`}
              language="javascript"
              title="proyecto_6_monitor_burnout.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> Glosario de Liderazgo Remoto (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600 shrink-0" /> Preguntas Frecuentes sobre Equipos Distribuidos
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-indigo-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Manuales abiertos y referencias de trabajo distribuido</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://handbook.gitlab.com/handbook/company/culture/all-remote/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">GitLab All-Remote Guide — Cultura Handbook-First y asincronía <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://basecamp.com/books/remote" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Basecamp — Principios de trabajo remoto tranquilo <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://nohello.net/es/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">No Hello — Buenas prácticas en mensajería asíncrona de trabajo <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Refuerza también comunicación y gestión del tiempo:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/comunicacion-efectiva" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Comunicación Efectiva
                </Link>
                <Link href="/guias/gestion-tiempo-avanzada" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-700 bg-indigo-100 hover:bg-indigo-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Gestión de Tiempo
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-03-27" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="liderazgo-remoto" category="crecimiento" />
      </main>
    </div>
  );
}
