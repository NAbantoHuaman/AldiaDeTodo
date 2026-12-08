import Link from 'next/link';
import Image from 'next/image';
import {
  Clock, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Target, Activity, Compass, Brain
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Gestión de Tiempo y Deep Work desde Cero: Enfoque, Time-Blocking y Energía (2026)",
  description: "Guía práctica de gestión del tiempo y trabajo profundo en 15 capítulos: Kairós vs Cronos, Deep Work, residuo de atención, captura GTD ligera, método PARA, priorización Pareto/Eisenhower, Time-Blocking con colchones, cronotipos, lotes de correo, delegación, cierre laboral y 6 plantillas.",
  openGraph: {
    title: "Gestión de Tiempo y Deep Work desde Cero: Enfoque, Time-Blocking y Energía (2026)",
    description: "Recupera horas de concentración real protegiendo bloques profundos, organizando archivos y cerrando tu jornada sin agotamiento.",
    url: "https://aldiadetodo.com/guias/gestion-tiempo-avanzada",
    type: "article",
    images: [{ url: '/images/guias/tiempo.png' }]
  },
  alternates: { canonical: '/guias/gestion-tiempo-avanzada' },
};

const chapters = [
  { id: "01", label: "Tiempo de reloj (Cronos) frente a tiempo de valor (Kairós)", href: "#cronos-vs-kairos" },
  { id: "02", label: "Trabajo profundo (Deep Work) y modalidades realistas según tu empleo", href: "#deep-work-modalidades" },
  { id: "03", label: "Neurobiología de la atención y el costo invisible del residuo atencional", href: "#residuo-atencion" },
  { id: "04", label: "Captura externa fuera de la cabeza (GTD ligero sin complejidad)", href: "#captura-gtd-ligera" },
  { id: "05", label: "Método PARA para organizar proyectos y archivos en cuatro carpetas", href: "#metodo-para" },
  { id: "06", label: "Priorización práctica: principio de Pareto y matriz de decisiones reales", href: "#priorizacion-real" },
  { id: "07", label: "Time-Blocking iterativo: bloques con colchones para imprevistos", href: "#time-blocking-iterativo" },
  { id: "08", label: "Cronotipos y gestión de energía más allá de madrugar sin sentido", href: "#energia-y-cronotipos" },
  { id: "09", label: "Procesar correo y mensajería por lotes en ventanas acotadas", href: "#lotes-comunicacion" },
  { id: "10", label: "Auditoría de reuniones: cancelar citas sin agenda ni decisión clara", href: "#auditoria-reuniones" },
  { id: "11", label: "Desatascar procrastinación y perfeccionismo con bloques acotados", href: "#vencer-procrastinacion" },
  { id: "12", label: "Delegación clara y automatización sensata de tareas repetitivas", href: "#delegacion-automatizacion" },
  { id: "13", label: "Ritual de cierre de jornada para apagar la mente al terminar", href: "#ritual-cierre" },
  { id: "14", label: "Ocio activo y descanso restaurador como base del rendimiento", href: "#ocio-activo-descanso" },
  { id: "15", label: "Semana modelo sostenible con revisión rápida de viernes en 15 minutos", href: "#semana-modelo-sostenible" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Atención, Captura y Orden",
    subtitle: "Tiempo de calidad, Deep Work, residuo atencional, captura externa y método PARA",
    chapters: [
      { id: "tie-01", num: "01", label: "Cronos vs Kairós", href: "#cronos-vs-kairos" },
      { id: "tie-02", num: "02", label: "Modalidades Deep Work", href: "#deep-work-modalidades" },
      { id: "tie-03", num: "03", label: "Residuo atencional", href: "#residuo-atencion" },
      { id: "tie-04", num: "04", label: "Captura GTD ligera", href: "#captura-gtd-ligera" },
      { id: "tie-05", num: "05", label: "Método PARA", href: "#metodo-para" },
    ],
  },
  {
    levelNumber: 2,
    title: "Agenda Real, Energía y Lotes",
    subtitle: "Pareto aplicado, Time-Blocking con margen, cronotipos, lotes y reuniones",
    chapters: [
      { id: "tie-06", num: "06", label: "Priorización real", href: "#priorizacion-real" },
      { id: "tie-07", num: "07", label: "Time-Blocking flexible", href: "#time-blocking-iterativo" },
      { id: "tie-08", num: "08", label: "Energía y cronotipos", href: "#energia-y-cronotipos" },
      { id: "tie-09", num: "09", label: "Lotes de mensajería", href: "#lotes-comunicacion" },
      { id: "tie-10", num: "10", label: "Filtrar reuniones", href: "#auditoria-reuniones" },
    ],
  },
  {
    levelNumber: 3,
    title: "Ejecución, Delegación y Cierre",
    subtitle: "Salir de bloqueos, delegar con contexto, cierre mental y descanso de calidad",
    chapters: [
      { id: "tie-11", num: "11", label: "Vencer parálisis", href: "#vencer-procrastinacion" },
      { id: "tie-12", num: "12", label: "Delegar y automatizar", href: "#delegacion-automatizacion" },
      { id: "tie-13", num: "13", label: "Ritual de cierre", href: "#ritual-cierre" },
      { id: "tie-14", num: "14", label: "Ocio activo real", href: "#ocio-activo-descanso" },
    ],
  },
  {
    levelNumber: 4,
    title: "Semana Sostenible",
    subtitle: "Sistema semanal completo con espacio real para imprevistos y vida personal",
    chapters: [
      { id: "tie-15", num: "15", label: "Semana modelo", href: "#semana-modelo-sostenible" },
    ],
  },
];

const glossaryTerms = [
  { term: "Deep Work (Trabajo Profundo)", definition: "Actividad profesional realizada en estado de concentración sin distracciones que empuja tus capacidades cognitivas y crea valor difícil de replicar.", example: "Escribir arquitectura, analizar datos o redactar estrategia" },
  { term: "Trabajo Superficial (Shallow Work)", definition: "Tareas logísticas de baja exigencia cognitiva fáciles de ejecutar distraído y fáciles de imitar o automatizar.", example: "Responder confirmaciones rutinarias o formatear celdas" },
  { term: "Residuo de Atención", definition: "Fragmento mental que permanece enganchado a una tarea A cuando saltas bruscamente a B o miras un mensaje de chat.", example: "Tardar 15 min en recuperar foco tras ver un aviso" },
  { term: "Time-Blocking", definition: "Asignar ventanas explícitas del calendario a bloques de trabajo concretos antes de empezar la jornada en vez de trabajar reactivamente.", example: "09:00–10:30 bloque cerrado de informe anual" },
  { term: "Colchón de Imprevistos (Buffer)", definition: "Margen libre reservado en la agenda diaria para absorber retrasos, llamadas urgentes o errores sin derrumbar todo el día.", example: "Dejar libre 12:00–12:30 y 16:30–17:00" },
  { term: "Captura GTD", definition: "Hábito de sacar inmediatamente de la memoria cualquier idea o pendiente hacia una bandeja confiable externa para liberar la mente.", example: "Anotar al vuelo en libreta o app única y vaciar el viernes" },
  { term: "Próxima Acción Física", definition: "Definir exactamente el primer movimiento visible de una tarea ambigua en vez de escribir títulos vagos.", example: "'Llamar a asesor para pedir modelo 303' vs 'Impuestos'" },
  { term: "Método PARA", definition: "Sistema de Tiago Forte para organizar archivos y notas por uso práctico: Proyectos, Áreas, Recursos y Archivo.", example: "Cuatro carpetas idénticas en Drive, PC y notas" },
  { term: "Procesamiento por Lotes (Batching)", definition: "Agrupar tareas pequeñas homogéneas en una sola franja cerrada en lugar de atenderlas goteando todo el día.", example: "Revisar bandeja a las 11:30 y a las 17:00" },
  { term: "Principio de Pareto (80/20)", definition: "Observación empírica de que una minoría de actividades clave (~20 %) suele generar la mayor parte del impacto (~80 %).", example: "Detectar las 2 entregas que realmente mueven objetivos" },
  { term: "Cronotipo", definition: "Perfil circadiano individual que determina en qué horas rinde mejor tu alerta cognitiva y cuándo llega el valle de somnolencia.", example: "Matutino, intermedio o vespertino" },
  { term: "Efecto Zeigarnik", definition: "Tendencia cerebral a mantener activos en segundo plano pensamientos intrusivos sobre tareas iniciadas y no cerradas.", example: "Se calma escribiendo plan exacto al acabar el día" },
  { term: "Ritual de Cierre (Shutdown)", definition: "Secuencia breve de 5 minutos al terminar la jornada para anotar pendientes de mañana y desconectar mentalmente.", example: "Escribir plan de mañana y decir 'cierre completado'" },
  { term: "Ocio Activo", definition: "Descanso deliberado que recarga atención con actividades satisfactorias (paseo, lectura, música, deporte) frente al scroll pasivo.", example: "Caminar sin auriculares vs 2 horas de feed infinito" },
  { term: "Ley de Parkinson", definition: "Principio que señala cómo una tarea se expande hasta ocupar todo el tiempo disponible asignado si no acotas duración.", example: "Dar 90 min a un borrador en vez de 'toda la tarde'" },
  { term: "Falacia de la Planificación", definition: "Sesgo optimista persistente por el cual subestimamos cuánto tardará una tarea compleja e ignoramos contratiempos.", example: "Multiplicar ×1,5 estimaciones iniciales optimistas" },
  { term: "Delegación por Resultado", definition: "Encargar una tarea explicando claramente contexto, objetivo final, restricciones y fecha de revisión en vez de dictar cada clic.", example: "Evita cuellos de botella en quien delega" },
  { term: "Bandeja Cero Funcional", definition: "Mantener el correo procesado (archivado, delegado o agendado en lista real) sin usarlo como lista caótica de tareas pendientes.", example: "No dejar mensajes leídos durante semanas en entrada" },
];

const faqs = [
  { q: "¿Puedo aplicar Time-Blocking si trabajo en atención al cliente o tengo muchas emergencias diarias?", a: "Sí, adaptando la proporción. En puestos muy reactivos basta proteger 60 minutos tempranos antes de abrir canales o reservar el 40 % del día en bloques y dejar el 60 % como franja abierta oficial para incidencias en vivo." },
  { q: "¿Cuántas horas de trabajo profundo real soporta una persona al día?", a: "La investigación sobre rendimiento cognitivo muestra que incluso profesionales muy entrenados rara vez sostienen más de 3 a 4 horas diarias de trabajo mental verdaderamente profundo y exigente. Intentar forzar 8 horas seguidas suele generar errores y agotamiento." },
  { q: "¿Cuál es la diferencia práctica entre GTD y PARA?", a: "No compiten, se complementan: GTD gestiona qué acciones pendientes debes hacer en el tiempo (flujo de tareas), mientras PARA organiza dónde guardas la información, documentos y apuntes por proyectos y áreas de responsabilidad." },
  { q: "¿De verdad sirve multiplicar por 1,5 mis estimaciones de tiempo?", a: "Sí. Por la falacia de planificación solemos calcular en el escenario ideal donde nadie interrumpe ni hay bugs o llamadas extras. Añadir un factor de margen de 1,3×–1,5× vuelve realista la agenda y baja muchísimo la ansiedad." },
  { q: "¿Cómo dejo de revisar el móvil mientras trabajo si mi trabajo depende de estar conectado?", a: "Usa modos de concentración por lista blanca donde únicamente puedan sonar llamadas urgentes de 2–3 personas clave, manteniendo silenciados grupos, redes y notificaciones promocionales." },
  { q: "¿Qué hago cuando me destruyen el horario bloqueado a las 10:00 por una reunión inesperada?", a: "En Time-Blocking iterativo nunca borras un bloque y te rindes: simplemente lo arrastras a otro hueco o a la tarde en 10 segundos. El plan es una guía viva, no un contrato rígido." },
  { q: "¿Por qué descansar tirado en el sofá mirando redes sociales a veces cansa más?", a: "Porque el scroll rápido sigue bombardeando atención visual y comparación social sin dejar descansar los circuitos ejecutivos. Caminar, conversar en persona, ducharte o leer calma mucho mejor." },
  { q: "¿Qué herramienta digital necesito para aplicar todo este sistema?", a: "Ninguna sofisticada: tu calendario normal + un gestor sencillo de notas/carpetas en cuatro bloques PARA + libreta o nota rápida de captura." },
];

export default function GestionTiempoAvanzadaGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Gestión de Tiempo y Deep Work desde Cero: Enfoque, Time-Blocking y Energía (2026)",
    "description": "Guía práctica de gestión del tiempo y trabajo profundo en 15 capítulos: Deep Work, residuo atencional, GTD, PARA, Time-Blocking, energía y descanso.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-03-27",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/gestion-tiempo-avanzada"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Gestión de Tiempo y Deep Work' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Enfoque & Energía 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Time-Blocking • 6 Plantillas</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Gestión de Tiempo y Deep Work: <span className="text-violet-400">Menos Ruido, Más Obra</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo proteger bloques de concentración real, vaciar la mente de pendientes con GTD y PARA, ajustar tareas a tu energía biológica y desconectar en paz al terminar.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Método</div>
              <div className="font-black text-violet-300 text-base">Time-Blocking + PARA</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Objetivo</div>
              <div className="font-black text-white text-base">3–4h Foco Real</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Plantillas + Semana</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/guias/tiempo.png"
            alt="Guía de gestión del tiempo avanzada, trabajo profundo y bloques horarios"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="gestion-tiempo-avanzada"
          levels={levels}
          accentColor="violet"
          title="Tu Ruta de Gestión del Tiempo (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-violet-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-violet-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-violet-600 bg-violet-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-violet-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-violet-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Plantillas Copiables</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-violet-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-violet-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-violet-700">

          {/* CAP 01 */}
          <h2 id="cronos-vs-kairos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-violet-600 shrink-0" /> 1. Tiempo de reloj (Cronos) frente a tiempo de valor (Kairós)
          </h2>
          <p>
            Nadie puede fabricar la hora veinticinco del día, pero casi todas las agendas modernas siguen midiendo la productividad como si cada minuto sentado frente al teclado valiera exactamente lo mismo. Los antiguos griegos usaban dos palabras distintas para nombrar esta diferencia: <em>Cronos</em> designa el paso lineal y cuantitativo del reloj, mientras <em>Kairós</em> señala el momento oportuno en que tu mente está lúcida y concentrada en una tarea que mueve de verdad tus proyectos. Confundir presencia física con impacto real lleva a jornadas largas llenas de actividad visible pero con resultados pobres.
          </p>
          <p>
            La relación práctica que explica el trabajo intelectual es sencilla: el resultado real equivale al tiempo dedicado multiplicado por la intensidad de atención limpia que sostienes durante ese bloque. Dos horas continuas sin alertas sobre un documento estratégico producen un avance superior al de ocho horas partidas entre cuarenta mensajes de chat, cuatro reuniones sin objetivo definido y cambios constantes de pestaña. Cuando empiezas a medir tu jornada por entregas concretas terminadas en lugar de horas en línea, recuperas margen para trabajar mejor y cerrar el día a tu hora.
          </p>
          <ScenarioCompareCard
            title="8 horas fragmentadas (Cronos) vs. 2 horas protegidas (Kairós)"
            subtitle="Cómo cambia la producción real de una misma persona según la calidad de su bloque atencional."
            accentColor="violet"
            scenarios={[
              {
                label: "Jornada fragmentada",
                badge: "Alto desgaste",
                tone: "rose",
                metrics: [
                  { label: "Mensajes atendidos al vuelo", value: "45+ avisos" },
                  { label: "Reuniones pasivas", value: "4 llamadas" },
                  { label: "Foco continuo máximo", value: "≤ 18 min" },
                  { label: "Entregas estratégicas", value: "0 cerradas" }
                ],
                summary: "Terminas agotado a las 19:30 con la sensación de no haber parado, pero el proyecto principal sigue pendiente."
              },
              {
                label: "Bloque Kairós matinal",
                badge: "Alto impacto",
                tone: "violet",
                metrics: [
                  { label: "Interrupciones en bloque", value: "0 avisos" },
                  { label: "Duración continua limpia", value: "120 min" },
                  { label: "Reuniones agrupadas", value: "Tarde acotada" },
                  { label: "Entregas estratégicas", value: "1–2 terminadas" }
                ],
                summary: "A las 11:00 ya completaste la pieza difícil del día; el resto de la jornada fluye sin culpa ni prisas."
              }
            ]}
            takeaway="No necesitas alargar tu jornada laboral para producir mejor obra: necesitas proteger dos horas limpias cada mañana antes de abrir la bandeja de entrada."
          />
          <MythVsEvidenceCard
            title="Horas de silla vs. entregas cerradas"
            myth="Presumir de trabajar sin parar desde las 08:00 hasta las 20:00 demuestra compromiso y garantiza mayor rendimiento semanal."
            consequence="La fatiga acumulada desploma la calidad cognitiva a partir de la sexta hora y multiplica errores pequeños que al día siguiente consumen horas de corrección."
            evidence="Medir cada jornada por una o dos entregas concretas cerradas dentro de un horario acotado, protegiendo al menos un bloque limpio de 90 a 120 minutos."
            explanation="El cerebro ejecutivo funciona por ciclos de alta lucidez seguidos de recuperación. Acotar la jornada obliga a priorizar lo valioso y descarta tareas de relleno."
            source="Cal Newport, Deep Work; estudios de productividad por horas de la Universidad de Stanford (Pencavel)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Revisa tu calendario e historial de ayer y estima cuántos minutos seguidos trabajaste en una sola tarea sin cambiar de ventana ni mirar alertas.",
              "Escribe cuál será tu única entrega Kairós de mañana: un resultado concreto que puedas verificar al cerrar el bloque."
            ]}
            solutionText={"Línea base honesta: la mayoría de trabajadores del conocimiento descubren que rara vez superan los 25–35 minutos continuos sin interrupción.\n\nObjetivo inmediato: pasar de 30 minutos limpios diarios a un primer bloque intacto de 90 minutos transforma por completo la calidad de tus entregables en menos de diez días."}
            solutionExplanation="Medir primero sin juzgarte revela exactamente cuánto tiempo de valor real estás logrando hoy."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-01" accentColor="violet" objective="Valorar tiempo por calidad de atención aplicada más allá de horas de silla." />

          {/* CAP 02 */}
          <h2 id="deep-work-modalidades" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-violet-600 shrink-0" /> 2. Trabajo profundo (Deep Work) y modalidades realistas según tu empleo
          </h2>
          <p>
            Muchos abandonan la idea del trabajo profundo porque imaginan que exige encerrarse durante meses en una cabaña sin internet. En la práctica profesional, Cal Newport identificó cuatro formas concretas de integrarlo según las obligaciones de cada puesto: la modalidad monástica (aislamiento prolongado, viable solo para perfiles académicos o de escritura pura), la bimodal (días enteros dedicados al foco alternados con días de equipo), la rítmica (un bloque fijo a la misma hora todos los días laborales) y la periodística (aprovechar huecos imprevistos de 45 minutos entrando rápido en concentración).
          </p>
          <p>
            Para la inmensa mayoría de empleos de oficina, perfiles técnicos y autónomos, la modalidad rítmica es la más sostenible porque elimina la negociación diaria contigo mismo: si tu calendario muestra de 08:30 a 10:00 como bloque cerrado todos los días, el hábito se automatiza y tus compañeros aprenden rápido cuándo estás disponible. Conviene además respetar el techo fisiológico del cerebro humano: quien empieza suele sostener cerca de 1,5 horas diarias de concentración exigente, y incluso profesionales muy entrenados rara vez superan las 3 a 4 horas de trabajo verdaderamente profundo al día.
          </p>
          <ScenarioCompareCard
            title="Qué modalidad de Deep Work encaja con tu empleo"
            subtitle="Elige el ritmo que puedas sostener doce meses sin bloquear a tu equipo."
            accentColor="violet"
            scenarios={[
              {
                label: "Modalidad rítmica",
                badge: "Recomendada (90 %)",
                tone: "violet",
                metrics: [
                  { label: "Cadencia", value: "Diaria fija" },
                  { label: "Bloque típico", value: "08:30–10:00" },
                  { label: "Fricción con equipo", value: "Muy baja" }
                ],
                summary: "Ideal para empleos con reuniones, clientes o equipo. Genera previsibilidad y constancia semanal."
              },
              {
                label: "Modalidad bimodal",
                badge: "Por proyectos",
                tone: "indigo",
                metrics: [
                  { label: "Cadencia", value: "1–2 días/sem" },
                  { label: "Bloque típico", value: "Día sin citas" },
                  { label: "Fricción con equipo", value: "Media" }
                ],
                summary: "Funciona bien si puedes declarar martes y jueves sin reuniones y concentrar llamadas en los otros días."
              },
              {
                label: "Modalidad periodística",
                badge: "Agenda variable",
                tone: "slate",
                metrics: [
                  { label: "Cadencia", value: "Huecos libres" },
                  { label: "Bloque típico", value: "45–60 min" },
                  { label: "Exigencia mental", value: "Alta" }
                ],
                summary: "Útil en puestos con viajes o soporte cambiante, siempre que tengas la tarea lista para arrancar en 2 minutos."
              }
            ]}
            takeaway="Empieza con un techo realista de 60 a 90 minutos diarios en modalidad rítmica antes de intentar sumar un segundo bloque por la tarde."
          />
          <MythVsEvidenceCard
            title="Aislamiento extremo vs. previsibilidad acordada"
            myth="Desaparecer tres días seguidos sin contestar mensajes para imitar la modalidad monástica mientras tu equipo espera decisiones tuyas."
            consequence="Genera desconfianza, bloquea el trabajo de otros compañeros y suele provocar que te exijan estar conectado todo el día."
            evidence="Acordar una franja rítmica visible en el calendario compartido (por ejemplo, 08:30–10:00 como 'Bloque de producción') y garantizar respuesta ágil a partir de las 10:00."
            explanation="Los equipos no necesitan disponibilidad instantánea cada minuto, sino saber con certeza a qué hora recibirán respuesta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Elige cuál de las cuatro modalidades se adapta a tu realidad laboral actual sin romper acuerdos con clientes ni compañeros.",
              "Crea ahora un evento recurrente de lunes a viernes de 60 minutos en tu calendario con el título 'Bloque de enfoque — no agendar'."
            ]}
            solutionText={"Para la gran mayoría de profesionales en oficina, remoto o freelance, fijar un bloque rítmico temprano (08:30–09:30 o 09:00–10:30) ofrece el mayor retorno con la menor fricción social.\n\nAl quedar repetido a la misma hora cada mañana, desaparece el desgaste de decidir cada día cuándo concentrarte."}
            solutionExplanation="Un bloque que no está reservado en el calendario termina ocupado por la primera urgencia ajena que aparece."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-02" accentColor="violet" objective="Elegir una modalidad realista de trabajo profundo compatible con tu equipo." />

          {/* CAP 03 */}
          <h2 id="residuo-atencion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 3. Neurobiología de la atención y el costo invisible del residuo atencional
          </h2>
          <p>
            Cuando interrumpes un informe complejo para mirar un mensaje durante diez segundos, el coste real no son esos diez segundos. La investigadora Sophie Leroy demostró que al saltar bruscamente de una tarea A a un estímulo B queda un <strong>residuo de atención</strong>: parte de tu memoria operativa permanece enganchada al correo o chat que acabas de ver durante varios minutos. Si haces seis miradas rápidas dentro de un bloque de dos horas y cada cambio exige unos diez minutos para volver al nivel anterior de profundidad, acabas de perder la mitad completa del bloque sin darte cuenta.
          </p>
          <p>
            El desgaste ocurre incluso cuando decides no responder. Estudios de Adrian Ward y su equipo mostraron que simplemente tener el teléfono sobre el escritorio, aunque esté en silencio y bocabajo, consume recursos cognitivos porque una parte de tu mente trabaja activamente en ignorarlo. Guardarlo en un cajón, en la mochila o en otra habitación durante tus bloques profundos devuelve inmediatamente capacidad disponible a tu corteza prefrontal sin requerir fuerza de voluntad adicional.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Patrón de Atención</th>
                  <th className="p-3.5">Cambios de Contexto / h</th>
                  <th className="p-3.5">Efecto Cognitivo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Chat y Móvil Abiertos</td><td className="p-3.5">8–15 cambios</td><td className="p-3.5">Residuo atencional constante, errores y fatiga alta</td></tr>
                <tr><td className="p-3.5 font-bold">Bloque 50 min Limpio</td><td className="p-3.5">0 cambios</td><td className="p-3.5">Inmersión profunda, alta calidad y menos cansancio</td></tr>
                <tr><td className="p-3.5 font-bold">Lote Comunicaciones</td><td className="p-3.5">Agrupado en 20 min</td><td className="p-3.5">Respuestas rápidas sin romper el resto del día</td></tr>
              </tbody>
            </table>
          </div>
          <InteractiveChecklistCard
            storageKey="gestion-tiempo-blindaje-foco"
            title="Checklist de blindaje antes de un bloque Deep Work"
            subtitle="Marca cada ajuste en menos de 90 segundos antes de empezar tu tarea exigente."
            accentColor="violet"
            items={[
              { id: "movil-fuera", label: "Sacar el móvil de la mesa", detail: "Guárdalo en mochila, cajón o habitación contigua (no bocabajo junto al teclado).", tag: "Entorno" },
              { id: "cerrar-mensajeria", label: "Cerrar por completo correo y chat laboral", detail: "Cierra las pestañas y aplicaciones de Slack, Teams, WhatsApp o correo para evitar avisos visuales.", tag: "Sin residuo" },
              { id: "ventana-unica", label: "Dejar abiertas solo las 1–2 ventanas del entregable", detail: "Evita barras con veinte pestañas que recuerdan pendientes ajenos al bloque actual.", tag: "Foco" },
              { id: "objetivo-visible", label: "Escribir en papel la meta exacta de estos 60–90 min", detail: "Ejemplo: 'Terminar borrador de secciones 1 a 3 del presupuesto Q2'.", tag: "Claridad" },
              { id: "agua-lista", label: "Tener vaso de agua lleno y estado visible en calendario", detail: "Elimina excusas para levantarte a los diez minutos y evita interrupciones del equipo.", tag: "Ritmo" }
            ]}
          />
          <MythVsEvidenceCard
            title="Silenciar el móvil sobre la mesa vs. sacarlo del campo visual"
            myth="Dejar el teléfono en silencio pero encima del escritorio con la pantalla hacia arriba basta para no distraerse."
            consequence="Ver iluminarse la pantalla de reojo cada cuatro minutos fragmenta tu memoria de trabajo incluso si nunca llegas a desbloquear el dispositivo."
            evidence="Colocar el móvil fuera de tu vista (en mochila, cajón o mesa auxiliar) y usar lista blanca solo para llamadas de emergencia real de dos o tres contactos clave."
            explanation="Cuando el estímulo desaparece del campo visual, tu cerebro deja de gastar energía ejecutiva en reprimir el impulso de mirarlo."
            source="Ward et al., Journal of the Association for Consumer Research ('Brain Drain'); Leroy, Organizational Behavior and Human Decision Processes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Ejecuta hoy dos bloques seguidos de 45 minutos aplicando los cinco puntos del checklist de blindaje anterior.",
              "Anota al terminar cuántas veces sentiste el impulso automático de buscar el teléfono y en qué minuto desapareció."
            ]}
            solutionText={"Durante los primeros 10–12 minutos es normal notar inquietud leve por comprobar si entró algún mensaje; es la inercia del hábito anterior.\n\nA partir del minuto 15 llega una sensación física muy clara de calma y fluidez mental porque la memoria operativa por fin trabaja al 100 % en un solo hilo."}
            solutionExplanation="Eliminar residuos atencionales desbloquea claridad sin necesidad de tomar más café ni esforzarte el doble."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-03" accentColor="violet" objective="Proteger memoria operativa eliminando cambios rápidos de contexto." />

          {/* CAP 04 */}
          <h2 id="captura-gtd-ligera" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 4. Captura externa fuera de la cabeza (GTD ligero sin complejidad)
          </h2>
          <p>
            Como resumió David Allen en su metodología GTD, tu mente sirve para generar ideas y resolver problemas, no para actuar como almacén de recados. Cada compromiso sin apuntar que flota en tu cabeza activa el <strong>Efecto Zeigarnik</strong>: un recordatorio persistente en segundo plano que te interrumpe en mitad de una reunión o cuando intentas dormir. No necesitas una aplicación barroca con treinta etiquetas para solucionarlo; basta una versión ligera de cuatro pasos basada en una bandeja de captura fiable.
          </p>
          <p>
            El segundo salto práctico consiste en traducir títulos vagos en su <strong>próxima acción física</strong>. Cuando escribes "Impuestos" o "Coche" en una lista, tu cerebro percibe un bloque difuso y lo pospone una y otra vez porque no sabe cuál es el primer gesto concreto. En cuanto conviertes esa vaguedad en un verbo físico y un objeto específico ("Descargar extractos bancarios de noviembre en la carpeta Fiscal"), la resistencia desaparece y puedes ejecutarlo en un bloque real o en menos de dos minutos si es breve.
          </p>
          <ProtocolCard
            title="Flujo GTD ligero en 4 pasos"
            subtitle="Sistema minimalista para vaciar la memoria sin convertir la organización en un segundo trabajo."
            duration="10 min/día + 15 min viernes"
            intensity="Sencillo"
            accentColor="violet"
            steps={[
              { label: "1. Capturar en un único sitio", detail: "Anota al vuelo cualquier idea, llamada o pendiente en una sola libreta o nota rápida del móvil.", cue: "Máximo 2 bandejas (1 física + 1 digital)." },
              { label: "2. Aclarar la próxima acción física", detail: "Pregunta qué gesto visible inicia la tarea. Si lleva ≤ 2 minutos, ejecútala en ese instante y táchela.", cue: "Verbo concreto + objeto exacto." },
              { label: "3. Organizar en fecha o lista flexible", detail: "Si tiene día y hora fijos, va al calendario. Si no, pasa a tu lista única de 'Próximas acciones'.", cue: "El calendario es terreno sagrado, no lista de deseos." },
              { label: "4. Revisar cada viernes", detail: "Vacía por completo tus bandejas de captura y actualiza pendientes antes de cerrar la semana.", cue: "Sin revisión semanal el sistema pierde tu confianza." }
            ]}
            note="La clave no es la app que uses, sino confiar al 100 % en que todo lo anotado volverá a pasar por tus ojos."
          />
          <DialogueCompareCard
            title="De tareas vagas que paralizan a próximas acciones físicas"
            context="Comparativa de cómo redactar tu lista de pendientes para que tu cerebro pueda arrancar sin fricción."
            beforeLabel="Lista vaga (genera parálisis)"
            beforeText={"• Impuestos\n• Coche\n• Web nueva\n• Reunión con Laura"}
            afterLabel="Próxima acción física (lista para ejecutar)"
            afterText={"• Descargar facturas del banco de noviembre en carpeta Fiscal\n• Llamar al taller López hoy a las 11:30 para pedir cita de revisión\n• Escribir en borrador los 3 titulares de portada en documento compartido\n• Enviar a Laura 2 preguntas por correo antes del jueves a las 16:00"}
            whyItWorks="Un verbo físico con objeto concreto elimina la micro-decisión previa y permite medir en cinco segundos si cabe en un hueco de 15 minutos o necesita un bloque profundo."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Siete sitios dispersos vs. bandeja única confiable"
            myth="Anotar recados en notas adhesivas, chats contigo mismo, márgenes de cuadernos y capturas de pantalla porque 'así lo apunto rápido'."
            consequence="Cuando buscas un dato importante tres días después no recuerdas dónde quedó; tu cerebro deja de fiarse del sistema y vuelve a rumiar pendientes."
            evidence="Limitar la captura a un máximo de dos bandejas (una libreta de escritorio y una sola nota rápida en el móvil) vaciadas por completo cada viernes."
            explanation="La calma mental aparece únicamente cuando tu cerebro sabe con certeza que nada se pierde entre carpetas sueltas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Haz hoy un barrido mental de 5 minutos en papel: escribe cada asunto laboral o doméstico que ronde tu cabeza sin ordenarlo todavía.",
              "Elige cinco elementos de esa hoja y reescríbelos como próxima acción física con verbo concreto y objeto claro."
            ]}
            solutionText={"Ejemplo de transformación rápida:\n- 'Dentista' → 'Buscar teléfono de la clínica y llamar hoy a las 12:00 para limpieza'.\n- 'Informe trimestral' → 'Abrir hoja de ventas Q3 y resumir los 3 desvíos principales en viñetas'.\n\nVaciar la cabeza en papel reduce de inmediato la sensación de agobio difuso porque convierte preocupaciones abstractas en pasos manejables."}
            solutionExplanation="El alivio no llega por terminar todo hoy, sino por saber exactamente qué harás y cuándo."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-04" accentColor="violet" objective="Vaciar memoria operativa capturando pendientes y aterrizando acciones físicas." />

          {/* CAP 05 */}
          <h2 id="metodo-para" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 5. Método PARA para organizar proyectos y archivos en cuatro carpetas
          </h2>
          <p>
            La mayoría de personas ordenan sus documentos digitales por temas académicos o categorías amplias ("Finanzas", "Lecturas", "Varios", "Documentos"). El problema surge al sentarte a trabajar: los archivos de un mismo proyecto acaban repartidos en cinco carpetas distintas y pierdes minutos cada mañana buscando la última versión. El sistema <strong>PARA</strong> creado por Tiago Forte resuelve este caos ordenando tu información según <em>cuándo la vas a usar</em>, usando exactamente las mismas cuatro carpetas principales en tu ordenador, tu nube y tu app de notas.
          </p>
          <p>
            Las cuatro categorías siguen un orden descendente de inmediatez: <strong>Proyectos</strong> (metas activas con resultado y fecha fin clara), <strong>Áreas</strong> (responsabilidades continuas que mantienes en el tiempo, como Salud o Contabilidad), <strong>Recursos</strong> (temas de consulta o inspiración futura) y <strong>Archivo</strong> (todo lo terminado o pausado). La regla de oro que mantiene el sistema ligero es mover la carpeta completa de un proyecto hacia Archivo el mismo día en que lo entregas: nada se borra por miedo, pero tu vista diaria queda despejada solo con lo que importa esta semana.
          </p>
          <EditorialTemplateCard
            title="Mapa base de las 4 carpetas PARA"
            category="Estructura de archivos"
            accentColor="violet"
            template={"1_Proyectos (metas activas con fecha fin y entregable)\n  ├── 2026-12_Web_Cliente_X\n  ├── 2026-12_Presupuesto_Q1\n  └── 2027-01_Mudanza_Piso\n\n2_Areas (responsabilidades continuas sin fecha fin)\n  ├── Finanzas_Personales\n  ├── Salud_Y_Revisiones\n  └── Operaciones_Equipo\n\n3_Recursos (referencia reutilizable e interés futuro)\n  ├── Plantillas_Informes\n  ├── Notas_Libros\n  └── Diseno_Y_Guias\n\n4_Archivo (proyectos cerrados, pausados y años anteriores)\n  ├── 2026-10_Campana_Otono_Cerrada\n  └── 2025_Escritorio_Antiguo\n\nRegla de nombres: AAAA-MM-DD_nombre_claro (sin 'Final_v2_definitivo')"}
            usageTip="Replica exactamente estos cuatro nombres en tu ordenador, Google Drive o iCloud y app de notas para no dudar nunca dónde guardar ni dónde buscar."
          />
          <MythVsEvidenceCard
            title="Escritorio saturado vs. orden por fecha y proyecto activo"
            myth="Guardar todo en el escritorio con nombres como 'Presupuesto_final_v2_revisado_OK.pdf' porque 'así lo tengo a la vista'."
            consequence="Cada mañana pierdes minutos abriendo versiones duplicadas y recibes una carga visual de sesenta asuntos inconclusos al encender el equipo."
            evidence="Usar nomenclatura cronológica (AAAA-MM-DD_nombre_proyecto) dentro de 1_Proyectos y enviar todo lo antiguo en bloque a 4_Archivo en cinco minutos."
            explanation="El buscador del sistema encuentra cualquier documento en Archivo en dos segundos; mantener limpio 1_Proyectos protege tu atención diaria."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Crea hoy las cuatro carpetas principales (1_Proyectos, 2_Areas, 3_Recursos, 4_Archivo) en tu nube o carpeta de documentos.",
              "Mete todos los archivos antiguos sueltos de tu escritorio dentro de una subcarpeta con fecha de hoy en 4_Archivo sin borrar nada."
            ]}
            solutionText={"Limpiar el escritorio moviendo lo acumulado a '4_Archivo/2026-12_Limpieza_Inicial' tarda menos de cinco minutos y elimina el miedo a perder archivos.\n\nA partir de hoy, solo deja en 1_Proyectos las tres a seis carpetas sobre las que realmente trabajarás este mes."}
            solutionExplanation="Un sistema fácil de mantener sobrevive a semanas intensas; uno perfeccionista se abandona al tercer día."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Atención y Orden"
            question="¿Por qué combinar captura externa GTD + estructura PARA + bloques sin alertas libera tanta energía mental?"
            options={[
              "Porque saca pendientes de la memoria operativa, ordena archivos por proyectos activos y elimina el residuo atencional de notificaciones",
              "Porque obliga a trabajar 12 horas seguidas sin descanso",
              "Porque reemplaza todas tus conversaciones humanas por carpetas",
              "Porque permite responder chats cada tres minutos sin perder el hilo"
            ]}
            correctIndex={0}
            explanation="Exacto: despejar memoria + orden por proyectos + cero interrupciones = foco limpio."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-05" accentColor="violet" objective="Ordenar toda tu información práctica bajo las cuatro carpetas del sistema PARA." />

          {/* CAP 06 */}
          <h2 id="priorizacion-real" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-violet-600 shrink-0" /> 6. Priorización práctica: principio de Pareto y matriz de decisiones reales
          </h2>
          <p>
            Cuando una lista diaria contiene catorce "prioridades", en realidad no tiene ninguna. Priorizar no consiste en ordenar veinticinco tareas para ver si milagrosamente caben en ocho horas, sino en aceptar con honestidad qué dos o tres entregables generan cerca del 80 % del valor de tu semana (Principio de Pareto) y decidir explícitamente qué tareas secundarias vas a recortar, posponer o delegar hoy. La matriz de importancia frente a urgencia sirve precisamente para evitar que el ruido inmediato sepulte lo que construye resultados a medio plazo.
          </p>
          <p>
            A ese filtro conviene sumarle una vacuna contra la <strong>falacia de la planificación</strong>: el sesgo cognitivo por el cual calculamos siempre en el escenario perfecto donde nadie interrumpe, no aparecen fallos técnicos y el correo no trae sorpresas. Si estimas de forma intuitiva que un entregable complejo te llevará cuatro horas, multiplicar esa cifra por un factor realista de <strong>1,5×</strong> (reservar seis horas repartidas en bloques) evita retrasos encadenados y te permite entregar con calma antes del cierre.
          </p>
          <ScenarioCompareCard
            title="Matriz de decisión práctica y factor realista 1,5×"
            subtitle="Cómo clasificar cualquier tarea entrante en menos de diez segundos antes de darle hueco en tu agenda."
            accentColor="violet"
            scenarios={[
              {
                label: "Importante + Urgente",
                badge: "Bloque 1 hoy",
                tone: "rose",
                metrics: [
                  { label: "Acción", value: "Hacer primero" },
                  { label: "Margen aplicado", value: "Estimación ×1,5" }
                ],
                summary: "Cierres críticos con impacto directo en metas o incidencias reales que afectan a clientes."
              },
              {
                label: "Importante + No urgente",
                badge: "Cuadrante clave",
                tone: "violet",
                metrics: [
                  { label: "Acción", value: "Bloquear agenda" },
                  { label: "Frecuencia", value: "Fijo semanal" }
                ],
                summary: "Estrategia, documentación, formación y prevención. Protegerlo reduce los incendios del mes siguiente."
              },
              {
                label: "Urgente sin impacto / Ruido",
                badge: "Acotar o soltar",
                tone: "slate",
                metrics: [
                  { label: "Urgente menor", value: "Delegar / ≤ 15 min" },
                  { label: "Ni urgente ni clave", value: "Eliminar sin culpa" }
                ],
                summary: "Peticiones ajenas de bajo valor o recados cosméticos que nunca deben ocupar tus mañanas."
              }
            ]}
            takeaway="Si una tarea parece llevar 4 horas en el escenario ideal, reserva 6 horas (×1,5): es mucho mejor terminar con margen que encadenar retrasos."
          />
          <MythVsEvidenceCard
            title="Urgencia ruidosa vs. importancia estratégica"
            myth="Atender siempre primero el último mensaje que entra en el chat o el correo más insistente porque parece lo más urgente."
            consequence="Vives reaccionando a prioridades ajenas de poco valor mientras se acumulan atrasos en los proyectos por los que de verdad evalúan tu trabajo."
            evidence="Reservar cada semana bloques fijos para el cuadrante 'Importante y no urgente' antes de abrir el resto de la agenda a solicitudes operativas."
            explanation="La prevención semanal ordenada reduce drásticamente las emergencias del mes siguiente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Revisa tus pendientes de esta semana y rodea únicamente las 2 entregas que aportan cerca del 80 % del resultado real.",
              "Aplica el factor 1,5× al tiempo que calculabas inicialmente para esas dos tareas y desplaza tres recados menores fuera de tus mañanas."
            ]}
            solutionText={"Ejemplo práctico: si un informe parecía requerir 3 horas optimistas, asigna 4,5 horas divididas en tres bloques de 90 minutos.\n\nRecortar tres tareas cosméticas de las mañanas devuelve oxígeno inmediato a tu calendario y eleva la calidad de lo que sí entregas."}
            solutionExplanation="Hacer menos tareas con rigor supera siempre a tachar una lista larga de asuntos triviales."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-06" accentColor="violet" objective="Elegir las tareas clave de alto impacto aplicando factor realista de tiempo." />

          {/* CAP 07 */}
          <h2 id="time-blocking-iterativo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-violet-600 shrink-0" /> 7. Time-Blocking iterativo: bloques con colchones para imprevistos
          </h2>
          <p>
            El Time-Blocking suele fallar por un único error de diseño: encadenar bloques desde las 08:00 hasta las 19:00 sin un solo respiro en medio. En un horario sin aire, basta un retraso de quince minutos o una llamada imprevista para que todo se derrumbe como fichas de dominó y abandones el plan con frustración. La versión que sí resiste la realidad laboral es el <strong>Time-Blocking iterativo</strong>, que planifica como máximo el 75 % de la jornada (6 horas en un día de 8) y reserva explícitamente el 25 % restante (2 horas) como colchones para transiciones e incidencias.
          </p>
          <p>
            El otro secreto del método es tratar el calendario como una pizarra editable y no como un contrato rígido. Si a las 10:30 surge una incidencia real que te obliga a mover tu bloque de diseño, no abandonas el día: en diez segundos arrastras ese bloque al hueco del buffer vespertino o al día siguiente y sigues trabajando con claridad. Cuando el margen sobra porque no hubo contratiempos, ganas tiempo limpio para adelantar lecturas o cerrar antes sin estrés.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Franja</th>
                  <th className="p-3.5">Tipo de Bloque</th>
                  <th className="p-3.5">Propósito</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">09:00–10:30</td><td className="p-3.5">Trabajo Profundo</td><td className="p-3.5">Prioridad número 1 sin correo ni chats</td></tr>
                <tr><td className="p-3.5 font-bold">10:30–11:00</td><td className="p-3.5">Descanso + Buffer</td><td className="p-3.5">Agua, caminar 5 min y absorber posibles retrasos</td></tr>
                <tr><td className="p-3.5 font-bold">11:00–11:45</td><td className="p-3.5">Lote Mensajería</td><td className="p-3.5">Correo, chats y coordinaciones rápidas juntas</td></tr>
                <tr><td className="p-3.5 font-bold">15:30–16:30</td><td className="p-3.5">Buffer Imprevistos</td><td className="p-3.5">Urgencias del día o terminar entregas retrasadas</td></tr>
              </tbody>
            </table>
          </div>
          <EditorialTemplateCard
            title="Bloque diario 75 / 25 con reajuste al mediodía"
            category="Agenda Time-Blocking"
            accentColor="violet"
            template={"JORNADA ESTÁNDAR DE 8 HORAS → 6 h planificadas + 2 h de margen\n\n[09:00 – 10:30] BLOQUE PROFUNDO #1: [Entrega principal del día]\n[10:30 – 11:00] Descanso + Colchón de transición\n[11:00 – 11:45] Lote de correo, chat y coordinaciones\n[11:45 – 13:15] BLOQUE PROFUNDO #2 o reuniones clave agrupadas\n[13:15 – 13:20] Mini-reajuste del mediodía (mover bloques si hubo imprevistos)\n[14:30 – 16:00] Tareas operativas, revisiones y llamadas cortas\n[16:00 – 17:00] BUFFER DE IMPREVISTOS / cierre de atrasos\n[17:00 – 17:25] Último lote de correo + Ritual de cierre (5 min)"}
            usageTip="Si tu puesto tiene alta carga reactiva (soporte o atención al cliente), invierte la proporción a 40 % bloques protegidos temprano y 60 % franja abierta oficial."
          />
          <MythVsEvidenceCard
            title="Calendario lleno al 100 % vs. agenda con buffers explícitos"
            myth="Rellenar cada hueco de la jornada de principio a fin demuestra disciplina y aprovecha mejor el día."
            consequence="Cualquier imprevisto mínimo genera efecto dominó, te hace sentir atrasado desde las 11:00 y empuja el trabajo hacia horas nocturnas."
            evidence="Planificar como máximo el 75 % del tiempo disponible y dejar al menos 90 a 120 minutos repartidos en colchones visibles de transición e imprevistos."
            explanation="El espacio libre planificado es el amortiguador que mantiene vivo el sistema durante meses en lugar de romperse el primer martes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Diseña hoy tu agenda de mañana ocupando como máximo 6 horas planificadas dentro de una jornada de 8 horas.",
              "Etiqueta de forma explícita dos bloques de 'Buffer / Imprevistos' (uno breve a media mañana y otro de 45–60 min por la tarde)."
            ]}
            solutionText={"Si llega la tarde y no surgió ningún incendio, usa ese colchón con tranquilidad para adelantar un bloque del día siguiente, leer documentación pendiente o cerrar antes.\n\nLo que destruye la productividad no es tener un colchón libre, sino ir persiguiendo retrasos hasta las 20:00."}
            solutionExplanation="Un buen plan absorbe golpes reales sin romperse."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-07" accentColor="violet" objective="Planificar bloques diarios dejando al menos 25 % de colchón para imprevistos." />

          {/* CAP 08 */}
          <h2 id="energia-y-cronotipos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 8. Cronotipos y gestión de energía más allá de madrugar sin sentido
          </h2>
          <p>
            Administrar bien tus horas sirve de poco si intentas redactar una propuesta estratégica en mitad de tu valle biológico de somnolencia. Nuestro sistema nervioso opera en <strong>ciclos ultradianos</strong> de unos 90 minutos de alerta alta seguidos de una caída natural donde necesitas 10 a 15 minutos de pausa lejos de pantallas. Cuando ignoras señales claras como releer la misma frase tres veces, bostezar o sentir un impulso repentino de abrir redes sociales, fuerzas la máquina y obtienes la mitad de calidad en el doble de tiempo.
          </p>
          <p>
            Además de los ciclos de 90 minutos, cada persona tiene un <strong>cronotipo</strong> circadiano distinto (matutino, intermedio o vespertino). Recortar horas de sueño para intentar levantarte a las cinco de la madrugada siguiendo consejos genéricos destruye justo la atención ejecutiva y la memoria que pretendías ganar. Lo inteligente es proteger entre siete y ocho horas de descanso nocturno, localizar tus dos o tres horas de máxima lucidez natural y reservar esa franja para tu trabajo más exigente, dejando tareas administrativas para tus horas bajas.
          </p>
          <RoutineTimerCard
            title="Ritual de arranque Deep Work (5 minutos)"
            subtitle="Secuencia breve para entrar en tu bloque ultradiano de 90 minutos sin perder media hora dudando por dónde empezar."
            accentColor="violet"
            items={[
              { name: "Despejar mesa y guardar móvil", durationSeconds: 60, cue: "Saca el teléfono del campo visual, llena tu vaso de agua y cierra correo y chats." },
              { name: "Definir una única entrega del bloque", durationSeconds: 60, cue: "Anota en papel el resultado verificable que existirá al terminar los 90 minutos." },
              { name: "Respiración de transición y postura", durationSeconds: 60, cue: "Seis respiraciones lentas exhalando largo, hombros sueltos y mirada al archivo único." },
              { name: "Arranque en borrador sin editar", durationSeconds: 120, cue: "Escribe las primeras cinco líneas o esquema bruto para vencer la fricción inicial." }
            ]}
          />
          <ScenarioCompareCard
            title="Alinear tareas exigentes según tu cronotipo"
            subtitle="Coloca el trabajo analítico en tu pico biológico y la administración en tu valle."
            accentColor="violet"
            scenarios={[
              {
                label: "Perfil matutino",
                badge: "Pico temprano",
                tone: "violet",
                metrics: [
                  { label: "Bloque profundo", value: "08:00–11:00" },
                  { label: "Valle natural", value: "14:00–16:00" },
                  { label: "Uso del valle", value: "Correo y trámites" }
                ],
                summary: "Protege las primeras horas antes de llamadas y deja reuniones operativas para después de comer."
              },
              {
                label: "Perfil intermedio",
                badge: "Más frecuente",
                tone: "indigo",
                metrics: [
                  { label: "Bloque profundo", value: "09:30–12:30" },
                  { label: "Valle natural", value: "14:30–16:00" },
                  { label: "Segundo repunte", value: "16:30–18:00" }
                ],
                summary: "Bloque fuerte a media mañana, pausa real tras comer y un bloque creativo corto a media tarde."
              },
              {
                label: "Perfil vespertino",
                badge: "Pico tardío",
                tone: "slate",
                metrics: [
                  { label: "Arranque suave", value: "09:30–11:00" },
                  { label: "Bloque profundo", value: "11:00–13:00 / 16:30–19:00" },
                  { label: "Evitar", value: "Forzar alarmas 05:30" }
                ],
                summary: "Usa la primera hora para organización ligera y aprovecha tu lucidez real de final de mañana o tarde."
              }
            ]}
            takeaway="Dormir 7–8 horas completas multiplica mucho más tu rendimiento cognitivo que robar sueño para madrugar contra tu reloj biológico."
          />
          <MythVsEvidenceCard
            title="Madrugar durmiendo poco vs. proteger sueño y pico biológico"
            myth="Acostarte a medianoche y poner la alarma a las 05:00 para ganar horas de ventaja antes de que despierte el resto."
            consequence="Dormir cinco horas acumuladas deteriora la atención ejecutiva, la regulación emocional y la memoria de trabajo a niveles similares a la fatiga severa."
            evidence="Respetar entre 7 y 8 horas de sueño estable y situar tus bloques de trabajo profundo dentro de tu pico circadiano natural, haciendo pausas de 10–15 min cada 90 min."
            explanation="El rendimiento intelectual sostenido depende de energía recuperada, no de acumular horas de agotamiento."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Durante los próximos tres días, anota en una línea a qué hora te sientes más despejado y a qué hora aparece tu mayor bajón mental.",
              "En tu próximo bloque de 80–90 minutos, detente 10 minutos al notar la primera señal de fatiga y descansa sin mirar ninguna pantalla."
            ]}
            solutionText={"Caminar cinco minutos, beber agua y mirar luz natural por una ventana recargan los circuitos de atención mucho más rápido que seguir empujando sobre la misma pantalla.\n\nAl mapear tres días seguidos descubrirás tu ventana dorada real y podrás mover ahí tu tarea más importante."}
            solutionExplanation="Descansar justo antes de fundirte mantiene un ritmo parejo durante toda la tarde."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-08" accentColor="violet" objective="Alinear trabajo difícil con ciclos ultradianos y cronotipo real." />

          {/* CAP 09 */}
          <h2 id="lotes-comunicacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 9. Procesar correo y mensajería por lotes en ventanas acotadas
          </h2>
          <p>
            Mantener el cliente de correo y el chat laboral abiertos toda la jornada convierte un trabajo creativo en un partido interminable de ping-pong reactivo. Cada alerta entrante te hace creer que responder en dos minutos demuestra profesionalidad, cuando en realidad te obliga a pagar diez minutos de recuperación atencional por cada aviso. Agrupar todas las comunicaciones en dos o tres <strong>ventanas acotadas por lotes</strong> (por ejemplo, a las 11:30 y a las 16:30 durante 25 minutos) mantiene tiempos de respuesta excelentes sin despedazar tus mañanas.
          </p>
          <p>
            Dentro de cada ventana de lote, evita leer el mismo mensaje cinco veces a lo largo de la semana. Aplica una regla de cuatro salidas limpias para cada correo que abres: responder al instante si toma menos de dos minutos y archivar; pasar a tu lista o calendario si requiere trabajo real y archivar el hilo; etiquetar como "Esperando" si delegaste la pelota en otra persona; o archivar y cancelar suscripción si es ruido promocional. Así la bandeja de entrada vuelve a ser un buzón de paso y no una mesa llena de papeles mezclados.
          </p>
          <ProtocolCard
            title="Procesamiento por lotes en 4 salidas exactas"
            subtitle="Toma una decisión definitiva sobre cada correo la primera vez que lo abres."
            duration="20–25 min por ventana"
            intensity="Rápido"
            accentColor="violet"
            steps={[
              { label: "Salida 1 — Responde en ≤ 2 minutos", detail: "Si puedes resolverlo con una respuesta breve y clara, contesta ahora mismo y archiva el correo.", cue: "No dejes hilos respondidos acumulándose en entrada." },
              { label: "Salida 2 — Convierte en tarea agendada", detail: "Si exige análisis o redacción larga, anota la próxima acción con fecha en tu calendario o lista y archiva el mensaje.", cue: "El correo no es un gestor de tareas." },
              { label: "Salida 3 — Etiqueta 'Esperando'", detail: "Si depende de la respuesta de un tercero o un proveedor, márcalo en espera para revisarlo en bloque el viernes.", cue: "Evita perseguir temas de memoria." },
              { label: "Salida 4 — Archiva o date de baja", detail: "Guarda recibos o referencias en su carpeta y pulsa 'Cancelar suscripción' en cualquier boletín que borres sin leer.", cue: "Reducir entradas ahorra tiempo todas las semanas." }
            ]}
          />
          <DialogueCompareCard
            title="Disponibilidad ansiosa vs. expectativas claras de respuesta"
            context="Cómo comunicar a tu equipo o clientes que procesas correos por lotes sin parecer inaccesible."
            beforeLabel="Sin acuerdo (disponibilidad fragmentada)"
            beforeText={"Mantener el correo abierto todo el día contestando 'Recibido, luego lo miro' cada 6 minutos mientras el entregable real se retrasa dos días."}
            afterLabel="Acuerdo transparente en firma o bienvenida"
            afterText={"«Para cuidar la calidad de los proyectos, reviso y respondo correos en dos ventanas fijas diarias (11:30 y 16:30). Si surge una urgencia real que no puede esperar unas horas, llámame directamente al teléfono.»"}
            whyItWorks="Fija una expectativa predecible y ofrece un canal claro para emergencias reales. La inmensa mayoría de clientes y jefes valoran mucho más entregas puntuales y bien hechas que respuestas inmediatas vacías."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Bandeja con 300 correos 'no leídos' vs. bandeja cero funcional"
            myth="Marcar correos antiguos como 'no leídos' para recordar que todavía tienes que contestarlos o hacer algo con ellos."
            consequence="Cada vez que abres el buzón vuelves a leer los mismos veinte asuntos viejos mezclados con recibos y boletines, generando fatiga decisoria."
            evidence="Vaciar la bandeja en cada lote enviando acciones largas a tu lista real o calendario y archivando todo lo ya procesado."
            explanation="Una bandeja de entrada es un buzón de recepción, nunca una mesa de trabajo ni una lista de prioridades."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Elige hoy tus dos o tres horas fijas diarias para procesar correo y chat, y cierra esas pestañas fuera de esas ventanas.",
              "Date de baja ahora mismo de cinco boletines promocionales o alertas automáticas que llevas semanas borrando sin abrir."
            ]}
            solutionText={"Cortar el flujo de ruido entrante es la mejora con mayor efecto compuesto sobre el correo electrónico: cinco bajas hoy equivalen a más de doscientos correos menos que revisar al año.\n\nCon dos ventanas de 25 minutos suele sobrar para mantener una comunicación impecable."}
            solutionExplanation="Menos correo entrante y horarios definidos reducen la ansiedad de estar siempre pendiente."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-09" accentColor="violet" objective="Agrupar mensajería en lotes acotados vaciando bandeja hacia acciones reales." />

          {/* CAP 10 */}
          <h2 id="auditoria-reuniones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 10. Auditoría de reuniones: cancelar citas sin agenda ni decisión clara
          </h2>
          <p>
            Pocas dinámicas destruyen tanto una semana laboral como las reuniones recurrentes de sesenta minutos de "puesta en común" donde dos personas actualizan datos en voz alta y otras cinco escuchan en silencio con el micrófono apagado. El daño es doble: pierdes la hora de la llamada y pierdes también el bloque previo y posterior porque nadie arranca una tarea compleja sabiendo que falta media hora para conectarse. Aplicar un filtro amable de tres preguntas antes de convocar o aceptar devuelve tardes enteras a todo el equipo.
          </p>
          <p>
            Antes de sumar una cita al calendario comprueba tres condiciones: que exista una decisión concreta o bloqueo por resolver, que haya una agenda escrita compartida previamente y que tu papel activo sea imprescindible en directo. Cuando falta alguna de esas tres piezas, casi siempre resulta más rápido y respetuoso enviar un resumen escrito de cinco líneas o proponer reducir la llamada a veinticinco minutos con objetivo cerrado. Por la Ley de Parkinson, una reunión agendada de una hora siempre se estirará hasta llenar los sesenta minutos.
          </p>
          <DialogueCompareCard
            title="Aceptar por inercia vs. declinar aportando valor por escrito"
            context="Cómo proteger un bloque de producción sin generar fricción con compañeros o responsables."
            beforeLabel="Asistencia pasiva por compromiso"
            beforeText={"«Vale, ahí estaré a las 10:00» (aceptar una cita de 60 min sin agenda previa en mitad de tu pico de foco, sin tener que decidir nada en vivo)."}
            afterLabel="Aporte asíncrono o reducción a 25 minutos"
            afterText={"«Para llegar a tiempo con la entrega de hoy, dejé mis cifras y dos comentarios ya escritos en el documento compartido. Si hace falta decidir mi punto en vivo, me conecto los primeros 15 minutos o leo el acta al cierre.»"}
            whyItWorks="No rechazas colaborar: resuelves tu parte antes de la reunión y ayudas a que el encuentro sea más corto y concreto para todos."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Reuniones de 60 minutos por defecto vs. bloques de 25 o 45 minutos"
            myth="Aceptar bloques de una hora para resolver dos dudas rápidas simplemente porque el calendario crea eventos de 60 minutos de manera predeterminada."
            consequence="La conversación se alarga con rodeos hasta llenar toda la hora y deja cero minutos de transición para anotar acuerdos antes de la siguiente tarea."
            evidence="Configurar la duración predeterminada del calendario en 25 o 45 minutos y exigir una frase clara de objetivo o decisión esperada en la invitación."
            explanation="Acotar el tiempo obliga a llegar con los datos leídos y regala 5 a 15 minutos de respiro entre bloques."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Audita todas tus reuniones recurrentes de esta semana y marca con una cruz aquellas que solo transmiten información que podría leerse en tres minutos.",
              "Propón convertir al menos una de ellas en actualización escrita semanal o acortar su duración de 60 a 25 minutos."
            ]}
            solutionText={"Liberar una sola reunión innecesaria de 60 minutos en un equipo de cinco personas devuelve cinco horas colectivas cada semana: más de 220 horas productivas al año.\n\nCambiar el ajuste predeterminado de tu calendario a 'reuniones rápidas' de 25/50 minutos automatiza el hábito desde hoy."}
            solutionExplanation="Cuidar tu calendario protege también el tiempo de concentración del resto del equipo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Planificación y Lotes"
            question="¿Qué convierte al Time-Blocking en un sistema realista y duradero frente a agendas rígidas que fallan el primer día?"
            options={[
              "Reservar bloques profundos en tu pico energético, dejar ~25 % de margen para imprevistos (buffers), agrupar correo por lotes y recalibrar sin culpa si hay cambios",
              "Rellenar cada minuto de 07:00 a 20:00 sin descansos",
              "Contestar cada correo en cuanto suena manteniendo todo abierto",
              "Asistir a todas las reuniones recurrentes aunque no tengas papel activo"
            ]}
            correctIndex={0}
            explanation="Exacto: bloques protegidos + buffers realistas + procesamiento por lotes."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-10" accentColor="violet" objective="Reducir carga innecesaria de llamadas y correos mediante filtros claros." />

          {/* CAP 11 */}
          <h2 id="vencer-procrastinacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-violet-600 shrink-0" /> 11. Desatascar procrastinación y perfeccionismo con bloques acotados
          </h2>
          <p>
            Cuando llevas cinco días posponiendo un informe, una llamada delicada o un trámite, rara vez se debe a pereza. Casi siempre es una respuesta emocional frente a dos trampas muy concretas: un listón perfeccionista desmedido ("tiene que quedar impecable hoy") o una tarea demasiado grande y borrosa que abruma al sistema nervioso. Al percibir incomodidad, tu cerebro busca alivio inmediato limpiando la bandeja de entrada, ordenando carpetas secundarias o mirando noticias para sentir que sigue ocupado.
          </p>
          <p>
            La salida más rápida no consiste en esperar motivación, sino en encoger el compromiso de entrada hasta que resulte casi ridículo rechazarlo. Fija un temporizador de exactamente <strong>15 minutos</strong> con una sola regla explícita: producir un borrador deliberadamente feo de una sola subsección sin corregir estilo ni buscar la palabra perfecta. Al sonar el reloj eres libre de parar con orgullo o encadenar otros quince minutos; en la mayoría de ocasiones, una vez atravesado el muro de los primeros cinco minutos, la inercia trabaja a tu favor.
          </p>
          <ProtocolCard
            title="Protocolo de desbloqueo en 15 minutos"
            subtitle="Úsalo con cualquier tarea que lleves más de 48 horas evitando."
            duration="15 min"
            intensity="Muy bajo"
            accentColor="violet"
            steps={[
              { label: "1. Recorta a una pieza diminuta", detail: "No pongas 'hacer presentación'; elige 'escribir los títulos de las 5 diapositivas en texto plano'.", cue: "Si asusta, sigue siendo demasiado grande." },
              { label: "2. Autoriza un borrador imperfecto", detail: "Prohíbete corregir ortografía, formato o diseño durante estos 15 minutos: solo saca material bruto.", cue: "No se puede editar una página en blanco." },
              { label: "3. Activa cuenta atrás de 15 minutos", detail: "Trabaja en una sola ventana sabiendo que el esfuerzo tiene un final cercano y garantizado.", cue: "Acotar el final desactiva la resistencia emocional." },
              { label: "4. Decide libremente al sonar", detail: "Si ya entraste en ritmo, suma otros 15 minutos; si no, cierra con el esqueleto creado para mañana.", cue: "Retomar un borrador empezado cuesta tres veces menos." }
            ]}
          />
          <MythVsEvidenceCard
            title="Esperar inspiración o tardes vacías vs. micro-bloques de arranque"
            myth="Posponer un proyecto importante toda la semana esperando sentirte inspirado o tener cuatro horas libres seguidas el sábado."
            consequence="El bloque perfecto rara vez llega y acabas ejecutando el proyecto bajo estrés extremo la noche anterior a la entrega."
            evidence="Atacar el proyecto con micro-bloques de 15 a 30 minutos entre semana enfocados únicamente en sacar un primer esqueleto funcional."
            explanation="La motivación suele aparecer diez minutos después de empezar a moverte, casi nunca antes de sentarte."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Elige ahora mismo la tarea más antigua o incómoda de tu lista actual.",
              "Pon un temporizador de 15 minutos hoy y redacta únicamente el índice bruto o los cinco primeros pasos sin pulir estilo."
            ]}
            solutionText={"Cuando pasas de 0 % a 15 % de avance bruto, la tarea deja de parecer un monstruo abstracto y se convierte en un archivo concreto fácil de continuar mañana.\n\nLa mayor parte de la fricción psicológica vive exclusivamente en los primeros diez minutos."}
            solutionExplanation="Un borrador imperfecto terminado hoy vale infinitamente más que un plan brillante que nunca sale de tu cabeza."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-11" accentColor="violet" objective="Romper parálisis de perfeccionismo arrancando borradores acotados en tiempo." />

          {/* CAP 12 */}
          <h2 id="delegacion-automatizacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 12. Delegación clara y automatización sensata de tareas repetitivas
          </h2>
          <p>
            Uno de los errores más caros en gestión del tiempo es optimizar con entusiasmo una tarea repetitiva que en realidad deberías eliminar, convertir en plantilla o delegar. Si cada semana dedicas cuarenta y cinco minutos a armar el mismo informe o responder las mismas dudas básicas de clientes porque "tardo menos haciéndolo yo que explicándolo", estás cambiando treinta minutos de hoy por más de cien horas perdidas en los próximos tres años. Antes de acelerar una rutina mecánica, pregúntate si realmente exige tu criterio único.
          </p>
          <p>
            Delegar bien no consiste en soltar un encargo ambiguo y desaparecer ni en vigilar cada clic encima del hombro. Existen tres niveles progresivos según la experiencia de quien asume la tarea: ejecutar siguiendo un checklist exacto, investigar para traer dos opciones con recomendación, o asumir propiedad completa sobre un resultado con restricciones claras y un hito breve de revisión intermedia. Grabar un vídeo de pantalla de cinco minutos mientras ejecutas el proceso una sola vez crea un manual reutilizable que elimina idas y vueltas futuras.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Nivel de Delegación</th>
                  <th className="p-3.5">Qué Se Entrega</th>
                  <th className="p-3.5">Cuándo Usarlo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">1. Ejecutar según guion</td><td className="p-3.5">Checklist exacto paso a paso</td><td className="p-3.5">Personal nuevo o procesos regulados</td></tr>
                <tr><td className="p-3.5 font-bold">2. Investigar y proponer</td><td className="p-3.5">Traer 2 opciones y recomendación</td><td className="p-3.5">Evitar cuellos de botella en decisiones</td></tr>
                <tr><td className="p-3.5 font-bold">3. Propiedad completa</td><td className="p-3.5">Objetivo + criterio + fecha de hito</td><td className="p-3.5">Colaboradores con experiencia sólida</td></tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Encargo ambiguo que rebota vs. delegación por resultado"
            context="Cómo pasar una tarea sin acabar rehaciéndola a última hora el viernes."
            beforeLabel="Encargo ambiguo (vuelve mal o incompleto)"
            beforeText={"«Elena, mírate unos proveedores nuevos para el servicio de envíos y me cuentas cuando puedas.»"}
            afterLabel="Delegación clara con 4 datos"
            afterText={"«Elena, necesitamos renovar el contrato de envíos antes de enero (contexto). Necesito una tabla comparando 3 proveedores con tarifa, plazo y permanencia (definición de hecho), con tope de 300 €/mes y sin compromiso anual (restricciones). Hacemos un chequeo de 5 min el miércoles a las 12:00 para cerrar el viernes a las 14:00.»"}
            whyItWorks="Define qué significa 'terminado', qué límites existen y cuándo hay un control temprano para corregir rumbo sin micromanagement."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="'Tardo menos haciéndolo yo' vs. documentar una sola vez"
            myth="Seguir ejecutando a mano durante años un reporte semanal de 45 minutos para evitar invertir media hora en enseñarlo."
            consequence="Te conviertes en el cuello de botella permanente del equipo y pierdes más de 110 horas en tres años haciendo trabajo mecánico."
            evidence="Grabar un vídeo corto de 5 minutos o redactar un checklist de 6 pasos la próxima vez que hagas la tarea, entregándolo junto a una revisión intermedia breve."
            explanation="Estandarizar primero reduce errores incluso cuando sigues haciendo la tarea tú, y permite delegarla o automatizarla sin fricción."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Identifica una tarea repetitiva que haces todas las semanas y te consume más de 20 minutos.",
              "Documenta sus cinco a siete pasos en una plantilla reutilizable (o graba un vídeo de pantalla de 4 minutos) para ahorrar memoria o delegarla la próxima semana."
            ]}
            solutionText={"Incluso si trabajas en solitario, convertir una tarea repetitiva en checklist o plantilla de correo reduce la carga mental a cero y te permite resolverla en la mitad de tiempo.\n\nCuando llega el momento de colaborar con alguien, el manual ya existe."}
            solutionExplanation="Documentar mientras ejecutas no añade trabajo extra y multiplica tu capacidad futura."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-12" accentColor="violet" objective="Liberar horas mediante plantillas repetibles y delegación por contexto claro." />

          {/* CAP 13 */}
          <h2 id="ritual-cierre" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 13. Ritual de cierre de jornada para apagar la mente al terminar
          </h2>
          <p>
            Una gran parte del agotamiento moderno no ocurre durante las ocho horas de oficina, sino entre las ocho de la tarde y la medianoche, cuando cenas o ves una película mientras tu cerebro sigue repasando correos pendientes por miedo a olvidar algo el lunes. Este fenómeno vuelve a ser el <strong>Efecto Zeigarnik</strong> en acción: si dejas la jornada abierta de forma abrupta, tu sistema nervioso interpreta que el turno todavía no ha terminado y mantiene una vigilancia de baja intensidad que empobrece tu descanso.
          </p>
          <p>
            La solución más eficaz lleva exactamente <strong>cinco minutos</strong> al final de cada tarde: un ritual fijo de cierre (<em>Shutdown Ritual</em>). En esos cinco minutos das un último vistazo rápido al correo por si hubiera una emergencia real, vuelcas todos los pendientes sueltos a tu lista de mañana con su primer paso físico, dejas elegida la prioridad número uno de las 09:00 y cierras las pestañas laborales diciendo en voz alta o por escrito "cierre completado". Ese gesto cierra el bucle cognitivo hoy y elimina la inercia indecisa de mañana por la mañana.
          </p>
          <RoutineTimerCard
            title="Ritual de cierre de jornada (5 minutos)"
            subtitle="Ejecútalo 10 minutos antes de tu hora límite para apagar el ruido laboral y empezar mañana sin fricción."
            accentColor="violet"
            items={[
              { name: "Último barrido rápido de correo", durationSeconds: 60, cue: "Comprueba solo si existe una incidencia crítica real que no pueda esperar a mañana." },
              { name: "Vaciar notas sueltas del escritorio", durationSeconds: 90, cue: "Pasa papeles, post-its y pendientes del día a tu bandeja o lista única de mañana." },
              { name: "Fijar el Bloque Profundo #1 de mañana", durationSeconds: 90, cue: "Escribe exactamente qué archivo abrirás a primera hora y despeja tu mesa." },
              { name: "Cerrar pestañas y señal verbal de cierre", durationSeconds: 60, cue: "Cierra correo y chat laboral, silencia avisos y di o escribe: 'Cierre completado'." }
            ]}
          />
          <MythVsEvidenceCard
            title="Echar un ojo nocturno al correo vs. cierre firme a hora pactada"
            myth="Mirar el correo del trabajo en el móvil a las 22:30 'solo un segundo para ver si alguien contestó' te da tranquilidad."
            consequence="Un solo mensaje tenso antes de dormir dispara alerta emocional, fragmenta las primeras horas de sueño profundo y además rara vez puedes resolverlo hasta mañana."
            evidence="Ejecutar el ritual de cierre de 5 minutos al final de la jornada y desconectar el correo laboral hasta la hora de inicio del día siguiente salvo guardias reales."
            explanation="Descansar con la mente apagada te devuelve al día siguiente un criterio mucho más claro para resolver cualquier problema en la mitad de tiempo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Pon una alarma suave hoy 10 minutos antes de tu hora de salida y recorre los cuatro pasos del temporizador de cierre.",
              "Observa durante la noche cuántas veces aparece un pendiente laboral en tu mente y recuerda que ya quedó anotado para mañana."
            ]}
            solutionText={"Dejar decidida la prioridad número uno de mañana antes de apagar el equipo elimina los 25 minutos habituales de dudas al sentarte por la mañana.\n\nCierras hoy en paz y arrancas mañana directamente en modo ejecución."}
            solutionExplanation="Un cierre limpio protege tu noche y prepara automáticamente la calidad de tu siguiente mañana."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-13" accentColor="violet" objective="Cortar el arrastre mental laboral mediante un ritual breve de cierre." />

          {/* CAP 14 */}
          <h2 id="ocio-activo-descanso" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-violet-600 shrink-0" /> 14. Ocio activo y descanso restaurador como base del rendimiento
          </h2>
          <p>
            Muchos profesionales planifican con detalle milimétrico sus reuniones de trabajo, pero dejan su tiempo libre abandonado a la improvisación del cansancio. Cuando terminas la jornada sin ningún plan sencillo y apetecible, la opción de menor resistencia es caer en el sofá deslizando redes sociales o vídeos cortos durante dos horas. Ese consumo pasivo sigue bombardeando tus circuitos visuales y emocionales sin ofrecer verdadera recuperación: te levantas del sofá igual de embotado y con sensación de haber perdido la tarde.
          </p>
          <p>
            El verdadero combustible del trabajo profundo es el <strong>ocio activo</strong>: actividades elegidas que involucran el cuerpo, las manos o la conversación presencial sin métricas ni obligación de rendimiento. Caminar veinte minutos sin auriculares, cocinar una cena tranquila, leer ficción en papel, practicar deporte social o dedicar tiempo a un instrumento o taller manual restauran la atención dirigida y mejoran la calidad del sueño. Proteger al menos una actividad hecha puramente por disfrute evita el desgaste acumulado de sentirte evaluado las veinticuatro horas.
          </p>
          <ScenarioCompareCard
            title="Descanso pasivo en pantalla vs. ocio activo restaurador"
            subtitle="Por qué planificar un poco tu tiempo libre cambia tu nivel de energía toda la semana."
            accentColor="violet"
            scenarios={[
              {
                label: "Ocio pasivo por inercia",
                badge: "Baja recuperación",
                tone: "rose",
                metrics: [
                  { label: "Actividad típica", value: "2 h de scroll / clips" },
                  { label: "Carga visual", value: "Muy alta" },
                  { label: "Sensación al acabar", value: "Embotamiento" }
                ],
                summary: "Consume atención sin crear recuerdos ni descanso real, y suele empujar la hora de dormir hacia la madrugada."
              },
              {
                label: "Ocio activo elegido",
                badge: "Alta recarga",
                tone: "emerald",
                metrics: [
                  { label: "Entre semana", value: "Paseo / lectura / cocina" },
                  { label: "Fin de semana", value: "Naturaleza / taller / amigos" },
                  { label: "Sensación al acabar", value: "Claridad y calma" }
                ],
                summary: "Desconecta los circuitos laborales, relaja el sistema nervioso y marca una frontera feliz que te ayuda a cerrar puntual."
              }
            ]}
            takeaway="Tener un plan personal concreto a las 19:00 protege tu hora de salida laboral mucho mejor que la simple fuerza de voluntad."
          />
          <MythVsEvidenceCard
            title="Monetizar todos tus hobbies vs. conservar disfrute sin métricas"
            myth="Convertir cada afición personal en un proyecto paralelo con seguidores, métricas semanales o ingresos extra para 'aprovechar el tiempo'."
            consequence="Eliminas cualquier espacio libre de evaluación o presión, convirtiendo tu descanso en una segunda jornada laboral que acelera el agotamiento."
            evidence="Conservar al menos una actividad semanal hecha puramente por gusto personal, sin objetivos de audiencia, dinero ni rendimiento."
            explanation="El descanso genuino sin productividad es lo que mantiene intacta tu creatividad y estabilidad emocional a lo largo del año."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Escribe tres actividades analógicas de 30 minutos que disfrutes entre semana y dos planes de fin de semana sin pantallas.",
              "Agenda hoy dos de esas franjas en tu calendario personal con la misma seriedad con que agendas una cita laboral."
            ]}
            solutionText={"Ejemplos realistas: martes 19:15 paseo de 25 minutos sin móvil; jueves 19:30 clase o deporte con amigos; sábado mañana cocina lenta o salida al parque.\n\nCuando te espera algo concreto fuera de la pantalla, dejas de alargar la jornada laboral por inercia."}
            solutionExplanation="Descansar mejor no compite con rendir bien: es la base física que hace posible concentrarse mañana."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Desbloqueo, Delegación y Descanso"
            question="¿Qué práctica protege mejor tanto tu productividad semanal como tu salud mental fuera de oficina?"
            options={[
              "Desatascar tareas difíciles con borradores de 15 minutos, delegar con definición clara de hecho, cerrar con ritual diario y proteger ocio activo sin pantallas",
              "Revisar el correo en cama antes de dormir para ir adelantando el lunes",
              "Hacer personalmente todas las tareas repetitivas para no explicarlas",
              "Esperar a tener cuatro horas libres perfectas para empezar proyectos"
            ]}
            correctIndex={0}
            explanation="Correcto: arranque rápido, delegación clara, desconexión nocturna y ocio restaurador."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-14" accentColor="violet" objective="Integrar descanso activo y límites de horario como pilares de rendimiento." />

          {/* CAP 15 */}
          <h2 id="semana-modelo-sostenible" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-violet-600 shrink-0" /> 15. Semana modelo sostenible con revisión rápida de viernes en 15 minutos
          </h2>
          <p>
            Todas las piezas de esta guía cobran sentido cuando se ensamblan en una <strong>semana modelo sostenible</strong>. No se trata de un horario rígido imposible de cumplir, sino de una plantilla base flexible que reduce decisiones diarias: mañanas con al menos un bloque profundo protegido en tu pico energético, comunicaciones agrupadas en dos lotes, reuniones concentradas en franjas concretas, colchones reales para imprevistos y tardes cerradas con espacio para tu vida personal. Cuando una semana atípica de viajes o entregas rompe la plantilla, la semana modelo te sirve de brújula para volver al equilibrio el lunes siguiente.
          </p>
          <p>
            El engranaje que evita que el sistema se oxide es la <strong>revisión semanal de viernes en 15 minutos</strong>. Antes de apagar el equipo al final de la semana, vacías tus bandejas de captura, archivas los proyectos cerrados en PARA, revisas tu lista de temas delegados en espera, reconoces dos avances reales conseguidos y eliges las tres prioridades del lunes. Esos quince minutos evitan cargar preocupaciones todo el fin de semana y convierten el lunes por la mañana en un arranque sereno.
          </p>
          <InteractiveChecklistCard
            storageKey="gestion-tiempo-revision-viernes"
            title="Revisión semanal de viernes en 15 minutos"
            subtitle="Recorre estos seis pasos cada viernes antes de cerrar para desconectar todo el fin de semana."
            accentColor="violet"
            items={[
              { id: "vaciar-captura", label: "Vaciar bandeja de captura y notas sueltas", detail: "Pasa cualquier papel, nota del móvil o archivo del escritorio a su tarea o carpeta PARA.", tag: "3 min" },
              { id: "archivar-para", label: "Mover proyectos cerrados a 4_Archivo", detail: "Deja en 1_Proyectos únicamente las metas activas de la próxima semana.", tag: "2 min" },
              { id: "revisar-esperando", label: "Revisar etiqueta 'Esperando' y delegaciones", detail: "Envía un recordatorio breve si alguien tiene un hito vencido que bloquea tu lunes.", tag: "3 min" },
              { id: "auditar-calendario", label: "Mirar calendario de los próximos 7 días", detail: "Protege tus bloques profundos antes de que se llenen y cuestiona reuniones sin agenda.", tag: "3 min" },
              { id: "elegir-top3", label: "Fijar el Top 3 de prioridades semanales y bloque del lunes", detail: "Deja ya definido con qué entrega concreta abrirás el lunes a primera hora.", tag: "2 min" },
              { id: "celebrar-logros", label: "Anotar 2 logros reales de esta semana y cerrar sesión", detail: "Reconocer avances evita la sensación crónica de que nunca es suficiente.", tag: "2 min" }
            ]}
          />
          <EditorialTemplateCard
            title="Plantilla de Semana Modelo Sostenible"
            category="Sistema semanal"
            accentColor="violet"
            template={"LUNES A JUEVES — ESTRUCTURA BASE\n• Mañana temprana (pico energético): 1 bloque Deep Work de 90 min (sin correo ni chat)\n• Media mañana: descanso 15 min + Lote de comunicación #1 (30 min)\n• Tramo central: bloque técnico / colaborativo o reuniones clave agrupadas\n• Tarde: tareas operativas + Buffer imprevistos (45–60 min) + Lote #2 + Cierre 5 min\n\nVIERNES — CIERRE Y RECALIDAD\n• Mañana: rematar entregas de la semana sin abrir proyectos nuevos complejos\n• Últimos 15 min: Revisión semanal (vaciar captura, archivar PARA, Top 3 del lunes)\n\nSEMANAS ATÍPICAS (VIAJES O CRISIS)\n• Regla mínima de continuidad: proteger al menos 1 bloque de 45 min al día y retomar plantilla completa el lunes siguiente."}
            usageTip="Prueba esta estructura dos semanas completas antes de hacer cambios; ajusta únicamente las franjas según tu cronotipo y horario de equipo."
          />
          <MythVsEvidenceCard
            title="Abandonar todo ante una semana caótica vs. modo mínimo de continuidad"
            myth="Pensar que la gestión del tiempo 'no sirve para mi trabajo' en cuanto un viaje, una enfermedad o una entrega urgente rompe la agenda de una semana."
            consequence="Vuelves al modo completamente reactivo durante meses hasta el próximo episodio de saturación."
            evidence="Activar en semanas atípicas una versión mínima (proteger un único bloque de 45 minutos y hacer el cierre rápido de viernes) para retomar la plantilla normal el lunes siguiente."
            explanation="Ninguna semana es idéntica a otra; la consistencia flexible a lo largo del año gana siempre al perfeccionismo de tres días."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Bloquea hoy en tu calendario un evento recurrente todos los viernes de 15 minutos titulado 'Revisión semanal + Top 3 del lunes'.",
              "Dibuja los bloques principales de tu próxima semana dejando libres al menos dos horas diarias entre descansos y buffers."
            ]}
            solutionText={"Probar tu semana modelo durante dos semanas seguidas y ajustarla con datos reales consolida el sistema casi sin esfuerzo.\n\nAl final del primer mes notarás que avanzas más en tus objetivos clave trabajando menos horas extra."}
            solutionExplanation="Un sistema adaptado a tu realidad cotidiana se sostiene solo porque te devuelve paz mental cada tarde."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Semana Sostenible"
            question="¿Cuál es la señal principal de que tu sistema de gestión de tiempo funciona bien tras 30 días?"
            options={[
              "Avanzas cada semana en tus prioridades clave durante tus bloques protegidos, absorbes imprevistos gracias a los buffers y cierras el día sin ansiedad nocturna",
              "Tienes el calendario lleno al 100 % minuto a minuto sin pausas",
              "Contestas mensajes en menos de 30 segundos durante 12 horas al día",
              "Cambias de herramienta de tareas cada lunes"
            ]}
            correctIndex={0}
            explanation="Correcto: progreso real en lo importante + margen sano + desconexión tranquila."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-15" accentColor="violet" objective="Establecer tu plantilla de semana modelo y cierre de viernes en 15 minutos." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 6 Plantillas y Hojas de Trabajo de Gestión de Tiempo
          </h2>
          <p className="text-slate-600 mb-8">
            Seis modelos editoriales listos para copiar en tu cuaderno, calendario o gestor de notas: presupuesto realista con margen, estructura PARA, matriz de decisiones, ritual de cierre, auditoría semanal y ficha de delegación.
          </p>

          <EditorialTemplateCard
            title="1. Hoja de presupuesto realista de jornada (factor 1,5× y margen 75/25)"
            category="Nivel: Principiante"
            accentColor="violet"
            template={"PRESUPUESTO DE JORNADA — FECHA: [DD/MM/AAAA]\n\n1. Horas totales de jornada laboral: [ej. 8 h]\n2. Capacidad planificable máxima (75 %): [ej. 6 h]\n3. Colchón protegido para imprevistos (25 %): [ej. 2 h]\n\nESTIMACIÓN CON FACTOR 1,5× (ANTI-FALACIA DE PLANIFICACIÓN)\n• Prioridad #1: [Nombre] → Est. optimista: [2 h] × 1,5 = [3 h reales]\n• Prioridad #2: [Nombre] → Est. optimista: [1 h] × 1,5 = [1,5 h reales]\n• Lotes de correo y gestión operativa: [1,5 h]\n\nCOMPROBACIÓN:\n¿Total real (6 h) ≤ Capacidad planificable (6 h)? → [SÍ / SI NO, RECORTAR ANTES DE EMPEZAR]"}
            usageTip="Si la suma realista supera tu 75 % planificable, mueve hoy mismo la tarea menos importante al día siguiente en lugar de sacrificar tus buffers."
          />

          <EditorialTemplateCard
            title="2. Mapa universal de carpetas PARA listo para replicar"
            category="Nivel: Principiante"
            accentColor="violet"
            template={"ESTRUCTURA BASE (REPLICAR EN PC, NUBE Y APP DE NOTAS)\n\n[1_Proyectos] — Solo metas activas con fecha fin clara (máximo 5–7)\n- 2026-12_Web_Corporativa\n- 2026-12_Presupuesto_Q1\n\n[2_Areas] — Responsabilidades continuas sin fecha fin\n- Finanzas_Personales\n- Salud_Y_Deporte\n- Operaciones_Equipo\n\n[3_Recursos] — Guías, plantillas e inspiración futura\n- Plantillas_Informes\n- Notas_Lecturas\n\n[4_Archivo] — Todo lo finalizado o pausado (buscable, fuera de vista)\n- 2026-10_Campana_Otono_Cerrada"}
            usageTip="El día que entregas un proyecto, arrastra la carpeta entera a 4_Archivo sin dedicar tiempo a reordenar subcarpetas internas."
          />

          <EditorialTemplateCard
            title="3. Hoja de filtro Pareto 80/20 y cuadrantes de decisión"
            category="Nivel: Intermedio"
            accentColor="violet"
            template={"FILTRO DE PRIORIDADES SEMANALES (PAREJA 80/20 + EISENHOWER)\n\nCUADRANTE A — Importante + Vence hoy → BLOQUE PROFUNDO #1\n1. [Entregable crítico con impacto directo]\n\nCUADRANTE B — Importante + No vence hoy → AGENDAR EN PICO ENERGÉTICO\n1. [Avance estratégico que evita incendios el próximo mes]\n2. [Mejora de proceso, formación o salud]\n\nCUADRANTE C — Urgente pero bajo impacto → LOTE RÁPIDO (≤ 15 min) O DELEGAR\n1. [Trámite o respuesta acotada]\n\nCUADRANTE D — Ni importante ni urgente → ELIMINAR O ARCHIVAR SIN CULPA\n1. [Tareas cosméticas que hoy no aportan resultado]"}
            usageTip="Rellénala cada lunes en tres minutos: si tu Cuadrante B lleva dos semanas vacío, las urgencias están dirigiendo tu carrera."
          />

          <EditorialTemplateCard
            title="4. Guion de Ritual de Cierre Diario (5 minutos)"
            category="Nivel: Intermedio"
            accentColor="violet"
            template={"RITUAL DE CIERRE — HORA LÍMITE: [ej. 18:00]\n\n[ ] 1. Revisión rápida del buzón (60 s): confirmar que no hay ninguna urgencia real crítica.\n[ ] 2. Captura limpia (90 s): pasar notas del escritorio al gestor único.\n[ ] 3. Prioridad #1 de mañana ya fijada (90 s):\n       Bloque [09:00–10:30] → [Escribir exactamente el entregable y primer paso físico]\n[ ] 4. Desconexión consciente (60 s): cerrar pestañas de trabajo, silenciar avisos laborales y decir 'Cierre completado'.\n[ ] 5. Transición física: paseo de 15–20 min, ducha o cambio de espacio."}
            usageTip="Guárdalo como nota fijada o tarjeta en tu escritorio durante dos semanas hasta que la secuencia salga automática."
          />

          <EditorialTemplateCard
            title="5. Auditoría semanal de equilibrio Deep Work vs. trabajo superficial"
            category="Nivel: Intermedio"
            accentColor="violet"
            template={"AUDITORÍA SEMANAL DE ATENCIÓN (SEMANA DEL [DD/MM])\n\n• Horas totales trabajadas: [ej. 40 h]\n• Horas de Trabajo Profundo limpio (bloques ≥ 45 min sin alertas): [ej. 12 h → 30 %]\n• Horas en reuniones, correo y mensajería: [ej. 14 h → 35 %]\n• Horas en tareas operativas y buffers: [ej. 14 h → 35 %]\n\nUMBRALES DE REFERENCIA:\n- Objetivo saludable Deep Work: ≥ 25–35 % de la semana (10–14 h reales)\n- Señal de alerta en reuniones + correo: si supera el 45 %, toca auditar citas recurrentes\n\nUN AJUSTE PARA LA PRÓXIMA SEMANA:\n→ [Ej. Cancelar reunión del miércoles y mover lote de correo a las 11:30]"}
            usageTip="Haz este recuento aproximado cada dos viernes mirando los colores de tu calendario; no hace falta registrar minutos al segundo."
          />

          <EditorialTemplateCard
            title="6. Ficha estándar de delegación por resultado sin fricción"
            category="Nivel: Intermedio-Avanzado"
            accentColor="violet"
            template={"FICHA DE DELEGACIÓN CLARA\n\n• Responsable: [Nombre]\n• Contexto (por qué importa): [Objetivo de cliente o proyecto al que sirve]\n• Definición de hecho (entregable exacto): [Formato, extensión y criterios de calidad]\n• Límites y restricciones: [Presupuesto máximo, herramientas o aprobaciones necesarias]\n• Nivel de autonomía: [1: Guion exacto | 2: Traer 2 opciones | 3: Propiedad total]\n• Hito breve de revisión intermedia: [Día y hora, máx. 5–10 min]\n• Fecha de entrega final: [Día y hora exactos]"}
            usageTip="Enviar esta ficha por escrito evita malentendidos, elimina micro-gestión y ahorra correcciones de última hora."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario de Gestión del Tiempo y Foco (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="violet" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-violet-600 shrink-0" /> Preguntas Frecuentes sobre Deep Work y Productividad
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Lecturas y estudios recomendados</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://calnewport.com/blog/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Cal Newport — Ensayos sobre Deep Work, Time-Blocking y Slow Productivity <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://fortelabs.com/blog/para/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Forte Labs — Guía original del método P.A.R.A. <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://gettingthingsdone.com/what-is-gtd/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Getting Things Done — Principios de captura y aclaración <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Completa tu entorno y hábitos de enfoque:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/habitos-productivos" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-violet-600 hover:bg-violet-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Hábitos Productivos
                </Link>
                <Link href="/guias/minimalismo-digital" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-violet-700 bg-violet-100 hover:bg-violet-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Minimalismo Digital
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-03-27" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="gestion-tiempo-avanzada" category="crecimiento" />
      </main>
    </div>
  );
}
