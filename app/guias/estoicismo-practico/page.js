import Link from 'next/link';
import Image from 'next/image';
import {
  Anchor, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Compass, Activity, Shield, Target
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
    "dateModified": "2026-12-06",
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
              <div className="font-black text-white text-base">6 Scripts + Diario</div>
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
            <strong>Introducción:</strong> El lenguaje cotidiano distorsionó el adjetivo "estoico" reduciéndolo a aguantar dolor en silencio con cara impasible. Para los filósofos de la Stoa (Zenón, Epicteto, Séneca, Marco Aurelio), el estoicismo es una filosofía práctica centrada en entrenar claridad mental, justicia con los demás y serenidad ante lo inevitable.
          </p>
          <CodeBlock
            code={`// Distincion fundamental entre estoicismo real y caricatura
const estoicismo = {
  caricaturaFalsa: ["frialdad insensible", "egocentrismo frio", "resignacion pasiva"],
  filosofiaReal: ["claridad racional", "deber social activo", "serenidad con afecto sano"]
};
console.log(estoicismo.filosofiaReal);`}
            language="javascript"
            title="estoicismo_sin_caricaturas.js"
            output='["claridad racional","deber social activo","serenidad con afecto sano"]'
          />
          <CodeBlock
            code={`// Fin practico de la filosofia segun Seneca
const reglaSeneca = "No leemos filosofia para recitar citas brillantes en cenas, sino para vivir y tratar mejor hoy";
console.log(reglaSeneca);`}
            language="javascript"
            title="filosofia_como_herramienta.js"
          />
          <MistakeCard
            title="Usar la palabra 'estoico' como excusa para evitar pedir ayuda médica o afectiva"
            language="bash"
            wrongCode={`# "Un verdadero estoico nunca confiesa que esta sobrepasado ni va al psicologo"`}
            errorText="Confunde fortaleza moral con orgullo rígido dañino."
            fixedCode={`# Aplicar sabiduria practica: pedir consejo experto cuando una carga requiere ayuda clinica o tecnica`}
            explanation="Pedir ayuda temprana refleja sensatez y cuidado responsable."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Anota qué situación real de tu vida actual (trabajo, incertidumbre económica, trato familiar) quieres abordar con mayor serenidad este mes."
            ]}
            solutionCode={`// Ejemplo: "Dejar de gastar tardes furioso por decisiones ajenas en mi empresa y centrarme en mi trabajo y salidas".`}
            language="javascript"
            solutionExplanation="La filosofía antigua nació para resolver problemas concretos de la calle."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-01" accentColor="slate" objective="Distinguir la filosofía estoica activa del mito de la frialdad emocional." />

          {/* CAP 02 */}
          <h2 id="dicotomia-control" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-slate-700 shrink-0" /> 2. La dicotomía del control de Epicteto: dónde invertir tu energía diaria
          </h2>
          <p>
            <strong>Introducción:</strong> El Enquiridión de Epicteto abre con la idea central de todo el sistema: unas cosas dependen plenamente de nosotros (nuestros juicios, intenciones, deseos y acciones actuales) y otras no dependen de nosotros (pasado, clima, economía global, salud ajena o la opinión de otros).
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
          <CodeBlock
            code={`// Metafora del arquero estoico (Ciceron / Antipatro)
const metaforaArquero = {
  dependeDeTi: "entrenar arco, elegir flecha, apuntar sereno, soltar limpio",
  noDependeDeTi: "rafaga de viento repentina una vez salio la flecha"
};
console.log(metaforaArquero.dependeDeTi);`}
            language="javascript"
            title="metafora_arquero_estoico.js"
          />
          <CodeBlock
            code={`function filtrarPreocupacion(esControlableHoy) {
  return esControlableHoy ? "PLANIFICAR ACCION" : "ACEPTAR DATO Y SOLTAR";
}
console.log(filtrarPreocupacion(false));`}
            language="javascript"
            title="filtro_dicotomia_control.js"
            output="ACEPTAR DATO Y SOLTAR"
          />
          <MistakeCard
            title="Medir tu tranquilidad por aplausos externos o metas que no controlas completamente"
            language="bash"
            wrongCode={`# "Solo sere feliz si este cliente firma y todo el equipo piensa bien de mi"`}
            errorText="Entrega las llaves de tu paz mental a factores ajenos e impredecibles."
            fixedCode={`# Fijar el exito interno en haber preparado una propuesta honesta y completa hoy`}
            explanation="Cuando haces bien tu parte, ya ganaste tranquilidad pase lo que decida el cliente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Dibuja dos columnas frente a un problema que te quite sueño hoy: a la izquierda lo que SÍ depende de tu acción directa esta semana; a la derecha todo lo demás."
            ]}
            solutionCode={`// Tacha suavemente la columna derecha durante 24 horas y ejecuta el primer paso de la izquierda.`}
            language="javascript"
            solutionExplanation="Concentra toda tu energía donde sí produce efectos reales."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-02" accentColor="slate" objective="Aplicar la dicotomía del control y la metáfora del arquero en metas cotidianas." />

          {/* CAP 03 */}
          <h2 id="cuatro-virtudes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-slate-700 shrink-0" /> 3. Las cuatro virtudes cardinales: sabiduría, justicia, coraje y templanza
          </h2>
          <p>
            <strong>Introducción:</strong> Sin una brújula ética, la calma puede usarse para fines egoístas. Todo el estoicismo se apoya en cuatro cualidades entrenables ante cualquier dilema: <strong>Sabiduría práctica</strong> (elegir bien), <strong>Coraje</strong> (actuar pese al miedo), <strong>Justicia</strong> (respetar el bien común) y <strong>Templanza</strong> (medida justa).
          </p>
          <CodeBlock
            code={`const cuatroVirtudes = {
  sabiduria: "¿Que es verdaderamente util y que es ruido pasajero?",
  coraje: "¿Que haria aqui si no me paralizara el miedo al rechazo?",
  justicia: "¿Es justo este trato tambien para quien no puede defenderse?",
  templanza: "¿Es suficiente o estoy cayendo en exceso por impulso?"
};
console.log("Brújula ética:", Object.keys(cuatroVirtudes).length + " virtudes");`}
            language="javascript"
            title="cuatro_virtudes_cardinales.js"
            output="Brújula ética: 4 virtudes"
          />
          <CodeBlock
            code={`// Indiferentes preferidos vs caracter
const escalaEstoica = "El dinero, titulo o fama son herramientas utiles; tu integridad y palabra son el cimiento.";
console.log(escalaEstoica);`}
            language="javascript"
            title="indiferentes_preferidos.js"
          />
          <MistakeCard
            title="Usar técnicas de serenidad solo para ganar más dinero o discusiones pisando a otros"
            language="bash"
            wrongCode={`# Mantener cara fria para engañar mejor en una venta abusiva`}
            errorText="Para un estoico clásico, la astucia sin justicia destruye la coherencia interior."
            fixedCode={`# Someter toda decision dificil a la pregunta de justicia y respeto mutuo`}
            explanation="La verdadera paz mental exige poder mirar tu propio reflejo sin vergüenza."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Ante una decisión pendiente de esta semana, pásala por las cuatro preguntas cardinales antes de contestar."
            ]}
            solutionCode={`// Ejemplo: rechazar una comision dudosa aunque pague bien -> fortalece justicia y paz nocturna.`}
            language="javascript"
            solutionExplanation="Las cuatro virtudes funcionan como filtro rápido en decisiones grises."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-03" accentColor="slate" objective="Evaluar decisiones cotidianas mediante sabiduría, coraje, justicia y templanza." />

          {/* CAP 04 */}
          <h2 id="hechos-vs-juicios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-slate-700 shrink-0" /> 4. Separar hechos objetivos de juicios de valor añadidos (Marco Aurelio)
          </h2>
          <p>
            <strong>Introducción:</strong> Marco Aurelio recomendaba describir los eventos de forma desnuda, quitándoles adornos trágicos. Decir "mi proyecto se retrasó una semana" es un hecho; añadir "todo está arruinado y nunca levantaré cabeza" es un juicio que tú añades encima.
          </p>
          <CodeBlock
            code={`// Filtro estoico entre Impresion y Asentimiento
function limpiarImpresion(eventoBruto, adjetivosDramaticos) {
  return {
    hechoDesnudo: eventoBruto,
    juicioRetirado: adjetivosDramaticos,
    evaluacionObjetiva: "Contratiempo concreto gestionable paso a paso"
  };
}
console.log(limpiarImpresion("Se pincho una rueda antes del viaje", "Siempre tengo pesima suerte, dia arruinado"));`}
            language="javascript"
            title="separar_hecho_y_juicio.js"
          />
          <CodeBlock
            code={`// Frase de Epicteto sobre la percepcion
const epictetoBase = "No son los hechos los que perturban a las personas, sino los juicios que añadimos sobre los hechos.";
console.log(epictetoBase);`}
            language="javascript"
            title="maxima_epicteto_juicios.js"
          />
          <MistakeCard
            title="Llamar 'realismo' a exagerar catástrofes emocionales en cada contratiempo"
            language="bash"
            wrongCode={`# "Es horrible, catastrofico e intolerable que el proveedor llegara 1 hora tarde"`}
            errorText="Etiquetar molestias menores como tragedias dispara el mismo estrés físico que una amenaza real."
            fixedCode={`# Descripcion seca: "El proveedor llego a las 11:00 en vez de las 10:00; ajusto agenda de tarde"`}
            explanation="La precisión descriptiva desinfla el drama inútil al instante."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Toma la queja principal de tu día y reescríbela en máximo 12 palabras como si la redactara un periodista neutral sin adjetivos."
            ]}
            solutionCode={`// "El envio se pospuso al martes." (Cero adjetivos catastrofistas añadidos).`}
            language="javascript"
            solutionExplanation="Ver los hechos desnudos reduce a la mitad la carga emocional."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-04" accentColor="slate" objective="Practicar descripción física objetiva antes de aceptar juicios dramáticos." />

          {/* CAP 05 */}
          <h2 id="ciudadela-interior" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 5. La ciudadela interior: paz estable en medio del ruido externo
          </h2>
          <p>
            <strong>Introducción:</strong> Marco Aurelio escribía sus reflexiones en tiendas de campaña fronterizas llenas de ruido y crisis políticas, recordándose que nadie necesita huir a una montaña aislada para recuperar paz: basta retirarse unos segundos hacia el propio criterio claro.
          </p>
          <CodeBlock
            code={`// Retiro breve de 60 segundos en medio de un dia intenso
const retiroInterior = [
  "1. Pausar un minuto sin pantallas",
  "2. Recordar: '¿Que requiere de mi este instante: serenidad, paciencia o firmeza?'",
  "3. Volver a la siguiente tarea util sin cargar con las diez anteriores"
];
console.log(retiroInterior[1]);`}
            language="javascript"
            title="ciudadela_interior_60s.js"
          />
          <CodeBlock
            code={`// Metafora del acantilado ante oleaje externo
const acantilado = "Las olas rompen alrededor; permanecer sereno no evita el viento, pero evita hundir tu criterio";
console.log(acantilado);`}
            language="javascript"
            title="metafora_acantilado_calma.js"
          />
          <MistakeCard
            title="Esperar a cambiar de trabajo, ciudad o año para empezar a practicar tranquilidad"
            language="bash"
            wrongCode={`# "Cuando tenga cero problemas y viva en el campo sere tranquilo"`}
            errorText="La tranquilidad pospuesta indefinidamente nunca llega porque todo escenario humano trae fricciones nuevas."
            fixedCode={`# Entrenar 60 segundos de claridad justo en la sala de espera o en el escritorio de hoy`}
            explanation="La calma se entrena en tráfico y martes ordinarios, no solo en vacaciones."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Elige un umbral cotidiano (cruzar una puerta, sentarte en el transporte) como señal para hacer un chequeo de ciudadela interior de 20 segundos."
            ]}
            solutionCode={`// "Al sentarme a comer, suelto urgencias de la mañana y vuelvo al presente."`}
            language="javascript"
            solutionExplanation="Pequeños retiros frecuentes mantienen limpia la mente todo el día."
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
            <strong>Introducción:</strong> Séneca aconsejaba ensayar mentalmente de forma breve qué dificultades comunes pueden ocurrir hoy (un fallo técnico, alguien maleducado, un retraso) y recordar la virtud que usarás en ese caso. Quita el factor sorpresa y prepara planes de respaldo reales.
          </p>
          <CodeBlock
            code={`// Ensayo breve de 2 minutos orientado a solucion
function prepararContratiempo(riesgoPosible, respaldoPractico, virtudAplicar) {
  return {
    siOcurre: riesgoPosible,
    planB: respaldoPractico,
    actitud: virtudAplicar
  };
}
console.log(prepararContratiempo("Falla internet durante demo", "Tener slides en PDF local + anclaje movil", "Templanza y humor sereno"));`}
            language="javascript"
            title="premeditatio_malorum_util.js"
          />
          <CodeBlock
            code={`// Clausula de reserva estoica al iniciar proyectos
const clausulaReserva = "Me esforzare por lograrlo hoy, a menos que surja un obstaculo externo — en cuyo caso me adaptare.";
console.log(clausulaReserva);`}
            language="javascript"
            title="clausula_de_reserva.js"
          />
          <MistakeCard
            title="Confundir premeditatio malorum con pasarse la noche rumiando escenarios terribles con ansiedad"
            language="bash"
            wrongCode={`# Imaginar enfermedades graves 40 minutos en cama sin accion posible`}
            errorText="Eso es ansiedad catastrofista estéril, exactamente lo opuesto al ejercicio tranquilo y práctico de Séneca."
            fixedCode={`# Limitar a 2 min diurnos con pregunta concreta: "¿Si pasa X, que backup tengo?" y cerrar tema`}
            explanation="El objetivo es salir más preparado y tranquilo, nunca más asustado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Antes de tu próximo compromiso importante, define en dos líneas el tropiezo más probable y tu plan B técnico."
            ]}
            solutionCode={`// Ejemplo: "Si el tren se retrasa, llevo lectura y aviso 30 min antes desde la estacion con calma."`}
            language="javascript"
            solutionExplanation="Quien ya pensó el plan B no entra en pánico si el plan A tropieza."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-06" accentColor="slate" objective="Anticipar fricciones probables con planes de respaldo serenos." />

          {/* CAP 07 */}
          <h2 id="amor-fati-activo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-slate-700 shrink-0" /> 7. Amor fati activo frente a resignación pasiva ante lo inevitable
          </h2>
          <p>
            <strong>Introducción:</strong> Pelear contra el pasado ya ocurrido es como enfadarse con la lluvia por haber mojado la calle ayer. <strong>Amor fati</strong> significa aceptar con valentía los hechos reales del presente como la madera real que tienes hoy para tallar tu siguiente movimiento útil.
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
                <tr><td className="p-3.5 font-bold">Negación / Queja</td><td className="p-3.5">"Esto no debería haber pasado nunca"</td><td className="p-3.5">Desgaste estéril y parálisis</td></tr>
                <tr><td className="p-3.5 font-bold">Resignación Pasiva</td><td className="p-3.5">"No sirve de nada esforzarse"</td><td className="p-3.5">Abandono y pasividad</td></tr>
                <tr><td className="p-3.5 font-bold">Amor Fati Activo</td><td className="p-3.5">"Este es mi punto de partida hoy; ¿qué construyo?"</td><td className="p-3.5">Adaptación lúcida y avance firme</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// "El obstaculo en el camino se convierte en el camino" (Marco Aurelio)
function transformarContratiempo(hechoIrreversible) {
  return {
    aceptadoComoDato: hechoIrreversible,
    quePuedoAprenderOUtilizarHoy: "Entrena paciencia, corrige sistema o abre ruta nueva"
  };
}
console.log(transformarContratiempo("Vuelo cancelado por tormenta"));`}
            language="javascript"
            title="amor_fati_en_accion.js"
          />
          <CodeBlock
            code={`// Diferencia entre resignacion y aceptacion activa
const comparativa = {
  resignacionPasiva: "No hay nada que hacer, me rindo de brazos cruzados",
  aceptacionEstoica: "Asumo este punto de partida real y actúo con todas mis fuerzas desde aqui"
};
console.log(comparativa.aceptacionEstoica);`}
            language="javascript"
            title="aceptacion_vs_resignacion.js"
          />
          <MistakeCard
            title="Desperdiciar días enteros repitiendo 'no tendría que haber pasado esto'"
            language="bash"
            wrongCode={`# Lunes, martes y miercoles enfadado porque la empresa cambio reglas el viernes`}
            errorText="La negación del presente consume la energía necesaria para adaptarte antes que nadie."
            fixedCode={`# 15 minutos de duelo honesto -> abrir tablero: "¿Que opciones buenas tengo ahora con las reglas nuevas?"`}
            explanation="Cuanto antes aceptas el tablero actual, antes encuentras tu mejor jugada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Piensa en un revés reciente que ya no puedes deshacer y responde qué habilidad o ajuste práctico te ofrece hoy."
            ]}
            solutionCode={`// Ejemplo: "Perder ese cliente me obligo a diversificar fuentes de ingreso y no depender del 80 % de uno solo."`}
            language="javascript"
            solutionExplanation="Convertir contratiempos en aprendizaje blinda tu trayectoria."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-07" accentColor="slate" objective="Usar hechos irreversibles como punto de partida para nuevas soluciones." />

          {/* CAP 08 */}
          <h2 id="manejo-ira-seneca" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-slate-700 shrink-0" /> 8. Manejo de la ira y la ofensa según Séneca (la demora como remedio)
          </h2>
          <p>
            <strong>Introducción:</strong> En su tratado <em>Sobre la ira</em>, Séneca describe la rabia como una "locura pasajera" que siempre hace más daño a quien la padece que el agravio original. Su antídoto más famoso cabe en una palabra: <strong>demora</strong>. Esperar antes de castigar o replicar disuelve la ceguera emocional.
          </p>
          <CodeBlock
            code={`// Receta practica de Seneca ante una ofensa o descortesia
const antidotoIraSeneca = [
  "1. No contestar ni decidir nada hasta mañana si el tema admite espera",
  "2. Recordar cuantas veces tu mismo fallaste por prisa o torpeza sin maldad",
  "3. Corregir limites en frio con claridad, nunca por deseo de venganza"
];
console.log(antidotoIraSeneca[0]);`}
            language="javascript"
            title="remedio_seneca_demora.js"
          />
          <CodeBlock
            code={`// Principio de Epicteto de las 'dos asas' ante problemas familiares o laborales
const dosAsas = {
  asaImposible: "Tomar el problema por el lado del rencor ('que injusto es mi hermano')",
  asaManejable: "Tomarlo por el lado practico del vinculo ('sigue siendo mi hermano, busquemos acuerdo minimo')"
};
console.log(dosAsas.asaManejable);`}
            language="javascript"
            title="dos_asas_epicteto.js"
          />
          <MistakeCard
            title="Creer que responder mordazmente a un insulto te hace quedar fuerte"
            language="bash"
            wrongCode={`# Bajar al mismo barro de ataques personales en comentarios o chats`}
            errorText="Solo prolonga conflictos estériles y daña tu propia reputación y paz."
            fixedCode={`# Firmeza serena breve o silencio elegante que cierra el espectaculo`}
            explanation="La mejor réplica ante provocación barata es no ceder tu serenidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Aplica el remedio de la demora durante 7 días: pospón al menos 1 hora cualquier respuesta airada por chat, tráfico o trabajo."
            ]}
            solutionCode={`// Al pasar la primera hora, el 80 % de los mensajes agresivos que ibas a mandar ya te parecen innecesarios.`}
            language="javascript"
            solutionExplanation="El tiempo enfría el impulso y devuelve precisión."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-08" accentColor="slate" objective="Desactivar respuestas impulsivas de ira mediante demora deliberada." />

          {/* CAP 09 */}
          <h2 id="vista-desde-arriba" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-slate-700 shrink-0" /> 9. La vista desde arriba: reescalar problemas cotidianos en perspectiva
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando estás pegado a un disgusto menor parece ocupar toda tu vida. Marco Aurelio usaba el ejercicio imaginativo de elevar la mirada progresivamente sobre su ciudad, el continente y el paso del tiempo para devolver a cada contratiempo su tamaño real.
          </p>
          <CodeBlock
            code={`// Regla temporal 10 / 10 / 10 (y vista espacial)
function reescalarProblema(molestiaHoy) {
  return {
    problema: molestiaHoy,
    en10Dias: "¿Seguira ocupando mis pensamientos?",
    en10Meses: "¿Recordare siquiera como empezo?",
    en10Anos: "Casi seguramente irrelevante frente a salud y afectos"
  };
}
console.log(reescalarProblema("Critica aspera en redes sociales"));`}
            language="javascript"
            title="perspectiva_10_10_10.js"
          />
          <CodeBlock
            code={`// Zoom espacial rapido de 30 segundos
const zoomFuera = "Recordar que millones de personas viven historias similares bajo el mismo cielo relativiza el ego herido.";
console.log(zoomFuera);`}
            language="javascript"
            title="vista_desde_arriba.js"
          />
          <MistakeCard
            title="Usar la perspectiva cósmica para caer en nihilismo cínico ('nada importa')"
            language="bash"
            wrongCode={`# "Como todo es pasajero, da igual tratar mal o no esforzarse"`}
            errorText="Confunde relativizar molestias pequeñas con negar valor ético a las personas cercanas hoy."
            fixedCode={`# Soltar lo trivial (fama, discusiones tontas) para cuidar mucho mejor lo valioso (personas, obra, deber)`}
            explanation="Reescalar tonterías deja más espacio para amar y trabajar bien."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Pasa una preocupación cotidiana por el filtro 10 días / 10 meses / 10 años y decide cuánta emoción merece hoy."
            ]}
            solutionCode={`// Si en 10 meses no tendra importancia alguna, no merece mas de 10 minutos de disgusto hoy.`}
            language="javascript"
            solutionExplanation="Ajusta el tamaño de tu reacción al tamaño verdadero del evento."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-09" accentColor="slate" objective="Relativizar fricciones menores mediante escala espacial y temporal." />

          {/* CAP 10 */}
          <h2 id="memento-mori" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 10. Memento mori aplicado hoy: claridad para priorizar lo esencial
          </h2>
          <p>
            <strong>Introducción:</strong> Recordar con serenidad que nuestro tiempo es finito no busca tristeza mórbida, sino despertar gratitud y urgencia sensata: no postergar un abrazo, una disculpa o una conversación importante como si tuviéramos vidas infinitas de repuesto.
          </p>
          <CodeBlock
            code={`// Filtro diario de prioridad basado en finitud del tiempo
const filtroMementoMori = {
  siFueraTuUltimoAnoEnEstaEtapa: "¿En que tonterias dejarias de discutir hoy?",
  aQuienLlamariasEstaSemana: "Personas queridas pospuestas por exceso de prisas"
};
console.log(filtroMementoMori.aQuienLlamariasEstaSemana);`}
            language="javascript"
            title="memento_mori_prioridades.js"
          />
          <CodeBlock
            code={`// Agradecer lo ordinario antes de perderlo (visualizacion negativa breve de Epicteto)
const gratitudPresente = "Mirar hoy a tu familia, salud funcional y techo como tesoros temporales, no derechos permanentes";
console.log(gratitudPresente);`}
            language="javascript"
            title="gratitud_por_lo_ordinario.js"
          />
          <MistakeCard
            title="Dar por sentado indefinidamente a tus seres cercanos mientras priorizas trabajos triviales"
            language="bash"
            wrongCode={`# Aplazar seis meses la llamada o visita a tus padres o amigos por falta de "tiempo libre perfecto"`}
            errorText="El tiempo de calidad se construye en tardes normales, no cuando termine todo el trabajo."
            fixedCode={`# Llamar hoy 10 minutos o cerrar comida compartida esta semana`}
            explanation="Valorar el presente quita indiferencia y aumenta disfrute real."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Escribe el nombre de una persona importante a la que llevas semanas posponiendo escribir o visitar y hazlo hoy."
            ]}
            solutionCode={`// Un mensaje sincero de dos minutos recupera vinculos que el ajetreo iba enfriando.`}
            language="javascript"
            solutionExplanation="La finitud recordada con calma vuelve más cálido cada día."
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
            <strong>Introducción:</strong> Vivimos rodeados de climatización, comida instantánea y entretenimiento infinito. Séneca recomendaba practicar de vez en cuando austeridad voluntaria segura para comprobar en persona: "ah, si alguna vez pierdo lujos temporales, seguiría pudiendo estar tranquilo".
          </p>
          <CodeBlock
            code={`// Ejemplos sensatos y seguros de templanza cotidiana (sin extremos)
const incomodidadSensata = [
  "Cocinar comida muy sencilla un dia sin pedir delivery por capricho",
  "Caminar bajo lluvia suave o frio ligero bien abrigado en vez de quejarse",
  "Esperar 24h antes de comprar cualquier objeto no esencial",
  "Ayunar solo de redes sociales o entretenimiento pasivo un sabado entero"
];
console.log(incomodidadSensata.length);`}
            language="javascript"
            title="templanza_sensata_segura.js"
            output="4"
          />
          <MistakeCard
            title="Convertir la austeridad filosófica en castigos físicos peligrosos o exhibicionismo social"
            language="bash"
            wrongCode={`# Presumir en redes de duchas heladas extremas con fiebre o restricciones alimentarias severas`}
            errorText="Traiciona la discreción y la sabiduría práctica: daña la salud buscando aprobación externa."
            fixedCode={`# Practicar templanza discreta, saludable y segura sin alardear ante nadie`}
            explanation="Si presumes de tu austeridad, la haces por vanidad, no por libertad interior."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Elige esta semana una comodidad trivial prescindible (compra impulsiva, scroll de sofá, queja por espera) y obsérvate atravesar esos 10 minutos con calma."
            ]}
            solutionCode={`// Comprobar que no necesitas cada capricho inmediato para estar bien te da enorme libertad economica y mental.`}
            language="javascript"
            solutionExplanation="Menor dependencia del confort automático equivale a menor miedo al futuro."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-11" accentColor="slate" objective="Practicar templanza discreta y segura ampliando tolerancia a pequeñas molestias." />

          {/* CAP 12 */}
          <h2 id="oikeiosis-servicio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-slate-700 shrink-0" /> 12. Oikeiosis y simpatía social: el bien común como deber estoico
          </h2>
          <p>
            <strong>Introducción:</strong> A diferencia de versiones individualistas modernas, los estoicos consideraban que los seres humanos estamos hechos para cooperar ("como los dientes de arriba y de abajo", decía Marco Aurelio). El crecimiento personal sin utilidad para familia, vecinos o equipo queda incompleto.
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
          <CodeBlock
            code={`// Principio de cooperacion frente a resentimiento matinal
const fraseMarcoAurelio = "Hoy tratare con gente impaciente o dificil; obran asi por su propia confusion, pero comparten la misma humanidad y debemos cooperar.";
console.log(fraseMarcoAurelio.slice(0, 60));`}
            language="javascript"
            title="cooperacion_oikeiosis.js"
          />
          <MistakeCard
            title="Usar la filosofía para encerrarte en superioridad moral despreciando a quienes no la conocen"
            language="bash"
            wrongCode={`# "Toda la gente de mi oficina es ignorante e irracional comparada conmigo"`}
            errorText="La arrogancia es exactamente el vicio opuesto a la humildad y justicia estoicas."
            fixedCode={`# Aplicar exigencia contigo mismo y paciencia comprensiva hacia los fallos ajenos`}
            explanation="Marco Aurelio repetía: sé estricto contigo y indulgente con los demás."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Haz hoy un pequeño gesto útil anónimo o desinteresado hacia tu entorno laboral o vecinal sin mencionárselo a nadie."
            ]}
            solutionCode={`// Recoger algo compartido, facilitar un documento claro a un novato o ceder paso con amabilidad.`}
            language="javascript"
            solutionExplanation="Aterriza la filosofía en civismo cotidiano."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-12" accentColor="slate" objective="Practicar justicia y cooperación cívica ampliando círculos de cuidado." />

          {/* CAP 13 */}
          <h2 id="diario-matutino-nocturno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 13. Examen matutino y nocturno en un diario práctico de tres minutos
          </h2>
          <p>
            <strong>Introducción:</strong> Las <em>Meditaciones</em> eran notas privadas escritas por Marco Aurelio para recordarse principios antes de empezar y al acabar su jornada. Séneca practicaba cada noche un breve examen de conciencia sin autoflagelación para corregir rumbo al día siguiente.
          </p>
          <CodeBlock
            code={`// Plantilla de diario estoico total: 5 minutos al dia (2' mañana + 3' noche)
const diarioEstoico = {
  manana_2min: [
    "1. ¿Que dificultad o persona tensa podria encontrar hoy?",
    "2. ¿Con que virtud exacta quiero responder hoy?"
  ],
  noche_3min: [
    "1. ¿Que hice hoy con integridad o calma?",
    "2. ¿Donde perdi el control o actue por prisa?",
    "3. ¿Que hare distinto si se repite mañana?"
  ]
};
console.log("Preguntas totales:", diarioEstoico.manana_2min.length + diarioEstoico.noche_3min.length);`}
            language="javascript"
            title="diario_matutino_y_nocturno.js"
            output="Preguntas totales: 5"
          />
          <MistakeCard
            title="Escribir diarios grandilocuentes solo para posar de escritor y rendirte al quinto día"
            language="bash"
            wrongCode={`# Intentar redactar ensayos literarios de dos paginas cada noche`}
            errorText="La pereza ante la hoja larga rompe el hábito en menos de una semana."
            fixedCode={`# 3 a 5 lineas rapidas en libreta de bolsillo con formato fijo diario`}
            explanation="Brevedad honesta supera siempre a literatura extensa abandonada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Responde esta noche en tres líneas exactas las preguntas nocturnas de Séneca sobre tu día de hoy."
            ]}
            solutionCode={`// Ejemplo: "Bien: escuche sin interrumpir. Ajuste: conteste brusco a las 17:00. Mañana: pausar antes."`}
            language="javascript"
            solutionExplanation="Tres minutos de revisión al día corrigen más errores que cien libros."
          />
          <ChapterCompleteButton guideSlug="estoicismo-practico" chapterId="est-13" accentColor="slate" objective="Sostener un examen breve de mañana y noche orientando mejora continua." />

          {/* CAP 14 */}
          <h2 id="estoicismo-en-equipos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-slate-700 shrink-0" /> 14. Estoicismo en liderazgo, trabajo y relaciones bajo presión
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando llega un fallo técnico grave, caída de ventas o error humano en un proyecto, el instinto de buscar culpables paraliza a todo el equipo. Un enfoque estoico en liderazgo prioriza serenidad inmediata, reparación rápida y prevención justa sin teatro.
          </p>
          <CodeBlock
            code={`// Guion de respuesta serena ante incidente laboral grave
const protocoloIncidente = [
  "1. Frenar busqueda de culpables mientras arde el problema",
  "2. Fijar que depende de nosotros hoy para restaurar servicio o avisar claro al cliente",
  "3. Analizar mañana en calma causa raiz y ajuste de proceso"
];
console.log(protocoloIncidente.join(" | "));`}
            language="javascript"
            title="liderazgo_sereno_incidentes.js"
          />
          <MistakeCard
            title="Confundir calma en crisis con falta de implicación o frialdad ante la urgencia ajena"
            language="bash"
            wrongCode={`# Responder "tranquilo, todo da igual" a un cliente preocupado`}
            errorText="Suena indiferente y desatento ante un problema real del otro."
            fixedCode={`# Empatia clara + plan sereno: "Entiendo el impacto urgente; ya estamos aplicando pasos 1 y 2"`}
            explanation="Combinar calidez comprensiva con acción fría frente al problema es liderazgo sólido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "En el próximo problema inesperado de tu semana, adopta explícitamente el tono 'calma y siguiente paso concreto' ante quienes trabajan contigo."
            ]}
            solutionCode={`// La estabilidad de una sola persona suele frenar la reaccion en cadena de todo un grupo.`}
            language="javascript"
            solutionExplanation="Liderar con criterio se nota sobre todo cuando las cosas salen torcidas."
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
            <strong>Introducción:</strong> No necesitas cambiar tu vestuario ni memorizar tratados enteros. Diez minutos repartidos al despertar, en la pausa de media tarde y antes de dormir convierten estos principios en reflejos naturales ante cualquier contratiempo moderno.
          </p>
          <CodeBlock
            code={`// Rutina diaria realista de 10 minutos repartidos
const rutina10Min = {
  manana_3min: "Diario breve: 1 dificultad probable + virtud guia",
  mediodia_2min: "Chequeo ciudadela + separar hecho de juicio ante primer roce",
  noche_5min: "3 preguntas examen diario de Seneca + lectura de 2 paginas clasicas"
};
console.log(rutina10Min.manana_3min);`}
            language="javascript"
            title="rutina_estoica_10_min.js"
          />
          <MistakeCard
            title="Memorizar veinte frases de Marco Aurelio pero perder la paciencia en la primera cola del banco"
            language="bash"
            wrongCode={`# Citar filosofia en internet y gritarle al conductor de al lado cinco minutos despues`}
            errorText="La coherencia entre lectura y trato diario es la única prueba real."
            fixedCode={`# Medir progreso por cuantas veces lograste pausar y elegir bien en momentos molestos ordinarios`}
            explanation="El campo de entrenamiento está en tu rutina normal, no en las citas guardadas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Comprométete durante los próximos 14 días a cumplir los 5 minutos de diario mañana/noche y la regla de demora ante molestias."
            ]}
            solutionCode={`// Dos semanas seguidas crean una linea base clara de cuanto cambio tu nivel de paz semanal.`}
            language="javascript"
            solutionExplanation="Consistencia discreta diaria vence siempre al entusiasmo de un solo fin de semana."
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
            Herramientas en JavaScript y JSON para clasificar control, redactar diarios mañana/noche, aplicar premeditatio malorum y reescalar preocupaciones diarias.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Clasificador de Epicteto: ¿en qué columna cae tu preocupación?</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function clasificarControl(dependeDeTuAccionHoy, esResultadoExterno) {
  if (dependeDeTuAccionHoy && !esResultadoExterno) return "CONTROL DIRECTO: ejecutar paso hoy con excelencia";
  if (dependeDeTuAccionHoy && esResultadoExterno) return "PARCIAL: hacer tu parte al 100 % con clausula de reserva";
  return "FUERA DE CONTROL: aceptar como dato actual y soltar queja";
}
console.log(clasificarControl(true, true));`}
              language="javascript"
              title="proyecto_1_clasificador_control.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de Diario Estoico de 5 Minutos</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "manana_retoEsperado": "Reunion tensa de presupuestos a las 11:00",
  "manana_virtudGuia": "Templanza y escucha paciente",
  "noche_loBienHecho": "Mantuve calma y resumi hechos sin culpar",
  "noche_ajuste": "Escuchar 2 minutos mas antes de defender propuesta"
}`}
              language="json"
              title="proyecto_2_diario_5_min.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Desarmador de juicios dramáticos (Hecho vs Historia)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function limpiarImpresionDiaria(hechoFisico, fraseCatastrofica) {
  return {
    descartarJuicio: fraseCatastrofica,
    registroObjetivo: hechoFisico,
    accionRacional: "Elegir siguiente paso util sobre el hecho real"
  };
}
console.log(limpiarImpresionDiaria("El informe tuvo 3 correcciones", "Soy incapaz en este puesto"));`}
              language="javascript"
              title="proyecto_3_hecho_vs_juicio.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Ficha JSON de Premeditatio Malorum + Plan B</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "escenario": "Presentacion importante fuera de oficina",
  "contratiemposProbables": ["Proyector incompatible", "Retraso de trafico"],
  "respaldoTecnico": ["PDF en USB y movil", "Salir con 25 min margen"],
  "actitud": "Adaptarse rapido sin perder cortesia"
}`}
              language="json"
              title="proyecto_4_premeditatio_planb.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Filtro ético de las 4 Virtudes ante dilemas difíciles</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function evaluarDecisionVirtud(esSabia, requiereCorajeJusto, respetaJusticia, guardaTemplanza) {
  const aprobada = esSabia && requiereCorajeJusto && respetaJusticia && guardaTemplanza;
  return aprobada ? "Decision coherente con caracter integro" : "Revisar que virtud esta siendo sacrificada";
}
console.log(evaluarDecisionVirtud(true, true, true, true));`}
              language="javascript"
              title="proyecto_5_filtro_virtudes.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Evaluador temporal de importancia (10 días / 10 meses / 10 años)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function presupuestoEmocional(importaEn10Anos, importaEn10Meses) {
  if (importaEn10Anos) return "Asunto serio: atender con atencion plena y estrategia";
  if (importaEn10Meses) return "Asunto mediano: resolver hoy y pasar pagina";
  return "Ruido pasajero: no entregar mas de 5 minutos de calma";
}
console.log(presupuestoEmocional(false, false));`}
              language="javascript"
              title="proyecto_6_perspectiva_temporal.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> Glosario de Estoicismo Práctico (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

        <AuthorBox datePublished="2026-03-27" dateReviewed="2026-12-06" />
        <RelatedGuides currentSlug="estoicismo-practico" category="crecimiento" />
      </main>
    </div>
  );
}
