import Link from 'next/link';
import Image from 'next/image';
import {
  Monitor, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Sun, VolumeX, Activity, Compass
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
  title: "Espacios de Trabajo Productivos desde Cero: Ergonomía, Luz y Enfoque (2026)",
  description: "Guía práctica para diseñar tu escritorio en casa en 15 capítulos: postura ergonómica, altura y distancia del monitor, muñecas y hombros, micro-pausas, iluminación natural y CRI, acústica práctica, ventilación CO2, cables y orden visual, espacios pequeños y 6 herramientas.",
  openGraph: {
    title: "Espacios de Trabajo Productivos desde Cero: Ergonomía, Luz y Enfoque (2026)",
    description: "Convierte tu escritorio o rincón de teletrabajo en un lugar cómodo, bien iluminado y libre de dolores cervicales.",
    url: "https://aldiadetodo.com/guias/espacios-trabajo-productivos",
    type: "article",
    images: [{ url: '/images/guias/workspace.png' }]
  },
  alternates: { canonical: '/guias/espacios-trabajo-productivos' },
};

const chapters = [
  { id: "01", label: "Por qué tu entorno físico moldea foco, energía y salud cervical", href: "#entorno-y-energia" },
  { id: "02", label: "Ergonomía base de silla, pies y mesa (ángulos cómodos sin dolor lumbar)", href: "#ergonomia-silla-mesa" },
  { id: "03", label: "Altura, distancia e inclinación del monitor para salvar cuello y vista", href: "#posicion-monitor" },
  { id: "04", label: "Teclado, ratón y reposabrazos protegiendo muñecas y trapecios", href: "#teclado-y-munecas" },
  { id: "05", label: "Alternancia sentado/de pie y micro-pausas activas cada 45 minutos", href: "#pausas-y-movimiento" },
  { id: "06", label: "Iluminación natural lateral anti-reflejos y adiós al deslumbramiento", href: "#iluminacion-natural" },
  { id: "07", label: "Luz artificial de escritorio: temperatura Kelvin, lux suficientes y CRI", href: "#luz-artificial-cri" },
  { id: "08", label: "Acústica práctica en casa: absorción textil, cancelación y ruido neutro", href: "#acustica-practica" },
  { id: "09", label: "Calidad del aire, ventilación contra CO2 y temperatura confortable", href: "#aire-y-temperatura" },
  { id: "10", label: "Regla de mesa despejada y gestión limpia de cables en 30 minutos", href: "#orden-y-cables" },
  { id: "11", label: "Teletrabajo en pisos pequeños: separar zona laboral sin habitación extra", href: "#espacios-pequenos" },
  { id: "12", label: "Audio, cámara y fondo profesional para videollamadas claras", href: "#setup-videollamadas" },
  { id: "13", label: "Ergonomía inteligente con bajo presupuesto antes de comprar lujo", href: "#ergonomia-economica" },
  { id: "14", label: "Ritual diario de reset del escritorio en 2 minutos al cerrar la tarde", href: "#reset-escritorio" },
  { id: "15", label: "Auditoría completa de tu estación de trabajo en un fin de semana", href: "#auditoria-fin-de-semana" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Ergonomía Corporal y Postura Sostenible",
    subtitle: "Influencia del entorno, silla/mesa, monitor al nivel visual, muñecas y movimiento",
    chapters: [
      { id: "esp-01", num: "01", label: "Entorno y fatiga", href: "#entorno-y-energia" },
      { id: "esp-02", num: "02", label: "Silla, pies y mesa", href: "#ergonomia-silla-mesa" },
      { id: "esp-03", num: "03", label: "Altura del monitor", href: "#posicion-monitor" },
      { id: "esp-04", num: "04", label: "Teclado y ratón", href: "#teclado-y-munecas" },
      { id: "esp-05", num: "05", label: "Alternancia postural", href: "#pausas-y-movimiento" },
    ],
  },
  {
    levelNumber: 2,
    title: "Luz, Acústica, Aire y Orden",
    subtitle: "Ventana lateral, Kelvin y CRI, ruido, ventilación CO2 y mesa despejada",
    chapters: [
      { id: "esp-06", num: "06", label: "Luz natural lateral", href: "#iluminacion-natural" },
      { id: "esp-07", num: "07", label: "Lámpara y CRI", href: "#luz-artificial-cri" },
      { id: "esp-08", num: "08", label: "Acústica doméstica", href: "#acustica-practica" },
      { id: "esp-09", num: "09", label: "Aire y confort", href: "#aire-y-temperatura" },
      { id: "esp-10", num: "10", label: "Mesa sin cables", href: "#orden-y-cables" },
    ],
  },
  {
    levelNumber: 3,
    title: "Pisos Pequeños, Presupuesto y Cierre",
    subtitle: "División simbólica, videollamadas nítidas, mejoras baratas y reset diario",
    chapters: [
      { id: "esp-11", num: "11", label: "Espacios pequeños", href: "#espacios-pequenos" },
      { id: "esp-12", num: "12", label: "Videollamadas claras", href: "#setup-videollamadas" },
      { id: "esp-13", num: "13", label: "Ergonomía económica", href: "#ergonomia-economica" },
      { id: "esp-14", num: "14", label: "Reset en 2 minutos", href: "#reset-escritorio" },
    ],
  },
  {
    levelNumber: 4,
    title: "Plan de Mejora de Fin de Semana",
    subtitle: "Revisión paso a paso por prioridad de impacto real",
    chapters: [
      { id: "esp-15", num: "15", label: "Auditoría completa", href: "#auditoria-fin-de-semana" },
    ],
  },
];

const glossaryTerms = [
  { term: "Ergonomía Postural Dinámica", definition: "Principio de que no existe una única postura rígida perfecta 8 horas, sino ajustes correctos acompañados de movimiento frecuente.", example: "Cambiar ligeramente inclinación y levantarse cada 45 min" },
  { term: "Altura Visual del Monitor", definition: "Posición en que el tercio o borde superior de la pantalla queda a la altura exacta de tus ojos mirando al frente.", example: "Evita mirar hacia abajo doblando el cuello 8 horas" },
  { term: "Soporte Elevador de Portátil", definition: "Base inclinada económica acompañada de teclado y ratón externos que separa pantalla y manos en portátiles.", example: "Convierte cualquier portátil en puesto ergonómico" },
  { term: "Reposapiés Ergonómico", definition: "Apoyo bajo los pies cuando la mesa alta obliga a subir la silla dejando las piernas colgando sin firmeza.", example: "Un simple cajón firme o reposapiés de 15 €" },
  { term: "Deslumbramiento (Glare)", definition: "Reflejo directo o contraste violento de ventana o lámpara sobre el monitor que provoca tensión ocular y dolor de cabeza.", example: "Colocar pantalla perpendicular a la ventana" },
  { term: "Temperatura de Color (Kelvin)", definition: "Escala cromática de la luz: cálida (2.700–3.000 K relajante), neutra (4.000 K natural de día), fría (5.000–6.500 K alerta).", example: "4.000 K en escritorio diurno; 2.700 K por la noche" },
  { term: "CRI (Índice de Reproducción Cromática)", definition: "Medida de fidelidad de colores bajo una bombilla (0–100); valores ≥ 90 cansan menos la vista y lucen mucho mejor en vídeo.", example: "Elegir lámparas LED con CRI 90+" },
  { term: "Luz de Relleno (Key Light)", definition: "Fuente difusa situada frente o a 45° de tu rostro detrás de la cámara para eliminar sombras duras en videollamadas.", example: "Rebotar lámpara de escritorio contra pared blanca" },
  { term: "Iluminación Sesgada (Bias Lighting)", definition: "Luz suave detrás del monitor por la tarde que reduce el contraste duro entre pantalla brillante y habitación oscura.", example: "Protege la vista trabajando al anochecer" },
  { term: "CO₂ Interior (ppm)", definition: "Indicador práctico de ventilación de aire estancado en cuartos cerrados; superar 1.200–1.500 ppm aumenta somnolencia y pesadez.", example: "Abrir ventana 5 minutos entre bloques de trabajo" },
  { term: "Absorción Acústica Doméstica", definition: "Reducción de eco y reverberación mediante superficies blandas (alfombra, cortinas, estantería con libros, sofá).", example: "Mejora nitidez de voz muchísimo sin paneles caros" },
  { term: "Ruido Marrón / Rosa", definition: "Sonido ambiental continuo de frecuencias graves suaves útil para enmascarar ruidos irregulares de calle o vecinos.", example: "Menos estridente que el ruido blanco tradicional" },
  { term: "Muñeca Neutra", definition: "Alineación recta entre antebrazo y mano al teclear o mover ratón sin doblar hacia arriba ni apoyar en bordes afilados.", example: "Retirar patas traseras que inclinan demasiado el teclado" },
  { term: "Bandeja Bajo Mesa (Cable Tray)", definition: "Canaleta atornillada o adherida bajo el tablero donde descansan regleta y transformadores dejando el suelo despejado.", example: "Facilita limpiar y quita ruido visual" },
  { term: "Escritorio Sentado-De Pie", definition: "Mesa regulable en altura para alternar bloques de pie (20–30 min) con bloques sentado usando calzado cómodo o alfombrilla.", example: "No sustituye caminar pero reduce rigidez" },
  { term: "Anclaje Espacial", definition: "Asociar mentalmente un rincón o mesa ordenada exclusivamente con trabajar o estudiar, ayudando a concentrarte al sentarte.", example: "Guardar el portátil en cajón tras acabar en mesa de comedor" },
  { term: "Regla 20-20-20", definition: "Pausa visual cada 20 minutos mirando a 6 metros durante 20 segundos para relajar los músculos de enfoque cercano.", example: "Mirar por la ventana entre tareas" },
  { term: "Reset de 2 Minutos", definition: "Recoger tazas, papeles y cables del escritorio al terminar la jornada dejando listo el primer bloque del día siguiente.", example: "Evita empezar la mañana ordenando basura de ayer" },
];

const faqs = [
  { q: "¿Cuál es la única compra barata más rentable si trabajo con portátil desde casa?", a: "Un soporte elevador simple de 15 € combinado con un teclado y ratón externos básicos. Usar un portátil directo sobre la mesa durante 8 horas te obliga a mirar hacia abajo doblando el cuello continuamente, causando carga cervical rápida." },
  { q: "¿Realmente merece la pena gastar 800 € en una silla ergonómica cara antes que mejorar otras cosas?", a: "Solo si pasas muchas horas sentado y ya corregiste altura de pantalla, luz y pausas. Una silla de gama media con apoyo lumbar ajustable, altura correcta y descanso cada 45 minutos suele ser mucho mejor inversión que una silla cara mal ajustada sin moverte en seis horas." },
  { q: "¿Trabajar de pie todo el día es mejor que trabajar sentado?", a: "No. Pasar ocho horas inmóvil de pie también sobrecarga venas de piernas, pies y lumbares. Lo saludable demostrado es alternar posiciones (sentado bien apoyado + 20–30 min de pie de vez en cuando + caminar 5 min cada hora)." },
  { q: "¿Por qué siento más fatiga y dolor de cabeza cuando pongo mi mesa justo delante de una ventana luminosa?", a: "Porque el contraste brutal entre el sol brillante detrás de la pantalla y el texto oscuro fuerza continuamente tus pupilas. Colocar la mesa perpendicular a la ventana (luz entrando de lado) evita reflejos y deslumbramientos." },
  { q: "¿Sirven las 'gafas con filtro de luz azul' caras para estudiar o trabajar?", a: "Las revisiones sistemáticas recientes (Cochrane) encuentran poca o nula evidencia de que reduzcan la fatiga visual frente a usar ajuste correcto de brillo, pausas 20-20-20 e iluminación ambiental equilibrada. Por la noche sí ayuda activar brillo cálido automático en el sistema." },
  { q: "¿Cómo hago para no distraerme trabajando en la mesa del salón donde también como?", a: "Usa límites físicos removibles: un tapete grande de escritorio + soporte ligero que guardas en una cesta en 60 segundos al cerrar tu jornada. Cuando la mesa queda despejada, tu cerebro entiende que terminó el trabajo." },
  { q: "¿Por qué me da sueño en mi estudio aunque dormí 8 horas?", a: "Muchas veces ocurre en despachos pequeños con puerta cerrada y sin ventilar: en 90 minutos se acumula dióxido de carbono (CO₂) exhalado y sube ligeramente la temperatura. Abrir la ventana cinco minutos cada dos horas despeja al instante." },
  { q: "¿En qué orden invierto 150 € si parto de cero en mi escritorio en casa?", a: "Prioriza por impacto físico: 1) Elevador + teclado/ratón externos (~50 €); 2) Lámpara LED articulada neutra CRI 90+ (~35 €); 3) Cojín lumbar o reposapiés + regleta ordenada bajo mesa (~40 €); 4) Auriculares cómodos o micrófono sencillo si haces llamadas." },
];

export default function EspaciosTrabajoProductivosGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Espacios de Trabajo Productivos desde Cero: Ergonomía, Luz y Enfoque (2026)",
    "description": "Guía práctica de ergonomía, iluminación, acústica, calidad del aire y organización de espacios de trabajo en casa.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-05-18",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/espacios-trabajo-productivos"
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
      <script type="application/ld+json" dangerouslySetHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-slate-950 text-white pt-10 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Espacios de Trabajo Productivos' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5" /> Home Office & Ergonomía 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Luz, Aire & Postura • 6 Guías</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Espacios de Trabajo Productivos: <span className="text-blue-400">Ergonomía y Enfoque Real</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo ajustar altura de pantalla, luz natural y artificial, acústica y ventilación para trabajar sin dolores de espalda ni fatiga visual, incluso en escritorios económicos o pisos pequeños.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Prioridad</div>
              <div className="font-black text-blue-300 text-base">Cuello, Ojos y Aire</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Presupuesto</div>
              <div className="font-black text-white text-base">Ajustes desde 0 €</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Scripts + Checklist</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/guias/workspace.png"
            alt="Diseño ergonómico e iluminación saludable de espacios de trabajo en casa"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="espacios-trabajo-productivos"
          levels={levels}
          accentColor="blue"
          title="Tu Ruta de Espacio Ergonómico y Enfocado (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-blue-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-blue-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-blue-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-blue-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Calculadoras y Guías</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-blue-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-blue-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-blue-700">

          {/* CAP 01 */}
          <h2 id="entorno-y-energia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-blue-600 shrink-0" /> 1. Por qué tu entorno físico moldea foco, energía y salud cervical
          </h2>
          <p>
            <strong>Introducción:</strong> Pasar dos mil horas al año en una mesa mal iluminada con pantalla baja y aire viciado pasa factura silenciosa en forma de dolor cervical, migrañas vespertinas y sueño temprano sin saber por qué. Ajustar primero lo físico quita obstáculos diarios sin gastar fuerza de voluntad.
          </p>
          <CodeBlock
            code={`// Impacto acumulado anual de un mal ajuste de escritorio
const horasAnualesEscritorio = 8 * 230;
console.log("Horas al año en escritorio (~):", horasAnualesEscritorio);`}
            language="javascript"
            title="impacto_anual_escritorio.js"
            output="Horas al año en escritorio (~): 1840"
          />
          <CodeBlock
            code={`// Orden inteligente de mejoras: ergonomia fisica antes que decoracion
const ordenPrioridad = ["1. Postura y ojos", "2. Luz y ventilacion", "3. Acustica y cables", "4. Estetica"];
console.log(ordenPrioridad.join(" -> "));`}
            language="javascript"
            title="prioridad_mejoras_escritorio.js"
          />
          <MistakeCard
            title="Gastar dinero primero en tiras LED RGB decorativas antes que arreglar altura del portátil"
            language="bash"
            wrongCode={`# Comprar luces de neon y muñecos mientras trabajas encorvado mirando al regazo`}
            errorText="La estética de foto sin ergonomía básica produce contracturas en pocas semanas."
            fixedCode={`# Priorizar siempre cuello neutro, apoyo lumbar, iluminacion sin reflejos y aire fresco`}
            explanation="Un escritorio cómodo te deja terminar el día con energía intacta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Pide a alguien que te haga una foto lateral mientras trabajas normal sin avisar; revisa dónde está tu cabeza respecto a tus hombros."
            ]}
            solutionCode={`// Si la barbilla sale adelantada hacia el monitor, toca subir pantalla ya mismo.`}
            language="javascript"
            solutionExplanation="Una foto lateral revela en cinco segundos lo que el cuerpo normalizó."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-01" accentColor="blue" objective="Priorizar salud física, luz y claridad visual sobre decoración superficial." />

          {/* CAP 02 */}
          <h2 id="ergonomia-silla-mesa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-600 shrink-0" /> 2. Ergonomía base de silla, pies y mesa (ángulos cómodos sin dolor lumbar)
          </h2>
          <p>
            <strong>Introducción:</strong> La regla básica ergonómica parte del suelo hacia arriba: plantas de los pies totalmente apoyadas (nunca colgando ni cruzadas horas), rodillas y caderas en ángulo cómodo (90°–110°), espalda descansando sobre apoyo lumbar y mesa a la altura exacta de tus codos relajados.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Punto de Apoyo</th>
                  <th className="p-3.5">Ajuste Correcto</th>
                  <th className="p-3.5">Solución Sin Comprar Silla Nueva</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Pies</td><td className="p-3.5">Apoyados firmes planos sin presión en muslos</td><td className="p-3.5">Usar reposapiés firme o caja estable si mesa es alta</td></tr>
                <tr><td className="p-3.5 font-bold">Zona Lumbar</td><td className="p-3.5">Curva natural sostenida sin hundirse</td><td className="p-3.5">Toalla enrollada o cojín firme en parte baja de espalda</td></tr>
                <tr><td className="p-3.5 font-bold">Codos / Mesa</td><td className="p-3.5">Antebrazos paralelos al suelo con hombros caídos</td><td className="p-3.5">Subir silla + reposapiés si mesa fija queda alta</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Regla practica de altura si la mesa es fija (~74 cm estandar)
const ajusteMesaFija = {
  paso1: "Subir silla hasta que codos relajados queden al ras del tablero",
  paso2: "Si los pies cuelgan o aprieta detras de rodillas, poner reposapies firme debajo"
};
console.log(ajusteMesaFija.paso1);`}
            language="javascript"
            title="ajuste_mesa_estandar.js"
          />
          <CodeBlock
            code={`// Espacio libre detras de las rodillas (2-3 dedos)
const margenAsiento = "Entre el borde del asiento y la corva deben caber dos dedos para no cortar circulacion.";
console.log(margenAsiento);`}
            language="javascript"
            title="profundidad_asiento.js"
          />
          <MistakeCard
            title="Bajar la silla para tocar el suelo dejando la mesa a la altura del pecho"
            language="bash"
            wrongCode={`# Trabajar con hombros encogidos arriba 6 horas para alcanzar un escritorio alto`}
            errorText="Sobrecarga trapecios, cuello y tendones de muñeca por ángulo forzado."
            fixedCode={`# Subir silla a altura de codos + usar reposapies plano debajo`}
            explanation="Es mucho más sano elevar pies que encoger hombros todo el día."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Regula ahora mismo la altura de tu silla hasta que tus hombros caigan sueltos y comprueba si necesitas apoyo bajo los pies."
            ]}
            solutionCode={`// Un par de libros anchos firmes provisionales te permiten probar la diferencia hoy mismo antes de comprar reposapies.`}
            language="javascript"
            solutionExplanation="Probar con objetos de casa valida el ajuste antes de gastar dinero."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-02" accentColor="blue" objective="Alinear silla, codos, apoyo lumbar y pies eliminando tensión en hombros." />

          {/* CAP 03 */}
          <h2 id="posicion-monitor" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Monitor className="w-8 h-8 text-blue-600 shrink-0" /> 3. Altura, distancia e inclinación del monitor para salvar cuello y vista
          </h2>
          <p>
            <strong>Introducción:</strong> Tu cabeza pesa cerca de 4,5–5 kg; inclinarla 30° hacia adelante para mirar un portátil sobre la mesa multiplica drásticamente la carga percibida en la musculatura cervical. Colocar la parte superior de la pantalla a la altura de tus ojos mirando al frente y a distancia de un brazo resuelve el problema de raíz.
          </p>
          <CodeBlock
            code={`// Geometria limpia del monitor principal
const geometriaMonitor = {
  distanciaCm: "50 - 70 cm (aprox. tu brazo extendido)",
  alturaBordeSuperior: "a nivel exacto de ojos (mirada natural cae ~10-15 grados al centro)",
  dobleMonitor: "Si usas uno 80% del tiempo, PONLO CENTRADO frente a ti; el otro de lado"
};
console.log(geometriaMonitor.alturaBordeSuperior);`}
            language="javascript"
            title="geometria_monitor.js"
          />
          <CodeBlock
            code={`// Ajuste rapido si trabajas con gafas progresivas
const notaProgresivas = "Con lentes progresivos conviene bajar monitor 3-4 cm respecto al estandar para no levantar barbilla.";
console.log(notaProgresivas);`}
            language="javascript"
            title="ajuste_gafas_progresivas.js"
          />
          <MistakeCard
            title="Colocar dos monitores en V simétrica mirando todo el día girado hacia izquierda o derecha"
            language="bash"
            wrongCode={`# Tener union central justo frente a la nariz -> girar cuello 20 grados todo el dia`}
            errorText="Provoca asimetría cervical crónica."
            fixedCode={`# Centrar el monitor principal recto frente a ti y poner el secundario en angulo lateral suave`}
            explanation="El monitor donde lees el 80 % del día siempre va centrado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Si usas portátil sin elevador, apila provisionalmente unos libros estables debajo y mide cuánto sube hasta quedar su borde superior a la altura de tus ojos."
            ]}
            solutionCode={`// Recuerda: elevar un portatil exige usar teclado y raton externos para no forzar las muñecas en alto.`}
            language="javascript"
            solutionExplanation="Pantalla alta y teclado abajo siempre van juntos."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-03" accentColor="blue" objective="Colocar pantallas a altura y distancia ergonómicas cuidando cuello y ojos." />

          {/* CAP 04 */}
          <h2 id="teclado-y-munecas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 4. Teclado, ratón y reposabrazos protegiendo muñecas y trapecios
          </h2>
          <p>
            <strong>Introducción:</strong> Pequeños detalles en teclado y ratón marcan la diferencia tras miles de pulsaciones: doblar las muñecas hacia arriba usando las patitas traseras elevadas del teclado o estirar el brazo demasiado lejos hacia un ratón lateral carga antebrazos y hombros.
          </p>
          <CodeBlock
            code={`// Reglas sencillas de teclado y raton
const ajustePerifericos = [
  "1. Plegar patitas traseras del teclado para mantener muñeca plana y neutra",
  "2. Mantener raton pegado justo al lado del teclado (sin abrir el codo hacia afuera)",
  "3. Ajustar reposabrazos a la misma altura exacta de la mesa sin elevar hombros",
  "4. Teclear suave sin apoyar con fuerza las muñecas sobre cantos duros de madera"
];
console.log(ajustePerifericos.length);`}
            language="javascript"
            title="perifericos_muneca_neutra.js"
            output="4"
          />
          <CodeBlock
            code={`// Ventaja de teclados compactos sin pad numerico si no haces contabilidad intensiva
const tecladoCompacto = "Quitar el bloque numerico derecho acerca el raton 9 cm hacia el centro del cuerpo protegiendo el hombro derecho.";
console.log(tecladoCompacto);`}
            language="javascript"
            title="ventaja_teclado_tkl.js"
          />
          <MistakeCard
            title="Usar reposamuñecas duros clavándolos justo en el centro del túnel carpiano mientras escribes"
            language="bash"
            wrongCode={`# Presionar nervio de muñeca contra gel duro todo el dia`}
            errorText="Aumenta presión mecánica en el túnel carpiano si apoyas justo el nervio."
            fixedCode={`# Flotar manos suavemente al escribir o apoyar solo la base de la palma en descanso breve`}
            explanation="Las manos deben deslizarse ligeras como tocando piano, no clavadas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Revisa ahora las patitas traseras de tu teclado: pliégalas si elevan demasiado el teclado y acerca tu ratón dos centímetros más al cuerpo."
            ]}
            solutionCode={`// Probar durante dos dias trabajar con teclado plano suele aliviar rapido cansancio de antebrazos.`}
            language="javascript"
            solutionExplanation="Muñeca recta significa menor fricción tendinosa."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-04" accentColor="blue" objective="Mantener antebrazos y muñecas en alineación neutra sin sobrecarga lateral." />

          {/* CAP 05 */}
          <h2 id="pausas-y-movimiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-blue-600 shrink-0" /> 5. Alternancia sentado/de pie y micro-pausas activas cada 45 minutos
          </h2>
          <p>
            <strong>Introducción:</strong> Incluso en la mejor silla del mundo, quedarse inmóvil tres horas seguidas aplasta discos intervertebrales y vuelve lento el retorno venoso. La mejor postura siempre es la siguiente: cambiar de posición y caminar 2–3 minutos cada 45–60 minutos.
          </p>
          <CodeBlock
            code={`// Regla 45-3 sencilla (sin apps pesadas)
const movimientoHorario = {
  cadaMinutos: 45,
  pausaDeMinutos: 3,
  gestosUtiles: ["rellenar vaso de agua en cocina", "mirar 20s por ventana lejos", "rotar hombros y estirar pecho en marco de puerta"]
};
console.log(movimientoHorario.gestosUtiles);`}
            language="javascript"
            title="regla_movimiento_45_3.js"
          />
          <CodeBlock
            code={`// Protocolo de mesa elevable si cuentas con ella
const alternanciaMesa = "Alternar ~40 min sentado / ~20 min de pie en bloques ligeros o llamadas (evitar 4h seguidas de pie).";
console.log(alternanciaMesa);`}
            language="javascript"
            title="uso_sano_mesa_elevable.js"
          />
          <MistakeCard
            title="Usar una botella de 2 litros al lado del codo todo el día para no levantarte nunca"
            language="bash"
            wrongCode={`# No moverse de la silla ni siquiera para beber agua en 5 horas`}
            errorText="Quita uno de los mejores recordatorios naturales para levantarse cada hora."
            fixedCode={`# Usar un vaso normal mediano que te obligue a caminar hasta la cocina cada hora`}
            explanation="Rellenar un vaso pequeño regala micro-paseos gratuitos todo el día."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Haz todas tus llamadas de voz breves de esta semana de pie o caminando suavemente por el cuarto en vez de quedarte hundido en la silla."
            ]}
            solutionCode={`// Asociar llamadas cortas a estar de pie suma facilmente 60-90 minutos diarios sin tiempo extra.`}
            language="javascript"
            solutionExplanation="Enganchar movimiento a llamadas cuida espalda sin interrumpir agenda."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Ergonomía y Movimiento"
            question="¿Qué combinación protege mejor cuello, espalda y muñecas en un puesto doméstico con ordenador?"
            options={[
              "Borde superior del monitor a nivel de ojos (portátil elevado con teclado/ratón externos), silla ajustada a codos con pies firmes, teclado plano y levantarse 3 min cada 45 min",
              "Usar portátil directo sobre la mesa doblando el cuello hacia abajo 8 horas",
              "Trabajar inmóvil de pie las 8 horas completas sin descansar",
              "Bajar la silla dejando la mesa al nivel del pecho"
            ]}
            correctIndex={0}
            explanation="Exacto: alineación neutra sin cargas y pausas regulares de movimiento."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-05" accentColor="blue" objective="Integrar alternancia postural y micro-pausas cada 45 minutos." />

          {/* CAP 06 */}
          <h2 id="iluminacion-natural" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sun className="w-8 h-8 text-blue-600 shrink-0" /> 6. Iluminación natural lateral anti-reflejos y adiós al deslumbramiento
          </h2>
          <p>
            <strong>Introducción:</strong> La luz natural diurna sincroniza tu ritmo circadiano y reduce somnolencia, siempre que orientes bien el escritorio respecto a la ventana: nunca de espaldas a ella (crea espejo brillante sobre el monitor) ni mirando directo de frente al sol cegador, sino en perpendicular lateral.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Posición vs Ventana</th>
                  <th className="p-3.5">Efecto Óptico</th>
                  <th className="p-3.5">Recomendación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Perpendicular (90°)</td><td className="p-3.5">Luz suave lateral sin espejo ni contraluz</td><td className="p-3.5">Posición óptima (usa estor translúcido si entra sol directo)</td></tr>
                <tr><td className="p-3.5 font-bold">De Frente a Ventana</td><td className="p-3.5">Fondo demasiado brillante vs pantalla</td><td className="p-3.5">Usar estor difusor y subir brillo limpio del monitor</td></tr>
                <tr><td className="p-3.5 font-bold">De Espaldas a Ventana</td><td className="p-3.5">Reflejos intensos en pantalla y cara en sombra</td><td className="p-3.5">Evitar salvo cortina opaca al trabajar</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Ajuste rapido si tu habitacion solo permite mesa frente a ventana
const trucoVentanaFrente = "Instalar visillo/estor blanco translúcido que convierte rayo duro de sol en luz difusa uniforme.";
console.log(trucoVentanaFrente);`}
            language="javascript"
            title="difusor_ventana.js"
          />
          <CodeBlock
            code={`// Regla de brillo de pantalla coherente con la sala
const brilloPantalla = "El blanco de la pantalla debe verse parecido al brillo de un folio iluminado en tu mesa, nunca como un foco ni apagado.";
console.log(brilloPantalla);`}
            language="javascript"
            title="calibrar_brillo_pantalla.js"
          />
          <MistakeCard
            title="Trabajar a oscuras totales con solo la pantalla brillante frente a los ojos"
            language="bash"
            wrongCode={`# Apagar toda luz ambiental por la tarde dejando el monitor como unica fuente en cuarto negro`}
            errorText="El contraste extremo dispara rápidamente fatiga ocular y dolor de cabeza."
            fixedCode={`# Mantener luz ambiental suave o iluminacion sesgada calida detras del monitor por la tarde`}
            explanation="Equilibrar brillo del monitor con luz del cuarto descansa los ojos al instante."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Revisa hoy dónde queda la ventana desde tu silla y comprueba si ves reflejos en pantalla cuando está apagada."
            ]}
            solutionCode={`// Girar el escritorio 90 grados si es posible suele ser la mejora visual mas grande sin gastar un euro.`}
            language="javascript"
            solutionExplanation="Menos reflejos = menos esfuerzo ocular toda la jornada."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-06" accentColor="blue" objective="Orientar mesa y pantalla para aprovechar luz natural sin deslumbramientos." />

          {/* CAP 07 */}
          <h2 id="luz-artificial-cri" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sun className="w-8 h-8 text-blue-600 shrink-0" /> 7. Luz artificial de escritorio: temperatura Kelvin, lux suficientes y CRI
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando cae el sol o en días nublados, dos características marcan si una lámpara ayuda o cansa: temperatura de color regulable (~4.000 K neutra para trabajar, ~2.700 K cálida al acercarse la noche) y un índice de reproducción cromática alto (<strong>CRI ≥ 90</strong>) sin parpadeo perceptible.
          </p>
          <CodeBlock
            code={`// Especificaciones limpias al elegir bombilla o barra LED de escritorio
const specIluminacion = {
  temperaturaDiurna: "4000K neutra (evitar 6500K azulada de taller por la tarde)",
  temperaturaTardeNoche: "2700K - 3000K calida para proteger melatonina",
  criMinimo: 90, // fidelidad de color y menor fatiga visual
  flujoRecomendado: "400-500 lux sobre la superficie de papel/teclado sin dar directo a ojos"
};
console.log("CRI recomendado ≥", specIluminacion.criMinimo);`}
            language="javascript"
            title="especificaciones_luz_escritorio.js"
            output="CRI recomendado ≥ 90"
          />
          <CodeBlock
            code={`// Truco de barra de luz asimetrica sobre monitor vs flexo clasico
const direccionLuz = "Apuntar lámpara hacia abajo al teclado/cuaderno o rebotarla en la pared, nunca viendo el LED desnudo directo.";
console.log(direccionLuz);`}
            language="javascript"
            title="luz_sin_deslumbramiento.js"
          />
          <MistakeCard
            title="Usar bombillas LED muy frías de 6.500 K hasta las 22:00 en tu estudio doméstico"
            language="bash"
            wrongCode={`# Iluminacion blanca azulada intensa hasta media hora antes de dormir`}
            errorText="Envía señal matinal engañosa al reloj circadiano retrasando sueño."
            fixedCode={`# Bajar intensidad y pasar a luz calida 2.700 K-3.000 K al caer la tarde`}
            explanation="Alinear luz de escritorio con el ciclo solar mejora descanso nocturno."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Comprueba la temperatura Kelvin impresa en la bombilla o lámpara de tu zona de estudio y añade una pequeña lámpara cálida detrás para las últimas horas del día."
            ]}
            solutionCode={`// Una bombilla regulable neutra/calida CRI 90+ cuesta muy poco y transforma el ambiente nocturno.`}
            language="javascript"
            solutionExplanation="Cuidar calidad lumínica reduce cansancio vespertino."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-07" accentColor="blue" objective="Elegir iluminación artificial equilibrada cuidando espectro Kelvin, lux y CRI." />

          {/* CAP 08 */}
          <h2 id="acustica-practica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <VolumeX className="w-8 h-8 text-blue-600 shrink-0" /> 8. Acústica práctica en casa: absorción textil, cancelación y ruido neutro
          </h2>
          <p>
            <strong>Introducción:</strong> El sonido impredecible (voces de calle, obras, timbres, conversaciones en otra habitación) interrumpe el pensamiento verbal mucho más que un ruido constante suave. Con tres ajustes textiles sencillos en el cuarto mejoras la acústica tanto para concentrarte como para sonar nítido en llamadas.
          </p>
          <CodeBlock
            code={`// Absorcion acustica casera sin gastar en estudio profesional
const mejorasAcusticasBaratas = [
  "1. Alfombra gruesa bajo silla (evita eco de suelo duro)",
  "2. Cortinas de tela o estanteria con libros irregulares en pared trasera",
  "3. Auriculares comodos con cancelacion activa para bloques profundos",
  "4. Audio neutro constante (ruido marron/lluvia suave) si hay obras fuera"
];
console.log(mejorasAcusticasBaratas.length);`}
            language="javascript"
            title="acustica_domestica_barata.js"
            output="4"
          />
          <CodeBlock
            code={`// Por que las voces con letra distraen al leer o escribir
const efectoMusicaConLetra = "Al redactar o estudiar lenguaje, la musica con letra compite por el mismo procesador verbal; usa instrumental o silencio.";
console.log(efectoMusicaConLetra);`}
            language="javascript"
            title="musica_sin_letra_lectura.js"
          />
          <MistakeCard
            title="Pegar tres cuadraditos sueltos de espuma barata esperando insonorizar el tráfico de la calle"
            language="bash"
            wrongCode={`# Comprar espuma fina esperando que aisle ruidos externos de vecinos o camiones`}
            errorText="La espuma ligera solo absorbe algo de eco agudo interno; no bloquea el sonido externo que entra por ventanas mal selladas."
            fixedCode={`# Sellar burletes de ventanas/puertas para aislar + usar textiles internos y cancelacion activa`}
            explanation="Aislamiento (burletes/masa) y absorción (eco interno) son problemas distintos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Da una palmada fuerte en tu habitación de trabajo y escucha si hay eco metálico; si rebota mucho, añade cortina o alfombra y prueba ruido marrón suave en tu próximo bloque."
            ]}
            solutionCode={`// Un cuarto con estanteria de libros y alfombra elimina al momento el sonido 'hueco de baño' en videollamadas.`}
            language="javascript"
            solutionExplanation="Mejora tanto tu calma mental como cómo te oyen otros."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-08" accentColor="blue" objective="Reducir reverberación y ruido impredecible usando textiles y audio neutro." />

          {/* CAP 09 */}
          <h2 id="aire-y-temperatura" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 9. Calidad del aire, ventilación contra CO2 y temperatura confortable
          </h2>
          <p>
            <strong>Introducción:</strong> Estudios de Harvard y Lawrence Berkeley sobre ambientes interiores muestran descensos medibles en velocidad de toma de decisiones y claridad cuando el dióxido de carbono (CO₂) acumulado en salas cerradas sube de 1.000–1.400 ppm. Ventilar brevemente con regularidad es el ajuste gratuito más infravalorado en teletrabajo.
          </p>
          <CodeBlock
            code={`// Rutina sencilla de ventilacion y temperatura optima
const confortAmbiental = {
  temperaturaOptimaC: "20 a 22 °C (ligeramente fresco mantiene alerta mejor que calor pesado)",
  ventilacionCruzada: "Abrir ventana 5-7 min cada 2 horas entre bloques",
  humedadConfort: "40 - 60 % (evita sequedad ocular y garganta)"
};
console.log(confortAmbiental.ventilacionCruzada);`}
            language="javascript"
            title="aire_y_temperatura_estudio.js"
          />
          <CodeBlock
            code={`// Senales fisicas de aire cargado (necesita ventana abierta ya)
const senalesCO2Alto = ["pesadez repentina tras 90 min en cuarto cerrado", "bostezos frecuentes sin sueño real", "ligero dolor frontal"];
console.log(senalesCO2Alto.length);`}
            language="javascript"
            title="detectar_aire_viciado.js"
            output="3"
          />
          <MistakeCard
            title="Subir la calefacción a 25 °C con ventanas selladas en invierno buscando 'comodidad'"
            language="bash"
            wrongCode={`# Cuarto cerrado muy caluroso a las 15:00 -> somnolencia inmediata y baja concentracion`}
            errorText="El exceso de calor y aire estancado inducen letargo físico."
            fixedCode={`# Poner capa abrigada comoda en torso + ambiente fresco ventilado de 20-21 °C`}
            explanation="El cerebro trabaja mucho más despierto en aire renovado fresco."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Ventila tu espacio de trabajo 5 minutos ahora mismo mientras das un paseo breve de pie."
            ]}
            solutionCode={`// Unir ventilacion con la pausa de los 45-60 minutos refresca aire y cuerpo a la vez.`}
            language="javascript"
            solutionExplanation="Cero coste y beneficio inmediato cada tarde."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-09" accentColor="blue" objective="Mantener aire oxigenado y temperatura fresca para sostener claridad cognitiva." />

          {/* CAP 10 */}
          <h2 id="orden-y-cables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 10. Regla de mesa despejada y gestión limpia de cables en 30 minutos
          </h2>
          <p>
            <strong>Introducción:</strong> Todo objeto olvidado encima del escritorio (facturas abiertas, tazas de hace dos días, maraña de cables negros, cuatro bolígrafos sin tinta) compite sutilmente en tu visión periférica recordándote caos. Dejar solo lo usado hoy más una libreta libera paz inmediata.
          </p>
          <CodeBlock
            code={`// Regla minimalista de superficie sobre la mesa
const sobreLaMesa = {
  siempreEnSuperficie: ["Monitor", "Teclado y raton", "1 libreta + 1 boli", "1 vaso de agua"],
  enCajonOBandeja: ["Documentos viejos", "Cargadores extra", "Cables sueltos", "Tickets"]
};
console.log("Elementos en mesa:", sobreLaMesa.siempreEnSuperficie.length);`}
            language="javascript"
            title="superficie_limpia_4_items.js"
            output="Elementos en mesa: 4"
          />
          <CodeBlock
            code={`// Gestion de cables de 15 € en 30 minutos
const kitCables = ["1 bandeja bajo mesa", "1 regleta de 6 tomas fija bajo tablero", "10 bridas de velcro reutilizables"];
console.log(kitCables);`}
            language="javascript"
            title="kit_cables_15_euros.js"
          />
          <MistakeCard
            title="Usar bridas plásticas definitivas de un solo uso para atar cada cargador que llevas en viajes"
            language="bash"
            wrongCode={`# Cortar con tijeras diez bridas cada vez que desconectas el cargador del portatil`}
            errorText="Hace odioso tocar un cable y provoca volver al enredo."
            fixedCode={`# Bridas de velcro suave reutilizables + dejar un segundo cargador fijo bajo mesa si puedes`}
            explanation="Cuando mover un cable es fácil, el orden se mantiene solo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Vacía por completo la superficie de tu mesa hoy y vuelve a colocar encima únicamente los 4 elementos que realmente usas en este bloque."
            ]}
            solutionCode={`// Todo lo demás va a una bandeja archivadora lateral o cajon.`}
            language="javascript"
            solutionExplanation="Ver superficie despejada baja la resistencia mental al sentarse."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Luz, Aire, Acústica y Orden"
            question="¿Qué combinación física mejora simultáneamente cansancio ocular, somnolencia vespertina y claridad al trabajar desde casa?"
            options={[
              "Mesa perpendicular a ventana natural, luz de apoyo ≥ 90 CRI con ajuste cálido por la tarde, ventilar 5 min cada 2 h y despejar superficie dejando lo esencial",
              "Trabajar a oscuras mirando monitor brillante con ventana justo detrás y calefacción a 25 °C",
              "Pegar tres paneles pequeños de espuma para aislar coches de la calle",
              "Tener doce cuadernos, recibos y cargadores sueltos al lado del teclado"
            ]}
            correctIndex={0}
            explanation="Exacto: luz lateral sin reflejos, espectro adecuado, aire fresco y superficie limpia."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-10" accentColor="blue" objective="Optimizar luz, acústica, ventilación y limpieza visual del escritorio." />

          {/* CAP 11 */}
          <h2 id="espacios-pequenos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-blue-600 shrink-0" /> 11. Teletrabajo en pisos pequeños: separar zona laboral sin habitación extra
          </h2>
          <p>
            <strong>Introducción:</strong> No todo el mundo tiene un despacho independiente con puerta. Cuando trabajas en una esquina del salón o dormitorio, la clave psicológica es marcar un <strong>límite visual claro</strong> para no ver el trabajo desde la cama o el sofá al descansar.
          </p>
          <CodeBlock
            code={`// Tres trucos para viviendas pequeñas sin despacho propio
const solucionesPisoPequeno = [
  "1. No mirar directo a la cama al trabajar (colocar escritorio dando espalda a la cama si esta en dormitorio)",
  "2. Caja o cesta 'oficina portatil': en 60s guardas portatil, elevador, teclado y raton al acabar",
  "3. Alfombra o lampara encendida SOLO en horario laboral (al apagarla termina el turno)"
];
console.log(solucionesPisoPequeno.length);`}
            language="javascript"
            title="limites_en_piso_pequeno.js"
            output="3"
          />
          <MistakeCard
            title="Trabajar habitualmente tumbado en la cama o hundido en el sofá con el portátil sobre las piernas"
            language="bash"
            wrongCode={`# Responder correos y programar 5 horas en la cama entre cojines`}
            errorText="Destruye la espalda y además rompe la asociación mental del dormitorio con descansar, empeorando el insomnio."
            fixedCode={`# Mantener la cama 100 % libre de trabajo usando incluso una mesita plegable modesta con silla`}
            explanation="Cuidar dónde trabajas protege también dónde duermes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si trabajas en mesa compartida o dormitorio, prepara una cesta o estante fijo donde guardar todo el equipo laboral fuera de vista al cerrar tu jornada."
            ]}
            solutionCode={`// Recoger el equipo en 60 segundos actua como cierre psicologico de oficina al instante.`}
            language="javascript"
            solutionExplanation="Ojos que no ven trabajo a las 21:00 descansan mucho mejor."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-11" accentColor="blue" objective="Crear fronteras visuales claras entre trabajo y descanso en viviendas pequeñas." />

          {/* CAP 12 */}
          <h2 id="setup-videollamadas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Monitor className="w-8 h-8 text-blue-600 shrink-0" /> 12. Audio, cámara y fondo profesional para videollamadas claras
          </h2>
          <p>
            <strong>Introducción:</strong> En reuniones a distancia la gente perdona vídeo normalito, pero no soporta audio con eco, ventilador fuerte o cámara enfocando desde abajo hacia el techo. Tres ajustes sencillos proyectan serenidad y cercanía sin montar un estudio de televisión.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Factor</th>
                  <th className="p-3.5">Error Típico</th>
                  <th className="p-3.5">Ajuste Profesional Rápido</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Ángulo Cámara</td><td className="p-3.5">Portátil bajo apuntando a techo/papada</td><td className="p-3.5">Elevador poniendo lente exactamente a nivel de ojos</td></tr>
                <tr><td className="p-3.5 font-bold">Iluminación</td><td className="p-3.5">Ventana detrás dejando rostro en silueta negra</td><td className="p-3.5">Luz suave frente a tu rostro (lámpara rebotada o ventana lateral)</td></tr>
                <tr><td className="p-3.5 font-bold">Audio</td><td className="p-3.5">Micrófono lejano del portátil en mesa vacía</td><td className="p-3.5">Auriculares con micro cercano o micro USB sencillo a 20 cm</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Orden real de importancia en videollamadas
const prioridadLlamadas = "1. Audio limpio (sin eco) -> 2. Luz frontal suave -> 3. Camara a altura de ojos -> 4. Fondo ordenado.";
console.log(prioridadLlamadas);`}
            language="javascript"
            title="prioridad_videollamadas.js"
          />
          <MistakeCard
            title="Invertir 250 € en webcam 4K dejando el micrófono integrado del portátil captando tecleos y eco"
            language="bash"
            wrongCode={`# Imagen nitida pero sonido metalico lejano incomodo de escuchar`}
            errorText="La fatiga auditiva hace que la audiencia desconecte mucho antes que con vídeo HD normal."
            fixedCode={`# Priorizar unos auriculares con micro limpio o micro dinamico sencillo cerca de la boca`}
            explanation="Buen audio hace que cualquier cámara estándar parezca profesional."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Graba una prueba de 15 segundos en tu app de videollamadas verificando ángulo de ojos, iluminación facial y limpieza de voz antes de tu próxima reunión importante."
            ]}
            solutionCode={`// Probar 15 segundos te ahorra descubrir a mitad de reunion que la ventana trasera te dejaba oscuro.`}
            language="javascript"
            solutionExplanation="Un minuto de revisión evita distracciones durante toda la llamada."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-12" accentColor="blue" objective="Proyectar claridad visual y sonora en reuniones remotas con ajustes simples." />

          {/* CAP 13 */}
          <h2 id="ergonomia-economica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 13. Ergonomía inteligente con bajo presupuesto antes de comprar lujo
          </h2>
          <p>
            <strong>Introducción:</strong> No hace falta gastar dos mil euros para tener un espacio saludable. Con menos de 120 € bien invertidos —empezando por elevar pantalla y liberar muñecas— consigues el 85 % del beneficio ergonómico real antes de plantearte mejoras premium.
          </p>
          <CodeBlock
            code={`// Guia de compras por escalon de retorno real
const presupuestoEscalonado = {
  nivel0_gratis: ["orientar mesa lateral a ventana", "ventilar cada 2h", "despejar mesa", "pausas 45m"],
  nivel1_bajoCoste: ["soporte portatil + teclado/raton externos (~50€)", "cojin lumbar/reposapies (~25€)", "lampara CRI90 (~35€)"],
  nivel2_consolidado: ["monitor externo 24-27 IPS", "silla ergonomica probada en tienda"]
};
console.log(presupuestoEscalonado.nivel1_bajoCoste);`}
            language="javascript"
            title="compras_mayor_retorno.js"
          />
          <MistakeCard
            title="Comprar por internet una silla 'gaming' rígida con orejas laterales solo por estética"
            language="bash"
            wrongCode={`# Silla tipo coche de carreras en polipiel calurosa sin ajuste real de profundidad ni lumbar`}
            errorText="La polipiel no transpira y las formas laterales empujan hombros hacia adelante."
            fixedCode={`# Buscar silla de oficina sencilla de malla transpirable con ajuste de altura, respaldo y soporte lumbar`}
            explanation="Probar una silla 10 minutos antes si puedes evita años de incomodidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Aplica hoy los cuatro puntos de Nivel 0 gratuitos antes de añadir nada al carrito de compras."
            ]}
            solutionCode={`// Comprobar primero postura, luz lateral y aire renovado te indica exactamente que unica pieza te hace falta de verdad.`}
            language="javascript"
            solutionExplanation="Mejora inteligente basada en necesidad real, no en marketing."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-13" accentColor="blue" objective="Asignar presupuesto ergonómico por orden real de impacto en salud." />

          {/* CAP 14 */}
          <h2 id="reset-escritorio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 14. Ritual diario de reset del escritorio en 2 minutos al cerrar la tarde
          </h2>
          <p>
            <strong>Introducción:</strong> El orden físico dura una semana si depende de hacer limpiezas generales cada dos meses, pero dura para siempre cuando integras un reset de 120 segundos al apagar el ordenador cada día.
          </p>
          <CodeBlock
            code={`// Reset diario de 120 segundos antes de levantarte
const reset120Segundos = [
  "1. Retirar tazas o vasos a cocina",
  "2. Archivar o reciclar papeles sueltos del dia",
  "3. Dejar cuaderno cerrado junto a boli para el primer bloque de mañana",
  "4. Limpiar ligeramente polvo/teclado y cerrar pantalla"
];
console.log("Pasos reset:", reset120Segundos.length);`}
            language="javascript"
            title="reset_diario_120_seg.js"
            output="Pasos reset: 4"
          />
          <MistakeCard
            title="Dejar tazas, papeles y cargadores amontonados creyendo que mañana por la mañana tendrás ganas de ordenarlos"
            language="bash"
            wrongCode={`# Sentarte a las 09:00 frente al desastre visual de ayer por la tarde`}
            errorText="Desperdicia tu mejor impulso matinal limpiando."
            fixedCode={`# Regalar 2 minutos a tu version de mañana ordenando siempre al salir`}
            explanation="Sentarte en mesa limpia multiplica ganas de empezar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Realiza hoy los 4 pasos del reset de 120 segundos justo antes de dar por cerrado tu día laboral."
            ]}
            solutionCode={`// Al verlo mañana a las 08:45 despejado agradecerás esos dos minutos de ayer.`}
            language="javascript"
            solutionExplanation="Cerrar limpio crea mañanas limpias."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Espacios Pequeños, Audio y Hábito"
            question="¿Qué medida práctica funciona mejor si trabajas desde un piso pequeño sin despacho propio?"
            options={[
              "Evitar trabajar desde la cama, usar iluminación/cesta fácil de guardar en 60 segundos al cerrar turno y priorizar micro limpio + luz frontal para llamadas",
              "Trabajar sentado sobre la cama para ahorrar espacio de silla",
              "Comprar una webcam 4K carísima manteniendo eco de habitación vacía y contraluz trasero",
              "Dejar todo desplegado en la mesa de comer todo el fin de semana"
            ]}
            correctIndex={0}
            explanation="Correcto: separación simbólica de descanso, buen audio/luz de llamadas y cierre recogido."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-14" accentColor="blue" objective="Mantener orden permanente en 120 segundos diarios al cierre." />

          {/* CAP 15 */}
          <h2 id="auditoria-fin-de-semana" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-blue-600 shrink-0" /> 15. Auditoría completa de tu estación de trabajo en un fin de semana
          </h2>
          <p>
            <strong>Introducción:</strong> No intentes remodelar toda tu casa de golpe. Dedica dos horas un sábado a seguir esta auditoría de cuatro bloques: postura base, iluminación y aire, cables y limpieza, y pruebas de audio/vídeo. En una mañana transformas tus próximas dos mil horas de trabajo.
          </p>
          <CodeBlock
            code={`// Plan de transformacion en 1 mañana de sabado (120 min)
const planSabado = {
  bloque1_30m: "Ajustar altura silla, reposapies provisional, elevar pantalla al nivel visual y aplanar teclado",
  bloque2_30m: "Girar mesa perpendicular a ventana si es viable + verificar lampara neutra/calida",
  bloque3_40m: "Vaciar escritorio, agrupar cables bajo tablero con bridas de velcro y poner cesta cierre",
  bloque4_20m: "Probar grabacion 15s de audio/video y fijar recordatorio de pausas cada 45 min"
};
console.log(Object.keys(planSabado).length + " bloques listos");`}
            language="javascript"
            title="auditoria_sabado_2_horas.js"
            output="4 bloques listos"
          />
          <MistakeCard
            title="Pensar que sin comprar escritorio nuevo de diseño no merece la pena ajustar lo que tienes hoy"
            language="bash"
            wrongCode={`# Esperar seis meses a mudarte para empezar a cuidar postura, luz y ventilacion`}
            errorText="Mientras esperas, acumulas medio año de fatiga innecesaria."
            fixedCode={`# Aplicar ajustes fisicos gratuitos y de bajo coste este mismo fin de semana`}
            explanation="El 80 % de la comodidad viene de geometría y hábitos, no de marca del mueble."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Reserva dos horas este fin de semana y ejecuta los 4 bloques con lista impresa."
            ]}
            solutionCode={`// Saca foto del antes y despues de tu escritorio tras despejar cables y elevar pantalla.`}
            language="javascript"
            solutionExplanation="Trabajar en un entorno cuidado eleva serenidad y orgullo profesional."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Estación Completa"
            question="¿Cuál es la regla general más sólida sobre ergonomía y diseño del puesto de trabajo?"
            options={[
              "Combinar geometría neutra (pantalla a ojos, pies firmes, muñecas rectas), buena luz lateral, aire renovado, escritorio despejado y pausas frecuentes de movimiento",
              "Comprar la silla más cara y sentarse inmóvil 8 horas sin ventilar ni levantarse",
              "Centrar todo en luces RGB decorativas manteniendo portátil abajo",
              "Aislar totalmente cualquier ruido solo con espuma delgada sin revisar postura"
            ]}
            correctIndex={0}
            explanation="Correcto: postura dinámica + ambiente lumínico/aéreo + orden + pausas frecuentes."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-15" accentColor="blue" objective="Completar la auditoría práctica integral de tu espacio de trabajo." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 6 Calculadoras y Guías de Diseño de Escritorio
          </h2>
          <p className="text-slate-600 mb-8">
            Utilidades en JavaScript y JSON para calcular medidas ergonómicas según estatura, diagnosticar reflejos y ventilación, priorizar presupuesto bajo y auditar videollamadas.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora orientativa de alturas ergonómicas según estatura</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function medidasOrientativas(estaturaCm) {
  const sillaCm = Math.round(estaturaCm * 0.25);
  const mesaIdealCm = Math.round(estaturaCm * 0.41);
  const ojosSentadoDesdeSuelo = Math.round(sillaCm + estaturaCm * 0.44);
  return { alturaSillaCm: sillaCm, alturaMesaCm: mesaIdealCm, bordeSuperiorMonitorCm: ojosSentadoDesdeSuelo };
}
console.log(medidasOrientativas(174));`}
              language="javascript"
              title="proyecto_1_medidas_ergonomicas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Checklist JSON de Ergonomía Económica (&lt; 120 €)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "soportePortatil": "Elevador aluminio plegable (~18 EUR)",
  "tecladoRatonExternos": "Kit plano comodo (~32 EUR)",
  "iluminacion": "Lampara escritorio o barra monitor CRI 90+ 4000K/2700K (~35 EUR)",
  "cablesYApoyo": "Bandeja bajo mesa + velcros + reposapies (~30 EUR)"
}`}
              language="json"
              title="proyecto_2_kit_bajo_coste.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Auditor de iluminación, pantalla y aire del puesto actual</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function auditarAmbiente(hayReflejosVentana, usaLuzMuyFriaNoche, ventilaCada2Horas) {
  const alertas = [];
  if (hayReflejosVentana) alertas.push("Girar mesa 90 grados o poner estor difusor");
  if (usaLuzMuyFriaNoche) alertas.push("Cambiar a 2700K-3000K al caer tarde");
  if (!ventilaCada2Horas) alertas.push("Abrir ventana 5 min entre bloques");
  return alertas.length === 0 ? "Ambiente optimo" : alertas;
}
console.log(auditarAmbiente(true, false, false));`}
              language="javascript"
              title="proyecto_3_auditor_ambiente.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Ficha JSON de Setup Limpio para Videollamadas</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "camara": "Lente al nivel exacto de ojos + fondo ordenado neutro",
  "iluminacion": "Luz natural lateral o lampara rebotada en pared frontal",
  "audio": "Auriculares o micro cercano (evitar micro integrado lejos sobre mesa vacia)",
  "acustica": "Alfombra + cortinas reduciendo eco"
}`}
              language="json"
              title="proyecto_4_setup_videollamadas.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Planificador de alternancia postura + pausas visuales 20-20-20</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function bloqueSaludable(tieneMesaElevable) {
  return {
    cada20Min: "Mirar 20s a 6+ metros por ventana",
    cada45Min: tieneMesaElevable ? "Alternar sentado/de pie + rellenar vaso agua" : "Levantarse 3 min y estirar cuello/hombros"
  };
}
console.log(bloqueSaludable(false));`}
              language="javascript"
              title="proyecto_5_pausas_posturales.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Puntuador integral de tu estación de trabajo (sobre 100)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function scoreEscritorio(monitorNivelOjos, piesFirmes, tecladoPlano, buenaLuzYAire, resetDiario) {
  let pts = 0;
  if (monitorNivelOjos) pts += 25;
  if (piesFirmes) pts += 20;
  if (tecladoPlano) pts += 15;
  if (buenaLuzYAire) pts += 25;
  if (resetDiario) pts += 15;
  return { puntuacion: pts + "/100", listoParaFoco: pts >= 80 };
}
console.log(scoreEscritorio(true, true, true, true, false));`}
              language="javascript"
              title="proyecto_6_score_escritorio.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> Glosario de Ergonomía y Espacios de Trabajo (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600 shrink-0" /> Preguntas Frecuentes sobre Home Office y Ergonomía
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-blue-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Referencias técnicas de ergonomía y salud ambiental</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.osha.gov/etools/computer-workstations" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OSHA Computer Workstations eTool — Guía oficial de posturas, monitores y muñecas <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://ehp.niehs.nih.gov/doi/10.1289/ehp.1510037" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Harvard / Environmental Health Perspectives — Impacto del CO₂ y ventilación en función cognitiva <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.cochrane.org/CD013244/EYES_blue-light-filtering-spectacles-visual-performance-macular-protection-and-sleep-quality" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Cochrane Review — Evidencia sobre lentes con filtro de luz azul y fatiga visual <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Conecta tu espacio cómodo con hábitos de foco y descanso:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/gestion-tiempo-avanzada" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Gestión de Tiempo
                </Link>
                <Link href="/guias/optimizacion-sueno" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-blue-700 bg-blue-100 hover:bg-blue-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Arquitectura del Sueño
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-05-18" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="espacios-trabajo-productivos" category="crecimiento" />
      </main>
    </div>
  );
}
