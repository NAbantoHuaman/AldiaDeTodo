import Link from 'next/link';
import Image from 'next/image';
import {
  Users, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Clock, Target, Compass, MessageSquare
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
            El tropiezo más caro al trasladar una operación al entorno distribuido consiste en replicar los reflejos de la oficina clásica mediante capturas de pantalla, seguimiento del ratón o la expectativa tácita de responder en quince segundos por chat. Ese control fabrica un <strong>presentismo digital</strong> costoso: los profesionales aprenden a simular actividad constante contestando trivialidades al vuelo mientras posponen el trabajo complejo que exige dos o tres horas de concentración continua.
          </p>
          <p>
            El liderazgo remoto maduro invierte el criterio y evalúa tres señales verificables cada semana: cumplimiento de entregables con fecha pactada, calidad técnica o de servicio del resultado final y transparencia temprana cuando surge un bloqueo. Cuando un responsable acuerda qué define una buena semana antes de que empiece —por ejemplo, cerrar dos módulos revisados, responder consultas críticas dentro del acuerdo de nivel de servicio y dejar notas claras en el tablero—, desaparece la ansiedad por mirar quién tiene el indicador verde encendido y las personas autónomas rinden mucho mejor sin supervisión invasiva.
          </p>

          <ScenarioCompareCard
            title="Vigilancia del punto verde vs. Dirección por resultados"
            subtitle="Cómo cambia la productividad real y la retención según qué mide el liderazgo cada semana."
            accentColor="indigo"
            scenarios={[
              {
                label: "Control presencial trasladado a remoto",
                badge: "Alta fricción",
                tone: "rose",
                metrics: [
                  { label: "Bloques de foco ≥ 90 min", value: "0–1 / día" },
                  { label: "Criterio de desempeño", value: "Rapidez en chat" },
                  { label: "Visibilidad de bloqueos", value: "Tardía (miedo)" },
                  { label: "Rotación de perfiles senior", value: "Elevada" },
                ],
                summary: "Premia la disponibilidad teatral y penaliza a quien silencia notificaciones para diseñar, escribir o programar con profundidad.",
              },
              {
                label: "Confianza respaldada por entregables",
                badge: "Modelo sostenible",
                tone: "indigo",
                metrics: [
                  { label: "Bloques de foco ≥ 90 min", value: "2–3 / día" },
                  { label: "Criterio de desempeño", value: "Hitos y calidad" },
                  { label: "Visibilidad de bloqueos", value: "Proactiva y escrita" },
                  { label: "Rotación de perfiles senior", value: "Baja" },
                ],
                summary: "Combina autonomía horaria real con revisión semanal clara de resultados en el tablero compartido.",
              },
            ]}
            takeaway="No necesitas ver a alguien sentado frente al monitor para saber si avanza: necesitas criterios explícitos de entrega y revisiones periódicas sobre trabajo tangible."
          />

          <DialogueCompareCard
            title="Micromanagement de control vs. Delegación por resultados"
            context="Un martes a media mañana el responsable nota que una diseñadora lleva 75 minutos sin aparecer activa en el chat del equipo."
            beforeLabel="Seguimiento invasivo (rompe foco)"
            beforeText={`"Hola Laura, te veo ausente en el chat desde las 9:45. ¿En qué tarea estás ahora exactamente? Avísame por favor cada vez que te levantes o cambies de bloque para saber cómo vamos con el rediseño."`}
            afterLabel="Delegación orientada a resultado"
            afterText={`"Hola Laura, sin prisa por contestar si estás en bloque de diseño. Solo confirmo que seguimos alineados para revisar el prototipo navegable el jueves a las 15:00 UTC. Si necesitas textos definitivos de producto antes de mañana, déjamelo anotado en el ticket."`}
            whyItWorks="El segundo mensaje respeta el trabajo profundo, deja claro el entregable y la fecha exacta, y ofrece ayuda para destrabar dependencias en lugar de auditar minutos de conexión."
            accentColor="indigo"
          />

          <MythVsEvidenceCard
            title="Evaluar compromiso por rapidez en el chat en lugar de avance tangible"
            mythLabel="Error frecuente"
            myth="Valorar más a quien responde cualquier mensaje en veinte segundos aunque entregue proyectos incompletos o con retraso, asumiendo que siempre está 'a tope'."
            consequence="Castiga silenciosamente a los perfiles que apagan avisos para producir trabajo de fondo y entrena a toda la plantilla a vivir fragmentada."
            evidenceLabel="Práctica recomendada"
            evidence="Revisar cada viernes tres señales concretas en el tablero compartido: compromisos cerrados con el estándar pactado, calidad del entregable y alertas tempranas ante riesgos."
            explanation="Cuando el criterio de éxito es visible y objetivo, nadie necesita fingir movimiento de ratón para demostrar dedicación."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Define para cada rol de tu equipo exactamente tres entregables verificables que demuestran una buena semana de trabajo sin mirar horas de conexión.",
              "Comparte esa lista en tu próxima revisión semanal y pregunta a cada persona si falta algún criterio o sobra burocracia."
            ]}
            solutionText={`Ejemplo práctico para un rol de Soporte Técnico Remoto:\n1. Tiempo medio de primera respuesta útil ≤ 4 horas hábiles en cola prioritaria.\n2. Dos artículos nuevos o actualizados en la base de conocimiento a partir de incidencias repetidas.\n3. Resumen escrito del viernes antes de las 14:00 UTC con los 3 patrones de fallo detectados esa semana.`}
            solutionExplanation="Cuando todo el equipo conoce de antemano qué define una semana bien hecha, la confianza deja de ser un acto de fe y se apoya en resultados observables."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-01" accentColor="indigo" objective="Sustituir presencialismo digital por evaluación clara de resultados." />

          {/* CAP 02 */}
          <h2 id="asincronia-por-defecto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-indigo-600 shrink-0" /> 2. Comunicación asíncrona por defecto: escribir claro para no interrumpir
          </h2>
          <p>
            Trabajar a distancia conservando la costumbre de interrumpir al compañero cada diez minutos con mensajes sueltos tipo «hola, ¿estás?» rinde incluso peor que una oficina ruidosa. Cada interrupción obliga a reconstruir el hilo mental y multiplica los idas y vueltas innecesarios. La <strong>comunicación asíncrona por defecto</strong> exige un pequeño esfuerzo adicional al emisor: entregar contexto, enlace de referencia, propuesta concreta y fecha límite de respuesta en una sola pieza ordenada.
          </p>
          <p>
            Adoptar la asincronía no significa prohibir la voz ni volver frío el trato diario. Significa reservar la llamada en directo para los tres escenarios donde aporta valor real: incidentes críticos en curso, conversaciones delicadas con carga emocional o desbloqueos rápidos cuando dos rondas escritas revelan un malentendido de fondo. Todo lo demás —reportes de avance, revisiones de documentos, propuestas técnicas y demostraciones de cambios— fluye mejor por escrito o con un vídeo breve de pantalla de tres minutos que cada persona consulta al salir de su bloque de trabajo profundo.
          </p>

          <DialogueCompareCard
            title="Mensaje ambiguo por goteo vs. Nota asíncrona completa"
            context="Un líder de operaciones necesita aprobar el cambio de proveedor logístico para envíos en México antes del cierre de semana."
            beforeLabel="Goteo que fuerza una llamada"
            beforeText={`10:02 — Hola, ¿tienes un minuto?\n10:18 — Quería comentar lo del proveedor nuevo de envíos.\n10:19 — ¿Podemos conectarnos 20 minutos esta tarde para verlo?`}
            afterLabel="Nota asíncrona con decisión clara"
            afterText={`Asunto: Decisión proveedor envíos MX (responder antes del jueves 16:00 UTC)\n\nContexto: Nuestro operador actual acumuló 9 % de retrasos en mayo. Comparativa de tarifas y plazos en el enlace del documento.\n\nPropuesta: Migrar el 40 % del volumen a Proveedor B durante junio como piloto (mismo coste unitario, entrega media 24h menos).\n\nQué necesito: Si ves algún riesgo operativo o contractual, deja comentario en la tabla antes del jueves 16:00 UTC. Sin objeciones, activamos el piloto el lunes.`}
            whyItWorks="Quien recibe el mensaje puede evaluarlo cuando salga de su bloque de foco, revisar los datos en dos minutos y aprobar o matizar sin sacrificar media hora de calendario."
            accentColor="indigo"
          />

          <EditorialTemplateCard
            title="Plantilla de RFC asíncrono breve (propuesta de 1 página)"
            category="Decisión asíncrona"
            accentColor="indigo"
            template={`TÍTULO: [Decisión o cambio propuesto en 1 línea]
AUTOR: [Nombre] | FECHA LÍMITE DE COMENTARIOS: [Día, hora y zona UTC]
RESPONSABLE DE DECISIÓN FINAL: [Nombre único]

1. PROBLEMA O CONTEXTO (≤ 4 líneas)
Qué está fallando hoy o qué oportunidad buscamos aprovechar, con datos verificables.

2. PROPUESTA RECOMENDADA
Qué haremos exactamente, qué alcance queda fuera y por qué esta opción supera a las alternativas.

3. ALTERNATIVAS DESCARTADAS Y RIESGOS
- Opción B: descartada por [motivo concreto].
- Riesgo principal y plan de reversión si algo sale mal.

4. QUÉ NECESITO DE TI
Comenta únicamente sobre [punto concreto] antes de la fecha límite. Si no hay bloqueos críticos, ejecutamos el [fecha].`}
            usageTip="Limita el documento a una sola pantalla. Si la discusión escrita supera dos rondas de comentarios sin acuerdo, agenda una llamada de 15 minutos con esos dos puntos como única agenda."
          />

          <MythVsEvidenceCard
            title="Celebrar reuniones diarias de 45 minutos para leer estatus en voz alta"
            mythLabel="Error frecuente"
            myth="Reunir a nueve personas todas las mañanas durante 45 minutos para que cada una recite qué hizo ayer y qué hará hoy mientras el resto revisa el correo."
            consequence="Consume más de seis horas salariales colectivas al día en información que ya existe en el gestor de tareas y fragmenta el mejor bloque mental de la mañana."
            evidenceLabel="Práctica recomendada"
            evidence="Sustituir el pase de lista por un hilo escrito automático de 3 líneas (Avance / Prioridad de hoy / Bloqueo) y abrir una llamada de 10 minutos únicamente entre las personas implicadas en un bloqueo real."
            explanation="Leer el pulso del equipo en dos minutos libera mañanas completas para construir entregas complejas y reduce la fatiga por videollamadas."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Sustituye tu próxima explicación visual o revisión de avance de 30 minutos por un vídeo corto de pantalla (≤ 3 minutos) acompañado de un resumen escrito en tres puntos.",
              "Añade siempre una propuesta por defecto y fecha límite en tu próximo mensaje de coordinación."
            ]}
            solutionText={`Estructura recomendada del mensaje con vídeo:\n• Enlace al vídeo (2 min 40 s): recorrido por los cambios clave.\n• Resumen escrito: 1) Qué cambió, 2) Qué duda sigue abierta, 3) Fecha límite para comentarios (jueves 17:00 UTC).\nQuien lo recibe puede verlo a velocidad 1,5x al terminar su bloque de concentración y repasar cualquier detalle sin depender de su memoria.`}
            solutionExplanation="Combinar vídeo breve con resumen escrito aporta tono humano y claridad visual sin obligar a coincidir en horario."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-02" accentColor="indigo" objective="Adoptar asincronía estructurada reservando llamadas para momentos clave." />

          {/* CAP 03 */}
          <h2 id="handbook-first" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> 3. Cultura Handbook-First: documentar procesos y decisiones en una fuente única
          </h2>
          <p>
            En una oficina física las normas implícitas se absorben escuchando conversaciones de escritorio o preguntando al compañero de al lado. En un equipo distribuido, lo que no está escrito en un manual compartido accesible simplemente no existe para quien trabaja en otro huso horario o se incorpora tres meses después. La cultura <strong>Handbook-First</strong> convierte una única wiki o repositorio en la fuente oficial de verdad (<em>Single Source of Truth</em>) para procesos, criterios de decisión y políticas internas.
          </p>
          <p>
            El secreto para que un manual interno no muera abandonado a los seis meses es quitarle solemnidad burocrática y conectarlo al flujo diario. Cada página necesita apenas tres metadatos visibles —título concreto, persona responsable y fecha de última revisión— y una disciplina muy simple: cuando alguien pregunta una duda operativa por chat, se responde con el enlace al manual; si la respuesta todavía no existía, quien responde redacta cinco líneas en la wiki antes de compartir el enlace.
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

          <ProtocolCard
            title="Protocolo Handbook-First para mantener documentación viva"
            subtitle="Cuatro hábitos ligeros que evitan wikis obsoletas y preguntas repetidas cada semana."
            duration="5 min / actualización"
            intensity="Disciplina diaria"
            accentColor="indigo"
            steps={[
              {
                label: "Responder preguntas operativas con enlace directo",
                detail: "Si alguien consulta por chat cómo solicitar gastos, licencias o accesos, pega la URL exacta de la wiki en lugar de reescribir la explicación de memoria.",
                cue: "Entrena al equipo a buscar primero en el manual."
              },
              {
                label: "Redactar en el acto si la respuesta no existe",
                detail: "Cuando una duda aparece por segunda vez y no está documentada, dedica tres minutos a crear una ficha corta y responde ya con ese enlace.",
                cue: "Documentar sobre la marcha cuesta menos que explicar diez veces."
              },
              {
                label: "Asignar responsable único y fecha de revisión",
                detail: "Toda página oficial lleva arriba el nombre de su dueño y la fecha del último repaso trimestral para distinguir lo vigente de lo caducado.",
                cue: "Lo que es de todos acaba sin mantenimiento."
              },
              {
                label: "Trasladar acuerdos de llamada en ≤ 15 minutos",
                detail: "Cualquier decisión tomada por voz solo entra en vigor cuando queda reflejada en la página o ticket oficial del proyecto.",
                cue: "Si no está escrito en la fuente oficial, sigue abierto."
              }
            ]}
            note="Un manual útil de veinte páginas vivas vale mucho más que una enciclopedia rígida de trescientas páginas que nadie confía en abrir."
          />

          <MythVsEvidenceCard
            title="Tomar decisiones clave en llamadas o mensajes privados sin actualizar la wiki"
            mythLabel="Error frecuente"
            myth="Acordar un cambio de prioridad o presupuesto en una charla informal por teléfono y asumir que el resto del equipo se enterará por osmosis."
            consequence="Excluye a quienes están en otra franja horaria, de vacaciones o entran más tarde al proyecto, generando retrabajo y sensación de círculos internos."
            evidenceLabel="Práctica recomendada"
            evidence="Publicar un resumen de tres líneas con la decisión, el motivo y el responsable en la página o ticket oficial del proyecto antes de cerrar el bloque de la reunión."
            explanation="La transparencia escrita por defecto nivela el acceso a la información y permite que cualquiera contribuya con contexto completo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Identifica las tres preguntas operativas que más se repiten cada semana en tu chat de equipo.",
              "Crea hoy una página breve para cada una en vuestra wiki compartida indicando responsable y fecha de revisión, y empieza a responder con ese enlace."
            ]}
            solutionText={`Ejemplo de trío inicial con mayor retorno inmediato:\n1. "Cómo pedir días libres y dejar cobertura" (Dueño: Operaciones — Revisado: hoy).\n2. "Cómo reportar un incidente urgente frente a una mejora normal" (Dueño: Soporte — Revisado: hoy).\n3. "Dónde vive cada documento y calendario del equipo" (Dueño: Liderazgo — Revisado: hoy).`}
            solutionExplanation="Atacar primero las dudas repetitivas demuestra al equipo el valor práctico de la documentación desde la primera semana."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-03" accentColor="indigo" objective="Consolidar una única fuente oficial escrita para procesos y acuerdos." />

          {/* CAP 04 */}
          <h2 id="okrs-sin-micromanagement" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 4. Objetivos claros (OKRs) y definición de hecho sin micromanagement
          </h2>
          <p>
            El micromanagement casi nunca nace de mala intención; suele surgir de la inseguridad de un líder que no sabe si el equipo avanza hacia lo importante. Cuando el propósito del trimestre es difuso, el responsable intenta compensar esa niebla pidiendo actualizaciones constantes sobre cada paso menor. Dar <strong>autonomía con contexto</strong> invierte la secuencia: se invierte tiempo en aclarar el objetivo, dos o tres resultados clave medibles (OKRs) y los límites reales de presupuesto o plazo antes de empezar.
          </p>
          <p>
            Acompañar cada iniciativa con una <strong>Definición de Hecho</strong> (<em>Definition of Done</em>) elimina el desgaste de revisiones interminables al final del ciclo. Si todos saben desde el día uno qué significa entregar algo terminado —por ejemplo, validado con un par, probado en entorno de revisión y con su página de ayuda actualizada—, cada integrante decide libremente cómo organizar su jornada sin pedir aprobación en cada microdecisión.
          </p>

          <EditorialTemplateCard
            title="Ficha trimestral de OKR con autonomía y Definición de Hecho"
            category="Alineación trimestral"
            accentColor="indigo"
            template={`TRIMESTRE: Q[X] 2026 | EQUIPO: [Nombre del área]

OBJETIVO PRINCIPAL (1 frase clara)
Acelerar la puesta en marcha de nuevos clientes pequeños sin aumentar la carga del equipo de soporte.

RESULTADOS CLAVE MEDIBLES (2 a 3 métricas)
• KR1: Subir la activación completa al día 7 del 48 % al 65 %.
• KR2: Reducir en un 30 % los tickets sobre configuración inicial.

MARGEN DE AUTONOMÍA DEL EQUIPO
El equipo decide libremente qué guías, correos de bienvenida y ajustes de interfaz priorizar cada quincena sin pedir permiso previo, siempre que no alteren precios ni contratos.

DEFINICIÓN DE HECHO (DoD) PARA CADA ENTREGA
1. Validado en entorno de prueba con datos reales anonimizados.
2. Revisado por un compañero del área antes de publicar.
3. Documentación interna y guía de ayuda actualizadas el mismo día.`}
            usageTip="Revisa esta ficha cada dos semanas en un chequeo escrito de 5 minutos (Verde / Ámbar / Rojo). Si algo entra en Ámbar, se debate qué obstáculo quitar, no cómo apretar horarios."
          />

          <MythVsEvidenceCard
            title="Cambiar prioridades cada martes según el último correo recibido"
            mythLabel="Error frecuente"
            myth="Interrumpir el trabajo comprometido a mitad de semana con nuevas ideas urgentes sin explicar qué iniciativa anterior se pospone o cancela."
            consequence="Desmoraliza rápidamente a los equipos remotos porque acumulan trabajo a medio terminar y pierden sentido de logro."
            evidenceLabel="Práctica recomendada"
            evidence="Proteger ciclos claros de dos o cuatro semanas; toda idea nueva entra en una bandeja de valoración para el ciclo siguiente salvo emergencia real verificada."
            explanation="La estabilidad de foco permite terminar con calidad lo empezado y medir si los cambios realmente movieron los resultados clave."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Pregunta por separado a tres personas de tu equipo cuál es la prioridad número uno de este mes en una sola frase.",
              "Si recibes tres respuestas diferentes, redacta hoy una ficha de media página con el objetivo común y dos resultados medibles."
            ]}
            solutionText={`Señal de alerta rápida:\n• Si una persona menciona velocidad, otra calidad estética y otra atención a clientes antiguos, el equipo está remando en direcciones distintas.\n• Publicar una prioridad explícita ("Este mes prima reducir errores de alta por encima de nuevas funciones") alinea decisiones diarias sin reuniones extra.`}
            solutionExplanation="Una alineación escrita nítida reemplaza decenas de mensajes de seguimiento y devoluciones de última hora."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-04" accentColor="indigo" objective="Alinear equipos distribuidos mediante metas medibles y autonomía clara." />

          {/* CAP 05 */}
          <h2 id="acuerdos-respuesta-sla" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-indigo-600 shrink-0" /> 5. Acuerdos de tiempos de respuesta (SLAs de chat, correo y emergencia)
          </h2>
          <p>
            Cuando un equipo remoto no pacta explícitamente cuánto tiempo existe para responder en cada herramienta, el cerebro interpreta cualquier notificación como una urgencia inmediata. El resultado es un estado permanente de alerta: nadie se atreve a cerrar el chat durante dos horas por miedo a parecer desentendido, mientras las emergencias verdaderas quedan sepultadas entre cientos de avisos rutinarios.
          </p>
          <p>
            Establecer <strong>SLAs de comunicación interna</strong> —acuerdos claros de latencia máxima por canal— devuelve tranquilidad de inmediato. Definir que el chat admite hasta cuatro horas hábiles de respuesta autoriza oficialmente a activar estados visibles de concentración profunda (por ejemplo, «En bloque de trabajo hasta las 11:00 UTC»), mientras que una llamada telefónica queda reservada exclusivamente para incidencias críticas que detienen la operación.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Canal</th>
                  <th className="p-3.5">SLA máximo pactado</th>
                  <th className="p-3.5">Tipo de asunto</th>
                  <th className="p-3.5">Fuera de horario</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Teléfono / Alerta guardia</td><td className="p-3.5 font-semibold text-indigo-700">≤ 15 minutos</td><td className="p-3.5">Sistema caído o incidente crítico real</td><td className="p-3.5">Solo persona de guardia remunerada</td></tr>
                <tr><td className="p-3.5 font-bold">Chat de equipo</td><td className="p-3.5 font-semibold text-indigo-700">≤ 4 horas hábiles</td><td className="p-3.5">Coordinación diaria y dudas rápidas</td><td className="p-3.5">Cero obligación; usar envío programado</td></tr>
                <tr><td className="p-3.5 font-bold">Ticket / Documento RFC</td><td className="p-3.5 font-semibold text-indigo-700">24–48 horas hábiles</td><td className="p-3.5">Propuestas, revisiones y decisiones</td><td className="p-3.5">Se revisa en la siguiente jornada hábil</td></tr>
                <tr><td className="p-3.5 font-bold">Correo interno</td><td className="p-3.5 font-semibold text-indigo-700">24–48 horas hábiles</td><td className="p-3.5">Comunicaciones formales o externas</td><td className="p-3.5">Sin lectura obligatoria nocturna</td></tr>
              </tbody>
            </table>
          </div>

          <DialogueCompareCard
            title="Falsa urgencia nocturna vs. Comunicación respetuosa con SLA"
            context="El responsable recuerda una idea de mejora el domingo por la noche y quiere asegurarse de comentarla esa semana."
            beforeLabel="Mensaje fuera de horario (rompe descanso)"
            beforeText={`Domingo 21:40 — Chat directo:\n"Oye, perdona la hora, no hace falta que contestes hoy ni nada, pero se me ocurrió cambiar el orden de la demo del martes. Échale un ojo cuando puedas."`}
            afterLabel="Envío programado + estado transparente"
            afterText={`Programado para el lunes 09:00 en horario local del destinatario:\n"Buenos días. Propongo intercambiar los bloques 2 y 3 de la demo de mañana para abrir con el caso de ahorro de tiempo. Dejé el borrador en la wiki; lo cerramos cuando salgas de tu bloque de foco antes de las 13:00 UTC."`}
            whyItWorks="Aunque un jefe añada 'no contestes hoy', su autoridad genera presión implícita que arruina la desconexión del domingo. Programar el envío tarda tres segundos y demuestra respeto real."
            accentColor="indigo"
          />

          <MythVsEvidenceCard
            title="Etiquetar peticiones rutinarias como urgentes o escribir fuera de jornada"
            mythLabel="Error frecuente"
            myth="Abusar de menciones a todo el canal y enviar ideas sueltas en viernes a las 22:00 confiando en que cada quien silenciará su teléfono."
            consequence="Erosiona el descanso real, dispara la ansiedad por revisar el móvil en familia y hace que nadie distinga ya una emergencia verdadera."
            evidenceLabel="Práctica recomendada"
            evidence="Publicar la tabla de SLAs por canal en el manual del equipo, usar envío programado por defecto fuera del horario del destinatario y reservar menciones globales solo para alertas reales."
            explanation="Cuando el permiso para desconectar está escrito y el liderazgo lo practica cada día, el equipo recupera bloques largos de trabajo profundo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Publica en el canal principal de tu equipo una tabla de cuatro líneas con los tiempos máximos de respuesta esperados por canal.",
              "Configura desde hoy un estado visible de foco en tu chat durante tu bloque de trabajo más exigente y practica el envío programado fuera de jornada."
            ]}
            solutionText={`Ejemplo de estado visible que educa con el ejemplo:\n"En bloque de concentración hasta las 11:30 UTC — reviso chat al salir. Si hay incidencia crítica, llamada directa."\nPactar explícitamente que el chat permite hasta 4 horas hábiles autoriza legalmente a silenciar avisos para trabajar en serio.`}
            solutionExplanation="Sin ese acuerdo explícito por escrito, muchas personas mantienen el chat abierto todo el día por miedo a parecer poco colaboradoras."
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
            En equipos que cruzan Madrid, Bogotá, Buenos Aires o Ciudad de México —y todavía más si suman costa oeste o Asia—, aparece rápido una injusticia silenciosa: la sede central fija todas las reuniones a su hora cómoda y obliga siempre a los mismos compañeros a conectarse a las 06:30 o a las 21:30. Esa asimetría desgasta la lealtad porque transmite que el tiempo personal de una región vale menos que el de otra.
          </p>
          <p>
            La coordinación justa define una <strong>ventana común de solapamiento</strong> acotada de dos horas diarias donde todos coinciden en horario laboral razonable, y blinda el resto de la jornada para trabajo profundo individual. Cuando un equipo abarca tres continentes y resulta imposible coincidir sin incomodar a nadie, se aplica rotación mensual del horario o se divide la sesión en dos pases grabados con participación escrita equivalente. Además, trabajar en relevos convierte la diferencia horaria en ventaja: mientras un equipo cierra el día dejando notas claras y preguntas acotadas, la otra región recoge el testigo a primera hora sin esperar respuestas en vivo.
          </p>

          <ScenarioCompareCard
            title="Horario impuesto por sede central vs. Ventana de solapamiento justa"
            subtitle="Comparativa práctica en un equipo repartido entre Madrid (CET, UTC+1), Bogotá (COT, UTC-5) y Ciudad de México (CST, UTC-6)."
            accentColor="indigo"
            scenarios={[
              {
                label: "Reuniones fijadas al ritmo de sede central",
                badge: "Desgaste regional",
                tone: "rose",
                metrics: [
                  { label: "Llamada típica", value: "10:00 Madrid" },
                  { label: "Hora en Bogotá / CDMX", value: "04:00 / 03:00" },
                  { label: "Bloques libres de foco", value: "Fragmentados" },
                  { label: "Equidad percibida", value: "Baja" },
                ],
                summary: "Fuerza madrugones crónicos o excluye de las decisiones clave a quienes trabajan en América.",
              },
              {
                label: "Ventana común protegida + relevos escritos",
                badge: "Equidad operativa",
                tone: "indigo",
                metrics: [
                  { label: "Ventana síncrona", value: "15:00–17:00 UTC" },
                  { label: "Madrid / Bogotá / CDMX", value: "16h / 10h / 09h" },
                  { label: "Resto de la jornada", value: "100 % foco asíncrono" },
                  { label: "Notación obligatoria", value: "Siempre con UTC" },
                ],
                summary: "Concentra las llamadas necesarias en dos horas cómodas para todos y aprovecha la diferencia horaria para entregar por relevos.",
              },
            ]}
            takeaway="Al citar cualquier hora por escrito, indica siempre UTC junto a las ciudades principales del equipo o usa enlaces de calendario con conversión automática."
          />

          <MythVsEvidenceCard
            title="Escribir «nos vemos a las 10» sin indicar zona horaria"
            mythLabel="Error frecuente"
            myth="Convocar revisiones en el chat diciendo 'mañana a las 10h revisamos el lanzamiento' asumiendo que todos comparten tu reloj local."
            consequence="Provoca ausencias accidentales, estrés innecesario y confusiones repetidas, especialmente durante los cambios estacionales de horario."
            evidenceLabel="Práctica recomendada"
            evidence="Activar zonas horarias secundarias en el calendario corporativo y escribir siempre el formato explícito: 'Jueves 15:00 UTC (16:00 Madrid / 10:00 Bogotá / 09:00 CDMX)'."
            explanation="Un estándar mínimo de cinco segundos al escribir fechas elimina malentendidos recurrentes en todo el equipo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Traza en una tabla simple las franjas laborales de cada integrante de tu equipo y calcula la ventana exacta de 2 horas donde todos coinciden con comodidad.",
              "Declara esa franja como 'Ventana de Colaboración' en el calendario y mueve fuera de ella las tareas que exigen concentración individual."
            ]}
            solutionText={`Ejemplo real (Europa UTC+1 y América UTC-5 / UTC-6):\n• Ventana protegida: 15:00 a 17:00 UTC.\n• Europa trabaja en foco profundo toda la mañana antes de las 15:00 UTC.\n• América trabaja en foco profundo toda la tarde después de las 17:00 UTC.\nSi el equipo incluye Asia, alternar mensualmente o grabar la sesión con turno de preguntas escritas 24h antes.`}
            solutionExplanation="Proteger una ventana común acotada mejora la calidad de vida de ambos lados del mapa y multiplica las horas sin interrupciones."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-06" accentColor="indigo" objective="Coordinar múltiples zonas horarias con equidad y mínima fricción." />

          {/* CAP 07 */}
          <h2 id="reuniones-uno-a-uno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600 shrink-0" /> 7. Reuniones 1-a-1 de calidad en remoto centradas en carrera y bloqueos
          </h2>
          <p>
            Sin cruces espontáneos camino a la cocina ni conversaciones breves al salir de una sala, la reunión <strong>1-a-1</strong> se convierte en la pieza relacional más valiosa del liderazgo distribuido. Cuando un responsable desperdicia esos treinta minutos pidiendo un repaso de tareas que ya aparecen en el tablero, transforma un espacio de confianza en un interrogatorio y pierde el radar humano que alerta sobre desgaste o frustraciones.
          </p>
          <p>
            Una sesión individual realmente útil reparte el tiempo bajo la regla <strong>10 / 10 / 10</strong>: los primeros diez minutos pertenecen íntegramente a la agenda que trae el colaborador (carga, dudas, fricciones), los diez centrales sirven para contexto de empresa, feedback honesto y desbloqueos que dependen del líder, y los últimos diez miran hacia adelante para cuidar desarrollo profesional y aprendizajes del trimestre. Mantener un documento privado compartido donde ambos anotan puntos durante la semana evita improvisar y dar rodeos.
          </p>

          <EditorialTemplateCard
            title="Agenda viva de reunión 1-a-1 (estructura 10 / 10 / 10)"
            category="Liderazgo humano"
            accentColor="indigo"
            template={`REUNIÓN 1-A-1 — [Nombre colaborador] & [Nombre líder]
FRECUENCIA: Quincenal (30 min) | FECHA: [DD/MM/2026]

BLOQUE 1 (Min 0–10) — TU AGENDA Y PULSO DE LA SEMANA
• ¿Cómo llegas de energía del 1 al 5?
• Temas prioritarios que quieres tratar hoy: [editar antes de la llamada]
• Fricciones o bloqueos que te están robando tiempo:

BLOQUE 2 (Min 10–20) — CONTEXTO, FEEDBACK Y DESBLOQUEOS
• Novedades de empresa o prioridades que conviene aclarar:
• Feedback bidireccional (qué funciona bien / qué ajustar):
• Qué necesito desbloquear yo esta semana para ayudarte:

BLOQUE 3 (Min 20–30) — CRECIMIENTO Y SIGUIENTE PASO
• Habilidad o proyecto que te gustaría asumir este trimestre:
• Compromisos concretos hasta el próximo 1-a-1 (máx. 2 acciones):

PREGUNTAS DE APOYO SI TODO PARECE "BIEN":
1. ¿Qué parte de tu semana te drenó más energía sin aportar valor?
2. ¿Hay alguna decisión mía o del equipo que todavía no tenga sentido claro?
3. ¿Qué te gustaría aprender o liderar en los próximos 90 días?`}
            usageTip="Si surge un imprevisto en tu agenda de líder, reprograma el 1-a-1 dentro de la misma semana en lugar de cancelarlo. El 70 % del tiempo de conversación debe pertenecer a tu colaborador."
          />

          <MythVsEvidenceCard
            title="Cancelar las reuniones 1-a-1 cada vez que se llena la agenda del líder"
            mythLabel="Error frecuente"
            myth="Posponer o anular tres semanas seguidas el 1-a-1 porque surgieron llamadas comerciales o revisiones con dirección."
            consequence="Envía un mensaje silencioso demoledor en remoto: tu desarrollo y tus bloqueos siempre van al final de la lista."
            evidenceLabel="Práctica recomendada"
            evidence="Tratar el 1-a-1 como compromiso inamovible; si una emergencia obliga a moverlo, reubicarlo en otro hueco de esa misma semana y avisar con motivo claro."
            explanation="Sostener esa cadencia detecta desmotivación, sobrecarga y conflictos meses antes de que se traduzcan en una renuncia inesperada."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Crea un documento compartido privado para cada persona que reporta contigo con la estructura 10 / 10 / 10.",
              "Invita a cada integrante a añadir dos temas 24 horas antes de la próxima sesión y elimina cualquier repaso rutinario de estatus."
            ]}
            solutionText={`Checklist rápido tras tu próximo 1-a-1:\n• ¿Habló la otra persona al menos dos tercios de la sesión?\n• ¿Saliste con al menos una acción concreta para quitarle un obstáculo?\n• ¿Quedó registrado un seguimiento de crecimiento para revisar en 15 días?`}
            solutionExplanation="Los 1-a-1 preparados por ambos dejan de ser trámites incómodos y se convierten en el motor principal de retención y claridad."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-07" accentColor="indigo" objective="Sostener reuniones individuales centradas en apoyo, contexto y desarrollo." />

          {/* CAP 08 */}
          <h2 id="facilitacion-inclusiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 8. Facilitación inclusiva en videollamadas híbridas y equipos callados
          </h2>
          <p>
            En videollamadas sin facilitación deliberada suelen dominar las dos voces más extrovertidas o rápidas al hablar, mientras los perfiles analíticos, quienes usan un segundo idioma o las personas conectadas desde casa frente a una sala presencial quedan relegados a espectadores. Ese desequilibrio desperdicia parte del mejor criterio del equipo justamente en las reuniones donde se toman decisiones importantes.
          </p>
          <p>
            Igualar la cancha requiere dos normas concretas. En entornos híbridos rige el principio <strong>«si una persona está en remoto, todos se conectan en igualdad de condiciones»</strong> desde su propio portátil y auriculares, evitando el audio lejano de una sala donde cinco murmuran y dos no oyen nada. En debates creativos o técnicos, abrir con cinco minutos de lectura y escritura silenciosa simultánea antes de abrir micrófonos —y que la persona de mayor jerarquía opine al final— multiplica la diversidad de ideas honestas.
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
                <tr><td className="p-3.5 font-bold">Turno de Palabra</td><td className="p-3.5">&quot;¿Alguien quiere añadir algo?&quot; (silencio incómodo)</td><td className="p-3.5">Ronda breve o invitar por nombre: &quot;Marta, ¿cómo ves riesgo técnico?&quot;</td></tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Dinámica de lectura y escritura silenciosa para reuniones decisivas"
            subtitle="Estructura de 25 minutos para que participen todos los perfiles, no solo quienes interrumpen más rápido."
            duration="25 minutos"
            intensity="Alta participación"
            accentColor="indigo"
            steps={[
              {
                label: "Min 0–5: Lectura silenciosa compartida",
                detail: "Si no hubo pre-lectura el día anterior, todos leen el documento de 1 página en silencio con micrófonos cerrados al arrancar la llamada.",
                cue: "Ahorra monólogos de 20 minutos leyendo diapositivas."
              },
              {
                label: "Min 5–9: Comentarios y objeciones en paralelo",
                detail: "Cada participante anota preguntas, riesgos o ideas directamente en el documento compartido al mismo tiempo.",
                cue: "Los perfiles reflexivos aportan igual que los extrovertidos."
              },
              {
                label: "Min 9–20: Debatir únicamente los puntos con desacuerdo",
                detail: "El facilitador da paso por nombre a las personas con objeciones escritas; quien tiene mayor rango habla al final para no sesgar el grupo.",
                cue: "Evita el efecto ancla del jefe."
              },
              {
                label: "Min 20–25: Cierre escrito con dueño y fecha",
                detail: "Se redactan en vivo las 2 o 3 decisiones cerradas al pie del documento antes de colgar.",
                cue: "Nadie sale con una interpretación distinta."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Seguir decidiendo cambios en el pasillo de la oficina sin avisar al equipo remoto"
            mythLabel="Error frecuente"
            myth="Ajustar la fecha de un lanzamiento durante una charla informal junto a la cafetera entre quienes comparten edificio."
            consequence="Crea ciudadanos de primera y segunda categoría, alimenta el sesgo de cercanía y rompe la confianza de quienes trabajan desde otra ciudad."
            evidenceLabel="Práctica recomendada"
            evidence="Tratar cualquier conversación de pasillo como un borrador informal que debe subirse al canal escrito común para recibir comentarios antes de quedar aprobado."
            explanation="En un equipo híbrido sano, ninguna decisión relevante se cierra en un espacio donde no pueda participar todo el grupo afectado."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Aplica en tu próxima sesión de planificación cuatro minutos de escritura silenciosa simultánea antes de abrir el debate hablado.",
              "Retrasa tu propia opinión como responsable hasta haber escuchado al menos a tres miembros del equipo."
            ]}
            solutionText={`Resultado habitual en la primera prueba:\n• Aparecen el doble de riesgos técnicos y matices útiles en la mitad de tiempo.\n• Personas que raramente interrumpían en voz alta aportan puntos decisivos al escribir en paralelo sin presión de micrófono.`}
            solutionExplanation="Separar el momento de pensar del momento de hablar mejora radicalmente la calidad de las decisiones colectivas."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-08" accentColor="indigo" objective="Facilitar sesiones híbridas o remotas integrando todas las voces del equipo." />

          {/* CAP 09 */}
          <h2 id="feedback-a-distancia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-indigo-600 shrink-0" /> 9. Feedback y reconocimiento visible a distancia sin perder cercanía
          </h2>
          <p>
            En remoto desaparecen las microseñales tranquilizadoras de la oficina —una sonrisa al pasar, un comentario breve tras una buena presentación— y ese vacío suele llenarse con inseguridad silenciosa. Muchos colaboradores pasan semanas preguntándose si su trabajo convence o si alguien está molesto por un mensaje escueto. Por eso conviene hacer más explícito y frecuente el <strong>reconocimiento específico</strong> en canales públicos, destacando qué hizo exactamente la persona y qué impacto produjo en el equipo o en el cliente.
          </p>
          <p>
            Con el feedback correctivo rige la regla opuesta de canal: cualquier conversación delicada se mantiene en directo por voz o vídeo con tono sereno, nunca en un hilo escrito frío donde faltan matices y cada frase suena el doble de dura. Cuando ocurre un fallo operativo serio, conviene acompañarlo de un <strong>post-mortem sin culpa</strong> redactado en la wiki para blindar el proceso técnico en lugar de señalar personas, lo que anima a reportar errores temprano antes de que escalen. En paralelo, para neutralizar el <strong>sesgo de cercanía</strong> en promociones y revisiones salariales, evalúa ascensos sobre carpetas documentadas de impacto medible y nunca por visibilidad física en la oficina.
          </p>

          <DialogueCompareCard
            title="Aviso ansiógeno sin contexto vs. Invitación clara para feedback constructivo"
            context="Un líder quiere revisar junto a un analista cómo mejorar la claridad de los informes enviados a clientes tras un malentendido reciente."
            beforeLabel="Mensaje que dispara ansiedad (7 horas de angustia)"
            beforeText={`10:05 — Chat directo:\n"Hola Diego, ¿tienes un hueco hoy a las 17:00? Tenemos que hablar sobre tu trabajo de esta semana."`}
            afterLabel="Invitación transparente con contexto y propósito"
            afterText={`10:05 — Chat directo:\n"Hola Diego, ¿podemos vernos 15 minutos hoy a las 17:00 UTC por vídeo? Quiero revisar contigo dos puntos del informe de ayer para que los próximos salgan todavía más claros para el cliente. Nada grave, solo alinear criterios entre los dos."`}
            whyItWorks="Explicar el tema exacto y tranquilizar sobre el alcance elimina horas de imaginación catastrófica y permite que la otra persona llegue preparada para conversar de manera constructiva."
            accentColor="indigo"
          />

          <MythVsEvidenceCard
            title="Enviar «Tenemos que hablar luego» sin explicar el tema hasta el final del día"
            mythLabel="Error frecuente"
            myth="Mandar un mensaje críptico por la mañana pidiendo una reunión privada a última hora sin indicar de qué trata."
            consequence="Paraliza la concentración de la persona durante toda la jornada imaginando un despido o una crisis inexistente."
            evidenceLabel="Práctica recomendada"
            evidence="Acompañar siempre cualquier convocatoria 1-a-1 extraordinaria con una línea exacta del motivo y usar vídeo directo para corregir, reservando el reconocimiento específico para el canal público."
            explanation="La claridad preventiva cuida la salud mental del equipo y hace que el feedback se reciba con apertura en vez de a la defensiva."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Reconoce hoy en el canal público del equipo una contribución silenciosa concreta (mejorar documentación, ayudar a un compañero, corregir un fallo discreto) explicando su impacto real.",
              "Revisa si en tu última evaluación de equipo ponderaste entregables escritos por igual para personas remotas y presenciales."
            ]}
            solutionText={`Modelo de reconocimiento específico que refuerza cultura:\n"Quiero destacar el repaso que hizo Elena en la guía de incidencias de pagos esta semana: gracias a esas capturas nuevas, soporte resolvió 6 casos hoy sin escalar al equipo técnico. ¡Gran trabajo!"`}
            solutionExplanation="Hacer visible el 'trabajo pegamento' que sostiene al grupo mantiene la motivación alta a distancia y marca qué comportamientos valora el equipo."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-09" accentColor="indigo" objective="Dar feedback claro usando el canal idóneo y evitando sesgo de presencialidad." />

          {/* CAP 10 */}
          <h2 id="stack-operativo-limpio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 10. Stack operativo limpio para evitar fatiga de diez herramientas solapadas
          </h2>
          <p>
            Muchos equipos distribuidos no sufren escasez de software sino exceso de capas solapadas: conversaciones repartidas entre Slack y WhatsApp, tareas duplicadas entre Trello y Notion, notas sueltas en documentos locales y aprobaciones perdidas en el correo. Buscar un dato sencillo en cinco pestañas distintas consume energía cognitiva cada hora y genera una sensación permanente de desorden aunque todos trabajen duro.
          </p>
          <p>
            Para la mayoría de equipos entre cinco y cincuenta personas basta un <strong>stack mínimo de cuatro piezas</strong> bien delimitadas: un único chat para coordinación rápida, una sola wiki oficial para procesos y decisiones, un único gestor de tareas para responsables y plazos, y una herramienta de vídeo con grabación breve asíncrona. Antes de incorporar cualquier aplicación nueva rige una regla sencilla de higiene: decidir qué herramienta anterior se apaga y migra para no duplicar fuentes.
          </p>

          <ScenarioCompareCard
            title="Ecosistema fragmentado (9 apps) vs. Stack operativo limpio (4 piezas)"
            subtitle="Impacto directo de simplificar herramientas y reglas de almacenamiento en la carga mental semanal."
            accentColor="indigo"
            scenarios={[
              {
                label: "Herramientas solapadas sin mapa",
                badge: "Fatiga digital",
                tone: "rose",
                metrics: [
                  { label: "Apps activas diarias", value: "8 a 10" },
                  { label: "Dónde viven decisiones", value: "Chat, mail y docs" },
                  { label: "Tiempo buscando contexto", value: "3–5 h / semana" },
                  { label: "Canales de chat activos", value: "≥ 30 con duplicados" },
                ],
                summary: "Multiplica notificaciones cruzadas, obliga a repetir preguntas y vuelve lento incorporar a cualquier persona nueva.",
              },
              {
                label: "Mapa cerrado de 4 categorías",
                badge: "Claridad operativa",
                tone: "indigo",
                metrics: [
                  { label: "Apps troncales", value: "4 bien separadas" },
                  { label: "Dónde viven decisiones", value: "Solo Wiki / Ticket" },
                  { label: "Tiempo buscando contexto", value: "≤ 30 min / semana" },
                  { label: "Regla de entrada", value: "1 entra → 1 sale" },
                ],
                summary: "Todos saben en segundos dónde buscar una política, dónde comentar una tarea y cuándo archivar un canal cerrado.",
              },
            ]}
            takeaway="Una regla explícita de 'qué vive dónde' ordena más un equipo remoto que contratar la plataforma más cara del mercado."
          />

          <MythVsEvidenceCard
            title="Crear veinte canales redundantes de chat donde se repite todo tres veces"
            mythLabel="Error frecuente"
            myth="Abrir un canal nuevo para cada microtema (#general-2, #proyectos-urgentes, #avisos-varios) y nunca archivar canales de proyectos ya cerrados."
            consequence="Fragmenta las conversaciones, alimenta el miedo a perderse algo relevante y obliga a revisar decenas de hilos cada mañana."
            evidenceLabel="Práctica recomendada"
            evidence="Mantener una nomenclatura limpia y acotada (#equ-area, #proj-nombre, #social-interes), archivar canales al cerrar cada entrega y publicar un mapa de cuatro líneas con el rol de cada app."
            explanation="La simplicidad arquitectónica libera horas colectivas cada semana y facilita que cualquiera encuentre información sin interrumpir a otros."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Inventaria hoy todas las aplicaciones donde tu equipo deja mensajes, archivos o tareas y señala cuáles cumplen la misma función.",
              "Publica un mapa de cuatro líneas titulado 'Qué vive dónde' y archiva al menos tres canales inactivos o duplicados esta semana."
            ]}
            solutionText={`Ejemplo de mapa 'Qué vive dónde' fijado en el manual:\n1. Chat único: avisos rápidos y coordinación del día (nunca archivo permanente).\n2. Wiki oficial: procesos, políticas y decisiones finales.\n3. Tablero único: estado de proyectos, responsables y fechas.\n4. Vídeo + calendario: sesiones síncronas con agenda y grabaciones cortas.`}
            solutionExplanation="Definir fronteras claras entre herramientas corta de raíz la pregunta diaria de '¿en dónde pusimos aquel archivo?'."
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
            Pocas experiencias enfrían tanto la ilusión de una incorporación como recibir el portátil el lunes a las nueve, abrir una bandeja de correo casi vacía y pasar tres horas sin saber a quién preguntar una duda sencilla. En remoto no existe el compañero de mesa al que mirar de reojo para entender cómo funcionan las cosas; por eso el <strong>onboarding estructurado</strong> deja de ser un extra de recursos humanos y pasa a ser un pilar directo de retención.
          </p>
          <p>
            Un aterrizaje bien diseñado sigue el esquema <strong>1–7–30</strong>: accesos probados antes del primer día junto a un compañero guía (<em>Buddy</em>) asignado para dudas cotidianas; una primera tarea pequeña y real durante la semana inicial para recorrer el flujo completo y recibir feedback cálido; y una revisión bidireccional al día treinta donde el recién llegado mejora el propio manual aprovechando sus ojos frescos.
          </p>

          <InteractiveChecklistCard
            storageKey="liderazgo-remoto-onboarding-30d"
            title="Checklist interactivo de Onboarding Remoto (Días 1, 7 y 30)"
            subtitle="Marca cada paso al incorporar una persona nueva a tu equipo distribuido. El progreso se guarda en tu navegador."
            accentColor="indigo"
            items={[
              {
                id: "pre-accesos",
                label: "Verificar equipo y accesos clave 48 horas antes del inicio",
                detail: "Correo, chat, wiki, tablero de tareas y permisos básicos probados para evitar un día 1 bloqueado.",
                tag: "Previo"
              },
              {
                id: "dia1-bienvenida",
                label: "Celebrar llamada de bienvenida 1-a-1 de 30 minutos",
                detail: "Aclarar expectativas del primer mes, horarios de solapamiento y agenda de la primera semana.",
                tag: "Día 1"
              },
              {
                id: "dia1-buddy",
                label: "Presentar al Buddy asignado para dudas informales",
                detail: "Un par del equipo (no el jefe) disponible para preguntas cotidianas sin vergüenza ni protocolo.",
                tag: "Día 1"
              },
              {
                id: "sem1-cafes",
                label: "Agendar 3 charlas breves de 15 minutos con personas clave",
                detail: "Conocer el contexto de áreas vecinas y poner rostro humano desde la primera semana.",
                tag: "Semana 1"
              },
              {
                id: "sem1-entrega",
                label: "Asignar un primer entregable acotado con éxito rápido",
                detail: "Una tarea real pequeña para recorrer el proceso de revisión y recibir reconocimiento temprano.",
                tag: "Semana 1"
              },
              {
                id: "sem2-wiki",
                label: "Invitar al recién llegado a corregir o ampliar el manual",
                detail: "Quien acaba de entrar detecta siglas raras y pasos obsoletos que los veteranos ya no ven.",
                tag: "Semana 2"
              },
              {
                id: "dia30-revision",
                label: "Mantener revisión bidireccional del día 30",
                detail: "Validar qué funcionó, qué falta aclarar y acordar objetivos claros para el segundo y tercer mes.",
                tag: "Día 30"
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Entregar 60 enlaces sueltos el primer día y decir «avísanos cuando termines»"
            mythLabel="Error frecuente"
            myth="Enviar una lista interminable de documentos desordenados el lunes por la mañana dejando al recién llegado cuatro días leyendo solo."
            consequence="Genera aislamiento inmediato, parálisis por exceso de información y miedo a molestar por dudas que en persona se resolverían en treinta segundos."
            evidenceLabel="Práctica recomendada"
            evidence="Ofrecer una ruta guiada día por día con lecturas priorizadas, tres presentaciones humanas breves, un Buddy claro y una primera entrega pequeña acompañada."
            explanation="Convertir al recién llegado en coautor de la documentación desde la primera semana acelera su integración y mejora el manual para futuros ingresos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Adapta el checklist 1–7–30 a tu área eligiendo hoy quién sería el Buddy ideal y cuál sería la primera tarea acotada ideal para un nuevo fichaje.",
              "Pide a la última persona que entró en tu equipo que te indique dos cosas que le habría encantado saber durante su primera semana."
            ]}
            solutionText={`Ejemplo de primera entrega acotada (Semana 1):\n• En producto/soporte: resolver dos tickets acompañados y actualizar una guía de ayuda.\n• En operaciones/marketing: revisar un flujo activo de correos y proponer tres mejoras concretas.\n• En ingeniería: corregir un fallo menor bien delimitado y completar el ciclo de revisión y despliegue.`}
            solutionExplanation="Conseguir un logro pequeño real antes del primer viernes construye pertenencia y confianza mucho más rápido que leer veinte PDFs."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-11" accentColor="indigo" objective="Estructurar la bienvenida remota asegurando integración técnica y humana." />

          {/* CAP 12 */}
          <h2 id="cohesion-genuina" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600 shrink-0" /> 12. Cohesión humana genuina sin juegos forzados molestos por videollamada
          </h2>
          <p>
            Intentar fabricar espíritu de equipo obligando a adultos agotados a jugar trivialidades incómodas por videollamada un viernes a las seis de la tarde suele conseguir el efecto contrario: resentimiento y fatiga social. Las relaciones profesionales sólidas a distancia no brotan del entretenimiento obligatorio, sino del trato respetuoso en el día a día, la ayuda mutua sin reproches y pequeños espacios opcionales que respetan el temperamento de cada persona.
          </p>
          <p>
            La regla de oro para cualquier iniciativa social remota es la <strong>voluntariedad real dentro del horario laboral</strong>. Los canales opcionales por intereses compartidos, los cafés breves de quince minutos entre personas que aceptan participar y, cuando el presupuesto lo permite, un encuentro presencial anual o semestral centrado en convivencia y estrategia construyen vínculos auténticos sin robar tiempo familiar.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Práctica Social</th>
                  <th className="p-3.5">Regla de diseño</th>
                  <th className="p-3.5">Impacto Real</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Emparejamientos voluntarios 15 min</td><td className="p-3.5">Cada 15 días, solo quien se apunta, en jornada laboral</td><td className="p-3.5">Crea amistad orgánica entre áreas que no suelen hablar</td></tr>
                <tr><td className="p-3.5 font-bold">Canales opcionales (#cocina, #libros, #mascotas)</td><td className="p-3.5">Silenciables y fuera de canales operativos</td><td className="p-3.5">Cercanía cotidiana ligera sin interrumpir trabajo</td></tr>
                <tr><td className="p-3.5 font-bold">Encuentro anual / semestral presencial</td><td className="p-3.5">Si aplica, con aviso con meses y gastos cubiertos</td><td className="p-3.5">Cimenta meses de confianza para colaborar luego a distancia</td></tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Confundir equipo unido con exigir presencia en eventos virtuales fuera de horario"
            mythLabel="Error frecuente"
            myth="Convocar actividades lúdicas 'muy recomendables' por videollamada a las 19:30 después de ocho horas frente al monitor."
            consequence="Roba horas de descanso y cuidado familiar, penalizando especialmente a quienes tienen hijos o compromisos personales."
            evidenceLabel="Práctica recomendada"
            evidence="Mantener toda iniciativa social 100 % opcional, breve y dentro del horario pactado, apoyada en un clima diario de respeto y apoyo genuino."
            explanation="La gente valora trabajar con buenos compañeros durante su turno y cerrar el portátil con tranquilidad al terminar la jornada."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Si percibes frialdad en las llamadas semanales, abre los primeros tres minutos con una pregunta ligera opcional antes de entrar en la agenda.",
              "Revisa que ninguna actividad social de tu equipo esté fijada fuera del horario laboral ni genere presión implícita de asistencia."
            ]}
            solutionText={`Ejemplos de preguntas ligeras de 3 minutos sin incomodar:\n• "¿Qué libro, serie o receta descubriste últimamente que recomiendes?"\n• "¿Cuál fue un pequeño detalle agradable de tu semana fuera del trabajo?"\nQuien prefiera escuchar en silencio puede hacerlo con total naturalidad.`}
            solutionExplanation="Los gestos humanos pequeños y sostenidos en el tiempo construyen mucha más cercanía real que eventos forzados de hora y media."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-12" accentColor="indigo" objective="Construir cercanía voluntaria genuina respetando vida personal." />

          {/* CAP 13 */}
          <h2 id="prevencion-burnout-remoto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 13. Prevenir burnout remoto: señales silenciosas y derecho real a desconexión
          </h2>
          <p>
            En una oficina física resulta fácil advertir que alguien lleva tres días quedándose hasta tarde con gesto agotado. En un equipo remoto el desgaste avanza en silencio detrás de una foto de perfil sonriente hasta que estalla en una baja médica o una renuncia imprevista. Cuando desaparece el trayecto físico de salida, muchos profesionales alargan jornadas por culpa silenciosa intentando demostrar compromiso desde casa.
          </p>
          <p>
            Prevenir el agotamiento exige vigilancia amable de patrones objetivos —reuniones excesivas, actividad nocturna reiterada, ausencia prolongada de vacaciones o caída brusca en la participación— combinada con el ejemplo irreprochable del liderazgo. Un responsable que desconecta de verdad en sus días libres, deja cobertura asignada, cierra el portátil a su hora y programa sus envíos legitima al resto del equipo para proteger su recuperación. También ayuda explicitar que tomar días de descanso real implica dejar el ordenador apagado en casa en lugar de llevarlo en la maleta «por si surge algo urgente».
          </p>

          <InteractiveChecklistCard
            storageKey="liderazgo-remoto-auditoria-burnout"
            title="Auditoría preventiva de salud operativa y desconexión"
            subtitle="Revisa mensualmente estos seis indicadores de protección frente al burnout silencioso en tu equipo."
            accentColor="indigo"
            items={[
              {
                id: "carga-reuniones",
                label: "Carga de reuniones recurrentes ≤ 12–15 horas semanales por perfil",
                detail: "Si las llamadas superan la mitad de la semana, el trabajo real acaba desplazándose a las noches.",
                tag: "Carga"
              },
              {
                id: "actividad-nocturna",
                label: "Detectar y conversar ante envíos frecuentes fuera de horario",
                detail: "Si alguien sube cambios o correos pasada la medianoche dos semanas seguidas, revisar alcance en 1-a-1.",
                tag: "Señal"
              },
              {
                id: "vacaciones-reales",
                label: "Ningún integrante lleva ≥ 6 meses sin tomar días libres reales",
                detail: "Animar proactivamente a planificar descansos antes de picos de entregas con cobertura definida.",
                tag: "Descanso"
              },
              {
                id: "ejemplo-lider",
                label: "El liderazgo usa envío programado y desconecta en vacaciones",
                detail: "El equipo imita siempre los horarios visibles de su responsable, nunca las diapositivas de bienestar.",
                tag: "Liderazgo"
              },
              {
                id: "camara-opcional",
                label: "Cámara opcional en sesiones informativas largas o días de fatiga",
                detail: "Reduce el agotamiento visual acumulado por verse en pantalla durante horas.",
                tag: "Bienestar"
              },
              {
                id: "pulso-tono",
                label: "Observar cambios bruscos de tono o retraimiento en revisiones",
                detail: "Cinismo repentino o respuestas excesivamente secas suelen ser avisos tempranos de saturación.",
                tag: "Señal"
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Predicar bienestar verbalmente mientras el líder responde en vacaciones"
            mythLabel="Error frecuente"
            myth="Repetir en reuniones generales que el descanso es sagrado mientras el responsable reenvía tareas a las 23:00 y contesta chats desde la playa."
            consequence="Destruye la credibilidad del discurso y establece la norma oculta de que ascender exige estar disponible todo el año."
            evidenceLabel="Práctica recomendada"
            evidence="Designar un sustituto temporal claro antes de salir de vacaciones, apagar notificaciones laborales durante esos días y usar envíos programados en la rutina semanal."
            explanation="Cuando quien dirige respeta visiblemente su propio descanso, otorga permiso real a todo el equipo para recargar energía sin culpa."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Comprueba hoy cuándo tomó sus últimos días libres cada miembro de tu equipo y cuántas horas de reuniones recurrentes tiene bloqueadas cada semana.",
              "Elimina o pasa a formato escrito al menos una reunión recurrente que ya no aporte decisiones reales."
            ]}
            solutionText={`Acción inmediata de alto impacto:\n• Podar una llamada semanal de 60 minutos en un equipo de 6 personas devuelve 24 horas al mes de tiempo sereno.\n• Revisar el calendario de descansos al inicio de cada trimestre evita acumular agotamiento hasta fin de año.`}
            solutionExplanation="Los equipos descansados cometen menos errores críticos, sostienen mejor el trato humano y rotan mucho menos."
          />
          <ChapterCompleteButton guideSlug="liderazgo-remoto" chapterId="lid-13" accentColor="indigo" objective="Detectar desgaste silencioso temprano modelando desconexión desde el liderazgo." />

          {/* CAP 14 */}
          <h2 id="contratacion-remota" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-indigo-600 shrink-0" /> 14. Contratación y evaluación en remoto midiendo escritura y autonomía
          </h2>
          <p>
            Improvisar carisma durante treinta minutos de entrevista oral dice poco sobre quién sabe estructurar un documento claro, desbloquearse con criterio propio y cumplir acuerdos a distancia sin empujones constantes. En un equipo distribuido la escritura es el equivalente directo del tono de voz y la presencia en sala: un mal comunicador escrito multiplica fricciones para todo el grupo cada día.
          </p>
          <p>
            Adaptar la selección al trabajo remoto exige evaluar muestras realistas de autonomía y claridad escrita respetando siempre el tiempo de la persona candidata. Una pregunta asíncrona breve antes de la entrevista final y un ejercicio práctico corto (≤ 90 minutos) —o remunerado si requiere mayor dedicación— filtran con mucha mayor precisión que cinco rondas repetitivas de charla improvisada.
          </p>

          <ProtocolCard
            title="Rúbrica práctica para seleccionar talento autónomo en remoto"
            subtitle="Cuatro señales verificables antes de extender una oferta en equipos distribuidos."
            duration="Proceso completo"
            intensity="Criterio objetivo"
            accentColor="indigo"
            steps={[
              {
                label: "Evaluar claridad y amabilidad escrita",
                detail: "Incorporar una respuesta breve por escrito (≤ 250 palabras) explicando un problema complejo o una decisión técnica a un perfil no especialista.",
                cue: "Busca síntesis ordenada, empatía y ausencia de rodeos."
              },
              {
                label: "Medir proactividad con contexto",
                detail: "Plantear un escenario ambiguo y observar si el candidato investiga opciones y formula preguntas precisas en lugar de paralizarse esperando instrucciones.",
                cue: "La autonomía sana pregunta con hipótesis previas."
              },
              {
                label: "Diseñar una prueba breve (≤ 90 min) o remunerada",
                detail: "Evaluar criterio sobre un caso realista acotado y entregar feedback concreto tras la revisión, evitando encargar trabajo gratuito encubierto.",
                cue: "El respeto en selección atrae talento con alto estándar."
              },
              {
                label: "Revisar fiabilidad en micro-acuerdos del proceso",
                detail: "Observar puntualidad en husos horarios, lectura previa del material enviado y claridad al confirmar disponibilidad.",
                cue: "Cómo gestiona el proceso anticipa cómo coordinará a diario."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Pedir pruebas prácticas gratuitas de quince horas disfrazadas de selección"
            mythLabel="Error frecuente"
            myth="Solicitar a candidatos que diseñen estrategias completas o desarrollen módulos enteros de la empresa sin compensación ni límite razonable de tiempo."
            consequence="Expulsa a los profesionales experimentados con otras opciones y deteriora rápidamente la reputación empleadora."
            evidenceLabel="Práctica recomendada"
            evidence="Limitar cualquier ejercicio práctico a ≤ 90 minutos acotados, remunerar los proyectos de prueba más extensos o sustituirlos por una sesión en vivo comentando trabajo previo del candidato."
            explanation="Un proceso transparente, acotado y respetuoso demuestra desde el primer contacto cómo funciona realmente la cultura del equipo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Diseña una pregunta escrita breve (máximo 200 palabras) para tu próximo proceso de selección donde el candidato deba explicar una decisión difícil o un problema a un cliente.",
              "Define de antemano tres criterios objetivos de rúbrica para evaluar todas las respuestas con la misma vara."
            ]}
            solutionText={`Ejemplo de criterios objetivos (escala 1 a 3):\n1. Estructura: ¿se entiende la conclusión principal en los primeros 15 segundos?\n2. Criterio: ¿explica qué descartó y por qué?\n3. Tono: ¿comunica con respeto, claridad y sin responsabilizar a terceros?`}
            solutionExplanation="Contratar personas que escriben con claridad y criterio reduce drásticamente el volumen de reuniones necesarias durante los años siguientes."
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
            Transformar un equipo remoto saturado de llamadas en una operación tranquila y predecible no exige contratar consultoras ni redactar reglamentos interminables. La transición funciona mucho mejor desplegando un único cambio concreto cada semana durante treinta días, probándolo en el trabajo real y ajustando lo que roce en una breve retrospectiva al final del mes.
          </p>
          <p>
            Empieza con un documento vivo de dos páginas co-editado junto al equipo: tabla de SLAs por canal, ventana común de solapamiento, regla de agenda previa para reuniones y compromiso de 1-a-1 quincenales. Cada viernes del primer mes dedica quince minutos a preguntar qué regla alivió realmente la agenda y cuál generó fricción innecesaria para simplificarla sobre la marcha. Cuando los acuerdos nacen de una conversación compartida y alivian molestias visibles desde la primera semana, todo el grupo los defiende y los mantiene actualizados sin imposiciones.
          </p>

          <ProtocolCard
            title="Plan de transición a equipo asíncrono en 4 semanas"
            subtitle="Un ajuste operativo cada semana para reducir ruido sin desordenar entregas en curso."
            duration="30 días"
            intensity="Despliegue gradual"
            accentColor="indigo"
            steps={[
              {
                label: "Semana 1: Acuerdos de canales, SLAs y ventana horaria",
                detail: "Publicar la tabla de latencias por canal, definir las 2 horas comunes de solapamiento y activar el envío programado fuera de jornada.",
                cue: "Alivio inmediato en notificaciones desde el día 3."
              },
              {
                label: "Semana 2: Poda de reuniones y actualizaciones escritas",
                detail: "Trasladar los reportes diarios o semanales de estatus a un hilo escrito breve y exigir agenda o pre-lectura en cualquier llamada.",
                cue: "Devuelve 3 a 5 horas semanales de foco por persona."
              },
              {
                label: "Semana 3: Cimientos Handbook-First",
                detail: "Documentar los 5 procesos más preguntados en una wiki única con responsable y fecha de revisión visible.",
                cue: "Empieza a responder dudas habituales pegando enlaces."
              },
              {
                label: "Semana 4: 1-a-1 blindados y revisión de carga",
                detail: "Instalar la agenda 10 / 10 / 10, revisar señales de burnout y celebrar una retrospectiva de 30 minutos para pulir la versión 1.0 del manual.",
                cue: "Ajusta lo que sobre y consolida lo que funcionó."
              }
            ]}
          />

          <EditorialTemplateCard
            title="Resumen semanal asíncrono de equipo (Lunes y Viernes)"
            category="Cadencia semanal"
            accentColor="indigo"
            template={`HILO SEMANAL DE EQUIPO — SEMANA DEL [Fecha]

LUNES (Prioridades, máximo 3 líneas por persona antes de las 12:00 UTC)
• Foco principal de la semana: [entregable verificable]
• Dependencia o ayuda que necesito: [mencionar persona o 'Ninguna']
• Disponibilidad especial / ausencias: [si aplica]

VIERNES (Cierre visible, máximo 3 líneas antes de salir)
• Qué quedó entregado y enlace de referencia:
• Aprendizaje o mejora documentada en la wiki:
• Reconocimiento rápido a un compañero esta semana:`}
            usageTip="Fija este formato como recordatorio automático en el canal principal. Leerlo completo toma tres minutos y elimina dos horas de reuniones de estatus al mes."
          />

          <MythVsEvidenceCard
            title="Redactar un manual perfecto de 80 páginas en secreto sin contar con el equipo"
            mythLabel="Error frecuente"
            myth="Encerrarse un mes a escribir cuarenta normas nuevas y publicarlas un lunes como reglamento cerrado sin recoger el punto de vista de quienes hacen el trabajo."
            consequence="Se percibe como burocracia rígida desconectada de la realidad diaria y el equipo termina ignorándolo a la segunda semana."
            evidenceLabel="Práctica recomendada"
            evidence="Arrancar con un acuerdo vivo de dos páginas co-editado en abierto, probarlo durante treinta días y ajustar cada regla según la experiencia real del grupo."
            explanation="Las personas cumplen con convicción los acuerdos que ayudaron a diseñar y que resuelven molestias reales de su día a día."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Redacta hoy la versión 0.1 de una sola página con los acuerdos mínimos de comunicación de tu equipo.",
              "Compártela para comentarios asíncronos durante 48 horas y confirma los tres primeros ajustes que pondréis en práctica el lunes."
            ]}
            solutionText={`Contenido mínimo de tu versión 0.1 (cabe en 1 página):\n1. Mapa de 4 herramientas ('qué vive dónde').\n2. Tabla de SLAs por canal y derecho a desconexión.\n3. Ventana común de solapamiento horario.\n4. Regla de agenda previa para toda reunión y cadencia de 1-a-1.`}
            solutionExplanation="Una sola página acordada en común elimina de golpe la mitad de las fricciones cotidianas del trabajo distribuido."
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
            Seis hojas de trabajo listas para copiar directamente en la wiki, el calendario o los documentos compartidos de tu equipo: solapamiento horario, acuerdos de canales, filtro de llamadas, onboarding 1–7–30, agenda 1-a-1 y revisión de carga saludable.
          </p>

          <EditorialTemplateCard
            title="1. Hoja de solapamiento horario justo y rotación entre regiones"
            category="Nivel: Principiante • Husos horarios"
            accentColor="indigo"
            template={`ACUERDO DE ZONAS HORARIAS DEL EQUIPO — [Nombre del equipo]

1. MAPA DE FRANJAS LOCALES (horario habitual)
• Región A (ej. Madrid, UTC+1): 09:00–18:00 local → 08:00–17:00 UTC
• Región B (ej. Bogotá, UTC-5): 09:00–18:00 local → 14:00–23:00 UTC
• Región C (ej. CDMX, UTC-6): 09:00–18:00 local → 15:00–00:00 UTC

2. VENTANA COMÚN PROTEGIDA PARA LLAMADAS
• Franja acordada: 15:00 a 17:00 UTC (máximo 2 horas diarias).
• Fuera de esa ventana: prohibido fijar reuniones recurrentes obligatorias.

3. REGLA PARA EQUIPOS EN 3 CONTINENTES (sin solapamiento cómodo)
• Rotar el horario incómodo cada mes O celebrar dos sesiones breves con grabación y notas compartidas.
• Toda cita escrita incluye siempre UTC + ciudades principales del equipo.`}
            usageTip="Revisa esta hoja en marzo y octubre cuando cambian los horarios de verano en Europa o Norteamérica para evitar desajustes de una hora."
          />

          <EditorialTemplateCard
            title="2. Carta oficial de Acuerdos de Canales y SLAs internos"
            category="Nivel: Principiante • Acuerdos de equipo"
            accentColor="indigo"
            template={`ACUERDOS DE COMUNICACIÓN Y TIEMPOS DE RESPUESTA (SLA)

1. EMERGENCIAS REALES (sistema caído / bloqueo crítico de cliente)
• Canal: Llamada telefónica o alerta de guardia.
• Respuesta esperada: ≤ 15 minutos (solo persona de guardia).

2. CHAT DE EQUIPO (coordinación ágil del día)
• Canal: [Slack / Teams].
• Respuesta esperada: ≤ 4 horas hábiles (permite bloques de foco de 90 min).

3. PROPUESTAS, REVISIONES Y DECISIONES (RFC / Tickets)
• Canal: [Wiki SSOT / Gestor de tareas].
• Respuesta esperada: 24 a 48 horas hábiles.
• Todo acuerdo cerrado en llamada se registra en ≤ 15 minutos.

4. DERECHO REAL A DESCONEXIÓN
• Cero obligación de leer ni responder fuera de la jornada local pactada.
• Regla obligatoria: usar envío programado si escribes fuera del horario del destinatario.`}
            usageTip="Fija este acuerdo en el encabezado del canal general y revísalo durante el onboarding de cada nueva persona."
          />

          <EditorialTemplateCard
            title="3. Filtro previo de decisión: Llamada síncrona vs. Hilo asíncrono"
            category="Nivel: Intermedio • Higiene de reuniones"
            accentColor="indigo"
            template={`FILTRO ANTES DE ENVIAR UNA INVITACIÓN DE CALENDARIO

Responde SÍ o NO antes de convocar una videollamada:
1. ¿Se trata de un incidente crítico en curso que detiene la operación?
2. ¿Es una conversación delicada de feedback, conflicto o apoyo humano (1-a-1)?
3. ¿Llevamos ya ≥ 2 rondas escritas sin lograr consenso claro?
4. ¿Necesitamos divergencia creativa temprana con decisiones en vivo?

RESULTADO:
• Si respondiste NO a las cuatro → Resuélvelo en ASÍNCRONO (RFC de 1 página, hilo completo con fecha límite o vídeo corto de 3 minutos).
• Si respondiste SÍ a alguna → Convoca LLAMADA SÍNCRONA con: objetivo en 1 frase, pre-lectura enviada 24h antes, duración de 25 o 50 minutos y notas finales en la wiki.`}
            usageTip="Comparte este filtro como norma amable del equipo: cualquiera tiene permiso explícito para preguntar '¿podemos resolver esto en un hilo escrito?' al recibir una invitación sin agenda."
          />

          <EditorialTemplateCard
            title="4. Guion operativo de Onboarding Remoto 1–7–30 días"
            category="Nivel: Intermedio • Incorporaciones"
            accentColor="indigo"
            template={`PLAN DE BIENVENIDA REMOTA — [Nombre del nuevo integrante]
FECHA INICIO: [DD/MM/2026] | LÍDER: [Nombre] | BUDDY: [Nombre]

ANTES DEL DÍA 1 (Responsable: Operaciones / Líder)
• Portátil entregado y probado; cuentas de correo, chat, wiki y tablero activas.

DÍA 1 (Bienvenida humana y claridad)
• 09:30 local: Llamada 1-a-1 de bienvenida (30 min) — objetivos del primer mes.
• 11:00 local: Café con Buddy (30 min) — recorrido informal por herramientas y canales.
• Tarde: Lectura guiada de las 3 páginas esenciales del manual (sin saturación).

SEMANA 1 (Integración y primer logro)
• 3 charlas breves de 15 min con compañeros clave de áreas relacionadas.
• Primera tarea acotada real asignada con acompañamiento del Buddy.
• Viernes: Nota rápida compartiendo 2 sugerencias para mejorar el manual.

DÍA 30 (Cierre de aterrizaje)
• Revisión bidireccional 1-a-1: qué funcionó bien, dudas pendientes y metas del trimestre.`}
            usageTip="Duplica esta plantilla una semana antes de cada incorporación y dale permisos de edición al recién llegado para que marque sus avances y añada notas."
          />

          <EditorialTemplateCard
            title="5. Ficha editable de reunión 1-a-1 centrada en desarrollo"
            category="Nivel: Intermedio • Liderazgo humano"
            accentColor="indigo"
            template={`SEGUIMIENTO 1-A-1 — [Colaborador] & [Líder] | [Fecha]

1. TEMAS DEL COLABORADOR (Min 0–10 — prioridad absoluta)
• Estado de energía y carga esta semana (1 al 5):
• Logro del que te sientes orgulloso recientemente:
• Fricción, duda o bloqueo que quieres destrabar hoy:

2. APOYO Y CONTEXTO DEL LÍDER (Min 10–20)
• Información de contexto o prioridades de empresa relevantes:
• Feedback específico (qué repetir / qué ajustar):
• Qué obstáculo me llevo para resolver esta semana:

3. CARRERA Y PRÓXIMOS 90 DÍAS (Min 20–30)
• Habilidad o responsabilidad que quieres entrenar:
• 1–2 acuerdos concretos con fecha para revisar en la próxima sesión:

Recordatorio del líder: escuchar ≥ 70 % del tiempo y dejar el repaso de tareas para el tablero.`}
            usageTip="Conserva todas las sesiones en un único documento cronológico (la fecha más reciente arriba) para tener visibilidad clara de la evolución del trimestre."
          />

          <EditorialTemplateCard
            title="6. Hoja mensual de auditoría de carga y prevención de burnout"
            category="Nivel: Intermedio-Avanzado • Salud operativa"
            accentColor="indigo"
            template={`REVISIÓN MENSUAL DE SALUD DEL EQUIPO — [Mes / Año]

INDICADORES DE ALERTA TEMPRANA (marcar si aparece señal)
• Reuniones recurrentes promedio por persona: [___ h/semana] (umbral sano: ≤ 14 h)
• Mensajes o entregas enviadas fuera de jornada este mes: [___ casos] (umbral sano: ≤ 2)
• Integrantes con ≥ 6 meses sin días libres reales: [Nombres o 'Ninguno']
• Cambios de prioridad a mitad de ciclo este mes: [___ veces] (umbral sano: ≤ 1)

ACCIONES CORRECTIVAS INMEDIATAS SI SALTA ≥ 1 ALERTA
1. Podar o convertir en hilo escrito las 2 reuniones con menor valor decisorio.
2. Revisar carga individual en 1-a-1 y pactar qué tarea sale del alcance actual.
3. Acordar fechas concretas de descanso con cobertura explícita antes del próximo pico.`}
            usageTip="Dedica 15 minutos el último viernes de cada mes a completar esta hoja; detectar tendencias a tiempo cuesta una fracción de lo que cuesta reemplazar talento quemado."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> Glosario de Liderazgo Remoto (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="indigo" />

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
