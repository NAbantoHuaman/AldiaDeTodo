import Link from 'next/link';
import Image from 'next/image';
import {
  Utensils, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Heart, Flame, Activity, Leaf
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
    "dateModified": "2026-12-06",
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
              <div className="font-black text-white text-base">6 Scripts + Menú</div>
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
            <a href="#proyectos" className="text-green-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Calculadoras y Listas</a>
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
            <strong>Introducción:</strong> Sin inflamación moriríamos ante cualquier infección o corte menor: la respuesta aguda repara tejidos y luego se apaga. El problema moderno aparece con la <strong>inflamación crónica de bajo grado</strong>, una activación inmune sostenida y silenciosa favorecida por sedentarismo, falta de sueño y dietas ultraprocesadas bajas en fibra.
          </p>
          <CodeBlock
            code={`// Comparativa de dos procesos completamente distintos
const inflamacion = {
  aguda: { duracion: "horas a dias", funcion: "reparar herida o infeccion", esNecesaria: true },
  cronicaBajoGrado: { duracion: "meses o años", motor: "exceso calorico pobre, poco descanso, estres", esUtil: false }
};
console.log(inflamacion.aguda.esNecesaria, inflamacion.cronicaBajoGrado.esUtil);`}
            language="javascript"
            title="aguda_vs_cronica.js"
            output="true false"
          />
          <CodeBlock
            code={`// Entender por que 'desinflamarse en 3 dias' es marketing falso
const realidadBiologica = {
  noExiste: "detox magico de fin de semana",
  siExiste: "bajar carga inflamatoria semana a semana durante meses"
};
console.log(realidadBiologica.siExiste);`}
            language="javascript"
            title="realidad_biologica_tiempos.js"
          />
          <MistakeCard
            title="Confundir hinchazón abdominal momentánea de gas con inflamación sistémica grave"
            language="bash"
            wrongCode={`# Comi garbanzos y senti gases -> "Los garbanzos me producen inflamacion cronica"`}
            errorText="La fermentación normal por falta de costumbre a la fibra no equivale a inflamación clínica dañina."
            fixedCode={`# Introducir legumbres en dosis pequeñas progresivas y buena coccion / remojo`}
            explanation="Tu microbiota simplemente necesita adaptación gradual para digerir más fibra."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Distingue por escrito dos hábitos tuyos proinflamatorios modificables (ejemplo: cenar muy tarde con bollería y dormir 5 horas)."
            ]}
            solutionCode={`// Cambiar primero regularidad horaria + 1 racion vegetal diaria es mas efectivo que comprar suplementos.`}
            language="javascript"
            solutionExplanation="Atacar la causa cotidiana genera resultados sostenibles."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-01" accentColor="green" objective="Diferenciar inflamación reparadora aguda de inflamación crónica modulable." />

          {/* CAP 02 */}
          <h2 id="patron-vs-superalimento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-green-600 shrink-0" /> 2. El patrón completo importa más que un solo &apos;superalimento&apos;
          </h2>
          <p>
            <strong>Introducción:</strong> Ningún chupito de jengibre ni cucharada de bayas exóticas compensa una base alimentaria pobre. La evidencia clínica demuestra que el efecto real nace de la sinergia de todo tu patrón semanal: cuántas verduras, legumbres, frutos secos y pescado comes frente a refinados.
          </p>
          <CodeBlock
            code={`// Suma de patron semanal vs ingrediente magico
const impactoReal = {
  chupitoCurcumaSobreDietaMala: 1,
  baseMediterraneaSinSuplementosExoticos: 9
};
console.log("Diferencia relativa:", impactoReal.baseMediterraneaSinSuplementosExoticos);`}
            language="javascript"
            title="patron_vs_superalimento.js"
            output="Diferencia relativa: 9"
          />
          <CodeBlock
            code={`// Principio de adicion practica antes que restriccion obsesiva
const sumarPrimero = ["+1 verdura cruda al mediodia", "+1 puñado de frutos secos naturales", "+2 platos de legumbre semanal"];
console.log(sumarPrimero.length);`}
            language="javascript"
            title="estrategia_sumar_primero.js"
          />
          <MistakeCard
            title="Gastar 90 euros al mes en polvos 'superfood' olvidando el mercado local"
            language="bash"
            wrongCode={`# Comprar polvo verde importado pero comer cero verduras frescas ni legumbres en la semana`}
            errorText="Los polvos pierden matriz alimentaria, volumen saciante y diversidad fermentable."
            fixedCode={`# Invertir en repollo, zanahoria, cebolla, garbanzos, sardinas y aceite de oliva virgen extra`}
            explanation="Los alimentos cotidianos económicos superan en evidencia a casi cualquier extracto caro."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Reemplaza un producto caro 'de moda' de tu lista por dos alimentos frescos enteros de temporada."
            ]}
            solutionCode={`// Ejemplo: cambiar suplemento antioxidante por arandanos/repollo morado + nueces + AOVE.`}
            language="javascript"
            solutionExplanation="Sinergia natural de fibra + polifenoles + grasa sana."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-02" accentColor="green" objective="Priorizar la estructura semanal de comida entera sobre ingredientes aislados." />

          {/* CAP 03 */}
          <h2 id="patron-mediterraneo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-green-600 shrink-0" /> 3. Modelo mediterráneo e índices dietéticos inflamatorios reales
          </h2>
          <p>
            <strong>Introducción:</strong> El patrón mediterráneo tradicional —lejos del mito de comer solo pasta y pan blanco— es el modelo más estudiado en ensayos aleatorizados (como PREDIMED) por reducir eventos cardiovasculares y marcadores inflamatorios.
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
                <tr><td className="p-3.5 font-bold">Aceite Oliva Virgen Extra</td><td className="p-3.5">Grasa principal diaria (2–4 cdas.)</td><td className="p-3.5">Ácido oleico y oleocantal</td></tr>
                <tr><td className="p-3.5 font-bold">Legumbres y Pescado Azul</td><td className="p-3.5">3–4 veces/semana + 2–3 veces/semana</td><td className="p-3.5">Fibra prebiótica y EPA/DHA</td></tr>
                <tr><td className="p-3.5 font-bold">Frutos Secos Naturales</td><td className="p-3.5">1 puñado diario (25–30 g)</td><td className="p-3.5">Polifenoles, ALA, magnesio</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Calculo rapido del equilibrio semanal estilo mediterraneo
function puntuacionPatron(verdurasDia, legumbresSem, pescadoAzulSem, ultraprocesadosSem) {
  let pts = 0;
  if (verdurasDia >= 2) pts += 3;
  if (legumbresSem >= 3) pts += 3;
  if (pescadoAzulSem >= 2) pts += 2;
  if (ultraprocesadosSem <= 2) pts += 2;
  return pts + "/10";
}
console.log(puntuacionPatron(2, 3, 2, 1));`}
            language="javascript"
            title="puntuacion_mediterranea.js"
            output="10/10"
          />
          <CodeBlock
            code={`// Version accesible para cualquier cultura culinaria
const adaptacionLocal = {
  grasaBase: "aceite de oliva virgen extra o aguacate/nuez",
  legumbreLocal: "frijoles negros, lentejas, garbanzos o soja cocida",
  verduraBase: "lo mas fresco o congelado de temporada en tu zona"
};
console.log(adaptacionLocal.legumbreLocal);`}
            language="javascript"
            title="adaptacion_cultural_patron.js"
          />
          <MistakeCard
            title="Llamar 'dieta mediterránea' a desayunar galletas, almorzar pasta refinada con embutido y tomar cerveza diaria"
            language="bash"
            wrongCode={`# Pan blanco + salami + postre azucarado + vino todos los dias`}
            errorText="Eso es dieta occidental moderna disfrazada con un nombre saludable."
            fixedCode={`# Mitad del plato vegetal + legumbres/pescado + fruta fresca + AOVE`}
            explanation="El beneficio clínico demostrado proviene de plantas abundantes, grasa virgen y mínima carne procesada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Puntúa tu última semana usando las 4 variables de arriba y elige la columna más fácil de subir."
            ]}
            solutionCode={`// Subir de 1 a 3 raciones de legumbre semanal suele ser el salto mas barato y sencillo.`}
            language="javascript"
            solutionExplanation="Pequeñas mejoras constantes transforman todo tu perfil semanal."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-03" accentColor="green" objective="Aplicar los pilares reales del patrón mediterráneo dentro de tu presupuesto." />

          {/* CAP 04 */}
          <h2 id="polifenoles-colores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Leaf className="w-8 h-8 text-green-600 shrink-0" /> 4. Verduras crucíferas, colores intensos y polifenoles cotidianos
          </h2>
          <p>
            <strong>Introducción:</strong> Los pigmentos intensos de frutas y verduras (verde oscuro, morado, rojo tomate, naranja) señalan distintos polifenoles que interactúan positivamente con tus células inmunes y con tu microbiota intestinal.
          </p>
          <CodeBlock
            code={`// Mapa rapido de colores y compuestos protectores cotidianos
const paletaPolifenoles = {
  verdeOscuro: "espinacas, brocoli, rucula (sulforafano, folato)",
  moradoAzul: "lombarda, arandanos, berenjena con piel (antocianinas)",
  rojoNaranja: "tomate cocinado, pimiento, zanahoria (licopeno, carotenoides)",
  blancoAmarillo: "cebolla, ajo, puerro (quercetina y prebioticos)"
};
console.log("Colores activos:", Object.keys(paletaPolifenoles).length);`}
            language="javascript"
            title="paleta_colores_polifenoles.js"
            output="Colores activos: 4"
          />
          <CodeBlock
            code={`// Truco bioquimico para multiplicar sulforafano del brocoli
const trucoBrocoli = [
  "1. Pica el brocoli crudo y dejalo reposar 20-30 minutos si puedes",
  "2. Cocinalo al vapor suave solo 3-4 minutos para no hervir en exceso",
  "3. O añade una pizca de mostaza en grano molida si ya lo herviste"
];
console.log(trucoBrocoli[0]);`}
            language="javascript"
            title="truco_culinario_sulforafano.js"
          />
          <MistakeCard
            title="Comer exactamente la misma ensalada de lechuga iceberg y tomate todo el año"
            language="bash"
            wrongCode={`# 365 dias de lechuga clara + pepino`}
            errorText="Limitas drásticamente los tipos de fitoquímicos y fibras fermentables disponibles."
            fixedCode={`# Rotar cada compra: una crucifera (col/brocoli), una hoja verde (rucula/espinaca) y una cebolla/lombarda`}
            explanation="Más rotación de colores equivale a más cepas bacterianas beneficiadas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Cuenta cuántos colores distintos de vegetales enteros hubo en tus comidas de hoy; apunta a sumar al menos 3 diarios."
            ]}
            solutionCode={`// Ejemplo rapido: espinaca (verde) + tomate (rojo) + cebolla morada (morado) + AOVE.`}
            language="javascript"
            solutionExplanation="Una sartén o bol con tres colores aporta diversidad sin esfuerzo."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-04" accentColor="green" objective="Maximizar ingesta variada de polifenoles mediante rotación de colores y cocción suave." />

          {/* CAP 05 */}
          <h2 id="grasas-aove-omega3" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-green-600 shrink-0" /> 5. Grasas de calidad: aceite de oliva virgen extra y equilibrio omega-3
          </h2>
          <p>
            <strong>Introducción:</strong> Las grasas forman parte física de cada membrana celular de tu cuerpo. Sustituir mantequilla en exceso, manteca o frituras industriales por <strong>aceite de oliva virgen extra</strong> y pescado azul cambia la fluidez de esas membranas y mejora la resolución inflamatoria.
          </p>
          <CodeBlock
            code={`// Prioridad practica de grasas en cocina diaria
const grasasPriorizadas = {
  cocinaYAlino: "Aceite de oliva virgen extra (AOVE)",
  omega3Marino: "Sardinas, caballa, salmón, arenque (2-3 veces/semana)",
  omega3Vegetal: "Nueces, semillas de chia o lino recien molido"
};
console.log(grasasPriorizadas.omega3Marino);`}
            language="javascript"
            title="prioridad_grasas_sanas.js"
          />
          <CodeBlock
            code={`// Conservacion correcta del aceite de oliva virgen extra
const protegerPolifenolesAove = ["Botella opaca/lata", "Lejos del calor del fogon", "Bien cerrada para evitar luz y oxigeno"];
console.log("Reglas conservacion:", protegerPolifenolesAove.length);`}
            language="javascript"
            title="conservar_aove_polifenoles.js"
            output="Reglas conservacion: 3"
          />
          <MistakeCard
            title="Comprar semillas de lino enteras y tragarlas sin moler esperando absorber omega-3"
            language="bash"
            wrongCode={`# Cucharada de semillas de lino enteras sin triturar en el yogur`}
            errorText="La cáscara entera atraviesa el tracto digestivo casi intacta."
            fixedCode={`# Moler porciones pequeñas para 4-5 dias y guardar en tarro cerrado en nevera`}
            explanation="Moler el lino y la chía desbloquea sus ácidos grasos y lignanos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Revisa tu botella de aceite habitual y comprueba si indica 'Virgen Extra' y fecha reciente de cosecha o envasado."
            ]}
            solutionCode={`// Mantener la aceitera lejos del horno o ventana soleada conserva mejor el oleocantal.`}
            language="javascript"
            solutionExplanation="Pequeños detalles de almacenamiento preservan los antioxidantes que pagaste."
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
            <strong>Introducción:</strong> Alrededor del 70 % de tus células inmunes interactúan cerca del tejido intestinal. Cuando tus bacterias intestinales fermentan fibra de legumbres, avena, verduras y fruta entera, producen <strong>butirato</strong>, un compuesto clave que nutre la mucosa intestinal y calma respuestas inmunes excesivas.
          </p>
          <CodeBlock
            code={`// Meta realista de fibra progresiva en adultos
function evaluarProgresoFibra(gramosActuales, objetivoMin = 28) {
  return {
    faltaParaMeta: Math.max(0, objetivoMin - gramosActuales),
    consejo: "Subir máximo 4-5 g por semana bebiendo suficiente agua"
  };
}
console.log(evaluarProgresoFibra(15));`}
            language="javascript"
            title="meta_fibra_progresiva.js"
          />
          <CodeBlock
            code={`// Tres fuentes muy economicas de fibra prebiotica para producir butirato
const topPrebioticos = ["lentejas y garbanzos cocidos", "copos de avena integral", "patata o arroz cocidos y enfriados 12h (almidon resistente)"];
console.log(topPrebioticos.length);`}
            language="javascript"
            title="fuentes_baratas_butirato.js"
            output="3"
          />
          <MistakeCard
            title="Pasar de 10 g a 45 g de fibra en un solo día tras leer sobre microbiota"
            language="bash"
            wrongCode={`# Desayuno chia + comida fabada + cena ensalada gigante con salvado de golpe`}
            errorText="Provoca distensión dolorosa, gases intensos y hace abandonar la dieta."
            fixedCode={`# Incremento escalonado durante 3-4 semanas + buena hidratacion`}
            explanation="El intestino necesita tiempo para multiplicar las bacterias fermentadoras."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Prepara una ensalada o acompañamiento con patata cocida que haya reposado enfriada en nevera desde el día anterior para aprovechar el almidón resistente."
            ]}
            solutionCode={`// Recalentar suavemente sin superar ebullicion conserva buena parte del almidon resistente tipo 3.`}
            language="javascript"
            solutionExplanation="Cocinar un poco más y enfriar beneficia tanto a tu tiempo como a tu colon."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-06" accentColor="green" objective="Aumentar de forma progresiva fibras prebióticas generadoras de butirato." />

          {/* CAP 07 */}
          <h2 id="especias-respaldo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-green-600 shrink-0" /> 7. Especias y hierbas culinarias con respaldo real: cúrcuma, jengibre y ajo
          </h2>
          <p>
            <strong>Introducción:</strong> Cocinar habitualmente con hierbas y especias aporta alta concentración de polifenoles casi sin calorías y permite reducir sal sin perder sabor. Cúrcuma con pimienta negra, jengibre fresco, romero, orégano, canela Ceilán y ajo triturado son grandes aliados cotidianos.
          </p>
          <CodeBlock
            code={`// Combinaciones culinarias que optimizan absorcion natural
const sinergiasEspecias = {
  curcuma: "junto a aceite de oliva + pizca de pimienta negra",
  ajo: "machacar o picar y esperar 10 min antes de echar a sarten suave (alicina)",
  hierbasSecas: "oregano, tomillo y romero añaden gran poder antioxidante a guisos y carnes"
};
console.log(sinergiasEspecias.ajo);`}
            language="javascript"
            title="sinergia_especias_cocina.js"
          />
          <CodeBlock
            code={`// Precaucion clinica con extractos concentrados vs uso culinario
const dosisCulinariaVsExtracto = {
  usoEnComida: "seguro y sostenible diariamente en personas sanas",
  suplementosAltaDosis: "consultar medico si tomas anticoagulantes, tienes calculos biliares o cirugia proxima"
};
console.log(dosisCulinariaVsExtracto.suplementosAltaDosis);`}
            language="javascript"
            title="seguridad_extractos_especias.js"
          />
          <MistakeCard
            title="Tomar altas dosis de cápsulas de cúrcuma o jengibre junto a medicación anticoagulante sin avisar al médico"
            language="bash"
            wrongCode={`# Tomar 1.500 mg de curcumina en capsula "porque es natural"`}
            errorText="Natural no equivale a inocuo en forma de extracto concentrado; puede potenciar riesgo de sangrado o alterar metabolización hepática."
            fixedCode={`# Priorizar dosis culinarias normales en guisos y consultar siempre al medico antes de suplementar`}
            explanation="Las dosis culinarias en platos cotidianos son la vía más segura y agradable."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Prepara un frasco mezcla casero (orégano + romero + tomillo + ajo en polvo) junto al fogón para sazonar verduras y pescados toda la semana."
            ]}
            solutionCode={`// Tener la mezcla lista hace que realmente se use a diario sin pereza.`}
            language="javascript"
            solutionExplanation="Hacer fácil el hábito multiplica la ingesta anual de fitoquímicos."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-07" accentColor="green" objective="Integrar especias bioactivas en cocina diaria respetando seguridad farmacológica." />

          {/* CAP 08 */}
          <h2 id="ultraprocesados-riesgo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-green-600 shrink-0" /> 8. Ultraprocesados, azúcares libres y aceites termo-oxidados
          </h2>
          <p>
            <strong>Introducción:</strong> El consumo frecuente de productos ultraprocesados (refrescos, bollería, embutidos con aditivos, fritos industriales) favorece un entorno metabólico adverso por desplazamiento de fibra, picos de energía, exceso de sodio y aceites degradados por fritura repetida.
          </p>
          <CodeBlock
            code={`// Tres filtros sencillos en supermercado para bajar ultraprocesados
function esProcesadoFrecuente(azucarPor100g, tieneGrasaRefinadaYSodioAlto) {
  return azucarPor100g > 15 && tieneGrasaRefinadaYSodioAlto;
}
console.log("Limitar diario:", esProcesadoFrecuente(28, true));`}
            language="javascript"
            title="filtro_ultraprocesados_diarios.js"
            output="Limitar diario: true"
          />
          <CodeBlock
            code={`// Regla practica 85/15 sin obsesion moral
const balanceAntiinflamatorio = {
  base85: "Alimentos enteros o procesados minimos (conservas limpias, congelados, yogur natural)",
  margen15: "Eventos sociales o caprichos puntuales sin culpa"
};
console.log(balanceAntiinflamatorio.base85);`}
            language="javascript"
            title="margen_flexible_85_15.js"
          />
          <MistakeCard
            title="Demonizar unas conservas de garbanzos o unas espinacas congeladas por miedo a la palabra 'procesado'"
            language="bash"
            wrongCode={`# Rechazar lentejas en bote de cristal porque vienen en conserva`}
            errorText="Confunde procesado mínimo práctico con ultraprocesado industrial."
            fixedCode={`# Aprovechar verduras congeladas, botes de legumbres aclarados y pescado al natural como pilares rapidos`}
            explanation="La ciencia critica los ultraprocesados (NOVA 4), no la comida real conservada para facilitar la vida."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Identifica cuál es el único ultraprocesado que entra más veces en tu cesta por rutina y busca un reemplazo sencillo que disfrutes."
            ]}
            solutionCode={`// Ejemplo: cambiar galletas de merienda por pan integral con AOVE y tomate, o fruta con nueces.`}
            language="javascript"
            solutionExplanation="Un solo cambio en meriendas o desayunos resta cientos de calorías refinadas al mes."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-08" accentColor="green" objective="Diferenciar ultraprocesados proinflamatorios de procesados mínimos útiles." />

          {/* CAP 09 */}
          <h2 id="picos-glucemicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-600 shrink-0" /> 9. Picos glucémicos frecuentes e impacto sobre estrés oxidativo
          </h2>
          <p>
            <strong>Introducción:</strong> No necesitas llevar un sensor continuo de glucosa si estás sano, pero evitar montañas rusas bruscas de azúcar (zumo azucarado o bollería en ayunas) reduce bajones de energía y estrés metabólico. Combinar carbohidratos con fibra, proteína y grasa saludable suaviza la curva de forma natural.
          </p>
          <CodeBlock
            code={`// Orden y combinacion que amortigua la respuesta glucemica
const trucoPlatoOrden = [
  "1. Empieza por verduras o ensalada (fibra)",
  "2. Sigue con proteina y grasa sana (huevo, pescado, legumbre, AOVE)",
  "3. Toma el grano, pan, arroz o postre despues"
];
console.log(trucoPlatoOrden.join(" -> "));`}
            language="javascript"
            title="orden_comida_glucemia.js"
          />
          <CodeBlock
            code={`// Desayuno estable vs pico de las 11:00
const desayuno = {
  pico: "zumo naranja + pan blanco + mermelada -> hambre en 90 min",
  estable: "yogur natural o huevos + avena integral + fruta entera + nueces"
};
console.log(desayuno.estable);`}
            language="javascript"
            title="desayuno_estable_vs_pico.js"
          />
          <MistakeCard
            title="Temer a la fruta entera dulce como el plátano o los arándanos por su fructosa"
            language="bash"
            wrongCode={`# Evitar manzanas o frutos rojos por "tener azucar"`}
            errorText="La fruta entera contiene fibra, agua y polifenoles que amortiguan su absorción; su consumo se asocia con menos inflamación y menor riesgo metabólico."
            fixedCode={`# Limitar zumos/jugos comerciales, pero disfrutar 2-3 piezas de fruta entera al dia`}
            explanation="La fruta entera es aliada protectora, nunca enemiga."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Durante 3 días seguidos, empieza comida y cena por la porción vegetal antes de pasar al plato principal o pan."
            ]}
            solutionCode={`// Un paseo tranquilo de 10 minutos despues de comer tambien ayuda a captar glucosa muscularmente.`}
            language="javascript"
            solutionExplanation="Caminar 10 minutos tras comer mejora energía vespertina y glucemia postprandial."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-09" accentColor="green" objective="Suavizar oscilaciones glucémicas con orden de comida, proteína y fibra." />

          {/* CAP 10 */}
          <h2 id="proteinas-antiinflamatorias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-green-600 shrink-0" /> 10. Proteínas antiinflamatorias: pescado azul, legumbres y frutos secos
          </h2>
          <p>
            <strong>Introducción:</strong> Priorizar fuentes proteicas que vengan acompañadas de grasas beneficiosas o fibra vegetal (pescado azul pequeño, legumbres, tofu/tempeh, huevos, aves sin piel) frente a exceso de carnes procesadas (salchichas, bacon, embutidos curados) reduce carga inflamatoria de forma marcada.
          </p>
          <CodeBlock
            code={`// Rotacion semanal recomendada de fuentes proteicas (14 comidas/cenas)
const rotacionSemanalProteina = {
  legumbres: 4,
  pescadoAzulYBlanco: 4,
  huevosYDerivadosLacteos: 3,
  avesMagrasOTofu: 3,
  carnesProcesadas: "ocasional (maximo 0-1)"
};
console.log("Comidas base cubiertas:", 4 + 4 + 3 + 3);`}
            language="javascript"
            title="rotacion_proteinas_sanas.js"
            output="Comidas base cubiertas: 14"
          />
          <CodeBlock
            code={`// Pescados pequeños bajos en mercurio para comer con frecuencia segura
const pescadosPequenos = ["sardinas", "caballa", "boquerones/anchoas", "trucha", "salmon"];
console.log("Opciones semanales:", pescadosPequenos.join(", "));`}
            language="javascript"
            title="pescados_bajos_mercurio.js"
          />
          <MistakeCard
            title="Sustituir toda carne fresca por embutidos de pavo procesados creyendo que son iguales"
            language="bash"
            wrongCode={`# Pechuga de pavo industrial en lonchas con almidones y nitritos todos los dias`}
            errorText="Sigue siendo carne procesada si contiene féculas, azúcares y conservantes."
            fixedCode={`# Usar legumbres, huevo duro, sardinas o pechuga fresca cocinada en casa`}
            explanation="Asar o cocer carne fresca el domingo sirve para bocadillos reales toda la semana."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Planifica tus próximas 4 comidas de la semana alternando al menos 2 raciones de legumbre y 1 de pescado azul pequeño."
            ]}
            solutionCode={`// Ejemplo: Lentejas estofadas con verduras + Garbanzos con espinacas + Sardinas al horno con ensalada.`}
            language="javascript"
            solutionExplanation="Alternar proteína vegetal y marina mejora perfil lipídico y saciedad."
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
            <strong>Introducción:</strong> Internet abunda en listas "antiinflamatorias" que prohíben al mismo tiempo trigo, lácteos, tomates, patatas, huevos y legumbres. Restringir comida sana sin diagnóstico médico genera estrés, déficit nutricional y peor relación social con la mesa.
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
                <tr><td className="p-3.5 font-bold">Gluten / Cereales</td><td className="p-3.5">Granos integrales se asocian con menor inflamación</td><td className="p-3.5">Celiaquía, alergia o sensibilidad médica confirmada</td></tr>
                <tr><td className="p-3.5 font-bold">Yogur y Kéfir</td><td className="p-3.5">Fermentados lácteos suelen mostrar efecto neutro o favorable</td><td className="p-3.5">Alergia a proteína láctea o intolerancia marcada</td></tr>
                <tr><td className="p-3.5 font-bold">Tomate y Pimiento</td><td className="p-3.5">Ricos en licopeno, vitamina C y antioxidantes</td><td className="p-3.5">Alergia o reflujo específico individual</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Criterio racional antes de eliminar un grupo entero de comida
function justificaEliminarGrupo(diagnosticoMedico, pruebaClinicaSupervisada) {
  return diagnosticoMedico || pruebaClinicaSupervisada;
}
console.log("Retirar por moda de internet:", justificaEliminarGrupo(false, false));`}
            language="javascript"
            title="criterio_exclusiones_alimentos.js"
            output="Retirar por moda de internet: false"
          />
          <MistakeCard
            title="Eliminar lácteos naturales y granos integrales y sustituirlos por ultraprocesados 'sin gluten sin lactosa'"
            language="bash"
            wrongCode={`# Cambiar yogur natural y pan de centeno por galletas industriales 'gluten-free'` }
            errorText="Muchos productos procesados etiquetados 'sin X' compensan textura con azúcares refinados, harinas pobres y grasas añadidas."
            fixedCode={`# Conservar alimentos reales tolerados o sustituir por otros alimentos enteros (patata, arroz, legumbre)`}
            explanation="Una etiqueta 'sin gluten' no convierte una galleta azucarada en alimento antiinflamatorio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Revisa si estás evitando algún alimento sano por un vídeo viral antiguo y anota si algún médico te indicó retirarlo realmente."
            ]}
            solutionCode={`// Si sospechas intolerancia real, documenta sintomas 2 semanas y consulta con especialista antes de recortar.`}
            language="javascript"
            solutionExplanation="Menos prohibiciones falsas significa más variedad y placer sano."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-11" accentColor="green" objective="Descartar restricciones innecesarias distinguiendo mito digital de diagnóstico." />

          {/* CAP 12 */}
          <h2 id="tecnicas-culinarias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Flame className="w-8 h-8 text-green-600 shrink-0" /> 12. Técnicas culinarias que reducen compuestos proinflamatorios (AGEs)
          </h2>
          <p>
            <strong>Introducción:</strong> Importa tanto qué compras como cómo lo cocinas. Las cocciones con calor seco muy elevado (chamuscar en parrilla hasta poner negro o freír en aceite degradado) multiplican los <strong>AGEs</strong> (productos avanzados de glicación), mientras que guisos húmedos, vapor, papillote y marinados ácidos reducen su aparición drásticamente.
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
                <tr><td className="p-3.5 font-bold">Vapor, Guiso, Escalfado</td><td className="p-3.5">Baja</td><td className="p-3.5">Base semanal principal para verduras, legumbres y pescado</td></tr>
                <tr><td className="p-3.5 font-bold">Horno Medio (160–180 °C) / Papillote</td><td className="p-3.5">Moderada</td><td className="p-3.5">Combinar con marinado ácido de limón o vinagre y hierbas</td></tr>
                <tr><td className="p-3.5 font-bold">Barbacoa Carbonizada / Fritura Reutilizada</td><td className="p-3.5">Alta</td><td className="p-3.5">Reservar para ocasiones puntuales retirando zonas quemadas</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Formas practicas de reducir AGEs sin renunciar al sabor
const trucosCocinaLimpia = [
  "Marinar carnes/pescados 30 min en limon o vinagre y hierbas antes de asar",
  "Priorizar guisos, vapor, estofados y horno medio (160-180 °C)",
  "Desechar partes quemadas o costras negras en tostadas y brasas",
  "No reutilizar aceite de freir varias veces"
];
console.log(trucosCocinaLimpia.length);`}
            language="javascript"
            title="cocina_baja_en_ages.js"
            output="4"
          />
          <MistakeCard
            title="Cocinar todos los días a fuego máximo hasta quemar el aceite en la sartén"
            language="bash"
            wrongCode={`# Sartén humeando negro antes de echar el filete`}
            errorText="La degradación térmica del aceite produce aldehídos irritantes y pierde polifenoles."
            fixedCode={`# Fuego medio estable; si humea, bajar calor o esperar antes de verter`}
            explanation="El fuego medio saca sabor y conserva mucho mejor las propiedades de cada ingrediente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Prueba esta semana un marinado sencillo con zumo de limón, AOVE, ajo y romero antes de meter pescado o pollo al horno."
            ]}
            solutionCode={`// La acidez del limon o vinagre reduce de manera notable la formacion de compuestos tostados agresivos.`}
            language="javascript"
            solutionExplanation="Mejora jugosidad y perfil saludable al mismo tiempo."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-12" accentColor="green" objective="Aplicar métodos de cocción suave y marinado que reducen sustancias oxidantes." />

          {/* CAP 13 */}
          <h2 id="bebidas-evidencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-green-600 shrink-0" /> 13. Bebidas habituales: té verde, café filtrado, agua e impacto del alcohol
          </h2>
          <p>
            <strong>Introducción:</strong> Las bebidas aportan gran parte de los antioxidantes cotidianos (té verde, café solo, infusiones de hierbas) o gran parte de los picos proinflamatorios ocultos (refrescos, alcohol frecuente, cafés con siropes).
          </p>
          <CodeBlock
            code={`const semaforoBebidas = {
  diarioRecomendado: ["agua mineral o grifo", "te verde / matcha", "cafe filtrado sin azucar", "infusiones"],
  ocasional: ["bebidas vegetales sin azucar añadido", "agua con gas y limon"],
  limitarFuerte: ["alcohol frecuente (aunque sea vino o cerveza)", "refrescos y bebidas energeticas"]
};
console.log(semaforoBebidas.diarioRecomendado.join(", "));`}
            language="javascript"
            title="semaforo_bebidas.js"
          />
          <MistakeCard
            title="Justificar beber cerveza o vino cada noche 'porque tiene polifenoles'"
            language="bash"
            wrongCode={`# "Una copa al dia es buena para el corazon"`}
            errorText="El alcohol fragmenta el sueño profundo, irrita la mucosa intestinal y hoy los organismos de salud coinciden en que el menor riesgo está en reducir o evitar el alcohol habitual."
            fixedCode={`# Obtener resveratrol y polifenoles de uvas enteras, arandanos, te verde y AOVE`}
            explanation="Ningún beneficio polifenólico del vino compensa los efectos del etanol diario."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Prepara una jarra de té verde o infusión fría en nevera con rodajas de limón o menta como bebida sabrosa sin calorías ni alcohol."
            ]}
            solutionCode={`// Tener bebida rica ya preparada en frio facilita sustituir refrescos o cervezas automaticas al llegar a casa.`}
            language="javascript"
            solutionExplanation="La sustitución visual en nevera funciona mejor que la pura fuerza de voluntad."
          />
          <ChapterCompleteButton guideSlug="nutricion-antiinflamatoria" chapterId="nai-13" accentColor="green" objective="Alinear hidratación diaria con bebidas ricas en polifenoles y reducción de alcohol." />

          {/* CAP 14 */}
          <h2 id="estilo-vida-integral" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-600 shrink-0" /> 14. Sueño, ejercicio y estrés: por qué la comida sola no basta
          </h2>
          <p>
            <strong>Introducción:</strong> La inflamación crónica responde al sistema entero, no solo al estómago. Dormir menos de 6 horas de forma crónica, no moverse nada en todo el día o vivir en estrés continuo eleva marcadores inflamatorios incluso comiendo perfecto. Al revés, el entrenamiento de fuerza moderado hace que tus músculos liberen miocinas antiinflamatorias naturales.
          </p>
          <CodeBlock
            code={`// Sinergia de los 4 pilares antiinflamatorios
const sinergiaTotal = {
  plato: "alto en plantas, fibra, legumbres y AOVE",
  movimiento: "caminar diario + 2-3 dias de fuerza moderada (libera miocinas)",
  descanso: "7-8 horas de sueño estable",
  estres: "pausas breves y desconexion real"
};
console.log("Pilares integrados:", Object.keys(sinergiaTotal).length);`}
            language="javascript"
            title="sinergia_cuatro_pilares.js"
            output="Pilares integrados: 4"
          />
          <MistakeCard
            title="Vivir obsesionado con ingredientes orgánicos costosos mientras duermes 5 horas"
            language="bash"
            wrongCode={`# Buscar arandanos silvestres a las 00:30 frente a la pantalla del movil`}
            errorText="La privación crónica de sueño sube la sensibilidad al dolor, desregula el apetito y anula gran parte del esfuerzo dietético."
            fixedCode={`# Priorizar dormir suficiente + comida sencilla y honesta + caminata diaria`}
            explanation="El descanso reparador es uno de los reguladores inmunológicos más potentes y gratuitos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Elige un ajuste no alimentario para potenciar tu dieta esta semana (por ejemplo: 20 min de caminata al aire libre o apagar pantallas 30 min antes de dormir)."
            ]}
            solutionCode={`// La combinacion de cena ligera temprana + sueño reparador reduce inflamacion nocturna notablemente.`}
            language="javascript"
            solutionExplanation="Cuerpo descansado absorbe y metaboliza mejor cada comida."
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
            <strong>Introducción:</strong> Comer antiinflamatorio no es cosa de tiendas gourmet caras. Con legumbres secas o en bote, verduras de temporada y congeladas, avena, huevos, conservas de sardina o caballa, nueces y AOVE montas menús completos por menos de lo que cuesta la comida rápida.
          </p>
          <CodeBlock
            code={`// Estructura modular economica para toda la semana
const baseEconomica = {
  desayuno: "Avena con yogur natural, fruta temporada, canela y puñado nueces",
  comidasAlternas: "Lentejas verduras / Ensalada garbanzos + caballa / Arroz integral con verduras y pollo",
  cenasLigeras: "Crema verduras + huevo / Sartén de brocoli, tofu o sardinas con patata enfriada"
};
console.log(baseEconomica.desayuno);`}
            language="javascript"
            title="menu_economico_antiinflamatorio.js"
          />
          <MistakeCard
            title="Comprar veinte ingredientes exóticos para una sola receta de internet y dejar que se pudran"
            language="bash"
            wrongCode={`# Comprar 14 cosas distintas para un plato de domingo y volver a pedir pizza el martes`}
            errorText="La complejidad excesiva arruina el bolsillo y la constancia."
            fixedCode={`# Repetir 4-5 platos base rotando verduras de temporada y especias distintas`}
            explanation="La consistencia sencilla supera siempre a las recetas espectaculares hechas una vez al año."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Escribe tu lista cerrada de 12 básicos antiinflamatorios económicos para la compra de esta semana."
            ]}
            solutionCode={`// Lista base: AOVE, cebolla, ajo, brocoli/col, espinacas congeladas, tomate, lentejas, garbanzos, sardinas, huevos, avena, fruta, nueces.`}
            language="javascript"
            solutionExplanation="Con esos 12 artículos cubres más del 80 % de tus comidas de la semana."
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
            <Wrench className="w-8 h-8 text-green-600 shrink-0" /> 6 Calculadoras y Plantillas Anti-inflamatorias
          </h2>
          <p className="text-slate-600 mb-8">
            Scripts y plantillas en JavaScript y JSON para evaluar diversidad vegetal, cocciones limpias, rotación de proteínas y cesta económica semanal.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Evaluador de diversidad vegetal semanal (meta ≥ 25 plantas)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`const plantas = new Set([
  "avena", "manzana", "nuez", "lenteja", "cebolla", "ajo",
  "tomate", "brocoli", "espinaca", "arandano", "oregano", "curcuma"
]);
console.log("Variedades unicas:", plantas.size, "| Estado:", plantas.size >= 25 ? "Excelente" : "En progreso");`}
              language="javascript"
              title="proyecto_1_diversidad_plantas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Despensa económica JSON antiinflamatoria de 12 básicos</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "grasasYPolifenoles": ["aceite de oliva virgen extra", "nueces", "te verde", "curcuma y pimienta"],
  "fibraYPrebioticos": ["lentejas", "garbanzos", "avena integral", "cebolla y ajo"],
  "vegetalesYProteina": ["brocoli o col", "espinacas congeladas", "sardinas o caballa", "huevos"]
}`}
              language="json"
              title="proyecto_2_despensa_12_basicos.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Calculadora de equilibrio semanal de proteínas limpias</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function auditarProteinaSemanal(racionesLegumbre, racionesPescadoAzul, racionesEmbutido) {
  const positivo = racionesLegumbre >= 3 && racionesPescadoAzul >= 2;
  const alertaProcesados = racionesEmbutido > 2;
  return { patronSano: positivo && !alertaProcesados, revisarEmbutidos: alertaProcesados };
}
console.log(auditarProteinaSemanal(3, 2, 0));`}
              language="javascript"
              title="proyecto_3_balance_proteina.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Auditor rápido de técnica culinaria anti-AGEs</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function puntuarCoccion(metodo, usoMarinadoAcido) {
  const suaves = ["vapor", "guiso", "estofado", "horno_medio"];
  let score = suaves.includes(metodo) ? 8 : 4;
  if (usoMarinadoAcido) score += 2;
  return Math.min(10, score) + "/10";
}
console.log(puntuarCoccion("horno_medio", true));`}
              language="javascript"
              title="proyecto_4_auditor_coccion.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Planificador JSON de especias y hierbas diarias</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "desayuno": "canela Ceilan en avena o fruta",
  "guisosYLegumbres": "curcuma + pimienta negra + laurel + comino",
  "ensaladasYPescado": "oregano + romero + ajo + zumo de limon + AOVE",
  "tarde": "infusion jengibre o te verde"
}`}
              language="json"
              title="proyecto_5_especias_diarias.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Score semanal integrado (Alimentación + Sueño + Movimiento)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function scoreSemanalEstiloVida(diasComidaEntera, horasSuenoPromedio, diasFuerzaOCaminata) {
  const ptsComida = Math.min(40, diasComidaEntera * 6);
  const ptsSueno = horasSuenoPromedio >= 7 ? 30 : 15;
  const ptsMovimiento = Math.min(30, diasFuerzaOCaminata * 6);
  return { totalSobre100: ptsComida + ptsSueno + ptsMovimiento };
}
console.log(scoreSemanalEstiloVida(6, 7.5, 4));`}
              language="javascript"
              title="proyecto_6_score_integral.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-green-600 shrink-0" /> Glosario de Nutrición Anti-inflamatoria (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

        <AuthorBox datePublished="2026-04-19" dateReviewed="2026-12-06" />
        <RelatedGuides currentSlug="nutricion-antiinflamatoria" category="bienestar" />
      </main>
    </div>
  );
}
