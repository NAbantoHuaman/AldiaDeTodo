import Link from 'next/link';
import Image from 'next/image';
import {
  Brain, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Heart, Activity, Compass, Users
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
  title: "Inteligencia Emocional desde Cero: Granularidad, Regulación y Límites Sanos (2026)",
  description: "Guía práctica de inteligencia emocional en 15 capítulos: función biológica de las emociones, secuestro amigdalar, granularidad emocional, pilares de Goleman, regulación vs supresión, reevaluación cognitiva, empatía vs compasión, CNV, límites sanos, autocompasión y 6 herramientas prácticas.",
  openGraph: {
    title: "Inteligencia Emocional desde Cero: Granularidad, Regulación y Límites Sanos (2026)",
    description: "Comprende tus emociones, nombra con precisión lo que sientes, regula reacciones impulsivas y pon límites sanos.",
    url: "https://aldiadetodo.com/guias/inteligencia-emocional",
    type: "article",
    images: [{ url: '/images/guias/inteligencia.png' }]
  },
  alternates: { canonical: '/guias/inteligencia-emocional' },
};

const chapters = [
  { id: "01", label: "Qué es y qué no es inteligencia emocional (lejos de la positividad tóxica)", href: "#que-es-inteligencia-emocional" },
  { id: "02", label: "Función biológica de las emociones: datos internos, no órdenes absolutas", href: "#funcion-biologica" },
  { id: "03", label: "Secuestro amigdalar y regla práctica de pausa de 90 segundos", href: "#secuestro-amigdalar" },
  { id: "04", label: "Granularidad emocional: por qué ampliar tu vocabulario reduce el malestar", href: "#granularidad-emocional" },
  { id: "05", label: "Los cinco pilares aplicados: autoconciencia, regulación, motivación, empatía, relación", href: "#cinco-pilares-goleman" },
  { id: "06", label: "Regulación física y emocional frente a supresión dañina", href: "#regulacion-vs-supresion" },
  { id: "07", label: "Reevaluación cognitiva: separar el hecho objetivo de la historia automática", href: "#reevaluacion-cognitiva" },
  { id: "08", label: "Empatía cognitiva frente a compasión para evitar desgaste por contagio", href: "#empatia-vs-compasion" },
  { id: "09", label: "Escucha empática real sin absorber ni intentar arreglar la vida ajena", href: "#escucha-sin-absorber" },
  { id: "10", label: "Comunicación No Violenta aplicada a desacuerdos cotidianos", href: "#cnv-emociones" },
  { id: "11", label: "Límites emocionales sanos: decir no sin culpabilidad ni hostilidad", href: "#limites-sanos" },
  { id: "12", label: "Manejo maduro de críticas, errores públicos y sensación de vergüenza", href: "#criticas-y-verguenza" },
  { id: "13", label: "Inteligencia emocional en equipos de trabajo y liderazgo cotidiano", href: "#equipos-y-liderazgo" },
  { id: "14", label: "Autocompasión práctica frente a autocrítica destructiva", href: "#autocompasion-practica" },
  { id: "15", label: "Plan de entrenamiento emocional en 4 semanas aplicables a tu rutina", href: "#plan-4-semanas-ie" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Biología, Vocabulario y Pausa",
    subtitle: "Positividad realista, emociones como señales, pausa de 90 s, granularidad y 5 pilares",
    chapters: [
      { id: "iem-01", num: "01", label: "Qué es y qué no es", href: "#que-es-inteligencia-emocional" },
      { id: "iem-02", num: "02", label: "Señales biológicas", href: "#funcion-biologica" },
      { id: "iem-03", num: "03", label: "Secuestro amigdalar", href: "#secuestro-amigdalar" },
      { id: "iem-04", num: "04", label: "Granularidad emocional", href: "#granularidad-emocional" },
      { id: "iem-05", num: "05", label: "Cinco pilares prácticos", href: "#cinco-pilares-goleman" },
    ],
  },
  {
    levelNumber: 2,
    title: "Regulación, Reevaluación y Empatía",
    subtitle: "Regular sin reprimir, reevaluar historias mentales, compasión sana y CNV",
    chapters: [
      { id: "iem-06", num: "06", label: "Regular vs reprimir", href: "#regulacion-vs-supresion" },
      { id: "iem-07", num: "07", label: "Reevaluación cognitiva", href: "#reevaluacion-cognitiva" },
      { id: "iem-08", num: "08", label: "Empatía vs compasión", href: "#empatia-vs-compasion" },
      { id: "iem-09", num: "09", label: "Escuchar sin absorber", href: "#escucha-sin-absorber" },
      { id: "iem-10", num: "10", label: "CNV en conflictos", href: "#cnv-emociones" },
    ],
  },
  {
    levelNumber: 3,
    title: "Límites, Crítica y Autocompasión",
    subtitle: "Poner límites firmes, gestionar vergüenza, clima de equipo y trato amable interno",
    chapters: [
      { id: "iem-11", num: "11", label: "Límites emocionales", href: "#limites-sanos" },
      { id: "iem-12", num: "12", label: "Crítica y vergüenza", href: "#criticas-y-verguenza" },
      { id: "iem-13", num: "13", label: "Clima de equipo", href: "#equipos-y-liderazgo" },
      { id: "iem-14", num: "14", label: "Autocompasión útil", href: "#autocompasion-practica" },
    ],
  },
  {
    levelNumber: 4,
    title: "Entrenamiento de 4 Semanas",
    subtitle: "Ejercicios breves semanales para trasladar teoría a situaciones reales",
    chapters: [
      { id: "iem-15", num: "15", label: "Plan 4 semanas", href: "#plan-4-semanas-ie" },
    ],
  },
];

const glossaryTerms = [
  { term: "Inteligencia Emocional", definition: "Conjunto entrenable de habilidades para percibir, nombrar, regular y expresar emociones propias y comprender las ajenas.", example: "Hacer una pausa antes de contestar enfadado" },
  { term: "Granularidad Emocional", definition: "Precisión del vocabulario con que distingues matices emocionales ('frustrado', 'decepcionado', 'saturado' en vez de 'mal').", example: "Reduce la intensidad reactiva según estudios" },
  { term: "Secuestro Amigdalar", definition: "Respuesta rápida de amenaza en la que circuitos defensivos toman prioridad sobre el análisis racional tranquilo.", example: "Impulso de gritar ante un comentario tenso" },
  { term: "Etiquetado Afectivo", definition: "Poner nombre preciso en palabras a la emoción sentida para activar la corteza prefrontal y reducir activación.", example: "'Siento frustración por el cambio de planes'" },
  { term: "Positividad Tóxica", definition: "Exigencia artificial de sentirse o mostrarse optimista siempre, invalidando dolor, tristeza o cansancio legítimos.", example: "'Prohibido estar triste, sonríe siempre'" },
  { term: "Supresión Emocional", definition: "Esfuerzo constante por esconder hacia fuera o negar hacia dentro lo que sientes; sube tensión fisiológica.", example: "Apretar dientes fingiendo indiferencia" },
  { term: "Reevaluación Cognitiva", definition: "Reinterpretar una situación desde múltiples perspectivas plausibles antes de reaccionar como si la peor fuera segura.", example: "'Quizás no respondió por estar en reunión'" },
  { term: "Empatía Emocional", definition: "Contagiarse físicamente del estado afectivo de otra persona; sin límites puede provocar desgaste rápido.", example: "Sentir exactamente la misma angustia ajena" },
  { term: "Empatía Cognitiva", definition: "Comprender intelectualmente qué piensa y por qué se siente así la otra persona manteniendo estabilidad propia.", example: "Entender el miedo de un cliente con calma" },
  { term: "Compasión Activa", definition: "Combinar comprensión del sufrimiento ajeno con deseo sereno y sostenible de ayudar dentro de tus límites.", example: "Acompañar a un amigo sin hundirte con él" },
  { term: "Fatiga por Empatía", definition: "Agotamiento emocional en personas cuidadoras o líderes que absorben sin descanso cargas afectivas ajenas.", example: "Cinismo repentino o bloqueo tras ayudar mucho" },
  { term: "Culpa vs Vergüenza", definition: "La culpa apunta a una conducta concreta ('hice algo mal y puedo repararlo'); la vergüenza ataca la identidad ('soy defectuoso').", example: "Diferencia clave estudiada por Brené Brown" },
  { term: "Límite Emocional", definition: "Frontera clara que separa tu responsabilidad afectiva de las expectativas o demandas desmedidas de otros.", example: "No asumir responsabilidad por el enfado ajeno" },
  { term: "Autocompasión (Kristin Neff)", definition: "Tratarse ante el error con la misma objetividad cálida que darías a un buen amigo, uniendo amabilidad, humanidad común y atención.", example: "'Fallar en esto es humano; veamos qué corregir'" },
  { term: "Afecto Negativo Informativo", definition: "Comprensión de emociones incómodas (miedo, rabia, tristeza) como señales útiles sobre seguridad, límites o pérdidas.", example: "La rabia suele señalar un límite vulnerado" },
  { term: "Co-regulación", definition: "Influencia mutua en el tono nervioso durante interacciones humanas mediante calma, ritmo vocal y escucha segura.", example: "Un líder tranquilo serena a un grupo tenso" },
  { term: "Ventana de Tolerancia", definition: "Franja de activación donde puedes sentir emociones difíciles manteniendo reflexión y elección consciente.", example: "Sentir tristeza sin caer en bloqueo total" },
  { term: "Asertividad Emocional", definition: "Capacidad de expresar cómo te afecta una conducta y pedir cambios concretos respetando dignidad propia y ajena.", example: "'Me incomoda ese tono; hablemos del proyecto'" },
];

const faqs = [
  { q: "¿Tener alta inteligencia emocional significa no enfadarse ni estar triste nunca?", a: "No. Todas las emociones cumplen funciones adaptativas útiles. Inteligencia emocional es notar pronto lo que sientes, entender qué información trae (ej. un límite roto o una pérdida) y elegir cómo actuar en lugar de quedar secuestrado por el impulso." },
  { q: "¿Se nace con inteligencia emocional o se puede entrenar en la edad adulta?", a: "Se entrena a cualquier edad. Ampliar tu vocabulario emocional, practicar pausas respiratorias de 60 segundos y usar reevaluación cognitiva producen cambios medibles en semanas." },
  { q: "¿Cuál es la diferencia entre empatía y compasión?", a: "La empatía afectiva te hace resonar con el dolor del otro (si es excesiva y sin límites, te agota). La compasión mantiene tu propio equilibrio mientras ofreces apoyo lúcido y útil sin quemarte." },
  { q: "¿Por qué ocultar siempre tus emociones en el trabajo suele salir caro?", a: "La supresión expresiva continua mantiene elevada la presión fisiológica interna, reduce tu memoria disponible para trabajar y acaba saliendo en estallidos desproporcionados por detalles menores." },
  { q: "¿Cómo distingo si alguien me da una crítica útil o me está atacando?", a: "Pregúntate dos cosas: ¿señala una acción específica modificable con intención de mejorar el resultado, o usa burla y ataques globales a tu persona? Quédate con los datos útiles incluso si el mensajero fue torpe, y pon límite a la falta de respeto." },
  { q: "¿La autocompasión no nos vuelve conformistas o blandos?", a: "Las investigaciones muestran exactamente lo contrario: quienes practican autocrítica cruel abandonan antes por miedo al fracaso; quienes practican autocompasión objetiva asumen errores más rápido y perseveran más." },
  { q: "¿Qué hago si convivo o trabajo con alguien que nunca valida ni escucha?", a: "No puedes obligar a otro adulto a desarrollar inteligencia emocional. Puedes proteger tu equilibrio fijando límites claros de tiempo, tono y alcance, documentando acuerdos por escrito y eligiendo cuánto desgaste inviertes." },
  { q: "¿Esta guía sirve si sufro ansiedad clínica o depresión?", a: "Aporta herramientas educativas útiles para el día a día, pero no sustituye evaluación ni psicoterapia clínica. Si el malestar persiste o interfiere en sueño, apetito o vida diaria, consulta con un profesional de salud mental." },
];

export default function InteligenciaEmocionalGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Inteligencia Emocional desde Cero: Granularidad, Regulación y Límites Sanos (2026)",
    "description": "Guía práctica de inteligencia emocional en 15 capítulos: granularidad, regulación fisiológica, reevaluación cognitiva, empatía sana y límites.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-03-27",
    "dateModified": "2026-12-06",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/inteligencia-emocional"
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
            { label: 'Inteligencia Emocional' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Brain className="w-3.5 h-3.5" /> Psicología Aplicada 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Regulación & Límites • 6 Herramientas</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Inteligencia Emocional: <span className="text-violet-400">Claridad, Empatía y Límites</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Aprende a leer con precisión lo que sientes, desactivar reacciones impulsivas antes de arrepentirte, acompañar a otros sin quemarte y poner límites respetuosos.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Eje Central</div>
              <div className="font-black text-violet-300 text-base">Granularidad + CNV</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Relaciones</div>
              <div className="font-black text-white text-base">Compasión y Límites</div>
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
            src="/images/guias/inteligencia.png"
            alt="Guía práctica de inteligencia emocional, regulación y empatía"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* NOTA PSICOEDUCATIVA */}
        <div className="not-prose bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-10 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
          <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>Nota psicoeducativa:</strong> Esta guía ofrece herramientas prácticas de educación emocional y comunicación para la vida diaria. No diagnostica trastornos ni sustituye atención psicológica o psiquiátrica profesional ante malestar sostenido, trauma o crisis emocional.
          </div>
        </div>

        <GuideProgressIndex
          guideSlug="inteligencia-emocional"
          levels={levels}
          accentColor="violet"
          title="Tu Ruta de Inteligencia Emocional (15 Capítulos)"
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
            <a href="#proyectos" className="text-violet-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Scripts y Mapas</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-violet-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-violet-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-violet-700">

          {/* CAP 01 */}
          <h2 id="que-es-inteligencia-emocional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-violet-600 shrink-0" /> 1. Qué es y qué no es inteligencia emocional (lejos de la positividad tóxica)
          </h2>
          <p>
            <strong>Introducción:</strong> Inteligencia emocional no significa sonreír siempre ni tragar frustraciones sin rechistar. Significa leer con honestidad lo que sientes, comprender qué necesidad te señala y elegir respuestas útiles para ti y respetuosas con quienes te rodean.
          </p>
          <CodeBlock
            code={`const inteligenciaEmocional = {
  noEs: ["positividad forzada", "callar todo para evitar roces", "manipular emociones ajenas"],
  siEs: ["detectar pronto tu estado", "bajar reaccion impulsiva", "comunicar limites claros"]
};
console.log(inteligenciaEmocional.siEs);`}
            language="javascript"
            title="que_es_inteligencia_emocional.js"
            output='["detectar pronto tu estado","bajar reaccion impulsiva","comunicar limites claros"]'
          />
          <CodeBlock
            code={`// Antidoto a la positividad toxica en un mal dia
const validacionRealista = "Hoy estoy agotado y decepcionado; es normal sentirme asi ante lo ocurrido, veamos un paso pequeño.";
console.log(validacionRealista);`}
            language="javascript"
            title="antidoto_positividad_toxica.js"
          />
          <MistakeCard
            title="Creer que sentir ansiedad, tristeza o rabia demuestra falta de madurez emocional"
            language="bash"
            wrongCode={`# "No deberia sentirme frustrado, soy adulto y tengo que estar tranquilo siempre"`}
            errorText="Juzgar la emoción primaria añade culpa secundaria encima del malestar original."
            fixedCode={`# Distinguir sentir una emocion (involuntario y normal) de actuar un impulso (donde si decides)`}
            explanation="No eliges la primera chispa emocional, pero sí qué haces en los segundos siguientes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Escribe una frase con la que sueles invalidarte cuando tienes un mal día y sustitúyela por una observación honesta sin culpa."
            ]}
            solutionCode={`// Ejemplo: cambiar "Soy un exagerado por agobiarme" por "Tengo carga acumulada esta semana; voy a priorizar descanso".`}
            language="javascript"
            solutionExplanation="La honestidad serena baja la tensión mucho más rápido que fingir."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-01" accentColor="violet" objective="Diferenciar gestión emocional lúcida de positividad forzada o pasividad." />

          {/* CAP 02 */}
          <h2 id="funcion-biologica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 2. Función biológica de las emociones: datos internos, no órdenes absolutas
          </h2>
          <p>
            <strong>Introducción:</strong> Las emociones evolucionaron como atajos de supervivencia para avisarnos rápido de oportunidades, pérdidas o amenazas. Tratarlas como órdenes ciegas ("estoy enfadado → debo atacar") es peligroso, pero ignorarlas por completo ("no importa lo que sienta") te deja sordo a avisos importantes sobre tus propios límites.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Emoción</th>
                  <th className="p-3.5">Dato que Suele Señalar</th>
                  <th className="p-3.5">Pregunta Constructiva</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Miedo / Alerta</td><td className="p-3.5">Posible riesgo, incertidumbre o falta de preparación</td><td className="p-3.5">¿Qué prevención realista necesito tomar hoy?</td></tr>
                <tr><td className="p-3.5 font-bold">Rabia / Frustración</td><td className="p-3.5">Límite invadido, injusticia percibida u obstáculo</td><td className="p-3.5">¿Qué límite claro debo comunicar o proteger?</td></tr>
                <tr><td className="p-3.5 font-bold">Tristeza</td><td className="p-3.5">Pérdida, cansancio profundo o desconexión de algo valioso</td><td className="p-3.5">¿Qué necesito cuidar, aceptar o pedir apoyo para soltar?</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Ver emociones como tablero de instrumentos del coche
function leerSenalEmocional(emocion) {
  const mapa = {
    rabia: "Revisar limite o expectativa no acordada",
    miedo: "Preparar respaldo o verificar riesgo real",
    tristeza: "Bajar marcha, aceptar perdida o buscar consuelo",
    envidia: "Indica un deseo propio aun no atendido"
  };
  return mapa[emocion] || "Observar con calma en el cuerpo";
}
console.log(leerSenalEmocional("rabia"));`}
            language="javascript"
            title="emociones_como_tablero.js"
            output="Revisar limite o expectativa no acordada"
          />
          <CodeBlock
            code={`// Dato util vs orden ciega
const reglaConductor = "La luz roja del tablero pide parar a revisar aceite, no romper el salpicadero a martillazos";
console.log(reglaConductor);`}
            language="javascript"
            title="datos_no_ordenes.js"
          />
          <MistakeCard
            title="Actuar literalmente cada emoción en el segundo en que nace"
            language="bash"
            wrongCode={`# Sentir celos o desconfianza puntual -> revisar telefono ajeno o lanzar acusacion`}
            errorText="Confunde hipótesis emocional rápida con hecho probado."
            fixedCode={`# Tomar la emocion como pregunta a investigar despacio con pruebas y dialogo`}
            explanation="Una emoción intensa merece ser escuchada, pero siempre filtrada por juicio sereno."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Piensa en la emoción incómoda más repetida de tu último mes y responde qué necesidad o límite podría estar señalando."
            ]}
            solutionCode={`// Ejemplo: "Irritacion constante los jueves" -> señal de sobrecarga horaria sin pausas ni limite de cierre.`}
            language="javascript"
            solutionExplanation="Traducir emoción en necesidad concreta abre soluciones reales."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-02" accentColor="violet" objective="Interpretar emociones como señales informativas en vez de impulsos obligatorios." />

          {/* CAP 03 */}
          <h2 id="secuestro-amigdalar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 3. Secuestro amigdalar y regla práctica de pausa de 90 segundos
          </h2>
          <p>
            <strong>Introducción:</strong> Ante una ofensa percibida o susto repentino, los circuitos de alarma descargan hormonas de estrés en sangre cuyo pico químico primario dura alrededor de 90 segundos (Jill Bolte Taylor). Si no lo realimentas repitiendo historias furiosas en la cabeza, ese primer oleaje químico cede lo bastante para recuperar criterio.
          </p>
          <CodeBlock
            code={`// Protocolo rapido cuando notas calor facial o pulso acelerado
const pausa90Segundos = [
  "0-15s: Cerrar boca / apartar manos del teclado para no responder ya",
  "15-45s: Relajar hombros, soltar mandibula y alargar 4 exhalaciones",
  "45-90s: Nombrar mentalmente 'Estoy muy alterado ahora; contesto en 15 minutos'"
];
console.log(pausa90Segundos.length);`}
            language="javascript"
            title="pausa_90_segundos.js"
            output="3"
          />
          <CodeBlock
            code={`// Por que el pico dura minutos si lo alimentamos
const formulaBucle = "Descarga quimica (90s) + bucle mental repetido = 3 horas de enfado";
console.log(formulaBucle);`}
            language="javascript"
            title="no_alimentar_descarga.js"
          />
          <MistakeCard
            title="Responder en el segundo 10 convencido de que luego 'te arrepentirás menos'"
            language="bash"
            wrongCode={`# Contestar un correo provocador en menos de 60 segundos mientras tiemblan las manos`}
            errorText="Bajo secuestro amigdalar se pierde visión de consecuencias a medio plazo."
            fixedCode={`# Regla automatica de borrador: escribir, cerrar ventana y releer 2 horas despues`}
            explanation="Casi ningún mensaje necesita enviarse mientras sigues con pulso acelerado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Elige un disparador típico tuyo (tráfico, error informático, crítica) y fija qué señal corporal te avisará para activar la pausa de 90 segundos."
            ]}
            solutionCode={`// Señal fisica personal: calor en cuello + acelerar palabras -> parar, exhalar y contar 4 exhalaciones largas.`}
            language="javascript"
            solutionExplanation="El cuerpo avisa segundos antes de que salga la frase de la que te arrepientes."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-03" accentColor="violet" objective="Frenar respuestas destructivas durante la descarga inicial de 90 segundos." />

          {/* CAP 04 */}
          <h2 id="granularidad-emocional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 4. Granularidad emocional: por qué ampliar tu vocabulario reduce el malestar
          </h2>
          <p>
            <strong>Introducción:</strong> Si solo usas dos etiquetas ("estoy bien" o "estoy fatal / estresado"), tu cerebro no sabe qué acción pedirte. Las investigaciones de Lisa Feldman Barrett muestran que las personas capaces de distinguir matices finos (<strong>granularidad emocional</strong>) se regulan mejor y reaccionan con menos impulsividad.
          </p>
          <CodeBlock
            code={`// Pasar de etiqueta vaga 'estresado' a diagnostico util
const vocabularioPreciso = {
  enLugarDeMal: ["saturado por falta de pausas", "decepcionado por promesa rota", "abrumado por ambiguedad", "celoso", "solitario"],
  ventaja: "Cada matiz preciso sugiere una solucion diferente y exacta"
};
console.log("Matices ejemplo:", vocabularioPreciso.enLugarDeMal.length);`}
            language="javascript"
            title="granularidad_emocional.js"
            output="Matices ejemplo: 5"
          />
          <CodeBlock
            code={`// Ejemplos de traduccion de 'estresado' a necesidad concreta
function precisarMalestar(palabraExacta) {
  if (palabraExacta === "abrumado") return "Recortar alcance o pedir ayuda hoy";
  if (palabraExacta === "decepcionado") return "Conversar expectativa rota con calma";
  return "Nombrar matiz especifico en una libreta";
}
console.log(precisarMalestar("abrumado"));`}
            language="javascript"
            title="traducir_matiz_a_accion.js"
          />
          <MistakeCard
            title="Usar 'ansiedad' o 'estrés' como cajón de sastre para cualquier emoción desagradable"
            language="bash"
            wrongCode={`# "Tengo ansiedad" (cuando en realidad es tristeza tras una despedida o enfado por injusticia)`}
            errorText="Si confundes tristeza con ansiedad o enfado, aplicarás respuestas que no alivian la causa real."
            fixedCode={`# Preguntar: "Si no pudiera usar 'estresado' ni 'mal', ¿que dos palabras exactas lo describen?"`}
            explanation="Nombrar con precisión el sentimiento ya empieza a ordenarlo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Hoy al terminar la tarde, anota tres palabras emocionales concretas que describan distintos momentos de tu día."
            ]}
            solutionCode={`// Ejemplo: "10:00 impaciente por espera, 14:00 aliviado al entregar, 20:00 fatigado pero tranquilo".`}
            language="javascript"
            solutionExplanation="Entrena sensibilidad emocional sin drama."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-04" accentColor="violet" objective="Ampliar precisión léxica emocional para elegir intervenciones acertadas." />

          {/* CAP 05 */}
          <h2 id="cinco-pilares-goleman" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 5. Los cinco pilares aplicados: autoconciencia, regulación, motivación, empatía, relación
          </h2>
          <p>
            <strong>Introducción:</strong> El marco clásico divulgado por Daniel Goleman organiza la inteligencia emocional en competencias personales (autoconciencia, autorregulación y motivación intrínseca) y sociales (empatía y habilidades interpersonales). Todas se fortalecen en secuencia: sin autoconciencia difícilmente regulas nada.
          </p>
          <CodeBlock
            code={`const pilaresOrdenPractico = [
  "1. Autoconciencia: notar que siento y como afecta mi conducta hoy",
  "2. Autorregulacion: pausar, reevaluar y responder alineado con valores",
  "3. Motivacion intrinseca: avanzar por sentido y aprendizaje, no solo miedo",
  "4. Empatia: leer perspectiva ajena sin invadir ni proyectar",
  "5. Habilidades sociales: escuchar, acordar, dar feedback y gestionar conflicto"
];
console.log(pilaresOrdenPractico.length);`}
            language="javascript"
            title="cinco_pilares_practicos.js"
            output="5"
          />
          <CodeBlock
            code={`// Autoevaluacion rapida de los 5 pilares (1 a 5)
const perfilEjemplo = { autoconciencia: 4, regulacion: 3, motivacion: 4, empatia: 4, relaciones: 3 };
const pilarMasBajo = Object.entries(perfilEjemplo).sort((a, b) => a[1] - b[1])[0];
console.log("Prioridad entrenar primero:", pilarMasBajo[0]);`}
            language="javascript"
            title="evaluar_pilar_prioritario.js"
          />
          <MistakeCard
            title="Querer mejorar relaciones con los demás saltándote el trabajo de autoconciencia personal"
            language="bash"
            wrongCode={`# Leer tecnicas de influencia social sin saber por que te disparas cada vez que te corrigen`}
            errorText="Tus puntos ciegos internos sabotean cualquier técnica externa bajo presión."
            fixedCode={`# Empezar siempre por conocer tus disparadores personales y señales corporales de alarma`}
            explanation="Lo que no ves en ti tiende a dirigir tus discusiones por detrás."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Puntúa del 1 al 5 tu nivel actual en los cinco pilares y elige solo el más bajo para priorizar este mes."
            ]}
            solutionCode={`// Ejemplo: si empatia es 4 y autorregulacion 2, enfocarse primero en pausa y manejo de frustracion.`}
            language="javascript"
            solutionExplanation="Mejorar el cuello de botella eleva todo el sistema."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Biología y Vocabulario"
            question="¿Por qué entrenar granularidad emocional (distinguir entre 'abrumado', 'decepcionado' o 'frustrado') mejora el autocontrol?"
            options={[
              "Porque nombrar con precisión qué sientes baja levemente la alarma amigdalar e indica qué solución concreta necesitas (recortar tareas, hablar una expectativa o fijar límite)",
              "Porque sirve para impresionar con palabras cultas en discusiones",
              "Porque elimina para siempre cualquier emoción incómoda",
              "Porque permite ocultar mejor lo que sientes ante los demás"
            ]}
            correctIndex={0}
            explanation="Exacto: el etiquetado afectivo preciso reduce reactividad y orienta decisiones útiles."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-05" accentColor="violet" objective="Diagnosticar qué pilar emocional merece atención prioritaria ahora." />

          {/* CAP 06 */}
          <h2 id="regulacion-vs-supresion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 6. Regulación física y emocional frente a supresión dañina
          </h2>
          <p>
            <strong>Introducción:</strong> Tragar todo en silencio apretando los dientes no es regularse: los estudios de James Gross muestran que la <strong>supresión expresiva</strong> mantiene subida la presión cardiovascular interna y deteriora la cercanía en conversaciones. Regular es reconocer internamente la emoción y modular su expresión con sentido.
          </p>
          <CodeBlock
            code={`// Comparativa fisiologica: reprimir vs regular
const estrategiasRegulacion = {
  supresion: "Esconder cara de piedra por fuera mientras hierves por dentro (alto desgaste)",
  regulacionSana: ["reencuadre temprano", "exhalacion larga", "pedir pausa breve", "expresion asertiva posterior"]
};
console.log("Alternativas sanas:", estrategiasRegulacion.regulacionSana.length);`}
            language="javascript"
            title="regulacion_vs_supresion.js"
            output="Alternativas sanas: 4"
          />
          <CodeBlock
            code={`// Canalizacion segura tras episodio tenso
const descargaSana = "Caminar a buen paso 10 min o escribir notas privadas sin filtro que NO envias";
console.log(descargaSana);`}
            language="javascript"
            title="canalizacion_fisica_segura.js"
          />
          <MistakeCard
            title="Confundir autocontrol maduro con acumular silencios pasivo-agresivos durante semanas"
            language="bash"
            wrongCode={`# Decir "no pasa nada" 12 veces seguidas y explotar por un vaso sin lavar al mes`}
            errorText="La acumulación sin canalización explota de forma desproporcionada sobre temas menores."
            fixedCode={`# Expresar molestias pequeñas cuando aun son manejables (nivel 3/10, no 10/10)`}
            explanation="Abordar roces pequeños a tiempo evita rupturas grandes después."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Identifica una molestia pequeña que estés callando esta semana por evitar incomodidad y prepárate para expresarla con calma antes de que escale."
            ]}
            solutionCode={`// Ejemplo: "Oye, cuando dejamos la cocina sin recoger me agobio por la mañana; ¿acordamos 5 min tras cenar?"`}
            language="javascript"
            solutionExplanation="Expresar en frío protege el vínculo mucho mejor que aguantar hasta estallar."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-06" accentColor="violet" objective="Regular activación tempranamente sin caer en supresión crónica." />

          {/* CAP 07 */}
          <h2 id="reevaluacion-cognitiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-violet-600 shrink-0" /> 7. Reevaluación cognitiva: separar el hecho objetivo de la historia automática
          </h2>
          <p>
            <strong>Introducción:</strong> Rara vez sufrimos solo por el hecho aislado; sufrimos multiplicado por la historia automática que nuestro cerebro fabrica en milisegundos ("me vio serio → seguro me van a despedir"). La <strong>reevaluación cognitiva</strong> contrasta esa primera interpretación con tres explicaciones alternativas plausibles.
          </p>
          <CodeBlock
            code={`// Tecnica de 3 explicaciones alternativas antes de creer tu primer susto
function reevaluarHecho(hechoNeutro, primeraHistoriaNegativa) {
  return {
    hecho: hechoNeutro,
    historiaAutomatica: primeraHistoriaNegativa,
    alternativasPlausibles: [
      "1. Tuvo un mal dia o problema personal que nada tiene que ver conmigo",
      "2. Esta distraido pensando en otra reunion",
      "3. Malinterpreto algo puntual y puedo aclararlo tranquilo"
    ]
  };
}
console.log(reevaluarHecho("No me saludo en el pasillo", "Esta enfadado conmigo").alternativasPlausibles.length);`}
            language="javascript"
            title="reevaluacion_3_alternativas.js"
            output="3"
          />
          <CodeBlock
            code={`// Separar camara de video (hecho) vs novela mental (interpretacion)
const camaraVsNovela = {
  camara: "Respondio en dos palabras 'Ok, gracias'.",
  novela: "Me odia y cree que mi trabajo es horrible."
};
console.log(camaraVsNovela.camara);`}
            language="javascript"
            title="camara_vs_novela_mental.js"
          />
          <MistakeCard
            title="Tratar tus suposiciones rápidas ('seguro piensa que...') como hechos verificados"
            language="bash"
            wrongCode={`# Leer mente ajena y enfadarte todo el fin de semana por algo que nunca confirmaste`}
            errorText="La lectura de pensamiento sin datos es una de las mayores fuentes de conflicto inventado."
            fixedCode={`# Preguntar directamente con tono neutro o esperar contexto real antes de concluir`}
            explanation="Hechos observados + verificación amable ahorran semanas de desgaste."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Toma una interpretación negativa que te inquiete hoy y oblígate a escribir al menos dos explicaciones neutrales igualmente posibles."
            ]}
            solutionCode={`// Abrir dos alternativas realistas deshace inmediatamente la certeza absoluta del sesgo negativo.`}
            language="javascript"
            solutionExplanation="Flexibilidad cognitiva equivale a estabilidad emocional."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-07" accentColor="violet" objective="Cuestionar interpretaciones automáticas generando alternativas plausibles." />

          {/* CAP 08 */}
          <h2 id="empatia-vs-compasion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-violet-600 shrink-0" /> 8. Empatía cognitiva frente a compasión para evitar desgaste por contagio
          </h2>
          <p>
            <strong>Introducción:</strong> Sentir exactamente la angustia ajena hasta quedarte paralizado no ayuda ni al otro ni a ti. En neurociencia afectiva (Tania Singer), la <strong>compasión</strong> activa circuitos de cuidado sostenible con menos fatiga que el contagio emocional puro.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Capacidad</th>
                  <th className="p-3.5">Qué Ocurre Internamente</th>
                  <th className="p-3.5">Efecto Sostenido</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Contagio Emocional</td><td className="p-3.5">Absorbes su pánico o tristeza como propia</td><td className="p-3.5">Agotamiento rápido y bloqueo de ayuda</td></tr>
                <tr><td className="p-3.5 font-bold">Empatía Cognitiva</td><td className="p-3.5">Comprendes sus motivos y mirada con claridad</td><td className="p-3.5">Comunicación precisa, aunque fría si va sola</td></tr>
                <tr><td className="p-3.5 font-bold">Compasión Lúcida</td><td className="p-3.5">Calidez humana + estabilidad emocional propia</td><td className="p-3.5">Apoyo efectivo a largo plazo sin quemarte</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Ancla mental al acompañar dolor ajeno sin hundirte
const fraseCuidadoSano = "Comprendo cuanto duele esto para ti, y mantengo mis pies en el suelo para poder acompañarte bien.";
console.log(fraseCuidadoSano);`}
            language="javascript"
            title="compasion_con_ancla_propia.js"
          />
          <CodeBlock
            code={`// Senales tempranas de fatiga por empatia en cuidadores/equipos
const senalesDesgaste = ["irritabilidad ante problemas menores de otros", "necesidad de aislarte tras trabajar", "cinismo creciente"];
console.log(senalesDesgaste.length);`}
            language="javascript"
            title="detectar_fatiga_empatia.js"
            output="3"
          />
          <MistakeCard
            title="Creer que eres mejor amigo o mejor profesional cuanto más sufres personalmente con cada caso"
            language="bash"
            wrongCode={`# No dormir pensando en problemas ajenos que no puedes resolver hoy`}
            errorText="Lleva al agotamiento emocional y reduce tu lucidez real cuando sí te necesitan."
            fixedCode={`# Cuidado calido durante el encuentro + ritual claro de soltar carga al terminar tu turno`}
            explanation="Dos personas ahogándose no ayudan a nadie; una firme en tierra sí lanza el salvavidas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Si cuidas o lideras personas, define un pequeño ritual de cierre diario (lavarte manos, cambiar ropa, caminar 10 min) para dejar las cargas laborales fuera de casa."
            ]}
            solutionCode={`// Ritual fisico de transicion marca al cerebro que termina el papel de apoyo intenso del dia.`}
            language="javascript"
            solutionExplanation="Descansar recarga tu capacidad real de cuidar mañana."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-08" accentColor="violet" objective="Distinguir contagio emocional desgastante de compasión serena y sostenible." />

          {/* CAP 09 */}
          <h2 id="escucha-sin-absorber" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-violet-600 shrink-0" /> 9. Escucha empática real sin absorber ni intentar arreglar la vida ajena
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando alguien querido se desahoga, nos incomoda su tristeza y saltamos enseguida a dar cinco consejos rápidos ("lo que tienes que hacer es...") cuando en realidad solo necesitaba sentirse escuchado y preguntado: "¿quieres que busquemos ideas o solo desahogarte?".
          </p>
          <CodeBlock
            code={`// La pregunta mas liberadora al inicio de un desahogo
const preguntaCalibracion = "¿Hoy te viene mejor solo desahogarte un rato o quieres que pensemos soluciones juntos?";
console.log(preguntaCalibracion);`}
            language="javascript"
            title="pregunta_desahogo_vs_solucion.js"
          />
          <CodeBlock
            code={`// Reflejo empatico breve sin consejos prematuros
const reflejoSimple = "Suena agotador llevar tantas semanas con esa incertidumbre encima.";
console.log(reflejoSimple);`}
            language="javascript"
            title="reflejo_empatico_breve.js"
          />
          <MistakeCard
            title="Asumir la responsabilidad de resolver todos los problemas emocionales de tus seres queridos"
            language="bash"
            wrongCode={`# Cambiar toda tu agenda para rescatar a un adulto de consecuencias cotidianas repetidas`}
            errorText="Crea dependencia mutua y resentimiento silencioso."
            fixedCode={`# Acompañar, escuchar con respeto y confiar en la capacidad de la otra persona para decidir`}
            explanation="Apoyar es caminar al lado, no cargar a cuestas indefinidamente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Usa la pregunta de calibración ('¿prefieres solo escucha o ideas?') la próxima vez que alguien cercano te cuente un problema."
            ]}
            solutionCode={`// Evita frustraciones de ambos lados y hace mucho mas util el tiempo juntos.`}
            language="javascript"
            solutionExplanation="Acertar con lo que el otro pide hoy mejora todo vínculo."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-09" accentColor="violet" objective="Acompañar conversaciones difíciles preguntando qué clase de apoyo se busca." />

          {/* CAP 10 */}
          <h2 id="cnv-emociones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-violet-600 shrink-0" /> 10. Comunicación No Violenta aplicada a desacuerdos cotidianos
          </h2>
          <p>
            <strong>Introducción:</strong> La inteligencia emocional se vuelve tangible cuando hablas en medio de un desacuerdo. Unir granularidad emocional con peticiones claras evita acusaciones en "tú" y hace mucho más probable obtener colaboración voluntaria.
          </p>
          <CodeBlock
            code={`function fraseCnvEmocional(hecho, emocionPrecisa, necesidad, peticion) {
  return \`Cuando \${hecho}, me siento \${emocionPrecisa} porque valoro \${necesidad}. ¿Estarias dispuesto a \${peticion}?\`;
}
console.log(fraseCnvEmocional("se cancela la reunion 5 min antes", "frustrado", "aprovechar bien la mañana", "avisar la vispera si no esta confirmada"));`}
            language="javascript"
            title="cnv_con_granularidad.js"
          />
          <CodeBlock
            code={`// Cambio rapido de acusacion 'Tu' a vivencia 'Yo'
const cambioPronombre = {
  ataque: "Tu me pones nervioso con tus prisas",
  responsable: "Cuando cambiamos de orden tres veces seguidas me saturo y prefiero pausar 5 min"
};
console.log(cambioPronombre.responsable);`}
            language="javascript"
            title="mensajes_en_yo.js"
          />
          <MistakeCard
            title="Hacer peticiones vagas como 'quiero que me respetes más' sin aterrizar conductas concretas"
            language="bash"
            wrongCode={`# "Tienes que apoyarme mas y ser mas considerado"`}
            errorText="Cada persona define 'apoyo' distinto y nada cambia a la semana siguiente."
            fixedCode={`# "¿Podemos turnarnos para llevar al niño martes y jueves?"`}
            explanation="Peticiones observables permiten acuerdos verificables."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Traduce una queja abstracta ('no me valoran', 'no colaboras') en una única petición concreta medible."
            ]}
            solutionCode={`// Ejemplo: "Agradecería que antes de enviar cambios al cliente me incluyeras en copia para revisarlo juntos."`}
            language="javascript"
            solutionExplanation="La precisión convierte quejas en acuerdos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Regulación, Reevaluación y Empatía"
            question="¿Qué distingue mejor a la compasión madura frente al contagio emocional al acompañar a un compañero abrumado?"
            options={[
              "Comprender su malestar con calidez y ofrecer escucha calibrada manteniendo tu propio equilibrio para evitar agotamiento",
              "Sufrir la misma angustia paralizante para demostrar solidaridad",
              "Ocultar toda emoción fingiendo frialdad absoluta",
              "Darle cinco consejos obligatorios antes de dejarle terminar"
            ]}
            correctIndex={0}
            explanation="Correcto: cercanía lúcida y límites claros evitan la fatiga por empatía y ayudan de verdad."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-10" accentColor="violet" objective="Aplicar CNV uniendo vocabulario emocional preciso con peticiones claras." />

          {/* CAP 11 */}
          <h2 id="limites-sanos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 11. Límites emocionales sanos: decir no sin culpabilidad ni hostilidad
          </h2>
          <p>
            <strong>Introducción:</strong> Un límite emocional no pretende controlar cómo reacciona el otro, sino definir qué estás dispuesto a hacer o tolerar tú. Aceptar que la otra persona pueda molestarse brevemente cuando fijas un límite sano es parte esencial de la madurez afectiva.
          </p>
          <CodeBlock
            code={`// Diferencia entre amenaza hacia otro vs limite propio claro
const limitePropio = {
  amenazaControl: "Deja de gritarme o eres una mala persona",
  limiteSano: "Quiero hablar contigo, pero si el tono sube prefiero pausar y retomar en una hora"
};
console.log(limitePropio.limiteSano);`}
            language="javascript"
            title="limite_propias_acciones.js"
          />
          <MistakeCard
            title="Retirar un límite justo apenas ves que la otra persona se disgusta"
            language="bash"
            wrongCode={`# "Bueno vale, lo hago yo el domingo aunque este agotado, no te enfades"`}
            errorText="Enseña que basta incomodidad ajena para anular tus necesidades legítimas."
            fixedCode={`# Sostener el limite con tono amable permitiendo que el otro gestione su decepcion`}
            explanation="Es sano tolerar la breve incomodidad ajena cuando dices no con justicia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Identifica un límite personal pequeño (horario de desconexión, conversaciones personales, favores repetidos) que quieras sostener firme esta semana."
            ]}
            solutionCode={`// "A partir de las 20:00 dejo notificaciones laborales silenciadas hasta mañana a las 08:30."`}
            language="javascript"
            solutionExplanation="Los límites consistentes educan a tu entorno sobre cómo relacionarse contigo."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-11" accentColor="violet" objective="Sostener límites propios claros sin chantaje ni necesidad de agradar siempre." />

          {/* CAP 12 */}
          <h2 id="criticas-y-verguenza" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 12. Manejo maduro de críticas, errores públicos y sensación de vergüenza
          </h2>
          <p>
            <strong>Introducción:</strong> La investigación de Brené Brown separa dos emociones vecinas con efectos opuestos: la <strong>culpa</strong> dice &quot;cometí un error concreto&quot; (motiva reparar); la <strong>vergüenza</strong> dice &quot;soy un fraude completo&quot; (paraliza y empuja a esconder errores o atacar a la defensiva).
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Emoción tras Fallo</th>
                  <th className="p-3.5">Frase Interna Típica</th>
                  <th className="p-3.5">Conducta Resultante</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Culpa Reparadora</td><td className="p-3.5">"Cometí un error en este envío"</td><td className="p-3.5">Disculpa clara y corrección rápida</td></tr>
                <tr><td className="p-3.5 font-bold">Vergüenza Paralizante</td><td className="p-3.5">"Soy un fracaso total"</td><td className="p-3.5">Esconder el error, huir o atacar</td></tr>
                <tr><td className="p-3.5 font-bold">Autocompasión Lúcida</td><td className="p-3.5">"Fallar es humano; qué ajusto mañana"</td><td className="p-3.5">Responsabilidad serena y aprendizaje</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Pasar de verguenza paralizante a aprendizaje concreto
function procesarError(pensamientoVerguenza, hechoEspecifico) {
  return {
    frenarEtiquetaGlobal: "Un fallo puntual no anula toda mi valia profesional",
    hechoCorregible: hechoEspecifico,
    siguientePaso: "Reparar impacto y documentar mejora"
  };
}
console.log(procesarError("soy un desastre", "envie tabla sin actualizar fecha"));`}
            language="javascript"
            title="culpa_reparadora_vs_verguenza.js"
          />
          <MistakeCard
            title="Atacar con excusas o desaparecer cuando alguien señala un fallo real tuyo"
            language="bash"
            wrongCode={`# "Es que tu tampoco me avisaste y ademas nadie usa ese documento"`}
            errorText="Destruye confianza mucho más que el error técnico original."
            fixedCode={`# "Tienes razon en ese dato, se me paso revisarlo. Lo corrijo hoy antes de las 15:00"`}
            explanation="Asumir errores con serenidad proyecta seguridad adulta real."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si recibes una corrección esta semana, espera un respiro antes de justificarte y di primero 'Gracias por señalarlo, déjame revisarlo bien'."
            ]}
            solutionCode={`// Ganar unos minutos evita respuestas defensivas precipitadas y abre espacio para extraer cualquier dato valioso.`}
            language="javascript"
            solutionExplanation="Separar identidad personal de calidad de un borrador te vuelve imparable."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-12" accentColor="violet" objective="Transformar críticas y fallos en reparación práctica sin hundirse en vergüenza." />

          {/* CAP 13 */}
          <h2 id="equipos-y-liderazgo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-violet-600 shrink-0" /> 13. Inteligencia emocional en equipos de trabajo y liderazgo cotidiano
          </h2>
          <p>
            <strong>Introducción:</strong> Los estados de ánimo en oficinas y chats se contagian rápido de arriba abajo. Un responsable que mantiene calma transparente ante incidentes, reconoce méritos específicos y admite sus propios fallos genera equipos mucho más resilientes que un jefe autoritario imprevisible.
          </p>
          <CodeBlock
            code={`// Cuatro conductas de liderazgo emocionalmente maduro
const liderazgoEstable = [
  "Separar crisis tecnica de busqueda de culpables (post-mortem sin culpa)",
  "Agradecer esfuerzos concretos en publico y corregir en privado",
  "Cuidar carga laboral antes de pedir horas extraordinarias",
  "Modelar serenidad bajo presion en lugar de contagiar panico"
];
console.log(liderazgoEstable.length);`}
            language="javascript"
            title="liderazgo_estabilidad_equipo.js"
            output="4"
          />
          <MistakeCard
            title="Transmitir tus prisas o ansiedad personal al equipo con mensajes alarmistas constantes"
            language="bash"
            wrongCode={`# "¡URGENTE TODO MAL REVISAD YA!" por un ajuste menor de diseño`}
            errorText="Cuando todo es emergencia, el equipo vive en alarma falsa y pierde criterio para distinguir emergencias reales."
            fixedCode={`# Calibrar gravedad real: "Necesitamos corregir este titulo antes del viernes 12:00"`}
            explanation="La calma contagiosa permite al equipo pensar mejor y resolver más rápido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "En tu próximo proyecto en grupo, modela reconocimiento público explícito y pregunta proactivamente dónde ven riesgos tus compañeros."
            ]}
            solutionCode={`// Preguntar "¿que podria salir mal aqui que aun no vimos?" legitima hablar claro sin miedo.`}
            language="javascript"
            solutionExplanation="Los equipos seguros detectan fallos semanas antes."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-13" accentColor="violet" objective="Contribuir a climas laborales claros, estables y orientados a soluciones." />

          {/* CAP 14 */}
          <h2 id="autocompasion-practica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-violet-600 shrink-0" /> 14. Autocompasión práctica frente a autocrítica destructiva
          </h2>
          <p>
            <strong>Introducción:</strong> Muchos temen ser amables consigo mismos pensando que se volverán vagos. Sin embargo, el trabajo de Kristin Neff demuestra que la <strong>autocompasión</strong> (amabilidad ante el tropiezo + recordar que fallar es común + conciencia equilibrada) reduce ansiedad y aumenta la perseverancia tras un fracaso.
          </p>
          <CodeBlock
            code={`// Tres pasos de autocompasion practica ante un tropiezo (sin victimismo)
const tresPasosNeff = {
  1_atencionEquilibrada: "Esto duele y me frustra ahora mismo",
  2_humanidadComun: "Equivocarse en esto es parte normal de aprender, no soy el unico",
  3_amabilidadPractica: "¿Que consejo honesto y alentador le daria a un amigo en este exacto caso?"
};
console.log(tresPasosNeff["3_amabilidadPractica"]);`}
            language="javascript"
            title="autocompasion_3_pasos.js"
          />
          <MistakeCard
            title="Hablar contigo mismo con insultos que jamás permitirías dirigir a un amigo"
            language="bash"
            wrongCode={`# "Siempre lo arruinas todo, no sirves para nada"`}
            errorText="Activa respuesta de amenaza interna, eleva cortisol y empuja a evitar retos futuros."
            fixedCode={`# "La regue en este paso; me fastidia, voy a corregirlo y descansar bien hoy"`}
            explanation="Firmeza con los hechos y trato digno contigo mismo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Aplica el experimento del amigo: ante un error reciente tuyo, escribe en 3 líneas qué le dirías exactamente a un buen amigo si te contara ese mismo tropiezo."
            ]}
            solutionCode={`// Descubriras de golpe la brecha absurda entre la dureza contigo y la sabiduria serena con otros.`}
            language="javascript"
            solutionExplanation="Aplica ese mismo tono firme y respetuoso hacia ti."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Límites, Vergüenza y Autocompasión"
            question="¿Qué ocurre cuando sustituyes la vergüenza destructiva y el autodesprecio tras un error por responsabilidad serena y autocompasión práctica?"
            options={[
              "Separas tu valía como persona de un fallo concreto, reparas más rápido y reduces el miedo a volver a intentarlo",
              "Te vuelves irresponsable y nunca vuelves a exigirte calidad",
              "Obligas a los demás a olvidar el error sin asumir tu parte",
              "Dejas de escuchar cualquier tipo de feedback externo"
            ]}
            correctIndex={0}
            explanation="Exacto: aceptar responsabilidad sin insultarte mantiene intacta la motivación de mejora."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-14" accentColor="violet" objective="Aplicar autocompasión objetiva para sostener resiliencia tras errores." />

          {/* CAP 15 */}
          <h2 id="plan-4-semanas-ie" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-violet-600 shrink-0" /> 15. Plan de entrenamiento emocional en 4 semanas aplicables a tu rutina
          </h2>
          <p>
            <strong>Introducción:</strong> Igual que un idioma, la madurez emocional se integra practicando un pequeño ajuste cada semana en situaciones reales del hogar y el trabajo.
          </p>
          <CodeBlock
            code={`// Rutina semanal progresiva de 4 semanas
const plan4Semanas = {
  semana1: "Registro de granularidad: nombrar 2 emociones exactas al final de la tarde",
  semana2: "Pausa de 90s antes de responder mensajes tensos + exhalacion lenta",
  semana3: "Reevaluar 1 interpretacion negativa diaria + aplicar pregunta desahogo/solucion",
  semana4: "Practicar 1 limite sano sin excusas y 1 ajuste compasivo ante un fallo propio"
};
console.log("Semanas planificadas:", Object.keys(plan4Semanas).length);`}
            language="javascript"
            title="plan_entrenamiento_4_semanas.js"
            output="Semanas planificadas: 4"
          />
          <MistakeCard
            title="Pensar que leer psicología sustituye a ensayar pausas y límites en vivo"
            language="bash"
            wrongCode={`# Acumular 10 libros subrayados sin aplicar la pausa cuando discutes hoy`}
            errorText="El conocimiento intelectual no cambia hábitos emocionales si no ensayas en frío y en pequeñas tensiones reales."
            fixedCode={`# Elegir 1 micro-reto de esta semana y revisarlo el domingo en 5 minutos`}
            explanation="Pequeños ensayos reales cambian tu patrón mucho más que leer teoría."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Arranca hoy con Semana 1 anotando al acabar el día dos emociones precisas vividas hoy y qué señal te dio cada una."
            ]}
            solutionCode={`// Ejemplo: "11:00 frustrado por cambio de agenda -> pedir aviso previo. 19:00 sereno tras caminar".`}
            language="javascript"
            solutionExplanation="En un mes notarás mucha mayor claridad y calma antes de reaccionar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Integración en 4 Semanas"
            question="¿Cuál es el orden más natural y sostenible para entrenar inteligencia emocional en un mes?"
            options={[
              "Empezar por autoconciencia y vocabulario preciso, añadir pausa física de 90 s y reevaluación, y consolidar con límites sanos y autocompasión",
              "Intentar controlar las emociones de tu equipo antes de saber regular las tuyas",
              "Fingir optimismo constante durante 30 días",
              "Suprimir toda molestia sin expresarla nunca"
            ]}
            correctIndex={0}
            explanation="Correcto: primero percibir y nombrar dentro, luego regular, después comunicar límites y compasión fuera."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-15" accentColor="violet" objective="Completar el programa de 4 semanas de habilidades emocionales prácticas." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 6 Herramientas y Mapas de Inteligencia Emocional
          </h2>
          <p className="text-slate-600 mb-8">
            Utilidades en JavaScript y JSON para precisar vocabulario emocional, aplicar reevaluación cognitiva, formular límites respetuosos y transformar autocrítica en aprendizaje.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Traductor de etiquetas vagas a emociones granulares</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`const mapaGranular = {
  "mal_por_carga": ["saturado", "abrumado", "agotado"],
  "mal_por_conflicto": ["frustrado", "dolido", "decepcionado"],
  "mal_por_futuro": ["inquieto", "aprensivo", "inseguro"]
};
console.log(mapaGranular.mal_por_conflicto);`}
              language="javascript"
              title="proyecto_1_traductor_granular.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de diario de reevaluación cognitiva</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "hechoObjetivo": "No respondio al mensaje de ayer",
  "emocionInicial": "Inseguro (7/10)",
  "historiaAutomatica": "Seguro se molesto conmigo",
  "dosAlternativasNeutras": ["Dia muy ocupado", "Lo leyo sin poder contestar y se le paso"],
  "accionSaludable": "Mandar seguimiento breve y amable mañana si sigue sin respuesta"
}`}
              language="json"
              title="proyecto_2_diario_reevaluacion.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Selector de estrategia ante descarga emocional aguda</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function decidirIntervencion(intensidad1a10, impulsoDeResponderYa) {
  if (intensidad1a10 >= 7 || impulsoDeResponderYa) {
    return "Pausa 90s + exhalar largo + aplazar respuesta escrita 2 horas";
  }
  return "Nombrar matiz emocional exacto y dialogar con CNV";
}
console.log(decidirIntervencion(8, true));`}
              language="javascript"
              title="proyecto_3_intervencion_descarga.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Guiones JSON de Límites Asertivos sin Culpa</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "horario": "Dejo avisos laborales silenciados de 20:00 a 08:30; te leo temprano mañana.",
  "tono": "Prefiero hablarlo cuando ambos estemos tranquilos; retomamos en 30 minutos.",
  "desahogoSinTiempo": "Me importa mucho lo que cuentas; ahora solo tengo 10 min, ¿lo vemos a las 19:00?"
}`}
              language="json"
              title="proyecto_4_guiones_limites.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Reencuadre de vergüenza a culpa constructiva</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function transformarAutocritica(errorConcreto) {
  return {
    descartar: "Soy un incapaz",
    adoptar: \`Cometi un error en [\${errorConcreto}]. Puedo repararlo hoy y ajustar mi revision futura.\`
  };
}
console.log(transformarAutocritica("entregar cifra sin contrastar"));`}
              language="javascript"
              title="proyecto_5_antiverguenza.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Chequeo semanal de equilibrio empático y recarga</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function evaluarDesgasteEmpatico(horasApoyoIntenso, horasDescansoPropio) {
  const proporcion = horasDescansoPropio / Math.max(1, horasApoyoIntenso);
  return proporcion < 0.5
    ? "Riesgo de fatiga por empatia: proteger limite y desconexion esta semana"
    : "Balance de cuidado saludable";
}
console.log(evaluarDesgasteEmpatico(20, 6));`}
              language="javascript"
              title="proyecto_6_balance_empatico.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario de Inteligencia Emocional (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-violet-600 shrink-0" /> Preguntas Frecuentes sobre Inteligencia Emocional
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Referencias científicas y lecturas recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://self-compassion.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Dr. Kristin Neff — Investigación y ejercicios de Autocompasión <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.apa.org/topics/emotions" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">American Psychological Association (APA) — Emociones y regulación <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://greatergood.berkeley.edu/topic/emotional_intelligence" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Greater Good Science Center (UC Berkeley) — Empatía y compasión <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Complementa regulación emocional con diálogo y crisis:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/comunicacion-efectiva" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-violet-600 hover:bg-violet-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Comunicación Efectiva
                </Link>
                <Link href="/guias/primeros-auxilios-emocionales" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-violet-700 bg-violet-100 hover:bg-violet-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Primeros Auxilios Emocionales
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-03-27" dateReviewed="2026-12-06" />
        <RelatedGuides currentSlug="inteligencia-emocional" category="crecimiento" />
      </main>
    </div>
  );
}
