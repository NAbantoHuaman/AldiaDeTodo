import Link from 'next/link';
import Image from 'next/image';
import {
  Lightbulb, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Eye, Brain, Target, Compass
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ProtocolCard from '@/components/guias/ProtocolCard';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Lectura Eficaz y Retención desde Cero: Velocidad Real, SQ3R y Comprensión (2026)",
  description: "Guía práctica de lectura inteligente basada en evidencia en 15 capítulos: mitos frente a fisiología ocular real, fijaciones, regresiones, subvocalización, lectura adaptativa, inspección de 5 minutos, skimming/scanning, método SQ3R, notas marginales, lectura sintópica y 6 herramientas prácticas.",
  openGraph: {
    title: "Lectura Eficaz y Retención desde Cero: Velocidad Real, SQ3R y Comprensión (2026)",
    description: "Lee con mayor fluidez y recuerda de verdad lo que estudias mediante inspección previa, método SQ3R y notas vivas sin caer en mitos de 1.500 ppm.",
    url: "https://aldiadetodo.com/guias/lectura-veloz-retencion",
    type: "article",
    images: [{ url: '/images/guias/aprender.png' }]
  },
  alternates: { canonical: '/guias/lectura-veloz-retencion' },
};

const chapters = [
  { id: "01", label: "Ciencia real frente a mitos de leer a 1.500 palabras por minuto", href: "#ciencia-vs-mitos" },
  { id: "02", label: "Cómo leen tus ojos: fijaciones, movimientos sacádicos y campo visual", href: "#fisiologia-ocular" },
  { id: "03", label: "Reducir regresiones innecesarias usando guía visual (puntero)", href: "#reducir-regresiones" },
  { id: "04", label: "El papel real de la subvocalización: cuándo reducirla y cuándo conservarla", href: "#papel-subvocalizacion" },
  { id: "05", label: "Lectura adaptativa: no todo texto se lee a la misma velocidad", href: "#lectura-adaptativa" },
  { id: "06", label: "Inspección previa de 5 minutos (Mortimer Adler) antes de leer páginas", href: "#inspeccion-previa" },
  { id: "07", label: "Skimming y scanning estratégico sin autoengaño superficial", href: "#skimming-scanning" },
  { id: "08", label: "Método SQ3R aplicado a libros densos, manuales y apuntes técnicos", href: "#metodo-sq3r" },
  { id: "09", label: "El verdadero acelerador de velocidad: vocabulario y conocimiento previo", href: "#vocabulario-y-contexto" },
  { id: "10", label: "Notas marginales y síntesis cerrada para no olvidar en 48 horas", href: "#notas-marginales" },
  { id: "11", label: "Lectura sintópica: comparar tres libros del mismo tema en paralelo", href: "#lectura-sintopica" },
  { id: "12", label: "Papel frente a pantallas y descanso visual para lecturas largas", href: "#papel-vs-pantallas" },
  { id: "13", label: "Fichero mínimo de libros leídos que realmente vuelves a consultar", href: "#fichero-libros-vivo" },
  { id: "14", label: "El arte de abandonar libros flojos o fuera de momento sin culpa", href: "#abandonar-sin-culpa" },
  { id: "15", label: "Plan práctico de entrenamiento lector de 30 días sin obsesiones", href: "#plan-30-dias-lectura" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Ciencia Ocular y Velocidad Real",
    subtitle: "Desmontar promesas falsas, sacadas, puntero visual, subvocalización y velocidades",
    chapters: [
      { id: "lec-01", num: "01", label: "Ciencia vs mitos", href: "#ciencia-vs-mitos" },
      { id: "lec-02", num: "02", label: "Fisiología ocular", href: "#fisiologia-ocular" },
      { id: "lec-03", num: "03", label: "Evitar regresiones", href: "#reducir-regresiones" },
      { id: "lec-04", num: "04", label: "Subvocalización real", href: "#papel-subvocalizacion" },
      { id: "lec-05", num: "05", label: "Lectura adaptativa", href: "#lectura-adaptativa" },
    ],
  },
  {
    levelNumber: 2,
    title: "Comprensión y Método SQ3R",
    subtitle: "Inspección de 5 minutos, skimming útil, SQ3R, contexto léxico y márgenes",
    chapters: [
      { id: "lec-06", num: "06", label: "Inspección previa", href: "#inspeccion-previa" },
      { id: "lec-07", num: "07", label: "Skimming y scanning", href: "#skimming-scanning" },
      { id: "lec-08", num: "08", label: "Método SQ3R", href: "#metodo-sq3r" },
      { id: "lec-09", num: "09", label: "Contexto y léxico", href: "#vocabulario-y-contexto" },
      { id: "lec-10", num: "10", label: "Notas al margen", href: "#notas-marginales" },
    ],
  },
  {
    levelNumber: 3,
    title: "Síntesis, Pantallas y Filtro Lector",
    subtitle: "Lectura comparada, papel vs digital, fichas breves y criterio para filtrar títulos",
    chapters: [
      { id: "lec-11", num: "11", label: "Lectura sintópica", href: "#lectura-sintopica" },
      { id: "lec-12", num: "12", label: "Papel vs pantallas", href: "#papel-vs-pantallas" },
      { id: "lec-13", num: "13", label: "Fichero mínimo útil", href: "#fichero-libros-vivo" },
      { id: "lec-14", num: "14", label: "Filtrar libros", href: "#abandonar-sin-culpa" },
    ],
  },
  {
    levelNumber: 4,
    title: "Entrenamiento en 30 Días",
    subtitle: "Cómo leer más y entender mejor manteniendo el placer por leer",
    chapters: [
      { id: "lec-15", num: "15", label: "Plan 30 días", href: "#plan-30-dias-lectura" },
    ],
  },
];

const glossaryTerms = [
  { term: "Palabras por Minuto (PPM)", definition: "Métrica orientativa de velocidad lectora; un adulto promedio lee entre 200 y 300 ppm con buena comprensión.", example: "Superar ~500 ppm suele reducir comprensión en prosa densa" },
  { term: "Fijación Ocular", definition: "Breve pausa de ~200–250 ms en que el ojo se detiene sobre una palabra o grupo pequeño para captar letras.", example: "Solo procesamos texto durante las fijaciones" },
  { term: "Movimiento Sacádico", definition: "Salto rápido del ojo entre una fijación y la siguiente durante el cual prácticamente no extraemos detalle.", example: "Avanzar suave de bloque a bloque" },
  { term: "Regresión Visual", definition: "Retroceso involuntario de la mirada hacia palabras ya leídas minutos antes por distracción o falta de guía.", example: "Bajan usando dedo o bolígrafo como guía" },
  { term: "Subvocalización", definition: "Voz interna mental que pronuncia palabras al leer; ayuda a entender sintaxis compleja pero ralentiza textos fáciles si es lenta.", example: "Normal hasta ~350–400 ppm; clave en poesía o contratos" },
  { term: "Puntero Visual (Pacer)", definition: "Usar dedo, bolígrafo o tarjeta desplazándose suave bajo la línea para marcar ritmo constante y evitar saltos atrás.", example: "Aumenta fluidez un 15–25 % sin perder detalle" },
  { term: "Inspección Previa", definition: "Revisión de 5 minutos de índice, prólogo, conclusiones y subtítulos antes de leer el capítulo uno para saber qué busca el libro.", example: "Primer nivel serio de Mortimer Adler" },
  { term: "Skimming", definition: "Lectura rápida exploratoria de títulos, primeras y últimas frases de párrafo para captar estructura general de un texto.", example: "Decidir si un informe merece lectura completa" },
  { term: "Scanning", definition: "Barrido visual enfocado en localizar un dato concreto (una fecha, cifra, nombre o función) sin leer todo.", example: "Buscar una cifra fiscal dentro de una circular" },
  { term: "Método SQ3R", definition: "Sistema estructurado en 5 fases: Survey (Inspeccionar), Question (Preguntar), Read (Leer), Recite (Recitar cerrado), Review (Repasar).", example: "Ideal para oposiciones y libros técnicos" },
  { term: "Lectura Analítica", definition: "Lectura pausada y activa orientada a desarmar argumentos del autor, definir términos y evaluar pruebas.", example: "Se lee lento por elección consciente" },
  { term: "Lectura Sintópica", definition: "Comparar simultáneamente capítulos específicos de 2–4 libros distintos sobre una misma pregunta clave.", example: "Contrastar dos manuales de estadística" },
  { term: "Conocimiento Previo", definition: "Red de conceptos que ya conoces sobre el tema; es el predictor científico número uno de velocidad y comprensión lectora.", example: "Un médico lee historia clínica 3x más rápido que un novato" },
  { term: "RSVP (Rapid Serial Visual Presentation)", definition: "Apps que proyectan una palabra tras otra en un punto fijo; suelen cansar la vista e impedir volver a integrar el contexto.", example: "Poco útil para comprensión profunda" },
  { term: "Marginalia", definition: "Anotaciones breves, símbolos o preguntas propias en los márgenes del libro manteniendo diálogo activo.", example: "Escribir '?' junto a una afirmación sin prueba" },
  { term: "Regla 20-20-20 Visual", definition: "Cada 20 minutos mirando pantalla, mirar durante 20 segundos un punto lejano a al menos 6 metros (20 pies).", example: "Previene fatiga acomodativa en estudio largo" },
  { term: "Costo de Oportunidad Lector", definition: "Cada hora dedicada a terminar un libro mediocre por obligación es una hora quitada a una obra extraordinaria.", example: "Aplicar regla de las 50 páginas para filtrar" },
  { term: "Síntesis de 3 Ideas", definition: "Resumen breve escrito con libro cerrado al acabar un texto capturando tesis central, mejor ejemplo y acción propia.", example: "Dura 5 minutos y fija memoria meses" },
];

const faqs = [
  { q: "¿Es verdad que se puede leer a 1.200 o 2.000 palabras por minuto entendiendo todo igual?", a: "No. Los estudios de seguimiento ocular de Keith Rayner y Elizabeth Schotter en ciencia cognitiva muestran que los límites anatómicos de nuestra retina (fóvea) y procesamiento lingüístico sitúan la comprensión plena entre ~200 y ~450 ppm. Quien 'lee' a 1.500 ppm está haciendo skimming selectivo (ojear por encima), útil para filtrar, nunca para comprender detalles." },
  { q: "¿Debo eliminar por completo la voz mental (subvocalización) al leer?", a: "No siempre. La subvocalización ayuda a desambiguar frases complejas, contratos, código y textos técnicos. Intentar apagarla por la fuerza en un manual difícil suele hundir la comprensión. Lo útil es suavizarla solo al explorar textos sencillos o familiares." },
  { q: "¿Por qué usar el dedo o un bolígrafo debajo del renglón acelera tanto sin perder sentido?", a: "Porque el ojo humano tiende a hacer micro-saltos erráticos y regresiones innecesarias cuando la vista se fatiga. Dar un riel suave debajo de la línea estabiliza fijaciones y evita releer lo que acabas de entender." },
  { q: "¿Sirven las aplicaciones que muestran una palabra por segundo parpadeando en el centro?", a: "Pueden servir brevemente para artículos cortos muy simples, pero al eliminar la posibilidad de volver atrás un renglón ante una frase ambigua, reducen la comprensión profunda en textos técnicos o argumentativos." },
  { q: "¿Cuándo se justifica leer lento a propósito?", a: "Siempre que estés leyendo poesía, literatura cuidada, filosofía, cláusulas legales, código crítico o conceptos científicos nuevos. El objetivo no es batir récords de cronómetro, sino adaptar la marcha al terreno como en un coche." },
  { q: "¿Cómo recuerdo los libros de no ficción que leí hace seis meses?", a: "Haciendo tres pasos mínimos al acabar cada libro: esperar 2 días, escribir sin mirar el libro 3–5 ideas principales con tus palabras en una ficha única y anotar una pregunta o acción concreta que cambió en tu trabajo o vida." },
  { q: "¿Se retiene igual en lector de tinta electrónica / pantalla que en papel?", a: "Varios meta-análisis (como Delgado et al.) muestran una ligera ventaja del papel en comprensión profunda de textos informativos largos, en parte por las pistas espaciales ('estaba arriba a la página derecha') y cero distracciones de notificaciones. En pantallas ayuda usar bloques sin avisos, tinta electrónica o formato limpio." },
  { q: "¿Cómo saco tiempo para leer 20 libros al año sin trasnochar?", a: "Leer 20–25 minutos diarios a ritmo normal (~250 ppm) equivale a ~35 páginas por semana en libros breves o ~5.000 palabras al día: unos 12–18 libros al año sin prisas ni estrés." },
];

export default function LecturaVelozRetencionGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Lectura Eficaz y Retención desde Cero: Velocidad Real, SQ3R y Comprensión (2026)",
    "description": "Guía científica y práctica sobre lectura ágil y comprensión lectora en 15 capítulos: fisiología ocular, regresiones, SQ3R, notas y retención.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-05-18",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/lectura-veloz-retencion"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Lectura Eficaz y Retención' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Lightbulb className="w-3.5 h-3.5" /> Comprensión Real 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • SQ3R &amp; Sintópica • 6 Plantillas</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Lectura Eficaz y Retención: <span className="text-amber-400">Lee con Criterio, Recuerda Más</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo ganar fluidez lectora real sin caer en trucos imposibles de 2.000 ppm: reduce regresiones, inspecciona libros en 5 minutos, domina SQ3R y retén lo leído meses después.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Método</div>
              <div className="font-black text-amber-300 text-base">SQ3R + Inspección</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Rango Sano</div>
              <div className="font-black text-white text-base">250–450 PPM Reales</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Cuaderno Práctico</div>
              <div className="font-black text-white text-base">6 Modelos + Fichero</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/guias/aprender.png"
            alt="Lectura eficaz, método SQ3R y retención a largo plazo"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="lectura-veloz-retencion"
          levels={levels}
          accentColor="amber"
          title="Tu Ruta de Lectura Eficaz (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-amber-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-amber-700 bg-amber-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-amber-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-amber-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Modelos y Fichas</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-amber-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-amber-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-amber-700">

          {/* CAP 01 */}
          <h2 id="ciencia-vs-mitos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Eye className="w-8 h-8 text-amber-600 shrink-0" /> 1. Ciencia real frente a mitos de leer a 1.500 palabras por minuto
          </h2>
          <p>
            El mercado de cursos de «lectura ultrarrápida» promete con frecuencia devorar un ensayo de 300 páginas en veinte minutos reteniendo el 100 % del contenido. Sin embargo, la revisión exhaustiva de Keith Rayner, Elizabeth Schotter, Michael Masson, Mary Potter y Rebecca Treiman (2016) en ciencia cognitiva demostró que esas cifras chocan frontalmente con la anatomía ocular y el procesamiento del lenguaje: existe un compromiso ineludible entre velocidad extrema y precisión comprensiva. El verdadero cuello de botella al leer no es qué tan rápido puedes mover los ojos por la hoja, sino cuánto tarda tu cerebro en integrar el significado de cada frase con lo que ya sabes.
          </p>
          <p>
            Eso no significa que no puedas mejorar muchísimo tu eficacia lectora. La mayoría de lectores adultos se mueven entre 200 y 300 palabras por minuto (ppm) con distracciones frecuentes, retrocesos involuntarios y baja retención a los tres días. Eliminar regresiones por fatiga, inspeccionar la estructura antes de entrar, filtrar capítulos de relleno y aplicar síntesis a libro cerrado te permite alcanzar con comodidad entre 320 y 450 ppm en prosa accesible y —todavía más importante— ahorrar horas decidiendo qué merece leerse despacio y qué no merece tu tiempo.
          </p>
          <ScenarioCompareCard
            title="Velocidades lectoras respaldadas por la ciencia ocular (Rayner et al.)"
            subtitle="Qué ocurre realmente con la comprensión en cada rango de palabras por minuto."
            accentColor="amber"
            scenarios={[
              {
                label: "Estudio técnico denso",
                badge: "150–220 ppm",
                tone: "indigo",
                metrics: [
                  { label: "Comprensión de detalle", value: "Máxima (85–95 %)" },
                  { label: "Uso de pausas/notas", value: "Frecuente y deliberado" },
                  { label: "Textos típicos", value: "Manuales, contratos, ciencia" }
                ],
                summary: "Leer despacio aquí no es torpeza: es una decisión inteligente cuando cada término altera el sentido completo."
              },
              {
                label: "Lector entrenado fluido",
                badge: "300–450 ppm",
                tone: "emerald",
                metrics: [
                  { label: "Comprensión de detalle", value: "Alta (75–85 %)" },
                  { label: "Regresiones erráticas", value: "Mínimas (con guía visual)" },
                  { label: "Textos típicos", value: "Ensayo claro, biografías, prensa" }
                ],
                summary: "Techo fisiológico saludable para leer con soltura textos bien escritos sobre temas con vocabulario familiar."
              },
              {
                label: "Skimming exploratorio",
                badge: "≥ 600 ppm",
                tone: "amber",
                metrics: [
                  { label: "Comprensión de detalle", value: "Parcial (solo macro-tesis)" },
                  { label: "Lectura palabra a palabra", value: "No existe (salto selectivo)" },
                  { label: "Textos típicos", value: "Filtrar informes y libros" }
                ],
                summary: "Quien afirma leer a 1.500 ppm en realidad está ojeando encabezados y frases sueltas: útil para filtrar, nunca para estudiar a fondo."
              }
            ]}
            takeaway="Ahorrarás muchas más horas filtrando capítulos flojos y entendiendo bien a la primera que persiguiendo récords irreales de cronómetro."
          />
          <MythVsEvidenceCard
            title="Medir tu progreso lector solo por páginas pasadas por hora"
            myth="«Hoy leí 90 páginas en una hora aunque al cerrar el libro no consigo explicar la tesis principal ni dos argumentos del autor.»"
            consequence="Pasar los ojos deprisa por encima de palabras sin recordar nada equivale a cero minutos de aprendizaje real."
            evidence="Medir tu eficacia combinando ritmo cómodo con la capacidad de resumir las 3 ideas centrales del capítulo al cerrar el libro."
            explanation="La velocidad sin comprensión verificable es simplemente pasar hojas en silencio."
            source="Rayner et al. (2016), Psychological Science in the Public Interest."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Toma un ensayo o artículo divulgativo estándar, cronometra exactamente 2 minutos leyendo a tu velocidad natural y cuenta cuántas palabras cubriste para calcular tu línea base real.",
              "Cierra el texto inmediatamente y escribe en dos frases qué defendía el autor."
            ]}
            solutionText={`Cálculo de línea base realista:\n• Ejemplo: 520 palabras en 2 minutos = 260 ppm con resumen claro.\n• Objetivo saludable en 30 días: elevar la fluidez hacia 320–380 ppm en textos accesibles manteniendo intacta tu capacidad de resumir en dos frases.`}
            solutionExplanation="Conocer tu punto de partida honesto te protege de promesas comerciales sin fundamento."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-01" accentColor="amber" objective="Separar mejora lectora real de promesas falsas sin base científica." />

          {/* CAP 02 */}
          <h2 id="fisiologia-ocular" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-amber-600 shrink-0" /> 2. Cómo leen tus ojos: fijaciones, movimientos sacádicos y campo visual
          </h2>
          <p>
            Aunque percibes la lectura como un deslizamiento continuo sobre el renglón, tus ojos funcionan en realidad a saltos discretos llamados <strong>movimientos sacádicos</strong> (de 20 a 40 milisegundos), separados por breves pausas inmóviles denominadas <strong>fijaciones</strong> que duran entre 200 y 250 milisegundos. Durante el salto apenas captamos detalle nuevo; todo el reconocimiento de letras y palabras ocurre durante las fijaciones, concretamente en la <strong>fóvea</strong>, una pequeñísima región central de la retina capaz de resolver con nitidez apenas entre 7 y 9 caracteres alrededor del punto enfocado.
          </p>
          <p>
            Esta realidad anatómica explica por qué la «lectura fotográfica» de párrafos enteros de un solo golpe de vista es físicamente imposible: la visión periférica distingue siluetas, espacios y longitudes de palabra (la ventana perceptual se extiende unos 14–15 caracteres hacia la derecha en idiomas de izquierda a derecha), pero no puede decodificar letras precisas en los bordes de la página. Lo que sí mejora drásticamente tu comodidad y ritmo es optimizar la tipografía —columnas de 55 a 75 caracteres de ancho, interlineado amplio (1,5×) y buen contraste sin deslumbramiento— para reducir fijaciones innecesarias al cambiar de línea.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Componente Ocular</th>
                  <th className="p-3.5">Duración / Alcance</th>
                  <th className="p-3.5">Implicación Práctica al Leer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Fijación</td><td className="p-3.5">~200–250 ms cada una</td><td className="p-3.5">Único instante donde la fóvea extrae letras exactas y activa significado</td></tr>
                <tr><td className="p-3.5 font-bold">Sacada</td><td className="p-3.5">~20–40 ms salto adelante</td><td className="p-3.5">Traslado rápido entre bloques sin procesamiento fino de detalle</td></tr>
                <tr><td className="p-3.5 font-bold">Ventana Perceptual</td><td className="p-3.5">~14–15 letras a la derecha</td><td className="p-3.5">Anticipa la longitud de la palabra siguiente y guía dónde caerá la próxima fijación</td></tr>
              </tbody>
            </table>
          </div>
          <MythVsEvidenceCard
            title="Mirar al centro de la página esperando absorber párrafos por «lectura fotográfica»"
            myth="Bajar la mirada en línea recta por el centro vertical de una página confiando en que la visión periférica «fotografíe» todas las palabras a izquierda y derecha."
            consequence="Fuera de la fóvea la resolución cae abruptamente: solo percibes manchas grises borrosas y terminas inventando o adivinando el contenido."
            evidence="Desplazar la vista limpiamente de izquierda a derecha agrupando palabras cortas con ritmo parejo y cuidando que el ancho de línea sea de 55–75 caracteres."
            explanation="Trabajar a favor de la fisiología real de la retina produce mejoras sostenibles sin fatiga ni autoengaño."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Abre tu lector electrónico o el modo lectura de tu navegador y ajusta el ancho de columna a ~65 caracteres por línea, interlineado cómodo (~1,5×) y tamaño de fuente un punto superior al que usabas."
            ]}
            solutionText={`Por qué notarás alivio en cinco minutos:\n• Las líneas demasiado anchas en monitores panorámicos obligan al ojo a hacer barridos largos de retorno y aumentan los errores de salto al renglón equivocado.\n• Una columna editorial limpia reduce fijaciones correctivas desde la primera página.`}
            solutionExplanation="Ajustar el diseño de página ahorra esfuerzo ocular innecesario antes incluso de entrenar técnica."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-02" accentColor="amber" objective="Ajustar formato y expectativas a la fisiología real del ojo lector." />

          {/* CAP 03 */}
          <h2 id="reducir-regresiones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-amber-600 shrink-0" /> 3. Reducir regresiones innecesarias usando guía visual (puntero)
          </h2>
          <p>
            Entre el 10 % y el 15 % de los movimientos oculares en lectores fatigados o distraídos son <strong>regresiones</strong>: saltos involuntarios hacia atrás sobre palabras que ya habías comprendido perfectamente, disparados por micro-distracciones o por perder el renglón. Es fundamental distinguir dos tipos muy distintos de retroceso: las <em>regresiones útiles</em> (volver deliberadamente atrás porque una frase era ambigua o contenía una excepción clave) y las <em>regresiones automáticas</em> por mera falta de anclaje visual.
          </p>
          <p>
            El método más sencillo y contrastado para eliminar las regresiones por inercia es usar un <strong>puntero visual</strong> (<em>pacer</em>): deslizar suavemente la punta del dedo, un bolígrafo cerrado o el borde de una tarjeta justo debajo de la línea que estás leyendo. El ojo humano está diseñado evolutivamente para seguir objetos en movimiento suave; ofrecerle un riel constante estabiliza las fijaciones, mantiene viva la atención y suele elevar la fluidez entre un 15 % y un 25 % sin forzar la mente.
          </p>
          <ProtocolCard
            title="Protocolo de guía visual (Pacer) en 4 pasos sin rigidez"
            subtitle="Estabiliza tu ritmo lector en diez minutos diarios evitando retrocesos automáticos por fatiga."
            duration="10 min/día"
            intensity="Fluidez +15–25 %"
            accentColor="amber"
            steps={[
              {
                label: "1. Elige un puntero limpio que no tape el texto",
                detail: "Usa la punta de un bolígrafo cerrado, un lápiz o el dedo índice rozando suavemente justo por debajo de cada renglón.",
                cue: "En pantallas, coloca el cursor en el margen izquierdo bajando párrafo a párrafo."
              },
              {
                label: "2. Mantén un barrido uniforme de izquierda a derecha",
                detail: "Desliza la mano a velocidad constante y cómoda, ligeramente por encima de tu ritmo perezoso habitual.",
                cue: "El puntero marca el compás igual que un metrónomo suave."
              },
              {
                label: "3. Aprovecha los márgenes internos de cada línea",
                detail: "Empieza la guía visual alrededor de la segunda palabra de la línea y suelta en la penúltima para no desperdiciar fijaciones en bordes vacíos.",
                cue: "Tu ventana perceptual captura sin esfuerzo la primera y última palabra corta."
              },
              {
                label: "4. Detente conscientemente ante ambigüedad real",
                detail: "Si una frase clave no quedó clara, frena el puntero y reléela con calma antes de reanudar el ritmo.",
                cue: "El puntero elimina distracciones, nunca sustituye la comprensión."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Prohibirte volver atrás incluso cuando perdiste el sentido del párrafo"
            myth="Seguir arrastrando el dedo a toda velocidad hacia abajo aunque llevas media página sin entender qué está demostrando el autor."
            consequence="Suprimes las regresiones útiles de comprensión y terminas el capítulo lleno de ruido visual sin hilo lógico."
            evidence="Usar el puntero visual para cortar regresiones automáticas por dispersión, pero frenar a propósito cada vez que una idea nuclear requiera segunda lectura."
            explanation="El objetivo siempre es comprender con fluidez constante, nunca avanzar a ciegas por cumplir un ritmo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Lee hoy durante 10 minutos seguidos en un libro en papel guiando tu vista con un bolígrafo cerrado justo debajo de cada renglón a velocidad cómoda y uniforme."
            ]}
            solutionText={`Sensación habitual al terminar los 10 minutos:\n• Menor fatiga ocular al no «buscar» el inicio de cada línea nueva.\n• Reducción inmediata de las veces que relees un párrafo entero porque tu mente se fue a otra cosa a mitad de página.`}
            solutionExplanation="El movimiento rítmico de la mano actúa como ancla física para la atención sostenida."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-03" accentColor="amber" objective="Eliminar retrocesos visuales automáticos manteniendo control sobre la comprensión." />

          {/* CAP 04 */}
          <h2 id="papel-subvocalizacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 4. El papel real de la subvocalización: cuándo reducirla y cuándo conservarla
          </h2>
          <p>
            Muchos manuales antiguos de lectura rápida declaran la guerra total a la <strong>subvocalización</strong> —esa voz silenciosa que pronuncia mentalmente las palabras mientras lees— y proponen trucos como contar «1-2-3-4» o tararear en voz alta para silenciarla. La psicología cognitiva demuestra que ese consejo es contraproducente en textos exigentes: la voz interna forma parte del <em>bucle fonológico</em> de la memoria operativa y resulta esencial para retener la estructura de frases largas con subordinadas, matices legales, código o literatura cuidada.
          </p>
          <p>
            Donde sí conviene intervenir es en el hábito físico de mover labios, lengua o garganta (que ancla tu ritmo al habla en voz alta, unas 130–160 ppm) y en la articulación excesivamente lenta cuando lees prosa divulgativa o familiar. Relajar la mandíbula y empujar suavemente el ritmo del puntero hacia 300–400 ppm en textos accesibles vuelve la voz interna más ligera y esquemática de forma natural, sin sabotear jamás tu capacidad de comprender cláusulas complejas cuando toca frenar.
          </p>
          <DialogueCompareCard
            title="Sabotear tu voz interna a la fuerza vs. Calibrar la subvocalización por dificultad"
            context="Cómo manejar la articulación mental al pasar de un artículo ligero a un manual técnico o contrato."
            beforeLabel="Truco artificial que rompe comprensión"
            beforeText={`Intentar leer un contrato de alquiler o un capítulo de macroeconomía repitiendo «A-E-I-O-U» en voz baja para acallar la voz interior.\nResultado: ocupas tu memoria fonológica con ruido y al llegar al punto final no sabes si la cláusula dice «incluye» o «excluye».`}
            afterLabel="Calibración consciente según el texto"
            afterText={`• Texto complejo (contrato, manual nuevo, poesía): conservar la voz interna deliberadamente para capturar sintaxis, negaciones y matices (150–240 ppm).\n• Texto familiar (ensayo accesible, prensa, narrativa ligera): relajar labios y lengua y dejar que el puntero guíe a 320–400 ppm, donde la voz interna se suaviza sola.`}
            whyItWorks="Respeta el papel cognitivo real del bucle fonológico en lugar de introducir distracciones auditivas que compiten contra el texto."
            accentColor="amber"
          />
          <MythVsEvidenceCard
            title="Contar números o vocales en voz alta para «apagar» la subvocalización"
            myth="Tararear o repetir series numéricas mientras lees un manual serio creyendo que así desbloquearás velocidades de 1.000 ppm."
            consequence="Saturas tu memoria fonológica con basura auditiva e impides integrar el sentido de oraciones subordinadas complejas."
            evidence="Eliminar el movimiento físico de labios y garganta, y acelerar gradualmente con puntero únicamente en textos sencillos o sobre temas que ya conoces."
            explanation="Suavizar la articulación por fluidez natural preserva la comprensión; bloquear tu memoria de trabajo verbal la destruye."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Elige hoy un artículo divulgativo sobre un tema que ya conozcas bien, relaja la mandíbula y empuja el puntero un 20 % más ágil que tu ritmo habitual durante 5 minutos observando cómo la voz interna se aligera sola."
            ]}
            solutionText={`Qué comprobar al finalizar los 5 minutos:\n• Aunque ya no «pronuncies» cada preposición y artículo con detalle de locutor, sigues captando el significado completo de cada frase.\n• Si te topas con un párrafo denso o lleno de cifras, bajas de inmediato el ritmo y dejas que la voz interna vuelva con plena nitidez.`}
            solutionExplanation="El ajuste progresivo según familiaridad supera siempre a las técnicas artificiales de supresión."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-04" accentColor="amber" objective="Calibrar la subvocalización según dificultad del texto en lugar de luchar contra ella." />

          {/* CAP 05 */}
          <h2 id="lectura-adaptativa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-amber-600 shrink-0" /> 5. Lectura adaptativa: no todo texto se lee a la misma velocidad
          </h2>
          <p>
            Nadie en su sano juicio conduce un coche siempre a 140 km/h, tanto en una autopista despejada como en una calle estrecha con niebla densa. Sin embargo, muchísimos lectores aplican exactamente esa rigidez al leer: avanzan a la misma velocidad monótona por un prólogo de agradecimientos, una anécdota repetitiva, una demostración matemática compleja y una cláusula penal de un contrato. El secreto de los lectores más capaces no es una velocidad única alta, sino su agilidad para <strong>cambiar de marcha</strong> según la densidad de ideas y su objetivo concreto.
          </p>
          <p>
            Antes de leer cualquier PDF, informe o libro, tómate diez segundos para declarar tu intención: <em>«¿Para qué leo exactamente esto hoy: entretenimiento, mapa general, búsqueda de un dato o dominio técnico?»</em>. Esa sola pregunta define qué marcha engranar desde el minuto uno y te da permiso para acelerar en ejemplos redundantes y frenar sin prisa allí donde se juega la tesis principal del texto.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Marcha Lectora</th>
                  <th className="p-3.5">Ritmo Orientativo</th>
                  <th className="p-3.5">Textos Ideales</th>
                  <th className="p-3.5">Propósito Principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Marcha 1 — Analítica</td><td className="p-3.5">120–200 ppm</td><td className="p-3.5">Contratos, filosofía, demostraciones, código crítico</td><td className="p-3.5">Cero errores y evaluación estricta de cada premisa</td></tr>
                <tr><td className="p-3.5 font-bold">Marcha 2 — Estudio</td><td className="p-3.5">200–280 ppm</td><td className="p-3.5">Manuales técnicos, libros de estudio, ensayos densos</td><td className="p-3.5">Comprender estructura, preguntar (SQ3R) y anotar</td></tr>
                <tr><td className="p-3.5 font-bold">Marcha 3 — Fluida</td><td className="p-3.5">300–420 ppm</td><td className="p-3.5">Biografías, divulgación conocida, prensa cuidada</td><td className="p-3.5">Lectura ágil con puntero suave y alta continuidad</td></tr>
                <tr><td className="p-3.5 font-bold">Marcha 4 — Exploración</td><td className="p-3.5">≥ 500 ppm</td><td className="p-3.5">Índices, informes largos, documentación extensa</td><td className="p-3.5">Filtrar valor (skimming) o cazar un dato (scanning)</td></tr>
              </tbody>
            </table>
          </div>
          <MythVsEvidenceCard
            title="Leer al mismo ritmo lento las 40 páginas de relleno que los 3 capítulos nucleares"
            myth="Dedicar exactamente la misma cadencia palabra por palabra desde los agradecimientos iniciales hasta el último apéndice del libro."
            consequence="Malgastas horas valiosas en historias repetitivas y llegas mentalmente agotado justo a los argumentos que importan."
            evidence="Subir a Marcha 3–4 cuando el autor repite un ejemplo que ya entendiste y bajar a Marcha 1–2 en las secciones que contienen la tesis y las pruebas."
            explanation="El ahorro real de tiempo lector nace de asignar minutos en proporción a la densidad de valor de cada página."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Antes de tu próxima sesión de lectura de hoy, declara en voz alta qué marcha vas a usar (1 a 4) y qué esperas llevarte al cerrar el texto."
            ]}
            solutionText={`Dos ejemplos saludables:\n• Novela antes de dormir → «Marcha 3 fluida, sin reloj ni notas, puro disfrute narrativo».\n• Informe técnico del trabajo → «Marcha 4 para ubicar conclusiones y riesgos, luego Marcha 1 en la tabla de costes y excepciones».`}
            solutionExplanation="Definir el propósito antes de leer elimina la presión absurda de correr cuando toca disfrutar o profundizar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Ciencia Ocular y Velocidad"
            question="¿Qué enfoque mejora de forma real y científica tu agilidad lectora sin destrozar la comprensión?"
            options={[
              "Usar guía visual para evitar regresiones por distracción, cambiar de marcha según densidad del texto y construir vocabulario en el tema sin perseguir metas irreales de 1.500 ppm",
              "Contar números mentalmente para anular toda subvocalización en contratos legales",
              "Mirar al centro de la página esperando leer por fotografía periférica",
              "Leer siempre a máxima velocidad aunque no recuerdes ninguna idea al cerrar"
            ]}
            correctIndex={0}
            explanation="Exacto: puntero visual, lectura adaptativa y límites anatómicos realistas."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-05" accentColor="amber" objective="Adaptar conscientemente velocidad lectora al propósito y dificultad de cada obra." />

          {/* CAP 06 */}
          <h2 id="inspeccion-previa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600 shrink-0" /> 6. Inspección previa de 5 minutos (Mortimer Adler) antes de leer páginas
          </h2>
          <p>
            En su clásico <em>Cómo leer un libro</em>, el filósofo y educador Mortimer Adler explicó que abrir un libro formativo directamente por la página uno sin haber explorado su arquitectura es como adentrarse de noche en una ciudad desconocida sin mapa. La <strong>inspección previa</strong> —o lectura inspeccional sistemática— consiste en invertir cinco minutos cronometrados recorriendo portada, año de publicación, índice completo, prólogo y conclusiones finales antes de comprometer diez horas de tu vida con la obra.
          </p>
          <p>
            Esta breve exploración cumple una doble función irreemplazable. En primer lugar, te entrega un andamiaje mental previo: cuando llegas al capítulo tres ya sabes qué tesis intenta demostrar el autor y cómo encaja cada pieza dentro del argumento general, multiplicando la comprensión. En segundo lugar, funciona como filtro rápido: en cinco minutos descubres si el libro merece una lectura analítica completa, si te basta leer dos capítulos concretos o si conviene devolverlo a la estantería sin remordimientos.
          </p>
          <ProtocolCard
            title="Inspección previa de Mortimer Adler en 5 minutos exactos"
            subtitle="Construye el mapa completo de cualquier libro de no ficción antes de leer el capítulo uno."
            duration="5 min"
            intensity="Mapa estructural"
            accentColor="amber"
            steps={[
              {
                label: "Minuto 1 — Portada, subtítulo, contraportada y año",
                detail: "Identifica la categoría de la obra, el perfil del autor y la fecha de edición para calibrar su contexto y vigencia.",
                cue: "En tecnología o medicina, el año de publicación cambia por completo el valor."
              },
              {
                label: "Minuto 2 — Índice completo (esqueleto del libro)",
                detail: "Lee todas las partes y títulos de capítulos como si observaras el plano de un edificio desde arriba.",
                cue: "Marca con un punto suave los 2–3 capítulos que conectan directo con tus preguntas."
              },
              {
                label: "Minuto 3 — Prefacio e introducción + capítulo de conclusiones",
                detail: "Comprueba qué problema prometió resolver el autor al principio y a qué cierre llegó al final.",
                cue: "Conocer el destino en no ficción hace mucho más fácil evaluar el rigor de las pruebas."
              },
              {
                label: "Minutos 4 y 5 — Ojeo rápido de 2–3 capítulos clave",
                detail: "Recorre subtítulos, gráficos, negritas y primeros párrafos de las secciones centrales para tantear densidad y estilo.",
                cue: "Al terminar decide: leer completo, leer selectivamente o descartar."
              }
            ]}
          />
          <InteractiveChecklistCard
            storageKey="lectura-inspeccion-previa"
            title="Checklist de inspección previa (antes de invertir horas en un libro)"
            subtitle="Marca cada punto durante tus primeros 5 minutos con un ensayo o manual técnico."
            accentColor="amber"
            items={[
              {
                id: "insp-contexto",
                label: "Revisé título, subtítulo, autor y fecha de publicación",
                detail: "Sé desde qué perspectiva escribe el autor y si el tema requiere datos actualizados.",
                tag: "Min 1"
              },
              {
                id: "insp-indice",
                label: "Recorrí el índice completo identificando las partes nucleares",
                detail: "Entiendo la progresión lógica del libro antes de empezar el capítulo uno.",
                tag: "Min 2"
              },
              {
                id: "insp-conclusion",
                label: "Leí introducción y conclusiones finales para conocer la tesis",
                detail: "En ensayos y manuales conocer la conclusión mejora el juicio crítico.",
                tag: "Min 3"
              },
              {
                id: "insp-preguntas",
                label: "Escribí 2 preguntas concretas que quiero que este libro responda",
                detail: "Convierte mi lectura en una búsqueda activa en lugar de consumo pasivo.",
                tag: "Foco"
              },
              {
                id: "insp-decision",
                label: "Decidí modalidad: lectura completa, capítulos puntuales o descarte",
                detail: "Protejo mi tiempo frente a libros inflados que cabían en un artículo.",
                tag: "Filtro"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Creer que leer el índice o la conclusión primero es hacerse «spoilers»"
            myth="Evitar mirar el capítulo final de un libro de finanzas, historia o biología por miedo a estropear la sorpresa."
            consequence="Un libro informativo no es una novela policíaca: caminar a ciegas dificulta distinguir qué datos son centrales y cuáles son digresiones."
            evidence="En toda obra de no ficción, revisar siempre el índice y las conclusiones durante la inspección previa de cinco minutos."
            explanation="Conocer la tesis final te permite juzgar en cada capítulo si la evidencia del autor sostiene de verdad lo que promete."
            source="Mortimer J. Adler & Charles Van Doren, How to Read a Book."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Toma hoy un libro de no ficción pendiente de tu estantería y aplica únicamente la inspección previa de cinco minutos cronometrados sin leer todavía el capítulo uno."
            ]}
            solutionText={`Comprobación al sonar los 5 minutos:\n• Deberías poder decir en dos frases qué problema aborda el libro, cómo está organizado y qué dos capítulos contienen el núcleo más valioso para ti hoy.`}
            solutionExplanation="Cinco minutos de mapa previo ahorran horas y multiplican la claridad de toda lectura posterior."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-06" accentColor="amber" objective="Construir un mapa estructural previo de cualquier libro en cinco minutos." />

          {/* CAP 07 */}
          <h2 id="skimming-scanning" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Eye className="w-8 h-8 text-amber-600 shrink-0" /> 7. Skimming y scanning estratégico sin autoengaño superficial
          </h2>
          <p>
            <strong>Skimming</strong> y <strong>scanning</strong> suelen confundirse con lectura veloz, pero en realidad son dos operaciones de búsqueda selectiva sumamente útiles cuando se usan con honestidad. En el <strong>skimming</strong> recorres encabezados, listas y la primera y última oración de cada párrafo —donde en textos informativos bien editados suele concentrarse alrededor del 70 % de la idea principal y su cierre— para evaluar rápidamente la estructura de un informe o artículo. En el <strong>scanning</strong> tus ojos barren la página buscando un ancla visual concreta: una fecha, un importe, un nombre propio o un parámetro técnico.
          </p>
          <p>
            El peligro aparece únicamente cuando el lector se autoengaña fingiendo haber estudiado a fondo un texto al que solo le aplicó skimming. La regla de honestidad es transparente: <strong>si después de ojear un documento vas a citarlo, firmar dinero o tomar una decisión técnica relevante sobre él, frena de inmediato y léelo en Marcha 1 palabra por palabra</strong>. Combinar exploración rápida para encontrar lo crítico con lectura pausada para analizarlo reúne lo mejor de ambos mundos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Técnica</th>
                  <th className="p-3.5">Qué Buscas Exactamente</th>
                  <th className="p-3.5">Cuándo Aplicarla con Criterio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Skimming</td><td className="p-3.5">Tesis global, tono y arquitectura de apartados</td><td className="p-3.5">Filtrar informes extensos o elegir qué capítulos merecen estudio profundo</td></tr>
                <tr><td className="p-3.5 font-bold">Scanning</td><td className="p-3.5">Un dato específico (cifra, fecha, cláusula o término)</td><td className="p-3.5">Documentación técnica, tablas de tarifas, circulares y leyes largas</td></tr>
                <tr><td className="p-3.5 font-bold">Lectura Profunda</td><td className="p-3.5">Cadena lógica completa, excepciones y pruebas</td><td className="p-3.5">Secciones nucleares ya localizadas donde los matices importan</td></tr>
              </tbody>
            </table>
          </div>
          <MythVsEvidenceCard
            title="Hacer skimming a un contrato o pliego técnico y asumir condiciones sin leer la letra clave"
            myth="Ojear por encima las páginas de penalizaciones, renovación automática o exclusiones de cobertura porque «parece texto legal estándar»."
            consequence="El scanning encuentra dónde está la cláusula, pero saltarte la lectura lenta te expone a obligaciones costosas ocultas en dos palabras."
            evidence="Usar scanning para localizar los apartados críticos (plazos, pagos, cancelación, responsabilidad) y bajar de inmediato a Marcha 1 palabra por palabra."
            explanation="Combinar velocidad de localización con rigor de análisis ahorra tiempo sin asumir riesgos ciegos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Abre un informe largo o artículo técnico pendiente, haz skimming cronometrado de 2 minutos leyendo únicamente títulos y primeras frases de párrafo, y decide qué única sección merece lectura profunda."
            ]}
            solutionText={`Ventaja inmediata de filtrar antes de sumergirte:\n• Evitas invertir veinte minutos en contexto introductorio que ya conocías y concentras toda tu atención fresca en los tres párrafos que realmente responden a tu problema actual.`}
            solutionExplanation="Decidir con criterio qué NO leer completo duplica tu rendimiento lector semanal."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-07" accentColor="amber" objective="Combinar exploración rápida para filtrar textos con lectura profunda selectiva." />

          {/* CAP 08 */}
          <h2 id="metodo-sq3r" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-amber-600 shrink-0" /> 8. Método SQ3R aplicado a libros densos, manuales y apuntes técnicos
          </h2>
          <p>
            Desarrollado por el psicólogo educativo Francis Robinson en 1946 y respaldado durante décadas en entornos universitarios y oposiciones, el método <strong>SQ3R</strong> convierte la lectura pasiva de manuales densos en una investigación activa de cinco fases encadenadas: <em>Survey</em> (Inspeccionar), <em>Question</em> (Preguntar), <em>Read</em> (Leer), <em>Recite</em> (Recitar con el libro cerrado) y <em>Review</em> (Repasar espaciadamente).
          </p>
          <p>
            La magia práctica de SQ3R reside en dos pasos que casi nadie ejecuta de forma espontánea. El primero es transformar cada subtítulo en una pregunta antes de leer el apartado —por ejemplo, convertir «4. Causas de la inflación subyacente» en «¿Qué distingue la inflación subyacente de la general y qué tres factores la empujan?»—, lo que mantiene tu atención alerta buscando respuestas. El segundo es <strong>Recite (R2)</strong>: cerrar el texto sesenta segundos al acabar el apartado y formular la respuesta con tus propias palabras, inyectando recuperación activa dentro de la propia lectura.
          </p>
          <ProtocolCard
            title="Método SQ3R paso a paso para textos técnicos y estudio exigente"
            subtitle="Cinco fases ordenadas que convierten un capítulo denso en conocimiento retenible a largo plazo."
            duration="30 min/capítulo"
            intensity="Estudio profundo"
            accentColor="amber"
            steps={[
              {
                label: "S — Survey (Inspeccionar — 3 min)",
                detail: "Recorre título del capítulo, subtítulos, tablas, gráficos y resumen final antes de leer el primer párrafo.",
                cue: "Obtén la silueta completa del capítulo en menos de tres minutos."
              },
              {
                label: "Q — Question (Preguntar — 3 min)",
                detail: "Convierte cada subtítulo en una pregunta específica escrita al margen o en tu cuaderno.",
                cue: "Tu cerebro recuerda mucho mejor respuestas a preguntas que él mismo formuló."
              },
              {
                label: "R1 — Read (Leer buscando respuestas — 15 min)",
                detail: "Lee apartado por apartado con el objetivo explícito de responder a tus preguntas previas.",
                cue: "Anota marcas sobrias solo cuando encuentres una respuesta o prueba clave."
              },
              {
                label: "R2 — Recite (Recitar a libro cerrado — 5 min)",
                detail: "Al cerrar cada sección, aparta la vista y responde tu pregunta en voz alta o en 3 líneas propias.",
                cue: "Este es el motor de retención del método: nunca te lo saltes."
              },
              {
                label: "R3 — Review (Repasar espaciado — 4 min + Día +1/+7)",
                detail: "Revisa tus preguntas y respuestas clave al cerrar el bloque, al día siguiente y una semana después.",
                cue: "Con cinco minutos de repaso espaciado evitas volver a leer el capítulo entero."
              }
            ]}
          />
          <RoutineTimerCard
            title="Bloque cronometrado SQ3R de 30 minutos para un capítulo denso"
            subtitle="Sigue los cinco tramos en tiempo real sin alargar la lectura pasiva ni omitir el recitado cerrado."
            accentColor="amber"
            items={[
              {
                name: "S — Inspección rápida del capítulo",
                durationSeconds: 180,
                cue: "Lee solo subtítulos, gráficos, negritas y resumen final."
              },
              {
                name: "Q — Convertir subtítulos en preguntas",
                durationSeconds: 180,
                cue: "Escribe 3 a 5 preguntas concretas en tu margen o cuaderno."
              },
              {
                name: "R1 — Lectura enfocada buscando respuestas",
                durationSeconds: 900,
                cue: "Lee en Marcha 2 respondiendo activamente cada pregunta planteada."
              },
              {
                name: "R2 — Recitado a libro cerrado",
                durationSeconds: 300,
                cue: "Tapa el texto y responde tus preguntas en voz alta o en 3 frases propias."
              },
              {
                name: "R3 — Revisión de huecos y 3 notas clave",
                durationSeconds: 240,
                cue: "Comprueba lo olvidado y deja listas tus preguntas para el repaso de mañana."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Saltarse la fase Recite (R2) en SQ3R para ahorrar dos minutos"
            myth="Formular preguntas, leer el texto entero y pasar de inmediato al capítulo siguiente sin probar nunca si sabes responder sin mirar."
            consequence="Eliminas el componente de recuperación activa y pierdes casi toda la ventaja retentiva que hace tan eficaz a SQ3R."
            evidence="Pausar obligatoriamente 60 segundos al cerrar cada sección para responder tu pregunta de memoria antes de abrir el siguiente bloque."
            explanation="Ese minuto de esfuerzo con el libro cerrado graba la estructura del capítulo en memoria duradera."
            source="Francis P. Robinson (1946), Effective Study; evidencia moderna sobre Testing Effect."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Aplica las cinco fases de SQ3R en un solo capítulo corto o artículo técnico extenso hoy, usando el temporizador de 30 minutos y respetando el tramo de recitado cerrado."
            ]}
            solutionText={`Prueba de fuego al día siguiente:\n• Mañana por la mañana mira únicamente tus 3–4 preguntas del paso Q durante dos minutos.\n• Comprobarás que las respuestas siguen nítidas sin necesidad de releer ninguna página entera.`}
            solutionExplanation="Estudiar guiado por preguntas previas mantiene la mente alerta y evita la somnolencia lectora."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-08" accentColor="amber" objective="Aplicar SQ3R en textos densos transformando subtítulos en preguntas activas." />

          {/* CAP 09 */}
          <h2 id="vocabulario-y-contexto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-amber-600 shrink-0" /> 9. El verdadero acelerador de velocidad: vocabulario y conocimiento previo
          </h2>
          <p>
            Piensa por qué lees una novela contemporánea en tu idioma tres veces más rápido que un tratado de derecho fiscal o bioquímica. Tus ojos son exactamente los mismos en ambos libros; lo que cambia radicalmente es tu <strong>conocimiento previo</strong> y tu familiaridad con el vocabulario de ese dominio. Estudios clásicos de comprensión lectora (como el célebre experimento del texto sobre béisbol de Recht y Leslie) demostraron que el conocimiento previo sobre el tema predice mucho mejor la comprensión y fluidez que las puntuaciones generales de «capacidad lectora».
          </p>
          <p>
            Cuando entras a una disciplina nueva, el verdadero atajo no es mover los ojos más deprisa sino construir primero un esqueleto conceptual limpio. Para la jerga técnica funciona una regla sencilla de dos niveles: si una palabra desconocida aparece solo una vez y no bloquea la frase, infiérela por contexto y sigue adelante; si aparece tres veces en el capítulo, detente treinta segundos, busca su definición precisa y anota un ejemplo propio. Cada término técnico asimilado acelera de golpe decenas de artículos futuros.
          </p>
          <ProtocolCard
            title="Lectura en cascada para entrar a una disciplina desconocida"
            subtitle="Cómo construir base léxica y conceptual en pocas horas antes de abrir manuales avanzados."
            duration="3 peldaños"
            intensity="Acelerador real"
            accentColor="amber"
            steps={[
              {
                label: "Peldaño 1 — Artículo divulgativo o guía introductoria clara",
                detail: "Dedica 30–60 minutos a entender el mapa general, las 10 palabras básicas y los debates principales del campo.",
                cue: "Sin vergüenza por empezar en explicaciones sencillas: son tu rampa de aceleración."
              },
              {
                label: "Peldaño 2 — Libro accesible de panorama general",
                detail: "Lee una obra bien editada que conecte conceptos con historias y casos reales para fijar el contexto.",
                cue: "Aplica la regla de las 3 apariciones para capturar términos clave en un mini-glosario."
              },
              {
                label: "Peldaño 3 — Manual técnico o literatura especializada",
                detail: "Ahora sí entra en textos profundos: notarás que tu velocidad y comprensión se multiplican al reconocer ya los marcos.",
                cue: "Cada libro bueno leído sobre un tema abarata cognitivamente el siguiente."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Empezar un campo nuevo abriendo directamente un tratado académico de 900 páginas"
            myth="Comprar el manual universitario más denso del sector sin haber leído antes ni un resumen divulgativo sobre sus conceptos elementales."
            consequence="Cada oración contiene tres términos desconocidos, la velocidad cae a 60 ppm frustrantes y el libro acaba acumulando polvo."
            evidence="Invertir una tarde en una guía clara o introducción accesible para levantar primero el esqueleto conceptual y el vocabulario núcleo."
            explanation="Construir conocimiento previo acelera la lectura especializada mucho más que cualquier ejercicio de gimnasia ocular."
            source="Recht & Leslie (1988); Daniel Willingham, investigación sobre conocimiento previo y comprensión."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Anota las últimas tres palabras técnicas o conceptos de tu sector que pasaste por alto sin entender del todo, busca hoy su definición precisa y escribe un ejemplo propio para cada uno."
            ]}
            solutionText={`Mini-glosario personal efectivo:\n• Término: «Duración de un bono» → Definición llana: sensibilidad aproximada del precio de un bono ante cambios de tipos de interés → Ejemplo: si un bono tiene duración 5 y los tipos suben 1 %, su precio cae aproximadamente un 5 %.\nCada pieza bien definida acelera de inmediato todas tus lecturas futuras del sector.`}
            solutionExplanation="Invertir minutos en léxico ofrece retornos compuestos durante años de lectura."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-09" accentColor="amber" objective="Acelerar comprensión lectora fortaleciendo léxico y conocimientos base." />

          {/* CAP 10 */}
          <h2 id="notas-marginales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 10. Notas marginales y síntesis cerrada para no olvidar en 48 horas
          </h2>
          <p>
            Subrayar media página con rotulador fluorescente crea la ilusión física de estar trabajando, pero rara vez exige pensar: tu mano pinta frases mientras tu mente ya divaga sobre otra cosa. Cuando vuelves al libro tres meses después, encuentras un océano amarillo sin pistas de por qué te pareció importante. La alternativa clásica de los lectores más incisivos es la <strong>marginalia</strong>: mantener una conversación sobria a lápiz en el margen mediante cuatro símbolos fijos y palabras clave propias.
          </p>
          <p>
            El código mínimo que no entorpece tu ritmo consta de cuatro marcas limpias: <strong>★</strong> para la tesis central del capítulo (máximo 1–2 por sección), <strong>?</strong> junto a afirmaciones que piden contraste, <strong>→</strong> para experimentos o acciones que quieres probar esta semana y <strong>|</strong> una línea vertical sobria al costado de un ejemplo excelente. Al cerrar el capítulo, escribes al pie de página —sin volver atrás— una síntesis propia de dos frases respondiendo qué cambia ese capítulo en cómo entiendes o haces tu trabajo.
          </p>
          <DialogueCompareCard
            title="Subrayado fluorescente pasivo vs. Marginalia activa + síntesis de 2 frases"
            context="Comparación real sobre cómo procesar un capítulo de un libro de ensayo o negocio."
            beforeLabel="Subrayado masivo (40 % de la página)"
            beforeText={`Párrafos enteros pintados en amarillo brillante sin una sola palabra escrita por el lector.\nAl reabrir el libro 6 semanas después: «¿Por qué subrayé todo esto? Tendré que volver a leerlo entero para enterarme».`}
            afterLabel="Marginalia limpia + cierre propio"
            afterText={`★ «La retención depende de recuperar, no de releer» (tesis p. 42)\n? «¿Aplica igual en habilidades motoras o solo declarativas? Revisar estudio citado»\n→ «Probar hoja en blanco 10 min al terminar el informe del jueves»\n\n[Síntesis al final del capítulo en 2 frases]:\nReleer crea familiaridad engañosa; cambiar la segunda mitad del estudio por preguntas cerradas duplica el recuerdo real a dos semanas.`}
            whyItWorks="Te obliga a evaluar críticamente cada párrafo mientras lees y deja el libro listo para repasarlo entero en diez minutos años después."
            accentColor="amber"
          />
          <MythVsEvidenceCard
            title="Subrayar más del 40 % del texto en cada página"
            myth="Destacar en color fluorescente casi cada oración interesante mientras avanzas por un capítulo."
            consequence="Cuando todo está resaltado, nada destaca de verdad; no filtras lo esencial y al repasar tienes que releer toda la página."
            evidence="Restringir marcas a ≤ 1–2 ideas clave por página usando el código de 4 símbolos (★, ?, →, |) más cuatro palabras tuyas al margen a lápiz."
            explanation="Cuatro palabras formuladas por ti en el margen exigen más procesamiento activo que diez líneas pintadas de amarillo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Sustituye hoy el subrayador por un lápiz y los cuatro símbolos de marginalia (★, ?, →, |) en el capítulo que estés leyendo, cerrando con dos frases propias en el margen inferior."
            ]}
            solutionText={`Cómo aprovechar tus marcas al terminar el libro:\n• En lugar de releer 280 páginas, solo recorres las 12–15 páginas marcadas con ★ y tus resúmenes de dos frases al final de cada capítulo.\n• En quince minutos recuperas la arquitectura íntegra de toda la obra.`}
            solutionExplanation="Una marginalia disciplinada convierte cada libro en una herramienta personal de consulta rápida durante años."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Comprensión y Retención"
            question="¿Qué secuencia al leer un manual técnico denso garantiza la mayor retención real por minuto invertido?"
            options={[
              "Inspección previa de 5 minutos, convertir subtítulos en preguntas (SQ3R), marcar selectivamente con marginalia y resumir con libro cerrado al acabar",
              "Subrayar el 50 % de cada página de amarillo desde la página 1 sin mirar el índice antes",
              "Usar solo skimming rápido cuando necesitas dominar fórmulas técnicas",
              "Leer sin detenerse nunca a responder preguntas propias"
            ]}
            correctIndex={0}
            explanation="Exacto: mapa previo + preguntas SQ3R + marginalia selectiva + síntesis cerrada."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-10" accentColor="amber" objective="Reemplazar subrayado pasivo por diálogo activo en márgenes y resúmenes propios." />

          {/* CAP 11 */}
          <h2 id="lectura-sintopica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600 shrink-0" /> 11. Lectura sintópica: comparar tres libros del mismo tema en paralelo
          </h2>
          <p>
            Cuando lees un único libro convincente sobre inversión, nutrición, liderazgo o historia, es facilísimo quedar atrapado en el sesgo de ese autor: sus ejemplos parecen irrefutables porque todavía no has escuchado ninguna objeción bien armada. El nivel más alto descrito por Mortimer Adler —la <strong>lectura sintópica</strong>— rompe ese sesgo poniendo a conversar dos, tres o cuatro obras distintas sobre la misma pregunta precisa al mismo tiempo.
          </p>
          <p>
            La clave operativa de la lectura sintópica es que <strong>manda tu pregunta, no el índice de los libros</strong>. No necesitas leer 1.200 páginas de portada a contraportada; localizas mediante los índices solo los capítulos pertinentes en cada obra, traduces los distintos tecnicismos de cada autor a un vocabulario común tuyo y tabulas con frialdad en qué coinciden las pruebas, dónde divergen y qué evidencia pesa más para tu caso concreto.
          </p>
          <ProtocolCard
            title="Protocolo de lectura sintópica en 4 pasos (investigación comparada)"
            subtitle="Construye criterio independiente contrastando capítulos equivalentes de tres obras en una tarde."
            duration="60–90 min"
            intensity="Pensamiento crítico"
            accentColor="amber"
            steps={[
              {
                label: "1. Formular una pregunta neutral y concreta",
                detail: "Define exactamente qué quieres resolver (por ejemplo: «¿Cómo gestionan el riesgo de concentración estos tres autores?»).",
                cue: "Evita preguntas sesgadas que solo busquen confirmar lo que ya crees."
              },
              {
                label: "2. Localizar solo los capítulos homólogos en 2–4 fuentes",
                detail: "Usa el índice general y el índice analítico final de cada libro para ir directo a las páginas relevantes.",
                cue: "Lee únicamente lo que responde a tu pregunta transversal."
              },
              {
                label: "3. Traducir a un lenguaje común propio",
                detail: "Dos autores pueden usar palabras distintas para el mismo fenómeno; unifica los términos en tu tabla comparativa.",
                cue: "Al traducir a tus términos dejas de ser rehén de la retórica de un solo autor."
              },
              {
                label: "4. Tabular acuerdos, desacuerdos y síntesis personal",
                detail: "Registra dónde hay consenso sólido, dónde chocan las premisas y qué conclusión práctica adoptas tú.",
                cue: "El criterio propio nace exactamente en las zonas de fricción entre fuentes serias."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Leer tres libros enteros de principio a fin para responder una sola pregunta transversal"
            myth="Invertir tres meses leyendo 1.200 páginas completas cuando únicamente necesitas comparar cómo enfocan la fijación de precios tres manuales distintos."
            consequence="Llegas tarde a tomar tu decisión de trabajo o pierdes el hilo de la comparación entre el primer libro y el tercero."
            evidence="Extraer directamente mediante el índice el capítulo pertinente de cada obra y comparar argumentos y datos lado a lado en la misma tarde."
            explanation="En investigación aplicada, la lectura comparada dirigida por preguntas multiplica velocidad y rigor crítico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Elige una cuestión profesional o personal relevante hoy y compara dos artículos largos o capítulos de autores distintos en una mini-tabla de Acuerdos / Diferencias / Tu Veredicto."
            ]}
            solutionText={`Estructura rápida en 15 minutos:\n• Pregunta: «¿Conviene especializarse pronto o ser generalista al inicio de carrera?»\n• Coincidencia de ambos autores: dominar primero al menos una habilidad concreta vendible.\n• Diferencia: Autor A prioriza profundidad vertical 5 años; Autor B propone combinar dos disciplinas complementarias desde el año 2.\n• Mi veredicto hoy: construir base técnica sólida y añadir comunicación escrita como segunda habilidad.`}
            solutionExplanation="Contrastar perspectivas serias desarma dogmas con rapidez y forja juicio propio real."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-11" accentColor="amber" objective="Formar criterio propio contrastando capítulos homólogos entre distintas obras." />

          {/* CAP 12 */}
          <h2 id="papel-vs-pantallas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Eye className="w-8 h-8 text-amber-600 shrink-0" /> 12. Papel frente a pantallas y descanso visual para lecturas largas
          </h2>
          <p>
            El meta-análisis de Pablo Delgado y colegas sobre más de cincuenta estudios con 170.000 participantes encontró una ventaja consistente —aunque moderada— del papel frente a pantallas en comprensión profunda de textos informativos largos, especialmente cuando hay límite de tiempo. Parte de esa diferencia proviene de la <strong>memoria espacial táctil</strong> (recordar «esa gráfica estaba arriba en la página izquierda hacia la mitad del libro») y parte de un hábito condicionado: asociamos las pantallas con desplazamiento rápido, alertas de mensajería y lectura fragmentada.
          </p>
          <p>
            No hace falta renunciar a lo digital para leer con profundidad, pero sí elegir deliberadamente el soporte y proteger tus ojos. Los lectores de tinta electrónica sin navegador ni notificaciones recuperan casi toda la calma del papel con gran portabilidad; y cuando debas estudiar documentación técnica en monitor, activar el Modo Lectura a pantalla completa, silenciar avisos y aplicar la <strong>regla visual 20-20-20</strong> (cada 20 minutos mirar durante 20 segundos un punto lejano a ≥ 6 metros parpadeando conscientemente) reduce drásticamente la fatiga acomodativa.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Soporte de Lectura</th>
                  <th className="p-3.5">Fortalezas Principales</th>
                  <th className="p-3.5">Recomendación de Uso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Papel / Libro Físico</td><td className="p-3.5">Memoria espacial sólida, cero avisos, marginalia ágil a lápiz</td><td className="p-3.5">Estudio profundo, libros de referencia y lectura nocturna</td></tr>
                <tr><td className="p-3.5 font-bold">Tinta Electrónica (eReader)</td><td className="p-3.5">Portabilidad, sin reflejos intensos ni multitarea tentadora</td><td className="p-3.5">Ensayos extensos, novelas largas y desplazamientos</td></tr>
                <tr><td className="p-3.5 font-bold">Monitor / Tablet</td><td className="p-3.5">Búsqueda instantánea, hipervínculos, tablas y código interactivo</td><td className="p-3.5">Documentación técnica en Modo Lectura limpio + pausa 20-20-20</td></tr>
              </tbody>
            </table>
          </div>
          <InteractiveChecklistCard
            storageKey="lectura-entorno-retencion"
            title="Checklist de entorno limpio y descanso visual para lecturas largas"
            subtitle="Prepara en 60 segundos unas condiciones que protejan tanto tu comprensión como tu vista."
            accentColor="amber"
            items={[
              {
                id: "ent-notificaciones",
                label: "Silenciar alertas de mensajería y cerrar pestañas ajenas",
                detail: "Cada micro-interrupción destruye el mapa mental del argumento que estabas construyendo.",
                tag: "Atención"
              },
              {
                id: "ent-soporte",
                label: "Activar Modo Lectura limpio o pasar el texto a papel / eReader",
                detail: "Elimina barras laterales, banners y botones que invitan a hacer clic fuera.",
                tag: "Soporte"
              },
              {
                id: "ent-tipografia",
                label: "Ajustar columna a ~55–75 caracteres con contraste cómodo",
                detail: "Evita deslumbramiento nocturno y saltos erróneos al volver al inicio de línea.",
                tag: "Ergonomía"
              },
              {
                id: "ent-202020",
                label: "Aplicar la regla 20-20-20 frente a monitores retroiluminados",
                detail: "Cada 20 min, mirar ≥ 20 segundos un punto a ≥ 6 metros y parpadear a conciencia.",
                tag: "Vista"
              },
              {
                id: "ent-cierre",
                label: "Tener lápiz o ficha de cierre a mano antes de empezar",
                detail: "Te invita a dialogar con el texto desde la primera página en lugar de consumir pasivo.",
                tag: "Activo"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Estudiar textos densos junto a 18 pestañas abiertas y el chat corporativo parpadeando"
            myth="Abrir un PDF técnico importante en media pantalla mientras el correo y los mensajes internos siguen llegando al lado."
            consequence="La lectura fragmentada impide sostener cadenas argumentales largas y rebaja drásticamente la retención."
            evidence="Activar Modo Lectura a pantalla completa, usar lector de tinta electrónica o imprimir los 10 folios más críticos para trabajarlos a lápiz."
            explanation="Aislar el texto de estímulos competitivos devuelve de inmediato la capacidad de inmersión sostenida."
            source="Delgado et al. (2018), Educational Research Review."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "La próxima vez que abras un ensayo largo o informe digital, activa el Modo Lectura de tu navegador a pantalla completa (o envíalo a tu lector de tinta electrónica) y haz una pausa visual 20-20-20 a los veinte minutos."
            ]}
            solutionText={`Diferencia percibida desde el primer bloque:\n• Desaparecen los impulsos automáticos de cambiar de pestaña y los ojos llegan al minuto 40 sin ardor ni visión borrosa.\n• Retienes mejor la secuencia completa de argumentos al no romper el hilo cada cuatro minutos.`}
            solutionExplanation="Cuidar el soporte físico y digital es una palanca directa de comprensión, no un detalle menor."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-12" accentColor="amber" objective="Elegir el soporte lector idóneo cuidando fatiga visual y foco continuo." />

          {/* CAP 13 */}
          <h2 id="fichero-libros-vivo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 13. Fichero mínimo de libros leídos que realmente vuelves a consultar
          </h2>
          <p>
            Sincronizar automáticamente trescientas citas subrayadas de tu lector digital hacia una base de datos que jamás vuelves a abrir da una falsa tranquilidad archivística, pero aporta cero retención práctica. Un sistema de archivo lector solo cumple su propósito si te resulta tan ligero de redactar que lo mantienes todo el año y tan breve de leer que puedes consultarlo en treinta segundos antes de una reunión, una clase o una decisión importante.
          </p>
          <p>
            El formato con mejor relación esfuerzo-beneficio es la <strong>Ficha Mínima de Libro</strong>: esperas 48 horas tras terminar la obra —para dejar que el olvido filtre lo superficial y conserve lo memorable— y escribes en <strong>máximo 150 a 250 palabras a libro cerrado</strong> cuatro apartados exactos: la tesis central en dos frases, tres ideas o ejemplos sobresalientes, una crítica o matiz propio y una acción concreta para probar este mes. Solo al acabar ese borrador abres tus páginas con estrella (★) durante cinco minutos para afinar algún dato preciso.
          </p>
          <EditorialTemplateCard
            title="Ficha Mínima de Libro Leído (150–250 palabras a libro cerrado)"
            category="Archivo Vivo • Retención a Largo Plazo"
            accentColor="amber"
            template={`FICHA DE LIBRO — [TÍTULO Y AUTOR]
Fecha de lectura: [Mes / Año] | Categoría: [Ej. Ciencia cognitiva / Finanzas / Historia]

1. Tesis central con mis palabras (máximo 2 frases):
   [Qué defiende realmente el autor sin copiar la contraportada]

2. Tres ideas, distinciones o ejemplos que no quiero olvidar:
   • Idea 1: [Concepto + por qué importa]
   • Idea 2: [Dato o historia que ilustra el mecanismo]
   • Idea 3: [Distinción clave que cambia mi mapa mental]

3. Objeción, límite o matiz propio:
   [Dónde creo que el autor simplifica de más o qué contexto falta]

4. Una acción concreta que pruebo este mes:
   [Experimento medible en mi trabajo, estudio o vida diaria]`}
            usageTip="Guarda todas tus fichas en una sola carpeta o cuaderno alfabético; en doce meses tendrás un tesoro personal que puedes releer entero en veinte minutos."
          />
          <MythVsEvidenceCard
            title="Tardar seis horas transcribiendo cada subrayado en un resumen de 15 páginas"
            myth="Copiar a mano o teclear medio libro entero en un documento gigante cada vez que terminas un ensayo formativo."
            consequence="El trabajo burocrático posterior se vuelve tan pesado que empiezas a evitar leer libros exigentes y jamás vuelves a abrir esos resúmenes interminables."
            evidence="Limitar cada libro normal a una sola ficha breve de 150–250 palabras escrita desde recuerdo cerrado 48 horas después de terminarlo."
            explanation="Lo breve se relee, se conecta con otros libros y se aplica; los tomos de apuntes copiados mueren olvidados."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Escribe hoy la Ficha Mínima de 4 apartados del último libro valioso que terminaste, redactando el borrador completo sin abrir sus páginas hasta el final."
            ]}
            solutionText={`Ajuste rápido si recuerdas menos de lo esperado:\n• Si tras 48 horas solo recuerdas una idea suelta, consulta únicamente tus páginas con ★ y tus notas de fin de capítulo durante cinco minutos para completar la ficha.\n• Ese breve rescate refuerza el recuerdo exactamente en el punto óptimo de la curva del olvido.`}
            solutionExplanation="Cinco minutos bien estructurados al cerrar un libro fijan su valor durante años."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-13" accentColor="amber" objective="Capturar el valor duradero de cada libro en fichas breves reutilizables." />

          {/* CAP 14 */}
          <h2 id="abandonar-sin-culpa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-amber-600 shrink-0" /> 14. El arte de abandonar libros flojos o fuera de momento sin culpa
          </h2>
          <p>
            Incluso leyendo a buen ritmo durante toda una vida adulta, el número total de libros que podrás leer con atención real se mide en algunos cientos, frente a millones de obras publicadas. Por eso cada hora que inviertes por orgullo o por <em>sesgo de coste hundido</em> en terminar un libro inflado —uno de esos ensayos que estiran una idea de artículo en 300 páginas de anécdotas repetitivas— tiene un <strong>costo de oportunidad lector</strong> altísimo: le estás robando ese tiempo a un clásico o manual excelente que sí ampliaría tu criterio.
          </p>
          <p>
            Una regla práctica popularizada por la bibliotecaria Nancy Pearl facilita soltar sin culpa: la <strong>regla de las 50 páginas</strong>. Concedes al libro cincuenta páginas honestas (o cien menos tu edad si tienes más experiencia) tras haber hecho tu inspección previa; si al llegar ahí no aporta ideas nuevas, claridad ni disfrute genuino —y no es lectura obligatoria de examen o trabajo—, lo cierras con serenidad y pasas al siguiente candidato mejor. Abandonar rápido libros mediocres es el verdadero secreto para leer muchos grandes libros.
          </p>
          <ScenarioCompareCard
            title="Maratón de vanidad numérica vs. Filtro exigente de calidad lectora"
            subtitle="Dos maneras opuestas de invertir 25 minutos diarios de lectura a lo largo de un año completo."
            accentColor="amber"
            scenarios={[
              {
                label: "Reto de 50 libros a la fuerza",
                badge: "Cantidad sin poso",
                tone: "rose",
                metrics: [
                  { label: "Libros abandonados", value: "0 (por orgullo)" },
                  { label: "Relectura de joyas", value: "Nunca hay tiempo" },
                  { label: "Ideas aplicadas al año", value: "Muy pocas y borrosas" }
                ],
                summary: "Prioriza tachar títulos en una lista pública sobre elegir obras densas y digerirlas con calma."
              },
              {
                label: "12–15 obras filtradas + fichas",
                badge: "Criterio duradero",
                tone: "emerald",
                metrics: [
                  { label: "Libros filtrados a tiempo", value: "6–10 descartados en p. 50" },
                  { label: "Relectura de joyas", value: "2–3 clásicos releídos" },
                  { label: "Ideas aplicadas al año", value: "Altas y consultables" }
                ],
                summary: "Combina inspección previa, abandono sin culpa de libros flojos y fichas vivas de las obras que realmente dejan huella."
              }
            ]}
            takeaway="Un gran libro leído dos veces con lápiz y ficha propia transforma más tu mente que veinte bestsellers repetitivos devorados a la carrera."
          />
          <MythVsEvidenceCard
            title="Competir por leer 60 libros al año para presumir cifra en redes"
            myth="Tragar libros ligeros y redundantes con prisas solo para alcanzar una meta numérica pública antes del 31 de diciembre."
            consequence="Convierte el crecimiento intelectual y el disfrute lector en una carrera superficial que deja casi cero huella real."
            evidence="Priorizar calidad y profundidad: leer 12–18 libros extraordinarios al año con fichas breves, releer tus favoritos y cerrar rápido los mediocres."
            explanation="Nadie otorga premios por sufrir páginas vacías; el valor está en lo que cambia tu forma de pensar y actuar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Revisa hoy tu mesita de noche o tu lista de «leyendo actualmente»: si algún libro lleva semanas atascado tras la página 50 sin aportarte valor ni placer, ciérralo hoy mismo y sustitúyelo por uno que te despierte curiosidad genuina."
            ]}
            solutionText={`Efecto inmediato al soltar un libro atascado:\n• Desaparece el bloqueo silencioso que te hacía evitar el rato diario de lectura y mirar el móvil en su lugar.\n• Recuperas el impulso de leer veinte minutos cada día porque te apetece abrir la página siguiente.`}
            solutionExplanation="Leer debe ser curiosidad activa y criterio selectivo, nunca una condena por orgullo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Lectura Crítica y Hábito"
            question="¿Qué hábito distingue a un lector eficaz y crítico frente a quien acumula libros sin retener nada?"
            options={[
              "Usar lectura sintópica al investigar temas serios, resumir libros buenos en fichas breves desde memoria y abandonar sin culpa libros vacíos tras ~50 páginas",
              "Terminar obligatoriamente cada libro empezado aunque no aporte nada en 200 páginas",
              "Transcribir todas las páginas subrayadas en documentos de 20 páginas",
              "Leer siempre frente a pantallas llenas de alertas sin descansar la vista"
            ]}
            correctIndex={0}
            explanation="Correcto: comparación crítica entre fuentes, síntesis mínima viva y filtro exigente de calidad."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-14" accentColor="amber" objective="Aplicar filtros de calidad abandonando libros irrelevantes sin culpa." />

          {/* CAP 15 */}
          <h2 id="plan-30-dias-lectura" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-amber-600 shrink-0" /> 15. Plan práctico de entrenamiento lector de 30 días sin obsesiones
          </h2>
          <p>
            No necesitas cursos costosos ni ejercicios diarios agotadores de visión periférica para dar un salto real en fluidez y retención. Con <strong>20 a 25 minutos diarios</strong> durante treinta días —un hábito que además equivale a entre 12 y 18 libros al año si lo mantienes— consolidarás de manera natural la guía visual sin rigidez, la inspección previa de cinco minutos, el cambio consciente de marchas, el método SQ3R en textos densos y tu fichero personal de libros.
          </p>
          <p>
            El principio rector de este plan es proteger el placer de leer. Mide tu línea base únicamente el Día 1 y vuelve a medirla el Día 30 sobre un texto divulgativo neutro de dificultad comparable, evaluando siempre velocidad junto a comprensión cerrada. El resto del mes olvida el cronómetro: deja un libro bien elegido con un lápiz encima de la mesa y concéntrate en dialogar con las ideas del autor sin prisas artificiales.
          </p>
          <ProtocolCard
            title="Programa práctico de entrenamiento lector en 4 semanas (20–25 min/día)"
            subtitle="Progresión ordenada de una habilidad por semana para automatizar agilidad y memoria lectora."
            duration="30 días"
            intensity="20–25 min diarios"
            accentColor="amber"
            steps={[
              {
                label: "Semana 1 — Línea base + Guía visual (Pacer) sin regresiones",
                detail: "Mide tus ppm efectivas el Día 1 (2 minutos + resumen). Practica 15 minutos diarios con bolígrafo cerrado bajo la línea eliminando saltos atrás automáticos.",
                cue: "Ajusta ancho de columna y luz para leer sin tensión ocular."
              },
              {
                label: "Semana 2 — Inspección de 5 minutos y 4 marchas adaptativas",
                detail: "Aplica el protocolo Adler antes de cada libro o informe largo y declara en voz alta qué marcha (1 a 4) usarás antes de empezar.",
                cue: "Acelera en anécdotas redundantes y frena en argumentos nucleares."
              },
              {
                label: "Semana 3 — SQ3R + Marginalia sobria en tu libro técnico actual",
                detail: "Ejecuta al menos tres bloques SQ3R de 30 minutos usando el código de cuatro símbolos (★, ?, →, |) y cierre de dos frases por capítulo.",
                cue: "Respeta siempre el minuto de recitado a libro cerrado (R2)."
              },
              {
                label: "Semana 4 — Fichero vivo, filtro de 50 páginas y re-medición Día 30",
                detail: "Redacta 2 Fichas Mínimas de memoria, depura tu pila pendiente con la regla de 50 páginas y repite tu medición de 2 minutos el Día 30.",
                cue: "Compara no solo ppm, sino cuántas ideas recuerdas una semana después."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Cronometrar cada lectura diaria convirtiendo tus novelas nocturnas en un examen"
            myth="Encender el cronómetro cada noche al abrir una novela antes de dormir y frustrarte si bajaste 30 palabras por minuto respecto a ayer."
            consequence="Destruye el placer intrínseco de leer y transforma un hábito reparador en una obligación ansiosa."
            evidence="Medir únicamente el Día 1 y el Día 30 sobre textos informativos neutros; el resto de los días leer guiado por curiosidad, claridad y disfrute."
            explanation="El entrenamiento lector existe para darte más libertad, soltura y criterio, jamás para robarle calma a tus libros."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Deja esta misma noche el libro elegido para tu Semana 1 abierto sobre tu mesita o escritorio junto a un lápiz afilado y anota en la primera página la fecha de inicio de tus 30 días."
            ]}
            solutionText={`Diseño de entorno sin fricción:\n• Ver el libro abierto con el lápiz encima elimina los dos minutos de inercia que suelen acabar mirando el teléfono.\n• Mañana dedicas tus primeros 15 minutos con guía visual y el plan ya está en marcha.`}
            solutionExplanation="Pequeños gestos diarios repetidos con criterio construyen lectores lúcidos de por vida."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Lectura para Toda la Vida"
            question="¿Cuál es la mejor definición de lectura eficaz tras completar estos 15 capítulos?"
            options={[
              "Ajustar velocidad según dificultad y propósito, inspeccionar estructura antes de entrar, dialogar activamente con preguntas y guardar lo valioso en fichas breves",
              "Batir 1.500 palabras por minuto en todo tipo de documentos",
              "Pintar cada página con tres marcadores sin resumir nunca nada",
              "Leer por obligación libros aburridos solo para cumplir retos numéricos"
            ]}
            correctIndex={0}
            explanation="Correcto: criterio, flexibilidad de marchas, comprensión activa y síntesis duradera."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-15" accentColor="amber" objective="Completar el programa lector de 30 días uniendo agilidad y comprensión." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-amber-600 shrink-0" /> 6 Modelos y Fichas Copiables de Lectura Eficaz
          </h2>
          <p className="text-slate-600 mb-8">
            Seis plantillas editoriales listas para copiar en tu cuaderno o gestor de notas para medir tus palabras por minuto efectivas, estructurar fichas de libros, elegir marcha lectora, comparar tres autores en paralelo y planificar tu año lector sin prisas.
          </p>

          <EditorialTemplateCard
            title="1. Hoja de Medición Real de PPM Efectivas (Velocidad × Comprensión)"
            category="Nivel: Principiante • Diagnóstico"
            accentColor="amber"
            template={`MEDICIÓN DE LECTURA EFICAZ (DÍA 1 Y DÍA 30)
Texto de prueba (no ficción accesible): [Título]
Duración cronometrada: 2 minutos exactos

1. Palabras leídas en 2 minutos: [Ej. 640 palabras]
2. PPM brutas = Palabras ÷ 2 = [Ej. 320 ppm]
3. Prueba de comprensión a texto cerrado (5 puntos):
   [ ] Recuerdo la tesis principal exacta (+1)
   [ ] Recuerdo 2 argumentos o pruebas clave (+2)
   [ ] Puedo dar 1 ejemplo citado o propio (+1)
   [ ] Entiendo la conclusión o matiz final (+1)
   Puntuación total = [Ej. 4 / 5 → factor 0,80]

4. PPM EFECTIVAS = PPM brutas × (Aciertos ÷ 5) = [Ej. 320 × 0,80 = 256 ppm efectivas]

Regla sana: busca subir PPM efectivas manteniendo siempre ≥ 4/5 en comprensión.`}
            usageTip="Usa siempre dos textos distintos de dificultad similar el Día 1 y el Día 30 para comparar con honestidad."
          />

          <EditorialTemplateCard
            title="2. Ficha Mínima de Libro Leído (Protocolo 48 horas)"
            category="Nivel: Principiante • Retención"
            accentColor="amber"
            template={`FICHA MÍNIMA DE LIBRO — [TÍTULO] — [AUTOR]
Completada 48 h después de terminar (a libro cerrado)

• Tesis central en 2 frases propias:
  [Escribe sin abrir el libro qué problema resuelve y cuál es su postura central]

• 3 joyas concretas (ideas, ejemplos o distinciones):
  1. [Idea / ejemplo 1]
  2. [Idea / ejemplo 2]
  3. [Idea / ejemplo 3]

• Qué me hace dudar o contrastar con otro autor:
  [1 pregunta crítica]

• 1 aplicación práctica este mes:
  [Cambio concreto que probaré en mi rutina o trabajo]`}
            usageTip="Si te cuesta rellenar las 3 joyas, abre solo tus páginas marcadas con ★ durante 5 minutos y completa los huecos."
          />

          <EditorialTemplateCard
            title="3. Selector Rápido de Marcha Lectora (10 segundos antes de abrir)"
            category="Nivel: Intermedio • Lectura Adaptativa"
            accentColor="amber"
            template={`DECISIÓN PREVIA DE MARCHA LECTORA
Documento / Libro: [Nombre]
¿Para qué leo esto hoy?: [Decisión crítica / Estudio / Contexto / Disfrute]

[ ] ¿Es un contrato, cláusula financiera, demostración o código crítico?
    → MARCHA 1 (120–200 ppm): lectura lenta palabra por palabra, conservar subvocalización.
[ ] ¿Es un manual nuevo o tema técnico denso que debo retener?
    → MARCHA 2 (200–280 ppm): inspección 5 min + SQ3R + marginalia (★ ? → |).
[ ] ¿Es un ensayo accesible, biografía o divulgación en terreno conocido?
    → MARCHA 3 (300–420 ppm): puntero visual suave, acelerar en ejemplos repetitivos.
[ ] ¿Solo necesito evaluar si vale la pena o localizar una cifra puntual?
    → MARCHA 4 (≥ 500 ppm): skimming de subtítulos o scanning del dato concreto.`}
            usageTip="Pega esta tarjeta como separador dentro de tu libro actual durante la Semana 2 hasta que cambiar de marcha sea automático."
          />

          <EditorialTemplateCard
            title="4. Matriz de Lectura Sintópica (Comparar 3 Autores en Paralelo)"
            category="Nivel: Intermedio • Pensamiento Crítico"
            accentColor="amber"
            template={`MATRIZ SINTÓPICA — PREGUNTA TRANSVERSAL
Pregunta neutral que quiero resolver:
«[Ej. ¿Cuál es el factor determinante para retener mejor lo que leo?]»

• Autor A ([Libro + Capítulos consultados]):
  Postura y prueba principal: [Resumen en 2 líneas en vocabulario común]

• Autor B ([Libro + Capítulos consultados]):
  Postura y prueba principal: [Resumen en 2 líneas en vocabulario común]

• Autor C ([Libro + Capítulos consultados]):
  Postura y prueba principal: [Resumen en 2 líneas en vocabulario común]

• Consensos sólidos entre los tres: [Dónde coinciden las evidencias]
• Desacuerdos clave: [Dónde chocan sus premisas o contextos]
• Mi síntesis práctica propia: [Qué criterio adopto yo tras comparar los tres]`}
            usageTip="Excelente para preparar informes, artículos, decisiones de inversión o trabajos académicos sin caer en el sesgo de una sola fuente."
          />

          <EditorialTemplateCard
            title="5. Proyector Anual Realista según Minutos Diarios Disponibles"
            category="Nivel: Intermedio • Hábito Sostenible"
            accentColor="amber"
            template={`PLAN ANUAL REALISTA DE LECTURA (SIN TRASNOCHAR)
Cálculo orientativo basado en ~330 días reales al año y libros medios de ~65.000 palabras (~250 páginas):

• 15 min/día a ~260 ppm → ~3.900 palabras/día → ~19 libros medianos al año (~1,5/mes)
• 20 min/día a ~280 ppm → ~5.600 palabras/día → ~28 libros medianos al año (~2/mes)
• 30 min/día a ~300 ppm → ~9.000 palabras/día → ~45 libros medianos al año (~3–4/mes)

MI COMPROMISO REALISTA:
• Franja fija diaria protegida: [Ej. 21:30–21:55 sin teléfono en el dormitorio]
• Proporción sugerida: 50 % formación/ensayo profundo + 50 % literatura o curiosidad libre
• Cupo reservado para releer 2 obras extraordinarias este año: [Título 1] y [Título 2]`}
            usageTip="Prioriza la regularidad diaria de 20 minutos sobre objetivos numéricos altos; las fichas y la relectura valen más que la cifra final."
          />

          <EditorialTemplateCard
            title="6. Auditoría con la Regla de las 50 Páginas (Filtro Sin Culpa)"
            category="Nivel: Intermedio-Avanzado • Criterio Lector"
            accentColor="amber"
            template={`AUDITORÍA DE FILTRO LECTOR (PÁGINA 50)
Libro evaluado: [Título y Autor]
Página actual: [Ej. Página 55] | ¿Es lectura obligatoria de trabajo/examen?: [Sí / No]

EVALUACIÓN HONESTA (1 a 5):
• Densidad de ideas nuevas o matices útiles: [1–5]
• Claridad de escritura y calidad de pruebas: [1–5]
• Ganas reales de abrirlo mañana: [1–5]

DECISIÓN AUTOMÁTICA:
[ ] Si es obligatorio → Cambiar a SQ3R en bloques cortos de 20 min y extraer solo lo evaluable.
[ ] Si NO es obligatorio y la media es ≤ 2 → CERRAR SIN CULPA hoy y pasar al siguiente mejor candidato.
[ ] Si la media es ≥ 3 → Continuar con marginalia limpia y preparar ficha al terminar.

Motivo breve (1 línea): [Ej. Repite la misma anécdota desde el capítulo 1 sin aportar evidencia nueva]`}
            usageTip="Revisa tu mesita de noche una vez al mes con esta hoja para mantener viva tu curiosidad lectora todo el año."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> Glosario de Lectura Eficaz y Retención (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="amber" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-amber-600 shrink-0" /> Preguntas Frecuentes sobre Velocidad y Comprensión
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-amber-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Estudios científicos y guías recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://journals.sagepub.com/doi/10.1177/1529100615623267" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Rayner et al. (2016) — So Much to Read, So Little Time: How Do We Read, and Can Speed Reading Help? <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.sciencedirect.com/science/article/pii/S1747938X18300101" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Delgado et al. — Meta-análisis sobre comprensión lectora en papel frente a pantallas <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://en.wikipedia.org/wiki/SQ3R" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Resumen histórico y pedagógico del método SQ3R <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Consolida aún más tu capacidad de estudio y foco:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/aprender-a-aprender" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Aprender a Aprender
                </Link>
                <Link href="/guias/minimalismo-digital" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 hover:bg-amber-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Minimalismo Digital
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-05-18" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="lectura-veloz-retencion" category="crecimiento" />
      </main>
    </div>
  );
}
