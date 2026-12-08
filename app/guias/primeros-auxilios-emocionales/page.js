import Link from 'next/link';
import Image from 'next/image';
import {
  Heart, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Activity, Wind, PhoneCall, Flame
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ProtocolCard from '@/components/guias/ProtocolCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
    "dateModified": "2026-12-07",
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
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Regulación • 6 Plantillas</span>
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
              <div className="font-black text-white text-base">Temporizadores + Plan</div>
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
            <a href="#proyectos" className="text-pink-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Guiones y Plantillas</a>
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
            <strong>Introducción:</strong> Igual que un botiquín contiene gasas para frenar un sangrado mientras llega atención médica, los primeros auxilios emocionales reúnen protocolos simples de cinco a quince minutos para impedir que un pico agudo de angustia, rabia o bloqueo derive en decisiones impulsivas o dañinas.
          </p>
          <p>
            No buscan resolver un trauma antiguo, arreglar toda tu vida en una tarde ni forzarte a sonreír cuando lo estás pasando mal. Su propósito es mucho más concreto y humano: recuperar el mínimo de estabilidad fisiológica necesario para mantenerte a salvo, beber un poco de agua, bajar el pulso y decidir cuál es el siguiente paso seguro.
          </p>
          <p>
            Comprender este límite desde el principio alivia una presión enorme. Durante una crisis aguda no tienes que encontrar la explicación definitiva de lo que te ocurre ni resolver un conflicto complejo; tu única tarea durante esos minutos es atravesar la tormenta con seguridad y dejar el análisis profundo para cuando vuelva la calma.
          </p>
          <ProtocolCard
            title="Secuencia base de estabilización en tres tiempos"
            subtitle="El orden que protege cuando la saturación impide pensar con claridad"
            duration="5–15 min"
            intensity="Contención inicial"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "1. Seguridad física inmediata",
                detail: "Sitúate en un lugar tranquilo, iluminado y seguro; descarta urgencias médicas o riesgo de daño y evita conducir o tomar decisiones bruscas.",
                cue: "Si hay peligro o ideación autolesiva, pide ayuda urgente de inmediato."
              },
              {
                label: "2. Bajar la activación corporal",
                detail: "Interviene primero en el cuerpo mediante exhalación larga, agua fresca o anclaje sensorial antes de intentar razonar el problema.",
                cue: "Primero regula el cuerpo; después ordena las ideas."
              },
              {
                label: "3. Elegir un solo paso pequeño y concreto",
                detail: "Cuando la intensidad baje al menos dos puntos, decide una única acción sencilla: beber agua, llamar a alguien cercano o descansar.",
                cue: "Las decisiones laborales o afectivas importantes se aplazan hasta recuperar estabilidad."
              }
            ]}
            note="Los primeros auxilios emocionales contienen la urgencia del momento y complementan —nunca sustituyen— el seguimiento clínico profesional."
          />
          <MythVsEvidenceCard
            title="Regular el cuerpo primero frente a analizar en pleno pico"
            mythLabel="Error frecuente en crisis"
            myth="Con el corazón a 145 pulsaciones por minuto, ponerte a preguntarte: «¿Por qué me pasa esto? Seguro tiene que ver con lo que viví hace cinco años…»."
            consequence="Intentar hacer análisis complejos con la amígdala disparada aumenta la confusión, la sensación de descontrol y la duración del malestar."
            evidenceLabel="Criterio de estabilización basado en evidencia"
            evidence="Priorizar seguridad física, bajar el pulso y esperar a que la ola descienda; reservar la reflexión profunda o la conversación terapéutica para el día siguiente."
            explanation="Bajo amenaza aguda disminuye temporalmente el acceso a la corteza prefrontal encargada del razonamiento reflexivo; calmar el cuerpo devuelve esa lucidez."
            source="OMS — Primera Ayuda Psicológica (PAP) y protocolos de regulación en crisis (DBT)"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Anota en una línea qué situación suele disparar tus picos emocionales recientes.",
              "Escribe el nombre de una técnica breve (respirar, agua fría, caminar) que aplicarás antes de tomar cualquier decisión importante."
            ]}
            solutionText="Ejemplo personal: «Disparador habitual → discusiones nocturnas o mensajes laborales tensos. Regla de contención → pausa física de 20 minutos bebiendo agua y caminando antes de responder o decidir nada»."
            solutionExplanation="Separar el pico de activación del momento de decidir reduce drásticamente el arrepentimiento posterior."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-01" accentColor="pink" objective="Comprender el alcance de contención inmediata sin reemplazar ayuda clínica." />

          {/* CAP 02 */}
          <h2 id="ventana-tolerancia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-pink-600 shrink-0" /> 2. La ventana de tolerancia: hiperactivación, calma e hipoactivación
          </h2>
          <p>
            <strong>Introducción:</strong> El concepto de <strong>ventana de tolerancia</strong>, formulado por el psiquiatra Dan Siegel, explica que tu sistema nervioso oscila entre tres franjas. Dentro de tu ventana óptima puedes sentir tristeza, nervios o enfado sin perder el timón. Por encima entras en hiperactivación (pánico, agitación, ira); por debajo caes en hipoactivación (bloqueo, pesadez extrema, desconexión).
          </p>
          <p>
            Uno de los errores más frecuentes es aplicar exactamente la misma técnica en ambos extremos. Si te encuentras hiperactivado con taquicardia y urgencia, necesitas señales que desaceleren el sistema: exhalar más despacio, reducir estímulos o aplicar frío suave en el rostro. En cambio, si estás bloqueado, inmóvil y con la mente en blanco, tumbarte a respirar muy lento puede adormecerte todavía más; ahí ayuda una activación suave como poner los pies firmes en el suelo, levantarte, caminar despacio y mojarte las manos con agua fresca.
          </p>
          <p>
            Aprender a leer tus avisos corporales tempranos —antes de llegar al límite— te da un margen valiosísimo. Un autochequeo rápido de diez segundos («¿mi pulso va disparado?, ¿siento niebla o parálisis?, ¿puedo responder con serenidad ahora?») te dice exactamente qué dirección necesita tu cuerpo para volver a su franja segura.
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
                <tr><td className="p-3.5 font-bold">Hiperactivación</td><td className="p-3.5">Taquicardia, mandíbula apretada, urgencia, temblor</td><td className="p-3.5">Exhalación larga, frío facial suave, bajar luz y ruido</td></tr>
                <tr><td className="p-3.5 font-bold">Ventana Óptima</td><td className="p-3.5">Respiración estable, pensamiento claro, flexibilidad</td><td className="p-3.5">Conversar, resolver problemas, tomar decisiones</td></tr>
                <tr><td className="p-3.5 font-bold">Hipoactivación</td><td className="p-3.5">Parálisis, mente en blanco, entumecimiento, pesadez</td><td className="p-3.5">Pies firmes al suelo, caminar suave, estímulo táctil y visual</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Cómo elegir la herramienta adecuada según tu estado nervioso"
            subtitle="Guía rápida de tres pasos para regresar a tu ventana de tolerancia"
            duration="2–5 min"
            intensity="Autochequeo"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "Identifica si estás por arriba (hiper) o por abajo (hipo)",
                detail: "Observa si predomina agitación, calor y urgencia, o si predomina congelamiento, niebla mental y dificultad para moverte.",
                cue: "No juzgues el estado; simplemente ubícalo en el mapa."
              },
              {
                label: "Si hay hiperactivación → desacelera el cuerpo",
                detail: "Alarga la exhalación sin retener aire, aplica agua fría en frente y pómulos durante 20–30 segundos y reduce estímulos visuales.",
                cue: "Señal de avance: los hombros bajan y el habla se vuelve más pausada."
              },
              {
                label: "Si hay hipoactivación → reactiva suavemente los sentidos",
                detail: "Presiona talones contra el suelo, ponte de pie, camina despacio por la habitación, bebe agua fresca y nombra cinco objetos visibles.",
                cue: "El movimiento amable y los sentidos externos sacan del bloqueo sin sobresaltar."
              }
            ]}
            note="Solo cuando llevas 20 a 30 minutos dentro de tu ventana óptima conviene retomar conversaciones o decisiones relevantes."
          />
          <MythVsEvidenceCard
            title="Aplazar decisiones fuera de tu ventana frente a decidir en extremo"
            mythLabel="Impulso de crisis"
            myth="Con un ataque de angustia o en pleno bloqueo mental, convencerte de que «tengo que renunciar hoy mismo o enviar este mensaje definitivo ahora»."
            consequence="Decidir desde estados extremos de alarma o desconexión suele amplificar conflictos laborales y personales difíciles de reparar."
            evidenceLabel="Regla protectora basada en evidencia"
            evidence="Aplazar cualquier decisión importante hasta haber recuperado al menos 20 a 30 minutos de estabilidad fisiológica dentro de la ventana de tolerancia."
            explanation="Al normalizarse los niveles de adrenalina y cortisol, la percepción de catástrofe y urgencia cambia de manera notable y aparecen opciones que antes resultaban invisibles."
            source="Daniel J. Siegel, The Developing Mind — Modelo clínico de la Ventana de Tolerancia"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Identifica dos señales físicas tempranas de hiperactivación en tu cuerpo (por ejemplo: calor en el cuello, voz rápida o pecho apretado).",
              "Identifica una señal temprana de hipoactivación (por ejemplo: mirar fijo la pantalla sin poder empezar ni moverte)."
            ]}
            solutionText="Ejemplo de mapa personal: «Hiperactivación temprana → aprieto dientes y hablo atropelladamente (respuesta: agua fresca y 4 exhalaciones largas). Hipoactivación → me quedo mirando el vacío sin responder (respuesta: levantarme, caminar 2 minutos y lavarme las manos)»."
            solutionExplanation="Detectar el primer aviso corporal antes del pico acorta a la mitad la duración y el desgaste del episodio."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-02" accentColor="pink" objective="Distinguir hiperactivación de hipoactivación para aplicar la respuesta adecuada." />

          {/* CAP 03 */}
          <h2 id="triaje-seguridad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <PhoneCall className="w-8 h-8 text-pink-600 shrink-0" /> 3. Triaje de seguridad en 60 segundos: cuándo activar ayuda urgente
          </h2>
          <p>
            <strong>Introducción:</strong> El primer paso de cualquier protocolo serio es descartar peligro inmediato. No toda angustia se sostiene a solas en casa; existen señales de alerta claras donde activar ayuda profesional o compañía segura es la única medida inteligente y protectora.
          </p>
          <p>
            Si aparecen pensamientos de suicidio o autolesión, impulso de hacer daño a terceros, dolor torácico intenso o nuevo, dificultad respiratoria grave, desorientación severa o incapacidad para cuidarte, no intentes gestionarlo en solitario. Contacta de inmediato con el teléfono de emergencias de tu país (<strong>112</strong> en Europa, <strong>911</strong> en América, línea <strong>024</strong> de atención a la conducta suicida en España, <strong>988</strong> en Estados Unidos o tu servicio local de crisis 24 horas) o acude acompañado a urgencias.
          </p>
          <p>
            Cuando descartas una urgencia médica vital pero sigues sintiéndote frágil o inseguro a solas, activa medidas inmediatas de entorno protegido: pasa a una estancia iluminada, aparta temporalmente objetos o medicación que pudieran suponer riesgo y llama a una persona de confianza con una frase honesta y directa como «no necesito consejos, solo no quiero estar solo ahora».
          </p>
          <ProtocolCard
            title="Triaje de seguridad en 60 segundos"
            subtitle="Cómo distinguir cuándo activar urgencias y cómo proteger el entorno inmediato"
            duration="1 min"
            intensity="Prioridad máxima"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "1. Verifica banderas rojas de urgencia vital",
                detail: "Ideas o intención de autolesión o suicidio, dolor de pecho nuevo o irradiado, desmayo, pérdida de contacto con la realidad o incapacidad total para cuidarte.",
                cue: "Si cualquiera está presente → llama ya a emergencias (112 / 911 / 024 / 988) o acude acompañado al hospital."
              },
              {
                label: "2. Asegura el espacio físico si decides quedarte en casa",
                detail: "Siéntate en un cuarto bien iluminado y ventilado, bebe agua y retira del alcance inmediato cualquier objeto o fármaco peligroso.",
                cue: "Reducir la accesibilidad en minutos críticos salva vidas."
              },
              {
                label: "3. Rompe el aislamiento con una llamada corta",
                detail: "Contacta a un familiar, amigo o línea de escucha 24 h usando una frase simple: «Estoy pasando un momento muy duro y necesito compañía unos minutos».",
                cue: "Pedir compañía antes de desbordarte es prevención básica."
              }
            ]}
            note="En caso de duda médica ante un dolor torácico o mareo intenso sin diagnóstico previo, prioriza siempre valoración sanitaria presencial."
          />
          <MythVsEvidenceCard
            title="Pedir ayuda a tiempo frente a encerrarte en silencio"
            mythLabel="Barrera que aumenta el riesgo"
            myth="«No quiero molestar a nadie con mis problemas; me encierro solo en el cuarto a esperar que se me pasen estas ideas de hacerme daño»."
            consequence="El aislamiento prolongado estrecha la visión del túnel emocional y eleva el riesgo de decisiones impulsivas cuando el dolor es muy intenso."
            evidenceLabel="Prevención respaldada en salud pública"
            evidence="Hablar hoy mismo con una persona cercana, médico de atención primaria o línea pública gratuita 24 horas de crisis emocional."
            explanation="La evidencia en prevención de crisis muestra que compartir el malestar y reducir el aislamiento en la ventana crítica disminuye drásticamente el riesgo agudo."
            source="OMS — Prevención del suicidio y Ministerio de Sanidad (Línea 024)"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Guarda ahora mismo en los favoritos de tu teléfono el número local de emergencias (112 / 911) y el teléfono público gratuito de crisis emocional de tu país (por ejemplo 024 en España o 988 en EE. UU.).",
              "Añade a dos personas de confianza a las que puedas llamar si necesitas compañía inmediata."
            ]}
            solutionText="Lista mínima en favoritos del teléfono:\n1. Emergencias generales (112 / 911)\n2. Línea pública de crisis 24 h (024 España / 988 EE. UU. / línea local)\n3. Persona de apoyo A (escucha tranquila)\n4. Persona de apoyo B (acompañamiento presencial)"
            solutionExplanation="Tener los teléfonos guardados en calma evita tener que buscarlos cuando la mente está saturada o bloqueada."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-03" accentColor="pink" objective="Separar crisis auto-regulables de emergencias que exigen intervención profesional urgente." />

          {/* CAP 04 */}
          <h2 id="fisiologia-crisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-pink-600 shrink-0" /> 4. Fisiología de la crisis aguda: por qué tu cuerpo reacciona así
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando tu cerebro detecta una amenaza —ya sea un peligro físico real o una sobrecarga emocional—, libera adrenalina en cuestión de segundos. El corazón late más fuerte para llevar oxígeno a piernas y brazos, se acelera la respiración y se detiene momentáneamente la digestión. Tu cuerpo no se está rompiendo: está ejecutando un programa biológico de protección.
          </p>
          <p>
            Comprender que el hormigueo en manos, la boca seca, el nudo en el estómago, el frío en los dedos o la visión en túnel son efectos temporales de la adrenalina y de la respiración rápida desactiva el llamado <strong>segundo miedo</strong> («me estoy volviendo loco», «voy a perder el control»). Casi siempre es ese segundo miedo —y no la descarga inicial— el que prolonga la crisis durante media hora.
          </p>
          <p>
            Además, ninguna descarga adrenérgica puede mantenerse en su pico indefinidamente. Cuando no le añades combustible catastrófico ni peleas contra cada latido, la subida suele durar entre uno y tres minutos, alcanza su cresta hacia los ocho o diez minutos y luego comienza a descender de forma fisiológica y natural.
          </p>
          <ProtocolCard
            title="Cómo desactivar el segundo miedo durante la curva de adrenalina"
            subtitle="Entender lo que hace tu organismo quita combustible a la alarma"
            duration="5–10 min"
            intensity="Psicoeducación aplicada"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "Reconoce el primer disparo físico sin asustarte de él",
                detail: "Taquicardia, calor súbito, mareo leve o temblor en las piernas son la señal de que el sistema simpático soltó adrenalina.",
                cue: "Incómodo no equivale a peligroso."
              },
              {
                label: "Detecta y frena el segundo miedo (la interpretación catastrófica)",
                detail: "Cuando la mente grite «me va a pasar algo horrible», sustitúyelo por una frase descriptiva neutra: «Es una ola de adrenalina temporal».",
                cue: "Etiquetar la biología corta la realimentación del pánico."
              },
              {
                label: "Deja pasar la curva sin luchar contra tu propio pulso",
                detail: "El organismo reabsorbe la adrenalina por sí mismo en pocos minutos cuando dejas de añadirle órdenes agresivas o búsquedas de síntomas en internet.",
                cue: "Acompaña la bajada sentado, bebiendo agua y exhalando suave."
              }
            ]}
            note="Recordatorio médico: si es la primera vez que sufres dolor en el pecho o síntomas físicos nuevos, acude a valoración médica para descartar causas orgánicas."
          />
          <MythVsEvidenceCard
            title="Acompañar la ola fisiológica frente a luchar contra el latido"
            mythLabel="Reacción que prolonga la crisis"
            myth="«Baja ya corazón, deja de temblar ahora mismo, qué vergüenza si alguien me ve así»."
            consequence="Pelear con rabia o vergüenza contra tus síntomas activa todavía más alerta cerebral y dispara nuevas oleadas de adrenalina."
            evidenceLabel="Respuesta reguladora basada en evidencia"
            evidence="Usar una frase neutra y compasiva: «Es adrenalina circulando; se siente muy intenso, pero mi cuerpo sabe bajarla en unos minutos»."
            explanation="En terapia cognitivo-conductual para el pánico, reducir el miedo a las propias sensaciones físicas (sensibilidad a la ansiedad) es uno de los mecanismos clave de recuperación."
            source="American Psychological Association (APA) y David Barlow — Tratamiento cognitivo-conductual del pánico"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Escribe tres sensaciones físicas que sueles malinterpretar cuando te asustas (por ejemplo: manos frías, presión en el estómago o mareo leve).",
              "Redacta al lado la explicación fisiológica neutra para leerla con calma si reaparece."
            ]}
            solutionText="Ejemplos útiles:\n• «Manos frías u hormigueo» → redistribución temporal de sangre y respiración rápida, no peligro grave.\n• «Corazón acelerado» → descarga breve de adrenalina que bajará en minutos si no peleo con ella.\n• «Nudo en el estómago» → pausa transitoria de la digestión durante la respuesta de alerta."
            solutionExplanation="Desdramatizar los síntomas corporales en frío te da palabras claras para no asustarte cuando aparezcan."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-04" accentColor="pink" objective="Comprender la biología de la alarma aguda para no amplificarla con miedo secundario." />

          {/* CAP 05 */}
          <h2 id="respiracion-regulacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wind className="w-8 h-8 text-pink-600 shrink-0" /> 5. Respiración de regulación rápida: suspiro fisiológico y exhalación larga
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando tu exhalación dura ligeramente más que tu inhalación, envías una señal mecánica directa a través del nervio vago para desacelerar gradualmente la frecuencia cardíaca. El <strong>suspiro fisiológico</strong> —dos inhalaciones nasales seguidas (una cómoda y un segundo toque corto para abrir los alvéolos) seguidas de una exhalación bucal larga y suave— ha mostrado en ensayos controlados una reducción rápida de la activación en apenas sesenta a noventa segundos.
          </p>
          <p>
            Si en algún momento el suspiro doble te resulta extraño, puedes usar el ritmo suave <strong>4–6 sin retenciones</strong>: inhalas tranquilo por la nariz contando hasta cuatro y exhalas despacio por nariz o boca contando hasta seis, a un ritmo cercano a seis ciclos por minuto. Sin forzar el pecho ni inflar en exceso los pulmones.
          </p>
          <p>
            Un matiz fundamental de seguridad: si estás sintiendo ahogo o mareo por hiperventilación, jamás impongas retenciones largas de aire ni te obligues a llenar los pulmones a tope. Prioriza soltar el aire despacio y practica esta guía interactiva primero en un momento tranquilo para que tu cuerpo recuerde el gesto bajo presión.
          </p>
          <RoutineTimerCard
            title="Respiración de calma: suspiro fisiológico y ritmo 4–6"
            subtitle="Práctica interactiva de 90 segundos sin retenciones forzadas para bajar pulsaciones"
            accentColor="pink"
            items={[
              {
                name: "1. Postura segura y hombros abajo",
                durationSeconds: 15,
                cue: "Apoya la espalda y las plantas de los pies; afloja la mandíbula antes de empezar."
              },
              {
                name: "2. Tres ciclos de suspiro fisiológico",
                durationSeconds: 30,
                cue: "Inhala por la nariz hasta ~80 %, añade una segunda inhalación corta nasal y exhala largo por la boca (6–8 s)."
              },
              {
                name: "3. Tres ciclos de ritmo suave 4–6",
                durationSeconds: 30,
                cue: "Inhala natural en 4 tiempos, sin retener el aire, y exhala despacio y fluido en 6 tiempos."
              },
              {
                name: "4. Pausa de comprobación corporal",
                durationSeconds: 15,
                cue: "Deja que tu respiración vuelva a su ritmo espontáneo y nota si bajó un poco la tensión en pecho y cuello."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Exhalación fluida sin pausas frente a retenciones forzadas en pánico"
            mythLabel="Técnica mal aplicada en crisis aguda"
            myth="Con sensación intensa de falta de aire o claustrofobia, obligarte a aguantar la respiración siete u ocho segundos seguidos (como en un 4-7-8 rígido)."
            consequence="La apnea forzada eleva el dióxido de carbono percibido con alarma, dispara sensación de asfixia y suele empeorar el pánico inicial."
            evidenceLabel="Regulación respiratoria segura"
            evidence="Priorizar exhalaciones largas, suaves y continuas sin retener el aire (suspiro fisiológico o ritmo 4–6 cómodo), o empezar por anclaje táctil si respirar incomoda."
            explanation="Estudios de Stanford sobre respiración controlada demuestran que el suspiro cíclico con énfasis en la exhalación reduce más rápido la activación fisiológica y mejora el estado afectivo."
            source="Balban et al. (2023), Cell Reports Medicine — Brief structured respiration practices enhance mood and reduce physiological arousal"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Practica ahora mismo los 90 segundos del temporizador de suspiro fisiológico y ritmo 4–6 estando tranquilo.",
              "Observa cómo cambian tus hombros, tu abdomen y tu mandíbula tras la última exhalación."
            ]}
            solutionText="Practicar esta respiración durante dos minutos en calma tres días seguidos crea memoria motora: así tu cuerpo sabrá ejecutarla sin pensar cuando llegue una conversación tensa o un susto."
            solutionExplanation="Una herramienta practicada en paz sale con mucha mayor naturalidad bajo presión que una técnica que intentas leer por primera vez en plena crisis."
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
            <strong>Introducción:</strong> Cuando tu cabeza queda atrapada en escenarios catastróficos futuros o en una sensación de extrañeza y desconexión (disociación leve), pedirte «piensa en positivo» fracasa porque exige razonamiento en calma. El <strong>anclaje sensorial (grounding)</strong> utiliza tus cinco sentidos sobre el entorno físico real para devolverte al presente concreto.
          </p>
          <p>
            La clave para que el método <strong>5-4-3-2-1</strong> funcione no es correr ni recitar una lista de memoria, sino describir mentalmente cualidades reales: un matiz exacto de color, la temperatura fría de una mesa, la costura áspera de tu pantalón o el murmullo lejano de la calle. Ese procesamiento sensorial concreto redirige recursos cerebrales fuera de la espiral de miedo.
          </p>
          <p>
            Si te encuentras en el metro, en una sala de espera o en medio de una reunión y necesitas discreción total, puedes aplicar una versión silenciosa de tres gestos: presiona los talones firmes contra el suelo, nota la temperatura exacta de tus palmas sobre las rodillas y localiza sin girar apenas la cabeza cinco objetos de color azul o verde a tu alrededor. Usa el temporizador guiado inferior para practicar el recorrido completo sin prisa.
          </p>
          <RoutineTimerCard
            title="Anclaje sensorial guiado 5-4-3-2-1 (2 min 30 s)"
            subtitle="Recorrido pausado por los cinco sentidos para salir de bucles de miedo o sensación de irrealidad"
            accentColor="pink"
            items={[
              {
                name: "5 cosas que puedes VER",
                durationSeconds: 35,
                cue: "Nombra cinco detalles concretos a tu alrededor fijándote en formas, sombras o tonos exactos de color."
              },
              {
                name: "4 texturas que puedes TOCAR",
                durationSeconds: 35,
                cue: "Siente el tejido de tu ropa, el respaldo de la silla, tus pies en el calzado o una superficie lisa cercana."
              },
              {
                name: "3 sonidos que puedes OÍR",
                durationSeconds: 30,
                cue: "Distingue tres capas de sonido reales: un zumbido cercano, voces a distancia o el viento exterior."
              },
              {
                name: "2 aromas que puedes OLER",
                durationSeconds: 25,
                cue: "Percibe dos olores neutros o agradables: el aire de la habitación, café, jabón en tus manos o tu ropa."
              },
              {
                name: "1 sabor o sorbo de agua",
                durationSeconds: 25,
                cue: "Bebe un pequeño sorbo de agua fresca o nota con calma la sensación neutra dentro de la boca."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Descripción sensorial pausada frente a recitar 5-4-3-2-1 a toda prisa"
            mythLabel="Aplicación mecánica"
            myth="«Silla-mesa-pared-techo-foco, listo, ya lo hice en cinco segundos y sigo igual de agobiado»."
            consequence="Decir palabras en automático sin registrar texturas ni detalles reales no desvía la atención de la amenaza imaginada."
            evidenceLabel="Anclaje sensorial efectivo"
            evidence="Detenerte unos segundos en cada objeto describiendo un rasgo específico: «La mesa está fría, es de madera clara y tiene una veta oscura en la esquina»."
            explanation="El cerebro sale del bucle de amenaza cuando debe procesar información perceptiva nueva y concreta del entorno presente."
            source="Protocolos de estabilización y grounding en trauma y ansiedad aguda (Najavits, Seeking Safety)"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Ejecuta un recorrido 5-4-3-2-1 lento con el temporizador de arriba describiendo colores y temperaturas reales.",
              "Elige un objeto pequeño de bolsillo (una llave, una piedra lisa o una pulsera) como ancla táctil discreta fuera de casa."
            ]}
            solutionText="Llevar un objeto con textura reconocible en el bolsillo te permite tocarlo en transporte público o reuniones y recuperar referencia física inmediata sin que nadie alrededor lo note."
            solutionExplanation="Las anclas táctiles portátiles funcionan en segundos y te dan confianza para moverte fuera de casa."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-06" accentColor="pink" objective="Aplicar anclaje multisensorial real para salir de bloqueos o espirales." />

          {/* CAP 07 */}
          <h2 id="protocolo-panico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-pink-600 shrink-0" /> 7. Protocolo paso a paso ante un ataque de pánico agudo
          </h2>
          <p>
            <strong>Introducción:</strong> Un ataque de pánico resulta aterrador porque simula una emergencia vital en cuestión de segundos. Disponer de una secuencia corta de cuatro pasos que puedas seguir en orden evita improvisar cuando sientes que te falta el aire o que las piernas tiemblan. Ante síntomas cardíacos nuevos sin evaluación médica previa, acude siempre a urgencias para descartar causas orgánicas.
          </p>
          <p>
            Lo más difícil durante un episodio de pánico es resistir el impulso de salir corriendo del lugar donde te encuentras. Cuando escapas de inmediato de un supermercado, de un tren o de una cena en el pico máximo de miedo, el alivio momentáneo que sientes al llegar a casa enseña a tu cerebro una lección equivocada: «me salvé porque huí; aquel lugar era peligroso». Con el tiempo, esa huida automática puede encoger tu vida y alimentar la agorafobia.
          </p>
          <p>
            La alternativa segura y compasiva consiste en apartarte unos metros a un rincón más tranquilo, apoyar la espalda o sentarte, leer una tarjeta breve de calma y permanecer allí unos minutos hasta comprobar con tu propia experiencia que la ola empieza a bajar de un ocho a un cinco sobre diez. Solo entonces decides con serenidad si continúas o regresas a casa.
          </p>
          <ProtocolCard
            title="Protocolo de 4 pasos ante un ataque de pánico agudo"
            subtitle="Orden claro y seguro para atravesar la ola sin añadir miedo ni consolidar huida"
            duration="8–12 min"
            intensity="Estabilización aguda"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "1. Detente y apóyate en un lugar seguro",
                detail: "Si estás caminando o en una tienda, apártate a un pasillo tranquilo o busca un asiento; apoya pies y espalda sin salir corriendo de golpe.",
                cue: "Si conduces, pon intermitentes y detente en un lugar seguro antes de continuar."
              },
              {
                label: "2. Nombra lo que ocurre sin dramatizar",
                detail: "Repite en voz baja o lee tu tarjeta: «Esto es una subida de adrenalina; es muy intenso, pero pasajero y ya he sobrevivido a esto».",
                cue: "Evita buscar síntomas en el teléfono durante el episodio."
              },
              {
                label: "3. Ancla los sentidos y exhala despacio",
                detail: "Mira tres objetos fijos a tu alrededor, siente tus pies firmes y realiza 3 a 5 suspiros fisiológicos o exhalaciones largas sin retener aire.",
                cue: "Si la respiración incomoda, prioriza apretar las manos sobre una superficie firme."
              },
              {
                label: "4. Surfea la ola durante unos minutos antes de moverte",
                detail: "Observa un reloj durante cinco a diez minutos permitiendo que la intensidad baje de forma natural antes de decidir tu siguiente paso.",
                cue: "Esperar a que ceda al menos un par de puntos rompe el condicionamiento de pánico."
              }
            ]}
            note="Recuerda: el objetivo no es no sentir miedo, sino demostrarle a tu sistema nervioso que puedes sostener la ola hasta que baje."
          />
          <EditorialTemplateCard
            title="Tarjeta de lectura rápida para llevar fijada en el móvil"
            category="Botiquín de bolsillo"
            accentColor="pink"
            template={`LEER EN UN PICO DE PÁNICO:

«Ya he atravesado sensaciones intensas antes y han bajado siempre.
Mi cuerpo está soltando adrenalina; es muy incómodo, pero es temporal.
No tengo que salir corriendo ni resolver nada en los próximos 10 minutos.

1. Apoyo espalda y pies firmes en el suelo.
2. Miro 3 objetos concretos a mi alrededor.
3. Hago 4 exhalaciones suaves y largas por la boca.
4. Espero a que la ola ceda un par de puntos y bebo un sorbo de agua.»`}
            usageTip="Guárdala como nota fijada con el título «LEER EN PICO» o como imagen en tus favoritos para encontrarla con un solo toque."
          />
          <MythVsEvidenceCard
            title="Sostener la ola en un rincón tranquilo frente a huir en el pico"
            mythLabel="Conducta que cronifica el pánico"
            myth="Dejar el carro lleno y salir corriendo del supermercado o bajarte apresuradamente del transporte cada vez que sube la ansiedad."
            consequence="El cerebro asocia el alivio con la fuga y aprende que los espacios cotidianos son peligrosos, fortaleciendo la evitación y la agorafobia."
            evidenceLabel="Práctica basada en evidencia clínica"
            evidence="Apartarte cinco minutos a una zona tranquila del mismo lugar, anclarte y exhalar hasta que la intensidad baje al menos de 8/10 a 5/10, y luego decidir con calma."
            explanation="Permanecer en la situación hasta experimentar el descenso natural de la curva adrenérgica permite el aprendizaje inhibitorio que desactiva el miedo futuro."
            source="Craske et al. (2014), Behaviour Research and Therapy — Inhibitory learning approach to exposure"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Copia la tarjeta «LEER EN PICO» en las notas fijadas de tu teléfono.",
              "Escribe en una línea tu micro-plan si te ocurre en público (por ejemplo: buscar un banco o aseo tranquilo, beber agua y aplicar anclaje 5 minutos)."
            ]}
            solutionText="Micro-plan público de ejemplo: «Si noto subida de pánico en un centro comercial o transporte, me siento en el primer banco disponible, abro mi nota fijada, bebo agua y me quedo cinco minutos hasta que baje el pulso»."
            solutionExplanation="Contar con un guion previsto reduce notablemente el miedo anticipatorio antes de salir de casa."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-07" accentColor="pink" objective="Contener un episodio agudo de pánico sin consolidar conductas de huida." />

          {/* CAP 08 */}
          <h2 id="desescalada-ira" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Flame className="w-8 h-8 text-pink-600 shrink-0" /> 8. Desescalada física de ira y frustración antes de responder
          </h2>
          <p>
            <strong>Introducción:</strong> La ira es energía defensiva elevada combinada con percepción de injusticia, falta de respeto o amenaza. El problema rara vez es sentir enfado —una emoción completamente legítima que señala límites cruzados—, sino lo que escribes, gritas o rompes durante los primeros minutos de secuestro emocional.
          </p>
          <p>
            Cuando el pulso supera ampliamente tu línea base durante una discusión, tu cerebro entra en modo combate: escucha peor, interpreta matices neutros como ataques personales y busca ganar en lugar de resolver. En ese estado, insistir en «aclararlo ahora mismo» suele empeorar la herida en ambas partes.
          </p>
          <p>
            La herramienta más madura y eficaz en psicología relacional es el <strong>tiempo de espera pactado (time-out adulto)</strong>: anunciar con claridad que necesitas pausar veinticinco minutos para enfriar el cuerpo y —detalle imprescindible— confirmar exactamente cuándo vuelves a retomar la conversación. Así el otro sabe que no es abandono ni castigo de silencio, sino cuidado del vínculo.
          </p>
          <ProtocolCard
            title="Pausa pactada de 25 minutos y filtro anti-mensajes en caliente"
            subtitle="Cómo proteger tus relaciones y tu trabajo sin reprimir límites legítimos"
            duration="20–30 min"
            intensity="Desescalada"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "1. Anuncia la pausa con hora de regreso",
                detail: "Usa una frase serena y responsabilizada: «Ahora estoy demasiado alterado para hablar bien; necesito 25 minutos y volvemos a esto a las siete».",
                cue: "Indicar cuándo vuelves evita que la pausa se perciba como desprecio o huida."
              },
              {
                label: "2. Cambia de estancia y enfría el cuerpo (sin rumiar el argumento)",
                detail: "Sal a caminar a paso vivo, bebe agua fría o lávate la cara; evita ensayar mentalmente frases hirientes para «ganar la pelea».",
                cue: "Si sigues repasando reproches durante la pausa, tu pulso no bajará."
              },
              {
                label: "3. Aplica el filtro de borradores en WhatsApp y correo",
                detail: "Si el enfado es ≥ 6/10 o han pasado menos de 25 minutos desde el roce, escribe tu respuesta en notas o borradores sin destinatario y espera.",
                cue: "Para correos laborales escritos con rabia, aplica la regla de las 12 horas."
              },
              {
                label: "4. Retoma la conversación desde límites claros",
                detail: "Al regresar con calma, expresa hechos concretos y lo que necesitas («cuando ocurre X, necesito Y») sin insultos ni generalizaciones.",
                cue: "La firmeza tranquila convence y cuida mucho más que los gritos."
              }
            ]}
            note="La desescalada no significa tragarte el problema; significa defender tus límites con la cabeza despejada."
          />
          <MythVsEvidenceCard
            title="Desescalada física neutra frente a golpear cojines o gritar para «descargar»"
            mythLabel="Mito popular de la catarsis agresiva"
            myth="«Lo mejor para sacar la rabia de dentro es golpear un cojín con furia, dar puñetazos a la pared o gritar insultos hasta quedarte afónico»."
            consequence="La investigación experimental demuestra que ventilar la ira de forma agresiva mantiene alta la excitación fisiológica y aumenta la probabilidad de agresión posterior."
            evidenceLabel="Evidencia en psicología de la emoción"
            evidence="Reducir la activación con movimiento rítmico neutro (caminata rápida), agua fresca y exhalación larga antes de comunicar límites claros con voz firme."
            explanation="El metaanálisis de Kjærvik y Bushman (2024) sobre más de diez mil participantes confirmó que las actividades que reducen la activación (respiración, pausas, relajación) disminuyen la ira, mientras que «desahogarse» golpeando o gritando suele avivarla."
            source="Kjærvik & Bushman (2024), Clinical Psychology Review — Meta-analytic review of anger management activities"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Redacta tu frase exacta de pausa respetuosa para cortar una discusión que empieza a escalar.",
              "Establece la regla de guardar en borradores durante 12 horas cualquier correo laboral escrito con enfado."
            ]}
            solutionText="Frase personal lista para usar: «Me importas y prefiero no decir algo injusto en caliente; hago una pausa de 30 minutos para despejarme y a las [hora] seguimos hablando con calma»."
            solutionExplanation="Acordar esta frase en un momento tranquilo con tu pareja o familia hace que resulte mucho más fácil respetarla cuando suba la tensión."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-08" accentColor="pink" objective="Interrumpir escaladas de rabia mediante pausas pactadas y regulación motora." />

          {/* CAP 09 */}
          <h2 id="regulacion-termica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-pink-600 shrink-0" /> 9. Regulación térmica y activación del reflejo de inmersión vagal
          </h2>
          <p>
            <strong>Introducción:</strong> Hay picos emocionales tan elevados (nivel 9/10) que resulta imposible concentrarte siquiera en contar respiraciones. En esos instantes, una de las herramientas más rápidas de la terapia dialéctico-conductual (DBT, habilidad TIPP de Marsha Linehan) es aplicar frío suave en el rostro para activar el <strong>reflejo mamífero de inmersión</strong>.
          </p>
          <p>
            Al estimular brevemente con agua fría la zona trigeminal —frente, sienes, pómulos y alrededor de los ojos—, el organismo envía una señal refleja a través del nervio vago que desacelera la frecuencia cardíaca en segundos. Funciona como un freno biológico temporal que te baja de un nueve desbordado a un seis donde ya puedes respirar, anclarte o hablar con alguien.
          </p>
          <p>
            Aplica siempre esta herramienta con prudencia médica: envuelve cualquier compresa helada en un paño limpio o usa agua fría del grifo durante veinte a treinta segundos manteniendo tu respiración natural. <strong>No utilices inmersión facial en frío intenso</strong> si padeces bradicardia severa, arritmias cardíacas, trastornos de la conducta alimentaria graves o hipotensión sin supervisión médica; en ese caso opta por alternativas suaves como agua fresca en muñecas o beber agua fría a sorbos lentos.
          </p>
          <RoutineTimerCard
            title="Pausa de regulación térmica facial segura (60 segundos)"
            subtitle="Freno fisiológico rápido ante activación muy alta; usa siempre paño húmedo o agua fría del grifo"
            accentColor="pink"
            items={[
              {
                name: "1. Preparar paño húmedo o agua fresca",
                durationSeconds: 15,
                cue: "Moja una toalla pequeña con agua bien fría (o envuelve una bolsa fría en tela) y apoya los pies firmes."
              },
              {
                name: "2. Aplicar frío suave en frente y pómulos",
                durationSeconds: 25,
                cue: "Apoya el paño frío sobre frente, sienes y alrededor de los ojos respirando con normalidad; sin hielo directo en la piel."
              },
              {
                name: "3. Secar despacio y notar el descenso",
                durationSeconds: 20,
                cue: "Retira el paño, bebe un sorbo de agua fresca y comprueba cómo baja la velocidad del pulso y de los pensamientos."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Estímulo frío breve y protegido frente a hielo directo o inmersión sin criterio"
            mythLabel="Aplicación insegura"
            myth="Pegar cubitos de hielo directamente sobre la piel desnuda durante cinco minutos o sumergir el rostro sin consultar teniendo antecedentes cardíacos."
            consequence="Puede causar quemaduras térmicas locales en la piel o respuestas vagales excesivas (mareo intenso o bajada brusca de pulso) en personas con patología cardiovascular."
            evidenceLabel="Protocolo DBT seguro"
            evidence="Paño húmedo con agua fría o compresa envuelta en tela durante 20 a 30 segundos en frente y mejillas; o alternativas suaves como agua fresca en antebrazos y muñecas durante 45 segundos."
            explanation="El estímulo frío moderado y breve sobre los receptores faciales basta para activar la respuesta parasimpática sin someter a riesgo la piel ni el sistema cardiovascular."
            source="Marsha Linehan, DBT Skills Training Manual — Habilidad TIPP (Temperatura) con precauciones médicas"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Prueba mojarte frente y mejillas con agua fría del grifo (o deja correr agua fresca sobre tus muñecas 45 segundos) al terminar una jornada intensa.",
              "Registra si notaste un cambio perceptible en la tensión facial o en la velocidad de tus pensamientos."
            ]}
            solutionText="Si no toleras el frío en el rostro, elige tu alternativa térmica favorita de bolsillo: sostener una botella muy fría con ambas palmas, refrescar muñecas 45 segundos o beber agua fresca en sorbos lentos."
            solutionExplanation="Comprobar de antemano qué opción térmica te resulta agradable garantiza tener un freno físico listo cuando el malestar suba a 8 o 9 sobre 10."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-09" accentColor="pink" objective="Usar regulación térmica facial segura como freno rápido en picos extremos." />

          {/* CAP 10 */}
          <h2 id="romper-rumiacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-pink-600 shrink-0" /> 10. Cómo romper la rumiación nocturna y el catastrofismo cognitivo
          </h2>
          <p>
            <strong>Introducción:</strong> Rumiar significa dar vueltas sin fin al mismo problema sin acercarte un milímetro a una solución, casi siempre a altas horas de la noche cuando el cansancio distorsiona la proporción real de las cosas. El cerebro confunde pensar mucho con estar protegiéndote, y acaba atrapado en el catastrofismo («si esto sale mal, todo se arruinará»).
          </p>
          <p>
            A las tres de la madrugada no tienes a mano los recursos ni la energía para resolver un asunto laboral, económico o familiar; lo único que puedes hacer a esa hora es externalizar la preocupación en papel para sacarla de tu memoria de trabajo y devolverle un horario real al día siguiente («lo reviso mañana a las diez»).
          </p>
          <p>
            Para desmontar pensamientos catastróficos ayuda enormemente una técnica de la terapia de aceptación y compromiso llamada <strong>defusión cognitiva</strong>: en lugar de repetir «todo va a salir fatal», anteponer el prefijo «estoy notando el pensamiento de que todo va a salir fatal». Ese pequeño cambio lingüístico recuerda a tu mente que un pensamiento es una hipótesis pasajera, no una sentencia segura.
          </p>
          <ProtocolCard
            title="Filtro en 60 segundos para cortar la rumiación nocturna"
            subtitle="Cómo separar problemas accionables de bucles estériles sin pelearte con tu mente"
            duration="2–5 min"
            intensity="Cognitiva suave"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "1. Aplica la pregunta binaria de acción real",
                detail: "Pregúntate con calma: «¿Existe un paso concreto y útil que pueda ejecutar en este preciso instante sin perjudicar mi descanso?».",
                cue: "A partir de las 22:00 la respuesta casi siempre es no."
              },
              {
                label: "2. Descarga en papel en dos líneas exactas",
                detail: "Sin encender el móvil, escribe en una libreta de mesita el tema y la hora de mañana en que lo mirarás («revisar factura mañana a las 10:00»).",
                cue: "Sacarlo de la cabeza al papel apaga la alarma de «no lo olvides»."
              },
              {
                label: "3. Practica defusión cognitiva con una frase breve",
                detail: "Añade delante de la frase temida: «Estoy teniendo el pensamiento de que…» para observarlo con distancia en lugar de obedecerlo.",
                cue: "Pensar una catástrofe no la vuelve verdadera."
              },
              {
                label: "4. Redirige la atención a un estímulo neutro y suave",
                detail: "Si sigues muy despierto tras 20 minutos, escucha un audiolibro tranquilo o levántate a leer en papel con luz cálida tenue hasta que regrese el sueño.",
                cue: "Evita mirar el reloj repetidamente ni abrir redes sociales."
              }
            ]}
            note="La mente descansa cuando sabe que la tarea quedó anotada para mañana, no cuando le prohíbes pensar."
          />
          <MythVsEvidenceCard
            title="Externalizar en papel frente a prohibirte pensar a las 3 a.m."
            mythLabel="Estrategia que rebota"
            myth="«No pienses en el dinero, no pienses en la reunión de mañana, prohibido pensar en esto que tengo que dormirme ya»."
            consequence="Por el efecto de supresión irónica, prohibir un pensamiento obliga al cerebro a vigilar constantemente si aparece, multiplicando su presencia."
            evidenceLabel="Intervención cognitiva basada en evidencia"
            evidence="Volcar el asunto en papel en dos frases concretas con cita para mañana y ofrecer a la mente un foco suave (lectura ligera, audio narrado o respiración lenta)."
            explanation="Los experimentos clásicos de Daniel Wegner sobre el «oso blanco» y los estudios de escritura pre-sueño de Michael Scullin confirman que anotar pendientes concretos reduce el tiempo para conciliar el sueño."
            source="Wegner (1994), Psychological Review y Scullin et al. (2018), Journal of Experimental Psychology"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Coloca un pequeño bloc y un bolígrafo en tu mesita de noche para descargar pensamientos nocturnos sin encender la pantalla del teléfono.",
              "Aplica ahora el prefijo «Estoy notando el pensamiento de que…» a una preocupación recurrente de esta semana."
            ]}
            solutionText="Ejemplo de defusión escrita:\n• Pensamiento bruto: «Voy a fracasar en la presentación y nadie me tomará en serio».\n• Con distancia cognitiva: «Estoy notando el pensamiento de que voy a fracasar; es estrés anticipatorio. Mañana a las 10:00 haré un ensayo de 15 minutos»."
            solutionExplanation="Ver el pensamiento como un evento mental pasajero y separarlo de una acción concreta mañana desmonta el catastrofismo."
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
            <strong>Introducción:</strong> Cuando un amigo, pareja, hijo o compañero rompe a llorar o entra en pánico, nuestra propia incomodidad suele empujarnos a intentar «arreglarlo rápido» con frases hechas o soluciones apresuradas. Aunque nazcan del cariño, esas respuestas hacen sentir incomprendida y sola a la persona que sufre.
          </p>
          <p>
            La guía de Primera Ayuda Psicológica de la Organización Mundial de la Salud resume el acompañamiento seguro en tres pilares claros: <strong>mirar</strong> (comprobar seguridad y necesidades básicas), <strong>escuchar</strong> (acercarte con calma, respetar el espacio y validar sin interrumpir) y <strong>conectar</strong> (ayudar a enlazar con seres queridos o atención profesional si hace falta).
          </p>
          <p>
            Tu presencia tranquila, tu tono de voz pausado y el respeto por sus límites físicos actúan por <strong>co-regulación</strong>: un sistema nervioso sereno al lado ayuda a bajar las pulsaciones del otro mucho más que cualquier discurso brillante. Ofrecer micro-elecciones simples («¿prefieres sentarte o quedarte de pie?», «¿te traigo agua fresca?») devuelve sensación de control a quien se siente desbordado.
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
                <tr><td className="p-3.5">&quot;No llores, no es para tanto&quot;</td><td className="p-3.5">&quot;Estoy aquí contigo, tómate tu tiempo&quot;</td></tr>
                <tr><td className="p-3.5">&quot;Tienes que pensar positivo&quot;</td><td className="p-3.5">&quot;Suena durísimo lo que estás cargando&quot;</td></tr>
                <tr><td className="p-3.5">&quot;A mí me pasó algo peor&quot;</td><td className="p-3.5">&quot;¿Prefieres que solo te escuche o buscamos un vaso de agua?&quot;</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Guion de acompañamiento seguro en 4 movimientos (Mirar, Escuchar, Conectar)"
            subtitle="Cómo ser un ancla cálida sin invadir ni abrumar con consejos"
            duration="5–20 min"
            intensity="Acompañamiento"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "1. Baja tu propio ritmo y pide permiso antes de acercarte",
                detail: "Habla despacio, con tono suave y frases cortas; pregunta siempre antes de tocar o abrazar a alguien en pánico o shock.",
                cue: "Tu calma corporal es el primer mensaje de seguridad."
              },
              {
                label: "2. Valida sin discutir ni minimizar",
                detail: "Reconoce el peso de lo que siente con sencillez: «Tiene todo el sentido que estés sobrepasado ahora mismo».",
                cue: "No presiones para que cuente detalles si no quiere hablar."
              },
              {
                label: "3. Ofrece micro-elecciones simples y concretas",
                detail: "Pregunta una sola cosa fácil cada vez: «¿Prefieres salir a tomar aire o quedarnos aquí?», «¿Quieres un vaso de agua?».",
                cue: "Las opciones sencillas devuelven agencia sin saturar."
              },
              {
                label: "4. Conecta con su red segura o ayuda clínica si persiste",
                detail: "Cuando el pico baje, pregunta a quién le gustaría avisar o acompáñale a contactar con su médico o línea de apoyo si el riesgo sigue alto.",
                cue: "No cargues solo con una emergencia que requiere atención profesional."
              }
            ]}
            note="Evita prometer cosas que no puedes garantizar («todo va a salir perfecto»); promete solo lo real («aquí estoy contigo ahora»)."
          />
          <EditorialTemplateCard
            title="Frases de validación compasiva y micro-elecciones seguras"
            category="Guion de apoyo a terceros"
            accentColor="pink"
            template={`FRASES BREVES QUE CALMAN Y VALIDAN:
• «Estoy aquí contigo. No hace falta que expliques nada hasta que puedas.»
• «Es completamente comprensible que te sientas asustado / agotado con todo esto.»
• «Vamos minuto a minuto; ahora mismo no tienes que resolver nada más.»

PREGUNTAS DE MICRO-ELECCIÓN (DE UNA EN UNA):
• «¿Te ayuda si me siento a tu lado o prefieres un poco más de espacio?»
• «¿Prefieres silencio compartido o que hablemos despacio?»
• «¿Te traigo agua fresca o prefieres salir un momento a que te dé el aire?»`}
            usageTip="Elige dos o tres frases que suenen naturales con tu propia forma de hablar; la autenticidad tranquila importa más que recitar un guion literal."
          />
          <MythVsEvidenceCard
            title="Pedir permiso antes del contacto físico frente a sujetar de golpe"
            mythLabel="Gesto bienintencionado pero arriesgado"
            myth="Abrazar con fuerza o sujetar por los hombros sin avisar a alguien que está hiperventilando o en estado de shock para «contenerlo»."
            consequence="Sentirse inmovilizado o invadido físicamente durante un ataque de pánico puede activar alarma de atrapamiento y disparar aún más ahogo."
            evidenceLabel="Acompañamiento informado en seguridad"
            evidence="Mantener una distancia respetuosa, bajar el volumen de voz y preguntar con calma: «¿Te ayudaría un abrazo o prefieres que me siente a tu lado sin tocarte?»."
            explanation="Devolver la elección sobre el propio cuerpo calma los circuitos de amenaza y genera verdadera sensación de protección."
            source="OMS (2012) — Primera ayuda psicológica: Guía para trabajadores de campo"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Elige y memoriza dos frases validadoras que encajen de forma natural en tu manera de hablar.",
              "Practica contener el impulso de dar soluciones prácticas mientras la otra persona todavía está llorando intensamente."
            ]}
            solutionText="Ejemplo natural para tener siempre a mano: «Aquí estoy contigo. Tómate el tiempo que necesites; luego, cuando quieras, vemos juntos si te apetece hacer algo»."
            solutionExplanation="Tu serenidad disponible actúa como un soporte silencioso mientras la otra persona recupera el aliento."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-11" accentColor="pink" objective="Acompañar a personas en crisis con escucha serena, validación y micro-elecciones." />

          {/* CAP 12 */}
          <h2 id="duelo-y-noticias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-pink-600 shrink-0" /> 12. Acompañar el duelo agudo o una mala noticia inesperada
          </h2>
          <p>
            <strong>Introducción:</strong> Frente a una pérdida real —el fallecimiento de un ser querido, un diagnóstico médico duro, una ruptura o la pérdida de un empleo— no existe ninguna frase mágica capaz de borrar el dolor. Intentar tapar el silencio con optimismo forzado («todo pasa por algo», «tienes que ser fuerte») deja a quien sufre profundamente solo.
          </p>
          <p>
            En las primeras horas y días tras una mala noticia, la capacidad de tomar decisiones cotidianas cae en picado. Por eso, la famosa frase «si necesitas algo, avísame» casi nunca se traduce en ayuda real: obliga a la persona en duelo a pensar qué necesita, atreverse a pedirlo y coordinar la logística justo cuando menos fuerzas tiene.
          </p>
          <p>
            El apoyo más reparador combina presencia honesta —reconocer que duele sin intentar maquillarlo— con ofertas concretas, pequeñas y sin exigir conversación a cambio. Llevar comida lista, encargarse de un recado o escribir un mensaje breve que no pida respuesta alivia una carga inmensa.
          </p>
          <ProtocolCard
            title="Presencia honesta y ayuda concreta en duelo agudo"
            subtitle="Cómo acompañar una pérdida real sin frases vacías ni carga social"
            duration="Primeras semanas"
            intensity="Cuidado cálido"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "1. Reconoce el dolor sin buscarle lado positivo",
                detail: "Basta con la verdad sencilla: «Lo siento muchísimo. No tengo palabras para arreglar esto, pero estoy aquí contigo».",
                cue: "Sostener unos segundos de silencio respetuoso vale más que llenar el aire con tópicos."
              },
              {
                label: "2. Cambia el «avísame si necesitas algo» por propuestas cerradas",
                detail: "Ofrece algo concreto con día y hora: «Mañana a las 14:00 paso a dejarte comida hecha en la puerta; no hace falta que abras para charlar».",
                cue: "Quitar decisiones logísticas ahorra energía vital a quien está en shock."
              },
              {
                label: "3. Envía mensajes sin obligación de respuesta",
                detail: "Acompaña también pasadas dos o tres semanas —cuando el ruido inicial desaparece— cerrando con «no hace falta que me contestes, solo quería que supieras que pienso en ti».",
                cue: "El duelo continúa mucho después de la primera semana."
              }
            ]}
            note="Cada persona vive el duelo a su ritmo: alternar momentos de llanto con ratos de distracción o calma es completamente normal."
          />
          <MythVsEvidenceCard
            title="Acompañar la pérdida con honestidad frente al optimismo forzado"
            mythLabel="Frase que desconecta"
            myth="«Sé fuerte, no llores más; seguro que pronto encuentras algo mejor y Dios o la vida saben por qué hacen las cosas»."
            consequence="Anula el derecho natural a dolerse por la pérdida y empuja a la persona a esconder su tristeza para no incomodar a los demás."
            evidenceLabel="Acompañamiento compasivo basado en evidencia"
            evidence="«Lo siento muchísimo. Es injusto y doloroso lo que estás viviendo; no tienes que fingir fortaleza conmigo y hoy puedo encargarte la compra o la cena»."
            explanation="La investigación sobre duelo (Megan Devine y modelos duales de afrontamiento de Stroebe y Schut) muestra que ser escuchado sin exigencia de «superarlo rápido» favorece un procesamiento mucho más sano."
            source="Stroebe & Schut — Dual Process Model of Coping with Bereavement; OMS — Apoyo en crisis y duelo"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si conoces a alguien atravesando una pérdida o una etapa médica difícil, sustituye un genérico «avísame si necesitas algo» por una oferta concreta con día y sin compromiso de conversación."
            ]}
            solutionText="Mensaje listo para adaptar: «Mañana por la tarde voy al supermercado; si me mandas tres cosas básicas que necesites, te las dejo en la puerta a las 19:00. Si no te apetece contestar hoy, no pasa nada»."
            solutionExplanation="Ofrecer alivio práctico sin pedir esfuerzo social a cambio demuestra cuidado real y respetuoso."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-12" accentColor="pink" objective="Brindar presencia honesta y apoyo práctico concreto durante duelos agudos." />

          {/* CAP 13 */}
          <h2 id="plan-de-crisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-pink-600 shrink-0" /> 13. Plan de crisis escrito en papel y red de contactos seguros
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando estás tranquilo y despejado es el único momento verdaderamente lúcido para redactar instrucciones claras dedicadas a tu versión futura cuando esté saturada. Un <strong>plan personal de seguridad emocional</strong> de seis bloques —basado en el modelo clínico de Stanley y Brown— ahorra minutos decisivos cuando el malestar nubla la memoria.
          </p>
          <p>
            Bajo un pico emocional intenso, la memoria de trabajo se reduce drásticamente: aunque conozcas diez técnicas de memoria y tengas cinco amigos estupendos, en ese instante puedes quedarte en blanco sintiendo que «nada sirve y nadie puede ayudarme». Leer una hoja ya escrita elimina el esfuerzo de pensar qué hacer y convierte la contención en una lista sencilla de seguir.
          </p>
          <p>
            Tener un plan de crisis escrito no «atrae» crisis ni significa pesimismo; funciona exactamente igual que tener un extintor o conocer la salida de emergencia de un edificio: aporta tranquilidad cotidiana saber que, si algún día hace falta, las instrucciones ya están preparadas.
          </p>
          <EditorialTemplateCard
            title="Plan personal de seguridad emocional en 6 bloques"
            category="Plantilla esencial (Stanley-Brown)"
            accentColor="pink"
            template={`MI PLAN PERSONAL DE SEGURIDAD EMOCIONAL

1. MIS SEÑALES TEMPRANAS DE ALERTA (cuando empieza a subir el desgaste):
   • [Ej. dormir mal 2 noches seguidas, opresión en pecho, irritabilidad, ganas de aislarme]

2. ESTRATEGIAS DE CALMA FÍSICA QUE SÍ ME AYUDAN (en solitario, 5–10 min):
   • [Ej. agua fría en rostro 25 s, 4 suspiros fisiológicos, anclaje 5-4-3-2-1, caminar 10 min]

3. LUGARES SEGUROS Y TRANQUILOS DONDE ESTAR:
   • [Ej. salón iluminado, parque cercano, biblioteca, cafetería tranquila]

4. PERSONAS DE CONFIANZA PARA DISTRAERME O PEDIR COMPAÑÍA:
   • Contacto A: [Nombre + teléfono] — [Qué le pido: «solo hablar 10 min»]
   • Contacto B: [Nombre + teléfono] — [Qué le pido: «venir a dar un paseo»]

5. CONTACTO PROFESIONAL Y LÍNEAS DE URGENCIA 24 H:
   • Médico / Psicólogo: [Nombre + teléfono]
   • Emergencias locales: 112 / 911  |  Línea crisis 24 h: 024 (España) / 988 (EE. UU.) / local

6. COMPROMISO DE SEGURIDAD DEL ENTORNO:
   • «No tomo decisiones importantes en caliente, aparto cualquier objeto o fármaco de riesgo y no me quedo solo si la angustia empeora.»`}
            usageTip="Rellénalo hoy en calma, guarda una copia en papel doblada en la cartera o agenda y fija otra copia en las notas del teléfono."
          />
          <MythVsEvidenceCard
            title="Instrucciones escritas en calma frente a confiar en la memoria en crisis"
            mythLabel="Exceso de confianza en frío"
            myth="«No hace falta escribir nada en un papel; ya me sé la respiración, los teléfonos y a quién llamar si un día me encuentro fatal»."
            consequence="El estrés agudo reduce temporalmente la memoria operativa y bloquea la toma de decisiones justo en el minuto en que más necesitas pasos claros."
            evidenceLabel="Intervención validada clínicamente"
            evidence="Disponer de una tarjeta física en la cartera y una nota anclada en el móvil con tus seis bloques ya redactados y teléfonos guardados."
            explanation="El Safety Planning Intervention (Stanley & Brown) es una de las intervenciones breves con mayor respaldo empírico para reducir conductas de riesgo y hospitalizaciones en momentos de crisis."
            source="Stanley & Brown (2012), Cognitive and Behavioral Practice — Safety Planning Intervention"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Copia la plantilla anterior y rellena hoy tus seis bloques con nombres reales, teléfonos concretos y lugares cercanos."
            ]}
            solutionText="Comparte si lo deseas los puntos 1 y 4 con una persona de tu confianza mientras ambos estáis tranquilos («si alguna vez te digo que estoy en rojo, lo que más me ayuda es esto»)."
            solutionExplanation="Cuanto más concretos sean los lugares y contactos escritos, menos fricción habrá para activarlos en un mal día."
          />
          <ChapterCompleteButton guideSlug="primeros-auxilios-emocionales" chapterId="pae-13" accentColor="pink" objective="Redactar un plan de crisis práctico de 6 bloques accesible sin esfuerzo." />

          {/* CAP 14 */}
          <h2 id="descompresion-postcrisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wind className="w-8 h-8 text-pink-600 shrink-0" /> 14. Descompresión tras el pico emocional: qué hacer las siguientes 24 horas
          </h2>
          <p>
            <strong>Introducción:</strong> Después de un ataque de pánico, un llanto prolongado o una discusión intensa es completamente normal experimentar lo que en clínica se llama <strong>resaca adrenérgica</strong>: cansancio muscular profundo, dolor de cabeza, sensibilidad a ruidos o una sensación incómoda de vergüenza. Exigirte rendir al cien por cien una hora después suele precipitar una recaída la misma tarde.
          </p>
          <p>
            Tu cuerpo acaba de correr una maratón bioquímica sin moverse del sitio: movilizó glucosa, adrenalina, cortisol y tensión sostenida en espalda y pecho. Tratar las veinticuatro horas posteriores como una recuperación física legítima —igual que harías tras una fiebre pasajera— cierra correctamente el ciclo del estrés.
          </p>
          <p>
            Durante ese margen conviene reducir la carga de decisiones complejas, priorizar hidratación y comida sencilla, bajar el consumo de estimulantes como la cafeína y hablarte con la misma amabilidad con la que tratarías a un buen amigo que acaba de pasar un susto grande.
          </p>
          <ProtocolCard
            title="Protocolo de recuperación en las 24 horas posteriores a una crisis"
            subtitle="Cuatro cuidados básicos para cerrar el ciclo fisiológico y evitar segundos picos"
            duration="24 horas"
            intensity="Muy suave"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "1. Hidratación y comida sencilla sin saltarte ingestas",
                detail: "Bebe agua o una infusión templada y come algo suave y nutritivo aunque el apetito esté bajo; la hipoglucemia reabre palpitaciones.",
                cue: "Evita dosis altas de cafeína o bebidas energéticas sobre un sistema ya sensibilizado."
              },
              {
                label: "2. Dieta informativa y descanso sensorial",
                detail: "Reduce noticias alarmantes, debates en redes y pantallas brillantes durante medio día; prioriza luz natural suave y silencio.",
                cue: "El sistema nervioso necesita poca estimulación para recalibrarse."
              },
              {
                label: "3. Modo baja carga de decisiones",
                detail: "Pospón conversaciones difíciles o tareas de alta exigencia creativa para el día siguiente y céntrate en rutinas mecánicas simples.",
                cue: "Acuéstate 30 a 45 minutos antes si el cuerpo pide descanso."
              },
              {
                label: "4. Trato compasivo sin autocastigo",
                detail: "Sustituye la vergüenza («qué débil fui ayer») por reconocimiento honesto («atravesé un pico difícil y hoy cuido mi recuperación»).",
                cue: "La autocrítica feroz prolonga el estrés mucho más que el episodio original."
              }
            ]}
            note="Cuando estés descansado, anota en dos líneas qué disparó el pico y qué te ayudó más para afinar tu plan de crisis."
          />
          <MythVsEvidenceCard
            title="Recuperación suave frente a compensar con cafeína y sobretrabajo"
            mythLabel="Rebote de exigencia"
            myth="«Ayer perdí la tarde por la ansiedad, así que hoy me tomo tres cafés en ayunas y trabajo hasta medianoche para compensar»."
            consequence="La cafeína elevada y la privación de sueño sobre un organismo sensibilizado reproducen taquicardia y temblor, disparando un segundo episodio."
            evidenceLabel="Cuidado fisiológico post-crisis"
            evidence="Hidratación, desayuno completo con proteína e hidratos complejos, tareas rutinarias ligeras, reducción de estimulantes y descanso temprano."
            explanation="La cafeína bloquea receptores de adenosina y eleva la excitabilidad simpática; reducirla temporalmente tras un episodio agudo disminuye el riesgo de nuevas crisis de pánico."
            source="Klevebrant & Frick (2022), General Hospital Psychiatry — Efecto de la cafeína en la inducción de pánico"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Define tu regla personal de «día de baja carga» para las mañanas siguientes a un pico emocional o una noche sin dormir."
            ]}
            solutionText="Regla de día de baja carga: «1) Máximo un café descafeinado o té suave tras desayunar; 2) resolver solo dos tareas mecánicas prioritarias; 3) caminar 15 minutos con luz natural y acostarme temprano»."
            solutionExplanation="Cuidar la fase de bajada evita que un episodio puntual se encadene en una semana entera de agotamiento."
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
            <strong>Introducción:</strong> Los primeros auxilios emocionales apagan incendios puntuales; los hábitos preventivos y la psicoterapia basada en evidencia revisan el cableado para que no salten chispas cada semana. Saber utilizar un botiquín incluye reconocer con claridad cuándo toca pedir cita con un profesional de salud mental.
          </p>
          <p>
            No hace falta esperar a tocar fondo ni a llevar meses sin poder salir de casa para consultar con un psicólogo colegiado o tu médico de atención primaria. Pedir orientación cuando un patrón lleva dos o más semanas interfiriendo con tu sueño, tu trabajo o tus vínculos suele acortar muchísimo el proceso de recuperación y evita que el miedo eche raíces en tu rutina.
          </p>
          <p>
            Paralelamente, el mejor colchón preventivo que ensancha tu ventana de tolerancia día a día es poco glamuroso pero enormemente eficaz: sueño regular, comidas estables, movimiento físico moderado, límites saludables con pantallas y trabajo, y al menos una relación honesta donde puedas hablar sin máscara.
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
                <tr><td className="p-3.5">Picos de pánico, angustia o llanto repetidos ≥ 2 semanas</td><td className="p-3.5">Pedir valoración psicológica o médica de atención primaria</td></tr>
                <tr><td className="p-3.5">Evitación progresiva de salir, conducir, socializar o trabajar</td><td className="p-3.5">Psicoterapia basada en evidencia (TCC / exposición gradual / ACT)</td></tr>
                <tr><td className="p-3.5">Insomnio severo, uso de alcohol para calmarse o ideas oscuras</td><td className="p-3.5">Evaluación clínica prioritaria presencial y apoyo de red cercana</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Criterios claros para dar el paso hacia valoración psicoterapéutica"
            subtitle="Cómo preparar tu primera consulta y sacar el máximo provecho desde el inicio"
            duration="Evaluación personal"
            intensity="Prevención clínica"
            accentColor="pink"
            interactive={true}
            steps={[
              {
                label: "1. Revisa frecuencia e impacto de las últimas 2 semanas",
                detail: "Si registras ≥ 4 episodios en 14 días, deterioro sostenido del sueño o impacto claro en trabajo o relaciones, pide cita profesional.",
                cue: "La intervención temprana evita que la evitación se vuelva costumbre."
              },
              {
                label: "2. Lleva un breve registro de hechos a tu primera cita",
                detail: "Anota cuándo aparecen los picos, qué síntomas físicos predominan y qué estrategias ya probaste; facilita muchísimo la evaluación.",
                cue: "No necesitas llegar con un diagnóstico propio, solo con tu experiencia honesta."
              },
              {
                label: "3. Verifica cualificación y enfoque con evidencia",
                detail: "Busca profesionales colegiados en psicología sanitaria o psiquiatría con formación en enfoques contrastados (TCC, DBT, ACT o terapia focalizada en trauma).",
                cue: "Sentirte respetado y comprendido en consulta también es parte esencial del proceso."
              }
            ]}
            note="Recuerda: si existe riesgo inmediato para tu integridad física, no esperes a una cita ordinaria; acude a urgencias o llama a la línea de crisis 24 h."
          />
          <MythVsEvidenceCard
            title="Consulta temprana frente a aguantar meses «a ver si se pasa solo»"
            mythLabel="Postergación costosa"
            myth="Dejar de quedar con amigos, evitar el transporte, dormir cuatro horas y aguantar durante seis meses pensando que «pedir ayuda es exagerar»."
            consequence="Cuanto más tiempo se mantiene la evitación y la privación de sueño, más se estrecha la vida cotidiana y más trabajo cuesta recuperar confianza."
            evidenceLabel="Criterio de salud basado en evidencia"
            evidence="Consultar pronto con un psicólogo colegiado o médico de cabecera cuando el malestar se mantiene ≥ 2 semanas o limita tu rutina."
            explanation="Los ensayos clínicos en trastornos de ansiedad, pánico y estrés muestran tasas de mejora significativamente más rápidas cuando se interviene antes de que se cronifique la evitación."
            source="NICE Guidelines (UK) y American Psychological Association — Intervención temprana en ansiedad y pánico"
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Revisa con honestidad tus últimas cuatro semanas: ¿tus episodios están disminuyendo gracias a estos protocolos o están reduciendo cada vez más tu libertad cotidiana? Decide hoy si corresponde pedir una primera cita."
            ]}
            solutionText="Si llevas ≥ 2 semanas con deterioro en sueño, trabajo o evitación creciente, anota hoy mismo un paso concreto: buscar cita con tu médico de atención primaria o contactar con un psicólogo sanitario colegiado."
            solutionExplanation="Saber usar los primeros auxilios incluye saber con serenidad cuándo apoyarte en un especialista."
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
            <Wrench className="w-8 h-8 text-pink-600 shrink-0" /> 6 Guiones y Plantillas de Contención Emocional
          </h2>
          <p className="text-slate-600 mb-8">
            Tarjetas editoriales listas para copiar en tus notas del móvil o imprimir en papel: selector según tu nivel de activación, tarjeta personal de seguridad, filtro ante ira, guion para acompañar a terceros, descarga nocturna y registro quincenal para consulta clínica.
          </p>

          <EditorialTemplateCard
            title="1. Guía rápida según tu nivel de activación (1–10 o bloqueo)"
            category="Principiante • Brújula inmediata"
            accentColor="pink"
            template={`¿CÓMO ESTÁ MI CUERPO AHORA MISMO?

• Bloqueo, mente en blanco o desconexión (hipoactivación):
  → Pies firmes contra el suelo + levantarme y caminar despacio + lavarme manos con agua fresca + nombrar 5 objetos en voz baja.

• Activación muy alta (8 a 10/10 — pánico o rabia desbordada):
  → Freno físico inmediato: paño con agua fría en frente y mejillas 25 s (si no hay contraindicación cardíaca) + exhalación larga sin retener + sentarme en lugar seguro.

• Activación moderada (5 a 7/10 — nerviosismo o bucle):
  → Anclaje sensorial 5-4-3-2-1 + 4 ciclos de suspiro fisiológico + beber agua despacio.

• Calma manejable (≤ 4/10 — ventana óptima):
  → Momento adecuado para dialogar, organizar tareas o tomar decisiones.`}
            usageTip="Ten esta guía a mano en tu nota fijada para no tener que pensar qué herramienta elegir cuando te sientas saturado."
          />

          <EditorialTemplateCard
            title="2. Tarjeta imprimible de Plan Personal de Seguridad (formato cartera)"
            category="Principiante • Tarjeta de bolsillo"
            accentColor="pink"
            template={`TARJETA DE SEGURIDAD PERSONAL

• Mi señal temprana de aviso:
  [Ej. dormir mal 2 noches seguidas + opresión en pecho + ganas de encerrarme]

• Mi primer paso físico (5 minutos):
  [Ej. sentarme en lugar iluminado + agua fría + 4 exhalaciones largas + no decidir nada hoy]

• Mis dos contactos seguros:
  1) [Nombre y teléfono en favoritos]
  2) [Nombre y teléfono en favoritos]

• Urgencias y líneas gratuitas 24 h:
  Emergencias: 112 / 911  •  Línea crisis: 024 (España) / 988 (EE. UU.) / línea local`}
            usageTip="Imprímela en tamaño tarjeta o guárdala como fondo/nota fijada. Revísala una vez cada trimestre para mantener actualizados los teléfonos."
          />

          <EditorialTemplateCard
            title="3. Filtro de espera segura antes de enviar mensajes en caliente"
            category="Intermedio • Desescalada de ira"
            accentColor="pink"
            template={`FILTRO DE 3 PREGUNTAS ANTES DE PULSAR «ENVIAR»

1. ¿Mi nivel de ira o indignación actual es ≥ 6/10?
2. ¿Han pasado menos de 25 minutos desde el comentario o conflicto?
3. ¿El mensaje contiene insultos, sarcasmo, ultimátums o reproches absolutos («siempre / nunca»)?

→ SI CUALQUIERA ES SÍ:
  • Muevo el texto a BORRADORES (sin destinatario).
  • Hago pausa física de ≥ 25 minutos (o 12 horas si es un correo laboral).
  • Reviso con calma y reescribo solo hechos concretos y el límite que necesito.

FRASES DE PAUSA RESPETUOSA:
«Prefiero pausar 30 minutos para responderte con claridad y cuidado; te escribo / hablamos a las [hora].»`}
            usageTip="Cópialo en tus notas junto a tus borradores frecuentes para evitar mensajes impulsivos que luego cuestan semanas reparar."
          />

          <EditorialTemplateCard
            title="4. Guion de acompañamiento y validación para ayudar a terceros"
            category="Intermedio • Apoyo a personas cercanas"
            accentColor="pink"
            template={`CHECKLIST DE PRIMERA AYUDA A OTRA PERSONA

• ANTES DE HABLAR:
  Bajo el volumen de mi voz, suavizo la postura y pido permiso antes de acercarme o tocar.

• FRASES VALIDADORAS SEGURAS:
  - «Estoy aquí contigo, tómate todo el tiempo que necesites.»
  - «Es completamente comprensible que te sientas sobrepasado ahora.»
  - «Vamos minuto a minuto; no hace falta explicar nada todavía.»

• MICRO-ELECCIONES SENCILLAS (OFRECER DE UNA EN UNA):
  - «¿Prefieres sentarte aquí o salir un momento al aire?»
  - «¿Te traigo un vaso de agua fresca?»
  - «¿Prefieres silencio acompañado o que hablemos despacio?»

• SI HAY RIESGO DE AUTOLESIÓN O URGENCIA MÉDICA:
  No dejar sola a la persona y activar juntos emergencias (112 / 911) o línea de crisis (024 / 988).`}
            usageTip="Compártelo con tu familia o equipo cercano para construir una cultura de apoyo respetuoso sin frases invalidantes."
          />

          <EditorialTemplateCard
            title="5. Hoja nocturna de descarga contra la rumiación y el catastrofismo"
            category="Intermedio • Descanso nocturno"
            accentColor="pink"
            template={`DESCARGA NOCTURNA DE 2 MINUTOS (EN PAPEL, SIN MÓVIL)

Fecha y hora: [_____________]

1. Pensamiento que me está dando vueltas ahora:
   «Estoy notando el pensamiento de que ___________________________________»

2. ¿Tiene una acción útil que deba hacerse AHORA MISMO de madrugada?
   [ ] No → pasa automáticamente a la cita de mañana.

3. Cita concreta de mañana para ocuparme con la cabeza despejada:
   Mañana a las [10:00] dedicaré 15 minutos a: _______________________________

4. Cierro la libreta, apago la luz y paso a respiración suave 4–6 o audio tranquilo.`}
            usageTip="Deja esta estructura en la primera página de una libreta pequeña sobre tu mesita de noche junto a un bolígrafo."
          />

          <EditorialTemplateCard
            title="6. Registro quincenal de frecuencia para orientar consulta clínica"
            category="Intermedio-Avanzado • Seguimiento"
            accentColor="pink"
            template={`REGISTRO DE 14 DÍAS PARA PREPARAR VALORACIÓN PROFESIONAL

Periodo revisado: del [____] al [____]

• Número de picos de pánico, angustia o bloqueo en 14 días: ___
• ¿Interfiere con el sueño, el trabajo o las relaciones? [ ] Sí  [ ] No
• ¿Estoy evitando lugares, transporte o tareas cotidianas por miedo? [ ] Sí  [ ] No
• ¿Han aparecido ideas de hacerme daño o desesperanza intensa? [ ] Sí (ATENCIÓN URGENTE HOY)

GUÍA DE DECISIÓN CLARA:
• Riesgo de seguridad → Urgencias / línea 24 h hoy mismo.
• ≥ 4 episodios en 14 días, duración ≥ 2 semanas o interferencia cotidiana → Pedir cita con psicólogo colegiado o médico de atención primaria.
• Episodios en descenso y buena autonomía → Mantener plan de seguridad, descanso y red de apoyo.

Notas breves para llevar a consulta (disparadores y qué ayudó):
____________________________________________________________________`}
            usageTip="Llevar este resumen de media página a tu médico o psicólogo ahorra tiempo y permite ofrecerte un plan terapéutico mucho más ajustado."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-pink-600 shrink-0" /> Glosario de Primeros Auxilios Emocionales (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="pink" />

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

        <AuthorBox datePublished="2026-04-19" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="primeros-auxilios-emocionales" category="bienestar" />
      </main>
    </div>
  );
}
