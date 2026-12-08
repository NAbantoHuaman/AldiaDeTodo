import Link from 'next/link';
import Image from 'next/image';
import {
  Monitor, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Sun, VolumeX, Activity, Compass
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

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
              <div className="font-black text-white text-base">6 Guías + Checklist</div>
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
            <a href="#proyectos" className="text-blue-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Guías y Fichas Copiables</a>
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
            Quien trabaja o estudia frente a un ordenador pasa alrededor de <strong>1.840 horas cada año</strong> en esa misma silla (8 horas por unos 230 días laborables). Cuando ese rincón tiene una pantalla diez centímetros demasiado baja, una ventana reflejándose en el cristal y una puerta cerrada sin ventilación, el desgaste no aparece de golpe el primer día: se acumula en silencio en forma de rigidez cervical, dolores frontales a media tarde y sueño inexplicable aunque hayas dormido bien la noche anterior.
          </p>
          <p>
            Muchos intentan compensar un mal entorno con más café o fuerza de voluntad, o empiezan comprando accesorios decorativos que lucen bien en redes sociales pero no resuelven nada. El orden inteligente de prioridades es siempre físico y de mayor retorno primero: <strong>1. Postura y ojos → 2. Luz y ventilación → 3. Acústica y cables → 4. Estética</strong>. Corregir primero lo que afecta directamente a tu cuerpo y a tu vista elimina fricción cada día sin exigir esfuerzo mental continuo.
          </p>
          <ScenarioCompareCard
            title="Escritorio pensado para fotos vs. escritorio pensado para 1.840 horas/año"
            subtitle="Dónde se va el dinero y qué resultado notas en tu cuello y energía al cerrar el mes."
            accentColor="blue"
            scenarios={[
              {
                label: "Prioridad estética",
                badge: "Fatiga acumulada",
                tone: "rose",
                metrics: [
                  { label: "Primera compra", value: "Tiras LED RGB y adornos" },
                  { label: "Pantalla", value: "Portátil plano en mesa" },
                  { label: "Ventilación y luz", value: "Cuarto cerrado oscuro" }
                ],
                summary: "Luce llamativo cinco minutos en fotografía, pero genera contracturas en cuello y fatiga visual a las pocas semanas."
              },
              {
                label: "Prioridad ergonómica",
                badge: "Energía intacta",
                tone: "blue",
                metrics: [
                  { label: "Orden real", value: "Postura → Luz → Aire" },
                  { label: "Pantalla", value: "Elevada a nivel ojos" },
                  { label: "Ambiente", value: "Luz lateral + aire fresco" }
                ],
                summary: "Empieza con ajustes gratuitos y compras económicas de alto impacto; terminas la tarde despejado y sin dolores."
              }
            ]}
            takeaway="Antes de comprar cualquier accesorio decorativo, asegúrate de que tu cuello está neutro, tus ojos no luchan contra reflejos y el aire de la sala se renueva."
          />
          <MythVsEvidenceCard
            title="Decoración llamativa vs. salud postural y lumínica"
            myth="Invertir primero en luces RGB de colores, soportes llamativos o periféricos de diseño mientras trabajas encorvado mirando hacia el regazo."
            consequence="La mala geometría física produce sobrecarga cervical, cefaleas vespertinas y caída temprana de concentración cada tarde."
            evidence="Seguir el orden de impacto real: alinear cuello y zona lumbar, corregir reflejos y espectro lumínico, ventilar el aire y solo al final pulir detalles estéticos."
            explanation="Un escritorio cómodo trabaja a tu favor durante casi dos mil horas al año sin gastar fuerza de voluntad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Pide hoy a alguien (o usa el temporizador de la cámara) que te saque una foto lateral trabajando normal sin corregir la postura.",
              "Observa la línea entre tu oreja y tu hombro: anota si tu barbilla se adelanta o cae hacia la pantalla."
            ]}
            solutionText={"Una foto lateral de perfil revela en cinco segundos desajustes que el cuerpo lleva años normalizando.\n\nSi tu cabeza está adelantada respecto a los hombros o mirando hacia abajo, subir la pantalla al nivel visual es tu prioridad número uno antes de cualquier otra compra."}
            solutionExplanation="Ver tu postura real desde fuera convierte la ergonomía de teoría abstracta en acción inmediata."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-01" accentColor="blue" objective="Priorizar salud física, luz y claridad visual sobre decoración superficial." />

          {/* CAP 02 */}
          <h2 id="ergonomia-silla-mesa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-600 shrink-0" /> 2. Ergonomía base de silla, pies y mesa (ángulos cómodos sin dolor lumbar)
          </h2>
          <p>
            La base de cualquier puesto cómodo se ajusta siempre en cadena: codos a la altura del tablero, espalda apoyada en su curva lumbar natural y plantas de los pies totalmente firmes sobre el suelo o sobre un reposapiés estable. El problema más habitual en casas y oficinas es que la mayoría de mesas fijas miden entre 73 y 75 cm de altura, una medida pensada para personas de alrededor de 1,80 m. Si mides menos y bajas la silla para llegar al suelo con los pies, la mesa te queda casi a la altura del pecho y pasas seis horas encogiendo los hombros.
          </p>
          <p>
            La solución correcta es exactamente la inversa: sube la silla hasta que tus codos relajados queden al ras del tablero con los hombros completamente sueltos, y compensa el espacio bajo tus pies colocando un reposapiés firme o una caja sólida debajo. Comprueba además la profundidad del asiento: entre el borde delantero de la silla y la parte trasera de tus rodillas (la corva) deben caber holgadamente <strong>dos o tres dedos</strong> para no comprimir vasos sanguíneos ni adormecer las piernas tras una hora sentado.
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
          <ProtocolCard
            title="Protocolo de ajuste silla-mesa en 4 pasos"
            subtitle="Ideal para escritorios domésticos estándar de 74 cm sin necesidad de cambiar de muebles."
            duration="3 min"
            intensity="Gratis"
            accentColor="blue"
            steps={[
              { label: "1. Sube la silla a la altura de tus codos", detail: "Deja caer los brazos relajados a los lados y sube el asiento hasta que tus antebrazos queden horizontales al nivel del tablero.", cue: "Cero encogimiento de trapecios ni hombros elevados." },
              { label: "2. Asegura apoyo firme bajo ambos pies", detail: "Si al subir la silla los pies cuelgan o sientes presión detrás de los muslos, coloca un reposapiés plano o caja rígida debajo.", cue: "Evita cruzar las piernas durante horas." },
              { label: "3. Comprueba el margen de 2–3 dedos en rodillas", detail: "Pasa la mano entre el borde del asiento y la parte posterior de la rodilla para verificar que no corta la circulación.", cue: "Si el asiento es muy largo, añade un cojín lumbar firme." },
              { label: "4. Sostén la curva lumbar con respaldo activo", detail: "Ajusta el soporte lumbar (o una toalla enrollada sujeta al respaldo) a la altura del cinturón con ligera inclinación de 100°.", cue: "Sentarse rígido a 90° exactos cansa más que 100° apoyados." }
            ]}
          />
          <MythVsEvidenceCard
            title="Bajar la silla al suelo vs. elevar silla y añadir reposapiés"
            myth="Bajar la silla al mínimo para tocar el suelo aunque el escritorio quede demasiado alto respecto a tus antebrazos."
            consequence="Trabajas todo el día con hombros encogidos, trapecios tensos y muñecas apoyadas en ángulo forzado contra el borde de la mesa."
            evidence="Regular siempre la silla según la altura del tablero para mantener hombros caídos y colocar un apoyo firme bajo los pies si quedan en el aire."
            explanation="Elevar los pies con un apoyo de 15 € es completamente inocuo; trabajar con los hombros alzados provoca contracturas cervicales rápidas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Regula ahora la altura de tu silla hasta que tus hombros caigan sueltos con los codos al nivel de la mesa.",
              "Si tus pies pierden firmeza, coloca provisionalmente un par de libros anchos y estables debajo durante dos horas para notar el cambio."
            ]}
            solutionText={"Probar durante un par de días con libros firmes o una caja resistente te permite comprobar con exactitud cuántos centímetros de elevación necesitas antes de comprar un reposapiés.\n\nSi la zona baja de la espalda queda hueca, una toalla enrollada sujeta al respaldo valida en minutos si necesitas un cojín lumbar."}
            solutionExplanation="Validar medidas con objetos que ya tienes en casa evita compras inútiles."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-02" accentColor="blue" objective="Alinear silla, codos, apoyo lumbar y pies eliminando tensión en hombros." />

          {/* CAP 03 */}
          <h2 id="posicion-monitor" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Monitor className="w-8 h-8 text-blue-600 shrink-0" /> 3. Altura, distancia e inclinación del monitor para salvar cuello y vista
          </h2>
          <p>
            Tu cabeza pesa alrededor de cuatro kilos y medio a cinco kilos cuando descansa alineada sobre la columna. Sin embargo, al inclinarla treinta grados hacia adelante para mirar un ordenador portátil apoyado directamente sobre la mesa, la palanca mecánica multiplica la carga percibida sobre la musculatura cervical y los discos del cuello. Repetir esa postura durante seis horas diarias es la causa directa de gran parte de las molestias de nuca y hombros en el teletrabajo.
          </p>
          <p>
            La geometría correcta de pantalla sigue tres referencias muy fáciles de verificar: <strong>distancia</strong> de un brazo extendido (entre 50 y 70 cm para pantallas habituales de 24 a 27 pulgadas), <strong>altura</strong> con el borde superior del monitor al nivel de tus ojos mirando al frente (de modo que la mirada caiga suavemente unos 10–15° hacia el centro del texto; si usas gafas progresivas conviene bajarla 3–4 cm para no levantar la barbilla) y <strong>centrado frontal</strong> del monitor principal que utilizas el 80 % del tiempo.
          </p>
          <InteractiveChecklistCard
            storageKey="espacios-ergonomia-postural"
            title="Auditoría de ergonomía postural (silla, monitor y muñecas)"
            subtitle="Marca cada ajuste verificado en tu puesto actual para blindar cuello, espalda y antebrazos."
            accentColor="blue"
            items={[
              { id: "pies-firmes", label: "Pies apoyados planos (suelo o reposapiés) con hombros relajados", detail: "Codos a ras de tablero sin encoger trapecios y 2–3 dedos libres tras las rodillas.", tag: "Base" },
              { id: "apoyo-lumbar", label: "Zona lumbar sostenida sin hundir la pelvis", detail: "Espalda apoyada en respaldo con inclinación cómoda (95°–105°) o cojín firme.", tag: "Espalda" },
              { id: "borde-monitor-ojos", label: "Borde superior del monitor a nivel exacto de ojos", detail: "Si usas portátil, está sobre elevador (nunca plano en mesa) junto con teclado externo.", tag: "Cuello" },
              { id: "distancia-brazo", label: "Pantalla a distancia de un brazo extendido (50–70 cm)", detail: "Sin inclinar el tronco hacia adelante para leer; sube el zoom de texto al 110–125 % si hace falta.", tag: "Vista" },
              { id: "monitor-centrado", label: "Monitor principal centrado recto frente a tu nariz", detail: "Si usas dos pantallas, la principal va al frente y la secundaria en ángulo lateral suave.", tag: "Simetría" },
              { id: "munecas-neutras", label: "Teclado plano (patitas plegadas) y ratón pegado al cuerpo", detail: "Antebrazos y manos en línea recta sin doblar muñecas hacia arriba ni abrir el hombro derecho.", tag: "Manos" }
            ]}
          />
          <MythVsEvidenceCard
            title="Dos monitores en V simétrica vs. monitor principal centrado"
            myth="Colocar dos monitores formando una V simétrica justo frente a ti dejando la unión negra central delante de tu nariz."
            consequence="Pasas el 100 % de la jornada con el cuello girado 15 a 20 grados hacia un lado u otro, provocando asimetría cervical y dolor unilateral."
            evidence="Centrar exactamente frente a ti el monitor en el que lees y escribes el 80 % del tiempo, situando la pantalla secundaria a un costado en ángulo suave."
            explanation="El cuello está diseñado para mirar de frente la mayor parte del día y hacer giros puntuales, nunca torsiones sostenidas."
            source="OSHA Computer Workstations eTool (Monitor Placement)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Extiende tu brazo hacia la pantalla desde tu posición normal sentado y comprueba si las puntas de los dedos rozan el monitor (~50–70 cm).",
              "Si trabajas con portátil sin elevador, apila hoy unos libros estables debajo para medir cuántos centímetros necesita subir hasta alinear el borde superior con tus ojos."
            ]}
            solutionText={"Regla inseparable del portátil: elevar la pantalla siempre obliga a añadir teclado y ratón externos sobre la mesa.\n\nSi elevas el portátil y sigues tecleando en su propio teclado inclinado, arreglas el cuello pero sobrecargas inmediatamente muñecas y hombros."}
            solutionExplanation="Pantalla alta y teclado abajo siempre van en pareja."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-03" accentColor="blue" objective="Colocar pantallas a altura y distancia ergonómicas cuidando cuello y ojos." />

          {/* CAP 04 */}
          <h2 id="teclado-y-munecas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 4. Teclado, ratón y reposabrazos protegiendo muñecas y trapecios
          </h2>
          <p>
            Tras miles de pulsaciones semanales, detalles de apenas dos centímetros deciden si terminas el mes cómodo o con sobrecarga en antebrazos y hombro derecho. El gesto más común y contraproducente es desplegar las patitas traseras del teclado: fueron diseñadas hace décadas para ver las teclas desde lejos en máquinas de escribir, pero obligan a mantener las muñecas dobladas hacia arriba en extensión constante. Plegar esas patitas deja el teclado plano y alinea mano y antebrazo en una recta natural.
          </p>
          <p>
            El segundo foco oculto de tensión es el alcance lateral hacia el ratón. Un teclado tradicional con bloque numérico a la derecha desplaza el ratón casi nueve centímetros hacia afuera, forzando la rotación externa del hombro derecho durante horas. Si no trabajas introduciendo cifras contables todo el día, un <strong>teclado compacto sin pad numérico (TKL o 75 %)</strong> acerca el ratón al eje del cuerpo y alivia de forma inmediata el trapecio derecho. Ajusta además los reposabrazos exactamente al nivel del tablero —sin elevar hombros— y evita apoyar con peso el centro de la muñeca sobre cantos duros.
          </p>
          <DialogueCompareCard
            title="Periféricos que sobrecargan vs. alineación neutra de manos y hombros"
            context="Pequeños cambios físicos en teclado y ratón que eliminan tensión tendinosa sin gastar apenas dinero."
            beforeLabel="Configuración tensa habitual"
            beforeText={"Patitas traseras del teclado desplegadas (muñecas dobladas hacia arriba), ratón alejado tras un teclado enorme con pad numérico y muñecas clavadas sobre gel duro o canto afilado de madera."}
            afterLabel="Alineación neutra recomendada"
            afterText={"Teclado totalmente plano con patitas plegadas, formato compacto si no usas pad numérico, ratón pegado al borde del teclado, reposabrazos al ras de la mesa y manos deslizándose ligeras al teclear."}
            whyItWorks="Reduce la extensión de muñeca, elimina presión directa sobre el túnel carpiano y mantiene ambos codos cerca del tronco en posición de mínimo esfuerzo muscular."
            accentColor="blue"
          />
          <MythVsEvidenceCard
            title="Clavar la muñeca en reposamuñecas duros vs. manos ligeras en línea recta"
            myth="Apoyar con fuerza el centro de la muñeca sobre un reposamuñecas rígido o el borde de la mesa mientras escribes todo el día."
            consequence="Aumenta la presión mecánica directa sobre los tendones y el nervio mediano en el túnel carpiano."
            evidence="Mantener las muñecas flotando suavemente en línea neutra al escribir y apoyar solo la base blanda de la palma durante pausas breves, usando el reposamuñecas como descanso y no como pivote fijo."
            explanation="Deslizar las manos ligeras como al tocar un piano evita fricción repetitiva sobre el túnel carpiano."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Da la vuelta a tu teclado ahora mismo y pliega las patitas traseras para dejarlo plano sobre la mesa.",
              "Acerca el ratón dos o tres centímetros más hacia el centro de tu cuerpo y comprueba que tu codo derecho descansa cerca del costado."
            ]}
            solutionText={"Probar dos jornadas completas con el teclado plano suele producir alivio rápido en la parte superior de los antebrazos, aunque el primer par de horas se sienta extraño por costumbre.\n\nSi el borde de tu mesa es afilado, una alfombrilla grande de fieltro o goma acolcha suavemente el apoyo de antebrazos."}
            solutionExplanation="Una muñeca recta y un codo cercano al tronco minimizan el desgaste acumulado."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-04" accentColor="blue" objective="Mantener antebrazos y muñecas en alineación neutra sin sobrecarga lateral." />

          {/* CAP 05 */}
          <h2 id="pausas-y-movimiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-blue-600 shrink-0" /> 5. Alternancia sentado/de pie y micro-pausas activas cada 45 minutos
          </h2>
          <p>
            Existe un principio fundamental en biomecánica laboral que corrige la obsesión por encontrar la postura perfecta: <strong>la mejor postura siempre es la siguiente</strong>. Incluso en la silla más sofisticada del mercado, permanecer inmóvil tres horas seguidas comprime discos intervertebrales, frena el retorno venoso en piernas y acorta flexores de cadera. Lo mismo ocurre al revés: comprar una mesa elevable y quedarse inmóvil de pie durante seis horas sobrecarga plantas de los pies, rodillas y zona lumbar.
          </p>
          <p>
            El hábito saludable demostrado es la <strong>ergonomía postural dinámica</strong>: aplicar la regla <strong>45-3</strong> (cada 45 a 60 minutos levantarte 3 minutos para rellenar un vaso de agua en la cocina, mirar a lo lejos por la ventana siguiendo la regla visual 20-20-20 y abrir el pecho en el marco de una puerta). Si cuentas con escritorio regulable en altura, alterna bloques de unos 40 minutos sentado con 20 minutos de pie durante tareas ligeras o llamadas de voz. Asociar automáticamente cada llamada corta con ponerte de pie suma más de una hora diaria de movimiento sin restar tiempo a tu agenda.
          </p>
          <RoutineTimerCard
            title="Micro-pausa activa 45-3 (3 minutos)"
            subtitle="Actívala al acabar cada bloque de 45–60 minutos para descargar cuello, ojos y espalda sin perder ritmo."
            accentColor="blue"
            items={[
              { name: "Descanso visual 20-20-20", durationSeconds: 30, cue: "Mira por la ventana un objeto lejano (≥ 6 metros) parpadeando lento para relajar el cristalino." },
              { name: "Paseo breve a rellenar vaso de agua", durationSeconds: 60, cue: "Camina hasta la cocina con un vaso mediano para activar circulación en piernas e hidratarte." },
              { name: "Apertura de pecho y movilidad cervical", durationSeconds: 60, cue: "Apoya antebrazos en el marco de la puerta abriendo el pecho y realiza círculos suaves de hombros hacia atrás." },
              { name: "Reajuste postural (sentado o 20 min de pie)", durationSeconds: 30, cue: "Vuelve a tu escritorio cambiando ligeramente de posición y arrancando el siguiente bloque despejado." }
            ]}
          />
          <MythVsEvidenceCard
            title="Botella gigante de 2 litros junto al codo vs. vaso mediano"
            myth="Dejar una garrafa o botella enorme al lado del teclado para no tener que levantarte de la silla en cinco horas seguidas."
            consequence="Eliminas uno de los recordatorios fisiológicos más naturales y efectivos para ponerte de pie y caminar cada hora."
            evidence="Usar un vaso normal de 250–300 ml que te invite a dar un micro-paseo de noventa segundos hasta la cocina cada hora."
            explanation="Esos ocho paseos breves al día reducen la rigidez lumbar y reactivan la alerta cognitiva sin necesidad de aplicaciones complejas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Cambia hoy tu botella gigante del escritorio por un vaso mediano y haz todas tus llamadas de voz cortas de esta semana de pie o caminando.",
              "Prueba hoy el temporizador de micro-pausa de 3 minutos al cerrar tu primer bloque de la mañana."
            ]}
            solutionText={"Enganchar movimiento suave a eventos que ya existen en tu día (rellenar agua y responder llamadas telefónicas) suma fácilmente entre 60 y 90 minutos de actividad ligera diaria sin quitar ni un minuto a tu horario.\n\nAl final de la tarde llegarás con las piernas y la espalda notablemente más ligeras."}
            solutionExplanation="Los hábitos enganchados a señales físicas reales se cumplen solos."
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
            La luz natural diurna es una de las señales más potentes para mantener despierto tu reloj circadiano y sostener un estado de ánimo estable durante jornadas largas en casa. Sin embargo, orientar mal la mesa respecto a la ventana convierte una ventaja gratuita en una fuente diaria de fatiga ocular. Colocarte de espaldas a la ventana transforma el monitor en un espejo brillante donde luchas por leer el texto; colocarte justo de frente a un ventanal soleado crea un contraste violento entre el cielo luminoso y la pantalla oscura que obliga a tus pupilas a contraerse sin descanso.
          </p>
          <p>
            La orientación óptima es <strong>perpendicular a la ventana (90°)</strong>, dejando que la luz entre de costado sin reflejarse sobre el panel ni golpear tus ojos de frente. Si la distribución de tu habitación obliga a colocar el escritorio mirando a la ventana, instalar un estor o visillo blanco translúcido suaviza el rayo directo en una luz difusa uniforme. Calibra además el brillo del monitor comparándolo con un folio blanco apoyado en tu mesa: el fondo blanco de tu pantalla debe parecer igual de luminoso que ese papel, nunca como un foco cegador ni apagado.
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
          <DialogueCompareCard
            title="Reflejos y habitación oscura vs. equilibrio lumínico lateral"
            context="Cómo evitar ojos secos y dolor frontal ajustando ventana, cortina y brillo sin comprar gafas especiales."
            beforeLabel="Contraste agresivo (fatiga rápida)"
            beforeText={"Trabajar con la ventana a tu espalda reflejándose sobre el monitor al mediodía y, al caer la tarde, apagar todas las luces del cuarto dejando solo la pantalla al 100 % de brillo."}
            afterLabel="Equilibrio visual suave"
            afterText={"Mesa en ángulo de 90° respecto a la ventana (con visillo translúcido si entra sol directo), brillo del monitor igualado a un folio sobre la mesa y luz ambiental suave encendida al anochecer."}
            whyItWorks="Minimiza el contraste brusco que obliga al iris a reajustarse cientos de veces por hora y descansa la musculatura ocular desde el primer día."
            accentColor="blue"
          />
          <MythVsEvidenceCard
            title="Trabajar a oscuras con pantalla brillante vs. luz ambiental suave"
            myth="Apagar toda la iluminación del cuarto por la tarde para 'concentrarte mejor' mirando únicamente el monitor luminoso."
            consequence="El contraste extremo entre la pantalla y el cuarto negro dispara la fatiga ocular, el escozor y las cefaleas vespertinas."
            evidence="Mantener iluminación ambiental indirecta o iluminación sesgada cálida detrás del monitor al anochecer y calibrar el brillo según la luz del cuarto."
            explanation="Equilibrar el brillo del monitor con el fondo de la pared relaja la vista de forma inmediata."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Apaga tu monitor durante 10 segundos a plena luz del día y observa si ves reflejada la ventana o una bombilla en el cristal.",
              "Compara un folio blanco sobre tu mesa con el blanco de tu pantalla y ajusta el brillo del monitor hasta que ambos se perciban parecidos."
            ]}
            solutionText={"Girar el escritorio noventa grados para quedar perpendicular a la ventana es muchas veces la mayor mejora visual posible sin gastar un solo euro.\n\nSi el cuarto no permite girar la mesa, un visillo translúcido económico resuelve el deslumbramiento frontal."}
            solutionExplanation="Menos reflejos equivalen a menos tensión ocular acumulada durante toda la semana."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-06" accentColor="blue" objective="Orientar mesa y pantalla para aprovechar luz natural sin deslumbramientos." />

          {/* CAP 07 */}
          <h2 id="luz-artificial-cri" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sun className="w-8 h-8 text-blue-600 shrink-0" /> 7. Luz artificial de escritorio: temperatura Kelvin, lux suficientes y CRI
          </h2>
          <p>
            Cuando llega el invierno o trabajas en días nublados, la calidad de tu iluminación artificial marca la diferencia entre mantener claridad mental o sentir pesadez visual a las seis de la tarde. Al elegir una bombilla, flexo o barra LED de escritorio, tres cifras técnicas importan de verdad: una <strong>temperatura de color regulable</strong> (en torno a 4.000 K neutra durante el día y 2.700–3.000 K cálida al caer la tarde), un <strong>CRI ≥ 90</strong> (Índice de Reproducción Cromática que reproduce colores fieles sin fatigar la vista) y un nivel de unos <strong>400 a 500 lux</strong> sobre el teclado y el cuaderno sin parpadeo perceptible.
          </p>
          <p>
            Igual de importante que la bombilla es hacia dónde apunta el haz de luz. El foco LED desnudo nunca debe entrar directamente en tu campo visual ni reflejarse sobre la pantalla. Un flexo clásico bien orientado hacia el papel o rebotado suavemente contra la pared frontal, o una barra de luz asimétrica colocada sobre el monitor, ilumina tu superficie de trabajo con uniformidad limpia mientras protege tus ojos y respeta tu melatonina cuando cambias a luz cálida al final de la tarde.
          </p>
          <ScenarioCompareCard
            title="Espectro lumínico según la hora del día"
            subtitle="Adapta temperatura Kelvin y dirección de luz para rendir de día y dormir bien de noche."
            accentColor="blue"
            scenarios={[
              {
                label: "Trabajo diurno",
                badge: "4.000 K neutra",
                tone: "blue",
                metrics: [
                  { label: "Temperatura", value: "3.800–4.200 K" },
                  { label: "CRI mínimo", value: "≥ 90" },
                  { label: "Sobre mesa", value: "400–500 lux" }
                ],
                summary: "Imita claridad natural equilibrada sin caer en el blanco azulado duro de taller industrial."
              },
              {
                label: "Tarde / anochecer",
                badge: "2.700–3.000 K",
                tone: "amber",
                metrics: [
                  { label: "Temperatura", value: "Cálida suave" },
                  { label: "Posición clave", value: "Detrás monitor" },
                  { label: "Beneficio", value: "Protege sueño" }
                ],
                summary: "Iluminación sesgada (bias lighting) que suaviza el contraste nocturno sin engañar al reloj biológico."
              },
              {
                label: "Error común",
                badge: "6.500 K a las 22:00",
                tone: "rose",
                metrics: [
                  { label: "Temperatura", value: "Muy fría azulada" },
                  { label: "CRI típico barato", value: "< 80" },
                  { label: "Efecto", value: "Retrasa descanso" }
                ],
                summary: "Envía señal de mediodía al cerebro tarde por la noche y empeora la sensación de fatiga visual."
              }
            ]}
            takeaway="Una sola lámpara LED regulable (4.000 K día / 2.700 K tarde) con CRI ≥ 90 cuesta alrededor de 35 € y transforma por completo tu comodidad vespertina."
          />
          <MythVsEvidenceCard
            title="Luz fría intensa hasta la noche vs. transición cálida progresiva"
            myth="Usar bombillas blancas muy frías de 6.500 K hasta las 22:00 en tu estudio para mantenerte despierto."
            consequence="Suprime la señal natural de melatonina, retrasa el inicio del sueño profundo y provoca despertar cansado al día siguiente."
            evidence="Trabajar con luz neutra de ~4.000 K CRI ≥ 90 durante el horario solar y pasar a luz cálida difusa de 2.700–3.000 K al caer la tarde junto con brillo cálido nocturno en el sistema."
            explanation="Respetar el ciclo solar en la iluminación de tu escritorio mejora tanto tu rendimiento de tarde como la calidad de tu descanso nocturno."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Revisa hoy la etiqueta o caja de la bombilla de tu zona de trabajo para comprobar su temperatura Kelvin y si indica CRI ≥ 90.",
              "Coloca una pequeña lámpara cálida (2.700 K) detrás de tu pantalla o apuntando a la pared trasera para encenderla al caer el sol."
            ]}
            solutionText={"Añadir una fuente suave detrás del monitor (bias lighting) es una de las mejoras de descanso visual más agradecidas cuando anochece temprano.\n\nAsegúrate además de activar el modo 'Luz nocturna / Night Shift' automático en tu ordenador a partir de las 20:00."}
            solutionExplanation="Cuidar calidad y dirección de luz evita terminar el día con sensación de arena en los ojos."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-07" accentColor="blue" objective="Elegir iluminación artificial equilibrada cuidando espectro Kelvin, lux y CRI." />

          {/* CAP 08 */}
          <h2 id="acustica-practica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <VolumeX className="w-8 h-8 text-blue-600 shrink-0" /> 8. Acústica práctica en casa: absorción textil, cancelación y ruido neutro
          </h2>
          <p>
            El cerebro humano tolera sorprendentemente bien un sonido ambiental constante y predecible, pero sufre interrupciones inmediatas ante ruidos irregulares y, sobre todo, ante voces comprensibles: conversaciones en la habitación contigua, sirenas, obras o música con letra mientras intentas redactar. Al leer o escribir, la música cantada compite directamente por el mismo procesador lingüístico de tu memoria operativa, reduciendo velocidad y precisión sin que apenas lo percibas.
          </p>
          <p>
            Antes de gastar dinero en paneles decorativos caros conviene distinguir dos fenómenos distintos: <strong>aislar</strong> el sonido que entra desde fuera exige masa y sellado hermético (como burletes de goma sencillos en puertas y ventanas que cierran holgadas), mientras <strong>absorber</strong> el eco interno de una habitación vacía se consigue de maravilla con elementos cotidianos blandos —una alfombra gruesa bajo la silla, cortinas de tela y una estantería llena de libros de distintos tamaños. Sumar unos auriculares cómodos con cancelación activa y ruido marrón o música instrumental suave completa una burbuja de foco en cualquier piso urbano.
          </p>
          <ProtocolCard
            title="4 mejoras acústicas domésticas sin obras ni estudio"
            subtitle="Elimina el eco de habitación hueca y neutraliza ruidos impredecibles en menos de una tarde."
            duration="15–30 min"
            intensity="Económico"
            accentColor="blue"
            steps={[
              { label: "1. Sella rendijas con burletes si entra ruido exterior", detail: "Revisa si pasa aire o ruido de calle por marcos de puerta o ventana; un burlete adhesivo de silicona mejora notablemente el aislamiento.", cue: "Donde pasa aire, pasa sonido." },
              { label: "2. Rompe el eco con textiles y estantería de libros", detail: "Coloca una alfombra bajo la silla, cortinas con pliegues o una librería irregular frente o detrás de tu escritorio.", cue: "Elimina al instante el sonido 'hueco' en tus videollamadas." },
              { label: "3. Usa audio neutro sin letra al leer o redactar", detail: "Si hay obras o voces fuera, pon ruido marrón, lluvia suave o música instrumental repetitiva a volumen moderado.", cue: "Reserva canciones con letra para tareas mecánicas." },
              { label: "4. Auriculares cómodos para bloques profundos", detail: "Si convives con más personas, unos auriculares circumaurales cómodos con cancelación activa actúan además como señal visual de 'en foco'.", cue: "Prioriza comodidad ligera para llevarlos 90 min sin presión." }
            ]}
          />
          <MythVsEvidenceCard
            title="Tres cuadraditos de espuma fina vs. burletes + textiles + cancelación"
            myth="Pegar tres paneles pequeños de espuma barata en la pared esperando insonorizar el tráfico de la calle o a los vecinos."
            consequence="Gastas dinero sin reducir los decibelios exteriores porque la espuma ligera no bloquea el paso del sonido; solo amortigua ligeramente ecos agudos dentro de la sala."
            evidence="Diferenciar aislamiento (sellar ventanas y puertas con burletes) de absorción interna (alfombra, cortinas, libros) y apoyarse en cancelación activa + ruido marrón para bloques profundos."
            explanation="Resolver el mecanismo físico correcto ofrece resultados reales por una fracción del precio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Da una palmada seca en mitad de tu habitación de trabajo y escucha si rebota un eco metálico.",
              "Prueba en tu próximo bloque de lectura o escritura trabajar con silencio limpio o ruido marrón suave en vez de música con letra."
            ]}
            solutionText={"Si al dar la palmada escuchas un 'ring' rápido rebotando entre paredes paralelas desnudas, añadir una alfombra gruesa, cortinas o libros transformará de golpe tanto tu calma mental como la claridad de tu voz en reuniones.\n\nNotarás que redactas más fluido sin letras compitiendo con tus frases."}
            solutionExplanation="Una acústica cuidada reduce el cansancio mental invisible al final del día."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-08" accentColor="blue" objective="Reducir reverberación y ruido impredecible usando textiles y audio neutro." />

          {/* CAP 09 */}
          <h2 id="aire-y-temperatura" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 9. Calidad del aire, ventilación contra CO2 y temperatura confortable
          </h2>
          <p>
            Muchos teletrabajadores sienten un bajón mental repentino después de noventa minutos encerrados en un despacho pequeño y asumen que necesitan otro café. Investigaciones de la Escuela de Salud Pública de Harvard y del Lawrence Berkeley National Laboratory demostraron que cuando el dióxido de carbono (CO₂) exhalado se acumula en habitaciones cerradas y supera las <strong>1.000 a 1.400 ppm</strong>, caen de forma medible la velocidad de toma de decisiones, la estrategia y la concentración. Señales típicas como pesadez frontal, bostezos sin sueño real y dificultad para hilar ideas suelen anunciar simplemente aire viciado.
          </p>
          <p>
            La solución es completamente gratuita: abrir la ventana entre <strong>5 y 7 minutos cada dos horas</strong> (idealmente generando ventilación cruzada con otra puerta o ventana) coincidiendo con tu micro-pausa activa. Mantén además la habitación en un rango térmico ligeramente fresco de <strong>20 a 22 °C</strong> y una humedad confortable entre el 40 y el 60 % para evitar sequedad ocular y garganta irritada. Abrigarte con un jersey cómodo en una sala fresca y ventilada mantiene tu cerebro mucho más despejado que encerrarte con la calefacción a 25 °C.
          </p>
          <InteractiveChecklistCard
            storageKey="espacios-luz-aire-orden"
            title="Auditoría ambiental: luz, aire, acústica y orden visual"
            subtitle="Verifica estos seis puntos para eliminar fatiga ocular, somnolencia y ruido periférico."
            accentColor="blue"
            items={[
              { id: "ventana-lateral", label: "Mesa perpendicular a ventana (90°) o con estor difusor", detail: "Cero reflejos de cristal sobre el monitor y brillo calibrado al nivel de un folio.", tag: "Luz natural" },
              { id: "lampara-cri90", label: "Luz de escritorio CRI ≥ 90 (4.000 K día / 2.700 K tarde)", detail: "Sin LED desnudo directo a ojos y con luz cálida suave detrás del monitor al anochecer.", tag: "Luz artificial" },
              { id: "ventilar-cada-2h", label: "Ventilación de 5–7 minutos cada 2 horas de trabajo", detail: "Renueva oxígeno y evita picos de CO₂ > 1.200 ppm en cuartos pequeños cerrados.", tag: "Aire" },
              { id: "temperatura-fresca", label: "Temperatura de sala en 20–22 °C (nunca calor pesado)", detail: "Usa capa abrigada cómoda en invierno antes que subir calefacción a 25 °C.", tag: "Confort" },
              { id: "textiles-eco", label: "Superficies blandas reduciendo eco (alfombra, cortinas o libros)", detail: "Mejora concentración diurna y nitidez de voz durante llamadas.", tag: "Acústica" },
              { id: "mesa-4-items", label: "Superficie despejada (≤ 4 elementos) y cables elevados bajo mesa", detail: "Solo monitor, periféricos, 1 libreta + boli y 1 vaso de agua a la vista.", tag: "Orden" }
            ]}
          />
          <MythVsEvidenceCard
            title="Calefacción alta en cuarto cerrado vs. ambiente fresco y ventilado"
            myth="Mantener puertas y ventanas selladas con la calefacción a 25 °C en invierno para estar más cómodo mientras trabajas."
            consequence="La combinación de calor elevado y acumulación de CO₂ induce letargo rápido, ojos secos y caída fuerte de rendimiento después de comer."
            evidence="Trabajar con ropa cómoda abrigada en un cuarto ventilado a 20–22 °C abriendo cinco minutos la ventana cada dos horas entre bloques."
            explanation="El cerebro rinde con mucha mayor lucidez en aire oxigenado y ligeramente fresco."
            source="Allen et al., Harvard T.H. Chan School of Public Health / Environmental Health Perspectives (CO₂ & Cognitive Function)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Abre ahora mismo la ventana de tu zona de trabajo durante 5 minutos mientras te levantas a estirar piernas.",
              "Vincula la ventilación de 5 minutos al final de cada bloque de 90–120 minutos durante los próximos tres días."
            ]}
            solutionText={"Unir la ventilación a tu pausa activa de pie refresca el aire del cuarto y tu circulación corporal exactamente al mismo tiempo.\n\nSi trabajas en una habitación muy pequeña con puerta cerrada, dejar una rendija abierta o ventilar cada 90 minutos evita el sopor de las cuatro de la tarde."}
            solutionExplanation="Aire limpio es la mejora cognitiva de coste cero más rápida del teletrabajo."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-09" accentColor="blue" objective="Mantener aire oxigenado y temperatura fresca para sostener claridad cognitiva." />

          {/* CAP 10 */}
          <h2 id="orden-y-cables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 10. Regla de mesa despejada y gestión limpia de cables en 30 minutos
          </h2>
          <p>
            Cada objeto abandonado sobre la superficie de tu escritorio —facturas sin archivar, tazas de ayer, cuatro bolígrafos secos, cargadores enredados— compite en tu visión periférica enviando micro-recordatorios de desorden y asuntos inacabados. Aplicar la <strong>regla de los cuatro elementos en superficie</strong> despeja tu mente nada más sentarte: sobre la mesa únicamente viven el monitor, teclado y ratón, una libreta con un bolígrafo y tu vaso de agua. Todo lo demás descansa en un cajón o bandeja lateral fuera de la vista directa.
          </p>
          <p>
            Para domar la maraña de cables bajo las piernas no necesitas gastar cientos de euros ni hacer agujeros complicados. Con un <strong>kit sencillo de unos 15 €</strong> y media hora un sábado resuelves el problema de forma permanente: atornillas o sujetas con pinzas una bandeja metálica bajo el tablero, fijas allí una regleta de seis tomas para que solo baje un único cable de alimentación hasta el enchufe de la pared, y agrupas el resto usando <strong>bridas de velcro reutilizables</strong> (nunca bridas plásticas fijas que hay que cortar con tijeras cada vez que viajas con el cargador).
          </p>
          <ProtocolCard
            title="Gestión limpia de cables y superficie en 30 minutos"
            subtitle="Convierte el enredo del suelo en un único cable discreto con un kit de ~15 €."
            duration="30 min"
            intensity="Práctico"
            accentColor="blue"
            steps={[
              { label: "1. Vacía el 100 % de la mesa y limpia la superficie", detail: "Retira papeles, tazas, cables y adornos; deja el tablero completamente vacío antes de devolver solo lo esencial.", cue: "Sobre la mesa vuelven máximo 4 grupos de objetos." },
              { label: "2. Fija la regleta dentro de una bandeja bajo el tablero", detail: "Atornilla o engancha la bandeja bajo la parte trasera de la mesa y mete dentro regleta y transformadores pesados.", cue: "El suelo queda despejado para pasar la escoba o aspiradora." },
              { label: "3. Agrupa cables por tramos con bridas de velcro", detail: "Envuelve juntos los cables que siguen la misma ruta usando velcros suaves que puedes abrir en dos segundos.", cue: "Deja un cargador USB-C fijo si sueles llevarte el portátil." },
              { label: "4. Baja un único cable hacia el enchufe de pared", detail: "Guía el cable principal de la regleta por detrás de una pata de la mesa para que desaparezca de tu vista frontal.", cue: "Menos ruido visual = arranque más sereno cada mañana." }
            ]}
          />
          <MythVsEvidenceCard
            title="Bridas plásticas de un solo uso vs. velcro reutilizable"
            myth="Atar todos los cables con bridas de plástico definitivas pensando que así quedará ordenado para siempre."
            consequence="El primer día que necesitas llevarte el cargador de viaje o cambiar un periférico te toca buscar tijeras, cortar diez bridas y nunca vuelves a ordenarlo."
            evidence="Usar tiras de velcro reutilizable y dejar si es posible un segundo cargador fijo conectado bajo el tablero para el portátil."
            explanation="El orden doméstico solo dura años cuando deshacer y rehacer un cambio tarda cinco segundos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Vacía por completo la superficie de tu escritorio hoy y vuelve a colocar encima únicamente monitor, periféricos, una libreta con bolígrafo y tu vaso de agua.",
              "Agrupa hoy en una sola bandeja lateral los papeles y objetos sueltos que estaban dispersos junto al teclado."
            ]}
            solutionText={"Despejar el tablero tarda menos de cinco minutos y reduce inmediatamente la resistencia mental al sentarte a empezar el primer bloque.\n\nSi añades una bandeja bajo mesa este fin de semana, liberarás también el espacio de tus pies y facilitarás la limpieza."}
            solutionExplanation="Ver tu mesa despejada actúa como una pista libre para empezar a trabajar sin distracciones."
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
            No todo el mundo dispone de un despacho independiente con puerta que cerrar a las seis de la tarde. Millones de personas trabajan desde una esquina del salón, la mesa del comedor o un rincón del dormitorio. En viviendas pequeñas, el mayor riesgo no es la falta de metros cuadrados sino la contaminación psicológica: ver el portátil abierto desde el sofá durante la cena o mirar la cama mientras contestas correos difumina la frontera entre producir y descansar.
          </p>
          <p>
            La solución consiste en crear un <strong>anclaje espacial removible</strong> mediante tres recursos muy simples: primero, si el escritorio está en el dormitorio, colócalo dando la espalda a la cama para no verla al trabajar ni ver el trabajo al dormir; segundo, prepara una caja o cesta elegante llamada "oficina portátil" donde guardas portátil, elevador plegable, teclado y ratón en sesenta segundos exactos al terminar tu turno; tercero, utiliza una lámpara de escritorio o tapete que solo se enciende o despliega durante el horario laboral.
          </p>
          <ProtocolCard
            title="Separar trabajo y descanso en pisos pequeños (60 segundos)"
            subtitle="Tres fronteras visuales que devuelven paz a tu salón o dormitorio sin tirar tabiques."
            duration="1 min al cierre"
            intensity="Muy fácil"
            accentColor="blue"
            steps={[
              { label: "1. Prohibición total de trabajar desde la cama", detail: "Incluso en un estudio pequeño, usa una mesita plegable modesta con silla antes que sentarte entre almohadas con el portátil en las piernas.", cue: "La cama queda asociada al 100 % con dormir." },
              { label: "2. Cesta 'Oficina portátil' al cerrar turno", detail: "Si usas la mesa del comedor, guarda portátil, soporte, teclado y ratón en una cesta fija en 60 segundos al acabar tu jornada.", cue: "Cuando la mesa queda libre, tu cerebro entiende que cerró la oficina." },
              { label: "3. Señal luminosa de inicio y fin de jornada", detail: "Enciende tu lámpara de escritorio exclusivamente en horario laboral; apagarla al cerrar marca físicamente el cambio de rol.", cue: "Si el escritorio está en el dormitorio, oriéntalo dando la espalda a la cama." }
            ]}
          />
          <MythVsEvidenceCard
            title="Trabajar desde la cama o el sofá vs. rincón diferenciado"
            myth="Responder correos o avanzar informes durante horas tumbado en la cama o hundido en el sofá para ahorrar espacio."
            consequence="Destruye la alineación lumbar y cervical, y además condiciona a tu cerebro a asociar el dormitorio con alertas laborales, empeorando el insomnio."
            evidence="Reservar la cama exclusivamente para el descanso y usar un rincón concreto o equipo plegable que desaparece dentro de una cesta en 60 segundos al acabar el turno."
            explanation="Proteger físicamente tu zona de descanso mejora tanto tu concentración diurna como tu sueño nocturno."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Si trabajas en una mesa compartida o en el dormitorio, designa hoy una cesta, estante o cajón fijo para guardar todo tu equipo laboral al terminar.",
              "Cronometra hoy cuánto tardas en despejar la mesa por completo al cerrar tu jornada."
            ]}
            solutionText={"Comprobarás que guardar portátil, elevador plegable, teclado y ratón dentro de una cesta preparada lleva menos de un minuto.\n\nVer el salón completamente despejado a las 20:00 actúa como un cierre mental inmediato de la oficina."}
            solutionExplanation="Ojos que no ven trabajo por la noche descansan muchísimo mejor."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-11" accentColor="blue" objective="Crear fronteras visuales claras entre trabajo y descanso en viviendas pequeñas." />

          {/* CAP 12 */}
          <h2 id="setup-videollamadas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Monitor className="w-8 h-8 text-blue-600 shrink-0" /> 12. Audio, cámara y fondo profesional para videollamadas claras
          </h2>
          <p>
            En reuniones a distancia, tus interlocutores perdonan sin problema una cámara HD normal, pero desconectan rápidamente si escuchan eco metálico de baño, golpes de teclado junto al micrófono o ruido de ventilador. La jerarquía técnica real para proyectar claridad y cercanía sin montar un estudio es exactamente esta: <strong>1. Audio limpio cercano → 2. Luz frontal suave → 3. Lente al nivel de los ojos → 4. Fondo ordenado y neutro</strong>.
          </p>
          <p>
            Tres ajustes gratuitos o muy económicos resuelven el 90 % de los fallos típicos: elevar el portátil para que la cámara mire recto a tus ojos (en lugar de enfocar hacia el techo y la papada), colocar una fuente de luz difusa delante de tu rostro (por ejemplo rebotando tu flexo contra la pared blanca detrás del monitor, evitando siempre tener una ventana brillante a tu espalda que te deje en silueta negra) y utilizar auriculares con micrófono cercano o un micrófono USB sencillo situado a unos veinte centímetros de la boca.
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
          <ScenarioCompareCard
            title="Invertir 250 € en cámara 4K vs. priorizar audio + luz + altura"
            subtitle="Qué hace realmente que una videollamada se sienta nítida, cercana y profesional."
            accentColor="blue"
            scenarios={[
              {
                label: "Prioridad equivocada",
                badge: "Fatiga auditiva",
                tone: "rose",
                metrics: [
                  { label: "Cámara", value: "4K cara (250 €)" },
                  { label: "Audio", value: "Micro lejano del portátil" },
                  { label: "Luz", value: "Ventana trasera contraluz" }
                ],
                summary: "Tu voz suena lejana y con eco mientras tu cara aparece en sombra; la audiencia se cansa de escucharte."
              },
              {
                label: "Orden profesional real",
                badge: "Claridad total",
                tone: "emerald",
                metrics: [
                  { label: "1. Audio", value: "Auriculares o micro a 20 cm" },
                  { label: "2. Luz frontal", value: "Flexo rebotado en pared" },
                  { label: "3. Encuadre", value: "Lente a nivel de ojos" }
                ],
                summary: "Incluso con la cámara integrada del portátil proyectas presencia serena, voz limpia y confianza inmediata."
              }
            ]}
            takeaway="Un audio nítido sin eco y una luz frontal suave hacen que cualquier webcam estándar parezca equipo de estudio."
          />
          <MythVsEvidenceCard
            title="Webcam cara con mal audio vs. micrófono cercano y luz rebotada"
            myth="Comprar una webcam 4K costosa manteniendo el micrófono integrado del portátil captando tecleos y reverberación."
            consequence="La fatiga auditiva provoca que clientes y compañeros pierdan atención mucho antes que con un vídeo HD corriente."
            evidence="Invertir primero en auriculares con micrófono limpio o un micrófono dinámico sencillo cerca de la boca, y rebotar una lámpara neutra contra la pared frontal."
            explanation="El oído humano es mucho más exigente que la vista en reuniones remotas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Graba hoy una prueba de 15 segundos en tu aplicación de videollamadas hablando normal y revisa ángulo de cámara, luz en tu rostro y limpieza del sonido.",
              "Ajusta la lámpara frontal o tu posición respecto a la ventana si notas sombras duras o contraluz."
            ]}
            solutionText={"Una prueba de quince segundos antes de una entrevista o presentación importante te ahorra descubrir en directo que la luz de la tarde te dejaba a oscuras o que entraba eco del cuarto.\n\nDeja marcada la posición exacta del elevador y la lámpara para repetirla sin pensar."}
            solutionExplanation="Un minuto de comprobación proyecta calma durante toda la reunión."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-12" accentColor="blue" objective="Proyectar claridad visual y sonora en reuniones remotas con ajustes simples." />

          {/* CAP 13 */}
          <h2 id="ergonomia-economica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 13. Ergonomía inteligente con bajo presupuesto antes de comprar lujo
          </h2>
          <p>
            Existe el mito caro de que necesitas gastar dos mil euros en mobiliario de diseño para trabajar sano desde casa. La realidad biomecánica es muy distinta: con ajustes gratuitos bien aplicados más una inversión escalonada por debajo de <strong>120 €</strong> —centrada en elevar el portátil, añadir teclado y ratón externos, mejorar la luz a CRI ≥ 90 y añadir apoyo lumbar o reposapiés— consigues aproximadamente el 85 % del beneficio ergonómico total antes siquiera de pensar en compras de gama alta.
          </p>
          <p>
            Cuando decidas dar el salto al siguiente escalón (como un monitor externo IPS de 24 a 27 pulgadas o una silla de oficina duradera), huye de la estética llamativa sin soporte real: muchas sillas "gaming" rígidas de polipiel atrapan calor, carecen de ajuste real de profundidad y tienen orejas laterales diseñadas para coches de carreras que empujan tus hombros hacia adelante. Una silla de oficina sobria de malla transpirable con regulación de altura, respaldo basculante y soporte lumbar —y probada diez minutos en persona si es posible— ofrece diez veces más salud.
          </p>
          <EditorialTemplateCard
            title="Inventario escalonado de escritorio por presupuesto"
            category="Guía de inversión inteligente"
            accentColor="blue"
            template={"NIVEL 0 — GRATIS (HACER HOY ANTES DE COMPRAR NADA)\n• Orientar mesa perpendicular a ventana + calibrar brillo de pantalla\n• Ventilar 5 min cada 2 h + despejar tablero dejando ≤ 4 elementos\n• Plegar patitas del teclado + aplicar micro-pausas activas 45-3\n• Probar altura de pantalla/pies con libros firmes para saber medidas reales\n\nNIVEL 1 — BAJO COSTE, MÁXIMO RETORNO (≤ 120 € TOTAL)\n• Soporte elevador plegable de aluminio para portátil (~18 €)\n• Kit teclado plano (ideal compacto) + ratón externo cómodo (~32 €)\n• Lámpara LED de escritorio o barra asimétrica CRI ≥ 90 regulable (~35 €)\n• Cojín lumbar o reposapiés + bandeja bajo mesa con velcros (~30 €)\n\nNIVEL 2 — CONSOLIDADO (SOLO SI TELETRABAJAS A DIARIO)\n• Monitor externo IPS mate 24–27 pulgadas con brazo articulado\n• Silla ergonómica de oficina en malla transpirable (probada antes de comprar)\n• Micrófono cercano o auriculares cómodos con cancelación activa"}
            usageTip="No compres nada del Nivel 2 hasta haber aplicado el Nivel 0 y validado tus necesidades reales con el Nivel 1."
          />
          <MythVsEvidenceCard
            title="Silla 'gaming' de polipiel rígida vs. silla de oficina transpirable"
            myth="Comprar por internet una silla deportiva tipo coche de carreras porque parece profesional en vídeos y fotografías."
            consequence="La polipiel acumula calor, los bordes laterales redondean tus hombros hacia adelante y suele faltar soporte lumbar ajustable real."
            evidence="Priorizar una silla de oficina de malla transpirable con ajuste independiente de altura, tensión de respaldo, soporte lumbar y reposabrazos regulables."
            explanation="Los asientos de competición están hechos para sujetarte en curvas a 150 km/h, no para escribir ocho horas en un escritorio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Ejecuta hoy los cuatro puntos gratuitos del Nivel 0 antes de añadir ningún producto a tu carrito de compra.",
              "Identifica cuál es la única pieza del Nivel 1 que hoy te daría el mayor alivio físico inmediato."
            ]}
            solutionText={"En la mayoría de hogares donde se teletrabaja con portátil, la compra con mayor retorno inmediato es el conjunto de elevador + teclado y ratón externos (~50 €), seguido de una buena lámpara regulable CRI ≥ 90 (~35 €).\n\nInvertir por orden de alivio físico evita llenar el cuarto de trastos caros."}
            solutionExplanation="La ergonomía eficaz nace de las medidas correctas, no del precio del catálogo."
          />
          <ChapterCompleteButton guideSlug="espacios-trabajo-productivos" chapterId="esp-13" accentColor="blue" objective="Asignar presupuesto ergonómico por orden real de impacto en salud." />

          {/* CAP 14 */}
          <h2 id="reset-escritorio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 14. Ritual diario de reset del escritorio en 2 minutos al cerrar la tarde
          </h2>
          <p>
            El orden físico de un escritorio fracasa cuando depende de grandes limpiezas generales cada dos meses: en cinco días vuelve la montaña de papeles, tazas y cables sueltos. En cambio, se mantiene impecable todo el año cuando integras un <strong>reset diario de exactamente 120 segundos</strong> justo antes de apagar el ordenador cada tarde. Es un gesto pequeño que actúa como puente físico entre tu jornada laboral y tu tiempo personal.
          </p>
          <p>
            Dejar la mesa despejada al cerrar le hace un regalo enorme a tu versión de mañana por la mañana. En lugar de sentarte a las 09:00 frente al rastro del cansancio de ayer —gastando tus mejores minutos de energía fresca en recoger tazas, buscar un bolígrafo y apartar papeles— encuentras el tablero limpio, la libreta cerrada lista para el primer bloque y cero fricción para entrar en foco en treinta segundos.
          </p>
          <RoutineTimerCard
            title="Ritual de reset del escritorio (2 minutos)"
            subtitle="Recorre estos cuatro gestos cada tarde al cerrar el equipo para regalarle una mañana limpia a tu yo de mañana."
            accentColor="blue"
            items={[
              { name: "Retirar tazas, vasos y envases a la cocina", durationSeconds: 30, cue: "No dejes ningún recipiente usado pasando la noche sobre el tablero." },
              { name: "Archivar o reciclar papeles sueltos del día", durationSeconds: 30, cue: "Vuelca notas rápidas a tu lista única y guarda documentos en su bandeja o carpeta." },
              { name: "Dejar listo el punto de arranque de mañana", durationSeconds: 30, cue: "Alinea teclado, deja libreta cerrada con bolígrafo y guarda cargadores sueltos." },
              { name: "Pasar paño rápido y apagar luz de trabajo", durationSeconds: 30, cue: "Cierra pantalla o guarda equipo en su cesta si trabajas en mesa compartida." }
            ]}
          />
          <MythVsEvidenceCard
            title="Dejar el desorden 'para mañana temprano' vs. cierre limpio en 120 segundos"
            myth="Levantarte corriendo al acabar la tarde dejando tazas, papeles y cables amontonados pensando que mañana temprano lo ordenas con ganas."
            consequence="Arrancas cada mañana mirando caos acumulado y desperdicias tu mejor pico de claridad mental ordenando restos del día anterior."
            evidence="Invertir exactamente 2 minutos al cierre de cada jornada para retirar recipientes, archivar papeles y dejar despejado el puesto."
            explanation="Un entorno listo para empezar reduce drásticamente la procrastinación en la primera hora del día."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Ejecuta hoy el temporizador del reset de 2 minutos justo al finalizar tu jornada.",
              "Observa mañana al sentarte qué diferencia sientes al encontrar el escritorio completamente listo."
            ]}
            solutionText={"Tras una sola semana repitiendo los 120 segundos de cierre, el gesto se vuelve automático y evita tener que volver a hacer grandes limpiezas agotadoras los fines de semana.\n\nCerrar limpio construye mañanas limpias."}
            solutionExplanation="Dos minutos hoy protegen la energía de arranque de mañana."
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
            No hace falta remodelar tu vivienda entera ni esperar seis meses a mudarte para disfrutar un espacio saludable. Cerca del 80 % de la comodidad real procede de geometría, luz, aire y hábitos diarios, no del precio de una mesa nueva. Reservar exactamente <strong>dos horas una mañana de sábado</strong> siguiendo una hoja de ruta ordenada en cuatro bloques te permite transformar por completo las próximas dos mil horas que pasarás trabajando o estudiando.
          </p>
          <p>
            El plan se ejecuta de lo más importante a lo más fino: los primeros treinta minutos corrigen postura (silla a codos, apoyo firme para pies, pantalla elevada al nivel visual y teclado plano); los siguientes treinta reorientan luz natural, temperatura de lámpara y ventilación; cuarenta minutos despejan la superficie y elevan los cables bajo el tablero con velcros; y los últimos veinte verifican tu prueba de 15 segundos de audio y vídeo junto con tu sistema de pausas 45-3. Haz una fotografía del antes y del después para notar el salto visual.
          </p>
          <ProtocolCard
            title="Plan de transformación en 1 mañana de sábado (120 minutos)"
            subtitle="Cuatro bloques consecutivos con orden de máximo impacto físico y visual."
            duration="2 horas"
            intensity="Integral"
            accentColor="blue"
            steps={[
              { label: "Bloque 1 (30 min) — Postura y geometría corporal", detail: "Ajusta altura de silla a codos, coloca reposapiés si hace falta, sube pantalla al nivel visual (50–70 cm) y pliega las patitas del teclado.", cue: "Haz la foto lateral de comprobación al terminar." },
              { label: "Bloque 2 (30 min) — Luz natural, lámpara y aire", detail: "Gira la mesa a 90° respecto a la ventana si es viable, calibra brillo del monitor, revisa luz CRI ≥ 90 / cálida vespertina y despeja acceso para ventilar.", cue: "Comprueba reflejos con pantalla apagada." },
              { label: "Bloque 3 (40 min) — Mesa despejada y gestión de cables", detail: "Vacía el tablero dejando solo 4 elementos, monta bandeja bajo mesa con regleta fija y bridas de velcro, y prepara cesta de cierre si es espacio compartido.", cue: "Deja el suelo completamente libre de cables sueltos." },
              { label: "Bloque 4 (20 min) — Audio/vídeo y rutina de pausas", detail: "Graba una prueba de 15 s de videollamada ajustando micro y luz frontal, coloca un vaso mediano y programa recordatorio suave de pausas 45-3.", cue: "Saca foto del resultado final para mantener ese estándar." }
            ]}
          />
          <MythVsEvidenceCard
            title="Esperar al 'despacho ideal futuro' vs. mejorar hoy lo que tienes"
            myth="Posponer cualquier ajuste ergonómico seis meses pensando que sin comprar escritorio nuevo no merece la pena tocar nada."
            consequence="Acumulas medio año adicional de tensión cervical, fatiga ocular y cansancio innecesario que se habrían evitado en una sola mañana."
            evidence="Ejecutar este mismo fin de semana la auditoría de 120 minutos con ajustes gratuitos y compras mínimas de alto retorno."
            explanation="La mayor parte del confort viene de cómo colocas y usas tu espacio actual, no de estrenar mobiliario caro."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Bloquea dos horas este fin de semana en tu calendario para ejecutar los cuatro bloques de la auditoría integral.",
              "Toma una foto del antes y otra del después al despejar cables, elevar la pantalla y ordenar la superficie."
            ]}
            solutionText={"Ver el cambio en una comparativa de antes y después refuerza el compromiso de mantener el reset diario de dos minutos.\n\nTrabajar cada mañana en un lugar cómodo, luminoso y despejado eleva de forma inmediata tu serenidad y calidad profesional."}
            solutionExplanation="Cuidar tu espacio físico es cuidar el cuerpo y la mente con los que trabajas cada día."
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
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 6 Guías y Fichas Copiables de Diseño de Escritorio
          </h2>
          <p className="text-slate-600 mb-8">
            Seis hojas de referencia listas para copiar o imprimir: alturas orientativas según estatura, presupuesto ergonómico por debajo de 120 €, auditoría ambiental, ficha de videollamadas, plan de pausas 20-20-20 y puntuación integral sobre 100.
          </p>

          <EditorialTemplateCard
            title="1. Tabla orientativa de alturas ergonómicas según estatura"
            category="Nivel: Principiante"
            accentColor="blue"
            template={"MEDIDAS ORIENTATIVAS DESDE EL SUELO (FÓRMULAS PRÁCTICAS)\n• Altura asiento silla ≈ Estatura (cm) × 0,25\n• Altura ideal tablero sentado ≈ Estatura (cm) × 0,41\n• Borde superior del monitor ≈ Asiento + (Estatura × 0,44)\n\nREFERENCIAS RÁPIDAS:\n• Estatura 160 cm → Silla: ~40 cm | Mesa ideal: ~66 cm* | Borde monitor: ~110 cm\n• Estatura 170 cm → Silla: ~43 cm | Mesa ideal: ~70 cm* | Borde monitor: ~117 cm\n• Estatura 175 cm → Silla: ~44 cm | Mesa ideal: ~72 cm  | Borde monitor: ~121 cm\n• Estatura 185 cm → Silla: ~46 cm | Mesa ideal: ~76 cm  | Borde monitor: ~128 cm\n\n*Nota: Si tu mesa fija mide 74 cm, sube la silla a altura de codos y compensa con reposapiés firme."}
            usageTip="Usa estas cifras como punto de partida rápido y ajusta siempre 1–2 cm arriba o abajo según tus sensaciones reales de hombros y rodillas."
          />

          <EditorialTemplateCard
            title="2. Lista de compra de Ergonomía Económica (≤ 120 €)"
            category="Nivel: Principiante"
            accentColor="blue"
            template={"PRESUPUESTO DE MÁXIMO RETORNO FÍSICO (< 120 € TOTAL)\n\n1. Soporte elevador plegable de aluminio para portátil: ~18 €\n2. Kit teclado plano cómodo (preferible compacto sin pad) + ratón externo: ~32 €\n3. Lámpara de escritorio o barra asimétrica CRI ≥ 90 (4.000 K / 2.700 K): ~35 €\n4. Bandeja bajo mesa + bridas de velcro reutilizables + reposapiés/cojín lumbar: ~30 €\n\nTOTAL ESTIMADO: ~115 €\nORDEN DE COMPRA SI PARTES CON 50 €: Empieza siempre por los puntos 1 y 2 (cuello y muñecas)."}
            usageTip="Aplica primero los ajustes gratuitos de luz lateral, ventilación y orden antes de realizar cualquier compra."
          />

          <EditorialTemplateCard
            title="3. Hoja de auditoría de iluminación, pantalla y aire del puesto"
            category="Nivel: Intermedio"
            accentColor="blue"
            template={"AUDITORÍA AMBIENTAL DE TU ZONA DE TRABAJO\n\n[ ] Reflejos en pantalla apagada: Si ves ventana/bombilla → Girar mesa 90° o poner estor translúcido.\n[ ] Brillo de pantalla: ¿Se asemeja a un folio blanco sobre la mesa? → Ajustar brillo de sistema.\n[ ] Luz de tarde/noche: Si usas LED muy frío (> 5.000 K) de noche → Cambiar a 2.700–3.000 K + luz trasera.\n[ ] Calidad cromática: ¿Bombilla con CRI ≥ 90 sin parpadeo? → Verificar especificación.\n[ ] Renovación de aire (CO₂): ¿Abres ventana 5–7 min cada 2 horas? → Vincular a pausas.\n[ ] Confort térmico: ¿Entre 20 y 22 °C y humedad 40–60 %? → Evitar cuarto cerrado a 25 °C."}
            usageTip="Revisa esta hoja en cada cambio de estación: la posición del sol de verano e invierno altera por completo los reflejos sobre el monitor."
          />

          <EditorialTemplateCard
            title="4. Ficha de Setup Limpio para Videollamadas Claras"
            category="Nivel: Intermedio"
            accentColor="blue"
            template={"CHECKLIST PREVIO A VIDEOLLAMADAS IMPORTANTES (60 SEGUNDOS)\n\n• 1. AUDIO (Prioridad #1): Auriculares cómodos con micro cercano o micro USB a ~20 cm (evitar micro del portátil sobre mesa vacía).\n• 2. LUZ FRONTAL (Prioridad #2): Ventana lateral suave o lámpara rebotada contra la pared blanca detrás de la cámara; nunca ventana brillante a tu espalda.\n• 3. ÁNGULO DE CÁMARA (Prioridad #3): Lente exactamente a la altura de tus ojos mirando al frente.\n• 4. ACÚSTICA Y FONDO (Prioridad #4): Alfombra/cortinas reduciendo eco, fondo neutro recogido y prueba rápida de 15 s antes de entrar."}
            usageTip="Guarda esta ficha junto a tu enlace de reuniones importantes para no improvisar luz ni micrófono en directo."
          />

          <EditorialTemplateCard
            title="5. Planificador de alternancia postural y pausas visuales 20-20-20"
            category="Nivel: Intermedio"
            accentColor="blue"
            template={"RITMO DIARIO DE POSTURA DINÁMICA\n\n• CADA 20 MINUTOS (Regla 20-20-20): Mirar 20 segundos por la ventana a ≥ 6 metros parpadeando lento.\n• CADA 45–60 MINUTOS (Pausa 45-3): Levantarse 3 minutos, rellenar vaso mediano de agua, estirar pecho en marco de puerta y relajar hombros.\n• CADA 2 HORAS: Abrir ventana 5–7 minutos para bajar CO₂ interior.\n• SI TIENES MESA ELEVABLE: Alternar ~40 min sentado apoyado / ~20 min de pie en llamadas o tareas ligeras (evitar > 1 h inmóvil de pie).\n• TODAS LAS LLAMADAS BREVES DE VOZ: Hacerlas de pie o caminando suavemente."}
            usageTip="No necesitas alarmas ruidosas: usa el final de cada bloque de trabajo y el vaso mediano de agua como recordatorios naturales."
          />

          <EditorialTemplateCard
            title="6. Tarjeta de puntuación integral de tu estación de trabajo (sobre 100)"
            category="Nivel: Intermedio-Avanzado"
            accentColor="blue"
            template={"PUNTUACIÓN DE TU ESCRITORIO ACTUAL (SUMA TUS PUNTOS)\n\n[ ] +25 pts — Monitor centrado con borde superior a nivel de ojos (50–70 cm) y portátil elevado con periféricos externos\n[ ] +20 pts — Silla a altura de codos con hombros sueltos, apoyo lumbar y pies firmes planos\n[ ] +15 pts — Teclado plano (patitas plegadas), muñecas neutras y ratón cercano al cuerpo\n[ ] +25 pts — Luz lateral sin reflejos + CRI ≥ 90 regulable + ventilación cada 2 h\n[ ] +15 pts — Superficie despejada (≤ 4 elementos), cables recogidos y reset diario de 2 min\n\nRESULTADO:\n• 80–100 pts → Estación lista para concentración sostenible sin desgaste físico.\n• 50–75 pts → Corrige hoy el bloque de mayor puntuación que te falte.\n• < 50 pts → Ejecuta la auditoría de 2 horas del Capítulo 15 este fin de semana."}
            usageTip="Vuelve a puntuarte dentro de quince días para verificar el progreso real de tu espacio."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> Glosario de Ergonomía y Espacios de Trabajo (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="blue" />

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
