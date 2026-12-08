import Link from 'next/link';
import Image from 'next/image';
import {
  Heart, ChevronLeft, BookOpen, Brain, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Moon, Activity, Users, Wind
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ProtocolCard from '@/components/guias/ProtocolCard';
import FormulaCard from '@/components/guias/FormulaCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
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
    dateModified: '2026-12-07',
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
            El estrés suele cargarse con una mala reputación indiscriminada, cuando en realidad evolucionó como una herramienta de supervivencia muy afinada. Ante un reto acotado —preparar una presentación importante, frenar a tiempo en la carretera o resolver un imprevisto familiar—, el eje hipotálamo-hipófisis-suprarrenal libera adrenalina y cortisol durante un tramo breve, afinando la atención y movilizando glucosa hacia músculos y cerebro. Ese <strong>estrés agudo</strong> es adaptativo siempre que, una vez cerrado el episodio, el organismo regrese a su línea base de reposo.
          </p>
          <p>
            El desgaste aparece cuando los factores estresantes modernos dejan de ser episodios con principio y final claros. Correos nocturnos, presión económica sostenida, conflictos no resueltos e incertidumbre prolongada mantienen encendido el interruptor de alerta durante semanas sin conceder una fase real de recuperación. En psicología fisiológica ese desgaste acumulado se describe como <strong>carga alostática</strong>: no es el pico aislado lo que agota a una persona, sino la ausencia de descarga entre un pico y el siguiente.
          </p>
          <p>
            Antes de llegar a una crisis visible, el cuerpo avisa con señales discretas que conviene aprender a leer temprano: mandíbula apretada sin darte cuenta, hombros elevados hacia las orejas, irritabilidad desproporcionada ante contratiempos menores, digestiones pesadas y dificultad para leer una página completa sin saltar de pensamiento. Reconocer estas señales tempranas te permite introducir pausas reales hoy en lugar de esperar a un parón forzoso meses después.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Dimensión</th>
                  <th className="p-4 font-bold">Estrés agudo adaptativo</th>
                  <th className="p-4 font-bold">Estrés crónico agotador</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Duración</td>
                  <td className="p-4 text-emerald-700 font-semibold">Minutos a horas con cierre claro</td>
                  <td className="p-4 text-rose-700 font-semibold">Semanas o meses sin fase real de pausa</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Efecto en la mente</td>
                  <td className="p-4 text-slate-700">Enfoque temporal y movilización práctica</td>
                  <td className="p-4 text-slate-700">Niebla mental, dispersión y rumiación constante</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Señal física típica</td>
                  <td className="p-4 text-slate-700">Pulso vivo que cede pronto al terminar</td>
                  <td className="p-4 text-slate-700">Tensión mandibular, fatiga al despertar y mal sueño</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Ecuación cotidiana de resiliencia frente a desgaste"
            formula="Estado semanal = Carga diaria sostenida − Bloques reales de recuperación"
            accentColor="rose"
            variables={[
              { symbol: "Carga diaria", label: "Exigencia laboral, tareas domésticas, presión financiera e interrupciones constantes" },
              { symbol: "Recuperación real", label: "Sueño reparador (7–8 h) + desconexión sin pantallas + pausa física o social" },
              { symbol: "Equilibrio sano", label: "Carga alta acompañada de pausas diarias reales → adaptación y resiliencia" },
              { symbol: "Déficit crónico", label: "Carga sostenida con desconexión nula → irritabilidad, agotamiento y niebla cognitiva" }
            ]}
            example={{
              title: "Dos profesionales con la misma intensidad laboral de 8 horas",
              inputs: ["Carga = 8/10", "Persona A: 0 pausas + correos hasta las 22:30", "Persona B: cierre 18:30 + 25 min paseo + sueño 7.5 h"],
              calculation: "Mismo volumen objetivo de problemas en la oficina, pero Persona B cierra el ciclo fisiológico cada tarde permitiendo que el cortisol baje antes de dormir.",
              result: "La diferencia decisiva rara vez es cero estrés, sino proteger ventanas diarias de recuperación."
            }}
            takeaway="Esperar a que desaparezcan todos los problemas de la vida para empezar a descansar garantiza pasar años en modo alerta."
          />

          <MythVsEvidenceCard
            title="Posponer el descanso hasta que llegue una temporada sin problemas"
            mythLabel="Error habitual"
            myth="Repetirse durante meses «cuando termine este trimestre tan intenso ya descansaré y retomaré mis hábitos»."
            consequence="Al terminar un proyecto aparece otro y la recuperación se aplaza indefinidamente hasta que el cuerpo impone una pausa en forma de insomnio, ansiedad intensa o agotamiento."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Integrar micro-recuperaciones diarias no negociables dentro de las semanas exigentes: pausas breves sin pantalla, cierre horario claro y sueño protegido."
            explanation="El sistema nervioso se regula por ciclos cortos de esfuerzo y reposo todos los días, exactamente igual que un músculo que entrena y recupera."
            source="Concepto de carga alostática (McEwen, New England Journal of Medicine) y recursos divulgativos de la American Psychological Association (APA)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Puntúa del 1 al 10 tu nivel promedio de tensión física esta semana e identifica cuál es tu primera alarma corporal (mandíbula apretada, hombros tensos, nudo en el estómago o impaciencia repentina)."
            ]}
            solutionText={`Vincula un chequeo corporal de 5 segundos a tres rutinas fijas del día (por ejemplo: al encender el ordenador, antes de almorzar y al cerrar la jornada): suelta la lengua del paladar, afloja la mandíbula y deja caer los hombros dos centímetros.`}
            solutionExplanation="Captar la tensión en el cuerpo cuando aún está en nivel 4 de 10 resulta mucho más sencillo que intentar frenar una explosión en nivel 9."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-01" accentColor="rose" objective="Distingues carga útil puntual de desgaste sostenido sin recuperación." />

          {/* CAP 2 */}
          <h2 id="sistema-nervioso-autonomo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-rose-600 shrink-0" /> 2. Cómo responde el sistema nervioso: activación simpática y freno parasimpático
          </h2>
          <p>
            Cuando recibes un mensaje conflictivo, una factura inesperada o una crítica delante de otros, tu cuerpo reacciona milisegundos antes de que hayas terminado de formular una frase lógica. La rama <strong>simpática</strong> del sistema nervioso autónomo acelera el latido cardíaco, vuelve la respiración más corta y torácica, tensa la musculatura y estrecha el foco mental hacia una visión de túnel orientada a la urgencia. Al mismo tiempo, la corteza prefrontal —encargada de la empatía, el matiz y la planificación serena— pierde eficiencia temporal.
          </p>
          <p>
            Esta asimetría neurobiológica explica una frustración universal: intentar discutir racionalmente contigo mismo en pleno pico de activación («no deberías estar así, cálmate ya») casi nunca funciona a la primera. Estás intentando enviar un memorando lógico a un cerebro que en ese instante prioriza la alarma corporal. La secuencia eficaz es siempre <strong>primero cuerpo, después mente</strong>: usar señales físicas rápidas para activar el <strong>freno parasimpático</strong> a través del nervio vago y, una vez bajado el pulso, evaluar decisiones con perspectiva.
          </p>
          <p>
            Conocer esta fisiología aporta un segundo beneficio inmediato: desactiva el miedo al propio miedo. Notar palpitaciones breves, calor en el rostro, sudoración en las manos o presión en el estómago no significa que estés perdiendo el control ni que vaya a ocurrir una catástrofe; es simplemente adrenalina cumpliendo su ciclo normal. Etiquetar la sensación con serenidad evita echar gasolina cognitiva a una ola fisiológica que suele ceder en pocos minutos.
          </p>

          <ProtocolCard
            title="Secuencia «primero cuerpo, después mente» ante un pico de alerta"
            subtitle="Qué hacer en los 90 segundos siguientes a un correo tenso, discusión o susto"
            duration="90 segundos"
            intensity="Aplicación inmediata"
            accentColor="rose"
            interactive={true}
            steps={[
              {
                label: "Pausa física obligatoria antes de responder",
                detail: "Aparta las manos del teclado o del teléfono; evita enviar mensajes, tomar decisiones o discutir en caliente mientras el pulso está acelerado."
              },
              {
                label: "Etiquetado sereno sin dramatizar",
                detail: "Nombra internamente lo que ocurre como un hecho biológico: «Esto es activación simpática pasajera; mi cuerpo está acelerado, pero no estoy en peligro real».",
                cue: "Nombrar la emoción reduce la reactividad de la amígdala en estudios de neuroimagen."
              },
              {
                label: "Señal parasimpática rápida (respiración o agua fresca)",
                detail: "Realiza 3–4 exhalaciones lentas prolongadas, bebe un sorbo de agua fresca o camina dos minutos cambiando de habitación."
              },
              {
                label: "Vuelta a la corteza prefrontal",
                detail: "Solo cuando notes los hombros más bajos y la respiración menos agitada, redacta la respuesta o decide el siguiente paso práctico."
              }
            ]}
            note="Muchos conflictos laborales y personales graves se evitan simplemente interponiendo noventa segundos de regulación fisiológica entre el estímulo y la respuesta."
          />

          <MythVsEvidenceCard
            title="Asustarte ante síntomas físicos normales de activación"
            mythLabel="Bucle amplificador"
            myth="Notar el corazón acelerado o un nudo en el estómago y pensar de inmediato «algo grave me está pasando, voy a perder el control»."
            consequence="La interpretación catastrófica dispara una segunda descarga de adrenalina en cuestión de segundos, intensificando exactamente las sensaciones físicas que te asustaban."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Reconocer las sensaciones como una respuesta autónoma transitoria, mantener la postura abierta y prolongar suavemente la exhalación para activar el freno parasimpático."
            explanation="Cuando dejas de luchar contra la descarga inicial de adrenalina y le das salida respiratoria, la fisiología desciende por sí misma en pocos minutos."
            source="Psicoeducación de la respuesta autónoma en protocolos clínicos de ansiedad (NIMH; Barlow, Clinical Handbook of Psychological Disorders)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "La próxima vez que percibas un pico súbito de tensión física durante tu jornada (un correo molesto, un retraso o un imprevisto), nómbralo en voz baja («activación física temporal») y retrasa tu respuesta dos minutos completos."
            ]}
            solutionText={`Mientras pasan esos dos minutos, levántate de la silla, afloja hombros y haz cuatro ciclos de exhalación lenta antes de tocar el teclado. Después evalúa si lo que ibas a responder en caliente sigue siendo útil.`}
            solutionExplanation="Practicar esta pausa en situaciones cotidianas de baja intensidad entrena el reflejo para cuando llegue un desafío mayor."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-02" accentColor="rose" objective="Reconoces la respuesta autónoma y regulas primero el cuerpo antes de decidir." />

          {/* CAP 3 */}
          <h2 id="regulacion-somatica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wind className="w-8 h-8 text-rose-600 shrink-0" /> 3. Respiración fisiológica y regulación somática en menos de dos minutos
          </h2>
          <p>
            Aunque no puedes ordenar de manera voluntaria a tus glándulas suprarrenales que frenen ni pedirle directamente al corazón que reduzca sus latidos, el sistema respiratorio ofrece una puerta bidireccional extraordinaria: funciona en automático, pero puedes tomar su control en cualquier segundo. Al inhalar el ritmo cardíaco se acelera ligeramente, mientras que al <strong>exhalar más largo y despacio de lo que inhalas</strong> el nervio vago envía una señal directa al nodo sinusal reduciendo la frecuencia cardíaca casi de inmediato.
          </p>
          <p>
            Una de las herramientas más estudiadas por su rapidez en situaciones agudas es el <strong>suspiro fisiológico</strong> (descrito en neurobiología respiratoria y evaluado en ensayos controlados de la Universidad de Stanford): consiste en una inhalación nasal profunda, seguida sin soltar el aire por una segunda inhalación breve nasal para reabrir pequeños alvéolos pulmonares colapsados, y finalmente una exhalación muy lenta y prolongada por la boca. Entre tres y cinco ciclos seguidos (menos de un minuto) bastan para notar una bajada tangible de activación.
          </p>
          <p>
            Cuando la mente se siente desbordada por demasiados pensamientos simultáneos —o si cerrar los ojos te genera más inquietud que calma—, conviene combinar la respiración con <strong>anclaje sensorial externo (grounding 5-4-3-2-1)</strong> manteniendo los ojos abiertos. Dirigir deliberadamente la atención hacia texturas, colores y sonidos reales de la habitación saca al cerebro del bucle interno de anticipación y lo devuelve al entorno presente, donde normalmente estás seguro.
          </p>

          <RoutineTimerCard
            title="Temporizador de respiración reguladora (3 minutos)"
            subtitle="Secuencia guiada de suspiro fisiológico, exhalación prolongada y descarga corporal"
            accentColor="rose"
            items={[
              {
                name: "Suspiro fisiológico (4–5 ciclos)",
                durationSeconds: 60,
                cue: "Inhala profundo por la nariz, añade un segundo sorbo breve nasal arriba del todo y exhala largo y despacio por la boca (6–8 s)."
              },
              {
                name: "Respiración nasal 4–6 continua",
                durationSeconds: 90,
                cue: "Inhala suave en 4 segundos y exhala silencioso en 6 segundos sin forzar el pecho ni hiperventilar."
              },
              {
                name: "Anclaje corporal con ojos abiertos",
                durationSeconds: 30,
                cue: "Siente el contacto firme de las plantas de los pies en el suelo, suelta la mandíbula y nombra tres objetos reales frente a ti."
              }
            ]}
          />

          <ProtocolCard
            title="Protocolo de anclaje sensorial 5-4-3-2-1 (ojos abiertos)"
            subtitle="Útil en picos de sobrecarga mental, lugares concurridos o cuando sentarse en silencio agobia"
            duration="2 minutos"
            intensity="Suave y discreto"
            accentColor="rose"
            interactive={true}
            steps={[
              {
                label: "5 cosas que ves a tu alrededor",
                detail: "Nombra mentalmente cinco objetos reales fijándote en su color o forma (una lámpara, el marco de una ventana, el color de tu taza)."
              },
              {
                label: "4 sensaciones físicas que tocas",
                detail: "Registra el respaldo de la silla, la tela de tu camisa, la temperatura de la mesa o tus pies apoyados contra el suelo.",
                cue: "Presionar suavemente las yemas de los dedos entre sí ayuda a fijar la atención somática."
              },
              {
                label: "3 sonidos reales del entorno",
                detail: "Identifica sonidos presentes cercanos o lejanos sin juzgarlos (tráfico, un ventilador, pasos o el silencio del cuarto)."
              },
              {
                label: "2 olores y 1 exhalación lenta de cierre",
                detail: "Percibe dos aromas del ambiente (café, jabón, aire fresco) y cierra con una exhalación suave de seis segundos."
              }
            ]}
            note="Entrena estas herramientas dos veces por semana en momentos tranquilos: cuando el cuerpo ya conoce el gesto, resulta mucho más accesible en días tensos."
          />

          <MythVsEvidenceCard
            title="Respirar rápido y a bocanadas profundas intentando calmarte"
            mythLabel="Error frecuente"
            myth="Tomar inhalaciones rápidas, forzadas y superficiales por la boca pensando que «necesito meter más oxígeno rápido»."
            consequence="Hiperventilar reduce bruscamente el dióxido de carbono en sangre, lo que provoca mareo, hormigueo en manos y sensación de falta de aire, alimentando el pánico."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Priorizar siempre inhalaciones nasales moderadas seguidas de exhalaciones lentas, suaves y más largas que la inhalación (ej. 4 s inhalo → 6–8 s exhalo)."
            explanation="El mecanismo relajante no está en llenar los pulmones a la fuerza, sino en ralentizar el ritmo y alargar la fase espiratoria para estimular el tono vagal."
            source="Balban et al. (Cell Reports Medicine, 2023), ensayo controlado sobre suspiro cíclico frente a otras prácticas respiratorias para la reducción del estrés."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Practica ahora mismo tres ciclos completos del Suspiro Fisiológico con el temporizador de arriba mientras estás tranquilo, observando cómo se siente el pecho al finalizar la tercera exhalación."
            ]}
            solutionText={`Secuencia exacta por ciclo:\n1. Inhalación nasal profunda (~80 % de capacidad).\n2. Pequeño refuerzo nasal extra sin soltar aire.\n3. Exhalación lenta y continua por la boca durante 6–8 segundos.\nRepite 3 a 5 veces sin apresurarte.`}
            solutionExplanation="Aprender el gesto motor en un momento sereno permite recuperarlo en diez segundos cuando aparezca una situación estresante real."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-03" accentColor="rose" objective="Aplicas suspiro fisiológico y anclaje sensorial para bajar picos agudos." />

          {/* CAP 4 */}
          <h2 id="pensamientos-tcc" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 4. Pensamientos automáticos, catastrofismo y reencuadre cognitivo (TCC)
          </h2>
          <p>
            Bajo presión o cansancio, la mente humana tiende a generar atajos interpretativos muy veloces llamados <strong>pensamientos automáticos</strong>. Aunque resultan útiles para anticipar riesgos, con frecuencia aplican sesgos exagerados: convierten un tropiezo concreto en una condena global («siempre arruino todo»), suponen hostilidad ajena ante un silencio breve («no respondió al instante, está enfadado conmigo») o proyectan el peor escenario imaginable como si ya estuviera ocurriendo.
          </p>
          <p>
            La <strong>Terapia Cognitivo-Conductual (TCC)</strong>, uno de los enfoques psicoterapéuticos con mayor respaldo empírico, propone una actitud científica frente a esos pensamientos: tratarlos como <em>hipótesis verificables</em> en lugar de sentencias definitivas. El objetivo no es sustituir una exageración negativa por un optimismo artificial («todo saldrá perfecto siempre»), que el propio cerebro rechaza por falso, sino construir una lectura <strong>realista, matizada y útil</strong> basada en hechos comprobables.
          </p>
          <p>
            Poner esa revisión por escrito en cuatro columnas sencillas —situación concreta, pensamiento automático, evidencia a favor y en contra, y respuesta alternativa realista— rompe el bucle de rumiación. Cuando una preocupación deja de dar vueltas dentro de la memoria de trabajo y se observa sobre el papel, pierde gran parte de su carga dramática y deja espacio para acciones concretas.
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
                  <td className="p-4 text-slate-700">&quot;Si fallo hoy, soy un fracaso total&quot;</td>
                  <td className="p-4 text-slate-700">¿Qué matices reales existen entre 0 y 100?</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Lectura de mente</td>
                  <td className="p-4 text-slate-700">&quot;No me contestó rápido, está enfadado&quot;</td>
                  <td className="p-4 text-slate-700">¿Qué 3 explicaciones neutrales existen (reunión, cansancio, sin señal)?</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Catastrofismo</td>
                  <td className="p-4 text-slate-700">&quot;Esto acabará destruyendo todo mi año&quot;</td>
                  <td className="p-4 text-slate-700">¿Cuál es el escenario más probable realmente y cómo se maneja?</td>
                </tr>
              </tbody>
            </table>
          </div>

          <EditorialTemplateCard
            title="Registro breve de reencuadre cognitivo (4 columnas TCC)"
            category="Herramienta cognitiva"
            accentColor="rose"
            template={`REGISTRO TCC EN 4 PASOS
--------------------------------------------------
1. SITUACIÓN OBJETIVA (qué pasó, como lo grabaría una cámara):
   Ej.: Envié un informe con una cifra errónea en la tabla 2.

2. PENSAMIENTO AUTOMÁTICO (qué me dijo mi mente al instante):
   Ej.: «Van a pensar que soy incompetente y perderé su confianza».

3. PRUEBAS REALES A FAVOR Y EN CONTRA:
   • A favor: Hubo un error real que requiere corrección rápida.
   • En contra: En los últimos meses entregué decenas de informes correctos; los errores puntuales se corrigen con una fe de erratas clara.

4. RESPUESTA ALTERNATIVA REALISTA + SIGUIENTE PASO:
   Ej.: «Es incómodo equivocarme, pero es un error acotado. Envío la corrección clara hoy en 10 minutos y añado una revisión rápida antes de futuros envíos».`}
            usageTip="Tres preguntas de apoyo rápido si tienes poco tiempo: ¿qué pruebas reales tengo?, ¿qué le diría a un buen amigo en este caso? y ¿qué peso tendrá esto dentro de seis meses?"
          />

          <MythVsEvidenceCard
            title="Tomar la intensidad de una emoción como prueba de un hecho futuro"
            mythLabel="Distorsión frecuente (Razonamiento emocional)"
            myth="Sentir una oleada fuerte de miedo o inseguridad y concluir automáticamente «si lo siento con tanta fuerza es porque algo terrible va a suceder seguro»."
            consequence="Confunde un estado emocional real con la probabilidad objetiva de un acontecimiento, disparando evitación y desgaste mental innecesario."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Validar la emoción sin discutirla («ahora mismo siento mucha tensión») mientras examinas por separado los hechos verificables y tus recursos reales para responder."
            explanation="Una emoción intensa merece atención y cuidado, pero no es un pronóstico fiable del futuro."
            source="Fundamentos de Terapia Cognitivo-Conductual (Beck Institute; APA Clinical Practice Guidelines)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Elige una preocupación repetitiva de esta semana y completa en papel las cuatro columnas del registro TCC anterior: situación, pensamiento automático, evidencia objetiva y respuesta realista."
            ]}
            solutionText={`Revisa que tu cuarta columna no sea una frase vacía de ánimo («todo saldrá genial»), sino una afirmación creíble que reconozca la dificultad real junto con el pequeño paso concreto que sí depende de ti.`}
            solutionExplanation="Ver la distorsión escrita fuera de la cabeza debilita el bucle repetitivo y devuelve claridad práctica."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-04" accentColor="rose" objective="Cuestionas distorsiones automáticas mediante evidencia objetiva realista." />

          {/* CAP 5 */}
          <h2 id="enfoque-act-valores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-rose-600 shrink-0" /> 5. Aceptación, defusión y acción guiada por valores ante la ansiedad (ACT)
          </h2>
          <p>
            Hay momentos en los que debatir un pensamiento ansioso no basta o termina convirtiéndose en otra forma agotadora de rumiación. Cuanto más te ordenas a ti mismo «no puedo estar nervioso hoy, tengo que sacar esta idea de mi cabeza», más fuerza cobra exactamente esa idea. La <strong>Terapia de Aceptación y Compromiso (ACT)</strong> aborda este dilema desde un ángulo complementario y liberador: en lugar de esperar a que desaparezca toda incomodidad para vivir, entrenas la <strong>flexibilidad psicológica</strong> para actuar según tus valores incluso con algo de ruido interno de fondo.
          </p>
          <p>
            Una habilidad central de ACT es la <strong>defusión cognitiva</strong>, que consiste en dar un paso atrás y observar un pensamiento como un evento mental pasajero en vez de fusionarte con él como si fuera una orden literal. Hay una diferencia enorme entre pensar «no sirvo para esto» (fusión total) y notar «estoy teniendo el pensamiento de que no sirvo para esto» o «mi mente está reproduciendo de nuevo la historia de la duda». Ese milímetro de distancia devuelve margen de elección.
          </p>
          <p>
            El segundo pilar es la <strong>acción comprometida guiada por valores</strong>. Los objetivos se tachan y terminan, pero los valores son direcciones constantes (cuidado, honestidad, curiosidad, presencia familiar, rigor profesional). Cuando la ansiedad intenta estrechar tu vida hacia la evitación, preguntarte qué gesto pequeño de cinco minutos honra hoy un valor importante para ti transforma la parálisis en movimiento sereno.
          </p>

          <ProtocolCard
            title="Protocolo ACT: defusión y brújula de valores en 3 pasos"
            subtitle="Cómo avanzar cuando la mente genera duda o incomodidad persistente"
            duration="2 minutos"
            intensity="Práctica mental cotidiana"
            accentColor="rose"
            interactive={true}
            steps={[
              {
                label: "Paso 1: Inserta la frase puente de defusión",
                detail: "Cambia «va a salir fatal» por «estoy teniendo el pensamiento de que va a salir fatal» o «noto que mi mente está en modo alarma otra vez».",
                cue: "No intentas borrar el pensamiento; simplemente dejas de obedecerlo en piloto automático."
              },
              {
                label: "Paso 2: Haz espacio a la incomodidad física normal",
                detail: "Aceptar que sentir nervios antes de algo importante forma parte de estar vivo elimina la lucha secundaria que multiplica el agotamiento."
              },
              {
                label: "Paso 3: Elige una acción mínima guiada por valores",
                detail: "Pregúntate: «¿Qué paso concreto de 5–10 minutos cuida ahora mismo lo que de verdad me importa (aprendizaje, afecto, responsabilidad)?» y ejecútalo llevando los nervios de acompañante."
              }
            ]}
            note="La confianza estable suele aparecer como consecuencia de actuar gradualmente pese a la incomodidad tolerable, casi nunca como requisito previo."
          />

          <MythVsEvidenceCard
            title="Esperar a no sentir miedo ni duda para dar un paso importante"
            mythLabel="Trampa de la evitación"
            myth="Posponer entrevistas, conversaciones honestas, citas médicas o proyectos personales durante meses diciendo «empezaré en cuanto desaparezca por completo mi ansiedad»."
            consequence="Cada vez que evitas un escenario seguro pero incómodo, tu cerebro registra alivio inmediato y concluye que el peligro era real, agrandando la ansiedad futura."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Llevar la incomodidad como pasajero en el asiento de al lado mientras tú mantienes las manos en el volante dando pasos graduales hacia tus valores."
            explanation="La exposición progresiva y la acción valiosa enseñan al sistema nervioso por experiencia directa que puede tolerar la incertidumbre y salir adelante."
            source="Hayes, Strosahl & Wilson, Acceptance and Commitment Therapy (ACT) y evidencia clínica de la Association for Contextual Behavioral Science (ACBS)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Aplica hoy la frase puente «Estoy teniendo el pensamiento de que...» ante una autocrítica repetitiva y añade un gesto mínimo de 5 minutos hacia algo que valoras sin esperar a sentirte cien por cien seguro."
            ]}
            solutionText={`Ejemplo completo:\n• Ruido mental: «No voy a ser capaz de terminar este proyecto».\n• Defusión: «Noto que mi mente repite la historia de que no llegaré».\n• Acción de 5 minutos: Abrir el documento y redactar únicamente los tres encabezados del primer apartado.`}
            solutionExplanation="Despegar tu identidad del ruido mental reduce la parálisis y recupera la sensación de agencia personal."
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
            El cerebro no flota desconectado del resto del organismo: es un órgano metabólicamente muy exigente que depende cada hora de tu descanso nocturno, tu circulación sanguínea y tus ritmos circadianos. Intentar sostener estabilidad emocional durmiendo cinco horas diarias, encerrado bajo iluminación artificial y sentado doce horas seguidas equivale a conducir con el freno de mano puesto. Antes de buscar soluciones psicológicas sofisticadas, revisar estos tres fundamentos físicos suele despejar una parte sustancial del malestar cotidiano.
          </p>
          <p>
            El <strong>sueño insuficiente</strong> reduce directamente la comunicación reguladora entre la corteza prefrontal y la amígdala, aumentando la reactividad emocional ante cualquier contratiempo menor. Por su parte, la <strong>luz natural exterior</strong> durante la primera hora tras despertar sincroniza el pico sano de cortisol matinal y prepara el descanso nocturno. Y el <strong>movimiento físico regular</strong> —desde caminatas rápidas diarias de 25–30 minutos hasta entrenamiento de fuerza moderado— cuenta con metaanálisis sólidos que respaldan su efecto protector sobre síntomas leves y moderados de ansiedad y bajo ánimo.
          </p>
          <p>
            En los días grises en que falta energía para una sesión larga de gimnasio, resulta clave aplicar la <strong>activación conductual</strong>: bajar la barrera de entrada hasta hacerla casi imposible de rechazar. Salir a caminar solo diez minutos al aire libre con permiso explícito para regresar si al minuto diez sigues sin ganas rompe la inercia del sofá; la gran mayoría de las veces, el propio movimiento genera el impulso que no existía antes de abrir la puerta.
          </p>

          <MythVsEvidenceCard
            title="Subestimar cuánto agrava la ansiedad dormir mal y abusar de cafeína tardía"
            mythLabel="Bucle invisible"
            myth="Compensar noches de cinco horas con cafés fuertes a las cinco de la tarde y pensar que la irritabilidad constante es solo un rasgo de personalidad."
            consequence="La cafeína tardía recorta el sueño profundo, eleva el pulso basal y reproduce exactamente sensaciones corporales de ansiedad (palpitaciones, inquietud y tensión), perpetuando el ciclo."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Proteger una ventana regular de 7–8 horas de sueño, cortar cafeína 8–9 horas antes de acostarte, recibir 15 minutos de luz exterior matinal y caminar 25–30 minutos diarios."
            explanation="Estabilizar los pilares biológicos amplía tu ventana de tolerancia emocional para que las mismas exigencias laborales pesen mucho menos."
            source="Metaanálisis sobre actividad física y salud mental (BMJ, 2024; Singh et al., British Journal of Sports Medicine, 2023) y guías del NIMH."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Sal mañana durante 15 minutos al aire libre dentro de la primera hora tras despertar (caminando a paso cómodo, sin mirar al sol directo y dejando el teléfono guardado en el bolsillo)."
            ]}
            solutionText={`Checklist físico mínimo diario que protege el ánimo:\n• 15 minutos de luz exterior temprana.\n• 20–30 minutos de movimiento (o regla mínima de 10 minutos en días pesados).\n• Hora de despertar constante y corte de cafeína temprano.`}
            solutionExplanation="Combinar luz natural y movimiento suave sin pantallas mejora al mismo tiempo la alerta de la mañana y la facilidad para dormir esa noche."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-06" accentColor="rose" objective="Proteges sueño regular, luz natural y movimiento diario como base anímica." />

          {/* CAP 7 */}
          <h2 id="sobrecarga-digital" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 7. Higiene de atención y reducción de sobrecarga informativa o digital
          </h2>
          <p>
            La atención humana es un recurso finito, pero la mayoría de las plataformas digitales están optimizadas para retener la mirada todo el tiempo posible. Los algoritmos de redes sociales y portales de noticias amplifican de forma sistemática el contenido que genera indignación, urgencia, miedo o comparación social poco realista, porque esas emociones sostienen el desplazamiento infinito (<em>doomscrolling</em>) mejor que la serenidad.
          </p>
          <p>
            Consumir dos horas diarias de tragedias lejanas, debates agresivos y vidas editadas ajenas sobrecarga el sistema de amenaza del cerebro sin otorgarte ninguna herramienta práctica de control. Esa fatiga atencional se traduce en una sensación difusa de inquietud, menor paciencia con las personas que tienes físicamente delante y dificultad creciente para disfrutar tareas pausadas como leer, conversar o cocinar sin mirar la pantalla.
          </p>
          <p>
            Cuidar tu salud digital no exige desaparecer de internet ni volver al siglo pasado; basta diseñar fricciones inteligentes en el entorno para que seas tú quien decide cuándo informarte. Filtrar notificaciones, concentrar las noticias en una única franja diurna breve y aplicar el filtro del <strong>círculo de control</strong> («¿puedo actuar hoy sobre esto o solo estoy acumulando angustia pasiva?») recupera horas de calma cada semana.
          </p>

          <ProtocolCard
            title="Dieta informativa e higiene de atención en 4 reglas"
            subtitle="Reduce el ruido digital sin perder información útil ni desconectarte del mundo"
            duration="15 min de ajuste único"
            intensity="Alto retorno mental"
            accentColor="rose"
            interactive={true}
            steps={[
              {
                label: "Audita y silencia notificaciones no humanas",
                detail: "Desactiva avisos de noticias de última hora, redes sociales, tiendas y promociones; conserva únicamente llamadas, calendario y mensajes directos de personas clave."
              },
              {
                label: "Crea una ventana única de noticias (15–20 min al mediodía)",
                detail: "Evita informarte en los primeros 30 minutos tras despertar y en la última hora antes de dormir; elige dos fuentes reposadas en lugar de titulares continuos."
              },
              {
                label: "Activa escala de grises o modo descanso tras las 21:30",
                detail: "Quitar color y brillo al teléfono por la noche reduce el atractivo visual compulsivo y facilita dejarlo fuera del dormitorio.",
                cue: "Colocar un despertador económico en la mesilla elimina la excusa de llevar el móvil a la cama."
              },
              {
                label: "Aplica el filtro del Círculo de Control",
                detail: "Antes de enredarte en una discusión online o una cadena alarmista, pregúntate si aporta una acción útil hoy; si la respuesta es no, cierra la pestaña."
              }
            ]}
            note="La calma mental mejora mucho más eliminando estímulos innecesarios que intentando compensarlos después con técnicas de relajación."
          />

          <MythVsEvidenceCard
            title="Empezar y cerrar cada día haciendo doomscrolling en la cama"
            mythLabel="Hábito drenante"
            myth="Abrir el teléfono nada más abrir los ojos para leer 35 minutos de noticias graves y redes sociales antes de levantarte."
            consequence="Entregas el tono emocional de toda tu mañana a titulares alarmistas en los primeros diez minutos del día y fragmentas tu atención antes de haber empezado."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Cargar el móvil fuera del dormitorio, empezar la mañana con agua, luz natural y desayuno tranquilo, y consultar noticias o redes en horarios elegidos por ti."
            explanation="Proteger la primera media hora y la última hora del día amortigua drásticamente la sensación crónica de prisa y amenaza."
            source="Investigación de la APA sobre consumo mediático, estrés informacional y bienestar psicológico cotidiano."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Desactiva ahora mismo las notificaciones de al menos dos aplicaciones no esenciales de tu teléfono y fija una hora concreta de la tarde a partir de la cual no consultarás noticias ni redes."
            ]}
            solutionText={`Deja en tu pantalla de inicio únicamente herramientas útiles (teléfono, mapas, calendario, notas) y mueve las redes sociales a una segunda pantalla dentro de una carpeta para añadir dos segundos de pausa consciente antes de abrirlas.`}
            solutionExplanation="Pequeñas fricciones de diseño en el teléfono reducen el uso automático mucho mejor que depender de la fuerza de voluntad."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-07" accentColor="rose" objective="Proteges tu atención frente a sobrecarga informativa y comparación digital." />

          {/* CAP 8 */}
          <h2 id="limites-saludables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-rose-600 shrink-0" /> 8. Establecer límites saludables en trabajo y relaciones sin sentir culpa
          </h2>
          <p>
            Decir «sí» de forma automática a cada petición adicional por miedo a decepcionar o generar incomodidad suele parecer amable a corto plazo, pero es una de las fuentes más frecuentes de agotamiento y resentimiento silencioso. Cuando asumes compromisos que superan tu capacidad real, terminas entregando trabajo de peor calidad, recortando tu descanso nocturno y acumulando enfado hacia personas que muchas veces ni siquiera sabían que estabas saturado.
          </p>
          <p>
            Un <strong>límite asertivo</strong> no es un muro agresivo ni un gesto egoísta: es información honesta y respetuosa sobre tu tiempo, tu energía y tus prioridades reales para poder cumplir bien con lo que sí aceptas. Además, la forma en que comunicas un límite importa tanto como el límite mismo. El error clásico consiste en inventar cinco excusas largas y enrevesadas; cuantas más justificaciones añades, más invitas a la otra persona a rebatir cada excusa una por una.
          </p>
          <p>
            En el ámbito laboral híbrido o remoto, proteger la frontera entre jornada y descanso personal requiere reglas visibles y consistentes. Contestar mensajes de trabajo desde el sofá a las diez de la noche como supuesto gesto de compromiso educa rápidamente al entorno a esperar disponibilidad continua. Usar envíos programados a la mañana siguiente y cerrar canales de mensajería al terminar la jornada protege tu descanso mental y mejora el respeto mutuo dentro del equipo.
          </p>

          <ProtocolCard
            title="Higiene de límites laborales y fórmula asertiva en 3 pasos"
            subtitle="Cómo decir no o renegociar plazos con serenidad, respeto y sin sobrejustificarte"
            duration="30 segundos por mensaje"
            intensity="Comunicación clara"
            accentColor="rose"
            interactive={true}
            steps={[
              {
                label: "Paso 1: Reconoce o agradece con naturalidad",
                detail: "Abre con tono sereno y colaborativo: «Gracias por contar conmigo para esto» o «Entiendo que este asunto es importante para el equipo»."
              },
              {
                label: "Paso 2: Expresa el límite breve y sin excusas largas",
                detail: "Sé directo y amable: «Esta semana tengo la capacidad cerrada con las entregas actuales y no puedo asumirlo con la calidad que requiere».",
                cue: "Evita pedir disculpas excesivas o inventar explicaciones detalladas que abran negociación."
              },
              {
                label: "Paso 3: Ofrece alternativa realista o repriorización",
                detail: "Cierra con claridad operativa: «Puedo revisarlo el próximo jueves, o si es prioritario hoy, dime cuál de mis otras dos tareas movemos»."
              },
              {
                label: "Regla de higiene horaria nocturna",
                detail: "Define tu hora de cierre laboral, silencia notificaciones de trabajo fuera de horario y utiliza envío programado a las 08:30–09:00 si anotas una idea tarde."
              }
            ]}
            note="Sentir una ligera incomodidad inicial al empezar a poner límites es completamente normal; desaparece conforme compruebas que las relaciones sanas respetan la claridad."
          />

          <MythVsEvidenceCard
            title="Responder mensajes laborales a las 22:30 para demostrar compromiso"
            mythLabel="Hábito contraproducente"
            myth="Contestar correos «rápidamente» desde el sofá por la noche o en domingo para que nadie piense que estás desconectado."
            consequence="Educas tácitamente a clientes y colegas a esperar inmediatez 24/7, mantienes la mente en modo vigilancia laboral y conviertes una excepción puntual en expectativa permanente."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Acordar canales claros para verdaderas emergencias, cerrar notificaciones fuera de jornada y programar cualquier envío nocturno para primera hora del día laboral siguiente."
            explanation="Los equipos sostenibles valoran entregas fiables y comunicación predecible mucho más que respuestas agotadas a medianoche."
            source="Guías de salud ocupacional de la OMS sobre desconexión digital y prevención de riesgos psicosociales."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Piensa en una situación laboral o personal actual en la que sientas saturación o resentimiento silencioso y redacta una respuesta asertiva de dos o tres frases usando la fórmula de tres pasos."
            ]}
            solutionText={`Modelo de referencia:\n«Agradezco mucho la propuesta y me gustaría ayudar, pero para cumplir bien con lo que ya tengo comprometido esta semana no podré sumarme ahora. Si te sirve, lo retomamos a partir del lunes 15».`}
            solutionExplanation="Escribir el guion en calma antes de tener la conversación evita ceder por impulso o responder a la defensiva."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-08" accentColor="rose" objective="Comunicas límites claros de disponibilidad con respeto y serenidad." />

          {/* CAP 9 */}
          <h2 id="prevencion-burnout" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600 shrink-0" /> 9. Detectar a tiempo el agotamiento laboral (burnout) frente al cansancio normal
          </h2>
          <p>
            Es fácil confundir una semana exigente con el <strong>síndrome de desgaste ocupacional (burnout)</strong>, pero diferenciarlos a tiempo cambia por completo el pronóstico. El cansancio normal responde bien al descanso: tras dos noches de sueño profundo y un fin de semana despejado, recuperas energía, humor y perspectiva. En el burnout —reconocido por la Organización Mundial de la Salud en la CIE-11 como fenómeno ocupacional resultante de estrés laboral crónico no gestionado con éxito—, el lunes despiertas tan exhausto como terminaste el viernes.
          </p>
          <p>
            El burnout no es simplemente «trabajar mucho»; suele brotar de la combinación prolongada de sobrecarga crónica, escaso control sobre cómo haces tu trabajo, ambigüedad de expectativas, falta de reconocimiento o conflicto entre valores personales y entorno laboral. Por eso rara vez se resuelve únicamente tomando un día libre o haciendo respiraciones en la oficina si las condiciones de carga permanecen exactamente iguales al regresar.
          </p>
          <p>
            Reconocer sus tres dimensiones clásicas —agotamiento profundo que no cede, cinismo o distanciamiento emocional hacia tareas y personas que antes te importaban, y sensación persistente de ineficacia o niebla cognitiva— permite intervenir meses antes de llegar a un colapso funcional. Cuanto antes se abre una conversación de repriorización real y se busca valoración médica o psicológica si persiste, más corta resulta la recuperación.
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
                  <td className="p-4 text-slate-700">Fatiga profunda que no cede tras dormir o descansar el fin de semana</td>
                  <td className="p-4 text-slate-700">Recorte real de carga, sueño protegido y valoración médica</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Cinismo / Desapego</td>
                  <td className="p-4 text-slate-700">Irritabilidad, frialdad o rechazo hacia tareas, colegas o clientes</td>
                  <td className="p-4 text-slate-700">Renegociar prioridades y restaurar límites horarios claros</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Ineficacia percibida</td>
                  <td className="p-4 text-slate-700">Niebla mental y sensación de no avanzar pese a echar más horas</td>
                  <td className="p-4 text-slate-700">Eliminar multitarea y buscar apoyo organizativo o clínico</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Intentar curar el burnout trabajando aún más horas para ponerse al día"
            mythLabel="Trampa destructiva"
            myth="Quedarse hasta las nueve de la noche dos semanas seguidas intentando vaciar la bandeja de entrada para poder descansar tranquilo después."
            consequence="El trabajo pendiente nunca se acaba del todo, la eficacia por hora cae en picado por fatiga cognitiva y profundizas el desgaste hasta el bloqueo."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Hacer visible el cuello de botella proponiendo prioridades claras («puedo entregar bien A y B esta semana; si entra C, ¿cuál movemos?»), recortar horas extra y consultar con tu médico si los síntomas superan cuatro semanas."
            explanation="Cuando un recipiente desborda, la salida es cerrar el grifo y renegociar el alcance, no correr más rápido con los ojos cerrados."
            source="Clasificación CIE-11 de la OMS sobre síndrome de desgaste ocupacional (Burn-out) e investigación de Christina Maslach sobre factores organizativos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Haz hoy una revisión honesta de tus tres señales de alerta (agotamiento que no cede el fin de semana, cinismo creciente y niebla mental) y elige una sola carga actual que puedas simplificar, delegar o renegociar esta semana."
            ]}
            solutionText={`Si detectas al menos dos de las tres señales mantenidas durante más de cuatro semanas, prepara una reunión breve con tu responsable llevando tus 3 prioridades ordenadas y agenda también una consulta preventiva con medicina de familia o psicología sanitaria.`}
            solutionExplanation="Actuar en las fases tempranas del desgaste protege tu salud a largo plazo y evita recuperaciones prolongadas."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-09" accentColor="rose" objective="Identificas dimensiones tempranas de burnout y renegocias carga a tiempo." />

          {/* CAP 10 */}
          <h2 id="vinculos-y-apoyo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-rose-600 shrink-0" /> 10. Calidad de vínculos sociales y antídotos cotidianos frente al aislamiento
          </h2>
          <p>
            Pocas conclusiones en ciencia de la salud resultan tan consistentes como la del Estudio de Desarrollo Adulto de Harvard, que ha seguido a participantes durante más de ocho décadas: la <strong>calidad de los vínculos cercanos</strong> predice bienestar emocional, salud cerebral y longevidad con más fuerza que el estatus económico o el número de contactos superficiales. Los seres humanos somos animales sociales cuya regulación autónoma responde literalmente a la presencia de voces familiares, miradas confiables y apoyo recíproco.
          </p>
          <p>
            Sin embargo, el teletrabajo, las mudanzas, las jornadas largas y el agotamiento vespertino hacen que la soledad no deseada crezca silenciosamente incluso rodeados de pantallas. Existe una diferencia fisiológica abismal entre la interacción pasiva —dar «me gusta», ver historias o intercambiar mensajes rápidos de texto— y la <strong>conexión real</strong>, que implica escuchar la voz de otra persona, compartir un paseo, comer juntos o poder hablar con honestidad sin máscaras.
          </p>
          <p>
            Mantener una red de apoyo viva en la edad adulta no requiere fiestas multitudinarias ni grandes eventos difíciles de coordinar. Funciona mucho mejor instaurar micro-hábitos recurrentes de baja fricción: un café fijo de treinta minutos cada semana, una caminata con un amigo, una actividad presencial grupal (deporte, lectura, música o voluntariado) y el permiso consciente de pedir compañía tranquila cuando atraviesas una racha dura.
          </p>

          <ProtocolCard
            title="Anclas semanales de conexión humana real"
            subtitle="Pequeños rituales presenciales o de voz para prevenir el aislamiento progresivo"
            duration="1–2 h repartidas en la semana"
            intensity="Cuidado relacional"
            accentColor="rose"
            interactive={true}
            steps={[
              {
                label: "Un encuentro cercano o llamada de voz semanal (20–30 min)",
                detail: "Prioriza conversación real con un amigo o familiar donde puedas preguntar cómo está de verdad y compartir cómo estás tú."
              },
              {
                label: "Una actividad presencial recurrente en comunidad",
                detail: "Apúntate a un espacio con calendario fijo (clases, grupo de deporte suave, club de lectura o voluntariado) para que la conexión no dependa de improvisar cada semana.",
                cue: "La regularidad construye familiaridad y confianza sin presión."
              },
              {
                label: "Practicar el «paseo sin exigencia» en semanas cansadas",
                detail: "Si no tienes energía para una cena larga, propón veinte minutos de paseo tranquilo o un café breve en vez de desaparecer semanas enteras."
              },
              {
                label: "Aceptar y ofrecer apoyo práctico concreto",
                detail: "Pedir un favor sencillo o ayudar a alguien cercano fortalece el sentido de pertenencia y amortigua la percepción de sobrecarga."
              }
            ]}
            note="La calidad y seguridad emocional de dos o tres vínculos de confianza vale mucho más que decenas de interacciones superficiales en redes."
          />

          <MythVsEvidenceCard
            title="Aislarte durante semanas en una mala racha por no querer molestar"
            mythLabel="Reflejo contraproducente"
            myth="Cancelar todos tus planes y dejar de responder mensajes durante una etapa baja pensando «ya volveré a quedar cuando esté al cien por cien y no sea una carga»."
            consequence="El aislamiento amplifica la rumiación interna, quita perspectiva emocional y refuerza la sensación falsa de estar completamente solo frente al problema."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Enviar un mensaje honesto y breve proponiendo un plan de baja energía: «Ando algo saturado esta semana, ¿te apetece dar un paseo tranquilo de 20 minutos sin más?»."
            explanation="Las personas que te aprecian valoran poder acompañarte tal como estás; la conexión humana moderada actúa como amortiguador directo del estrés."
            source="Harvard Study of Adult Development (Waldinger & Schulz) y revisiones epidemiológicas sobre apoyo social y salud mental (Holt-Lunstad et al.)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Envía hoy mismo un mensaje o audio breve a un amigo o familiar cercano proponiendo dos huecos concretos esta semana para caminar, tomar un café o hablar por teléfono."
            ]}
            solutionText={`Cambia el vago «a ver cuándo nos vemos» por una propuesta concreta y fácil de aceptar: «¿Te viene bien un café rápido el jueves a las 18:30 o un paseo el sábado por la mañana?».`}
            solutionExplanation="Concretar día y hora transforma las buenas intenciones en apoyo emocional real dentro de tu calendario."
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
            Muchas personas sostienen en secreto la creencia de que, si dejan de juzgarse con dureza tras cometer un error, se volverán conformistas o perderán disciplina. La investigación psicológica sobre motivación y regulación emocional —impulsada entre otros por la psicóloga Kristin Neff— demuestra exactamente lo contrario: la <strong>autocrítica feroz</strong> dispara vergüenza y cortisol, incrementa el miedo al fracaso y empuja con frecuencia a la procrastinación o al abandono total del proyecto.
          </p>
          <p>
            La <strong>autocompasión realista</strong> no tiene nada que ver con la autocomplacencia vacía ni con eludir responsabilidades. Se apoya en tres componentes claros: reconocer con honestidad que un momento duele o resultó difícil (atención plena sin exagerar ni negar), recordar que cometer errores forma parte de la experiencia humana compartida (humanidad común en lugar de aislamiento) y dirigirte a ti mismo un tono firme, respetuoso y orientado a aprender, igual que harías con un gran amigo.
          </p>
          <p>
            Esta diferencia de tono interno resulta práctica y medible. Cuando un fallo se analiza desde la responsabilidad tranquila («esta parte no salió bien, veamos qué ajustar para el próximo intento») en vez del ataque a tu identidad («soy un desastre»), el sistema nervioso permanece lo bastante seguro como para asumir el error con rapidez, reparar daños si existen y volver a intentarlo antes.
          </p>

          <MythVsEvidenceCard
            title="Confundir dureza destructiva contigo mismo con disciplina sana"
            mythLabel="Mito perfeccionista"
            myth="Insultarte mentalmente durante horas tras un tropiezo laboral o personal creyendo que ese castigo garantiza que no volverás a fallar."
            consequence="Al asociar cada error con humillación interna, el cerebro empieza a evitar retos nuevos, procrastina por miedo a no hacerlo perfecto y agota tu autoestima."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Aplicar el Test del Mejor Amigo: reconocer el error sin dramatizar tu valía personal, asumir responsabilidad concreta y definir un único ajuste para la próxima vez."
            explanation="La amabilidad firme corrige conductas específicas sin destruir la motivación ni la salud emocional."
            source="Neff, K. (Annual Review of Psychology, 2023), revisión sobre autocompasión, resiliencia y motivación."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "La próxima vez que cometas un error cotidiano o no cumplas un objetivo del día, detente treinta segundos y háblate exactamente con el tono sereno y constructivo que emplearías con un amigo cercano."
            ]}
            solutionText={`Estructura práctica en dos frases:\n1. Humanidad común: «Es molesto equivocarse en algo que me importa, pero fallar forma parte de aprender».\n2. Responsabilidad concreta: «¿Qué pequeño paso corrige esto hoy y qué ajuste hago para la próxima vez?».`}
            solutionExplanation="Separar un fallo puntual de tu valía como persona acelera tanto la recuperación anímica como el aprendizaje real."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-11" accentColor="rose" objective="Sustituyes autocrítica paralizante por responsabilidad compasiva realista." />

          {/* CAP 12 */}
          <h2 id="descarga-cognitiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 12. Diario estructurado y descarga cognitiva de preocupaciones nocturnas
          </h2>
          <p>
            Si alguna vez te ha sorprendido la claridad repentina con la que aparecen tus tareas pendientes justo al apoyar la cabeza en la almohada, has experimentado el llamado <strong>efecto Zeigarnik</strong>: el cerebro mantiene activos en primer plano los asuntos inacabados por miedo a que se pierdan antes del día siguiente. Mientras esos pendientes y preocupaciones sigan únicamente en tu cabeza, la memoria de trabajo funciona como un navegador con treinta pestañas abiertas consumiendo recursos sin descanso.
          </p>
          <p>
            La <strong>descarga cognitiva estructurada</strong> (<em>brain dump</em>) resuelve este fenómeno en cinco minutos de escritura a mano en papel, preferiblemente al cerrar la jornada o dos horas antes de dormir. Estudios conductuales publicados en el <em>Journal of Experimental Psychology</em> mostraron que dedicar apenas cinco minutos a redactar una lista específica de tareas para los días siguientes acorta significativamente el tiempo necesario para quedarse dormido frente a simplemente repasar lo ya hecho.
          </p>
          <p>
            Para que la escritura calme de verdad y no se convierta en otra forma de dar vueltas al mismo enfado, conviene estructurarla con un cierre claro: volcar el máximo de tres prioridades concretas para mañana, aparcar cualquier preocupación abierta con hora de revisión diurna («revisar presupuesto mañana a las 10:00») y anotar un pequeño logro o momento valioso del día. Cerrar físicamente la libreta marca un punto final tangible para el sistema nervioso.
          </p>

          <RoutineTimerCard
            title="Pausa guiada de descarga mental vespertina (5 minutos)"
            subtitle="Úsala al terminar tu jornada o antes de cenar para vaciar pendientes y proteger tu noche"
            accentColor="rose"
            items={[
              {
                name: "Volcado rápido de pendientes (máx. 3)",
                durationSeconds: 120,
                cue: "Anota en papel las tres únicas tareas concretas que sí merecen tu atención mañana; saca todo lo demás de la cabeza."
              },
              {
                name: "Aparcamiento de una preocupación abierta",
                durationSeconds: 90,
                cue: "Escribe el asunto que ronda tu mente y asígnale una hora diurna concreta de revisión (ej. «mañana 10:00»)."
              },
              {
                name: "Un cierre positivo y respiración tranquila",
                durationSeconds: 90,
                cue: "Anota un gesto útil que hiciste hoy, cierra la libreta físicamente y realiza cuatro exhalaciones largas."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Usar un diario como pozo repetitivo de quejas sin cierre"
            mythLabel="Uso poco útil"
            myth="Escribir páginas interminables repitiendo exactamente el mismo enfado o miedo sin distancia, sin preguntas prácticas y justo antes de apagar la luz."
            consequence="En lugar de descargar tensión, la escritura puramente circular puede amplificar la rumiación y activar aún más el pulso antes de dormir."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Limitar la descarga a 5–10 minutos estructurados en papel, separando qué parte depende de ti mañana y cerrando físicamente la libreta al menos 90 minutos antes de acostarte."
            explanation="Externalizar los pendientes en un soporte fiable libera al cerebro de la obligación de vigilarte toda la noche para que no los olvides."
            source="Scullin et al. (Journal of Experimental Psychology: General, 2018), efectos de escribir listas de tareas antes de dormir sobre la latencia del sueño."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Deja hoy una libreta pequeña y un bolígrafo lejos de tus pantallas y realiza la descarga cognitiva de cinco minutos con el temporizador anterior anotando únicamente tres prioridades para mañana."
            ]}
            solutionText={`Si más tarde en la cama vuelve a aparecer uno de esos pensamientos, respóndete con calma una sola frase: «Ya está escrito en la libreta y lo reviso mañana a las 09:00».`}
            solutionExplanation="Entrenar el aparcamiento mental en papel despeja la almohada y reduce drásticamente los despertares con mente acelerada."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-12" accentColor="rose" objective="Descargas preocupaciones nocturnas en papel para proteger tu descanso." />

          {/* CAP 13 */}
          <h2 id="micrometas-proposito" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 13. Propósito cotidiano y micrometas alcanzables en etapas difíciles
          </h2>
          <p>
            En etapas de cansancio profundo, duelo, mudanza, enfermedad familiar o tristeza sostenida, los objetivos ambiciosos que en otro momento te inspiraban pueden convertirse en una fuente diaria de parálisis. Cuando la energía disponible está al 50 %, exigirte planes grandiosos («rehacer toda mi rutina, entrenar una hora diaria y reorganizar toda la casa esta semana») garantiza incumplimiento y refuerza la sensación de impotencia.
          </p>
          <p>
            Aquí resulta extraordinariamente eficaz reducir deliberadamente la escala hacia <strong>micrometas alcanzables</strong> y activar lo que podemos llamar tu <strong>Modo Mantenimiento</strong>. En lugar de abandonar por completo tus cuidados bajo la lógica de todo o nada, bajas el listón a una versión mínima viable que cabe en diez minutos: caminar alrededor de la manzana en vez de correr diez kilómetros, ordenar únicamente tu escritorio en lugar de toda la vivienda o responder un solo mensaje pendiente de alguien querido.
          </p>
          <p>
            Cumplir tres micrometas concretas en un día pesado reconstruye el sentido de agencia personal y mantiene vivo el propósito cotidiano. El propósito rara vez consiste en una gran epifanía abstracta; suele construirse a través de pequeños actos coherentes con lo que te importa —cuidar tu salud básica, acompañar bien a alguien, avanzar un párrafo en algo valioso— repetidos con flexibilidad según la estación vital que atraviesas.
          </p>

          <MythVsEvidenceCard
            title="Exigirte rendimiento máximo durante crisis vitales o semanas de duelo"
            mythLabel="Expectativa rígida"
            myth="Sentirte culpable por rendir al 60 % durante una etapa familiar compleja, una enfermedad o un cambio vital intenso y forzarte a sostener exactamente el mismo ritmo."
            consequence="Ignorar la carga emocional extra acumula agotamiento profundo, eleva la autocrítica y alarga mucho más el tiempo de recuperación."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Activar temporalmente tu «Modo Mantenimiento» basado en tres pilares mínimos diarios (sueño protegido, comida sencilla real y una micro-acción significativa) hasta recuperar margen."
            explanation="Adaptar tu nivel de exigencia a tus recursos reales actuales es una muestra madura de inteligencia emocional práctica, no de debilidad."
            source="Principios de activación conductual graduada y psicología de la adaptación (APA / NIMH)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Define hoy por escrito tu «Lista de Modo Mantenimiento»: las tres micrometas diarias de 5 a 15 minutos que sostienen tu estabilidad emocional cuando atraviesas semanas exigentes."
            ]}
            solutionText={`Ejemplo realista de Modo Mantenimiento:\n1. Ducha templada y dos comidas sencillas reales con agua.\n2. Salir 10–15 minutos a caminar con luz natural.\n3. Respetar la hora de acostarme dejando el teléfono fuera de la cama.`}
            solutionExplanation="Tener definida de antemano tu versión mínima evita la espiral de abandono total y culpa en los días más cuesta arriba."
          />
          <ChapterCompleteButton guideSlug="bienestar-mental" chapterId="bie-13" accentColor="rose" objective="Regulas metas a escala manejable protegiendo continuidad en épocas exigentes." />

          {/* CAP 14 */}
          <h2 id="ayuda-profesional-clinica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-rose-600 shrink-0" /> 14. Cuándo pedir ayuda clínica: psicoterapia basada en evidencia y salud profesional
          </h2>
          <p>
            Las herramientas educativas de esta guía —respiración, sueño, límites, reencuadre y vínculos— son muy valiosas para el cuidado cotidiano y la prevención, pero existe una frontera clara que conviene nombrar con total honestidad: <strong>la divulgación no sustituye la atención clínica profesional</strong>. Igual que nadie intenta curar una fractura ósea o una fiebre persistente leyendo artículos por orgullo, acudir a un psicólogo sanitario colegiado o a un psiquiatra cuando el malestar persiste es una decisión responsable y protectora.
          </p>
          <p>
            ¿Cuándo conviene dar el paso sin esperar más? Cuando la tristeza, la ansiedad intensa, el insomnio o la sensación de bloqueo se mantienen durante más de dos a cuatro semanas interfiriendo con tu trabajo, estudios o relaciones; cuando aparecen ataques de pánico recurrentes o conductas de evitación que encogen tu vida; cuando recurres al alcohol u otras sustancias para sobrellevar el día; o ante cualquier episodio de trauma, duelo complicado o desgaste severo. Y si surgen desesperanza aguda o pensamientos de autolesión, la indicación es acudir de inmediato a servicios de urgencias o líneas telefónicas gratuitas de ayuda 24 horas.
          </p>
          <p>
            Elegir bien a un profesional sanitario ofrece tranquilidad y eficacia. Merece la pena comprobar su colegiación o habilitación oficial vigente en tu país, preguntar qué enfoque terapéutico basado en evidencia utiliza (como TCC, ACT, terapia interpersonal o EMDR según el caso) y evaluar la alianza terapéutica: debes sentirte escuchado con respeto, confidencialidad y objetivos comprensibles, sin promesas milagrosas ni recetas rápidas sin fundamento clínico.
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
                  <td className="p-4 text-slate-700">Tristeza, ansiedad o insomnio &gt; 2–4 semanas afectando trabajo o vida diaria</td>
                  <td className="p-4 text-slate-700">Consultar médico de cabecera o psicólogo sanitario colegiado</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Ataques de pánico / evitación</td>
                  <td className="p-4 text-slate-700">Miedo intenso repetido que te lleva a evitar lugares, transporte o tareas</td>
                  <td className="p-4 text-slate-700">Psicoterapia basada en evidencia (TCC / exposición gradual)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Urgencia o riesgo vital</td>
                  <td className="p-4 text-slate-700">Desesperanza severa o pensamientos de autolesión</td>
                  <td className="p-4 text-rose-700 font-semibold">Emergencias locales o líneas gratuitas de atención inmediata 24 h</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Criterios prácticos para elegir profesional de salud mental"
            subtitle="Qué verificar antes de iniciar un proceso terapéutico seguro y eficaz"
            duration="Revisión previa"
            intensity="Seguridad clínica"
            accentColor="rose"
            interactive={true}
            steps={[
              {
                label: "Habilitación sanitaria oficial y número de colegiación",
                detail: "Comprueba siempre que se trata de un psicólogo clínico/sanitario o médico psiquiatra acreditado en el registro oficial de tu país."
              },
              {
                label: "Enfoque respaldado por evidencia para tu motivo de consulta",
                detail: "Pregunta con naturalidad cómo trabaja (TCC, ACT, terapia interpersonal, evaluación médica) y cómo se plantean los objetivos y el seguimiento."
              },
              {
                label: "Alianza terapéutica respetuosa y transparente",
                detail: "Tras las primeras sesiones evalúa si te sientes escuchado sin juicio, con confidencialidad y claridad sobre el plan de trabajo.",
                cue: "Cambiar de terapeuta si no encajas es un derecho habitual y sano, no un fracaso."
              },
              {
                label: "Desconfiar de promesas mágicas o soluciones instantáneas",
                detail: "Huye de cursos o pseudo-terapias no reguladas que prometen curar depresión clínica, ansiedad severa o trauma en un fin de semana."
              }
            ]}
            note="Pedir apoyo temprano acorta enormemente el sufrimiento y suele requerir intervenciones más breves que esperar años hasta el agotamiento extremo."
          />

          <MythVsEvidenceCard
            title="Esperar a tocar fondo o acudir a pseudo-terapias sin acreditación sanitaria"
            mythLabel="Error de riesgo"
            myth="Aguantar meses de sufrimiento creyendo que pedir terapia es debilidad, o buscar soluciones milagrosas en coachings no regulados para cuadros de depresión o trauma."
            consequence="Retrasa el diagnóstico adecuado, prolonga el deterioro laboral y familiar y puede empeorar trastornos perfectamente tratables."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Consultar con tu médico de atención primaria o con un profesional sanitario titulado en salud mental cuando los síntomas persistan o limiten tu día a día."
            explanation="La psicoterapia basada en evidencia y, cuando está indicada médicamente, la valoración psiquiátrica cuentan con décadas de ensayos clínicos que respaldan su eficacia y seguridad."
            source="Organización Mundial de la Salud (OMS) y National Institute of Mental Health (NIMH), guías sobre psicoterapias basadas en evidencia."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Guarda hoy mismo en un lugar accesible de tu libreta o agenda los teléfonos oficiales de atención emocional gratuita y urgencias sanitarias disponibles en tu país."
            ]}
            solutionText={`Referencias habituales de ayuda gratuita (verifica siempre el número local vigente):\n• España: 024 (Línea de atención a la conducta suicida) / 112 Emergencias.\n• Estados Unidos: 988 (Suicide & Crisis Lifeline) / 911.\n• México: 800 911 2000 (Línea de la Vida) / 911.\n• Otros países: tu centro de salud público local y directorio oficial del Ministerio de Salud.`}
            solutionExplanation="Contar con contactos verificados de antemano ahorra minutos valiosos si algún día tú o un ser querido los necesita."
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
            El bienestar mental sostenible no funciona como un curso que se completa una vez y se archiva para siempre; se parece mucho más al mantenimiento ligero y periódico de un jardín o un vehículo. Cuando revisas cada domingo durante diez minutos cómo han estado tu sueño, tu carga laboral, tu movimiento físico y tus vínculos cercanos, detectas desviaciones pequeñas en la primera semana —cuando todavía basta un ajuste sencillo— en lugar de descubrirlas tras tres meses de saturación acumulada.
          </p>
          <p>
            Este ritual semanal debe ser breve, honesto y libre de culpa. Su propósito no es ponerte una nota exigente ni regañarte por los días imperfectos, sino responder tres preguntas operativas: qué hábito o persona te aportó calma real esta semana, qué fricción o compromiso drenó tu energía por encima de lo razonable y qué único ajuste concreto protegerás en tu calendario de los próximos siete días.
          </p>
          <p>
            Con el paso de los meses, estos microajustes semanales componen un sistema silencioso pero extraordinariamente resistente. Te enseñan a reconocer tus propios patrones de alerta temprana, blindan tus espacios de descanso antes de que se llenen de compromisos secundarios y te recuerdan que cuidar de ti cuando estás relativamente estable es la mejor inversión para atravesar con serenidad las temporadas inevitablemente intensas.
          </p>

          <ProtocolCard
            title="Ritual de check-in emocional preventivo (10 minutos cada domingo)"
            subtitle="Cuatro comprobaciones ligeras para anticiparte al desgaste antes de que escale"
            duration="10 minutos"
            intensity="Mantenimiento semanal"
            accentColor="rose"
            interactive={true}
            steps={[
              {
                label: "Revisar los 3 pilares biológicos (sueño, luz y movimiento)",
                detail: "¿Cuántas noches dormiste ≥ 7 horas y cuántos días saliste al aire libre a caminar o entrenar? Si fallaron, priorízalos primero esta semana."
              },
              {
                label: "Auditar límites y sobrecarga de calendario",
                detail: "Mira tu agenda de lunes a viernes: ¿hay bloques sin descanso o compromisos secundarios que puedes simplificar o mover?"
              },
              {
                label: "Verificar conexión social real",
                detail: "Asegura al menos un espacio concreto de encuentro presencial o conversación tranquila con alguien de confianza.",
                cue: "Agendarlo el domingo evita que la semana laboral se lo trague."
              },
              {
                label: "Definir +1 hábito protector y −1 fricción",
                detail: "Elige una sola cosa que repetirás porque te dio calma y una sola fuente innecesaria de desgaste que recortarás los próximos siete días."
              }
            ]}
            note="Si durante tres revisiones dominicales seguidas notas deterioro sostenido de sueño, ánimo o ansiedad, utiliza ese registro como señal clara para pedir apoyo profesional."
          />

          <MythVsEvidenceCard
            title="Acordarte del autocuidado únicamente cuando ya estás desbordado"
            mythLabel="Enfoque reactivo"
            myth="Recortar sueño, paseos, pausas y vida social cada vez que llega una etapa ocupada, dejando el autocuidado para cuando ya estás al límite."
            consequence="Convierte tu bienestar en una actuación de emergencia cuando precisamente en las semanas exigentes es cuando más necesitas tus amortiguadores básicos."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Reservar en tu calendario bloques mínimos no negociables de sueño, pausa diaria y vida personal como parte fija de tu semana laboral."
            explanation="El mantenimiento ligero preventivo requiere una fracción del esfuerzo que exige recuperarse de un episodio severo de agotamiento."
            source="Principios de salud mental preventiva y autocuidado sostenible (OMS / APA)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Completa hoy mismo tu primer check-in semanal en cuatro líneas respondiendo: qué me dio calma esta semana, qué me drenó de más y qué único ajuste concreto aplicaré los próximos siete días."
            ]}
            solutionText={`Resumen ultracorto de cierre semanal:\n• +1 hábito protector a repetir: _____________________\n• −1 fricción o carga a recortar: ___________________\n• 1 bloque de descanso o encuentro social ya agendado: _____`}
            solutionExplanation="Mantener el ejercicio en menos de diez minutos asegura que puedas sostenerlo todo el año sin convertirlo en otra obligación pesada."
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
            <Wrench className="w-8 h-8 text-rose-600 shrink-0" /> 6 Protocolos y Plantillas Prácticas de Bienestar Mental
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas editoriales listas para copiar en tu libreta, notas personales o espacio de trabajo: regulación de 90 segundos, reencuadre TCC + defusión ACT, guiones de límites asertivos, autoevaluación preventiva de burnout, descarga cognitiva nocturna y auditoría semanal de estresores.
          </p>

          <EditorialTemplateCard
            title="1. Tarjeta de protocolo de 90 segundos ante pico de ansiedad o enfado"
            category="Regulación aguda"
            accentColor="rose"
            template={`PROTOCOLO DE 90 SEGUNDOS (PRIMERO CUERPO, LUEGO MENTE)
--------------------------------------------------
• Segundos 0–20 → PAUSA Y ETIQUETADO
  Aparta manos del teléfono o teclado. Nombra en calma:
  «Esto es activación simpática pasajera; mi cuerpo está acelerado, no en peligro».

• Segundos 20–70 → SUSPIRO FISIOLÓGICO (4 ciclos)
  Inhala profundo por nariz → segundo sorbo nasal breve → exhala muy lento por boca (6–8 s).

• Segundos 70–90 → DESCARGA FÍSICA Y ANCLAJE
  Suelta mandíbula y hombros, apoya firme ambos pies en el suelo y bebe un sorbo de agua fresca.

REGLA DE ORO:
No responder mensajes tensos ni tomar decisiones definitivas hasta completar los 90 segundos.`}
            usageTip="Guarda esta tarjeta en una nota fijada de tu teléfono o en tu escritorio para tenerla visible antes de responder conversaciones difíciles."
          />

          <EditorialTemplateCard
            title="2. Plantilla combinada de Reencuadre TCC + Defusión ACT"
            category="Claridad mental"
            accentColor="rose"
            template={`HOJA DE REENCUADRE Y ACCIÓN (TCC + ACT)
--------------------------------------------------
1. Pensamiento molesto que aparece hoy:
   «__________________________________________________»

2. Distancia ACT (Defusión):
   «Estoy teniendo el pensamiento de que ________________________».

3. Contraste con hechos objetivos (TCC):
   • Qué hechos reales respaldan esta preocupación: ______________
   • Qué hechos objetivos la matizan o contradicen: ______________

4. Respuesta realista equilibrada:
   ______________________________________________________

5. Micro-acción de 10 minutos alineada con mis valores:
   ______________________________________________________`}
            usageTip="Aplícala siempre en papel o texto plano cuando notes que llevas más de diez minutos dando vueltas al mismo escenario mental."
          />

          <EditorialTemplateCard
            title="3. Banco de guiones breves para límites asertivos sin culpa"
            category="Límites y comunicación"
            accentColor="rose"
            template={`GUIONES BREVES PARA PONER LÍMITES CON RESPETO
--------------------------------------------------
• Sobrecarga laboral / nueva tarea urgente:
  «Puedo encargarme bien de esto el jueves. Si necesita salir hoy, ¿cuál de mis otras dos prioridades prefieres que movamos?»

• Mensajes fuera de horario laboral:
  «Gracias por enviarlo; lo reviso con toda atención mañana a primera hora dentro de mi jornada».

• Plan social cuando estás saturado o agotado:
  «Me apetece muchísimo veros pronto, pero esta noche necesito acostarme temprano para recuperar fuerzas. ¿Quedamos el próximo fin de semana?»

• Petición que no puedes asumir:
  «Agradezco que cuentes conmigo, pero esta temporada tengo la capacidad cerrada y prefiero decirte que no a cumplir a medias».`}
            usageTip="Adapta el tono a tu voz natural manteniendo siempre la misma estructura: amabilidad breve + límite claro + cero excusas inventadas."
          />

          <EditorialTemplateCard
            title="4. Lista de alerta temprana de agotamiento laboral (Burnout)"
            category="Prevención ocupacional"
            accentColor="rose"
            template={`AUTOCHEQUEO PREVENTIVO DE DESGASTE (ÚLTIMAS 4 SEMANAS)
--------------------------------------------------
Marca lo que se haya repetido de forma sostenida:
[ ] Despierto agotado incluso después de dos días libres seguidos.
[ ] Siento cinismo, irritabilidad o desapego creciente hacia tareas que antes valoraba.
[ ] Tareas cotidianas me exigen mucho más esfuerzo por niebla mental o saturación.
[ ] Trabajo fuera de horario de manera habitual sin recuperar realmente el descanso.
[ ] He recortado sueño, ejercicio o contacto con amigos por falta de energía.

CRITERIO DE ACCIÓN:
• 0–1 marcas → Mantén tu check-in dominical y protege pausas diarias.
• 2–3 marcas → Renegocia alcance laboral esta semana y blinda cierre de jornada.
• ≥ 4 marcas o duración > 4 semanas → Prioridad alta: reducir carga y consultar con médico o psicólogo sanitario.`}
            usageTip="Repasa esta lista al final de cada mes, especialmente en cierres trimestrales o proyectos de alta presión."
          />

          <EditorialTemplateCard
            title="5. Plantilla de descarga cognitiva vespertina (5 minutos)"
            category="Higiene mental nocturna"
            accentColor="rose"
            template={`CIERRE MENTAL DEL DÍA (5 MINUTOS EN PAPEL)
--------------------------------------------------
Fecha: ___/___/2026 | Hora de cierre de pantallas: ____:____

1. TRES ÚNICAS PRIORIDADES CONCRETAS DE MAÑANA:
   1) ________________________________________________
   2) ________________________________________________
   3) ________________________________________________

2. PREOCUPACIÓN APARCADA HASTA MAÑANA:
   Asunto: ___________________________________________
   Hora diurna para revisarlo: ____:____

3. UN GESTO VALIOSO O LOGRO PEQUEÑO DE HOY:
   ___________________________________________________

[ ] Libreta cerrada físicamente → «Ya está guardado hasta mañana».`}
            usageTip="Realízala al terminar la jornada laboral o al menos dos horas antes de acostarte, nunca ya metido en la cama con el teléfono."
          />

          <EditorialTemplateCard
            title="6. Auditoría semanal de estresores y mantenimiento emocional"
            category="Revisión de domingo"
            accentColor="rose"
            template={`AUDITORÍA SEMANAL DE BIENESTAR Y ESTRESORES (10 MIN)
--------------------------------------------------
Semana del ___/___ al ___/___

PILARES PROTECTORES DE LA SEMANA
• Noches con ≥ 7 h de sueño reparador: ___ / 7
• Días con luz exterior y ≥ 20 min de movimiento: ___ / 7
• Encuentros sociales reales o llamadas de voz: ___
• ¿Respeté mis límites de cierre laboral? [ Sí / Parcial / No ]

MAPA RÁPIDO DE ESTRESORES
• Qué persona, hábito o momento me dio más calma esta semana:
  _____________________________________________________
• Qué fricción, tarea o hábito drenó más mi energía:
  _____________________________________________________

DECISIÓN PARA LOS PRÓXIMOS 7 DÍAS
• +1 hábito protector que mantendré en calendario:
  _____________________________________________________
• −1 carga o fricción concreta que simplificaré o recortaré:
  _____________________________________________________`}
            usageTip="Dedica diez minutos el domingo por la tarde con una infusión tranquila; guardar cuatro hojas seguidas te muestra con claridad qué dispara tu estrés y qué te devuelve equilibrio."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> Glosario de Bienestar Mental (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="rose" />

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

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="2026-12-07" />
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
