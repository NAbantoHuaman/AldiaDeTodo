import Link from 'next/link';
import Image from 'next/image';
import {
  Dumbbell, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Activity, Heart, Flame, CheckCircle
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ProtocolCard from '@/components/guias/ProtocolCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import FormulaCard from '@/components/guias/FormulaCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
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
    dateModified: '2026-12-07',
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
            Durante décadas se pensó que levantar pesas era un pasatiempo reservado a deportistas de competición o a quienes buscaban volumen estético. Hoy la fisiología clínica demuestra lo contrario: el músculo esquelético actúa como un órgano endocrino y metabólico decisivo. Cada vez que contraes fibras musculares contra una resistencia externa, el tejido libera mensajeros bioquímicos llamados <strong>mioquinas</strong>, que reducen la inflamación crónica de bajo grado, mejoran la sensibilidad a la insulina y envían señales protectoras al cerebro, el hígado y el sistema cardiovascular.
          </p>
          <p>
            Además de actuar como el mayor depósito de glucógeno del organismo, la masa muscular funciona como un amortiguador mecánico para tus huesos y articulaciones. Cuando aplicas carga progresiva sobre piernas, caderas y columna, las células óseas reciben el estímulo directo que necesitan para mineralizarse y frenar la pérdida de densidad ósea con el paso de los años. A la vez, unos glúteos, dorsales y cuádriceps fuertes descargan la presión cotidiana que sufren rodillas y espalda baja tras largas jornadas sentado frente a una pantalla.
          </p>
          <p>
            Lo más alentador es que no necesitas vivir en el gimnasio para cosechar estos beneficios. La Organización Mundial de la Salud y el Colegio Americano de Medicina del Deporte coinciden en que <strong>dos sesiones semanales de 40 minutos</strong>, sostenidas con constancia durante 50 semanas, suman 100 entrenamientos al año: una dosis suficiente para transformar tu composición corporal, tu postura y tu reserva funcional desde los 20 hasta pasados los 75 años.
          </p>

          <ProtocolCard
            title="Regla de las 100 sesiones al año: cómo construir tu base mínima"
            subtitle="Cuatro beneficios medibles que aparecen cuando sostienes 2–3 días semanales de fuerza"
            duration="40–45 min por sesión"
            intensity="Constancia sostenible"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Mejor manejo de la glucosa en sangre",
                detail: "El músculo activo capta glucosa circulante con menor demanda de insulina, estabilizando energía tras las comidas.",
                cue: "Incluso 2 sesiones bien ejecutadas a la semana mejoran marcadores glucémicos en 8–12 semanas."
              },
              {
                label: "Estímulo directo de densidad ósea",
                detail: "La tracción del tendón sobre el hueso durante sentadillas, remos y empujes frena la pérdida mineral asociada a la edad.",
                cue: "La carga progresiva supera ampliamente al caminar plano para fortalecer fémur y columna."
              },
              {
                label: "Blindaje articular para trabajos de oficina",
                detail: "Fortalecer espalda alta, glúteos y abdomen profundo alivia sobrecargas crónicas en cuello, hombros y zona lumbar."
              },
              {
                label: "Reserva metabólica y autonomía funcional",
                detail: "Conservar masa muscular preserva tu gasto energético basal y mantiene intactos gestos diarios como subir escaleras o cargar compras."
              }
            ]}
            note="Piensa en el entrenamiento de fuerza como una cita fija de salud preventiva: cumplir 2 días el 90 % de las semanas rinde mucho más que entrenar 6 días durante tres semanas y abandonar."
          />

          <MythVsEvidenceCard
            title="Solo cardio largo y dieta restrictiva para 'bajar de peso'"
            mythLabel="Error frecuente"
            myth="Recortar calorías de forma agresiva y hacer una hora diaria de cinta o bicicleta estática sin tocar pesas para ver bajar rápido el número en la báscula."
            consequence="Sin señal mecánica de fuerza, una parte relevante del peso perdido proviene de masa muscular valiosa, dejando sensación de fatiga, menor gasto basal y mayor facilidad de rebote."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Combinar 2–3 sesiones semanales de entrenamiento de fuerza con caminatas diarias y un aporte suficiente de proteína para que el cuerpo conserve el músculo y pierda principalmente grasa."
            explanation="El estímulo contra resistencia le envía al organismo la señal biológica inequívoca de que necesita conservar su tejido muscular incluso durante un déficit calórico moderado."
            source="ACSM Position Stand on Progression Models in Resistance Training & OMS (2020)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Elige dos o tres días fijos no consecutivos de tu semana (por ejemplo, lunes, miércoles y viernes) y bloquea 45 minutos en tu calendario como una cita fija de salud.",
              "Define un horario realista de respaldo (por ejemplo, sábado por la mañana) por si un compromiso laboral desplaza una de tus sesiones."
            ]}
            solutionText={`Ejemplo de agenda realista:\n• Días principales: lunes y jueves a las 18:30 (45 minutos totales).\n• Tercer día opcional o respaldo: sábado a las 10:00.\n• Regla de oro: nunca fallar dos sesiones seguidas.`}
            solutionExplanation="Fijar día y hora elimina la fricción de decidir cada tarde si te apetece entrenar, que es la causa principal de abandono durante los dos primeros meses."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-01" accentColor="teal" objective="Comprendes el rol protector endocrino, óseo y metabólico del músculo." />

          {/* CAP 2 */}
          <h2 id="tension-mecanica-hipertrofia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Flame className="w-8 h-8 text-teal-600 shrink-0" /> 2. Tensión mecánica e hipertrofia real frente a solo &apos;quemar calorías&apos;
          </h2>
          <p>
            Uno de los malentendidos más costosos al empezar es juzgar la calidad de una sesión por el sudor acumulado o las pulsaciones del reloj inteligente. Acabar sin aire tras un circuito frenético de saltos con mancuernas muy ligeras te deja agotado a nivel cardiovascular, pero genera muy poca adaptación muscular. Para que tus fibras se vuelvan más fuertes y grandes necesitan <strong>tensión mecánica</strong>: soportar una carga desafiante mientras se estiran y se contraen de forma controlada a lo largo de un recorrido amplio.
          </p>
          <p>
            Cuando la carga es suficientemente exigente —por ejemplo, un peso con el que puedes completar entre 6 y 15 repeticiones buenas antes de acercarte a tu límite técnico— tu sistema nervioso recluta las fibras musculares de umbral alto, que son las que mayor potencial de crecimiento y fuerza poseen. En las últimas repeticiones de esa serie la velocidad se reduce de manera natural aunque intentes empujar con firmeza: ahí es exactamente donde ocurre el estímulo real de hipertrofia, no en el jadear por falta de descanso.
          </p>
          <p>
            La calidad de cada repetición multiplica ese estímulo sin necesidad de cargas peligrosas. Controlar la <strong>fase excéntrica</strong> (la bajada del peso) durante 2 a 3 segundos, hacer una breve pausa sin rebotar en el punto de mayor estiramiento y subir con intención firme coloca toda la tensión en el músculo objetivo mientras protege cápsulas articulares y tendones.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Variable de la sesión</th>
                  <th className="p-4 font-bold">Circuito cardio agotador</th>
                  <th className="p-4 font-bold">Sesión real de fuerza e hipertrofia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Carga utilizada</td>
                  <td className="p-4 text-slate-700">Muy ligera para aguantar saltos o tiempos largos</td>
                  <td className="p-4 text-teal-800 font-semibold">Desafiante y medible (rango 6–15 repeticiones)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Motivo por el que paras</td>
                  <td className="p-4 text-slate-700">Falta de aire, pulso disparado o reloj a cero</td>
                  <td className="p-4 text-teal-800 font-semibold">Tensión muscular local cercana a RIR 1–3</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Descanso entre series</td>
                  <td className="p-4 text-slate-700">10–20 segundos (fatiga acumulada)</td>
                  <td className="p-4 text-teal-800 font-semibold">90–180 segundos para recuperar fuerza útil</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Resultado a 6 meses</td>
                  <td className="p-4 text-slate-700">Mejora puntual de aguante, poco cambio muscular</td>
                  <td className="p-4 text-teal-800 font-semibold">Más fuerza, tono real y estructura articular sólida</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Mover pesas rápido con balanceo para terminar antes la serie"
            mythLabel="Error frecuente"
            myth="Dejar caer la barra o las mancuernas por gravedad, rebotar abajo y usar un tirón de espalda baja para levantar más kilos en menos segundos."
            consequence="Desperdicias la fase excéntrica —donde el músculo genera más tensión útil— y transfieres el impacto brusco a tendones, hombros y discos lumbares."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Aplicar un tempo limpio: bajar en 2–3 segundos controlados sintiendo el estiramiento, frenar suave en el fondo sin rebote y subir con empuje firme y controlado."
            explanation="Diez repeticiones controladas con recorrido completo reclutan más fibras y estimulan mucha más hipertrofia que quince repeticiones aceleradas con inercia."
            source="Schoenfeld et al. — Efecto de la duración de repetición y control excéntrico en hipertrofia."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "En tu próxima sesión, cuenta mentalmente «mil uno, mil dos» durante la bajada de cada repetición en tus tres ejercicios principales (por ejemplo, sentadilla, flexiones o remo).",
              "Compara cómo se siente el músculo objetivo con un peso ligeramente menor pero sin rebotes frente a mover una carga más pesada con prisa."
            ]}
            solutionText={`Ritmo de referencia fácil de recordar (tempo 3-1-1):\n• 2 a 3 segundos al bajar controlando el peso.\n• Pausa breve de medio a un segundo en el punto de mayor estiramiento.\n• Subida firme y fluida en 1 segundo sin tirones ni hiperextensiones.`}
            solutionExplanation="Dominar la bajada reduce la necesidad de usar cargas desproporcionadas, enseña el recorrido exacto a tu sistema nervioso y fortalece los tendones de manera segura."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-02" accentColor="teal" objective="Generas tensión mecánica real controlando rangos y bajadas sin rebotes." />

          {/* CAP 3 */}
          <h2 id="cinco-patrones-basicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 3. Los cinco patrones básicos: empuje, tracción, rodilla, bisagra y core
          </h2>
          <p>
            Cuando entras a un gimnasio o miras rutinas en redes sociales parece que existen cientos de ejercicios secretos que debes memorizar. En realidad, el cuerpo humano se organiza alrededor de <strong>cinco patrones motores fundamentales</strong>. Cubrirlos de forma equilibrada cada semana garantiza que trabajas todos los grandes grupos musculares, optimizas tu tiempo y previenes descompensaciones posturales entre la parte delantera y la trasera del cuerpo.
          </p>
          <p>
            Un principio sencillo de higiene articular consiste en mantener al menos una proporción 1:1 —e incluso ligeramente favorable a la espalda— entre <strong>empuje y tracción</strong>. Quienes trabajan frente a un ordenador ya pasan muchas horas con el pecho acortado y los hombros adelantados; añadir diez series de press de pecho sin equilibrarlas con remos y jalones agrava esa postura. De forma paralela, en el tren inferior conviene combinar ejercicios dominantes de rodilla (como sentadillas o zancadas) con ejercicios de bisagra de cadera (como peso muerto rumano o puente de glúteo) para proteger rodillas e isquiotibiales.
          </p>
          <p>
            El quinto patrón, el <strong>core anti-movimiento</strong>, no busca hacer cientos de encogimientos rápidos del cuello, sino enseñar a tu faja abdominal a resistir fuerzas que intentan arquear o rotar tu columna bajo carga. Planchas limpias, planchas laterales y paseos del granjero con mancuernas construyen un torso estable que transfiere fuerza a todos los demás levantamientos.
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
                  <td className="p-4 font-bold text-slate-900">1. Empuje (Horizontal / Vertical)</td>
                  <td className="p-4 text-slate-700">Pecho, hombros, tríceps</td>
                  <td className="p-4 text-slate-700">Flexiones inclinadas, press mancuernas, press militar</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Tracción (Horizontal / Vertical)</td>
                  <td className="p-4 text-slate-700">Espalda alta, dorsal, bíceps</td>
                  <td className="p-4 text-slate-700">Remo mancuerna/polea, jalón al pecho, dominada asistida</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Dominante de rodilla</td>
                  <td className="p-4 text-slate-700">Cuádriceps, glúteos</td>
                  <td className="p-4 text-slate-700">Sentadilla Goblet, prensa de piernas, zancada atrás</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">4. Bisagra de cadera</td>
                  <td className="p-4 text-slate-700">Isquiotibiales, glúteo mayor, erectores</td>
                  <td className="p-4 text-slate-700">Peso muerto rumano, puente de glúteo, hip thrust</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">5. Core y transporte de carga</td>
                  <td className="p-4 text-slate-700">Abdomen profundo, oblicuos, agarre</td>
                  <td className="p-4 text-slate-700">Plancha frontal/lateral, Dead Bug, paseo del granjero</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Entrenar solo los músculos del espejo (pecho, bíceps y abdominales)"
            mythLabel="Error frecuente"
            myth="Acumular 12 series semanales de pecho y brazos mientras la espalda alta, los glúteos y la cadena posterior de piernas reciben cero trabajo directo."
            consequence="Tira de los hombros hacia delante empeorando la postura cervical, limita la salud del manguito rotador y deja descompensaciones claras alrededor de rodillas y zona lumbar."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Cubrir de manera equilibrada los cinco patrones cada semana y asegurar al menos una serie de tracción (remo o jalón) por cada serie de empuje."
            explanation="Una espalda superior fuerte y unos glúteos activos estabilizan hombros y pelvis, permitiéndote empujar más peso con seguridad y mantener una postura cómoda fuera del gimnasio."
            source="Principios de programación equilibrada NSCA (National Strength and Conditioning Association)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Asigna hoy un ejercicio cómodo, indoloro y adecuado a tu material actual para cada uno de los cinco patrones motores.",
              "Comprueba que tus series semanales de tracción igualan o superan ligeramente a las de empuje."
            ]}
            solutionText={`Ejemplo listo para entrenar en casa con mancuernas:\n1. Empuje: flexiones inclinadas o press con mancuernas en banco/suelo.\n2. Tracción: remo a una mano apoyado en banco o silla firme.\n3. Rodilla: sentadilla Goblet sujetando una mancuerna al pecho.\n4. Bisagra: peso muerto rumano con mancuernas controlando espalda neutra.\n5. Core: plancha frontal o paseo del granjero cargado.`}
            solutionExplanation="Con cinco ejercicios bien elegidos cubres más del 90 % de los objetivos de fuerza, salud articular y composición corporal sin complicarte con rutinas interminables."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-03" accentColor="teal" objective="Cubres los cinco patrones motores evitando descompensaciones." />

          {/* CAP 4 */}
          <h2 id="sobrecarga-progresiva" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-teal-600 shrink-0" /> 4. Sobrecarga progresiva sostenible sin sacrificar técnica ni lesionarse
          </h2>
          <p>
            Tu cuerpo es una máquina de adaptación extraordinaria: si levantas exactamente las mismas mancuernas de 8 kg durante doce repeticiones cada lunes de enero a diciembre, el estímulo deja de resultar desafiante al cabo de pocas semanas y las adaptaciones se detienen. Para seguir construyendo fuerza y músculo hace falta aplicar <strong>sobrecarga progresiva</strong>, es decir, aumentar de manera gradual, paciente y medible el reto que superan tus fibras.
          </p>
          <p>
            El error típico consiste en pensar que progresar significa añadir discos todas las semanas a cualquier precio. En la práctica, el músculo suele adaptarse más rápido que los tendones y ligamentos. Por eso el método más limpio y seguro para principiantes e intermedios es la <strong>Doble Progresión</strong>: trabajas dentro de un rango definido de repeticiones —por ejemplo, 3 series de 8 a 12— con un peso fijo. Semana tras semana buscas añadir repeticiones limpias con técnica idéntica hasta completar 12 en las tres series; solo entonces subes un escalón pequeño de peso (2 a 2.5 kg en tren superior o 2.5 a 5 kg en tren inferior) y vuelves a empezar desde 8 repeticiones.
          </p>
          <p>
            Para que este sistema funcione existe un requisito no negociable: <strong>registrar tus sesiones</strong>. La memoria falla al cabo de diez días, pero anotar ejercicio, peso, series y repeticiones en una libreta pequeña o en las notas del teléfono convierte cada entrenamiento en una referencia exacta que te dice qué intentar superar hoy sin adivinar.
          </p>

          <FormulaCard
            title="Regla práctica de la Doble Progresión (cuándo subir carga)"
            formula="Mismo peso → Consolidar 8 → 12 reps en TODAS las series → Subir +2 a 2.5 kg → Volver a 8 reps"
            variables={[
              { symbol: "Rango", label: "Margen objetivo de repeticiones limpias (ej. 8–12 reps en hipertrofia general)" },
              { symbol: "Techo", label: "Completar el límite superior (12/12/12) con la misma técnica y recorrido completo" },
              { symbol: "Salto", label: "Incremento conservador de carga (+2 a 2.5 kg en torso; +2.5 a 5 kg en pierna)" },
              { symbol: "Piso", label: "Repeticiones iniciales al subir peso (vuelves a ~8 reps y reinicias el ciclo)" }
            ]}
            example={{
              title: "Evolución real en Remo con mancuerna (3 series de 8–12)",
              inputs: ["Semana 1: 12 kg → 8, 8, 8", "Semana 3: 12 kg → 11, 10, 10", "Semana 5: 12 kg → 12, 12, 12"],
              calculation: "En la Semana 5 alcanzas el techo limpio (12 repeticiones en las tres series sin balancear el torso).\nEn la Semana 6 pasas a mancuernas de 14 kg y completas 8, 8, 8 con técnica sólida.",
              result: "+2 kg de carga consolidada en 6 semanas sin sacrificar técnica"
            }}
            takeaway="Si en alguna semana solo sumas +1 repetición en la primera serie (por ejemplo pasar de 9, 8, 8 a 10, 8, 8), ya estás progresando. Pequeños pasos repetidos construyen grandes marcas."
            accentColor="teal"
          />

          <MythVsEvidenceCard
            title="Subir peso cada semana acortando cada vez más el recorrido"
            mythLabel="Error frecuente"
            myth="Cargar 70 kg en sentadilla o prensa bajando apenas un cuarto del recorrido solo para presumir de un número más alto en la barra."
            consequence="Engañas a tu registro: reduces la tensión en el punto de mayor estiramiento muscular mientras sometes rodillas y espalda a cargas compresivas para las que aún no están listas."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Mantener un estándar técnico idéntico en cada repetición (misma profundidad, misma bajada controlada) y subir carga únicamente al dominar la parte alta del rango de repeticiones."
            explanation="La sobrecarga progresiva solo es real cuando comparas repeticiones estandarizadas; acortar el rango reduce el estímulo real aunque la barra pese más."
            source="Evidencia en rango completo de movimiento (ROM) e hipertrofia muscular."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Crea una nota rápida en tu móvil o abre una libreta dedicada con tres columnas simples: Ejercicio, Peso y Series × Repeticiones.",
              "Registra tu siguiente entrenamiento completo y fija como meta de la semana próxima sumar al menos +1 repetición limpia en cada ejercicio manteniendo la misma profundidad."
            ]}
            solutionText={`Ejemplo de registro minimalista en notas:\n• Sentadilla Goblet — 16 kg: 10, 9, 9 (RIR 2)\n• Press mancuernas — 10 kg c/u: 11, 10, 9 (RIR 2)\n• Remo 1 mano — 14 kg: 12, 11, 10 (RIR 2)\nMeta próxima sesión: buscar 10-10-9 en sentadilla y cerrar 12-12-11 en remo.`}
            solutionExplanation="Ver tu progreso escrito en blanco y negro refuerza la motivación mucho más que depender de sensaciones subjetivas al mirarte al espejo cada semana."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-04" accentColor="teal" objective="Aplicas doble progresión registrada sin sacrificar limpieza técnica." />

          {/* CAP 5 */}
          <h2 id="calentamiento-ramp" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 5. Calentamiento efectivo RAMP en ocho minutos antes de cargar peso
          </h2>
          <p>
            Pasar directamente de ocho horas sentado en frío frente al escritorio a levantar tu peso máximo en la primera serie es una receta innecesaria para tirones musculares y molestias articulares. En el extremo opuesto, invertir 25 minutos caminando lento en la cinta o haciendo estiramientos estáticos prolongados antes de empezar te roba tiempo útil y reduce momentáneamente la capacidad de producir fuerza explosiva.
          </p>
          <p>
            La preparación moderna se resume en el protocolo <strong>RAMP</strong> (por sus siglas en inglés: <em>Raise, Activate, Mobilize, Potentiate</em>), que en apenas ocho minutos eleva la temperatura corporal, lubrica las articulaciones que vas a usar y ensaya el gesto exacto de tu primer ejercicio con cargas progresivas. Sus últimas series —las <strong>series de aproximación</strong>— son la parte más valiosa: le permiten a tu sistema nervioso calibrar el equilibrio, la postura y la velocidad antes de llegar al peso efectivo.
          </p>
          <p>
            Un matiz útil respecto a la flexibilidad: los estiramientos estáticos pasivos mantenidos más de 60 segundos por músculo se reservan mejor para el final de la sesión o para días de movilidad suave. Antes de levantar peso, tu cuerpo responde mucho mejor a movimientos dinámicos controlados y cargas ligeras ascendentes.
          </p>

          <RoutineTimerCard
            title="Calentamiento RAMP guiado de 8 minutos"
            subtitle="Prepara pulso, articulaciones y sistema nervioso antes de tu primer levantamiento pesado"
            accentColor="teal"
            items={[
              {
                name: "1. Raise — Elevar temperatura corporal",
                durationSeconds: 120,
                cue: "Caminata viva, bicicleta suave, remo o saltos bajos hasta notar calor ligero sin fatigarte."
              },
              {
                name: "2. Mobilize — Movilidad dinámica específica",
                durationSeconds: 120,
                cue: "Círculos controlados de hombros, gato-camello lumbar, aperturas de cadera y 8 sentadillas sin peso."
              },
              {
                name: "3. Activate — Activación escapular y glútea",
                durationSeconds: 120,
                cue: "12 puentes de glúteo con pausa arriba, 10 separaciones con banda elástica (band pull-apart) y plancha corta de 20 s."
              },
              {
                name: "4. Potentiate — 2 series de aproximación",
                durationSeconds: 120,
                cue: "Haz 8 reps al ~50 % de tu carga de trabajo y 4 reps al ~75 % con velocidad limpia, sin cansarte."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Saltarse las series de aproximación e ir directo al 100 % de la carga"
            mythLabel="Error frecuente"
            myth="Cargar desde la primera serie el peso máximo de trabajo en sentadilla, press o remo nada más entrar al gimnasio para ahorrar cinco minutos."
            consequence="El sistema nervioso aún no ha afinado la trayectoria motora, la sensación de peso es artificialmente más dura y aumenta el riesgo de distensiones musculares o pinzamientos."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Ejecutar 2 a 3 series cortas de aproximación ascendente (por ejemplo 50 % × 8 reps y 75 % × 4 reps) antes de tu primer ejercicio multiarticular del día."
            explanation="Las series de aproximación engrasan exactamente el patrón que vas a cargar sin agotar reservas energéticas, mejorando tu rendimiento real en las series efectivas."
            source="Protocolo RAMP de Ian Jeffreys (NSCA) para preparación neuromuscular."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Usa el temporizador RAMP de este capítulo antes de tu próxima sesión y comprueba cuánto más sólida y fluida se siente tu primera serie efectiva.",
              "Anota qué dos pesos de aproximación usarás antes de tu primer ejercicio de tren inferior y de tren superior."
            ]}
            solutionText={`Ejemplo de aproximación antes de Sentadilla Goblet con 20 kg:\n• Aproximación 1: 8 repeticiones solo con peso corporal bajando suave.\n• Aproximación 2: 6 repeticiones con 10 kg.\n• Aproximación 3: 3 repeticiones con 16 kg.\n• Descansas 60 segundos y entras listo a tus 3 series efectivas con 20 kg.`}
            solutionExplanation="Una aproximación bien escalonada tarda menos de tres minutos, te protege en frío y te permite rendir mejor desde la primera serie válida."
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
            Una rutina escrita en papel dice «3 × 10», pero ese número por sí solo no indica qué tan duro estás trabajando. Si terminas tus diez repeticiones sintiendo que podrías haber completado veintidós sin despeinarte, el peso resulta demasiado suave como para obligar a tu cuerpo a fortalecerse. En el extremo opuesto, forzar cada serie hasta deformar la postura genera fatiga excesiva en el sistema nervioso y dispara el riesgo de sobrecarga articular.
          </p>
          <p>
            Para medir el esfuerzo real de forma sencilla se utilizan dos escalas equivalentes: <strong>RIR</strong> (Repeticiones en Reserva, cuántas repeticiones buenas más podrías haber hecho) y <strong>RPE</strong> (Esfuerzo Percibido del 1 al 10). La zona más productiva y sostenible para la mayoría de objetivos se sitúa entre <strong>RIR 1 y RIR 3</strong> (RPE 7 a 9). En ejercicios multiarticulares grandes como sentadillas, remos o peso muerto rumano conviene quedarse en RIR 2–3 para mantener una postura impecable; en máquinas guiadas o ejercicios pequeños de brazos y hombros puedes acercarte con seguridad a RIR 1.
          </p>
          <p>
            Al principio es normal subestimar cuántas repeticiones te quedan realmente en el tanque. Una manera segura de calibrar tu percepción consiste en elegir una vez cada varias semanas un ejercicio de muy bajo riesgo —como flexiones o prensa de piernas guiada— y comprobar en la última serie cuántas repeticiones limpias salen antes de que la velocidad se frene claramente sin perder postura.
          </p>

          <FormulaCard
            title="Relación práctica entre esfuerzo percibido (RPE) y repeticiones en reserva (RIR)"
            formula="RPE ≈ 10 − RIR  |  Zona productiva estándar: RIR 1–3 (RPE 7–9)"
            variables={[
              { symbol: "RIR 5+", label: "Esfuerzo muy ligero (RPE ≤ 5): útil para calentar o descargar, insuficiente como serie efectiva" },
              { symbol: "RIR 2–3", label: "Zona óptima (RPE 7–8): ideal en ejercicios grandes multiarticulares protegiendo técnica" },
              { symbol: "RIR 1–2", label: "Alta exigencia segura (RPE 8–9): excelente en máquinas guiadas y ejercicios accesorios" },
              { symbol: "RIR 0", label: "Fallo técnico (RPE 10): reservar puntualmente para última serie en ejercicios muy seguros" }
            ]}
            example={{
              title: "Cómo ajustar el peso con RIR en una sesión real",
              inputs: ["Meta: 3 × 8–12 @ RIR 2", "Serie 1 con 10 kg: 12 reps sintiendo RIR 4"],
              calculation: "Al terminar en 12 reps sobrándote todavía 4 repeticiones limpias, la carga quedó por debajo de tu zona efectiva.\nSubes a 12 kg en la siguiente serie y logras 10 reps sintiendo que te quedaban 2 limpias (RIR 2).",
              result: "Carga calibrada a RIR 2 (RPE 8): máximo estímulo con técnica intacta"
            }}
            takeaway="Autorregular por RIR adapta tu entrenamiento automáticamente a días de buen descanso y a semanas con estrés laboral sin romper la progresión."
            accentColor="teal"
          />

          <MythVsEvidenceCard
            title="Detener la serie exactamente al llegar a '10' cuando aún podrías hacer 18"
            mythLabel="Error frecuente"
            myth="Cumplir mecánicamente las 10 repeticiones escritas en la hoja con una mancuerna ligera sin notar esfuerzo muscular real ni ralentización en las últimas repeticiones."
            consequence="El entrenamiento se vuelve un mero calentamiento repetido mes tras mes: pasas horas entrenando sin darle al músculo una razón biológica para adaptarse."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Elegir una carga que haga que las repeticiones finales del rango objetivo resulten genuinamente exigentes (RIR 1–3) manteniendo velocidad controlada y postura estable."
            explanation="El músculo no cuenta números; responde a la tensión mecánica y al reclutamiento de fibras de alto umbral que ocurre al acercarse al límite técnico."
            source="Helms et al. — Aplicación práctica de RIR y RPE en entrenamiento de fuerza."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Añade junto a cada serie de tu cuaderno el RIR estimado (por ejemplo: «10 reps @ RIR 2»).",
              "Si al terminar un ejercicio notas sistemáticamente RIR 4 o superior, planifica subir un escalón moderado de peso en la próxima sesión."
            ]}
            solutionText={`Guía rápida para leer tu anotación:\n• RIR 4–5 → peso demasiado fácil, sube carga la semana próxima.\n• RIR 2–3 → punto dulce ideal, sigue aplicando doble progresión.\n• RIR 0 con mala técnica → mantén o reduce ligeramente carga hasta limpiar la ejecución.`}
            solutionExplanation="Anotar el esfuerzo percibido durante solo dos semanas entrena tu criterio interno y te libera de depender de porcentajes teóricos rígidos."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-06" accentColor="teal" objective="Autorregulas intensidad cerca de RIR 1–3 manteniendo técnica intacta." />

          {/* CAP 7 */}
          <h2 id="volumen-y-descansos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 7. Volumen semanal efectivo y descansos reales entre series pesadas
          </h2>
          <p>
            En entrenamiento de fuerza, hacer el doble de series no produce el doble de músculo. Acumular veinte series para un solo grupo muscular en una tarde destruye tu capacidad de recuperación durante cinco días y convierte la segunda mitad de la sesión en trabajo mediocre de baja calidad. La evidencia muestra que la mayoría de principiantes progresan de forma excelente con <strong>6 a 10 series efectivas semanales por grupo muscular</strong> (series trabajadas en RIR 1–3), mientras que intermedios suelen rendir muy bien entre 10 y 16 series repartidas en dos o tres sesiones.
          </p>
          <p>
            Igual de determinante es el <strong>tiempo de descanso entre series</strong>. Si haces una serie intensa de sentadillas y vuelves a cargar la barra 30 segundos después todavía jadeando, tus depósitos locales de fosfocreatina no se han recuperado y tu rendimiento se desploma de 10 repeticiones a 5. En ejercicios compuestos exigentes conviene descansar de <strong>2 a 3 minutos reales</strong>; en ejercicios accesorios pequeños bastan 60 a 90 segundos.
          </p>
          <p>
            ¿Cómo conseguir descansos adecuados sin que la sesión dure hora y media? Aplicando <strong>superseries antagonistas</strong>: alternas dos músculos opuestos que no compiten entre sí, como pecho y espalda (press de mancuernas seguido de remo). Descansas 60–75 segundos entre uno y otro; de ese modo cada grupo muscular recibe casi tres minutos reales de recuperación mientras completas toda tu rutina en menos de 45 minutos.
          </p>

          <FormulaCard
            title="Cálculo de volumen efectivo semanal por grupo muscular"
            formula="Volumen Semanal = Series exigentes (RIR 0–3) por sesión × Frecuencia semanal"
            variables={[
              { symbol: "3–5 series", label: "Dosis de mantenimiento en semanas de viaje o carga laboral intensa" },
              { symbol: "6–10 series", label: "Rango óptimo para principiantes (crecimiento rápido con alta recuperación)" },
              { symbol: "10–16 series", label: "Rango productivo para intermedios repartido en 2–3 estímulos semanales" },
              { symbol: "Descanso", label: "120–180 s en compuestos grandes; 60–90 s en accesorios o alternando antagonistas" }
            ]}
            example={{
              title: "Volumen semanal de espalda en una rutina Full Body de 3 días",
              inputs: ["Lunes: Remo en polea (3 series)", "Miércoles: Jalón al pecho (3 series)", "Viernes: Remo mancuerna (3 series)"],
              calculation: "3 series (lunes) + 3 series (miércoles) + 3 series (viernes) = 9 series efectivas totales.",
              result: "9 series efectivas/semana con alta calidad y cero agotamiento residual"
            }}
            takeaway="Solo cuentan para el volumen las series realizadas cerca del esfuerzo (RIR 0–3); las series ligeras de calentamiento o aproximación no se suman."
            accentColor="teal"
          />

          <RoutineTimerCard
            title="Temporizador de superserie antagonista (ahorro real de tiempo)"
            subtitle="Ejemplo Empuje + Tracción: cada músculo descansa más de 2.5 minutos sin alargar tu sesión"
            accentColor="teal"
            items={[
              {
                name: "Serie A — Empuje (Press o Flexiones)",
                durationSeconds: 45,
                cue: "Completa 8–12 repeticiones controladas con bajada de 2 s buscando RIR 2."
              },
              {
                name: "Pausa activa entre antagonistas",
                durationSeconds: 75,
                cue: "Camina suave, hidrátate y anota tus repeticiones en el cuaderno sin correr."
              },
              {
                name: "Serie B — Tracción (Remo o Jalón)",
                durationSeconds: 45,
                cue: "Tira llevando codos atrás con pecho estable, 8–12 repeticiones @ RIR 2."
              },
              {
                name: "Recuperación antes de la siguiente vuelta",
                durationSeconds: 75,
                cue: "Vuelve a respirar tranquilo por la nariz; el pecho habrá descansado 2 min 45 s en total."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Descansar apenas 30 segundos entre series pesadas para 'quemar más'"
            mythLabel="Error frecuente"
            myth="Acortar descansos a 25–30 segundos entre series de sentadillas o peso muerto pensando que sudar más equivale a ganar más fuerza."
            consequence="La fatiga respiratoria y metabólica desploma tus repeticiones en la segunda y tercera serie, reduciendo el volumen útil de tensión mecánica."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Descansar 2–3 minutos en levantamientos multiarticulares grandes o utilizar parejas antagonistas (como pecho/espalda) con 60–75 segundos entre ejercicios."
            explanation="Permitir que el sistema nervioso y la fosfocreatina se recuperen mantiene alto el número de repeticiones de calidad en cada serie."
            source="Schoenfeld et al. — Descansos largos frente a cortos en fuerza e hipertrofia."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Prueba en tu siguiente entrenamiento emparejar un ejercicio de empuje con uno de tracción usando el temporizador de superserie antagonista durante 3 vueltas.",
              "Cronometra tu descanso real en el ejercicio más pesado del día: te sorprenderá comprobar lo rápido que pasan 30 segundos cuando miras el teléfono sin reloj."
            ]}
            solutionText={`Parejas antagonistas muy cómodas para cualquier rutina:\n• Press pecho con mancuernas ↔ Remo con mancuerna o polea.\n• Press militar sentado ↔ Jalón al pecho.\n• Extensión de cuádriceps o sentadilla ligera ↔ Curl femoral o puente de glúteo.`}
            solutionExplanation="Las parejas antagonistas recortan entre 12 y 15 minutos por sesión manteniendo intacta la recuperación local de cada músculo."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-07" accentColor="teal" objective="Ajustas series semanales efectivas usando descansos adecuados." />

          {/* CAP 8 */}
          <h2 id="rutinas-2-3-4-dias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> 8. Cómo organizar rutinas de 2, 3 o 4 días: Full Body frente a Torso-Pierna
          </h2>
          <p>
            La mejor división semanal no es la que utiliza un competidor profesional que entrena seis días y vive de su físico, sino la estructura que tú puedes cumplir el 90 % de las semanas del año con trabajo, familia y descanso real. Cuando entrenas dos o tres días a la semana, el enfoque <strong>Full Body</strong> (cuerpo completo alternando Sesión A y Sesión B) resulta difícil de superar: estimula cada grupo muscular dos o tres veces por semana y acelera el aprendizaje técnico de los patrones básicos.
          </p>
          <p>
            Además, Full Body tiene un seguro práctico contra los imprevistos. En las clásicas rutinas de «un músculo por día» (lunes pecho, martes espalda, viernes pierna), si un viaje o una reunión te hace faltar el viernes, tus piernas pasan catorce días enteros sin recibir estímulo. Con cuerpo completo, faltar un día aislado nunca deja olvidada ninguna zona durante dos semanas.
          </p>
          <p>
            Si dispones de cuatro días constantes y ya llevas varios meses de base, la división <strong>Torso-Pierna</strong> (dos sesiones de tren superior y dos de tren inferior) permite repartir algo más de volumen semanal manteniendo entrenamientos de 45–55 minutos sin acumular fatiga excesiva en una sola tarde.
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
                  <td className="p-4 text-slate-700">Full Body A / Full Body B (40–45 min)</td>
                  <td className="p-4 text-emerald-700 font-semibold">Frecuencia 2× por músculo con máximo margen de vida</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3 días (ej. L–X–V)</td>
                  <td className="p-4 text-slate-700">Full Body A / B / A rotando</td>
                  <td className="p-4 text-emerald-700 font-semibold">Referencia más equilibrada para principiantes e intermedios</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">4 días (ej. L–M–J–V)</td>
                  <td className="p-4 text-slate-700">Torso / Pierna × 2</td>
                  <td className="p-4 text-slate-700">Permite sumar volumen sin alargar cada sesión</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Planificar seis días a la semana sabiendo que tu agenda solo permite tres"
            mythLabel="Error frecuente"
            myth="Empezar enero con una rutina compleja de seis días, fallar tres por trabajo, sentir frustración por «no cumplir» y abandonar por completo en febrero."
            consequence="El enfoque de todo o nada destruye la adherencia y te impide encadenar los meses de continuidad donde ocurren las verdaderas adaptaciones."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Comprometerte con 2 o 3 días realistas que sabes que puedes cumplir incluso en semanas ocupadas; cualquier sesión extra de movilidad o caminata es un complemento voluntario."
            explanation="Cumplir un plan de tres días al 100 % durante todo el año supera por goleada a cumplir a medias un plan de seis días durante un mes."
            source="Estudios de frecuencia semanal (2× vs 1× por grupo muscular) a volumen igualado."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Elige tu estructura realista para los próximos 90 días: 2 días Full Body, 3 días Full Body o 4 días Torso-Pierna.",
              "Si dudas entre dos opciones, escoge siempre la de menor compromiso horario para consolidar primero 8 semanas sin fallos."
            ]}
            solutionText={`Regla práctica de elección:\n• Menos de 6 meses entrenando o semana muy apretada → Full Body 2 o 3 días.\n• Más de 6 meses constantes y 4 huecos fijos asegurados → Torso-Pierna 4 días.\n• Siempre deja al menos un día libre entre sesiones de Full Body (ej. lunes, miércoles y viernes).`}
            solutionExplanation="Terminar la semana con la sensación de haber cumplido tu plan al 100 % construye identidad deportiva y facilita sostener el hábito."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-08" accentColor="teal" objective="Seleccionas división semanal realista que garantiza frecuencia y constancia." />

          {/* CAP 9 */}
          <h2 id="cuidado-articular" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 9. Técnica segura y cuidado práctico de hombros, rodillas y zona lumbar
          </h2>
          <p>
            La inmensa mayoría de las molestias en el entrenamiento de fuerza no llegan por un accidente repentino, sino por acumular semanas repitiendo pequeñas desalineaciones: abrir los codos a 90 grados al empujar, redondear la zona lumbar bajo fatiga o dejar que las rodillas colapsen hacia dentro al subir una sentadilla. Corregir tres referencias biomecánicas simples protege tus articulaciones durante décadas.
          </p>
          <p>
            La segunda gran regla de seguridad es la <strong>individualización anatómica</strong>: no existe ningún ejercicio obligatorio. Las proporciones de fémur, la forma de la cadera y el espacio subacromial del hombro varían mucho entre personas. Si una variante con barra recta te produce un pinchazo localizado en el hombro o en la muñeca, cambiar a mancuernas con agarre semineutro (a 45 grados) o a una máquina convergente te dará el mismo estímulo muscular con cero irritación articular.
          </p>
          <p>
            Aprende también a diferenciar dos sensaciones muy distintas: la <strong>quemazón muscular simétrica</strong> en el vientre del músculo que trabaja es normal y benigna; en cambio, un <strong>dolor punzante, agudo o asimétrico</strong> dentro de la articulación es una señal clara para detener la serie, revisar el ángulo y adaptar el movimiento.
          </p>

          <ProtocolCard
            title="Checklist biomecánico de las 3 grandes articulaciones"
            subtitle="Verifica estas referencias antes de añadir kilos en tus ejercicios principales"
            duration="Revisión continua"
            intensity="Técnica limpia"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Hombros en empujes (flexiones y press)",
                detail: "Mantén los codos aproximadamente a 45 grados respecto al torso (forma de flecha suave, no en cruz abierta a 90 grados) y hombros lejos de las orejas.",
                cue: "Escápulas estables apoyadas contra el banco o controladas en flexiones."
              },
              {
                label: "Columna en bisagras y remos",
                detail: "Antes de iniciar la bajada, inhala hacia el cinturón abdominal, activa suavemente el abdomen (bracing) y mantén cabeza, dorso y sacro alineados.",
                cue: "Empuja caderas hacia atrás en vez de doblar la zona lumbar."
              },
              {
                label: "Rodillas y pies en sentadillas y zancadas",
                detail: "Reparte el apoyo en todo el pie (trípode: talón, base del dedo gordo y meñique) y guía las rodillas en la misma dirección que apuntan tus punteras.",
                cue: "Que la rodilla supere ligeramente la punta del pie es natural y seguro si el talón permanece firme."
              },
              {
                label: "Regla de sustitución sin dolor",
                detail: "Si un ejercicio concreto sigue molestando tras corregir la postura y bajar carga, cámbialo por una variante cómoda del mismo patrón."
              }
            ]}
            note="Los ejercicios siempre se adaptan a tu anatomía, nunca al revés."
          />

          <MythVsEvidenceCard
            title="Insistir en ejercicios con barra recta pese a sentir pinchazos articulares"
            mythLabel="Error frecuente"
            myth="Seguir haciendo press de banca con barra plana o sentadilla trasera todas las semanas aguantando un pinchazo en hombro o espalda porque «son los ejercicios obligatorios»."
            consequence="Irrita progresivamente tendones como el supraespinoso o estructuras lumbares hasta obligarte a parar semanas por una lesión evitable."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Sustituir la variante molesta por una alternativa equivalente amigable con tus articulaciones: mancuernas en agarre semineutro, flexiones controladas, sentadilla Goblet o prensa."
            explanation="El músculo responde a la tensión del patrón motor, no a una barra específica; entrenar sin dolor articular permite progresar ininterrumpidamente."
            source="Principios de individualización biomecánica en entrenamiento de fuerza."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Apoya tu teléfono en una botella o banco y graba de perfil una serie ligera de tu sentadilla y de tu peso muerto rumano (15 segundos bastan).",
              "Revisa tres puntos concretos: espalda neutra, talones apoyados y bajada controlada sin rebote."
            ]}
            solutionText={`Qué buscar al ver tu vídeo de 15 segundos:\n• En bisagra de cadera: la espalda baja permanece recta y la carga baja pegada a tus muslos.\n• En sentadilla: los talones no se despegan del suelo y la bajada dura al menos 2 segundos.\n• En empujes: tus codos apuntan ligeramente en diagonal hacia atrás, nunca completamente abiertos hacia los lados.`}
            solutionExplanation="Una sola grabación lateral corrige en dos minutos hábitos invisibles desde dentro que podrían llevarte meses detectar sin espejo ni cámara."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-09" accentColor="teal" objective="Proteges hombros, rodillas y columna aplicando alineación e individualización." />

          {/* CAP 10 */}
          <h2 id="casa-vs-gimnasio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 10. Entrenar en casa con poco material frente a entrenar en gimnasio
          </h2>
          <p>
            A tus fibras musculares les da exactamente igual si la resistencia procede de una máquina moderna en un club deportivo o de un par de mancuernas ajustables sobre una esterilla en el salón. El músculo únicamente interpreta tensión mecánica y progresión en el tiempo. Por eso, la pregunta inteligente no es «qué entorno es teóricamente perfecto», sino <strong>cuál presenta menor fricción logística</strong> para que cumplas tus sesiones semana tras semana.
          </p>
          <p>
            Entrenar en casa elimina los desplazamientos, las esperas por máquinas ocupadas y las cuotas mensuales; con un par de mancuernas ajustables (idealmente hasta 20–24 kg cada una), un banco plegable estable o silla robusta y dos bandas elásticas de distinta tensión puedes progresar con rigor durante años. Su único límite —cargar piernas muy fuertes sin barra pesada— se resuelve fácilmente usando variantes unilaterales como la sentadilla búlgara, zancadas atrás y peso muerto rumano a una pierna, que duplican la carga útil sobre cada muslo con la mitad de peso en las manos.
          </p>
          <p>
            El gimnasio comercial, por su parte, brilla cuando buscas cargas elevadas progresivas, poleas versátiles, máquinas guiadas muy estables para aprender desde cero o un espacio separado que te ayude a desconectar de casa. El criterio decisivo sigue siendo práctico: si un gimnasio te queda a 10 minutos a pie de tu ruta habitual, será un gran aliado; si exige 40 minutos de tráfico ida y vuelta, la pereza acabará venciendo.
          </p>

          <ProtocolCard
            title="Kit minimalista en casa frente a criterio de elección de gimnasio"
            subtitle="Reduce la fricción diaria para que empezar cada sesión cueste el mínimo esfuerzo mental"
            duration="Configuración inicial"
            intensity="Adherencia práctica"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Opción Casa — Equipamiento esencial (2 × 2 m)",
                detail: "Un par de mancuernas regulables de rosca o selectoras, una colchoneta firme y dos bandas elásticas (tensión media y fuerte).",
                cue: "Usa ejercicios a una pierna (sentadilla búlgara, zancada) para desafiar piernas sin necesitar discos gigantes."
              },
              {
                label: "Opción Gimnasio — Regla de los 15 minutos",
                detail: "Prioriza un centro situado a ≤ 15 minutos de tu casa o trabajo frente a instalaciones más grandes pero lejanas.",
                cue: "Aprovecha poleas y máquinas guiadas para aprender patrones limpios con máxima estabilidad."
              },
              {
                label: "Preparación la noche anterior",
                detail: "Deja ropa deportiva, zapatillas planas y botella listas en un punto visible para eliminar excusas al día siguiente."
              }
            ]}
            note="El mejor equipamiento del mundo es el que realmente tocas dos o tres veces cada semana."
          />

          <MythVsEvidenceCard
            title="Apuntarse al gimnasio más espectacular a 40 minutos de distancia"
            mythLabel="Error frecuente"
            myth="Elegir un centro muy lejano porque tiene máquinas sofisticadas sabiendo que tras una jornada laboral cansada el trayecto suma más de una hora extra."
            consequence="La fricción logística mata el hábito antes que la falta de equipamiento: pagas cuotas mensuales para acudir apenas tres veces en dos meses."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Elegir el gimnasio más cercano a tu ruta cotidiana o montar un rincón sencillo y ordenado en casa con mancuernas ajustables y bandas."
            explanation="La ciencia del comportamiento muestra que reducir el tiempo y los pasos previos al inicio multiplica la adherencia a largo plazo."
            source="Psicología de hábitos y fricción ambiental aplicada a la actividad física."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Calcula el tiempo real puerta a puerta que te exige entrenar en tu entorno actual e identifica dos fricciones que puedas eliminar hoy.",
              "Prepara desde esta noche tu bolsa deportiva o deja despejado tu espacio de 2 × 2 metros en casa."
            ]}
            solutionText={`Checklist anti-fricción en 3 minutos:\n• Bolsa o ropa de entreno lista la noche anterior.\n• Rutina de hoy ya escrita en el teléfono (cero improvisación al llegar).\n• Auriculares cargados y botella preparada.\nCuantas menos microdecisiones queden, mayor probabilidad de cumplir incluso en días cansados.`}
            solutionExplanation="Diseñar tu entorno para que entrenar sea el camino fácil te protege en las semanas donde la motivación inicial baja."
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
            El entrenamiento en sí mismo es solo la señal arquitectónica; los ladrillos que reconstruyen el tejido más fuerte llegan desde tu plato y tu descanso. Para adultos sanos que entrenan fuerza de forma regular, la literatura nutricional sitúa el aporte óptimo de <strong>proteína diaria entre 1.4 y 1.8 gramos por kilo de peso corporal</strong> (ajustando al peso objetivo en casos de sobrepeso importante), repartidos cómodamente en tres o cuatro comidas principales de 25 a 40 gramos cada una.
          </p>
          <p>
            Junto a la proteína, los <strong>carbohidratos complejos</strong> (arroz, patata, avena, legumbres, pasta integral, fruta) recargan el glucógeno muscular que te permite mantener fuerza y concentración en las series exigentes. Reducirlos al extremo mientras intentas progresar con pesas suele traducirse en sesiones pesadas, peor bombeo y recuperación lenta. Completar el cuadro con grasas saludables e hidratación regular —especialmente antes y durante el entrenamiento— sostiene el rendimiento neuromuscular sin necesidad de dietas rígidas.
          </p>
          <p>
            Olvida el mito de la «ventana anabólica de 15 minutos» donde debes correr a beber un batido nada más soltar la mancuerna. Cumplir tu total diario de proteína y realizar una comida completa en las dos o tres horas posteriores a la sesión cubre prácticamente el 100 % de tus necesidades de síntesis proteica muscular.
          </p>

          <FormulaCard
            title="Estimación práctica de proteína diaria para fuerza (adulto sano)"
            formula="Proteína diaria (g) = Peso corporal de referencia (kg) × 1.6"
            variables={[
              { symbol: "1.4–1.8 g/kg", label: "Rango respaldado para ganar o preservar masa muscular entrenando fuerza" },
              { symbol: "25–40 g", label: "Dosis orientativa por comida principal para estimular síntesis proteica (MPS)" },
              { symbol: "3–4 tomas", label: "Distribución equilibrada a lo largo del día (desayuno, almuerzo, merienda/cena)" },
              { symbol: "Hidratos", label: "Incluir una fuente compleja 1.5–3 h antes o después de entrenar para recargar glucógeno" }
            ]}
            example={{
              title: "Ejemplo diario para una persona sana de 72 kg",
              inputs: ["Peso: 72 kg", "Factor: 1.6 g/kg", "3 comidas + 1 snack proteico"],
              calculation: "72 kg × 1.6 g/kg = 115 g de proteína diaria.\nReparto práctico: desayuno (25 g) + almuerzo (35 g) + merienda yogur griego (20 g) + cena (35 g).",
              result: "~115 g de proteína al día alcanzados con comida real"
            }}
            takeaway="Prioriza alcanzar tu total diario con alimentos completos (huevos, legumbres, pescado, carnes magras, lácteos fermentados, tofu o tempeh) antes de pensar en batidos."
            accentColor="teal"
          />

          <MythVsEvidenceCard
            title="Entrenar duro en déficit extremo con muy poca proteína esperando ganar músculo rápido"
            mythLabel="Error frecuente"
            myth="Comer apenas 1,100 kcal y menos de 50 g de proteína diaria mientras entrenas pesado tres veces por semana."
            consequence="El organismo carece de energía y aminoácidos para reparar tejido; aumenta la fatiga, caen tus marcas y se eleva el riesgo de irritación tendinosa."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Asegurar 1.4–1.8 g/kg de proteína diaria y elegir un balance energético acorde a tu objetivo (mantenimiento o déficit moderado de 300–400 kcal si buscas perder grasa)."
            explanation="Construir y proteger tejido muscular exige materia prima proteica suficiente y disponibilidad energética razonable alrededor de tus sesiones."
            source="Morton et al. (BJSM) — Meta-análisis sobre ingesta proteica y adaptaciones al entrenamiento de fuerza."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Calcula tu meta aproximada de proteína diaria multiplicando tu peso de referencia por 1.6 y verifica cuánto aportas realmente en el desayuno.",
              "Planifica una comida sencilla post-entreno que combine 25–35 g de proteína con una porción de carbohidrato complejo."
            ]}
            solutionText={`Ideas rápidas con 25–35 g de proteína real:\n• Tortilla de 3 huevos + 100 g de queso fresco o pavo + patata asada o pan integral.\n• Bowl de 150 g de pollo, pescado o tofu firme + arroz o quinoa + verduras.\n• 250 g de yogur griego natural o skyr + avena + fruta + puñado de frutos secos.`}
            solutionExplanation="El desayuno suele ser la comida más baja en proteína; reforzarlo facilita alcanzar tu objetivo diario sin sentir que tienes que comer cantidades enormes en la cena."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-11" accentColor="teal" objective="Aportas proteína y energía suficientes para sostener adaptación muscular." />

          {/* CAP 12 */}
          <h2 id="recuperacion-y-descarga" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 12. Recuperación, sueño, agujetas (DOMS) y semanas de descarga programada
          </h2>
          <p>
            Un principio clásico de la fisiología deportiva conviene grabarlo desde el primer mes: <strong>no creces mientras levantas la mancuerna, sino durante las 48 horas posteriores cuando duermes y descansas</strong>. Dormir menos de seis horas de manera habitual reduce la síntesis proteica, altera las hormonas del apetito, empeora la coordinación motriz y hace que el mismo peso se perciba mucho más duro.
          </p>
          <p>
            Respecto a las agujetas tardías (DOMS), recuerda que aparecen sobre todo al introducir un movimiento nuevo o tras un descanso largo, alcanzando su pico a las 24–48 horas. No son un trofeo ni una medida de calidad: tras dos semanas repitiendo tu programa, puedes seguir ganando fuerza cada mes prácticamente sin agujetas incapacitantes. Caminar suave, hidratarte bien y mover la musculatura sin carga pesada ayuda a aliviarlas antes que quedarte inmóvil en el sofá.
          </p>
          <p>
            Por último, aunque entrenes con buena técnica, la fatiga se acumula poco a poco en tendones y sistema nervioso central. Programar una <strong>semana de descarga (deload) cada 6 a 8 semanas</strong> —manteniendo tus días y ejercicios habituales pero reduciendo las series efectivas a la mitad o bajando los pesos un 20 %— limpia esa fatiga acumulada y suele desbloquear nuevos avances justo la semana siguiente.
          </p>

          <ProtocolCard
            title="Cómo detectar fatiga acumulada y ejecutar una Semana de Descarga"
            subtitle="Cuatro señales claras para programar 5–7 días suaves antes de estancarte o lesionarte"
            duration="1 semana cada 6–8 semanas"
            intensity="Suave (RIR 4–5)"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Revisa tus señales de fatiga acumulada",
                detail: "Pesos que dominabas hace dos semanas hoy se sienten plomizos, aparecen molestias leves persistentes en codos/rodillas o notas peor sueño y desgana varios días seguidos."
              },
              {
                label: "Reduce el volumen al 50–60 %",
                detail: "Si normalmente realizas 3 series por ejercicio, durante esta semana haz solo 2 series limpias manteniendo los mismos patrones.",
                cue: "Conservas el hábito horario y la técnica sin seguir sumando desgaste."
              },
              {
                label: "Baja ligeramente la carga (~15–20 %)",
                detail: "Entrena dejando 4 o 5 repeticiones fáciles en reserva (RIR 4–5), enfocándote en una ejecución impecable y bajadas suaves."
              },
              {
                label: "Aprovecha el tiempo extra para recuperar",
                detail: "Suma 20 minutos de caminata relajada, movilidad de cadera/hombros y prioriza dormir 7–8 horas."
              }
            ]}
            note="Dar un paso atrás planificado en la semana 7 te permite avanzar diez pasos más entre las semanas 8 y 16."
          />

          <MythVsEvidenceCard
            title="Entrenar todos los meses al 100 % sin semanas más ligeras"
            mythLabel="Error frecuente"
            myth="Empujar cargas al límite seis meses seguidos sin bajar nunca el volumen y sin respetar días de reposo por miedo a «perder forma» en una semana suave."
            consequence="La fatiga oculta en tendones y articulaciones acaba provocando estancamiento prolongado o una molestia que te obliga a parar dos meses."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Programar una semana de descarga preventiva cada 6–8 semanas (o coincidiendo con semanas de alto estrés laboral o viajes) bajando volumen al 50 %."
            explanation="Una semana ligera no provoca pérdida de masa muscular; disipa la fatiga del sistema nervioso y permite que el tejido conectivo alcance el ritmo de adaptación del músculo."
            source="Principios de periodización y manejo de fatiga acumulada en entrenamiento de fuerza."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Marca desde hoy en tu calendario la Semana 7 de tu bloque actual como «Semana de Descarga Técnica».",
              "Anota cuántas horas reales dormiste la noche previa a tu mejor entrenamiento y a tu peor entrenamiento de este mes."
            ]}
            solutionText={`Plan sencillo para tu Semana 7:\n• Mantén los mismos 2 o 3 días de entrenamiento.\n• Haz 2 series por ejercicio en lugar de 3, usando el 80 % de tu peso habitual.\n• Termina cada serie sintiendo que podrías hacer 4–5 repeticiones más.\n• Al iniciar la Semana 8, retoma tu carga normal con energía renovada.`}
            solutionExplanation="Descargar de forma planificada te enseña a entrenar pensando en años de progreso y no en sesiones aisladas."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-12" accentColor="teal" objective="Programas descansos y semanas de descarga preventiva para progresar todo el año." />

          {/* CAP 13 */}
          <h2 id="suplementacion-fuerza" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-teal-600 shrink-0" /> 13. Suplementación bajo evidencia: creatina y proteína frente a marketing
          </h2>
          <p>
            El mercado de suplementos deportivos está lleno de botes llamativos que prometen resultados instantáneos. La realidad basada en ensayos clínicos es mucho más austera y barata: ningún suplemento sustituye entrenar con progresión, comer bien y dormir suficiente. Más del 90 % de los «potenciadores», quemagrasas, glutamina aislada o aminoácidos ramificados (BCAAs) son dinero innecesario si ya alcanzas tu aporte diario de proteína.
          </p>
          <p>
            Solo dos opciones sencillas cuentan con amplio respaldo práctico para población adulta sana. La primera es la <strong>creatina monohidrato</strong> (3 a 5 gramos diarios todos los días, sin fase de carga), el suplemento ergogénico más estudiado de la historia: ayuda a regenerar energía rápida en series intensas, facilita sumar una o dos repeticiones extra con el tiempo y tiene un perfil de seguridad excelente en adultos sanos. Un detalle útil si te haces análisis de sangre: la creatina puede elevar ligeramente la creatinina sérica de forma benigna por mayor recambio muscular, por lo que conviene avisar siempre a tu médico de que la consumes.
          </p>
          <p>
            La segunda es la <strong>proteína en polvo</strong> (suero de leche, soja o mezcla vegetal de guisante y arroz), que no tiene ningún efecto mágico distinto a la comida: es simplemente un alimento cómodo, portátil y económico cuando el horario laboral te impide llegar a tu meta diaria con comidas sólidas.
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
                  <td className="p-4 font-bold text-slate-900">Creatina Monohidrato (sello de pureza)</td>
                  <td className="p-4 text-emerald-700 font-semibold">Muy alta en adultos sanos</td>
                  <td className="p-4 text-slate-700">3–5 g diarios constantes (no requiere fase de carga)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Proteína de suero / soja / guisante</td>
                  <td className="p-4 text-emerald-700 font-semibold">Alimento cómodo equivalente a lácteos o legumbres</td>
                  <td className="p-4 text-slate-700">Útil solo si te falta tiempo para comida sólida</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Cafeína moderada (solo en horario diurno)</td>
                  <td className="p-4 text-amber-700 font-semibold">Moderada-alta en alerta y rendimiento</td>
                  <td className="p-4 text-slate-700">Evitar en las 8–10 horas previas a dormir</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">BCAAs / Glutamina / Pre-entrenos exóticos</td>
                  <td className="p-4 text-rose-700 font-semibold">Redundantes o muy baja utilidad extra</td>
                  <td className="p-4 text-slate-700">Innecesarios si ya alcanzas tu proteína diaria total</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Tomar pre-entrenos con 350 mg de cafeína entrenando a las 19:30"
            mythLabel="Error frecuente"
            myth="Usar dos cazos de pre-entreno con dosis altas de estimulantes al salir de la oficina para entrenar excitado por la tarde-noche."
            consequence="Altera gravemente la arquitectura del sueño profundo esa noche, reduciendo precisamente el proceso nocturno de reparación muscular y hormonal."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Si entrenas por la tarde-noche, prescinde de estimulantes: prioriza buena hidratación, una merienda ligera con carbohidrato 90 minutos antes y un calentamiento RAMP activo."
            explanation="Una noche de sueño reparador aporta mucha más fuerza, recuperación y longevidad que cualquier pico artificial de cafeína nocturna."
            source="ISSN Position Stand on Creatine & Caffeine in Exercise Performance."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Audita durante tres días si realmente te falta proteína en tus comidas cotidianas antes de comprar ningún suplemento comercial.",
              "Si decides usar creatina monohidrato siendo adulto sano, elige una fórmula simple sin mezclas propietarias y coméntalo en tu siguiente revisión médica."
            ]}
            solutionText={`Alternativas de comida real equivalentes a un batido (~20 g de proteína):\n• 200 g de yogur griego natural o queso batido 0 %.\n• 1 lata grande de atún o sardinas + rebanada de pan integral.\n• 3 huevos enteros o 150 g de tofu firme salteado.\nLa suplementación solo cubre huecos prácticos; nunca es obligatoria para progresar.`}
            solutionExplanation="Ahorrar en suplementos innecesarios te permite invertir ese presupuesto en alimentos frescos de calidad o en material duradero."
          />
          <ChapterCompleteButton guideSlug="entrenamiento-fuerza" chapterId="fue-13" accentColor="teal" objective="Ahorras dinero usando únicamente ayudas ergogénicas respaldadas si hacen falta." />

          {/* CAP 14 */}
          <h2 id="fuerza-mayores-sarcopenia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-teal-600 shrink-0" /> 14. Entrenamiento de fuerza a partir de los 45–65+ años contra la sarcopenia
          </h2>
          <p>
            A partir de la cuarta década de vida, el sedentarismo acelera dos procesos silenciosos: la pérdida progresiva de masa muscular (<strong>sarcopenia</strong>) y la pérdida aún más rápida de potencia y fuerza útil (<strong>dinapenia</strong>). Contrariamente al prejuicio antiguo de que «a cierta edad ya solo toca pasear despacio», la evidencia geriátrica y deportiva confirma que los adultos de 50, 65 y hasta 80+ años responden con ganancias notables de fuerza, equilibrio, densidad ósea y autonomía cuando entrenan de forma progresiva y adaptada.
          </p>
          <p>
            En esta etapa el entrenamiento cobra un sentido aún más práctico: se enfoca en conservar la capacidad de levantarse con soltura de una silla baja sin impulsarse con los brazos, subir escaleras con bolsas, mantener un agarre firme y reaccionar con estabilidad ante un tropiezo para prevenir caídas. Las prioridades incluyen fuerza de piernas, tracción postural para la espalda alta, trabajo de equilibrio en apoyo unipodal y una progresión paciente que respete los tiempos de adaptación del tejido tendinoso.
          </p>
          <p>
            Las adaptaciones prácticas son sencillas: dedicar 2–3 series suaves de aproximación al inicio, trabajar en amplitudes cómodas sin dolor articular punzante, mantener fases excéntricas lentas de 2–3 segundos que fortalecen tendones y subir cargas en escalones pequeños cada tres o cuatro semanas. Con valoración médica previa si existen patologías crónicas, entrenar fuerza se convierte en la inversión más rentable para envejecer con independencia.
          </p>

          <ProtocolCard
            title="Los 4 pilares del entrenamiento de fuerza a partir de los 45–65+ años"
            subtitle="Prioridades funcionales para frenar la sarcopenia, proteger huesos y prevenir caídas"
            duration="2–3 sesiones/semana"
            intensity="Progresión paciente"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Fuerza y potencia controlada de piernas",
                detail: "Sentadillas controladas a silla o banco, subidas a escalón (step-ups) y prensa de piernas buscando levantarte con firmeza.",
                cue: "Bajar en 3 segundos suaves y subir con decisión entrena fuerza y potencia útil."
              },
              {
                label: "Equilibrio y estabilidad en un apoyo",
                detail: "Mantener el equilibrio 20–30 segundos sobre una pierna cerca de una pared o respaldo, más zancadas asistidas.",
                cue: "Reducir el riesgo de caídas es tan valioso como proteger la densidad mineral ósea."
              },
              {
                label: "Fuerza de agarre y tracción dorsal",
                detail: "Remos con polea o banda elástica y paseos cargados ligeros (farmer carry) para postura erguida y manos fuertes."
              },
              {
                label: "Respeto a los tendones y calentamiento largo",
                detail: "Realizar siempre 2–3 series ligeras de aproximación y progresar cargas con paciencia cada 3–4 semanas sin dolor punzante."
              }
            ]}
            note="Nunca es tarde para empezar: personas mayores de 70 años que inician fuerza supervisada logran mejoras clínicas relevantes en apenas 12 semanas."
          />

          <MythVsEvidenceCard
            title="Decirle a adultos mayores que solo pueden pasear despacio y nunca coger peso"
            mythLabel="Mito extendido"
            myth="Evitar cualquier esfuerzo muscular a partir de los 60 años por miedo infundado a lesionarse, limitando la actividad exclusivamente a paseos muy lentos."
            consequence="Acelera la pérdida de fibras rápidas, debilita piernas y cadera, reduce la densidad ósea y multiplica el riesgo de fragilidad y caídas."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Iniciar entrenamiento de fuerza progresivo adaptado (máquinas guiadas, bandas elásticas, mancuernas ligeras o peso corporal asistido) 2–3 veces por semana con visto bueno médico."
            explanation="La inactividad fragiliza huesos y articulaciones mucho más que el ejercicio dosificado; la carga progresiva segura devuelve autonomía real."
            source="Fragala et al. (NSCA Position Statement) — Resistance Training for Older Adults."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Realiza hoy dos pruebas funcionales en casa (cerca de una pared o mesa firme por seguridad): mantén el equilibrio sobre una pierna 20–30 segundos por lado y comprueba si puedes sentarte y levantarte de una silla 5 veces sin usar las manos.",
              "Comparte este capítulo con un familiar mayor de 55 años que crea que ya es tarde para empezar a fortalecer piernas y espalda."
            ]}
            solutionText={`Cómo usar estas dos pruebas como progreso real:\n• Si necesitas impulsarte con las manos al levantarte, empieza con una silla ligeramente más alta o un cojín firme y realiza 3 series de 6–8 repeticiones controladas.\n• Para el equilibrio, comienza tocando suavemente la pared con dos dedos hasta lograr 30 segundos estables sin apoyo.`}
            solutionExplanation="Conectar los ejercicios con gestos cotidianos concretos demuestra por qué la fuerza es sinónimo directo de libertad física."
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
            Ha llegado el momento de juntar todas las piezas en un plan limpio, repetible y libre de ruido. Durante las próximas <strong>12 semanas</strong> vas a sustituir la improvisación diaria por dos sesiones equilibradas —<strong>Sesión A y Sesión B</strong>— alternadas tres veces por semana (Semana 1: A–B–A; Semana 2: B–A–B). Si tu agenda solo permite dos días, simplemente haz Sesión A un día y Sesión B el otro.
          </p>
          <p>
            Cada entrenamiento consta únicamente de cinco ejercicios que cubren los cinco patrones motores, se completan en unos 45 minutos incluyendo el calentamiento RAMP y utilizan <strong>doble progresión</strong> en el rango de 8 a 12 repeticiones trabajando en RIR 2. Durante las semanas 1 y 2 tu prioridad absoluta será aprender los recorridos y calibrar cargas cómodas; de la semana 3 a la 6 buscarás mejoras constantes en tu libreta; en la <strong>semana 7</strong> harás una descarga suave a dos series ligeras; y de la semana 8 a la 12 consolidarás tus mejores marcas técnicas.
          </p>
          <p>
            Recuerda que la sencillez de este bloque no es una limitación, sino su mayor fortaleza: repetir los mismos movimientos durante tres meses le da tiempo a tu sistema nervioso para volverse eficiente y te permite ver en números objetivos cuánto has avanzado desde el día uno.
          </p>

          <ProtocolCard
            title="Programa Full Body A / B — 12 semanas (3 días alternos)"
            subtitle="Alterna A–B–A y B–A–B (por ejemplo lunes, miércoles y viernes) usando doble progresión"
            duration="45 min/sesión"
            intensity="RIR 2 (descanso 2 min)"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Sesión A — Bloque principal (5 ejercicios)",
                detail: "1) Sentadilla Goblet o Prensa: 3 × 8–12 | 2) Press Pecho mancuernas o Flexiones: 3 × 8–12 | 3) Remo en polea o mancuerna: 3 × 8–12 | 4) Elevaciones laterales de hombro: 2 × 12–15 | 5) Plancha frontal controlada: 3 × 30–45 s.",
                cue: "Puedes emparejar Press + Remo en superserie antagonista para ahorrar 10 minutos."
              },
              {
                label: "Sesión B — Bloque principal (5 ejercicios)",
                detail: "1) Peso Muerto Rumano mancuernas o Máquina isquios: 3 × 8–12 | 2) Press Militar mancuernas sentado: 3 × 8–12 | 3) Jalón al pecho o Dominada asistida: 3 × 8–12 | 4) Zancadas atrás controladas: 2 × 10/pierna | 5) Paseo del granjero: 3 × 30 m.",
                cue: "Prioriza espalda neutra en el peso muerto rumano y pasos firmes en el paseo del granjero."
              },
              {
                label: "Progresión y Descarga en Semana 7",
                detail: "Semanas 1–2 calibra técnica (RIR 3); Semanas 3–6 aplica doble progresión (RIR 2); Semana 7 descarga a 2 series ligeras; Semanas 8–12 busca récords limpios."
              }
            ]}
            note="Anota cada sesión en tu diario: completar 30 a 36 entrenamientos registrados en 12 semanas cambia por completo tu fuerza y tu confianza corporal."
          />

          <RoutineTimerCard
            title="Bloque final de Core y vuelta a la calma (4 minutos)"
            subtitle="Úsalo al cerrar tu Sesión A o B para consolidar faja media y bajar pulsaciones"
            accentColor="teal"
            items={[
              {
                name: "Plancha frontal con abdomen firme",
                durationSeconds: 40,
                cue: "Alinea oreja, hombro, cadera y tobillo; evita hundir la zona lumbar y respira fluido."
              },
              {
                name: "Descanso breve y preparación lateral",
                durationSeconds: 30,
                cue: "Colócate de lado apoyando antebrazo debajo del hombro (rodillas o pies completos)."
              },
              {
                name: "Plancha lateral lado derecho",
                durationSeconds: 35,
                cue: "Empuja la cadera arriba con cuello neutro y mirada al frente."
              },
              {
                name: "Plancha lateral lado izquierdo",
                durationSeconds: 35,
                cue: "Mantén la misma calidad técnica que en el primer lado sin girar el torso."
              },
              {
                name: "Respiración nasal de recuperación",
                durationSeconds: 60,
                cue: "Tumbado boca arriba con rodillas flexionadas: inhala 4 s y exhala lento 6 s para activar recuperación."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Cambiar toda la rutina cada dos semanas para 'confundir al músculo'"
            mythLabel="Mito extendido"
            myth="Cambiar los diez ejercicios cada lunes siguiendo el último vídeo viral para que el músculo «no se acostumbre»."
            consequence="Tu sistema nervioso pasa todo el tiempo reaprendiendo coordinación inicial, impidiéndote medir avances ni aplicar sobrecarga progresiva real."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Mantener los mismos ejercicios base durante bloques de 10 a 12 semanas registrando cada mejora en repeticiones, control técnico o carga."
            explanation="El músculo se fortalece cuando superas progresivamente un desafío medible sobre movimientos conocidos, no cuando improvisas ejercicios al azar."
            source="Principio de especificidad y sobrecarga progresiva en programación de fuerza."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Copia el programa Sesión A / B en tu libreta o en una nota fijada del teléfono y completa esta misma semana tus primeros dos o tres entrenamientos.",
              "Al acabar la Semana 12, compara tus pesos y repeticiones contra los de la Semana 1 para comprobar con datos objetivos tu evolución."
            ]}
            solutionText={`Plan de arranque inmediato:\n• Hoy: prepara tus notas con Sesión A y Sesión B.\n• Semana 1: elige pesos modestos (RIR 3) para dominar la técnica sin agujetas extremas.\n• Semana 7: respeta la descarga de 2 series ligeras.\n• Semana 12: evalúa resultados y decide si repites otro ciclo de 12 semanas o pasas a Torso-Pierna.`}
            solutionExplanation="Doce semanas registradas con constancia crean una base de fuerza y hábitos que te acompañará el resto del año."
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
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 6 Programas y Plantillas Listas para Copiar
          </h2>
          <p className="text-slate-600 mb-8">
            Seis plantillas limpias para copiar directamente en tu libreta o aplicación de notas: rutinas de 2, 3 o 4 días, entrenamiento en casa, hoja de registro semanal y protocolo de descarga.
          </p>

          <EditorialTemplateCard
            title="1. Rutina minimalista de 2 días Full Body (40 min/día)"
            category="Nivel: Principiante"
            accentColor="teal"
            template={`OBJETIVO: Base sólida de fuerza en 2 días/semana (ej. martes y viernes)
CALENTAMIENTO: Protocolo RAMP de 8 minutos antes de empezar

DÍA 1 (Martes — Full Body A)
• Sentadilla Goblet o Prensa de piernas: 3 × 8–12 (RIR 2 | descanso 2 min)
• Press de pecho con mancuernas o Flexiones: 3 × 8–12 (RIR 2 | descanso 90 s)
• Remo en polea o con mancuerna: 3 × 8–12 (RIR 2 | descanso 90 s)
• Plancha frontal controlada: 3 × 35–45 s (descanso 60 s)

DÍA 2 (Viernes — Full Body B)
• Peso muerto rumano con mancuernas: 3 × 8–12 (RIR 2 | descanso 2 min)
• Press militar sentado con mancuernas: 3 × 8–12 (RIR 2 | descanso 90 s)
• Jalón al pecho o Dominada asistida: 3 × 8–12 (RIR 2 | descanso 90 s)
• Zancadas atrás controladas: 2 × 10 por pierna (RIR 2 | descanso 90 s)`}
            usageTip="Si vas justo de tiempo, empareja Press + Remo (Día 1) y Press Militar + Jalón (Día 2) en superserie antagonista con 60–75 s de pausa entre ejercicios."
          />

          <EditorialTemplateCard
            title="2. Hoja de registro de Doble Progresión (cuándo subir carga)"
            category="Nivel: Principiante"
            accentColor="teal"
            template={`REGISTRO SEMANAL — EJERCICIO: _______________________
RANGO OBJETIVO: 3 series × 8–12 repeticiones @ RIR 2
REGLA DE SUBIDA: Solo subo +2 a 2.5 kg cuando logro 12 / 12 / 12 limpias.

Semana 1 | Peso: ___ kg | Series: ___, ___, ___ | RIR: ___ | Notas técnicas:
Semana 2 | Peso: ___ kg | Series: ___, ___, ___ | RIR: ___ | Notas técnicas:
Semana 3 | Peso: ___ kg | Series: ___, ___, ___ | RIR: ___ | Notas técnicas:
Semana 4 | Peso: ___ kg | Series: ___, ___, ___ | RIR: ___ | Notas técnicas:
Semana 5 | Peso: ___ kg | Series: ___, ___, ___ | RIR: ___ | Notas técnicas:
Semana 6 | Peso: ___ kg | Series: ___, ___, ___ | RIR: ___ | Notas técnicas:`}
            usageTip="Anota también si dormiste mal o entrenaste con prisa; así interpretarás por qué un día las repeticiones se mantuvieron estables sin frustrarte."
          />

          <EditorialTemplateCard
            title="3. Plantilla Torso-Pierna de 4 días para intermedios"
            category="Nivel: Intermedio"
            accentColor="teal"
            template={`DISTRIBUCIÓN RECOMENDADA: Lunes (Torso A), Martes (Pierna A), Jueves (Torso B), Viernes (Pierna B)

TORSO A (Lunes)
• Press banca o mancuernas plano: 3 × 6–10 (RIR 2)
• Remo con barra o polea baja: 3 × 8–12 (RIR 2)
• Press militar mancuernas: 3 × 8–12 (RIR 2)
• Jalón al pecho agarre neutro: 3 × 10–12 (RIR 1–2)

PIERNA A (Martes)
• Sentadilla o Prensa de piernas: 3 × 6–10 (RIR 2)
• Peso muerto rumano: 3 × 8–12 (RIR 2)
• Elevación de gemelos controlada: 3 × 12–15 (RIR 1)
• Plancha frontal o Dead Bug: 3 × 40–45 s

TORSO B (Jueves)
• Press inclinado mancuernas o Flexiones: 3 × 8–12 (RIR 2)
• Remo con mancuerna a una mano: 3 × 8–12 (RIR 2)
• Elevaciones laterales de hombros: 3 × 12–15 (RIR 1)
• Curl de bíceps + Extensión de tríceps (superserie): 2 × 10–12 (RIR 1)

PIERNA B (Viernes)
• Zancadas atrás o Sentadilla búlgara: 3 × 10 por pierna (RIR 2)
• Curl femoral en máquina o puente deslizante: 3 × 10–12 (RIR 1–2)
• Hip thrust o Puente de glúteo cargado: 3 × 8–12 (RIR 2)
• Paseo del granjero: 3 × 30 metros`}
            usageTip="Si una semana solo puedes acudir tres días, rota simplemente la sesión pendiente al lunes siguiente sin saltarte ningún bloque."
          />

          <EditorialTemplateCard
            title="4. Rutina completa en casa sin máquinas (mancuernas y bandas)"
            category="Nivel: Intermedio"
            accentColor="teal"
            template={`MATERIAL: 1 par de mancuernas ajustables, 1 silla/banco estable y 2 bandas elásticas
CALENTAMIENTO: RAMP 8 minutos + 2 series ligeras de aproximación

BLOQUE A (alternando con 75 s de pausa)
• Sentadilla búlgara con mancuernas: 3 × 8–12 por pierna (RIR 2)
• Flexiones inclinadas, normales o pies elevados: 3 × 8–15 (RIR 2)

BLOQUE B (alternando con 75 s de pausa)
• Remo con mancuerna apoyado en banco/silla: 3 × 10–12 por brazo (RIR 2)
• Peso muerto rumano a dos piernas o apoyo escalonado (B-stance): 3 × 10–12 (RIR 2)

BLOQUE C (cierre postural y core)
• Press de hombros con mancuernas o banda: 2 × 10–12 (RIR 2)
• Plancha lateral (30 s/lado) + Dead Bug (8 reps/lado): 3 rondas controladas`}
            usageTip="Cuando tus mancuernas se queden ligeras en tren inferior, ralentiza la bajada a 3 segundos completos o pasa a variantes a una pierna."
          />

          <EditorialTemplateCard
            title="5. Auditoría de volumen efectivo semanal por grupo muscular"
            category="Nivel: Intermedio"
            accentColor="teal"
            template={`META ORIENTATIVA: Principiantes 6–10 series/grupo | Intermedios 10–16 series/grupo
(Cuenta únicamente series trabajadas en RIR 0–3; excluye calentamientos)

• Cuádriceps (sentadillas, prensa, zancadas): ___ + ___ + ___ = ___ series/sem
• Isquios y glúteos (peso muerto rumano, hip thrust, curl): ___ + ___ = ___ series/sem
• Pecho / Empuje horizontal (press, flexiones): ___ + ___ = ___ series/sem
• Espalda / Tracción (remos, jalones, dominadas): ___ + ___ + ___ = ___ series/sem
• Hombros (press militar, elevaciones laterales): ___ + ___ = ___ series/sem
• Core y estabilidad (planchas, paseos cargados): ___ + ___ = ___ series/sem

CHEQUEO DE EQUILIBRIO: ¿Tracción ≥ Empuje? [ ] Sí  [ ] Ajustar`}
            usageTip="Revisa esta auditoría al inicio de cada bloque de 12 semanas para asegurarte de que ningún músculo queda olvidado ni sobrecargado."
          />

          <EditorialTemplateCard
            title="6. Planificador de Semana de Descarga Técnica (Semana 7)"
            category="Nivel: Intermedio-Avanzado"
            accentColor="teal"
            template={`CUÁNDO APLICARLA: Cada 6–8 semanas o tras semanas de estrés laboral y fatiga acumulada

AJUSTES PARA TODOS LOS EJERCICIOS DE ESTA SEMANA:
1. Frecuencia: mantén exactamente tus mismos días y horarios habituales.
2. Series efectivas: reduce a la mitad (de 3–4 series pasas a 2 series por ejercicio).
3. Carga utilizada: baja un 20 % tu peso habitual (ej. si usabas 50 kg, trabaja con 40 kg).
4. Esfuerzo objetivo: RIR 4–5 (terminar cada serie sintiéndote fresco y con técnica impecable).
5. Prioridad extra: añade 15–20 minutos de caminata diaria y prioriza 7.5–8 horas de sueño.

REINICIO EN SEMANA 8:
Vuelve a tus series habituales y al peso de la Semana 6 buscando sumar +1 repetición limpia.`}
            usageTip="No aproveches la semana de descarga para probar récords máximos; el objetivo es salir con articulaciones frescas y ganas de volver a cargar."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> Glosario de Entrenamiento de Fuerza (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="teal" />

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

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="2026-12-07" />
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
