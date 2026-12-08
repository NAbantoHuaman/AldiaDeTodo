import Link from 'next/link';
import Image from 'next/image';
import {
  Utensils, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Heart, Flame, Activity, Leaf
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
  title: "Nutrición Anti-inflamatoria desde Cero: Patrones, Alimentos y Evidencia (2026)",
  description: "Guía práctica de nutrición antiinflamatoria en 15 capítulos: inflamación crónica de bajo grado vs aguda, patrón mediterráneo, polifenoles, relación omega-3/omega-6, fibra prebiótica, especias, ultraprocesados, glucemia y 6 herramientas prácticas.",
  openGraph: {
    title: "Nutrición Anti-inflamatoria desde Cero: Patrones, Alimentos y Evidencia (2026)",
    description: "Reduce carga inflamatoria con patrones reales basados en evidencia clínica, sin listas prohibidas absurdas ni suplementos milagro.",
    url: "https://aldiadetodo.com/guias/nutricion-antiinflamatoria",
    type: "article",
    images: [{ url: '/images/guias/nutricion2.png' }]
  },
  alternates: { canonical: '/guias/nutricion-antiinflamatoria' },
};

const chapters = [
  { id: "01", label: "Inflamación aguda frente a inflamación crónica de bajo grado", href: "#aguda-vs-cronica" },
  { id: "02", label: "El patrón completo importa más que un solo 'superalimento'", href: "#patron-vs-superalimento" },
  { id: "03", label: "Modelo mediterráneo e índices dietéticos inflamatorios reales", href: "#patron-mediterraneo" },
  { id: "04", label: "Verduras crucíferas, colores intensos y polifenoles cotidianos", href: "#polifenoles-colores" },
  { id: "05", label: "Grasas de calidad: aceite de oliva virgen extra y equilibrio omega-3", href: "#grasas-aove-omega3" },
  { id: "06", label: "Fibra fermentable, butirato y barrera intestinal sana", href: "#fibra-butirato" },
  { id: "07", label: "Especias y hierbas culinarias con respaldo real: cúrcuma, jengibre y ajo", href: "#especias-respaldo" },
  { id: "08", label: "Ultraprocesados, azúcares libres y aceites termo-oxidados", href: "#ultraprocesados-riesgo" },
  { id: "09", label: "Picos glucémicos frecuentes e impacto sobre estrés oxidativo", href: "#picos-glucemicos" },
  { id: "10", label: "Proteínas antiinflamatorias: pescado azul, legumbres y frutos secos", href: "#proteinas-antiinflamatorias" },
  { id: "11", label: "Lácteos, gluten y solanáceas: evidencia real frente a mitos de exclusión", href: "#mitos-exclusiones" },
  { id: "12", label: "Técnicas culinarias que reducen compuestos proinflamatorios (AGEs)", href: "#tecnicas-culinarias" },
  { id: "13", label: "Bebidas habituales: té verde, café filtrado, agua e impacto del alcohol", href: "#bebidas-evidencia" },
  { id: "14", label: "Sueño, ejercicio y estrés: por qué la comida sola no basta", href: "#estilo-vida-integral" },
  { id: "15", label: "Menú semanal antiinflamatorio realista y económico", href: "#menu-semanal-economico" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Ciencia y Pilares del Patrón",
    subtitle: "Tipos de inflamación, patrón mediterráneo, polifenoles y grasas vírgenes",
    chapters: [
      { id: "nai-01", num: "01", label: "Aguda vs crónica", href: "#aguda-vs-cronica" },
      { id: "nai-02", num: "02", label: "Patrón completo", href: "#patron-vs-superalimento" },
      { id: "nai-03", num: "03", label: "Patrón mediterráneo", href: "#patron-mediterraneo" },
      { id: "nai-04", num: "04", label: "Polifenoles y color", href: "#polifenoles-colores" },
      { id: "nai-05", num: "05", label: "AOVE y omega-3", href: "#grasas-aove-omega3" },
    ],
  },
  {
    levelNumber: 2,
    title: "Intestino, Especias y Carga Glucémica",
    subtitle: "Butirato, especias culinarias, ultraprocesados, glucemia y proteínas",
    chapters: [
      { id: "nai-06", num: "06", label: "Fibra y butirato", href: "#fibra-butirato" },
      { id: "nai-07", num: "07", label: "Especias reales", href: "#especias-respaldo" },
      { id: "nai-08", num: "08", label: "Ultraprocesados", href: "#ultraprocesados-riesgo" },
      { id: "nai-09", num: "09", label: "Control glucémico", href: "#picos-glucemicos" },
      { id: "nai-10", num: "10", label: "Fuentes proteicas", href: "#proteinas-antiinflamatorias" },
    ],
  },
  {
    levelNumber: 3,
    title: "Mitos, Cocción y Contexto Global",
    subtitle: "Exclusiones sin motivo, cocina sin chamuscar, bebidas y descanso",
    chapters: [
      { id: "nai-11", num: "11", label: "Mitos de exclusión", href: "#mitos-exclusiones" },
      { id: "nai-12", num: "12", label: "Técnicas culinarias", href: "#tecnicas-culinarias" },
      { id: "nai-13", num: "13", label: "Café, té y alcohol", href: "#bebidas-evidencia" },
      { id: "nai-14", num: "14", label: "Sueño y movimiento", href: "#estilo-vida-integral" },
    ],
  },
  {
    levelNumber: 4,
    title: "Implementación Económica Diaria",
    subtitle: "Cómo llevar este patrón al supermercado sin gastar de más",
    chapters: [
      { id: "nai-15", num: "15", label: "Menú económico", href: "#menu-semanal-economico" },
    ],
  },
];

const glossaryTerms = [
  { term: "Inflamación Aguda", definition: "Respuesta defensiva corta, localizada y necesaria del sistema inmune ante una infección o golpe.", example: "Enrojecimiento tras una herida leve" },
  { term: "Inflamación Crónica de Bajo Grado", definition: "Activación inmune persistente y silenciosa asociada a sedentarismo, mal descanso y dietas pobres en fibra.", example: "Aumento sostenido de PCR ultrasensible" },
  { term: "Polifenoles", definition: "Compuestos vegetales antioxidantes y moduladores celulares presentes en frutas, verduras, AOVE, té y cacao puro.", example: "Hidroxitirosol del aceite de oliva virgen extra" },
  { term: "Oleocantal", definition: "Polifenol característico del AOVE fresco que produce un ligero picor en garganta y modula vías inflamatorias.", example: "Aceite virgen extra de cosecha temprana" },
  { term: "Ácidos Grasos Omega-3", definition: "Grasas poliinsaturadas esenciales (ALA, EPA, DHA) precursoras de mediadores que resuelven la inflamación.", example: "Sardinas, caballa, salmón, nueces, lino" },
  { term: "Butirato", definition: "Ácido graso de cadena corta producido por bacterias colónicas al fermentar fibra, clave para nutrir la pared intestinal.", example: "Generado tras comer legumbres y avena" },
  { term: "AGEs (Productos de Glicación)", definition: "Compuestos formados al someter carnes o azúcares a calor seco extremo, tostado negro o fritura repetida.", example: "Costra quemada en barbacoa o fritura oscura" },
  { term: "Índice Glucémico", definition: "Velocidad con la que un alimento rico en carbohidratos eleva la glucosa sanguínea tras ingerirlo.", example: "Pan blanco alto vs lentejas bajo" },
  { term: "Curcumina", definition: "Principal compuesto bioactivo de la cúrcuma; su absorción mejora acompañada de grasa y piperina.", example: "Guiso con cúrcuma, AOVE y pimienta negra" },
  { term: "Gingerol", definition: "Compuesto activo del jengibre fresco con propiedades moduladoras digestivas y antiinflamatorias suaves.", example: "Jengibre rallado en salteados o infusión" },
  { term: "Sulforafano", definition: "Isotiocianato protector de las verduras crucíferas formado al cortar y masticar brócoli, col o rúcula.", example: "Brócoli cocinado suavemente al vapor" },
  { term: "Patrón Dietético", definition: "Conjunto global de alimentos consumidos semana tras semana, mucho más influyente que un ingrediente aislado.", example: "Dieta mediterránea tradicional" },
  { term: "Ultraprocesado (NOVA 4)", definition: "Formulación industrial con múltiples ingredientes refinados, aditivos cosméticos y baja matriz alimentaria natural.", example: "Bollería industrial, snacks extruidos" },
  { term: "Permeabilidad Intestinal", definition: "Integridad de las uniones entre células del intestino; se protege con fibra diversa, descanso y moderación alcohólica.", example: "Favorecida por dieta rica en plantas" },
  { term: "Grasas Trans Industriales", definition: "Grasas artificialmente hidrogenadas vinculadas a riesgo cardiovascular e inflamación sistémica.", example: "Aceite vegetal parcialmente hidrogenado" },
  { term: "Flavonoides", definition: "Amplia subfamilia de polifenoles responsables de colores azulados, morados y rojos en frutos y verduras.", example: "Arándanos, lombarda, cebolla roja" },
  { term: "Fibra Prebiótica", definition: "Carbohidratos no digeribles que alimentan selectivamente bacterias intestinales beneficiosas.", example: "Ajo, cebolla, puerro, legumbres, espárragos" },
  { term: "Marcadores Inflamatorios", definition: "Parámetros de análisis sanguíneo interpretados por médicos para valorar inflamación sistémica.", example: "Proteína C Reactiva (PCR) o IL-6" },
];

const faqs = [
  { q: "¿Tengo que eliminar gluten y lácteos obligatoriamente para desinflamarme?", a: "No salvo diagnóstico médico claro (celiaquía, alergia o intolerancia clínica). En población general sin patología, eliminar cereales integrales o yogur natural fermentado sin motivo puede empobrecer la microbiota y aumentar el gasto sin beneficio real." },
  { q: "¿Los tomates, pimientos y berenjenas (solanáceas) inflaman?", a: "Para la gran mayoría de personas son verduras saludables ricas en potasio, licopeno y polifenoles. Solo un pequeño porcentaje con sensibilidad clínica individual documentada requiere probar retirada supervisada." },
  { q: "¿Un suplemento de cúrcuma u omega-3 compensa comer mal a diario?", a: "No. Los suplementos no anulan el impacto metabólico de falta de fibra, alcohol frecuente, exceso de ultraprocesados y falta de sueño. La base siempre es la comida cotidiana entera." },
  { q: "¿La alimentación antiinflamatoria cura enfermedades autoinmunes o artritis?", a: "No sustituye jamás el tratamiento farmacológico ni el seguimiento médico reumatológico. Sin embargo, adoptar un patrón tipo mediterráneo es un coadyuvante seguro y útil para mejorar marcadores metabólicos, peso saludable y energía general." },
  { q: "¿El pescado azul barato en conserva (sardinas, caballa) sirve igual?", a: "Sí. Las sardinas, boquerones y caballa aportan excelente omega-3 de cadena larga a una fracción del precio del salmón fresco. Elige preferiblemente opciones al natural o en aceite de oliva." },
  { q: "¿Por qué cocinar sin quemar alimentos importa para la inflamación?", a: "Freír en aceite muy humeante o carbonizar carnes a la brasa genera compuestos avanzados de glicación (AGEs) e hidrocarburos irritantes. Cocinar a vapor, horno medio, guiso húmedo y marinados ácidos reduce su formación." },
  { q: "¿El café diario es inflamatorio?", a: "En la mayoría de adultos sanos, el café filtrado o espresso sin jarabes azucarados aporta polifenoles y se asocia con marcadores favorables, siempre que respete tu tolerancia digestiva y horario de sueño." },
  { q: "¿Cuánto tiempo tarda en notarse mejoría digestiva y de energía?", a: "Muchos cambios en regularidad digestiva y energía tras comidas se perciben en 2 a 4 semanas de constancia, mientras que cambios sostenidos en biomarcadores sanguíneos requieren varios meses de hábito estable." },
];

export default function NutricionAntiinflamatoriaGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Nutrición Anti-inflamatoria desde Cero: Patrones, Alimentos y Evidencia (2026)",
    "description": "Guía práctica de nutrición antiinflamatoria basada en patrón mediterráneo, polifenoles, grasas saludables, fibra y estilo de vida.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-04-19",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/nutricion-antiinflamatoria"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Bienestar', href: '/guias?cat=bienestar' },
            { label: 'Nutrición Anti-inflamatoria' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-green-500/20 border border-green-400/30 text-green-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Utensils className="w-3.5 h-3.5" /> Evidencia Clínica 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Patrón Mediterráneo • 6 Herramientas</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Nutrición Anti-inflamatoria: <span className="text-green-400">Patrones Reales sin Mitos</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo modular la inflamación crónica de bajo grado mediante alimentos reales, fibra, grasas vírgenes y cocciones suaves. Sin listas de prohibiciones extremas ni suplementos costosos.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Base</div>
              <div className="font-black text-green-300 text-base">Patrón Global</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Enfoque</div>
              <div className="font-black text-white text-base">Fibra + Polifenoles</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Plantillas + Menú</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-6 bg-slate-100">
          <Image
            src="/images/guias/nutricion2.png"
            alt="Nutrición antiinflamatoria basada en alimentos enteros y patrón mediterráneo"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        {/* DISCLAIMER YMYL */}
        <div className="not-prose bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-10 flex items-start gap-3 text-xs text-amber-950 leading-relaxed">
          <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong>Nota informativa (YMYL):</strong> Esta guía describe patrones nutricionales generales basados en evidencia epidemiológica y clínica (como el modelo mediterráneo). No diagnostica enfermedades autoinmunes, alergias ni patologías digestivas, ni reemplaza tu tratamiento médico o pauta personalizada con dietista-nutricionista colegiado.
          </div>
        </div>

        <GuideProgressIndex
          guideSlug="nutricion-antiinflamatoria"
          levels={levels}
          accentColor="green"
          title="Tu Ruta Anti-inflamatoria en 15 Capítulos"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-green-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-green-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-green-700 bg-green-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-green-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-green-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Plantillas y Guías Prácticas</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-green-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-green-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-green-700">

          {/* CAP 01 */}
          <h2 id="aguda-vs-cronica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Flame className="w-8 h-8 text-green-600 shrink-0" /> 1. Inflamación aguda frente a inflamación crónica de bajo grado
          </h2>
          <p>
            Sin inflamación no sobreviviríamos a una infección cotidiana ni a un corte pequeño en el dedo. La <strong>inflamación aguda</strong> es una respuesta defensiva breve, localizada y perfectamente orquestada: llegan células inmunes, neutralizan el agente extraño, limpian el tejido dañado y, en cuestión de horas o pocos días, emiten señales de resolución para apagar la alarma. Intentar eliminar ese mecanismo sería biológicamente indeseable.
          </p>
          <p>
            El verdadero desafío sanitario contemporáneo es distinto y mucho más discreto: la <strong>inflamación crónica de bajo grado</strong>. En lugar de una llamarada visible con calor y enrojecimiento, se trata de un zumbido inmune persistente que puede sostenerse durante años, reflejado en biomarcadores sanguíneos como la proteína C reactiva ultrasensible (PCR-us) o ciertas citocinas como la IL-6. Entre sus principales impulsores modificables figuran el sedentarismo prolongado, el descanso insuficiente, el exceso de adiposidad visceral, el tabaquismo y un patrón alimentario dominado por harinas refinadas, azúcares libres y escasa fibra vegetal.
          </p>
          <p>
            Comprender esta diferencia te inmuniza contra una promesa muy común en redes sociales: los planes de &quot;desinflamación en 3 días&quot;. La hinchazón pasajera tras una comida copiosa o salada responde a retención de agua y fermentación digestiva, no a una transformación de tu entorno inflamatorio sistémico. Modular la carga inflamatoria crónica exige constancia semana tras semana → sumar alimentos ricos en fibra y fitoquímicos mientras desplazas lo que mantiene encendida la señal de alerta.
          </p>
          <ProtocolCard
            title="Diagnóstico inicial: diferenciar ruido temporal de carga crónica"
            subtitle="Cuatro pasos sencillos para enfocar tu energía en los factores que sí cambian la biología."
            duration="10 min de revisión"
            intensity="Base educativa"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Distingue hinchazón digestiva de inflamación sistémica",
                detail: "Un vientre distendido al final del día suele deberse a gases, comida muy salada, comer deprisa o falta de costumbre a la fibra; no indica automáticamente inflamación crónica peligrosa.",
                cue: "Observa si mejora en 24–48 horas con masticación pausada e hidratación."
              },
              {
                label: "Descarta promesas de 'detox' exprés",
                detail: "Los zumos depurativos de fin de semana no sustituyen al hígado ni a los riñones y suelen restar proteína y fibra real.",
                cue: "Tu objetivo es el patrón que puedes repetir durante meses, no un castigo de 72 horas."
              },
              {
                label: "Identifica dos palancas cotidianas modificables",
                detail: "Anota el hábito alimentario y el hábito de estilo de vida que más se repiten en tu semana (por ejemplo, bollería a media tarde y dormir ≤ 6 horas).",
                cue: "Intervenir primero en lo que haces 5 días por semana rinde más que corregir un capricho puntual."
              },
              {
                label: "Mide evolución en bloques de 4 a 12 semanas",
                detail: "La regularidad digestiva y la estabilidad energética suelen mejorar en 2–4 semanas; los cambios en analíticas médicas requieren constancia sostenida durante meses."
              }
            ]}
            note="Si presentas dolor articular persistente, fiebre inexplicable o síntomas digestivos intensos, consulta siempre con tu médico antes de atribuirlo solo a la dieta."
          />
          <MythVsEvidenceCard
            title="Hinchazón puntual por legumbres frente a inflamación clínica"
            mythLabel="Creencia habitual"
            myth="«Comí garbanzos y noté gases e hinchazón abdominal; eso demuestra que las legumbres me producen inflamación crónica y debo eliminarlas para siempre.»"
            consequence="Al retirar legumbres por miedo, pierdes una de las fuentes más potentes y económicas de fibra prebiótica que precisamente ayuda a calmar la inflamación intestinal."
            evidenceLabel="Evidencia nutricional"
            evidence="La fermentación pasajera al comer legumbres suele reflejar falta de adaptación progresiva de la microbiota, no inflamación sistémica dañina. Introducirlas en raciones pequeñas (3–4 cucharadas), bien remojadas, cocidas con laurel o comino o en formato triturado como hummus facilita la tolerancia."
            explanation="Cuando aumentas la fibra de forma gradual, las bacterias beneficiosas que la fermentan sin exceso de gas se multiplican en pocas semanas."
            source="Revisión clínica sobre fibra dietética, fermentación colónica y marcadores inflamatorios (Harvard T.H. Chan / Nutrients)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Escribe en una nota dos hábitos cotidianos tuyos con posible carga proinflamatoria que sí dependan de ti esta semana (por ejemplo: cenar ultraprocesados tarde y dormir menos de seis horas)."
            ]}
            solutionText={"1. Hábito alimentario prioritario: sustituir la bollería de media tarde por fruta entera con un puñado de nueces naturales.\n2. Hábito de entorno prioritario: adelantar 30 minutos la hora de acostarse para acercarse a las 7 horas reales de descanso."}
            solutionExplanation="Atacar primero las causas que se repiten cinco días por semana genera un cambio biológico mucho mayor que comprar suplementos aislados."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-01" accentColor="green" objective="Diferenciar inflamación reparadora aguda de inflamación crónica modulable." />

          {/* CAP 02 */}
          <h2 id="patron-vs-superalimento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-green-600 shrink-0" /> 2. El patrón completo importa más que un solo &apos;superalimento&apos;
          </h2>
          <p>
            En la ciencia de la nutrición el término &quot;superalimento&quot; ni siquiera existe como categoría clínica: nació en el marketing para vender ingredientes exóticos a precios elevados. Ningún chupito matinal de jengibre, ninguna cucharada de bayas importadas ni ningún polvo verde concentrado puede contrarrestar una semana construida sobre pan blanco, refrescos azucarados, fiambres industriales y ausencia de verduras frescas.
          </p>
          <p>
            Lo que muestran de manera consistente las cohortes poblacionales y los ensayos de intervención es el poder de la <strong>sinergia del patrón dietético</strong>. Cuando comes alimentos enteros combinados en un mismo plato —por ejemplo, garbanzos con espinacas, tomate, cebolla, comino y aceite de oliva virgen extra—, sus nutrientes interactúan dentro de su matriz natural: la grasa virgen mejora la absorción de carotenoides, la fibra frena la entrada de glucosa y los polifenoles modulan la respuesta celular al mismo tiempo.
          </p>
          <p>
            Para llevar este principio a la vida cotidiana sin obsesiones, conviene aplicar la <strong>regla de sumar antes que prohibir</strong>. En lugar de inaugurar la semana con una lista interminable de alimentos tachados que dispara la ansiedad, empieza añadiendo alimentos protectores en tus comidas habituales: al llenar el plato de volumen vegetal, legumbres y grasas de calidad, los ultraprocesados pierden espacio casi por desplazamiento natural.
          </p>
          <ProtocolCard
            title="Estrategia de adición progresiva en 4 semanas"
            subtitle="Construye un patrón protector añadiendo un hábito concreto cada semana antes de recortar."
            duration="4 semanas"
            intensity="Progresión suave"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Semana 1: suma una ración vegetal visible en comida y cena",
                detail: "Empieza por lo más fácil de sostener: ensalada rápida, crema de verduras, pisto casero o brócoli al vapor como primer acompañamiento.",
                cue: "Meta orientativa: al menos media superficie del plato con hortalizas."
              },
              {
                label: "Semana 2: incorpora un puñado diario de frutos secos al natural",
                detail: "25–30 g de nueces, almendras o avellanas crudas o tostadas sin sal añadida ni frituras.",
                cue: "Déjalos a la vista en un tarro para resolver meriendas sin acudir a galletas."
              },
              {
                label: "Semana 3: asegura 3 platos de legumbre a la semana",
                detail: "Lentejas, garbanzos, alubias, frijoles negros o edamame, ya sean cocidos en casa o en conserva limpia bien enjuagada."
              },
              {
                label: "Semana 4: consolida 2–3 raciones de pescado azul pequeño",
                detail: "Sardinas, caballa, boquerones, jurel o salmón, combinando opciones frescas y conservas en aceite de oliva o al natural."
              }
            ]}
            note="Tras cuatro semanas sumando estos cuatro bloques, tu cesta semanal habrá cambiado de arriba abajo sin sensación de dieta punitiva."
          />
          <MythVsEvidenceCard
            title="Polvos 'superfood' importados frente a mercado cotidiano"
            mythLabel="Marketing frecuente"
            myth="«Gasto 90 euros al mes en un bote de polvo verde antioxidante y bayas exóticas porque así cubro mi dieta antiinflamatoria aunque apenas coma verduras ni legumbres.»"
            consequence="Los extractos deshidratados pierden la matriz alimentaria original, el volumen saciante, el agua estructural y gran parte de la fibra fermentable que necesita tu colon."
            evidenceLabel="Evidencia nutricional"
            evidence="Alimentos básicos y asequibles como repollo, cebolla, zanahoria, ajo, garbanzos, lentejas, avena, sardinas y aceite de oliva virgen extra acumulan décadas de respaldo clínico directo en humanos."
            explanation="El intestino y el metabolismo responden al conjunto de comida masticable consumida cada semana, no a una cucharadita de polvo concentrado."
            source="Consenso Harvard Health Publishing & OMS sobre patrones basados en alimentos enteros."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Revisa tu compra habitual y sustituye un producto caro de moda o suplemento sin indicación médica por dos alimentos enteros de temporada que vayas a cocinar esta semana."
            ]}
            solutionText="Ejemplo directo: cambiar un bote de polvo antioxidante comercial por 1 kg de lombarda o brócoli fresco, 500 g de nueces al natural y conservas de sardina en aceite de oliva."
            solutionExplanation="Con el mismo presupuesto o menos obtienes fibra fermentable, polifenoles en su matriz natural, proteína y ácidos grasos omega-3 reales."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-02" accentColor="green" objective="Priorizar la estructura semanal de comida entera sobre ingredientes aislados." />

          {/* CAP 03 */}
          <h2 id="patron-mediterraneo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-green-600 shrink-0" /> 3. Modelo mediterráneo e índices dietéticos inflamatorios reales
          </h2>
          <p>
            Cuando los investigadores evalúan qué alimentación reduce de forma más consistente la inflamación crónica y el riesgo cardiovascular en humanos, el <strong>patrón mediterráneo tradicional</strong> encabeza casi todos los ensayos clínicos aleatorizados, con el estudio PREDIMED como referente internacional. En ese ensayo, las personas asignadas a un patrón mediterráneo enriquecido con aceite de oliva virgen extra o frutos secos redujeron en torno a un 30 % los eventos cardiovasculares mayores frente al grupo control, acompañados de descensos medibles en marcadores como la PCR y la IL-6.
          </p>
          <p>
            Para cuantificar este efecto más allá de etiquetas geográficas, la epidemiología utiliza herramientas como el <strong>Índice Inflamatorio Dietético (DII)</strong>. Este índice puntúa negativamente (es decir, como proinflamatorias) las dietas altas en grasas trans, grasas saturadas en exceso y carbohidratos muy refinados, y puntúa favorablemente el consumo habitual de fibra, magnesio, ácidos grasos monoinsaturados, omega-3, flavonoides, ajo, cebolla, té verde y especias culinarias.
          </p>
          <p>
            Lo más valioso del patrón mediterráneo es que se trata de una <strong>estructura trasladable a cualquier cultura culinaria</strong>. No necesitas vivir frente al Mediterráneo para aplicarlo: en Latinoamérica puedes apoyarte en frijoles negros, aguacate, chile fresco, cilantro, calabaza y pescados locales; en climas más fríos, en avena, coles, frutos rojos congelados, nueces y aceite virgen. La clave está en las proporciones semanales.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Pilar del Patrón</th>
                  <th className="p-3.5">Frecuencia Recomendada</th>
                  <th className="p-3.5">Aporte Clave</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Verduras y Hortalizas</td><td className="p-3.5">En cada comida y cena (≥ 300 g/día)</td><td className="p-3.5">Fibra, folato, potasio, flavonoides</td></tr>
                <tr><td className="p-3.5 font-bold">Aceite de Oliva Virgen Extra</td><td className="p-3.5">Grasa principal diaria (2–4 cdas.)</td><td className="p-3.5">Ácido oleico y oleocantal</td></tr>
                <tr><td className="p-3.5 font-bold">Legumbres y Pescado Azul</td><td className="p-3.5">3–4 veces/semana + 2–3 veces/semana</td><td className="p-3.5">Fibra prebiótica y EPA/DHA</td></tr>
                <tr><td className="p-3.5 font-bold">Frutos Secos Naturales</td><td className="p-3.5">1 puñado diario (25–30 g)</td><td className="p-3.5">Polifenoles, ALA, magnesio</td></tr>
                <tr><td className="p-3.5 font-bold">Fruta Entera y Grano Integral</td><td className="p-3.5">2–3 frutas/día + cereales enteros</td><td className="p-3.5">Antocianinas, betaglucanos y saciedad</td></tr>
              </tbody>
            </table>
          </div>
          <EditorialTemplateCard
            title="Autoevaluación semanal de adherencia mediterránea (10 puntos)"
            category="Autoevaluación semanal"
            accentColor="green"
            template={`SEMANA DEL: [fecha]

1. Verduras y hortalizas (≥ 2 raciones diarias, comida y cena) → [ ] Sí (+3 pts)  [ ] No (0)
2. Legumbres (≥ 3 raciones en la semana: lentejas, garbanzos, frijoles) → [ ] Sí (+3 pts)  [ ] No (0)
3. Pescado azul pequeño (≥ 2 raciones: sardina, caballa, salmón) → [ ] Sí (+2 pts)  [ ] No (0)
4. Ultraprocesados y bollería (≤ 2 ocasiones semanales) → [ ] Sí (+2 pts)  [ ] No (0)

TOTAL SEMANAL: ___ / 10 puntos
• 8–10 pts: Patrón antiinflamatorio bien consolidado.
• 5–7 pts: Buena base; elige la columna más sencilla para subir el próximo lunes.
• ≤ 4 pts: Empieza solo por sumar verduras en una comida y 2 raciones de legumbre.`}
            usageTip="Pégala en tu aplicación de notas cada domingo por la noche; en menos de un minuto verás qué pilar merece tu atención la semana siguiente."
          />
          <MythVsEvidenceCard
            title="Confundir dieta mediterránea tradicional con dieta occidental moderna"
            mythLabel="Error habitual"
            myth="«Como dieta mediterránea porque desayuno galletas con café azucarado, almuerzo pasta blanca con embutido y ceno pizza acompañada de cerveza.»"
            consequence="Esa combinación es un patrón occidental refinado bajo un nombre saludable: aporta exceso de sodio, harinas refinadas, carnes procesadas y muy poca fibra protectora."
            evidenceLabel="Evidencia clínica (PREDIMED)"
            evidence="El modelo mediterráneo con evidencia antiinflamatoria se sostiene sobre abundantes verduras y hortalizas, legumbres varias veces por semana, fruta entera de postre, aceite de oliva virgen extra, frutos secos naturales y carnes procesadas solo de forma ocasional."
            explanation="El beneficio cardiovascular e inmunológico proviene de la densidad de plantas, fibra y grasas vírgenes, no de los platos refinados."
            source="Ensayo PREDIMED (NEJM) y consenso de la Fundación Dieta Mediterránea."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Puntúa tu última semana con los 4 criterios de la tarjeta superior (verduras diarias, legumbres, pescado azul y límite de ultraprocesados) y elige un único punto fácil de subir esta semana."
            ]}
            solutionText="Para la mayoría de personas, pasar de 1 a 3 raciones semanales de legumbre (por ejemplo, ensalada templada de lentejas el martes y garbanzos salteados el viernes) es el ajuste más barato y rápido para sumar +3 puntos."
            solutionExplanation="Mejoras pequeñas y sostenibles en un pilar concreto transforman el perfil inflamatorio de todo tu trimestre."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-03" accentColor="green" objective="Aplicar los pilares reales del patrón mediterráneo dentro de tu presupuesto." />

          {/* CAP 04 */}
          <h2 id="polifenoles-colores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Leaf className="w-8 h-8 text-green-600 shrink-0" /> 4. Verduras crucíferas, colores intensos y polifenoles cotidianos
          </h2>
          <p>
            Los colores intensos de frutas, verduras, hierbas y legumbres no son simple decoración natural: revelan familias distintas de <strong>polifenoles y carotenoides</strong> que la planta produce para protegerse del sol y del estrés ambiental. Cuando los ingerimos, solo una fracción se absorbe en el intestino delgado; el resto viaja hasta el colon, donde nuestra microbiota los transforma en metabolitos bioactivos que modulan la expresión de genes ligados a defensas antioxidantes y regulación inflamatoria.
          </p>
          <p>
            Dentro del reino vegetal destacan especialmente las <strong>crucíferas</strong> (brócoli, coliflor, repollo, lombarda, coles de Bruselas, rúcula y rábanos). Estas verduras contienen glucosinolatos que, al cortarse o masticarse en contacto con la enzima mirosinasa, forman <strong>sulforafano</strong>, un compuesto ampliamente estudiado por activar la vía celular Nrf2, encargada de reforzar nuestras propias enzimas antioxidantes endógenas.
          </p>
          <p>
            La forma de preparar estos vegetales marca una diferencia notable en su aprovechamiento. Hervir el brócoli durante 15 minutos desactiva la mirosinasa y disuelve parte de los compuestos en el agua que luego tiras; en cambio, picarlo con unos minutos de antelación, cocinarlo al vapor suave 3–4 minutos o acompañarlo de un toque de mostaza molida o rúcula cruda permite conservar su potencial bioactivo y, además, mejora su textura.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Gama de Color</th>
                  <th className="p-3.5">Alimentos Cotidianos</th>
                  <th className="p-3.5">Compuestos Principales</th>
                  <th className="p-3.5">Truco de Cocina</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Verde oscuro</td><td className="p-3.5">Brócoli, espinaca, rúcula, acelga, col</td><td className="p-3.5">Sulforafano, folato, luteína</td><td className="p-3.5">Vapor corto (3–4 min) o crudo con AOVE</td></tr>
                <tr><td className="p-3.5 font-bold">Morado y azul</td><td className="p-3.5">Lombarda, arándanos, moras, berenjena con piel</td><td className="p-3.5">Antocianinas y flavonoides</td><td className="p-3.5">Consumir con piel; fruta congelada sirve igual</td></tr>
                <tr><td className="p-3.5 font-bold">Rojo y naranja</td><td className="p-3.5">Tomate, pimiento rojo, zanahoria, calabaza</td><td className="p-3.5">Licopeno y betacarotenos</td><td className="p-3.5">Cocinar suavemente con AOVE multiplica absorción</td></tr>
                <tr><td className="p-3.5 font-bold">Blanco y aromático</td><td className="p-3.5">Cebolla, ajo, puerro, coliflor</td><td className="p-3.5">Quercetina, alicina y prebióticos</td><td className="p-3.5">Base diaria de sofritos suaves a fuego medio</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Protocolo culinario para maximizar el sulforafano en crucíferas"
            subtitle="Tres gestos simples de cocina que protegen la enzima mirosinasa."
            duration="5 min de preparación"
            intensity="Aplicación en cocina"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Pica el brócoli o la col antes de encender el fuego",
                detail: "Al romper las células vegetales con el cuchillo, el precursor (glucorafanina) entra en contacto con la mirosinasa y comienza a generar sulforafano.",
                cue: "Si dispones de 15–20 minutos mientras preparas el resto de la comida, déjalo reposar ya troceado."
              },
              {
                label: "Cocina al vapor suave solo 3 a 4 minutos",
                detail: "Busca un verde brillante y textura al dente; evita hervirlo hasta que quede blando y apagado.",
                cue: "Si lo salteas en sartén, usa fuego medio y tápalo 2 minutos con una cucharada de agua."
              },
              {
                label: "Rescata el sulforafano si usas brócoli congelado o muy cocido",
                detail: "Añade al servir una pizca de semillas de mostaza molidas, rábano rallado o unas hojas de rúcula cruda: aportan mirosinasa activa al instante."
              }
            ]}
            note="Las verduras congeladas conservan muy bien sus vitaminas y polifenoles y evitan el desperdicio en semanas con poco tiempo."
          />
          <MythVsEvidenceCard
            title="Comer siempre la misma ensalada de lechuga clara todo el año"
            mythLabel="Rutina limitada"
            myth="«Ya como verduras todos los días porque acompaño mis comidas con lechuga iceberg y pepino los 365 días del año.»"
            consequence="Aunque aporta agua y frescor, restringes de forma drástica la variedad de polifenoles, carotenoides y tipos de fibra fermentable que alimentan cepas bacterianas distintas."
            evidenceLabel="Evidencia en diversidad vegetal"
            evidence="Rotar cada semana al menos una crucífera (brócoli o col), una hoja verde intensa (espinaca o rúcula), una hortaliza rojo-naranja y una aromática morada o blanca (lombarda, cebolla roja, puerro) amplía la diversidad microbiana y el perfil antioxidante."
            explanation="Cada familia de pigmentos vegetales interactúa con distintas bacterias intestinales y rutas celulares protectoras."
            source="American Gut Project y revisiones sobre polifenoles dietéticos y microbiota."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Cuenta cuántos colores distintos de vegetales enteros hubo en tus comidas de hoy y diseña una cena o comida rápida de mañana que sume al menos tres colores intensos."
            ]}
            solutionText="Ejemplo en 10 minutos: salteado suave de espinacas (verde intenso) con tomate maduro en dados (rojo), cebolla morada (morado) y un chorro de aceite de oliva virgen extra, coronado con dos huevos a la plancha."
            solutionExplanation="Combinar tres gamas de color en una misma sartén o ensalada garantiza diversidad fitoquímica sin complicar tus recetas."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-04" accentColor="green" objective="Maximizar ingesta variada de polifenoles mediante rotación de colores y cocción suave." />

          {/* CAP 05 */}
          <h2 id="grasas-aove-omega3" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-green-600 shrink-0" /> 5. Grasas de calidad: aceite de oliva virgen extra y equilibrio omega-3
          </h2>
          <p>
            Lejos de la vieja moda de eliminar todas las grasas del plato, la biología celular confirma que la <strong>calidad de la grasa que consumes</strong> determina la estructura física de las membranas de tus células. A partir de los ácidos grasos almacenados en esas membranas, el organismo sintetiza mediadores químicos que bien amplifican la respuesta inflamatoria o bien promueven activamente su resolución (como las resolvinas y protectinas derivadas del omega-3 marino).
          </p>
          <p>
            En el día a día, el primer gran paso consiste en convertir el <strong>aceite de oliva virgen extra (AOVE)</strong> en tu grasa principal tanto para aliñar en crudo como para cocinar a fuego medio. A diferencia de los aceites refinados, el AOVE obtenido solo por medios mecánicos conserva ácido oleico muy estable al calor y polifenoles bioactivos como el hidroxitirosol y el <strong>oleocantal</strong>, responsable de ese ligero picor en la garganta en aceites frescos de cosecha temprana.
          </p>
          <p>
            El segundo pilar es garantizar un aporte regular de <strong>ácidos grasos omega-3</strong>, especialmente EPA y DHA de origen marino (sardinas, caballa, boquerones, arenque, trucha o salmón), complementados con omega-3 vegetal (ALA) de nueces y semillas de lino o chía. Como la conversión humana de ALA vegetal a EPA/DHA es limitada, incluir pescado azul pequeño 2–3 veces por semana —o un suplemento de microalgas en dietas 100 % vegetales si tu profesional lo recomienda— aporta una ventaja fisiológica clara sin necesidad de obsesionarse con contar cada miligramo de omega-6 procedente de alimentos enteros.
          </p>
          <ProtocolCard
            title="Protocolo práctico de selección y conservación de grasas saludables"
            subtitle="Cómo elegir, usar y proteger el AOVE y los omega-3 para no perder sus antioxidantes."
            duration="Hábito diario en cocina"
            intensity="Alto impacto"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Elige botella opaca o lata etiquetada 'Virgen Extra'",
                detail: "La luz y el oxígeno degradan con rapidez los polifenoles del aceite; evita envases transparentes expuestos a focos.",
                cue: "Guarda la botella en un armario fresco y cerrada, nunca pegada a los fogones ni a una ventana soleada."
              },
              {
                label: "Prioriza pescados azules pequeños 2–3 veces por semana",
                detail: "Sardinas, caballa, boquerones y jurel concentran mucho EPA y DHA con mínimo mercurio y un coste mucho menor que pescados grandes."
              },
              {
                label: "Muele las semillas de lino antes de consumirlas",
                detail: "Tritura una pequeña cantidad para 4–5 días y guárdala en un tarro hermético en la nevera para evitar que se enrancie.",
                cue: "Añade una cucharada al yogur natural, a la avena o a las cremas de verduras."
              },
              {
                label: "Desplaza grasas trans y aceites de fritura repetida",
                detail: "Revisa etiquetas de bollería y snacks buscando 'grasa parcialmente hidrogenada' y evita reutilizar aceites recalentados en casa."
              }
            ]}
            note="No necesitas eliminar el aceite de semillas de alimentos enteros como nueces o pipas; el problema real está en los aceites industriales termo-oxidados presentes en ultraprocesados."
          />
          <MythVsEvidenceCard
            title="Consumir semillas de lino enteras esperando absorber omega-3"
            mythLabel="Error muy frecuente"
            myth="«Echo cada mañana una cucharada de semillas de lino enteras en mi yogur para cubrir mi omega-3 diario.»"
            consequence="La cubierta exterior del lino es extremadamente resistente a los jugos digestivos humanos, por lo que las semillas enteras atraviesan el intestino casi intactas y apenas liberas sus ácidos grasos ni lignanos."
            evidenceLabel="Práctica respaldada"
            evidence="Tritura las semillas en un molinillo limpio en lotes pequeños para 4–5 días y consérvalas en frío en un tarro opaco, o remoja las semillas de chía hasta formar gel. Combínalo con 2–3 raciones semanales de pescado azul pequeño para asegurar EPA y DHA."
            explanation="Romper mecánicamente la cáscara desbloquea la biodisponibilidad del ácido alfa-linolénico (ALA) y protege los lípidos al conservarlos refrigerados."
            source="Revisiones sobre biodisponibilidad de linaza molida frente a entera (Journal of Nutrition)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Revisa hoy la botella de aceite que usas en cocina: comprueba si indica exactamente 'Aceite de Oliva Virgen Extra', si está en envase oscuro y si la guardas lejos del calor del fuego."
            ]}
            solutionText="Si tu aceitera es transparente y vive junto a la vitrocerámica o el horno, cámbiala hoy mismo a un armario cerrado o a una aceitera opaca de acero inoxidable o cerámica."
            solutionExplanation="Proteger el aceite del calor y la luz directa conserva el oleocantal y el hidroxitirosol por los que pagaste al comprarlo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Pilares Anti-inflamatorios"
            question="¿Qué tiene mayor respaldo científico para modular la inflamación crónica de bajo grado?"
            options={[
              "Un patrón completo rico en verduras variadas, legumbres, frutos secos, pescado azul y aceite de oliva virgen extra mantenido en el tiempo",
              "Tomar pastillas de cúrcuma mientras se mantiene una dieta alta en ultraprocesados y poco descanso",
              "Seguir una dieta líquida depurativa durante 5 días seguidos",
              "Eliminar todas las grasas de la alimentación"
            ]}
            correctIndex={0}
            explanation="Exacto: el patrón dietético integral y sostenido es el motor real, no un suplemento aislado ni las dietas detox."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-05" accentColor="green" objective="Seleccionar y conservar grasas saludables priorizando AOVE y omega-3." />

          {/* CAP 06 */}
          <h2 id="fibra-butirato" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-600 shrink-0" /> 6. Fibra fermentable, butirato y barrera intestinal sana
          </h2>
          <p>
            Aproximadamente el 70 % de las células del sistema inmunitario reside en el tejido linfoide asociado al intestino, vigilando la frontera que separa lo que comes de tu torrente sanguíneo. Cuando la alimentación diaria es pobre en fibra vegetal, las bacterias colónicas tienen menos sustrato fermentable y pueden degradar la capa protectora de moco intestinal, facilitando una mayor activación inmune local.
          </p>
          <p>
            Al contrario, cuando aportas regularmente <strong>fibra fermentable y prebiótica</strong> —presente en legumbres, copos de avena, cebada, ajo, cebolla, puerro, alcachofa, fruta entera y almidón resistente—, la microbiota la fermenta produciendo ácidos grasos de cadena corta, entre los que brilla el <strong>butirato</strong>. El butirato es el combustible preferido de las células del colon, refuerza las uniones estrechas de la barrera intestinal y promueve células T reguladoras que ayudan a frenar respuestas inflamatorias desproporcionadas.
          </p>
          <p>
            Un recurso culinario tan sencillo como económico para multiplicar el butirato es el <strong>almidón resistente tipo 3</strong>: cuando cueces patata, arroz o legumbres y los dejas enfriar en nevera al menos 12 horas, parte de su almidón se retrograda y pasa sin digerirse hasta el colon, comportándose como fibra prebiótica de excelente tolerancia incluso si luego los recalientas suavemente sin llegar a ebullición intensa.
          </p>
          <FormulaCard
            title="Objetivo orientativo de fibra diaria y ritmo seguro de aumento"
            accentColor="green"
            formula="Fibra objetivo (g/día) = 14 g × (Calorías diarias / 1.000)   |   Subida máxima ≤ 4–5 g por semana"
            variables={[
              { symbol: "14 g / 1.000 kcal", label: "Referencia clínica general para adultos sanos (normalmente 25–35 g/día)." },
              { symbol: "Base actual", label: "Gramos aproximados que consumes hoy (la media occidental ronda solo 14–16 g/día)." },
              { symbol: "≤ 4–5 g/sem", label: "Incremento escalonado recomendado para evitar gases dolorosos y distensión." },
              { symbol: "Hidratación", label: "Acompañar cada subida con agua suficiente para facilitar el tránsito intestinal." }
            ]}
            example={{
              title: "Ejemplo resuelto: adulto con 2.000 kcal que parte de 15 g/día",
              inputs: ["Ingesta estimada: 2.000 kcal", "Fibra actual: 15 g/día", "Meta: 28 g/día"],
              calculation: "Meta diaria = 14 × (2.000 / 1.000) = 28 g/día.\nBrecha a cubrir = 28 − 15 = 13 g adicionales.\nRitmo cómodo = +4 a +5 g por semana → 3 semanas de adaptación progresiva.",
              result: "De 15 g a 28 g/día en 3 semanas sin malestar digestivo"
            }}
            takeaway="Añadir media taza de legumbres cocidas (~6 g) o una ración de avena con fruta (~7 g) ya cierra la mitad de la brecha habitual de fibra."
          />
          <ProtocolCard
            title="Plan de incorporación gradual de fibra prebiótica en 3 semanas"
            subtitle="Cómo llevar tu consumo hacia ≥ 28 g diarios cuidando el confort digestivo."
            duration="3 semanas"
            intensity="Adaptación intestinal"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Semana 1 (+4–5 g): añade una fruta entera con piel y avena",
                detail: "Cambia pan blanco o galletas matinales por copos de avena o pan integral 100 % acompañado de manzana, pera o kiwi.",
                cue: "Bebe un vaso extra de agua a lo largo de la mañana."
              },
              {
                label: "Semana 2 (+4–5 g): introduce legumbres en porciones pequeñas",
                detail: "Empieza con lentejas peladas (rojas) o garbanzos triturados en humus y sube poco a poco a raciones completas de 150 g cocidos."
              },
              {
                label: "Semana 3 (+4–5 g): incorpora verduras ricas en prebióticos y almidón resistente",
                detail: "Suma puerro, cebolla y espárragos en guisos y usa patata o arroz cocidos y refrigerados 12 horas como guarnición dos veces por semana."
              }
            ]}
            note="Si tienes síndrome de intestino irritable o enfermedad inflamatoria intestinal en brote, adapta los tipos de fibra fermentable junto a tu digestivo o nutricionista."
          />
          <MythVsEvidenceCard
            title="Duplicar o triplicar la fibra de golpe en 24 horas"
            mythLabel="Error clásico al empezar"
            myth="«He leído que el butirato es clave, así que mañana paso de 12 g a 45 g de fibra desayunando chía y salvado, comiendo fabada y cenando una ensalada gigante.»"
            consequence="Dispara la distensión abdominal, los calambres y los gases intensos en cuestión de horas, llevando a muchas personas a concluir erróneamente que la fibra les sienta mal."
            evidenceLabel="Evidencia digestiva"
            evidence="Aumentar la fibra de forma escalonada (unos 4–5 g por semana durante 3–4 semanas) junto con buena hidratación y masticación pausada permite que tu microbiota se adapte sin incomodidad."
            explanation="El ecosistema intestinal necesita tiempo para expandir las poblaciones bacterianas que procesan oligosacáridos y polisacáridos complejos."
            source="Guías dietéticas europeas (EFSA) y recomendaciones clínicas sobre fibra fermentable."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Cuece hoy un par de patatas con piel, guárdalas enfriadas en la nevera durante la noche y utilízalas mañana en una ensalada templada con AOVE, cebolla morada y sardinas o huevo."
            ]}
            solutionText="Al enfriar la patata cocida ≥ 12 horas se forma almidón resistente tipo 3; si la recalientas suavemente por debajo de ebullición o la tomas templada, mantienes buena parte de su efecto prebiótico y suavizas su respuesta glucémica."
            solutionExplanation="Cocinar un poco de más y enfriar en nevera ahorra tiempo entre semana y alimenta directamente a las bacterias productoras de butirato."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-06" accentColor="green" objective="Aumentar de forma progresiva fibras prebióticas generadoras de butirato." />

          {/* CAP 07 */}
          <h2 id="especias-respaldo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-green-600 shrink-0" /> 7. Especias y hierbas culinarias con respaldo real: cúrcuma, jengibre y ajo
          </h2>
          <p>
            Si observas por gramo qué alimentos de tu despensa concentran mayor densidad de compuestos antioxidantes y moduladores celulares, las <strong>hierbas aromáticas y especias culinarias</strong> ocupan los primeros puestos. Además de enriquecer el aroma de tus platos sin sumar calorías, permiten reducir el exceso de sal de mesa y disminuir la formación de compuestos oxidantes durante la cocción de carnes y pescados.
          </p>
          <p>
            Tres clásicos destacan por su respaldo bioquímico y práctico: la <strong>cúrcuma</strong> (cuya curcumina mejora notablemente su biodisponibilidad cuando se cocina en presencia de grasa como AOVE y una pizca de pimienta negra rica en piperina), el <strong>jengibre fresco</strong> (rico en gingeroles con efecto modulador digestivo suave) y el <strong>ajo</strong> (que al picarse o machacarse genera alicina si reposa unos minutos antes de tocar el calor). Junto a ellos, el romero, el orégano, el tomillo, el comino y la canela de Ceilán convierten cualquier guiso modesto en una comida densa en fitoquímicos.
          </p>
          <p>
            Conviene trazar una frontera muy clara entre el <strong>uso culinario cotidiano</strong> y los <strong>extractos concentrados en cápsulas</strong>. Cocinar a diario con especias es seguro, placentero y sostenible en personas sanas; en cambio, ingerir megadosis de curcumina o extractos herbales concentrados puede interactuar con anticoagulantes, antiagregantes, fármacos metabolizados por el hígado o cuadros de cálculos biliares, por lo que nunca debe iniciarse sin valoración médica.
          </p>
          <ProtocolCard
            title="Sinergias culinarias para aprovechar tus especias sin suplementos"
            subtitle="Cuatro combinaciones de cocina cotidiana que multiplican el aprovechamiento natural."
            duration="1–2 min al cocinar"
            intensity="Aplicación inmediata"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Cúrcuma + pimienta negra + aceite de oliva",
                detail: "Añade media cucharadita de cúrcuma y una pizca de pimienta negra recién molida al sofrito de lentejas, arroz o verduras salteadas con AOVE.",
                cue: "La piperina y la grasa aumentan de forma marcada la absorción de la curcumina."
              },
              {
                label: "Ajo machacado con reposo de 10 minutos",
                detail: "Pica o prensa el ajo al inicio de la preparación y déjalo reposar unos minutos antes de incorporarlo a fuego medio-suave para permitir la formación de alicina."
              },
              {
                label: "Jengibre fresco rallado al final de la cocción",
                detail: "Ralla raíz fresca sobre cremas de calabaza, salteados de verduras, pescado al vapor o en una infusión con limón."
              },
              {
                label: "Hierbas mediterráneas en carnes y pescados al horno",
                detail: "Frotar con orégano, romero y tomillo antes de hornear aporta antioxidantes que reducen la oxidación lipídica durante el asado."
              }
            ]}
            note="Guarda las especias en frascos herméticos alejados del vapor del fogón y renueva las molidas cada 6–12 meses si han perdido aroma."
          />
          <MythVsEvidenceCard
            title="Tomar megadosis de cúrcuma en cápsulas junto a medicación"
            mythLabel="Confianza ciega en 'lo natural'"
            myth="«Tomo 1.500 mg diarios de extracto concentrado de curcumina con piperina y cápsulas de jengibre junto a mi medicación anticoagulante porque son plantas naturales.»"
            consequence="Natural no significa inocuo en dosis farmacológicas: los extractos concentrados pueden potenciar el riesgo de sangrado, irritar la vesícula biliar o alterar el metabolismo hepático de varios medicamentos."
            evidenceLabel="Criterio clínico seguro"
            evidence="Prioriza las dosis culinarias habituales dentro de guisos, cremas, marinados e infusiones. Si valoras tomar un suplemento concentrado por dolor articular u otro motivo, consúltalo primero con tu médico o farmacéutico revisando tu medicación."
            explanation="En el plato cotidiano las especias actúan dentro de un margen de seguridad probado durante siglos de gastronomía tradicional."
            source="NIH National Center for Complementary and Integrative Health (NCCIH) sobre cúrcuma e interacciones."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Prepara hoy un frasco pequeño con tu mezcla casera (por ejemplo: 2 partes de orégano, 1 de tomillo, 1 de romero molido y 1 de ajo en polvo) y déjalo a mano junto al aceite para sazonar verduras y pescados toda la semana."
            ]}
            solutionText="Tener una mezcla aromática lista en un único frasco elimina la pereza de abrir cinco botes distintos cada noche y convierte el uso diario de hierbas ricas en polifenoles en un gesto automático."
            solutionExplanation="Diseñar la cocina para que lo saludable sea lo más fácil multiplica tu ingesta anual de fitoquímicos sin esfuerzo."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-07" accentColor="green" objective="Integrar especias bioactivas en cocina diaria respetando seguridad farmacológica." />

          {/* CAP 08 */}
          <h2 id="ultraprocesados-riesgo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-green-600 shrink-0" /> 8. Ultraprocesados, azúcares libres y aceites termo-oxidados
          </h2>
          <p>
            No todos los alimentos envasados son iguales, y confundir el procesamiento mínimo con el ultraprocesamiento genera un miedo innecesario que complica la compra semanal. La clasificación <strong>NOVA</strong> distingue claramente entre alimentos mínimamente procesados que nos facilitan la vida —como espinacas congeladas, garbanzos cocidos en bote de cristal, yogur natural o sardinas en conserva— y los <strong>ultraprocesados (NOVA 4)</strong>: formulaciones industriales diseñadas para ser hiperpalatables a base de harinas refinadas, jarabes de azúcar, aceites refinados degradados, exceso de sodio y aditivos cosméticos.
          </p>
          <p>
            El consumo habitual de ultraprocesados promueve la inflamación crónica por una doble vía. Por un lado, desplaza alimentos ricos en fibra, potasio y polifenoles; por otro, favorece el exceso calórico pasivo (al comerse rápido y saciar poco), eleva las oscilaciones de glucosa e insulina y aporta productos de oxidación lipídica cuando se fríen a altas temperaturas de forma repetida. En estudios observacionales amplios, cada incremento en la proporción de ultraprocesados diarios se correlaciona con niveles más altos de PCR-us y mayor riesgo cardiometabólico.
          </p>
          <p>
            Reducirlos no requiere perfeccionismo rígido ni culpa moral. Un <strong>equilibrio realista 85/15</strong> —donde alrededor del 85 % de tus comidas semanales se construyen con alimentos enteros o procesados mínimos y el 15 % restante deja margen tranquilo para celebraciones, cenas fuera o caprichos puntuales— protege tanto tu biología como tu relación serena con la comida.
          </p>
          <ProtocolCard
            title="Tres filtros rápidos de etiqueta en el supermercado"
            subtitle="Cómo distinguir en 15 segundos un procesado útil de un ultraprocesado diario."
            duration="15 seg por envase"
            intensity="Compra inteligente"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Mira los tres primeros ingredientes",
                detail: "Si el azúcar (jarabe de glucosa, fructosa, dextrosa), la harina refinada o un aceite vegetal refinado aparecen entre los tres primeros, déjalo para consumo ocasional.",
                cue: "En buenos procesados la lista suele tener 1 a 5 ingredientes reconocibles en cualquier cocina."
              },
              {
                label: "Comprueba el ratio fibra / azúcares añadidos",
                detail: "En panes, cereales y yogures, busca opciones sin azúcares añadidos (≤ 5 g/100 g en productos salados y cereales) y harina integral como primer ingrediente."
              },
              {
                label: "Aprovecha los 'buenos procesados' para ganar tiempo",
                detail: "Verduras congeladas al natural, legumbres cocidas aclaradas, tomate triturado solo con tomate y sal, pescado azul en conserva y frutos secos crudos son aliados directos."
              }
            ]}
            note="La regla 85/15 funciona mejor si los ultraprocesados no viven en tu despensa diaria: lo que compras de forma habitual acaba siendo lo que comes cuando llegas cansado."
          />
          <MythVsEvidenceCard
            title="Rechazar legumbres en bote o verduras congeladas por ser 'procesadas'"
            mythLabel="Miedo mal dirigido"
            myth="«No compro garbanzos cocidos en bote ni brócoli congelado porque he oído que cualquier alimento procesado produce inflamación.»"
            consequence="Terminas pasando demasiado tiempo cocinando o abandonando el hábito por cansancio, y en los días ocupados acabas pidiendo comida rápida ultraprocesada."
            evidenceLabel="Evidencia (Clasificación NOVA)"
            evidence="La evidencia negativa señala a los ultraprocesados industriales (NOVA 4: bollería, refrescos, snacks extruidos, carnes procesadas), no a los alimentos enteros conservados mediante cocción, enlatado simple o ultracongelación."
            explanation="Aclarar las legumbres de bote bajo el grifo elimina buena parte del sodio del líquido de cobertura y te da un plato antiinflamatorio completo en cinco minutos."
            source="Clasificación NOVA (Monteiro et al.) y guías de Harvard T.H. Chan sobre alimentos procesados."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Identifica cuál es el único producto ultraprocesado que entra cada semana en tu cesta por pura inercia y define un sustituto sabroso de alimento real para tu próxima compra."
            ]}
            solutionText="Ejemplo habitual: cambiar las galletas de desayuno o merienda por tostada de pan integral 100 % con aceite de oliva virgen extra y tomate, o por yogur natural con fruta entera y nueces."
            solutionExplanation="Sustituir un único hábito repetitivo de desayuno o merienda recorta cientos de gramos de azúcar libre y harinas refinadas al mes sin esfuerzo mental."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-08" accentColor="green" objective="Diferenciar ultraprocesados proinflamatorios de procesados mínimos útiles." />

          {/* CAP 09 */}
          <h2 id="picos-glucemicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-600 shrink-0" /> 9. Picos glucémicos frecuentes e impacto sobre estrés oxidativo
          </h2>
          <p>
            Que la glucosa sanguínea suba suavemente después de comer es completamente fisiológico y sano: así es como tus tejidos reciben energía. No necesitas llevar un monitor continuo de glucosa si eres una persona sana ni entrar en pánico ante cualquier oscilación normal. Lo que sí genera <strong>estrés oxidativo</strong> y fatiga vespertina son las montañas rusas repetidas a diario: desayunar zumo de fruta azucarado con pan blanco, merendar bollería en ayunas y cenar grandes cargas de almidones refinados sin verdura ni proteína que los acompañe.
          </p>
          <p>
            Para evaluar con criterio el impacto real de un carbohidrato conviene ir un paso más allá del Índice Glucémico (IG) y mirar la <strong>Carga Glucémica (CG)</strong>, que considera tanto la velocidad de absorción como la cantidad real de carbohidratos presentes en tu ración. Por eso una ración de sandía o zanahoria cocida, pese a tener un IG moderado-alto, produce una carga glucémica baja gracias a su altísimo contenido en agua, mientras que un vaso grande de refresco o un bocadillo de pan refinado disparan la carga real.
          </p>
          <p>
            Además de elegir carbohidratos con su fibra intacta (legumbres, avena, fruta entera, tubérculos con piel), dispones de dos herramientas gratuitas y respaldadas en ensayos clínicos: el <strong>orden de ingesta en el plato</strong> (empezar por la porción vegetal con fibra, seguir con proteína y grasa virgen y dejar los almidones para el final) y una <strong>caminata tranquila de 10 a 15 minutos tras la comida principal</strong>, durante la cual el músculo capta glucosa de forma directa.
          </p>
          <FormulaCard
            title="Carga Glucémica (CG) real de una ración"
            accentColor="green"
            formula="Carga Glucémica = (Índice Glucémico × gramos de carbohidratos disponibles) / 100"
            variables={[
              { symbol: "IG", label: "Velocidad con la que el carbohidrato eleva la glucosa (escala 0–100)." },
              { symbol: "CH disponibles", label: "Carbohidratos totales de la porción menos su fibra dietética (en gramos)." },
              { symbol: "CG ≤ 10", label: "Carga glucémica baja: respuesta suave y estable." },
              { symbol: "CG ≥ 20", label: "Carga glucémica alta: conviene acompañarla siempre de fibra, proteína y grasa sana." }
            ]}
            example={{
              title: "Comparativa real: 150 g de lentejas cocidas frente a 80 g de pan blanco",
              inputs: ["Lentejas: IG ~30, 20 g CH disp.", "Pan blanco: IG ~75, 40 g CH disp."],
              calculation: "Lentejas = (30 × 20) / 100 = 6 (Carga baja)\nPan blanco = (75 × 40) / 100 = 30 (Carga alta)",
              result: "Lentejas CG 6 (energía estable) vs. Pan blanco CG 30 (pico 5 veces mayor)"
            }}
            takeaway="Acompañar siempre los almidones de verduras, proteína y AOVE reduce la respuesta glucémica real del plato entero."
          />
          <ProtocolCard
            title="Secuencia del plato para una energía estable sin contar calorías"
            subtitle="Tres pasos simples en tus comidas principales para suavizar picos y evitar hambre a las dos horas."
            duration="En cada comida principal"
            intensity="Hábito sin fricción"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "1. Abre la comida con vegetales ricos en fibra",
                detail: "Un bol pequeño de ensalada con vinagreta de AOVE, crema de verduras o verduras salteadas crea una matriz viscosa que ralentiza el vaciado gástrico.",
                cue: "Incluso un chorrito de vinagre en la ensalada suaviza ligeramente la respuesta glucémica posterior."
              },
              {
                label: "2. Continúa con la proteína y la grasa saludable",
                detail: "Pescado azul, legumbres, huevos, tofu o aves cocinadas con aceite virgen estimulan hormonas de saciedad antes de llegar al almidón."
              },
              {
                label: "3. Deja el pan, el arroz o la fruta para el tramo final",
                detail: "No hace falta eliminar carbohidratos enteros: tomarlos arropados por fibra y proteína evita el bajón de energía de media tarde."
              },
              {
                label: "4. Muévete 10 minutos al terminar",
                detail: "Recoger la cocina de pie y dar un paseo suave tras comer activa transportadores musculares de glucosa con mínimo esfuerzo."
              }
            ]}
            note="Esta pauta es especialmente útil en el desayuno: cambiar zumo + pan blanco por huevos o yogur natural con avena, fruta entera y nueces transforma tu energía matinal."
          />
          <MythVsEvidenceCard
            title="Evitar la fruta entera por miedo a su fructosa natural"
            mythLabel="Miedo extendido en redes"
            myth="«He dejado de comer manzana, plátano y arándanos porque tienen fructosa y cualquier azúcar produce picos inflamatorios.»"
            consequence="Al eliminar la fruta entera pierdes vitamina C, potasio, pectina fermentable y antocianinas protectoras, empeorando el perfil antioxidante de tu dieta."
            evidenceLabel="Evidencia epidemiológica y clínica"
            evidence="La fruta entera viene encapsulada en matriz celular, agua y fibra que frenan su absorción. Consumir 2–3 piezas diarias se asocia consistentemente con menores marcadores inflamatorios y menor riesgo de diabetes tipo 2. Lo que conviene limitar son los zumos industriales y bebidas azucaradas."
            explanation="Masticar una naranja entera no produce la misma respuesta metabólica ni saciedad que beber en diez segundos el zumo exprimido de cuatro naranjas."
            source="Metaanálisis BMJ sobre consumo de fruta entera frente a zumos y riesgo metabólico."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Durante los próximos tres días, empieza tu comida y tu cena por la ración vegetal antes de probar el pan o el arroz, y añade un paseo tranquilo de 10 minutos tras la comida más copiosa."
            ]}
            solutionText="Observa tu nivel de somnolencia a las 16:00 y tu apetito a media tarde durante esos tres días frente a un día habitual: la combinación de fibra inicial + paseo corto suele estabilizar ambos de inmediato."
            solutionExplanation="Comprobar el efecto en tu propia energía diaria consolida el hábito mucho mejor que cualquier gráfico teórico."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-09" accentColor="green" objective="Suavizar oscilaciones glucémicas con orden de comida, proteína y fibra." />

          {/* CAP 10 */}
          <h2 id="proteinas-antiinflamatorias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-green-600 shrink-0" /> 10. Proteínas antiinflamatorias: pescado azul, legumbres y frutos secos
          </h2>
          <p>
            A la hora de modular la inflamación importa tanto la cantidad adecuada de proteína —imprescindible para sostener masa muscular, anticuerpos y saciedad— como el <strong>&quot;paquete nutricional&quot;</strong> que la acompaña. No produce el mismo impacto metabólico obtener 25 gramos de proteína a partir de un plato de lentejas con verduras o unas sardinas al horno que obtenerlos de salchichas industriales, bacon o fiambres cargados de sodio, grasas saturadas y nitritos.
          </p>
          <p>
            Las proteínas con mejor perfil antiinflamatorio en ensayos clínicos combinan aminoácidos de calidad con fibra prebiótica, polifenoles o ácidos grasos insaturados: <strong>legumbres</strong> (lentejas, garbanzos, alubias, soja, tofu y tempeh), <strong>pescado azul pequeño</strong> bajo en mercurio (sardina, caballa, boquerón, trucha, salmón), <strong>frutos secos y semillas</strong>, junto con huevos, aves frescas sin piel y lácteos fermentados naturales si los toleras bien.
          </p>
          <p>
            Organizar tus 14 comidas y cenas semanales con una rotación equilibrada evita caer en la monotonía del filete a la plancha todos los días y reduce de manera natural la carne procesada a un consumo estrictamente ocasional (0 a 1 vez por semana), en línea con las recomendaciones de la Organización Mundial de la Salud y las sociedades cardiovasculares.
          </p>
          <ProtocolCard
            title="Rotación semanal equilibrada de proteínas limpias (14 platos principales)"
            subtitle="Una distribución sencilla para cubrir proteína, fibra y omega-3 sin encarecer la compra."
            duration="Plan de 7 días"
            intensity="Base semanal"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "4 comidas basadas en legumbres o derivados de soja",
                detail: "Estofado de lentejas, ensalada de garbanzos, salteado de tofu con brócoli o alubias con verduras.",
                cue: "Aportan proteína, fibra fermentable y un coste mínimo por ración."
              },
              {
                label: "4 comidas de pescado (al menos 2–3 de pescado azul pequeño)",
                detail: "Alterna sardinas, caballa, boquerones, trucha o salmón con pescado blanco suave como merluza o bacalao."
              },
              {
                label: "3 comidas centradas en huevos o lácteos fermentados",
                detail: "Tortilla de verduras, revuelto con espinacas y setas, huevos cocidos en ensalada o bol salado con yogur natural."
              },
              {
                label: "3 comidas de aves frescas sin piel (y carnes procesadas ≤ 0–1)",
                detail: "Pollo o pavo fresco guisado o al horno con hierbas aromáticas, reservando embutidos y carnes rojas procesadas para ocasiones esporádicas."
              }
            ]}
            note="Si sigues alimentación vegetariana o vegana, amplía legumbres, tofu, tempeh, seitán o frutos secos repartiendo proteína en todas las comidas y asegurando vitamina B12."
          />
          <MythVsEvidenceCard
            title="Sustituir carne fresca por fiambre de pavo industrial creyendo que es igual"
            mythLabel="Trampa de etiqueta 'light'"
            myth="«He dejado la carne roja y ahora ceno todos los días pechuga de pavo en lonchas porque es baja en grasa y saludable.»"
            consequence="Muchos fiambres de pavo o pollo comerciales contienen solo un 55–70 % de carne real, acompañados de almidones, azúcares añadidos, exceso de sal y conservantes nitritos: siguen clasificándose como carne procesada."
            evidenceLabel="Alternativa real y práctica"
            evidence="Prioriza legumbres, huevo cocido, conservas de sardina o caballa al natural y pechuga fresca asada en casa el domingo con hierbas y limón para filetear y usar en tostadas o ensaladas toda la semana."
            explanation="Cocinar una pieza fresca en el horno lleva 25 minutos sin atención y te entrega proteína real sin aditivos innecesarios."
            source="Clasificación IARC/OMS sobre carnes procesadas y guías de cardiología preventiva."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Planifica tus próximas cuatro comidas principales alternando al menos dos platos de legumbre y una ración de pescado azul pequeño bajo en mercurio."
            ]}
            solutionText={"• Comida 1: Lentejas estofadas con zanahoria, puerro, cúrcuma y comino.\n• Comida 2: Sardinas al horno con limón, ajo, romero y ensalada de tomate.\n• Comida 3: Garbanzos salteados con espinacas y huevo escalfado.\n• Comida 4: Pechuga de pollo marinada con orégano y verduras al vapor."}
            solutionExplanation="Alternar proteína vegetal y marina durante la semana mejora la saciedad, el perfil lipídico y el presupuesto familiar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Intestino, Especias y Proteína"
            question="¿Qué combinación práctica apoya mejor a la microbiota intestinal y la regulación inflamatoria sin gastar de más?"
            options={[
              "Aumentar gradualmente legumbres, avena, verduras cocinadas suavemente con especias y alternar pescado azul pequeño con huevos y aves",
              "Tomar megadosis de cúrcuma en cápsulas junto a carnes procesadas diarias",
              "Pasar bruscamente de cero fibra a 50 g en un día",
              "Eliminar todas las frutas por su fructosa natural"
            ]}
            correctIndex={0}
            explanation="Correcto: progresión suave de fibra fermentable, especias culinarias en comida entera y proteínas variadas."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-10" accentColor="green" objective="Equilibrar fuentes de proteína priorizando legumbres y pescados pequeños." />

          {/* CAP 11 */}
          <h2 id="mitos-exclusiones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-green-600 shrink-0" /> 11. Lácteos, gluten y solanáceas: evidencia real frente a mitos de exclusión
          </h2>
          <p>
            Si buscas &quot;dieta antiinflamatoria&quot; en redes sociales, es habitual tropezar con listas prohibidas casi idénticas que tachan de golpe el gluten, todos los lácteos, los tomates, los pimientos, las berenjenas, las patatas, los huevos y hasta las legumbres. Aunque esas prohibiciones suenan contundentes y fáciles de viralizar, la evidencia clínica en población general sin patología diagnosticada contradice la mayoría de esas exclusiones masivas.
          </p>
          <p>
            En personas sin celiaquía, alergia al trigo ni sensibilidad no celíaca evaluada por un médico, los <strong>cereales integrales</strong> se asocian consistentemente con menor PCR-us y menor riesgo cardiovascular gracias a su fibra y minerales. Algo similar ocurre con los <strong>lácteos fermentados naturales</strong> (yogur sin azúcar y kéfir), cuyo efecto sobre marcadores inflamatorios en ensayos clínicos resulta neutro o ligeramente favorable, mientras que las <strong>solanáceas</strong> (tomate, pimiento, berenjena) son ricas en licopeno, vitamina C y potasio.
          </p>
          <p>
            Retirar grupos enteros de alimentos nutritivos sin motivo clínico no es inocuo: empobrece la diversidad de tu microbiota, encarece la compra, aumenta el estrés social en comidas compartidas y empuja a muchas personas hacia ultraprocesados etiquetados &quot;sin gluten&quot; o &quot;sin lactosa&quot; que son nutricionalmente mucho peores que el alimento original. La retirada solo se justifica ante un diagnóstico médico o una prueba estructurada y supervisada por un profesional.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Alimento Demonizado</th>
                  <th className="p-3.5">Evidencia en Personas Sanas</th>
                  <th className="p-3.5">Cuándo Sí Retirar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Gluten / Cereales Integrales</td><td className="p-3.5">Los granos enteros se asocian con menor inflamación y mejor salud cardiovascular</td><td className="p-3.5">Celiaquía, alergia al trigo o sensibilidad clínica confirmada</td></tr>
                <tr><td className="p-3.5 font-bold">Yogur Natural y Kéfir</td><td className="p-3.5">Fermentados lácteos sin azúcar muestran efecto neutro o favorable</td><td className="p-3.5">Alergia a proteína láctea o intolerancia sintomática marcada</td></tr>
                <tr><td className="p-3.5 font-bold">Tomate, Pimiento y Berenjena</td><td className="p-3.5">Ricos en licopeno, polifenoles, vitamina C y potasio</td><td className="p-3.5">Alergia confirmada o reflujo gastroesofágico individual específico</td></tr>
                <tr><td className="p-3.5 font-bold">Legumbres (lectinas)</td><td className="p-3.5">El remojo y la cocción inactivan las lectinas; perfil altamente protector</td><td className="p-3.5">Alergia específica o adaptación temporal en brotes digestivos con especialista</td></tr>
              </tbody>
            </table>
          </div>
          <MythVsEvidenceCard
            title="Cambiar comida entera tolerada por ultraprocesados 'sin gluten y sin lactosa'"
            mythLabel="Trampa del halo saludable"
            myth="«He eliminado el pan de centeno y el yogur natural para desinflamarme, y ahora compro galletas y magdalenas industriales sin gluten ni lactosa.»"
            consequence="Muchos productos industriales 'sin X' compensan la falta de estructura con almidones refinados, azúcares añadidos y grasas de baja calidad, generando mayor pico glucémico y menos fibra."
            evidenceLabel="Criterio clínico basado en evidencia"
            evidence="Si toleras bien los cereales integrales y los lácteos fermentados naturales, no necesitas retirarlos. Y si cuentas con diagnóstico médico que exige evitarlos, sustitúyelos por alimentos naturalmente libres de ellos (patata, arroz integral, avena certificada, legumbres, frutos secos y fruta entera)."
            explanation="Una etiqueta 'sin gluten' jamás convierte un ultraprocesado azucarado en un alimento antiinflamatorio."
            source="Revisiones sistemáticas sobre lácteos, granos integrales y marcadores inflamatorios (Advances in Nutrition / AJCN)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Revisa si llevas meses evitando algún alimento entero nutritivo (como tomates, yogur natural o pan integral) por un vídeo viral y anota si algún médico te indicó retirarlo realmente."
            ]}
            solutionText="Si sospechas que un alimento concreto te produce síntomas repetidos, lleva un registro sencillo de comida y síntomas durante 2 semanas y compártelo con tu médico o nutricionista antes de eliminar grupos enteros por tu cuenta."
            solutionExplanation="Eliminar restricciones sin base clínica amplía tu variedad vegetal, baja el coste de tu compra y devuelve tranquilidad a tu mesa."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-11" accentColor="green" objective="Descartar restricciones innecesarias distinguiendo mito digital de diagnóstico." />

          {/* CAP 12 */}
          <h2 id="tecnicas-culinarias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Flame className="w-8 h-8 text-green-600 shrink-0" /> 12. Técnicas culinarias que reducen compuestos proinflamatorios (AGEs)
          </h2>
          <p>
            El impacto inflamatorio de un alimento no depende únicamente de lo que compras en el mercado, sino también de <strong>cómo lo cocinas en casa</strong>. Cuando sometes carnes, pescados grasos o alimentos ricos en proteínas y grasas a temperaturas secas muy elevadas —como freír en aceite humeante, dorar en exceso a la plancha o carbonizar en la parrilla— se multiplican los <strong>productos finales de glicación avanzada (AGEs)</strong>, compuestos prooxidantes que, consumidos de forma frecuente, se asocian con rigidez vascular y mayor señal inflamatoria.
          </p>
          <p>
            La buena noticia es que cambiar la técnica culinaria reduce la formación de AGEs hasta en más de la mitad sin perder placer gastronómico. Las <strong>cocciones húmedas y a temperatura controlada</strong> —vapor, guiso tradicional, estofado a fuego lento, escalfado, papillote y horno medio entre 160 y 180 °C— mantienen el agua dentro del alimento y frenan las reacciones agresivas de tostado extremo.
          </p>
          <p>
            Otro recurso sencillo con respaldo experimental es el <strong>marinado ácido y aromático</strong>: macerar pescado, pollo o tofu durante 20–30 minutos con zumo de limón o vinagre, aceite de oliva virgen extra, ajo y hierbas como romero o tomillo reduce drásticamente la generación de AGEs y aminas heterocíclicas incluso cuando luego los pasas por el horno o la sartén.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Método Culinario</th>
                  <th className="p-3.5">Carga Relativa de AGEs</th>
                  <th className="p-3.5">Recomendación Práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Vapor, Guiso, Estofado, Escalfado</td><td className="p-3.5">Baja</td><td className="p-3.5">Base semanal principal para verduras, legumbres, pescados y aves</td></tr>
                <tr><td className="p-3.5 font-bold">Horno Medio (160–180 °C) / Papillote</td><td className="p-3.5">Moderada</td><td className="p-3.5">Combinar con marinado ácido de limón o vinagre y hierbas frescas</td></tr>
                <tr><td className="p-3.5 font-bold">Barbacoa Carbonizada / Fritura Reutilizada</td><td className="p-3.5">Alta</td><td className="p-3.5">Reservar para ocasiones puntuales retirando siempre las zonas negras</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Protocolo de cocina limpia baja en AGEs"
            subtitle="Cuatro ajustes de fogón que protegen grasas y proteínas sin sacrificar sabor."
            duration="Cada vez que cocinas"
            intensity="Aplicación directa"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Marina proteínas 20–30 minutos en medio ácido",
                detail: "Mezcla zumo de limón o vinagre de manzana con AOVE, ajo picado y romero o pimentón dulce antes de hornear o saltear.",
                cue: "La acidez frena la formación de AGEs y deja las carnes y pescados mucho más jugosos."
              },
              {
                label: "Usa cocciones húmedas como rutina entre semana",
                detail: "Prioriza guisos de legumbres, cremas, estofados suaves, papillote de pescado y verduras al vapor."
              },
              {
                label: "Controla la temperatura del aceite y el horno",
                detail: "Cocina a fuego medio constante (≤ 180 °C en horno) y evita que la sartén humee antes de añadir los ingredientes."
              },
              {
                label: "Retira costras quemadas y no reutilices aceite frito",
                detail: "Si un borde de tostada o parrilla se ennegrece, recórtalo antes de comer; el sabor amargo carbonizado es señal de degradación térmica."
              }
            ]}
            note="El AOVE resiste sorprendentemente bien el cocinado doméstico a fuego medio gracias a su ácido oleico y sus antioxidantes naturales."
          />
          <MythVsEvidenceCard
            title="Sellar todo a fuego máximo hasta que el aceite humee"
            mythLabel="Costumbre de cocina rápida"
            myth="«Caliento la sartén al máximo hasta que el aceite echa humo para cocinar el filete en dos minutos y dejarlo bien tostado por fuera.»"
            consequence="Cuando el aceite alcanza su punto de humo se degrada generando aldehídos irritantes, destruye sus polifenoles protectores y dispara los AGEs en la superficie de la carne."
            evidenceLabel="Técnica culinaria saludable"
            evidence="Trabaja a fuego medio estable; si la sartén humea, apártala unos segundos antes de añadir el alimento. Para lograr sabor profundo sin quemar, apoya la cocción en sofritos suaves, especias y marinados ácidos."
            explanation="El control térmico conserva la jugosidad natural del alimento y evita ingerir compuestos oxidados a diario."
            source="Uribarri et al. (Journal of the American Dietetic Association) — Guía práctica sobre AGEs dietéticos."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Prepara esta semana un pescado o pechuga al horno a 170 °C en papillote o bandeja tras marinarlo 20 minutos con limón, AOVE, ajo y romero."
            ]}
            solutionText="Hornear a 170 °C con marinado ácido y verduras cortadas en la misma bandeja te da una cena completa, sabrosa y con una fracción mínima de compuestos oxidantes."
            solutionExplanation="Mejoras simultáneamente el perfil saludable del plato y la limpieza de tu cocina."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-12" accentColor="green" objective="Aplicar métodos de cocción suave y marinado que reducen sustancias oxidantes." />

          {/* CAP 13 */}
          <h2 id="bebidas-evidencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-green-600 shrink-0" /> 13. Bebidas habituales: té verde, café filtrado, agua e impacto del alcohol
          </h2>
          <p>
            Muchas personas cuidan con esmero lo que ponen en el plato y pasan por alto que las <strong>bebidas cotidianas</strong> representan tanto una de las mayores fuentes dietéticas de polifenoles como uno de los vehículos más rápidos de azúcares libres y toxinas metabólicas. Un refresco azucarado o un café con siropes aporta energía líquida sin saciedad que eleva la glucosa en minutos.
          </p>
          <p>
            En el extremo protector, el <strong>agua</strong> como bebida principal, el <strong>té verde o matcha</strong> (rico en catequinas como la EGCG), las infusiones de hierbas (jengibre, manzanilla, hibisco, rooibos) y el <strong>café filtrado o espresso sin azúcar</strong> (rico en ácidos clorogénicos) se asocian en amplios estudios observacionales con menor inflamación y mejor salud metabólica en adultos sanos, siempre que respeten tu tolerancia digestiva y se consuman con margen suficiente antes de dormir.
          </p>
          <p>
            Mención aparte merece el <strong>alcohol</strong>. Durante años se difundió la idea de que una copa diaria de vino tinto protegía el corazón gracias al resveratrol. Sin embargo, las revisiones epidemiológicas modernas con mejor control de sesgos y la postura actual de la Organización Mundial de la Salud son claras: no existe un nivel de consumo de alcohol completamente inocuo. Incluso cantidades moderadas habituales irritan la mucosa intestinal, fragmentan la arquitectura del sueño profundo y elevan a largo plazo determinados riesgos oncológicos y vasculares.
          </p>
          <ProtocolCard
            title="Semáforo práctico de hidratación y bebidas diarias"
            subtitle="Ordena lo que bebes cada día para sumar polifenoles sin sumar alcohol ni azúcares líquidos."
            duration="A lo largo del día"
            intensity="Hábito diario"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Base diaria (Verde): agua, té verde, infusiones y café solo",
                detail: "Mantén una botella o jarra de agua visible y disfruta 1–3 tazas de té verde, infusiones o café filtrado sin jarabes azucarados.",
                cue: "Para no afectar tu descanso, procura tomar la última cafeína al menos 8–10 horas antes de acostarte."
              },
              {
                label: "Uso ocasional (Ámbar): agua con gas, bebidas vegetales sin azúcar y café con leche natural",
                detail: "Aportan variedad agradable; revisa en bebidas vegetales que no lleven azúcar añadido ni aceites refinados."
              },
              {
                label: "Limitar al máximo (Rojo): refrescos, bebidas energéticas y alcohol habitual",
                detail: "Sustituye la cerveza o copa automática de entre semana por infusión fría con limón, agua con gas y menta o kombucha baja en azúcar."
              }
            ]}
            note="Si tomas té verde junto a comidas ricas en hierro vegetal y tienes tendencia a ferritina baja, sepáralo 45–60 minutos de la comida principal."
          />
          <MythVsEvidenceCard
            title="Justificar beber vino o cerveza cada noche 'por los polifenoles'"
            mythLabel="Mito cultural persistente"
            myth="«Bebo una copa de vino tinto en cada cena porque el resveratrol es antiinflamatorio y protege el corazón.»"
            consequence="El etanol fragmenta el sueño profundo, altera la permeabilidad intestinal, aporta calorías vacías y eleva la tensión arterial y el riesgo oncológico a largo plazo."
            evidenceLabel="Consenso médico actualizado"
            evidence="La OMS y revisiones en The Lancet concluyen que el menor riesgo se obtiene reduciendo o evitando el alcohol habitual. Para obtener resveratrol y flavonoides sin etanol, consume uvas enteras, arándanos, frutos rojos, té verde y aceite de oliva virgen extra."
            explanation="La pequeña cantidad de resveratrol presente en una copa de vino jamás compensa el impacto fisiológico del alcohol consumido a diario."
            source="Organización Mundial de la Salud (OMS, 2023) y Global Burden of Disease (The Lancet)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Prepara hoy una jarra de té verde o infusión de hibisco con rodajas de limón y hojas de menta y déjala fría en la nevera para tus tardes de esta semana."
            ]}
            solutionText="Cuando llegas cansado a casa y abres la nevera, tener ya lista una bebida fría, aromática y sin alcohol ni azúcar reduce drásticamente el consumo automático de refrescos o cerveza."
            solutionExplanation="Preparar el entorno visual en la nevera funciona mucho mejor que confiar en la fuerza de voluntad al final del día."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-13" accentColor="green" objective="Alinear hidratación diaria con bebidas ricas en polifenoles y reducción de alcohol." />

          {/* CAP 14 */}
          <h2 id="estilo-vida-integral" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-600 shrink-0" /> 14. Sueño, ejercicio y estrés: por qué la comida sola no basta
          </h2>
          <p>
            Tu sistema inmunitario no escucha únicamente lo que ocurre en el aparato digestivo; integra señales procedentes del cerebro, los músculos y tu reloj circadiano. Por eso, incluso una alimentación impecable queda limitada si duermes de forma crónica menos de seis horas, pasas diez horas sentado sin pausas o vives bajo un estrés sostenido sin vías reales de descarga.
          </p>
          <p>
            La ciencia del ejercicio ha revelado un mecanismo fascinante: el músculo esquelético en contracción actúa como un órgano endocrino que libera <strong>miocinas</strong> con señalización antiinflamatoria. Caminar a paso vivo a diario y realizar dos o tres sesiones semanales de entrenamiento de fuerza moderado mejora la sensibilidad a la insulina, reduce la grasa visceral metabólicamente activa y calma la inflamación basal de todo el organismo.
          </p>
          <p>
            De manera paralela, dormir entre siete y ocho horas en horarios razonablemente estables permite regular el eje del cortisol y los ciclos de reparación tisular. Bastan unas pocas noches seguidas de privación de sueño para elevar marcadores inflamatorios circulantes, aumentar la percepción del dolor y disparar el deseo de ultraprocesados al día siguiente por alteración de las hormonas del apetito (leptina y grelina).
          </p>
          <ProtocolCard
            title="Sinergia de los 4 pilares antiinflamatorios en una semana real"
            subtitle="Cómo multiplicar el efecto de tu alimentación apoyándola con descanso, movimiento y calma."
            duration="Hábitos semanales"
            intensity="Enfoque integral"
            accentColor="green"
            interactive={true}
            steps={[
              {
                label: "Plato rico en plantas, fibra y AOVE",
                detail: "Asegura verduras en comida y cena, 3–4 raciones de legumbres y 2–3 de pescado azul a la semana."
              },
              {
                label: "Movimiento diario + 2–3 sesiones de fuerza",
                detail: "Camina a paso ligero todos los días (≥ 30 min acumulados) y trabaja grandes grupos musculares dos o tres veces por semana para liberar miocinas protectoras.",
                cue: "Rompe los bloques largos de silla levantándote 2–3 minutos cada hora."
              },
              {
                label: "Ventana estable de sueño (7–8 horas)",
                detail: "Cena al menos 2–3 horas antes de acostarte, reduce pantallas brillantes la última hora y mantén una hora de despertar parecida toda la semana."
              },
              {
                label: "Micro-pausas reales para regular el estrés",
                detail: "Dedica 5 minutos diarios a respiración lenta con exhalación alargada, paseo al aire libre sin teléfono o conversación tranquila con personas cercanas."
              }
            ]}
            note="Cuando los cuatro pilares trabajan juntos, ninguno tiene que ser perfecto: el 80 % de constancia en los cuatro rinde mucho más que el 100 % obsesivo solo en la comida."
          />
          <MythVsEvidenceCard
            title="Obsesionarse con ingredientes orgánicos costosos durmiendo cinco horas"
            mythLabel="Foco desequilibrado"
            myth="«Busco arándanos silvestres ecológicos y sal especial mientras duermo cinco horas y media mirando el móvil hasta medianoche y no entreno nada.»"
            consequence="La privación crónica de sueño y el sedentarismo elevan citocinas proinflamatorias, empeoran el control glucémico y aumentan la sensibilidad al dolor, anulando gran parte del esfuerzo en cocina."
            evidenceLabel="Prioridad biológica real"
            evidence="Dormir 7–8 horas regulares, caminar cada día, entrenar fuerza dos veces por semana y comer alimentos enteros convencionales y accesibles genera una reducción mucho mayor de la carga inflamatoria que cualquier dieta gourmet sin descanso."
            explanation="El sueño reparador y la contracción muscular son dos de los moduladores inmunológicos más potentes y gratuitos disponibles."
            source="Revisiones clínicas sobre privación de sueño, miocinas musculares e inflamación sistémica (Nature Reviews Immunology)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Elige un único ajuste fuera del plato para esta semana que potencie tu alimentación (por ejemplo: 20 minutos diarios de caminata exterior o apagar pantallas 30 minutos antes de dormir)."
            ]}
            solutionText="Combinar una cena sencilla y temprana (2–3 horas antes de acostarte) con una caminata vespertina de 20 minutos suele mejorar la profundidad del sueño nocturno desde la primera semana."
            solutionExplanation="Un organismo descansado regula mejor el apetito, la glucosa y la respuesta inmunitaria al día siguiente."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Mitos, Cocción y Contexto"
            question="¿Qué práctica cotidiana ayuda más a reducir compuestos oxidantes e inflamatorios sin caer en restricciones absurdas?"
            options={[
              "Cocinar a calor medio/vapor con hierbas y marinados ácidos, conservar alimentos enteros tolerados y combinar alimentación rica en plantas con movimiento y sueño suficiente",
              "Prohibir tomates, gluten y lácteos sin diagnóstico mientras consumes bollería 'sin gluten'",
              "Chamuscar la carne a fuego máximo hasta dejarla carbonizada",
              "Beber vino a diario para obtener antioxidantes"
            ]}
            correctIndex={0}
            explanation="Correcto: cocción amable, variedad vegetal tolerada y sinergia con descanso y ejercicio."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-14" accentColor="green" objective="Integrar descanso y ejercicio muscular junto a la alimentación antiinflamatoria." />

          {/* CAP 15 */}
          <h2 id="menu-semanal-economico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-green-600 shrink-0" /> 15. Menú semanal antiinflamatorio realista y económico
          </h2>
          <p>
            Uno de los mayores frenos para adoptar una nutrición antiinflamatoria es creer que exige comprar en tiendas especializadas caras o cocinar recetas de quince ingredientes distintos cada día. La realidad del mercado es justo la opuesta: algunos de los alimentos con mayor respaldo antiinflamatorio —lentejas, garbanzos, avena integral, repollo, cebolla, zanahoria, espinacas congeladas, huevos y sardinas o caballa en conserva— están entre los más económicos por ración de todo el supermercado.
          </p>
          <p>
            El secreto de las personas que mantienen este patrón todo el año sin gastar de más ni agobiarse es la <strong>estructura modular repetible</strong>. En lugar de inventar 21 platos distintos cada semana, dominas 2 opciones de desayuno, 4–5 bases de comida y 4 cenas rápidas, y vas rotando las verduras de temporada y las especias para cambiar el sabor sin complicar tu compra.
          </p>
          <p>
            Dedicar 60 a 90 minutos un día del fin de semana a dejar cocida una olla de legumbres o cereales integrales, lavar verdura de hoja y asar una bandeja de hortalizas con aceite de oliva virgen extra elimina la improvisación entre semana, que es justo el momento en que suele entrar la comida rápida.
          </p>
          <EditorialTemplateCard
            title="Menú modular semanal económico (estructura base repetible)"
            category="Menú semanal"
            accentColor="green"
            template={`DESAYUNOS (elige y alterna 2):
• Avena integral con yogur natural o bebida de soja sin azúcar, fruta de temporada, canela de Ceilán y puñado de nueces.
• Tostada de pan integral 100 % con AOVE, tomate rallado y huevo a la plancha (o humus casero) + café solo o té verde.

COMIDAS PRINCIPALES (rotación de lunes a domingo):
• 2 días de legumbre guisada o en ensalada (lentejas con verduras y cúrcuma; garbanzos con espinacas y comino).
• 2 días de pescado azul pequeño (sardinas o caballa al horno/conserva con ensalada completa y patata cocida enfriada).
• 2 días de ave fresca o tofu salteado con brócoli, pimiento, cebolla morada y arroz integral o quinoa.
• 1 día flexible o comida social disfrutada con tranquilidad (regla 85/15).

CENAS LIGERAS (10–15 minutos):
• Crema de verduras (calabaza, puerro o calabacín con jengibre) + 2 huevos cocidos o tortilla francesa.
• Sartén rápida de espinacas congeladas, ajo, garbanzos aclarados y pimentón dulce con AOVE.
• Ensalada tibia de lombarda, zanahoria, aguacate, nueces y caballa al natural.`}
            usageTip="Cambia las verduras cada mes según lo que esté de temporada y más barato en tu mercado local: mantienes la estructura intacta y ahorras."
          />
          <MythVsEvidenceCard
            title="Comprar veinte ingredientes exóticos para una sola receta viral"
            mythLabel="Error de planificación"
            myth="«El domingo compré catorce ingredientes raros para probar una receta antiinflamatoria de redes, gasté el doble y el martes acabé pidiendo pizza por cansancio.»"
            consequence="La complejidad excesiva arruina el presupuesto, dispara el desperdicio alimentario y hace que abandones el hábito en menos de dos semanas."
            evidenceLabel="Adherencia sostenible"
            evidence="Repetir cuatro o cinco platos base sencillos con doce básicos económicos, rotando verduras de temporada y mezclas de especias, produce beneficios reales durante años."
            explanation="En nutrición preventiva, la constancia sencilla de todos los martes derrota siempre a las recetas espectaculares hechas una vez al trimestre."
            source="Principios de adherencia dietética y nutrición comunitaria (Harvard Health / PREDIMED)."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Redacta tu lista cerrada de 12 básicos antiinflamatorios económicos que nunca falten en tu compra semanal."
            ]}
            solutionText="Lista base de 12 artículos: 1) Aceite de oliva virgen extra, 2) Cebolla y ajo, 3) Brócoli o repollo/lombarda, 4) Espinacas congeladas, 5) Tomate y zanahoria, 6) Lentejas, 7) Garbanzos, 8) Sardinas o caballa, 9) Huevos, 10) Copos de avena integral, 11) Fruta de temporada, 12) Nueces al natural."
            solutionExplanation="Con esos doce básicos cubres más del 80 % de tus comidas de la semana a un coste muy contenido."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Sostenibilidad Económica"
            question="¿Cuál es la mejor manera de sostener una alimentación antiinflamatoria todo el año sin arruinar tu presupuesto?"
            options={[
              "Basar el menú en legumbres, verduras locales y congeladas, huevos, pescado azul pequeño, avena, fruta entera y AOVE con recetas simples repetibles",
              "Comprar suplementos y polvos orgánicos importados cada semana",
              "Cambiar por completo cada receta cada día con ingredientes exóticos",
              "Hacer ayunos extremos tras días sociales"
            ]}
            correctIndex={0}
            explanation="Correcto: alimentos básicos enteros, asequibles y rotaciones sencillas son la clave del éxito a largo plazo."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-15" accentColor="green" objective="Consolidar un menú semanal sencillo, asequible y sostenible en cualquier rutina." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-green-600 shrink-0" /> 6 Plantillas y Guías Prácticas Anti-inflamatorias
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas listas para copiar en tus notas, imprimir o pegar en la nevera para aplicar diversidad vegetal, compra económica, rotación proteica, cocciones limpias y seguimiento integral semana a semana.
          </p>

          <EditorialTemplateCard
            title="1. Registro semanal de diversidad vegetal (meta ≥ 25 plantas)"
            category="Herramienta práctica • Nivel inicial"
            accentColor="green"
            template={`RETO SEMANAL DE DIVERSIDAD VEGETAL (Cada planta distinta cuenta 1 punto; especias y hierbas cuentan 0,25–0,5 pts)

• Verduras y hortalizas (objetivo ≥ 8):
  [ ] Brócoli/col  [ ] Espinaca  [ ] Tomate  [ ] Cebolla  [ ] Ajo  [ ] Zanahoria  [ ] Pimiento  [ ] Lombarda  [ ] Calabacín  [ ] Puerro
• Frutas enteras (objetivo ≥ 4):
  [ ] Manzana  [ ] Arándanos/frutos rojos  [ ] Naranja/mandarina  [ ] Plátano  [ ] Kiwi  [ ] Pera
• Legumbres y granos enteros (objetivo ≥ 5):
  [ ] Lentejas  [ ] Garbanzos  [ ] Frijoles/alubias  [ ] Avena integral  [ ] Arroz integral  [ ] Pan centeno/integral
• Frutos secos, semillas y grasas vegetales (objetivo ≥ 4):
  [ ] Aceite de oliva virgen extra  [ ] Nueces  [ ] Almendras  [ ] Lino molido o chía  [ ] Aguacate
• Hierbas y especias (objetivo ≥ 4):
  [ ] Cúrcuma + pimienta  [ ] Jengibre  [ ] Orégano  [ ] Romero  [ ] Canela de Ceilán  [ ] Comino

TOTAL PLANTAS DISTINTAS ESTA SEMANA: ___ / 25+`}
            usageTip="No necesitas comer 25 plantas en un solo día: anota cada variedad nueva que pruebes de lunes a domingo. Al ver la lista, resulta muy fácil añadir dos o tres ingredientes nuevos en la siguiente compra."
          />

          <EditorialTemplateCard
            title="2. Lista de compra económica antiinflamatoria (12 básicos)"
            category="Guía de compra • Nivel inicial"
            accentColor="green"
            template={`LISTA BASE ECONÓMICA ANTIINFLAMATORIA

GRASAS Y POLIFENOLES:
[ ] Aceite de oliva virgen extra (envase opaco o lata)
[ ] Nueces o almendras al natural (sin sal ni frituras)
[ ] Té verde o infusiones sin azúcar
[ ] Cúrcuma, pimienta negra, orégano y canela de Ceilán

FIBRA Y PREBIÓTICOS:
[ ] Lentejas y garbanzos (secos o en bote de cristal)
[ ] Copos de avena integral (100 % avena)
[ ] Cebolla, ajo y puerro (base de sofritos)
[ ] Patata o arroz integral (para cocer y enfriar 12 h)

VEGETALES Y PROTEÍNA LIMPIA:
[ ] 1 crucífera fresca (brócoli, repollo o lombarda)
[ ] 1 verdura congelada práctica (espinacas, judías verdes o guisantes)
[ ] Pescado azul pequeño (sardinas o caballa fresca / en conserva en AOVE)
[ ] Huevos y yogur natural sin azúcar (si los consumes)`}
            usageTip="Lleva esta lista fija en el móvil y añade únicamente 2 frutas y 2 verduras extra que encuentres en oferta de temporada."
          />

          <EditorialTemplateCard
            title="3. Auditoría semanal de equilibrio de proteínas limpias"
            category="Control semanal • Nivel intermedio"
            accentColor="green"
            template={`AUDITORÍA DE PROTEÍNAS DE LA SEMANA (14 comidas y cenas)

• Legumbres / tofu / tempeh (meta ≥ 4):        [ ] [ ] [ ] [ ]
• Pescado azul pequeño (meta ≥ 2–3):           [ ] [ ] [ ]
• Pescado blanco (meta 1–2):                   [ ] [ ]
• Huevos / lácteos fermentados (meta 3):       [ ] [ ] [ ]
• Aves frescas sin piel (meta 2–3):            [ ] [ ] [ ]
• Carnes procesadas / embutidos (límite ≤ 1):  [ ]

DIAGNÓSTICO RÁPIDO:
→ ¿Cumplí ≥ 3 legumbres y ≥ 2 pescados azules?  [ ] Sí  [ ] Pendiente
→ ¿Superé 2 raciones de embutidos o carnes procesadas?  [ ] No (excelente)  [ ] Sí (ajustar compra)`}
            usageTip="Si detectas que los embutidos se cuelan en las cenas rápidas, deja cocidos 4 huevos y un bote de garbanzos listos cada domingo para reemplazarlos al instante."
          />

          <EditorialTemplateCard
            title="4. Guía rápida de cocina baja en AGEs y marinados ácidos"
            category="Referencia de cocina • Nivel intermedio"
            accentColor="green"
            template={`GUÍA RÁPIDA DE COCCIÓN SUAVE (PEGAR EN LA COCINA)

1. MÉTODOS PRIORITARIOS (lunes a viernes):
   Vapor (3–4 min en crucíferas) • Guisos y estofados • Escalfado • Papillote • Horno medio (160–180 °C)

2. MARINADO ANTI-AGEs EN 30 SEGUNDOS (para pescado, pollo o tofu):
   2 cdas. AOVE + zumo de 1/2 limón (o 1 cda. vinagre) + 1 diente de ajo picado + romero/orégano + pimienta.
   → Reposar 20–30 minutos antes de cocinar.

3. REGLAS DE CONTROL TÉRMICO:
   • Nunca dejar que el aceite humee en la sartén.
   • Retirar zonas carbonizadas o negras en tostadas y parrillas.
   • No reutilizar aceite de frituras repetidas.`}
            usageTip="Usa esta referencia cada vez que vayas a hornear proteínas o preparar barbacoas el fin de semana."
          />

          <EditorialTemplateCard
            title="5. Planificador diario de especias y hierbas culinarias"
            category="Aromas y fitoquímicos • Nivel intermedio"
            accentColor="green"
            template={`CÓMO INTEGRAR ESPECIAS A DIARIO SIN PENSARLO

• DESAYUNO:
  Canela de Ceilán sobre avena, yogur natural, fruta troceada o café.
• COMIDAS Y GUISOS DE LEGUMBRES:
  Cúrcuma + pizca de pimienta negra recién molida + comino + hoja de laurel en el sofrito con AOVE.
• VERDURAS, ENSALADAS Y PESCADOS:
  Mezcla mediterránea (orégano + romero + tomillo) + ajo machacado reposado 10 min + limón.
• TARDE O SOBREMESA:
  Infusión de jengibre fresco rallado con limón o taza de té verde.

NOTA DE SEGURIDAD:
Usar en dosis culinarias habituales; consultar siempre al médico antes de tomar extractos concentrados en cápsulas si tomas medicación.`}
            usageTip="Coloca los 4 o 5 frascos que más usas en primera fila de la despensa para recordarlos en cada plato."
          />

          <EditorialTemplateCard
            title="6. Revisión semanal integrada (Alimentación + Sueño + Movimiento)"
            category="Seguimiento global • Nivel avanzado"
            accentColor="green"
            template={`REVISIÓN DE FIN DE SEMANA (escala orientativa sobre 100 puntos)

1. ALIMENTACIÓN ENTERA (máx. 40 pts):
   Días con base de alimentos enteros + verduras en comida y cena: ___ días × 6 pts (tope 40) = ___ pts
2. DESCANSO REPARADOR (máx. 30 pts):
   Promedio de sueño ≥ 7 horas con horario estable → 30 pts | Entre 6 y 6,9 h → 20 pts | < 6 h → 10 pts = ___ pts
3. MOVIMIENTO Y FUERZA (máx. 30 pts):
   Días con ≥ 30 min de caminata activa o sesión de fuerza: ___ días × 6 pts (tope 30) = ___ pts

PUNTUACIÓN SEMANAL TOTAL: ___ / 100
→ Pilar más bajo esta semana: _______________________
→ Un único ajuste sencillo para el lunes: _______________________`}
            usageTip="No busques 100 puntos cada semana; mantenerte de forma tranquila entre 75 y 90 puntos durante meses genera cambios profundos y sostenibles."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-green-600 shrink-0" /> Glosario de Nutrición Anti-inflamatoria (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="green" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-green-600 shrink-0" /> Preguntas Frecuentes sobre Dieta Anti-inflamatoria
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-green-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes científicas y guías de referencia</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.health.harvard.edu/staying-healthy/foods-that-fight-inflammation" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Harvard Health Publishing — Foods that fight inflammation <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Harvard T.H. Chan School — Patrón de Plato Saludable y grasas <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.who.int/es/news-room/fact-sheets/detail/healthy-diet" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OMS — Alimentación sana y reducción de azúcares y grasas trans <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Lleva este patrón a tu cocina semanal:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/alimentacion-saludable" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-green-600 hover:bg-green-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Alimentación Saludable
                </Link>
                <Link href="/guias/cocina-nutricion-batch" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-green-700 bg-green-100 hover:bg-green-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Cocina Batch
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-04-19" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="nutricion-antiinflamatoria" category="bienestar" />
      </main>
    </div>
  );
}
