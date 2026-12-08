import Link from 'next/link';
import Image from 'next/image';
import {
  Brain, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Heart, Activity, Compass, Users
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
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
    "dateModified": "2026-12-07",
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
              <div className="font-black text-white text-base">6 Plantillas + Plan</div>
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
            <a href="#proyectos" className="text-violet-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Guiones y Mapas</a>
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
            Inteligencia emocional no consiste en sonreír a la fuerza en un mal día, callar frustraciones para evitar roces ni manipular el estado de ánimo de otras personas. Esa versión deformada —conocida como <strong>positividad tóxica</strong>— obliga a ocultar el malestar real y acaba añadiendo vergüenza secundaria por sentir emociones completamente normales.
          </p>
          <p>
            En psicología aplicada (Salovey, Mayer y Goleman), la inteligencia emocional es un conjunto entrenable de cuatro capacidades concretas: detectar pronto qué estás sintiendo, comprender qué información o necesidad trae esa señal, regular el impulso reactivo para no actuar en piloto automático y comunicar límites o acuerdos con respeto. No eliges la primera chispa emocional, pero sí puedes entrenar qué haces en los segundos siguientes.
          </p>
          <p>
            A diferencia de un rasgo fijo de personalidad, estas habilidades responden igual que cualquier competencia práctica: mejoran cuando observas tus patrones cotidianos, reduces la brecha entre sentir y reaccionar, y revisas tus conversaciones clave con honestidad en lugar de culpar siempre al carácter ajeno.
          </p>
          <DialogueCompareCard
            title="Positividad tóxica frente a validación emocional realista"
            context="Has tenido una semana de sobrecarga laboral y una propuesta en la que invertiste muchas horas fue rechazada."
            beforeLabel="Invalidación / positividad forzada"
            beforeText={`"No debería sentirme frustrado, soy adulto y tengo que ser siempre positivo. Otros están peor; borrón y cuenta nueva, aquí no ha pasado nada."`}
            afterLabel="Validación realista (base de regulación)"
            afterText={`"Hoy estoy agotado y decepcionado porque aposté mucho esfuerzo en esta propuesta. Tiene sentido sentirme así esta tarde; descansaré bien y mañana revisaré qué parte puedo reaprovechar."`}
            whyItWorks="Reconocer el malestar sin dramatizarlo ni censurarlo baja la tensión interna más rápido que fingir entusiasmo. Además, deja espacio para decidir un paso realista al día siguiente."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Creer que sentir ansiedad, tristeza o rabia demuestra falta de madurez emocional"
            myth={`"Una persona emocionalmente inteligente nunca se altera, nunca duda y mantiene siempre buen humor."`}
            consequence="Juzgar una emoción primaria como 'defectuosa' dispara culpa y lucha interna, multiplicando el malestar original."
            evidence="Distingue entre sentir una emoción (involuntario y biológicamente esperable) y ejecutar un impulso dañino (donde sí intervienen tu pausa y tu criterio)."
            explanation="La madurez emocional no se mide por la ausencia de emociones incómodas, sino por la claridad y responsabilidad con que respondes cuando aparecen."
            source="Susan David — Emotional Agility"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Escribe una frase con la que sueles invalidarte cuando tienes un mal día ('soy un exagerado', 'no tengo derecho a quejarme').",
              "Reescríbela como una observación honesta en primera persona sin culpa y añade un paso pequeño de cuidado."
            ]}
            solutionText={`Invalidación habitual: "Soy un blando por agobiarme con una semana normal de trabajo."\n\nObservación realista: "Llevo cinco días encadenando entregas sin pausas reales y estoy saturado; hoy corto a las 19:00 y mañana reordeno prioridades."`}
            solutionExplanation="Nombrar tu estado con honestidad sobria desactiva la pelea interna y te devuelve capacidad de acción."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-01" accentColor="violet" objective="Diferenciar gestión emocional lúcida de positividad forzada o pasividad." />

          {/* CAP 02 */}
          <h2 id="funcion-biologica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 2. Función biológica de las emociones: datos internos, no órdenes absolutas
          </h2>
          <p>
            Las emociones evolucionaron como atajos biológicos de supervivencia para avisarnos en milisegundos de peligros, pérdidas, injusticias u oportunidades. Funcionan igual que los testigos del tablero de un coche: una luz roja de temperatura no te ordena golpear el volante ni seguir conduciendo más rápido; te indica que conviene detenerte, abrir el capó y comprobar qué está fallando.
          </p>
          <p>
            Cuando tratas tus emociones como <strong>órdenes ciegas</strong> ("estoy furioso → envío este mensaje hiriente"), tomas decisiones que destruyen relaciones. Cuando las tratas como <strong>ruido a ignorar</strong> ("no importa lo que sienta"), sigues aceptando abusos o sobrecargas hasta romperte. El punto óptimo es leer cada emoción como un <strong>dato interno</strong> que formula una pregunta útil para contrastar después con hechos objetivos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Emoción</th>
                  <th className="p-3.5">Dato que suele señalar</th>
                  <th className="p-3.5">Pregunta constructiva</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Miedo / Alerta</td><td className="p-3.5">Posible riesgo, incertidumbre o falta de preparación</td><td className="p-3.5">¿Qué prevención realista necesito tomar hoy?</td></tr>
                <tr><td className="p-3.5 font-bold">Rabia / Frustración</td><td className="p-3.5">Límite invadido, injusticia percibida u obstáculo repetido</td><td className="p-3.5">¿Qué límite claro debo comunicar o proteger?</td></tr>
                <tr><td className="p-3.5 font-bold">Tristeza</td><td className="p-3.5">Pérdida, cansancio profundo o desconexión de algo valioso</td><td className="p-3.5">¿Qué necesito cuidar, aceptar o pedir apoyo para soltar?</td></tr>
                <tr><td className="p-3.5 font-bold">Envidia puntual</td><td className="p-3.5">Un deseo o meta propia que llevas tiempo postergando</td><td className="p-3.5">¿Qué aspecto concreto de eso quiero construir en mi vida?</td></tr>
              </tbody>
            </table>
          </div>
          <ScenarioCompareCard
            title="Tres formas de relacionarte con una señal emocional intensa"
            subtitle="Ejemplo: sientes una oleada de irritación cuando un compañero vuelve a pasarte tareas fuera de hora"
            accentColor="violet"
            scenarios={[
              {
                label: "Obedecer el impulso",
                badge: "Orden ciega",
                tone: "rose",
                metrics: [
                  { label: "Reacción", value: "Responder con ironía o enojo" },
                  { label: "Resultado", value: "Conflicto interpersonal" }
                ],
                summary: "Confundes intensidad emocional con permiso para atacar."
              },
              {
                label: "Desconectar el tablero",
                badge: "Negación",
                tone: "amber",
                metrics: [
                  { label: "Reacción", value: "Tragar y decir 'no pasa nada'" },
                  { label: "Resultado", value: "Desgaste acumulado" }
                ],
                summary: "El problema se repite cada semana porque nunca señalaste el límite."
              },
              {
                label: "Leer el dato interno",
                badge: "Gestión lúcida",
                tone: "emerald",
                metrics: [
                  { label: "Lectura", value: "Límite de horario vulnerado" },
                  { label: "Acción", value: "Pactar hora de corte en frío" }
                ],
                summary: "Usas la rabia como diagnóstico útil y respondes con serenidad firme."
              }
            ]}
            takeaway="Una emoción intensa siempre merece ser escuchada como pista, nunca obedecida sin pasar por tu criterio."
          />
          <MythVsEvidenceCard
            title="Actuar literalmente cada emoción en el segundo en que nace"
            myth="Sentir una punzada de celos o desconfianza puntual y reaccionar revisando el teléfono ajeno o lanzando una acusación directa."
            consequence="Confundes una hipótesis emocional rápida con un hecho verificado y dañas la confianza de forma difícil de reparar."
            evidence="Toma la emoción como una pregunta que merece investigación serena mediante diálogo directo y hechos comprobables."
            explanation="El cerebro emocional prioriza velocidad sobre precisión; tu corteza prefrontal existe precisamente para verificar antes de actuar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Identifica la emoción incómoda que más se ha repetido en tu último mes (irritación, inquietud, apatía, envidia).",
              "Tradúcela en una necesidad o límite concreto que podría estar señalándote."
            ]}
            solutionText={`Ejemplo real:\n• Emoción repetida: irritación constante los jueves por la tarde.\n• Dato que señala: acumulación de reuniones sin pausas ni horario claro de cierre.\n• Acción útil: bloquear 45 minutos sin llamadas el jueves y comunicar hora de salida.`}
            solutionExplanation="Traducir una emoción vaga en una necesidad observable abre soluciones prácticas inmediatas."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-02" accentColor="violet" objective="Interpretar emociones como señales informativas en vez de impulsos obligatorios." />

          {/* CAP 03 */}
          <h2 id="secuestro-amigdalar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 3. Secuestro amigdalar y regla práctica de pausa de 90 segundos
          </h2>
          <p>
            Ante una crítica inesperada, un susto en la carretera o un correo provocador, los circuitos rápidos de amenaza (amígdala cerebral) disparan adrenalina y cortisol antes de que la corteza prefrontal termine de analizar el contexto. Es lo que se conoce como <strong>secuestro amigdalar</strong>: el pulso se acelera, la visión se estrecha y desaparece temporalmente tu capacidad de evaluar consecuencias a medio plazo.
          </p>
          <p>
            La neuroanatomista Jill Bolte Taylor observó un principio práctico muy liberador: la oleada química primaria de una emoción dura aproximadamente <strong>90 segundos</strong> desde que se dispara hasta que se reabsorbe en el torrente sanguíneo. Si pasados dos minutos sigues furioso durante tres horas, ya no es la descarga inicial, sino el bucle de pensamientos repetitivos con el que vuelves a apretar el botón de alarma una y otra vez. Crear una pausa física de 90 segundos rompe ese bucle antes de que salga la frase de la que te arrepentirás.
          </p>
          <ProtocolCard
            title="Protocolo de pausa de 90 segundos ante activación aguda"
            subtitle="Qué hacer en cuanto notes calor facial, mandíbula tensa o pulso acelerado"
            duration="90 segundos"
            intensity="Intervención rápida"
            accentColor="violet"
            steps={[
              {
                label: "Segundos 0–15: Bloquear la salida impulsiva",
                detail: "Cierra la boca o aparta físicamente las manos del teclado y del móvil para impedir responder mientras el pulso sube.",
                cue: "Si estás en persona, bebe un sorbo de agua o apoya ambos pies firmes en el suelo."
              },
              {
                label: "Segundos 15–45: Regular el sistema nervioso por el cuerpo",
                detail: "Suelta los hombros, afloja la mandíbula y realiza 4 exhalaciones más largas que la inhalación (ej. inhalar en 4 s, exhalar en 6–7 s).",
                cue: "Alargar la exhalación estimula el freno parasimpático y desacelera el ritmo cardíaco."
              },
              {
                label: "Segundos 45–90: Etiquetar y ganar margen real",
                detail: "Nombra en silencio lo que ocurre ('estoy muy alterado ahora mismo') y aplaza la respuesta formal si hace falta.",
                cue: "Frase puente: 'Necesito 15 minutos para revisar esto con calma y te contesto bien'."
              }
            ]}
            note="Fórmula del bucle: descarga química (90 s) + rumiación mental repetida = 3 horas de enfado. Cortar el diálogo interno deja que la ola baje sola."
          />
          <MythVsEvidenceCard
            title="Responder en el segundo 10 convencido de que 'si no lo digo ahora, exploto'"
            myth="Contestar un correo o mensaje provocador en menos de un minuto mientras todavía te tiemblan las manos."
            consequence="Bajo secuestro amigdalar sobrestimas la hostilidad ajena y redactas respuestas definitivas para problemas temporales."
            evidence="Aplica la regla del borrador en frío: escribe tu respuesta en un documento sin destinatario, cierra la ventana y reléela pasadas 2 horas."
            explanation="Casi ningún mensaje cotidiano exige enviarse con el pulso disparado; esperar dos horas evita el 90 % de los arrepentimientos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Elige un disparador frecuente en tu semana (tráfico, crítica en reunión, fallo informático o mensaje brusco).",
              "Anota cuál es tu señal corporal temprana exacta y qué acción física harás en los primeros 15 segundos."
            ]}
            solutionText={`Mapa personal de alerta:\n• Disparador: correo con tono acusatorio en copia a terceros.\n• Señal física temprana: calor en cuello y ganas de escribir rápido.\n• Acción automática: levantarme de la silla, caminar 90 segundos haciendo 4 exhalaciones largas y no responder hasta pasada una hora.`}
            solutionExplanation="El cuerpo avisa segundos antes de que salga la respuesta impulsiva; entrenar la señal física te da un interruptor fiable."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-03" accentColor="violet" objective="Frenar respuestas destructivas durante la descarga inicial de 90 segundos." />

          {/* CAP 04 */}
          <h2 id="granularidad-emocional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 4. Granularidad emocional: por qué ampliar tu vocabulario reduce el malestar
          </h2>
          <p>
            Si todo tu repertorio para describir días difíciles se reduce a "estoy mal" o "estoy estresado", tu mente carece de datos para ayudarte. No se resuelve igual estar <em>agotado</em> por falta de sueño que estar <em>decepcionado</em> por una promesa rota o <em>abrumado</em> por una tarea sin instrucciones claras.
          </p>
          <p>
            Las investigaciones de Lisa Feldman Barrett sobre <strong>granularidad emocional</strong> y los estudios de neuroimagen sobre <strong>etiquetado afectivo</strong> (Matthew Lieberman) demuestran un efecto medible: poner una palabra precisa a la emoción reduce la activación amigdalar y activa la corteza prefrontal. Cuanto más fino es tu mapa léxico, menos impulsiva es tu reacción y más acertada resulta tu intervención.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Etiqueta vaga</th>
                  <th className="p-3.5">Matiz granular preciso</th>
                  <th className="p-3.5">Acción útil que sugiere</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">&quot;Estresado&quot;</td><td className="p-3.5">Abrumado (exceso de ambigüedad)</td><td className="p-3.5">Dividir el proyecto en 1 paso pequeño y pedir prioridad</td></tr>
                <tr><td className="p-3.5 font-bold">&quot;Estresado&quot;</td><td className="p-3.5">Saturado (falta de pausas físicas)</td><td className="p-3.5">Cerrar pantalla 20 minutos, hidratarte y cortar horario</td></tr>
                <tr><td className="p-3.5 font-bold">&quot;Enfadado&quot;</td><td className="p-3.5">Decepcionado (expectativa incumplida)</td><td className="p-3.5">Conversar el acuerdo roto con calma en vez de atacar</td></tr>
                <tr><td className="p-3.5 font-bold">&quot;Mal&quot;</td><td className="p-3.5">Solitario o desconectado</td><td className="p-3.5">Llamar a alguien de confianza y proponer un rato presencial</td></tr>
              </tbody>
            </table>
          </div>
          <ScenarioCompareCard
            title="Etiqueta borrosa vs. Granularidad emocional precisa"
            subtitle="Por qué el mismo domingo por la tarde lleva a resultados opuestos según cómo lo nombras"
            accentColor="violet"
            scenarios={[
              {
                label: "Baja granularidad",
                badge: "Cajón de sastre",
                tone: "rose",
                metrics: [
                  { label: "Diagnóstico", value: "'Tengo ansiedad / estoy mal'" },
                  { label: "Respuesta típica", value: "Scroll infinito o rumiación" },
                  { label: "Alivio real", value: "Nulo; el lunes sigue igual" }
                ],
                summary: "Al no saber si el origen es fatiga, tristeza o miedo a una reunión, aplicas parches que no atacan la causa."
              },
              {
                label: "Alta granularidad",
                badge: "Diagnóstico útil",
                tone: "emerald",
                metrics: [
                  { label: "Diagnóstico", value: "'Inquieto por reunión del lunes'" },
                  { label: "Respuesta típica", value: "15 min de esquema + descanso" },
                  { label: "Alivio real", value: "Inmediato y sostenible" }
                ],
                summary: "Nombrar con exactitud el matiz baja la alarma y señala qué intervención concreta necesitas hoy."
              }
            ]}
            takeaway="Si te prohíbes usar las palabras 'bien', 'mal' y 'estresado' durante una semana, tu claridad mental dará un salto inmediato."
          />
          <EditorialTemplateCard
            title="Pregunta rápida de precisión léxica (20 segundos)"
            category="Herramienta diaria"
            accentColor="violet"
            template={`Cuando te sorprendas diciendo "estoy fatal" o "tengo mucho estrés", hazte esta pregunta:

"Si hoy estuviera prohibido usar las palabras 'mal', 'estrés' o 'ansiedad', ¿qué DOS palabras exactas describirían lo que siento ahora?"

• Familia de carga: saturado / abrumado / agotado / disperso
• Familia de conflicto: frustrado / decepcionado / dolido / tenso
• Familia de incertidumbre: inquieto / aprensivo / inseguro / desorientado
• Familia de pérdida o pausa: melancólico / desanimado / solitario / aliviado`}
            usageTip="Anotar dos palabras exactas al acabar la tarde en tu cuaderno o móvil entrena la granularidad en menos de un minuto."
          />
          <MythVsEvidenceCard
            title="Usar 'ansiedad' o 'estrés' como cajón de sastre para cualquier emoción desagradable"
            myth={`Llamar "ansiedad" por igual al cansancio físico, a la tristeza tras una despedida y al enfado por una injusticia laboral.`}
            consequence="Si aplicas técnicas de calma para lo que en realidad es un límite invadido o un duelo, el malestar reaparece una y otra vez."
            evidence="Nombra el matiz exacto acompañado de su causa ('decepcionado porque no me consultaron', 'agotado por dormir 5 horas')."
            explanation="Distinguir la emoción exacta dirige tu energía hacia la respuesta adecuada: descansar, poner un límite, pedir ayuda o aceptar una pérdida."
            source="Lisa Feldman Barrett — How Emotions Are Made"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Al terminar la tarde de hoy, anota tres momentos del día con una palabra emocional precisa para cada uno (prohibido usar 'bien', 'mal' o 'estresado')."
            ]}
            solutionText={`Ejemplo de registro breve:\n• 10:00 — Impaciente por retraso en la confirmación de un envío.\n• 14:30 — Aliviado y satisfecho tras cerrar la presentación.\n• 20:00 — Fatigado físicamente pero tranquilo.`}
            solutionExplanation="Practicar granularidad en días normales hace que el vocabulario aparezca solo cuando lleguen jornadas difíciles."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-04" accentColor="violet" objective="Ampliar precisión léxica emocional para elegir intervenciones acertadas." />

          {/* CAP 05 */}
          <h2 id="cinco-pilares-goleman" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 5. Los cinco pilares aplicados: autoconciencia, regulación, motivación, empatía, relación
          </h2>
          <p>
            El marco popularizado por Daniel Goleman organiza la inteligencia emocional en cinco competencias encadenadas: tres competencias personales (<strong>autoconciencia</strong>, <strong>autorregulación</strong> y <strong>motivación intrínseca</strong>) y dos competencias sociales (<strong>empatía</strong> y <strong>habilidades relacionales</strong>). Verlas como un sistema secuencial evita el error habitual de leer trucos de persuasión sin haber trabajado antes tus propios disparadores.
          </p>
          <p>
            Sin autoconciencia no detectas a tiempo que estás tenso; sin autorregulación reaccionas por impulso aunque entiendas el problema; y sin empatía realista tus habilidades sociales suenan a teatro. Evaluar cuál de los cinco pilares actúa hoy como tu cuello de botella te permite concentrar todo el esfuerzo del mes en el punto de mayor impacto. Por ejemplo, alguien con alta empatía pero baja autorregulación suele comprender muy bien el dolor de sus compañeros y, sin embargo, acabar agotado o explotar en casa porque no sabe pausar ni dosificar su carga.
          </p>
          <InteractiveChecklistCard
            storageKey="inteligencia-emocional-cinco-pilares"
            title="Autoevaluación práctica de los cinco pilares emocionales"
            subtitle="Marca los hábitos que ya practicas con constancia; los que queden sin marcar señalan tu pilar prioritario de este mes"
            accentColor="violet"
            items={[
              {
                id: "pilar-autoconciencia",
                label: "Autoconciencia: detecto pronto qué emoción siento y qué disparador la activó",
                detail: "Reconozco mis señales físicas de alerta (tensión, prisa, calor) antes de subir el tono.",
                tag: "Pilar 1"
              },
              {
                id: "pilar-regulacion",
                label: "Autorregulación: hago pausas antes de responder cuando estoy alterado",
                detail: "Consigo alinear mis respuestas con mis valores en lugar de descargar el impulso del momento.",
                tag: "Pilar 2"
              },
              {
                id: "pilar-motivacion",
                label: "Motivación intrínseca: mantengo constancia por sentido y aprendizaje",
                detail: "Tolero frustraciones intermedias sin abandonar al primer tropiezo ni depender solo de validación externa.",
                tag: "Pilar 3"
              },
              {
                id: "pilar-empatia",
                label: "Empatía: comprendo la perspectiva ajena sin proyectar ni absorber su angustia",
                detail: "Escucho hechos y preocupaciones del otro antes de juzgar sus intenciones.",
                tag: "Pilar 4"
              },
              {
                id: "pilar-relaciones",
                label: "Habilidades sociales: doy feedback claro, fijo límites y negocio desacuerdos",
                detail: "Puedo expresar molestias a tiempo y construir acuerdos sin agresividad ni sumisión.",
                tag: "Pilar 5"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Querer mejorar relaciones con los demás saltándote el trabajo de autoconciencia"
            myth="Estudiar técnicas de influencia, carisma o liderazgo sin saber por qué te disparas cada vez que alguien cuestiona una idea tuya."
            consequence="Bajo presión real, tus puntos ciegos internos sabotean cualquier guion aprendido y generan desconfianza."
            evidence="Empieza siempre conociendo tus disparadores personales, tu ventana de tolerancia y tus patrones de reacción."
            explanation="Aquello que no ves en ti tiende a dirigir tus conversaciones difíciles desde la sombra."
            source="Daniel Goleman — Emotional Intelligence"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Puntúa del 1 al 5 tu nivel actual en los cinco pilares (autoconciencia, autorregulación, motivación, empatía y habilidades sociales).",
              "Elige únicamente el pilar con puntuación más baja para entrenarlo durante las próximas 4 semanas."
            ]}
            solutionText={`Ejemplo de diagnóstico:\nAutoconciencia: 4 | Autorregulación: 2 | Motivación: 4 | Empatía: 4 | Habilidades sociales: 3.\nPrioridad del mes → Autorregulación (entrenar pausa de 90 s y borrador en frío antes de contestar mensajes tensos).`}
            solutionExplanation="Reforzar el cuello de botella eleva el rendimiento de todo tu sistema emocional."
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
            Tragar cualquier molestia poniendo cara de póker no es regularse: es <strong>supresión expresiva</strong>. Los experimentos clásicos del psicólogo James Gross (Universidad de Stanford) demostraron que ocultar emociones hacia fuera mientras hierves por dentro eleva la presión arterial, consume recursos de memoria durante la conversación e incluso dispara la tensión fisiológica de quien habla contigo.
          </p>
          <p>
            <strong>Regular</strong> funciona al revés: intervienes antes de llegar al estallido combinando descarga física saludable (caminar a buen paso 10 minutos, alargar la exhalación, escribir una nota privada que no envías), reencuadre temprano y expresión asertiva cuando el roce todavía mide un 3 sobre 10 en lugar de esperar a que llegue a 10 sobre 10. Además, conviene cuidar la base biológica de tu <strong>ventana de tolerancia</strong>: dormir menos de seis horas, saltarte comidas o encadenar pantallas sin descanso estrecha drásticamente tu margen de calma y hace que pequeños contratiempos parezcan ofensas enormes.
          </p>
          <DialogueCompareCard
            title="Supresión acumulada frente a expresión regulada a tiempo"
            context="En casa o en la oficina llevas tres semanas asumiendo una tarea común que nadie más recoge y empieza a pesarte."
            beforeLabel="Supresión pasivo-agresiva (hasta explotar)"
            beforeText={`Semana 1–3: "No pasa nada, ya lo recojo yo..." (apretando dientes).\nSemana 4 (por un detalle mínimo): "¡Estoy harto de ser el criado de todos, aquí nadie mueve un dedo!"`}
            afterLabel="Regulación temprana (cuando el roce es 3/10)"
            afterText={`"Oye, esta semana noté que dejar la cocina sin recoger por la noche me agobia mucho al arrancar la mañana. ¿Podemos acordar 5 minutos entre todos justo después de cenar?"`}
            whyItWorks="Hablar en frío cuando la molestia aún es pequeña permite tono amable y acuerdos fáciles, protegiendo el vínculo de estallidos desproporcionados."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Confundir autocontrol maduro con acumular silencios durante semanas"
            myth="Creer que 'aguantar sin decir nada' evita conflictos y demuestra templanza."
            consequence="La acumulación silenciosa filtra hostilidad en gestos fríos, ironías o una explosión desproporcionada sobre un incidente menor."
            evidence="Combina canalización física breve (pausa o paseo de 10 minutos) con conversación clara en frío antes de que se acumule rencor."
            explanation="Abordar pequeños desacuerdos mientras siguen siendo manejables evita rupturas graves meses después."
            source="James J. Gross — Emotion Regulation: Conceptual and Empirical Foundations"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Identifica una molestia pequeña que estés callando esta semana por evitar incomodidad momentánea.",
              "Redacta una frase calmada de 2 líneas para expresarla antes de que escale, más una vía de descarga física para cuando notes tensión alta."
            ]}
            solutionText={`Molestia en nivel 3/10:\n"He visto que en las últimas reuniones empezamos 10 minutos tarde y luego cortamos mi bloque; me ayudaría reservar el orden inverso la semana que viene."\nDescarga física segura: caminar 10 minutos sin móvil tras una jornada densa.`}
            solutionExplanation="Expresar en frío cuida la relación mucho mejor que aguantar en silencio hasta perder la paciencia."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-06" accentColor="violet" objective="Regular activación tempranamente sin caer en supresión crónica." />

          {/* CAP 07 */}
          <h2 id="reevaluacion-cognitiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-violet-600 shrink-0" /> 7. Reevaluación cognitiva: separar el hecho objetivo de la historia automática
          </h2>
          <p>
            Rara vez sufrimos únicamente por el hecho aislado que ocurrió; sufrimos multiplicado por la película instantánea que nuestro cerebro proyecta en menos de un segundo ("no me saludó en el pasillo → está enfadado conmigo → seguro quiere sacarme del proyecto"). Ese mecanismo automático prioriza detectar amenazas, pero se equivoca con muchísima frecuencia en entornos sociales ambiguos.
          </p>
          <p>
            La <strong>reevaluación cognitiva</strong> —una de las estrategias de regulación con mayor respaldo científico— consiste en separar lo que grabaría una <strong>cámara de vídeo</strong> (el hecho neutro observable) de tu <strong>novela mental</strong> (la interpretación), y obligarte a generar al menos tres explicaciones alternativas igualmente plausibles antes de decidir cómo responder. Reevaluar no equivale a engañarte con optimismo ingenuo ni a negar problemas reales: significa impedir que una hipótesis no verificada secuestre tu ánimo durante todo el día antes de reunir pruebas.
          </p>
          <ProtocolCard
            title="Protocolo de cámara de vídeo + 3 alternativas plausibles"
            subtitle="Cómo desmontar una lectura catastrófica antes de actuar sobre ella"
            duration="3 minutos"
            intensity="Claridad mental"
            accentColor="violet"
            steps={[
              {
                label: "Anotar solo lo que grabaría una cámara de vídeo",
                detail: "Elimina adjetivos e intenciones supuestas. Ejemplo: 'Respondió en dos palabras: Ok, gracias' (y no 'me respondió borde porque me desprecia').",
                cue: "Si la cámara no puede ver o grabar la intención, es interpretación, no hecho."
              },
              {
                label: "Escribir tu historia automática tal cual llegó",
                detail: "Sacar a la luz el miedo ('piensa que mi informe es mediocre') te permite examinarlo con distancia en lugar de fusionarte con él."
              },
              {
                label: "Generar 3 explicaciones alternativas neutrales",
                detail: "1) Iba caminando hacia otra reunión y respondió desde el móvil. 2) Tiene un asunto personal pendiente hoy. 3) Le pareció suficiente y cerró el tema sin darle vueltas.",
                cue: "Abrir tres hipótesis plausibles deshace al instante la falsa certeza de la peor opción."
              },
              {
                label: "Elegir verificación amable o espera serena",
                detail: "Si el asunto es importante, pregunta con tono neutro; si es menor, deja pasar 24 horas antes de sacar conclusiones."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Tratar tus suposiciones rápidas ('seguro piensa que...') como hechos probados"
            myth="Practicar 'lectura de mente' ante un silencio o una respuesta breve y pasarte todo el fin de semana molesto sin haber preguntado nada."
            consequence="La lectura de pensamiento sin pruebas es una de las mayores fuentes de conflictos inventados y distanciamiento innecesario."
            evidence="Contrasta tu hipótesis con hechos observables y, si hace falta aclaración, pregunta directamente con tono neutro."
            explanation="La flexibilidad cognitiva —sostener más de una explicación posible— es sinónimo de estabilidad emocional."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Elige una interpretación negativa que te haya inquietado en los últimos tres días.",
              "Escribe el hecho en formato 'cámara de vídeo' y obliga a tu mente a redactar dos explicaciones neutras igualmente plausibles."
            ]}
            solutionText={`• Hecho (cámara): "Ayer envié la propuesta a las 11:00 y todavía no hay respuesta."\n• Novela automática: "No les gustó nada y están buscando otro candidato."\n• Alternativas neutras: 1) Están cerrando presupuesto trimestral y no han abierto el correo. 2) Necesitan contrastar fechas con otra persona antes de responder.`}
            solutionExplanation="En cuanto ves dos explicaciones razonables distintas a la catástrofe, la intensidad emocional baja varios puntos."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-07" accentColor="violet" objective="Cuestionar interpretaciones automáticas generando alternativas plausibles." />

          {/* CAP 08 */}
          <h2 id="empatia-vs-compasion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-violet-600 shrink-0" /> 8. Empatía cognitiva frente a compasión para evitar desgaste por contagio
          </h2>
          <p>
            Absorber la angustia ajena hasta quedarte paralizado no te convierte en mejor amigo, mejor familiar ni mejor profesional. Los estudios de neurociencia afectiva liderados por Tania Singer revelan que el <strong>contagio emocional puro</strong> activa circuitos asociados al dolor y al estrés, generando <strong>fatiga por empatía</strong> (irritabilidad, cinismo y deseo de aislarte).
          </p>
          <p>
            La alternativa sostenible es cultivar <strong>compasión lúcida</strong>: combinas empatía cognitiva (comprender con claridad qué vive el otro) con calidez humana y un ancla firme en tu propio equilibrio. Dos personas ahogándose en el mismo oleaje no salvan a nadie; quien mantiene los pies firmes en tierra sí puede lanzar el salvavidas y sostener el apoyo durante meses sin quemarse.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Capacidad</th>
                  <th className="p-3.5">Qué ocurre internamente</th>
                  <th className="p-3.5">Efecto sostenido</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Contagio emocional</td><td className="p-3.5">Absorbes su pánico o tristeza como propios</td><td className="p-3.5">Agotamiento rápido, bloqueo y cinismo defensivo</td></tr>
                <tr><td className="p-3.5 font-bold">Empatía cognitiva</td><td className="p-3.5">Comprendes sus motivos y mirada con lucidez</td><td className="p-3.5">Comunicación precisa, aunque fría si va sola</td></tr>
                <tr><td className="p-3.5 font-bold">Compasión lúcida</td><td className="p-3.5">Calidez humana + estabilidad emocional propia</td><td className="p-3.5">Apoyo efectivo a largo plazo sin quemarte</td></tr>
              </tbody>
            </table>
          </div>
          <EditorialTemplateCard
            title="Ancla de compasión y ritual de cierre tras acompañar cargas pesadas"
            category="Protección del cuidador / líder"
            accentColor="violet"
            template={`ANCLA MENTAL DURANTE LA CONVERSACIÓN:
"Comprendo cuánto duele esto para ti, y mantengo mis pies firmes en el suelo para poder acompañarte con lucidez."

SEÑALES TEMPRANAS DE FATIGA POR EMPATÍA (revisar los viernes):
• Irritabilidad rápida ante problemas pequeños de otras personas.
• Deseo constante de desconectar de todo el mundo al acabar la jornada.
• Sensación de cinismo o endurecimiento afectivo inusual.

RITUAL FÍSICO DE TRANSICIÓN AL TERMINAR TU TURNO O AYUDA (5–10 min):
1. Anotar en papel el único pendiente real de mañana (sacarlo de la cabeza).
2. Cambio físico claro: lavarse manos/cara con agua fresca, cambiar de ropa o caminar 10 minutos sin auriculares.
3. Declarar cerrado tu papel de apoyo intenso hasta el día siguiente.`}
            usageTip="El ritual físico envía una señal clara a tu sistema nervioso de que tu jornada de cuidado terminó y toca recargar energía."
          />
          <MythVsEvidenceCard
            title="Creer que eres mejor amigo o mejor profesional cuanto más sufres personalmente con cada caso"
            myth="Llevarte a la cama las crisis ajenas que no puedes resolver de noche y perder el sueño como 'prueba de que te importa'."
            consequence="El desgaste acumulado nubla tu criterio y acaba provocando rechazo o agotamiento justo cuando más te necesitan."
            evidence="Ofrece presencia cálida y atenta durante el encuentro, y aplica límites claros y rituales de desconexión al terminar."
            explanation="Cuidar tu descanso no es egoísmo: es el requisito básico para seguir cuidando con calidad mañana."
            source="Tania Singer & Olga Klimecki — Empathy and Compassion (Current Biology)"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Define hoy un ritual físico concreto de 5 a 10 minutos para cerrar tu jornada laboral o de cuidado y separar cargas ajenas de tu descanso personal."
            ]}
            solutionText={`Ejemplo de ritual de cierre:\nAl cerrar el portátil a las 19:00, escribo 3 pendientes para mañana en una nota física, salgo a caminar 10 minutos alrededor de la manzana sin mirar mensajes y al volver me cambio de ropa antes de cenar.`}
            solutionExplanation="Marcar un límite físico entre ayudar y descansar protege tu lucidez a largo plazo."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-08" accentColor="violet" objective="Distinguir contagio emocional desgastante de compasión serena y sostenible." />

          {/* CAP 09 */}
          <h2 id="escucha-sin-absorber" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-violet-600 shrink-0" /> 9. Escucha empática real sin absorber ni intentar arreglar la vida ajena
          </h2>
          <p>
            Cuando alguien a quien queremos llega agotado o triste, su malestar nos genera incomodidad interna y activamos de inmediato el "modo solucionador": interrumpimos su relato para recetarle cinco consejos rápidos ("lo que tienes que hacer es...", "pues yo en tu lugar..."). Con frecuencia eso no alivia nada; al contrario, hace que la persona se sienta incomprendida y cierre la conversación.
          </p>
          <p>
            La pregunta más liberadora al comenzar un desahogo es calibrar explícitamente qué necesita el otro hoy: <em>"¿Te viene mejor solo desahogarte un rato o quieres que pensemos opciones juntos?"</em>. Acompañar con reflejos empáticos breves, respetar su autonomía para decidir y evitar el papel de rescatador permanente construye vínculos adultos sanos sin dependencia ni resentimiento.
          </p>
          <DialogueCompareCard
            title="Acompañar a alguien que se desahoga sin invadir ni rescatar"
            context="Un amigo cercano te cuenta agotado que lleva tres semanas con incertidumbre sobre una reestructuración en su empresa."
            beforeLabel="Modo 'arreglador' impaciente"
            beforeText={`"Mira, no le des más vueltas, lo que tienes que hacer hoy mismo es actualizar tu currículum, hablar con tu jefe y dejar de preocuparte porque así no solucionas nada."`}
            afterLabel="Reflejo empático + pregunta de calibración"
            afterText={`"Suena agotador llevar tantas semanas con esa incertidumbre encima. Dime una cosa para ayudarte mejor hoy: ¿te viene mejor solo desahogarte un rato o quieres que pensemos opciones juntos?"`}
            whyItWorks="Primero valida la carga real en una frase sobria; después pregunta qué clase de apoyo quiere, evitando consejos no pedidos y respetando su capacidad de decisión."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Asumir la responsabilidad de resolver todos los problemas emocionales de tus seres queridos"
            myth="Reorganizar toda tu agenda semana tras semana para rescatar a otro adulto de consecuencias cotidianas repetidas."
            consequence="Alimenta una dependencia mutua insana y acaba generando resentimiento silencioso en quien siempre rescata."
            evidence="Acompaña con presencia, escucha respetuosa y límites claros de tiempo, confiando en la capacidad del otro adulto para tomar sus decisiones."
            explanation="Apoyar de verdad consiste en caminar al lado un tramo, no en cargar indefinidamente con la mochila ajena."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Usa la pregunta de calibración ('¿prefieres solo escucha o que busquemos ideas juntos?') la próxima vez que un familiar, pareja o compañero te cuente un problema."
            ]}
            solutionText={`Aplicación real:\nSi responde "solo necesito soltarlo un rato", escucha sin dar consejos y acompaña con reflejos breves ("entiendo que te frustre", "vaya semana dura"). Si pide ideas, explora dos opciones sin imponer ninguna.`}
            solutionExplanation="Acertar con el tipo de apoyo que la otra persona necesita en ese momento transforma la calidad de tus relaciones."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-09" accentColor="violet" objective="Acompañar conversaciones difíciles preguntando qué clase de apoyo se busca." />

          {/* CAP 10 */}
          <h2 id="cnv-emociones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-violet-600 shrink-0" /> 10. Comunicación No Violenta aplicada a desacuerdos cotidianos
          </h2>
          <p>
            Toda la regulación interna que practicas a solas se pone a prueba en cuanto aparece un desacuerdo con otra persona. Cuando unes <strong>granularidad emocional</strong> con mensajes en primera persona ("Yo") y <strong>peticiones concretas</strong> (CNV), dejas de responsabilizar al otro de tu estado interno y conviertes quejas abstractas en propuestas fáciles de acordar.
          </p>
          <p>
            Observa la diferencia entre decir "tú me pones nervioso con tus prisas y no me apoyas nada" y decir "cuando cambiamos el orden de prioridades tres veces seguidas me saturo porque necesito claridad para terminar bien; ¿podemos cerrar la lista a las 09:30?". La primera frase empuja a discutir quién tiene la culpa; la segunda invita a pactar una conducta verificable. Este cambio de lenguaje también te devuelve agencia personal: dejas de esperar a que el entorno cambie por arte de magia y pasas a proponer condiciones concretas que cualquiera puede evaluar con serenidad.
          </p>
          <DialogueCompareCard
            title="Pasar de acusación en 'Tú' a responsabilidad emocional en 'Yo'"
            context="Un compañero cancela reuniones cinco minutos antes por segunda vez esta semana."
            beforeLabel="Acusación global + queja vaga"
            beforeText={`"Tú me pones de los nervios y no respetas mi trabajo. Tienes que ser más considerado y apoyarme más."`}
            afterLabel="CNV con granularidad y petición verificable"
            afterText={`"Cuando se cancela la reunión cinco minutos antes, me siento frustrado porque valoro aprovechar bien el bloque de la mañana. ¿Estarías dispuesto a avisarme la víspera antes de las 18:00 si ves que no está confirmada?"`}
            whyItWorks="Sustituye 'ser más considerado' (concepto vago que cada persona define distinto) por un comportamiento observable y verificable que ambos pueden acordar."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Hacer peticiones vagas como 'quiero que me respetes más' sin aterrizar conductas"
            myth={`"Necesito que te impliques más y me apoyes en casa."`}
            consequence="Cada persona interpreta 'implicarse' de manera diferente y a los diez días el problema sigue intacto con más frustración."
            evidence={`Formula una petición concreta y observable: "¿Podemos turnarnos para llevar al niño martes y jueves, y revisar compras el sábado por la mañana?"`}
            explanation="Solo las conductas específicas pueden convertirse en acuerdos reales cuyo cumplimiento ambos comprueban sin peleas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Toma una queja abstracta que hayas repetido alguna vez ('no me valoran', 'no colaboras', 'no me escuchan') y tradúcela en una única petición observable."
            ]}
            solutionText={`Queja vaga: "Nunca cuentas conmigo antes de cambiar las cosas."\nPetición concreta: "Cuando haya cambios en el alcance del cliente, agradecería que me incluyeras en copia antes de enviar el correo para revisarlo 10 minutos juntos."`}
            solutionExplanation="La precisión convierte el malestar repetido en un acuerdo práctico."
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
            Mucha gente confunde un límite emocional con un intento de controlar la conducta del otro ("tienes que dejar de hablar así"). Un <strong>límite emocional sano</strong> no exige cambiar a la otra persona; define con claridad qué vas a hacer tú para cuidar tu bienestar cuando ocurre determinada situación.
          </p>
          <p>
            El paso más difícil al fijar límites no suele ser pronunciar la frase, sino <strong>tolerar la incomodidad ajena</strong> que aparece justo después. Si retiras un límite razonable cada vez que alguien frunce el ceño o se molesta, enseñas sin querer que basta mostrarse disgustado para anular tus necesidades. Sostener un límite con tono cordial permite que el otro adulto gestione su propia decepción mientras tu relación gana honestidad a largo plazo.
          </p>
          <DialogueCompareCard
            title="Amenaza de control frente a límite propio claro"
            context="Una discusión en casa o en el trabajo empieza a subir de volumen y pierdes la serenidad."
            beforeLabel="Intento de control / etiqueta moral"
            beforeText={`"¡Deja de gritarme ahora mismo! Eres una persona imposible y contigo nunca se puede hablar como gente normal."`}
            afterLabel="Límite propio firme y sereno"
            afterText={`"Quiero resolver esto contigo, pero no voy a seguir la conversación si sube el volumen. Voy a hacer una pausa de 30 minutos y retomamos cuando ambos estemos más tranquilos."`}
            whyItWorks="No pretende mandar sobre el comportamiento del otro ni insultarle; declara con calma una acción propia que sí depende al 100 % de ti."
            accentColor="violet"
          />
          <EditorialTemplateCard
            title="Tres límites emocionales cotidianos listos para usar"
            category="Límites sanos"
            accentColor="violet"
            template={`1. LÍMITE DE HORARIO Y DESCONEXIÓN:
"A partir de las 20:00 dejo silenciadas las notificaciones laborales hasta las 08:30 de mañana; te leo a primera hora."

2. LÍMITE DE TIEMPO EN UN DESAHOGO:
"Me importa mucho lo que me estás contando; ahora mismo solo tengo 10 minutos antes de una cita. ¿Lo retomamos con calma hoy a las 19:00?"

3. LÍMITE ANTE FAVOR REPETIDO SIN MARGEN:
"Agradezco la confianza, pero este domingo necesito descansar y no podré encargarme; puedo ayudarte el lunes a organizarlo."`}
            usageTip="Si te surge culpa automática tras decir no con justicia, recuérdate: incomodar brevemente a alguien no equivale a hacerle daño."
          />
          <MythVsEvidenceCard
            title="Retirar un límite justo apenas ves que la otra persona se disgusta"
            myth={`"Bueno, vale, no te enfades, lo hago yo el domingo aunque esté agotado."`}
            consequence="Refuerza la dinámica de presión emocional y erosiona tu autoestima y tu descanso."
            evidence="Sostén el límite con amabilidad firme, reconociendo que entiendes su decepción sin revocar tu decisión."
            explanation="Los límites consistentes educan a tu entorno con claridad sobre cómo relacionarse contigo de forma sana."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Elige un límite pequeño y concreto (horario de mensajes, tono en discusiones o favores repetidos) que quieras mantener firme durante los próximos 7 días."
            ]}
            solutionText={`Compromiso de la semana:\n"Desde hoy lunes silenciaré los grupos de trabajo entre las 20:00 y las 08:30 y avisaré de manera neutra: 'Te contesto mañana a primera hora'."`}
            solutionExplanation="Empezar con un límite pequeño y sostenerlo con constancia entrena tu tolerancia a la incomodidad pasajera."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-11" accentColor="violet" objective="Sostener límites propios claros sin chantaje ni necesidad de agradar siempre." />

          {/* CAP 12 */}
          <h2 id="criticas-y-verguenza" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600 shrink-0" /> 12. Manejo maduro de críticas, errores públicos y sensación de vergüenza
          </h2>
          <p>
            Cuando cometes un fallo visible o recibes una corrección delante de otras personas, la forma en que te hablas por dentro define si reparas rápido o te bloqueas. La investigadora Brené Brown documentó una distinción decisiva: la <strong>culpa</strong> se enfoca en la conducta ("cometí un error en este envío") y empuja a reparar; la <strong>vergüenza</strong> ataca toda tu identidad ("soy un fraude y un incapaz") y empuja a esconder el fallo, huir o atacar con excusas.
          </p>
          <p>
            Separar tu valía personal de la calidad de un borrador o de una decisión puntual te vuelve mucho más sólido profesionalmente. Asumir un error con serenidad, agradecer el dato verificable y anunciar cómo vas a corregirlo genera más confianza que fingir infalibilidad o culpar al resto del equipo.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Emoción tras fallo</th>
                  <th className="p-3.5">Frase interna típica</th>
                  <th className="p-3.5">Conducta resultante</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Culpa reparadora</td><td className="p-3.5">&quot;Cometí un error en este envío&quot;</td><td className="p-3.5">Disculpa sobria y corrección rápida</td></tr>
                <tr><td className="p-3.5 font-bold">Vergüenza paralizante</td><td className="p-3.5">&quot;Soy un fracaso total&quot;</td><td className="p-3.5">Esconder el error, desaparecer o atacar a la defensiva</td></tr>
                <tr><td className="p-3.5 font-bold">Autocompasión lúcida</td><td className="p-3.5">&quot;Fallar es humano; qué ajusto mañana&quot;</td><td className="p-3.5">Responsabilidad serena y aprendizaje duradero</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Protocolo de 4 pasos para procesar una crítica o error público"
            subtitle="Cómo convertir un tropiezo incómodo en reparación rápida sin hundirte en vergüenza"
            duration="2 minutos"
            intensity="Resiliencia"
            accentColor="violet"
            steps={[
              {
                label: "Ganar un respiro antes de justificarte",
                detail: "Frena el reflejo de defenderte al instante diciendo: 'Gracias por señalarlo, déjame revisarlo bien ahora mismo'.",
                cue: "Ese margen de 2 minutos desactiva la respuesta defensiva automática."
              },
              {
                label: "Separar el dato útil del tono del mensajero",
                detail: "Pregúntate: ¿qué porcentaje de esta observación es un hecho verificable y corregible? Quédate con la parte útil aunque el mensajero haya sido torpe."
              },
              {
                label: "Sustituir etiqueta global por hecho específico",
                detail: "Cambia 'soy un desastre' por 'envié la tabla sin actualizar la fecha de la columna final'. Un fallo puntual no borra tu trayectoria."
              },
              {
                label: "Reparar impacto y documentar la mejora",
                detail: "Comunica la corrección con fecha exacta ('lo actualizo hoy antes de las 15:00') y añade un breve chequeo para que no se repita."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Atacar con excusas o desaparecer cuando alguien señala un fallo real tuyo"
            myth={`"Es que tú tampoco me avisaste a tiempo y además nadie lee ese anexo."`}
            consequence="La actitud evasiva destruye mucha más confianza que el fallo técnico inicial."
            evidence={`"Tienes razón en ese dato, se me pasó revisarlo. Lo corrijo hoy antes de las 15:00 y te envío la versión actualizada."`}
            explanation="Reconocer un error sin dramatismo ni excusas proyecta una seguridad adulta que casi todo el mundo respeta."
            source="Brené Brown — Shame Resilience Theory"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Recuerda una crítica reciente que te dolió o te puso a la defensiva.",
              "Separa en dos líneas: 1) qué hecho concreto modificable contenía y 2) qué frase de reparación serena usarías hoy."
            ]}
            solutionText={`• Hecho concreto: faltaba contrastar dos cifras antes de la reunión.\n• Respuesta serena: "Gracias por detectarlo; hoy antes de las 16:00 reviso la fuente y subo la versión corregida con el origen de los datos."`}
            solutionExplanation="Separar tu identidad del error convierte cada corrección en mejora rápida en lugar de herida prolongada."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-12" accentColor="violet" objective="Transformar críticas y fallos en reparación práctica sin hundirse en vergüenza." />

          {/* CAP 13 */}
          <h2 id="equipos-y-liderazgo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-violet-600 shrink-0" /> 13. Inteligencia emocional en equipos de trabajo y liderazgo cotidiano
          </h2>
          <p>
            Los estados emocionales en oficinas, proyectos y grupos de chat se contagian por <strong>co-regulación</strong>, especialmente desde quienes coordinan o lideran. Cuando un responsable reacciona con pánico a cada imprevisto o marca todo como urgente, el equipo entra en alerta crónica, esconde los fallos por miedo y pierde capacidad para distinguir un problema menor de una crisis verdadera.
          </p>
          <p>
            Un liderazgo emocionalmente estable —tengas o no personas a tu cargo— se nota en cuatro conductas observables: separar el análisis de incidentes de la caza de culpables (<em>post-mortem</em> sin culpa), agradecer logros específicos en público y corregir en privado, calibrar la gravedad real de las peticiones y legitimar que cualquier miembro señale riesgos a tiempo sin ser ridiculizado.
          </p>
          <ProtocolCard
            title="Cuatro hábitos de estabilidad emocional en equipos de trabajo"
            subtitle="Prácticas concretas que reducen el estrés contagioso y aceleran la resolución de incidencias"
            duration="Rutina de equipo"
            intensity="Co-regulación"
            accentColor="violet"
            steps={[
              {
                label: "Calibrar la urgencia real antes de escribir al grupo",
                detail: "Evita mayúsculas y mensajes alarmistas ('¡TODO MAL YA!') para ajustes menores; indica impacto real y hora exacta de resolución.",
                cue: "Ejemplo: 'Necesitamos corregir este precio en portada antes del viernes a las 12:00'."
              },
              {
                label: "Aplicar análisis sin culpa tras un incidente",
                detail: "En lugar de preguntar '¿quién metió la pata?', enfoca el equipo en '¿qué fallo de proceso lo permitió y qué salvaguarda añadimos?'.",
                cue: "Los equipos sin miedo reportan errores en 10 minutos; los temerosos los ocultan 10 días."
              },
              {
                label: "Reconocer conductas específicas en público y corregir en privado",
                detail: "Detalla qué acción concreta ayudó al proyecto para que el equipo vea qué estándares se valoran de verdad."
              },
              {
                label: "Preguntar proactivamente por riesgos y carga real",
                detail: "Antes de cerrar un plan, pregunta: '¿Qué parte podría atascarnos que aún no hemos visto y cómo vamos de capacidad real?'"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Transmitir tus prisas o ansiedad personal al equipo con mensajes alarmistas constantes"
            myth={`Escribir "¡¡URGENTE REVISAD TODO YA!!" en el canal general por un ajuste estético secundario.`}
            consequence="Cuando todo se trata como emergencia máxima, el equipo se agota y deja de reaccionar con agilidad cuando llega un fallo crítico real."
            evidence="Calibra serenamente gravedad, impacto y plazo exacto, modelando calma operativa bajo presión."
            explanation="La calma bien comunicada es igual de contagiosa que el pánico, pero permite a todo el grupo pensar con claridad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "En tu próxima reunión de proyecto, modela dos conductas de co-regulación: un reconocimiento específico y una pregunta abierta sobre riesgos ('¿qué podría fallar que aún no vimos?')."
            ]}
            solutionText={`Frase práctica en reunión:\n"Quiero destacar lo bien que dejó Ana el resumen de pruebas ayer; nos ahorró una hora. Antes de cerrar el plan del viernes, ¿dónde ve cada uno el mayor riesgo o cuello de botella?"`}
            solutionExplanation="Invitar explícitamente a señalar riesgos convierte la cautela en colaboración útil."
          />
          <ChapterCompleteButton guideSlug="inteligencia-emocional" chapterId="iem-13" accentColor="violet" objective="Contribuir a climas laborales claros, estables y orientados a soluciones." />

          {/* CAP 14 */}
          <h2 id="autocompasion-practica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-violet-600 shrink-0" /> 14. Autocompasión práctica frente a autocrítica destructiva
          </h2>
          <p>
            Una de las creencias más arraigadas y erróneas sobre el rendimiento personal es pensar que insultarte por dentro te vuelve más exigente y disciplinado. Las investigaciones de la psicóloga Kristin Neff demuestran lo contrario: la <strong>autocrítica cruel</strong> activa los mismos circuitos de amenaza que un ataque externo, eleva el cortisol y alimenta la procrastinación por miedo a volver a equivocarte.
          </p>
          <p>
            La <strong>autocompasión práctica</strong> no tiene nada que ver con excusarte ni bajar tus estándares. Combina tres pasos objetivos: <strong>atención equilibrada</strong> (reconocer que el tropiezo duele sin exagerarlo), <strong>humanidad común</strong> (recordar que cometer errores forma parte normal del aprendizaje humano, no es una maldición exclusiva tuya) y <strong>amabilidad firme</strong> (hablarte con la misma lucidez respetuosa que ofrecerías a un buen amigo en ese mismo caso).
          </p>
          <DialogueCompareCard
            title="Autocrítica destructiva vs. Autocompasión práctica (3 pasos de Neff)"
            context="Te olvidaste de adjuntar un documento clave en un envío importante y te tocó rectificar horas después."
            beforeLabel="Autocrítica hostil (bloquea y desgasta)"
            beforeText={`"Siempre lo arruinas todo, eres un despistado sin remedio. Seguro piensan que no sirves para este puesto."`}
            afterLabel="Autocompasión firme (responsabilidad sin insultos)"
            afterText={`"Qué fastidio haber olvidado el adjunto, me incomoda mucho ahora mismo (Atención). A cualquiera con este ritmo se le escapa un archivo alguna vez (Humanidad común). Ya envié la corrección; voy a añadir una revisión de 10 segundos antes de enviar y cierro bien el día (Amabilidad práctica)."`}
            whyItWorks="Asume al 100 % la responsabilidad del fallo y crea una mejora concreta, pero elimina el maltrato verbal que solo paraliza y consume energía."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Hablar contigo mismo con insultos que jamás permitirías dirigir a un amigo"
            myth="Creer que si no te castigas duramente tras un error te volverás conformista o descuidado."
            consequence="La hostilidad interna dispara evitación, ansiedad anticipatoria y abandono temprano ante retos exigentes."
            evidence="Aplica el 'experimento del amigo': háblate con honestidad sobre los hechos y con el mismo trato digno que darías a alguien que aprecias."
            explanation="Firmeza con los hechos y respeto contigo mismo generan mucha más perseverancia real que el látigo interno."
            source="Kristin Neff — Self-Compassion: The Proven Power of Being Kind to Yourself"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Piensa en un tropiezo reciente por el que te sigues reprochando.",
              "Escribe en 3 líneas exactamente qué le dirías a un buen amigo si te contara ese mismo fallo, y léetelo en segunda persona."
            ]}
            solutionText={`Respuesta del experimento del amigo:\n"Es normal que te dé rabia haber fallado en esa entrevista porque te importaba mucho. No borra todo lo que sabes hacer; descansa hoy, apunta las dos preguntas que te costaron y úsalas para llegar más suelto a la siguiente."`}
            solutionExplanation="Ver por escrito la brecha entre tu crueldad interna y tu sabiduría con otros transforma tu diálogo interior en minutos."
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
            Igual que aprender un idioma o mejorar tu condición física, la inteligencia emocional no cambia subrayando libros en silencio, sino ensayando pequeños ajustes en situaciones reales de baja y media tensión. Cuando entrenas primero la pausa y la granularidad en roces cotidianos, esas herramientas responden automáticamente el día en que surge un conflicto serio.
          </p>
          <p>
            Este programa de cuatro semanas sigue la secuencia natural de los pilares: primero claridad interna y vocabulario preciso, después regulación física, a continuación reevaluación y escucha calibrada, y por último límites firmes y autocompasión. Dedica cinco minutos cada domingo a marcar tu avance y observa qué situación concreta resolviste con mayor serenidad que el mes anterior; esa evidencia cotidiana es el mejor combustible para mantener el hábito todo el año.
          </p>
          <InteractiveChecklistCard
            storageKey="inteligencia-emocional-plan-4-semanas"
            title="Programa de entrenamiento emocional en 4 semanas"
            subtitle="Marca cada bloque semanal tras practicarlo en situaciones reales de tu hogar y trabajo"
            accentColor="violet"
            items={[
              {
                id: "ie-sem1-granularidad",
                label: "Semana 1 — Registro diario de granularidad emocional",
                detail: "Al final de cada tarde anota 2 emociones precisas vividas ese día (sin usar 'bien/mal/estresado') y qué señal te dio cada una.",
                tag: "Semana 1"
              },
              {
                id: "ie-sem2-pausa90",
                label: "Semana 2 — Pausa de 90 segundos + borrador en frío",
                detail: "Ante cualquier mensaje o comentario tenso, haz 4 exhalaciones largas y aplaza respuestas escritas calientes al menos 2 horas.",
                tag: "Semana 2"
              },
              {
                id: "ie-sem3-reevaluacion-escucha",
                label: "Semana 3 — Reevaluación cognitiva y escucha calibrada",
                detail: "Aplica 'cámara vs. novela' con 2 alternativas neutras al día y usa la pregunta '¿desahogo o ideas?' con alguien cercano.",
                tag: "Semana 3"
              },
              {
                id: "ie-sem4-limites-autocompasion",
                label: "Semana 4 — Un límite sano sin excusas y autocompasión tras fallo",
                detail: "Sostén un límite de horario o disponibilidad con amabilidad y aplica los 3 pasos de Neff ante tu siguiente tropiezo.",
                tag: "Semana 4"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Pensar que leer psicología sustituye a ensayar pausas y límites en vivo"
            myth="Acumular diez libros subrayados sobre gestión emocional sin aplicar la pausa de 90 segundos en tu siguiente discusión."
            consequence="El conocimiento intelectual no altera reacciones automáticas si no se ensaya en frío y en pequeñas tensiones reales."
            evidence="Elige un único micro-reto semanal y revisa durante 5 minutos cada domingo qué situación manejaste mejor."
            explanation="La repetición en situaciones reales es lo que convierte una idea buena en un hábito emocional estable."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Arranca hoy mismo con la Semana 1 anotando al acabar el día dos emociones precisas que hayas experimentado y la necesidad o señal que trajeron."
            ]}
            solutionText={`Ejemplo de inicio hoy:\n• 11:15 — Frustrado por cambio de última hora en la agenda → señal de acordar aviso previo.\n• 19:30 — Aliviado y sereno tras caminar 20 minutos sin pantalla → confirmar valor de la pausa física diaria.`}
            solutionExplanation="En cuatro semanas de práctica ligera notarás mucho mayor espacio entre el estímulo y tu respuesta."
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
            Plantillas copiables para tu cuaderno o aplicación de notas: diccionario de granularidad emocional, diario de reevaluación cognitiva, tarjeta de pausa aguda, guiones de límites y chequeo de equilibrio empático.
          </p>

          <EditorialTemplateCard
            title="1. Diccionario de bolsillo: de etiquetas vagas a granularidad emocional"
            category="Nivel: Principiante"
            accentColor="violet"
            template={`CUANDO DIGAS "ESTOY MAL POR CARGA", ELIGE EL MATIZ EXACTO:
• Saturado (demasiados estímulos seguidos sin descanso) → Pausa de 15 min sin pantalla.
• Abrumado (tarea demasiado grande o confusa) → Recortar alcance al primer paso de 10 min.
• Agotado (déficit físico de sueño o comida) → Descansar antes de decidir nada importante.

CUANDO DIGAS "ESTOY MAL POR CONFLICTO", DISTINGUE:
• Frustrado (obstáculo o límite bloqueado) → Revisar proceso o petición concreta.
• Dolido (vínculo herido) → Expresar impacto en privado con tono calmado.
• Decepcionado (expectativa no cumplida) → Aclarar acuerdos explícitos para la próxima vez.

CUANDO DIGAS "TENGO ANSIEDAD POR EL FUTURO", PRECISA:
• Inquieto / Aprensivo / Inseguro → Separar qué depende de mí hoy y preparar 1 plan mínimo.`}
            usageTip="Guarda esta lista fijada en tus notas del móvil para consultarla en 10 segundos cuando sientas malestar difuso."
          />

          <EditorialTemplateCard
            title="2. Diario de reevaluación cognitiva (cámara vs. novela)"
            category="Nivel: Principiante"
            accentColor="violet"
            template={`FECHA Y MOMENTO: [Ej. Martes 16:30]

1. HECHO OBJETIVO (lo que grabaría una cámara de vídeo):
   Ej.: "No respondió al mensaje que envié ayer por la tarde."

2. EMOCIÓN INICIAL E INTENSIDAD (1–10):
   Ej.: "Inseguro (7/10)."

3. HISTORIA AUTOMÁTICA (mi primera interpretación):
   Ej.: "Seguro se molestó conmigo o piensa que mi propuesta es mala."

4. DOS ALTERNATIVAS NEUTRAS IGUALMENTE PLAUSIBLES:
   • Alternativa A: "Ha tenido un día lleno de reuniones y no ha revisado mensajes."
   • Alternativa B: "Lo leyó de pasada sin poder responder y se le quedó pendiente."

5. ACCIÓN SALUDABLE Y EMOCIÓN TRAS REEVALUAR:
   Ej.: "Enviar un seguimiento breve y amable mañana a las 10:00 si no contesta. Intensidad actual: 3/10."`}
            usageTip="Escribir estos cinco renglones en papel reduce la rumiación mental mucho más rápido que dar vueltas en tu cabeza."
          />

          <EditorialTemplateCard
            title="3. Tarjeta de intervención rápida ante descarga emocional aguda"
            category="Nivel: Intermedio"
            accentColor="violet"
            template={`EVALUACIÓN RÁPIDA EN 5 SEGUNDOS:
• Intensidad actual (1–10): ___
• ¿Siento urgencia física de contestar o actuar YA? [Sí / No]

SI INTENSIDAD ≥ 7 O HAY IMPULSO INMEDIATO:
1. No enviar mensaje ni tomar decisiones definitivas ahora.
2. Activar pausa de 90 segundos: soltar mandíbula + 4 exhalaciones largas (4 s in / 6 s out).
3. Escribir borrador en nota privada sin destinatario y esperar 2 horas antes de releer.

SI INTENSIDAD ≤ 6 Y PULSO ESTABLE:
1. Nombrar el matiz emocional exacto (granularidad).
2. Aplicar reevaluación cognitiva o formular petición concreta con CNV.`}
            usageTip="Tener reglas predefinidas según la intensidad evita negociar contigo mismo en pleno secuestro amigdalar."
          />

          <EditorialTemplateCard
            title="4. Guiones de límites emocionales sanos sin culpa"
            category="Nivel: Intermedio"
            accentColor="violet"
            template={`LÍMITE DE HORARIO:
"Dejo avisos laborales silenciados de 20:00 a 08:30 para descansar bien; te leo temprano mañana."

LÍMITE DE TONO EN DISCUSIONES:
"Me importa resolver esto, pero prefiero hablarlo cuando ambos estemos tranquilos; retomamos en 30 minutos."

LÍMITE DE TIEMPO ANTE DESAHOGO LARGO:
"Me importa mucho lo que cuentas; ahora solo tengo 10 minutos libres, ¿lo vemos con calma a las 19:00?"

LÍMITE ANTE CULPABILIZACIÓN AJENA:
"Entiendo que esta decisión te incomode, y aun así necesito mantener mi descanso esta semana."`}
            usageTip="Adapta los horarios y palabras a tu voz natural y sostén el límite sin añadir tres párrafos de excusas."
          />

          <EditorialTemplateCard
            title="5. Plantilla de reencuadre: de vergüenza paralizante a culpa reparadora"
            category="Nivel: Intermedio"
            accentColor="violet"
            template={`1. FRENAR LA ETIQUETA GLOBAL DE VERGÜENZA:
   Descartar: "Soy un incapaz / siempre lo estropeo todo."
   Recordar: "Un error concreto no define toda mi valía ni borra mi trabajo bien hecho."

2. DESCRIBIR EL FALLO ESPECÍFICO (CULPA REPARADORA):
   "Cometí un error puntual en [describir el hecho exacto sin adjetivos]."

3. PLAN DE REPARACIÓN Y APRENDIZAJE:
   • Qué comunico / reparo hoy: "[disculpa sobria + solución + hora exacta]"
   • Qué salvaguarda añado para el futuro: "[lista de verificación / margen previo]"
   • Trato hacia mí (autocompasión): "Equivocarse al aprender es humano; corrijo y sigo adelante."`}
            usageTip="Aplícala en cuanto detectes ganas de esconder un fallo o de justificarte a la defensiva."
          />

          <EditorialTemplateCard
            title="6. Chequeo semanal de equilibrio empático y recarga personal"
            category="Nivel: Intermedio-Avanzado"
            accentColor="violet"
            template={`REVISIÓN DE LOS VIERNES (5 MINUTOS)

1. BALANCE DE CARGA EMOCIONAL DE ESTA SEMANA:
   • Horas aproximadas de apoyo intenso / gestión de personas o clientes: ___ h
   • Horas reales de descanso sin pantallas ni responsabilidades ajenas: ___ h
   • Regla orientativa: si tu descanso genuino está por debajo de la mitad de tu carga intensa, existe riesgo de fatiga por empatía.

2. TERMÓMETRO DE DESGASTE (marcar si apareció):
   [ ] Irritabilidad rápida ante problemas menores de otros
   [ ] Deseo de aislarme al acabar la jornada
   [ ] Cinismo o agotamiento al empezar el día

3. UN AJUSTE PROTECTOR PARA LA PRÓXIMA SEMANA:
   • Límite que voy a reforzar: [ej. no atender llamadas a mediodía]
   • Bloque innegociable de recarga agendado: [día y hora]`}
            usageTip="Especialmente valioso si trabajas en docencia, sanidad, soporte, liderazgo de equipos o cuidado familiar."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario de Inteligencia Emocional (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="violet" />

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

        <AuthorBox datePublished="2026-03-27" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="inteligencia-emocional" category="crecimiento" />
      </main>
    </div>
  );
}
