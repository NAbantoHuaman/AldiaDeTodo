import Link from 'next/link';
import Image from 'next/image';
import {
  Anchor, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Compass, Activity, Shield, Target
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
  title: "Estoicismo Práctico desde Cero: Dicotomía del Control, Virtudes y Serenidad (2026)",
  description: "Guía práctica de estoicismo aplicado en 15 capítulos: filosofía estoica vs frialdad emocional, dicotomía del control de Epicteto, 4 virtudes cardinales, separación hechos vs juicios, premeditatio malorum, amor fati, manejo de ira según Séneca, examen diario y 6 ejercicios prácticos.",
  openGraph: {
    title: "Estoicismo Práctico desde Cero: Dicotomía del Control, Virtudes y Serenidad (2026)",
    description: "Herramientas concretas de Epicteto, Séneca y Marco Aurelio para decidir con serenidad en medio de la incertidumbre actual.",
    url: "https://aldiadetodo.com/guias/estoicismo-practico",
    type: "article",
    images: [{ url: '/images/guias/estoicismo.png' }]
  },
  alternates: { canonical: '/guias/estoicismo-practico' },
};

const chapters = [
  { id: "01", label: "Qué es el estoicismo filosófico y por qué no significa no sentir nada", href: "#que-es-estoicismo" },
  { id: "02", label: "La dicotomía del control de Epicteto: dónde invertir tu energía diaria", href: "#dicotomia-control" },
  { id: "03", label: "Las cuatro virtudes cardinales: sabiduría, justicia, coraje y templanza", href: "#cuatro-virtudes" },
  { id: "04", label: "Separar hechos objetivos de juicios de valor añadidos (Marco Aurelio)", href: "#hechos-vs-juicios" },
  { id: "05", label: "La ciudadela interior: paz estable en medio del ruido externo", href: "#ciudadela-interior" },
  { id: "06", label: "Premeditatio malorum: visualizar contratiempos con serenidad, no con pánico", href: "#premeditatio-malorum" },
  { id: "07", label: "Amor fati activo frente a resignación pasiva ante lo inevitable", href: "#amor-fati-activo" },
  { id: "08", label: "Manejo de la ira y la ofensa según Séneca (la demora como remedio)", href: "#manejo-ira-seneca" },
  { id: "09", label: "La vista desde arriba: reescalar problemas cotidianos en perspectiva", href: "#vista-desde-arriba" },
  { id: "10", label: "Memento mori aplicado hoy: claridad para priorizar lo esencial", href: "#memento-mori" },
  { id: "11", label: "Incomodidad voluntaria sensata y segura para ampliar tu margen de calma", href: "#incomodidad-voluntaria" },
  { id: "12", label: "Oikeiosis y simpatía social: el bien común como deber estoico", href: "#oikeiosis-servicio" },
  { id: "13", label: "Examen matutino y nocturno en un diario práctico de tres minutos", href: "#diario-matutino-nocturno" },
  { id: "14", label: "Estoicismo en liderazgo, trabajo y relaciones bajo presión", href: "#estoicismo-en-equipos" },
  { id: "15", label: "Rutina estoica moderna de 10 minutos al día durante 30 días", href: "#rutina-estoica-30-dias" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos y Criterio de Control",
    subtitle: "Estoicismo vs represión, dicotomía del control, virtudes, hechos vs juicios y calma",
    chapters: [
      { id: "est-01", num: "01", label: "Estoicismo sin mitos", href: "#que-es-estoicismo" },
      { id: "est-02", num: "02", label: "Dicotomía del control", href: "#dicotomia-control" },
      { id: "est-03", num: "03", label: "Las 4 virtudes", href: "#cuatro-virtudes" },
      { id: "est-04", num: "04", label: "Hechos vs juicios", href: "#hechos-vs-juicios" },
      { id: "est-05", num: "05", label: "Ciudadela interior", href: "#ciudadela-interior" },
    ],
  },
  {
    levelNumber: 2,
    title: "Ejercicios Mentales Clásicos",
    subtitle: "Premeditatio malorum, amor fati, calma ante ira, perspectiva y memento mori",
    chapters: [
      { id: "est-06", num: "06", label: "Premeditatio malorum", href: "#premeditatio-malorum" },
      { id: "est-07", num: "07", label: "Amor fati activo", href: "#amor-fati-activo" },
      { id: "est-08", num: "08", label: "Antídoto a la ira", href: "#manejo-ira-seneca" },
      { id: "est-09", num: "09", label: "Vista desde arriba", href: "#vista-desde-arriba" },
      { id: "est-10", num: "10", label: "Memento mori práctico", href: "#memento-mori" },
    ],
  },
  {
    levelNumber: 3,
    title: "Comunidad, Diario y Trabajo",
    subtitle: "Incomodidad segura, sentido social (oikeiosis), diario 3 minutos y liderazgo",
    chapters: [
      { id: "est-11", num: "11", label: "Incomodidad sensata", href: "#incomodidad-voluntaria" },
      { id: "est-12", num: "12", label: "Oikeiosis y deber", href: "#oikeiosis-servicio" },
      { id: "est-13", num: "13", label: "Diario mañana/noche", href: "#diario-matutino-nocturno" },
      { id: "est-14", num: "14", label: "Liderazgo sereno", href: "#estoicismo-en-equipos" },
    ],
  },
  {
    levelNumber: 4,
    title: "Práctica Diaria en 10 Minutos",
    subtitle: "Integrar filosofía viva sin postureo ni aislamiento social",
    chapters: [
      { id: "est-15", num: "15", label: "Rutina de 30 días", href: "#rutina-estoica-30-dias" },
    ],
  },
];

const glossaryTerms = [
  { term: "Prohairesis (Elección Moral)", definition: "Facultad humana de examinar impresiones y decidir con qué criterio moral y racional respondes.", example: "Elegir tu actitud ante una demora" },
  { term: "Dicotomía del Control", definition: "Distinción de Epicteto entre lo que depende de ti (juicios, intención, acción) y lo que no (clima, pasado, opinión ajena).", example: "Preparar bien la charla vs garantizar aplausos" },
  { term: "Eudaimonia", definition: "Florecimiento humano y serenidad coherente que surge de vivir conforme a la razón y la virtud.", example: "Paz de conciencia tras actuar con justicia" },
  { term: "Apatheia", definition: "Libertad frente a pasiones destructivas irracionales (ira ciega, pánico, envidia); no significa frialdad ni ausencia de afecto.", example: "Sentir duelo con dignidad sin odio" },
  { term: "Sabiduría Práctica (Phronesis)", definition: "Capacidad de distinguir en situaciones reales qué es bueno, malo o indiferente para tomar decisiones lúcidas.", example: "Saber cuándo callar o hablar con firmeza" },
  { term: "Templanza (Sophrosyne)", definition: "Moderación, dominio propio y medida equilibrada frente a excesos de placer, prisa o enfado.", example: "Dejar el móvil a su hora o parar antes del exceso" },
  { term: "Coraje Moral", definition: "Firmeza para hacer lo correcto a pesar del miedo, la incomodidad o la presión de grupo.", example: "Decir la verdad incómoda con respeto" },
  { term: "Justicia Estoica", definition: "Respeto equitativo hacia los demás y contribución activa al bienestar de la comunidad cercana.", example: "Cumplir promesas y tratar con dignidad a todos" },
  { term: "Impresión (Phantasia)", definition: "Primer impacto mental o juicio automático que aparece antes de que lo examines conscientemente.", example: "'Esto es una catástrofe' al ver un fallo" },
  { term: "Asentimiento (Synkatathesis)", definition: "Acto de aceptar o rechazar esa primera impresión tras contrastarla con hechos objetivos.", example: "'Es un retraso molesto, no el fin del proyecto'" },
  { term: "Premeditatio Malorum", definition: "Anticipación calma de posibles obstáculos para preparar soluciones y reducir el golpe de sorpresa.", example: "Revisar plan B antes de viajar o exponer" },
  { term: "Amor Fati", definition: "Aceptación valiente y activa de los hechos que ya ocurrieron, usándolos como materia prima para el siguiente paso.", example: "Aprovechar un proyecto cancelado para corregir rumbo" },
  { term: "Indiferentes Preferidos", definition: "Bienes externos (salud, dinero, reputación) útiles y preferibles, pero que no determinan tu integridad moral.", example: "Cuidar finanzas sin vender principios" },
  { term: "Cláusula de Reserva", definition: "Emprender cualquier acción añadiendo mentalmente 'si nada externo lo impide' para no obsesionarte con el resultado.", example: "'Me esforzaré al máximo, si el mercado acompaña'" },
  { term: "Memento Mori", definition: "Recordatorio sereno de la finitud del tiempo humano para priorizar afectos y acciones valiosas hoy.", example: "No malgastar tardes en discusiones triviales" },
  { term: "Oikeiosis", definition: "Ampliación progresiva del círculo de cuidado desde uno mismo hacia familia, vecinos y toda la humanidad.", example: "Ver al colega difícil como colaborador imperfecto" },
  { term: "Vista desde Arriba", definition: "Ejercicio imaginativo de contemplar tu problema actual desde gran altura geográfica y temporal para desdramatizarlo.", example: "¿Importará este correo dentro de 3 años?" },
  { term: "Ciudadela Interior", definition: "Metáfora de Marco Aurelio sobre la mente entrenada que permanece firme y clara ante el caos externo.", example: "Conservar criterio propio bajo presión" },
];

const faqs = [
  { q: "¿El estoicismo consiste en reprimir emociones y parecer un robot sin sentimientos?", a: "En absoluto. Los estoicos antiguos distinguían emociones naturales involuntarias (llorar una pérdida, sobresaltarse ante un peligro) de las pasiones destructivas alimentadas por juicios falsos (odio vengativo, codicia, desesperación). Buscan claridad y afecto sereno, nunca frialdad." },
  { q: "¿Aceptar lo que pasa (Amor Fati) significa volverse conformista ante injusticias?", a: "No. Aceptar se refiere únicamente a reconocer el hecho presente que ya ocurrió (no gastar energía negando el pasado) para liberar fuerzas y actuar ahora con justicia y coraje buscando mejorarlo." },
  { q: "¿En qué se diferencia el estoicismo práctico moderno de la terapia cognitivo-conductual (TCC)?", a: "Aaron Beck y Albert Ellis se inspiraron explícitamente en Epicteto ('no nos perturban las cosas, sino nuestra opinión sobre las cosas') al fundar la TCC. El estoicismo aporta un marco ético de vida y virtudes; la TCC es un tratamiento clínico validado." },
  { q: "¿No es deprimente pensar en problemas futuros con Premeditatio Malorum?", a: "Si se confunde con ansiedad rumiativa, sí. En la versión estoica dura solo 2 minutos en calma y se enfoca exclusivamente en prever qué harías con serenidad si ocurre un contratiempo práctico (ej. llevar respaldo en USB, tener fondo de emergencia)." },
  { q: "¿Hace falta leer textos en latín o griego para practicarlo?", a: "No. Ediciones claras de las 'Meditaciones' de Marco Aurelio, el 'Enquiridión' de Epicteto o las 'Cartas a Lucilio' de Séneca son sorprendentemente directas y comprensibles en español actual." },
  { q: "¿Qué incomodidad voluntaria es segura para empezar sin extremismos absurdos?", a: "Pequeños gestos gratuitos y seguros: caminar sin auriculares, posponer un capricho 24 horas para entrenar templanza, dormir en cama sencilla o terminar la ducha 15 segundos fresca si tu salud lo permite." },
  { q: "¿Sirve practicar estoicismo si trabajas en entornos corporativos muy competitivos?", a: "Sí, precisamente porque separa tu autoestima de resultados que no controlas al 100 % (decisiones de comité, ciclos económicos) y orienta tu foco a integridad, preparación y trato justo con el equipo." },
  { q: "¿Cuánto tiempo diario requiere llevar un diario estoico?", a: "Dos minutos por la mañana para prever un reto del día y tres minutos por la noche respondiendo tres preguntas breves (qué hice bien, qué falló, qué ajusto mañana)." },
];

export default function EstoicismoPracticoGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Estoicismo Práctico desde Cero: Dicotomía del Control, Virtudes y Serenidad (2026)",
    "description": "Guía práctica de estoicismo aplicado en 15 capítulos: dicotomía del control, virtudes, premeditatio malorum, amor fati, diario y liderazgo.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-03-27",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/estoicismo-practico"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-600/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Estoicismo Práctico' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-slate-500/20 border border-slate-400/30 text-slate-200 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Anchor className="w-3.5 h-3.5" /> Filosofía Práctica 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Control & Virtud • 6 Ejercicios</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Estoicismo Práctico: <span className="text-sky-400">Criterio, Virtud y Calma</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Manual directo para aplicar hoy las ideas de Epicteto, Séneca y Marco Aurelio: dónde poner tu energía, cómo decidir con templanza y cómo sostener un diario breve que ordene tu día.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Base</div>
              <div className="font-black text-sky-300 text-base">Dicotomía Control</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Brújula</div>
              <div className="font-black text-white text-base">4 Virtudes Reales</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Plantillas + Diario</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/guias/estoicismo.png"
            alt="Guía de estoicismo práctico moderno aplicado a la toma de decisiones y serenidad"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="estoicismo-practico"
          levels={levels}
          accentColor="slate"
          title="Tu Ruta de Estoicismo Práctico (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-slate-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-slate-950 transition font-medium group">
                <span className="font-mono text-xs font-black text-slate-700 bg-slate-200 px-2 py-0.5 rounded shrink-0 group-hover:bg-slate-800 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-slate-800 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Ejercicios y Diarios</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-slate-800 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-slate-800 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-slate-800">

          {/* CAP 01 */}
          <h2 id="que-es-estoicismo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Anchor className="w-8 h-8 text-slate-700 shrink-0" /> 1. Qué es el estoicismo filosófico y por qué no significa no sentir nada
          </h2>
          <p>
            El lenguaje cotidiano redujo el adjetivo &ldquo;estoico&rdquo; a apretar los dientes en silencio con gesto impasible. Sin embargo, para la escuela fundada por Zenón de Citio y practicada por Epicteto, Séneca y Marco Aurelio, el estoicismo nunca fue una invitación a la frialdad ni al aislamiento emocional. Es una filosofía operativa diseñada para entrenar el juicio claro, cultivar el afecto sano sin apego destructivo y actuar con justicia incluso en días caóticos.
          </p>
          <p>
            Los estoicos distinguían con precisión entre las reacciones involuntarias del cuerpo —un sobresalto, las lágrimas ante una pérdida, el rubor por vergüenza— y las pasiones desbocadas que nosotros mismos alimentamos mediante historias exageradas, como el rencor crónico o el pánico paralizante. Como repetía Séneca en sus cartas a Lucilio, no estudiamos filosofía para recitar citas brillantes en una cena, sino para elegir con más lucidez cómo hablar, trabajar y convivir hoy mismo.
          </p>
          <ScenarioCompareCard
            title="Caricatura popular vs. estoicismo filosófico clásico"
            subtitle="Cómo distinguir la represión dañina de la serenidad entrenada"
            accentColor="slate"
            scenarios={[
              {
                label: "Caricatura ('estoico con minúscula')",
                badge: "Desgasta",
                tone: "rose",
                metrics: [
                  { label: "Relación con emociones", value: "Reprimir y ocultar" },
                  { label: "Vínculo social", value: "Indiferencia o orgullo" },
                  { label: "Ante el dolor o límite", value: "Aguantar sin pedir ayuda" },
                ],
                summary: "Acumula tensión silenciosa, endurece el trato con personas cercanas y confunde rigidez con fortaleza.",
              },
              {
                label: "Estoicismo filosófico real",
                badge: "Fortalece",
                tone: "emerald",
                metrics: [
                  { label: "Relación con emociones", value: "Reconocer y encauzar" },
                  { label: "Vínculo social", value: "Deber cívico y afecto" },
                  { label: "Ante el dolor o límite", value: "Criterio y acción útil" },
                ],
                summary: "Conserva calidez humana, frena impulsos destructivos y dirige la energía hacia respuestas justas y serenas.",
              },
            ]}
            takeaway="La meta estoica (apatheia) no es dejar de sentir cariño o tristeza, sino liberarte de reacciones ciegas que te hacen daño a ti y a los tuyos."
          />
          <MythVsEvidenceCard
            title="Pedir ayuda médica o psicológica frente al orgullo mal entendido"
            mythLabel="Error frecuente"
            myth="«Un verdadero estoico aguanta todo en silencio y nunca confiesa que está sobrepasado ni acude a un médico o psicólogo.»"
            consequence="Confunde la entereza moral con un orgullo rígido que agrava cuadros de agotamiento, insomnio o malestar clínico tratables."
            evidenceLabel="Práctica estoica sensata"
            evidence="Aplicar sabiduría práctica: distinguir cuándo un problema requiere disciplina personal y cuándo exige consulta clínica, descanso o apoyo técnico especializado."
            explanation="Los propios estoicos comparaban la filosofía con la medicina del carácter; ignorar un cuidado necesario por vanidad contradice directamente la razón práctica."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Anota qué situación concreta de tu vida actual (presión laboral, incertidumbre económica o fricción familiar) quieres abordar con mayor serenidad este mes.",
              "Escribe debajo qué reacción impulsiva te suele perjudicar más en ese escenario y qué actitud más serena quieres ensayar."
            ]}
            solutionText={`Escenario elegido: Cambios frecuentes de prioridad en la oficina que me hacen llegar furioso a casa.\nReacción habitual: Quejarme durante dos horas sobre decisiones ajenas y contestar seco a mi familia.\nRespuesta estoica buscada: Pedir aclaración escrita sobre prioridades en el trabajo y soltar el malestar laboral al cruzar la puerta de casa.`}
            solutionExplanation="La filosofía antigua nació para resolver problemas concretos de la calle; aterrizarla en un escenario real evita que se quede en teoría."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-01" accentColor="slate" objective="Distinguir la filosofía estoica activa del mito de la frialdad emocional." />

          {/* CAP 02 */}
          <h2 id="dicotomia-control" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-slate-700 shrink-0" /> 2. La dicotomía del control de Epicteto: dónde invertir tu energía diaria
          </h2>
          <p>
            El <em>Enquiridión</em> de Epicteto abre con la idea sobre la que gira todo el sistema: unas cosas dependen plenamente de nosotros —nuestros juicios, intenciones, valores y acciones presentes— y otras no dependen de nosotros, como el clima, el pasado, los ciclos económicos, el tráfico o la opinión ajena. Casi toda la ansiedad crónica nace de invertir el orden: exigir certeza absoluta sobre lo ajeno mientras descuidamos la calidad de nuestra propia conducta.
          </p>
          <p>
            Para las metas intermedias donde tu esfuerzo influye pero no garantiza el desenlace (una entrevista, una venta, un examen), Antípatro y Cicerón propusieron la metáfora del arquero. El arquero controla entrenar cada mañana, elegir buenas flechas, templar el pulso y soltar limpiamente; una vez la flecha sale del arco, una ráfaga de viento puede desviarla. Su paz interior se mide por haber disparado con excelencia, añadiendo la cláusula de reserva: &ldquo;daré lo mejor de mí, si nada externo lo impide&rdquo;.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Esfera</th>
                  <th className="p-3.5">Ejemplos Reales</th>
                  <th className="p-3.5">Postura Inteligente</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Depende de Mí (100 %)</td><td className="p-3.5">Mi esfuerzo, honestidad, descanso, respuestas</td><td className="p-3.5">Foco total y exigencia amable</td></tr>
                <tr><td className="p-3.5 font-bold">Influenciable (Parcial)</td><td className="p-3.5">Resultado de examen, venta, partido</td><td className="p-3.5">Preparar al máximo + cláusula de reserva</td></tr>
                <tr><td className="p-3.5 font-bold">Ajeno a Mí (0 %)</td><td className="p-3.5">Tráfico, clima, errores pasados, opinión ajena</td><td className="p-3.5">Aceptar como dato y soltar queja estéril</td></tr>
              </tbody>
            </table>
          </div>
          <InteractiveChecklistCard
            storageKey="estoicismo-filtro-control"
            title="Auditoría de control ante un reto de esta semana"
            subtitle="Marca cada filtro antes de gastar horas preocupándote por un resultado incierto"
            accentColor="slate"
            items={[
              { id: "ctrl-1", label: "Separé por escrito qué depende de mis acciones hoy y qué depende de terceros", detail: "Dos columnas simples en papel limpian la niebla mental en menos de tres minutos.", tag: "Claridad" },
              { id: "ctrl-2", label: "Definí mi criterio de éxito interno (calidad del disparo del arquero)", detail: "Ejemplo: preparar la propuesta con datos verificados, sin atar mi paz al aplauso final.", tag: "Arquero" },
              { id: "ctrl-3", label: "Añadí la cláusula de reserva a mi plan principal", detail: "«Haré mi parte con rigor; si surge un imprevisto externo, me adaptaré sin dramatizar.»", tag: "Reserva" },
              { id: "ctrl-4", label: "Detecté una queja repetitiva sobre algo fuera de mi control y decidí soltarla 24 h", detail: "Clima, tráfico, errores ajenos o decisiones ya cerradas del pasado.", tag: "Energía" },
              { id: "ctrl-5", label: "Elegí el primer paso ejecutable hoy dentro de mi esfera directa", detail: "Una acción concreta de ≤ 15 minutos vale más que una hora de preocupación.", tag: "Acción" },
            ]}
          />
          <MythVsEvidenceCard
            title="Atar tu tranquilidad a resultados externos que no controlas al 100 %"
            mythLabel="Error frecuente"
            myth="«Solo estaré tranquilo cuando este cliente firme, me aprueben el ascenso y todo el equipo piense bien de mí.»"
            consequence="Entrega las llaves de tu equilibrio emocional a comités, mercados y estados de ánimo ajenos que cambian sin avisar."
            evidenceLabel="Práctica estoica sensata"
            evidence="Fijar tu éxito interno en haber preparado una propuesta honesta, clara y puntual hoy; recibir el resultado externo como información útil, no como sentencia sobre tu valor."
            explanation="Cuando evalúas tu día por el rigor de tu preparación, conservas serenidad y aprendes más rápido tanto si ganas como si toca iterar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Dibuja dos columnas frente a un problema que te quite el sueño hoy: a la izquierda lo que SÍ depende de tu acción directa esta semana; a la derecha todo lo demás.",
              "Tacha suavemente la columna derecha durante 24 horas y programa la hora exacta en que ejecutarás el primer paso de la columna izquierda."
            ]}
            solutionText={`Problema: Renovación de contrato laboral.\nColumna izquierda (sí depende de mí): Actualizar logros medibles del año, pedir reunión con mi responsable el jueves, actualizar perfil y sondear dos alternativas del sector.\nColumna derecha (no depende de mí): Presupuesto global de la matriz, humor del comité financiero.\nAcción inmediata: 30 minutos hoy para redactar mi resumen de resultados.`}
            solutionExplanation="Concentrar toda tu atención en la columna izquierda reduce la ansiedad y multiplica tus probabilidades reales de un buen desenlace."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-02" accentColor="slate" objective="Aplicar la dicotomía del control y la metáfora del arquero en metas cotidianas." />

          {/* CAP 03 */}
          <h2 id="cuatro-virtudes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-slate-700 shrink-0" /> 3. Las cuatro virtudes cardinales: sabiduría, justicia, coraje y templanza
          </h2>
          <p>
            Sin una brújula ética, la serenidad técnica sería solo una herramienta neutral que podría usarse para manipular o eludir responsabilidades. Por eso todo el estoicismo clásico descansa sobre cuatro virtudes cardinales entrenables en cualquier dilema cotidiano: <strong>Sabiduría práctica</strong> (discernir qué conviene realmente), <strong>Coraje</strong> (hacer lo correcto pese al miedo o la incomodidad), <strong>Justicia</strong> (tratar a los demás con equidad y aportar al bien común) y <strong>Templanza</strong> (guardar medida justa frente al exceso o la prisa).
          </p>
          <p>
            El dinero, la reputación, el cargo o la comodidad son lo que los estoicos llamaban <strong>indiferentes preferidos</strong>: resulta razonable cuidarlos y preferir tenerlos antes que carecer de ellos, pero nunca a costa de romper tu integridad. Cuando dudas en una zona gris —aceptar un atajo dudoso, callar ante una injusticia laboral o prometer más de lo que puedes cumplir—, pasar la decisión por estas cuatro preguntas despeja el camino en pocos minutos.
          </p>
          <ProtocolCard
            title="Brújula ética de las 4 virtudes ante decisiones difíciles"
            subtitle="Pasa cualquier dilema laboral, financiero o personal por estos cuatro filtros antes de comprometerte"
            duration="3 min"
            intensity="Filtro ético"
            accentColor="slate"
            steps={[
              {
                label: "Sabiduría práctica (Phronesis)",
                detail: "¿Qué es verdaderamente útil a largo plazo aquí y qué es puro ruido, ego o impulso pasajero?",
                cue: "Pregunta si el beneficio de hoy no te crea un problema mayor en seis meses.",
              },
              {
                label: "Coraje moral",
                detail: "¿Qué haría o diría en esta conversación si no me paralizara el miedo al rechazo o a la incomodidad breve?",
                cue: "El coraje estoico suele verse en hablar claro con respeto, no en gestos temerarios.",
              },
              {
                label: "Justicia y bien común",
                detail: "¿Es justo este acuerdo también para las personas afectadas que no están presentes en la sala?",
                cue: "Cumplir tu palabra y no trasladar costes ocultos a otros protege tu paz nocturna.",
              },
              {
                label: "Templanza (Medida justa)",
                detail: "¿Es suficiente con esto o estoy cayendo en exceso de trabajo, consumo, orgullo o revancha?",
                cue: "Saber detenerte a tiempo demuestra más dominio que empujar sin freno.",
              },
            ]}
            note="Los bienes externos son herramientas valiosas; tu palabra y tu carácter son el cimiento que las sostiene."
          />
          <MythVsEvidenceCard
            title="Usar técnicas de calma solo para imponerse o sacar ventaja injusta"
            mythLabel="Error frecuente"
            myth="«Mantener cara fría para presionar mejor en una negociación abusiva o ocultar condiciones clave a un cliente.»"
            consequence="Para el estoicismo clásico, la astucia desconectada de la justicia destruye la coherencia interior y deteriora vínculos y reputación a medio plazo."
            evidenceLabel="Práctica estoica sensata"
            evidence="Someter cada decisión relevante al equilibrio de las cuatro virtudes: firmeza sin engaño, claridad en condiciones y respeto mutuo."
            explanation="La tranquilidad duradera exige poder mirar tu propio comportamiento sin excusas ni vergüenza."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Elige una decisión pendiente de esta semana (un acuerdo comercial, una conversación postergada o un límite personal) y respóndela usando las cuatro preguntas cardinales."
            ]}
            solutionText={`Dilema: Un cliente pide recortar pruebas de calidad para entregar antes y cobrar el bono.\n- Sabiduría: Entregar con fallos generará soporte urgente y pérdida de confianza.\n- Coraje: Explicar el riesgo con franqueza aunque genere tensión inicial.\n- Justicia: Proteger al usuario final y al equipo que tendría que apagar el incendio.\n- Templanza: No sacrificar criterio profesional por una gratificación inmediata.`}
            solutionExplanation="Las cuatro virtudes operan como un filtro rápido y concreto cuando el cansancio o la presión invitan a tomar atajos."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-03" accentColor="slate" objective="Evaluar decisiones cotidianas mediante sabiduría, coraje, justicia y templanza." />

          {/* CAP 04 */}
          <h2 id="hechos-vs-juicios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-slate-700 shrink-0" /> 4. Separar hechos objetivos de juicios de valor añadidos (Marco Aurelio)
          </h2>
          <p>
            Marco Aurelio practicaba un ejercicio de higiene cognitiva sorprendentemente actual: describir cada acontecimiento de forma desnuda, quitándole todos los adjetivos dramáticos que la mente pega de forma automática. Decir &ldquo;el proyecto se retrasó siete días&rdquo; o &ldquo;se pinchó una rueda antes de salir&rdquo; recoge un hecho observable; añadir &ldquo;todo está arruinado, siempre tengo mala suerte y nadie me respeta&rdquo; es una capa interpretativa que multiplica el sufrimiento sin resolver nada.
          </p>
          <p>
            Epicteto lo resumió en una observación que siglos después inspiraría a los fundadores de la terapia cognitivo-conductual: no son los hechos los que nos perturban, sino el juicio que aceptamos sobre ellos. Entre la primera impresión automática (<em>phantasia</em>) y tu respuesta existe un segundo decisivo donde puedes retirar el asentimiento (<em>synkatathesis</em>): &ldquo;eres solo una impresión y no la realidad completa; voy a revisar primero los datos&rdquo;.
          </p>
          <DialogueCompareCard
            title="Filtrar la primera impresión: hecho desnudo frente a relato dramático"
            context="Un proveedor entrega un componente clave con una hora de retraso y desajusta tu mañana."
            beforeLabel="Impresión automática sin filtrar"
            beforeText={`«Es intolerable y catastrófico que siempre me hagan perder el tiempo. Ya me arruinaron el día entero, nunca se puede contar con nadie y voy a quedar fatal en todo.»`}
            afterLabel="Descripción física objetiva (Marco Aurelio)"
            afterText={`«El proveedor llegó a las 11:00 en lugar de las 10:00. Tengo un desfase de 60 minutos: aviso a la reunión de las 12:30, reordeno dos tareas breves y reviso la entrega en calma.»`}
            whyItWorks="La descripción seca elimina la alarma fisiológica innecesaria, conserva intacta tu capacidad de resolver y evita que un retraso puntual arruine las otras diez horas del día."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Confundir dramatismo verbal con realismo exigente"
            mythLabel="Error frecuente"
            myth="«No estoy exagerando, soy realista: que el envío se retrase al martes es un desastre absoluto.»"
            consequence="Etiquetar molestias manejables como tragedias dispara el mismo estrés físico y bloqueo mental que una emergencia grave."
            evidenceLabel="Práctica estoica sensata"
            evidence="Redactar el contratiempo como un periodista neutral sin adjetivos absolutos («siempre», «nunca», «horrible») y pasar directamente al ajuste operativo."
            explanation="La precisión descriptiva no minimiza el problema; simplemente desinfla el pánico para que puedas arreglarlo mejor."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Toma la queja principal que te ha irritado hoy y reescríbela en ≤ 12 palabras como si la anotara un cronista neutral sin adjetivos."
            ]}
            solutionText={`Relato inicial: «Mi jefe me destrozó el informe con correcciones absurdas, no valora mi esfuerzo.»\nHecho desnudo (≤ 12 palabras): «El informe volvió con tres comentarios de ajuste para entregar mañana.»`}
            solutionExplanation="Ver el evento en sus dimensiones físicas exactas reduce de inmediato la carga emocional y te devuelve el timón."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-04" accentColor="slate" objective="Practicar descripción física objetiva antes de aceptar juicios dramáticos." />

          {/* CAP 05 */}
          <h2 id="ciudadela-interior" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 5. La ciudadela interior: paz estable en medio del ruido externo
          </h2>
          <p>
            Muchas personas sueñan con retirarse a una cabaña silenciosa para encontrar serenidad, olvidando que viajan con la misma mente agitada a cualquier destino. Marco Aurelio escribió las <em>Meditaciones</em> en tiendas de campaña fronterizas rodeado de campañas militares, epidemias y intrigas políticas, recordándose a sí mismo que nadie tiene un retiro más tranquilo ni más accesible que el interior de su propio criterio bien ordenado.
          </p>
          <p>
            Llamó a ese espacio entrenado la <strong>ciudadela interior</strong>, y la comparó con un promontorio rocoso contra el que rompen las olas sin desplazarlo. Practicar este retiro no exige horas de silencio ni condiciones perfectas: basta aprender a realizar pausas deliberadas de sesenta segundos en medio de una jornada ruidosa para soltar la urgencia acumulada, comprobar tu postura y volver a la siguiente tarea útil con la cabeza despejada.
          </p>
          <ProtocolCard
            title="Retiro breve de la Ciudadela Interior en 60 segundos"
            subtitle="Pausa práctica en medio de tráfico, oficina ruidosa o encadenamiento de reuniones"
            duration="60 s"
            intensity="Micro-pausa"
            accentColor="slate"
            steps={[
              {
                label: "Detener el estímulo durante 15 segundos",
                detail: "Aparta la vista de la pantalla o bloquea el móvil, apoya ambos pies en el suelo y suelta hombros y mandíbula.",
                cue: "Dos exhalaciones largas bastan para cortar la inercia automática.",
              },
              {
                label: "Nombrar la virtud que requiere este instante",
                detail: "Pregúntate en silencio: «¿Qué me pide exactamente los próximos 20 minutos: paciencia, claridad, firmeza o escucha?»",
                cue: "Una sola palabra guía ordena mejor que diez propósitos vagos.",
              },
              {
                label: "Volver a una única acción presente",
                detail: "Retoma el siguiente paso concreto sin arrastrar mentalmente las diez tareas pendientes de la tarde.",
                cue: "Actuar en la tarea actual sin prisa reactiva es el verdadero refugio.",
              },
            ]}
            note="Las olas siguen golpeando el acantilado; tu entrenamiento no evita el viento, pero impide que arrastre tu criterio."
          />
          <MythVsEvidenceCard
            title="Posponer la serenidad hasta que cambie tu entorno"
            mythLabel="Error frecuente"
            myth="«Cuando cambie de empresa, termine esta obra o viva en el campo empezaré a estar tranquilo.»"
            consequence="La calma pospuesta indefinidamente nunca llega porque cada etapa vital nueva trae responsabilidades y fricciones distintas."
            evidenceLabel="Práctica estoica sensata"
            evidence="Entrenar micro-pausas de 60 segundos justo en la sala de espera, el transporte público o el escritorio desordenado de un martes cualquiera."
            explanation="Quien entrena calma únicamente en vacaciones queda desarmado al regresar a la rutina; la habilidad se forja en medio del ruido ordinario."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Elige un umbral cotidiano fijo (cruzar la puerta de casa, sentarte a comer o iniciar una videollamada) como recordatorio físico para hacer tu chequeo de ciudadela interior de 20 segundos."
            ]}
            solutionText={`Ancla elegida: Al sentarme a almorzar cada día.\nChequeo de 20 s: Dejar el teléfono boca abajo, respirar dos veces y soltar los pendientes de la mañana para comer con atención y volver despejado a la tarde.`}
            solutionExplanation="Pequeños retiros repetidos a lo largo de la jornada evitan que el estrés se acumule en bola de nieve hasta la noche."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Control, Virtud y Juicios"
            question="Según la dicotomía del control y el análisis de impresiones, ¿qué actitud resulta más coherente antes de una entrevista o examen decisivo?"
            options={[
              "Concentrarte al 100 % en tu preparación, honestidad y reposo previo, describiendo resultados ajenos con reserva serena",
              "Obsesionarte intentando garantizar qué pensará el tribunal evaluador",
              "Mostrar frialdad agresiva para no parecer vulnerable",
              "Dejar de prepararte diciendo que todo está escrito"
            ]}
            correctIndex={0}
            explanation="Exacto: esfuerzo íntegro en lo propio, desapego lúcido frente a la decisión externa."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-05" accentColor="slate" objective="Cultivar un punto de calma interior accesible en cualquier entorno ruidoso." />

          {/* CAP 06 */}
          <h2 id="premeditatio-malorum" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 6. Premeditatio malorum: visualizar contratiempos con serenidad, no con pánico
          </h2>
          <p>
            Lo que más nos desestabiliza de un contratiempo suele ser la sorpresa, no el problema en sí. Séneca aconsejaba ensayar de forma breve y calmada qué dificultades razonables pueden aparecer antes de un viaje, una presentación o una jornada exigente —un fallo técnico, un retraso, un interlocutor impaciente— para llegar ya equipado con una solución práctica y la actitud serena que elegirás mantener.
          </p>
          <p>
            Esta práctica, llamada <em>premeditatio malorum</em>, funciona exactamente igual que un simulacro de evacuación o un respaldo en la nube: no pretende amargarte el presente, sino quitarte el miedo a lo imprevisto. Al combinarla con la cláusula de reserva (&ldquo;ejecutaré el plan A con esmero; si ocurre el obstáculo X, paso al plan B sin teatro&rdquo;), transformas la preocupación difusa en preparación concreta en menos de dos minutos.
          </p>
          <EditorialTemplateCard
            title="Ficha rápida de Premeditatio Malorum + Cláusula de Reserva"
            category="Preparación preventiva (2 min)"
            accentColor="slate"
            template={`COMPROMISO O EVENTO DE HOY:
[Ej. Demostración con cliente a las 11:00 / Viaje en tren]

1. CONTRATIEMPOS PROBABLES (máximo 2–3 realistas):
- Riesgo A: [Ej. Falla el proyector o el Wi-Fi de la sala]
- Riesgo B: [Ej. Alguien interrumpe con tono brusco o prisa]

2. PLAN B PRÁCTICO (lo que SÍ depende de mí preparar antes):
- Ante A → [Llevar presentación en PDF local + adaptador + datos móviles]
- Ante B → [Tener un resumen de 3 minutos listo y responder con tono pausado]

3. CLÁUSULA DE RESERVA:
«Me prepararé a fondo para lograr el objetivo, salvo que surja un factor externo; en ese caso me adaptaré con templanza y sin perder cortesía.»`}
            usageTip="Complétala de día en 2 minutos antes de eventos importantes y guarda la hoja; nunca la uses en la cama antes de dormir."
          />
          <MythVsEvidenceCard
            title="Confundir premeditatio malorum con rumiación ansiosa nocturna"
            mythLabel="Error frecuente"
            myth="«Me paso 40 minutos en la cama imaginando enfermedades o quiebras para estar preparado según Séneca.»"
            consequence="Eso es preocupación catastrofista sin salida práctica; eleva el cortisol, roba sueño y produce exactamente lo contrario a la calma estoica."
            evidenceLabel="Práctica estoica sensata"
            evidence="Limitar el ejercicio a 2 minutos diurnos enfocados en riesgos probables con plan B accionable y cerrar el cuaderno al terminar."
            explanation="El criterio de validación es simple: si tras el ejercicio te sientes más preparado y tranquilo, lo hiciste bien; si sales más asustado, era rumiación."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Antes de tu próximo compromiso importante de esta semana, escribe el tropiezo más probable en una línea y tu respaldo técnico o logístico en la segunda."
            ]}
            solutionText={`Compromiso: Reunión presencial fuera de oficina.\nTropiezo probable: Retraso en el transporte o cambio de sala a última hora.\nPlan B: Salir con 25 minutos de margen, llevar lectura en papel y el guion impreso por si no hay pantalla.`}
            solutionExplanation="Quien ya pensó el plan B en calma no entra en pánico ni busca culpables cuando el plan A tropieza."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-06" accentColor="slate" objective="Anticipar fricciones probables con planes de respaldo serenos." />

          {/* CAP 07 */}
          <h2 id="amor-fati-activo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-slate-700 shrink-0" /> 7. Amor fati activo frente a resignación pasiva ante lo inevitable
          </h2>
          <p>
            Pelear emocionalmente contra un hecho que ya ocurrió equivale a enfadarse con la lluvia por haber mojado el patio ayer: consume energía real sin alterar un milímetro el pasado. La actitud que más tarde se resumió como <strong>amor fati</strong> —amar el destino en sentido activo— consiste en aceptar sin engaños el tablero real que tienes hoy delante y convertir ese contratiempo en materia prima para el siguiente paso constructivo.
          </p>
          <p>
            Marco Aurelio lo expresó con claridad inolvidable: la mente adapta y convierte en propósito propio aquello que parecía estorbarla, de modo que el obstáculo en el camino se convierte en el camino. Aceptar el dato presente no significa aprobar injusticias ni cruzarse de brazos; significa dejar de gastar días negando lo irreversible para dirigir toda tu fuerza a reparar, aprender o abrir una ruta nueva desde donde estás ahora.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Postura ante Revés</th>
                  <th className="p-3.5">Pensamiento Dominante</th>
                  <th className="p-3.5">Resultado Práctico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Negación / Queja</td><td className="p-3.5">&ldquo;Esto no debería haber pasado nunca&rdquo;</td><td className="p-3.5">Desgaste estéril y parálisis</td></tr>
                <tr><td className="p-3.5 font-bold">Resignación Pasiva</td><td className="p-3.5">&ldquo;No sirve de nada esforzarse&rdquo;</td><td className="p-3.5">Abandono y pasividad</td></tr>
                <tr><td className="p-3.5 font-bold">Amor Fati Activo</td><td className="p-3.5">&ldquo;Este es mi punto de partida hoy; ¿qué construyo?&rdquo;</td><td className="p-3.5">Adaptación lúcida y avance firme</td></tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Ante un cambio irreversible de reglas o la cancelación de un proyecto"
            context="Un cliente principal cancela un contrato anual de forma inesperada o la empresa cambia de estrategia el viernes."
            beforeLabel="Negación prolongada o resignación"
            beforeText={`«Esto es injustísimo, después de todo lo que trabajé no debería haber pasado. Paso tres días repasando correos viejos enfadado porque ahora todo mi trimestre está perdido.»`}
            afterLabel="Amor fati activo"
            afterText={`«El contrato terminó; es un hecho cerrado. Me doy media hora para procesar el golpe y abro el tablero: esta baja me obliga a diversificar clientes para no depender nunca más del 60 % de una sola cuenta.»`}
            whyItWorks="Ahorra días de desgaste contra un pasado inamovible y convierte la herida en una mejora estructural que protege tu futuro."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Desperdiciar días enteros repitiendo «esto no tendría que haber pasado»"
            mythLabel="Error frecuente"
            myth="«Lunes, martes y miércoles enfadado porque cambiaron las condiciones el viernes pasado.»"
            consequence="La resistencia mental frente a un hecho consumado agota la creatividad y te hace llegar tarde cuando otros ya se adaptaron."
            evidenceLabel="Práctica estoica sensata"
            evidence="Concederte un espacio breve y honesto de frustración y abrir enseguida la pregunta operativa: «Con las reglas nuevas sobre la mesa, ¿cuál es mi mejor jugada hoy?»."
            explanation="Cuanto antes reconoces el tablero real, antes recuperas margen de maniobra."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Piensa en un revés reciente que ya no puedes deshacer y responde por escrito qué habilidad, límite o ajuste de sistema te permite construir hoy."
            ]}
            solutionText={`Revés: Un vuelo cancelado me hizo perder la primera mañana de un congreso.\nAjuste útil: Aproveché las tres horas en el aeropuerto para redactar dos propuestas atrasadas y aprendí a viajar la tarde anterior cuando la primera cita es crítica.`}
            solutionExplanation="Transformar contratiempos cerrados en aprendizaje concreto fortalece tu criterio sin caer en optimismo ingenuo."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-07" accentColor="slate" objective="Usar hechos irreversibles como punto de partida para nuevas soluciones." />

          {/* CAP 08 */}
          <h2 id="manejo-ira-seneca" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-slate-700 shrink-0" /> 8. Manejo de la ira y la ofensa según Séneca (la demora como remedio)
          </h2>
          <p>
            En su tratado <em>Sobre la ira</em>, Séneca definió la rabia como una &ldquo;locura pasajera&rdquo; que siempre inflige un daño mayor a quien la sufre que el agravio original. Cuando contestas un correo incendiario en el minuto uno o entras al choque en el tráfico, cedes tu discernimiento justo cuando más lo necesitas. Su antídoto principal cabe en una sola palabra: <strong>demora</strong>. Pedir a la ira que espere no busca reprimir límites, sino impedir que la ceguera emocional decida por ti.
          </p>
          <p>
            Epicteto complementa este enfoque con su imagen de las <strong>dos asas</strong>: toda situación tensa tiene un asa por la que no se puede cargar (el rencor: &ldquo;qué injusto y desconsiderado es mi hermano o mi colega&rdquo;) y otra asa manejable (el vínculo y el acuerdo práctico: &ldquo;seguimos compartiendo proyecto o familia; veamos qué regla concreta evitamos repetir&rdquo;). Corregir un límite en frío resulta diez veces más firme que estallar en caliente.
          </p>
          <DialogueCompareCard
            title="Aplicar el remedio de la demora y las dos asas ante un mensaje áspero"
            context="Recibes un correo con tono acusatorio culpándote en copia de un retraso ajeno."
            beforeLabel="Réplica inmediata desde la ira"
            beforeText={`«Te equivocas por completo y es una falta de respeto poner a dirección en copia sin leer el hilo. El retraso fue de tu área hace diez días, así que antes de acusar aprende a revisar tus datos.»`}
            afterLabel="Demora de 2 horas + firmeza en frío"
            afterText={`«Gracias por señalar el estado del hito. Para alinear el calendario, comparto el registro de entregas: el archivo quedó enviado el día 12 y estamos listos para cerrar en cuanto se apruebe la revisión pendiente. Propongo 10 minutos mañana a las 10:00 para desbloquearlo.»`}
            whyItWorks="Defiende los hechos con datos irrebatibles sin bajar al barro personal; protege tu credibilidad ante todos los destinatarios y acelera la solución."
            accentColor="slate"
          />
          <ProtocolCard
            title="Protocolo de Séneca para desactivar la ira antes de responder"
            subtitle="Tres pasos concretos cuando sientes el pulso acelerado por una ofensa o descortesía"
            duration="1 h – 24 h"
            intensity="Contención"
            accentColor="slate"
            steps={[
              {
                label: "Imponer demora obligatoria",
                detail: "Si no hay peligro físico inmediato, guarda el borrador sin enviar al menos una hora —o hasta mañana por la mañana—.",
                cue: "Pasada una hora, la mayoría de las réplicas mordaces revelan lo innecesarias que eran.",
              },
              {
                label: "Cambiar al asa manejable",
                detail: "Recuerda cuántas veces tú mismo actuaste con torpeza o prisa sin mala fe y separa el comportamiento del ataque a la persona.",
                cue: "La prisa ajena rara vez es una conspiración personal contra ti.",
              },
              {
                label: "Fijar el límite en frío y con brevedad",
                detail: "Comunica el dato, la expectativa clara o el límite profesional en tres frases serenas, sin sarcasmo ni deseo de revancha.",
                cue: "Firmeza tranquila impone mucho más respeto que subir la voz.",
              },
            ]}
          />
          <MythVsEvidenceCard
            title="Creer que responder mordazmente a un insulto demuestra carácter"
            mythLabel="Error frecuente"
            myth="«Si no devuelvo un zasca inmediato en comentarios o en la reunión, van a pensar que soy débil.»"
            consequence="Prolonga conflictos estériles, te hace perder foco durante horas y deteriora tu propia reputación al mismo nivel que el provocador."
            evidenceLabel="Práctica estoica sensata"
            evidence="Elegir una aclaración serena de una línea o el silencio elegante que desactiva el espectáculo sin ceder tu tranquilidad."
            explanation="Como señalaba Marco Aurelio, la mejor manera de defenderte de una conducta torpe es no parecerte a ella."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Aplica el remedio de la demora durante los próximos 7 días: pospón ≥ 60 minutos cualquier respuesta escrita a un mensaje que te haya generado rabia o irritación."
            ]}
            solutionText={`Regla operativa: Escribir el descargo en una nota vacía sin destinatario, cerrar la ventana 60 minutos y redactar después la versión definitiva de 3 líneas orientada a hechos y acuerdo.`}
            solutionExplanation="El tiempo enfría el pico de adrenalina y devuelve a tu respuesta precisión y elegancia."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-08" accentColor="slate" objective="Desactivar respuestas impulsivas de ira mediante demora deliberada." />

          {/* CAP 09 */}
          <h2 id="vista-desde-arriba" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-slate-700 shrink-0" /> 9. La vista desde arriba: reescalar problemas cotidianos en perspectiva
          </h2>
          <p>
            Cuando miras una mancha a dos centímetros de los ojos parece cubrir la habitación entera. Lo mismo ocurre con una crítica áspera en redes, un roce en una reunión o un error burocrático menor: pegados al instante presente, consumen toda nuestra atención. Marco Aurelio practicaba la <strong>vista desde arriba</strong>, elevando mentalmente la perspectiva sobre su edificio, su ciudad, el continente y el paso de las décadas para devolver a cada molestia su escala real.
          </p>
          <p>
            Una traducción cotidiana inmediata de ese ejercicio consiste en aplicar un filtro temporal en tres niveles: ¿qué peso tendrá este episodio dentro de 10 días, dentro de 10 meses y dentro de 10 años? Si un disgusto ni siquiera figurará en tu memoria dentro de diez meses, no merece robar más de diez minutos de tu calma hoy. Al liberar espacio de lo trivial, recuperas energía para cuidar lo que sí permanece.
          </p>
          <ScenarioCompareCard
            title="Presupuesto emocional según la escala temporal del problema"
            subtitle="Ajusta la magnitud de tu reacción al tamaño verdadero del acontecimiento"
            accentColor="slate"
            scenarios={[
              {
                label: "Ruido pasajero (10 días)",
                badge: "≤ 5 min calma",
                tone: "slate",
                metrics: [
                  { label: "Ejemplo habitual", value: "Crítica en redes o cola" },
                  { label: "Peso en 10 meses", value: "Nulo (olvidado)" },
                  { label: "Acción recomendada", value: "Soltar y seguir" },
                ],
                summary: "No merece arruinar tu cena ni ocupar una sola conversación nocturna.",
              },
              {
                label: "Reto mediano (10 meses)",
                badge: "Resolver hoy",
                tone: "amber",
                metrics: [
                  { label: "Ejemplo habitual", value: "Bache laboral o gasto" },
                  { label: "Peso en 10 meses", value: "Lección superada" },
                  { label: "Acción recomendada", value: "Plan concreto" },
                ],
                summary: "Merece una hora de análisis sereno y un ajuste claro, no insomnio semanal.",
              },
              {
                label: "Asunto vital (10 años)",
                badge: "Atención plena",
                tone: "emerald",
                metrics: [
                  { label: "Ejemplo habitual", value: "Salud, familia, ética" },
                  { label: "Peso en 10 años", value: "Determinante" },
                  { label: "Acción recomendada", value: "Prioridad absoluta" },
                ],
                summary: "Aquí es donde sí conviene invertir tu mejor tiempo, cuidado y presencia.",
              },
            ]}
            takeaway="Reescalar tonterías no te vuelve indiferente: te libera para dedicarte con mucha más profundidad a las personas y proyectos que importan."
          />
          <MythVsEvidenceCard
            title="Confundir perspectiva amplia con nihilismo cínico"
            mythLabel="Error frecuente"
            myth="«Como dentro de cien años nadie recordará nada, da igual si cumplo bien o cómo trato a los demás.»"
            consequence="Convierte una técnica diseñada para reducir el ego herido en una excusa perezosa para el descuido y la falta de ética."
            evidenceLabel="Práctica estoica sensata"
            evidence="Usar la vista desde arriba para relativizar vanidades y ofensas menores, mientras refuerzas tu cuidado hacia tu familia, tu oficio y tus compromisos presentes."
            explanation="El estoicismo desinfla la importancia del prestigio pasajero precisamente para elevar la importancia de obrar bien hoy."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Toma una preocupación cotidiana que te incomoda ahora mismo, pásala por el filtro 10 días → 10 meses → 10 años y fija explícitamente cuántos minutos le vas a conceder hoy."
            ]}
            solutionText={`Preocupación: Un comentario irónico de un conocido durante una reunión.\nEn 10 días: Probablemente ya no influya en mi agenda.\nEn 10 meses: Ni recordaré la frase exacta.\nDecisión: Cero tiempo extra de rumiación; cierro el tema en 2 minutos.`}
            solutionExplanation="Asignar un presupuesto emocional proporcional evita gastar energía de asunto vital en fricciones pasajeras."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-09" accentColor="slate" objective="Relativizar fricciones menores mediante escala espacial y temporal." />

          {/* CAP 10 */}
          <h2 id="memento-mori" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 10. Memento mori aplicado hoy: claridad para priorizar lo esencial
          </h2>
          <p>
            Recordar con serenidad que nuestro tiempo es limitado —<em>memento mori</em>— no tiene nada de tristeza mórbida. Séneca observaba en <em>Sobre la brevedad de la vida</em> que somos extremadamente celosos de nuestro dinero pero regalamos años enteros a rencores triviales, compromisos por inercia y pantallas vacías, actuando como si tuviéramos una reserva infinita de tardes por delante.
          </p>
          <p>
            Cuando reconoces que tu salud actual, tus padres, tus amigos y el techo tranquilo bajo el que descansas son préstamos temporales y no derechos eternos, ocurre un giro inmediato hacia la gratitud presente. Dejas de postergar esa llamada afectuosa, esa disculpa pendiente o esa tarde compartida hasta que &ldquo;termine todo el trabajo&rdquo;, porque comprendes que el trabajo nunca termina y la vida transcurre en martes ordinarios.
          </p>
          <DialogueCompareCard
            title="Memento mori en la agenda: aplazar por inercia frente a presencia deliberada"
            context="Llevas dos meses queriendo visitar a tus padres o comer con un buen amigo, pero cada semana aparecen recados menores."
            beforeLabel="Ilusión de tiempo infinito"
            beforeText={`«Esta semana voy muy liado respondiendo correos y ordenando pendientes; ya les llamaré el mes que viene cuando tenga un fin de semana completamente libre.»`}
            afterLabel="Claridad y gratitud presente"
            afterText={`«Nadie garantiza que el mes que viene sea más tranquilo. Bloqueo hoy 20 minutos para llamar con calma y cerramos una comida este jueves aunque queden correos sin leer.»`}
            whyItWorks="Sustituye la espera pasiva de un hueco perfecto que nunca llega por un gesto concreto hoy, reduciendo arrepentimientos futuros."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Dar por sentado a las personas cercanas mientras priorizas urgencias menores"
            mythLabel="Error frecuente"
            myth="«Ellos saben que les quiero; ahora tengo que priorizar estas entregas y ya recuperaremos el tiempo después.»"
            consequence="Los vínculos se enfrían por descuido acumulativo y muchas conversaciones importantes se posponen hasta que ya no son posibles."
            evidenceLabel="Práctica estoica sensata"
            evidence="Tratar el tiempo con las personas que importan como una cita real en agenda, cuidando pequeños encuentros regulares en semanas normales."
            explanation="La conciencia serena de la finitud vuelve más cálido y atento cada encuentro ordinario."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Escribe el nombre de una persona importante a la que llevas semanas posponiendo escribir, llamar o visitar y da el primer paso hoy antes de acostarte."
            ]}
            solutionText={`Acción de hoy: Enviar un mensaje sincero a mi tío preguntando cómo está y proponer un café el sábado por la mañana.\nTiempo invertido: 2 minutos ahora, una hora de conversación real esta semana.`}
            solutionExplanation="Un gesto pequeño ejecutado hoy recupera vínculos que el ajetreo cotidiano iba desplazando."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Ejercicios Clásicos"
            question="¿Cómo practica un estoico la 'Premeditatio Malorum' y 'Amor Fati' de forma psicológicamente saludable?"
            options={[
              "Previendo brevemente contratiempos probables para tener un plan B práctico y aceptando hechos ya ocurridos para actuar con lucidez desde ellos",
              "Preocupándose ansiosamente cada noche por tragedias imposibles",
              "Resignándose sin mover un dedo ante problemas que sí tienen arreglo",
              "Respondiendo insultos al instante para hacerse respetar"
            ]}
            correctIndex={0}
            explanation="Correcto: preparación práctica sin ansiedad + aceptación activa orientada a la siguiente acción."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-10" accentColor="slate" objective="Usar la conciencia del tiempo finito para agradecer el presente y priorizar afectos." />

          {/* CAP 11 */}
          <h2 id="incomodidad-voluntaria" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-slate-700 shrink-0" /> 11. Incomodidad voluntaria sensata y segura para ampliar tu margen de calma
          </h2>
          <p>
            El entorno moderno nos ofrece temperatura constante, comida a domicilio en veinte minutos y entretenimiento inmediato ante el menor atisbo de aburrimiento. Aunque estas comodidades facilitan la vida, también vuelven frágil nuestra tolerancia a cualquier fricción: un retraso de diez minutos o un corte temporal de internet bastan para arruinarnos el humor. Séneca sugería dedicar unos días al año a una austeridad sencilla y segura para comprobar en carne propia: &ldquo;¿esto era lo que tanto temía perder?&rdquo;.
          </p>
          <p>
            La clave está en la palabra <strong>sensata</strong>. El objetivo jamás es castigar el cuerpo ni coleccionar hazañas extremas para publicarlas en internet, sino ensayar la templanza discreta en gestos cotidianos gratuitos: esperar veinticuatro horas antes de una compra impulsiva, caminar sin auriculares, cocinar algo muy simple sin pedir comida preparada o tolerar una espera sin mirar el teléfono. Descubrir que puedes estar tranquilo sin cada capricho inmediato te concede una libertad económica y mental enorme.
          </p>
          <ProtocolCard
            title="Práctica semanal de templanza e incomodidad segura"
            subtitle="Elige solo uno de estos gestos discretos por semana para entrenar margen de calma sin riesgos"
            duration="1 gesto / sem"
            intensity="Templanza"
            accentColor="slate"
            steps={[
              {
                label: "Pausa de 24 horas ante compras no esenciales",
                detail: "Cuando aparezca un capricho online, anótalo en una lista y espera un día entero antes de decidir si lo necesitas.",
                cue: "Comprobarás cuántas compras urgentes desaparecen solas al día siguiente.",
              },
              {
                label: "Comida sencilla preparada en casa",
                detail: "Sustituye un pedido impulsivo a domicilio por un plato básico y nutritivo hecho con tranquilidad.",
                cue: "Entrena gratitud por lo simple y ahorra presupuesto sin esfuerzo.",
              },
              {
                label: "Caminata o espera sin estímulo digital",
                detail: "Recorre 15 minutos a pie o espera tu turno sin auriculares ni redes sociales, observando el entorno en silencio.",
                cue: "Tolerar diez minutos de aburrimiento recupera tu capacidad de atención.",
              },
              {
                label: "Sábado de ayuno de entretenimiento pasivo",
                detail: "Dedica medio día a lectura, conversación o actividad manual manteniendo el teléfono fuera de alcance.",
                cue: "Hazlo en privado, sin comentarlo ni buscar medallas sociales.",
              },
            ]}
            note="Regla de seguridad: evita cualquier práctica que comprometa sueño, nutrición básica o condiciones médicas previas."
          />
          <MythVsEvidenceCard
            title="Convertir la austeridad filosófica en castigo extremo o exhibicionismo"
            mythLabel="Error frecuente"
            myth="«Presumir en redes de duchas heladas con fiebre o restricciones severas para demostrar disciplina.»"
            consequence="Daña la salud física y traiciona la discreción estoica, sustituyendo la libertad interior por vanidad."
            evidenceLabel="Práctica estoica sensata"
            evidence="Practicar pequeños ejercicios seguros de templanza cotidiana en privado, priorizando siempre salud y sentido común."
            explanation="Como advertía Epicteto, si practicas austeridad para que otros te aplaudan, ya no buscas libertad sino aprobación."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Elige esta semana una comodidad trivial prescindible (una compra impulsiva, el scroll automático en el sofá o quejarte durante una espera) y atraviesa esos 10 minutos con serenidad."
            ]}
            solutionText={`Experimento elegido: Esperar en la fila del banco y del supermercado sin sacar el móvil ni suspirar con impaciencia.\nObservación: A los tres minutos baja la prisa artificial y la espera se vuelve un breve descanso mental.`}
            solutionExplanation="Reducir tu dependencia del confort automático disminuye directamente el miedo a cambios económicos o imprevistos."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-11" accentColor="slate" objective="Practicar templanza discreta y segura ampliando tolerancia a pequeñas molestias." />

          {/* CAP 12 */}
          <h2 id="oikeiosis-servicio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-slate-700 shrink-0" /> 12. Oikeiosis y simpatía social: el bien común como deber estoico
          </h2>
          <p>
            A diferencia de ciertas versiones hiperindividualistas populares en internet, el estoicismo clásico siempre fue una filosofía profundamente social. Marco Aurelio recordaba que hemos nacido para cooperar &ldquo;como los pies, las manos, los párpados y los dientes de arriba y de abajo&rdquo;. El filósofo Hierocles ilustró este principio —llamado <strong>oikeiosis</strong>— mediante círculos concéntricos: la madurez consiste en acercar progresivamente hacia el centro el cuidado que sentimos por nosotros mismos, abarcando familia, colegas, vecinos y desconocidos.
          </p>
          <p>
            Esta perspectiva cambia radicalmente la convivencia laboral y vecinal. Cuando tratas con alguien impaciente, descuidado o difícil, puedes recordar la anotación matinal de Marco Aurelio: esa persona obra desde su propia confusión y cansancio, pero comparte la misma condición humana y la tarea conjunta requiere colaboración firme, no desprecio. Exigencia alta contigo mismo y paciencia justa con los fallos ajenos es la fórmula de convivencia más estable.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Círculo de Hierocles (Oikeiosis)</th>
                  <th className="p-3.5">Alcance</th>
                  <th className="p-3.5">Gesto Concreto Diario</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Círculo Interno</td><td className="p-3.5">Uno mismo y familia directa</td><td className="p-3.5">Cuidar salud, honestidad y escucha cercana</td></tr>
                <tr><td className="p-3.5 font-bold">Círculo Medio</td><td className="p-3.5">Amigos, compañeros y vecinos</td><td className="p-3.5">Colaborar sin chismes, cumplir palabra, apoyar</td></tr>
                <tr><td className="p-3.5 font-bold">Círculo Amplio</td><td className="p-3.5">Desconocidos y comunidad</td><td className="p-3.5">Trato cortés, respeto cívico, no dañar por atajo</td></tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Oikeiosis en la oficina: juicio superior frente a cooperación firme"
            context="Un compañero nuevo comete un error repetido que retrasa parte de tu entrega."
            beforeLabel="Superioridad moral y crítica a espaldas"
            beforeText={`«La gente de esta oficina es completamente irracional y descuidada; siempre tengo que arreglar los desastres de los demás porque nadie piensa con claridad como yo.»`}
            afterLabel="Exigencia propia + cooperación constructiva"
            afterText={`«Este paso suele confundir al principio. Dedico diez minutos a mostrarle el checklist de verificación y dejamos la regla documentada para que el equipo entero trabaje con menos fricción.»`}
            whyItWorks="Resuelve la causa raíz del fallo, fortalece la confianza del grupo y te ahorra el veneno diario del resentimiento."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Usar la filosofía para sentir superioridad moral sobre los demás"
            mythLabel="Error frecuente"
            myth="«Como leo a Séneca y controlo mis emociones, estoy por encima de la gente común que se queja.»"
            consequence="La arrogancia disfrazada de sabiduría aísla, vuelve insoportable el trato y contradice el corazón de la justicia estoica."
            evidenceLabel="Práctica estoica sensata"
            evidence="Aplicar el criterio más estricto a tus propios actos y ofrecer paciencia comprensiva, claridad y trato cortés hacia las imperfecciones ajenas."
            explanation="Si tu práctica filosófica no te vuelve más amable, justo y útil para quienes conviven contigo, necesita recalibrarse."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Realiza hoy un gesto útil, discreto y desinteresado hacia tu entorno laboral, familiar o vecinal sin mencionárselo a nadie."
            ]}
            solutionText={`Ejemplo práctico: Dejar ordenada una zona compartida de la oficina, preparar una guía breve para facilitar el arranque de un compañero nuevo o ceder el paso en el tráfico con calma real.`}
            solutionExplanation="Aterrizar la filosofía en pequeños actos de civismo diario convierte las ideas en carácter."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-12" accentColor="slate" objective="Practicar justicia y cooperación cívica ampliando círculos de cuidado." />

          {/* CAP 13 */}
          <h2 id="diario-matutino-nocturno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 13. Examen matutino y nocturno en un diario práctico de tres minutos
          </h2>
          <p>
            Las <em>Meditaciones</em> nunca se escribieron para publicarse: eran recordatorios privados que Marco Aurelio anotaba al amanecer o al cerrar el día para afinar su criterio antes de volver al trajín diario. Séneca, por su parte, practicaba cada noche al apagarse la luz un examen sereno de su jornada —qué había hecho bien, dónde había cedido a la prisa o al mal tono y qué corregiría mañana— con el tono de un buen entrenador, jamás con el de un juez cruel.
          </p>
          <p>
            El secreto para sostener este hábito durante meses es la <strong>brevedad radical</strong>. Dos minutos por la mañana bastan para prever una fricción probable y nombrar tu virtud guía; tres minutos por la noche bastan para responder tres preguntas fijas en cuatro o cinco líneas. La constancia de cinco líneas honestas cada día transforma tus reflejos mucho más que un ensayo literario perfecto abandonado en la primera semana.
          </p>
          <EditorialTemplateCard
            title="Diario Estoico de 5 Minutos (Mañana + Noche)"
            category="Rutina de libreta"
            accentColor="slate"
            template={`=== MAÑANA (2 minutos antes de abrir pantallas) ===
Fecha: [DD/MM/AAAA]
1. Reto o persona tensa probable hoy:
   → [Ej. Reunión de revisión de plazos a las 11:00]
2. Virtud guía elegida para hoy (sabiduría / coraje / justicia / templanza):
   → [Ej. Templanza y escucha paciente sin interrumpir]

=== NOCHE (3 minutos al cerrar la jornada) ===
3. ¿Qué hice hoy con calma, claridad o integridad?
   → [Ej. Mantuve el tono sereno y propuse un calendario realista]
4. ¿Dónde perdí foco, cedí a la prisa o añadí drama innecesario?
   → [Ej. Contesté cortante un mensaje a las 17:30 por cansancio]
5. ¿Qué único ajuste concreto aplicaré mañana si se repite?
   → [Ej. Pausar 15 minutos y beber agua antes de responder mensajes de última hora]`}
            usageTip="Deja una libreta pequeña y un bolígrafo junto a la cafetera o la mesita de noche; escribir a mano en ≤ 5 líneas reduce fricción y evita distracciones."
          />
          <MythVsEvidenceCard
            title="Convertir el diario en un ejercicio literario largo que abandonas al quinto día"
            mythLabel="Error frecuente"
            myth="«Voy a escribir dos páginas profundas cada noche analizando toda mi infancia y mis emociones.»"
            consequence="Ante el primer día de cansancio real, la hoja en blanco pesa demasiado y el hábito muere antes de cumplir dos semanas."
            evidenceLabel="Práctica estoica sensata"
            evidence="Mantener un formato fijo de 3 a 5 líneas breves cada día; si algún domingo quieres escribir más, es opcional, nunca obligatorio."
            explanation="La brevedad honesta y diaria supera siempre a la ambición literaria intermitente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Responde esta noche en exactamente tres líneas las preguntas nocturnas de Séneca sobre tu día de hoy."
            ]}
            solutionText={`1. Bien: Escuché completa la preocupación de un compañero antes de opinar.\n2. Desajuste: Revisé el correo tres veces durante una tarea importante y perdí el hilo.\n3. Ajuste mañana: Cerrar la pestaña de correo durante los primeros 60 minutos de la mañana.`}
            solutionExplanation="Tres minutos de revisión tranquila al cerrar la jornada corrigen más hábitos reactivos que leer cien citas sueltas."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-13" accentColor="slate" objective="Sostener un examen breve de mañana y noche orientando mejora continua." />

          {/* CAP 14 */}
          <h2 id="estoicismo-en-equipos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-slate-700 shrink-0" /> 14. Estoicismo en liderazgo, trabajo y relaciones bajo presión
          </h2>
          <p>
            El temple real de un equipo o de una relación se revela cuando algo sale mal: una caída del servicio, la pérdida de un cliente importante, un error humano costoso o un imprevisto familiar. En ese instante el impulso más común es buscar culpables a gritos o paralizarse por el pánico, lo que duplica el daño y bloquea la información necesaria para arreglar el problema.
          </p>
          <p>
            El liderazgo de inspiración estoica combina dos ingredientes que rara vez aparecen juntos: <strong>calidez empática hacia las personas</strong> y <strong>frialdad operativa frente al incidente</strong>. Reconoces sin rodeos el impacto para el cliente o el equipo, frenas el teatro de reproches mientras arde el fuego, ordenas las dos acciones inmediatas que sí dependen de vosotros y reservas el análisis de causa raíz para mañana con la cabeza despejada.
          </p>
          <ProtocolCard
            title="Protocolo de respuesta serena ante un incidente laboral grave"
            subtitle="Cómo liderar una crisis técnica, operativa o comercial sin pánico ni caza de culpables"
            duration="Primeros 30 min"
            intensity="Liderazgo"
            accentColor="slate"
            steps={[
              {
                label: "Estabilizar el tono del grupo",
                detail: "Frena la búsqueda de culpables en caliente: «Ahora solo nos interesa restaurar el servicio y proteger al cliente; mañana revisaremos el proceso.»",
                cue: "La serenidad visible de una sola persona suele desactivar el contagio de pánico.",
              },
              {
                label: "Separar hechos confirmados de suposiciones",
                detail: "Lista en tres puntos qué sabemos con certeza, qué impacto tiene ahora mismo y qué sigue pendiente de verificar.",
                cue: "Evita rumores internos y decisiones basadas en miedo.",
              },
              {
                label: "Comunicar con empatía clara y plan concreto",
                detail: "Avisa a clientes o dirección sin minimizar el problema: «Entendemos la urgencia; ya estamos ejecutando los pasos 1 y 2 y actualizamos a las 13:00.»",
                cue: "Transparencia puntual genera más confianza que prometer milagros.",
              },
              {
                label: "Cierre y mejora de sistema al día siguiente",
                detail: "Una vez resuelta la urgencia, analiza en calma qué fallo de proceso permitió el error y añade una barrera preventiva.",
                cue: "Auditar procesos, no humillar personas, hace al equipo más sólido.",
              },
            ]}
          />
          <MythVsEvidenceCard
            title="Confundir serenidad en crisis con indiferencia ante la urgencia ajena"
            mythLabel="Error frecuente"
            myth="«Decirle a un cliente o familiar angustiado: tranquilo, no es para tanto, todo pasa.»"
            consequence="Transmite desconexión y falta de cuidado, elevando la frustración de quien necesitaba sentirse escuchado."
            evidenceLabel="Práctica estoica sensata"
            evidence="Validar primero el impacto real con empatía directa y presentar enseguida los dos pasos concretos que ya están en marcha."
            explanation="Combinar trato humano cercano con ejecución serena ante el problema es el núcleo del liderazgo fiable."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "En el próximo imprevisto laboral o doméstico de esta semana, pronuncia en voz alta una frase de anclaje: «Hechos claros primero; veamos cuál es el siguiente paso útil ahora mismo»."
            ]}
            solutionText={`Escenario: Se cae el envío de un pedido importante a última hora.\nFrase en voz alta: «Entiendo el trastorno; comprobemos qué margen tenemos con el transportista alternativo y avisemos al cliente en 10 minutos con solución real.»`}
            solutionExplanation="Una sola voz estable suele reorientar toda la conversación del reproche hacia la reparación."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Austeridad, Comunidad y Diario"
            question="¿Qué rasgo diferencia al examen nocturno estoico de una autocrítica ansiosa antes de dormir?"
            options={[
              "Es breve (3 minutos), honesto y práctico: reconoce aciertos, identifica un ajuste concreto sin insultarte y cierra el día en paz",
              "Consiste en reprocharte cada fallo durante una hora en la cama",
              "Sirve para presumir en redes sociales de tu disciplina",
              "Evita mirar los errores propios culpando siempre al entorno"
            ]}
            correctIndex={0}
            explanation="Correcto: claridad serena y orientada al aprendizaje de mañana, sin culpa ni orgullo."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-14" accentColor="slate" objective="Liderar incidentes bajo presión con enfoque resolutivo y respeto mutuo." />

          {/* CAP 15 */}
          <h2 id="rutina-estoica-30-dias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-slate-700 shrink-0" /> 15. Rutina estoica moderna de 10 minutos al día durante 30 días
          </h2>
          <p>
            No necesitas vestir túnica, memorizar tratados en griego ni cambiar por completo tu agenda para llevar una práctica filosófica viva. Diez minutos repartidos en tres momentos naturales del día —tres al despertar, dos en una pausa de mediodía y cinco al cerrar la noche— bastan para que la dicotomía del control, la demora ante la ira y la separación entre hechos y juicios pasen de teoría leída a reflejo automático.
          </p>
          <p>
            Durante los próximos treinta días, mide tu avance con un indicador humilde y verificable: no cuántas citas conoces, sino cuántas veces lograste frenar una réplica impulsiva en el tráfico, soltar una queja sobre algo ajeno o tratar con mayor justicia a alguien cercano. La práctica discreta repetida cada día ordinario produce cambios mucho más profundos que un fin de semana de entusiasmo pasajero.
          </p>
          <InteractiveChecklistCard
            storageKey="estoicismo-rutina-10min"
            title="Rutina estoica diaria de 10 minutos (Reto de 30 días)"
            subtitle="Marca tus bloques diarios y reinícialos cada mañana para consolidar el reflejo"
            accentColor="slate"
            items={[
              { id: "rut-1", label: "Mañana (3 min): Diario breve antes de revisar mensajes", detail: "Anticipa una dificultad probable del día y elige tu virtud guía (sabiduría, coraje, justicia o templanza).", tag: "3 min" },
              { id: "rut-2", label: "Mañana (30 s): Filtro del arquero sobre tu prioridad número 1", detail: "Separa tu nivel de preparación (100 % tuyo) del resultado final (cláusula de reserva).", tag: "Control" },
              { id: "rut-3", label: "Mediodía (2 min): Pausa de la Ciudadela Interior", detail: "Al soltar el trabajo para comer, limpia cualquier juicio dramático y describe los hechos sin adjetivos.", tag: "2 min" },
              { id: "rut-4", label: "Tarde (en caliente): Regla de demora ante el primer roce", detail: "Pospón ≥ 60 minutos cualquier respuesta escrita redactada desde la irritación.", tag: "Demora" },
              { id: "rut-5", label: "Noche (3 min): Examen nocturno de Séneca en 3 líneas", detail: "Qué hice bien, dónde cedí a la prisa y qué único ajuste concreto pruebo mañana.", tag: "3 min" },
              { id: "rut-6", label: "Noche (2 min): Lectura pausada de 1–2 párrafos clásicos", detail: "Un pasaje breve de Epicteto, Séneca o Marco Aurelio, sin pantallas antes de dormir.", tag: "2 min" },
            ]}
          />
          <MythVsEvidenceCard
            title="Coleccionar citas filosóficas sin cambiar tu trato cotidiano"
            mythLabel="Error frecuente"
            myth="«Memorizar veinte frases de Marco Aurelio para compartirlas online y perder los nervios cinco minutos después en una fila.»"
            consequence="Convierte la filosofía en un disfraz intelectual que no mejora ni tu serenidad ni la vida de quienes te rodean."
            evidenceLabel="Práctica estoica sensata"
            evidence="Evaluar tu progreso únicamente por tu conducta en situaciones molestas reales: demoras, críticas, cansancio y convivencia diaria."
            explanation="El campo de entrenamiento verdadero no es el libro ni la pantalla, sino tu próximo contratiempo cotidiano."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Comprométete durante los próximos 14 días a cumplir exclusivamente dos piezas: los 5 minutos de diario (mañana y noche) y la regla de demora de 1 hora ante respuestas airadas."
            ]}
            solutionText={`Compromiso de 14 días:\n- Libreta física lista junto al café y la mesita de noche.\n- Al día 14 revisar las 14 entradas para comprobar en qué situaciones bajó mi nivel de reactividad.`}
            solutionExplanation="Dos semanas seguidas de práctica sencilla crean una línea base tangible de serenidad y claridad."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Filosofía Viva"
            question="¿Cuál es el mejor indicador real de que estás aplicando bien el estoicismo tras un mes de práctica?"
            options={[
              "Reaccionas con menor ira ante demoras o críticas, centras tu esfuerzo en lo que depende de ti y tratas con más justicia a quienes te rodean",
              "Dejas de sentir alegría o tristeza ante eventos importantes",
              "Memorizas treinta citas latinas sin cambiar tus hábitos",
              "Te aíslas de amigos y familia para no tener roces"
            ]}
            correctIndex={0}
            explanation="Correcto: menos reactividad estéril, más foco propio y mejor convivencia justa."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-15" accentColor="slate" objective="Consolidar una rutina práctica de 10 minutos diarios durante 30 días." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 6 Ejercicios y Plantillas de Estoicismo Práctico
          </h2>
          <p className="text-slate-600 mb-8">
            Hojas de trabajo y plantillas copiables para clasificar tu esfera de control, llevar tu diario mañana/noche, limpiar juicios dramáticos, preparar planes B con premeditatio malorum y reescalar preocupaciones diarias.
          </p>

          <EditorialTemplateCard
            title="1. Clasificador de Epicteto: ¿en qué columna cae tu preocupación?"
            category="Nivel: Principiante • Control"
            accentColor="slate"
            template={`PREOCUPACIÓN ACTUAL:
[Describe en una frase qué te está quitando calma hoy]

COLUMNA A — CONTROL DIRECTO (100 % depende de mí hoy):
- [Ej. Preparar mis argumentos con datos reales y dormir 7,5 h]
→ Acción inmediata hoy: [Paso concreto de ≤ 20 minutos]

COLUMNA B — INFLUENCIA PARCIAL (Metáfora del arquero):
- [Ej. Aprobación de propuesta / nota final del examen]
→ Cláusula de reserva: «Haré mi mejor disparo y aceptaré el resultado con serenidad.»

COLUMNA C — FUERA DE CONTROL (0 % depende de mí):
- [Ej. Opinión ajena, pasado cerrado, retrasos externos]
→ Decisión: Anotarlo como dato y soltar la queja durante las próximas 24 horas.`}
            usageTip="Rellénala cada vez que notes la cabeza dando vueltas a un problema; dedica el 90 % de tu jornada a la Columna A."
          />

          <EditorialTemplateCard
            title="2. Diario Estoico de 5 Minutos (Plantilla diaria)"
            category="Nivel: Principiante • Diario"
            accentColor="slate"
            template={`FECHA: [DD/MM/AAAA]

MAÑANA (2 min):
• Reto probable de hoy: [Ej. Reunión tensa de presupuestos a las 11:00]
• Virtud guía: [Ej. Templanza y escucha paciente]
• Prioridad bajo mi control: [Ej. Llevar tres opciones claras con cifras]

NOCHE (3 min):
• Lo que hice con integridad o calma: [Ej. Escuché sin interrumpir y resumí hechos]
• Dónde perdí control o actué por prisa: [Ej. Contesté defensivo a una crítica]
• Ajuste concreto para mañana: [Ej. Esperar 5 segundos en silencio antes de responder]`}
            usageTip="Copia este bloque en tu app de notas o en una libreta de bolsillo; complétalo siempre en menos de cinco minutos."
          />

          <EditorialTemplateCard
            title="3. Desarmador de juicios dramáticos (Hecho vs. Historia)"
            category="Nivel: Intermedio • Claridad"
            accentColor="slate"
            template={`1. PRIMERA IMPRESIÓN AUTOMÁTICA (la historia que cuenta el enfado):
«[Ej. El informe volvió con 3 correcciones; soy incapaz y nunca valoran mi trabajo.]»

2. ADJETIVOS Y ABSOLUTOS RETIRADOS:
[«incapaz», «nunca», «catastrófico», «siempre»]

3. HECHO FÍSICO DESNUDO (≤ 12 palabras, tono de periodista neutral):
«[Ej. El informe tiene 3 observaciones concretas para revisar antes del jueves.]»

4. SIGUIENTE PASO RACIONAL:
→ [Ej. Dedicar 35 minutos mañana a las 09:30 a incorporar los 3 cambios y pedir confirmación.]`}
            usageTip="Úsalo justo después de una crítica laboral, un retraso o un imprevisto económico antes de enviar mensajes o tomar decisiones."
          />

          <EditorialTemplateCard
            title="4. Lienzo de Premeditatio Malorum + Plan B"
            category="Nivel: Intermedio • Prevención"
            accentColor="slate"
            template={`ESCENARIO IMPORTANTE:
[Ej. Presentación clave fuera de oficina / Viaje / Negociación]

CONTRATIEMPOS PROBABLES (máximo 3):
1. [Ej. Proyector incompatible o fallo de red]
2. [Ej. Retraso de tráfico de 25 minutos]
3. [Ej. Pregunta difícil sobre presupuesto]

RESPALDO PRÁCTICO PREPARADO ANTES:
1. [Ej. PDF en USB + copia local en móvil + esquema en papel]
2. [Ej. Salir 30 minutos antes y llevar lectura breve]
3. [Ej. Llevar rango transparente de costes y alcance por fases]

ACTITUD COMPROMETIDA:
«Si ocurre cualquiera de los tres, activo el plan B con cortesía y sin teatralizar el problema.»`}
            usageTip="Dedícale exactamente 2 minutos la tarde anterior a un evento relevante; cierra el lienzo en cuanto el Plan B quede listo."
          />

          <EditorialTemplateCard
            title="5. Filtro ético de las 4 Virtudes ante dilemas grises"
            category="Nivel: Intermedio • Ética práctica"
            accentColor="slate"
            template={`DECISIÓN EN EVALUACIÓN:
[Describe en una línea la opción que estás considerando]

[ ] SABIDURÍA: ¿Aporta valor real a medio plazo o es solo alivio/ganancia de corto plazo?
    Notas: [____________________________________________]

[ ] CORAJE: ¿Estoy eligiendo esto por convicción o evitando una conversación incómoda?
    Notas: [____________________________________________]

[ ] JUSTICIA: ¿Sostendría este acuerdo con tranquilidad si todos los afectados conocieran cada detalle?
    Notas: [____________________________________________]

[ ] TEMPLANZA: ¿Respeta mi salud, descanso y medida justa sin caer en exceso?
    Notas: [____________________________________________]

VEREDICTO FINAL: [Aprobar tal cual / Ajustar condiciones / Descartar]`}
            usageTip="Si una opción falla de plano en justicia o sabiduría, revísala antes de firmar aunque parezca rentable a corto plazo."
          />

          <EditorialTemplateCard
            title="6. Evaluador temporal de importancia (10 días / 10 meses / 10 años)"
            category="Nivel: Intermedio-Avanzado • Perspectiva"
            accentColor="slate"
            template={`MOLESTIA O DILEMA DE HOY:
[Ej. Comentario áspero en un correo / Contratiempo logístico]

• IMPACTO EN 10 DÍAS: [¿Seguirá condicionando mi semana?]
• IMPACTO EN 10 MESES: [¿Recordaré siquiera cómo empezó este episodio?]
• IMPACTO EN 10 AÑOS: [¿Afecta a mi salud, mis vínculos o mi integridad?]

CLASIFICACIÓN Y PRESUPUESTO EMOCIONAL:
- Solo importa hoy / 10 días → Ruido pasajero (≤ 5 minutos de atención y pasar página).
- Importa en 10 meses → Asunto mediano (resolver en un bloque acotado esta semana).
- Importa en 10 años → Asunto vital (priorizar con atención plena y sin prisas).`}
            usageTip="Ten esta escala a mano al final de jornadas tensas para evitar llevar ruido pasajero a tus horas de descanso."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> Glosario de Estoicismo Práctico (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="slate" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-slate-700 shrink-0" /> Preguntas Frecuentes sobre Estoicismo Moderno
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-slate-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes filosóficas y recursos de estudio</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://plato.stanford.edu/entries/stoicism/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Stanford Encyclopedia of Philosophy — Stoicism <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://modernstoicism.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Modern Stoicism — Investigación psicológica aplicada y Stoic Week <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://iep.utm.edu/epictetu/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Internet Encyclopedia of Philosophy — Epicteto y la prohairesis <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Lleva el criterio estoico a decisiones y hábitos diarios:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/arquitectura-decisiones" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Arquitectura de Decisiones
                </Link>
                <Link href="/guias/habitos-productivos" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800 bg-slate-200 hover:bg-slate-300 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Hábitos Productivos
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-03-27" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="estoicismo-practico" category="crecimiento" />
      </main>
    </div>
  );
}
