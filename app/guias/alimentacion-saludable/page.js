import Link from 'next/link';
import Image from 'next/image';
import {
  Apple, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Utensils, Heart, Activity, Scale
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ProtocolCard from '@/components/guias/ProtocolCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import FormulaCard from '@/components/guias/FormulaCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Alimentación Saludable desde Cero: Nutrición, Etiquetas y Hábitos Sostenibles (2026)",
  description: "Guía práctica de nutrición en 15 capítulos: densidad nutricional, plato equilibrado, proteínas, fibra y glucemia, grasas saludables, microbiota, lectura de etiquetas, crononutrición, hambre emocional y 6 planes prácticos.",
  openGraph: {
    title: "Alimentación Saludable desde Cero: Nutrición, Etiquetas y Hábitos Sostenibles (2026)",
    description: "Construye una alimentación saludable basada en evidencia sin dietas restrictivas ni conteo obsesivo.",
    url: "https://aldiadetodo.com/guias/alimentacion-saludable",
    type: "article",
    images: [{ url: '/images/guias/alimentacion.png' }]
  },
  alternates: { canonical: '/guias/alimentacion-saludable' },
};

const chapters = [
  { id: "01", label: "Densidad nutricional y balance energético sin obsesión matemática", href: "#densidad-nutricional" },
  { id: "02", label: "El plato equilibrado práctico: verduras, proteína, carbohidrato y grasa", href: "#plato-equilibrado" },
  { id: "03", label: "Proteínas diarias y preservación de masa muscular a cualquier edad", href: "#proteinas-masa-muscular" },
  { id: "04", label: "Carbohidratos complejos, fibra dietética y estabilidad glucémica", href: "#carbohidratos-fibra" },
  { id: "05", label: "Grasas saludables frente a aceites refinados en exceso y grasas trans", href: "#grasas-saludables" },
  { id: "06", label: "Microbiota intestinal, fibra prebiótica y alimentos fermentados cotidianos", href: "#microbiota-fermentados" },
  { id: "07", label: "Lectura real de etiquetas: orden de ingredientes, azúcares ocultos y reclamos", href: "#lectura-etiquetas" },
  { id: "08", label: "Hidratación, electrolitos y calorías líquidas silenciosas", href: "#hidratacion-electrolitos" },
  { id: "09", label: "Crononutrición: regularidad horaria, cenas ligeras y sueño reparador", href: "#crononutricion-sueno" },
  { id: "10", label: "Micronutrientes frecuentes bajo lupa: vitamina D, B12, hierro y omega-3", href: "#micronutrientes-clave" },
  { id: "11", label: "Hambre fisiológica frente a hambre emocional y señales de saciedad real", href: "#hambre-saciedad" },
  { id: "12", label: "Comer fuera de casa y eventos sociales sin caer en 'todo o nada'", href: "#comer-fuera-social" },
  { id: "13", label: "Mitos populares bajo evidencia: ayuno intermitente, detox y suplementos", href: "#mitos-evidencia" },
  { id: "14", label: "Compra inteligente, seguridad alimentaria básica y presupuesto saludable", href: "#compra-presupuesto" },
  { id: "15", label: "Plan semanal sostenible 80/20 para mantener hábitos toda la vida", href: "#plan-semanal-80-20" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos y Macronutrientes",
    subtitle: "Densidad nutricional, plato Harvard, proteínas, fibra y grasas saludables",
    chapters: [
      { id: "ali-01", num: "01", label: "Densidad nutricional", href: "#densidad-nutricional" },
      { id: "ali-02", num: "02", label: "Plato equilibrado", href: "#plato-equilibrado" },
      { id: "ali-03", num: "03", label: "Proteínas y músculo", href: "#proteinas-masa-muscular" },
      { id: "ali-04", num: "04", label: "Carbohidratos y fibra", href: "#carbohidratos-fibra" },
      { id: "ali-05", num: "05", label: "Grasas saludables", href: "#grasas-saludables" },
    ],
  },
  {
    levelNumber: 2,
    title: "Microbiota, Etiquetas y Ritmos",
    subtitle: "Fermentados, etiquetas reales, hidratación, horarios y micronutrientes",
    chapters: [
      { id: "ali-06", num: "06", label: "Microbiota y fibra", href: "#microbiota-fermentados" },
      { id: "ali-07", num: "07", label: "Leer etiquetas reales", href: "#lectura-etiquetas" },
      { id: "ali-08", num: "08", label: "Hidratación y líquidos", href: "#hidratacion-electrolitos" },
      { id: "ali-09", num: "09", label: "Crononutrición", href: "#crononutricion-sueno" },
      { id: "ali-10", num: "10", label: "Micronutrientes clave", href: "#micronutrientes-clave" },
    ],
  },
  {
    levelNumber: 3,
    title: "Conducta, Mitos y Despensa",
    subtitle: "Saciedad real, eventos sociales, revisión de mitos y presupuesto de compra",
    chapters: [
      { id: "ali-11", num: "11", label: "Hambre y saciedad", href: "#hambre-saciedad" },
      { id: "ali-12", num: "12", label: "Comer fuera sin culpa", href: "#comer-fuera-social" },
      { id: "ali-13", num: "13", label: "Mitos vs evidencia", href: "#mitos-evidencia" },
      { id: "ali-14", num: "14", label: "Compra y presupuesto", href: "#compra-presupuesto" },
    ],
  },
  {
    levelNumber: 4,
    title: "Sistema 80/20 Duradero",
    subtitle: "Plan semanal realista que sobrevive a semanas ocupadas",
    chapters: [
      { id: "ali-15", num: "15", label: "Plan semanal 80/20", href: "#plan-semanal-80-20" },
    ],
  },
];

const glossaryTerms = [
  { term: "Densidad Nutricional", definition: "Cantidad de vitaminas, minerales, fibra, proteína y fitonutrientes que aporta un alimento en relación con su energía calórica.", example: "Verduras de hoja verde, legumbres, pescado azul" },
  { term: "Ultraprocesado (Clasificación NOVA 4)", definition: "Formulación industrial elaborada con extractos refinados, aceites hidrogenados, saborizantes, emulsionantes y azúcares añadidos diseñados para hiperpalatabilidad.", example: "Bollería industrial, snacks extruidos, refrescos" },
  { term: "Plato Equilibrado (Harvard)", definition: "Modelo visual simple de comida principal: 50 % verduras y hortalizas variadas, 25 % proteína de calidad y 25 % carbohidratos integrales o tubérculos.", example: "Ensalada + salteado, lentejas o pollo, arroz integral" },
  { term: "Saciedad", definition: "Señal fisiológica de plenitud sostenida entre comidas modulada por proteína, volumen de fibra, hidratación, masticación y hormonas digestivas.", example: "30 g de proteína + fibra mantienen saciedad más de 4 horas" },
  { term: "Índice y Carga Glucémica", definition: "Velocidad e impacto total con que una porción de alimento eleva la glucosa en sangre; bajar la carga combinando fibra, grasa y proteína reduce picos y bajones.", example: "Manzana entera con piel frente a zumo colado" },
  { term: "Fibra Soluble e Insoluble", definition: "Carbohidratos vegetales no digeribles en el intestino delgado que regulan tránsito, alimentan la microbiota y moderan la absorción de glucosa y colesterol.", example: "Avena, chía, lentejas, brócoli, manzana" },
  { term: "Microbiota Intestinal", definition: "Comunidad de billones de microorganismos que habitan el colon e influyen en digestión, síntesis de metabolitos, barrera inmune y eje intestino-cerebro.", example: "Favorecida por diversidad de 25–30 plantas por semana" },
  { term: "Prebiótico vs Probiótico", definition: "Prebiótico es el sustrato de fibra que alimenta bacterias beneficiosas; probiótico son microorganismos vivos presentes en alimentos fermentados o cultivos definidos.", example: "Ajo, avena y cebolla frente a yogur, kéfir y chucrut" },
  { term: "Crononutrición", definition: "Alineación entre el horario de las comidas y los ritmos circadianos metabólicos, evitando comidas copiosas muy pegadas al horario de sueño.", example: "Cenar entre 2,5 y 3 horas antes de acostarse" },
  { term: "Aminoácidos Esenciales", definition: "Nueve aminoácidos que el organismo no fabrica y debe obtener de alimentos proteicos o combinaciones complementarias como legumbres más cereales.", example: "Huevo, pescado, lácteos, soja, arroz con lentejas" },
  { term: "Ácidos Grasos Omega-3 (EPA/DHA/ALA)", definition: "Grasas poliinsaturadas esenciales con papel estructural celular y modulador cardiovascular presentes en pescado azul, nueces, chía y lino.", example: "Sardinas o caballa dos veces por semana" },
  { term: "Grasas Trans Industriales", definition: "Ácidos grasos formados al hidrogenar parcialmente aceites vegetales; elevan LDL y riesgo cardiovascular y conviene evitarlos por completo.", example: "Detectar 'grasa parcialmente hidrogenada' en etiquetas" },
  { term: "Azúcares Libres / Añadidos", definition: "Monosacáridos y disacáridos añadidos durante fabricación o preparación más los presentes en miel, siropes y zumos concentrados.", example: "Jarabe de glucosa-fructosa, dextrosa, maltosa" },
  { term: "Hambre Hedónica vs Homeostática", definition: "La homeostática responde a necesidad energética física gradual; la hedónica aparece de golpe ante estímulos visuales, estrés, aburrimiento o cansancio.", example: "Beber agua y esperar 15 minutos ayuda a distinguirlas" },
  { term: "Efecto Matriz del Alimento", definition: "Comportamiento distinto de un nutriente dentro de su alimento íntegro natural frente a aislado en polvo o zumo por la interacción con fibra y estructura.", example: "Naranja entera frente a zumo de naranja" },
  { term: "Biodisponibilidad", definition: "Proporción de un nutriente ingerido que el organismo absorbe y utiliza eficazmente (por ejemplo, la vitamina C mejora la absorción del hierro vegetal).", example: "Lentejas acompañadas de pimiento rojo o limón" },
  { term: "Ayuno Intermitente (TRE)", definition: "Ventana horaria de alimentación (por ejemplo, 12–16 h nocturnas sin ingesta calórica); útil solo si no genera atracones compensatorios ni déficit nutricional.", example: "Cenar a las 20:30 y desayunar a las 08:30 (12 h)" },
  { term: "Principio 80/20 Nutricional", definition: "Enfoque flexible donde alrededor del 80–85 % de la ingesta proviene de alimentos frescos o mínimamente procesados dejando margen tranquilo para la vida social.", example: "Disfrutar una comida familiar sin culpabilidad" },
];

const faqs = [
  {
    q: "¿Es obligatorio pesar cada gramo de comida y contar calorías para alimentarse bien?",
    a: "Para la mayoría de personas cuyo objetivo es salud general, energía estable y composición saludable, no hace falta pesar todo de por vida. Usar el modelo visual del Plato Equilibrado (mitad vegetales, cuarto proteína, cuarto carbohidrato integral o tubérculo), priorizar comida real poco procesada y respetar señales de saciedad funciona de manera sostenible."
  },
  {
    q: "¿Cuánta proteína necesito al día si hago ejercicio moderado o quiero conservar músculo?",
    a: "Las guías generales para adultos sedentarios parten de ~0,8 g/kg al día como mínimo para evitar carencias, mientras que la evidencia en personas activas y adultos mayores suele situar un rango óptimo habitual entre 1,2 y 1,6 g/kg de peso saludable al día (salvo patología renal específica donde un médico indique otra pauta)."
  },
  {
    q: "¿Los carbohidratos por la noche engordan más?",
    a: "Los carbohidratos no cambian mágicamente de valor calórico a las 20:00: importa el total diario, la calidad (integrales y legumbres frente a bollería) y la adherencia. Sin embargo, evitar cenas muy pesadas y azucaradas justo antes de dormir sí mejora el descanso nocturno y el control glucémico matinal."
  },
  {
    q: "¿Es mejor tomar zumo de naranja natural todas las mañanas o fruta entera?",
    a: "Siempre es preferible la fruta entera. Al exprimir tres naranjas eliminas gran parte de la fibra de la matriz vegetal, consumes el azúcar libre de golpe en segundos y generas mucha menos saciedad que masticando una sola pieza entera."
  },
  {
    q: "¿Necesito comprar productos etiquetados como 'fit', 'proteico', 'keto' o 'sin azúcar añadido'?",
    a: "Muchos productos con grandes reclamos frontales ('alto en proteínas', '0 % grasa', 'fit') siguen siendo ultraprocesados caros cargados de polialcoholes, almidones modificados o grasas refinadas. Leer siempre la lista corta de ingredientes reales detrás suele ahorrar dinero y mejorar tu nutrición."
  },
  {
    q: "¿Realmente funcionan los batidos 'detox' de 3 días para limpiar el organismo?",
    a: "No. Tu hígado, riñones, pulmones y sistema digestivo depuran metabolitos de forma continua las 24 horas del día; ningún zumo verde 'limpia toxinas' mejor que hidratarte bien, dormir suficiente, comer suficiente fibra vegetal y evitar alcohol."
  },
  {
    q: "¿Cómo puedo comer sano sin que la compra semanal se dispare de precio?",
    a: "Las bases más nutritivas y baratas del supermercado suelen ser legumbres secas o cocidas en bote, huevos, avena, arroz, patatas, zanahorias, repollo, cebolla, verduras congeladas sin salsas, sardinas o caballa en conserva y fruta de temporada."
  },
  {
    q: "¿Cuándo debo consultar a un dietista-nutricionista o médico en lugar de seguir guías generales?",
    a: "Siempre que existan patologías previas (diabetes, enfermedad renal, hipertensión severa, celiaquía, intestino irritable, anemia persistente), embarazo o lactancia, o relación ansiosa o restrictiva con la comida."
  },
];

export default function GuiaAlimentacionSaludable() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Alimentación Saludable desde Cero: Nutrición, Etiquetas y Hábitos Sostenibles (2026)',
    description: 'Manual práctico en 15 capítulos sobre nutrición cotidiana basada en evidencia, lectura de etiquetas, saciedad, microbiota y hábitos flexibles 80/20.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-26',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/alimentacion-saludable',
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
              <Apple className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Alimentación Saludable <span className="text-emerald-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Come bien toda la vida sin dietas extremas ni culpa: 15 capítulos paso a paso sobre plato equilibrado, proteínas, fibra, microbiota, lectura de etiquetas reales y 6 planes prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Utensils className="w-4 h-4 text-emerald-600" /> 15 capítulos claros</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> Fórmulas + Etiquetas</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Heart className="w-4 h-4 text-emerald-600" /> 6 plantillas + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Alimentación Saludable desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/alimentacion.png" alt="Guía práctica de alimentación saludable basada en evidencia" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y sanitario (YMYL):</strong> Esta guía divulga principios nutricionales generales basados en consenso científico para población adulta sana; no constituye prescripción médica ni dietoterapia individualizada. Si tienes enfermedades crónicas, alergias, embarazo o antecedentes de trastornos de la conducta alimentaria, consulta con tu médico o dietista-nutricionista colegiado.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6 bg-emerald-50/70 py-6 rounded-r-3xl pr-6">
            Las dietas rígidas de 30 días fracasan porque dependen de prohibiciones insostenibles. Cuando entiendes qué aporta saciedad real, cómo leer una etiqueta en cinco segundos y cómo armar un plato simple el 80 % de tus días, comer sano deja de ser una pelea diaria.
          </p>

          <GuideProgressIndex guideSlug="alimentacion-saludable" levels={levels} accentColor="emerald" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos y Macronutrientes</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: densidad nutricional, plato equilibrado, proteínas, fibra y grasas.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="densidad-nutricional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Apple className="w-8 h-8 text-emerald-600 shrink-0" /> 1. Densidad nutricional y balance energético sin obsesión matemática
          </h2>
          <p>
            Durante décadas se repitió que todas las calorías actúan igual dentro del organismo, como si el cuerpo fuera una simple calculadora de entradas y salidas. En la práctica cotidiana sucede justo lo contrario: dos desayunos de unas 420 calorías provocan respuestas completamente distintas en tu apetito, tu concentración y tu nivel de energía. Un bollo industrial acompañado de café azucarado se digiere en pocos minutos, eleva bruscamente la glucosa en sangre y, a las diez y media de la mañana, ya vuelve la sensación de vacío que te empuja hacia la máquina de snacks.
          </p>
          <p>
            En cambio, un desayuno de energía equivalente basado en dos huevos revueltos con tomate, una tostada de pan integral real y una manzana entera aporta proteína completa, fibra soluble, agua y micronutrientes dentro de su matriz natural. Esa combinación ralentiza el vaciado gástrico y activa hormonas de saciedad como el péptido YY y la colecistoquinina, manteniéndote con mente despejada y sin hambre urgente durante más de cuatro horas.
          </p>
          <p>
            Entender la <strong>densidad nutricional</strong> —cuántos nutrientes útiles ofrece cada bocado en relación con su energía— cambia por completo la forma de hacer la compra. En lugar de sumar números en una aplicación cada vez que comes, aprendes a llenar tu cesta con alimentos frescos o mínimamente procesados que regulan tu apetito de manera natural.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Métrica comparada (~420 kcal)</th>
                  <th className="p-4 font-bold">Desayuno ultraprocesado (bollo + café dulce)</th>
                  <th className="p-4 font-bold">Desayuno real equilibrado (huevo + avena + fruta)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Proteína útil</td>
                  <td className="p-4 text-rose-700 font-semibold">5 g (saciedad breve)</td>
                  <td className="p-4 text-emerald-700 font-semibold">24 g (saciedad sostenida)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Fibra dietética</td>
                  <td className="p-4 text-slate-700">1,5 g (harina refinada)</td>
                  <td className="p-4 text-emerald-700 font-semibold">9 g (avena y fruta entera)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Azúcares añadidos</td>
                  <td className="p-4 text-rose-700 font-semibold">28 g (pico glucémico rápido)</td>
                  <td className="p-4 text-emerald-700 font-semibold">0 g añadidos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Tiempo medio hasta volver a tener hambre</td>
                  <td className="p-4 text-slate-700">1,5 horas aproximadamente</td>
                  <td className="p-4 text-slate-700">4 a 4,5 horas sin bajón</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Regla práctica de selección cotidiana (Clasificación NOVA)"
            subtitle="Cómo ordenar tu compra semanal sin memorizar tablas calóricas"
            duration="5 min en tienda"
            intensity="Hábito diario"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Construye la base con alimentos frescos y mínimamente procesados (Grupo 1)",
                detail: "Frutas, verduras frescas o congeladas sin salsas, legumbres secas, huevos, pescado, carnes sin adobar, arroz, avena, yogur natural y frutos secos crudos o tostados sin sal.",
                cue: "Si tiene un solo ingrediente evidente, suele ser un buen punto de partida."
              },
              {
                label: "Usa ingredientes culinarios simples para cocinar y dar sabor (Grupo 2)",
                detail: "Aceite de oliva virgen extra, especias secas, hierbas aromáticas, vinagre, ajo y sal yodada en cantidad moderada."
              },
              {
                label: "Apóyate en buenos procesados que ahorran tiempo (Grupo 3)",
                detail: "Conservas de legumbres cocidas (solo legumbre, agua y sal), sardinas o caballa en aceite de oliva, pan integral 100 % de panadería, queso fresco y tomate triturado natural."
              },
              {
                label: "Deja los ultraprocesados para momentos puntuales (Grupo 4)",
                detail: "Bollería envasada, refrescos, galletas, cereales azucarados, carnes reconstituidas y platos precocinados con listas largas de aditivos, jarabes y grasas refinadas.",
                cue: "No hace falta prohibirlos con culpa: basta con que no formen parte de tu despensa diaria."
              }
            ]}
            note="La evidencia observacional y ensayos controlados del NIH muestran que, cuando la dieta se basa en comida poco procesada, las personas consumen de forma espontánea unas 500 kcal menos al día sin sentir hambre forzada."
          />

          <MythVsEvidenceCard
            title="Elegir productos solo por el reclamo 'bajo en calorías'"
            mythLabel="Error frecuente"
            myth="Sustituir la merienda por dos barritas ligeras de 90 calorías elaboradas con harinas refinadas, jarabe de glucosa y edulcorantes para 'ahorrar energía'."
            consequence="Al carecer de volumen, fibra real y proteína suficiente, el apetito reaparece a los cuarenta minutos y suele derivar en picoteo impulsivo al llegar a casa."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Elegir alimentos enteros ricos en agua, fibra y proteína —como yogur natural con fruta entera o un puñado de almendras con una pera— aunque su etiqueta marque más calorías por ración."
            explanation="La saciedad real reduce el apetito acumulado a lo largo de la semana; cuando terminas cada comida satisfecho, el balance energético se regula casi sin esfuerzo consciente."
            source="Hall et al., Cell Metabolism (NIH, 2019) — Ensayo controlado sobre dietas ultraprocesadas frente a mínimamente procesadas."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 1"
            variant="editorial"
            tasks={[
              "Anota en tu móvil lo que desayunaste y merendaste durante los últimos tres días. Identifica si incluían una fuente clara de proteína y al menos una pieza vegetal entera (fruta u hortaliza)."
            ]}
            solutionText="Ajuste mínimo de alto impacto: si tu desayuno habitual es café con galletas o pan blanco con mermelada, añade una pieza de fruta entera con piel y una fuente sencilla de proteína (dos huevos, 150 g de yogur griego natural sin azúcar, queso fresco o humus sobre pan integral)."
            solutionExplanation="Ese cambio suele eliminar el hambre nerviosa de media mañana desde la primera semana sin exigirte contar una sola caloría."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-01" accentColor="emerald" objective="Priorizas alimentos densos en nutrientes y saciedad frente a conteo vacío." />

          {/* CAP 2 */}
          <h2 id="plato-equilibrado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-emerald-600 shrink-0" /> 2. El plato equilibrado práctico: verduras, proteína, carbohidrato y grasa
          </h2>
          <p>
            Pocas herramientas de educación nutricional resultan tan eficaces en la cocina real como el <strong>Plato para Comer Saludable</strong> desarrollado por la Escuela de Salud Pública de Harvard. Su virtud es que convierte recomendaciones complejas de macronutrientes, vitaminas y carga glucémica en una imagen que puedes aplicar tanto en casa un martes con prisa como en un bufé de hotel durante un viaje de trabajo.
          </p>
          <p>
            La estructura visual es directa: reserva la mitad del plato para verduras y hortalizas variadas (crudas, salteadas, al vapor o al horno), un cuarto para una fuente de proteína de calidad (pescado, huevo, legumbres, ave, tofu o tempeh) y el cuarto restante para carbohidratos complejos o tubérculos (arroz integral, quinoa, pasta integral, patata o boniato). Por encima, añade una grasa saludable como aceite de oliva virgen extra, aguacate o semillas.
          </p>
          <p>
            Si en casa sueles servir platos únicos —como unas lentejas estofadas con verduras y un poco de arroz, o un salteado de garbanzos con brócoli y calabacín— la lógica no desaparece: simplemente compruebas que las hortalizas ocupen aproximadamente la mitad del volumen total de tu comida o las acompañas con una ensalada sencilla al centro de la mesa.
          </p>

          <FormulaCard
            title="Proporción visual del Plato Equilibrado (50 / 25 / 25)"
            formula="Plato Principal = 50 % Vegetales variados + 25 % Proteína + 25 % Carbohidrato complejo + Grasa saludable"
            variables={[
              { symbol: "50 %", label: "Verduras y hortalizas de distintos colores (crudas o cocinadas; no cuenta la patata frita)" },
              { symbol: "25 %", label: "Proteína de calidad: pescado, huevo, legumbres, pollo, pavo, tofu o tempeh" },
              { symbol: "25 %", label: "Grano entero o tubérculo: arroz integral, quinoa, patata cocida/asada, avena o pasta integral" },
              { symbol: "Extra", label: "1–2 cucharadas de aceite de oliva virgen extra, cuarto de aguacate o puñado pequeño de frutos secos" },
            ]}
            example={{
              title: "Ejemplo cotidiano de comida principal equilibrada",
              inputs: ["½ plato: pisto de calabacín, pimiento y cebolla + hojas verdes", "¼ plato: merluza al horno o garbanzos especiados", "¼ plato: patata asada con piel", "Aliño: 1 cucharada de AOVE y limón"],
              calculation: "Volumen vegetal alto (fibra y agua) → llena visualmente el plato y modera la velocidad de digestión del almidón, mientras la proteína asegura saciedad toda la tarde.",
              result: "Comida completa sin báscula, sin pesadez postprandial y adaptable a cualquier presupuesto"
            }}
            takeaway="Cuando sirves los vegetales en primer lugar, el espacio restante del plato ajusta de forma automática las porciones de proteína y carbohidrato."
            accentColor="emerald"
          />

          <ProtocolCard
            title="Secuencia de servido en casa para automatizar proporciones"
            subtitle="El orden en el que llenas el plato influye más de lo que parece"
            duration="2 min al emplatar"
            intensity="Aplicación inmediata"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Empieza siempre por la mitad vegetal",
                detail: "Cubre medio plato con ensalada lavada, verduras asadas, crema ligera o salteado antes de acercarte a la olla del arroz o la pasta.",
                cue: "Ver medio plato lleno desde el principio reduce la tentación de servir raciones desproporcionadas de almidón."
              },
              {
                label: "Coloca la ración de proteína en un cuarto",
                detail: "Usa como guía visual aproximada la palma de tu mano para filetes de pescado, ave o tofu, o un cucharón generoso si el plato gira en torno a legumbres."
              },
              {
                label: "Completa el último cuarto con energía sostenida",
                detail: "Añade tubérculo o cereal integral ajustado a tu nivel de actividad del día (algo más generoso en jornadas de entrenamiento intenso, algo más moderado en días sedentarios)."
              },
              {
                label: "Remata con grasa saludable y sabor",
                detail: "Un chorrito de aceite de oliva virgen extra en crudo, limón, hierbas o semillas mejora la palatabilidad y la absorción de vitaminas liposolubles."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Llenar el 80 % del plato con pasta o arroz blanco y dos hojas decorativas"
            mythLabel="Hábito muy extendido"
            myth="Servir un plato hondo colmado de pasta blanca con una salsa ligera y apenas 50 gramos de carne picada, sin acompañamiento vegetal real."
            consequence="Se produce una carga elevada de almidón rápido con escasa fibra y poca proteína, lo que provoca somnolencia a los cuarenta minutos y hambre temprana a media tarde."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Invertir la proporción: servir primero medio plato de verduras salteadas o ensalada variada, añadir un cuarto de pasta integral o legumbres y completar con un cuarto de proteína clara."
            explanation="El volumen visual del plato sigue siendo igual de generoso, pero mejora radicalmente el perfil de micronutrientes, el control glucémico y la energía durante el resto de la tarde."
            source="Harvard T.H. Chan School of Public Health — Healthy Eating Plate."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 2"
            variant="editorial"
            tasks={[
              "Prepara tu comida y tu cena de hoy siguiendo físicamente la regla visual 50 % vegetales, 25 % proteína y 25 % carbohidrato complejo. Haz una foto rápida mental (o con el móvil) antes de comer."
            ]}
            solutionText="Ejemplo sencillo para hoy: comida con medio plato de ensalada de tomate, pepino y espinacas + un cuarto de pechuga o lentejas guisadas + un cuarto de arroz integral; cena con medio plato de brócoli y zanahoria al vapor con AOVE + tortilla de dos huevos + una patata pequeña cocida."
            solutionExplanation="Aplicar el plato visual durante siete días seguidos entrena tu ojo para equilibrar raciones en cualquier entorno sin depender de básculas."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-02" accentColor="emerald" objective="Armas comidas principales equilibradas mediante proporciones visuales simples." />

          {/* CAP 3 */}
          <h2 id="proteinas-masa-muscular" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Proteínas diarias y preservación de masa muscular a cualquier edad
          </h2>
          <p>
            A menudo se asocia la proteína únicamente con gimnasios o deportes de fuerza, pero en realidad es un pilar básico de salud para cualquier adulto. Cada día tu cuerpo recambia tejidos, fabrica enzimas digestivas, sostiene el sistema inmunitario y protege la masa muscular que permite moverte con autonomía a los cincuenta, sesenta o setenta años. Además, la proteína es el macronutriente con mayor efecto saciante por caloría ingerida.
          </p>
          <p>
            Uno de los desajustes más habituales en la dieta moderna no es una falta grave de proteína total, sino su mala distribución a lo largo de la jornada. Muchas personas desayunan apenas 4 o 5 gramos (un café con tostada blanca), almuerzan una ensalada ligera y concentran casi el 70 % de su proteína en la cena. Repartirla de forma equilibrada —entre 20 y 35 gramos en cada una de las tres comidas principales— favorece una mejor síntesis proteica muscular y mantiene el apetito estable desde primera hora.
          </p>
          <p>
            No hace falta depender exclusivamente de carne roja ni de batidos en polvo para alcanzar tu objetivo diario. Alternar pescado, huevos, aves, lácteos fermentados naturales, legumbres combinadas con cereales integrales, tofu y tempeh ofrece aminoácidos esenciales completos junto con minerales y grasas protectoras.
          </p>

          <FormulaCard
            title="Estimación orientativa de proteína diaria en adultos sanos"
            formula="Proteína diaria (g) = Peso corporal saludable (kg) × Factor de actividad (0,9 a 1,6 g/kg)"
            variables={[
              { symbol: "0,8–1,1", label: "g/kg/día — Adulto sano sedentario (0,8 g/kg es el mínimo para evitar carencia)" },
              { symbol: "1,2–1,6", label: "g/kg/día — Persona físicamente activa, entrenamiento de fuerza o adulto mayor de 60 años" },
              { symbol: "÷ 3", label: "Reparto orientativo por comida principal (objetivo práctico: 20–35 g por toma)" },
            ]}
            example={{
              title: "Adulto activo de 70 kg que entrena 3 días por semana",
              inputs: ["Peso de referencia: 70 kg", "Factor orientativo: 1,2 a 1,6 g/kg/día"],
              calculation: "Límite inferior: 70 × 1,2 = 84 g/día\nLímite superior: 70 × 1,6 = 112 g/día\nReparto en 3 comidas principales: ~28 a 37 g por comida",
              result: "84 a 112 g de proteína diaria (unos 30 g en desayuno, comida y cena)"
            }}
            takeaway="Si existe enfermedad renal crónica diagnosticada, la ingesta proteica debe individualizarse siempre bajo supervisión médica."
            accentColor="emerald"
          />

          <p>
            Para llevar ese cálculo al plato sin pesar alimentos en cada comida, resulta muy práctico memorizar qué aspecto tiene una ración cotidiana de aproximadamente <strong>25 gramos de proteína real</strong>:
          </p>
          <ul>
            <li><strong>Aves o pescado:</strong> unos 120 g de pechuga de pollo o pavo, o 140 g de pescado blanco o azul (como merluza, sardinas, salmón o caballa).</li>
            <li><strong>Huevos y lácteos:</strong> 3 huevos grandes enteros (o 2 huevos acompañados de 80 g de queso fresco) o 250 g de yogur griego natural alto en proteína con un puñado pequeño de nueces.</li>
            <li><strong>Fuentes vegetales:</strong> 180 g de tofu firme o tempeh a la plancha, o bien 250 g de lentejas o garbanzos cocidos combinados con un cereal integral como arroz o avena.</li>
          </ul>

          <MythVsEvidenceCard
            title="Dejar casi toda la proteína del día para la cena tras desayunos dulces"
            mythLabel="Patrón desequilibrado"
            myth="Desayunar café con galletas (3 g de proteína), comer solo pasta con tomate al mediodía y cenar un filete enorme a las diez de la noche."
            consequence="Llegas a la tarde con cansancio, antojos de dulce y una estimulación subóptima de la síntesis proteica muscular durante la mayor parte del día."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Incluir una ración clara de 20 a 35 gramos de proteína desde el desayuno y mantenerla en comida y cena, combinando fuentes animales o vegetales variadas."
            explanation="El músculo responde mejor a pulsos regulares de aminoácidos esenciales (especialmente leucina) repartidos cada 4–5 horas que a una sola sobrecarga nocturna."
            source="ISSN Position Stand on Protein and Exercise; recomendaciones ESPEN para preservación muscular en adultos."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 3"
            variant="editorial"
            tasks={[
              "Calcula tu rango orientativo diario multiplicando tu peso saludable por tu factor de actividad, y diseña dos desayunos rápidos (menos de 5 minutos) que aporten al menos 20 g de proteína."
            ]}
            solutionText={"Opción salada (4 min): 2 huevos a la plancha o revueltos con espinacas + 1 rebanada de pan integral 100 % con tomate y aceite de oliva + 1 pieza de fruta (~22 g proteína).\nOpción fresca (2 min): 220 g de yogur natural alto en proteína o queso fresco batido + 30 g de copos de avena + 1 cucharada de semillas de chía + arándanos (~24 g proteína)."}
            solutionExplanation="Dejar definidas dos opciones rápidas de memoria impide volver a la bollería las mañanas que te levantas con el tiempo justo."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-03" accentColor="emerald" objective="Distribuyes proteína de calidad suficiente en cada comida principal." />

          {/* CAP 4 */}
          <h2 id="carbohidratos-fibra" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Carbohidratos complejos, fibra dietética y estabilidad glucémica
          </h2>
          <p>
            Pocas familias de nutrientes han sufrido tanta confusión como los carbohidratos. Meter en el mismo saco un plato de lentejas con verduras y un refresco azucarado carece de sentido fisiológico: los primeros llegan envueltos en fibra soluble e insoluble, proteína vegetal y polifenoles; los segundos liberan azúcar libre de forma casi instantánea en el torrente sanguíneo.
          </p>
          <p>
            La fibra dietética es el gran amortiguador metabólico que falta en la alimentación occidental media, donde gran parte de la población apenas alcanza 15 gramos al día frente a los <strong>25 a 35 gramos diarios</strong> recomendados por la OMS y la EFSA. Al formar un gel suave en el intestino, la fibra ralentiza la absorción de glucosa, reduce el colesterol LDL, protege el tránsito intestinal y alimenta a las bacterias beneficiosas del colon.
          </p>
          <p>
            Además de elegir granos enteros reales, legumbres, tubérculos y fruta con piel, pequeños gestos en la mesa suavizan aún más la curva de glucosa tras comer: empezar por la ensalada o la verdura cocinada, acompañar el almidón con proteína y grasa saludable, y dar un paseo tranquilo de diez minutos después de las comidas más copiosas.
          </p>

          <FormulaCard
            title="Cómo alcanzar 25–35 g de fibra diaria con comida cotidiana"
            formula="Fibra diaria = Legumbres + Grano entero / Semillas + Verduras variadas + Fruta entera con piel"
            variables={[
              { symbol: "Legumbres", label: "150 g de lentejas o garbanzos cocidos aportan ~10–12 g de fibra" },
              { symbol: "Avena/Chía", label: "40 g de copos de avena + 10 g de semillas de chía suman ~7,5 g" },
              { symbol: "Verduras", label: "200–300 g de hortalizas variadas a lo largo del día aportan ~6–8 g" },
              { symbol: "Fruta entera", label: "2 piezas de fruta entera con piel (manzana, pera, naranja) suman ~6–7 g" },
            ]}
            example={{
              title: "Suma realista de un día normal sin suplementos",
              inputs: ["Desayuno: avena + chía (7,4 g)", "Comida: lentejas cocidas (11,5 g)", "Cena: brócoli y verduras (6,0 g)", "Postres: 2 frutas enteras (6,5 g)"],
              calculation: "7,4 + 11,5 + 6,0 + 6,5 = 31,4 g de fibra dietética total",
              result: "31,4 g/día — Dentro del rango óptimo recomendado (25–35 g)"
            }}
            takeaway="Si hoy consumes poca fibra, súbela gradualmente a lo largo de dos semanas y acompaña ese aumento con agua suficiente para evitar hinchazón inicial."
            accentColor="emerald"
          />

          <ProtocolCard
            title="Orden inteligente de ingesta en comidas ricas en almidón"
            subtitle="Cómo suavizar picos de glucosa y evitar la modorra después de comer"
            duration="Durante la comida"
            intensity="Muy fácil"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Empieza por un primer plato vegetal o ensalada",
                detail: "La fibra cruda o cocinada llega antes al intestino delgado y crea una malla natural que ralentiza el paso de los azúcares posteriores."
              },
              {
                label: "Continúa con la proteína y las grasas saludables",
                detail: "Huevos, pescado, legumbres, aceite de oliva o aguacate frenan el vaciado gástrico y moderan la respuesta insulínica."
              },
              {
                label: "Deja el carbohidrato más denso (pan, arroz, postre) para el final",
                detail: "No elimina las calorías, pero reduce de forma notable el pico rápido de glucosa y la caída energética posterior."
              },
              {
                label: "Camina 10 minutos a paso suave tras comidas copiosas",
                detail: "Activar los músculos de las piernas utiliza glucosa circulante sin necesidad de secretar tanta insulina.",
                cue: "Incluso recoger la cocina o dar una vuelta a la manzana produce un efecto medible."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Comprar pan etiquetado como 'multicereales' o 'con fibra' creyendo que es integral"
            mythLabel="Trampa habitual en el supermercado"
            myth="Elegir un pan de molde de color marrón oscuro con reclamos como '100 % natural' o 'rico en fibra' cuyo primer ingrediente en la lista es harina de trigo refinada."
            consequence="Consumes prácticamente harina blanca teñida con malta o caramelo y algo de salvado añadido, con menor valor nutricional y una respuesta glucémica más rápida."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Girar el envase y comprobar que el primer ingrediente indique expresamente 'harina integral de trigo/centeno/espelta' en proporción mayoritaria (idealmente ≥ 75–100 %)."
            explanation="El grano entero real conserva el salvado, el germen y el endospermo intactos, aportando minerales, vitaminas del grupo B y fibra estructural genuina."
            source="AESAN y normativa europea de calidad del pan; guías dietéticas OMS sobre cereales integrales."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 4"
            variant="editorial"
            tasks={[
              "Revisa hoy el pan, la pasta o los cereales que tienes en tu despensa leyendo el primer ingrediente real, y planifica incluir al menos tres raciones de legumbres durante esta semana."
            ]}
            solutionText="Si tu pan actual empieza por 'harina de trigo' a secas, sustitúyelo en la próxima compra por uno cuya etiqueta empiece por 'harina integral 100 %'. Para las tres raciones de legumbres semanales, puedes alternar una ensalada rápida de garbanzos de bote bien enjuagados, unas lentejas estofadas con verduras y un bol de humus casero con bastones de zanahoria."
            solutionExplanation="Las legumbres son el alimento más eficiente del supermercado: aportan simultáneamente fibra prebiótica, proteína vegetal, hierro y un coste muy bajo."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-04" accentColor="emerald" objective="Distingues granos enteros reales y alcanzas 25–35 g diarios de fibra." />

          {/* CAP 5 */}
          <h2 id="grasas-saludables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Grasas saludables frente a aceites refinados en exceso y grasas trans
          </h2>
          <p>
            Durante los años ochenta y noventa, el miedo indiscriminado a las grasas provocó que los supermercados se llenaran de yogures, galletas y salsas «0 % grasa». Para compensar la pérdida de sabor y textura, la industria sustituyó esa grasa por grandes cantidades de azúcar, almidones modificados y jarabes. El resultado no mejoró la salud cardiovascular; al contrario, empeoró la saciedad y el perfil metabólico de millones de personas.
          </p>
          <p>
            Hoy la ciencia nutricional coincide en que importa mucho más el <strong>tipo de grasa y la matriz del alimento</strong> que eliminar las grasas por completo. Las grasas monoinsaturadas del aceite de oliva virgen extra y el aguacate, junto con los ácidos grasos poliinsaturados omega-3 del pescado azul, las nueces y las semillas de lino, protegen la salud cardiovascular, forman parte de las membranas celulares y permiten absorber vitaminas liposolubles (A, D, E y K).
          </p>
          <p>
            Un ejemplo muy visual ocurre en una simple ensalada de espinacas, tomate y zanahoria: si la comes completamente seca «para ahorrar calorías», absorbes apenas una fracción de sus carotenoides antioxidantes; en cambio, añadir una cucharada de aceite de oliva virgen extra o un cuarto de aguacate multiplica esa absorción de forma inmediata.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Tipo de grasa</th>
                  <th className="p-4 font-bold">Fuentes habituales</th>
                  <th className="p-4 font-bold">Criterio práctico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Monoinsaturadas y Omega-3</td>
                  <td className="p-4 text-slate-700">AOVE, aguacate, nueces, pescado azul, lino, chía</td>
                  <td className="p-4 text-emerald-700 font-semibold">Base principal diaria</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Saturadas en matriz natural</td>
                  <td className="p-4 text-slate-700">Lácteos enteros, huevo, carnes sin procesar, cacao puro</td>
                  <td className="p-4 text-slate-700">Consumo moderado en contexto de dieta vegetal rica</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Trans industriales</td>
                  <td className="p-4 text-slate-700">Bollería industrial, margarinas hidrogenadas, fritos repetidos</td>
                  <td className="p-4 text-rose-700 font-semibold">Evitar al máximo posible</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Reutilizar aceite de fritura varias veces hasta que oscurece y humea"
            mythLabel="Error de cocina frecuente"
            myth="Guardar el mismo aceite de girasol en la freidora o sartén durante días para freír varios alimentos a temperaturas muy elevadas hasta que desprende humo."
            consequence="Al superar repetidamente el punto de humo se degradan los ácidos grasos y se forman compuestos oxidativos irritantes y perjudiciales para la salud vascular."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Cocinar a fuego medio, al horno, al vapor o en salteado corto usando aceite de oliva virgen extra, y añadir un chorrito en crudo al servir para conservar intactos sus polifenoles."
            explanation="Gracias a su riqueza en ácido oleico y antioxidantes naturales, el aceite de oliva virgen extra resiste mucho mejor el calor culinario moderado que los aceites de semillas refinados."
            source="Estudio PREDIMED (NEJM, 2018); recomendaciones OMS sobre eliminación de grasas trans industriales."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 5"
            variant="editorial"
            tasks={[
              "Revisa hoy las grasas que utilizas en cocina y meriendas: retira cualquier margarina parcialmente hidrogenada o snack frito habitual y sustitúyelos por AOVE, frutos secos naturales o aguacate."
            ]}
            solutionText="Mantén siempre un tarro de cristal visible con nueces, almendras o avellanas crudas o tostadas sin sal. Un puñado cerrado (unos 25–30 g) acompañado de una fruta resuelve cualquier merienda en veinte segundos aportando grasas protectoras y fibra."
            solutionExplanation="Tener grasas saludables listas para consumir elimina la necesidad de recurrir a bollería o aperitivos fritos cuando aprieta el hambre."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Plato y Macronutrientes"
            question="Según el modelo visual del Plato Equilibrado para una comida principal, ¿qué proporción corresponde a verduras y hortalizas variadas?"
            options={[
              "La mitad del plato (50 %), dejando 25 % para proteína de calidad y 25 % para carbohidratos integrales o tubérculos",
              "Un 10 % decorativo junto a un 70 % de harina blanca",
              "El 100 % sin incluir nunca grasas ni proteínas",
              "Solo zumos de fruta exprimidos"
            ]}
            correctIndex={0}
            explanation="Correcto: llenar primero la mitad con vegetales aporta volumen, fibra y micronutrientes de forma sencilla."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-05" accentColor="emerald" objective="Seleccionas grasas protectoras evitando trans industriales y mitos '0 % grasa'." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Microbiota, Etiquetas y Ritmos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: flora intestinal, leer etiquetas, hidratación, horarios y déficit frecuentes.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="microbiota-fermentados" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Microbiota intestinal, fibra prebiótica y alimentos fermentados cotidianos
          </h2>
          <p>
            En tu colon habitan billones de microorganismos que forman un ecosistema dinámico conocido como <strong>microbiota intestinal</strong>. Lejos de ser simples pasajeros, estas bacterias fermentan las fibras que tu intestino delgado no digiere y producen ácidos grasos de cadena corta —como el butirato—, esenciales para nutrir la pared intestinal, modular la respuesta inmunitaria y comunicarse con el sistema nervioso.
          </p>
          <p>
            Uno de los hallazgos más prácticos de proyectos poblacionales como el <em>American Gut Project</em> es que el principal predictor de una microbiota diversa y resiliente no es un suplemento caro en cápsulas, sino la <strong>variedad semanal de alimentos vegetales</strong>. Alcanzar entre 25 y 30 plantas distintas a la semana parece intimidante al escucharlo por primera vez, pero resulta sorprendentemente fácil cuando descubres que cuentan frutas, verduras, legumbres, cereales integrales, frutos secos, semillas, hierbas y especias.
          </p>
          <p>
            A esa base prebiótica se suma el valor cotidiano de los alimentos fermentados con cultivos vivos: yogur natural sin azúcar, kéfir, chucrut sin pasteurizar (el que se vende en zona refrigerada), kimchi o pasta de miso añadida al final de una sopa sin hervirla. Dos o tres raciones pequeñas a la semana aportan diversidad microbiana real a un precio muy accesible.
          </p>

          <ProtocolCard
            title="Cómo sumar 25–30 plantas distintas cada semana sin complicarte"
            subtitle="Cada especie vegetal diferente suma un punto (no cuenta repetir la misma)"
            duration="A lo largo de la semana"
            intensity="Juego cotidiano"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Prepara un bote 'multipuntos' de semillas y frutos secos",
                detail: "Mezcla nueces, almendras, semillas de chía, lino molido y pipas de calabaza. Una cucharada sobre el yogur o la ensalada suma 5 plantas diferentes en un solo gesto.",
                cue: "Las especias como cúrcuma, orégano, comino, canela y pimienta también aportan polifenoles y cuentan como variedad."
              },
              {
                label: "Alterna dos legumbres y dos cereales distintos cada semana",
                detail: "Por ejemplo: lentejas y garbanzos + avena y arroz integral ya te dan 4 puntos sólidos ricos en fibra prebiótica."
              },
              {
                label: "Compra verduras y frutas por colores variados en lugar de repetir siempre las mismas tres",
                detail: "Añadir cebolla, ajo, tomate, brócoli, zanahoria, espinacas, pimiento rojo, manzana, plátano y arándanos aporta 10 plantas más con recetas muy simples."
              },
              {
                label: "Incluye un alimento fermentado vivo 3 o 4 veces por semana",
                detail: "Un bol de yogur natural o kéfir sin azúcar añadido, o dos cucharadas de chucrut refrigerado acompañando un plato caliente."
              }
            ]}
            note="Recuerda que el almidón resistente —presente en patata, arroz o legumbres cocidos y refrigerados durante 12–24 horas— también actúa como un excelente sustrato prebiótico incluso si después los calientas suavemente."
          />

          <MythVsEvidenceCard
            title="Tomar cápsulas probióticas aleatorias sin cambiar una dieta pobre en fibra"
            mythLabel="Atajo habitual"
            myth="Gastar cuarenta o cincuenta euros al mes en suplementos probióticos genéricos mientras la dieta semanal apenas incluye verduras, legumbres o frutas enteras."
            consequence="Las bacterias ingeridas en cápsulas rara vez colonizan de forma estable si no encuentran fibra prebiótica en el colon de la que alimentarse."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Invertir ese presupuesto en variedad vegetal semanal (legumbres, verduras, frutas, frutos secos, semillas) y sumar fermentados tradicionales con cultivos vivos como yogur natural o kéfir."
            explanation="Los probióticos específicos tienen indicaciones clínicas concretas (por ejemplo, ciertas diarreas asociadas a antibióticos), pero en adultos sanos la diversidad alimentaria supera con creces a las cápsulas genéricas."
            source="McDonald et al., mSystems (American Gut Project); Wastyk et al., Cell (Stanford, 2021) sobre alimentos fermentados."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 6"
            variant="editorial"
            tasks={[
              "Lleva durante los próximos siete días una lista sencilla en una nota del móvil apuntando cada alimento vegetal distinto que pruebes (verduras, frutas, legumbres, frutos secos, semillas y especias) para ver tu puntuación real."
            ]}
            solutionText="Si llegas a 16–18 plantas esta semana, no busques recetas exóticas: añade un mix de tres semillas al desayuno, cambia la lechuga sola por una mezcla con tomate, zanahoria y cebolla, y suma dos especias nuevas a tus guisos. Pasarás de 25 plantas casi sin darte cuenta."
            solutionExplanation="Enfocar la nutrición en sumar variedad en lugar de tachar alimentos prohibidos hace que el cambio resulte mucho más agradable."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-06" accentColor="emerald" objective="Nutres la microbiota con diversidad vegetal semanal y fermentados naturales." />

          {/* CAP 7 */}
          <h2 id="lectura-etiquetas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Lectura real de etiquetas: orden de ingredientes, azúcares ocultos y reclamos
          </h2>
          <p>
            La parte delantera de un envase está diseñada por equipos de marketing para que decidas en menos de tres segundos con reclamos llamativos como «0 %», «artesanal», «fuente de fibra» o «estilo casero». La información honesta, sin embargo, vive siempre en la parte trasera, en dos bloques muy pequeños: la <strong>lista de ingredientes</strong> y la <strong>tabla nutricional por cada 100 gramos</strong>.
          </p>
          <p>
            Los ingredientes se ordenan legalmente de mayor a menor peso. Si compras una salsa de tomate, unas galletas «digestivas» o un cacao soluble y entre los tres primeros ingredientes aparecen azúcar, jarabe de glucosa-fructosa, dextrosa, maltodextrina o aceite vegetal refinado, sabes al instante que se trata de un producto ocasional sin importar cuán saludable parezca el diseño verde del paquete.
          </p>
          <p>
            Otro recurso habitual de la industria es fraccionar el azúcar bajo tres o cuatro nombres distintos (azúcar moreno, jarabe de maíz, zumo concentrado de fruta y miel) para evitar que el azúcar aparezca en primer lugar. Aprender a leer la columna fija de 100 g te inmuniza frente a estos trucos para siempre.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Zona de la etiqueta</th>
                  <th className="p-4 font-bold">Qué revisar en 5 segundos</th>
                  <th className="p-4 font-bold">Señal de alerta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Lista de ingredientes</td>
                  <td className="p-4 text-slate-700">Orden de los 3 primeros y longitud total</td>
                  <td className="p-4 text-rose-700 font-semibold">Más de 6–8 ingredientes refinados o azúcar entre los primeros</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Columna por cada 100 g</td>
                  <td className="p-4 text-slate-700">Comparar marcas siempre sobre la misma base de 100 g</td>
                  <td className="p-4 text-amber-700 font-semibold">Azúcares ≥ 10–15 g/100 g (sin ser fruta entera o lácteo natural)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Sinónimos de azúcar añadido</td>
                  <td className="p-4 text-slate-700">Dextrosa, jarabe de maíz, maltosa, panela, sirope de agave</td>
                  <td className="p-4 text-slate-700">Fraccionar el mismo azúcar bajo 3 nombres distintos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Sal y grasas</td>
                  <td className="p-4 text-slate-700">Revisar tipo de aceite y sal por 100 g</td>
                  <td className="p-4 text-rose-700 font-semibold">Sal ≥ 1,25 g/100 g o grasas parcialmente hidrogenadas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Escáner de etiquetas en 5 segundos en el supermercado"
            subtitle="Cuatro comprobaciones rápidas antes de meter cualquier producto envasado al carro"
            duration="5 segundos"
            intensity="En cada compra"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Ignora el frontal y gira el envase directamente",
                detail: "Evita leer promesas como 'fit', 'ligero', 'natural' o 'enriquecido con vitaminas' hasta haber visto los ingredientes reales."
              },
              {
                label: "Comprueba los tres primeros ingredientes",
                detail: "Representan la mayor parte del peso del producto. En un buen pan integral debe mandar la harina integral; en una conserva de tomate, el tomate y aceite de oliva."
              },
              {
                label: "Compara siempre la columna 'Por 100 g'",
                detail: "La cifra sobre 100 g se lee directamente como porcentaje: 18 g de azúcar por 100 g significa que casi una quinta parte del envase es azúcar.",
                cue: "Recuerda que la leche y el yogur natural tienen ~4–5 g de lactosa propia sin ser azúcar añadido: mira los ingredientes para confirmarlo."
              },
              {
                label: "Prefiere listas cortas y reconocibles",
                detail: "Un buen yogur natural tiene solo dos ingredientes (leche y fermentos lácticos); una buena crema de cacahuete tiene uno solo (cacahuete tostado 100 %)."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Fiarse de la columna 'Por Ración' calculada con tamaños irreales"
            mythLabel="Error muy común"
            myth="Mirar el frontal que anuncia 'Solo 2,5 g de azúcar por porción' sin reparar en que la porción definida por el fabricante son 12 gramos (dos galletas pequeñas) cuando sueles comer cinco o seis."
            consequence="Subestimas fácilmente por tres o cuatro la cantidad real de azúcar libre, sal y calorías que terminas ingiriendo en una sola merienda."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Usar siempre la columna estandarizada 'Por cada 100 g' para comparar productos equivalentes entre sí y valorar su composición real."
            explanation="El tamaño de ración en los envases no es uniforme entre marcas; la referencia fija de 100 gramos vuelve justa y transparente cualquier comparación."
            source="Reglamento (UE) n.º 1169/2011 sobre información alimentaria facilitada al consumidor; guías AESAN."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 7"
            variant="editorial"
            tasks={[
              "Toma tres productos envasados que ya tengas en tu cocina (por ejemplo: salsa de tomate frito, yogur de sabores y cereales o pan de molde) y anota sus tres primeros ingredientes y sus gramos de azúcar por 100 g."
            ]}
            solutionText="Comparativa real habitual: un yogur de sabores comercial suele llevar leche, azúcar (10–13 g/100 g), almidón modificado y aromas, mientras que un yogur natural entero solo contiene leche pasteurizada y fermentos lácticos (4 g de lactosa natural y 0 g de azúcar añadido). Si quieres dulzor, añadir fruta fresca picada y canela mejora el sabor y la fibra."
            solutionExplanation="Hacer esta pequeña auditoría una sola vez en tu despensa te ahorra decenas de malas compras futuras."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-07" accentColor="emerald" objective="Descodificas etiquetas por cada 100 g ignorando marketing frontal." />

          {/* CAP 8 */}
          <h2 id="hidratacion-electrolitos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Hidratación, electrolitos y calorías líquidas silenciosas
          </h2>
          <p>
            El cerebro humano evolucionó para registrar con precisión lo que mastica, pero interpreta muy mal las calorías bebidas. Un refresco de cola, un café helado con sirope de caramelo o un vaso grande de zumo envasado pueden sumar entre 180 y 350 calorías en menos de dos minutos sin activar apenas las hormonas de saciedad. Como resultado, sigues comiendo prácticamente la misma cantidad de comida sólida después.
          </p>
          <p>
            Muchas personas intentan mejorar su alimentación reduciendo raciones de comida real cuando el mayor margen de mejora estaba en el vaso. Convertir el <strong>agua</strong>, el agua con gas y unas rodajas de limón, las infusiones frías o calientes y el café o té sin azúcar en tus bebidas habituales reduce drásticamente el azúcar libre anual sin generar ninguna sensación de escasez.
          </p>
          <p>
            En cuanto a cuánta agua beber al día, no hace falta obsesionarse con una cifra exacta universal porque tus necesidades cambian según el clima, tu tamaño corporal, tu actividad física y cuántas frutas y verduras comes. El indicador más sencillo y gratuito es observar el color de tu orina durante el día: un tono amarillo pajizo claro indica buena hidratación, mientras que un amarillo oscuro sugiere que te conviene beber más.
          </p>

          <FormulaCard
            title="Impacto anual de sustituir una sola bebida azucarada diaria por agua"
            formula="Energía líquida ahorrada al año = Calorías por bebida × 365 días"
            variables={[
              { symbol: "160 kcal", label: "Energía media de un refresco o té helado azucarado estándar (~38–40 g de azúcar)" },
              { symbol: "365 días", label: "Efecto acumulado de un hábito aparentemente pequeño repetido cada día" },
            ]}
            example={{
              title: "Cambiar 1 refresco o café azucarado diario por agua o infusión",
              inputs: ["1 bebida azucarada diaria ≈ 160 kcal y 38 g de azúcar libre", "365 días al año"],
              calculation: "Calorías evitadas: 160 × 365 = 58.400 kcal al año\nAzúcar libre evitado: 38 g × 365 = 13.870 g (casi 14 kg de azúcar)",
              result: "58.400 kcal y ~13,9 kg de azúcar libre menos al año sin pasar hambre"
            }}
            takeaway="Si hoy bebes varios refrescos al día, dar el paso intermedio hacia agua con gas y limón o infusiones frías hace mucho más fácil la transición."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Beber bebidas deportivas isotónicas en jornadas sedentarias de oficina"
            mythLabel="Creencia extendida"
            myth="Tomar bebidas isotónicas de colores durante una jornada de escritorio o tras un paseo suave de treinta minutos creyendo que hidratan mejor que el agua."
            consequence="Incorporas azúcares libres y sodio innecesario pensados para reponer sudoración extrema, sin ningún beneficio adicional en reposo."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Reservar las soluciones con carbohidratos y electrolitos exclusivamente para ejercicio intenso prolongado (más de 75–90 minutos) o episodios médicos de deshidratación, y usar agua simple como bebida diaria."
            explanation="Una alimentación normal con verduras, frutas y sal moderada ya cubre sobradamente los electrolitos de una jornada cotidiana."
            source="OMS — Directriz sobre ingesta de azúcares en adultos y niños; Colegio Americano de Medicina Deportiva (ACSM)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 8"
            variant="editorial"
            tasks={[
              "Coloca desde mañana por la mañana una botella o vaso de agua visible en tu escritorio y cambia al menos una bebida azucarada o zumo comercial habitual por agua con limón, té frío sin azúcar o agua con gas."
            ]}
            solutionText="Rutina práctica: bebe un vaso grande de agua al levantarte (tras 7–8 horas de sueño sin hidratarte), ten la botella llena junto al ordenador y acompaña la comida y la cena con agua en lugar de refrescos."
            solutionExplanation="La sed leve se confunde con frecuencia con fatiga o ganas de picotear entre horas; hidratarte de forma regular mejora claridad mental y apetito."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-08" accentColor="emerald" objective="Eliminas calorías líquidas silenciosas manteniendo hidratación constante." />

          {/* CAP 9 */}
          <h2 id="crononutricion-sueno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Crononutrición: regularidad horaria, cenas ligeras y sueño reparador
          </h2>
          <p>
            Tu metabolismo no funciona igual a las diez de la mañana que a las once y media de la noche. Igual que el sueño responde a los ciclos de luz y oscuridad, el páncreas, el hígado y el intestino siguen relojes biológicos internos: durante las horas diurnas la sensibilidad a la insulina y el efecto térmico de los alimentos son más eficientes, mientras que al acercarse la noche aumenta la melatonina y el organismo se prepara para reparar tejidos, no para digerir banquetes pesados.
          </p>
          <p>
            Esta relación funciona en ambos sentidos. Comer cenas copiosas muy tarde eleva la temperatura corporal central, favorece el reflujo gastroesofágico y fragmenta el sueño profundo. Al día siguiente, cuando duermes menos de seis horas, se altera tu equilibrio hormonal: aumenta la grelina (señal de hambre), desciende la leptina (señal de saciedad) y la corteza prefrontal frena peor los impulsos frente a alimentos muy dulces o salados.
          </p>
          <p>
            No hace falta seguir horarios rígidos imposibles si tu trabajo tiene turnos cambiantes, pero sí cuidar tres anclas sencillas: concentrar la mayor parte de tu energía durante el día, cortar la cafeína con margen suficiente y dejar un espacio tranquilo entre la cena y la hora de acostarte.
          </p>

          <ProtocolCard
            title="Ventana circadiana práctica de comidas y descanso"
            subtitle="Alinea tus horarios cotidianos para dormir mejor y controlar el apetito al día siguiente"
            duration="Ritmo diario"
            intensity="Preventivo"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Recibe luz natural y realiza tu primera comida en horario regular",
                detail: "Desayunar dentro de las primeras 1 a 3 horas tras despertar (según tu apetito real) ayuda a sincronizar los relojes periféricos con el inicio activo del día."
              },
              {
                label: "Sitúa el grueso nutricional en el almuerzo y la primera mitad del día",
                detail: "Un mediodía completo y saciante evita llegar a las nueve de la noche con un hambre desbocada que empuja al picoteo."
              },
              {
                label: "Establece una hora límite para la cafeína (8–9 horas antes de dormir)",
                detail: "El café de media tarde puede seguir bloqueando receptores de adenosina a medianoche incluso si te duermes rápido, reduciendo el descanso profundo.",
                cue: "Si acostumbras acostarte a las 23:00, procura tomar tu último café antes de las 14:00–15:00."
              },
              {
                label: "Termina una cena ligera 2,5 a 3 horas antes de acostarte",
                detail: "Prioriza verduras cocinadas, proteína fácil de digerir (pescado, tortilla, yogur, tofu) y ración moderada de carbohidrato."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Saltarse comidas por estrés laboral y cenar abundantemente justo antes de dormir"
            mythLabel="Patrón muy habitual entre semana"
            myth="Pasar el día a base de cafés rápidos sin almorzar bien y compensar a las 23:00 con una cena enorme y pesada veinte minutos antes de meterse en la cama."
            consequence="Digestión pesada, reflujo, despertares nocturnos y un aumento directo de los antojos de azúcar durante la mañana siguiente."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Proteger un almuerzo completo al mediodía y adelantar una cena más ligera entre 2,5 y 3 horas antes de acostarte."
            explanation="Cuando comes suficiente durante las horas activas de luz, el atracón nocturno por agotamiento desaparece de forma natural y el sueño se vuelve mucho más reparador."
            source="Revisones de crononutrición (Garaulet et al., Nutrients; American Heart Association sobre horarios de comida y salud cardiometabólica)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 9"
            variant="editorial"
            tasks={[
              "Durante cinco noches laborales seguidas, prueba a cenar al menos dos horas y media antes de irte a dormir y anota cómo te sientes al despertar y cuánta hambre tienes a media mañana."
            ]}
            solutionText="Ideas de cena ligera y saciante que se digieren muy bien: crema de calabacín y puerro + tortilla francesa de dos huevos + una pera; o salteado de judías verdes y tomate con merluza a la plancha y una patata pequeña cocida."
            solutionExplanation="Notarás rápidamente una digestión más tranquila, menos despertares nocturnos y mayor claridad mental al iniciar la jornada."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-09" accentColor="emerald" objective="Alineas horarios de comida y descanso para regular apetito hormonal." />

          {/* CAP 10 */}
          <h2 id="micronutrientes-clave" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Micronutrientes frecuentes bajo lupa: vitamina D, B12, hierro y omega-3
          </h2>
          <p>
            Incluso cuando comes suficiente energía y mantienes un peso estable, es relativamente común arrastrar insuficiencias silenciosas en ciertos micronutrientes según las horas de sol de tu ciudad, tu etapa vital o el tipo de dieta que sigues. La fatiga persistente, la caída excesiva del cabello o la falta de concentración a veces no se deben solo al ritmo de trabajo, sino a depósitos bajos de hierro o vitamina D.
          </p>
          <p>
            También conviene conocer pequeñas sinergias culinarias que mejoran la <strong>biodisponibilidad</strong> sin necesidad de comprar ningún bote de pastillas. El hierro presente en alimentos vegetales (como lentejas, garbanzos o espinacas) se absorbe mucho mejor cuando lo acompañas de vitamina C en la misma comida —por ejemplo, pimiento rojo crudo, tomate, brócoli o una naranja de postre—. Por el contrario, tomar café o té negro inmediatamente encima de una comida rica en hierro reduce parcialmente su absorción; si tienes tendencia a ferritina baja, basta con separar el café unos 45–60 minutos.
          </p>
          <p>
            La regla de oro en micronutrición es prudente y sencilla: <strong>primero alimentación rica y analítica médica preventiva; después, suplementación dirigida solo si existe déficit confirmado</strong> (con la excepción clara de la vitamina B12, que es obligatoria en dietas veganas o vegetarianas estrictas).
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Micronutriente</th>
                  <th className="p-4 font-bold">Fuentes alimentarias clave</th>
                  <th className="p-4 font-bold">Cuándo revisar o actuar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Vitamina D</td>
                  <td className="p-4 text-slate-700">Exposición solar moderada sin quemarse, pescado azul, yema de huevo</td>
                  <td className="p-4 text-slate-700">Déficit muy frecuente en inviernos de interior; confirmar en sangre (25-OH-D)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Vitamina B12</td>
                  <td className="p-4 text-slate-700">Alimentos de origen animal (pescado, huevo, lácteos, carne)</td>
                  <td className="p-4 text-amber-700 font-semibold">Suplemento obligatorio en dieta vegana/vegetariana y revisar en mayores de 60 años</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Hierro</td>
                  <td className="p-4 text-slate-700">Moluscos, carne, legumbres y semillas acompañadas de vitamina C</td>
                  <td className="p-4 text-rose-700 font-semibold">Nunca suplementar sin analítica (ferritina); el exceso acumulado es tóxico</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Omega-3 y Yodo</td>
                  <td className="p-4 text-slate-700">Pescado azul pequeño (sardina, boquerón, caballa), nueces, lino, sal yodada</td>
                  <td className="p-4 text-emerald-700 font-semibold">2 raciones de pescado azul por semana + sal yodada en cocina habitual</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Tomar hierro o megadosis de vitaminas 'por si acaso' sin analítica"
            mythLabel="Autoprescripción arriesgada"
            myth="Comprar suplementos de hierro o complejos con dosis elevadas de vitaminas liposolubles (A, D, E) simplemente por sentirse cansado durante una temporada de mucho trabajo."
            consequence="El exceso innecesario de hierro y de vitaminas liposolubles se acumula en órganos como el hígado y puede provocar toxicidad o enmascarar la causa real del cansancio."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Solicitar una analítica de rutina con tu médico de cabecera (hemograma, ferritina, vitamina D y B12 cuando proceda) y suplementar únicamente carencias confirmadas a la dosis indicada."
            explanation="Suplementar a ciegas rara vez resuelve el problema y puede generar efectos adversos; medir primero garantiza seguridad y precisión."
            source="NIH Office of Dietary Supplements; guías EFSA de niveles máximos tolerables de micronutrientes."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 10"
            variant="editorial"
            tasks={[
              "Comprueba la fecha de tu última analítica preventiva general y añade esta semana una sinergia alimentaria sencilla: acompaña tu plato de legumbres con vitamina C cruda."
            ]}
            solutionText="Ejemplos inmediatos: añade dados de pimiento rojo crudo y zumo de limón a tu ensalada de garbanzos, o toma un kiwi o una naranja entera de postre tras un plato de lentejas estofadas. Si sigues alimentación vegetariana o vegana, confirma que mantienes tu pauta regular de vitamina B12."
            solutionExplanation="Pequeñas combinaciones en la mesa optimizan la absorción real de nutrientes todos los días sin gastar en suplementos innecesarios."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Etiquetas y Microbiota"
            question="¿Cuál es la forma más fiable de comparar rápidamente la calidad nutricional entre dos productos envasados similares?"
            options={[
              "Leer el orden de los ingredientes reales (descendente por peso) y comparar azúcares, fibra y proteína siempre por cada 100 gramos",
              "Confiar en el reclamo grande frontal de '0 %', 'Fit' o 'Natural'",
              "Mirar únicamente el tamaño de porción elegido por la marca",
              "Elegir el envase con color verde en la etiqueta"
            ]}
            correctIndex={0}
            explanation="Correcto: comparar sobre base fija de 100 g y leer el orden de ingredientes revela el producto real tras el marketing."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-10" accentColor="emerald" objective="Controlas micronutrientes clave, hidratación y lectura objetiva de envases." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Conducta, Mitos y Despensa</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: saciedad real, eventos sociales, desmontar mitos y presupuesto.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="hambre-saciedad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-emerald-600 shrink-0" /> 11. Hambre fisiológica frente a hambre emocional y señales de saciedad real
          </h2>
          <p>
            Muchas personas saben perfectamente qué alimentos son nutritivos y aun así sienten que pierden el control al final del día. En la mayoría de casos no falta información nutricional, sino atención a dos mecanismos biológicos simples: la velocidad a la que comemos y la diferencia entre <strong>hambre fisiológica</strong> y <strong>hambre emocional</strong>.
          </p>
          <p>
            Las señales hormonales y mecánicas que avisan al cerebro de que el estómago ya está satisfecho tardan alrededor de quince a veinte minutos en consolidarse. Si devoras tu comida en siete minutos frente a la pantalla del ordenador respondiendo correos, es fácil ingerir un 30 % más de comida antes de que el cerebro siquiera reciba el mensaje de plenitud, pasando de golpe de «tengo hambre» a «me he pasado».
          </p>
          <p>
            Distinguir ambos tipos de hambre también quita mucha culpa. El hambre física aparece de manera progresiva tras varias horas sin comer, se siente en el estómago y acepta bien un plato normal o una fruta. El hambre emocional surge de golpe ante estrés, aburrimiento o cansancio nocturno, reclama algo muy concreto (dulce o crujiente) y rara vez se calma del todo tras el primer paquete.
          </p>

          <ProtocolCard
            title="Escala de hambre y saciedad (1 al 10) + pausa de 10 minutos"
            subtitle="Cómo reconectar con tus señales físicas sin contar calorías"
            duration="15–20 min por comida"
            intensity="Atención plena práctica"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Empieza a comer en el nivel 3–4 (hambre física cómoda)",
                detail: "Evita llegar al nivel 1–2 (hambre extrema tras muchas horas sin comer), porque en ese estado el cuerpo busca energía rápida y comes demasiado deprisa."
              },
              {
                label: "Aplica la prueba sencilla de la manzana ante antojos repentinos",
                detail: "Si a las diez de la noche aparece un impulso brusco, pregúntate con calma: '¿Me comería ahora mismo una manzana o un plato normal de comida?'. Si la respuesta es no y solo quieres galletas, suele ser agotamiento o estrés.",
                cue: "Bebe un vaso de agua y date diez minutos antes de decidir; muchas veces el impulso baja solo."
              },
              {
                label: "Come sentado, en plato real y sin pantallas principales",
                detail: "Dejar los cubiertos sobre la mesa entre bocados ralentiza naturalmente la comida a 18–20 minutos y mejora la digestión."
              },
              {
                label: "Detente alrededor del nivel 7 (satisfecho y ligero)",
                detail: "El punto ideal no es terminar lleno hasta sentir pesadez (nivel 9–10), sino cómodo, con energía y sin necesidad de seguir comiendo."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Usar snacks ultraprocesados como única válvula de escape ante el estrés diario"
            mythLabel="Bucle automático"
            myth="Llegar agotado del trabajo y comer directamente de una bolsa de patatas o galletas mientras revisas el móvil en el sofá."
            consequence="Se consolida un circuito de recompensa automático que añade calorías sin resolver el agotamiento ni el estrés que dispararon el impulso."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Crear un ritual corto de transición al llegar a casa (ducha templada, paseo de diez minutos, música o infusión) y, si realmente tienes hambre, servir tu comida en un plato sentado sin pantallas."
            explanation="Introducir una pequeña pausa física rompe el piloto automático y te devuelve la capacidad de elegir qué necesitas realmente."
            source="Robinson et al., American Journal of Clinical Nutrition — Revisión sobre alimentación distraída y aumento de ingesta calórica."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 11"
            variant="editorial"
            tasks={[
              "Elige hoy una comida completa (almuerzo o cena) y disfrútala sin teléfono, televisión ni portátil, dejando los cubiertos apoyados en el plato entre bocados hasta notar el nivel 7/10 de saciedad."
            ]}
            solutionText="Si te cuesta apartar la pantalla, pon música suave de fondo o come acompañado conversando. Al llegar a la mitad del plato, haz una pausa de treinta segundos, bebe un sorbo de agua y pregúntate cómo te sientes de saciedad antes de continuar."
            solutionExplanation="Recuperar la atención durante veinte minutos devuelve el placer de saborear la comida y regula las porciones de forma natural."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-11" accentColor="emerald" objective="Distingues hambre física de estrés emocional respetando señales de saciedad." />

          {/* CAP 12 */}
          <h2 id="comer-fuera-social" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Comer fuera de casa y eventos sociales sin caer en 'todo o nada'
          </h2>
          <p>
            Uno de los mayores saboteadores de la salud a largo plazo no es una cena con amigos, sino la mentalidad de <strong>todo o nada</strong>. Muchas personas llevan una semana impecable, disfrutan de una pizza el sábado por la noche y piensan: «ya arruiné la semana, da igual, hasta el lunes como fatal». Esa conclusión convierte una sola comida social placentera en tres días consecutivos de excesos y culpa.
          </p>
          <p>
            Cuando miras los números con serenidad, la perspectiva cambia por completo. Una semana estándar tiene veintiuna comidas principales (siete desayunos, siete almuerzos y siete cenas). Si diecisiete o dieciocho de ellas siguen una base nutritiva y tres son comidas sociales o caprichos disfrutados con tranquilidad, sigues manteniendo más de un 80 % de hábitos saludables. La alimentación también cumple una función cultural, familiar y afectiva que merece cuidarse.
          </p>
          <p>
            Si además comes fuera con frecuencia entre semana por motivos laborales, bastan tres ajustes discretos en cualquier restaurante de menú del día: pide siempre ensalada, crema o verdura como primer plato; elige pescado, legumbres, guiso tradicional o carne a la plancha como segundo; y opta por agua y fruta de temporada o café en tus días laborables, reservando postres especiales para compartir en ocasiones señaladas.
          </p>

          <FormulaCard
            title="Matemática real del patrón flexible 80/20 semanal"
            formula="Porcentaje de consistencia semanal = (Comidas equilibradas ÷ 21 comidas principales) × 100"
            variables={[
              { symbol: "21", label: "Total de comidas principales en una semana (desayuno, almuerzo y cena × 7 días)" },
              { symbol: "17–18", label: "Comidas basadas en comida real y Plato Equilibrado (~81 % a 86 %)" },
              { symbol: "3–4", label: "Comidas sociales, restaurantes o gustos libres disfrutados sin culpa (~14 % a 19 %)" },
            ]}
            example={{
              title: "Semana realista con 3 comidas sociales libres",
              inputs: ["18 comidas equilibradas habituales", "3 comidas libres (cena del viernes, comida familiar del domingo y un capricho)"],
              calculation: "(18 ÷ 21) × 100 = 85,7 % de adherencia nutricional real",
              result: "85,7 % saludable — Excelente consistencia sin prohibiciones extremas"
            }}
            takeaway="Una comida abundante nunca arruina tus hábitos; lo único que importa es volver con normalidad a tu siguiente comida equilibrada."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Saltarse el desayuno y la comida antes de una cena social para 'compensar'"
            mythLabel="Estrategia contraproducente"
            myth="Pasar diez horas sin comer nada durante el sábado para 'guardar calorías' de cara a la cena de cumpleaños por la noche."
            consequence="Llegas a la mesa con hipoglucemia funcional y ansiedad por comer, devorando pan, entrantes fritos y raciones dobles sin disfrutar realmente el sabor."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Hacer tus comidas diurnas ligeras y ricas en proteína y vegetales (por ejemplo, ensalada completa con pescado o huevo) para llegar a la cena con apetito normal y control sereno."
            explanation="Comer de forma ordenada antes de un evento elimina la urgencia fisiológica y evita la cadena de restricción seguida de atracón."
            source="Estudios de conducta alimentaria sobre restricción cognitiva rígida frente a control flexible (Westenhoefer et al.)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 12"
            variant="editorial"
            tasks={[
              "Piensa en tu próxima comida fuera o celebración del fin de semana y decide de antemano cómo la vas a disfrutar sin castigarte antes ni compensar con ayunos extremos al día siguiente."
            ]}
            solutionText="Plan sereno en tres pasos: 1) mantén tu desayuno y comida habituales equilibrados ese día; 2) disfruta el plato que más te apetezca en el restaurante prestando atención a la conversación y al sabor; 3) al día siguiente retoma sin drama tu desayuno normal y un paseo al aire libre."
            solutionExplanation="Eliminar la culpa transforma los eventos sociales en parte natural de una vida saludable que puedes sostener durante décadas."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-12" accentColor="emerald" objective="Integras comidas sociales y restaurantes dentro de un patrón flexible." />

          {/* CAP 13 */}
          <h2 id="mitos-evidencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Mitos populares bajo evidencia: ayuno intermitente, detox y suplementos
          </h2>
          <p>
            Cada pocos meses surge en redes sociales una dieta milagrosa, un alimento señalado como «veneno absoluto» o un suplemento que promete resultados rápidos sin esfuerzo. Cuando se analizan estos fenómenos mediante ensayos clínicos controlados en humanos reales, aparece un patrón muy claro: casi todas las estrategias que logran mejoras reales comparten exactamente los mismos mecanismos básicos —menos ultraprocesados, más proteína y fibra, menos calorías líquidas y mejor organización diaria—.
          </p>
          <p>
            El ayuno intermitente (como la ventana 16/8 o 12/12) es un buen ejemplo de matiz científico. No posee poderes mágicos superiores a un patrón ordenado tradicional cuando la calidad de la dieta y las calorías totales son equivalentes, pero puede ser una herramienta cómoda para personas que no sienten hambre recién levantadas y prefieren cenar temprano. Por el contrario, si ayunar te genera obsesión, irritabilidad o atracones nocturnos, simplemente no es para ti.
          </p>
          <p>
            Otros reclamos, en cambio, carecen por completo de respaldo clínico, como los planes «detox» de zumos durante tres días o los suplementos quemagrasas comerciales. Tu hígado y tus riñones depuran residuos metabólicos de forma ininterrumpida las 24 horas del día; cuidarlos consiste en hidratarte bien, comer fibra vegetal, evitar el alcohol y dormir suficiente.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Tema popular</th>
                  <th className="p-4 font-bold">Mito comercial</th>
                  <th className="p-4 font-bold">Qué dice la evidencia real</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Ayuno intermitente (16/8)</td>
                  <td className="p-4 text-slate-700">Superior mágicamente a cualquier otra pauta</td>
                  <td className="p-4 text-slate-700">Resultados equivalentes a orden estándar; útil solo si se adapta bien a tu rutina</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Batidos «Detox»</td>
                  <td className="p-4 text-slate-700">Limpian toxinas del cuerpo en 3 días</td>
                  <td className="p-4 text-rose-700 font-semibold">Sin base clínica; hígado y riñones ya depuran mejor con dieta sólida y agua</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Comer 5 veces al día</td>
                  <td className="p-4 text-slate-700">Obligatorio para «acelerar el metabolismo»</td>
                  <td className="p-4 text-slate-700">La frecuencia óptima (3, 4 o 5 tomas) depende de tu saciedad y horarios</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Fruta de postre o por la noche</td>
                  <td className="p-4 text-slate-700">«Fermenta en el estómago» o engorda más</td>
                  <td className="p-4 text-emerald-700 font-semibold">Falso: la fruta entera aporta fibra, agua y polifenoles a cualquier hora</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Filtro crítico en 4 preguntas ante cualquier dieta o titular viral"
            subtitle="Cómo detectar humo nutricional en menos de un minuto"
            duration="1 minuto"
            intensity="Pensamiento crítico"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "¿Elimina grupos completos de alimentos reales sin causa médica?",
                detail: "Desconfía de cualquier método que prohíba frutas enteras, legumbres o verduras saludables en población sana."
              },
              {
                label: "¿Se basa en estudios en humanos durante meses o solo en ratones?",
                detail: "Muchos titulares sensacionalistas extrapolan resultados de laboratorio o placas celulares como si fueran certezas en personas."
              },
              {
                label: "¿Quien promueve el miedo te vende justo la solución en bote?",
                detail: "Crear alarma sobre 'toxinas' o 'inflamación oculta' para vender batidos o cápsulas es el guion comercial más repetido."
              },
              {
                label: "¿Podrías mantener esta forma de comer tranquilo dentro de dos años?",
                detail: "Si la respuesta es no, estás ante una restricción temporal destinada al efecto rebote.",
                cue: "La mejor evidencia en nutrición premia siempre lo sostenible sobre lo espectacular."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Comprar suplementos quemagrasas esperando compensar falta de sueño y desorden"
            mythLabel="Gasto ineficaz"
            myth="Invertir sesenta euros cada mes en cápsulas termogénicas cargadas de cafeína mientras duermes cinco horas y improvisas comidas ultraprocesadas."
            consequence="El impacto real sobre la composición corporal es mínimo o nulo, mientras aumenta el nerviosismo, las palpitaciones y el insomnio."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Destinar ese presupuesto a alimentos frescos de calidad (fruta de temporada, pescado azul, aceite de oliva virgen extra, legumbres) y proteger 7–8 horas de sueño."
            explanation="Cuando un suplemento tiene respaldo científico real (como vitamina B12 en veganos o creatina en entrenamiento de fuerza), actúa sobre unos hábitos base ya sólidos, nunca los sustituye."
            source="Liu et al., NEJM (2022) sobre ayuno con restricción horaria frente a restricción calórica estándar; revisiones Cochrane sobre suplementos de pérdida de peso."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 13"
            variant="editorial"
            tasks={[
              "Identifica un mito alimentario que hayas arrastrado durante años (por ejemplo, 'no comer fruta por la noche', 'el huevo sube el colesterol de forma peligrosa' o 'hay que comer cada tres horas') y contrástalo con lo aprendido en esta guía."
            ]}
            solutionText="Ejemplo liberador: si evitabas comer una naranja o una manzana por la noche por miedo a 'fermentaciones' o a engordar, vuelve a incluirla tranquilamente como postre o merienda. La fruta entera aporta agua, fibra y saciedad con muy baja densidad calórica a cualquier hora del día."
            solutionExplanation="Desmontar reglas inventadas libera energía mental para concentrarte en los tres o cuatro hábitos que realmente mueven tu salud."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-13" accentColor="emerald" objective="Evalúas modas nutricionales con criterio científico evitando gastos inútiles." />

          {/* CAP 14 */}
          <h2 id="compra-presupuesto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Compra inteligente, seguridad alimentaria básica y presupuesto saludable
          </h2>
          <p>
            La alimentación saludable no se decide el miércoles a las diez de la noche cuando abres la despensa cansado: se decide días antes en el supermercado. Lo que no entra en tu cesta no exige fuerza de voluntad para resistirlo en casa, y lo que ya tienes lavado y visible en la nevera se come casi sin pensar. Diseñar un entorno doméstico amigable funciona muchísimo mejor que pelear cada noche contra la tentación.
          </p>
          <p>
            También conviene desmontar la idea de que comer sano es necesariamente caro. El gasto se dispara cuando llenas el carro de productos etiquetados como «bio-fit», barritas proteicas, cremas preparadas o frutas fuera de temporada. En cambio, algunos de los alimentos con mayor densidad nutricional del planeta son precisamente los más económicos: legumbres secas o en conserva, huevos, avena, patatas, zanahorias, cebollas, repollo, verduras congeladas al natural (sin salsas), sardinas o caballa en lata y fruta de estación.
          </p>
          <p>
            Para proteger tanto tu bolsillo como la frescura alimentaria, conviene respetar tres gestos sencillos: nunca hacer la compra con hambre ni sin lista cerrada; recorrer primero el perímetro fresco (frutería, pescadería, huevos) y el pasillo de básicos secos; y revisar las temperaturas de refrigeración en casa guardando carnes y pescados en la balda inferior para evitar goteos sobre vegetales crudos.
          </p>

          <EditorialTemplateCard
            title="Lista maestra de compra semanal por secciones del supermercado"
            category="Plantilla reutilizable"
            accentColor="emerald"
            template={`[FRUTERÍA Y VERDURA DE TEMPORADA]
- 2 verduras de hoja o ensalada (espinacas, rúcula, lechuga o canónigos)
- 3 verduras versátiles para cocinar (brócoli, calabacín, zanahoria, pimiento o coliflor)
- Básicos de sofrito (cebolla, ajo, tomate maduro)
- 2–3 tipos de fruta entera de temporada (manzanas, naranjas, plátanos, peras)

[CONGELADOS AL NATURAL (SIN SALSAS)]
- Bolsas de verdura limpia (espinacas, judías verdes, guisantes o salteado natural)
- Frutos rojos congelados para desayunos y yogur

[PROTEÍNAS VARIADAS]
- 1 docena de huevos
- 2–3 botes o paquetes de legumbres (lentejas, garbanzos, alubias)
- Pescado azul pequeño o conservas al natural / en aceite de oliva (sardinas, caballa)
- Pollo, pavo, pescado blanco o tofu/tempeh según menú

[GRANOS INTEGRALES, GRASAS Y LÁCTEOS]
- Copos de avena, arroz integral o patatas, pan integral 100 %
- Aceite de oliva virgen extra + frutos secos naturales sin sal + semillas
- Yogur natural o kéfir sin azúcares añadidos`}
            usageTip="Guárdala en las notas de tu móvil con casillas de verificación y, antes de salir a comprar, revisa durante tres minutos tu nevera para tachar lo que ya tienes y evitar duplicados."
          />

          <MythVsEvidenceCard
            title="Llenar la despensa de snacks ultraprocesados 'para las visitas'"
            mythLabel="Trampa del entorno doméstico"
            myth="Comprar tres paquetes de galletas, crema de cacao y bolsas de aperitivos y dejarlos en la primera balda de la cocina asegurando que solo son para invitados."
            consequence="Cuando llegas agotado tras una jornada difícil, la fricción cero hace que termines abriéndolos tú mismo varias noches seguidas."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Mantener en casa una despensa base limpia con fruta visible y frutos secos naturales; si te apetece un capricho puntual o tienes invitados, compra la porción justa ese mismo día."
            explanation="La arquitectura del entorno moldea las decisiones cotidianas de forma silenciosa: facilitar lo saludable y alejar los ultraprocesados ahorra un desgaste enorme de autocontrol."
            source="Estudios de economía conductual alimentaria (Thaler & Sunstein; guías OMS de entornos alimentarios saludables)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 14"
            variant="editorial"
            tasks={[
              "Copia o adapta la lista maestra de compra anterior en tu móvil y haz tu próxima compra después de haber comido, ceñido a lo que apuntaste."
            ]}
            solutionText="Comprueba el tique al volver a casa: observarás que la factura suele bajar al eliminar compras impulsivas de pasillos centrales, mientras tu nevera queda llena de ingredientes combinables para toda la semana."
            solutionExplanation="Hacer la compra en 25 minutos con lista fija ahorra dinero, reduce el desperdicio y garantiza ingredientes buenos en los días de prisa."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Conducta y Entorno"
            question="¿Por qué suele fracasar el enfoque mental de 'todo o nada' tras una comida social abundante?"
            options={[
              "Porque hace creer erróneamente que el hábito está arruinado y dispara días enteros de descontrol, cuando una comida libre representa menos del 5–10 % de la semana",
              "Porque una sola comida social anula seis meses de ejercicio",
              "Porque es obligatorio ayunar 48 horas después",
              "Porque las calorías del fin de semana valen el triple"
            ]}
            correctIndex={0}
            explanation="Correcto: en un patrón 80/20 semanal, simplemente retomas tu siguiente comida equilibrada habitual sin culpa ni castigos."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-14" accentColor="emerald" objective="Estructuras despensa saludable económica y entorno favorable sin fuerza bruta." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Sistema 80/20 Duradero</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: rutina semanal modular fácil de sostener durante años.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="plan-semanal-80-20" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Apple className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Plan semanal sostenible 80/20 para mantener hábitos toda la vida
          </h2>
          <p>
            El mejor plan nutricional no es el que luce más estricto sobre una hoja impresa, sino aquel que sobrevive a un martes lluvioso en el que llegas tarde a casa sin ganas de cocinar. Cuando un sistema depende de motivación alta todos los días, se desmorona en cuanto aparece una semana complicada en el trabajo o en la familia.
          </p>
          <p>
            Un sistema <strong>80/20 duradero</strong> se sostiene sobre cuatro pilares humildes que casi no requieren esfuerzo una vez automatizados: armar tus comidas principales con la proporción visual del plato equilibrado, beber agua e infusiones como base diaria, tener siempre en casa un banco de cinco cenas rápidas de doce minutos y conservar un margen flexible del 15 al 20 % para disfrutar tu vida social sin culpa ni compensaciones.
          </p>
          <p>
            La clave para consolidar estos cuatro pilares no es cambiarlo todo el próximo lunes, sino apilar un único hábito pequeño cada una o dos semanas. Cuando el desayuno saciante ya es automático, pasas a llenar medio plato con verduras; cuando eso ya te sale solo, ordenas tu lista de compra y tus cenas rápidas. En dos meses, tu alimentación habrá cambiado por completo sin que haya sentido en ningún momento el peso de una «dieta».
          </p>

          <ProtocolCard
            title="Hoja de ruta progresiva de 4 semanas para consolidar el sistema 80/20"
            subtitle="Un único hábito sencillo cada semana para evitar el abandono por sobrecarga"
            duration="4 semanas"
            intensity="Progresivo y sostenible"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Semana 1 — Desayuno saciante y agua visible",
                detail: "Asegura al menos 20 g de proteína más una fruta entera en tu primera comida y sustituye los refrescos diarios por agua o infusiones."
              },
              {
                label: "Semana 2 — Mitad del plato en vegetales en comida y cena",
                detail: "Sirve primero la ensalada, la crema o las verduras salteadas antes de emplatar el resto de ingredientes."
              },
              {
                label: "Semana 3 — Compra con lista cerrada y 5 cenas de emergencia",
                detail: "Deja siempre en despensa y congelador ingredientes para improvisar cenas completas en menos de doce minutos."
              },
              {
                label: "Semana 4 — Cenas más tempranas y flexibilidad social sin culpa",
                detail: "Cena entre 2,5 y 3 horas antes de acostarte entre semana y disfruta tus comidas sociales del fin de semana retomando con calma el siguiente plato habitual.",
                cue: "Si una semana se tuerce por viaje o estrés, vuelve a la Semana 1 sin reproches."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Intentar cambiar quince hábitos alimentarios de golpe el primer lunes del mes"
            mythLabel="Error de inicio típico"
            myth="Cambiar a la vez desayuno, comida, cena, eliminar todo el azúcar, cocinar desde cero dos horas diarias, pesar cada ingrediente y empezar a correr diez kilómetros el mismo día."
            consequence="La sobrecarga cognitiva agota la energía en menos de diez días y desencadena un abandono completo acompañado de frustración."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Introducir un cambio concreto y realista cada una o dos semanas hasta volverlo casi automático, apoyándote en un entorno doméstico ordenado."
            explanation="La formación de hábitos estables depende de la repetición sencilla en contextos cotidianos, no de picos pasajeros de disciplina extrema."
            source="Lally et al., European Journal of Social Psychology — Estudio sobre formación progresiva de hábitos cotidianos."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 15"
            variant="editorial"
            tasks={[
              "Elige un único hábito concreto de toda esta guía que te resulte fácil de aplicar durante los próximos 14 días y escríbelo en un lugar visible de tu cocina."
            ]}
            solutionText="Ejemplos de primer hábito ganador: 'En comida y cena, sirvo primero medio plato de vegetales' o 'Mi desayuno incluye siempre una fuente clara de proteína y fruta entera'. Solo cuando ese gesto sea natural tras dos semanas, añade el siguiente."
            solutionExplanation="Avanzar de uno en uno genera resultados acumulativos que se mantienen durante años."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Sostenibilidad"
            question="¿Cuál es la forma más efectiva de transformar tu alimentación de forma permanente sin recaer en semanas de estrés?"
            options={[
              "Introducir cambios simples progresivos (1 hábito cada 1–2 semanas), apoyarse en platos visuales equilibrados y mantener un entorno de compra ordenado",
              "Seguir una dieta líquida estricta de 7 días cada mes",
              "Prohibir para siempre cualquier evento social con amigos o familia",
              "Basar la alimentación en suplementos sustitutivos"
            ]}
            correctIndex={0}
            explanation="Correcto: progresión gradual, entorno amigable y flexibilidad 80/20 consolidan salud real a largo plazo."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-15" accentColor="emerald" objective="Consolidar hábitos nutricionales flexibles, económicos y sostenibles." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Planes y Plantillas de Nutrición Práctica
          </h2>
          <p className="text-slate-600 mb-8">
            Seis plantillas editoriales listas para copiar en tu cuaderno o aplicación de notas: cálculo personal de proteína, cesta semanal económica, auditoría de etiquetas, reto de 30 plantas, banco de cenas rápidas y control flexible 80/20.
          </p>

          <EditorialTemplateCard
            title="1. Hoja de cálculo personal de proteína diaria y reparto en 3 comidas"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`MI OBJETIVO ORIENTATIVO DE PROTEÍNA DIARIA
- Peso corporal de referencia: [ ___ ] kg
- Nivel de actividad habitual:
  • Sedentario sano: 0,9 a 1,1 g/kg
  • Activo / entrena fuerza / >60 años: 1,2 a 1,6 g/kg
- Meta diaria estimada: [ ___ ] g a [ ___ ] g al día
- Meta por comida principal (÷ 3): [ ___ ] g en desayuno, comida y cena

MIS 3 FUENTES RÁPIDAS FAVORITAS POR COMIDA
- Desayuno (~20–25 g): [ ej. 2 huevos + pan integral / yogur natural alto en proteína + nueces ]
- Comida (~30–35 g): [ ej. lentejas con arroz / pescado al horno / pollo o tofu ]
- Cena (~25–30 g): [ ej. tortilla con verduras / garbanzos salteados / caballa con ensalada ]`}
            usageTip="Rellénala una sola vez y pégala en el interior de una puerta de la cocina durante dos semanas hasta memorizar tus porciones visuales."
          />

          <EditorialTemplateCard
            title="2. Cesta semanal económica y nutricionalmente densa"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`CESTA SEMANAL EQUILIBRADA DE PRESUPUESTO AJUSTADO
• Verduras y hortalizas (base 50 %): brócoli, zanahoria, cebolla, tomate, repollo, espinacas congeladas al natural.
• Proteínas accesibles: 1 docena de huevos, lentejas secas o cocidas, garbanzos, sardinas o caballa en conserva, muslos de pollo o tofu firme.
• Carbohidratos complejos: copos de avena, patatas, arroz integral o basmati, pan integral 100 %.
• Grasas y extras: aceite de oliva virgen extra, nueces o cacahuetes naturales sin sal, fruta de temporada, yogur natural sin azúcar.`}
            usageTip="Ajusta las cantidades al número de personas en casa y rota dos verduras y dos frutas cada semana según ofertas de temporada."
          />

          <EditorialTemplateCard
            title="3. Checklist de auditoría rápida de etiquetas (por cada 100 g)"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`FILTRO DE 5 SEGUNDOS ANTES DE COMPRAR UN ENVASADO
[ ] 1. ¿El primer ingrediente es el alimento real esperado (ej. harina integral, tomate, leche, legumbre)?
[ ] 2. ¿Está libre de azúcar, jarabes o dextrosa entre los tres primeros ingredientes?
[ ] 3. ¿Tiene menos de 10 g de azúcar por cada 100 g (excepto fruta entera o deshidratada sin añadir)?
[ ] 4. En panes, cereales o galletas saladas: ¿aporta al menos 5 g de fibra por cada 100 g?
[ ] 5. ¿Tiene menos de 1,25 g de sal por cada 100 g y cero grasas parcialmente hidrogenadas?
[ ] 6. ¿Su lista de ingredientes es corta y reconocible en una cocina doméstica?

Resultado: 5–6 marcados → apto para consumo habitual | ≤3 marcados → consumo ocasional o buscar alternativa.`}
            usageTip="Aplícalo únicamente a productos envasados nuevos que no conozcas; en pocas semanas ya tendrás identificadas tus marcas limpias de confianza."
          />

          <EditorialTemplateCard
            title="4. Registro semanal de diversidad vegetal (meta: 25–30 plantas)"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`RETO SEMANAL DE MICROBIOTA (1 punto por cada planta diferente)
- Verduras y hortalizas: [ ej. tomate, cebolla, ajo, brócoli, espinaca, zanahoria, pimiento ]
- Frutas enteras: [ ej. manzana, plátano, naranja, arándanos ]
- Legumbres y cereales integrales: [ ej. lentejas, garbanzos, avena, arroz integral, centeno ]
- Frutos secos y semillas: [ ej. nueces, almendras, chía, lino, pipas de calabaza ]
- Hierbas, especias y aceites vegetales: [ ej. AOVE, orégano, comino, cúrcuma, canela, perejil ]

TOTAL SEMANAL: [ ___ ] / 30 plantas distintas
FERMENTADOS VIVOS ESTA SEMANA (objetivo 3–4): [ ] Yogur natural  [ ] Kéfir  [ ] Chucrut  [ ] Miso`}
            usageTip="Hazlo durante dos semanas seguidas: descubrirás con facilidad qué grupos vegetales repites siempre y dónde puedes añadir variedad con mínimo esfuerzo."
          />

          <EditorialTemplateCard
            title="5. Banco de 5 cenas saludables listas en menos de 12 minutos"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`CENAS DE EMERGENCIA PARA DÍAS DE CANSANCIO (0 PEDIDOS IMPULSIVOS)
1. Tortilla francesa de 2 huevos con espinacas + tomate aliñado con AOVE + 1 rebanada de pan integral.
2. Ensalada completa de garbanzos cocidos enjuagados + pimiento picado + cebolla + lata de caballa o atún + limón y AOVE.
3. Crema de verduras casera o congelada + 2 huevos cocidos picados + semillas de calabaza.
4. Salteado rápido de bolsa de verduras congeladas + dados de tofu o pollo + chorrito de salsa de soja baja en sal y sésamo.
5. Bol ligero (días de poco apetito): yogur griego natural + fruta picada + puñado de nueces + canela.`}
            usageTip="Asegúrate de tener siempre los ingredientes de al menos tres de estas cinco cenas en tu nevera o despensa para desactivar la tentación de pedir comida rápida."
          />

          <EditorialTemplateCard
            title="6. Seguimiento semanal del equilibrio flexible 80/20 (21 comidas)"
            category="Nivel: Intermedio-Avanzado"
            accentColor="emerald"
            template={`BALANCE FLEXIBLE DE LA SEMANA (21 COMIDAS PRINCIPALES)
Lunes:     [ ] Desayuno  [ ] Comida  [ ] Cena
Martes:    [ ] Desayuno  [ ] Comida  [ ] Cena
Miércoles: [ ] Desayuno  [ ] Comida  [ ] Cena
Jueves:    [ ] Desayuno  [ ] Comida  [ ] Cena
Viernes:   [ ] Desayuno  [ ] Comida  [ ] Cena
Sábado:    [ ] Desayuno  [ ] Comida  [ ] Cena
Domingo:   [ ] Desayuno  [ ] Comida  [ ] Cena

Marca con ✔ las comidas equilibradas y con ★ las comidas sociales/libres disfrutadas.
Objetivo realista: 17 o más ✔ (≥ 80 %) y 3–4 ★ sin culpa ni compensaciones.`}
            usageTip="Úsalo durante un mes si sientes que tiendes al pensamiento 'todo o nada': ver visualmente 18 marcas positivas demuestra que dos comidas sociales no estropean nada."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Nutrición Práctica (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="emerald" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600 shrink-0" /> Preguntas Frecuentes sobre Alimentación Saludable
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes oficiales de nutrición y salud pública</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Harvard T.H. Chan School of Public Health — El Plato para Comer Saludable <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OMS (Organización Mundial de la Salud) — Alimentación sana <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.aesan.gob.es/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">AESAN — Recomendaciones dietéticas y seguridad alimentaria <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Lleva la nutrición al día a día sin cocinar a diario:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/cocina-nutricion-batch" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Cocina y Nutrición Batch
                </Link>
                <Link href="/guias/nutricion-antiinflamatoria" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Nutrición Anti-inflamatoria
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="alimentacion-saludable" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Organiza Tu Semana y Potencia Tu Energía
              </h2>
              <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Aplicar buenos principios nutricionales resulta diez veces más fácil cuando cocinas bases limpias en dos horas el fin de semana y proteges tu descanso nocturno.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/cocina-nutricion-batch" className="no-underline bg-white text-emerald-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2">
                  Cocina y Nutrición Batch <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/optimizacion-sueno" className="no-underline bg-emerald-700 text-white border border-emerald-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-lg flex items-center gap-2">
                  Arquitectura del Sueño <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
