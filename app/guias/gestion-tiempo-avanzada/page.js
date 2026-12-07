import Link from 'next/link';
import Image from 'next/image';
import {
  Clock, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Target, Activity, Compass, Brain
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
              <div className="font-black text-white text-base">6 Scripts + Semana</div>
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
            <a href="#proyectos" className="text-violet-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Plantillas y Calculadoras</a>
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
            <strong>Introducción:</strong> Nadie fabrica la hora 25 del día. Medir productividad por cuántas horas pasas delante de una pantalla confunde presencia física con impacto real. Los griegos distinguían <em>Cronos</em> (minutos lineales iguales) de <em>Kairós</em> (el momento oportuno de máxima atención y valor).
          </p>
          <CodeBlock
            code={`// Comparativa de rendimiento real por calidad atencional
const impactoJornada = {
  ochoHorasFragmentadas: "45 mensajes + 4 reuniones pasivas + 1h dispersa = avance real minimo",
  dosHorasKairos: "120 min sin interrupciones en entrega estrategica = semana encaminada"
};
console.log(impactoJornada.dosHorasKairos);`}
            language="javascript"
            title="cronos_vs_kairos.js"
          />
          <CodeBlock
            code={`// Principio de valor creado por hora de foco
const formulaImpacto = "Resultado real = Tiempo de foco x Intensidad de concentracion limpia";
console.log(formulaImpacto);`}
            language="javascript"
            title="formula_cal_newport.js"
          />
          <MistakeCard
            title="Presumir de jornadas de 11 horas cuando 6 se van en correos, chats y reuniones vacías"
            language="bash"
            wrongCode={`# "Trabajo sin parar desde las 8 hasta las 8 de la noche"`}
            errorText="La fatiga crónica desploma calidad cognitiva y multiplica errores tontos que luego toca corregir."
            fixedCode={`# Medir cada dia por 1-2 entregas concretas terminadas dentro de un horario acotado`}
            explanation="Trabajar con foco claro permite terminar antes y vivir tranquilo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Mira tu calendario de ayer y estima cuántos minutos pasaste realmente sin cambiar de ventana ni mirar alertas."
            ]}
            solutionCode={`// Pasar de 30 min limpios diarios a 90 min ya cambia completamente el nivel de tus entregables.`}
            language="javascript"
            solutionExplanation="Primero mide tu línea base honesta sin juzgarte."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-01" accentColor="violet" objective="Valorar tiempo por calidad de atención aplicada más allá de horas de silla." />

          {/* CAP 02 */}
          <h2 id="deep-work-modalidades" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-violet-600 shrink-0" /> 2. Trabajo profundo (Deep Work) y modalidades realistas según tu empleo
          </h2>
          <p>
            <strong>Introducción:</strong> No hace falta irte a una cabaña en el bosque para hacer trabajo profundo. Cal Newport describe cuatro ritmos posibles: desde retiros largos hasta la modalidad <strong>rítmica diaria</strong> (encajar 90 minutos fijos todas las mañanas antes del ruido de oficina), la más realista para casi cualquier empleo actual.
          </p>
          <CodeBlock
            code={`// Cuatro modalidades de Deep Work segun tu realidad laboral
const modalidades = {
  monastica: "Aislamiento total meses (escritores o investigadores puros)",
  bimodal: "Dias enteros aislados + dias normales de equipo",
  ritmica: "Mismo bloque fijo cada dia laboral (ej. 08:30-10:00) — LA MAS PRACTICA",
  periodistica: "Aprovechar huecos imprevistos de 45 min cambiando rapido a modo foco"
};
console.log(modalidades.ritmica);`}
            language="javascript"
            title="cuatro_modalidades_foco.js"
          />
          <CodeBlock
            code={`// Limite fisiologico diario de concentracion maxima
const techoCognitivoDiario = { principianteHoras: 1.5, entrenadoHorasMax: 4 };
console.log("Meta inicial recomendada (horas/dia):", techoCognitivoDiario.principianteHoras);`}
            language="javascript"
            title="limite_diario_foco.js"
            output="Meta inicial recomendada (horas/dia): 1.5"
          />
          <MistakeCard
            title="Intentar implementar modalidad monástica teniendo un trabajo de equipo con entregas semanales"
            language="bash"
            wrongCode={`# Desaparecer tres dias sin responder al equipo causando bloqueos a cinco compañeros`}
            errorText="Genera desconfianza y termina provocando que te prohíban bloquear agenda."
            fixedCode={`# Acordar horario sagrado rítmico temprano (ej. 08:30-10:00) visible como 'Ocupado' y estar disponible despues`}
            explanation="La previsibilidad tranquila gana apoyo inmediato del equipo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Elige cuál de las cuatro modalidades encaja con tu empleo actual y fija tu franja diaria mínima de prueba de 60 minutos."
            ]}
            solutionCode={`// Para 90 % de oficinas y autonomos, la modalidad ritmica de 08:30-10:00 es imbatible.`}
            language="javascript"
            solutionExplanation="Cuando es a la misma hora todos los días, desaparece la negociación mental diaria."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-02" accentColor="violet" objective="Elegir una modalidad realista de trabajo profundo compatible con tu equipo." />

          {/* CAP 03 */}
          <h2 id="residuo-atencion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 3. Neurobiología de la atención y el costo invisible del residuo atencional
          </h2>
          <p>
            <strong>Introducción:</strong> Sophie Leroy demostró que cada vez que miras "solo un segundo" un mensaje nuevo en mitad de una tarea compleja, parte de tu memoria operativa se queda pensando en ese mensaje nuevo durante minutos. Si miras chats cada 10 minutos, trabajas permanentemente con media capacidad mental.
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
          <CodeBlock
            code={`// Calculo sencillo de perdida por micro-interrupciones
function perdidaRealPorAvisos(avisosEnBloqueDe2Horas) {
  const minutosRecuperacionPorAviso = 10;
  return Math.min(120, avisosEnBloqueDe2Horas * minutosRecuperacionPorAviso);
}
console.log("Minutos perdidos con 6 miradas al chat:", perdidaRealPorAvisos(6));`}
            language="javascript"
            title="residuo_atencional_calculo.js"
            output="Minutos perdidos con 6 miradas al chat: 60"
          />
          <CodeBlock
            code={`// Regla fisica contra el telefono sobre la mesa
const estudioWard = "Tener el telefono bocabajo junto al teclado ya reduce capacidad cognitiva disponible; guardarlo en cajon o mochila la libera.";
console.log(estudioWard);`}
            language="javascript"
            title="telefono_fuera_vista.js"
          />
          <MistakeCard
            title="Dejar el teléfono en silencio pero encima del escritorio con pantalla hacia arriba"
            language="bash"
            wrongCode={`# Ver iluminarse la pantalla de reojo cada 4 minutos`}
            errorText="Incluso sin leer el mensaje, tu atención desvía recursos hacia la pantalla iluminada."
            fixedCode={`# Guardar telefono en bolso o mesa auxiliar durante bloques profundos`}
            explanation="Lo que sale de tu campo visual deja de competir por tu foco."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Durante tus próximos dos bloques de 45 minutos, cierra todas las pestañas de correo/mensajería y deja el móvil fuera de la mesa."
            ]}
            solutionCode={`// Notaras en menos de 15 minutos una sensacion fisica de calma y avance fluido muy distinta.`}
            language="javascript"
            solutionExplanation="Eliminar residuos desbloquea inmediatamente claridad mental."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-03" accentColor="violet" objective="Proteger memoria operativa eliminando cambios rápidos de contexto." />

          {/* CAP 04 */}
          <h2 id="captura-gtd-ligera" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 4. Captura externa fuera de la cabeza (GTD ligero sin complejidad)
          </h2>
          <p>
            <strong>Introducción:</strong> Como resumió David Allen, "tu cabeza sirve para tener ideas, no para guardarlas". Cada pendiente suelto flotando en memoria consume energía de fondo (Efecto Zeigarnik). Un sistema GTD mínimo usa captura única rápida + aclarar la siguiente acción física concreta.
          </p>
          <CodeBlock
            code={`// Cuatro pasos ligeros del flujo GTD sin complicarlo
const gtdLigero = [
  "1. CAPTURAR: anotar toda idea/recado en UN unico sitio confiable (nota rapida o libreta)",
  "2. ACLARAR: traducir vaguedades en 'proxima accion fisica' (<2 min? hazlo ya)",
  "3. ORGANIZAR: fecha en calendario si tiene dia/hora; lista 'Proximas' si es flexible",
  "4. REVISAR: vaciar la bandeja de captura una vez por semana"
];
console.log(gtdLigero.length);`}
            language="javascript"
            title="gtd_cuatro_pasos_ligero.js"
            output="4"
          />
          <CodeBlock
            code={`// Traducir tareas vagas paralizantes a acciones fisicas
function aterrizarTarea(tareaVaga) {
  const ejemplos = {
    "Impuestos": "Descargar facturas del banco de noviembre en carpeta Fiscal",
    "Coche": "Llamar al taller Lopez hoy para pedir cita de revision"
  };
  return ejemplos[tareaVaga] || "Definir verbo fisico + objeto exacto";
}
console.log(aterrizarTarea("Impuestos"));`}
            language="javascript"
            title="proxima_accion_fisica.js"
          />
          <MistakeCard
            title="Anotar recados en siete sitios distintos (post-its, WhatsApp contigo mismo, cuadernos y avisos)"
            language="bash"
            wrongCode={`# Buscar un telefono que anotaste hace tres dias entre cuatro chats y dos libretas`}
            errorText="Si no confías en encontrar tus notas, tu cerebro deja de soltar el recuerdo."
            fixedCode={`# Un maximo de 2 bandejas de entrada (1 fisica + 1 app movil) vaciadas el viernes`}
            explanation="Menos puntos de captura significa confianza mental absoluta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Haz un barrido mental de 5 minutos hoy: anota cada pendiente que flota en tu cabeza y asigna a cada uno su próxima acción física de arranque."
            ]}
            solutionCode={`// Vaciar la cabeza en papel baja de golpe la sensacion de agobio difuso.`}
            language="javascript"
            solutionExplanation="El alivio llega al saber exactamente qué harás y cuándo."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-04" accentColor="violet" objective="Vaciar memoria operativa capturando pendientes y aterrizando acciones físicas." />

          {/* CAP 05 */}
          <h2 id="metodo-para" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 5. Método PARA para organizar proyectos y archivos en cuatro carpetas
          </h2>
          <p>
            <strong>Introducción:</strong> Organizar carpetas por temas teóricos ("Finanzas", "Lecturas", "Varios") obliga a buscar cada archivo en cinco sitios al trabajar. El sistema <strong>PARA</strong> de Tiago Forte ordena toda tu vida digital por <em>acción inmediata</em> en exactamente cuatro carpetas idénticas en Drive, ordenador y notas.
          </p>
          <CodeBlock
            code={`// Exactamente 4 carpetas universales (PARA)
const estructuraPARA = {
  "1_Proyectos": "Metas activas con fecha final y entrega clara (ej. Web Cliente X, Mudanza)",
  "2_Areas": "Responsabilidades continuas sin fecha fin (ej. Salud, Contabilidad, Hogar)",
  "3_Recursos": "Temas de interes e inspiracion futura (ej. Recetas, SQL, Diseño)",
  "4_Archivo": "Todo lo terminado o pausado de las 3 anteriores (fuera de vista, buscable)"
};
console.log(Object.keys(estructuraPARA));`}
            language="javascript"
            title="estructura_carpetas_para.js"
          />
          <CodeBlock
            code={`// Regla de oro al terminar un proyecto
const archivarRapido = "En cuanto entregas un proyecto, mueve su carpeta entera a 4_Archivo para despejar 1_Proyectos.";
console.log(archivarRapido);`}
            language="javascript"
            title="mantener_proyectos_limpio.js"
          />
          <MistakeCard
            title="Dejar el Escritorio lleno de 60 archivos llamados 'Final_v2_corregido.pdf'"
            language="bash"
            wrongCode={`# Perder 10 minutos diarios abriendo archivos sin saber cual es la ultima version`}
            errorText="Suma fricción visual cada vez que enciendes el equipo."
            fixedCode={`# Nombrar AAAA-MM-DD_nombre_proyecto dentro de 1_Proyectos y moverlo a 4_Archivo al cerrar`}
            explanation="Ordenar por fecha y proyecto activo elimina la búsqueda desesperada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Crea hoy mismo las 4 carpetas principales `1_Proyectos`, `2_Areas`, `3_Recursos`, `4_Archivo` en tu nube o app de notas y mueve los archivos sueltos del escritorio."
            ]}
            solutionCode={`// Todo lo antiguo que no tocas hoy va directo a 4_Archivo sin borrar nada por miedo.`}
            language="javascript"
            solutionExplanation="Limpiar el escritorio toma 5 minutos enviando lo viejo a Archivo."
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
            <strong>Introducción:</strong> Si tienes 14 prioridades en el día, en realidad no tienes ninguna. Priorizar exige elegir con honestidad qué dos o tres tareas mueven el 80 % de tus objetivos (Pareto) y decidir conscientemente qué vas a dejar sin hacer o delegar hoy.
          </p>
          <CodeBlock
            code={`// Filtro practico en 4 cuadrantes claros
function clasificarTarea(esImportanteLargoPlazo, esUrgenteHoy) {
  if (esImportanteLargoPlazo && esUrgenteHoy) return "HACER HOY PRIMERO (crisis o cierre clave)";
  if (esImportanteLargoPlazo && !esUrgenteHoy) return "BLOQUEAR EN AGENDA (estrategia, salud, prevencion)";
  if (!esImportanteLargoPlazo && esUrgenteHoy) return "DELEGAR O ACOTAR A 15 MIN";
  return "ELIMINAR O POSPONER SIN CULPA";
}
console.log(clasificarTarea(true, false));`}
            language="javascript"
            title="matriz_decision_practica.js"
            output="BLOQUEAR EN AGENDA (estrategia, salud, prevencion)"
          />
          <CodeBlock
            code={`// Factor 1.5x contra la falacia de planificacion
function estimarRealista(horasOptimistas) {
  return Number((horasOptimistas * 1.5).toFixed(1));
}
console.log("Si calculas 4h optimistas, reserva:", estimarRealista(4), "h");`}
            language="javascript"
            title="factor_realista_1_5x.js"
            output="Si calculas 4h optimistas, reserva: 6 h"
          />
          <MistakeCard
            title="Confundir urgencia ruidosa ajena con importancia real para tu trabajo"
            language="bash"
            wrongCode={`# Atender primero lo que grita mas fuerte en el chat aunque aporte poco valor`}
            errorText="Vives apagando fuegos menores mientras se atrasan tus proyectos estratégicos."
            fixedCode={`# Proteger el cuadrante 'Importante no urgente' reservandolo cada semana en calendario`}
            explanation="La prevención semanal reduce los incendios del mes siguiente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Revisa tus tareas de esta semana, rodea las 2 que aportan ~80 % del resultado real y mueve tres recados triviales fuera de tus mañanas."
            ]}
            solutionCode={`// Recortar tareas secundarias da aire fisico inmediato a tu semana.`}
            language="javascript"
            solutionExplanation="Hacer menos cosas con mayor calidad supera a tachar mucho trivial."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-06" accentColor="violet" objective="Elegir las tareas clave de alto impacto aplicando factor realista de tiempo." />

          {/* CAP 07 */}
          <h2 id="time-blocking-iterativo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-violet-600 shrink-0" /> 7. Time-Blocking iterativo: bloques con colchones para imprevistos
          </h2>
          <p>
            <strong>Introducción:</strong> El Time-Blocking fracasa únicamente cuando la gente encadena bloques de 08:00 a 19:00 sin aire en medio: al primer retraso de 15 minutos se cae todo como fichas de dominó. La versión iterativa deja colchones reales (buffers) y se reajusta sin drama al mediodía.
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
          <CodeBlock
            code={`// Regla del 75 % de ocupacion maxima planificada
function calcularMargenDiario(horasJornada) {
  const horasPlanificables = Number((horasJornada * 0.75).toFixed(1));
  const horasBuffer = Number((horasJornada * 0.25).toFixed(1));
  return { horasPlanificables, horasBuffer };
}
console.log(calcularMargenDiario(8));`}
            language="javascript"
            title="regla_margen_75_25.js"
          />
          <CodeBlock
            code={`// Reajuste rapido al mediodia si hubo imprevisto
const reajuste = "Muevo el bloque desplazado al hueco de mañana en 10 segundos y sigo el plan nuevo sin culpa.";
console.log(reajuste);`}
            language="javascript"
            title="time_blocking_iterativo.js"
          />
          <MistakeCard
            title="Llenar el 100 % del calendario asumiendo cero incidencias, cero retrasos y energía infinita"
            language="bash"
            wrongCode={`# 8 horas seguidas sin un solo hueco de 15 minutos entre citas y bloques`}
            errorText="Un solo tráfico lento o llamada extra arruina toda tu sensación de control."
            fixedCode={`# Reservar al menos 90 min diarios repartidos en buffers de imprevistos y transiciones`}
            explanation="El aire en el calendario es lo que mantiene el plan vivo todo el mes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Bloquea tu agenda de mañana ocupando máximo 6 de las 8 horas laborales y marcando 2 bloques claros de 'Buffer / Imprevistos'."
            ]}
            solutionCode={`// Si no surge ningun imprevisto en el buffer, lo usas felizmente para adelantar lectura o cerrar antes.`}
            language="javascript"
            solutionExplanation="Es muchísimo mejor sobrar margen que ir corriendo hasta las 20:00."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-07" accentColor="violet" objective="Planificar bloques diarios dejando al menos 25 % de colchón para imprevistos." />

          {/* CAP 08 */}
          <h2 id="energia-y-cronotipos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 8. Cronotipos y gestión de energía más allá de madrugar sin sentido
          </h2>
          <p>
            <strong>Introducción:</strong> Tu cuerpo sigue ritmos ultradianos (~90 minutos de alerta seguidos de necesidad de pausa breve) y ritmos circadianos propios. Respetar tus horas de lucidez para tareas exigentes y tus horas bajas para administración multiplica el resultado sin cambiar cuántas horas trabajas.
          </p>
          <CodeBlock
            code={`// Ciclos ultradianos de trabajo + pausa fisiologica real
const cicloUltradian = {
  bloqueFocoMaxMin: 90,
  pausaObligatoriaMin: 15, // estirar, sol, agua, lejos de pantalla
  senalesBajada: ["bostezos", "releer la misma frase 3 veces", "ganas repentinas de abrir redes"]
};
console.log(cicloUltradian.senalesBajada);`}
            language="javascript"
            title="ciclos_ultradianos_90_15.js"
          />
          <CodeBlock
            code={`// Ajuste a cronotipo matutino vs vespertino
function ubicarBloqueDificil(cronotipo) {
  if (cronotipo === "vespertino") return "16:30–19:00 o media mañana (evitar forzar 05:30)";
  return "08:30–11:00 antes de reuniones";
}
console.log(ubicarBloqueDificil("vespertino"));`}
            language="javascript"
            title="respetar_cronotipo.js"
          />
          <MistakeCard
            title="Quitarte horas de sueño para intentar levantarte a las 05:00 siguiendo modas de internet"
            language="bash"
            wrongCode={`# Acostarte a medianoche y sonar alarma a las 05:00 durmiendo 5 horas`}
            errorText="La deuda crónica de sueño destruye exactamente la atención ejecutiva que querías aprovechar."
            fixedCode={`# Proteger 7-8 horas de descanso nocturno y ubicar trabajo profundo en tu pico natural`}
            explanation="El sueño completo es el multiplicador número uno del rendimiento."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Cuando notes las primeras señales de valle de energía tras 80–90 minutos seguidos, párate 10 minutos sin mirar el teléfono."
            ]}
            solutionCode={`// Caminar 5 minutos o mirar luz natural recupera la atencion mucho mas rapido que seguir forzado.`}
            language="javascript"
            solutionExplanation="Descansar antes de fundirte mantiene el ritmo parejo toda la tarde."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-08" accentColor="violet" objective="Alinear trabajo difícil con ciclos ultradianos y cronotipo real." />

          {/* CAP 09 */}
          <h2 id="lotes-comunicacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 9. Procesar correo y mensajería por lotes en ventanas acotadas
          </h2>
          <p>
            <strong>Introducción:</strong> Responder cada email conforme entra convierte tu jornada en un ping-pong reactivo. Abrir mensajería en tres ventanas fijas de 20–30 minutos mantiene excelente nivel de respuesta sin destrozar tus bloques creativos.
          </p>
          <CodeBlock
            code={`// Regla de 4 decisiones por correo dentro de la ventana de lote
const procesarEmail = {
  1_responderMenos2Min: "Contestar ahora mismo y archivar",
  2_requiereAccionLarga: "Pasar a lista de tareas con fecha y archivar correo",
  3_delegadoEnEspera: "Etiqueta 'Esperando' y revisar viernes",
  4_soloReferenciaOBasura: "Archivar en PARA o dar de baja newsletter"
};
console.log(Object.keys(procesarEmail).length);`}
            language="javascript"
            title="procesar_bandeja_4_salidas.js"
            output="4"
          />
          <CodeBlock
            code={`// Expectativa transparente con equipo o clientes
const notaFirma = "Reviso correos a las 11:30 y 16:30 para cuidar entregas; ante urgencia real, llamada directa.";
console.log(notaFirma);`}
            language="javascript"
            title="comunicar_ventanas_correo.js"
          />
          <MistakeCard
            title="Dejar 300 correos 'marcados como no leídos' en la bandeja de entrada como recordatorio"
            language="bash"
            wrongCode={`# Usar el correo de entrada mezclando publicidad, recibos y entregas urgentes`}
            errorText="Cada vez que abres la bandeja re-lees diez veces los mismos asuntos viejos."
            fixedCode={`# Vaciar bandeja cada lote moviendo tareas reales a tu calendario o lista GTD`}
            explanation="Una bandeja de entrada es buzón de recepción, no mesa de trabajo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Date de baja hoy mismo de 5 boletines promocionales que borras sin abrir cada semana y fija tus 3 horas diarias de lote."
            ]}
            solutionCode={`// Reducir ruido de entrada es la mejora permanente mas rapida en correo electronico.`}
            language="javascript"
            solutionExplanation="Menos correo entrante equivale a más calma semanal."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-09" accentColor="violet" objective="Agrupar mensajería en lotes acotados vaciando bandeja hacia acciones reales." />

          {/* CAP 10 */}
          <h2 id="auditoria-reuniones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 10. Auditoría de reuniones: cancelar citas sin agenda ni decisión clara
          </h2>
          <p>
            <strong>Introducción:</strong> Muchas semanas se destruyen con cinco llamadas recurrentes de "puesta en común" de 60 minutos donde solo hablan dos personas y cinco miran en silencio. Poner reglas amables antes de aceptar citas devuelve tardes enteras al equipo.
          </p>
          <CodeBlock
            code={`// Politica practica de 3 preguntas antes de aceptar o convocar
function aprobarReunion(tieneDecisionOProblema, tieneAgendaPrevia, requiereTuRolActivo) {
  return tieneDecisionOProblema && tieneAgendaPrevia && requiereTuRolActivo;
}
console.log("Asistir en vivo:", aprobarReunion(false, true, true));`}
            language="javascript"
            title="filtro_asistencia_reuniones.js"
            output="Asistir en vivo: false"
          />
          <CodeBlock
            code={`// Alternativa elegante para declinar llamada sin roces
const declinarCortes = "Para no atrasar la entrega de hoy, te dejo mis notas escritas en el documento y leo el acta al cierre.";
console.log(declinarCortes);`}
            language="javascript"
            title="declinar_reunion_con_aporte.js"
          />
          <MistakeCard
            title="Aceptar automáticamente reuniones de 60 minutos solo porque el calendario marca media o una hora por defecto"
            language="bash"
            wrongCode={`# "Poner un bloque de 1 hora para revisar 2 dudas rapidas"`}
            errorText="Por la Ley de Parkinson, cualquier reunión dura todo el hueco reservado."
            fixedCode={`# Ajustar predeterminado a 25 o 45 minutos dejando 5-15 min de respiro antes del bloque siguiente`}
            explanation="Reuniones de 25 minutos obligan a ir con los deberes hechos y decidir pronto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Revisa tus reuniones recurrentes de esta semana y propón convertir al menos una en actualización escrita semanal."
            ]}
            solutionCode={`// Recuperar 1 hora de equipo a la semana equivale a mas de 45 horas anuales liberadas por persona.`}
            language="javascript"
            solutionExplanation="Cuidar el calendario colectivo multiplica capacidad de entrega."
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
            <strong>Introducción:</strong> Cuando pospones una tarea durante días, casi siempre ocurre por exceso de ambición inicial ("tengo que terminarlo perfecto hoy") o ambigüedad del arranque. Acotar un bloque de 15 minutos con el objetivo explícito de hacer solo un borrador feo rompe el muro psicológico.
          </p>
          <CodeBlock
            code={`// Metodo del temporizador inverso: solo compromiso de 15 minutos
const desbloqueo15Min = [
  "1. Elegir solo un sub-archivo o seccion minima",
  "2. Poner reloj 15 min y trabajar sin corregir estilo",
  "3. Al sonar, elegir libremente seguir otros 15 o parar con avance hecho"
];
console.log(desbloqueo15Min[0]);`}
            language="javascript"
            title="desbloqueo_15_minutos.js"
          />
          <MistakeCard
            title="Esperar a 'sentirse inspirado' o tener cuatro horas libres seguidas para empezar un proyecto grande"
            language="bash"
            wrongCode={`# Posponer un ensayo o reforma toda la semana esperando el sabado vacio perfecto`}
            errorText="La inspiración suele llegar a los diez minutos de haber empezado, rara vez antes."
            fixedCode={`# Atacar con micro-bloques de 20-30 minutos entre semana para tener el esqueleto avanzado`}
            explanation="Arrancar mal en 15 minutos vale infinitamente más que planificar perfecto en la cabeza."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Toma tu pendiente más antiguo de la lista, fija 15 minutos hoy en reloj y saca únicamente el primer esquema imperfecto."
            ]}
            solutionCode={`// Una vez creado el esquema base, retomarlo mañana es tres veces mas ligero.`}
            language="javascript"
            solutionExplanation="La fricción vive casi toda en el primer 10 % del trabajo."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-11" accentColor="violet" objective="Romper parálisis de perfeccionismo arrancando borradores acotados en tiempo." />

          {/* CAP 12 */}
          <h2 id="delegacion-automatizacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 12. Delegación clara y automatización sensata de tareas repetitivas
          </h2>
          <p>
            <strong>Introducción:</strong> No todo lo que sabes hacer deberías hacerlo tú personalmente cada semana. Antes de optimizar un minuto en una tarea mecánica, pregúntate: ¿podría eliminarse, automatizarse con una plantilla o delegarse claramente?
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
          <CodeBlock
            code={`// Ficha de 4 datos para delegar sin idas y vueltas
const fichaDelegacion = {
  porQueImporta: "Contexto breve del cliente o meta",
  definicionDeHecho: "Archivo X revisado con cifras cuadradas",
  restricciones: "Presupuesto maximo / no publicar sin OK legal",
  revisionIntermedia: "Check rapido de 5 min el miercoles a las 12:00"
};
console.log(fichaDelegacion.revisionIntermedia);`}
            language="javascript"
            title="ficha_delegacion_clara.js"
          />
          <MistakeCard
            title="Creer que 'tardo menos haciéndolo yo' cada semana durante tres años seguidos"
            language="bash"
            wrongCode={`# Seguir haciendo a mano un reporte semanal de 45 min por no enseñar una sola vez`}
            errorText="Ahorraste 30 minutos hoy a costa de perder 110 horas en los próximos tres años."
            fixedCode={`# Grabar video corto de 5 min explicando el proceso mientras lo haces una vez y pasarlo`}
            explanation="Grabar un tutorial rápido convierte una explicación única en documento reutilizable."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Identifica una tarea repetitiva semanal tuya de más de 20 minutos y documenta los 5 pasos en una plantilla o checklist reutilizable."
            ]}
            solutionCode={`// Tener plantillas prehechas ahorra memoria incluso cuando sigues ejecutando tu la tarea.`}
            language="javascript"
            solutionExplanation="Estandarizar primero facilita después delegar o automatizar."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-12" accentColor="violet" objective="Liberar horas mediante plantillas repetibles y delegación por contexto claro." />

          {/* CAP 13 */}
          <h2 id="ritual-cierre" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 13. Ritual de cierre de jornada para apagar la mente al terminar
          </h2>
          <p>
            <strong>Introducción:</strong> El mayor robo de tiempo moderno ocurre fuera de horario, cuando sigues cenando con la mente repasando pendientes por miedo a olvidar algo el lunes (Efecto Zeigarnik). Un ritual de cierre de 5 minutos le demuestra a tu cerebro que todo quedó anotado a salvo hasta mañana.
          </p>
          <CodeBlock
            code={`// Secuencia de cierre diario en 5 minutos exactos
const ritualCierre = [
  "1. Ultimo vistazo al correo por si hubiera urgencia real critica",
  "2. Pasar pendientes sueltos a lista de mañana con su primer paso fisico",
  "3. Elegir ya la prioridad 1 de mañana a las 09:00",
  "4. Cerrar pestañas laborales y decir en voz alta o mentalmente: 'Cierre completado'"
];
console.log("Pasos cierre:", ritualCierre.length);`}
            language="javascript"
            title="ritual_cierre_5_min.js"
            output="Pasos cierre: 4"
          />
          <MistakeCard
            title="Dejar el correo abierto en segundo plano mientras cenas o miras una película"
            language="bash"
            wrongCode={`# "Solo echo un ojo rapido antes de dormir a ver si contesto algo alguien"`}
            errorText="Un solo correo tenso a las 22:30 arruina la calidad de tus primeras horas de sueño sin resolver nada hasta mañana."
            fixedCode={`# Cierre firme a hora pactada; si no eres servicio de guardias, esperar a las 08:30`}
            explanation="Descansar de verdad por la noche te devuelve foco nítido por la mañana."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Ejecuta hoy el ritual de cierre de 4 pasos 10 minutos antes de tu hora límite y observa cómo baja el repaso mental nocturno."
            ]}
            solutionCode={`// Dejar ya definida la prioridad numero 1 de mañana elimina la inercia matinal de las 09:00.`}
            language="javascript"
            solutionExplanation="Cierras hoy en paz y arrancas mañana sin dudas."
          />
          <ChapterCompleteButton guideSlug="gestion-tiempo-avanzada" chapterId="tie-13" accentColor="violet" objective="Cortar el arrastre mental laboral mediante un ritual breve de cierre." />

          {/* CAP 14 */}
          <h2 id="ocio-activo-descanso" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-violet-600 shrink-0" /> 14. Ocio activo y descanso restaurador como base del rendimiento
          </h2>
          <p>
            <strong>Introducción:</strong> Tratar el tiempo libre únicamente como sobras agotadas para mirar pantallas pasivamente deja la mente embotada. El <strong>ocio activo</strong> (mover el cuerpo, cocinar algo rico, tocar un instrumento, charlar en persona, leer ficción) recarga profundamente los circuitos de atención.
          </p>
          <CodeBlock
            code={`// Planificar ocio de calidad con la misma intencion que el trabajo
const menuOcioActivo = {
  entreSemana_30min: ["caminar sin auriculares", "leer novela en papel", "preparar cena tranquila"],
  finDeSemana: ["salida a naturaleza", "deporte social", "proyecto manual sin metricas ni jefe"]
};
console.log(menuOcioActivo.entreSemana_30min);`}
            language="javascript"
            title="ocio_activo_restaurador.js"
          />
          <MistakeCard
            title="Convertir todos tus hobbies en negocios paralelos monetizados con métricas y estrés"
            language="bash"
            wrongCode={`# Obligarte a subir tres videos semanales de tu aficion para monetizarla`}
            errorText="Deja cero zonas libres de evaluación y acaba quemando también tu descanso."
            fixedCode={`# Conservar al menos una actividad hecha puramente por disfrute sin buscar rendimiento ni dinero`}
            explanation="El descanso genuino sin productividad es gasolina pura para tu claridad laboral."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Reserva dos franjas concretas esta semana en tu calendario personal para una actividad analógica que disfrutes sin pantallas."
            ]}
            solutionCode={`// Cuando ya hay plan concreto para las 19:00, cierras el trabajo puntual mucho mas facil.`}
            language="javascript"
            solutionExplanation="Un compromiso personal concreto protege la hora de salida mejor que la buena intención."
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
            <strong>Introducción:</strong> Tu semana ideal no es una agenda militar imposible, sino una plantilla flexible: bloques profundos protegidos en tus horas pico, reuniones agrupadas por bloques, buffers reales y revisión de 15 minutos cada viernes para limpiar e iniciar el lunes en calma.
          </p>
          <CodeBlock
            code={`// Estructura semanal equilibrada realista
const semanaModelo = {
  mananas: "Bloque profundo 90 min antes de llamadas + lote correo 11:30",
  tardes: "Reuniones agrupadas + buffer imprevistos + tareas operativas",
  viernes_15min: "Vaciar captura, archivar PARA, celebrar 2 logros, fijar Top 3 del lunes"
};
console.log(semanaModelo.viernes_15min);`}
            language="javascript"
            title="semana_modelo_equilibrada.js"
          />
          <MistakeCard
            title="Abandonar todo el sistema cuando una semana atípica rompe tu plantilla"
            language="bash"
            wrongCode={`# "Esta semana con tantos viajes no pude hacer bloques, la gestion del tiempo no sirve para mi"`}
            errorText="Una plantilla modelo es brújula para volver cuando pasa la tormenta, no uniforme obligatorio."
            fixedCode={`# En semanas caoticas proteger solo 1 bloque de 45 min y retomar normal el lunes siguiente`}
            explanation="La consistencia a lo largo del año gana siempre."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Dibuja hoy tu plantilla de semana modelo en tu calendario definiendo franja profunda habitual, ventanas de correo y revisión de viernes."
            ]}
            solutionCode={`// Probar dos semanas seguidas y ajustar segun tu realidad real consolida el sistema.`}
            language="javascript"
            solutionExplanation="Un sistema adaptado a tu vida real se mantiene casi sin esfuerzo."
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
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 6 Plantillas y Scripts de Gestión de Tiempo
          </h2>
          <p className="text-slate-600 mb-8">
            Herramientas prácticas en JavaScript y JSON para calcular presupuestos realistas de tiempo, estructurar carpetas PARA, filtrar reuniones y cerrar la semana laboral.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora de tiempo realista con factor 1,5× y buffer</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function planificarDia(horasJornada, horasEstimadasOptimistas) {
  const horasRealesNecesarias = Number((horasEstimadasOptimistas * 1.5).toFixed(1));
  const capacidadPlanificable = Number((horasJornada * 0.75).toFixed(1));
  return {
    horasRealesNecesarias,
    cabeEnJornadaConBuffer: horasRealesNecesarias <= capacidadPlanificable
  };
}
console.log(planificarDia(8, 3.5));`}
              language="javascript"
              title="proyecto_1_calculadora_buffer.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Mapa JSON de estructura de carpetas PARA</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "1_Proyectos": ["2026-12_Web_Corporativa", "2026-12_Presupuesto_Q1"],
  "2_Areas": ["Finanzas_Personales", "Salud_Y_Deporte", "Operaciones_Equipo"],
  "3_Recursos": ["Plantillas_Informes", "Notas_Lecturas"],
  "4_Archivo": ["2026-10_Campaña_Otono_Cerrada"]
}`}
              language="json"
              title="proyecto_2_mapa_para.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Clasificador de tareas en Matriz de Decisión Práctica</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function decidirCuadrante(impactaEnMeta80_20, venceHoy) {
  if (impactaEnMeta80_20 && venceHoy) return "BLOQUE 1 HOY";
  if (impactaEnMeta80_20) return "AGENDAR EN PICO ENERGETICO";
  if (venceHoy) return "LOTE RAPIDO O DELEGAR";
  return "ELIMINAR / ARCHIVAR";
}
console.log(decidirCuadrante(true, false));`}
              language="javascript"
              title="proyecto_3_matriz_pareto.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Plantilla JSON de Ritual de Cierre Diario (5 min)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "horaLimiteCierre": "18:30",
  "vaciarCaptura": "Pasar notas del escritorio al gestor unico",
  "prioridadNumero1Manana": "Bloque 09:00-10:30: Redactar propuesta fase B",
  "desconexion": "Silenciar avisos laborales y salir a caminar 20 min"
}`}
              language="json"
              title="proyecto_4_ritual_cierre.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Auditor semanal del equilibrio Deep Work vs Superficial</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function auditarSemana(horasFocoProfundo, horasReunionesYCorreo, horasTotales = 40) {
  const pctProfundo = Math.round((horasFocoProfundo / horasTotales) * 100);
  const alertaReuniones = horasReunionesYCorreo > horasTotales * 0.45;
  return { porcentajeProfundo: pctProfundo + "%", excesoReuniones: alertaReuniones };
}
console.log(auditarSemana(12, 16, 40));`}
              language="javascript"
              title="proyecto_5_auditor_foco_semanal.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Generador de encargo claro para delegación sin fricción</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function crearFichaDelegacion(responsable, entregableExacto, contexto, limite, fechaCheck, fechaFinal) {
  return {
    responsable,
    definicionDeHecho: entregableExacto,
    proposito: contexto,
    limites: limite,
    hitoRevision: fechaCheck,
    entregaFinal: fechaFinal
  };
}
console.log(crearFichaDelegacion("Elena", "Tabla comparativa 3 proveedores", "Renovar contrato anual", "Maximo 300€/mes", "Miercoles 12:00", "Viernes 14:00"));`}
              language="javascript"
              title="proyecto_6_ficha_delegacion.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario de Gestión del Tiempo y Foco (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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
