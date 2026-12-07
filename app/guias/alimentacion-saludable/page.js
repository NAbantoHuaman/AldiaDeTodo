import Link from 'next/link';
import Image from 'next/image';
import {
  Apple, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Utensils, Heart, Activity, Scale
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
  { term: "Saciedad", definition: "Señal fisiológica de plenitud sostenida entre comidas modulada por proteína, volumen de fibra, hidratación, masticación y hormonas digestivas.", example: "30 g de proteína + fibra mantienen saciedad 4+ horas" },
  { term: "Índice y Carga Glucémica", definition: "Velocidad e impacto total con que una porción de alimento eleva la glucosa en sangre; bajar la carga combinando fibra, grasa y proteína reduce picos y bajones.", example: "Manzana entera con piel vs zumo colado" },
  { term: "Fibra Soluble e Insoluble", definition: "Carbohidratos vegetales no digeribles en el intestino delgado que regulan tránsito, alimentan la microbiota y moderan la absorción de glucosa y colesterol.", example: "Avena, chía, lentejas, brócoli, manzana" },
  { term: "Microbiota Intestinal", definition: "Comunidad de billones de microorganismos que habitan el colon e influyen en digestión, síntesis de metabolitos, barrera inmune y eje intestino-cerebro.", example: "Favorecida por diversidad de 25–30 plantas/semana" },
  { term: "Prebiótico vs Probiótico", definition: "Prebiótico es el sustrato de fibra que alimenta bacterias beneficiosas; probiótico son microorganismos vivos presentes en alimentos fermentados o cultivos definidos.", example: "Ajo/avena/cebolla vs yogur/kéfir/chucrut" },
  { term: "Crononutrición", definition: "Alineación entre el horario de las comidas y los ritmos circadianos metabólicos, evitando comidas copiosas muy pegadas al horario de sueño.", example: "Cenar 2.5–3 horas antes de acostarse" },
  { term: "Aminoácidos Esenciales", definition: "Nueve aminoácidos que el organismo no fabrica y debe obtener de alimentos proteicos o combinaciones complementarias como legumbres más cereales.", example: "Huevo, pescado, lácteos, soja, arroz + lentejas" },
  { term: "Ácidos Grasos Omega-3 (EPA/DHA/ALA)", definition: "Grasas poliinsaturadas esenciales con papel estructural celular y modulador cardiovascular presentes en pescado azul, nueces, chía y lino.", example: "Sardinas/caballa 2 veces por semana" },
  { term: "Grasas Trans Industriales", definition: "Ácidos grasos formados al hidrogenar parcialmente aceites vegetales; elevan LDL y riesgo cardiovascular y conviene evitarlos por completo.", example: "Leer 'parcialmente hidrogenado' en etiquetas" },
  { term: "Azúcares Libres / Añadidos", definition: "Monosacáridos y disacáridos añadidos durante fabricación o preparación más los presentes en miel, siropes y zumos concentrados.", example: "Jarabe de glucosa-fructosa, dextrosa, maltosa" },
  { term: "Hambre Hedónica vs Homeostática", definition: "La homeostática responde a necesidad energética física gradual; la hedónica aparece de golpe ante estímulos visuales, estrés, aburrimiento o cansancio.", example: "Beber agua y esperar 15 min ayuda a distinguirlas" },
  { term: "Efecto Matriz del Alimento", definition: "Comportamiento distinto de un nutriente dentro de su alimento íntegro natural frente a aislado en polvo o zumo por la interacción con fibra y estructura.", example: "Naranja entera frente a zumo de naranja" },
  { term: "Biodisponibilidad", definition: "Proporción de un nutriente ingerido que el organismo absorbe y utiliza eficazmente (ej. vitamina C mejora la absorción del hierro vegetal).", example: "Lentejas con pimiento rojo o limón" },
  { term: "Ayuno Intermitente (TRE)", definition: "Ventana horaria de alimentación (ej. 12–16 h nocturnas sin ingesta calórica); útil solo si no genera atracones compensatorios ni déficit nutricional.", example: "Cenar 20:30 y desayunar 08:30 (12h)" },
  { term: "Principio 80/20 Nutricional", definition: "Enfoque flexible donde alrededor del 80–85 % de la ingesta proviene de alimentos frescos o mínimamente procesados dejando margen tranquilo para vida social.", example: "Cero culpabilidad en una comida familiar" },
];

const faqs = [
  {
    q: "¿Es obligatorio pesar cada gramo de comida y contar calorías para alimentarse bien?",
    a: "Para la mayoría de personas cuyo objetivo es salud general, energía estable y composición saludable, no hace falta pesar todo de por vida. Usar el modelo visual del Plato Equilibrado (mitad vegetales, cuarto proteína, cuarto carbohidrato integral/tubérculo), priorizar comida real poco procesada y respetar señales de saciedad funciona de manera sostenible."
  },
  {
    q: "¿Cuánta proteína necesito al día si hago ejercicio moderado o quiero conservar músculo?",
    a: "Las guías generales para adultos sedentarios parten de ~0.8 g/kg al día como mínimo para evitar carencias, mientras que la evidencia en personas activas y adultos mayores suele situar un rango óptimo habitual entre 1.2 y 1.6 g/kg de peso saludable al día (salvo patología renal específica donde un médico indique otra pauta)."
  },
  {
    q: "¿Los carbohidratos por la noche engordan más?",
    a: "Los carbohidratos no cambian mágicamente de valor calórico a las 20:00: importa el total diario, la calidad (integrales/legumbres frente a bollería) y la adherencia. Sin embargo, evitar cenas muy pesadas y azucaradas justo antes de dormir sí mejora el descanso nocturno y el control glucémico matinal."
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
    a: "Las bases más nutritivas y baratas del supermercado suelen ser legumbres secas o cocidas en bote, huevos, avena, arroz, patatas, zanahorias, repollo, cebolla, verduras congeladas sin salsas, sardinas/caballa en conserva y fruta de temporada."
  },
  {
    q: "¿Cuándo debo consultar a un dietista-nutricionista o médico en lugar de seguir guías generales?",
    a: "Siempre que existan patologías previas (diabetes, enfermedad renal, hipertensión severa, celiaquía, intestino irritable, anemia persistente), embarazo/lactancia o relación ansiosa o restrictiva con la comida."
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
    dateModified: '2026-12-06',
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
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> Calculadoras + Etiquetas</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Heart className="w-4 h-4 text-emerald-600" /> 6 planes + Glosario</span>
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
            <strong>Introducción:</strong> Dos desayunos de 450 calorías provocan respuestas metabólicas opuestas: uno de bollería industrial dispara glucosa y deja hambre a los 90 minutos; otro con huevos, fruta entera y avena aporta proteína, fibra y micronutrientes manteniendo energía estable toda la mañana.
          </p>
          <CodeBlock
            code={`// Comparativa de densidad nutricional y saciedad (mismas calorias aproximadas ~420 kcal):
const desayunoUltraprocesado = { fibraG: 1.5, proteinaG: 5, azucarAnadidoG: 28, saciedadHoras: 1.5 };
const desayunoRealEquilibrado = { fibraG: 9.0, proteinaG: 24, azucarAnadidoG: 0, saciedadHoras: 4.5 };
console.log("Proteina real:", desayunoRealEquilibrado.proteinaG + "g vs", desayunoUltraprocesado.proteinaG + "g");`}
            language="javascript"
            title="densidad_vs_calorias_vacias.js"
            output="Proteina real: 24g vs 5g"
          />
          <CodeBlock
            code={`// Regla simple de evaluacion de alimentos diarios (Clasificacion NOVA practica):
// Prioriza Grupos 1-3: frescos, congelados sin salsas, conservas simples, aceite virgen, fermentados sin azucar.
// Modera Grupo 4: listas largas con jarabes, grasas refinadas, potenciadores y harinas refinadas.`}
            language="javascript"
            title="priorizar_comida_real.js"
          />
          <MistakeCard
            title="Elegir productos únicamente mirando 'bajo en calorías' ignorando ingredientes y saciedad"
            language="javascript"
            wrongCode={`// Comer 2 barritas "90 kcal" refinadas -> sigues con hambre y picas el triple a media tarde`}
            errorText="Las calorías pobres en fibra y proteína no activan señales de saciedad reales."
            fixedCode={`// Elegir alimentos enteros ricos en fibra, agua y proteina aunque su densidad parezca normal`}
            explanation="Cuando quedas saciado con comida real, tu balance energético semanal se regula casi solo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Observa tus últimos tres desayunos o meriendas: ¿cuántos gramos aproximados de proteína y fibra vegetal incluían?"
            ]}
            solutionCode={`// Mejora simple: añade 1 pieza de fruta entera + 1 fuente clara de proteína (yogur natural, huevo, tofu, queso fresco o legumbre).`}
            language="javascript"
            solutionExplanation="Ese ajuste suele eliminar el bajón de hambre a media mañana desde el primer día."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-01" accentColor="emerald" objective="Priorizas alimentos densos en nutrientes y saciedad frente a conteo vacío." />

          {/* CAP 2 */}
          <h2 id="plato-equilibrado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-emerald-600 shrink-0" /> 2. El plato equilibrado práctico: verduras, proteína, carbohidrato y grasa
          </h2>
          <p>
            <strong>Introducción:</strong> El método del plato (Universidad de Harvard) reemplaza tablas complicadas por una plantilla visual imposible de olvidar: mitad del plato en vegetales variados de colores, un cuarto en proteína de calidad y un cuarto en carbohidratos integrales o legumbres, rematado con grasa saludable.
          </p>
          <CodeBlock
            code={`// Modelo visual del Plato Equilibrado para comida y cena (100% del plato):
const platoHarvard = {
  mitad_50pct: "Verduras y hortalizas variadas (crudas + cocinadas, no patata frita)",
  cuarto_25pct: "Proteina saludable (pescado, huevo, legumbres, ave, tofu/tempeh)",
  cuarto_25pct: "Carbohidrato complejo / tuberculo (arroz integral, quinoa, patata, pasta integral)",
  extraGrasa: "1-2 cucharadas de aceite de oliva virgen extra, aguacate, semillas o frutos secos"
};
console.log(platoHarvard);`}
            language="javascript"
            title="plato_equilibrado_harvard.js"
          />
          <CodeBlock
            code={`// Regla de orden practico al emplatar en casa:
// Sirve PRIMERO la mitad del plato con ensalada o verduras salteadas -> luego añade lo demas.`}
            language="javascript"
            title="orden_al_emplatar.js"
          />
          <MistakeCard
            title="Llenar el 80 % del plato con pasta o arroz blanco dejando apenas dos hojas de lechuga decorativas"
            language="bash"
            wrongCode={`# Plato gigante de arroz con 50g de carne y cero vegetales`}
            errorText="Aporta exceso rápido de almidón con poca fibra, pocos micronutrientes y somnolencia post-comida."
            fixedCode={`# Invertir proporciones: mitad vegetales salteados/ensalada + cuarto cereal/legumbre + cuarto proteina`}
            explanation="Cambiar el orden de servido llena la vista y aporta volumen saciante con menos densidad calórica."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Prepara tu comida y tu cena de hoy siguiendo físicamente la regla visual 50 % vegetales / 25 % proteína / 25 % carbohidrato."
            ]}
            solutionCode={`// Ejemplo: 1/2 pisto/ensalada variada + 1/4 merluza/garbanzos + 1/4 patata asada con aceite de oliva.`}
            language="javascript"
            solutionExplanation="Una semana aplicando el plato visual automatiza las proporciones sin pesar nada."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-02" accentColor="emerald" objective="Armas comidas principales equilibradas mediante proporciones visuales simples." />

          {/* CAP 3 */}
          <h2 id="proteinas-masa-muscular" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Proteínas diarias y preservación de masa muscular a cualquier edad
          </h2>
          <p>
            <strong>Introducción:</strong> La proteína repara tejidos, produce enzimas y hormonas, protege el músculo al envejecer y es el macronutriente más saciante. Muchas personas cubren de sobra en la cena pero llegan casi a cero en el desayuno, perdiendo esa estabilidad a lo largo del día.
          </p>
          <CodeBlock
            code={`// Estimador orientativo de proteina diaria en adultos sanos (sujeto a criterio medico si hay patologia renal):
function rangoProteina(pesoKg, nivelActividad) {
  const factorMin = nivelActividad === "sedentario" ? 0.9 : 1.2;
  const factorMax = nivelActividad === "sedentario" ? 1.1 : 1.6;
  return { gramosMin: Math.round(pesoKg * factorMin), gramosMax: Math.round(pesoKg * factorMax) };
}
console.log("Adulto activo 70 kg:", rangoProteina(70, "activo"));`}
            language="javascript"
            title="estimador_proteina_diaria.js"
            output="Adulto activo 70 kg: { gramosMin: 84, gramosMax: 112 }"
          />
          <CodeBlock
            code={`// Referencia rapida aproximada de ~25g de proteina real en distintos alimentos:
// - 120g pechuga pollo/pavo o 140g pescado azul/blanco
// - 3-4 huevos enteros o 250g yogur griego natural + 30g frutos secos
// - 180g tofu firme / tempeh o 250g lentejas cocidas combinadas con cereal integral`}
            language="javascript"
            title="porciones_25g_proteina.js"
          />
          <MistakeCard
            title="Concentrar el 80 % de la proteína diaria en la cena tras desayunos puramente dulces"
            language="javascript"
            wrongCode={`// Desayuno: cafe + galletas (3g prot) | Comida: ensalada ligera | Cena: doble filete`}
            errorText="Pasas toda la jornada laboral con picos de apetito y peor síntesis muscular repartida."
            fixedCode={`// Repartir ~20-35g de proteina en cada una de las 3 comidas principales`}
            explanation="Distribuir la proteína desde la primera comida mejora saciedad y control de glucosa todo el día."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Calcula tu rango orientativo diario y diseña dos opciones de desayuno con al menos 20 g reales de proteína."
            ]}
            solutionCode={`// Opcion 1: 2 huevos + pan integral + aguacate | Opcion 2: 200g yogur natural alto en proteina + avena + semillas + fruta.`}
            language="javascript"
            solutionExplanation="Tener dos opciones rápidas evita volver a bollería cuando vas con prisa."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-03" accentColor="emerald" objective="Distribuyes proteína de calidad suficiente en cada comida principal." />

          {/* CAP 4 */}
          <h2 id="carbohidratos-fibra" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Carbohidratos complejos, fibra dietética y estabilidad glucémica
          </h2>
          <p>
            <strong>Introducción:</strong> Los carbohidratos no son enemigos; la diferencia abismal está entre harinas refinadas/azúcares libres frente a carbohidratos íntegros ricos en fibra (legumbres, avena, fruta entera, tubérculos, cereales integrales reales). Además, combinarlos con verdura previa suaviza la respuesta glucémica.
          </p>
          <CodeBlock
            code={`// Meta diaria recomendada de fibra dietetica (adultos): 25 a 35 gramos/dia.
const aportesFibra = [
  { alimento: "150g lentejas cocidas", fibraG: 11.5 },
  { alimento: "40g copos de avena + 10g chia", fibraG: 7.4 },
  { alimento: "200g brocoli / verduras variadas", fibraG: 6.0 },
  { alimento: "2 piezas fruta entera con piel", fibraG: 6.5 }
];
const total = aportesFibra.reduce((s, a) => s + a.fibraG, 0);
console.log("Fibra acumulada facil en 1 dia:", total, "g");`}
            language="javascript"
            title="objetivo_fibra_diaria.js"
            output="Fibra acumulada facil en 1 dia: 31.4 g"
          />
          <CodeBlock
            code={`// Truco de orden en comidas copiosas para suavizar picos de glucosa:
// Verdura/fibra primero -> proteina y grasas -> carbohidrato al final (y paseo suave 10 min despues si puedes).`}
            language="javascript"
            title="orden_fibra_glucemia.js"
          />
          <MistakeCard
            title="Comprar pan de molde etiquetado 'integral' hecho en realidad con harina refinada + salvado añadido"
            language="bash"
            wrongCode={`# Ver envase "Pan 100% Natural con fibra" cuyo primer ingrediente es "Harina de trigo"`}
            errorText="Si no dice expresamente 'Harina integral de...' como primer ingrediente principal, sigue siendo harina blanca."
            fixedCode={`# Verificar "Harina integral 100%" en primer lugar de la lista de ingredientes`}
            explanation="La palabra 'multicereales' o el color marrón oscuro por malta no garantizan que sea grano entero real."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Revisa hoy el pan, pasta o cereales de tu despensa leyendo su primer ingrediente real y súbeles el aporte de fibra esta semana añadiendo legumbres."
            ]}
            solutionCode={`// Añade 3 raciones semanales de legumbres (lentejas, garbanzos, alubias): aportan simultáneamente fibra y proteína vegetal.`}
            language="javascript"
            solutionExplanation="Subir la fibra gradualmente (junto con agua suficiente) evita molestias digestivas iniciales."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-04" accentColor="emerald" objective="Distingues granos enteros reales y alcanzas 25–35 g diarios de fibra." />

          {/* CAP 5 */}
          <h2 id="grasas-saludables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Grasas saludables frente a aceites refinados en exceso y grasas trans
          </h2>
          <p>
            <strong>Introducción:</strong> Eliminar todas las grasas fue un mito histórico que llenó los supermercados de productos "0 % grasa" repletos de azúcar añadido. Las grasas insaturadas de calidad (aceite de oliva virgen extra, aguacate, nueces, pescado azul) son esenciales para hormonas, cerebro y absorción de vitaminas liposolubles (A, D, E, K).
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
                  <td className="p-4 text-slate-700">AOVE, aguacate, nueces, pescado azul, lino</td>
                  <td className="p-4 text-emerald-700 font-semibold">Base principal diaria</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Saturadas en matriz natural</td>
                  <td className="p-4 text-slate-700">Lácteos enteros, carnes, huevo, coco</td>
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

          <CodeBlock
            code={`// Por que las vitaminas A, D, E y K necesitan grasa saludable en la misma comida:
// Una ensalada de espinacas y zanahoria con 1 cucharada de AOVE o medio aguacate multiplica la absorcion de carotenoides.`}
            language="javascript"
            title="absorcion_liposolubles.js"
          />
          <MistakeCard
            title="Reutilizar aceite de fritura varias veces a alta temperatura o usar aceites refinados en bollería diaria"
            language="bash"
            wrongCode={`# Freir repetidamente en el mismo aceite oscuro hasta que humea`}
            errorText="Al sobrepasar el punto de humo repetidamente se generan compuestos oxidativos indeseables."
            fixedCode={`# Cocinar con AOVE a fuego medio, horno o vapor y añadir un chorrito en crudo al servir`}
            explanation="El aceite de oliva virgen extra resiste muy bien el calor moderado gracias a sus polifenoles."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Revisa tus grasas principales de cocina y reemplaza cualquier margarina hidrogenada o snack frito por AOVE, frutos secos naturales o aguacate."
            ]}
            solutionCode={`// Guarda siempre un tarro de nueces/almendras crudas o tostadas sin sal como merienda rápida.`}
            language="javascript"
            solutionExplanation="Los frutos secos naturales aportan grasa saludable, fibra y saciedad en 20 segundos."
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
            <strong>Introducción:</strong> Tu colon alberga un ecosistema microbiano que produce ácidos grasos de cadena corta beneficiosos (como el butirato) cuando comes plantas variadas. Más que suplementos probióticos genéricos caros, la evidencia respalda diversidad vegetal (meta orientativa: 25–30 tipos de plantas a la semana contando especias y semillas) más fermentados simples.
          </p>
          <CodeBlock
            code={`// Contador semanal de diversidad vegetal (cada alimento distinto suma +1):
const plantasEstaSemana = [
  "brocoli", "espinaca", "tomate", "cebolla", "ajo", "zanahoria",
  "lentejas", "garbanzos", "avena", "arroz integral", "manzana", "platano",
  "arandanos", "nueces", "almendras", "semillas chia", "aceite oliva", "oregano", "curcuma"
];
console.log("Plantas distintas acumuladas:", plantasEstaSemana.length, "/ 30 meta semanal");`}
            language="javascript"
            title="diversidad_30_plantas.js"
            output="Plantas distintas acumuladas: 19 / 30 meta semanal"
          />
          <CodeBlock
            code={`// Fermentados cotidianos con cultivos vivos (evitar versiones pasteurizadas tras fermentar):
// Yogur natural sin azucar, kefir, chucrut sin pasteurizar (zona refrigerada), kimchi, miso sin hervir.`}
            language="javascript"
            title="fermentados_vivos.js"
          />
          <MistakeCard
            title="Comprar cápsulas probióticas aleatorias sin cambiar una dieta baja en fibra vegetal"
            language="bash"
            wrongCode={`# Gastar $45/mes en probioticos mientras comes cero verduras ni legumbres`}
            errorText="Sin fibra prebiótica en la dieta diaria, las bacterias beneficiosas no tienen alimento para prosperar."
            fixedCode={`# Priorizar variedad vegetal, legumbres, frutos secos, almidon resistente (patata/arroz enfriado) y yogur/kefir`}
            explanation="Alimentar bien tu microbiota propia con comida real es más eficaz y barato."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Cuenta durante los próximos siete días cuántas plantas distintas (verduras, frutas, legumbres, frutos secos, semillas, especias) comes en total."
            ]}
            solutionCode={`// Un simple mix de semillas (lino, chía, calabaza) y especias en ensaladas y guisos suma +6 plantas fácilmente.`}
            language="javascript"
            solutionExplanation="Pensar en añadir variedad es mucho más positivo que obsesionarse con prohibiciones."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-06" accentColor="emerald" objective="Nutres la microbiota con diversidad vegetal semanal y fermentados naturales." />

          {/* CAP 7 */}
          <h2 id="lectura-etiquetas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Lectura real de etiquetas: orden de ingredientes, azúcares ocultos y reclamos
          </h2>
          <p>
            <strong>Introducción:</strong> La cara frontal de un envase es publicidad; la verdad nutricional está detrás en letras pequeñas. Los ingredientes se listan en orden descendente de peso: si azúcar, jarabe o aceite refinado aparecen entre los tres primeros, ya sabes qué estás comprando realmente.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Zona de etiqueta</th>
                  <th className="p-4 font-bold">Qué revisar en 5 segundos</th>
                  <th className="p-4 font-bold">Señal de alerta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Lista de ingredientes</td>
                  <td className="p-4 text-slate-700">Orden de los 3 primeros y longitud total</td>
                  <td className="p-4 text-rose-700 font-semibold">Más de 5–8 aditivos/refinados o azúcar al inicio</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Por cada 100 g (no por 'porción')</td>
                  <td className="p-4 text-slate-700">Comparar productos en misma unidad de 100 g</td>
                  <td className="p-4 text-amber-700 font-semibold">Azúcares &gt; 10–15 g/100 g (sin ser fruta entera)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Nombres ocultos de azúcar</td>
                  <td className="p-4 text-slate-700">Dextrosa, jarabe maíz, maltodextrina, panela</td>
                  <td className="p-4 text-slate-700">Fraccionar un mismo azúcar bajo 3 nombres distintos</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Regla practica de los 5 segundos en supermercado:
function evaluarEnvase({ numIngredientes, primerIngredienteEsAzucarORefinado, azucarPor100g }) {
  if (primerIngredienteEsAzucarORefinado || numIngredientes > 12 || azucarPor100g > 15) {
    return "Consumo ocasional / buscar alternativa simple";
  }
  return "Apto para consumo habitual";
}
console.log(evaluarEnvase({ numIngredientes: 2, primerIngredienteEsAzucarORefinado: false, azucarPor100g: 4 }));`}
            language="javascript"
            title="escaner_etiquetas_5s.js"
            output="Apto para consumo habitual"
          />
          <MistakeCard
            title="Fiarse de la columna 'Por Ración / Porción' diseñada con tamaños irrealmente pequeños"
            language="bash"
            wrongCode={`# Ver "Solo 2g de azucar!" mirando una racion ridicula de 12 gramos (2 galletas) cuando el paquete trae 200g`}
            errorText="Subestimas fácilmente x4 o x5 la cantidad real de azúcar o grasa que consumes."
            fixedCode={`# Comparar SIEMPRE usando la columna estándar de "Por cada 100 g"`}
            explanation="La base de 100 g vuelve equivalentes todos los envases y muestra porcentajes directos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Toma tres productos envasados de tu cocina (salsa de tomate, cereales, yogur de sabores) y lee sus primeros tres ingredientes y azúcar por 100 g."
            ]}
            solutionCode={`// Compara por ejemplo un yogur natural (2 ingredientes: leche y fermentos) vs uno de sabores con almidones y azúcar añadido.`}
            language="javascript"
            solutionExplanation="Descubrir ingredientes ocultos en salsa de tomate o panes transforma tu cesta de compra."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-07" accentColor="emerald" objective="Descodificas etiquetas por cada 100 g ignorando marketing frontal." />

          {/* CAP 8 */}
          <h2 id="hidratacion-electrolitos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Hidratación, electrolitos y calorías líquidas silenciosas
          </h2>
          <p>
            <strong>Introducción:</strong> El cerebro procesa mucho peor las calorías bebidas que las masticadas: un refresco, café azucarado con siropes o zumo comercial aporta 200–350 kcal rápidas casi sin saciedad. Priorizar agua, infusiones y café/té sin azúcar libera salud metabólica sin pasar hambre.
          </p>
          <CodeBlock
            code={`// Impacto anual de sustituir 1 bebida azucarada diaria (~160 kcal) por agua / te sin azucar:
const kcalAhorradasAno = 160 * 365;
console.log("Calorias liquidas evitadas en 1 año:", kcalAhorradasAno, "kcal (y ~14 kg menos de azucar libre)");`}
            language="javascript"
            title="calorias_liquidas_anuales.js"
            output="Calorias liquidas evitadas en 1 año: 58400 kcal (y ~14 kg menos de azucar libre)"
          />
          <CodeBlock
            code={`// Indicador sencillo y gratuito de hidratacion adecuada diaria:
// Color de orina amarillo pajizo claro durante el dia (ni marron oscuro ni transparente constante cada 20 min).`}
            language="javascript"
            title="indicador_hidratacion.js"
          />
          <MistakeCard
            title="Beber bebidas deportivas isotónicas cargadas de azúcar en días sedentarios de oficina"
            language="bash"
            wrongCode={`# Tomar bebida isotonica comercial sentado frente al ordenador creyendo que "hidrata mejor"`}
            errorText="Solo tienen sentido en ejercicio intenso prolongado con sudoración alta (>75–90 min)."
            fixedCode={`# Agua simple, agua con gas y limon o te sin edulcorar como bebida base diaria`}
            explanation="El agua simple cubre el 99 % de necesidades cotidianas sin añadir azúcar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Coloca un vaso o botella reutilizable de agua en tu escritorio desde primera hora y sustituye una bebida calórica semanal por agua con limón o infusión."
            ]}
            solutionCode={`// Beber un vaso grande al despertar compensa las 7–8 horas nocturnas sin hidratación.`}
            language="javascript"
            solutionExplanation="Tener agua visible a mano resuelve la deshidratación leve que a menudo se confunde con hambre."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-08" accentColor="emerald" objective="Eliminas calorías líquidas silenciosas manteniendo hidratación constante." />

          {/* CAP 9 */}
          <h2 id="crononutricion-sueno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Crononutrición: regularidad horaria, cenas ligeras y sueño reparador
          </h2>
          <p>
            <strong>Introducción:</strong> Nuestras enzimas digestivas y sensibilidad a la insulina funcionan mejor durante las horas diurnas de luz activa. Dormir menos de 6 horas altera al día siguiente las hormonas del apetito (sube grelina, baja leptina) disparando antojos dulces sin que falte energía real.
          </p>
          <CodeBlock
            code={`// Ventana cotidiana practica de respeto circadiano:
const rutinaHoraria = {
  primeraComida: "Dentro de las primeras 1-3h tras despertar (con luz natural)",
  cafeinaLimite: "Minimo 8-9 horas antes de dormir",
  ultimaComida: "2.5 a 3 horas antes de acostarte para evitar reflujo y fragmentacion del sueno"
};
console.log(rutinaHoraria);`}
            language="javascript"
            title="crononutricion_basica.js"
          />
          <CodeBlock
            code={`// Relacion directa sueno <-> apetito:
// Cuando duermes 5 horas, tu corteza prefrontal frena peor impulsos ante bolleria y snacks salados al dia siguiente.`}
            language="javascript"
            title="sueno_y_antojos.js"
          />
          <MistakeCard
            title="Cenar copiosamente a las 23:00 y acostarse en veinte minutos"
            language="bash"
            wrongCode={`# Saltarse comida por estres y devorar cena enorme justo antes de dormir`}
            errorText="Eleva temperatura corporal nocturna, empeora la arquitectura del sueño profundo y favorece ardor estomacal."
            fixedCode={`# Adelantar cena ligera 2.5-3h antes de dormir manteniendo almuerzo completo al mediodia`}
            explanation="Comer mejor al mediodía reduce automáticamente el atracón nocturno por fatiga."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Prueba durante cinco días cenar al menos dos horas y media antes de acostarte y observa cómo cambia tu calidad de sueño y hambre matinal."
            ]}
            solutionCode={`// Ejemplo cena ligera saciante: crema de verduras + tortilla/pescado al horno + fruta pequeña.`}
            language="javascript"
            solutionExplanation="Dormir ligero se nota al instante en energía al despertar."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-09" accentColor="emerald" objective="Alineas horarios de comida y descanso para regular apetito hormonal." />

          {/* CAP 10 */}
          <h2 id="micronutrientes-clave" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Micronutrientes frecuentes bajo lupa: vitamina D, B12, hierro y omega-3
          </h2>
          <p>
            <strong>Introducción:</strong> Incluso comiendo abundante energía es posible presentar insuficiencias discretas según latitud solar, etapa vital o patrón alimentario. Medir en analítica médica antes de tomar suplementos por intuición es la forma segura e inteligente de actuar.
          </p>
          <CodeBlock
            code={`// Cuatro micronutrientes habituales a vigilar con criterio analitico:
const nutrientes = [
  { nombre: "Vitamina D", fuente: "Sol seguro sin quemarse, pescado azul, huevos", nota: "Frecuente deficit en inviernos de oficina" },
  { nombre: "Vitamina B12", fuente: "Origen animal; suplemento OBLIGATORIO en dieta vegana/vegetariana estricta", nota: "Medir B12 + homocisteina" },
  { nombre: "Hierro", fuente: "Carnes, moluscos, legumbres + vitamina C (limon/pimiento)", nota: "No suplementar nunca sin analitica medica (exceso es toxico)" },
  { nombre: "Omega-3 + Yodo", fuente: "Pescado azul pequeno + sal yodada moderada / nueces", nota: "Clave cardiovascular y tiroidea" }
];
console.table(nutrientes);`}
            language="javascript"
            title="micronutrientes_frecuentes.js"
          />
          <CodeBlock
            code={`// Sinergias y frenos simples de absorcion:
// - Hierro vegetal (lentejas/espinaca) + Vitamina C (naranja/pimiento) -> multiplica absorcion.
// - Cafe o te negro justo encima de comida rica en hierro reduce ligeramente su absorcion -> separa 45-60 min si tienes anemia.`}
            language="javascript"
            title="sinergia_hierro_vitc.js"
          />
          <MistakeCard
            title="Suplementarse con hierro o megadosis vitamínicas 'por si acaso' sin diagnóstico de analítica"
            language="bash"
            wrongCode={`# Tomar pastillas de hierro o dosis altas de vitaminas liposolubles (A, D, E) sin analisis previo`}
            errorText="El exceso innecesario de hierro o ciertas vitaminas se acumula y puede causar toxicidad orgánica."
            fixedCode={`# Analitica anual de rutina con tu medico y suplementar unicamente carencias reales confirmadas (salvo B12 obligatoria en dieta vegana)`}
            explanation="Suplementar a ciegas rara vez ayuda; ajustar dieta y medir en sangre acierta siempre."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Revisa tu última analítica de sangre general (o agenda chequeo preventivo) para comprobar niveles de vitamina D, ferritina/hierro y B12."
            ]}
            solutionCode={`// Combina platos de legumbres con pimiento rojo crudo, tomate o fruta cítrica de postre para optimizar absorción.`}
            language="javascript"
            solutionExplanation="Pequeños pares alimentarios mejoran la nutrición sin pastillas extra."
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
            <strong>Introducción:</strong> Comer frente a una pantalla en diez minutos anula las señales cerebrales de saciedad que tardan unos 15–20 minutos en llegar desde el estómago. Distinguir hambre física real (crece despacio, acepta comida sencilla) de hambre emocional (urgente, específica de dulce/crunch por estrés) cambia tu relación con la comida.
          </p>
          <CodeBlock
            code={`// Escala practica de hambre 1 a 10 (objetivo ideal: empezar a comer en 3-4, parar comodo en 7):
const escalaSaciedad = {
  1_2: "Hambre extrema (llegas con prisa y comes rapido en exceso)",
  3_4: "Hambre fisiologica comoda (momento ideal para sentarte a comer)",
  7:   "Satisfecho ligero sin pesadez (momento ideal para parar)",
  9_10:"Empachado molesto tras comer demasiado rapido"
};
console.log(escalaSaciedad);`}
            language="javascript"
            title="escala_hambre_saciedad.js"
          />
          <CodeBlock
            code={`// Prueba simple de la manzana ante antojo nocturno repentino:
// "¿Me comeria ahora mismo una manzana o un plato normal de comida?" -> Si solo quieres galletas ya, suele ser cansancio o estres.`}
            language="javascript"
            title="test_hambre_emocional.js"
          />
          <MistakeCard
            title="Usar exclusivamente comida ultraprocesada como única válvula diaria para aliviar estrés laboral"
            language="bash"
            wrongCode={`# Llegar agotado a casa y comer directo de la bolsa mientras ves el movil`}
            errorText="Refuerzas un hábito automático que suma calorías sin resolver el estrés original."
            fixedCode={`# Servir siempre en plato pequeno sentado sin pantallas + crear pausas alternativas (ducha, paseo 10 min, musica)`}
            explanation="Poner pausa de 10 minutos y sentarse a comer consciente reduce porciones excesivas sin esfuerzo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Come hoy al menos una comida completa sin móvil, ordenador ni televisión, masticando despacio y parando al sentirte cómodo al 7/10."
            ]}
            solutionCode={`// Dejar los cubiertos sobre la mesa entre bocados ralentiza naturalmente el ritmo a 18–20 minutos.`}
            language="javascript"
            solutionExplanation="Notar sabores y saciedad real devuelve el placer de comer sin exceso."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-11" accentColor="emerald" objective="Distingues hambre física de estrés emocional respetando señales de saciedad." />

          {/* CAP 12 */}
          <h2 id="comer-fuera-social" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Comer fuera de casa y eventos sociales sin caer en 'todo o nada'
          </h2>
          <p>
            <strong>Introducción:</strong> La trampa mental más común es pensar "ya rompí la dieta el sábado al comer pizza, da igual, hasta el lunes como fatal". Una semana tiene 21 comidas principales: una o dos comidas sociales disfrutadas con calma representan menos del 10 % y no estropean ningún hábito sano.
          </p>
          <CodeBlock
            code={`// Matematicas reales del patron flexible (21 comidas principales/semana):
const comidasSemanales = 21;
const comidasEquilibradas = 18; // 85.7% comida nutritiva habitual
const comidasSocialesLibres = 3; // 14.3% disfrute social sin culpa
console.log("Porcentaje de habitos saludables:", ((comidasEquilibradas / comidasSemanales) * 100).toFixed(1) + "%");`}
            language="javascript"
            title="regla_21_comidas_semana.js"
            output="Porcentaje de habitos saludables: 85.7%"
          />
          <CodeBlock
            code={`// Estrategia facil en restaurantes diarios (menu del dia):
// Pedir ensalada/verdura de primero + plato a la plancha/guiso de segundo + fruta o cafe (y compartir postres especiales si apetece).`}
            language="javascript"
            title="estrategia_restaurante.js"
          />
          <MistakeCard
            title="Saltarse el desayuno y la comida entera antes de una cena social para 'compensar'"
            language="bash"
            wrongCode={`# Llegar con 10 horas sin comer al restaurante -> devorar pan, fritos y doble plato por ansiedad`}
            errorText="La restricción extrema previa dispara la pérdida de control en la mesa."
            fixedCode={`# Comer ligero y equilibrado durante el dia para llegar a la cena disfrutando con control natural`}
            explanation="Nunca uses la comida del día siguiente como castigo ni ayunes por culpa."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si tienes una cena o evento este fin de semana, decide con serenidad disfrutarlo sin castigarte antes ni después, retomando tu desayuno equilibrado habitual al día siguiente."
            ]}
            solutionCode={`// La regla de oro tras un exceso puntual es simplemente volver a tu siguiente comida normal habitual.`}
            language="javascript"
            solutionExplanation="Eliminar la mentalidad de todo o nada es el secreto de la adherencia de por vida."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-12" accentColor="emerald" objective="Integras comidas sociales y restaurantes dentro de un patrón flexible." />

          {/* CAP 13 */}
          <h2 id="mitos-evidencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Mitos populares bajo evidencia: ayuno intermitente, detox y suplementos
          </h2>
          <p>
            <strong>Introducción:</strong> Cada temporada aparece un alimento milagroso o un villano absoluto. Analizar los mitos más repetidos según ensayos clínicos muestra que casi todos los métodos que funcionan lo hacen por las mismas razones básicas: menos ultraprocesados, más saciedad, proteína adecuada y adherencia.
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
                  <td className="p-4 text-slate-700">Superior mágicamente a todo lo demás</td>
                  <td className="p-4 text-slate-700">Equivalente a orden calórico estándar; útil solo si encaja contigo</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Batidos 'Detox'</td>
                  <td className="p-4 text-slate-700">Limpian toxinas del cuerpo en 3 días</td>
                  <td className="p-4 text-rose-700 font-semibold">Sin base clínica; hígado y riñones ya depuran mejor</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Comer 5 veces al día</td>
                  <td className="p-4 text-slate-700">'Acelera el metabolismo' obligatorio</td>
                  <td className="p-4 text-slate-700">Come 3, 4 o 5 veces según saciedad y horarios personales</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Filtro critico ante cualquier titular milagroso de nutricion:
// 1. ¿El estudio fue en humanos reales durante meses o solo en ratones / tubos de ensayo?
// 2. ¿Quien lo vende promete resultados extremos eliminando grupos enteros sin causa medica?`}
            language="javascript"
            title="filtro_evidencia_nutricion.js"
          />
          <MistakeCard
            title="Comprar suplementos quemagrasas caros esperando compensar sueño pobre y dieta desordenada"
            language="bash"
            wrongCode={`# Gastar $60/mes en pastillas termogenicas con cafeina alta mientras duermes 5 horas`}
            errorText="Efecto mínimo o nulo en composición a largo plazo mientras agravas estrés e insomnio."
            fixedCode={`# Invertir ese dinero en fruta fresca, pescado azul, aceite virgen y descanso nocturno`}
            explanation="Los suplementos (cuando aplican) representan el último 2–3 % sobre unos hábitos base bien construidos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Identifica un mito alimentario que hayas creído años (ej. 'la fruta por la noche engorda' o 'obligatorio comer cada 3h') y compruébalo con los datos de este capítulo."
            ]}
            solutionCode={`// La fruta entera aporta fibra, agua y polifenoles a cualquier hora; comer 3 veces completas es igual de sano que 5.`}
            language="javascript"
            solutionExplanation="Soltar mitos innecesarios devuelve calma y sentido común a la mesa."
          />
          <ChapterCompleteButton guideSlug="alimentacion-saludable" chapterId="ali-13" accentColor="emerald" objective="Evalúas modas nutricionales con criterio científico evitando gastos inútiles." />

          {/* CAP 14 */}
          <h2 id="compra-presupuesto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Compra inteligente, seguridad alimentaria básica y presupuesto saludable
          </h2>
          <p>
            <strong>Introducción:</strong> La batalla alimentaria se gana o se pierde en el pasillo del supermercado: lo que no entra en tu carro no tienes que resistirlo el miércoles a las 22:00. Comprar con lista cerrada tras haber comido, aprovechando congelados limpios y legumbres, protege tanto tu salud como tu bolsillo.
          </p>
          <CodeBlock
            code={`// Tres reglas del supermercado que ahorran dinero y calorias vacias:
// 1. Nunca vayas a comprar con hambre ni sin lista.
// 2. Compra el 80% en el perimetro fresco (fruta, verdura, pescaderia, huevos) + pasillo seco simple (legumbres, avena).
// 3. Verduras y frutos rojos congelados sin aditivos conservan excelente valor nutricional sin desperdicio.`}
            language="javascript"
            title="reglas_compra_inteligente.js"
          />
          <MistakeCard
            title="Llenar la despensa de snacks ultraprocesados 'para las visitas' pensando que tú no los abrirás"
            language="bash"
            wrongCode={`# Guardar 4 paquetes de galletas y patatas en la primera balda de la cocina`}
            errorText="En una noche de cansancio la fricción cero hace que termines comiéndolos tú."
            fixedCode={`# Si quieres algo puntual, comprar porcion individual justa ese dia y dejar casa llena de opciones listas sanas`}
            explanation="Diseñar un entorno amigable en casa funciona diez veces mejor que pelear contra la tentación."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Prepara una plantilla reutilizable de lista de compra base con verduras, frutas, proteínas, granos y grasas para no improvisar cada semana."
            ]}
            solutionCode={`// Guarda una checklist fija en notas del móvil agrupada por secciones del supermercado.`}
            language="javascript"
            solutionExplanation="Hacer la compra en 25 minutos con lista fija ahorra dinero y elimina compras impulsivas."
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
            <strong>Introducción:</strong> El mejor plan nutricional no es el más estricto en papel, sino aquel que puedes seguir tranquilo un martes lluvioso lleno de trabajo. Tener cinco cenas rápidas de 10 minutos preparadas de memoria y bases listas en nevera asegura el hábito en semanas difíciles.
          </p>
          <CodeBlock
            code={`// Cuatro pilares sostenibles sin obsesion (resumen 80/20):
const pilares = {
  platoBase: "50% vegetales + 25% proteina + 25% grano/tuberculo + grasa virgen",
  bebidaBase: "Agua / te / cafe sin azucares libres diarios",
  entornoCasa: "Fruta lavada visible + bases listas en nevera + cero despensa tentadora",
  flexibilidadSocial: "15-20% margen libre tranquilo sin culpa ni compensaciones extremas"
};
console.log(pilares);`}
            language="javascript"
            title="sistema_80_20_sostenible.js"
          />
          <MistakeCard
            title="Intentar cambiar quince hábitos alimentarios a la vez el lunes 1 de enero"
            language="bash"
            wrongCode={`# Cambiar desayuno, cena, eliminar azucar, cocinar todo, pesar gramos y correr 10k el mismo dia`}
            errorText="La sobrecarga mental agota en diez días y provoca abandono completo."
            fixedCode={`# Aplicar 1 cambio facil cada 2 semanas hasta volverlo automatico (ej. primero desayuno proteico + fruta)`}
            explanation="Construir hábitos por bloques pequeños progresivos es lo único que perdura años."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige un único cambio concreto que aplicarás durante los próximos 14 días (por ejemplo: mitad del plato en vegetales en comida y cena)."
            ]}
            solutionCode={`// Cuando ese paso sea automático tras 2 semanas, añade el siguiente (agua en lugar de refrescos o cena más temprana).`}
            language="javascript"
            solutionExplanation="Progresar de uno en uno garantiza cambios reales acumulativos."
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
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Planes y Calculadoras de Nutrición Práctica
          </h2>
          <p className="text-slate-600 mb-8">
            Herramientas y plantillas prácticas en JavaScript y JSON para estimar proteína, diversidad vegetal, lectura de etiquetas y menú semanal modular.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora orientativa de proteína diaria por objetivo</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function metaProteina(pesoKg, activo = true) {
  const min = Math.round(pesoKg * (activo ? 1.2 : 0.85));
  const max = Math.round(pesoKg * (activo ? 1.6 : 1.1));
  return { rangoDiarioG: \`\${min}–\${max} g\`, porComidaDe3: \`\${Math.round(min / 3)}–\${Math.round(max / 3)} g\` };
}
console.log(metaProteina(68, true));`}
              language="javascript"
              title="proyecto_1_meta_proteina.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de cesta semanal económica equilibrada</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "vegetales": ["brocoli", "zanahoria", "tomate", "cebolla", "espinacas congeladas"],
  "proteinas": ["huevos", "lentejas", "garbanzos", "sardinas", "pollo/tofu"],
  "carbohidratos": ["avena", "patatas", "arroz integral", "pan integral 100%"],
  "grasasYExtras": ["aceite oliva virgen extra", "nueces", "fruta temporada", "yogur natural"]
}`}
              language="json"
              title="proyecto_2_cesta_economica.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Validador automático de etiquetas nutricionales (100 g)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function auditarProducto(azucar100g, fibra100g, numIngredientes) {
  const alertaAzucar = azucar100g > 12;
  const buenaFibra = fibra100g >= 5;
  return { alertaAzucar, buenaFibra, etiquetaCorta: numIngredientes <= 6 };
}
console.log(auditarProducto(4, 9, 3));`}
              language="javascript"
              title="proyecto_3_validador_etiquetas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Rastreador semanal de diversidad vegetal (meta 30 plantas)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const registradas = new Set(["avena", "platano", "nueces", "brocoli", "lentejas", "pimiento", "ajo"]);
console.log("Plantas unicas esta semana:", registradas.size, "| Faltan para 30:", Math.max(0, 30 - registradas.size));`}
              language="javascript"
              title="proyecto_4_tracker_plantas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Banco de 5 cenas saludables en menos de 12 minutos</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "cena1": "Tortilla francesa con espinacas + tomate aliñado + pan integral",
  "cena2": "Ensalada rapida de garbanzos cocidos, pimiento, cebolla, atun y AOVE",
  "cena3": "Crema verduras lista + huevos cocidos + semillas calabaza",
  "cena4": "Salteado de verduras congeladas con tofu/pollo y salsa soja baja en sal",
  "cena5": "Yogur natural + fruta picada + nueces + canela (dias sin apetito fuerte)"
}`}
              language="json"
              title="proyecto_5_cenas_12_min.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Evaluador semanal del equilibrio 80/20</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function balanceSemanal(comidasEquilibradas, totalComidas = 21) {
  const pct = Math.round((comidasEquilibradas / totalComidas) * 100);
  return { porcentajeEquilibrado: pct + "%", cumplePatron80_20: pct >= 80 };
}
console.log(balanceSemanal(17));`}
              language="javascript"
              title="proyecto_6_balance_80_20.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Nutrición Práctica (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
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
