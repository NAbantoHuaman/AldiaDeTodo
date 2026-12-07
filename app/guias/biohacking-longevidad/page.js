import Link from 'next/link';
import Image from 'next/image';
import {
  Activity, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Heart, Dumbbell, Moon, Microscope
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
  title: "Biohacking y Longevidad con Evidencia: Hábitos Clave y Salud Funcional (2026)",
  description: "Guía científica en 15 capítulos sobre salud funcional y longevidad: healthspan frente a lifespan, pirámide real de evidencia, VO2 Max y Zona 2, fuerza y masa muscular, sueño circadiano, biomarcadores médicos, suplementación crítica y 6 planes prácticos.",
  openGraph: {
    title: "Biohacking y Longevidad con Evidencia: Hábitos Clave y Salud Funcional (2026)",
    description: "Distingue los pilares clínicos sólidos para envejecer con autonomía física y mental frente a modas experimentales caras sin respaldo en humanos.",
    url: "https://aldiadetodo.com/guias/biohacking-longevidad",
    type: "article",
    images: [{ url: '/images/guias/biohacking.png' }]
  },
  alternates: { canonical: '/guias/biohacking-longevidad' },
};

const chapters = [
  { id: "01", label: "Healthspan frente a Lifespan: añadir vida funcional a los años", href: "#healthspan-vs-lifespan" },
  { id: "02", label: "La pirámide real de evidencia en longevidad: fundamentos antes de modas", href: "#piramide-evidencia" },
  { id: "03", label: "Biología del envejecimiento: inflamación crónica, mitocondrias e insulina", href: "#biologia-envejecimiento" },
  { id: "04", label: "Capacidad cardiorrespiratoria (VO2 Max y Zona 2) como predictor clínico", href: "#vo2max-zona-2" },
  { id: "05", label: "Masa muscular, fuerza de agarre y densidad ósea para autonomía futura", href: "#fuerza-y-masa-muscular" },
  { id: "06", label: "Arquitectura circadiana, luz matinal y sueño profundo reparador", href: "#sueno-y-ritmos" },
  { id: "07", label: "Nutrición para salud metabólica, proteína adecuada y fibra protectora", href: "#nutricion-metabolica" },
  { id: "08", label: "Hormesis moderada y segura: calor (sauna), frío controlado y límites", href: "#hormesis-segura" },
  { id: "09", label: "Prevención médica y biomarcadores básicos que sí aportan valor real", href: "#biomarcadores-clinicos" },
  { id: "10", label: "Salud cerebral, reserva cognitiva y audición/visión en el envejecimiento", href: "#reserva-cognitiva" },
  { id: "11", label: "Suplementación bajo lupa crítica: qué tiene respaldo y qué es marketing", href: "#suplementacion-critica" },
  { id: "12", label: "Terapias experimentales, péptidos y relojes biológicos: riesgos y límites", href: "#terapias-experimentales" },
  { id: "13", label: "Reducción de tóxicos cotidianos: alcohol, tabaco, sedentarismo y aire interior", href: "#toxicos-cotidianos" },
  { id: "14", label: "Vínculos sociales, propósito y manejo del estrés en la salud a largo plazo", href: "#estres-y-comunidad" },
  { id: "15", label: "Plan anual sostenible de longevidad basado en cinco pilares comprobados", href: "#plan-anual-longevidad" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Pilares Biológicos y Físicos",
    subtitle: "Healthspan, pirámide de evidencia, mitocondrias, VO2 Max y músculo",
    chapters: [
      { id: "bio-01", num: "01", label: "Healthspan vs Lifespan", href: "#healthspan-vs-lifespan" },
      { id: "bio-02", num: "02", label: "Pirámide de evidencia", href: "#piramide-evidencia" },
      { id: "bio-03", num: "03", label: "Biología básica", href: "#biologia-envejecimiento" },
      { id: "bio-04", num: "04", label: "VO2 Max y Zona 2", href: "#vo2max-zona-2" },
      { id: "bio-05", num: "05", label: "Fuerza y hueso", href: "#fuerza-y-masa-muscular" },
    ],
  },
  {
    levelNumber: 2,
    title: "Sueño, Metabolismo y Prevención",
    subtitle: "Ritmos circadianos, nutrición metabólica, hormesis segura y analíticas",
    chapters: [
      { id: "bio-06", num: "06", label: "Sueño y ritmos", href: "#sueno-y-ritmos" },
      { id: "bio-07", num: "07", label: "Nutrición metabólica", href: "#nutricion-metabolica" },
      { id: "bio-08", num: "08", label: "Hormesis segura", href: "#hormesis-segura" },
      { id: "bio-09", num: "09", label: "Biomarcadores útiles", href: "#biomarcadores-clinicos" },
      { id: "bio-10", num: "10", label: "Reserva cognitiva", href: "#reserva-cognitiva" },
    ],
  },
  {
    levelNumber: 3,
    title: "Criterio Crítico y Entorno",
    subtitle: "Suplementos, límites de terapias experimentales, tóxicos y vínculos",
    chapters: [
      { id: "bio-11", num: "11", label: "Suplementos con filtro", href: "#suplementacion-critica" },
      { id: "bio-12", num: "12", label: "Riesgos experimentales", href: "#terapias-experimentales" },
      { id: "bio-13", num: "13", label: "Reducir tóxicos reales", href: "#toxicos-cotidianos" },
      { id: "bio-14", num: "14", label: "Estrés y comunidad", href: "#estres-y-comunidad" },
    ],
  },
  {
    levelNumber: 4,
    title: "Plan Anual Realista",
    subtitle: "Hoja de ruta sostenible sin obsesiones ni gastos absurdos",
    chapters: [
      { id: "bio-15", num: "15", label: "Plan anual 5 pilares", href: "#plan-anual-longevidad" },
    ],
  },
];

const glossaryTerms = [
  { term: "Healthspan (Longevidad Funcional)", definition: "Número de años vividos con autonomía física, claridad cognitiva y ausencia de enfermedades incapacitantes crónicas.", example: "Subir escaleras y cargar bolsas con 80 años" },
  { term: "Lifespan (Esperanza de Vida)", definition: "Duración cronológica total de vida en años, independientemente de la calidad funcional de la última década.", example: "El objetivo es acercar Healthspan a Lifespan" },
  { term: "VO2 Max", definition: "Consumo máximo de oxígeno que el organismo puede captar, transportar y utilizar durante ejercicio intenso; fuerte predictor clínico de supervivencia.", example: "Mejora con Zona 2 + intervalos seguros" },
  { term: "Entrenamiento en Zona 2", definition: "Ejercicio aeróbico continuo de intensidad moderada donde aún puedes hablar en frases cortas (~65–75 % FC máx.), clave para eficiencia mitocondrial.", example: "150–180 min/semana caminando rápido o en bici" },
  { term: "Sarcopenia", definition: "Pérdida progresiva de masa, fuerza y potencia muscular asociada al envejecimiento e inactividad, prevenible con entrenamiento de fuerza.", example: "Entrenamiento resistencia 2–3 días/semana" },
  { term: "Osteopenia / Densidad Ósea", definition: "Disminución mineral de los huesos que eleva riesgo de fractura; el estímulo mecánico de fuerza y salto suave preserva hueso.", example: "Sentadillas, peso muerto adaptado, impacto ligero" },
  { term: "Inflammaging", definition: "Inflamación crónica sistémica de bajo grado que aumenta con la edad, adiposidad visceral, sedentarismo y sueño deficiente.", example: "Mitigable con ejercicio, fibra y descanso" },
  { term: "Resistencia a la Insulina", definition: "Menor respuesta celular a la señal de insulina que obliga al páncreas a producir más para mantener glucemia estable; precursor metabólico clave.", example: "Medible con glucosa ayunas, HbA1c e insulina" },
  { term: "ApoB (Apolipoproteína B)", definition: "Marcador sanguíneo que contabiliza el número total de partículas lipoproteicas potencialmente aterogénicas en circulación.", example: "Complemento útil junto al perfil lipídico clásico" },
  { term: "HbA1c (Hemoglobina Glicosilada)", definition: "Indicador clínico que refleja el promedio aproximado de glucosa en sangre durante los últimos 2–3 meses.", example: "Chequeo preventivo metabólico estándar" },
  { term: "Hormesis", definition: "Respuesta adaptativa beneficiosa ante un estímulo estresante breve, moderado y controlado seguido de recuperación completa.", example: "Ejercicio físico o sauna moderada si eres apto" },
  { term: "Reserva Cognitiva", definition: "Capacidad del cerebro para compensar desgaste mediante redes neuronales fortalecidas por aprendizaje continuo, sueño, ejercicio y vida social.", example: "Aprender idiomas, música o habilidades nuevas" },
  { term: "Relojes Epigenéticos", definition: "Pruebas basadas en patrones de metilación del ADN que estiman 'edad biológica'; presentan variabilidad entre laboratorios y no sustituyen clínica médica.", example: "No tomar decisiones médicas solo por un test" },
  { term: "Senescencia Celular", definition: "Estado en que una célula dañada deja de dividirse; en exceso acumulado secreta señales inflamatorias en tejidos envejecidos.", example: "Área de investigación aún temprana en humanos" },
  { term: "Creatina Monohidrato", definition: "Uno de los suplementos más estudiados con evidencia sólida en adultos sanos para rendimiento de fuerza, masa magra y posible apoyo cognitivo bajo fatiga.", example: "3–5 g/día previa validación médica individual" },
  { term: "Péptidos Experimentales", definition: "Compuestos de investigación frecuentemente vendidos sin aprobación clínica para uso humano ni control de pureza; conllevan riesgos reales.", example: "Evitar autoadministración fuera de ensayo médico" },
  { term: "Autofagia", definition: "Proceso celular natural de reciclaje de proteínas y orgánulos dañados estimulado por ejercicio físico, sueño reparador y pausas digestivas.", example: "El ejercicio regular es un gran inductor seguro" },
  { term: "Adherencia", definition: "Capacidad real de sostener un hábito saludable durante años sin abandonarlo por complejidad, coste excesivo o estrés mental.", example: "Rutina simple de 30 min vence a protocolos extremos" },
];

const faqs = [
  {
    q: "¿Qué es lo que realmente marca el 80–90 % de diferencia en longevidad saludable?",
    a: "Ninguna pastilla cara ni gadget de moda supera los pilares clínicos consolidados: no fumar, limitar alcohol, hacer 150+ min de aeróbico y 2–3 días de fuerza semanal, dormir 7–8 horas regulares, alimentación basada en comida real rica en fibra/proteína, cuidar presión/lípidos/glucosa en revisiones médicas y mantener vínculos sociales cercanos."
  },
  {
    q: "¿Vale la pena comprar un test caro de 'edad biológica epigenética' cada seis meses?",
    a: "Para la mayoría de personas no aporta más información accionable que una analítica médica estándar anual (perfil lipídico/ApoB, HbA1c, función renal/hepática, tensión arterial), pruebas físicas sencillas (fuerza de agarre, velocidad de marcha, VO2 estimado) y un seguimiento del sueño."
  },
  {
    q: "¿Los baños de hielo diarios son recomendables justo después de entrenar fuerza?",
    a: "Atención con el momento y la seguridad: la inmersión en agua muy fría inmediatamente después de entrenar hipertrofia puede atenuar ligeramente la señal inflamatoria necesaria para ganar masa muscular. Además, el choque térmico frío está contraindicado sin valoración médica ante cardiopatías o hipertensión no controlada."
  },
  {
    q: "¿Debo tomar resveratrol, NAD+ o péptidos que promocionan influencers de longevidad?",
    a: "Muchos de esos compuestos mostraron resultados prometedores en levaduras o ratones pero tienen evidencia débil, inconsistente o nula en ensayos clínicos sólidos de longevidad en humanos sanos. En el caso de péptidos no aprobados comprados por internet, existen riesgos serios de contaminación, dosificación errónea y efectos adversos."
  },
  {
    q: "¿A qué edad empieza a importar entrenar fuerza muscular y equilibrio?",
    a: "A todas, y especialmente a partir de los 30–40 años cuando empieza a descender gradualmente la masa muscular y la densidad ósea si eres sedentario. Incluso personas de 70 y 80 años mejoran notablemente fuerza, equilibrio y autonomía al empezar entrenamiento de resistencia supervisado y adaptado."
  },
  {
    q: "¿Cómo afecta el consumo moderado de alcohol a la salud funcional a largo plazo?",
    a: "Aunque antes se popularizó la idea de que una copa diaria protegía el corazón, revisiones epidemiológicas recientes y la OMS señalan que no existe un umbral completamente inocuo: incluso cantidades bajas deterioran calidad del sueño profundo y elevan ligeramente ciertos riesgos oncológicos y metabólicos."
  },
  {
    q: "¿Cuánta sauna o calor pasivo suele estudiarse en cohortes finlandesas?",
    a: "Los estudios observacionales nórdicos asocian 2 a 4 sesiones semanales de sauna moderada (15–20 min bien hidratado) con mejor salud cardiovascular, aunque existe posible sesgo de estilo de vida saludable y nunca debe hacerse bajo efectos del alcohol ni con patología cardiovascular inestable sin permiso médico."
  },
  {
    q: "¿Por qué la audición y la salud bucodental aparecen en guías modernas de longevidad cerebral?",
    a: "La pérdida auditiva no corregida aumenta el aislamiento social y la carga cognitiva, figurando en comisiones médicas (como Lancet) entre los factores modificables relevantes en prevención de deterioro cognitivo; igualmente, la enfermedad periodontal crónica contribuye a inflamación sistémica."
  },
];

export default function GuiaBiohackingLongevidad() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Biohacking y Longevidad con Evidencia: Hábitos Clave y Salud Funcional (2026)',
    description: 'Guía divulgativa basada en evidencia científica en 15 capítulos sobre longevidad funcional, VO2 Max, fuerza muscular, sueño, biomarcadores y criterio ante suplementos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-06',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/biohacking-longevidad',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-emerald-50 to-white py-20 md:py-24 border-b border-emerald-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-700 hover:text-emerald-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-emerald-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-emerald-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-emerald-200 rotate-3 border-4 border-white">
              <Activity className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Longevidad y Salud Funcional <span className="text-emerald-600">con Evidencia</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Menos hype comercial y más ciencia aplicable: 15 capítulos sobre VO2 Max y Zona 2, fuerza muscular, sueño circadiano, analíticas médicas clave, filtros ante suplementos y 6 planes prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Microscope className="w-4 h-4 text-emerald-600" /> 15 capítulos científicos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Dumbbell className="w-4 h-4 text-emerald-600" /> VO2 Max + Fuerza</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> 6 planes + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Longevidad y Salud Funcional con Evidencia" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/biohacking.png" alt="Guía científica sobre longevidad funcional y hábitos con evidencia" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y médico (YMYL):</strong> Esta guía divulga medicina preventiva y fisiología del envejecimiento con fines estrictamente informativos; no es diagnóstico ni prescripción clínica, ni promueve terapias experimentales, fármacos fuera de indicación o péptidos no aprobados. Toda prueba diagnóstica, cambio físico intenso o suplementación debe supervisarse con tu médico.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6 bg-emerald-50/70 py-6 rounded-r-3xl pr-6">
            El mejor "biohacking" no vive en frascos caros de suplementos exóticos ni en protocolos imposibles que generan estrés crónico: reside en construir capacidad aeróbica, masa muscular, descanso nocturno sólido, comida real y chequeos preventivos simples a lo largo de décadas.
          </p>

          <GuideProgressIndex guideSlug="biohacking-longevidad" levels={levels} accentColor="emerald" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Pilares Biológicos y Físicos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: healthspan, pirámide de evidencia, mitocondrias, Zona 2 y fuerza.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="healthspan-vs-lifespan" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-emerald-600 shrink-0" /> 1. Healthspan frente a Lifespan: añadir vida funcional a los años
          </h2>
          <p>
            <strong>Introducción:</strong> De poco sirve alargar cinco años el calendario si los últimos diez transcurren sin fuerza para levantarte de una silla o recordar nombres cercanos. La meta práctica de la salud funcional es maximizar tu <strong>healthspan</strong>: mantener margen físico y mental suficiente durante toda la vida.
          </p>
          <CodeBlock
            code={`// Comparativa de enfoque: objetivo funcional concreto a los 75-85 anos
const metasFuncionales = [
  "Levantar del suelo una compra de 12 kg sin dolor lumbar",
  "Subir 3 pisos por escaleras conversando sin ahogo severo",
  "Mantener equilibrio sobre una pierna 20+ segundos (prevencion caidas)",
  "Recordar rutinas, conversar fluido y dormir con autonomia"
];
console.log("Metas concretas Healthspan:", metasFuncionales.length);`}
            language="javascript"
            title="metas_healthspan_real.js"
            output="Metas concretas Healthspan: 4"
          />
          <CodeBlock
            code={`// Por que entrenar ahora ("margen de reserva"):
// La fuerza y capacidad aerobica descienden con las decadas si no se entrenan; cuanto mas alto tu pico/base hoy,
// mas lejos quedas del umbral de dependencia en la vejez.`}
            language="javascript"
            title="margen_reserva_funcional.js"
          />
          <MistakeCard
            title="Pensar en prevenir sarcopenia o salud metabólica recién al jubilarse a los 65 años"
            language="javascript"
            wrongCode={`// Pasar de los 28 a los 58 en sedentarismo total esperando empezar "cuando tenga tiempo libre"`}
            errorText="Es mucho más fácil conservar músculo, hueso y sensibilidad a la insulina desde hoy que reconstruirlos tras 30 años quieto."
            fixedCode={`// Construir reserva minima desde cualquier edad con progresion gradual segura`}
            explanation="Nunca es demasiado pronto ni demasiado tarde para entrenar capacidad funcional."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Define dos tareas físicas cotidianas concretas que quieres seguir haciendo con total soltura dentro de treinta años."
            ]}
            solutionCode={`// Ejemplo: viajar cargando tu maleta sin ayuda y jugar en el suelo con nietos levantándote sin apoyar las manos.`}
            language="javascript"
            solutionExplanation="Tener metas tangibles da sentido claro a cada sesión de ejercicio semanal."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-01" accentColor="emerald" objective="Orientas tus hábitos hacia autonomía física y cognitiva medible." />

          {/* CAP 2 */}
          <h2 id="piramide-evidencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 2. La pirámide real de evidencia en longevidad: fundamentos antes de modas
          </h2>
          <p>
            <strong>Introducción:</strong> El mercado de la longevidad invierte la pirámide: vende primero cápsulas de $90 y gadgets luminosos mientras ignora que el 90 % del efecto comprobado en humanos proviene del sueño, ejercicio regular, alimentación íntegra, chequeos médicos básicos y ausencia de tóxicos.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Nivel de pirámide</th>
                  <th className="p-4 font-bold">Intervenciones concretas</th>
                  <th className="p-4 font-bold">Evidencia clínica en humanos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">1. Base obligatoria (~85 %)</td>
                  <td className="p-4 text-slate-700">Fuerza, aeróbico, sueño 7–8h, comida real, no fumar, prevención</td>
                  <td className="p-4 text-emerald-700 font-semibold">Muy alta (décadas de ensayos y cohortes)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Optimizadores útiles (~12 %)</td>
                  <td className="p-4 text-slate-700">Sauna moderada, vitamina D/B12 si déficit, creatina, gestión estrés</td>
                  <td className="p-4 text-slate-700">Moderada a alta en contextos definidos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Experimental / Ruido (~3 %)</td>
                  <td className="p-4 text-slate-700">Suplementos 'antiedad' en ratones, péptidos no aprobados, tests varios</td>
                  <td className="p-4 text-rose-700 font-semibold">Baja, preliminar o con riesgos sin evaluar</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Regla de asignacion de presupuesto salud mensual:
// Gasta primero en comida fresca, zapatillas/gimnasio, chequeos medicos y descanso;
// solo al final evalua suplementos con deficit real comprobado.`}
            language="javascript"
            title="prioridad_presupuesto_salud.js"
          />
          <CodeBlock
            code={`// Comparativa de retorno por esfuerzo:
const impactoHabitos = [
  { habito: "Sueno + Fuerza + Zona 2", impacto: "Alto (base 85%)" },
  { habito: "Test epigenetico mensual", impacto: "Bajo sin accion previa" }
];
console.table(impactoHabitos);`}
            language="javascript"
            title="retorno_piramide_salud.js"
          />
          <MistakeCard
            title="Dormir cinco horas y media confiando en un suplemento 'mitocondrial' o reloj inteligente caro para compensarlo"
            language="bash"
            wrongCode={`# Gastar $200/mes en pastillas y wearables mientras mantienes sedentarismo y sueno roto`}
            errorText="La medición obsesiva sin corregir los pilares básicos genera ansiedad ortoréxica sin mejora real."
            fixedCode={`# Dominar primero los 5 habitos gratuitos de la base durante 6 meses constantes`}
            explanation="Ningún compuesto compensa el daño sistémico de la falta crónica de sueño e inactividad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Haz inventario de tus gastos actuales en suplementos o gadgets de salud y evalúa qué porcentaje va realmente al Nivel 1 frente al Nivel 3."
            ]}
            solutionCode={`// Redirige cualquier gasto de Nivel 3 sin respaldo claro hacia alimentos frescos, actividad física o revisión médica anual.`}
            language="javascript"
            solutionExplanation="Alinear dinero y atención con la pirámide da resultados reales inmediatos."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-02" accentColor="emerald" objective="Priorizas intervenciones con evidencia clínica sólida en humanos." />

          {/* CAP 3 */}
          <h2 id="biologia-envejecimiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Microscope className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Biología del envejecimiento: inflamación crónica, mitocondrias e insulina
          </h2>
          <p>
            <strong>Introducción:</strong> Aunque la biogerontología estudia múltiples mecanismos celulares (acortamiento telomérico, senescencia, disfunción mitocondrial), tres palancas cotidianas convergen en casi todos ellos: mantener buena eficiencia mitocondrial con movimiento, alta sensibilidad a la insulina y baja inflamación crónica.
          </p>
          <CodeBlock
            code={`// Ejes cotidianos modulables sin farmacos experimentales:
const ejesBiologicos = {
  mitocondrias: "Estimuladas directamente por ejercicio aerobico regular (Zona 2 + fuerza)",
  sensibilidadInsulina: "Protegida por masa muscular activa, caminatas post-comida y menos azucar libre",
  bajaInflamacion: "Favorecida por sueno suficiente, fibra vegetal, omega-3 y cero tabaco"
};
console.log(ejesBiologicos);`}
            language="javascript"
            title="ejes_biologicos_cotidianos.js"
          />
          <CodeBlock
            code={`// El musculo es el mayor organo captador de glucosa del cuerpo sin depender tanto de insulina durante contraccion:
// Caminar 10-15 minutos tras una comida abundante reduce notablemente el pico glucemico postprandial.`}
            language="javascript"
            title="paseo_post_comida.js"
          />
          <MistakeCard
            title="Buscar atajos farmacológicos complejos fuera de indicación médica para simular ejercicio"
            language="bash"
            wrongCode={`# Automedicarse farmacos metabolicos o compuestos de investigacion sin diagnostico`}
            errorText="Expones tu organismo a efectos secundarios reales sin replicar jamás los beneficios sistémicos del movimiento."
            fixedCode={`# Usar movimiento diario, nutricion equilibrada y supervision medica ante patologias reales`}
            explanation="El ejercicio físico actúa simultáneamente sobre docenas de vías protectoras sin sustituto químico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Incorpora esta semana un paseo ligero de 10 minutos después de tu comida principal más abundante del día."
            ]}
            solutionCode={`// Incluso recoger la mesa, fregar de pie y dar una vuelta a la manzana activa la captación muscular de glucosa.`}
            language="javascript"
            solutionExplanation="Hábito mínimo de coste cero con enorme retorno metabólico."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-03" accentColor="emerald" objective="Conectas mecanismos celulares básicos con palancas cotidianas seguras." />

          {/* CAP 4 */}
          <h2 id="vo2max-zona-2" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Capacidad cardiorrespiratoria (VO2 Max y Zona 2) como predictor clínico
          </h2>
          <p>
            <strong>Introducción:</strong> Estudios clínicos amplios muestran que tener buena capacidad cardiorrespiratoria (VO2 Max) se asocia con reducciones muy marcadas de mortalidad por cualquier causa. La fórmula más sostenible combina un volumen semanal de base en <strong>Zona 2</strong> (ritmo conversacional cómodo) con dosis breves de esfuerzo mayor si estás sano y apto.
          </p>
          <CodeBlock
            code={`// Test practico gratuito para estimar Zona 2 ("Talk Test"):
// Intensidad donde puedes mantener una conversacion en frases cortas algo entrecortadas,
// pero NO podrias cantar comodo ni vas completamente sin aliento.
const semanaAerobicaIdeal = { zona2Minutos: 150, intervaloCortoSemanal: "1 sesion suave-moderada adaptada" };
console.log("Minutos recomendados OMS base:", semanaAerobicaIdeal.zona2Minutos);`}
            language="javascript"
            title="talk_test_zona_2.js"
            output="Minutos recomendados OMS base: 150"
          />
          <CodeBlock
            code={`// Progresion segura si partes desde cero absoluto:
// Semanas 1-3: caminar a paso vivo 20 min x 4 dias -> subir gradualmente a 35-45 min sin dolor articular.`}
            language="javascript"
            title="progresion_aerobica_cero.js"
          />
          <MistakeCard
            title="Entrenar siempre al máximo esfuerzo todos los días ('no pain no gain') abandonando al mes por lesión o fatiga"
            language="bash"
            wrongCode={`# Pasar de 0 a correr 5 dias al limite de pulsaciones`}
            errorText="Sobrecarga tendones, eleva fatiga residual e impide acumular volumen base."
            fixedCode={`# 80 % de tiempo cardiovascular en ritmo conversacional agradable + 20 % mas exigente solo tras base`}
            explanation="Construir base aeróbica cómoda permite entrenar durante décadas sin lesiones."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Suma los minutos de actividad aeróbica moderada real que acumulaste los últimos 7 días (caminata rápida, bici, natación) y traza un incremento modesto del 15–20 % si quedaste bajo 150 min."
            ]}
            solutionCode={`// Tres caminatas rápidas de 35 min + un paseo largo el fin de semana de 45 min suman exactamente 150 minutos.`}
            language="javascript"
            solutionExplanation="Dividirlo en sesiones cortas lo vuelve compatible con cualquier horario laboral."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-04" accentColor="emerald" objective="Construyes capacidad aeróbica sostenible mediante Zona 2 y progresión prudente." />

          {/* CAP 5 */}
          <h2 id="fuerza-y-masa-muscular" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Dumbbell className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Masa muscular, fuerza de agarre y densidad ósea para autonomía futura
          </h2>
          <p>
            <strong>Introducción:</strong> El cardio solo no previene la pérdida progresiva de fuerza en piernas, espalda ni cadera. Dos o tres sesiones semanales de fuerza de 35–45 minutos cubriendo patrones básicos (empuje, tracción, sentadilla/bisagra y porte de cargas) protegen hueso, postura y metabolismo.
          </p>
          <CodeBlock
            code={`// Rutina minima funcional de 2 dias/semana (cuerpo completo, peso corporal o mancuernas):
const patronesBasicos = [
  "1. Empuje: flexiones inclinadas o press",
  "2. Traccion: remo con banda/mancuerna o dominada asistida",
  "3. Pierna rodilla: sentadilla a silla o zancadas controladas",
  "4. Bisagra cadera: puente gluteo o peso muerto rumano ligero",
  "5. Estabilidad y agarre: plancha + caminar llevando cargas en manos"
];
console.log("Patrones de movimiento cubiertos:", patronesBasicos.length);`}
            language="javascript"
            title="patrones_fuerza_longevidad.js"
            output="Patrones de movimiento cubiertos: 5"
          />
          <CodeBlock
            code={`// Regla de tecnica y progresion segura:
// Prioriza siempre rango de movimiento limpio y control al bajar antes que sumar peso por ego.`}
            language="javascript"
            title="tecnica_antes_peso.js"
          />
          <MistakeCard
            title="Hacer únicamente cardio suave durante años olvidando por completo el entrenamiento de fuerza"
            language="javascript"
            wrongCode={`// Solo caminar despacio sin ningun estimulo de carga para piernas, espalda y agarre`}
            errorText="Con los años avanza la pérdida de masa muscular (sarcopenia) y fragilidad ósea ante caídas."
            fixedCode={`// Combinar caminata/Zona 2 + 2 sesiones semanales de fuerza adaptada a tu nivel`}
            explanation="Fuerza más capacidad aeróbica forman el dúo inseparable de la longevidad física."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Bloquea dos huecos fijos de 35 minutos esta semana para ejecutar los cinco patrones básicos con técnica limpia."
            ]}
            solutionCode={`// Empieza con 2–3 series cómodas de 8–12 repeticiones manteniendo 2–3 repeticiones en reserva sin llegar al fallo doloroso.`}
            language="javascript"
            solutionExplanation="Entrenar lejos de lesiones permite sumar cientos de sesiones a lo largo del año."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Pilares Físicos"
            question="¿Qué combinación representa mejor la base física con mayor respaldo científico para mantener autonomía funcional al envejecer?"
            options={[
              "Combinar actividad aeróbica regular (Zona 2 ~150+ min/sem) con 2–3 sesiones semanales de entrenamiento de fuerza que cubran los grandes grupos musculares",
              "Tomar suplementos multivitamínicos permaneciendo sentado todo el día",
              "Correr al máximo de pulsaciones todos los días sin descanso",
              "Hacer solo ejercicios de agarre de dedos sin entrenar piernas ni cardio"
            ]}
            correctIndex={0}
            explanation="Correcto: capacidad cardiorrespiratoria más fuerza muscular y hueso conforman la base clínica indiscutible."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-05" accentColor="emerald" objective="Integras entrenamiento regular de fuerza funcional en tu semana." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Sueño, Metabolismo y Prevención</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: arquitectura del sueño, metabolismo, hormesis segura, chequeos y cognición.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="sueno-y-ritmos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Moon className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Arquitectura circadiana, luz matinal y sueño profundo reparador
          </h2>
          <p>
            <strong>Introducción:</strong> Durante el sueño profundo y REM el cerebro activa la depuración metabólica (sistema glinfático), consolida memoria y regula hormonas anabólicas e inmunidad. Ninguna técnica de recuperación diurna reemplaza dormir entre siete y nueve horas en horario estable.
          </p>
          <CodeBlock
            code={`// Cuatro palancas de higiene circadiana de alto impacto y coste cero:
const suenoBase = {
  horaDespertarFija: "Variacion <= 45 min incluso fines de semana",
  luzExteriorTemprana: "10-20 min de luz natural por la manana",
  temperaturaDormitorio: "Fresco (~18-20 °C) y oscuridad total",
  cortePantallasYCafe: "Cafeina <= mediodia y luz tenue 60 min antes de dormir"
};
console.log(suenoBase);`}
            language="javascript"
            title="higiene_circadiana_4_palancas.js"
          />
          <CodeBlock
            code={`// Regla 3-2-1 nocturna para descanso profundo sin medicacion:
// 3h antes: ultima comida pesada | 2h antes: dejar trabajo | 1h antes: apagar pantallas brillantes.`}
            language="javascript"
            title="regla_321_sueno.js"
          />
          <MistakeCard
            title="Dormir cinco horas entre semana confiando en 'recuperar el sábado durmiendo hasta el mediodía'"
            language="bash"
            wrongCode={`# Despertar a las 06:30 de lunes a viernes y a las 11:30 sabado y domingo ("jet lag social")`}
            errorText="Descoordina el reloj circadiano cada domingo por la noche provocando insomnio de domingo y fatiga crónica."
            fixedCode={`# Mantener ventana de despertar consistente y usar siesta corta (<25 min) temprano si un dia dormiste mal`}
            explanation="La regularidad al despertar es el ancla más fuerte de todo tu ciclo de descanso."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Fija una alarma suave 45 minutos antes de tu hora objetivo de dormir para bajar luces, dejar pantallas y preparar el descanso."
            ]}
            solutionCode={`// Convertir la transición nocturna en ritual tranquilo mejora la latencia para conciliar sueño.`}
            language="javascript"
            solutionExplanation="El sueño necesita pista de aterrizaje; no se apaga como un interruptor instantáneo."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-06" accentColor="emerald" objective="Alineas reloj biológico con luz diurna, frescor y horarios estables." />

          {/* CAP 7 */}
          <h2 id="nutricion-metabolica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Nutrición para salud metabólica, proteína adecuada y fibra protectora
          </h2>
          <p>
            <strong>Introducción:</strong> Sin necesidad de dietas extremas ni contar macros de por vida, mantener salud metabólica durante décadas se apoya en cuatro pilares simples: proteína suficiente para preservar músculo, fibra alta para microbiota y lípidos, grasas insaturadas virgen y limitar azúcares líquidos y ultraprocesados.
          </p>
          <CodeBlock
            code={`// Indicadores sencillos de alimentacion pro-longevidad:
const dietaFuncional = {
  proteinaSuficiente: "1.2-1.6 g/kg repartida en comidas principales (adultos activos sanos)",
  fibraDiaria: "25-35 g/dia mediante legumbres, verduras, fruta entera y granos",
  grasaPrincipal: "Aceite de oliva virgen extra, frutos secos, pescado azul",
  minimoUltraprocesados: "Evitar azucares liquidos y carnes muy procesadas frecuentes"
};
console.log(dietaFuncional);`}
            language="javascript"
            title="resumen_nutricion_longevidad.js"
          />
          <CodeBlock
            code={`// Regla simple de composicion del plato metabólico:
// 50% vegetales variados + 25% proteina de calidad + 25% grano entero o tuberculo + AOVE.`}
            language="javascript"
            title="plato_metabolico_simple.js"
          />
          <MistakeCard
            title="Hacer restricciones calóricas agresivas continuas buscando 'activar longevidad' perdiendo masa muscular y ósea"
            language="javascript"
            wrongCode={`// Dietas extremas muy bajas en proteina y energia perdiendo fuerza y densidad osea`}
            errorText="La pérdida de masa magra y fragilidad resultante empeora drásticamente el pronóstico funcional a largo plazo."
            fixedCode={`// Evitar sobrealimentacion cronica de ultraprocesados manteniendo siempre proteina, fuerza y micronutrientes cubiertos`}
            explanation="El equilibrio metabólico nunca debe lograrse a costa de debilitar tu estructura muscular."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Revisa nuestra guía específica de Alimentación Saludable y añade esta semana una ración extra de legumbres o pescado azul."
            ]}
            solutionCode={`// Ver /guias/alimentacion-saludable para el modelo completo del Plato Equilibrado.`}
            language="javascript"
            solutionExplanation="Los patrones mediterráneo-atlánticos ricos en vegetales y aceite virgen acumulan décadas de respaldo."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-07" accentColor="emerald" objective="Aplicas nutrición protectora que conserva músculo sin restricciones extremas." />

          {/* CAP 8 */}
          <h2 id="hormesis-segura" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Hormesis moderada y segura: calor (sauna), frío controlado y límites
          </h2>
          <p>
            <strong>Introducción:</strong> La hormesis funciona solo dentro de una ventana moderada y cuando estás descansado: el ejercicio físico ya es el mejor estímulo hormético del mundo. El calor (sauna) o el frío moderado (ducha fresca) pueden complementar el bienestar si no existen contraindicaciones cardiovasculares, pero nunca si sobrecargan un cuerpo agotado.
          </p>
          <CodeBlock
            code={`// Reglas de seguridad para calor / frio (solo personas sanas sin contraindicacion medica):
const seguridadHormesis = [
  "Sauna moderada: empezar 8-10 min, hidratacion + electrolitos antes/despues, CERO alcohol previo",
  "Frio moderado: ducha fresca 30-90s suficiente; evitar inmersiones heladas extremas en solitario o tras fuerza",
  "Detener de inmediato ante mareo, opresion toracica o escalofrios prolongados"
];
console.log("Pautas seguridad:", seguridadHormesis.length);`}
            language="javascript"
            title="pautas_seguridad_hormesis.js"
            output="Pautas seguridad: 3"
          />
          <CodeBlock
            code={`// Separacion clave entre fuerza e inmersion en agua helada:
// Si entrenas hipertrofia/fuerza, deja pasar al menos 4 horas o haz frio otro dia distinto.`}
            language="javascript"
            title="timing_frio_y_fuerza.js"
          />
          <MistakeCard
            title="Sumar baños helados largos tras noches sin dormir creyendo que 'más estrés es mejor'"
            language="bash"
            wrongCode={`# Sumar ayuno extremo + entreno duro + agua helada durmiendo 5 horas`}
            errorText="La suma de estresores sin recuperación pasa el umbral saludable y genera agotamiento."
            fixedCode={`# Aplicar exposicion moderada solo sobre base descansada y escuchando senales del cuerpo`}
            explanation="En hormesis, la dosis justa adapta; el exceso agota o lesiona."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Si estás sano y te apetece probar exposición térmica suave, termina tu ducha habitual con 20–30 segundos de agua fresca controlando exhalación calmada."
            ]}
            solutionCode={`// Si notas mareo o cualquier molestia cardiovascular, consulta antes con tu médico.`}
            language="javascript"
            solutionExplanation="Lo suave y progresivo mejora tolerancia sin riesgo de choque térmico."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-08" accentColor="emerald" objective="Aplicas estímulos térmicos con prudencia y respeto por contraindicaciones." />

          {/* CAP 9 */}
          <h2 id="biomarcadores-clinicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Microscope className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Prevención médica y biomarcadores básicos que sí aportan valor real
          </h2>
          <p>
            <strong>Introducción:</strong> La medicina preventiva clásica salva muchísimas más vidas que los gadgets experimentales porque detecta a tiempo factores silenciosos tratables (hipertensión arterial, dislipidemia/ApoB elevada, prediabetes, déficit nutricionales o cribados oncológicos por edad).
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Marcador preventivo básico</th>
                  <th className="p-4 font-bold">Qué vigila</th>
                  <th className="p-4 font-bold">Por qué importa temprano</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Presión arterial periódica</td>
                  <td className="p-4 text-slate-700">Carga vascular arterial</td>
                  <td className="p-4 text-slate-700">La hipertensión es silenciosa y altamente modificable</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Perfil lipídico y ApoB</td>
                  <td className="p-4 text-slate-700">Partículas aterogénicas en sangre</td>
                  <td className="p-4 text-slate-700">El riesgo acumulado cardiovascular responde a décadas</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Glucosa ayunas + HbA1c</td>
                  <td className="p-4 text-slate-700">Control glucémico de 3 meses</td>
                  <td className="p-4 text-slate-700">Detecta resistencia a insulina años antes de diabetes</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Circunferencia cintura + cribados</td>
                  <td className="p-4 text-slate-700">Grasa visceral + revisiones por edad</td>
                  <td className="p-4 text-emerald-700 font-semibold">Prevención y detección precoz altamente eficaz</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Principio de medicina preventiva inteligente:
// Medir presion arterial en calma en casa (promedio de varias tomas) + analitica periodica pautada con tu medico de cabecera
// aporta informacion clinica accionable por una fraccion minima del coste de tests comerciales exoticos.`}
            language="javascript"
            title="chequeo_preventivo_esencial.js"
          />
          <CodeBlock
            code={`// Frecuencia orientativa general en adultos sanos (ajustar segun criterio medico individual):
// Tension arterial: cada 3-6 meses | Analitica preventiva + cribados por edad: cada 12-24 meses.`}
            language="javascript"
            title="frecuencia_preventiva.js"
          />
          <MistakeCard
            title="Auto-interpretar valores aislados de laboratorio con foros de internet o cambiar medicación por cuenta propia"
            language="bash"
            wrongCode={`# Pedir 40 biomarcadores caros sin medico y angustiarse por una variacion fisiologica puntual`}
            errorText="Los análisis dependen de hidratación, ejercicio previo, hora del día e historial personal."
            fixedCode={`# Revisar siempre tendencias longitudinales junto a un profesional medico que conozca tu historial`}
            explanation="El contexto clínico completo vale mucho más que una cifra suelta fuera de contexto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Comprueba la fecha de tu último chequeo médico preventivo general y mide tu presión arterial en reposo (o agenda revisión si llevas > 1–2 años sin hacerlo)."
            ]}
            solutionCode={`// Guarda una carpeta digital con tus analíticas por año para ver tendencias en lugar de fotos aisladas.`}
            language="javascript"
            solutionExplanation="Detectar cambios discretos con años de antelación es la ventaja real de la prevención."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-09" accentColor="emerald" objective="Usas marcadores médicos validados y cribados preventivos reales." />

          {/* CAP 10 */}
          <h2 id="reserva-cognitiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Salud cerebral, reserva cognitiva y audición/visión en el envejecimiento
          </h2>
          <p>
            <strong>Introducción:</strong> El cerebro responde a la regla de "úsalo y rétalo": lo que fortalece la reserva cognitiva no son apps repetitivas de "juegos mentales", sino aprender habilidades complejas genuinamente nuevas (idioma, instrumento, baile), cuidar la salud vascular, proteger audición y mantener vida social activa.
          </p>
          <CodeBlock
            code={`// Cinco protectores cognitivos con mayor respaldo epidemiologico (Lancet Commission):
const proteccionCerebral = [
  "Control vascular: tension arterial, glucosa y colesterol en rango saludable",
  "Proteccion sensorial: revisar y corregir perdida auditiva o visual temprana",
  "Desafios cognitivos reales: aprender habilidades nuevas complejas, no solo pasatiempos mecanicos",
  "Ejercicio fisico regular + sueno reparador",
  "Evitar aislamiento social, traumatismos craneales y consumo de tabaco/alcohol alto"
];
console.log("Factores protectores:", proteccionCerebral.length);`}
            language="javascript"
            title="protectores_reserva_cognitiva.js"
            output="Factores protectores: 5"
          />
          <CodeBlock
            code={`// Por que el ejercicio aerobico apoya la memoria:
// Aumenta flujo sanguineo cerebral y factores neurotroficos (BDNF) vinculados a plasticidad sinaptica.`}
            language="javascript"
            title="ejercicio_y_bdnf.js"
          />
          <MistakeCard
            title="Descuidar una pérdida progresiva de audición durante años por vergüenza a usar audífonos"
            language="bash"
            wrongCode={`# Dejar de participar en cenas familiares porque "la gente ya no vocaliza"`}
            errorText="La privación auditiva no corregida acelera el aislamiento social y sobrecarga el esfuerzo cognitivo."
            fixedCode={`# Revision auditiva profesional a partir de mediana edad y correccion temprana si hace falta`}
            explanation="Oír bien protege simultáneamente tu vida social y tu agilidad mental."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Elige una habilidad genuinamente desafiante (nuevo idioma, programación, música o baile coordinado) para practicar 2 horas a la semana."
            ]}
            solutionCode={`// El esfuerzo coordinado motor + cognitivo + social (como baile o deportes de raqueta) aporta triple beneficio.`}
            language="javascript"
            solutionExplanation="La novedad compleja crea nuevas conexiones sinápticas a cualquier edad."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Prevención y Ritmos"
            question="¿Qué medida aporta mayor valor clínico preventivo real antes de gastar dinero en relojes epigenéticos o suplementos exóticos?"
            options={[
              "Chequeos médicos regulares de tensión arterial, perfil lipídico/ApoB, glucosa/HbA1c y cribados por edad junto con sueño estable de 7–8 horas",
              "Tomar baños de hielo justo después de cada sesión de pesas",
              "Dormir 5 horas entre semana y compensar el domingo",
              "Usar cinco apps de juegos mentales sentado todo el día"
            ]}
            correctIndex={0}
            explanation="Correcto: los factores vasculares y metabólicos básicos tratados a tiempo junto al sueño tienen el mayor impacto real."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-10" accentColor="emerald" objective="Proteges salud vascular, sueño y reserva cognitiva de forma integral." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Criterio Crítico y Entorno</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: suplementación bajo lupa, terapias experimentales, tóxicos y vínculos.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="suplementacion-critica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 11. Suplementación bajo lupa crítica: qué tiene respaldo y qué es marketing
          </h2>
          <p>
            <strong>Introducción:</strong> La industria de suplementos no exige demostrar eficacia clínica previa como los medicamentos; miles de botes prometen rejuvenecer mitocondrias con estudios preliminares en roedores. Aplica tres filtros: déficit demostrado o dieta específica, calidad verificada por terceros independientes y consulta médica por posibles interacciones.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Suplemento común</th>
                  <th className="p-4 font-bold">Respaldo humano real</th>
                  <th className="p-4 font-bold">Cuándo tiene sentido</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Vitamina B12 / Vitamina D</td>
                  <td className="p-4 text-emerald-700 font-semibold">Alto para corregir carencias</td>
                  <td className="p-4 text-slate-700">B12 obligatoria en dieta vegana; Vit D si déficit analítico</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Creatina Monohidrato</td>
                  <td className="p-4 text-emerald-700 font-semibold">Muy estudiada en adultos sanos</td>
                  <td className="p-4 text-slate-700">Apoyo a fuerza/masa magra; consultar si hay patología renal</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Precursores NAD+ / Resveratrol</td>
                  <td className="p-4 text-amber-700 font-semibold">Débil / inconcluso en longevidad humana</td>
                  <td className="p-4 text-slate-700">Coste alto sin mejora demostrada sobre hábitos base</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Regla de seguridad antes de tomar cualquier suplemento nuevo:
// 1. ¿Tengo analitica o indicacion medica que lo justifique?
// 2. ¿Tiene certificacion independiente de pureza (ej. USP, NSF, Informed-Sport)?
// 3. Introducir de uno en uno para detectar tolerancia o interacciones con medicacion actual.`}
            language="javascript"
            title="filtro_seguridad_suplementos.js"
          />
          <MistakeCard
            title="Tomar 15 cápsulas diarias mezclando hierbas y extractos sin supervisión ni control de pureza"
            language="bash"
            wrongCode={`# Comprar "stacks de 20 pastillas" copiando rutinas de internet con posibles interacciones hepaticas`}
            errorText="Varias hierbas concentradas en exceso causan toxicidad hepática o interfieren con fármacos recetados."
            fixedCode={`# Lista minima respaldada por analitica/objetivo claro y comunicada siempre a tu medico`}
            explanation="Menos pastillas con criterio y seguridad verificada supera a cualquier cóctel aleatorio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si tomas suplementos ahora mismo, anota en una lista cada uno junto a su motivo médico real y revísalo en tu próxima consulta."
            ]}
            solutionCode={`// Elimina todo producto sin justificación clara o duplicado en ingredientes.`}
            language="javascript"
            solutionExplanation="Simplificar ahorra dinero y protege tu hígado y riñones."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-11" accentColor="emerald" objective="Aplicas escepticismo sano y filtros de seguridad ante suplementos." />

          {/* CAP 12 */}
          <h2 id="terapias-experimentales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Terapias experimentales, péptidos y relojes biológicos: riesgos y límites
          </h2>
          <p>
            <strong>Introducción:</strong> El campo científico del envejecimiento avanza rápido en laboratorios, pero trasladar un ensayo preliminar en ratones a autoadministración humana conlleva riesgos graves. Péptidos comprados en webs "para investigación", infusiones intravenosas no indicadas o fármacos off-label sin supervisión médica no son biohacking seguro.
          </p>
          <CodeBlock
            code={`// Semaforo de prudencia ante terapias experimentales "antiedad":
// ROJO: Inyectables o peptidos comprados online sin receta ni control sanitario -> Riesgo contaminacion/efectos graves.
// AMBAR: Relojes epigeneticos comerciales -> Interes investigacion, alta variabilidad, NO guian tratamiento medico.
// VERDE: Ensayos clinicos autorizados o intervenciones validadas por sociedades medicas.`}
            language="javascript"
            title="semaforo_terapias_experimentales.js"
          />
          <MistakeCard
            title="Usar compuestos experimentales 'research use only' guiándose por anécdotas de foros"
            language="bash"
            wrongCode={`# Adquirir viales no regulados sin trazabilidad farmaceutica para autoinyectarse`}
            errorText="Riesgo real de impurezas bacterianas, dosis falsas y efectos desconocidos a medio plazo."
            fixedCode={`# Seguir unicamente ciencia consolidada y consultar siempre especialistas colegiados`}
            explanation="La longevidad consiste en proteger tu salud décadas, no en convertirte en laboratorio sin red."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Cuando veas un titular espectacular sobre 'fármaco o molécula que rejuvenece células', busca primero si existe un ensayo aleatorizado controlado en humanos publicado y revisado por pares."
            ]}
            solutionCode={`// Si el estudio fue solo 'in vitro' o en ratones, trata la noticia como ciencia básica preliminar, no recomendación aplicable hoy.`}
            language="javascript"
            solutionExplanation="Ese filtro crítico te inmuniza contra titulares exagerados cada semana."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-12" accentColor="emerald" objective="Distingues investigación básica temprana de prácticas médicas seguras en humanos." />

          {/* CAP 13 */}
          <h2 id="toxicos-cotidianos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Reducción de tóxicos cotidianos: alcohol, tabaco, sedentarismo y aire interior
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de añadir cosas nuevas, restar agresiones diarias evidentes multiplica resultados: abandonar el tabaco y vapeo, reducir al mínimo el alcohol, ventilar bien habitaciones/cocina (extractor encendido al cocinar, reducir humo/partículas PM2.5) y cortar bloques de ocho horas seguidas sentado.
          </p>
          <CodeBlock
            code={`// Cuatro restas simples de altisimo retorno en salud (coste minimo o ahorro neto):
const restarDanos = [
  "1. Cero tabaco y vapeo (mayor salto individual en anos de vida saludable)",
  "2. Reducir alcohol al minimo ocasional (protege sueno REM, higado y tension)",
  "3. Ventilar casa 15 min al dia + usar campana extractora siempre al cocinar",
  "4. Levantarse 3 min cada 50-60 min de silla + proteccion solar sensata en horas pico"
];
console.log("Restas clave:", restarDanos.length);`}
            language="javascript"
            title="restar_toxicos_cotidianos.js"
            output="Restas clave: 4"
          />
          <MistakeCard
            title="Preocuparse intensamente por microplásticos puntuales mientras se fuma, se duerme mal o se bebe alcohol semanalmente"
            language="bash"
            wrongCode={`# Observar cada detalle microscopico e ignorar el impacto gigante de alcohol, tabaco o sedentarismo`}
            errorText="Desvía energía hacia detalles menores dejando intactos los riesgos principales demostrados."
            fixedCode={`# Atacar por orden de magnitud: tabaco/alcohol/sedentarismo primero, luego detalles de entorno limpios`}
            explanation="Resolver lo grande primero produce el 95 % de la mejora sin paranoia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Configura un recordatorio horario suave para levantarte 2–3 minutos y estirar piernas cada hora de trabajo frente a pantalla, y ventila diariamente tu dormitorio."
            ]}
            solutionCode={`// Pequeñas pausas activas mejoran circulación y control glucémico incluso en días de oficina.`}
            language="javascript"
            solutionExplanation="Romper el sedentarismo continuo es tan importante como la sesión de ejercicio."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-13" accentColor="emerald" objective="Priorizas eliminar exposiciones dañinas por orden real de impacto." />

          {/* CAP 14 */}
          <h2 id="estres-y-comunidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Vínculos sociales, propósito y manejo del estrés en la salud a largo plazo
          </h2>
          <p>
            <strong>Introducción:</strong> La soledad crónica no deseada muestra en estudios epidemiológicos un impacto comparable al sedentarismo o tabaquismo moderado por su efecto sobre cortisol, sueño y respuesta inmune. Mantener comunidad, risa y propósito cotidiano es medicina preventiva real.
          </p>
          <CodeBlock
            code={`// La salud fisica y mental forman un solo sistema:
// Dormir bien + entrenar con amigos/grupo + tener metas cotidianas utiles -> refuerza adherencia y reduce estres cronico.`}
            language="javascript"
            title="eje_social_longevidad.js"
          />
          <MistakeCard
            title="Convertir los hábitos de longevidad en una rutina rígida solitaria que te impide disfrutar cenas con seres queridos"
            language="javascript"
            wrongCode={`// Rechazar todo encuentro social para cumplir exactamente horarios estrictos de comida y sueno cada dia`}
            errorText="Ganas décimas teóricas de control a cambio de perder relaciones humanas, que protegen mucho más."
            fixedCode={`// Usar flexibilidad 85/15: disciplina en dias normales, disfrute relajado en encuentros valiosos`}
            explanation="La longevidad saludable existe para disfrutar la vida con los tuyos, no para vivir encerrado midiendo variables."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Combina esta semana movimiento y vida social: invita a un amigo o familiar a caminar por un parque o hacer deporte juntos en lugar de quedar solo sentado."
            ]}
            solutionCode={`// "Walk & talk": 45 minutos conversando al aire libre cubren Zona 2 y conexión humana a la vez.`}
            language="javascript"
            solutionExplanation="Apilar hábitos saludables multiplica constancia y disfrute."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Criterio y Entorno"
            question="¿Por qué conviene desconfiar de protocolos virales que proponen tomar 15 suplementos o péptidos experimentales para 'frenar el envejecimiento'?"
            options={[
              "Porque carecen de ensayos clínicos sólidos a largo plazo en humanos sanos, pueden conllevar riesgos de pureza o interacciones y distraen de los pilares reales probados",
              "Porque ningún alimento natural aporta vitaminas ni fibra",
              "Porque el entrenamiento de fuerza daña siempre las mitocondrias",
              "Porque las revisiones médicas anuales están contraindicadas"
            ]}
            correctIndex={0}
            explanation="Correcto: someter suplementos y terapias al filtro de evidencia humana real y supervisión médica evita riesgos y gastos inútiles."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-14" accentColor="emerald" objective="Integras vínculos, flexibilidad y criterio científico sin obsesión." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Plan Anual Realista</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: los cinco pilares sencillos sostenidos todo el año.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="plan-anual-longevidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Plan anual sostenible de longevidad basado en cinco pilares comprobados
          </h2>
          <p>
            <strong>Introducción:</strong> Resumir toda la ciencia práctica de la longevidad en una hoja de cinco hábitos claros te permite enfocarte durante años sin distraerte con cada moda pasajera. La constancia aburrida durante diez años derrota a cualquier protocolo intenso de tres semanas.
          </p>
          <CodeBlock
            code={`// Los 5 Pilares de Longevidad Funcional en 1 hoja:
const planAnual5Pilares = {
  pilar1_Movimiento: "150+ min/sem aerobico Zona 2 + 2-3 dias fuerza cuerpo completo",
  pilar2_Sueno: "7-8h regulares con luz natural temprana y dormitorio fresco/oscuro",
  pilar3_Nutricion: "Comida real rica en fibra (30g), proteina suficiente y AOVE",
  pilar4_Prevencion: "Cero tabaco, alcohol minimo + chequeo anual medico (TA, lipidos, HbA1c)",
  pilar5_MenteYComunidad: "Estres regulado, limites sanos y vinculos cercanos activos"
};
console.log(planAnual5Pilares);`}
            language="javascript"
            title="plan_anual_5_pilares.js"
          />
          <MistakeCard
            title="Cambiar cada mes de protocolo siguiendo al último gurú en redes sociales"
            language="bash"
            wrongCode={`# Mes 1: dieta carnivora | Mes 2: ayuno 24h | Mes 3: baños de hielo diarios sin base fisica`}
            errorText="Saltar entre extremos desgasta adherencia y no consolida ninguna adaptación útil."
            fixedCode={`# Comprometerse 12 meses con los 5 pilares simples evaluando progreso cada trimestre`}
            explanation="La simplicidad ejecutable todos los martes del año produce resultados extraordinarios a cinco y diez años."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige cuál de los 5 pilares es hoy tu eslabón más débil y define una sola mejora práctica medible para los próximos 30 días."
            ]}
            solutionCode={`// Ejemplo: si ya caminas pero no haces fuerza -> añade 2 sesiones cortas de 30 min martes y viernes.`}
            language="javascript"
            solutionExplanation="Reforzar el pilar más atrasado produce siempre el mayor salto global de salud."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Síntesis Anual"
            question="¿Cuál es la característica común de las estrategias de longevidad que realmente funcionan tras diez años?"
            options={[
              "Sostenibilidad a largo plazo basada en movimiento mixto (fuerza + aeróbico), sueño regular, comida real, vínculos y prevención médica periódica",
              "Uso de fármacos no aprobados sin diagnóstico médico",
              "Eliminación rígida de toda vida social",
              "Medición continua cada cinco minutos de parámetros sin actuar sobre los hábitos básicos"
            ]}
            correctIndex={0}
            explanation="Correcto: la adherencia tranquila en los cinco pilares fundamentales define la salud funcional real."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-15" accentColor="emerald" objective="Ejecutas un plan anual realista centrado en evidencia y adherencia." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Planes y Evaluadores de Salud Funcional
          </h2>
          <p className="text-slate-600 mb-8">
            Calculadoras y checklists en JavaScript y JSON para planificar Zona 2, rutina de fuerza mínima, chequeo preventivo y auditoría crítica de hábitos.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Planificador semanal combinado (Zona 2 + Fuerza)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "lunes": "Fuerza cuerpo completo (35 min)",
  "martes": "Caminata rapida Zona 2 (40 min)",
  "miercoles": "Descanso activo + movilidad 10 min",
  "jueves": "Fuerza cuerpo completo (35 min)",
  "viernes": "Bici / caminata rapida Zona 2 (40 min)",
  "sabado": "Paseo largo aire libre social (60 min)"
}`}
              language="json"
              title="proyecto_1_semana_fisica.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Estimador orientativo de pulso Zona 2 (Fórmula Karvonen simplificada)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function zona2Orientativa(edad, fcReposo) {
  const fcMax = 208 - 0.7 * edad;
  const reserva = fcMax - fcReposo;
  return { lpmMin: Math.round(fcReposo + reserva * 0.60), lpmMax: Math.round(fcReposo + reserva * 0.70) };
}
console.log("Ejemplo 38 años, 60 ppm reposo:", zona2Orientativa(38, 60));`}
              language="javascript"
              title="proyecto_2_zona2_pulsaciones.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Checklist JSON de chequeo preventivo médico anual</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "presionArterialEnReposo": "revisada",
  "perfilLipidicoYApoB": "solicitado en analitica",
  "glucosaAyunasYHbA1c": "en rango saludable",
  "revisionDentalYAudicionVision": "anual",
  "cribadosPorEdadYSexo": "al dia con medico cabecera"
}`}
              language="json"
              title="proyecto_3_chequeo_preventivo.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Filtro crítico antes de comprar cualquier suplemento</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function aprobarSuplemento({ evidenciaHumanaSolida, deficitOCasoJustificado, aprobadoMedico, selloPureza }) {
  return evidenciaHumanaSolida && deficitOCasoJustificado && aprobadoMedico && selloPureza;
}
console.log("Aprobar suplemento:", aprobarSuplemento({ evidenciaHumanaSolida: true, deficitOCasoJustificado: true, aprobadoMedico: true, selloPureza: true }));`}
              language="javascript"
              title="proyecto_4_filtro_suplemento.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Protocolo de sueño y luz circadiana en 24 horas</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "07_30": "Despertar consistente + 15 min luz natural exterior",
  "13_00": "Ultima taza cafeina del dia",
  "19_30": "Cena ligera equilibrada",
  "21_30": "Luces calidas bajas + dejar pantallas de trabajo",
  "22_30": "Dormitorio fresco y oscuro (7.5-8h)"
}`}
              language="json"
              title="proyecto_5_ritmo_24h.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Auditoría trimestral de los 5 pilares de salud funcional</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`const puntuacionPilares = { sueno: 4, fuerza: 3, zona2: 4, nutricion: 4, socialYEstres: 3 }; // 1 a 5
const suma = Object.values(puntuacionPilares).reduce((a, b) => a + b, 0);
console.log("Indice adherencia trimestral:", suma + "/25 -> reforzar pilar mas bajo");`}
              language="javascript"
              title="proyecto_6_auditoria_5_pilares.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Longevidad y Salud Funcional (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600 shrink-0" /> Preguntas Frecuentes sobre Longevidad y Salud Funcional
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-emerald-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes científicas y guías relacionadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.nia.nih.gov/health" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">National Institute on Aging (NIH) — Envejecimiento saludable basado en ciencia <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.who.int/es/news-room/fact-sheets/detail/physical-activity" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OMS — Directrices mundiales sobre actividad física y salud <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Profundiza en los pilares físicos clave:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/entrenamiento-fuerza" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Entrenamiento de Fuerza
                </Link>
                <Link href="/guias/optimizacion-sueno" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Arquitectura del Sueño
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="biohacking-longevidad" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Pasa a la Acción en Fuerza y Sueño Reparador
              </h2>
              <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                El entrenamiento de fuerza progresivo y un descanso nocturno consistente producen la mayor parte de los beneficios reales de longevidad funcional.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/entrenamiento-fuerza" className="no-underline bg-white text-emerald-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2">
                  Entrenamiento de Fuerza <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/alimentacion-saludable" className="no-underline bg-emerald-700 text-white border border-emerald-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-lg flex items-center gap-2">
                  Alimentación Saludable <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
