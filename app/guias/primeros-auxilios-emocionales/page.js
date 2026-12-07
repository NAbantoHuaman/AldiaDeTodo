import Link from 'next/link';
import Image from 'next/image';
import {
  Heart, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Activity, Wind, PhoneCall, Flame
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
  title: "Primeros Auxilios Emocionales desde Cero: Protocolos ante Pánico, Ansiedad e Ira (2026)",
  description: "Guía práctica de regulación emocional en 15 capítulos: ventana de tolerancia, respiración fisiológica, anclaje 5-4-3-2-1, manejo de pánico agudo, desescalada de ira, triaje de crisis, apoyo a terceros y 6 herramientas prácticas.",
  openGraph: {
    title: "Primeros Auxilios Emocionales desde Cero: Protocolos ante Pánico, Ansiedad e Ira (2026)",
    description: "Protocolos claros y basados en evidencia para estabilizarte en crisis emocionales agudas y saber cuándo pedir ayuda profesional.",
    url: "https://aldiadetodo.com/guias/primeros-auxilios-emocionales",
    type: "article",
    images: [{ url: '/images/guias/bienestar.png' }]
  },
  alternates: { canonical: '/guias/primeros-auxilios-emocionales' },
};

const chapters = [
  { id: "01", label: "Qué son los primeros auxilios emocionales y sus límites clínicos", href: "#limites-primeros-auxilios" },
  { id: "02", label: "La ventana de tolerancia: hiperactivación, calma e hipoactivación", href: "#ventana-tolerancia" },
  { id: "03", label: "Triaje de seguridad en 60 segundos: cuándo activar ayuda urgente", href: "#triaje-seguridad" },
  { id: "04", label: "Fisiología de la crisis aguda: por qué tu cuerpo reacciona así", href: "#fisiologia-crisis" },
  { id: "05", label: "Respiración de regulación rápida: suspiro fisiológico y exhalación larga", href: "#respiracion-regulacion" },
  { id: "06", label: "Anclaje sensorial 5-4-3-2-1 contra disociación y bucles de miedo", href: "#anclaje-sensorial" },
  { id: "07", label: "Protocolo paso a paso ante un ataque de pánico agudo", href: "#protocolo-panico" },
  { id: "08", label: "Desescalada física de ira y frustración antes de responder", href: "#desescalada-ira" },
  { id: "09", label: "Regulación térmica y activación del reflejo de inmersión vagal", href: "#regulacion-termica" },
  { id: "10", label: "Cómo romper la rumiación nocturna y el catastrofismo cognitivo", href: "#romper-rumiacion" },
  { id: "11", label: "Primera ayuda emocional a otra persona sin invalidar ni aconsejar mal", href: "#apoyo-a-terceros" },
  { id: "12", label: "Acompañar el duelo agudo o una mala noticia inesperada", href: "#duelo-y-noticias" },
  { id: "13", label: "Plan de crisis escrito en papel y red de contactos seguros", href: "#plan-de-crisis" },
  { id: "14", label: "Descompresión tras el pico emocional: qué hacer las siguientes 24 horas", href: "#descompresion-postcrisis" },
  { id: "15", label: "Cuidado preventivo y criterios claros para acudir a psicoterapia", href: "#prevencion-terapia" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Seguridad, Fisiología y Estabilización",
    subtitle: "Límites claros, ventana de tolerancia, triaje urgente y respiración vagal",
    chapters: [
      { id: "pae-01", num: "01", label: "Alcance y límites", href: "#limites-primeros-auxilios" },
      { id: "pae-02", num: "02", label: "Ventana de tolerancia", href: "#ventana-tolerancia" },
      { id: "pae-03", num: "03", label: "Triaje de seguridad", href: "#triaje-seguridad" },
      { id: "pae-04", num: "04", label: "Fisiología de crisis", href: "#fisiologia-crisis" },
      { id: "pae-05", num: "05", label: "Respiración rápida", href: "#respiracion-regulacion" },
    ],
  },
  {
    levelNumber: 2,
    title: "Protocolos ante Pánico, Ira y Rumiación",
    subtitle: "Anclaje 5-4-3-2-1, manejo del pánico, desescalada de ira, frío facial y bucles",
    chapters: [
      { id: "pae-06", num: "06", label: "Anclaje 5-4-3-2-1", href: "#anclaje-sensorial" },
      { id: "pae-07", num: "07", label: "Protocolo de pánico", href: "#protocolo-panico" },
      { id: "pae-08", num: "08", label: "Desescalada de ira", href: "#desescalada-ira" },
      { id: "pae-09", num: "09", label: "Regulación con frío", href: "#regulacion-termica" },
      { id: "pae-10", num: "10", label: "Romper rumiación", href: "#romper-rumiacion" },
    ],
  },
  {
    levelNumber: 3,
    title: "Acompañamiento, Duelo y Plan Escrito",
    subtitle: "Ayudar a terceros sin invadir, malas noticias, tarjeta de crisis y descompresión",
    chapters: [
      { id: "pae-11", num: "11", label: "Apoyar a terceros", href: "#apoyo-a-terceros" },
      { id: "pae-12", num: "12", label: "Duelo y malas noticias", href: "#duelo-y-noticias" },
      { id: "pae-13", num: "13", label: "Plan de crisis", href: "#plan-de-crisis" },
      { id: "pae-14", num: "14", label: "Post-crisis 24 h", href: "#descompresion-postcrisis" },
    ],
  },
  {
    levelNumber: 4,
    title: "Derivación Clínica y Prevención",
    subtitle: "Señales de consulta profesional y hábitos protectores cotidianos",
    chapters: [
      { id: "pae-15", num: "15", label: "Cuándo ir a terapia", href: "#prevencion-terapia" },
    ],
  },
];

const glossaryTerms = [
  { term: "Ventana de Tolerancia", definition: "Rango óptimo de activación nerviosa donde puedes sentir emociones intensas sin desbordarte ni bloquearte.", example: "Estar alerta y con capacidad de decidir" },
  { term: "Hiperactivación", definition: "Estado de lucha o huida con taquicardia, tensión muscular, respiración rápida e impulso reactivo.", example: "Pánico o ira explosiva" },
  { term: "Hipoactivación", definition: "Estado de desconexión, bloqueo, pesadez extrema o sensación de entumecimiento emocional.", example: "Quedarse congelado tras un susto" },
  { term: "Suspiro Fisiológico", definition: "Patrón de dos inhalaciones nasales seguidas (larga + corta de relleno) y una exhalación bucal lenta.", example: "3 a 5 ciclos para bajar pulso" },
  { term: "Anclaje (Grounding)", definition: "Técnica sensorial o cognitiva para sacar la atención del miedo futuro y devolverla al entorno físico actual.", example: "Método 5-4-3-2-1" },
  { term: "Ataque de Pánico", definition: "Pico súbito de miedo intenso acompañado de síntomas físicos agudos que alcanza su máximo en unos 10 minutos.", example: "Palpitaciones, mareo, sensación de ahogo" },
  { term: "Reflejo de Inmersión", definition: "Respuesta autonómica que reduce la frecuencia cardíaca cuando el rostro entra en contacto con agua fría.", example: "Compresa fría en frente y pómulos" },
  { term: "Disociación Leve", definition: "Sensación transitoria de desconexión del propio cuerpo o de irrealidad frente a sobrecarga de estrés.", example: "Ver la escena como tras un cristal" },
  { term: "Desescalada", definition: "Conjunto de pausas y gestos destinados a reducir la activación antes de hablar o actuar impulsivamente.", example: "Pausa de 20 minutos tras discusión" },
  { term: "Invalidación Emocional", definition: "Respuesta que minimiza o juzga lo que alguien siente, aumentando su sensación de soledad y defensa.", example: "'No llores, es una tontería'" },
  { term: "Validación Emocional", definition: "Reconocer que una emoción tiene sentido en el contexto de quien la siente sin necesidad de darle la razón en todo.", example: "'Entiendo que esto te asuste mucho'" },
  { term: "Rumiación", definition: "Bucle repetitivo y pasivo de pensamientos negativos sin avanzar hacia una solución concreta.", example: "Repasar a las 3 a.m. una frase dicha hace días" },
  { term: "Catastrofismo", definition: "Sesgo cognitivo que asume automáticamente el peor desenlace posible como inminente e inevitable.", example: "'Si fallo hoy se arruina toda mi vida'" },
  { term: "Plan de Crisis", definition: "Tarjeta escrita cuando estás en calma con tus señales tempranas, pasos de alivio y teléfonos de ayuda reales.", example: "Nota impresa en la cartera o móvil" },
  { term: "Triaje Emocional", definition: "Evaluación rápida para distinguir malestar regulable de señales de emergencia que exigen atención médica inmediata.", example: "Ideación autolesiva requiere urgencias" },
  { term: "Secuestro Amigdalar", definition: "Predominio temporal de circuitos de amenaza rápida que dificulta pensar con claridad durante unos minutos.", example: "Necesidad de enfriar antes de contestar" },
  { term: "Co-regulación", definition: "Efecto calmante que produce la presencia tranquila, voz pausada y escucha segura de otra persona.", example: "Acompañar respirando lento al lado" },
  { term: "Resaca Adrenérgica", definition: "Agotamiento físico y sensibilidad emocional que aparece horas después de un pico fuerte de ansiedad o llanto.", example: "Cansancio al día siguiente de una crisis" },
];

const faqs = [
  { q: "¿Los primeros auxilios emocionales sustituyen a un psicólogo o psiquiatra?", a: "No. Igual que una venda no sustituye una cirugía, estas técnicas sirven para estabilizar una crisis puntual de minutos. Si el malestar persiste, se repite o interfiere con tu vida diaria, es fundamental acudir a profesionales de salud mental." },
  { q: "¿Un ataque de pánico puede provocar un infarto o dejarte sin aire?", a: "Un ataque de pánico produce síntomas físicos reales muy intensos (taquicardia, opresión, hormigueo), pero no es un infarto. Ante dolor torácico nuevo, irradiado o dudas médicas sin diagnóstico previo, debes acudir siempre a urgencias médicas para descartar causa física." },
  { q: "¿Por qué pedir 'cálmate' a alguien en crisis suele empeorar la situación?", a: "Porque el cerebro amenazado lo interpreta como exigencia o falta de comprensión. En su lugar funciona validar con frases cortas ('estoy aquí contigo', 'vamos paso a paso') y ofrecer agua o espacio tranquilo." },
  { q: "¿Qué hago si hiperventilar o respirar profundo me marea más?", a: "Evita inhalar grandes bocanadas muy rápido. Centra la atención en alargar suavemente la exhalación sin forzar la inhalación, o usa primero anclaje táctil tocando una superficie firme con pies y manos." },
  { q: "¿Cuándo debo llamar inmediatamente a emergencias o líneas de ayuda?", a: "Siempre que existan pensamientos de autolesión, intención de hacerse daño o dañar a terceros, desorientación grave, incapacidad total para cuidarse o síntomas médicos agudos preocupantes. Llama al número de emergencias de tu país (911, 112, 024 en España, 988 en EE. UU. o tu línea local de crisis)." },
  { q: "¿Por qué me siento agotado el día después de llorar o tener mucha ansiedad?", a: "Tu organismo movilizó cortisol, adrenalina y tensión muscular sostenida. La 'resaca emocional' requiere hidratación, comida sencilla, descanso sin culpabilidad y baja carga de decisiones." },
  { q: "¿Es normal quedarse en blanco o bloqueado en lugar de nervioso?", a: "Sí. Es la respuesta de hipoactivación o congelamiento. En esos casos no busques calmarte más, sino activar suavemente el movimiento: levantarte, caminar lento, lavarte las manos con agua fresca y nombrar objetos cercanos." },
  { q: "¿Cómo preparo a un amigo o familiar antes de necesitar ayuda?", a: "Cuando estés tranquilo, explícale en tres líneas qué sí te ayuda en un pico emocional (por ejemplo: 'si me bloqueo, no me hagas muchas preguntas, quédate cerca y ofréceme agua fría')." },
];

export default function PrimerosAuxiliosEmocionalesGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Primeros Auxilios Emocionales desde Cero: Protocolos ante Pánico, Ansiedad e Ira (2026)",
    "description": "Protocolos prácticos y seguros de estabilización ante pánico, ansiedad aguda, ira y apoyo emocional a terceros.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-04-19",
    "dateModified": "2026-12-06",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/primeros-auxilios-emocionales"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Bienestar', href: '/guias?cat=bienestar' },
            { label: 'Primeros Auxilios Emocionales' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-pink-500/20 border border-pink-400/30 text-pink-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5" /> Protocolo Práctico 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Regulación • 6 Herramientas</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Primeros Auxilios Emocionales: <span className="text-pink-400">Calma ante Crisis y Pánico</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Qué hacer en los primeros 5 a 15 minutos cuando el corazón se acelera, la cabeza entra en bucle o alguien cercano se desborda. Protocolos claros, sin misticismo ni consejos vacíos.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Enfoque</div>
              <div className="font-black text-pink-300 text-base">Pánico, Ira y Duelo</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Seguridad</div>
              <div className="font-black text-white text-base">Triaje de Urgencia</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Scripts + Tarjeta</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-6 bg-slate-100">
          <Image
            src="/images/guias/bienestar.png"
            alt="Primeros auxilios emocionales y protocolos de estabilización en crisis"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* DISCLAIMER YMYL URGENTE */}
        <div className="not-prose bg-rose-50 border border-rose-300 rounded-2xl p-5 mb-10 flex items-start gap-3 text-xs text-rose-950 leading-relaxed">
          <PhoneCall className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
          <div>
            <strong>Aviso de seguridad y alcance clínico (YMYL):</strong> Esta guía ofrece estrategias educativas de estabilización a corto plazo y no sustituye atención psicológica, psiquiátrica ni urgencias médicas. Si tú o alguien cercano presenta pensamientos de suicidio o autolesión, dolor torácico intenso o pérdida de contacto con la realidad, contacta de inmediato con el teléfono de emergencias de tu país (911, 112, 024 en España, 988 en EE. UU. o línea local de crisis) o acude al servicio de urgencias más cercano.
          </div>
        </div>

        <GuideProgressIndex
          guideSlug="primeros-auxilios-emocionales"
          levels={levels}
          accentColor="pink"
          title="Tu Ruta de Estabilización Emocional (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-pink-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-pink-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-pink-600 bg-pink-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-pink-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-pink-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Scripts y Plantillas</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-pink-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-pink-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-pink-700">

          {/* CAP 01 */}
          <h2 id="limites-primeros-auxilios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-pink-600 shrink-0" /> 1. Qué son los primeros auxilios emocionales y sus límites clínicos
          </h2>
          <p>
            <strong>Introducción:</strong> Igual que un botiquín contiene gasas para frenar un sangrado mientras llega atención médica, los primeros auxilios emocionales ofrecen protocolos simples de 5 a 15 minutos para evitar que un pico agudo de angustia, rabia o bloqueo derive en decisiones dañinas.
          </p>
          <p>
            No buscan resolver un trauma antiguo ni sustituir un proceso terapéutico. Su objetivo es recuperar el mínimo de calma fisiológica necesario para mantenerte a salvo, beber agua, respirar y decidir tu siguiente paso seguro.
          </p>
          <CodeBlock
            code={`// Definicion operativa de primeros auxilios emocionales
const objetivoInmediato = {
  noEs: ["terapia profunda", "solucionar toda tu vida hoy", "forzar alegria"],
  siEs: ["reducir activacion fisica", "evitar autolesion o impulsos", "ganar tiempo seguro"]
};
console.log(objetivoInmediato.siEs);`}
            language="javascript"
            title="alcance_primeros_auxilios.js"
            output='["reducir activacion fisica","evitar autolesion o impulsos","ganar tiempo seguro"]'
          />
          <CodeBlock
            code={`// Secuencia base de estabilizacion en tres tiempos
const secuenciaPae = ["1. Seguridad fisica", "2. Bajar pulso corporal", "3. Elegir un paso pequeño"];
console.log(secuenciaPae.join(" | "));`}
            language="javascript"
            title="secuencia_tres_tiempos.js"
          />
          <MistakeCard
            title="Intentar analizar el origen infantil de un problema en pleno ataque de pánico"
            language="bash"
            wrongCode={`# Con pulso en 145 lpm: "¿Por que me siento asi? Seguro es por lo que paso hace 5 años..."`}
            errorText="Analizar causas complejas con la amígdala activada dispara todavía más confusión y alarma."
            fixedCode={`# Con pulso alto: primero cuerpo y entorno seguro; la reflexion profunda se deja para mañana`}
            explanation="Regla de oro de crisis: primero regula el cuerpo, luego ordena las ideas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Anota en una línea qué situación suele disparar tus picos emocionales recientes.",
              "Escribe el nombre de una técnica breve (respirar, agua fría, caminar) que aplicarás antes de tomar cualquier decisión."
            ]}
            solutionCode={`// Ejemplo: Disparo = discusiones nocturnas -> Regla = pausa fisica de 20 min antes de responder.`}
            language="javascript"
            solutionExplanation="Separar activación de decisión reduce drásticamente el arrepentimiento posterior."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-01" accentColor="pink" objective="Comprender el alcance de contención inmediata sin reemplazar ayuda clínica." />

          {/* CAP 02 */}
          <h2 id="ventana-tolerancia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-pink-600 shrink-0" /> 2. La ventana de tolerancia: hiperactivación, calma e hipoactivación
          </h2>
          <p>
            <strong>Introducción:</strong> Tu sistema nervioso oscila entre tres franjas. Dentro de la ventana de tolerancia puedes sentir tristeza o estrés sin perder el timón. Por arriba entras en hiperactivación (pánico, ira); por abajo caes en hipoactivación (bloqueo, desconexión).
          </p>
          <p>
            El error clásico es aplicar la misma técnica para ambos extremos. Si estás congelado e inmóvil, respirar lento tumbado puede adormecerte más; necesitas activación suave (poner pies firmes, estirarte, lavarte las manos con agua fresca).
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Estado Nervioso</th>
                  <th className="p-3.5">Señales Corporales</th>
                  <th className="p-3.5">Acción Recomendada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Hiperactivación</td><td className="p-3.5">Taquicardia, mandíbula apretada, urgencia</td><td className="p-3.5">Exhalación larga, frío facial, bajar estímulos</td></tr>
                <tr><td className="p-3.5 font-bold">Ventana Óptima</td><td className="p-3.5">Respiración estable, pensamiento claro</td><td className="p-3.5">Conversar, resolver problemas, planificar</td></tr>
                <tr><td className="p-3.5 font-bold">Hipoactivación</td><td className="p-3.5">Parálisis, mente en blanco, pesadez</td><td className="p-3.5">Pies al suelo, caminar suave, estímulo táctil</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`function elegirHerramienta(estado) {
  if (estado === "hiper") return "enfriar_rostro + exhalar_largo";
  if (estado === "hipo") return "levantarse + caminar_suave + nombrar_5_objetos";
  return "dialogar_o_decidir";
}
console.log(elegirHerramienta("hipo"));`}
            language="javascript"
            title="mapa_ventana_tolerancia.js"
            output="levantarse + caminar_suave + nombrar_5_objetos"
          />
          <CodeBlock
            code={`// Autochequeo rapido de 3 preguntas
const estadoCorporal = {
  pulsoAcelerado: true,
  sensacionDeNiebla: false,
  capacidadDeResponderTranquilo: false
};
console.log("Requiere bajar revolucion primero:", estadoCorporal.pulsoAcelerado);`}
            language="javascript"
            title="chequeo_rapido_estado.js"
          />
          <MistakeCard
            title="Exigirte tomar decisiones laborales o afectivas fuera de tu ventana de tolerancia"
            language="bash"
            wrongCode={`# Con ataque de angustia o bloqueo mental: "Tengo que renunciar / enviar este mensaje ya mismo"`}
            errorText="Decidir desde extremos nerviosos amplifica conflictos irreparables."
            fixedCode={`# Aplazar cualquier decision relevante hasta recuperar 20-30 min dentro de la ventana`}
            explanation="Cuando vuelve la estabilidad, la percepción del problema cambia casi por completo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Identifica cómo se manifiesta en tu cuerpo la hiperactivación (por ejemplo: calor en cuello, voz rápida).",
              "Identifica una señal temprana de hipoactivación (por ejemplo: mirar fijo la pantalla sin poder moverte)."
            ]}
            solutionCode={`// Señales personales registradas antes de llegar al extremo facilitan intervenir a tiempo.`}
            language="javascript"
            solutionExplanation="Detectar el primer aviso corporal recorta a la mitad la duración del episodio."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-02" accentColor="pink" objective="Distinguir hiperactivación de hipoactivación para aplicar la respuesta adecuada." />

          {/* CAP 03 */}
          <h2 id="triaje-seguridad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <PhoneCall className="w-8 h-8 text-pink-600 shrink-0" /> 3. Triaje de seguridad en 60 segundos: cuándo activar ayuda urgente
          </h2>
          <p>
            <strong>Introducción:</strong> El primer paso de cualquier protocolo serio es descartar peligro inmediato. No toda angustia se maneja a solas en casa; existen banderas rojas donde activar ayuda externa es la única medida inteligente y protectora.
          </p>
          <CodeBlock
            code={`// Regla de triaje de seguridad inmediata
function evaluarTriaje(riesgoAutolesion, dolorToracicoAgudo, incapacidadCuidarse) {
  if (riesgoAutolesion || dolorToracicoAgudo || incapacidadCuidarse) {
    return "URGENCIA: llamar emergencias / linea crisis o ir acompanado a hospital";
  }
  return "CONTENCION: aplicar protocolos de estabilizacion + acompanamiento";
}
console.log(evaluarTriaje(true, false, false));`}
            language="javascript"
            title="triaje_banderas_rojas.js"
            output="URGENCIA: llamar emergencias / linea crisis o ir acompanado a hospital"
          />
          <CodeBlock
            code={`// Pasos si no es urgencia medica pero te sientes inseguro a solas
const redInmediata = [
  "Sentarte en un espacio iluminado y seguro",
  "Retirar temporalmente objetos o farmacos peligrosos del alcance",
  "Llamar a un contacto de confianza diciendo: 'No quiero estar solo ahora'"
];
console.log("Pasos proteccion:", redInmediata.length);`}
            language="javascript"
            title="entorno_seguro_inmediato.js"
          />
          <MistakeCard
            title="Esperar en silencio a que pasen ideas persistentes de hacerte daño"
            language="bash"
            wrongCode={`# "No quiero molestar a nadie, me quedo encerrado hasta mañana"`}
            errorText="El aislamiento prolongado aumenta el riesgo impulsivo cuando hay dolor emocional extremo."
            fixedCode={`# Hablar hoy con persona cercana, medico o linea gratuita 24h de crisis de tu pais`}
            explanation="Pedir ayuda en una crisis grave es prevención médica básica, nunca debilidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Guarda ahora mismo en los favoritos de tu teléfono el número local de emergencias y el teléfono público de prevención del suicidio o crisis emocional de tu país.",
              "Anota el teléfono de dos personas a las que puedes llamar si necesitas compañía inmediata."
            ]}
            solutionCode={`// Ejemplo contactos: Emergencias (911/112), Linea Crisis (024 España / 988 EE.UU. / local), Persona A, Persona B.`}
            language="javascript"
            solutionExplanation="Tener los números guardados evita tener que buscarlos cuando la mente está bloqueada."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-03" accentColor="pink" objective="Separar crisis auto-regulables de emergencias que exigen intervención profesional urgente." />

          {/* CAP 04 */}
          <h2 id="fisiologia-crisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-pink-600 shrink-0" /> 4. Fisiología de la crisis aguda: por qué tu cuerpo reacciona así
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando tu cerebro detecta amenaza —real o emocional—, libera adrenalina en segundos. El corazón late más fuerte para enviar sangre a piernas y brazos, sube la frecuencia respiratoria y se reduce la digestión. No es que tu cuerpo esté fallando: está ejecutando un programa de defensa ante peligro percibido.
          </p>
          <p>
            Entender que el hormigueo, el nudo en el estómago o la visión en túnel son efectos temporales de adrenalina e hiperventilación quita el segundo miedo ("me estoy volviendo loco"), que suele ser el que más alimenta la crisis.
          </p>
          <CodeBlock
            code={`// Curva fisiologica de una descarga adrenergica sin realimentacion
const curvaAdrenalina = {
  subida: "1 a 3 minutos",
  picoMaximo: "alrededor de 8 a 10 minutos",
  descensoNatural: "el cuerpo no puede sostener el pico indefinidamente"
};
console.log(curvaAdrenalina.descensoNatural);`}
            language="javascript"
            title="curva_natural_panico.js"
            output="el cuerpo no puede sostener el pico indefinidamente"
          />
          <CodeBlock
            code={`// Diferencia entre primer miedo y segundo miedo
const ciclo = {
  primerDisparo: "sensacion fisica intensa (taquicardia / mareo)",
  segundoMiedo: "interpretacion catastrofica ('me va a pasar algo horrible')",
  intervencion: "etiquetar la sensacion como descarga temporal reduce el segundo miedo"
};
console.log(ciclo.intervencion);`}
            language="javascript"
            title="romper_segundo_miedo.js"
          />
          <MistakeCard
            title="Luchar con rabia contra el propio latido cardíaco queriendo apagarlo a la fuerza"
            language="bash"
            wrongCode={`# "Baja ya corazon, deja de temblar, que verguenza que me vean asi"`}
            errorText="Pelear contra el síntoma genera más adrenalina y prolonga el pico."
            fixedCode={`# Frase neutra: "Es adrenalina pasando; es muy incomodo, pero va a bajar solo en minutos"`}
            explanation="Aceptar la incomodidad transitoria sin pelear contra ella permite que la ola caiga."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Escribe tres sensaciones físicas que sueles malinterpretar cuando te asustas (por ejemplo: presión en pecho, manos frías, mareo).",
              "Redacta al lado la explicación fisiológica neutra para leerla si ocurre."
            ]}
            solutionCode={`// Ejemplo: "Manos frias = redistribucion sanguinea por adrenalina temporal, no peligro grave."`}
            language="javascript"
            solutionExplanation="Desdramatizar los síntomas quita combustible al círculo del pánico."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-04" accentColor="pink" objective="Comprender la biología de la alarma aguda para no amplificarla con miedo secundario." />

          {/* CAP 05 */}
          <h2 id="respiracion-regulacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wind className="w-8 h-8 text-pink-600 shrink-0" /> 5. Respiración de regulación rápida: suspiro fisiológico y exhalación larga
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando exhalas más largo de lo que inhalas, envías una señal mecánica directa al nervio vago para desacelerar ligeramente el ritmo cardíaco en cada ciclo. El <strong>suspiro fisiológico</strong> (doble inhalación nasal seguida de exhalación lenta por la boca) es una de las técnicas más rápidas en estudios de laboratorio para reducir activación en 60–90 segundos.
          </p>
          <CodeBlock
            code={`// Suspiro fisiologico: 3 a 5 ciclos
const suspiroFisiologico = [
  "1. Inhala por la nariz hasta llenar ~80% pulmones",
  "2. Haz una segunda inhalacion corta nasal para abrir alveolos",
  "3. Exhala lento y suave por la boca durante 6-8 segundos"
];
console.log(suspiroFisiologico.join(" -> "));`}
            language="javascript"
            title="suspiro_fisiologico.js"
          />
          <CodeBlock
            code={`// Patron alternativo 4-6 suave sin apneas forzadas
const respiracionSuave = { inhalarSeg: 4, pausaSeg: 0, exhalarSeg: 6, duracionMin: 2 };
console.log("Ciclos por minuto aproximados:", Math.round(60 / (respiracionSuave.inhalarSeg + respiracionSuave.exhalarSeg)));`}
            language="javascript"
            title="patron_exhalacion_4_6.js"
            output="Ciclos por minuto aproximados: 6"
          />
          <MistakeCard
            title="Imponer aguantar el aire 7–8 segundos en pleno ataque de ahogo o claustrofobia"
            language="bash"
            wrongCode={`# Con sensacion de falta de aire: aplicar retenciones largas (4-7-8) forzadas`}
            errorText="La apnea puede disparar más sensación de asfixia y empeorar el pánico inicial."
            fixedCode={`# Priorizar exhalacion fluida sin retenciones hasta que baje la sensacion de ahogo`}
            explanation="En pánico agudo nunca fuerces contenciones de aire; exhala suave y largo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Practica ahora mismo 4 ciclos de suspiro fisiológico sentado en silencio.",
              "Observa cómo cambian tus hombros y tu mandíbula tras la cuarta exhalación."
            ]}
            solutionCode={`// Practicar en calma entrena la memoria motora para acordarte en una situacion tensa.`}
            language="javascript"
            solutionExplanation="Una herramienta practicada en paz sale automática bajo presión."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Seguridad y Fisiología"
            question="¿Qué debes priorizar primero cuando detectas taquicardia intensa, sensación de peligro o ideación de hacerte daño?"
            options={[
              "Realizar triaje de seguridad inmediata (activar emergencias o compañía segura si hay riesgo) y luego bajar la activación física antes de tomar decisiones",
              "Encerrarte a solas intentando analizar toda tu historia emocional durante dos horas",
              "Forzar retenciones largas de respiración aunque sientas mareo",
              "Tomar decisiones definitivas laborales o familiares en ese momento"
            ]}
            correctIndex={0}
            explanation="Exacto: primero descartar urgencia médica/seguridad y acompañar a alguien o buscar ayuda, luego regular el cuerpo antes de decidir."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-05" accentColor="pink" objective="Dominar respiraciones de exhalación prolongada seguras en episodios agudos." />

          {/* CAP 06 */}
          <h2 id="anclaje-sensorial" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-pink-600 shrink-0" /> 6. Anclaje sensorial 5-4-3-2-1 contra disociación y bucles de miedo
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando la cabeza está atrapada en escenarios catastróficos futuros o en sensación de extrañeza, pedirle que "piense en positivo" fracasa porque requiere corteza prefrontal intacta. El anclaje sensorial usa sentidos concretos del entorno real para traer la atención al presente físico.
          </p>
          <CodeBlock
            code={`const anclaje54321 = {
  ver: 5,      // 5 detalles visuales concretos en la habitacion
  tocar: 4,    // 4 texturas reales (tela vaquera, mesa fria, silla...)
  oir: 3,      // 3 sonidos distintos cercanos o lejanos
  oler: 2,     // 2 aromas del ambiente o ropa
  saborear: 1  // 1 trago de agua o sabor neutro en boca
};
console.log("Sentidos activados:", Object.keys(anclaje54321).length);`}
            language="javascript"
            title="protocolo_5_4_3_2_1.js"
            output="Sentidos activados: 5"
          />
          <CodeBlock
            code={`// Anclaje rapido discreto en transporte publico o reuniones
const anclajeDiscreto = [
  "Presionar los talones firme contra el suelo",
  "Notar la temperatura exacta de tus manos sobre las rodillas",
  "Contar en silencio 5 objetos de color azul o verde alrededor"
];
console.log(anclajeDiscreto[0]);`}
            language="javascript"
            title="anclaje_discreto_publico.js"
          />
          <MistakeCard
            title="Recitar mecánicamente '5-4-3-2-1' a toda velocidad sin mirar realmente nada"
            language="bash"
            wrongCode={`# "Silla mesa pared techo foco listo sigo igual"`}
            errorText="Si nombras palabras en automático sin describir textura o detalle, el foco no cambia."
            fixedCode={`# Describir mentalmente un detalle especifico: "La mesa esta fria y tiene una grieta fina a la derecha"`}
            explanation="El cerebro sale del bucle cuando procesa información sensorial concreta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Ejecuta un 5-4-3-2-1 lento describiendo colores exactos y temperaturas al tacto.",
              "Elige un objeto pequeño de bolsillo (llave, piedra lisa, moneda) como ancla táctil portátil."
            ]}
            solutionCode={`// Tocar una textura conocida aporta referencia fisica instantanea fuera de casa.`}
            language="javascript"
            solutionExplanation="Las anclas táctiles discretas funcionan sin que nadie alrededor lo note."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-06" accentColor="pink" objective="Aplicar anclaje multisensorial real para salir de bloqueos o espirales." />

          {/* CAP 07 */}
          <h2 id="protocolo-panico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-pink-600 shrink-0" /> 7. Protocolo paso a paso ante un ataque de pánico agudo
          </h2>
          <p>
            <strong>Introducción:</strong> Un ataque de pánico resulta aterrador porque simula una emergencia vital. Tener una lista corta de 4 pasos que puedas seguir en orden evita improvisar bajo saturación. (Recuerda: ante síntomas cardíacos nuevos sin evaluación médica previa, acude siempre a urgencias para descartar causas médicas).
          </p>
          <CodeBlock
            code={`const protocoloPanico4Pasos = [
  "1. DETENTE Y SIENTATE: apoya espalda y pies en lugar seguro; no salgas corriendo a lo loco",
  "2. NOMBRA: 'Esto es una subida de adrenalina; es intenso pero pasajero'",
  "3. ANCLA Y EXHALA: mira 3 objetos fijos + haz 4 suspiros fisiologicos suaves",
  "4. SURFEA LA OLA: mira un reloj 10 minutos sin escapar ni luchar contra el pulso"
];
console.log("Pasos del protocolo:", protocoloPanico4Pasos.length);`}
            language="javascript"
            title="protocolo_panico_4_pasos.js"
            output="Pasos del protocolo: 4"
          />
          <CodeBlock
            code={`// Frase tarjeta para leer en el movil durante el pico
const tarjetaPanico = "Ya he sobrevivido a esto antes. Mi cuerpo está soltando adrenalina y bajará en unos minutos.";
console.log("Longitud tarjeta (palabras):", tarjetaPanico.split(" ").length);`}
            language="javascript"
            title="tarjeta_lectura_panico.js"
          />
          <MistakeCard
            title="Huir inmediatamente de cualquier lugar normal en cuanto sube la ansiedad"
            language="bash"
            wrongCode={`# Dejar el carro de la compra lleno y salir corriendo del supermercado cada vez`}
            errorText="La huida inmediata enseña al cerebro que ese supermercado era peligroso, consolidando agorafobia."
            fixedCode={`# Apartarte a un pasillo tranquilo 5 minutos, anclarte hasta bajar de 8/10 a 5/10 y luego salir con calma`}
            explanation="Permanecer en el lugar hasta que la ola empieza a bajar rompe el condicionamiento de miedo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Copia la frase tarjeta en las notas fijadas de tu móvil bajo el título 'LEER EN PICO'.",
              "Describe en una línea qué harás si te ocurre en público (ejemplo: buscar asiento o baño, beber agua, respirar 5 min)."
            ]}
            solutionCode={`// Un guion previo reduce la incertidumbre de "que hago si pasa aqui".`}
            language="javascript"
            solutionExplanation="La previsión resta pánico anticipatorio antes de salir de casa."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-07" accentColor="pink" objective="Contener un episodio agudo de pánico sin consolidar conductas de huida." />

          {/* CAP 08 */}
          <h2 id="desescalada-ira" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Flame className="w-8 h-8 text-pink-600 shrink-0" /> 8. Desescalada física de ira y frustración antes de responder
          </h2>
          <p>
            <strong>Introducción:</strong> La ira es energía defensiva alta combinada con percepción de injusticia o amenaza. El problema rara vez es sentir rabia, sino lo que escribes, gritas o rompes durante los primeros 90 a 180 segundos de secuestro emocional.
          </p>
          <CodeBlock
            code={`// Tiempo de espera estructurado (Time-Out Adulto)
const timeOut = {
  frase: "Ahora estoy demasiado alterado para hablar bien. Volvemos a esto en 25 minutos.",
  queNoHacerEnPausa: "No repasar argumentos para ganar la pelea",
  queSiHacerEnPausa: "Caminar rapido, agua fria, bajar tension muscular"
};
console.log(timeOut.frase);`}
            language="javascript"
            title="regla_pausa_25_min.js"
          />
          <CodeBlock
            code={`// Filtro previo a enviar mensajes en caliente (WhatsApp/Correo)
function debeEnviarMensajeAhora(pulsoAlto, contieneInsultoOExtremo) {
  return !(pulsoAlto || contieneInsultoOExtremo);
}
console.log("Enviar ya:", debeEnviarMensajeAhora(true, false));`}
            language="javascript"
            title="filtro_mensajes_en_caliente.js"
            output="Enviar ya: false"
          />
          <MistakeCard
            title="Creer que golpear paredes o gritar descarga de forma saludable la ira"
            language="bash"
            wrongCode={`# Golpear cojines con furia o gritar insultos para "desahogarse"`}
            errorText="Estudios psicológicos muestran que ensayar violencia física o verbal mantiene alta la excitación y facilita repetir la agresividad."
            fixedCode={`# Bajar activacion con movimiento ritmico neutro (caminata rapida) o frio antes de expresar limites firmes`}
            explanation="Ventilar rabia agresivamente la entrena; desescalar físicamente permite poner límites claros sin herir."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Define tu frase exacta de pausa respetuosa para cortar una discusión escalada.",
              "Aplica la regla de las 12 horas en borradores de correos laborales escritos con enfado."
            ]}
            solutionCode={`// Ejemplo: "Prefiero pausar 30 min para no decir algo injusto y seguir luego con calma."`}
            language="javascript"
            solutionExplanation="Decir cuándo vuelves evita que el otro interprete la pausa como castigo de silencio."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-08" accentColor="pink" objective="Interrumpir escaladas de rabia mediante pausas pactadas y regulación motora." />

          {/* CAP 09 */}
          <h2 id="regulacion-termica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-pink-600 shrink-0" /> 9. Regulación térmica y activación del reflejo de inmersión vagal
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando la activación está tan alta que no logras concentrarte ni en contar respiraciones (nivel 9/10), la herramienta más directa de la terapia dialéctico-conductual (DBT) es cambiar la temperatura facial mediante agua fría para activar el reflejo mamífero de inmersión.
          </p>
          <CodeBlock
            code={`// Protocolo de temperatura segura (version practica en casa)
const protocoloFrio = {
  zona: "frente, sienes y alrededor de los ojos",
  duracion: "20 a 30 segundos manteniendo respiracion normal",
  precaucionMedica: "NO usar si padeces bradicardia severa, arritmias o trastornos alimentarios sin supervision medica"
};
console.log(protocoloFrio.duracion);`}
            language="javascript"
            title="reflejo_inmersion_seguro.js"
          />
          <CodeBlock
            code={`// Alternativa suave si no toleras frio directo en la cara
const alternativasSuaves = [
  "Sostener un cubo de hielo o botella muy fria en las palmas",
  "Dejar correr agua fresca sobre muñecas y antebrazos 45 segundos",
  "Beber agua fresca a sorbos lentos"
];
console.log(alternativasSuaves.length);`}
            language="javascript"
            title="alternativas_termicas_suaves.js"
            output="3"
          />
          <MistakeCard
            title="Aplicar hielo directo sobre la piel desnuda sin paño protector o sumergirse sin criterio médico"
            language="bash"
            wrongCode={`# Pegar hielo directo a la piel 5 minutos o sumergir cuerpo con problemas cardiacos previos`}
            errorText="Puede provocar quemaduras por frío en la piel o respuestas vagales adversas en personas con patología cardíaca."
            fixedCode={`# Usar paño humedo con agua fria o bolsa envuelta en toalla 20-30s en frente y mejillas`}
            explanation="El estímulo frío suave en la zona trigeminal basta para disparar la señal calmante."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Prueba mojarte frente y mejillas con agua bien fría del grifo durante 20 segundos tras una jornada intensa.",
              "Registra si notaste descenso rápido en la velocidad de tus pensamientos."
            ]}
            solutionCode={`// Sirve como freno de emergencia biologico para salir de un pico 9/10 hacia un 6/10 manejable.`}
            language="javascript"
            solutionExplanation="Una vez en 6/10, ya puedes aplicar anclaje o hablar con alguien."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-09" accentColor="pink" objective="Usar regulación térmica facial segura como freno rápido en picos extremos." />

          {/* CAP 10 */}
          <h2 id="romper-rumiacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-pink-600 shrink-0" /> 10. Cómo romper la rumiación nocturna y el catastrofismo cognitivo
          </h2>
          <p>
            <strong>Introducción:</strong> Rumiación significa dar vueltas al mismo problema sin resolver nada, normalmente con el cansancio nocturno distorsionando la proporción real de las cosas. El cerebro confunde pensar mucho con estar solucionando.
          </p>
          <CodeBlock
            code={`// Filtro binario para cortar rumiacion en 60 segundos
function clasificarPensamiento(tieneAccionHoy) {
  if (tieneAccionHoy) return "ESCRIBIR 1 paso fisico para mañana y cerrar libreta";
  return "BUCLE ESTERIL: redirigir atencion a lectura, audio neutro o levantarse 15 min";
}
console.log(clasificarPensamiento(false));`}
            language="javascript"
            title="filtro_antirumiacion.js"
            output="BUCLE ESTERIL: redirigir atencion a lectura, audio neutro o levantarse 15 min"
          />
          <CodeBlock
            code={`// Etiquetado de distancia cognitiva (defusion)
const pensamientoBruto = "Todo va a salir fatal";
const etiquetaDistancia = "Estoy notando el pensamiento de que todo va a salir fatal";
console.log(etiquetaDistancia);`}
            language="javascript"
            title="etiquetado_defusion.js"
          />
          <MistakeCard
            title="Intentar obligarte por fuerza a 'dejar la mente en blanco' a las 3 a.m."
            language="bash"
            wrongCode={`# "No pienses en la deuda, no pienses, prohibido pensar"`}
            errorText="La supresión irónica hace que la mente vigile exactamente el tema prohibido."
            fixedCode={`# Volcar el tema en papel en 2 frases ("lo veo mañana a las 10:00") y ocupar la mente en un audio tranquilo`}
            explanation="Externalizar en papel libera memoria de trabajo y quita urgencia falsa."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Deja un bloc pequeño y bolígrafo en tu mesita para volcar pendientes nocturnos sin mirar el móvil.",
              "Aplica el prefijo 'Estoy teniendo el pensamiento de...' a una preocupación recurrente de hoy."
            ]}
            solutionCode={`// Ver el pensamiento como evento mental pasajero y no como orden literal reduce la ansiedad.`}
            language="javascript"
            solutionExplanation="La distancia cognitiva evita obedecer automáticamente al miedo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Protocolos en Crisis"
            question="¿Cuál es la combinación más adecuada si te sobreviene un pico súbito de pánico en un lugar público sin riesgo médico previo?"
            options={[
              "Detenerte en un rincón tranquilo, nombrar que es descarga temporal de adrenalina, anclar 5-4-3-2-1 y exhalar lento hasta que la ola ceda",
              "Salir corriendo despavorido a casa de inmediato sin esperar ningún minuto",
              "Revisar buscadores médicos en el móvil buscando síntomas graves",
              "Forzar apneas largas de 10 segundos"
            ]}
            correctIndex={0}
            explanation="Correcto: estabilizar sin huida inmediata ni autodiagnósticos en buscadores corta la espiral del segundo miedo."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-10" accentColor="pink" objective="Desactivar bucles de rumiación con externalización escrita y defusión." />

          {/* CAP 11 */}
          <h2 id="apoyo-a-terceros" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-pink-600 shrink-0" /> 11. Primera ayuda emocional a otra persona sin invalidar ni aconsejar mal
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un amigo, familiar o compañero llora o entra en pánico, la ansiedad ajena nos empuja a intentar "arreglarlo rápido" con frases hechas que terminan haciendo sentir sola a la otra persona.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Qué NO Decir (Invalida o Presiona)</th>
                  <th className="p-3.5">Qué SÍ Decir (Valida y Acompaña)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5">"No llores, no es para tanto"</td><td className="p-3.5">"Estoy aquí contigo, tómate tu tiempo"</td></tr>
                <tr><td className="p-3.5">"Tienes que pensar positivo"</td><td className="p-3.5">"Suena durísimo lo que estás cargando"</td></tr>
                <tr><td className="p-3.5">"A mí me pasó algo peor"</td><td className="p-3.5">"¿Prefieres que solo te escuche o buscamos un vaso de agua?"</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Guion de apoyo seguro en 4 movimientos (Mirar, Escuchar, Conectar)
const guionAcompanamiento = [
  "1. Habla lento y en tono bajo; respeta espacio fisico antes de tocar",
  "2. Valida con frase breve: 'Tiene sentido que estes sobrepasado ahora'",
  "3. Ofrece eleccion simple: '¿Quieres sentarte fuera o prefieres un poco de agua?'",
  "4. Ayuda a conectar con su red o profesional si el malestar persiste"
];
console.log(guionAcompanamiento[1]);`}
            language="javascript"
            title="apoyo_terceros_om_escuchar.js"
          />
          <MistakeCard
            title="Abrazar o sujetar de golpe a alguien que está sufriendo un ataque de pánico o shock"
            language="bash"
            wrongCode={`# Agarrar fuerte por los hombros sin avisar mientras la persona hiperventila`}
            errorText="Sentirse sujetado físicamente puede disparar alarma de atrapamiento y empeorar el pánico."
            fixedCode={`# Preguntar primero en voz tranquila: "¿Te ayuda si me siento a tu lado o prefieres espacio?"`}
            explanation="Devolver micro-elecciones de control calma el sistema de amenaza."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Memoriza dos frases validadoras neutras que te suenen naturales en tu forma de hablar.",
              "Recuerda no dar soluciones prácticas mientras la otra persona siga llorando intensamente."
            ]}
            solutionCode={`// Ejemplo natural: "Aqui estoy. No hace falta que expliques nada hasta que puedas."`}
            language="javascript"
            solutionExplanation="Tu calma regulada actúa como ancla silenciosa para quien está desbordado."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-11" accentColor="pink" objective="Acompañar a personas en crisis con escucha serena, validación y micro-elecciones." />

          {/* CAP 12 */}
          <h2 id="duelo-y-noticias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-pink-600 shrink-0" /> 12. Acompañar el duelo agudo o una mala noticia inesperada
          </h2>
          <p>
            <strong>Introducción:</strong> Frente a una pérdida real —muerte, diagnóstico grave, ruptura o despido—, no existe frase mágica que quite el dolor. Intentar llenar el silencio con optimismo forzado ("todo pasa por algo") desconecta profundamente de quien sufre.
          </p>
          <CodeBlock
            code={`// Ayuda concreta vs promesa vaga en duelo agudo
const ayudaUtil = {
  vagaIneficaz: "Si necesitas algo, avisame",
  concretaReal: [
    "Te dejo comida hecha en la puerta a las 14:00, no hace falta ni abrir para charlar",
    "Me encargo de avisar al grupo o hacer ese tramite hoy por ti"
  ]
};
console.log(ayudaUtil.concretaReal[0]);`}
            language="javascript"
            title="ayuda_concreta_en_duelo.js"
          />
          <MistakeCard
            title="Decir 'sé fuerte' o buscar el lado positivo horas después de una pérdida grave"
            language="bash"
            wrongCode={`# "Seguro que pronto encuentras algo mejor / Dios sabe por que hace las cosas"`}
            errorText="Anula el derecho natural a sufrir la pérdida y hace sentir incomprendida a la persona."
            fixedCode={`# "Lo siento muchisimo. No hay nada bueno en esto y estoy aqui para acompañarte hoy"`}
            explanation="Acompañar el dolor sin maquillarlo es la forma más respetuosa de cariño."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si conoces a alguien pasando un duelo reciente, sustituye un 'avísame si necesitas algo' por una oferta concreta con hora."
            ]}
            solutionCode={`// Ejemplo: "Mañana voy al supermercado, dime tres cosas basicas que necesites y te las paso."`}
            language="javascript"
            solutionExplanation="Quitar carga logística alivia mucho más que mil palabras."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-12" accentColor="pink" objective="Brindar presencia honesta y apoyo práctico concreto durante duelos agudos." />

          {/* CAP 13 */}
          <h2 id="plan-de-crisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-pink-600 shrink-0" /> 13. Plan de crisis escrito en papel y red de contactos seguros
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando estás bien es el único momento lúcido para diseñar instrucciones para tu versión futura cuando esté saturada. Un plan de crisis en seis líneas ahorra minutos decisivos.
          </p>
          <CodeBlock
            code={`const miPlanDeCrisis = {
  1_senalesTempranas: ["insomnio 2 noches", "irritabilidad", "ganas de aislarme"],
  2_calmaFisica: ["agua fria en cara", "4 suspiros fisiologicos", "anclaje 5-4-3-2-1"],
  3_lugaresSeguros: ["parque cercano", "biblioteca", "salon iluminado"],
  4_personasDeApoyo: ["Contacto A (escucha)", "Contacto B (compania)"],
  5_ayudaProfesional: ["Medico de cabecera", "Linea crisis 24h / Emergencias"],
  6_compromiso: "No tomar decisiones importantes ni quedarme a solas si empeora"
};
console.log(Object.keys(miPlanDeCrisis).length);`}
            language="javascript"
            title="plantilla_plan_crisis.js"
            output="6"
          />
          <MistakeCard
            title="Confiar en que ya recordarás todas las técnicas cuando estés llorando desconsolado"
            language="bash"
            wrongCode={`# Memoria en calma ≠ memoria bajo secuestro emocional agudo`}
            errorText="El estrés alto reduce la memoria operativa; la mente se queda en blanco justo cuando más necesitas pasos."
            fixedCode={`# Tarjeta física en la cartera + nota anclada visible en pantalla del movil`}
            explanation="Leer instrucciones externas ya escritas exige cero esfuerzo creativo en crisis."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Rellena tus 6 apartados del plan de crisis en papel o en una nota fija hoy mismo."
            ]}
            solutionCode={`// Tener un plan no atrae crisis; exactamente igual que un extintor, aporta tranquilidad saber que existe.`}
            language="javascript"
            solutionExplanation="Cuanto más concreto sea el contacto y el lugar, más fácil es activarlo."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-13" accentColor="pink" objective="Redactar un plan de crisis práctico de 6 bloques accesible sin esfuerzo." />

          {/* CAP 14 */}
          <h2 id="descompresion-postcrisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wind className="w-8 h-8 text-pink-600 shrink-0" /> 14. Descompresión tras el pico emocional: qué hacer las siguientes 24 horas
          </h2>
          <p>
            <strong>Introducción:</strong> Después de una crisis fuerte suele quedar cansancio físico, dolor de cabeza o vergüenza innecesaria. Exigirse rendimiento normal al instante suele provocar una recaída emocional la misma tarde.
          </p>
          <CodeBlock
            code={`// Lista de recuperacion en las 24h siguientes a una crisis
const recuperacion24h = [
  "Hidratarse con agua o caldo suave y comer algo sencillo sin saltarse comidas",
  "Reducir pantallas intensas y noticias alarmantes durante medio dia",
  "Posponer conversaciones complejas para cuando el cuerpo descanse",
  "Trato amable: evitar autocastigo por haber tenido un mal episodio"
];
console.log("Cuidados basicos:", recuperacion24h.length);`}
            language="javascript"
            title="cuidados_postcrisis_24h.js"
            output="Cuidados basicos: 4"
          />
          <MistakeCard
            title="Compensar con cafeína fuerte y sobretrabajo tras pasar una noche o crisis dura"
            language="bash"
            wrongCode={`# Tres cafes en ayunas para "recuperar las horas perdidas"`}
            errorText="La cafeína alta sobre un sistema ya sensibilizado puede reabrir síntomas de taquicardia."
            fixedCode={`# Agua, desayuno nutritivo, tareas mecanicas suaves y acostarse temprano`}
            explanation="Tratar la resaca emocional como una recuperación física previene segundos picos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Prepara una regla personal de baja carga para tus mañanas posteriores a un pico emocional."
            ]}
            solutionCode={`// Ejemplo: "Priorizar tareas rutinarias simples + cero cafeina extra + descanso temprano".`}
            language="javascript"
            solutionExplanation="Cuidar la fase de bajada cierra bien el ciclo fisiológico del estrés."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Apoyo y Post-Crisis"
            question="¿Qué enfoque es el más efectivo tanto para apoyar a un familiar en duelo agudo como para cuidarte tras tu propia crisis?"
            options={[
              "Acompañar sin invalidar con promesas concretas de ayuda, usar un plan de crisis previamente escrito y cuidar descanso e hidratación las 24 horas posteriores",
              "Repetirle sin parar frases como 'no pasa nada' y exigirse doble carga de trabajo al día siguiente",
              "Sujetar físicamente con fuerza a la persona mientras llora sin pedir permiso",
              "No escribir nada para no pensar en la posibilidad de crisis"
            ]}
            correctIndex={0}
            explanation="Exacto: contención cálida y práctica sin invadir, apoyada en planificación y autocuidado posterior."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-14" accentColor="pink" objective="Aplicar cuidados de descompresión 24h para evitar recaídas rápidas." />

          {/* CAP 15 */}
          <h2 id="prevencion-terapia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-pink-600 shrink-0" /> 15. Cuidado preventivo y criterios claros para acudir a psicoterapia
          </h2>
          <p>
            <strong>Introducción:</strong> Los primeros auxilios apagan incendios puntuales; la prevención y la psicoterapia basada en evidencia revisan el cableado para que no salten chispas cada semana.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Señal de Alerta Sostenida</th>
                  <th className="p-3.5">Criterio Recomendado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5">Picos de pánico o llanto repetidos más de 2 semanas</td><td className="p-3.5">Pedir valoración psicológica o médica de atención primaria</td></tr>
                <tr><td className="p-3.5">Evitación progresiva de salir, conducir o trabajar</td><td className="p-3.5">Terapia cognitivo-conductual / de exposición gradual</td></tr>
                <tr><td className="p-3.5">Insomnio severo, abuso de alcohol o ideas oscuras</td><td className="p-3.5">Evaluación clínica prioritaria presencial</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Criterios de derivacion clinica oportuna
function recomendarEvaluacionProfesional(semanasMalestar, afectaTrabajoOSueno, picosFrecuentes) {
  return semanasMalestar >= 2 || afectaTrabajoOSueno || picosFrecuentes;
}
console.log("Consultar especialista:", recomendarEvaluacionProfesional(3, true, false));`}
            language="javascript"
            title="cuando_buscar_psicoterapia.js"
            output="Consultar especialista: true"
          />
          <MistakeCard
            title="Aguantar meses enteros 'a ver si se pasa solo' mientras se encoge tu vida"
            language="bash"
            wrongCode={`# Dejar de quedar con amigos, no coger transporte, dormir 4 horas durante 6 meses por aguantar`}
            errorText="Cuanto más se cronifica la evitación, más tiempo cuesta luego recuperar confianza."
            fixedCode={`# Consultar pronto con psicologo colegiado o medico de cabecera para atajar el patron`}
            explanation="Pedir ayuda profesional temprana es la decisión más eficiente y compasiva."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Revisa tus últimas 4 semanas: ¿tus episodios están bajando gracias a estos hábitos o limitan cada vez más tu rutina? Decide si corresponde agendar una primera consulta."
            ]}
            solutionCode={`// Si hay deterioro mantenido ≥ 2 semanas, agendar orientacion clinica profesional.`}
            language="javascript"
            solutionExplanation="Saber usar un botiquín incluye saber exactamente cuándo ir a consulta."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Derivación y Cuidado Continuo"
            question="¿Cuándo conviene pasar de usar únicamente técnicas puntuales de primeros auxilios a pedir consulta con un profesional de salud mental?"
            options={[
              "Cuando el malestar intenso dura ≥ 2 semanas, empeora el sueño o te hace evitar actividades cotidianas de trabajo o relación",
              "Únicamente cuando llevas varios años sin poder salir de casa",
              "Nunca, si ya memorizaste la respiración 4-6",
              "Solo cuando otra persona te obligue bajo amenaza"
            ]}
            correctIndex={0}
            explanation="Correcto: la intervención clínica temprana ante síntomas persistentes o incapacitantes acorta enormemente el sufrimiento."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-15" accentColor="pink" objective="Identificar con claridad los criterios para iniciar apoyo psicoterapéutico profesional." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-pink-600 shrink-0" /> 6 Herramientas y Plantillas de Contención Emocional
          </h2>
          <p className="text-slate-600 mb-8">
            Utilidades en JavaScript y JSON para diseñar tarjetas de crisis, filtros anti-mensajes en caliente y chequeos rápidos de estado nervioso.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Selector automático de técnica según nivel de activación (1–10)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function tecnicaPorIntensidad(nivel1a10, esBloqueo = false) {
  if (esBloqueo) return "Pies firmes al suelo + caminar lento + nombrar 5 objetos en voz baja";
  if (nivel1a10 >= 8) return "Freno fisico: agua fria en rostro 25s + exhalacion larga sin retener";
  if (nivel1a10 >= 5) return "Anclaje 5-4-3-2-1 + 4 suspiros fisiologicos";
  return "Dialogo o resolucion tranquila";
}
console.log(tecnicaPorIntensidad(9, false));`}
              language="javascript"
              title="proyecto_1_selector_activacion.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Tarjeta JSON imprimible de Plan Personal de Seguridad</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "avisoPersonal": "Dormir mal 2 dias seguidos + opresion en pecho",
  "pasoInmediato": "Sentarme + agua fria + no tomar decisiones hoy",
  "personaSegura1": "Nombre + telefono guardado en favoritos",
  "urgenciasYLineas24h": "Emergencias locales (112/911) o linea de crisis (024/988)"
}`}
              language="json"
              title="proyecto_2_tarjeta_seguridad.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Simulador de filtro de espera ante ira (regla de pausa segura)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function analizarBorrador(minutosDesdeConflicto, nivelIra1a10) {
  if (nivelIra1a10 >= 6 || minutosDesdeConflicto < 25) {
    return { accion: "GUARDAR EN BORRADORES", esperaExtraMin: Math.max(25 - minutosDesdeConflicto, 20) };
  }
  return { accion: "LISTO PARA REVISAR Y ENVIAR CON CALMA", esperaExtraMin: 0 };
}
console.log(analizarBorrador(5, 8));`}
              language="javascript"
              title="proyecto_3_filtro_ira_mensajes.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Checklist JSON de validación para acompañar a terceros</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "antesDeHablar": "Bajar volumen de voz y pedir permiso antes de acercarse",
  "frasesValidadoras": ["Estoy aqui contigo", "Es comprensible que estes asustado", "Vamos minuto a minuto"],
  "microElecciones": ["¿Prefieres silla o suelo?", "¿Te traigo agua fresca?", "¿Silencio o charlar?"]
}`}
              language="json"
              title="proyecto_4_checklist_apoyo.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Clasificador nocturno de preocupación vs bucle rumiativo</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function procesarPreocupacionNocturna(esResolvibleAhoraMismo, horaActual) {
  if (horaActual >= 22 || !esResolvibleAhoraMismo) {
    return "Anotar en papel para mañana a las 10:00 y volver a respiracion/audio suave";
  }
  return "Ejecutar accion de 5 minutos y cerrar tema";
}
console.log(procesarPreocupacionNocturna(false, 23));`}
              language="javascript"
              title="proyecto_5_bucle_nocturno.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Evaluador semanal de frecuencia para orientar consulta clínica</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function evaluarNecesidadClinica(episodiosUltimos14Dias, interfiereSuenoOTrabajo, riesgoSeguridad) {
  if (riesgoSeguridad) return "Atencion urgente hoy mismo";
  if (episodiosUltimos14Dias >= 4 || interfiereSuenoOTrabajo) return "Solicitar cita profesional de salud mental";
  return "Continuar seguimiento con habitos protectores y red de apoyo";
}
console.log(evaluarNecesidadClinica(5, true, false));`}
              language="javascript"
              title="proyecto_6_evaluador_clinico.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-pink-600 shrink-0" /> Glosario de Primeros Auxilios Emocionales (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-pink-600 shrink-0" /> Preguntas Frecuentes sobre Crisis y Regulación Emocional
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-pink-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes oficiales de ayuda y salud mental</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.who.int/es/publications/i/item/9789241548205" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OMS — Primera ayuda psicológica: Guía para trabajadores de campo <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.sanidad.gob.es/linea024/home.htm" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Ministerio de Sanidad (España) — Línea 024 de atención a la conducta suicida <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.apa.org/topics/anxiety/panic-disorder" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">American Psychological Association (APA) — Respuestas al pánico y ansiedad <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Completa tu base emocional y atención diaria:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/bienestar-mental" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-pink-600 hover:bg-pink-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Bienestar Mental
                </Link>
                <Link href="/guias/mindfulness-practico" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-pink-700 bg-pink-100 hover:bg-pink-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Mindfulness Práctico
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-04-19" dateReviewed="2026-12-06" />
        <RelatedGuides currentSlug="primeros-auxilios-emocionales" category="bienestar" />
      </main>
    </div>
  );
}
