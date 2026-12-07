import Link from 'next/link';
import Image from 'next/image';
import {
  Heart, ChevronLeft, BookOpen, Brain, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Moon, Activity, Users, Wind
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
  title: "Bienestar Mental desde Cero: Gestión del Estrés, Regulación Emocional y Hábitos (2026)",
  description: "Guía divulgativa de bienestar psicológico en 15 capítulos: estrés agudo vs crónico, sistema nervioso, respiración fisiológica, TCC/ACT básico, sueño y ánimo, límites claros, prevención de burnout y 6 protocolos prácticos.",
  openGraph: {
    title: "Bienestar Mental desde Cero: Gestión del Estrés, Regulación Emocional y Hábitos (2026)",
    description: "Herramientas psicológicas basadas en evidencia para manejar el estrés cotidiano, cuidar tus límites y saber cuándo buscar apoyo clínico.",
    url: "https://aldiadetodo.com/guias/bienestar-mental",
    type: "article",
    images: [{ url: '/images/guias/bienestar.png' }]
  },
  alternates: { canonical: '/guias/bienestar-mental' },
};

const chapters = [
  { id: "01", label: "Estrés agudo útil frente a estrés crónico agotador: entender la respuesta", href: "#estres-agudo-cronico" },
  { id: "02", label: "Cómo responde el sistema nervioso: activación simpática y freno parasimpático", href: "#sistema-nervioso-autonomo" },
  { id: "03", label: "Respiración fisiológica y regulación somática en menos de dos minutos", href: "#regulacion-somatica" },
  { id: "04", label: "Pensamientos automáticos, catastrofismo y reencuadre cognitivo (TCC)", href: "#pensamientos-tcc" },
  { id: "05", label: "Aceptación, defusión y acción guiada por valores ante la ansiedad (ACT)", href: "#enfoque-act-valores" },
  { id: "06", label: "El triángulo invisible del ánimo: sueño, movimiento físico y luz natural", href: "#sueno-movimiento-animo" },
  { id: "07", label: "Higiene de atención y reducción de sobrecarga informativa o digital", href: "#sobrecarga-digital" },
  { id: "08", label: "Establecer límites saludables en trabajo y relaciones sin sentir culpa", href: "#limites-saludables" },
  { id: "09", label: "Detectar a tiempo el agotamiento laboral (burnout) frente al cansancio normal", href: "#prevencion-burnout" },
  { id: "10", label: "Calidad de vínculos sociales y antídotos cotidianos frente al aislamiento", href: "#vinculos-y-apoyo" },
  { id: "11", label: "Autocompasión realista frente a autocrítica feroz paralizante", href: "#autocompasion-realista" },
  { id: "12", label: "Diario estructurado y descarga cognitiva de preocupaciones nocturnas", href: "#descarga-cognitiva" },
  { id: "13", label: "Propósito cotidiano y micrometas alcanzables en etapas difíciles", href: "#micrometas-proposito" },
  { id: "14", label: "Cuándo pedir ayuda clínica: psicoterapia basada en evidencia y salud profesional", href: "#ayuda-profesional-clinica" },
  { id: "15", label: "Sistema semanal de mantenimiento emocional y revisión preventiva", href: "#sistema-semanal-bienestar" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Biología del Estrés y Herramientas Mentales",
    subtitle: "Estrés agudo vs crónico, sistema nervioso, respiración, TCC y ACT",
    chapters: [
      { id: "bie-01", num: "01", label: "Estrés agudo vs crónico", href: "#estres-agudo-cronico" },
      { id: "bie-02", num: "02", label: "Sistema nervioso autónomo", href: "#sistema-nervioso-autonomo" },
      { id: "bie-03", num: "03", label: "Regulación somática", href: "#regulacion-somatica" },
      { id: "bie-04", num: "04", label: "Pensamientos (TCC)", href: "#pensamientos-tcc" },
      { id: "bie-05", num: "05", label: "Aceptación y valores (ACT)", href: "#enfoque-act-valores" },
    ],
  },
  {
    levelNumber: 2,
    title: "Cuerpo, Límites y Vínculos",
    subtitle: "Sueño y movimiento, sobrecarga digital, límites, burnout y red social",
    chapters: [
      { id: "bie-06", num: "06", label: "Sueño, luz y ejercicio", href: "#sueno-movimiento-animo" },
      { id: "bie-07", num: "07", label: "Higiene digital", href: "#sobrecarga-digital" },
      { id: "bie-08", num: "08", label: "Límites sin culpa", href: "#limites-saludables" },
      { id: "bie-09", num: "09", label: "Señales de burnout", href: "#prevencion-burnout" },
      { id: "bie-10", num: "10", label: "Vínculos y comunidad", href: "#vinculos-y-apoyo" },
    ],
  },
  {
    levelNumber: 3,
    title: "Autocuidado Profundo y Apoyo Clínico",
    subtitle: "Autocompasión práctica, escritura de descarga, micrometas y ayuda profesional",
    chapters: [
      { id: "bie-11", num: "11", label: "Autocompasión práctica", href: "#autocompasion-realista" },
      { id: "bie-12", num: "12", label: "Descarga cognitiva", href: "#descarga-cognitiva" },
      { id: "bie-13", num: "13", label: "Micrometas y sentido", href: "#micrometas-proposito" },
      { id: "bie-14", num: "14", label: "Ayuda profesional real", href: "#ayuda-profesional-clinica" },
    ],
  },
  {
    levelNumber: 4,
    title: "Mantenimiento Emocional Semanal",
    subtitle: "Rutina de prevención sencilla y check-in semanal",
    chapters: [
      { id: "bie-15", num: "15", label: "Plan semanal preventivo", href: "#sistema-semanal-bienestar" },
    ],
  },
];

const glossaryTerms = [
  { term: "Estrés Agudo vs Crónico", definition: "El agudo moviliza energía breve ante un desafío puntual y cede tras resolverlo; el crónico mantiene alerta constante sin fase de recuperación.", example: "Exposición puntual vs presión laboral meses seguidos" },
  { term: "Sistema Nervioso Simpático", definition: "Rama autónoma encargada de activar ritmo cardíaco, atención y alerta rápida ante exigencias o amenazas percibidas.", example: "Palpitaciones previas a una entrevista" },
  { term: "Sistema Nervioso Parasimpático", definition: "Rama encargada de descanso, digestión, reparación tisular y calma fisiológica tras superar un factor estresante.", example: "Exhalación prolongada activa freno vagal" },
  { term: "Suspiro Fisiológico", definition: "Técnica respiratoria rápida (doble inhalación nasal seguida de exhalación lenta prolongada por la boca) que reduce activación aguda.", example: "3–5 repeticiones en 45 segundos" },
  { term: "Rumiación Cognitiva", definition: "Bucle repetitivo y pasivo dando vueltas al mismo problema o arrepentimiento pasado sin avanzar hacia ninguna acción útil.", example: "Repasar a las 2 AM una frase dicha ayer" },
  { term: "Reestructuración Cognitiva (TCC)", definition: "Habilidad de Terapia Cognitivo-Conductual para identificar pensamientos automáticos distorsionados y contrastarlos con hechos objetivos.", example: "Cambiar 'siempre fallo' por 'esta parte falló y se corrige'" },
  { term: "Defusión Cognitiva (ACT)", definition: "Observar un pensamiento ansioso como un evento mental pasajero ('estoy teniendo el pensamiento de que...') en lugar de una verdad literal.", example: "Tomar distancia de una predicción catastrófica" },
  { term: "Terapia de Aceptación y Compromiso (ACT)", definition: "Enfoque psicológico basado en evidencia centrado en aceptar sensaciones incómodas sin luchar contra ellas mientras actúas conforme a tus valores.", example: "Hablar en público sintiendo nervios pero valorando tu mensaje" },
  { term: "Burnout (Desgaste Profesional)", definition: "Síndrome ocupacional reconocido por la OMS caracterizado por agotamiento extremo, cinismo/distanciamiento emocional y pérdida de eficacia.", example: "No se arregla con un fin de semana de descanso" },
  { term: "Límites Asertivos", definition: "Comunicación clara y respetuosa de hasta dónde llega tu tiempo, energía y disponibilidad sin agresividad ni excusas excesivas.", example: "No responder mensajes laborales después de las 19:00" },
  { term: "Autocompasión (Kristin Neff)", definition: "Tratarte ante un error con la misma amabilidad práctica y realista con que hablarías a un buen amigo, sin autoindulgencia vacía ni crueldad.", example: "Corregir el fallo sin insultarte durante horas" },
  { term: "Descarga Cognitiva (Brain Dump)", definition: "Escribir en papel todas las tareas, temores y asuntos abiertos antes de dormir para liberar la memoria de trabajo.", example: "Lista cerrada de 5 minutos a las 21:00" },
  { term: "Sobrecarga Informativa (Doomscrolling)", definition: "Consumo compulsivo y prolongado de noticias negativas o redes sociales que amplifica sensación de amenaza sin aportar control real.", example: "Limitar noticias a 1 ventana fija diurna" },
  { term: "Activación Conductual", definition: "Principio clínico donde pequeñas acciones concretas (salir a caminar, llamar a un amigo, ordenar un cajón) preceden y mejoran el ánimo, no al revés.", example: "Actuar pequeño antes de esperar motivación" },
  { term: "Grounding (Anclaje Sensorial 5-4-3-2-1)", definition: "Ejercicio atencional que conecta con el entorno físico presente mediante vista, tacto, oído, olfato y gusto durante picos de ansiedad.", example: "Nombrar 5 objetos visibles y 4 texturas reales" },
  { term: "Ventana de Tolerancia", definition: "Franja de activación fisiológica en la que puedes pensar con claridad, sentir emociones y responder con flexibilidad sin colapsar ni desbordarte.", example: "Dormir bien y comer a tiempo amplían la ventana" },
  { term: "Variabilidad Cardíaca (HRV)", definition: "Variación natural en milisegundos entre latidos cardíacos asociada a equilibrio autonómico y capacidad de recuperación ante estrés.", example: "Baja tras alcohol, fiebre o estrés sostenido" },
  { term: "Psicoterapia Basada en Evidencia", definition: "Intervención clínica ejercida por psicólogo sanitario o psiquiatra titulado aplicando protocolos validados como TCC, ACT, EMDR o terapia interpersonal.", example: "Buscar ayuda temprana ahorra meses de deterioro" },
];

const faqs = [
  {
    q: "¿Tener ansiedad ocasional significa que tengo un trastorno psicológico?",
    a: "No necesariamente. La ansiedad y el estrés agudo son respuestas biológicas normales ante incertidumbre, exámenes, cambios laborales o riesgos reales. Empieza a requerir valoración profesional cuando es desproporcionada, persiste semanas seguidas o interfiere claramente con tu sueño, trabajo o relaciones."
  },
  {
    q: "¿Por qué a veces siento cansancio mental extremo aunque no hice esfuerzo físico?",
    a: "Mantener vigilancia continua (notificaciones, multitarea constante, preocupaciones abiertas en bucle y falta de sueño reparador) consume energía atencional sostenida. El cerebro también necesita descansos reales sin estímulos de pantalla para recuperarse."
  },
  {
    q: "¿Las técnicas de respiración eliminan los problemas que causan mi estrés?",
    a: "No resuelven por sí solas una deuda o un conflicto laboral, pero sí bajan en 60–120 segundos el pico fisiológico de alarma para que tu corteza prefrontal recupere claridad y decidas mejor qué límite poner o qué paso práctico dar."
  },
  {
    q: "¿El pensamiento positivo forzado ('todo saldrá perfecto') funciona para la ansiedad?",
    a: "Raramente ayuda forzar optimismo irreal porque tu mente detecta la falsedad y responde con más duda. Funciona mucho mejor el reencuadre realista ('esto es difícil ahora mismo, pero qué parte pequeña sí controlo hoy') o la defusión de ACT."
  },
  {
    q: "¿Cómo distingo agotamiento laboral (burnout) de simplemente haber tenido una semana pesada?",
    a: "Una semana dura mejora tras dos noches buenas de sueño y un fin de semana tranquilo. En el burnout, tras descansar el domingo sigues sintiendo agotamiento profundo, cinismo hacia tu trabajo, niebla mental y sensación de no poder más."
  },
  {
    q: "¿Qué hago si no tengo ganas de hacer absolutamente nada y espero a 'sentirme motivado'?",
    a: "En psicología clínica se usa la activación conductual: la acción pequeña suele preceder a la motivación, no al revés. Comprométete solo con 5 minutos de una micro-acción (caminar alrededor de la manzana, ducharte, enviar un mensaje corto) sin exigir entusiasmo previo."
  },
  {
    q: "¿Cuándo debo acudir sin demora a un profesional de salud mental o servicios de ayuda?",
    a: "Siempre que el malestar dure varias semanas limitando tu vida diaria, sufras ataques de pánico recurrentes, insomnio persistente, abuso de alcohol/sustancias para sobrellevar el día, o pensamientos de desesperanza o autolesión (en caso de urgencia acude inmediatamente a emergencias o líneas telefónicas locales de ayuda)."
  },
  {
    q: "¿La meditación sirve para todo el mundo o puede resultar incómoda al principio?",
    a: "Aunque es útil para mucha gente, sentarse en silencio con los ojos cerrados puede intensificar pensamientos intrusivos en picos altos de ansiedad. En esos casos funcionan mucho mejor prácticas activas como caminar al aire libre, respiración guiada breve o anclaje sensorial con ojos abiertos."
  },
];

export default function GuiaBienestarMental() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Bienestar Mental desde Cero: Gestión del Estrés, Regulación Emocional y Hábitos (2026)',
    description: 'Guía divulgativa en 15 capítulos sobre manejo de estrés, sistema nervioso, TCC/ACT básico, sueño, límites saludables, prevención de burnout y cuidado continuo.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-06',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/bienestar-mental',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-rose-50 to-white py-20 md:py-24 border-b border-rose-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-rose-700 hover:text-rose-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-rose-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-rose-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-rose-200 rotate-3 border-4 border-white">
              <Heart className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Bienestar Mental <span className="text-rose-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Herramientas claras para días exigentes: 15 capítulos paso a paso sobre respuesta al estrés, regulación somática, manejo de pensamientos, límites saludables, prevención del burnout y 6 protocolos prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Brain className="w-4 h-4 text-rose-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Wind className="w-4 h-4 text-rose-600" /> Regulación + Límites</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Users className="w-4 h-4 text-rose-600" /> 6 protocolos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-rose-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Bienestar Mental desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/bienestar.png" alt="Guía educativa sobre bienestar mental, regulación del estrés y hábitos saludables" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y clínico (YMYL):</strong> Esta guía ofrece herramientas divulgativas generales basadas en psicología de la salud y hábitos cotidianos; no sustituye evaluación, diagnóstico ni psicoterapia de un profesional de la salud mental o psiquiatría. Ante malestar persistente, deterioro funcional o crisis emocional aguda, busca atención clínica o acude a los servicios de ayuda y emergencias de tu localidad.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-rose-500 pl-6 bg-rose-50/70 py-6 rounded-r-3xl pr-6">
            Cuidar el bienestar mental no significa estar alegre el cien por cien del tiempo ni eliminar toda preocupación. Consiste en entender cómo reacciona tu cuerpo bajo presión, recuperar serenidad práctica, poner límites claros antes de quemarte y apoyarte en vínculos y profesionales cuando hace falta.
          </p>

          <GuideProgressIndex guideSlug="bienestar-mental" levels={levels} accentColor="rose" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-rose-50 border border-rose-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Biología del Estrés y Herramientas Mentales</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: estrés agudo vs crónico, sistema nervioso, respiración, TCC y ACT.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="estres-agudo-cronico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600 shrink-0" /> 1. Estrés agudo útil frente a estrés crónico agotador: entender la respuesta
          </h2>
          <p>
            <strong>Introducción:</strong> El estrés nació para salvarnos de peligros puntuales liberando energía y foco temporal. El problema moderno aparece cuando presiones abstractas continuas (bandeja llena, deudas, incertidumbre) activan ese mismo interruptor cada día sin dejar espacio para la fase de recuperación.
          </p>
          <CodeBlock
            code={`// Ecuacion simple del desgaste cotidiano:
// Carga Diaria Alta + Fases Reales de Recuperacion = Resiliencia y Adaptacion
// Carga Diaria Alta + Cero Desconexion Nocturna   = Agotamiento Cronico
const carga = 8, recuperacionHoras = 2;
console.log("Balance diario suficiente?:", recuperacionHoras >= 2 && carga <= 8);`}
            language="javascript"
            title="ecuacion_estres_recuperacion.js"
            output="Balance diario suficiente?: true"
          />
          <CodeBlock
            code={`// Tres senales fisicas tempranas de estres acumulado (antes de explotar):
// 1. Mandibula apretada / hombros elevados sin darte cuenta
// 2. Despertar cansado o irritabilidad desproporcionada ante detalles menores
// 3. Dificultad para leer 1 pagina seguida sin saltar de pensamiento`}
            language="javascript"
            title="senales_tempranas_estres.js"
          />
          <MistakeCard
            title="Intentar eliminar toda fuente de estrés como única solución en lugar de proteger bloques de recuperación"
            language="javascript"
            wrongCode={`// "Cuando termine este trimestre de trabajo ya descansare" (llevas 3 anos diciendo eso)`}
            errorText="La vida moderna rara vez queda en calma absoluta; posponer el descanso consolida el desgaste."
            fixedCode={`// Introducir micro-pausas diarias reales (15 min sin pantalla + cierre horario claro)`}
            explanation="La recuperación pequeña todos los días evita tener que parar por colapso meses después."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Puntúa del 1 al 10 tu nivel promedio de tensión física esta semana e identifica cuál de las tres señales tempranas aparece más en ti."
            ]}
            solutionCode={`// Observa tus hombros y mandíbula tres veces al día (ej. al sentarte a comer): suéltalos conscientemente 5 segundos.`}
            language="javascript"
            solutionExplanation="Detectar tensión corporal temprana es la alarma más rápida del organismo."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-01" accentColor="rose" objective="Distingues carga útil puntual de desgaste sostenido sin recuperación." />

          {/* CAP 2 */}
          <h2 id="sistema-nervioso-autonomo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-rose-600 shrink-0" /> 2. Cómo responde el sistema nervioso: activación simpática y freno parasimpático
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando aparece una amenaza o correo tenso, tu sistema nervioso simpático acelera pulso, estrecha la visión y prepara el cuerpo para actuar; en paralelo, la corteza prefrontal lógica reduce eficiencia. Entender que "no estás roto, es fisiología normal" evita añadir pánico al pánico.
          </p>
          <CodeBlock
            code={`// Cambio fisiologico durante un pico de alerta (amigdala vs corteza prefrontal):
const estadoAlerta = { pulso: "Elevado", respiracion: "Corta y toracica", pensamiento: "Tunel urgente" };
const estadoRegulado = { pulso: "Sereno", respiracion: "Diafragmatica lenta", pensamiento: "Flexible y claro" };
console.log("Via rapida para pasar de Alerta a Regulado: alargar la exhalacion + mover el cuerpo");`}
            language="javascript"
            title="simpatico_vs_parasimpatico.js"
          />
          <CodeBlock
            code={`// Por que discutir racionalmente contigo en pleno pico de estres casi nunca funciona primero:
// Primero calmas el cuerpo (60-120s de respiracion/agua fresca/caminar), LUEGO piensas soluciones con claridad.`}
            language="javascript"
            title="orden_cuerpo_luego_mente.js"
          />
          <MistakeCard
            title="Asustarte ante síntomas físicos normales de activación (taquicardia breve, calor, nudo en estómago)"
            language="bash"
            wrongCode={`# "Me late rapido el corazon -> me va a dar algo grave -> mas miedo -> late aun mas rapido"`}
            errorText="La interpretación catastrófica retroalimenta la descarga de adrenalina en segundos."
            fixedCode={`# Etiquetar con calma: "Es activacion simpatica pasajera; en 3 minutos bajara si exhalo despacio"`}
            explanation="Comprender el mecanismo físico corta la segunda ola de miedo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "La próxima vez que sientas un pico de tensión física en el día, nómbralo en voz baja ('activación física temporal') y retrasa responder dos minutos."
            ]}
            solutionCode={`// Regla: primero regula fisiología 90 segundos, después redacta el correo o responde.`}
            language="javascript"
            solutionExplanation="Ese pequeño margen de noventa segundos evita arrepentimientos laborales y personales."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-02" accentColor="rose" objective="Reconoces la respuesta autónoma y regulas primero el cuerpo antes de decidir." />

          {/* CAP 3 */}
          <h2 id="regulacion-somatica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wind className="w-8 h-8 text-rose-600 shrink-0" /> 3. Respiración fisiológica y regulación somática en menos de dos minutos
          </h2>
          <p>
            <strong>Introducción:</strong> Aunque no puedes ordenar directamente al corazón que lata más lento con un pensamiento, sí controlas el diafragma. Al exhalar más tiempo del que inhalas envías una señal física directa a través del nervio vago reduciendo la frecuencia cardíaca de inmediato.
          </p>
          <CodeBlock
            code={`// Protocolo 1: Suspiro Fisiologico ( Stanford / Huberman ) — 3 a 5 ciclos (~45 segundos):
const suspiroFisiologico = [
  "1. Inhala profundo por la nariz llenando los pulmones (~80%).",
  "2. Sin soltar aire, haz una SEGUNDA inhalacion corta nasal arriba del todo para abrir alveolos.",
  "3. Exhala muy despacio y largo por la boca durante 6-8 segundos hasta vaciar tranquilo."
];
console.log("Ciclos necesarios ante pico agudo: 3 a 5");`}
            language="javascript"
            title="suspiro_fisiologico.js"
            output="Ciclos necesarios ante pico agudo: 3 a 5"
          />
          <CodeBlock
            code={`// Protocolo 2: Anclaje sensorial 5-4-3-2-1 con ojos abiertos (util en sobrecarga):
// Nombra 5 cosas que ves -> 4 que tocas fisicamente -> 3 sonidos reales -> 2 olores -> 1 respiracion lenta.`}
            language="javascript"
            title="anclaje_54321.js"
          />
          <MistakeCard
            title="Respirar demasiado rápido y profundo por la boca ('hiperventilar') intentando calmarte"
            language="bash"
            wrongCode={`# Tomar bocanadas rapidas y cortas seguidas pensando que "entra mas oxigeno"`}
            errorText="Bajar bruscamente el CO2 produce mareo y hormigueo, aumentando la sensación de pánico."
            fixedCode={`# Priorizar exhalaciones nasales o bucales LENTAS y suaves (ej. 4 seg inhalo / 6-8 seg exhalo)`}
            explanation="La clave relajante está siempre en suavizar y prolongar la exhalación, no en forzar inhalaciones."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Practica ahora mismo tres ciclos completos del Suspiro Fisiológico para aprender la técnica en un momento tranquilo."
            ]}
            solutionCode={`// Dos inhalaciones nasales seguidas (larga + corta) -> una exhalación bucal lenta de 6 segundos.`}
            language="javascript"
            solutionExplanation="Entrenar la técnica en calma hace que salga sola cuando la necesitas de verdad."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-03" accentColor="rose" objective="Aplicas suspiro fisiológico y anclaje sensorial para bajar picos agudos." />

          {/* CAP 4 */}
          <h2 id="pensamientos-tcc" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 4. Pensamientos automáticos, catastrofismo y reencuadre cognitivo (TCC)
          </h2>
          <p>
            <strong>Introducción:</strong> Nuestros pensamientos automáticos bajo estrés suelen usar filtros extremos ("todo saldrá mal", "seguro piensan que soy incapaz"). La Terapia Cognitivo-Conductual (TCC) enseña a tratarlos como hipótesis comprobables mediante evidencia objetiva, no como hechos consumados.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Distorsión frecuente</th>
                  <th className="p-4 font-bold">Ejemplo automático</th>
                  <th className="p-4 font-bold">Pregunta objetiva TCC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Pensamiento todo o nada</td>
                  <td className="p-4 text-slate-700">"Si fallo hoy, soy un fracaso total"</td>
                  <td className="p-4 text-slate-700">¿Qué matices reales hay entre 0 y 100?</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Lectura de mente</td>
                  <td className="p-4 text-slate-700">"No me contestó rápido, está enfadado"</td>
                  <td className="p-4 text-slate-700">¿Qué 3 explicaciones neutrales existen (ocupado, sin señal)?</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Catastrofismo</td>
                  <td className="p-4 text-slate-700">"Esto acabará destruyendo todo mi año"</td>
                  <td className="p-4 text-slate-700">¿Cuál es el escenario más probable realmente y cómo se maneja?</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Registro breve de 4 columnas (principio TCC para bajar rumiacion):
const registroPensamiento = {
  situacion: "Error en un informe enviado por correo",
  pensamientoAutomatico: "Me van a despedir por inutil",
  evidenciaObjetiva: "En 2 anos entregue 40 informes bien; esto se aclara con una fe de erratas",
  pensamientoAlternativoRealista: "Es incomodo equivocarme, envio correccion clara hoy y sigo adelante"
};
console.log(registroPensamiento.pensamientoAlternativoRealista);`}
            language="javascript"
            title="registro_tcc_4_columnas.js"
          />
          <CodeBlock
            code={`// Lista corta de preguntas utiles para cuestionar un pensamiento catastrofico:
// 1. ¿Que evidencia real lo confirma y cual lo contradice?
// 2. ¿Que le diria a un amigo en esta exacta situacion?
// 3. ¿Importara esto tanto dentro de seis meses?`}
            language="javascript"
            title="tres_preguntas_tcc.js"
          />
          <MistakeCard
            title="Creer literalmente cada pensamiento negativo que cruza la mente solo porque suena convincente"
            language="javascript"
            wrongCode={`// Sentir miedo -> concluir "si siento tanto miedo es porque algo terrible es 100% real"`}
            errorText="El razonamiento emocional confunde intensidad de emoción con probabilidad de un hecho."
            fixedCode={`// Separar sentimiento real ("me siento tenso") de prediccion verificable ("¿que pruebas concretas tengo?")`}
            explanation="Una emoción intensa merece respeto y calma, pero no es prueba de futuro."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Toma una preocupación repetitiva de esta semana y completa las 4 columnas: Situación, Pensamiento automático, Pruebas reales a favor/en contra y Respuesta realista."
            ]}
            solutionCode={`// Escribirlo fuera de la cabeza en papel reduce inmediatamente el peso repetitivo del bucle.`}
            language="javascript"
            solutionExplanation="Ver la distorsión escrita sobre papel le quita gran parte de su dramatismo."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-04" accentColor="rose" objective="Cuestionas distorsiones automáticas mediante evidencia objetiva realista." />

          {/* CAP 5 */}
          <h2 id="enfoque-act-valores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-rose-600 shrink-0" /> 5. Aceptación, defusión y acción guiada por valores ante la ansiedad (ACT)
          </h2>
          <p>
            <strong>Introducción:</strong> A veces luchar desesperadamente contra una emoción incómoda ("¡no debo estar nervioso!") genera más nerviosismo aún. El marco <strong>ACT (Aceptación y Compromiso)</strong> propone dejar de pelear por apagar el pensamiento molesto y redirigir tus manos hacia una acción pequeña alineada con lo que valoras.
          </p>
          <CodeBlock
            code={`// Tecnica de Defusion Cognitiva de ACT (en 10 segundos):
// Nivel 0 (fusionado):   "No sirvo para esto."
// Nivel 1 (distancia):   "Estoy teniendo el pensamiento de que no sirvo para esto."
// Nivel 2 (observador):  "Noto que mi mente vuelve a reproducir la historia de inseguridad de siempre."
console.log("Mismo pensamiento, cero obediencia ciega.");`}
            language="javascript"
            title="defusion_cognitiva_act.js"
          />
          <CodeBlock
            code={`// Brujula ACT en dias grises:
// ¿Que valor quiero cuidar en los proximos 30 minutos aunque sienta incomodidad? (Cuidado, honestidad, aprendizaje, afecto).`}
            language="javascript"
            title="accion_por_valores.js"
          />
          <MistakeCard
            title="Esperar a no sentir ni una gota de miedo o duda antes de dar un paso importante en tu vida"
            language="bash"
            wrongCode={`# Posponer entrevistas, citas o proyectos meses diciendo "cuando desaparezca la ansiedad empiezo"`}
            errorText="La evitación total confirma al cerebro que el escenario era peligroso, agrandando la ansiedad futura."
            fixedCode={`# Llevar la incomodidad de pasajero en el asiento de al lado mientras tú conduces hacia tus valores`}
            explanation="La confianza nace después de actuar gradualmente con incomodidad aceptable, rara vez antes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Aplica la frase puente 'Estoy teniendo el pensamiento de que...' la próxima vez que aparezca autocrítica repetitiva."
            ]}
            solutionCode={`// Añade un paso mínimo de 5 minutos hacia algo importante para ti sin esperar a sentirte perfecto.`}
            language="javascript"
            solutionExplanation="Despegar identidad de ruido mental devuelve libertad de movimiento."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Regulación y Mente"
            question="¿Por qué suele ayudar primero el Suspiro Fisiológico (doble inhalación nasal + exhalación lenta prolongada) antes de intentar resolver un problema complejo?"
            options={[
              "Porque alargar la exhalación activa el freno parasimpático y calma el pico físico de alerta, devolviendo claridad a la corteza prefrontal",
              "Porque elimina la necesidad de resolver problemas en el trabajo",
              "Porque consiste en hiperventilar rápido por la boca",
              "Porque impide sentir emociones humanas normales"
            ]}
            correctIndex={0}
            explanation="Correcto: regular primero la respuesta física permite usar después herramientas cognitivas (TCC/ACT) con eficacia."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-05" accentColor="rose" objective="Practicas defusión cognitiva y avanzas hacia valores aceptando incomodidad normal." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-rose-50 border border-rose-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Cuerpo, Límites y Vínculos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: sueño/ejercicio, higiene digital, límites claros, burnout y comunidad.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="sueno-movimiento-animo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Moon className="w-8 h-8 text-rose-600 shrink-0" /> 6. El triángulo invisible del ánimo: sueño, movimiento físico y luz natural
          </h2>
          <p>
            <strong>Introducción:</strong> El cerebro no flota separado del cuerpo. Intentar tener estabilidad emocional durmiendo cinco horas, sin salir a la luz del día y sentado doce horas seguidas es nadar a contracorriente. Treinta minutos diarios de caminata rápida con luz natural son una de las intervenciones conductuales más sólidas para el ánimo.
          </p>
          <CodeBlock
            code={`// Checklist fisico minimo diario que protege el estado de animo:
const pilaresFisicos = {
  luzMatinalExteriorMinutos: 15,   // Regula cortisol matinal y melatonina nocturna
  movimientoDiarioMinutos: 30,     // Caminata, bici o fuerza moderada
  ventanaSuenoRegularHoras: "7-8h" // Horario constante de despertar
};
console.log(pilaresFisicos);`}
            language="javascript"
            title="pilares_fisicos_animo.js"
          />
          <CodeBlock
            code={`// Principio de Activacion Conductual:
// En dias grises, empieza con 10 minutos de caminata al aire libre; si tras 10 min quieres volver, vuelves.`}
            language="javascript"
            title="regla_10_min_movimiento.js"
          />
          <MistakeCard
            title="Subestimar cuánto agrava la ansiedad diaria tomar cafeína tarde o dormir menos de seis horas"
            language="bash"
            wrongCode={`# Tomar cafe a las 17:00 para compensar mala noche y repetir el bucle toda la semana`}
            errorText="La cafeína restante fragmenta el sueño profundo manteniendo irritabilidad emocional al día siguiente."
            fixedCode={`# Fijar limite estricto de cafeina minimo 8-9 horas antes de acostarse`}
            explanation="Cuidar los fundamentos biológicos resuelve la mitad del ruido emocional diario."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Sal mañana 15 minutos al exterior durante la primera hora tras despertar sin gafas de sol oscuras (sin mirar al sol directo) mientras caminas suave."
            ]}
            solutionCode={`// Combina ese paseo matinal con dejar el móvil en el bolsillo disfrutando el aire libre.`}
            language="javascript"
            solutionExplanation="La luz diurna temprana ancla el reloj biológico mejorando ánimo de día y sueño de noche."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-06" accentColor="rose" objective="Proteges sueño regular, luz natural y movimiento diario como base anímica." />

          {/* CAP 7 */}
          <h2 id="sobrecarga-digital" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 7. Higiene de atención y reducción de sobrecarga informativa o digital
          </h2>
          <p>
            <strong>Introducción:</strong> Los algoritmos premian la indignación, la urgencia y la comparación social irreal porque retienen tu mirada. Consumir dos horas diarias de noticias alarmistas de problemas globales sobre los que no tienes control directo dispara estrés gratuito sin aumentar tu preparación.
          </p>
          <CodeBlock
            code={`// Dieta informativa saludable (recupera horas y paz mental):
const reglasAtencion = [
  "Desactivar TODAS las notificaciones de noticias y redes (dejar solo llamadas/personas clave)",
  "Escala de grises en movil tras las 21:30 para quitar estimulo visual adictivo",
  "Ventana unica de noticias de 15 min al mediodia (nunca al despertar ni en la cama)"
];
console.log("Reglas atencion activas:", reglasAtencion.length);`}
            language="javascript"
            title="dieta_informativa.js"
            output="Reglas atencion activas: 3"
          />
          <CodeBlock
            code={`// Filtro del Circulo de Control (antes de engancharte a una noticia o debate online):
// ¿Puedo hacer algo practico hoy por esto? Si es NO -> limita exposicion a informacion resumida una vez al dia.`}
            language="javascript"
            title="circulo_de_control.js"
          />
          <MistakeCard
            title="Empezar y terminar el día haciendo doomscrolling en la cama comparando vidas ajenas"
            language="bash"
            wrongCode={`# Despertar -> 35 min de redes y tragedias mundiales antes de levantarte de la cama`}
            errorText="Entregas el tono emocional de toda tu jornada a titulares alarmistas en los primeros diez minutos."
            fixedCode={`# Cargar el movil fuera del dormitorio y usar despertador tradicional barato de $10`}
            explanation="Sacar el teléfono de la mesilla de noche mejora tanto el sueño como la primera hora del día."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Desactiva hoy las notificaciones de dos aplicaciones no esenciales de tu teléfono y fija un límite horario vespertino para noticias."
            ]}
            solutionCode={`// Conserva únicamente avisos de mensajes directos de personas reales y citas de calendario.`}
            language="javascript"
            solutionExplanation="Menos interrupciones reducen la sensación crónica de urgencia."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-07" accentColor="rose" objective="Proteges tu atención frente a sobrecarga informativa y comparación digital." />

          {/* CAP 8 */}
          <h2 id="limites-saludables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-rose-600 shrink-0" /> 8. Establecer límites saludables en trabajo y relaciones sin sentir culpa
          </h2>
          <p>
            <strong>Introducción:</strong> Decir "sí" a todo por miedo al conflicto termina generando resentimiento silencioso hacia las personas que más quieres o hacia tu trabajo. Un límite claro no es egoísmo: es explicar amablemente qué puedes asumir de forma realista para cumplir bien sin destruir tu salud.
          </p>
          <CodeBlock
            code={`// Formula asertiva en 3 pasos para decir NO con respeto:
// 1. Validar / agradecer: "Agradezco mucho que cuentes conmigo para esto..."
// 2. Limite claro sin sobre-justificar: "Esta semana tengo la capacidad cerrada con los plazos actuales y no puedo tomarlo bien."
// 3. Alternativa o fecha realista: "Si puede esperar al jueves proximo lo vemos, o puedes consultarlo con [X]."`}
            language="javascript"
            title="formula_limites_asertivos.js"
          />
          <CodeBlock
            code={`// Error clasico al poner limites: dar cinco excusas largas inventadas ("es que mi tia...", "tengo dolor...")
// Cuantas mas excusas das, mas invitas a que intenten negociarte cada excusa. Breve y amable funciona mejor.`}
            language="javascript"
            title="no_sobrejustificar.js"
          />
          <MistakeCard
            title="Responder mensajes de trabajo a las 22:30 acostumbrando al equipo a disponibilidad 24/7"
            language="bash"
            wrongCode={`# Contestar "rapido" desde el sofa a medianoche para parecer mas comprometido`}
            errorText="Educas al entorno a esperar inmediatez nocturna convirtiendo la excepción en norma tácita."
            fixedCode={`# Usar envío programado a las 08:30 del día siguiente si trabajaste una idea tarde`}
            explanation="Respetar horarios propios educa a clientes y colegas a respetar tus descansos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Identifica una situación actual donde sientas resentimiento por sobrecarga y redacta una respuesta asertiva breve usando los tres pasos."
            ]}
            solutionCode={`// "Aprecio el proyecto, pero priorizando entregar bien lo ya comprometido no podré sumarme antes del día 15."`}
            language="javascript"
            solutionExplanation="Los límites claros fortalecen relaciones honestas a largo plazo."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-08" accentColor="rose" objective="Comunicas límites claros de disponibilidad con respeto y serenidad." />

          {/* CAP 9 */}
          <h2 id="prevencion-burnout" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600 shrink-0" /> 9. Detectar a tiempo el agotamiento laboral (burnout) frente al cansancio normal
          </h2>
          <p>
            <strong>Introducción:</strong> El burnout rara vez se cura solo tomando un viernes libre; aparece tras desajustes prolongados entre alta exigencia, bajo control sobre tu trabajo, falta de reconocimiento o carga emocional continua. Reconocer sus tres dimensiones permite actuar antes de llegar a baja médica prolongada.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Dimensión del Burnout</th>
                  <th className="p-4 font-bold">Cómo se manifiesta</th>
                  <th className="p-4 font-bold">Palanca práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">1. Agotamiento persistente</td>
                  <td className="p-4 text-slate-700">Fatiga profunda que no cede el fin de semana</td>
                  <td className="p-4 text-slate-700">Recorte real de carga, sueño y valoración médica</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Cinismo / Desapego</td>
                  <td className="p-4 text-slate-700">Irritabilidad, frialdad o rechazo hacia tareas/clientes</td>
                  <td className="p-4 text-slate-700">Renegociar prioridades y reconectar con límites claros</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Ineficacia percibida</td>
                  <td className="p-4 text-slate-700">Sensación de no avanzar pese a trabajar más horas</td>
                  <td className="p-4 text-slate-700">Reducir multitarea y buscar apoyo organizativo o clínico</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Test rapido preventivo (si marcas >= 2 de 3 durante > 4 semanas -> actuar YA):
// [ ] Despierto ya agotado incluso tras 2 dias libres seguidos
// [ ] Siento indiferencia o cinismo creciente hacia un trabajo que antes me importaba
// [ ] Tareas simples me exigen el triple de esfuerzo mental por niebla cognitiva`}
            language="javascript"
            title="chequeo_burnout_oms.js"
          />
          <CodeBlock
            code={`// Diferencia operativa clave para actuar antes del colapso:
// Cansancio normal: mejora tras 48h de descanso real y sueño.
// Burnout: persiste pese al descanso, acompañado de cinismo y niebla mental.`}
            language="javascript"
            title="cansancio_vs_burnout.js"
          />
          <MistakeCard
            title="Intentar curar el burnout trabajando todavía más horas para 'ponerse al día y descansar luego'"
            language="javascript"
            wrongCode={`// Quedarse hasta las 21:00 dos semanas mas intentando vaciar una lista infinita`}
            errorText="La lista de trabajo nunca termina y terminas profundizando el agotamiento."
            fixedCode={`// Hablar con responsable para repriorizar ("¿Cual de estas 3 tareas queda fuera esta semana?") + pedir ayuda medica si persiste`}
            explanation="Cuando el cubo desborda, la solución es cerrar el grifo o renegociar alcance, no correr más rápido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Revisa tus tareas actuales y marca qué compromisos puedes posponer, simplificar o renegociar si notas sobrecarga acumulada."
            ]}
            solutionCode={`// Lleva a tu responsable 3 prioridades ordenadas preguntando qué queda fuera de esta semana si entra algo urgente.`}
            language="javascript"
            solutionExplanation="Negociar prioridades en positivo protege tu salud y la calidad del trabajo."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-09" accentColor="rose" objective="Identificas dimensiones tempranas de burnout y renegocias carga a tiempo." />

          {/* CAP 10 */}
          <h2 id="vinculos-y-apoyo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-rose-600 shrink-0" /> 10. Calidad de vínculos sociales y antídotos cotidianos frente al aislamiento
          </h2>
          <p>
            <strong>Introducción:</strong> El estudio de desarrollo adulto de Harvard durante más de ocho décadas concluyó un hallazgo contundente: la calidad de las relaciones cercanas es el predictor más fuerte de bienestar y longevidad saludable. En la era de trabajo remoto, mantener vínculos reales exige iniciativa intencional.
          </p>
          <CodeBlock
            code={`// Micro-habitos de conexion semanal sin esperar eventos gigantes:
const conexionSemanal = [
  "1 llamada o cafe presencial de 30 min con amigo o familiar cercano",
  "1 actividad presencial fija (deporte en grupo, club lectura, voluntariado, clases)",
  "Pedir o aceptar ayuda practica cuando te sientes desbordado en vez de aislarte"
];
console.log("Anclas sociales:", conexionSemanal.length);`}
            language="javascript"
            title="anclas_sociales_semanales.js"
            output="Anclas sociales: 3"
          />
          <CodeBlock
            code={`// Diferencia clave entre interaccion pasiva (dar 'like' o ver historias) y conexion real:
// Escuchar la voz o compartir espacio fisico reduce marcadores de estres mucho mejor que chatear en redes.`}
            language="javascript"
            title="conexion_real_vs_pasiva.js"
          />
          <MistakeCard
            title="Aislarte de amigos y familia cuando estás atravesando una mala racha por 'no molestar'"
            language="bash"
            wrongCode={`# Cancelar todo contacto humano semanas seguidas quedandote solo con tus pensamientos`}
            errorText="El aislamiento amplifica la rumiación negativa y quita perspectiva emocional."
            fixedCode={`# Enviar mensaje honesto corto: "Ando algo cansado esta semana, ¿damos un paseo de 20 min sin mas?"`}
            explanation="Las personas que te quieren agradecen poder acompañarte aunque no tengas energía para fiestas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Escribe hoy mismo un audio breve o mensaje a un buen amigo o familiar para quedar a caminar o tomar un café esta semana."
            ]}
            solutionCode={`// No lo dejes en 'a ver cuándo nos vemos'; propón dos huecos concretos ("¿jueves tarde o sábado mañana?").`}
            language="javascript"
            solutionExplanation="Poner fecha concreta transforma buenas intenciones en apoyo real."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Cuerpo, Límites y Vínculos"
            question="¿Qué señal distingue principalmente el desgaste ocupacional (burnout) del cansancio normal de una semana intensa?"
            options={[
              "Persistencia de agotamiento profundo tras descansar, acompañada de cinismo/desapego emocional y sensación de ineficacia sostenida",
              "Sentir sueño normal un viernes por la noche",
              "Preferir tomar un café por la mañana",
              "Poner horarios claros de cierre de jornada"
            ]}
            correctIndex={0}
            explanation="Correcto: el burnout no desaparece con dos días libres; requiere ajustar carga, límites reales y apoyo si persiste."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-10" accentColor="rose" objective="Cultivas vínculos cercanos reales y proteges tu energía ante sobrecargas." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-rose-50 border border-rose-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Autocuidado Profundo y Apoyo Clínico</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: autocompasión práctica, escritura de descarga, micrometas y ayuda clínica.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="autocompasion-realista" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-rose-600 shrink-0" /> 11. Autocompasión realista frente a autocrítica feroz paralizante
          </h2>
          <p>
            <strong>Introducción:</strong> Muchos temen que tratarse con amabilidad tras un fallo los vuelva perezosos. La investigación psicológica muestra exactamente lo contrario: la autocrítica feroz aumenta miedo al fracaso y procrastinación, mientras que la autocompasión realista permite asumir el error sin hundirse y volver a intentarlo antes.
          </p>
          <CodeBlock
            code={`// Test del Mejor Amigo ante un tropiezo propio:
// Preguntate: "Si un gran amigo hubiera cometido exactamente este error hoy, ¿le gritarias insultos
//  o le dirias: 'Es duro equivocarse, aprendamos que ajustar y sigamos'? ".`}
            language="javascript"
            title="test_mejor_amigo.js"
          />
          <MistakeCard
            title="Confundir exigencia destructiva contigo mismo con disciplina sana"
            language="javascript"
            wrongCode={`// Insultarte mentalmente horas tras un fallo pensando que asi mejoraras mas rapido`}
            errorText="Eleva cortisol y vergüenza, empujando muchas veces a abandonar el hábito o proyecto entero."
            fixedCode={`// Responsabilidad tranquila: reconocer fallo sin dramatizar identidad + definir 1 correccion concreta`}
            explanation="La amabilidad firme corrige hechos concretos sin atacar tu valía personal."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "La próxima vez que cometas un error cotidiano, practica hablarte durante 30 segundos exactamente con el tono tranquilo que usarías con un amigo cercano."
            ]}
            solutionCode={`// Estructura: 1) Es humano fallar en algo difícil | 2) ¿Qué pequeño aprendizaje saco para la próxima vez?`}
            language="javascript"
            solutionExplanation="Separar error puntual de valía personal acelera la recuperación emocional."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-11" accentColor="rose" objective="Sustituyes autocrítica paralizante por responsabilidad compasiva realista." />

          {/* CAP 12 */}
          <h2 id="descarga-cognitiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 12. Diario estructurado y descarga cognitiva de preocupaciones nocturnas
          </h2>
          <p>
            <strong>Introducción:</strong> El cerebro repite pendientes y temores de noche porque teme olvidarlos antes de mañana. Volcar todo en una libreta física durante cinco minutos dos horas antes de dormir cierra el bucle mental ("ya está guardado en un sitio seguro hasta mañana a las 09:00").
          </p>
          <CodeBlock
            code={`// Plantilla de descarga vespertina en 5 minutos (papel antes de cerrar la jornada):
const descargaNoche = {
  pendientesManana: ["Llamar al gestor", "Enviar borrador modulo 2"], // max 3
  preocupacionAbierta: "Duda sobre presupuesto cliente X -> revisar datos manana a las 10:00",
  unLogroDelDia: "Sali a caminar 25 min pese al cansancio"
};
console.log(descargaNoche);`}
            language="javascript"
            title="descarga_cognitiva_5min.js"
          />
          <MistakeCard
            title="Usar un diario únicamente como pozo repetitivo para dar vueltas al mismo enfado sin cerrar acciones"
            language="bash"
            wrongCode={`# Escribir 4 paginas repitiendo exactamente la misma queja sin perspectiva ni descanso`}
            errorText="A veces amplifica la rumiación si no incluye distancia ni paso siguiente."
            fixedCode={`# Combinar expresion libre breve (5-10 min) con 1 pregunta practica: "¿Que pequeña parte si depende de mi?"`}
            explanation="Poner un punto final escrito y cerrar la libreta marca el cierre simbólico del día."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Deja una libreta y bolígrafo fuera de la pantalla esta noche y haz una descarga cognitiva de 5 minutos anotando las 3 únicas prioridades de mañana."
            ]}
            solutionCode={`// Al terminar, cierra la libreta físicamente; si la mente vuelve a recordar algo, recuérdale: "ya está anotado para mañana".`}
            language="javascript"
            solutionExplanation="Externalizar la lista libera memoria mental para conciliar el sueño."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-12" accentColor="rose" objective="Descargas preocupaciones nocturnas en papel para proteger tu descanso." />

          {/* CAP 13 */}
          <h2 id="micrometas-proposito" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 13. Propósito cotidiano y micrometas alcanzables en etapas difíciles
          </h2>
          <p>
            <strong>Introducción:</strong> En momentos de saturación o tristeza, marcarse metas gigantescas ("cambiar toda mi carrera este mes") paraliza todavía más. Reducir el horizonte a micrometas concretas del tamaño de diez minutos reconstruye sensación de agencia y avance real sin abrumar.
          </p>
          <CodeBlock
            code={`// Escalar hacia abajo cuando el animo esta bajo ("Version Minima Viable del Dia"):
const versionMinima = {
  ejercicio: "Estirar 5 min o caminar 10 min en lugar de 1 hora en gimnasio",
  orden: "Recoger solo la mesa de trabajo (no toda la casa)",
  social: "Responder 1 mensaje pendiente de un amigo"
};
console.log(versionMinima);`}
            language="javascript"
            title="version_minima_viable.js"
          />
          <MistakeCard
            title="Exigirte el mismo rendimiento pico en semanas de duelo, enfermedad o mudanza que en semanas ideales"
            language="javascript"
            wrongCode={`// Sentirse culpable por rendir al 60 % durante una crisis familiar`}
            errorText="Ignorar la carga emocional extra lleva a frustración y agotamiento más largo."
            fixedCode={`// Activar "Modo Mantenimiento": solo pilares basicos (dormir, comer sencillo, cumplir lo esencial)`}
            explanation="Adaptar la exigencia a la estación vital es inteligencia emocional práctica."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Define hoy tu 'Lista de Modo Mantenimiento': las 3 acciones mínimas diarias que protegen tu estabilidad en semanas complicadas."
            ]}
            solutionCode={`// Ejemplo: 1) Ducha y comida real, 2) 15 min al aire libre, 3) Acostarme a hora fija.`}
            language="javascript"
            solutionExplanation="Cumplir una base mínima en días duros evita la espiral de abandono total."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-13" accentColor="rose" objective="Regulas metas a escala manejable protegiendo continuidad en épocas exigentes." />

          {/* CAP 14 */}
          <h2 id="ayuda-profesional-clinica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-rose-600 shrink-0" /> 14. Cuándo pedir ayuda clínica: psicoterapia basada en evidencia y salud profesional
          </h2>
          <p>
            <strong>Introducción:</strong> Igual que vas al médico ante una fractura o fiebre persistente sin esperar a "aguantar solo por orgullo", pedir apoyo a psicólogos sanitarios o psiquiatras acreditados es una decisión responsable y preventiva. Las guías de autoayuda acompañan hábitos diarios, pero no reemplazan intervención clínica cuando hace falta.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Señal clínica de consulta</th>
                  <th className="p-4 font-bold">Qué observar</th>
                  <th className="p-4 font-bold">Paso recomendado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Duración e interferencia</td>
                  <td className="p-4 text-slate-700">Tristeza, ansiedad o insomnio &gt; 2–4 semanas afectando trabajo/vida</td>
                  <td className="p-4 text-slate-700">Consultar médico de cabecera o psicólogo colegiado</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Ataques de pánico / evitación</td>
                  <td className="p-4 text-slate-700">Miedo intenso repetido que te hace evitar lugares o tareas</td>
                  <td className="p-4 text-slate-700">Psicoterapia basada en evidencia (TCC / exposición gradual)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Urgencia o riesgo vital</td>
                  <td className="p-4 text-slate-700">Desesperanza severa o pensamientos de autolesión</td>
                  <td className="p-4 text-rose-700 font-semibold">Emergencias locales o líneas de atención inmediata 24h</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Que verificar al elegir psicologo o psiquiatra:
// 1. Colegiacion / habilitacion sanitaria oficial vigente en tu pais.
// 2. Formacion en terapias respaldadas por evidencia (TCC, ACT, Terapia Interpersonal, etc.).
// 3. Alianza terapeutica honesta: sentirte escuchado con respeto y objetivos claros sin promesas magicas.`}
            language="javascript"
            title="elegir_profesional_salud_mental.js"
          />
          <MistakeCard
            title="Esperar a tocar fondo durante años o acudir a pseudo-terapias sin acreditación sanitaria"
            language="bash"
            wrongCode={`# Buscar soluciones milagrosas en coachings no regulados para depresion clinica o trauma`}
            errorText="Retrasa la atención adecuada y puede empeorar cuadros clínicos tratables."
            fixedCode={`# Consultar profesionales sanitarios titulados en salud mental cuando los sintomas persistan`}
            explanation="Pedir ayuda temprana acorta enormemente el sufrimiento y devuelve herramientas duraderas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Ten anotados siempre en un lugar accesible los recursos sanitarios públicos y teléfonos de ayuda emocional gratuita disponibles en tu país."
            ]}
            solutionCode={`// Ejemplo: España 024 / 112 | EE. UU. 988 | México 800 911 2000 (Línea de la Vida) | Tu centro de salud local.`}
            language="javascript"
            solutionExplanation="Tener los contactos verificados a mano ahorra tiempo vital si tú o un ser querido los necesita."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Autocuidado y Apoyo Clínico"
            question="¿En qué momento resulta claramente recomendable consultar a un profesional sanitario de salud mental acreditado?"
            options={[
              "Cuando la ansiedad, tristeza, insomnio o bloqueo persisten varias semanas interfiriendo con tu vida diaria, o antes ante ataques de pánico o crisis aguda",
              "Únicamente cuando se han probado diez libros de autoayuda sin resultados durante cinco años",
              "Nunca, si sabes hacer respiraciones profundas",
              "Solo cuando cambias de trabajo"
            ]}
            correctIndex={0}
            explanation="Correcto: las herramientas cotidianas ayudan en el día a día, pero ante persistencia o deterioro clínico la atención profesional es el camino seguro."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-14" accentColor="rose" objective="Conoces criterios claros para acudir a profesionales sanitarios acreditados." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-rose-50 border border-rose-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Mantenimiento Emocional Semanal</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: check-in de diez minutos cada domingo para prevenir acumulación.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="sistema-semanal-bienestar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-rose-600 shrink-0" /> 15. Sistema semanal de mantenimiento emocional y revisión preventiva
          </h2>
          <p>
            <strong>Introducción:</strong> Igual que revisas tus gastos o el aceite del coche, dedicar diez minutos cada domingo a evaluar sueño, carga semanal, movimiento y conexión humana detecta desajustes pequeños antes de que escalen a estrés crónico.
          </p>
          <CodeBlock
            code={`// Check-in semanal de 10 minutos cada domingo:
const revisionBienestar = {
  suenoPromedioHoras: 7.5,
  diasMovimientoExterior: 4,
  limiteLaboralRespetado: true,
  momentoSocialReal: "Cafe el miercoles",
  ajusteProximaSemana: "Bloquear martes tarde sin reuniones para recuperar ritmo"
};
console.log(revisionBienestar);`}
            language="javascript"
            title="checkin_semanal_bienestar.js"
          />
          <MistakeCard
            title="Acordarte del autocuidado únicamente cuando ya estás desbordado o enfermo"
            language="bash"
            wrongCode={`# Ignorar sueno, movimiento y amigos los meses ocupados hasta llegar al limite`}
            errorText="Convierte el bienestar en un bombero de emergencias en lugar de mantenimiento ligero preventivo."
            fixedCode={`# Proteger un bloque minimo no negociable de descanso y vida personal cada semana en calendario`}
            explanation="Cuidarte cuando estás bien es lo que te mantiene estable cuando llegan retos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Completa tu primer check-in semanal en cuatro líneas respondiendo: ¿qué me dio calma esta semana, qué me drenó de más y qué único ajuste haré la próxima?"
            ]}
            solutionCode={`// Anota: +1 hábito protector a repetir | -1 fricción o compromiso a recortar.`}
            language="javascript"
            solutionExplanation="Ese ajuste ligero semana a semana transforma tu calidad de vida en pocos meses."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Mantenimiento"
            question="¿Qué enfoque resume mejor un cuidado realista y preventivo del bienestar mental?"
            options={[
              "Sostener hábitos básicos (sueño, luz, movimiento, vínculos), poner límites a tiempo, usar herramientas somáticas/cognitivas y pedir ayuda profesional cuando persiste el malestar",
              "Forzar optimismo constante sin admitir cansancio",
              "Aislarse de todos hasta resolver cada problema laboral",
              "Revisar noticias de madrugada en la cama"
            ]}
            correctIndex={0}
            explanation="Correcto: combinar biología, límites claros, perspectiva mental y red de apoyo humana y profesional funciona en la vida real."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-15" accentColor="rose" objective="Operas una rutina semanal preventiva clara, flexible y realista." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-rose-600 shrink-0" /> 6 Protocolos Prácticos de Bienestar Mental
          </h2>
          <p className="text-slate-600 mb-8">
            Guías paso a paso y plantillas en JavaScript y JSON para aplicar en momentos de pico de estrés, organizar límites, detectar desgaste y hacer revisiones semanales.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Protocolo de 90 segundos ante pico de ansiedad o enfado</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "segundo_0_30": "Nombrar sin juzgar: 'Activacion fisica pasajera'",
  "segundo_30_75": "4 ciclos de Suspiro Fisiologico (doble inhalacion nasal + exhalacion lenta)",
  "segundo_75_90": "Soltar hombros y mandibula + beber un sorbo de agua fresca",
  "regla": "No responder mensajes ni tomar decisiones hasta completar los 90 segundos"
}`}
              language="json"
              title="proyecto_1_protocolo_90s.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla de reencuadre TCC + Defusión ACT</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function reencuadrar(pensamiento, hechosObjetivos, pasoPequeno) {
  return {
    defusion: "Estoy teniendo el pensamiento de que: " + pensamiento,
    hechos: hechosObjetivos,
    accionValor: pasoPequeno
  };
}
console.log(reencuadrar("No voy a llegar a tiempo", "Llevo 70% avanzado", "Cerrar el modulo B en 20 min"));`}
              language="javascript"
              title="proyecto_2_tcc_act.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Banco de guiones breves para límites asertivos</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "sobrecargaLaboral": "Puedo hacer esto bien el jueves; si entra hoy, ¿cual de mis otras dos tareas movemos?",
  "fueraDeHorario": "Lo reviso con toda atencion mañana a primera hora en horario laboral.",
  "planSocialAgotado": "Me encantaria veros pronto, pero esta noche necesito descansar temprano para recuperar fuerzas."
}`}
              language="json"
              title="proyecto_3_guiones_limites.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Detector semanal de riesgo de agotamiento (Burnout)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function evaluarRiesgoBurnout({ agotamientoPersistente, cinismo, horasExtraHabituales }) {
  const puntos = (agotamientoPersistente ? 1 : 0) + (cinismo ? 1 : 0) + (horasExtraHabituales ? 1 : 0);
  return puntos >= 2 ? "Prioridad alta: recortar carga, descansar y consultar apoyo" : "Vigilar recuperacion";
}
console.log(evaluarRiesgoBurnout({ agotamientoPersistente: true, cinismo: false, horasExtraHabituales: true }));`}
              language="javascript"
              title="proyecto_4_alerta_burnout.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Checklist de descarga cognitiva antes de dormir (5 min)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "horaCierrePantallas": "21:30",
  "maxPrioridadesManana": 3,
  "temaPendienteAparcado": "Anotado en libreta hasta las 09:00",
  "respiracionSuave": "3 minutos antes de apagar luz"
}`}
              language="json"
              title="proyecto_5_descarga_nocturna.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Cuadro semanal de mantenimiento emocional preventivo</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`const mantenimientoSemanal = {
  suenoMinimo7hDias: 6,
  caminataLuzDiaDias: 5,
  encuentroSocialReal: 2,
  tiempoSinPantallasHoras: 4,
  necesitaAjusteCarga: false
};
console.log("Semaforo semanal sano:", mantenimientoSemanal.suenoMinimo7hDias >= 5 && mantenimientoSemanal.encuentroSocialReal >= 1);`}
              language="javascript"
              title="proyecto_6_mantenimiento_semanal.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> Glosario de Bienestar Mental (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-rose-600 shrink-0" /> Preguntas Frecuentes sobre Bienestar Mental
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes oficiales de salud mental y guías relacionadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.who.int/es/news-room/fact-sheets/detail/mental-health-strengthening-our-response" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OMS — Salud mental: fortalecer nuestra respuesta <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">NIMH — Cuidado de la salud mental y psicoterapias <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.apa.org/topics/stress" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">APA (American Psychological Association) — Recursos sobre estrés <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Refuerza tu equilibrio con descanso y protocolos agudos:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/primeros-auxilios-emocionales" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-rose-600 hover:bg-rose-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Primeros Auxilios Emocionales
                </Link>
                <Link href="/guias/optimizacion-sueno" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-rose-800 bg-rose-100 hover:bg-rose-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Arquitectura del Sueño
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="bienestar-mental" />

          <div className="bg-rose-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Protege Tu Descanso y Entrena Tu Atención Diaria
              </h2>
              <p className="text-rose-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                El sueño reparador y el mindfulness práctico de cinco minutos refuerzan directamente tu resiliencia ante días exigentes.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/optimizacion-sueno" className="no-underline bg-white text-rose-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-rose-50 transition-all shadow-lg flex items-center gap-2">
                  Arquitectura del Sueño <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/mindfulness-practico" className="no-underline bg-rose-700 text-white border border-rose-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-rose-800 transition-all shadow-lg flex items-center gap-2">
                  Mindfulness Práctico <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
