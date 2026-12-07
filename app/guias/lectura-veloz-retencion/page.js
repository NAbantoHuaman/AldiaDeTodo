import Link from 'next/link';
import Image from 'next/image';
import {
  Lightbulb, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Eye, Brain, Target, Compass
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
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • SQ3R & Sintópica • 6 Herramientas</span>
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
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Scripts + Fichero</div>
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
            <a href="#proyectos" className="text-amber-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Calculadoras y Fichas</a>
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
            <strong>Introducción:</strong> Internet está lleno de cursos que prometen leer un libro de 300 páginas en 20 minutos manteniendo comprensión del 100 %. La investigación empírica en movimientos oculares (Rayner, Pollatsek) muestra que esa promesa es físicamente falsa: el cuello de botella real está en entender el significado de cada frase, no en mover más rápido el ojo.
          </p>
          <CodeBlock
            code={`// Realidad cientifica de velocidades lectoras (Rayner et al.)
const velocidadesRealesPPM = {
  estudioDenso: "150 - 220 ppm",
  lecturaNormalFluida: "230 - 320 ppm",
  lectorEntrenadoTextoLigero: "350 - 480 ppm",
  skimmingExploratorio: "600+ ppm (captura estructura, NO comprension fina)"
};
console.log(velocidadesRealesPPM.lectorEntrenadoTextoLigero);`}
            language="javascript"
            title="velocidades_reales_ciencia.js"
          />
          <CodeBlock
            code={`// Formula real del ahorro de tiempo lector
const ahorroReal = "Ahorraras mucho mas tiempo filtrando malos capitulos y entendiendo a la primera que intentando batir cronometro.";
console.log(ahorroReal);`}
            language="javascript"
            title="enfoque_comprension_eficaz.js"
          />
          <MistakeCard
            title="Evaluar tu progreso lector por cuántas páginas pasaste por minuto sin poder resumir el capítulo"
            language="bash"
            wrongCode={`# "Hoy lei 90 paginas en 1 hora (aunque no recuerdo la tesis del autor)"`}
            errorText="Leer rápido sin recordar nada equivale a cero minutos útiles."
            fixedCode={`# Medir eficacia real: velocidad comoda + capacidad de explicar las 3 ideas centrales al cerrar`}
            explanation="Velocidad sin comprensión es solo pasar hojas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Mide hoy tu línea base real en un texto estándar contando palabras leídas en 2 minutos y escribiendo 2 frases resumen al parar."
            ]}
            solutionCode={`// Ejemplo: 520 palabras en 2 min = 260 ppm con resumen claro. Desde ahi puedes mejorar fluidez a 320-380 ppm sin sacrificar comprension.`}
            language="javascript"
            solutionExplanation="Conocer tu punto de partida evita perseguir fantasías."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-01" accentColor="amber" objective="Separar mejora lectora real de promesas falsas sin base científica." />

          {/* CAP 02 */}
          <h2 id="fisiologia-ocular" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-amber-600 shrink-0" /> 2. Cómo leen tus ojos: fijaciones, movimientos sacádicos y campo visual
          </h2>
          <p>
            <strong>Introducción:</strong> Aunque creas deslizar la vista de forma continua por el renglón, tus ojos saltan en pequeños brincos llamados <strong>sacadas</strong> y se detienen cada 1–2 palabras en <strong>fijaciones</strong> de un cuarto de segundo. Solo en la zona central nítida (fóvea) distinguimos letras exactas.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Componente Ocular</th>
                  <th className="p-3.5">Duración / Alcance</th>
                  <th className="p-3.5">Implicación Práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Fijación</td><td className="p-3.5">~200–250 ms cada una</td><td className="p-3.5">Dónde el cerebro extrae letras y significado</td></tr>
                <tr><td className="p-3.5 font-bold">Sacada</td><td className="p-3.5">~20–40 ms salto adelante</td><td className="p-3.5">No procesa detalle nuevo durante el salto</td></tr>
                <tr><td className="p-3.5 font-bold">Ventana Perceptual</td><td className="p-3.5">~14–15 letras a la derecha</td><td className="p-3.5">Permite anticipar longitud de la palabra siguiente</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Por que no funciona leer 'una linea entera de golpe' sin mover ojos
const limiteFoveal = {
  zonaNitidaLetras: "alrededor de 7-9 caracteres de alta agudeza en el centro",
  mejoraPosible: "reducir fijaciones repetidas innecesarias por palabra corta"
};
console.log(limiteFoveal.mejoraPosible);`}
            language="javascript"
            title="limites_reales_fovea.js"
          />
          <CodeBlock
            code={`// Ajuste tipografico que acelera lectura digital al instante
const tipografiaComoda = { anchoLineaCaracteres: "55-75 caracteres max", interlineado: "1.5x", contraste: "alto sin brillo excesivo" };
console.log(tipografiaComoda);`}
            language="javascript"
            title="diseno_pagina_lectura.js"
          />
          <MistakeCard
            title="Intentar mirar al centro fijo de una página esperando absorber párrafos en foto ('lectura fotográfica')"
            language="bash"
            wrongCode={`# Bajar vista por el centro de una pagina esperando "fotografiar" con vision periferica`}
            errorText="La agudeza fuera de la fóvea no resuelve letras ni palabras precisas; solo ves manchas borrosas."
            fixedCode={`# Leer frases limpias de izquierda a derecha agrupando palabras cortas con ritmo constante`}
            explanation="Trabajar a favor de la anatomía real del ojo rinde resultados reales."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "En tu lector electrónico o navegador, estrecha el ancho de la columna de lectura a ~65 caracteres y sube un punto el tamaño de fuente."
            ]}
            solutionCode={`// Columnas muy anchas obligan al ojo a perderse al volver al renglon siguiente.`}
            language="javascript"
            solutionExplanation="Menos esfuerzo buscando el inicio de línea reduce fatiga y errores."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-02" accentColor="amber" objective="Ajustar formato y expectativas a la fisiología real del ojo lector." />

          {/* CAP 03 */}
          <h2 id="reducir-regresiones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-amber-600 shrink-0" /> 3. Reducir regresiones innecesarias usando guía visual (puntero)
          </h2>
          <p>
            <strong>Introducción:</strong> Alrededor del 15 % de los movimientos oculares en lectores cansados son <strong>regresiones</strong>: volver atrás renglones que sí entendiste pero perdiste por distracción. Deslizar suavemente la punta del dedo, un bolígrafo cerrado o una tarjeta debajo de la línea fija el foco y reduce saltos erráticos.
          </p>
          <CodeBlock
            code={`// Efecto limpio de usar guia visual (Pacer) 10 min al dia
const efectoPuntero = {
  sinGuia: "saltos atras frecuentes por micro-distracciones",
  conGuiaSuave: "ritmo parejo hacia adelante (+15-25 % fluidez sin forzar mente)",
  excepcion: "SI retrocede intencionadamente cuando una idea clave de verdad no se entendio"
};
console.log(efectoPuntero.conGuiaSuave);`}
            language="javascript"
            title="guia_visual_pacer.js"
          />
          <CodeBlock
            code={`// Tecnica sencilla de margen interno (evitar leer bordes vacios)
const ahorroBarrido = "Empezar la guia en la segunda palabra de la linea y soltar en la penultima aprovecha vista periférica.";
console.log(ahorroBarrido);`}
            language="javascript"
            title="entrada_salida_linea.js"
          />
          <MistakeCard
            title="Prohibirte volver atrás incluso cuando acabas de perder el sentido de un párrafo difícil"
            language="bash"
            wrongCode={`# Seguir deslizando el dedo a toda prisa aunque llevas media pagina sin entender nada`}
            errorText="Elimina las regresiones útiles de comprensión y deja solo ruido visual."
            fixedCode={`# Usar guia para evitar regresiones por pereza ocular, pero detenerte si algo importante fallo`}
            explanation="La meta siempre es comprender fluido, nunca avanzar ciego."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Lee hoy durante 10 minutos seguidos usando un bolígrafo cerrado justo debajo de cada línea a velocidad cómoda."
            ]}
            solutionCode={`// Notaras menos cansancio ocular y menor tendencia a releer el mismo parrafo por aburrimiento.`}
            language="javascript"
            solutionExplanation="El movimiento constante de mano ancla la atención igual que un metrónomo."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-03" accentColor="amber" objective="Eliminar retrocesos visuales automáticos manteniendo control sobre la comprensión." />

          {/* CAP 04 */}
          <h2 id="papel-subvocalizacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 4. El papel real de la subvocalización: cuándo reducirla y cuándo conservarla
          </h2>
          <p>
            <strong>Introducción:</strong> Esa voz interna que "lee" en silencio dentro de tu cabeza ayuda a mantener palabras en la memoria fonológica mientras terminas de leer una oración larga con subordinadas. Intentar borrarla a la fuerza contando "1-2-3" en voz alta suele arruinar la comprensión en textos técnicos. Lo práctico es evitar mover físicamente los labios y suavizarla en textos ligeros familiares.
          </p>
          <CodeBlock
            code={`// Regla practica sobre subvocalizacion segun tipo de texto
function tratarSubvocalizacion(complejidadTexto) {
  if (complejidadTexto === "alta") return "CONSERVARLA: ayuda a mantener sintaxis y matices tecnicos";
  return "ACELERAR RITMO: leer mas rapido que tu voz hablada (320-400 ppm) suavizando articulacion mental";
}
console.log(tratarSubvocalizacion("baja"));`}
            language="javascript"
            title="criterio_subvocalizacion.js"
          />
          <CodeBlock
            code={`// Limite natural de voz hablada vs lectura fluida
const ritmos = { hablarEnVozAlta: "130-160 ppm", lecturaMentalFluida: "280-400 ppm" };
console.log(ritmos);`}
            language="javascript"
            title="ritmo_habla_vs_lectura.js"
          />
          <MistakeCard
            title="Practicar trucos de distraerte contando 'A-E-I-O-U' en voz alta mientras lees un manual serio"
            language="bash"
            wrongCode={`# Canturrear numeros para "callar la voz interna" leyendo economia o codigo`}
            errorText="Ocupa tu bucle fonológico con basura auditiva impidiendo integrar el significado real de las frases."
            fixedCode={`# Dejar de mover labios/lengua y acelerar suavemente el puntero en textos sencillos`}
            explanation="Suavizar por velocidad natural funciona; sabotear tu memoria fonológica no."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Prueba hoy leer un artículo divulgativo conocido empujando el ritmo del puntero un 20 % sobre tu velocidad habitual para notar cómo la voz interna se vuelve ligera sin desaparecer del todo."
            ]}
            solutionCode={`// Al pasar de 220 a 310 ppm en articulos familiares, procesas ideas enteras sin perder el hilo.`}
            language="javascript"
            solutionExplanation="Entrenamiento gradual supera siempre trucos artificiales."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-04" accentColor="amber" objective="Calibrar la subvocalización según dificultad del texto en lugar de luchar contra ella." />

          {/* CAP 05 */}
          <h2 id="lectura-adaptativa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-amber-600 shrink-0" /> 5. Lectura adaptativa: no todo texto se lee a la misma velocidad
          </h2>
          <p>
            <strong>Introducción:</strong> Conducir un coche siempre a 140 km/h —en autopista despejada y en un callejón escolar con niebla— acabaría en accidente. Igual pasa al leer: un lector hábil cambia de marcha según el objetivo y la densidad del texto.
          </p>
          <CodeBlock
            code={`// Cuatro marchas de lectura consciente
const marchasLectoras = {
  marcha1_lenta: "Contratos, demostraciones matematicas, filosofia densa (120-200 ppm)",
  marcha2_estudio: "Manuales tecnicos con notas y preguntas (200-280 ppm)",
  marcha3_fluida: "Ensayo accesible, biografias, noticias bien escritas (300-420 ppm)",
  marcha4_exploracion: "Skimming para evaluar si leer un libro o buscar un dato (>500 ppm)"
};
console.log(Object.keys(marchasLectoras).length);`}
            language="javascript"
            title="cuatro_marchas_lectura.js"
            output="4"
          />
          <CodeBlock
            code={`// Decision previa de 10 segundos antes de leer cualquier PDF o libro
const preguntaObjetivo = "¿Para que leo exactamente esto hoy: entretenimiento, estructura general o dominio tecnico?";
console.log(preguntaObjetivo);`}
            language="javascript"
            title="definir_objetivo_antes_leer.js"
          />
          <MistakeCard
            title="Leer con la misma velocidad lenta las 40 páginas de agradecimientos y relleno que los 3 capítulos centrales"
            language="bash"
            wrongCode={`# Dedicar exactamente igual ritmo palabra a palabra desde la portada hasta el colofon`}
            errorText="Malgasta horas en anécdotas de relleno dejando poca energía para argumentos clave."
            fixedCode={`# Pasar rápido por ejemplos redundantes (marcha 3-4) y frenar a marcha 1 en argumentos nucleares`}
            explanation="El ahorro real de tiempo viene de regular velocidad por densidad de valor."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Antes de tu lectura de esta noche, declara en voz alta qué marcha vas a usar y por qué."
            ]}
            solutionCode={`// Ejemplo: "Lectura recreativa de novela -> sin reloj ni notas, puro disfrute fluido".`}
            language="javascript"
            solutionExplanation="Saber para qué lees quita presión absurda y mejora disfrute."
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
            <strong>Introducción:</strong> En su obra clásica <em>Cómo leer un libro</em>, Mortimer Adler explica que abrir un libro técnico por la página 1 sin haber mirado el mapa general es como entrar a una ciudad desconocida de noche sin plano. Cinco minutos de inspección previa multiplican la comprensión de todas las páginas siguientes.
          </p>
          <CodeBlock
            code={`// Rutina de 5 minutos exactos antes de leer un libro formativo
const inspeccionAdler = [
  "Min 1: Portada, contraportada y fecha de publicacion (contexto e intencion)",
  "Min 2: Indice completo leyendo estructura de partes y capitulos",
  "Min 3: Prefacio/Introduccion + capitulo de conclusiones finales",
  "Min 4-5: Hojear 2-3 capitulos clave leyendo subtitulos y primeros parrafos"
];
console.log(inspeccionAdler.length);`}
            language="javascript"
            title="inspeccion_previa_5_min.js"
            output="4"
          />
          <CodeBlock
            code={`// Resultado de la inspeccion previa
const mapaLibro = "¿Que problema intenta resolver el autor y que 2 capitulos me interesan mas hoy?";
console.log(mapaLibro);`}
            language="javascript"
            title="mapa_mental_libro.js"
          />
          <MistakeCard
            title="Considerar hacer trampas mirar la conclusión final o el índice antes de empezar un ensayo técnico"
            language="bash"
            wrongCode={`# No querer "hacerse spoilers" en un manual de finanzas o biologia`}
            errorText="Un libro técnico no es una novela policíaca: conocer primero la tesis hace mucho más fácil evaluar cada prueba intermedia."
            fixedCode={`# En no ficcion, leer siempre el mapa del final e indice primero`}
            explanation="Conocer el destino ayuda a entender cada curva del camino."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Toma un libro técnico o ensayo pendiente de tu estantería y haz únicamente la inspección previa de 5 minutos cronometrados."
            ]}
            solutionCode={`// Veras que en 5 minutos ya puedes explicar de que trata y si realmente vale invertir 6 horas leyendo completo.`}
            language="javascript"
            solutionExplanation="La inspección sirve tanto para entender mejor como para filtrar libros flojos."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-06" accentColor="amber" objective="Construir un mapa estructural previo de cualquier libro en cinco minutos." />

          {/* CAP 07 */}
          <h2 id="skimming-scanning" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Eye className="w-8 h-8 text-amber-600 shrink-0" /> 7. Skimming y scanning estratégico sin autoengaño superficial
          </h2>
          <p>
            <strong>Introducción:</strong> <strong>Skimming</strong> (capturar idea general por encabezados y frases iniciales) y <strong>scanning</strong> (cazar un dato puntual concreto) son herramientas válidas cuando se usan honestamente para decidir qué leer a fondo —nunca como sustituto de estudiar en profundidad lo que sí importa.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Técnica</th>
                  <th className="p-3.5">Qué Buscas</th>
                  <th className="p-3.5">Cuándo Aplicarla</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Skimming</td><td className="p-3.5">Tesis global y estructura de secciones</td><td className="p-3.5">Filtrar informes largos o decidir qué capítulo estudiar</td></tr>
                <tr><td className="p-3.5 font-bold">Scanning</td><td className="p-3.5">Un dato específico (cifra, fecha, palabra clave)</td><td className="p-3.5">Documentación técnica, tablas y leyes extensas</td></tr>
                <tr><td className="p-3.5 font-bold">Lectura Profunda</td><td className="p-3.5">Razonamiento completo y matices</td><td className="p-3.5">Secciones nucleares tras haber filtrado con skimming</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Regla de parrafos en textos informativos bien editados
const reglaParrafo = "En ensayos y articulos, el 70 % de la tesis de cada parrafo suele estar en la primera frase y la conclusion en la ultima.";
console.log(reglaParrafo);`}
            language="javascript"
            title="anatomia_parrafo_skimming.js"
          />
          <CodeBlock
            code={`// Evitar autoengaño al ojear informes del trabajo
const reglaHonestidad = "Si tras hacer skimming necesitas citar o decidir dinero sobre ese documento, frena y leelo en profundidad.";
console.log(reglaHonestidad);`}
            language="javascript"
            title="limite_etico_skimming.js"
          />
          <MistakeCard
            title="Hacer skimming a un contrato o pliego técnico y asumir luego condiciones por no leer letra clave"
            language="bash"
            wrongCode={`# Ojear por encima clausulas de penalizacion o renovacion automatica`}
            errorText="El scanning sirve para localizar dónde está la cláusula; leerla bien exige marcha lenta."
            fixedCode={`# Usar scanning para encontrar seccion critica -> cambiar a marcha 1 lenta palabra por palabra`}
            explanation="Combinar ambas marchas ahorra tiempo sin asumir riesgos ciegos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Toma un informe extenso o artículo largo pendiente, haz skimming de 2 minutos sobre subtítulos y decide qué única sección merece lectura detenida."
            ]}
            solutionCode={`// Filtrar antes de leer evita gastar veinte minutos en secciones irrelevantes para tu pregunta actual.`}
            language="javascript"
            solutionExplanation="Decidir qué NO leer completo duplica tu productividad lectora."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-07" accentColor="amber" objective="Combinar exploración rápida para filtrar textos con lectura profunda selectiva." />

          {/* CAP 08 */}
          <h2 id="metodo-sq3r" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-amber-600 shrink-0" /> 8. Método SQ3R aplicado a libros densos, manuales y apuntes técnicos
          </h2>
          <p>
            <strong>Introducción:</strong> Creado por Francis Robinson en 1946 y validado durante décadas en educación superior, <strong>SQ3R</strong> convierte leer pasivamente en un proceso activo de cinco pasos rápidos: Inspeccionar, Preguntar, Leer, Recitar y Repasar.
          </p>
          <CodeBlock
            code={`const metodoSQ3R = {
  S_Survey: "Hojear titulos, graficos y resumen del capitulo en 2 minutos",
  Q_Question: "Convertir cada subtitulo en pregunta concreta antes de leerlo",
  R1_Read: "Leer buscando activamente la respuesta a esa pregunta",
  R2_Recite: "Al cerrar la seccion, responder con tus palabras sin mirar el texto",
  R3_Review: "Repasar preguntas clave al dia siguiente y a los 7 dias"
};
console.log(Object.keys(metodoSQ3R).length);`}
            language="javascript"
            title="cinco_fases_sq3r.js"
            output="5"
          />
          <CodeBlock
            code={`// Ejemplo de paso Question sobre un subtitulo real
const subtituloOriginal = "4. Causas de la inflacion subyacente";
const convertidoAPregunta = "¿Que diferencia a la inflacion subyacente de la general y que tres factores la impulsan?";
console.log(convertidoAPregunta);`}
            language="javascript"
            title="ejemplo_sq3r_pregunta.js"
          />
          <MistakeCard
            title="Saltarse la fase Recite (R2) en SQ3R porque 'toma dos minutos más'"
            language="bash"
            wrongCode={`# Leer preguntas y texto pero seguir enseguida al siguiente capitulo sin probar recuerdo`}
            errorText="Sin la pausa de recitado cerrado se pierde casi toda la ventaja retentiva del método."
            fixedCode={`# Pausar 60 segundos al acabar cada apartado y formular la respuesta de memoria`}
            explanation="Esos sesenta segundos graban la estructura en memoria duradera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Aplica los 5 pasos de SQ3R en un solo capítulo corto de un libro de estudio o artículo técnico hoy."
            ]}
            solutionCode={`// Al terminar con R2 y R3 al dia siguiente comprobaras que el contenido sigue nitido sin releer todo.`}
            language="javascript"
            solutionExplanation="Estudiar con preguntas previas mantiene despierta la curiosidad."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-08" accentColor="amber" objective="Aplicar SQ3R en textos densos transformando subtítulos en preguntas activas." />

          {/* CAP 09 */}
          <h2 id="vocabulario-y-contexto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-amber-600 shrink-0" /> 9. El verdadero acelerador de velocidad: vocabulario y conocimiento previo
          </h2>
          <p>
            <strong>Introducción:</strong> ¿Por qué lees una novela en tu idioma tres veces más rápido que un tratado de derecho tributario? No porque tus ojos sean más lentos en derecho, sino porque desconoces términos y marcos previos. La ciencia demuestra que ampliar tu léxico y base conceptual es lo que de verdad acelera la lectura fluida.
          </p>
          <CodeBlock
            code={`// Regla practica ante palabras tecnicas desconocidas
const manejoJergaNueva = {
  siApareceUnaVez: "Inferir por contexto y seguir si no bloquea la frase",
  siSeRepiteTresVeces: "Detenerse 30s, buscar definicion precisa y anotar un ejemplo propio"
};
console.log(manejoJergaNueva.siSeRepiteTresVeces);`}
            language="javascript"
            title="ampliar_vocabulario_sector.js"
          />
          <CodeBlock
            code={`// Lectura introductoria en cascada al entrar a un campo nuevo
const cascadaTemaNuevo = ["1. Articulo divulgativo corto", "2. Libro accesible de panorama general", "3. Manual tecnico profundo"];
console.log(cascadaTemaNuevo.join(" -> "));`}
            language="javascript"
            title="escalera_conocimiento_previo.js"
          />
          <MistakeCard
            title="Empezar una disciplina nueva intentando leer directamente tratados académicos densos sin base previa"
            language="bash"
            wrongCode={`# Comprar el manual universitario de 900 paginas sin haber leido una introduccion clara antes`}
            errorText="Cada frase contiene tres palabras desconocidas y la velocidad cae a 60 ppm frustrantes."
            fixedCode={`# Leer primero una guia practica clara o resumen divulgativo para montar el esqueleto conceptual`}
            explanation="Una tarde leyendo una buena introducción acelera el manual avanzado diez veces."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Anota las últimas tres palabras técnicas que leíste por encima sin entender bien y búscales hoy una definición con ejemplo concreto."
            ]}
            solutionCode={`// Cada palabra clave dominada es un bloque Lego listo para acelerar docenas de articulos futuros.`}
            language="javascript"
            solutionExplanation="Invertir en vocabulario da retornos compuestos en toda tu lectura."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-09" accentColor="amber" objective="Acelerar comprensión lectora fortaleciendo léxico y conocimientos base." />

          {/* CAP 10 */}
          <h2 id="notas-marginales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 10. Notas marginales y síntesis cerrada para no olvidar en 48 horas
          </h2>
          <p>
            <strong>Introducción:</strong> Subrayar páginas enteras con rotulador amarillo solo tiñe papel sin obligarte a pensar. Usar un sistema simple de símbolos en el margen (estrella para idea central, signo de interrogación para duda, flecha para acción) y resumir el capítulo en 3 líneas al final mantiene tu mente activa y lista para repasar luego.
          </p>
          <CodeBlock
            code={`// Codigo de 4 simbolos limpios al margen de libros o PDFs
const codigoMarginalia = {
  "★": "Idea tesis central del capitulo (maximo 1-2 por seccion)",
  "?": "Afirmacion que falta contrastar con otra fuente",
  "→": "Experimento o cambio concreto que quiero probar esta semana",
  "|": "Parrafo ejemplo excelente que respalda la tesis"
};
console.log(Object.keys(codigoMarginalia));`}
            language="javascript"
            title="codigo_marginalia_simple.js"
          />
          <CodeBlock
            code={`// Sintesis de fin de capitulo en el margen inferior
const resumenFinCapitulo = "Escribir 2 frases propias respondiendo: ¿Que cambia este capitulo en como entiendo o hago X?";
console.log(resumenFinCapitulo);`}
            language="javascript"
            title="resumen_dos_frases.js"
          />
          <MistakeCard
            title="Subrayar más del 40 % del texto en cada página"
            language="bash"
            wrongCode={`# Pintar parrafos completos enteros de amarillo brillante`}
            errorText="Si todo está destacado, nada está destacado; al volver un mes después sigues teniendo que releer todo."
            fixedCode={`# Limitar marcas a máximo 1-2 ideas por pagina + palabra clave escrita al margen a lapiz`}
            explanation="Escribir cuatro palabras propias al margen vale diez veces más que diez líneas subrayadas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Adopta los 4 símbolos limpios de marginalia en tu libro actual sustituyendo el subrayador continuo."
            ]}
            solutionCode={`// Al terminar el libro solo tendras que repasar las paginas con estrella y tus notas finales de capitulo.`}
            language="javascript"
            solutionExplanation="Convierte libros en herramientas de consulta rápida para años."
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
            <strong>Introducción:</strong> Cuando quieres formarte criterio serio sobre inversión, historia o nutrición, leer un único bestseller te deja atrapado en el sesgo de un solo autor. En la <strong>lectura sintópica</strong> tomas tres libros sobre el mismo tema, vas directo a los capítulos sobre la misma pregunta y contrastas dónde coinciden y dónde chocan sus pruebas.
          </p>
          <CodeBlock
            code={`// Flujo rapido de lectura sintopica sobre una pregunta concreta
const pasosSintopica = [
  "1. Definir pregunta precisa (ej. '¿como manejan el riesgo los tres autores?')",
  "2. Localizar por indice solo los capitulos pertinentes en cada libro",
  "3. Traducir conceptos a vocabulario comun y tabular acuerdos vs desacuerdos"
];
console.log(pasosSintopica.length);`}
            language="javascript"
            title="pasos_lectura_sintopica.js"
            output="3"
          />
          <MistakeCard
            title="Leer el libro entero de principio a fin cuando estás investigando una sola pregunta transversal"
            language="bash"
            wrongCode={`# Leer 1.200 paginas completas de tres libros cuando solo te interesa el capitulo de precios en cada uno`}
            errorText="Tardas tres meses en resolver una pregunta de trabajo de esta semana."
            fixedCode={`# Extraer directamente el capitulo relevante de cada obra y comparar evidencia lado a lado`}
            explanation="En investigación aplicada mandan tus preguntas, no el orden del libro."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Elige un tema profesional de tu interés y compara las posturas de dos artículos o libros diferentes en una tabla simple de Acuerdos / Diferencias."
            ]}
            solutionCode={`// Contrastar dos perspectivas desarma dogmas rapidamente y construye criterio propio real.`}
            language="javascript"
            solutionExplanation="Pensar crítico nace de comparar fuentes independientes."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-11" accentColor="amber" objective="Formar criterio propio contrastando capítulos homólogos entre distintas obras." />

          {/* CAP 12 */}
          <h2 id="papel-vs-pantallas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Eye className="w-8 h-8 text-amber-600 shrink-0" /> 12. Papel frente a pantallas y descanso visual para lecturas largas
          </h2>
          <p>
            <strong>Introducción:</strong> Leer en móvil entre alertas de chats fragmenta la atención continua necesaria para argumentos largos. Tanto el papel físico como los lectores dedicados de tinta electrónica (sin navegador ni avisos) ofrecen ventajas notables para estudio largo frente al monitor retroiluminado con veinte pestañas abiertas.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Soporte</th>
                  <th className="p-3.5">Fortalezas</th>
                  <th className="p-3.5">Recomendación de Uso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Papel / Libro Físico</td><td className="p-3.5">Memoria espacial sólida, cero notificaciones</td><td className="p-3.5">Estudio profundo, esquemas y lectura nocturna</td></tr>
                <tr><td className="p-3.5 font-bold">Tinta Electrónica (eReader)</td><td className="p-3.5">Portabilidad, poco cansancio visual sin luz azul intensa</td><td className="p-3.5">Ensayos largos, novelas y viajes</td></tr>
                <tr><td className="p-3.5 font-bold">Monitor / Tablet</td><td className="p-3.5">Búsqueda rápida, código y enlaces activos</td><td className="p-3.5">Documentación técnica con modo lector limpio + pausa 20-20-20</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Proteccion ocular en lectura frente a monitor (Regla 20-20-20)
const cuidadoVisual = { cadaMinutos: 20, mirarDistanciaMetros: 6, duracionSegundos: 20, parpadearConsciente: true };
console.log(cuidadoVisual);`}
            language="javascript"
            title="regla_visual_20_20_20.js"
          />
          <MistakeCard
            title="Intentar estudiar textos densos en el navegador con 18 pestañas de redes y correo parpadeando"
            language="bash"
            wrongCode={`# Leer PDF importante en ventana pequeña junto al chat corporativo`}
            errorText="Cada micro-interrupción impide construir mapas mentales largos del argumento."
            fixedCode={`# Activar vista 'Modo Lectura' a pantalla completa o imprimir los 10 folios mas criticos`}
            explanation="Aislar el texto de distracciones devuelve profundidad lectora."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Activa el Modo Lectura de tu navegador la próxima vez que leas un ensayo largo online o pásalo a tu lector de tinta electrónica."
            ]}
            solutionCode={`// Eliminar barras laterales y banners duplica tranquilidad al leer articulos extensos.`}
            language="javascript"
            solutionExplanation="Limpiar el entorno digital protege tu comprensión."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-12" accentColor="amber" objective="Elegir el soporte lector idóneo cuidando fatiga visual y foco continuo." />

          {/* CAP 13 */}
          <h2 id="fichero-libros-vivo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 13. Fichero mínimo de libros leídos que realmente vuelves a consultar
          </h2>
          <p>
            <strong>Introducción:</strong> Exportar 300 citas automáticas de Kindle a una carpeta que jamás vuelves a abrir no sirve de nada. Una ficha breve de máximo media página escrita por ti 48 horas después de acabar el libro basta para capturar lo valioso toda tu vida.
          </p>
          <CodeBlock
            code={`// Ficha minima de libro de 5 minutos (sin copiar capitulos)
const fichaLibro = {
  tituloYAutor: "Nombre del libro",
  tesisEn2Frases: "Idea central dicha con mis palabras",
  3_joyasConcretas: ["Dato/idea 1", "Ejemplo 2", "Distincion 3"],
  aplicacionMiaHoy: "Un solo cambio practico que pruebo este mes"
};
console.log(Object.keys(fichaLibro).length);`}
            language="javascript"
            title="ficha_minima_libro.js"
            output="4"
          />
          <MistakeCard
            title="Tardar seis horas transcribiendo todos los párrafos subrayados en un resumen gigante de 15 páginas"
            language="bash"
            wrongCode={`# Copiar medio libro a mano en notas tras terminarlo`}
            errorText="Resulta tan pesado que dejas de leer libros nuevos por miedo al trabajo burocrático posterior."
            fixedCode={`# Limitar cada libro normal a 1 ficha breve de 150-250 palabras escrita desde recuerdo cerrado`}
            explanation="Lo breve se relee y se recuerda; los tomos de apuntes mueren olvidados."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Escribe hoy la ficha de 4 apartados del último libro bueno que terminaste sin abrir sus páginas hasta acabar el borrador."
            ]}
            solutionCode={`// Si recuerdas poco, abre solo tus paginas con estrella marginalia durante 5 minutos para completarla.`}
            language="javascript"
            solutionExplanation="En seis meses tendrás un tesoro personal consultable en segundos."
          />
          <ChapterCompleteButton guideSlug="lectura-veloz-retencion" chapterId="lec-13" accentColor="amber" objective="Capturar el valor duradero de cada libro en fichas breves reutilizables." />

          {/* CAP 14 */}
          <h2 id="abandonar-sin-culpa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-amber-600 shrink-0" /> 14. El arte de abandonar libros flojos o fuera de momento sin culpa
          </h2>
          <p>
            <strong>Introducción:</strong> Existen millones de libros valiosos en el mundo y tiempo limitado para leer algunos cientos bien. Obligarte por orgullo o sesgo de coste hundido a terminar libros inflados que cabían en un artículo roba horas preciosas a libros que sí transformarían tu criterio.
          </p>
          <CodeBlock
            code={`// Regla de las 50 paginas (y ajuste por edad segun Nancy Pearl)
function reglaFiltroLibro(paginasLeidas, aportaIdeasNuevasOPlacer) {
  if (paginasLeidas >= 50 && !aportaIdeasNuevasOPlacer) {
    return "CERRAR SIN CULPA y pasar al siguiente mejor candidato";
  }
  return "Continuar disfrutando o estudiando";
}
console.log(reglaFiltroLibro(55, false));`}
            language="javascript"
            title="regla_50_paginas.js"
            output="CERRAR SIN CULPA y pasar al siguiente mejor candidato"
          />
          <MistakeCard
            title="Competir por leer 60 libros malos al año para presumir cifra en redes"
            language="bash"
            wrongCode={`# Tragar libros repetitivos a velocidad forzada solo para llegar al reto anual de Goodreads`}
            errorText="Transforma el crecimiento intelectual en vanidad superficial con cero poso."
            fixedCode={`# Leer mejor 12 libros profundos despacio, releer los 2 mejores y abandonar rapido los mediocres`}
            explanation="Un gran libro leído dos veces aporta más que veinte olvidables."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Revisa tu mesita de noche: si algún libro lleva tres meses atascado en la página 70 dándote pereza real, apártalo hoy mismo y abre uno que te ilusione de verdad."
            ]}
            solutionCode={`// Soltar un libro atascado suele reactivar de golpe tus ganas diarias de leer.`}
            language="javascript"
            solutionExplanation="Leer debe ser curiosidad viva, nunca condena penitenciaria."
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
            <strong>Introducción:</strong> Con 20 minutos al día durante un mes consolidas puntero visual, inspección de 5 minutos, notas marginales sobrias y fichas útiles —ganando fluidez natural y mucha mayor memoria sobre cada texto leído.
          </p>
          <CodeBlock
            code={`// Progresion practica en 4 semanas (20 min diarios)
const planLector30Dias = {
  semana1: "Guia visual (boligrafo/dedo) 15 min diarios + bajar regresiones automaticas",
  semana2: "Aplicar inspeccion de 5 min y marchas adaptativas en articulos y capitulos",
  semana3: "Usar SQ3R y marginalia limpia en tu libro tecnico o ensayo actual",
  semana4: "Redactar 2 fichas breves de memoria y filtrar lista pendiente (regla 50 pags)"
};
console.log(planLector30Dias.semana3);`}
            language="javascript"
            title="plan_lector_30_dias.js"
          />
          <MistakeCard
            title="Medir ppm con cronómetro todos los días convirtiendo leer novelas por la noche en examen tenso"
            language="bash"
            wrongCode={`# Cronometrar hasta tu novela antes de dormir`}
            errorText="Mata el placer lector."
            fixedCode={`# Medir solo dia 1 y dia 30 en textos de prueba; el resto del tiempo disfruta fluidez y comprension`}
            explanation="El entrenamiento sirve para leer con más soltura y disfrute, nunca con estrés."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Deja esta noche el libro elegido abierto en tu mesita o escritorio junto a un lápiz para empezar mañana con los primeros 15 minutos."
            ]}
            solutionCode={`// Un libro con lapiz al lado te invita a leer activamente desde el primer minuto.`}
            language="javascript"
            solutionExplanation="Pequeños gestos diarios construyen lectores sólidos de por vida."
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
            <Wrench className="w-8 h-8 text-amber-600 shrink-0" /> 6 Calculadoras y Fichas de Lectura Eficaz
          </h2>
          <p className="text-slate-600 mb-8">
            Scripts y plantillas en JavaScript y JSON para calcular palabras por minuto reales, planear lecturas anuales, estructurar SQ3R y mantener un fichero limpio de libros.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora de PPM reales ajustada por comprensión</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function calcularLecturaEficaz(palabrasLeidas, minutos, aciertosComprensionSobre5) {
  const ppmBrutas = Math.round(palabrasLeidas / minutos);
  const factorComprension = aciertosComprensionSobre5 / 5;
  return { ppmBrutas, ppmEfectivas: Math.round(ppmBrutas * factorComprension) };
}
console.log(calcularLecturaEficaz(660, 2, 4));`}
              language="javascript"
              title="proyecto_1_ppm_efectivas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de Ficha Mínima de Libro Leído</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "titulo": "Ejemplo: Como leer un libro — M. Adler",
  "tesisPropia": "Leer activo consiste en hacerle preguntas ordenadas al libro segun su genero",
  "tresIdeasClave": ["Inspeccion de 5 min", "Analitica en partes nucleares", "Sintopica al comparar autores"],
  "accionPractico": "Aplicar inspeccion 5 min en mi proximo manual tecnico"
}`}
              language="json"
              title="proyecto_2_ficha_libro.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Selector automático de marcha lectora (1 a 4)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function elegirMarcha(esCriticoOContrato, temaNuevoComplejo, soloFiltroInicial) {
  if (esCriticoOContrato) return "Marcha 1 Lenta (120-200 ppm) sin saltar palabra";
  if (soloFiltroInicial) return "Marcha 4 Skimming/Scanning para evaluar indice";
  if (temaNuevoComplejo) return "Marcha 2 Estudio SQ3R + notas marginalia";
  return "Marcha 3 Fluida con puntero suave (300-400 ppm)";
}
console.log(elegirMarcha(false, true, false));`}
              language="javascript"
              title="proyecto_3_selector_marcha.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Plantilla JSON de Matriz Sintópica (3 autores)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "preguntaCentral": "¿Cual es el factor principal de retencion lectora?",
  "autorA": "Inspeccion estructural + preguntas previas",
  "autorB": "Recuperacion activa cerrada + repasos espaciados",
  "autorC": "Conocimiento previo y vocabulario del dominio",
  "sintesisPropia": "Combinar mapa previo, contexto basico y recuerdo activo cerrado"
}`}
              language="json"
              title="proyecto_4_matriz_sintopica.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Proyector realista anual según minutos diarios disponibles</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function librosAlAno(minutosDiarios, ppm = 270, palabrasPorLibro = 65000) {
  const palabrasAno = minutosDiarios * 330 * ppm; // ~330 dias reales
  return Math.floor(palabrasAno / palabrasPorLibro);
}
console.log("Con 25 min/dia leerias ~libros/año:", librosAlAno(25));`}
              language="javascript"
              title="proyecto_5_proyector_anual.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Evaluador de regla de 50 páginas para filtrar lecturas</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function auditarLibroActual(paginaActual, valorReal1a5, esLecturaObligatoria) {
  if (esLecturaObligatoria) return "Cambiar a SQ3R + chunks cortos para superarlo";
  if (paginaActual >= 50 && valorReal1a5 <= 2) return "Aplicar regla 50 pags: cerrar sin culpa y abrir mejor obra";
  return "Continuar lectura con marginalia";
}
console.log(auditarLibroActual(62, 2, false));`}
              language="javascript"
              title="proyecto_6_filtro_50_paginas.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> Glosario de Lectura Eficaz y Retención (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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
