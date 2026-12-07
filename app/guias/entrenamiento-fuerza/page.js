import Link from 'next/link';
import Image from 'next/image';
import {
  Dumbbell, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Activity, Heart, Flame, CheckCircle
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
  title: "Entrenamiento de Fuerza desde Cero: Hipertrofia, Técnica Segura y Progresión (2026)",
  description: "Guía práctica de entrenamiento de fuerza en 15 capítulos: fisiología muscular, tensión mecánica, cinco patrones básicos, sobrecarga progresiva, calentamiento RAMP, RIR/RPE, rutinas de 2–4 días, proteína, recuperación y 6 programas listos.",
  openGraph: {
    title: "Entrenamiento de Fuerza desde Cero: Hipertrofia, Técnica Segura y Progresión (2026)",
    description: "Aprende a ganar fuerza, masa muscular y salud articular desde cero con técnica limpia y progresión sostenible.",
    url: "https://aldiadetodo.com/guias/entrenamiento-fuerza",
    type: "article",
    images: [{ url: '/images/guias/fuerza.png' }]
  },
  alternates: { canonical: '/guias/entrenamiento-fuerza' },
};

const chapters = [
  { id: "01", label: "Por qué el músculo es un órgano metabólico protector a cualquier edad", href: "#musculo-organo-protector" },
  { id: "02", label: "Tensión mecánica e hipertrofia real frente a solo 'quemar calorías'", href: "#tension-mecanica-hipertrofia" },
  { id: "03", label: "Los cinco patrones básicos: empuje, tracción, rodilla, bisagra y core", href: "#cinco-patrones-basicos" },
  { id: "04", label: "Sobrecarga progresiva sostenible sin sacrificar técnica ni lesionarse", href: "#sobrecarga-progresiva" },
  { id: "05", label: "Calentamiento efectivo RAMP en ocho minutos antes de cargar peso", href: "#calentamiento-ramp" },
  { id: "06", label: "Intensidad medida con RIR y RPE: entrenar cerca del estímulo sin romperse", href: "#intensidad-rir-rpe" },
  { id: "07", label: "Volumen semanal efectivo y descansos reales entre series pesadas", href: "#volumen-y-descansos" },
  { id: "08", label: "Cómo organizar rutinas de 2, 3 o 4 días: Full Body frente a Torso-Pierna", href: "#rutinas-2-3-4-dias" },
  { id: "09", label: "Técnica segura y cuidado práctico de hombros, rodillas y zona lumbar", href: "#cuidado-articular" },
  { id: "10", label: "Entrenar en casa con poco material frente a entrenar en gimnasio", href: "#casa-vs-gimnasio" },
  { id: "11", label: "Nutrición para fuerza: proteína diaria, carbohidratos e hidratación", href: "#nutricion-fuerza" },
  { id: "12", label: "Recuperación, sueño, agujetas (DOMS) y semanas de descarga programada", href: "#recuperacion-y-descarga" },
  { id: "13", label: "Suplementación bajo evidencia: creatina y proteína frente a marketing", href: "#suplementacion-fuerza" },
  { id: "14", label: "Entrenamiento de fuerza a partir de los 45–65+ años contra la sarcopenia", href: "#fuerza-mayores-sarcopenia" },
  { id: "15", label: "Programa completo base de 12 semanas para principiantes e intermedios", href: "#programa-12-semanas" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos y Patrones de Movimiento",
    subtitle: "Salud muscular, hipertrofia real, cinco patrones, progresión y calentamiento",
    chapters: [
      { id: "fue-01", num: "01", label: "Músculo y metabolismo", href: "#musculo-organo-protector" },
      { id: "fue-02", num: "02", label: "Hipertrofia real", href: "#tension-mecanica-hipertrofia" },
      { id: "fue-03", num: "03", label: "Cinco patrones básicos", href: "#cinco-patrones-basicos" },
      { id: "fue-04", num: "04", label: "Sobrecarga progresiva", href: "#sobrecarga-progresiva" },
      { id: "fue-05", num: "05", label: "Calentamiento RAMP", href: "#calentamiento-ramp" },
    ],
  },
  {
    levelNumber: 2,
    title: "Programación, Variables y Técnica",
    subtitle: "RIR/RPE, volumen semanal, Full Body vs Torso-Pierna, articulaciones y casa/gym",
    chapters: [
      { id: "fue-06", num: "06", label: "Escala RIR y RPE", href: "#intensidad-rir-rpe" },
      { id: "fue-07", num: "07", label: "Volumen y descansos", href: "#volumen-y-descansos" },
      { id: "fue-08", num: "08", label: "Rutinas 2, 3 o 4 días", href: "#rutinas-2-3-4-dias" },
      { id: "fue-09", num: "09", label: "Salud articular", href: "#cuidado-articular" },
      { id: "fue-10", num: "10", label: "Casa vs Gimnasio", href: "#casa-vs-gimnasio" },
    ],
  },
  {
    levelNumber: 3,
    title: "Nutrición, Descanso y Longevidad",
    subtitle: "Proteína e hidratos, recuperación/descargas, suplementación útil y edad madura",
    chapters: [
      { id: "fue-11", num: "11", label: "Nutrición para fuerza", href: "#nutricion-fuerza" },
      { id: "fue-12", num: "12", label: "Recuperación y descargas", href: "#recuperacion-y-descarga" },
      { id: "fue-13", num: "13", label: "Creatina y suplementos", href: "#suplementacion-fuerza" },
      { id: "fue-14", num: "14", label: "Fuerza y longevidad 45+", href: "#fuerza-mayores-sarcopenia" },
    ],
  },
  {
    levelNumber: 4,
    title: "Programa Base de 12 Semanas",
    subtitle: "Bloque completo listo para registrar cargas y progresar tranquilo",
    chapters: [
      { id: "fue-15", num: "15", label: "Programa 12 semanas", href: "#programa-12-semanas" },
    ],
  },
];

const glossaryTerms = [
  { term: "Hipertrofia Muscular", definition: "Aumento del tamaño de las fibras musculares como adaptación crónica a tensión mecánica suficiente, volumen acumulado y recuperación nutricional.", example: "6–15 repeticiones con esfuerzo RIR 1–3" },
  { term: "Tensión Mecánica", definition: "Fuerza generada y soportada por las fibras musculares al contraerse y estirarse bajo carga externa o peso corporal; principal motor del crecimiento muscular.", example: "Bajada controlada de 2–3s bajo tensión" },
  { term: "Sobrecarga Progresiva", definition: "Incremento gradual y registrado del desafío aplicado con el tiempo (más repeticiones, más peso, mejor rango de movimiento o control).", example: "Pasar de 3×8 a 3×10 con mismo peso antes de subir kg" },
  { term: "RIR (Repeticiones en Reserva)", definition: "Estimación práctica de cuántas repeticiones limpias adicionales podrías hacer antes de llegar al fallo muscular técnico al cerrar una serie.", example: "RIR 2 = te quedaban 2 reps buenas" },
  { term: "RPE (Esfuerzo Percibido 1–10)", definition: "Escala subjetiva de dureza de la serie inversa al RIR (RPE 8 equivale aproximadamente a dejar 2 repeticiones en reserva).", example: "Mayoría de series entre RPE 7 y 9" },
  { term: "Fallo Muscular Técnico", definition: "Punto de una serie donde no puedes completar otra repetición manteniendo ejecución técnica limpia y segura.", example: "No hace falta llegar siempre en multiarticulares" },
  { term: "Volumen Efectivo Semanal", definition: "Número total de series exigentes (RIR 0–3) acumuladas por grupo muscular a la semana; principiantes progresan bien con 6–10 series/grupo.", example: "8–14 series por grupo es rango típico sostenible" },
  { term: "Protocolo RAMP", definition: "Calentamiento moderno estructurado: Raise (elevar pulso), Activate (activar músculos clave), Mobilize (rango dinámico) y Potentiate (series de aproximación).", example: "8 minutos antes del primer ejercicio pesado" },
  { term: "Ejercicios Multiarticulares (Compuestos)", definition: "Movimientos que involucran varias articulaciones y grandes masas musculares a la vez, maximizando retorno por minuto invertido.", example: "Sentadilla, remo, press, peso muerto rumano" },
  { term: "Patrón de Bisagra de Cadera", definition: "Movimiento donde el torso se inclina doblando caderas hacia atrás con columna neutra trabajando glúteos e isquiotibiales sin redondear espalda baja.", example: "Peso muerto rumano, puente de glúteo" },
  { term: "Doble Progresión", definition: "Método simple para progresar: trabajas en un rango (ej. 8–12 reps); solo subes peso cuando completas 12 reps limpias en todas las series.", example: "Subir 2.5 kg y volver a 8 reps" },
  { term: "DOMS (Agujetas Tardías)", definition: "Molestia muscular habitual 24–48 horas tras estímulo nuevo; NO son requisito obligatorio de un buen entreno ni indican necesariamente mejor progreso.", example: "Disminuyen tras repetir la rutina 2 semanas" },
  { term: "Semana de Descarga (Deload)", definition: "Semana planificada cada 5–8 semanas reduciendo volumen o peso un 30–40 % para disipar fatiga acumulada en tendones y sistema nervioso.", example: "Previene estancamientos y lesiones por sobrecarga" },
  { term: "Mioquinas", definition: "Señales químicas liberadas por el músculo al contraerse con efectos antiinflamatorios, metabólicos y neuroprotectores en todo el organismo.", example: "El músculo comunica salud a cerebro e hígado" },
  { term: "Tempo / Fase Excéntrica", definition: "Velocidad controlada al bajar la carga (fase excéntrica de 2–3 segundos), clave para estimular tejido muscular y proteger tendones.", example: "Bajar en 2–3s, subir explosivo controlado" },
  { term: "Full Body vs Torso-Pierna", definition: "Divisiones semanales: Full Body entrena todo el cuerpo 2–3 días; Torso-Pierna divide en 4 sesiones alternando mitad superior e inferior.", example: "Full Body 3 días ideal para empezar" },
  { term: "Síntesis Proteica Muscular (MPS)", definition: "Proceso celular de construcción y reparación proteica estimulado por entrenamiento de fuerza y disponibilidad de aminoácidos (especialmente leucina).", example: "20–40 g proteína por comida" },
  { term: "Tendinopatía por Sobrecarga", definition: "Irritación de tendones cuando el peso o volumen semanal sube mucho más rápido de lo que el tejido conectivo tarda en adaptarse.", example: "Los músculos adaptan más rápido que los tendones" },
];

const faqs = [
  {
    q: "¿Cuántos días mínimos a la semana necesito entrenar fuerza para ver resultados reales?",
    a: "Dos días bien estructurados de Full Body (35–45 minutos) ya producen mejoras claras de fuerza, composición corporal y salud metabólica en principiantes y personas muy ocupadas. Tres días semanales suele ser el punto óptimo para la mayoría; más días solo aportan si el descanso y la recuperación acompañan."
  },
  {
    q: "¿Las mujeres ganan volumen muscular exagerado si entrenan pesado?",
    a: "No. Ganar gran volumen muscular lleva años de entrenamiento específico, volumen muy alto, superávit calórico y perfiles hormonales concretos. En mujeres, el entrenamiento de fuerza con cargas progresivas genera tono muscular, fuerza funcional, mejora postural y protección esencial de densidad ósea."
  },
  {
    q: "¿Si no tengo agujetas al día siguiente significa que el entrenamiento no sirvió?",
    a: "Falso. Las agujetas (DOMS) miden principalmente novedad del ejercicio o daño excéntrico nuevo, no calidad del estímulo. Cuando tu cuerpo se adapta a una rutina tras dos semanas, puedes seguir ganando fuerza e hipertrofia cada mes sin dolor incapacitante."
  },
  {
    q: "¿Es mejor usar máquinas guiadas o pesos libres (mancuernas y barra)?",
    a: "Ambos son herramientas válidas. Las máquinas guiadas son muy seguras y fáciles de aprender el primer día o para aislar fatiga sin riesgo de equilibrio; los pesos libres y poleas entrenan además estabilización, coordinación y patrones naturales cotidianos. Combinar ambos es excelente."
  },
  {
    q: "¿Cuánto tiempo debo descansar entre series de fuerza?",
    a: "Descansar apenas 30 segundos en ejercicios pesados limita tu fuerza en la siguiente serie y solo convierte la sesión en fatiga cardiovascular. En ejercicios compuestos grandes descansa 2 a 3 minutos reales; en ejercicios accesorios pequeños bastan 60–90 segundos."
  },
  {
    q: "¿Debo llegar al fallo muscular absoluto en cada serie?",
    a: "No hace falta y suele añadir fatiga excesiva y riesgo técnico en sentadillas o remos pesados. Trabajar la mayoría de series dejando 1 a 3 repeticiones limpias en reserva (RIR 1–3) ofrece prácticamente todo el estímulo con mucha mejor recuperación."
  },
  {
    q: "¿Se puede progresar entrenando en casa con mancuernas ajustables y bandas?",
    a: "Perfectamente durante muchos meses o años si tienes un par de mancuernas con peso regulable suficiente, un banco sencillo o apoyo estable y bandas elásticas. La clave sigue siendo registrar repeticiones y progresar con técnica limpia."
  },
  {
    q: "¿Qué hago si siento un pinchazo agudo articular en hombro, rodilla o lumbar durante un ejercicio?",
    a: "Detén inmediatamente ese movimiento concreto. Distingue quemazón muscular sana de dolor agudo articular o punzante. Ajusta rango, reduce carga o sustituye variante sin dolor y consulta a un fisioterapeuta o médico deportivo si la molestia persiste."
  },
];

export default function GuiaEntrenamientoFuerza() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Entrenamiento de Fuerza desde Cero: Hipertrofia, Técnica Segura y Progresión (2026)',
    description: 'Guía práctica de fuerza en 15 capítulos: patrones básicos, sobrecarga progresiva, RIR/RPE, rutinas de 2–4 días, cuidado articular y programa de 12 semanas.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-06',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/entrenamiento-fuerza',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-teal-50 to-white py-20 md:py-24 border-b border-teal-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-700 hover:text-teal-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-teal-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-teal-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-teal-200 rotate-3 border-4 border-white">
              <Dumbbell className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Entrenamiento de Fuerza <span className="text-teal-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Construye músculo protector, postura sólida y fuerza real sin lesionarte: 15 capítulos sobre cinco patrones básicos, doble progresión, RIR/RPE, rutinas de 2–4 días y 6 programas listos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Dumbbell className="w-4 h-4 text-teal-600" /> 15 capítulos técnicos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Activity className="w-4 h-4 text-teal-600" /> Técnica + Progresión</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-teal-600" /> 6 programas + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-teal-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Entrenamiento de Fuerza desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/fuerza.png" alt="Guía completa de entrenamiento de fuerza, hipertrofia y salud articular" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y deportivo (YMYL):</strong> Esta guía divulga principios generales de entrenamiento de fuerza para población adulta sana; adapta siempre cargas, amplitudes e intensidad a tu nivel actual. Ante lesiones previas, dolor articular persistente o patología cardiovascular/metabólica, consulta previamente a un médico o fisioterapeuta deportivo.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-teal-500 pl-6 bg-teal-50/70 py-6 rounded-r-3xl pr-6">
            Entrenar fuerza no trata únicamente de estética frente al espejo: es la mejor póliza médica activa para proteger articulaciones, densidad ósea, control glucémico y autonomía física durante toda tu vida. Y con 2 o 3 sesiones ordenadas a la semana es suficiente.
          </p>

          <GuideProgressIndex guideSlug="entrenamiento-fuerza" levels={levels} accentColor="teal" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos y Patrones de Movimiento</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: rol metabólico, hipertrofia, cinco patrones, doble progresión y calentamiento RAMP.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="musculo-organo-protector" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-teal-600 shrink-0" /> 1. Por qué el músculo es un órgano metabólico protector a cualquier edad
          </h2>
          <p>
            <strong>Introducción:</strong> El tejido muscular es el principal almacén de glucógeno del cuerpo y un órgano endocrino que libera mioquinas beneficiosas cada vez que entrena contra resistencia. Mantener masa muscular activa mejora postura, metabolismo basal y estabilidad articular desde los 20 hasta los 80 años.
          </p>
          <CodeBlock
            code={`// Beneficios sistemicos medibles del entrenamiento de fuerza regular (2-3 dias/semana):
const beneficiosClinicos = [
  "Mayor captacion de glucosa sin depender de dosis altas de insulina",
  "Estimulo directo de mineralizacion osea (prevencion osteopenia/osteoporosis)",
  "Proteccion de rodillas, hombros y espalda baja frente a trabajos de oficina",
  "Preservacion de tasa metabolica y fuerza util diaria al envejecer"
];
console.log("Beneficios principales:", beneficiosClinicos.length);`}
            language="javascript"
            title="beneficios_clinicos_fuerza.js"
            output="Beneficios principales: 4"
          />
          <CodeBlock
            code={`// Regla de constancia minima:
// Dos entrenos semanales de 40 min sostenidos 50 semanas suman 100 sesiones al ano: suficiente para transformar tu fisico y salud.`}
            language="javascript"
            title="cien_sesiones_al_ano.js"
          />
          <MistakeCard
            title="Hacer únicamente cardio ligero para 'bajar peso' perdiendo masa muscular junto con grasa"
            language="javascript"
            wrongCode={`// Dieta restrictiva + 1h diaria de cinta sin pesas -> cuerpo debil y metabolismo mas lento`}
            errorText="Sin estímulo de fuerza, el cuerpo sacrifica músculo valioso durante déficits calóricos."
            fixedCode={`// Combinar entrenamiento de fuerza 2-3 dias + caminata diaria + proteina adecuada`}
            explanation="La fuerza le envía al cuerpo la señal inequívoca de conservar músculo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Elige dos o tres días fijos no consecutivos de tu semana (ej. lunes, miércoles y viernes) reservando 45 minutos en calendario para tu salud muscular."
            ]}
            solutionCode={`// Tratar la sesión de fuerza como una cita médica inamovible garantiza continuidad los primeros dos meses.`}
            language="javascript"
            solutionExplanation="La regularidad horaria quita decisiones diarias."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-01" accentColor="teal" objective="Comprendes el rol protector endocrino, óseo y metabólico del músculo." />

          {/* CAP 2 */}
          <h2 id="tension-mecanica-hipertrofia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Flame className="w-8 h-8 text-teal-600 shrink-0" /> 2. Tensión mecánica e hipertrofia real frente a solo 'quemar calorías'
          </h2>
          <p>
            <strong>Introducción:</strong> Confundir fatiga cardiovascular ("salí sudando y sin aire tras hacer 50 burpees") con estímulo real de fuerza es el error número uno en principiantes. El músculo crece y se fortalece por <strong>tensión mecánica</strong>: fibras trabajando cerca del esfuerzo con control y recorrido completo, no por saltos agotadores sin descanso.
          </p>
          <CodeBlock
            code={`// Comparativa entre circuito cardio agotador vs sesion real de fuerza:
const circuitoFatiga = { descanso: "10 seg", carga: "Muy ligera", motivoParada: "Falta de aire", estimuloFuerza: "Bajo" };
const sesionFuerza   = { descanso: "120 seg", carga: "Desafiante (6-12 reps)", motivoParada: "Tencion muscular cercana RIR 2", estimuloFuerza: "Muy Alto" };
console.log(sesionFuerza);`}
            language="javascript"
            title="fuerza_vs_circuito_cardio.js"
          />
          <CodeBlock
            code={`// Clave mecanica de cada repeticion:
// Bajada controlada de 2-3 segundos sintiendo estiramiento muscular -> pausa breve -> subida firme sin rebotes bruscos.`}
            language="javascript"
            title="control_excentrico_tempo.js"
          />
          <MistakeCard
            title="Mover pesas rápido con impulso de espalda para terminar antes la serie sin controlar la bajada"
            language="bash"
            wrongCode={`# Dejar caer la barra o mancuerna por gravedad y rebotar abajo`}
            errorText="Desperdicias la fase excéntrica (donde más se estimula el tejido) y sobrecargas articulaciones en el rebote."
            fixedCode={`# Bajar en 2-3 segundos controlados, frenar suave abajo y empujar limpio`}
            explanation="Hacer diez repeticiones controladas estimula mucho más que quince con balanceo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "En tu próxima sesión, aplica un ritmo controlado de dos segundos al bajar en tus ejercicios principales (flexiones, sentadillas o remos)."
            ]}
            solutionCode={`// Notarás de inmediato cómo el músculo objetivo trabaja mucho más con menos peso necesario.`}
            language="javascript"
            solutionExplanation="Controlar la excéntrica protege tendones y mejora conexión muscular."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-02" accentColor="teal" objective="Generas tensión mecánica real controlando rangos y bajadas sin rebotes." />

          {/* CAP 3 */}
          <h2 id="cinco-patrones-basicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 3. Los cinco patrones básicos: empuje, tracción, rodilla, bisagra y core
          </h2>
          <p>
            <strong>Introducción:</strong> No existen cientos de ejercicios distintos mágicos: todo entrenamiento equilibrado de cuerpo completo cubre cinco patrones humanos naturales para no crear descompensaciones posturales (como hacer solo pecho olvidando la espalda).
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Patrón motor</th>
                  <th className="p-4 font-bold">Músculos principales</th>
                  <th className="p-4 font-bold">Ejemplos progresivos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">1. Empuje (H / V)</td>
                  <td className="p-4 text-slate-700">Pecho, hombros, tríceps</td>
                  <td className="p-4 text-slate-700">Flexiones inclinadas, press mancuernas, press militar</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Tracción (H / V)</td>
                  <td className="p-4 text-slate-700">Espalda alta, dorsal, bíceps</td>
                  <td className="p-4 text-slate-700">Remo mancuerna/polea, jalón al pecho, dominada asistida</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Dominante rodilla</td>
                  <td className="p-4 text-slate-700">Cuádriceps, glúteos</td>
                  <td className="p-4 text-slate-700">Sentadilla Goblet, prensa piernas, zancada atrás</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">4. Bisagra cadera + 5. Core</td>
                  <td className="p-4 text-slate-700">Isquios, glúteo, faja abdominal</td>
                  <td className="p-4 text-slate-700">Peso muerto rumano, puente glúteo, plancha, paseo granjero</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Regla postural de equilibrio tren superior:
// Por cada serie de Empuje (pecho/hombro frontal), haz al menos 1 serie igual o mayor de Traccion (espalda/hombro posterior).`}
            language="javascript"
            title="equilibrio_empuje_traccion.js"
          />
          <MistakeCard
            title="Entrenar todos los días pecho, bíceps y abdominales ignorando espalda y cadena posterior de piernas"
            language="javascript"
            wrongCode={`// 12 series pecho/biceps a la semana vs 0 series de remo ni bisagra de cadera`}
            errorText="Tira de los hombros hacia delante empeorando postura cervical y deja descompensación en rodillas."
            fixedCode={`// Cubrir equilibradamente los 5 patrones en cada semana de entrenamiento`}
            explanation="Una espalda y glúteos fuertes mantienen hombros sanos y columna protegida."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Asigna un ejercicio cómodo y seguro para cada uno de los cinco patrones según el material disponible donde entrenas."
            ]}
            solutionCode={`// Ejemplo casa con mancuernas: 1) Flexiones/Press, 2) Remo 1 mano, 3) Sentadilla Goblet, 4) Peso muerto rumano, 5) Plancha/Farmer carry.`}
            language="javascript"
            solutionExplanation="Con cinco ejercicios dominas el 90 % de los objetivos de fuerza."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-03" accentColor="teal" objective="Cubres los cinco patrones motores evitando descompensaciones." />

          {/* CAP 4 */}
          <h2 id="sobrecarga-progresiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-teal-600 shrink-0" /> 4. Sobrecarga progresiva sostenible sin sacrificar técnica ni lesionarse
          </h2>
          <p>
            <strong>Introducción:</strong> Si levantas exactamente las mismas mancuernas de 8 kg durante doce repeticiones todo el año sin cambiar nada, tu cuerpo ya se adaptó en febrero y deja de mejorar. La <strong>Doble Progresión</strong> es el método más seguro para avanzar paso a paso sin forzar saltos peligrosos de peso.
          </p>
          <CodeBlock
            code={`// Metodo de Doble Progresion (rango objetivo: 3 series de 8 a 12 repeticiones):
const semana1 = { pesoKg: 12, reps: [8, 8, 8] };
const semana4 = { pesoKg: 12, reps: [12, 12, 11] };
const semana5 = { pesoKg: 12, reps: [12, 12, 12] }; // Techo alcanzado!
const semana6 = { pesoKg: 14, reps: [8, 8, 8] };    // Sube peso pequeno y vuelve a 8 reps
console.log("Progreso sostenible sin egolifting:", semana6);`}
            language="javascript"
            title="doble_progresion_fuerza.js"
            output="Progreso sostenible sin egolifting: { pesoKg: 14, reps: [ 8, 8, 8 ] }"
          />
          <CodeBlock
            code={`// Regla de registro:
// Lo que no anotas en libreta o app se olvida al mes -> anota siempre Peso x Series x Reps de cada sesion.`}
            language="javascript"
            title="diario_entrenamiento.js"
          />
          <MistakeCard
            title="Añadir peso cada semana acortando cada vez más el recorrido hasta hacer medias repeticiones"
            language="bash"
            wrongCode={`# Subir de 40kg a 70kg en sentadilla bajando solo un cuarto por ego`}
            errorText="Engañas al ego bajando el estímulo real sobre el músculo mientras sobrecargas rodillas y espalda."
            fixedCode={`# Mantener el mismo rango de movimiento limpio y subir carga solo cuando dominas la parte alta del rango de reps`}
            explanation="Progresar con técnica idéntica es el verdadero progreso medible."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Lleva una nota simple o libreta al entrenamiento de esta semana y registra peso y repeticiones exactas de tus tres ejercicios principales."
            ]}
            solutionCode={`// La semana siguiente intenta sumar apenas +1 repetición en una serie manteniendo igual la técnica.`}
            language="javascript"
            solutionExplanation="Sumar una repetición semanal equivale a un avance enorme tras 12 semanas."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-04" accentColor="teal" objective="Aplicas doble progresión registrada sin sacrificar limpieza técnica." />

          {/* CAP 5 */}
          <h2 id="calentamiento-ramp" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 5. Calentamiento efectivo RAMP en ocho minutos antes de cargar peso
          </h2>
          <p>
            <strong>Introducción:</strong> Pasar de estar ocho horas sentado frío en la silla directo a levantar cargas pesadas invita a tirones innecesarios. En contraste, pasar 25 minutos en la cinta o haciendo estiramientos estáticos largos tampoco ayuda antes de fuerza: ocho minutos siguiendo el protocolo <strong>RAMP</strong> bastan.
          </p>
          <CodeBlock
            code={`// Protocolo RAMP de 8 minutos antes del primer levantamiento:
const ramp = {
  R_ElevarPulso_2min: "Caminata viva, remo suave o saltos suaves para subir temperatura",
  A_ActivarYMovilizar_3min: "Rotaciones hombro, dislocaciones banda, sentadilla sin peso, gato-camello",
  P_PotenciarAproximacion_3min: "2 series progresivas ligeras del primer ejercicio (ej. 50% x 8 reps, 75% x 4 reps sin fatigar)"
};
console.log(ramp);`}
            language="javascript"
            title="calentamiento_ramp_8min.js"
          />
          <CodeBlock
            code={`// Nota sobre estiramientos pasivos largos (>60s por musculo):
// Mejor reservarlos para otro momento o al final suave; antes de fuerza funciona mucho mejor movilidad dinamica + series aproximacion.`}
            language="javascript"
            title="movilidad_dinamica_previa.js"
          />
          <MistakeCard
            title="Saltarse por completo las series de aproximación e ir directo con el peso máximo de trabajo en la serie 1"
            language="bash"
            wrongCode={`# Cargar 100% del peso de trabajo desde frio al entrar al gimnasio`}
            errorText="Reduce coordinación neuromuscular en la primera serie y eleva riesgo de distensión."
            fixedCode={`# 2-3 series cortas de aproximacion progresiva antes de las series efectivas`}
            explanation="Las aproximaciones engrasan exactamente el patrón que vas a cargar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Cronometra tu calentamiento en la próxima sesión usando RAMP para entrar listo y focalizado en menos de diez minutos."
            ]}
            solutionCode={`// Ejemplo previo a sentadilla: 2 min bici suave -> movilidad cadera/tobillo -> 8 reps peso corporal -> 5 reps carga ligera -> serie efectiva.`}
            language="javascript"
            solutionExplanation="Eficiente, rápido y protector para articulaciones."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Técnica y Progresión"
            question="¿En qué consiste el método de Doble Progresión para ganar fuerza de manera segura sin lesionarse?"
            options={[
              "Completar primero la parte alta del rango de repeticiones objetivo (ej. 3×12) con técnica limpia antes de subir ligeramente el peso y volver al rango inferior (3×8)",
              "Subir 10 kg cada semana sin importar el recorrido ni la técnica",
              "Hacer únicamente circuitos rápidos sin descanso",
              "Estirar de forma estática 30 minutos antes de la primera serie"
            ]}
            correctIndex={0}
            explanation="Correcto: consolidar primero repeticiones con buena técnica da tiempo a músculos y tendones a adaptarse antes de subir carga."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-05" accentColor="teal" objective="Ejecutas calentamiento RAMP eficiente y series de aproximación seguras." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Programación, Variables y Técnica</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: RIR/RPE, descansos, splits de 2–4 días, articulaciones y casa/gimnasio.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="intensidad-rir-rpe" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-teal-600 shrink-0" /> 6. Intensidad medida con RIR y RPE: entrenar cerca del estímulo sin romperse
          </h2>
          <p>
            <strong>Introducción:</strong> Si terminas una serie de 10 repeticiones sintiendo que podrías haber hecho 22 sin despeinarte, el peso es demasiado ligero para provocar adaptación. Por el contrario, fallar doblando la espalda cada serie tampoco hace falta. La zona dulce para la mayoría de objetivos es terminar sintiendo <strong>RIR 1 a 3</strong> (quedarían 1–3 repeticiones limpias más en el tanque).
          </p>
          <CodeBlock
            code={`// Escala practica RIR (Repeticiones en Reserva):
const guiaRIR = {
  RIR_5_o_mas: "Demasiado suave (sirve de calentamiento, no como serie efectiva)",
  RIR_2_a_3:   "Zona dulce optima en ejercicios grandes (sentadilla, remo, press)",
  RIR_1_a_2:   "Zona intensa ideal para accesorios y maquinas seguras",
  RIR_0:       "Fallo tecnico (reservar puntual para ultima serie en maquinas o aislamiento)"
};
console.log(guiaRIR);`}
            language="javascript"
            title="guia_practica_rir.js"
          />
          <CodeBlock
            code={`// Como calibrar tu percepcion si eres principiante:
// De vez en cuando en un ejercicio seguro (ej. flexiones o maquina piernas), comprueba cuantas reps salen realmente hasta perder velocidad limpia.`}
            language="javascript"
            title="calibrar_esfuerzo_rir.js"
          />
          <MistakeCard
            title="Detener la serie exactamente al llegar al número '10' escrito en el papel cuando aún podías hacer 18"
            language="javascript"
            wrongCode={`// Rutina dice 3x10 -> paras en 10 aunque no sentiste esfuerzo alguno`}
            errorText="Sin cercanía real al desafío, el cuerpo no tiene motivo biológico para fortalecerse."
            fixedCode={`// Ajustar el peso para que las repeticiones 8-12 realmente cuesten manteniendo RIR 1-3`}
            explanation="El cuerpo responde a la intensidad relativa de las últimas repeticiones exigentes, no al número mágico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Anota tras cada serie efectiva qué RIR estimado sentiste (ej. '10 reps @ RIR 2') para afinar el peso en la siguiente sesión."
            ]}
            solutionCode={`// Si anotaste RIR 4 o 5, sube un escalón moderado de carga en el próximo entrenamiento.`}
            language="javascript"
            solutionExplanation="Aprender a medir RIR hace que cualquier rutina sea autorregulable en días buenos y malos."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-06" accentColor="teal" objective="Autorregulas intensidad cerca de RIR 1–3 manteniendo técnica intacta." />

          {/* CAP 7 */}
          <h2 id="volumen-y-descansos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 7. Volumen semanal efectivo y descansos reales entre series pesadas
          </h2>
          <p>
            <strong>Introducción:</strong> Más no siempre es mejor: hacer 25 series de pecho un lunes destroza la recuperación durante cinco días y empeora la calidad de las últimas diez series. Entre <strong>6 y 12 series efectivas semanales por grupo muscular</strong> en principiantes e intermedios, repartidas en dos o tres estímulos, produce excelentes resultados.
          </p>
          <CodeBlock
            code={`// Referencia orientativa de volumen semanal por grupo muscular (series RIR 1-3):
const volumenSemanal = {
  mantenimiento: "3-5 series semanales",
  principianteProgreso: "6-10 series semanales (ej. 3 series x 2-3 dias)",
  intermedioOptimo: "10-16 series semanales repartidas en 2 sesiones/grupo"
};
console.log(volumenSemanal);`}
            language="javascript"
            title="volumen_semanal_series.js"
          />
          <CodeBlock
            code={`// Ahorro de tiempo inteligente sin recortar descanso del mismo musculo ("Superseries Antagonistas"):
// Haces serie de Remo (espalda) -> descansas 60s -> haces serie de Press (pecho) -> descansas 60s -> vuelves a Remo.
// Cada musculo tuvo >2.5 min reales de reposo mientras terminas todo en 35 min!`}
            language="javascript"
            title="superseries_antagonistas.js"
          />
          <MistakeCard
            title="Descansar solo 30 segundos entre series de sentadillas o peso muerto por prisa"
            language="bash"
            wrongCode={`# Empezar la serie 2 todavia jadeando sin aire -> rendimiento cae de 10 reps a 5 reps`}
            errorText="La fatiga respiratoria limita el estímulo muscular real antes de tiempo."
            fixedCode={`# Descansar 2-3 min en ejercicios grandes o alternar antagonistas (pecho/espalda) para ahorrar tiempo`}
            explanation="El músculo rinde mucho más cuando dejas recuperar fosfocreatina entre series."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Prueba en tu siguiente sesión alternar un ejercicio de empuje con uno de tracción con 60–75 segundos entre ambos y mide cuánto tiempo total ahorras."
            ]}
            solutionCode={`// Ejemplo: Flexiones / Press -> 60s -> Remo mancuerna -> 60s -> repetir 3 vueltas.`}
            language="javascript"
            solutionExplanation="Las parejas antagonistas mantienen sesiones cortas y altamente efectivas."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-07" accentColor="teal" objective="Ajustas series semanales efectivas usando descansos adecuados." />

          {/* CAP 8 */}
          <h2 id="rutinas-2-3-4-dias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> 8. Cómo organizar rutinas de 2, 3 o 4 días: Full Body frente a Torso-Pierna
          </h2>
          <p>
            <strong>Introducción:</strong> El mejor reparto semanal no es el de un culturista profesional de 6 días, sino aquel que cumples el 90 % de las semanas del año sin fallar. Para dos o tres días a la semana, <strong>Full Body</strong> (cuerpo completo alternando días A/B) es imbatible; con cuatro días disponibles, <strong>Torso-Pierna</strong> reparte genial la fatiga.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Días reales / semana</th>
                  <th className="p-4 font-bold">Estructura recomendada</th>
                  <th className="p-4 font-bold">Ventaja clave</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">2 días (ej. Mar y Vie)</td>
                  <td className="p-4 text-slate-700">Full Body A / Full Body B (45 min)</td>
                  <td className="p-4 text-emerald-700 font-semibold">Frecuencia 2× por músculo con máximo margen de vida</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3 días (ej. L–X–V)</td>
                  <td className="p-4 text-slate-700">Full Body A / B / A rotando</td>
                  <td className="p-4 text-emerald-700 font-semibold">Estándar de oro para principiantes e intermedios</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">4 días (ej. L–M–J–V)</td>
                  <td className="p-4 text-slate-700">Torso / Pierna × 2</td>
                  <td className="p-4 text-slate-700">Permite más volumen sin alargar cada sesión</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Por que evitar rutinas "Weider" de 1 musculo por dia si entrenas 3 dias o solo vas a 1 dia por semana:
// Si faltas el viernes por viaje, ese grupo muscular pasa 14 dias enteros sin estimulo! Con Full Body nunca pierdes frecuencia.`}
            language="javascript"
            title="ventaja_full_body.js"
          />
          <MistakeCard
            title="Elegir una rutina compleja de cinco o seis días en enero sabiendo que tu trabajo solo permite tres reales"
            language="bash"
            wrongCode={`# Planificar 6 dias/semana -> fallar 3 -> sentir culpa y abandonar en febrero`}
            errorText="La inconsistencia rompe la progresión y desmotiva."
            fixedCode={`# Comprometerte con 2 o 3 dias reales asegurados en calendario; cualquier dia extra es un bonus`}
            explanation="Cumplir un plan de tres días al 100 % supera siempre a cumplir a medias un plan de seis."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Elige tu estructura realista de los próximos 90 días (2 días Full Body, 3 días Full Body o 4 días Torso-Pierna)."
            ]}
            solutionCode={`// Si dudas entre 3 y 4 días, empieza siempre por 3 días consolidando el hábito antes de añadir el cuarto.`}
            language="javascript"
            solutionExplanation="Quedarte con ganas al terminar la sesión mantiene alta la motivación semanal."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-08" accentColor="teal" objective="Seleccionas división semanal realista que garantiza frecuencia y constancia." />

          {/* CAP 9 */}
          <h2 id="cuidado-articular" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 9. Técnica segura y cuidado práctico de hombros, rodillas y zona lumbar
          </h2>
          <p>
            <strong>Introducción:</strong> La inmensa mayoría de lesiones de gimnasio no ocurren por mala suerte en un levantamiento concreto sino por mala alineación repetida, abrir demasiado los codos al empujar o redondear la zona lumbar bajo carga. Aprender tres señales técnicas simples protege tus articulaciones décadas.
          </p>
          <CodeBlock
            code={`// Tres claves tecnicas protectoras universales:
const tecnicaSegura = {
  hombrosEnEmpuje: "Codos a ~45 grados respecto al torso (forma de flecha, NO a 90 grados en T abierta)",
  espaldaEnBisagra: "Pecho orgulloso y columna neutra activando abdomen (bracing) antes de bajar barra/mancuernas",
  rodillasEnSentadilla: "Alineadas siguiendo la misma direccion que apuntan las puntas de tus pies"
};
console.log(tecnicaSegura);`}
            language="javascript"
            title="tres_claves_articulares.js"
          />
          <CodeBlock
            code={`// Si sientes molestia articular especifica en 1 variante:
// No existe ningun ejercicio obligatorio: sustituye press barra por mancuernas neutras o sentadilla trasera por prensa/zancada comoda.`}
            language="javascript"
            title="individualizar_sin_dolor.js"
          />
          <MistakeCard
            title="Forzar a tu cuerpo en variantes con barra fija cuando tienes molestias anatómicas sin probar alternativas"
            language="bash"
            wrongCode={`# Seguir sintiendo pinchazo en hombro con press barra plano todas las semanas`}
            errorText="Inflama progresivamente el tendón supraespinoso."
            fixedCode={`# Cambiar a mancuernas con agarre semi-neutro (45°) o flexiones con buen control escapular`}
            explanation="Los ejercicios se adaptan a tu anatomía, nunca al revés."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Grábate de lado una sola serie ligera de tu sentadilla y bisagra de cadera para verificar con tus propios ojos que la columna permanece neutra."
            ]}
            solutionCode={`// Ver un video de 15 segundos corrige vicios posturales invisibles en dos minutos.`}
            language="javascript"
            solutionExplanation="La retroalimentación visual rápida ahorra meses de mala técnica."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-09" accentColor="teal" objective="Proteges hombros, rodillas y columna aplicando alineación e individualización." />

          {/* CAP 10 */}
          <h2 id="casa-vs-gimnasio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 10. Entrenar en casa con poco material frente a entrenar en gimnasio
          </h2>
          <p>
            <strong>Introducción:</strong> El músculo solo lee tensión mecánica; no distingue si levantas una mancuerna cara cromada en un club o una mochila/mancuerna ajustable en el salón. Elegir el entorno con menor fricción para cumplir tres días semanales todo el año es la clave real.
          </p>
          <CodeBlock
            code={`// Comparativa de friccion y capacidad de carga:
const casaMinimal = { costeAnual: "Unico (~$150 mancuernas ajustables + bandas)", tiempoTraslado: "0 min", limite: "Pierna pesada exige variaciones unilaterales (zancada bulgara)" };
const gimnasio    = { costeAnual: "Cuota mensual", tiempoTraslado: "30-45 min ida/vuelta", ventaja: "Cargas ilimitadas, poleas y maquinas estables" };
console.log("En casa usa ejercicios a 1 pierna (zancadas) para duplicar carga util sin discos enormes.");`}
            language="javascript"
            title="casa_vs_gimnasio.js"
          />
          <CodeBlock
            code={`// Kit de casa minimalista que cubre el 95% de ejercicios:
// 1 par de mancuernas ajustables (hasta 20-24 kg c/u) + 1 colchoneta + 2 bandas elasticas de distinta tension.`}
            language="javascript"
            title="kit_casa_minimalista.js"
          />
          <MistakeCard
            title="Pagar un gimnasio a 40 minutos en coche sabiendo que tras una jornada cansada no irás por pereza de traslado"
            language="bash"
            wrongCode={`# Elegir el gimnasio mas lujoso lejos de casa e ir solo 3 veces en dos meses`}
            errorText="La fricción logística mata el hábito antes que la falta de máquinas."
            fixedCode={`# Entrenar en el gimnasio mas cercano a tu ruta diaria O montar esquina limpia de 2x2m en casa`}
            explanation="El mejor equipamiento del mundo es el que realmente usas martes y viernes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Evalúa honestamente cuánto tiempo total ida y vuelta te cuesta tu lugar actual de entrenamiento y elimina cualquier fricción innecesaria (dejar bolsa lista la noche antes)."
            ]}
            solutionCode={`// Tener ropa y zapatillas preparadas reduce el coste de arranque mental un 50 %.`}
            language="javascript"
            solutionExplanation="Facilitar el primer paso asegura empezar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Programación y Técnica"
            question="¿Qué ventaja principal ofrece una rutina Full Body de 2–3 días frente a dividir un músculo distinto por cada día de la semana cuando empiezas?"
            options={[
              "Estimula cada grupo muscular 2–3 veces por semana con alto rendimiento y evita perder frecuencias enteras si algún día faltas por trabajo o viaje",
              "Obliga a entrenar sin descansar entre series",
              "Elimina por completo el calentamiento",
              "Impide entrenar piernas y espalda en la misma sesión"
            ]}
            correctIndex={0}
            explanation="Correcto: mayor frecuencia semanal con volumen moderado por sesión mejora aprendizaje técnico y adherencia."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-10" accentColor="teal" objective="Adecuas material y ubicación minimizando fricciones de adherencia." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Nutrición, Descanso y Longevidad</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: combustible proteico, descargas, suplementos con evidencia y edad madura.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="nutricion-fuerza" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 11. Nutrición para fuerza: proteína diaria, carbohidratos e hidratación
          </h2>
          <p>
            <strong>Introducción:</strong> El entrenamiento rompe fibras levemente; la comida y el sueño las reconstruyen más fuertes. Para sostener sesiones intensas en adultos sanos conviene rondar 1.4–1.8 g/kg de proteína diaria más carbohidratos complejos suficientes alrededor del entreno e hidratación normal.
          </p>
          <CodeBlock
            code={`// Calculo rapido de proteina y combustible alrededor del entrenamiento (adulto sano 72 kg):
const peso = 72;
const proteinaDiariaG = Math.round(peso * 1.6); // ~115g repartidos en 3-4 comidas (~30-35g/comida)
console.log("Meta diaria proteina:", proteinaDiariaG, "g (con 3 comidas reales completas)");`}
            language="javascript"
            title="nutricion_soporte_fuerza.js"
            output="Meta diaria proteina: 115 g (con 3 comidas reales completas)"
          />
          <MistakeCard
            title="Entrenar duro tres veces por semana en ayuno prolongado con déficit extremo esperando construir músculo"
            language="bash"
            wrongCode={`# Comer apenas 1,100 kcal y 45g proteina intentando ganar fuerza rapida`}
            errorText="Sin energía ni aminoácidos suficientes empeora la recuperación y sube fatiga articular."
            fixedCode={`# Mantener aporte proteico completo diario y equilibrio energetico moderado acorde a objetivo`}
            explanation="El cuerpo necesita ladrillos proteicos y energía razonable para fabricar tejido nuevo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Asegura una comida con 25–35 g de proteína y algo de carbohidrato complejo dentro de las dos horas posteriores a tu sesión de fuerza."
            ]}
            solutionCode={`// Ejemplo simple: tortilla de 3 huevos con patata/pan integral y fruta, o bowl de legumbres + arroz + yogur.`}
            language="javascript"
            solutionExplanation="Cumplir el total diario repartido importa mucho más que correr por un batido a los 5 minutos."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-11" accentColor="teal" objective="Aportas proteína y energía suficientes para sostener adaptación muscular." />

          {/* CAP 12 */}
          <h2 id="recuperacion-y-descarga" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 12. Recuperación, sueño, agujetas (DOMS) y semanas de descarga programada
          </h2>
          <p>
            <strong>Introducción:</strong> No creces mientras levantas la barra; mejoras en las 48 horas siguientes cuando duermes bien y descansas el músculo trabajado. Cada 6 a 8 semanas de progreso continuo, programar una <strong>semana de descarga</strong> (reduciendo series a la mitad o pesos un 20 %) limpia fatiga acumulada de tendones y sistema nervioso.
          </p>
          <CodeBlock
            code={`// Senales claras de que necesitas 5-7 dias de descarga suave:
const alertaFatiga = [
  "Pesos que manejabas comodo hace 2 semanas ahora se sienten pesadisimos",
  "Molestias persistentes en codos, rodillas o espalda baja",
  "Peor sueno nocturno y cero ganas de entrenar varios dias seguidos"
];
console.log("Solución: 1 semana con mismas tecnicas a 50-60% volumen -> vuelves mas fuerte la semana siguiente.");`}
            language="javascript"
            title="cuando_hacer_descarga.js"
          />
          <MistakeCard
            title="Entrenar todos los meses al 100 % sin semanas más ligeras ni respetar días de reposo"
            language="bash"
            wrongCode={`# Sumar peso todas las semanas 6 meses seguidos sin bajar nunca volumen hasta lesionarse`}
            errorText="La fatiga oculta en tendones acaba forzando un parón obligatorio de dos meses."
            fixedCode={`# Planificar descarga preventiva cada 6-8 semanas (o tras semanas de mucho estres laboral)`}
            explanation="Retroceder un paso voluntariamente en semana 7 te permite avanzar diez pasos más en las semanas 8–16."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Marca en tu calendario de entrenamiento la semana 7 como 'Semana de Descarga Técnica' reduciendo a 2 series ligeras cada ejercicio."
            ]}
            solutionCode={`// Aprovecha esa semana más corta para pulir técnica lenta y caminar extra al aire libre.`}
            language="javascript"
            solutionExplanation="Mantienes el hábito horario sin sobrecargar articulaciones."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-12" accentColor="teal" objective="Programas descansos y semanas de descarga preventiva para progresar todo el año." />

          {/* CAP 13 */}
          <h2 id="suplementacion-fuerza" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-teal-600 shrink-0" /> 13. Suplementación bajo evidencia: creatina y proteína frente a marketing
          </h2>
          <p>
            <strong>Introducción:</strong> El 95 % de pre-entrenos multicolores, BCAAs o supuestos "potenciadores de testosterona" son dinero desperdiciado si ya comes suficiente proteína. Solo dos ayudas simples cuentan con amplio respaldo práctico: <strong>creatina monohidrato</strong> (si eres sano y tu médico no indica lo contrario) y <strong>proteína en polvo</strong> únicamente como alimento cómodo cuando no llegas con comida normal.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Suplemento deportivo</th>
                  <th className="p-4 font-bold">Evidencia real</th>
                  <th className="p-4 font-bold">Conclusión práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Creatina Monohidrato (Creapure/sello)</td>
                  <td className="p-4 text-emerald-700 font-semibold">Muy alta en adultos sanos</td>
                  <td className="p-4 text-slate-700">3–5 g diarios constantes (no requiere fase carga)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Proteína Suero / Soja / Guisante</td>
                  <td className="p-4 text-emerald-700 font-semibold">Alimento cómodo equivalente a lácteos/soja</td>
                  <td className="p-4 text-slate-700">Útil solo si te falta tiempo para comida sólida</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">BCAAs / Glutamina / Pre-entrenos exóticos</td>
                  <td className="p-4 text-rose-700 font-semibold">Redundantes o muy baja utilidad extra</td>
                  <td className="p-4 text-slate-700">Innecesarios si ya alcanzas proteína diaria total</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Nota de tranquilidad sobre creatina monohidrato en analiticas:
// Puede elevar ligeramente creatinina serica en sangre de forma benigna por recambio muscular; avisa siempre a tu medico que la tomas.`}
            language="javascript"
            title="nota_medica_creatina.js"
          />

          <CodeBlock
            code={`// Suplementacion minimalista con respaldo clinico
const suplementacionFuerza = {
  nivelA: "creatina monohidrato 3-5g/dia",
  nivelCondicional: "proteina en polvo solo si falta en dieta",
  innecesario: "pre-entrenos con dosis ocultas o BCAAs"
};
console.log(suplementacionFuerza.nivelA);`}
            language="javascript"
            title="prioridad_suplementos_fuerza.js"
            output="creatina monohidrato 3-5g/dia"
          />
          <MistakeCard
            title="Tomar pre-entrenos con 350 mg de cafeína entrenando a las 19:30 destruyendo el sueño nocturno"
            language="bash"
            wrongCode={`# Doble cazo estimulante tarde -> entrenas excitado y duermes 5 horas agitadas`}
            errorText="Arruinas exactamente las horas de sueño profundo donde ibas a reparar y construir el músculo."
            fixedCode={`# Entrenar tarde sin estimulantes: hidratacion, musica y buena comida previa 2h antes`}
            explanation="El sueño reparador aporta diez veces más fuerza que cualquier estimulante nocturno."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Revisa si realmente te falta proteína en tus comidas normales antes de comprar ningún bote comercial."
            ]}
            solutionCode={`// Un vaso de leche/bebida soja alta en proteína o 200 g de yogur griego ya aportan 15–20 g de proteína sin suplementos.`}
            language="javascript"
            solutionExplanation="La comida real siempre va primero."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-13" accentColor="teal" objective="Ahorras dinero usando únicamente ayudas ergogénicas respaldadas si hacen falta." />

          {/* CAP 14 */}
          <h2 id="fuerza-mayores-sarcopenia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-teal-600 shrink-0" /> 14. Entrenamiento de fuerza a partir de los 45–65+ años contra la sarcopenia
          </h2>
          <p>
            <strong>Introducción:</strong> Con los años se vuelve más importante —no menos— entrenar fuerza, equilibrio y algo de potencia controlada (levantarse ágil de una silla, subir peldaños con seguridad). Las personas mayores responden con ganancias impresionantes de fuerza y autonomía a programas progresivos adaptados y seguros.
          </p>
          <CodeBlock
            code={`// Prioridades clave a partir de mediana edad y adultos mayores:
const fuerzaLongevidad = [
  "1. Fuerza en piernas (sentarse y levantarse sin apoyar manos, subir escaleras con carga)",
  "2. Equilibrio en apoyo unipodal + movilidad suave de cadera y columna toracica",
  "3. Fuerza de agarre y traccion alta para proteger hombros y postura",
  "4. Progresion paciente de tendones (subidas de carga pequeñas cada 3-4 semanas)"
];
console.log("Pilares 45+:", fuerzaLongevidad.length);`}
            language="javascript"
            title="fuerza_para_mayores.js"
            output="Pilares 45+: 4"
          />

          <CodeBlock
            code={`// Proteccion articular al progresar con edad
const ajusteArticular = {
  calentamientoEspecifico: "2-3 series progresivas antes del peso efectivo",
  rangoUtil: "profundidad sin dolor punzante articular",
  excentricas: "2-3 segundos controlados protegen tendones"
};
console.log(ajusteArticular.excentricas);`}
            language="javascript"
            title="cuidado_tendinoso_45_mas.js"
            output="2-3 segundos controlados protegen tendones"
          />
          <MistakeCard
            title="Decirle a padres o mayores de 65 años que 'a su edad solo pueden pasear despacio y no coger pesos'"
            language="javascript"
            wrongCode={`// Evitar todo esfuerzo muscular por miedo infundado -> perdida rapida de fuerza y riesgo de caidas`}
            errorText="La inactividad acelera la fragilidad ósea y muscular mucho más que el ejercicio controlado."
            fixedCode={`// Iniciar entrenamiento adaptado progresivo (bandas, maquinas o mancuernas ligeras) con visto bueno medico`}
            explanation="Entrenar fuerza adaptada a los 60 o 70 años es una de las mayores ganancias posibles en calidad de vida."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Prueba de equilibrio y pierna funcional hoy: cronometra si aguantas 20–30 segundos firme sobre una pierna (cerca de una pared por seguridad) y prueba levantarte de una silla sin impulso de brazos."
            ]}
            solutionCode={`// Practicar 5 sentadillas controladas a silla + equilibrio cada dos días mejora notablemente estabilidad.`}
            language="javascript"
            solutionExplanation="Medir gestos cotidianos reales conecta el gimnasio con tu autonomía diaria."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Nutrición y Descarga"
            question="¿Cuál es la señal práctica más clara para aplicar una 'semana de descarga' bajando volumen/cargas al 50–60 %?"
            options={[
              "Cuando acumulas fatiga sistémica tras 6–8 semanas exigentes, bajan tus marcas recientes y sientes molestias tendinosas o sueño peor",
              "Justo después de la primera sesión de la semana 1",
              "Únicamente si tomas proteína en polvo",
              "Cuando te apetece saltarte el calentamiento"
            ]}
            correctIndex={0}
            explanation="Correcto: programar descargas periódicas disipa fatiga del sistema nervioso y tendones previniendo lesiones."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-14" accentColor="teal" objective="Adaptas fuerza, potencia segura y equilibrio a cada etapa de la vida." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Programa Base de 12 Semanas</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: rutina Full Body A/B lista para arrancar esta semana.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="programa-12-semanas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-teal-600 shrink-0" /> 15. Programa completo base de 12 semanas para principiantes e intermedios
          </h2>
          <p>
            <strong>Introducción:</strong> Cambia el "cada día invento algo distinto" por doce semanas estables alternando Sesión A y Sesión B tres veces por semana (ej. lunes, miércoles y viernes). Con solo cinco ejercicios por sesión cubres todo el cuerpo en 45 minutos incluyendo calentamiento RAMP.
          </p>
          <CodeBlock
            code={`// Programa Full Body A / B (3 dias/semana alternando A-B-A y B-A-B, doble progresion 8-12 reps):
const programa12Semanas = {
  sesionA: [
    "Sentadilla Goblet / Prensa: 3 x 8-12 (RIR 2)",
    "Press Pecho Mancuernas / Flexiones: 3 x 8-12 (RIR 2)",
    "Remo en Polea o Mancuerna: 3 x 8-12 (RIR 2)",
    "Elevaciones laterales hombros: 2 x 12-15 (RIR 1)",
    "Plancha frontal controlada: 3 x 30-45s"
  ],
  sesionB: [
    "Peso Muerto Rumano Mancuernas / Maquina isquios: 3 x 8-12 (RIR 2)",
    "Press Militar Mancuernas sentado: 3 x 8-12 (RIR 2)",
    "Jalon al pecho / Dominada asistida: 3 x 8-12 (RIR 2)",
    "Zancadas atras controladas: 2 x 10/pierna (RIR 2)",
    "Paseo del granjero (cargar peso en manos): 3 x 30m"
  ]
};
console.log("Ejercicios por sesion:", programa12Semanas.sesionA.length);`}
            language="javascript"
            title="programa_12_semanas_ab.js"
            output="Ejercicios por sesion: 5"
          />
          <MistakeCard
            title="Cambiar de rutina cada dos semanas ('confundir al músculo') antes de haber progresado nada"
            language="bash"
            wrongCode={`# Cambiar los 10 ejercicios cada lunes segun el video viral de esa semana`}
            errorText="Tu cuerpo pasa todo el tiempo reaprendiendo coordinación inicial sin poder aplicar sobrecarga progresiva."
            fixedCode={`# Mantener los mismos ejercicios base durante 10-12 semanas registrando cada mejora`}
            explanation="El músculo crece porque mejoras marcas sobre movimientos conocidos, no por variar al azar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Copia el programa Sesión A / B de este capítulo en tu app de notas o libreta física y completa tu primera Semana 1 priorizando técnica limpia RIR 2–3."
            ]}
            solutionCode={`// En Semana 7 reduce temporalmente a 2 series ligeras de descarga y retoma Semanas 8–12 buscando nuevos récords limpios.`}
            language="javascript"
            solutionExplanation="Doce semanas registradas con constancia transforman por completo fuerza y confianza física."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Programa de 12 Semanas"
            question="¿Por qué conviene mantener los mismos ejercicios principales durante 10–12 semanas en lugar de cambiar la rutina completa cada semana?"
            options={[
              "Porque consolidar coordinación técnica permite medir y aplicar sobrecarga progresiva real en peso y repeticiones",
              "Porque cambiar de ejercicios cada lunes quema más tendones",
              "Porque el calentamiento RAMP solo funciona una vez al año",
              "Porque no se puede descansar más de 15 segundos entre series"
            ]}
            correctIndex={0}
            explanation="Correcto: progresar en movimientos estables medidos durante bloques de 10–12 semanas produce adaptaciones reales."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-15" accentColor="teal" objective="Ejecutas un programa de fuerza de 12 semanas medible, seguro y efectivo." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 6 Programas y Calculadoras de Entrenamiento
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas listas en JSON y JavaScript para programar 2, 3 o 4 días, calcular progresión de peso y gestionar descargas seguras.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Rutina minimalista de 2 días Full Body (40 min/día)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "dia1_martes": ["Sentadilla Goblet 3x8-12", "Press Mancuernas 3x8-12", "Remo 3x8-12", "Plancha 3x40s"],
  "dia2_viernes": ["Peso Muerto Rumano 3x8-12", "Press Militar 3x8-12", "Jalon/Dominada 3x8-12", "Zancadas 2x10"]
}`}
              language="json"
              title="proyecto_1_fullbody_2dias.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Calculador automático de Doble Progresión (cuándo subir kg)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function siguienteSesion(pesoActualKg, repsSeries, topeReps = 12, saltoKg = 2.5) {
  const listoParaSubir = repsSeries.every((r) => r >= topeReps);
  return listoParaSubir ? { nuevoPesoKg: pesoActualKg + saltoKg, metaReps: 8 } : { mantenerPesoKg: pesoActualKg, objetivo: "Sumar +1 rep" };
}
console.log(siguienteSesion(20, [12, 12, 12]));`}
              language="javascript"
              title="proyecto_2_doble_progresion.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Plantilla Torso-Pierna 4 días para intermedios</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "lunes_TorsoA": ["Press banca 3x6-10", "Remo barra/polea 3x8-12", "Press militar 3x8-12", "Jalon 3x10-12"],
  "martes_PiernaA": ["Sentadilla/Prensa 3x6-10", "Peso muerto rumano 3x8-12", "Gemelos 3x12-15", "Plancha 3x45s"],
  "jueves_TorsoB": ["Flexiones/Inclinado 3x8-12", "Remo mancuerna 3x8-12", "Elevaciones lat 3x12-15", "Biceps/Triceps 2x12"],
  "viernes_PiernaB": ["Zancadas 3x10", "Curl femoral 3x10-12", "Hip thrust 3x8-12", "Paseo granjero 3x30m"]
}`}
              language="json"
              title="proyecto_3_torso_pierna_4d.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Rutina completa en casa sin máquinas (solo mancuernas/bandas)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "calentamientoRAMP": "8 min movilidad + 2 series ligeras aproximacion",
  "circuitoA": "Sentadilla bulgara 3x8-12/pierna + Flexiones pies elevados 3x8-15",
  "circuitoB": "Remo mancuerna apoyo banco 3x10-12 + Peso muerto rumano 1 pierna/dos manos 3x10-12",
  "cierreCore": "Plancha lateral + Dead bug 3 series controladas"
}`}
              language="json"
              title="proyecto_4_rutina_casa.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Calculador de series semanales totales por grupo muscular</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const seriesEspaldaSemana = { lunesRemo: 3, miercolesJalon: 3, viernesRemo: 3 };
const total = Object.values(seriesEspaldaSemana).reduce((a, b) => a + b, 0);
console.log("Total series efectivas espalda/semana:", total, "(optimo 6-14)");`}
              language="javascript"
              title="proyecto_5_volumen_grupo.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Planificador automático de Semana de Descarga (Semana 7)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function aplicarDescarga(seriesHabituales, pesoHabitualKg) {
  return {
    seriesDescarga: Math.max(1, Math.round(seriesHabituales * 0.5)),
    pesoDescargaKg: Math.round(pesoHabitualKg * 0.8),
    rirObjetivo: "Dejar 4-5 reps facil en reserva"
  };
}
console.log(aplicarDescarga(4, 60));`}
              language="javascript"
              title="proyecto_6_calculador_descarga.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> Glosario de Entrenamiento de Fuerza (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-teal-600 shrink-0" /> Preguntas Frecuentes sobre Entrenamiento de Fuerza
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-teal-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Referencias científicas y guías complementarias</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.acsm.org/education-resources/trending-topics-resources/physical-activity-guidelines" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">ACSM (American College of Sports Medicine) — Guías oficiales de actividad física y fuerza <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.who.int/es/news-room/fact-sheets/detail/physical-activity" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OMS — Directrices sobre fortalecimiento muscular semanal <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Acompaña tu entreno con descanso y nutrición real:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/alimentacion-saludable" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-teal-600 hover:bg-teal-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Alimentación Saludable
                </Link>
                <Link href="/guias/optimizacion-sueno" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-teal-800 bg-teal-100 hover:bg-teal-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Arquitectura del Sueño
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="entrenamiento-fuerza" />

          <div className="bg-teal-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Combina Fuerza Progresiva con Nutrición y Descanso
              </h2>
              <p className="text-teal-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Cada kilo de músculo fuerte protege tu longevidad funcional. Consolida tus resultados cuidando proteínas diarias y 7–8 horas de descanso nocturno.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/biohacking-longevidad" className="no-underline bg-white text-teal-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-50 transition-all shadow-lg flex items-center gap-2">
                  Longevidad Funcional <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/cocina-nutricion-batch" className="no-underline bg-teal-700 text-white border border-teal-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-800 transition-all shadow-lg flex items-center gap-2">
                  Cocina Batch Semanal <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
