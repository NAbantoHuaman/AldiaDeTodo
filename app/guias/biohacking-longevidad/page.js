import Link from 'next/link';
import Image from 'next/image';
import {
  Activity, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Heart, Dumbbell, Moon, Microscope
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';
import ProtocolCard from '@/components/guias/ProtocolCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import FormulaCard from '@/components/guias/FormulaCard';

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
    dateModified: '2026-12-07',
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
            El mejor &quot;biohacking&quot; no vive en frascos caros de suplementos exóticos ni en protocolos imposibles que generan estrés crónico: reside en construir capacidad aeróbica, masa muscular, descanso nocturno sólido, comida real y chequeos preventivos simples a lo largo de décadas.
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
            Durante el último siglo la medicina moderna logró un triunfo extraordinario: duplicar casi la esperanza de vida cronológica (<strong>lifespan</strong>). Sin embargo, en muchos países los últimos diez o doce años de vida transcurren acompañados de fragilidad muscular, pérdida de autonomía, polimedicación o deterioro cognitivo. El enfoque moderno de la medicina preventiva busca estrechar esa brecha ampliando tu <strong>healthspan</strong>: el número de años vividos con fuerza, claridad mental y libertad de movimiento.
          </p>
          <p>
            Pensar la longevidad en términos de <strong>margen de reserva funcional</strong> cambia por completo cómo entrenas hoy. A partir de los 30–35 años, si no existe estímulo físico deliberado, la potencia muscular, la masa ósea y la capacidad cardiorrespiratoria descienden de manera progresiva cada década. Cuanto más alto construyas y conserves tu techo funcional hoy, más lejos quedarás del umbral de dependencia cuando llegues a los 75 u 85 años → incluso después de un imprevisto como una gripe fuerte o una intervención quirúrgica.
          </p>
          <p>
            Por eso los especialistas en envejecimiento saludable proponen traducir el concepto abstracto de &quot;envejecer bien&quot; en objetivos físicos tangibles que guíen tu semana actual: levantarte del suelo sin ayuda, subir varios tramos de escalera manteniendo una conversación, cargar tus propias bolsas de la compra y sostener el equilibrio sobre una pierna para prevenir caídas.
          </p>
          <ProtocolCard
            title="Cuatro objetivos medibles de healthspan para orientar tu entrenamiento"
            subtitle="Metas funcionales concretas que dan sentido práctico a tus hábitos de hoy."
            duration="Revisión anual"
            intensity="Brújula funcional"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Fuerza útil de tren inferior y espalda",
                detail: "Poder levantarte de una silla baja sin impulsarte con las manos y recoger del suelo una compra de 10–12 kg con la espalda neutra.",
                cue: "Se construye con sentadillas adaptadas, bisagras de cadera y porte de cargas."
              },
              {
                label: "Capacidad aeróbica cotidiana sin ahogo",
                detail: "Subir tres pisos de escaleras o caminar a paso vivo cuesta arriba pudiendo pronunciar frases cortas sin fatiga extrema."
              },
              {
                label: "Equilibrio monopodal y prevención de caídas",
                detail: "Mantenerte estable sobre una pierna durante ≥ 20 segundos con seguridad, entrenando pies, tobillos y estabilidad de cadera."
              },
              {
                label: "Autonomía cognitiva y energía estable",
                detail: "Conservar memoria de trabajo, fluidez conversacional, audición revisada y descanso nocturno reparador."
              }
            ]}
            note="Estas cuatro metas son igual de válidas a los 30 que a los 70 años: simplemente se adapta la carga y la progresión al punto de partida de cada persona."
          />
          <MythVsEvidenceCard
            title="Esperar a la jubilación para empezar a cuidar músculo y metabolismo"
            mythLabel="Postergación habitual"
            myth="«Pasaré de los 28 a los 58 años sin entrenar porque ahora tengo mucho trabajo; cuando me jubile ya empezaré a caminar y a cuidarme.»"
            consequence="Tras tres décadas de sedentarismo se acumulan pérdida silenciosa de masa muscular, rigidez vascular y menor densidad ósea, mucho más lentas de revertir que de prevenir."
            evidenceLabel="Evidencia fisiológica"
            evidence="Construir y mantener una reserva mínima de fuerza y capacidad aeróbica desde cualquier década resulta muchísimo más fácil que reconstruirla desde la fragilidad. Al mismo tiempo, nunca es tarde: personas de 70 y 80 años siguen ganando fuerza y autonomía al empezar entrenamiento adaptado."
            explanation="El tejido muscular y el sistema cardiovascular responden al estímulo a cualquier edad, pero el efecto compuesto de empezar pronto multiplica tu margen de seguridad."
            source="National Institute on Aging (NIH) y OMS sobre envejecimiento saludable y función física."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Define por escrito dos actividades cotidianas concretas que deseas seguir realizando con total independencia dentro de treinta años."
            ]}
            solutionText="Ejemplo concreto: viajar cargando mi maleta de mano hasta el compartimento superior del avión sin pedir ayuda, y sentarme y levantarme del suelo para jugar con mis nietos o arreglar el jardín sin dolor lumbar."
            solutionExplanation="Traducir la longevidad a escenas reales de tu vida futura da propósito claro a cada sesión semanal de fuerza y caminata."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-01" accentColor="emerald" objective="Orientas tus hábitos hacia autonomía física y cognitiva medible." />

          {/* CAP 2 */}
          <h2 id="piramide-evidencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 2. La pirámide real de evidencia en longevidad: fundamentos antes de modas
          </h2>
          <p>
            El sector comercial del biohacking tiende a invertir la pirámide científica por una razón económica muy simple: nadie gana grandes márgenes vendiéndote ocho horas de sueño, caminatas rápidas a mediodía, lentejas o dejar de fumar. En cambio, las cápsulas &quot;antiedad&quot; de 90 dólares, las luces especiales y los análisis epigenéticos frecuentes generan suscripciones muy rentables aunque su respaldo en humanos sanos sea todavía débil o inexistente.
          </p>
          <p>
            Cuando ordenamos todas las intervenciones disponibles según la solidez de los ensayos clínicos y las cohortes humanas de larga duración, aparece una distribución contundente: alrededor del <strong>85 % del beneficio real comprobado</strong> proviene de seis hábitos accesibles (entrenamiento de fuerza, capacidad aeróbica, sueño regular de 7–8 horas, alimentación rica en comida entera, ausencia de tabaco/exceso de alcohol y medicina preventiva básica). Un segundo escalón (~12 %) agrupa optimizadores útiles en casos concretos —como corregir un déficit analítico de vitamina D o B12, usar creatina monohidrato o practicar sauna moderada si eres apto—.
          </p>
          <p>
            La regla de oro para tu presupuesto y tu atención es directa: <strong>domina la base antes de financiar la punta</strong>. Invertir tiempo y dinero en el 3 % experimental mientras descuidas el sueño o el entrenamiento semanal no solo desperdicia recursos, sino que con frecuencia alimenta ansiedad por los datos sin mejorar un solo marcador clínico importante.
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
                  <td className="p-4 text-slate-700">Fuerza, aeróbico, sueño 7–8 h, comida real, no fumar, prevención médica</td>
                  <td className="p-4 text-emerald-700 font-semibold">Muy alta (décadas de ensayos y cohortes)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Optimizadores útiles (~12 %)</td>
                  <td className="p-4 text-slate-700">Sauna moderada, vitamina D/B12 si déficit, creatina, gestión del estrés</td>
                  <td className="p-4 text-slate-700">Moderada a alta en contextos definidos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Experimental / Ruido (~3 %)</td>
                  <td className="p-4 text-slate-700">Suplementos &apos;antiedad&apos; en ratones, péptidos no aprobados, tests varios</td>
                  <td className="p-4 text-rose-700 font-semibold">Baja, preliminar o con riesgos sin evaluar</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Regla de asignación inteligente de presupuesto y tiempo en salud"
            subtitle="Ordena tus recursos según el retorno clínico real demostrado en humanos."
            duration="15 min de auditoría"
            intensity="Criterio práctico"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Prioridad 1: financia primero el Nivel 1",
                detail: "Comida fresca de calidad, calzado cómodo o acceso a entrenamiento de fuerza, descanso adecuado (cortinas opacas, buen colchón) y revisión médica periódica."
              },
              {
                label: "Prioridad 2: audita los datos que realmente accionas",
                detail: "Un reloj o anillo inteligente solo aporta valor si te ayuda a ajustar hábitos básicos; si revisar puntuaciones de sueño cada mañana te genera ansiedad, desactiva alertas innecesarias."
              },
              {
                label: "Prioridad 3: evalúa el Nivel 2 solo tras 6 meses de constancia",
                detail: "Cuando duermes bien y entrenas de forma regular, tiene sentido revisar con tu médico posibles déficits analíticos o complementos seguros como la creatina."
              }
            ]}
            note="La pregunta filtro ante cualquier compra de longevidad es sencilla: ¿qué ensayo controlado en humanos demuestra que esto supera a dormir una hora más o entrenar fuerza dos veces por semana?"
          />
          <MythVsEvidenceCard
            title="Compensar cinco horas de sueño con suplementos 'mitocondriales' y wearables"
            mythLabel="Inversión de la pirámide"
            myth="«Gasto 200 dólares al mes en suplementos mitocondriales y dispositivos de medición mientras duermo 5,5 horas y paso toda la semana sentado.»"
            consequence="Medir compulsivamente sin corregir los pilares básicos genera fatiga mental y ortorexia tecnológica, mientras el déficit crónico de sueño y el sedentarismo siguen dañando el sistema cardiovascular."
            evidenceLabel="Evidencia clínica sólida"
            evidence="Dominar los cinco hábitos gratuitos o asequibles de la base durante seis meses continuos mejora la presión arterial, la sensibilidad a la insulina, el estado de ánimo y la energía mucho más que cualquier combinación de cápsulas."
            explanation="Ningún compuesto comercial puede replicar la cascada hormonal, neurológica y reparadora del sueño profundo ni de la contracción muscular regular."
            source="Consenso de medicina del estilo de vida y prevención cardiovascular (AHA / OMS)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Haz inventario de lo que gastaste el último trimestre en suplementos, apps o gadgets de salud y clasifica qué porcentaje correspondió al Nivel 1 frente al Nivel 3."
            ]}
            solutionText="Si descubres que dedicas más dinero a botes experimentales sin déficit comprobado que a alimentos frescos, entrenamiento de fuerza o chequeo médico anual, redirige ese presupuesto hoy hacia la base de la pirámide."
            solutionExplanation="Alinear tu dinero y tu atención con la evidencia elimina ruido comercial y acelera resultados tangibles."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-02" accentColor="emerald" objective="Priorizas intervenciones con evidencia clínica sólida en humanos." />

          {/* CAP 3 */}
          <h2 id="biologia-envejecimiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Microscope className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Biología del envejecimiento: inflamación crónica, mitocondrias e insulina
          </h2>
          <p>
            La biogerontología moderna describe una docena de &quot;sellos biológicos del envejecimiento&quot; —desde la inestabilidad genómica y el acortamiento telomérico hasta la senescencia celular y la alteración de la autofagia—. Aunque en laboratorio parezcan procesos lejanos y complejos, en la práctica clínica cotidiana casi todos convergen en <strong>tres ejes fisiológicos altamente modulables</strong> mediante hábitos seguros.
          </p>
          <p>
            El primer eje es la <strong>salud mitocondrial</strong>: tus mitocondrias son las centrales que convierten sustratos en energía usable (ATP). La inactividad física reduce su número y eficiencia, mientras que el ejercicio aeróbico sostenido estimula directamente la biogénesis mitocondrial y el reciclaje de orgánulos envejecidos (mitofagia). El segundo eje es la <strong>sensibilidad a la insulina</strong>: el músculo esquelético es el mayor reservorio captador de glucosa del cuerpo; mantenerlo activo y caminar 10–15 minutos tras las comidas principales permite captar glucosa incluso con menor demanda de insulina pancreática.
          </p>
          <p>
            El tercer eje es el <strong>inflammaging</strong>, ese aumento progresivo de inflamación crónica de bajo grado ligado a la adiposidad visceral, el sueño fragmentado, el tabaquismo y las dietas bajas en fibra. Cuando mejoras estos tres ejes a la vez mediante movimiento, comida entera y descanso, actúas simultáneamente sobre docenas de vías celulares sin necesidad de exponerte a fármacos experimentales.
          </p>
          <ProtocolCard
            title="Tres palancas biológicas cotidianas sin fármacos experimentales"
            subtitle="Cómo activar mitocondrias, sensibilidad a la insulina y control inflamatorio cada día."
            duration="Integrado en tu rutina"
            intensity="Base fisiológica"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Estímulo mitocondrial: aeróbico regular + fuerza",
                detail: "Acumular ≥ 150 minutos semanales a ritmo moderado más 2–3 sesiones de fuerza estimula la creación y renovación de mitocondrias musculares."
              },
              {
                label: "Sensibilidad a la insulina: paseo postprandial de 10–15 minutos",
                detail: "Caminar suavemente después de la comida más abundante del día activa transportadores musculares GLUT4 y amortigua el pico de glucosa.",
                cue: "Incluso recoger la mesa de pie y dar una vuelta a la manzana produce un efecto medible."
              },
              {
                label: "Control de inflammaging: fibra, omega-3, sueño y cero tabaco",
                detail: "Sostener 25–35 g de fibra diaria, pescado azul o frutos secos, 7–8 horas de sueño y evitar el humo del tabaco calma la inflamación basal."
              }
            ]}
            note="La autofagia fisiológica no requiere ayunos extremos peligrosos: el ejercicio físico regular y el descanso nocturno adecuado ya son potentes inductores seguros."
          />
          <MythVsEvidenceCard
            title="Buscar atajos farmacológicos fuera de indicación para 'simular' ejercicio"
            mythLabel="Atajo arriesgado"
            myth="«Prefiero conseguir fármacos metabólicos o compuestos experimentales sin diagnóstico médico para imitar las vías celulares del ejercicio sin entrenar.»"
            consequence="Te expones a efectos adversos reales, interacciones y pérdida de masa muscular sin replicar jamás las adaptaciones cardiovasculares, óseas, neurológicas y anímicas del movimiento."
            evidenceLabel="Evidencia en biología humana"
            evidence="El ejercicio físico regular actúa simultáneamente sobre el corazón, el cerebro, el hueso, el músculo, la microbiota y la sensibilidad a la insulina; no existe ninguna molécula capaz de sustituirlo. Cualquier fármaco metabólico debe reservarse para indicaciones médicas claras bajo prescripción."
            explanation="En fisiología humana el movimiento es una señal sistémica irremplazable que coordina todos los órganos a la vez."
            source="Cell / Hallmarks of Aging (López-Otín et al.) y revisiones sobre ejercicio como intervención geroprotectora."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Incorpora durante cinco días de esta semana un paseo tranquilo de 10 a 15 minutos justo después de tu comida principal más abundante."
            ]}
            solutionText="Si trabajas en oficina o en casa, agenda un bloque de 12 minutos tras comer para salir a caminar por la manzana o hacer llamadas de pie caminando antes de volver a sentarte."
            solutionExplanation="Es uno de los hábitos de coste cero con mejor relación entre mínimo esfuerzo y mejora del control glucémico postprandial."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-03" accentColor="emerald" objective="Conectas mecanismos celulares básicos con palancas cotidianas seguras." />

          {/* CAP 4 */}
          <h2 id="vo2max-zona-2" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Capacidad cardiorrespiratoria (VO2 Max y Zona 2) como predictor clínico
          </h2>
          <p>
            Si tuvieras que elegir un único marcador físico que prediga con mayor fuerza la supervivencia a largo plazo y la autonomía en la vejez, la evidencia clínica apunta de forma reiterada a la <strong>capacidad cardiorrespiratoria (VO2 Max)</strong>. En grandes cohortes médicas (incluidos estudios sobre más de 120.000 pacientes evaluados en prueba de esfuerzo), pasar simplemente del cuartil más bajo de forma aeróbica a un nivel medio-alto se asocia con reducciones muy marcadas de mortalidad por cualquier causa, superiores en magnitud a muchos factores tradicionales aislados.
          </p>
          <p>
            La manera más sostenible y segura de elevar y mantener tu VO2 Max durante décadas sigue un principio conocido en fisiología del entrenamiento como distribución <strong>80/20</strong>: alrededor del 80 % de tu tiempo cardiovascular semanal en <strong>Zona 2</strong> —un ritmo aeróbico continuo, moderado y sostenible donde mejoras la eficiencia mitocondrial y la densidad capilar sin lesionarte— complementado con dosis breves y progresivas de intensidad algo mayor (1 sesión semanal adaptada) una vez construida la base y siempre que seas apto médicamente.
          </p>
          <p>
            No hace falta comprar un laboratorio de lactato ni obsesionarse con un pulsómetro para encontrar tu Zona 2. La prueba más práctica y gratuita es el <strong>Talk Test (prueba del habla)</strong>: vas al ritmo adecuado cuando puedes mantener una conversación en frases cortas ligeramente entrecortadas por la respiración, pero no podrías cantar cómodamente ni te quedas sin aliento tras tres palabras.
          </p>
          <FormulaCard
            title="Estimación orientativa de pulso en Zona 2 (Tanaka + Karvonen)"
            accentColor="emerald"
            formula="FC máx ≈ 208 − (0,7 × edad)   →   Zona 2 ≈ FC reposo + (FC máx − FC reposo) × 0,60 a 0,70"
            variables={[
              { symbol: "FC máx", label: "Frecuencia cardíaca máxima estimada según la fórmula de Tanaka (más precisa que 220 − edad)." },
              { symbol: "FC reposo", label: "Pulsaciones por minuto medidas al despertar, tranquilo y antes de levantarte." },
              { symbol: "Reserva FC", label: "Diferencia entre FC máx y FC reposo; refleja tu margen cardíaco usable." },
              { symbol: "Talk Test", label: "Valida siempre la cifra con sensaciones: respiración nasal o frases cortas fluidas." }
            ]}
            example={{
              title: "Ejemplo resuelto: adulto sano de 38 años con 60 ppm en reposo",
              inputs: ["Edad: 38 años", "FC reposo: 60 ppm", "Rango: 60 % – 70 % de reserva"],
              calculation: "FC máx = 208 − (0,7 × 38) = 181,4 ppm.\nReserva = 181,4 − 60 = 121,4 ppm.\nLímite inferior = 60 + (121,4 × 0,60) ≈ 133 ppm.\nLímite superior = 60 + (121,4 × 0,70) ≈ 145 ppm.",
              result: "Rango orientativo Zona 2: 133 – 145 ppm (confirmar con Talk Test)"
            }}
            takeaway="Si tomas betabloqueantes u otra medicación que altere la frecuencia cardíaca, guíate por el Talk Test y la escala de esfuerzo percibido junto a tu médico."
          />
          <ProtocolCard
            title="Progresión aeróbica segura en 6 semanas si partes desde cero"
            subtitle="Cómo llegar a los 150 minutos semanales recomendados por la OMS sin molestias articulares."
            duration="6 semanas"
            intensity="Progresión gradual"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Semanas 1–2: caminata a paso vivo 20 minutos, 4 días/semana",
                detail: "Total 80 min/semana. Elige terreno llano, calzado cómodo y mantén ritmo en el que puedas hablar en frases cortas.",
                cue: "Si prefieres bici estática, elíptica o natación suave, sirven exactamente igual."
              },
              {
                label: "Semanas 3–4: amplía a 30 minutos, 4 días/semana",
                detail: "Total 120 min/semana. Mantén constancia antes de subir velocidad; busca terminar con sensación de energía, no agotado."
              },
              {
                label: "Semanas 5–6: consolida 35–40 minutos, 4 días/semana (≥ 150 min)",
                detail: "Alcanzas la base cardiovascular recomendada. Puedes distribuirlo en 3 sesiones entre semana + 1 caminata más larga el fin de semana."
              },
              {
                label: "Desde el mes 3 (opcional si eres apto): añade 1 sesión breve más exigente",
                detail: "Por ejemplo, 4 repeticiones de 2–3 minutos caminando rápido cuesta arriba o en bici a ritmo intenso recuperando 2–3 minutos suaves entre cada bloque."
              }
            ]}
            note="Consulta previamente con tu médico antes de iniciar intervalos intensos si llevas años sedentario, superas los 45–50 años con factores de riesgo o presentas síntomas torácicos."
          />
          <MythVsEvidenceCard
            title="Entrenar todos los días al límite de pulsaciones ('sin dolor no hay mejora')"
            mythLabel="Exceso habitual de inicio"
            myth="«Paso de no hacer nada a salir a correr cinco días por semana al máximo de pulsaciones hasta quedar exhausto cada vez.»"
            consequence="Sobrecarga tendones y rodillas, acumula fatiga nerviosa y suele terminar en lesión o abandono total al cabo de tres o cuatro semanas."
            evidenceLabel="Fisiología del entrenamiento aeróbico"
            evidence="Acumular alrededor del 80 % del volumen semanal en intensidad moderada conversacional (Zona 2) y reservar solo un pequeño porcentaje a esfuerzos más intensos construye mejor base mitocondrial y permite entrenar de forma continua durante décadas."
            explanation="La consistencia a lo largo de cientos de semanas genera adaptaciones cardiovasculares muy superiores a los picos breves seguidos de lesiones."
            source="Directrices de la OMS sobre actividad física y estudios clínicos de VO2 Max (JAMA Network Open, Mandsager et al.)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Suma los minutos reales de actividad aeróbica moderada que acumulaste los últimos 7 días y diseña un incremento manejable del 15–20 % si quedaste por debajo de 150 minutos."
            ]}
            solutionText="Distribución muy fácil de encajar en cualquier agenda laboral: tres caminatas rápidas o sesiones de bici de 35 minutos (lunes, miércoles y viernes) más un paseo largo de 45 minutos el sábado suman exactamente 150 minutos."
            solutionExplanation="Dividir el objetivo semanal en bloques de 30–40 minutos elimina la excusa de la falta de tiempo."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-04" accentColor="emerald" objective="Construyes capacidad aeróbica sostenible mediante Zona 2 y progresión prudente." />

          {/* CAP 5 */}
          <h2 id="fuerza-y-masa-muscular" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Dumbbell className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Masa muscular, fuerza de agarre y densidad ósea para autonomía futura
          </h2>
          <p>
            Aunque caminar y mejorar tu capacidad aeróbica resultan esenciales, el cardio suave por sí solo no detiene la <strong>sarcopenia</strong> (pérdida progresiva de masa y potencia muscular) ni ofrece suficiente carga mecánica para frenar la <strong>osteopenia</strong> en caderas y columna vertebral. El hueso es un tejido vivo que se remodela en respuesta a la tensión muscular y a cargas controladas; sin ese estímulo, se debilita con el paso de las décadas y eleva el riesgo de fracturas incapacitantes.
          </p>
          <p>
            En epidemiología clínica, indicadores tan simples como la <strong>fuerza de agarre</strong> medida con dinamómetro o la velocidad al levantarse cinco veces de una silla se correlacionan estrechamente con menor riesgo de hospitalización y mayor supervivencia funcional. No porque apretar una mano sea mágico en sí mismo, sino porque refleja el estado global de tu musculatura y de tu sistema neuromuscular.
          </p>
          <p>
            La buena noticia es que no necesitas vivir en el gimnasio ni levantar cargas extremas para obtener la mayor parte del beneficio protector: <strong>dos o tres sesiones semanales de 35–45 minutos</strong> trabajando los cinco patrones humanos fundamentales (empuje, tracción, rodilla/sentadilla, bisagra de cadera y estabilidad/porte de cargas) con técnica limpia y progresión gradual bastan para transformar tu salud osteomuscular.
          </p>
          <ProtocolCard
            title="Rutina mínima funcional de fuerza (2 días/semana, cuerpo completo)"
            subtitle="Cubre los 5 patrones esenciales en 35–40 minutos en casa o en gimnasio."
            duration="35–40 min • 2 veces/sem"
            intensity="Moderada con técnica limpia"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "1. Dominante de rodilla (Sentadilla)",
                detail: "3 series de 8–12 repeticiones de sentadilla a silla, sentadilla goblet con mancuerna o zancadas controladas.",
                cue: "Baja despacio en 2–3 segundos manteniendo las rodillas alineadas con los pies."
              },
              {
                label: "2. Empuje de tren superior",
                detail: "3 series de 8–12 repeticiones de flexiones inclinadas apoyando manos en encimera/banco o press con mancuernas."
              },
              {
                label: "3. Bisagra de cadera (Cadena posterior)",
                detail: "3 series de 10–12 repeticiones de puente de glúteo en suelo o peso muerto rumano ligero con mancuernas."
              },
              {
                label: "4. Tracción de espalda",
                detail: "3 series de 8–12 repeticiones de remo con banda elástica, remo con mancuerna apoyado en banco o jalón."
              },
              {
                label: "5. Estabilidad de tronco y fuerza de agarre",
                detail: "2–3 series de plancha frontal controlada (20–40 seg) + caminata de granjero cargando una bolsa o mancuerna firme en cada mano durante 30–40 segundos."
              }
            ]}
            note="Deja siempre 2–3 repeticiones en reserva (sensación de esfuerzo claro pero con técnica impecable) y descansa 60–90 segundos entre series."
          />
          <MythVsEvidenceCard
            title="Hacer solo cardio suave durante años olvidando el entrenamiento de fuerza"
            mythLabel="Rutina incompleta"
            myth="«Camino todos los días cuarenta minutos despacio, así que ya cubro todo el ejercicio necesario y no necesito levantar pesas ni hacer fuerza.»"
            consequence="Sin estímulo de resistencia progresiva para piernas, glúteos, espalda y agarre, la pérdida de masa muscular y densidad mineral ósea sigue avanzando silenciosamente año tras año."
            evidenceLabel="Consenso OMS y medicina deportiva"
            evidence="Las guías internacionales recomiendan explícitamente combinar ≥ 150 minutos de actividad aeróbica con al menos 2 días semanales de fortalecimiento muscular de grandes grupos para proteger independencia, hueso y metabolismo."
            explanation="Fuerza más capacidad aeróbica forman una pareja insustituible: el cardio cuida el motor y los vasos; la fuerza protege el chasis, el hueso y la glucosa."
            source="Organización Mundial de la Salud — Directrices de actividad física y comportamiento sedentario."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Bloquea ahora en tu calendario dos huecos fijos de 35 minutos esta semana (por ejemplo martes y viernes) para ejecutar los cinco patrones básicos con una carga que controles con soltura."
            ]}
            solutionText="Si empiezas desde cero, realiza solo 2 series por ejercicio la primera semana priorizando control al bajar y respiración fluida; a partir de la segunda semana sube a 3 series y aumenta ligeramente la resistencia solo cuando hagas 12 repeticiones limpias."
            solutionExplanation="Entrenar lejos de lesiones te permite sumar más de cien sesiones al año, que es donde sucede la verdadera remodelación muscular y ósea."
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
            El sueño no es tiempo pasivo perdido, sino el turno nocturno de mantenimiento biológico más complejo de tu cuerpo. Durante el <strong>sueño profundo de ondas lentas</strong> se libera gran parte de la hormona de crecimiento implicada en la reparación tisular y se activa el <strong>sistema glinfático</strong>, que limpia desechos metabólicos acumulados en el tejido cerebral durante la vigilia; durante la fase <strong>REM</strong> se consolidan recuerdos complejos y se calibra la regulación emocional.
          </p>
          <p>
            Tu reloj circadiano central (ubicado en el núcleo supraquiasmático del hipotálamo) se sincroniza principalmente mediante dos señales ambientales: la <strong>luz natural intensa por la mañana</strong> y una <strong>hora de despertar consistente</strong>. Salir al exterior durante 10 a 20 minutos poco después de levantarte —incluso en días nublados, cuando la luz exterior supera varias veces la intensidad de una bombilla doméstica— frena la melatonina matinal y programa su liberación de forma natural unas 14–16 horas más tarde.
          </p>
          <p>
            Por la noche, el organismo necesita una pista de aterrizaje fisiológica para descender ligeramente su temperatura central y reducir la activación simpática. Aplicar una <strong>regla sencilla 3-2-1</strong> (terminar cenas copiosas ≥ 3 horas antes, cerrar temas laborales ≥ 2 horas antes y atenuar luces y pantallas brillantes ≥ 1 hora antes) junto con un dormitorio fresco (~18–20 °C) y oscuro mejora tanto la latencia como la continuidad del descanso sin depender de medicación.
          </p>
          <ProtocolCard
            title="Protocolo circadiano en 4 anclas de coste cero"
            subtitle="Sincroniza tu reloj biológico para consolidar 7–8 horas de sueño reparador."
            duration="Rutina diaria 24 h"
            intensity="Alto impacto"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Ancla 1: hora de despertar estable (variación ≤ 45 min)",
                detail: "Mantén un horario de despertar parecido entre semana y fines de semana para evitar el desfase circadiano del domingo por la noche."
              },
              {
                label: "Ancla 2: luz natural exterior temprana (10–20 minutos)",
                detail: "Sal a la calle, terraza o ventana abierta en la primera hora tras despertar (sin mirar directamente al sol).",
                cue: "Combinarlo con una caminata breve matinal ancla el reloj biológico con mayor fuerza."
              },
              {
                label: "Ancla 3: ventana de corte de cafeína y cenas ligeras",
                detail: "Evita cafeína en las 8–10 horas previas a dormir (para muchos, última taza al mediodía) y termina la cena al menos 2–3 horas antes de acostarte."
              },
              {
                label: "Ancla 4: dormitorio fresco (~18–20 °C), oscuro y sin pantallas",
                detail: "Usa luces cálidas tenues durante los últimos 60 minutos y deja el teléfono cargando fuera del alcance de la cama."
              }
            ]}
            note="Si sufres ronquidos intensos con pausas respiratorias, somnolencia diurna severa o insomnio crónico persistente, acude a valoración médica o unidad del sueño."
          />
          <MythVsEvidenceCard
            title="Dormir cinco horas entre semana y 'recuperar' el sábado hasta mediodía"
            mythLabel="Jet lag social habitual"
            myth="«De lunes a viernes me levanto a las 06:30 durmiendo cinco horas y media, y luego el sábado y el domingo duermo hasta las 11:30 para compensar la deuda.»"
            consequence="Desplazar cinco horas el despertar cada fin de semana descoordina el reloj circadiano igual que volar a otro huso horario cada viernes, provocando insomnio el domingo por la noche y cansancio el lunes."
            evidenceLabel="Evidencia en cronobiología"
            evidence="Mantener una hora de despertar estable (variación ≤ 45–60 minutos) y proteger ≥ 7 horas entre semana preserva la arquitectura del sueño. Tras una noche puntual mala, conviene más una siesta corta temprana (≤ 25 minutos antes de las 15:00) y acostarse algo antes la noche siguiente."
            explanation="El reloj biológico se regula por regularidad de señales de luz y despertar, no como una cuenta bancaria que se compensa en bloque cada siete días."
            source="American Academy of Sleep Medicine (AASM) y revisiones sobre regularidad del sueño y riesgo cardiometabólico."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Configura hoy una alarma suave 45 minutos antes de tu hora objetivo de dormir como señal fija para bajar luces, cerrar pantallas laborales y preparar el descanso."
            ]}
            solutionText="Ejemplo: si buscas dormir a las 23:00, pon un recordatorio a las 22:15 llamado 'Pista de aterrizaje' para dejar el portátil, poner luz cálida y leer en papel o preparar la ropa del día siguiente."
            solutionExplanation="El sueño no se activa como un interruptor instantáneo; necesita una transición tranquila y repetible cada noche."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-06" accentColor="emerald" objective="Alineas reloj biológico con luz diurna, frescor y horarios estables." />

          {/* CAP 7 */}
          <h2 id="nutricion-metabolica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Nutrición para salud metabólica, proteína adecuada y fibra protectora
          </h2>
          <p>
            En longevidad abundan dos extremos igual de poco prácticos: vivir contando cada caloría en una aplicación o abrazar dietas restrictivas de moda que prometen activar genes de longevidad a base de pasar hambre continua. En humanos adultos, una nutrición orientada a salud funcional durante décadas se apoya en cuatro columnas simples que protegen a la vez el metabolismo y la estructura muscular.
          </p>
          <p>
            Primera columna: <strong>proteína suficiente y repartida</strong> (en torno a 1,2–1,6 g por kilo de peso corporal de referencia al día en adultos sanos activos, ajustando con tu médico si existe enfermedad renal), fundamental para contrarrestar la resistencia anabólica asociada a la edad. Segunda columna: <strong>fibra abundante (25–35 g/día)</strong> procedente de legumbres, verduras, fruta entera y granos integrales, que mejora el perfil lipídico, nutre la microbiota y modula la inflamación.
          </p>
          <p>
            Tercera columna: <strong>grasas insaturadas de alta calidad</strong> (aceite de oliva virgen extra, frutos secos al natural y pescado azul pequeño). Cuarta columna: <strong>evitar la sobrealimentación crónica de ultraprocesados y azúcares líquidos</strong>, sin necesidad de caer en déficits calóricos extremos que destruyan músculo y hueso. El modelo visual del plato —medio plato de vegetales variados, un cuarto de proteína limpia y un cuarto de carbohidrato entero o legumbre con AOVE— resuelve el 90 % de las decisiones diarias sin estrés matemático.
          </p>
          <ProtocolCard
            title="Cuatro pilares diarios de nutrición para salud metabólica y muscular"
            subtitle="Una pauta clara y sostenible para cuidar masa magra, glucosa y lípidos durante décadas."
            duration="En tus comidas diarias"
            intensity="Base metabólica"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Asegura proteína visible en las tres comidas principales",
                detail: "Repartir 25–35 g de proteína de calidad por comida (legumbres, pescado, huevos, tofu, yogur natural o aves frescas) favorece la síntesis muscular mucho mejor que concentrarla solo en la cena."
              },
              {
                label: "Llega a 25–35 g de fibra diaria mediante plantas enteras",
                detail: "Incluye verduras en comida y cena, 3–4 raciones semanales de legumbres, 2–3 piezas de fruta entera y granos integrales.",
                cue: "Sube la fibra de forma progresiva con buena hidratación."
              },
              {
                label: "Usa grasas vírgenes como base cotidiana",
                detail: "Aceite de oliva virgen extra para aliñar y cocinar a fuego medio, un puñado diario de nueces o almendras y pescado azul pequeño 2–3 veces por semana."
              },
              {
                label: "Aplica la proporción visual del plato metabólico",
                detail: "50 % verduras variadas + 25 % proteína de calidad + 25 % grano entero, legumbre o tubérculo, minimizando refrescos azucarados y carnes procesadas."
              }
            ]}
            note="Si deseas profundizar en recetas y compras prácticas, revisa nuestras guías complementarias de Alimentación Saludable y Nutrición Anti-inflamatoria."
          />
          <MythVsEvidenceCard
            title="Aplicar restricción calórica agresiva continua para 'vivir más años'"
            mythLabel="Extrapolar estudios en roedores"
            myth="«Mantengo dietas muy bajas en calorías y proteína durante meses porque en ratones de laboratorio comer mucho menos alargó la vida.»"
            consequence="En humanos adultos, especialmente a partir de los 45–50 años, el déficit energético agresivo y pobre en proteína acelera la pérdida de masa muscular, debilita la densidad ósea, altera hormonas tiroideas y empeora la recuperación ante infecciones o caídas."
            evidenceLabel="Evidencia en longevidad humana"
            evidence="Evitar el exceso crónico de ultraprocesados y mantener un peso saludable preservando siempre la masa muscular, la fuerza y todos los micronutrientes ofrece mucho mejor pronóstico funcional que la restricción severa."
            explanation="Un cuerpo frágil con poca reserva muscular y ósea envejece peor, incluso si su peso en la báscula es bajo."
            source="Revisiones clínicas sobre restricción calórica, proteína en envejecimiento y prevención de fragilidad (AJCN / ESPEN)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Revisa tus últimos tres desayunos y comidas principales: comprueba si incluyeron una fuente clara de proteína real y al menos una porción generosa de verdura o legumbre, y planifica una mejora sencilla para mañana."
            ]}
            solutionText="Ajuste frecuente de alto impacto: pasar de un desayuno solo de café y pan blanco a huevos revueltos con espinacas y pan integral, o a yogur natural/proteico con avena, fruta entera y nueces."
            solutionExplanation="Empezar el día con proteína y fibra mejora la saciedad durante horas y facilita llegar a tu objetivo diario sin esfuerzo."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-07" accentColor="emerald" objective="Aplicas nutrición protectora que conserva músculo sin restricciones extremas." />

          {/* CAP 8 */}
          <h2 id="hormesis-segura" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Hormesis moderada y segura: calor (sauna), frío controlado y límites
          </h2>
          <p>
            El concepto de <strong>hormesis</strong> describe un fenómeno biológico real: una dosis breve, moderada y controlada de estrés físico —seguida de recuperación suficiente— induce una adaptación que deja al organismo ligeramente más resistente. El ejemplo más potente y seguro de hormesis no es un baño de hielo, sino el propio <strong>ejercicio físico regular</strong>.
          </p>
          <p>
            En torno al calor pasivo, varias cohortes observacionales finlandesas han asociado el uso frecuente de <strong>sauna moderada</strong> (2 a 4 sesiones semanales de 15–20 minutos en adultos sanos bien hidratados) con mejor salud vascular y menor mortalidad cardiovascular. Aunque parte de esa asociación puede reflejar otros hábitos saludables y descanso social, es un complemento agradable si cuentas con buena salud cardiovascular y nunca se combina con alcohol.
          </p>
          <p>
            Con el <strong>frío controlado</strong> conviene separar los datos del espectáculo viral. Terminar la ducha con 30–60 segundos de agua fresca puede aportar una sensación temporal de alerta y vigor sin necesidad de sumergirse en tinas heladas extremas. Sin embargo, los ensayos muestran un matiz importante: la inmersión en agua muy fría inmediatamente después de entrenar fuerza puede atenuar ligeramente las señales celulares de hipertrofia muscular, por lo que conviene separarla al menos cuatro horas o dejarla para otro día. Además, tanto el calor intenso como el choque térmico frío requieren precaución o consulta médica previa ante hipertensión no controlada, arritmias, cardiopatías o embarazo.
          </p>
          <ProtocolCard
            title="Pautas prudentes para sauna y exposición moderada al frío"
            subtitle="Solo para personas sanas sin contraindicaciones médicas y siempre sobre una base descansada."
            duration="10–20 min (calor) / 30–90 s (frío)"
            intensity="Opcional • Nivel 2"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Sauna moderada: empieza suave e hidrátate bien",
                detail: "Comienza con 8–10 minutos y progresa gradualmente hacia 15–20 minutos según tolerancia; bebe agua con electrolitos antes y después.",
                cue: "Regla innegociable: cero alcohol antes o durante la sauna."
              },
              {
                label: "Frío moderado: ducha fresca antes que inmersiones extremas",
                detail: "30 a 90 segundos de agua fresca controlando una exhalación lenta bastan para entrenar tolerancia sin el riesgo del choque térmico helado en solitario."
              },
              {
                label: "Separa el agua muy fría del entrenamiento de fuerza",
                detail: "Si tu objetivo es ganar o preservar masa muscular, deja pasar ≥ 4 horas tras las pesas antes de una inmersión fría intensa o hazla en días de descanso."
              },
              {
                label: "Detente de inmediato ante cualquier señal de alerta",
                detail: "Sal de la sauna o del agua fría ante mareo, opresión torácica, palpitaciones anómalas o escalofríos prolongados."
              }
            ]}
            note="Recuerda que la exposición térmica pertenece al Nivel 2 de la pirámide: suma solo cuando el sueño, la fuerza y la alimentación ya están cuidados."
          />
          <MythVsEvidenceCard
            title="Apilar baños helados largos tras noches de insomnio pensando que 'más estrés es mejor'"
            mythLabel="Falsa hormesis"
            myth="«He dormido cinco horas, voy en ayunas largas y después de un entrenamiento duro me meto diez minutos en agua a 4 °C para volverme más fuerte.»"
            consequence="La curva hormética es bifásica: sumar múltiples estresores intensos sin recuperación rebasa la capacidad adaptativa, eleva fatiga crónica, debilita la inmunidad y aumenta el riesgo cardiovascular."
            evidenceLabel="Fisiología de la adaptación"
            evidence="Un estímulo hormético solo produce beneficio cuando la dosis es moderada y el organismo está descansado para recuperarse después. Tras una noche mala, la intervención más inteligente es dormir, hidratarse y moverse suave."
            explanation="El cuerpo no se fortalece durante el estrés, sino durante la recuperación posterior a un estímulo bien dosificado."
            source="Revisiones sobre inmersión en frío e hipertrofia (Journal of Physiology, Roberts et al.) y cohortes de sauna finlandesas (JAMA Internal Medicine)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Si estás sano y te apetece probar una exposición térmica segura, finaliza tu ducha habitual con 20–30 segundos de agua fresca manteniendo respiraciones nasales tranquilas con exhalación lenta."
            ]}
            solutionText="No hace falta sufrir ni temblar: busca una temperatura fresca que te obligue a controlar la respiración sin jadeo brusco, y consulta primero con tu médico si tienes cualquier antecedente cardiovascular."
            solutionExplanation="La exposición suave y controlada respeta el principio de progresión sin exponerte a riesgos innecesarios."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-08" accentColor="emerald" objective="Aplicas estímulos térmicos con prudencia y respeto por contraindicaciones." />

          {/* CAP 9 */}
          <h2 id="biomarcadores-clinicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Microscope className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Prevención médica y biomarcadores básicos que sí aportan valor real
          </h2>
          <p>
            En el ecosistema de la longevidad es frecuente ver anuncios de paneles privados con cien biomarcadores exóticos que cuestan varios cientos de euros, mientras mucha gente desconoce su propia tensión arterial en reposo o lleva tres años sin una analítica preventiva estándar. La realidad epidemiológica es contundente: la <strong>medicina preventiva clásica bien ejecutada</strong> salva infinitamente más años de vida saludable que los tests comerciales experimentales.
          </p>
          <p>
            Cuatro bloques sencillos y asequibles concentran el mayor valor clínico temprano porque detectan procesos silenciosos que avanzan durante décadas sin dar síntomas: la <strong>presión arterial medida en calma</strong>, el <strong>perfil lipídico completo junto con ApoB</strong> (que cuenta el número total de partículas potencialmente aterogénicas), el <strong>control glucémico mediante glucosa en ayunas y HbA1c</strong>, y las medidas básicas de adiposidad visceral junto con los <strong>cribados oncológicos indicados por edad y sexo</strong>.
          </p>
          <p>
            Una ventaja enorme de estos marcadores es que permiten observar <strong>tendencias longitudinales</strong> a lo largo de los años con tu médico de cabecera. Detectar a los 40 años que tu HbA1c, tu presión arterial o tu índice cintura-estatura están subiendo poco a poco te otorga margen sobrado para corregir el rumbo con hábitos —y con tratamiento médico cuando esté indicado— mucho antes de que aparezca un evento clínico.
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
                  <td className="p-4 text-slate-700">Control glucémico de 2–3 meses</td>
                  <td className="p-4 text-slate-700">Detecta resistencia a la insulina años antes de diabetes</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Índice cintura/estatura + cribados</td>
                  <td className="p-4 text-slate-700">Grasa visceral + revisiones por edad</td>
                  <td className="p-4 text-emerald-700 font-semibold">Prevención y detección precoz altamente eficaz</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Índice Cintura-Estatura (ICE) para estimar adiposidad visceral"
            accentColor="emerald"
            formula="Índice Cintura-Estatura (ICE) = Perímetro de cintura (cm) / Estatura (cm)"
            variables={[
              { symbol: "Cintura (cm)", label: "Medida con cinta flexible tras una exhalación suave, a la altura media entre última costilla y cresta ilíaca." },
              { symbol: "Estatura (cm)", label: "Tu altura total en centímetros (ejemplo: 175 cm)." },
              { symbol: "ICE < 0,50", label: "Referencia general saludable usada por guías clínicas como NICE (mantener la cintura por debajo de la mitad de la estatura)." },
              { symbol: "ICE ≥ 0,50", label: "Señal temprana de mayor grasa visceral y riesgo cardiometabólico; útil comentarlo en revisión médica." }
            ]}
            example={{
              title: "Ejemplo resuelto: persona de 174 cm con 82 cm de cintura",
              inputs: ["Cintura: 82 cm", "Estatura: 174 cm"],
              calculation: "ICE = 82 / 174 = 0,471",
              result: "ICE = 0,47 (dentro del rango orientativo saludable < 0,50)"
            }}
            takeaway="A diferencia del IMC clásico, el índice cintura-estatura no penaliza tener más masa muscular y detecta antes la acumulación de grasa abdominal."
          />

          <EditorialTemplateCard
            title="Panel anual de analítica y chequeo preventivo para comentar con tu médico"
            category="Prevención médica anual"
            accentColor="emerald"
            template={`GUÍA PARA MI REVISIÓN MÉDICA PREVENTIVA (AÑO: _____)

1. MEDIDAS EN CONSULTA O EN CASA:
   • Promedio de presión arterial en reposo (3 días, sentado 5 min en calma): ____ / ____ mmHg
   • Frecuencia cardíaca en reposo: ____ ppm
   • Perímetro de cintura / Estatura (ICE): ____ cm / ____ cm = ____

2. ANALÍTICA BÁSICA A VALORAR CON MI MÉDICO (frecuencia orientativa 12–24 meses):
   [ ] Hemograma completo y función renal / hepática (creatinina, transaminasas)
   [ ] Perfil lipídico completo (colesterol total, LDL, HDL, triglicéridos) + valorar ApoB y Lp(a) una vez
   [ ] Glucosa en ayunas y Hemoglobina Glicosilada (HbA1c)
   [ ] Vitamina B12, vitamina D, ferritina o TSH según dieta, edad y síntomas clínicos

3. CRIBADOS Y REVISIONES POR EDAD:
   [ ] Revisión odontológica anual (salud periodontal)
   [ ] Revisión visual y auditiva periódica
   [ ] Cribados oncológicos vigentes según edad, sexo e historial familiar`}
            usageTip="Lleva esta hoja a tu médico de atención primaria para decidir juntos qué parámetros tienen verdadero sentido clínico según tu edad, sexo y antecedentes."
          />

          <MythVsEvidenceCard
            title="Autointerpretar analíticas complejas en foros y cambiar pautas sin médico"
            mythLabel="Autodiagnóstico arriesgado"
            myth="«He pagado por un panel privado de 45 biomarcadores y, como dos valores salen un punto fuera de rango, voy a comprar suplementos y ajustar mi medicación según un foro.»"
            consequence="Muchos marcadores oscilan por hidratación, ejercicio intenso el día previo, hora de la extracción o una infección leve; interpretar cifras aisladas sin historial provoca angustia o decisiones peligrosas."
            evidenceLabel="Medicina preventiva inteligente"
            evidence="Guarda tus analíticas ordenadas por fecha para evaluar tendencias a lo largo del tiempo junto a un médico que conozca tu historia clínica, síntomas y medicación actual."
            explanation="El valor diagnóstico no está en acumular cien cifras sueltas, sino en interpretar correctamente las diez que guían decisiones clínicas reales."
            source="U.S. Preventive Services Task Force (USPSTF) y guías NICE sobre cribado y riesgo cardiometabólico."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Comprueba la fecha de tu último chequeo médico preventivo general, calcula tu índice cintura-estatura y agenda revisión con tu médico si llevas más de 1–2 años sin realizarla."
            ]}
            solutionText="Crea hoy una carpeta digital simple llamada 'Salud Preventiva' ordenada por año (2024, 2025, 2026) donde guardes tus informes de laboratorio y tus tomas de tensión arterial en calma."
            solutionExplanation="Ver tus tendencias en una sola carpeta convierte los chequeos rutinarios en prevención verdaderamente personalizada."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-09" accentColor="emerald" objective="Usas marcadores médicos validados y cribados preventivos reales." />

          {/* CAP 10 */}
          <h2 id="reserva-cognitiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Salud cerebral, reserva cognitiva y audición/visión en el envejecimiento
          </h2>
          <p>
            Lo que protege al corazón protege también al cerebro: el encéfalo consume alrededor del 20 % del oxígeno corporal y depende de una red microvascular íntegra para funcionar con claridad durante ocho o nueve décadas. Controlar la hipertensión en la mediana edad, mantener estable la glucosa, no fumar y sostener actividad aeróbica regular —que eleva el flujo sanguíneo cerebral y factores neurotróficos como el BDNF— forman la primera línea real contra el deterioro cognitivo.
          </p>
          <p>
            Junto a la salud vascular, la investigación neurológica destaca el concepto de <strong>reserva cognitiva</strong>: la riqueza y flexibilidad de las redes neuronales que permiten al cerebro compensar el desgaste natural de los años. Esa reserva no se construye repitiendo mecánicamente la misma aplicación de pasatiempos en el teléfono, sino enfrentando al cerebro a <strong>aprendizajes complejos genuinamente nuevos</strong> —un idioma, un instrumento musical, baile coordinado, lectura analítica o una disciplina técnica distinta a tu profesión—.
          </p>
          <p>
            Además, los informes periódicos de la <strong>Comisión Lancet sobre prevención de demencia</strong> subrayan dos factores modificables que suelen pasarse por alto: la <strong>pérdida auditiva no corregida</strong> y los problemas visuales no tratados. Cuando oír conversaciones en grupo exige un esfuerzo constante, el cerebro sufre sobrecarga cognitiva y la persona empieza a aislarse socialmente; revisar audición y vista a tiempo es una de las intervenciones más eficaces y sencillas para proteger tu mente.
          </p>
          <ProtocolCard
            title="Cinco protectores de reserva cognitiva con mayor respaldo científico"
            subtitle="Acciones concretas alineadas con los factores modificables de la Comisión Lancet."
            duration="Hábitos continuos"
            intensity="Prevención neurovascular"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Cuida la salud vascular desde la mediana edad",
                detail: "Mantén presión arterial, colesterol/ApoB y glucosa en rangos saludables con tu médico: la salud arterial cerebral empieza décadas antes de la jubilación."
              },
              {
                label: "Revisa y corrige audición y visión sin postergarlo",
                detail: "Realiza revisiones periódicas y protege tus oídos del ruido excesivo (auriculares a volumen moderado, protección en conciertos)."
              },
              {
                label: "Dedica 2 horas semanales a una habilidad nueva compleja",
                detail: "Elige algo que exija atención activa, memoria y coordinación (idioma, música, baile, carpintería, ajedrez o deportes de raqueta).",
                cue: "Cuando una actividad se vuelve completamente automática, añade un nivel nuevo de reto."
              },
              {
                label: "Combina ejercicio físico, sueño profundo y protección craneal",
                detail: "Usa casco en bicicleta o patinete, entrena fuerza/equilibrio para evitar caídas y protege tus 7–8 horas de sueño."
              },
              {
                label: "Cuida la salud bucodental y la vida social activa",
                detail: "Tratar la inflamación periodontal y mantener conversaciones frecuentes estimula simultáneamente lenguaje, memoria y regulación emocional."
              }
            ]}
            note="Las actividades que unen reto cognitivo + coordinación física + interacción social (como bailar o practicar deportes de raqueta) ofrecen un estímulo cerebral especialmente completo."
          />
          <MythVsEvidenceCard
            title="Ignorar la pérdida auditiva durante años por pudor a usar audífonos"
            mythLabel="Negación muy común"
            myth="«No necesito revisión auditiva; simplemente la gente ya no vocaliza como antes, así que prefiero ir menos a cenas familiares.»"
            consequence="La privación auditiva sostenida reduce la estimulación cortical, dispara la fatiga mental en conversaciones y acelera el aislamiento social, uno de los factores de riesgo más claros de deterioro cognitivo."
            evidenceLabel="Evidencia neurológica (Lancet)"
            evidence="Evaluar la audición a partir de los 45–50 años o ante los primeros signos y corregirla de forma temprana con audífonos modernos discretos protege tanto la participación social como la agilidad cerebral a largo plazo."
            explanation="Escuchar con claridad libera recursos mentales para disfrutar las conversaciones y mantener vivas las conexiones neuronales."
            source="The Lancet Commission on Dementia Prevention, Intervention, and Care (2024)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Elige una habilidad genuinamente desafiante y ajena a tu rutina automática para practicar dos horas a la semana durante los próximos tres meses."
            ]}
            solutionText="Ejemplos de alto valor cognitivo: clases semanales de baile en pareja, aprender un idioma practicando conversación en voz alta o empezar guitarra/piano 20 minutos diarios."
            solutionExplanation="La novedad compleja acompañada de constancia estimula la neuroplasticidad a cualquier edad."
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
            A diferencia de los medicamentos, los suplementos dietéticos no están obligados en la mayoría de países a demostrar eficacia clínica en ensayos humanos ni pureza lote por lote antes de llegar a las estanterías. Por eso el mercado de la longevidad está lleno de frascos costosos respaldados únicamente por estudios en levaduras, gusanos o ratones, o por pequeñas pruebas cortas sin resultados clínicos relevantes en personas sanas.
          </p>
          <p>
            Aplicar escepticismo informado no significa rechazar cualquier suplemento por principio, sino <strong>exigir justificación real</strong>. Corregir una carencia demostrada en analítica (como vitamina D insuficiente o déficit de hierro), cubrir vitamina B12 de forma obligatoria en dietas veganas, valorar omega-3 EPA/DHA si no consumes pescado o utilizar <strong>creatina monohidrato</strong> (3–5 g/día en adultos sanos sin patología renal previa consulta) son ejemplos concretos con respaldo sólido y coste razonable.
          </p>
          <p>
            En el extremo opuesto, moléculas de moda como el resveratrol en megadosis o los precursores caros de NAD+ (NMN/NR) siguen presentando evidencia débil o inconsistente para alargar la vida funcional en humanos sanos. Antes de introducir cualquier cápsula, sométela a cuatro filtros: indicación o déficit real, respaldo en humanos, certificación independiente de pureza (USP, NSF, Informed-Sport) y revisión con tu médico para descartar interacciones hepáticas o farmacológicas.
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
                  <td className="p-4 text-slate-700">B12 obligatoria en dieta vegana; Vit D si déficit analítico confirmado</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Creatina Monohidrato</td>
                  <td className="p-4 text-emerald-700 font-semibold">Muy estudiada en adultos sanos</td>
                  <td className="p-4 text-slate-700">Apoyo a fuerza y masa magra (3–5 g/día); consultar si hay patología renal</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Omega-3 (EPA/DHA)</td>
                  <td className="p-4 text-slate-700 font-semibold">Útil si baja ingesta de pescado</td>
                  <td className="p-4 text-slate-700">Priorizar pescado azul pequeño; suplemento purificado si no lo consumes</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Precursores NAD+ / Resveratrol</td>
                  <td className="p-4 text-amber-700 font-semibold">Débil / inconcluso en longevidad humana</td>
                  <td className="p-4 text-slate-700">Coste alto sin mejora clínica demostrada sobre los hábitos base</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Filtro de seguridad en 4 pasos antes de añadir un suplemento"
            subtitle="Evita gastar dinero innecesario y protege tu hígado y tus riñones."
            duration="5 min antes de comprar"
            intensity="Criterio de seguridad"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "1. Exige motivo concreto o analítica previa",
                detail: "Pregúntate qué déficit confirmado o qué objetivo específico con evidencia en humanos justifica ese producto."
              },
              {
                label: "2. Comprueba sello de pureza independiente",
                detail: "Busca certificaciones de laboratorios terceros (como USP, NSF, Informed-Sport o análisis de metales pesados en aceites de pescado)."
              },
              {
                label: "3. Revisa interacciones con tu médico o farmacéutico",
                detail: "Indispensable si tomas anticoagulantes, antihipertensivos, hipoglucemiantes, estatinas o cualquier tratamiento crónico."
              },
              {
                label: "4. Introduce siempre de uno en uno",
                detail: "Esperar 2–3 semanas antes de añadir otra cosa te permite identificar de inmediato si algo te produce malestar digestivo o no aporta beneficio."
              }
            ]}
            note="Si un bote promete 'rejuvenecer células en 14 días' o esconde las dosis dentro de una 'mezcla patentada', descártalo de inmediato."
          />
          <MythVsEvidenceCard
            title="Copiar 'stacks' de quince cápsulas diarias vistos en redes sociales"
            mythLabel="Polisuplementación sin filtro"
            myth="«Copio la rutina de un influencer de longevidad tomando quince cápsulas de extractos herbales, hongos y antioxidantes cada mañana por si acaso funcionan.»"
            consequence="El consumo simultáneo de múltiples extractos concentrados multiplica el riesgo de toxicidad hepática inducida por hierbas (HILI), interacciones con fármacos y gasto mensual elevado sin beneficio medible."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Una lista mínima —muchas veces cero, o uno o dos suplementos bien justificados por analítica u objetivo claro— comunicada siempre a tu médico es más segura, económica y fácil de evaluar."
            explanation="En biología, añadir compuestos sin necesidad no suma protección infinita; a partir de cierto punto solo añade carga metabólica y ruido."
            source="NIH Office of Dietary Supplements y registros clínicos de hepatotoxicidad por suplementos herbales (DILIN)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si tomas suplementos actualmente, apunta cada producto en una hoja junto a la razón clínica concreta por la que lo tomas y lleva esa lista a tu próxima consulta médica."
            ]}
            solutionText="Revisa especialmente si existen ingredientes duplicados entre multivitamínicos, proteínas enriquecidas y cápsulas sueltas, y elimina todo aquello que no tenga una justificación clara."
            solutionExplanation="Simplificar tu despensa de suplementos ahorra dinero cada mes y reduce riesgos innecesarios."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-11" accentColor="emerald" objective="Aplicas escepticismo sano y filtros de seguridad ante suplementos." />

          {/* CAP 12 */}
          <h2 id="terapias-experimentales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Terapias experimentales, péptidos y relojes biológicos: riesgos y límites
          </h2>
          <p>
            La ciencia básica del envejecimiento atraviesa un momento apasionante en universidades y ensayos clínicos controlados. Sin embargo, existe un abismo enorme entre observar que una molécula prolonga la vida de un ratón de laboratorio en un entorno estéril y demostrar que es segura y eficaz en humanos libres durante diez o veinte años. Más del 85 % de las intervenciones prometedoras en animales fracasan al llegar a ensayos humanos por falta de eficacia o por efectos secundarios imprevistos.
          </p>
          <p>
            Una de las prácticas más peligrosas que circulan hoy bajo la etiqueta de &quot;biohacking avanzado&quot; es la autoadministración de <strong>péptidos experimentales</strong> vendidos en tiendas online bajo el aviso legal &quot;solo para investigación&quot;, así como el uso sin prescripción de fármacos inmunomoduladores o metabólicos fuera de indicación. Esos viales carecen de trazabilidad farmacéutica: análisis independientes han encontrado impurezas bacterianas, endotoxinas, dosis incorrectas y compuestos distintos a los anunciados en la etiqueta.
          </p>
          <p>
            En un terreno distinto se sitúan los <strong>relojes epigenéticos comerciales</strong> que estiman una &quot;edad biológica&quot; a partir de la metilación del ADN. Aunque son herramientas muy interesantes para la investigación poblacional, todavía presentan variabilidad notable entre laboratorios y entre días, y ningún ensayo clínico ha demostrado que tomar decisiones médicas guiadas por un test epigenético supere a controlar tus factores de riesgo clásicos. La tabla siguiente sintetiza con claridad qué cuenta hoy con evidencia sólida, qué sigue siendo prometedor y qué es puro hype comercial.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Categoría de Evidencia</th>
                  <th className="p-4 font-bold">Intervenciones y Ejemplos</th>
                  <th className="p-4 font-bold">Estado Clínico en Humanos y Veredicto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-emerald-800 bg-emerald-50/60">Evidencia Sólida</td>
                  <td className="p-4 text-slate-700">Zona 2 (≥ 150 min/sem), fuerza 2–3 días/sem, sueño 7–8 h, dieta rica en plantas y fibra, no fumar, control de TA/ApoB/HbA1c, creatina (fuerza), corrección auditiva</td>
                  <td className="p-4 text-emerald-800 font-semibold">Aplicar como base prioritaria; beneficio clínico amplio y seguridad demostrada durante décadas.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-amber-800 bg-amber-50/60">Evidencia Prometedora</td>
                  <td className="p-4 text-slate-700">Sauna regular moderada, alimentación restringida en ventana horaria suave (cenas tempranas), exposición fresca controlada, biomarcadores avanzados en seguimiento médico</td>
                  <td className="p-4 text-amber-900 font-semibold">Opcional como complemento si encaja en tu vida y no hay contraindicaciones; nunca sustituye la base.</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-rose-800 bg-rose-50/60">Hype o Riesgo No Evaluado</td>
                  <td className="p-4 text-slate-700">Péptidos online &quot;research use only&quot;, infusiones IV &quot;antiedad&quot; sin indicación, megadosis de resveratrol/NAD+ para alargar vida, protocolos extremos sin médico, decisiones clínicas solo por relojes epigenéticos</td>
                  <td className="p-4 text-rose-800 font-semibold">Evitar: evidencia humana débil o nula, alto coste y posibles riesgos reales de pureza o toxicidad.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Autoadministrarse péptidos 'research use only' guiándose por foros"
            mythLabel="Riesgo sanitario real"
            myth="«He comprado péptidos inyectables en una web para acelerar la recuperación celular porque en un foro de biohacking dicen que funcionan muy bien.»"
            consequence="Al carecer de control sanitario farmacéutico, te expones a contaminación bacteriana, errores graves de dosificación, reacciones inmunológicas y efectos a medio plazo completamente desconocidos en humanos."
            evidenceLabel="Criterio de seguridad médica"
            evidence="Apuesta únicamente por intervenciones con ensayos clínicos sólidos en humanos y consulta siempre a especialistas colegiados. Participar en investigación avanzada solo es seguro dentro de ensayos clínicos formalmente aprobados y supervisados."
            explanation="El objetivo de la longevidad es proteger tu organismo durante décadas, no convertir tu cuerpo en un laboratorio sin red de seguridad."
            source="Alertas de seguridad FDA / EMA sobre péptidos no aprobados y compuestos 'research use only'."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "La próxima vez que leas un titular llamativo sobre una 'molécula que rejuvenece células', aplica un filtro de tres preguntas: ¿fue en humanos o en ratones?, ¿cuánto duró el estudio?, ¿quién financió o vende el producto?"
            ]}
            solutionText="Si el estudio fue solo 'in vitro' o en animales, archívalo como ciencia básica interesante para dentro de diez años, nunca como una pauta para aplicar mañana."
            solutionExplanation="Aplicar ese filtro de 30 segundos te inmuniza contra el 95 % de los titulares exagerados que circulan cada semana."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-12" accentColor="emerald" objective="Distingues investigación básica temprana de prácticas médicas seguras en humanos." />

          {/* CAP 13 */}
          <h2 id="toxicos-cotidianos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Reducción de tóxicos cotidianos: alcohol, tabaco, sedentarismo y aire interior
          </h2>
          <p>
            Antes de preguntarte qué suplemento o tecnología añadir a tu vida, conviene mirar el orden de magnitud de las agresiones cotidianas que puedes <strong>restar</strong>. En medicina preventiva, eliminar exposiciones dañinas de gran calibre suele ofrecer un retorno mayor —y además ahorra dinero— que añadir optimizaciones marginales.
          </p>
          <p>
            El primer lugar indiscutible lo ocupa el <strong>tabaco y el vapeo</strong>: dejar de fumar añade varios años de esperanza de vida saludable y reduce el riesgo cardiovascular y pulmonar casi desde las primeras semanas. En segundo lugar figura <strong>reducir el alcohol al mínimo ocasional</strong>: evitar el consumo diario protege el hígado, la presión arterial, la mucosa intestinal y la arquitectura del sueño REM.
          </p>
          <p>
            Dos factores cotidianos menos comentados pero muy relevantes son el <strong>aire interior</strong> y el <strong>sedentarismo ininterrumpido</strong>. Ventilar tu casa 10–15 minutos diarios y encender siempre la campana extractora al cocinar (especialmente si usas gas o planchas) reduce la exposición crónica a partículas finas PM2.5 y dióxido de nitrógeno. Y levantarte 2–3 minutos cada 50–60 minutos de silla, junto con protección solar sensata en horas de alta radiación UV, completa un escudo ambiental sencillo y realista.
          </p>
          <ProtocolCard
            title="Cuatro restas cotidianas de máximo retorno en salud"
            subtitle="Elimina primero las agresiones de mayor magnitud antes de preocuparte por detalles menores."
            duration="Hábitos de entorno"
            intensity="Ahorro neto y alto impacto"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "1. Cero tabaco y vapeo (con apoyo médico si fumas)",
                detail: "Es la intervención individual con mayor ganancia en años de vida saludable; existen programas médicos y farmacológicos eficaces para dejarlo."
              },
              {
                label: "2. Minimiza el alcohol habitual",
                detail: "Elimina la copa automática de entre semana y reserva el alcohol, si eliges tomarlo, a ocasiones poco frecuentes sin interferir con tu sueño."
              },
              {
                label: "3. Mejora el aire interior con gestos gratuitos",
                detail: "Ventila dormitorio y salón 10–15 minutos al día, usa siempre el extractor al cocinar y evita quemar aceites o inciensos densos en espacios cerrados."
              },
              {
                label: "4. Rompe el sedentarismo continuo y protege tu piel del sol extremo",
                detail: "Levántate 2–3 minutos cada hora de pantalla (caminar, estirarte o subir un tramo de escaleras) y usa fotoprotección en exposición solar intensa."
              }
            ]}
            note="Para conservar alimentos calientes o recalentar en microondas, preferir vidrio o cerámica en lugar de plástico rayado es un hábito barato y razonable una vez resueltos los cuatro puntos grandes."
          />
          <MythVsEvidenceCard
            title="Obsesionarse con detalles microscópicos ignorando tabaco, alcohol o sedentarismo"
            mythLabel="Pérdida de proporción"
            myth="«Paso horas preocupado por trazas de microplásticos en una botella mientras bebo alcohol varias noches por semana, fumo socialmente y paso nueve horas seguidas sentado.»"
            consequence="Gastas energía emocional en riesgos menores o difíciles de controlar al 100 % mientras dejas intactos los factores que explican la inmensa mayoría de enfermedades crónicas evitables."
            evidenceLabel="Priorización por orden de magnitud"
            evidence="Ataca siempre los factores por tamaño de impacto demostrado: primero tabaco, alcohol frecuente, inactividad continua y calidad del aire interior al cocinar; después adopta mejoras sencillas como envases de vidrio sin caer en paranoia."
            explanation="Resolver los riesgos grandes primero captura más del 90 % de la protección ambiental con tranquilidad mental."
            source="Organización Mundial de la Salud — Carga global de enfermedad por tabaco, alcohol, inactividad y contaminación doméstica."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Activa un recordatorio discreto cada 55 minutos durante tu jornada laboral para ponerte de pie 2–3 minutos, y adquiere la costumbre de encender la campana extractora desde el primer minuto que cocines."
            ]}
            solutionText="Aprovecha esas pausas de 2 minutos para beber agua, mirar a un punto lejano por la ventana para descansar la vista y hacer diez sentadillas suaves o caminar por la habitación."
            solutionExplanation="Romper los bloques largos de silla mejora la circulación periférica y el control glucémico incluso los días que entrenas por la tarde."
          />
          <ChapterCompleteButton guideSlug="biohacking-longevidad" chapterId="bio-13" accentColor="emerald" objective="Priorizas eliminar exposiciones dañinas por orden real de impacto." />

          {/* CAP 14 */}
          <h2 id="estres-y-comunidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Vínculos sociales, propósito y manejo del estrés en la salud a largo plazo
          </h2>
          <p>
            Uno de los hallazgos más consistentes de la epidemiología de la longevidad —desde el estudio longitudinal de Harvard con más de ochenta años de seguimiento hasta grandes metaanálisis internacionales— sorprende a quienes ven la salud solo como una hoja de cálculo: la <strong>soledad crónica no deseada</strong> y el aislamiento social muestran un impacto sobre la mortalidad comparable al sedentarismo o al tabaquismo moderado.
          </p>
          <p>
            La explicación no es poética, sino neuroendocrina. El ser humano evolucionó en comunidad; sentirse aislado o bajo amenaza crónica mantiene elevado el tono simpático, altera la curva diaria del cortisol, deteriora la profundidad del sueño y amplifica respuestas inflamatorias. En cambio, contar con relaciones de confianza, pertenecer a grupos con actividades compartidas y mantener un sentido práctico de propósito amortigua la respuesta biológica al estrés cotidiano.
          </p>
          <p>
            Aquí aparece una paradoja frecuente del biohacking extremo: si tus reglas de alimentación, horarios y medición son tan inflexibles que te llevan a rechazar cenas con amigos o vivir en tensión constante cada vez que sales de casa, el remedio acaba perjudicando más que la desviación puntual. La <strong>flexibilidad 85/15</strong> te permite sostener disciplina tranquila los días normales y disfrutar con serenidad los encuentros que realmente dan sentido a vivir más años.
          </p>
          <ProtocolCard
            title="Integrar vínculos y regulación del estrés en tu semana real"
            subtitle="Cuatro hábitos relacionales con retorno directo sobre salud mental y física."
            duration="Hábitos semanales"
            intensity="Base psicosocial"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Apila movimiento y vida social ('Walk & Talk')",
                detail: "Propón quedar a caminar 45 minutos por un parque o hacer deporte en grupo en lugar de vernos siempre sentados frente a pantallas o mesas largas.",
                cue: "Cubres Zona 2 y conexión humana en el mismo bloque de tiempo."
              },
              {
                label: "Protege un ritual semanal fijo con personas cercanas",
                detail: "Una comida familiar sin teléfonos, un club de lectura, un equipo amateur o una llamada larga semanal con alguien de confianza."
              },
              {
                label: "Practica una descarga breve diaria de sistema nervioso",
                detail: "Cinco minutos de respiración lenta (por ejemplo inhalar 4 segundos y exhalar 6 segundos) o paseo sin auriculares reducen la activación acumulada al terminar el trabajo."
              },
              {
                label: "Aplica flexibilidad 85/15 sin culpa",
                detail: "Cumple tus pilares con naturalidad el 85 % del tiempo y disfruta una cena tardía o celebración especial sin estrés mental."
              }
            ]}
            note="La salud funcional es el medio para disfrutar plenamente de tus proyectos y de las personas que quieres, nunca una jaula de reglas rígidas."
          />
          <MythVsEvidenceCard
            title="Aislarse socialmente para cumplir un protocolo de longevidad al 100 %"
            mythLabel="Rigidez contraproducente"
            myth="«Rechazo cenas con familia y amigos porque no puedo pesar mi comida ni acostarme exactamente a las 22:00 todos los días del año.»"
            consequence="Ganas décimas teóricas de control diario a cambio de deteriorar tus vínculos afectivos y elevar tu rigidez mental, perdiendo uno de los mayores protectores demostrados de la longevidad."
            evidenceLabel="Evidencia longitudinal"
            evidence="Las relaciones cercanas satisfactorias y la adherencia flexible (85/15) predicen mejor salud física y felicidad en la madurez y vejez que la perfección solitaria."
            explanation="Un protocolo que te aísla fracasa tanto biológica como humanamente."
            source="Harvard Study of Adult Development y Holt-Lunstad et al. (PLOS Medicine) sobre relaciones sociales y supervivencia."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Invita esta semana a un amigo, pareja o familiar a una caminata de 40–45 minutos al aire libre para poneros al día mientras acumuláis movimiento en Zona 2."
            ]}
            solutionText="Enviar ahora mismo un mensaje concreto proponiendo día, hora y parque convierte una intención vaga en una cita real que cuida tu corazón y tu vínculo a la vez."
            solutionExplanation="Combinar ejercicio moderado con compañía dispara la adherencia a largo plazo."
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
            Llegados al final de este recorrido, toda la ciencia práctica de la salud funcional puede resumirse en una única hoja clara con <strong>cinco pilares comprobados</strong>. La diferencia entre quienes llegan a los 75 años con vitalidad y quienes abandonan tras tres semanas de entusiasmo no suele ser el conocimiento técnico, sino la <strong>adherencia</strong>: la capacidad de ejecutar una rutina razonable todos los martes del año sin dramas ni gastos absurdos.
          </p>
          <p>
            En lugar de perseguir una tendencia nueva cada mes, comprométete durante doce meses completos con los cinco pilares y realiza una <strong>revisión trimestral de diez minutos</strong>. Cada tres meses evalúas con honestidad cuál de los cinco pilares se ha quedado más rezagado —quizá el sueño en invierno o la fuerza en meses de mucho trabajo— y aplicas un ajuste pequeño y medible para fortalecer ese único eslabón débil.
          </p>
          <p>
            La constancia aparentemente sencilla, repetida durante cinco, diez y veinte años, produce un interés compuesto biológico imposible de igualar con ningún atajo comercial. Empieza hoy por tu eslabón más fácil de mejorar y deja que el tiempo trabaje a tu favor.
          </p>
          <ProtocolCard
            title="Los 5 pilares de longevidad funcional en una hoja anual"
            subtitle="Tu hoja de ruta sostenible para revisar cada trimestre sin distraerte con modas pasajeras."
            duration="Compromiso de 12 meses"
            intensity="Adherencia sostenible"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Pilar 1 — Movimiento dual (Aeróbico + Fuerza)",
                detail: "≥ 150 minutos semanales de aeróbico en Zona 2 + 2–3 sesiones semanales de fuerza de cuerpo completo cubriendo los cinco patrones básicos."
              },
              {
                label: "Pilar 2 — Sueño y ritmo circadiano",
                detail: "7–8 horas regulares, despertar estable, luz natural matinal y dormitorio fresco y oscuro."
              },
              {
                label: "Pilar 3 — Nutrición protectora",
                detail: "Comida entera rica en fibra (25–35 g/día), proteína suficiente repartida, AOVE, frutos secos y pescado azul con flexibilidad 85/15."
              },
              {
                label: "Pilar 4 — Prevención médica y cero tóxicos clave",
                detail: "Cero tabaco, alcohol mínimo, aire interior ventilado y revisión anual con tu médico (tensión, lípidos/ApoB, HbA1c, cribados)."
              },
              {
                label: "Pilar 5 — Mente activa, estrés regulado y vínculos",
                detail: "Relaciones cercanas cultivadas cada semana, aprendizaje nuevo continuo, audición/visión revisadas y pausas reales de descanso."
              }
            ]}
            note="Reforzar cada trimestre el único pilar con menor puntuación eleva toda tu curva de salud funcional sin abrumarte."
          />
          <MythVsEvidenceCard
            title="Saltar cada mes de protocolo extremo siguiendo la última tendencia"
            mythLabel="Volatilidad de hábitos"
            myth="«En enero hice dieta carnívora estricta, en febrero ayunos de 24 horas y en marzo baños helados diarios sin tener base de fuerza ni sueño regular.»"
            consequence="Cambiar de extremo cada cuatro semanas agota la fuerza de voluntad, impide consolidar adaptaciones fisiológicas reales y suele acabar en abandono total."
            evidenceLabel="Ciencia de la adherencia"
            evidence="Mantener los cinco pilares fundamentales con una consistencia tranquila del 80–85 % durante todo el año genera mejoras profundas y acumulativas en capacidad física, biomarcadores y bienestar."
            explanation="Los tejidos del cuerpo (corazón, músculo, hueso, vasos) se remodelan con meses y años de señal constante, no con sacudidas de dos semanas."
            source="Evidencia de cohortes de longevidad saludable (Nurses' Health Study & Health Professionals Follow-Up Study, Circulation)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Puntúa hoy del 1 al 5 cada uno de los cinco pilares de longevidad, identifica tu eslabón más bajo y escribe una sola acción concreta que aplicarás durante los próximos 30 días."
            ]}
            solutionText="Ejemplo: si ya caminas bastante (Zona 2 = 4/5) pero no haces pesas (Fuerza = 1/5), tu único objetivo de los próximos 30 días es completar dos sesiones cortas de 30 minutos de fuerza cada martes y viernes."
            solutionExplanation="Elevar tu eslabón más atrasado de 1 a 3 produce un salto global mucho mayor que intentar llevar un pilar que ya está en 4 hasta el 5."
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
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Planes y Guías Prácticas de Salud Funcional
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas copiables para organizar tu semana combinada de Zona 2 y fuerza, calcular tu pulso orientativo, preparar tu chequeo médico anual, filtrar suplementos y auditar los cinco pilares cada trimestre.
          </p>

          <EditorialTemplateCard
            title="1. Plan semanal combinado de ejercicio (Zona 2 + Fuerza)"
            category="Plan físico semanal • Nivel inicial"
            accentColor="emerald"
            template={`SEMANA BASE DE SALUD FUNCIONAL (~150 min aeróbico + 2 días fuerza)

• LUNES: Fuerza cuerpo completo (35 min — 5 patrones básicos)
• MARTES: Caminata rápida, bici o natación en Zona 2 (40 min — ritmo conversacional)
• MIÉRCOLES: Descanso activo + 10 min de movilidad de cadera y espalda + paseo post-comida
• JUEVES: Fuerza cuerpo completo (35 min — 5 patrones básicos)
• VIERNES: Zona 2 moderada (40 min)
• SÁBADO: Paseo largo al aire libre con familia o amigos (60–70 min — 'Walk & Talk')
• DOMINGO: Descanso reparador y planificación ligera de la semana`}
            usageTip="Si una semana viajas o tienes picos laborales, conserva al menos las 2 sesiones cortas de fuerza (incluso de 20 min) y caminatas diarias de 20 min para no perder la inercia."
          />

          <EditorialTemplateCard
            title="2. Hoja personal para calcular y validar tu Zona 2"
            category="Cálculo práctico • Nivel inicial"
            accentColor="emerald"
            template={`MI RANGO ORIENTATIVO DE ZONA 2 (Fórmula de Tanaka + Karvonen)

1. Mi edad: _____ años
2. FC máxima estimada = 208 − (0,7 × edad) = _____ ppm
3. Mi FC en reposo (al despertar en calma): _____ ppm
4. Reserva cardíaca = FC máx − FC reposo = _____ ppm
5. Límite inferior Zona 2 = FC reposo + (Reserva × 0,60) = _____ ppm
6. Límite superior Zona 2 = FC reposo + (Reserva × 0,70) = _____ ppm

VALIDACIÓN OBLIGATORIA CON TALK TEST:
[ ] Puedo hablar en frases cortas de 6–8 palabras con respiración controlada.
[ ] No podría cantar cómodo, pero tampoco voy jadeando sin aliento.
[ ] Termino la sesión sintiéndome activado, no agotado.`}
            usageTip="Recalcula cada 6 meses: cuando mejora tu forma aeróbica, tu frecuencia cardíaca en reposo suele bajar unos latidos y podrás mantener un ritmo más ágil con el mismo esfuerzo."
          />

          <EditorialTemplateCard
            title="3. Checklist anual de chequeo preventivo médico"
            category="Prevención clínica • Nivel intermedio"
            accentColor="emerald"
            template={`CHECKLIST ANUAL DE SALUD PREVENTIVA (FECHA: __________)

[ ] Presión arterial en reposo medida en calma (promedio de 3 días): ____ / ____ mmHg
[ ] Analítica preventiva pautada con médico (perfil lipídico + valorar ApoB, glucosa ayunas, HbA1c, función renal/hepática)
[ ] Índice cintura-estatura (meta orientativa < 0,50): ____ cm / ____ cm = ____
[ ] Revisión dental y salud de encías (anual)
[ ] Revisión de visión y audición (periódica desde mediana edad)
[ ] Cribados preventivos al día según edad, sexo y antecedentes familiares
[ ] Calendario de vacunación de adultos revisado con tu médico`}
            usageTip="Guarda una copia fechada cada año junto a tus PDFs de laboratorio para evaluar tendencias a cinco y diez años."
          />

          <EditorialTemplateCard
            title="4. Filtro crítico previo a comprar cualquier suplemento"
            category="Criterio científico • Nivel intermedio"
            accentColor="emerald"
            template={`EVALUACIÓN ANTES DE COMPRAR: [Nombre del suplemento]

1. Evidencia humana sólida: ¿Existen ensayos clínicos en humanos sanos (no solo ratones o células) para este objetivo? → [ ] Sí  [ ] No
2. Motivo real: ¿Tengo analítica de déficit, dieta específica (ej. B12) o indicación clara? → [ ] Sí  [ ] No
3. Seguridad médica: ¿Lo he contrastado con mi médico/farmacéutico frente a mi medicación actual? → [ ] Sí  [ ] No
4. Pureza verificada: ¿Cuenta con certificación independiente (USP, NSF, Informed-Sport) y dosis transparentes? → [ ] Sí  [ ] No
5. Coste-beneficio: ¿Ya tengo cubiertos mis hábitos del Nivel 1 antes de gastar esto? → [ ] Sí  [ ] No

REGLA: Solo incorporar si las 5 respuestas son "Sí". Reevaluar utilidad a los 60–90 días.`}
            usageTip="Pasar cada compra por estas cinco preguntas te ahorra cientos de euros al año en frascos innecesarios."
          />

          <EditorialTemplateCard
            title="5. Protocolo circadiano de sueño y luz en 24 horas"
            category="Higiene circadiana • Nivel intermedio"
            accentColor="emerald"
            template={`ANCLAS CIRCADIANAS DE UN DÍA TIPO (adapta los horarios a tu jornada)

• 07:15 — Despertar consistente (variación ≤ 45 min los fines de semana) + vaso de agua
• 07:30 — 10–20 min de luz natural exterior (caminata corta, terraza o ventana abierta)
• 12:30 — Última taza de café o té con cafeína del día (≥ 9–10 h antes de dormir)
• 19:30 — Cena equilibrada y ligera (≥ 2,5–3 h antes de acostarse)
• 21:30 — Luces cálidas bajas, cierre de trabajo y pantallas brillantes en modo descanso
• 22:30 — Dormitorio fresco (~18–20 °C), oscuridad total y teléfono fuera de la cama (meta 7,5–8 h)`}
            usageTip="Si trabajas a turnos, prioriza bloquear la luz al dormir tras turno nocturno, cuidar tu hora de corte de cafeína y mantener rutinas de desconexión repetibles."
          />

          <EditorialTemplateCard
            title="6. Auditoría trimestral de los 5 pilares de salud funcional"
            category="Seguimiento trimestral • Nivel avanzado"
            accentColor="emerald"
            template={`AUDITORÍA TRIMESTRAL (Puntúa del 1 = descuidado al 5 = bien consolidado)

• Pilar 1 — Fuerza + Zona 2 semanal:                 ___ / 5
• Pilar 2 — Sueño regular (7–8 h) y luz matinal:     ___ / 5
• Pilar 3 — Nutrición real (proteína + fibra + AOVE): ___ / 5
• Pilar 4 — Prevención médica y cero tabaco/alcohol:  ___ / 5
• Pilar 5 — Estrés regulado y vínculos activos:       ___ / 5

ÍNDICE DE ADHERENCIA TRIMESTRAL: ___ / 25
→ Pilar con puntuación más baja: ________________________
→ Un único cambio realista para los próximos 30 días: ________________________
→ Próxima fecha de revisión (en 90 días): ________________________`}
            usageTip="Mantener una puntuación estable entre 18 y 23 sobre 25 a lo largo de varios años vale mucho más que sacar 25 durante dos semanas y abandonar."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Longevidad y Salud Funcional (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="emerald" />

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

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="2026-12-07" />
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
