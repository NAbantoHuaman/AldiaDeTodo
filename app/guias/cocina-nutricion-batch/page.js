import Link from 'next/link';
import Image from 'next/image';
import {
  Utensils, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Clock, Thermometer, AlertTriangle, CheckCircle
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
  title: "Cocina y Nutrición Batch desde Cero: Seguridad Alimentaria y Menú Semanal (2026)",
  description: "Guía práctica de batch cooking en 15 capítulos: menú modular sin aburrirte, seguridad alimentaria HACCP, temperaturas internas, enfriamiento rápido, técnicas paralelas, conservación 3–4 días, congelado seguro y 6 planes prácticos.",
  openGraph: {
    title: "Cocina y Nutrición Batch desde Cero: Seguridad Alimentaria y Menú Semanal (2026)",
    description: "Prepara bases nutritivas para toda la semana en 2–3 horas cuidando sabor, textura y seguridad microbiológica en casa.",
    url: "https://aldiadetodo.com/guias/cocina-nutricion-batch",
    type: "article",
    images: [{ url: '/images/guias/cocina.png' }]
  },
  alternates: { canonical: '/guias/cocina-nutricion-batch' },
};

const chapters = [
  { id: "01", label: "Batch cooking modular frente a comer cinco días exactamente el mismo táper", href: "#batch-modular" },
  { id: "02", label: "Diseño de menú semanal y lista de compra cerrada en quince minutos", href: "#menu-y-lista" },
  { id: "03", label: "Equipamiento esencial y recipientes seguros: vidrio frente a plástico", href: "#equipamiento-recipientes" },
  { id: "04", label: "Seguridad alimentaria HACCP doméstica: zona de peligro y temperaturas seguras", href: "#haccp-temperaturas" },
  { id: "05", label: "Higiene cruzada, lavado correcto y enfriamiento rápido antes de refrigerar", href: "#higiene-enfriamiento" },
  { id: "06", label: "Orden y mise en place para cocinar en dos horas y media sin caos", href: "#mise-en-place-orden" },
  { id: "07", label: "Cocción simultánea: horno en bandejas, olla rápida, vapor y sartén", href: "#coccion-simultanea" },
  { id: "08", label: "Proteínas base jugosas y seguras: legumbres, aves, pescado, huevo y tofu", href: "#proteinas-base" },
  { id: "09", label: "Carbohidratos complejos y vegetales asados conservando buena textura", href: "#vegetales-y-granos" },
  { id: "10", label: "Salsas rápidas y especias para variar sabores en treinta segundos", href: "#salsas-y-variedad" },
  { id: "11", label: "Plazos reales en nevera (3–4 días), organización FIFO y etiquetado claro", href: "#nevera-plazos-fifo" },
  { id: "12", label: "Congelación y descongelación segura sin quemaduras por frío ni agua", href: "#congelacion-segura" },
  { id: "13", label: "Recalentado uniforme seguro y gestión prudente de sobras y arroz cocido", href: "#recalentado-seguro" },
  { id: "14", label: "Ahorro económico semanal y despensa viva contra el desperdicio", href: "#ahorro-desperdicio" },
  { id: "15", label: "Cronograma exacto de una sesión de batch cooking de 150 minutos", href: "#cronograma-150-min" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Planificación e Inocuidad Alimentaria",
    subtitle: "Enfoque modular, menú rápido, recipientes, zona de peligro e higiene",
    chapters: [
      { id: "coc-01", num: "01", label: "Batch cooking modular", href: "#batch-modular" },
      { id: "coc-02", num: "02", label: "Menú y lista en 15 min", href: "#menu-y-lista" },
      { id: "coc-03", num: "03", label: "Recipientes seguros", href: "#equipamiento-recipientes" },
      { id: "coc-04", num: "04", label: "HACCP y temperaturas", href: "#haccp-temperaturas" },
      { id: "coc-05", num: "05", label: "Higiene y enfriamiento", href: "#higiene-enfriamiento" },
    ],
  },
  {
    levelNumber: 2,
    title: "Ejecución Paralela y Bases",
    subtitle: "Mise en place, cocción simultánea, proteínas, vegetales y salsas versátiles",
    chapters: [
      { id: "coc-06", num: "06", label: "Mise en place ordenado", href: "#mise-en-place-orden" },
      { id: "coc-07", num: "07", label: "Cocción simultánea", href: "#coccion-simultanea" },
      { id: "coc-08", num: "08", label: "Proteínas base jugosas", href: "#proteinas-base" },
      { id: "coc-09", num: "09", label: "Granos y vegetales", href: "#vegetales-y-granos" },
      { id: "coc-10", num: "10", label: "Salsas en 30 segundos", href: "#salsas-y-variedad" },
    ],
  },
  {
    levelNumber: 3,
    title: "Conservación, Congelado y Ahorro",
    subtitle: "Plazos 3–4 días en nevera, congelación, recalentado y cero desperdicio",
    chapters: [
      { id: "coc-11", num: "11", label: "Nevera 3–4 días y FIFO", href: "#nevera-plazos-fifo" },
      { id: "coc-12", num: "12", label: "Congelado sin perder textura", href: "#congelacion-segura" },
      { id: "coc-13", num: "13", label: "Recalentado uniforme", href: "#recalentado-seguro" },
      { id: "coc-14", num: "14", label: "Ahorro y despensa viva", href: "#ahorro-desperdicio" },
    ],
  },
  {
    levelNumber: 4,
    title: "Cronograma Domingo 150 Min",
    subtitle: "Secuencia minuto a minuto de una sesión completa sin estrés",
    chapters: [
      { id: "coc-15", num: "15", label: "Sesión de 150 minutos", href: "#cronograma-150-min" },
    ],
  },
];

const glossaryTerms = [
  { term: "Batch Cooking Modular", definition: "Cocinar bases versátiles independientes (proteínas, granos, verduras asadas, salsas) para combinar platos distintos en 5 minutos cada día.", example: "Garbanzos + pisto + arroz → curry o ensalada" },
  { term: "Zona de Peligro Térmico", definition: "Rango entre 4 °C y 60 °C (40 °F–140 °F) donde las bacterias patógenas pueden multiplicarse rápidamente si la comida cocinada permanece fuera más de 2 horas.", example: "No dejar guisos a temperatura ambiente toda la tarde" },
  { term: "Contaminación Cruzada", definition: "Transferencia involuntaria de microorganismos o alérgenos de un alimento crudo (pollo, huevo) hacia vegetales listos para consumir por tablas, cuchillos o manos.", example: "Usar tabla distinta o lavar con jabón tras pollo crudo" },
  { term: "Mise en Place", definition: "Preparación, lavado, pesado y corte completo de todos los ingredientes y utensilios antes de encender fogones u horno.", example: "Reduce caos y olvidos a la mitad" },
  { term: "Método FIFO (First In, First Out)", definition: "Organización de nevera y despensa colocando delante o arriba lo que caduca antes para consumirlo primero sin desperdicio.", example: "Etiquetas con fecha de cocción visible" },
  { term: "Vidrio Borosilicato", definition: "Recipiente de vidrio resistente al choque térmico que soporta nevera, congelador y horno/microondas sin teñirse ni liberar compuestos con salsas calientes.", example: "Envases herméticos reutilizables de tapa clip" },
  { term: "Enfriamiento Rápido en Poco Fondo", definition: "Repartir comida caliente en recipientes poco profundos (<= 5 cm) para bajar temperatura rápido antes de cerrar hermético y meter en nevera.", example: "Evita condensación excesiva y riesgo térmico" },
  { term: "Cocción en Bandejas (Sheet Pan)", definition: "Asar simultáneamente una o dos bandejas amplias de horno con verduras variadas o proteínas aprovechando un único precalentamiento.", example: "Brócoli, calabacín, pimiento y cebolla en 25 min" },
  { term: "Almidón Resistente", definition: "Fracción de almidón que tras cocer y refrigerar 12–24 horas (patata, arroz, legumbres) cambia parcialmente su estructura y alimenta microbiota colónica.", example: "Ensalada fría o tibia de patata cocida refrigerada" },
  { term: "Remojo Activo de Legumbres", definition: "Hidratar legumbres secas 8–12 horas desechando el agua de remojo y cocerlas en agua limpia para acortar cocción y mejorar digestibilidad.", example: "Añadir laurel o comino al cocer garbanzos" },
  { term: "Termómetro de Sonda Alimentaria", definition: "Herramienta económica de cocina que verifica el centro interno de aves/carnes (ej. 74 °C en ave) evitando tanto riesgo crudo como carne reseca.", example: "Pechuga jugosa segura justo a 74 °C" },
  { term: "Quemadura por Congelación", definition: "Deshidratación superficial de alimentos congelados mal sellados al quedar expuestos a aire seco del congelador; empeora textura y sabor.", example: "Sacar aire de bolsas y usar cierre hermético" },
  { term: "Bacillus cereus (Riesgo en Arroz/Pasta)", definition: "Bacteria cuyas esporas resisten ebullición y pueden multiplicarse si el arroz o pasta cocidos quedan templados horas fuera de la nevera.", example: "Enfriar rápido, refrigerar pronto y consumir en 2–3 días" },
  { term: "Descongelación Segura", definition: "Pasar alimentos del congelador a la balda inferior del frigorífico con 12–24 horas de antelación (nunca descongelar carnes sobre la encimera todo el día).", example: "Bandeja recogedora abajo en nevera" },
  { term: "Recalentado a 74 °C", definition: "Calentar homogéneamente porciones refrigeradas (removiendo a mitad) hasta que humeen bien en el centro antes de servir.", example: "Recalentar únicamente la ración que vas a comer" },
  { term: "Blanqueado (Escaldado)", definition: "Cocción muy breve de verduras en agua hirviendo seguida de choque en agua fría con hielo antes de congelar para inactivar enzimas que degradan color y textura.", example: "Judías verdes o brócoli firmes al descongelar" },
  { term: "Plancha / Marinado Rápido", definition: "Adobar proteínas en especias y ácido suave (limón, yogur) antes de congelar o cocinar para dar jugosidad y perfiles distintos.", example: "Pollo al limón o tofu con soja y jengibre" },
  { term: "Despensa Viva", definition: "Fondo rotatorio de básicos secos y conservas saludables (legumbres cocidas, tomate triturado, atún, avena, especias) para improvisar comidas sin bajar al súper.", example: "Resuelve cenas de 10 minutos cuando falla el plan" },
];

const faqs = [
  {
    q: "¿Cuántos días aguanta de verdad la comida cocinada guardada en la nevera?",
    a: "Como regla segura general en frigorífico bien regulado (<= 4 °C): pescados y mariscos cocinados 1–2 días; arroz o pasta cocidos 2–3 días (enfriados rápido tras cocer); carnes, aves y huevos cocidos 3–4 días; cremas vegetales y legumbres cocidas 3–4 días. Si vas a comer algo el jueves o viernes y cocinaste el domingo, congela directamente esas porciones el mismo domingo."
  },
  {
    q: "¿Puedo meter un táper todavía algo tibio a la nevera o hay que esperar horas a que enfríe del todo?",
    a: "No dejes una olla gigante caliente 4 horas en la encimera porque permanece demasiado tiempo en la zona de peligro térmico (4 °C–60 °C). Reparte el guiso en recipientes bajos poco profundos (deja que baje el vapor fuerte unos 20–30 minutos moviendo ocasionalmente o con baño frío bajo el fregadero) y mete en nevera dentro de las 2 primeras horas."
  },
  {
    q: "¿Es seguro recalentar el mismo táper grande tres veces seguidas durante la semana?",
    a: "No es recomendable. Cada ciclo de calentamiento y enfriamiento acelera degradación de textura y multiplica riesgos higiénicos. Guarda las raciones divididas o saca únicamente la porción exacta que vas a comer ese día para calentarla una sola vez hasta 74 °C."
  },
  {
    q: "¿Los platos preparados en batch saben todos iguales y terminan aburriendo?",
    a: "Ese problema solo pasa con el 'meal prep' rígido de poner exactamente los mismos cinco tápers idénticos de pollo con arroz. Si cocinas bases neutras modulares (bandeja de verduras, legumbres cocidas, quinoa/arroz, pollo o tofu) y añades en el último minuto una salsa distinta (pesto, tahini-limón, pico de gallo, curry rápido), cada comida parece recién hecha."
  },
  {
    q: "¿Necesito comprar veinte tápers nuevos caros para empezar a hacer batch cooking?",
    a: "Con 6 a 8 recipientes herméticos de vidrio de tamaño medio (750 ml–1 L) más 2 botes grandes para verduras/cremas sobra para empezar. Reutiliza botes limpios de conservas de cristal para salsas y aliños."
  },
  {
    q: "¿Qué alimentos NO conviene cocinar ni mezclar con cuatro días de antelación?",
    a: "Lechugas delicadas ya aliñadas con aceite y vinagre (se quedan lacias en horas; lávalas y sécalas bien y aliña al servir), huevo frito/poché, pescados crujientes rebozados y pasta muy pasada de cocción (cuécela al dente si irá refrigerada)."
  },
  {
    q: "¿Por qué insisten tanto en tener especial cuidado con el arroz cocido?",
    a: "El arroz crudo suele portar esporas naturales de Bacillus cereus que sobreviven a la cocción. Si dejas la cazuela templándose horas sobre la cocina, esas esporas germinan y producen toxinas resistentes incluso al microondas posterior. Enfría el arroz extendido rápido tras cocer y refrigera antes de 1–2 horas."
  },
  {
    q: "¿Ahorra realmente dinero cocinar por lotes frente a comprar platos preparados o pedir comida?",
    a: "Sí: planificar bases modulares reduce drásticamente el desperdicio de verduras olvidadas en el cajón y reemplaza pedidos a domicilio o comidas improvisadas entre semana, ahorrando a menudo entre 30 % y 50 % del gasto alimentario semanal."
  },
];

export default function GuiaCocinaBatch() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Cocina y Nutrición Batch desde Cero: Seguridad Alimentaria y Menú Semanal (2026)',
    description: 'Manual práctico en 15 capítulos sobre batch cooking modular, seguridad alimentaria HACCP doméstica, conservación 3–4 días, congelado seguro y cronograma semanal.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-06',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/cocina-nutricion-batch',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-orange-50 to-white py-20 md:py-24 border-b border-orange-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-700 hover:text-orange-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-orange-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-orange-200 rotate-3 border-4 border-white">
              <Utensils className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Cocina y Nutrición Batch <span className="text-orange-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Resuelve tus comidas de lunes a viernes en una sola sesión ordenada: 15 capítulos sobre menú modular sin aburrimiento, seguridad alimentaria HACCP, conservación segura y 6 planes prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Clock className="w-4 h-4 text-orange-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Thermometer className="w-4 h-4 text-orange-600" /> Seguridad HACCP real</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Utensils className="w-4 h-4 text-orange-600" /> 6 planes + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-orange-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Cocina y Nutrición Batch desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/cocina.png" alt="Guía práctica de batch cooking seguro y menú semanal saludable" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y de inocuidad alimentaria (YMYL):</strong> Esta guía divulga organización culinaria y buenas prácticas domésticas de higiene basadas en agencias de seguridad alimentaria; respeta siempre temperaturas seguras de cocción/refrigeración, fechas de caducidad y protocolos estrictos de alergias, especialmente al cocinar para niños pequeños, embarazadas, adultos mayores o personas inmunocomprometidas.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-orange-500 pl-6 bg-orange-50/70 py-6 rounded-r-3xl pr-6">
            El secreto de comer sano entre semana sin pasar cada noche fregando sartenes no es encerrarte siete horas el domingo: es preparar cuatro o cinco bases modulares seguras en dos horas y combinarlas cada día con salsas rápidas en menos de cinco minutos.
          </p>

          <GuideProgressIndex guideSlug="cocina-nutricion-batch" levels={levels} accentColor="orange" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Planificación e Inocuidad Alimentaria</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: batch modular, diseño rápido, envases, temperaturas y prevención de intoxicaciones.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="batch-modular" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 1. Batch cooking modular frente a comer cinco días exactamente el mismo táper
          </h2>
          <p>
            <strong>Introducción:</strong> El método clásico de hacer diez platos idénticos de pollo con arroz suele aburrir al miércoles. El <strong>batch cooking modular</strong> cocina componentes sueltos (una bandeja de verduras asadas, legumbres cocidas, un cereal, dos proteínas y dos salsas) para ensamblar menús distintos en minutos.
          </p>
          <CodeBlock
            code={`// Combinatoria modular: 2 proteinas + 2 carbohidratos + 2 vegetales + 2 salsas = 16 platos distintos
const bases = {
  proteinas: ["Pollo asado limon/hierbas", "Lentejas/garbanzos especiados"],
  granos: ["Arroz basmati o integral", "Patatas panaderas al horno"],
  vegetales: ["Bandeja brocoli/pimiento/cebolla", "Ensalada cruda lavada sin alinar"],
  salsas: ["Tahini-limon", "Pesto o salsa yogur-hierbas"]
};
console.log("Combinaciones posibles rapidas:", 2 * 2 * 2 * 2);`}
            language="javascript"
            title="matriz_batch_modular.js"
            output="Combinaciones posibles rapidas: 16"
          />
          <CodeBlock
            code={`// Regla de oro para no aburrirte:
// Cocina solo el 70-80% de las bases; deja toques frescos rapidos (huevo plancha, aguacate, hojas verdes, queso) para el momento.`}
            language="javascript"
            title="regla_70_30_fresco.js"
          />
          <MistakeCard
            title="Preparar el domingo cinco raciones cerradas exactas de pasta con salsa mezclada y ensalada ya aliñada"
            language="bash"
            wrongCode={`# Mezclar lechuga con tomate y aceite el domingo para comer el jueves`}
            errorText="Al segundo día la lechuga está oxidada y blanda y la pasta absorbió todo el líquido."
            fixedCode={`# Guardar componentes separados secos y combinar con el alino justo antes de comer`}
            explanation="Separar componentes húmedos, crujientes y salsas multiplica frescura y sabor."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Elige dos proteínas base, dos acompañamientos de cereal/tubérculo y dos salsas frías que te gusten para armar tu primera semana modular."
            ]}
            solutionCode={`// Ejemplo: Garbanzos + Pechuga horno | Quinoa + Patata asada | Verduras horno + Hojas lavadas | Chimichurri + Tahini.`}
            language="javascript"
            solutionExplanation="Pensar en módulos reduce la carga mental de pensar recetas nuevas cada domingo."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-01" accentColor="orange" objective="Diseñas bloques modulares combinables en lugar de repetir tápers monótonos." />

          {/* CAP 2 */}
          <h2 id="menu-y-lista" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 2. Diseño de menú semanal y lista de compra cerrada en quince minutos
          </h2>
          <p>
            <strong>Introducción:</strong> Improvisar recetas desde cero en el súper hace que compres ingredientes caros que se echan a perder. Mirar primero qué ya tienes en nevera y congelador (inventario de 3 minutos), elegir cuatro bases para la semana y ordenar la lista por pasillos acelera todo el proceso.
          </p>
          <CodeBlock
            code={`// Flujo rapido viernes/sabado (15 minutos antes de comprar):
const planificacion15Min = [
  "Min 0-3: Revisar nevera y congelador para gastar primero lo que ya existe",
  "Min 3-8: Elegir 4 comidas base + 3 cenas rapidas segun tu Plato Equilibrado",
  "Min 8-15: Agrupar lista de compra por secciones (Fruteria, Proteina, Secos, Lacteos)"
];
console.log("Pasos planificacion:", planificacion15Min.length);`}
            language="javascript"
            title="planificacion_menu_15min.js"
            output="Pasos planificacion: 3"
          />
          <CodeBlock
            code={`// Truco anti-desperdicio:
// Compra ingredientes versatiles que sirvan para al menos 2 preparaciones distintas (ej. espinacas para tortilla y crema; cebolla/pimiento para sofrito y horno).`}
            language="javascript"
            title="ingredientes_multiuso.js"
          />
          <MistakeCard
            title="Elegir seis recetas complejas exóticas que requieren dieciocho condimentos distintos cada domingo"
            language="bash"
            wrongCode={`# Comprar tarro de especia cara para usar 1 cucharadita y tirarlo caducado en 2 anos`}
            errorText="Dispara el presupuesto, alarga la cocina a cinco horas y te hace odiar el hábito."
            fixedCode={`# Rotar 4-5 recetas base simples bien dominadas y variar solo 1 plato nuevo cada dos semanas`}
            explanation="La eficiencia semanal nace de dominar pocas técnicas limpias con ingredientes cotidianos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Revisa hoy tu nevera y despensa anotando tres ingredientes olvidados que puedes usar como base de tu próximo menú."
            ]}
            solutionCode={`// Ejemplo: bote de garbanzos + medio calabacín + zanahorias -> crema de verduras + salteado especiado.`}
            language="javascript"
            solutionExplanation="Comprar desde lo que ya tienes en casa reduce la factura semanal al instante."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-02" accentColor="orange" objective="Planificas compras eficientes por secciones partiendo del inventario en casa." />

          {/* CAP 3 */}
          <h2 id="equipamiento-recipientes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 3. Equipamiento esencial y recipientes seguros: vidrio frente a plástico
          </h2>
          <p>
            <strong>Introducción:</strong> No necesitas robots carísimos para cocinar eficiente. Un cuchillo cebollero bien afilado, dos tablas grandes (evitar contaminación cruzada), dos bandejas amplias de horno, olla grande/rápida y seis a ocho recipientes de vidrio borosilicato cubren el 95 % del trabajo semanal.
          </p>
          <CodeBlock
            code={`// Kit basico de alto retorno en batch cooking:
const kitCocina = {
  cortado: "1 buen cuchillo chef 20cm + 2 tablas diferenciadas (vegetal vs crudo animal)",
  coccion: "2 bandejas amplias horno + papel vegetal + 1 olla grande + 1 sarten amplia antiadherente/acero",
  seguridad: "Termometro digital de sonda de cocina ($10-15)",
  envases: "6-8 tuppers vidrio borosilicato hermeticos (750ml-1000ml)"
};
console.log(kitCocina);`}
            language="javascript"
            title="equipamiento_esencial.js"
          />
          <CodeBlock
            code={`// Por que vidrio borosilicato gana al plastico viejo en batch cooking:
// No absorbe olores de ajo/curry, no se tine con salsa de tomate, tolera horno/lavavajillas y dura anos intacto.`}
            language="javascript"
            title="vidrio_vs_plastico.js"
          />
          <MistakeCard
            title="Calentar comidas grasas o ácidas muy calientes dentro de envases plásticos rayados o no aptos"
            language="bash"
            wrongCode={`# Meter al microondas tupper plastico deformado o envase de helado reutilizado`}
            errorText="Degrada el polímero con el calor y favorece migraciones y manchas permanentes."
            fixedCode={`# Calentar en plato ceramico o recipiente de vidrio (quitando tapa plastica o dejandola suelta para vapor)`}
            explanation="Pasar a envases de vidrio y calentar sin tapas plásticas pegadas es una mejora simple y duradera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Revisa tus recipientes actuales descartando plásticos deformados/opacos y ordena tapas y bases emparejadas en un único cajón accesible."
            ]}
            solutionCode={`// Unificar 1 o 2 tamaños apilables ahorra minutos buscando tapas cada semana.`}
            language="javascript"
            solutionExplanation="Menos fricción al guardar hace mucho más fluida la recogida de cocina."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-03" accentColor="orange" objective="Cuentas con herramientas limpias y envases seguros de vidrio borosilicato." />

          {/* CAP 4 */}
          <h2 id="haccp-temperaturas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Thermometer className="w-8 h-8 text-orange-600 shrink-0" /> 4. Seguridad alimentaria HACCP doméstica: zona de peligro y temperaturas seguras
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando cocinas comida para cuatro días ya no basta "a ojo"; la seguridad microbiológica manda. La <strong>zona de peligro térmico</strong> va de <strong>4 °C a 60 °C</strong>: cuanto menos tiempo pase un plato cocinado en esa franja al enfriar o recalentar, menor riesgo de proliferación bacteriana.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Punto crítico térmico</th>
                  <th className="p-4 font-bold">Temperatura segura</th>
                  <th className="p-4 font-bold">Regla práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Nevera doméstica</td>
                  <td className="p-4 text-emerald-700 font-semibold">&lt;= 4 °C (ideal 2–4 °C)</td>
                  <td className="p-4 text-slate-700">No llenar hasta bloquear flujo de aire frío</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Congelador</td>
                  <td className="p-4 text-emerald-700 font-semibold">&lt;= -18 °C</td>
                  <td className="p-4 text-slate-700">Mantiene inocuidad indefinida (calidad 2–4 meses)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Centro aves / recalentado</td>
                  <td className="p-4 text-emerald-700 font-semibold">&gt;= 74 °C (165 °F)</td>
                  <td className="p-4 text-slate-700">Verificar centro en piezas gruesas de pollo/pavo</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Zona de peligro (evitar demora)</td>
                  <td className="p-4 text-rose-700 font-semibold">4 °C – 60 °C</td>
                  <td className="p-4 text-slate-700">Máximo 2 horas acumuladas fuera de frío/calor</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Validador rapido de seguridad termica en batch cooking:
function verificarTiempoAmbiente(horasFuera, temperaturaAmbienteAlta = false) {
  const limiteHoras = temperaturaAmbienteAlta ? 1 : 2; // En verano >32 °C baja a 1 hora maximo
  return horasFuera <= limiteHoras ? "SEGURO para refrigerar" : "DESCARTAR por seguridad alimentaria";
}
console.log("Guiso 1.5h enfriando en cocina fresca:", verificarTiempoAmbiente(1.5, false));`}
            language="javascript"
            title="validador_zona_peligro.js"
            output="Guiso 1.5h enfriando en cocina fresca: SEGURO para refrigerar"
          />
          <MistakeCard
            title="Dejar la olla entera de lentejas o arroz cocido enfriando en la cocina toda la tarde o toda la noche"
            language="bash"
            wrongCode={`# Cocinar a las 13:00 y meter la olla caliente a la nevera a las 22:00`}
            errorText="Siete a nueve horas en zona templada permiten multiplicación bacteriana rápida y generación de toxinas termorresistentes."
            fixedCode={`# Repartir en tuppers bajos, bajar calor rapido (< 1-2h) y refrigerar cuanto antes`}
            explanation="Refrigerar rápido en envases bajos protege tanto tu salud como la de la nevera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Comprueba con un termómetro sencillo si la balda central de tu frigorífico realmente está a <= 4 °C (muchas neveras domésticas vienen a 7 °C sin saberse)."
            ]}
            solutionCode={`// Ajusta el dial de frío si supera 5 °C y evita guardar leche o carnes cocinadas en la puerta (zona más cálida).`}
            language="javascript"
            solutionExplanation="Un par de grados menos en nevera alarga de verdad la frescura segura de tus platos."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-04" accentColor="orange" objective="Aplicas temperaturas seguras HACCP y controlas la zona de peligro." />

          {/* CAP 5 */}
          <h2 id="higiene-enfriamiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 5. Higiene cruzada, lavado correcto y enfriamiento rápido antes de refrigerar
          </h2>
          <p>
            <strong>Introducción:</strong> Dos gestos evitan casi todas las intoxicaciones en cocina doméstica: separar tajantemente lo crudo animal de lo vegetal listo para comer (tablas y cuchillos) y usar baño de enfriamiento rápido cuando haces ollas grandes de cremas, caldos o legumbres.
          </p>
          <CodeBlock
            code={`// Orden higienico obligatorio si usas una sola encimera:
// Paso 1: Cortar PRIMERO todas las verduras, frutas y hierbas limpias -> apartar.
// Paso 2: Al final, sobre tabla dedicada lavable, manipular carnes o aves crudas.
// Paso 3: Nunca lavar pollo crudo bajo el grifo (salpica gotas bacterianas por toda la cocina; el calor >74 °C lo sanea).`}
            language="javascript"
            title="orden_anti_contaminacion_cruzada.js"
          />
          <CodeBlock
            code={`// Enfriado rapido de cremas o guisos calientes en 15 minutos:
// Repartir en tuppers de < 5cm de altura o colocar la olla en fregadero con agua fria/hielo removiendo 10 min antes de refrigerar.`}
            language="javascript"
            title="metodo_enfriado_rapido.js"
          />
          <MistakeCard
            title="Lavar pechugas o carne cruda en el fregadero o reutilizar la misma tabla sin lavar con agua caliente y jabón"
            language="bash"
            wrongCode={`# Enjuagar pollo crudo bajo el chorro salpicando vasos limpios de la escurridora`}
            errorText="Las salpicaduras dispersan Campylobacter o Salmonella hasta 80 cm alrededor del fregadero."
            fixedCode={`# Secar con papel desechable si hace falta y cocinar directo hasta >= 74 °C internos`}
            explanation="No lavar carne cruda es recomendación unánime de todas las agencias de seguridad alimentaria."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Asigna colores o marcas claras a tus dos tablas de cortar: una exclusiva para vegetales/frutas y otra para carnes o pescados crudos."
            ]}
            solutionCode={`// Lava siempre cuchillos y tablas entre tandas crudas y cocinadas con agua caliente y detergente.`}
            language="javascript"
            solutionExplanation="Separar superficies vuelve imposible la contaminación cruzada."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Plan e Inocuidad"
            question="¿Qué debes hacer con una olla grande de arroz o guiso recién cocinada que planeas comer durante la semana?"
            options={[
              "Repartir en recipientes bajos poco profundos, enfriar rápido (< 1–2 horas) y refrigerar a <= 4 °C (o congelar raciones del jueves/viernes)",
              "Dejarla tapada sobre el fogón apagado hasta la mañana siguiente para no calentar la nevera",
              "Mezclar lechuga aliñada encima mientras aún está caliente",
              "Lavar el pollo crudo en el grifo antes de hervir"
            ]}
            correctIndex={0}
            explanation="Correcto: salir rápido de la zona de peligro térmico (4 °C–60 °C) mediante recipientes bajos protege de intoxicaciones."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-05" accentColor="orange" objective="Evitas contaminación cruzada y aplicas enfriado rápido seguro." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ejecución Paralela y Bases</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: mise en place, cocción paralela, proteínas, granos y salsas variadas.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="mise-en-place-orden" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 6. Orden y mise en place para cocinar en dos horas y media sin caos
          </h2>
          <p>
            <strong>Introducción:</strong> El estrés en cocina viene de picar una cebolla mientras otra sartén se quema y el fregadero está lleno de botes. Hacer <strong>mise en place</strong> —sacar todo, lavar y cortar primero junto a un bol para cáscaras y limpiar sobre la marcha— baja el tiempo total a la mitad.
          </p>
          <CodeBlock
            code={`// Regla de flujo limpio en 3 pasos antes de encender ningun fuego:
// 1. Vaciar lavavajillas / escurridor y colocar bol grande en encimera para peladuras organicas.
// 2. Precalentar horno primero (si vas a asar) mientras lavas y cortas TODAS las verduras juntas.
// 3. Lavar cuchillo y tabla entre bloques mientras el horno y las ollas trabajan solos.`}
            language="javascript"
            title="flujo_mise_en_place.js"
          />
          <CodeBlock
            code={`// Truco profesional barato: forra las bandejas de horno con papel vegetal -> cero rascar quemaduras al terminar.`}
            language="javascript"
            title="papel_vegetal_limpieza.js"
          />
          <MistakeCard
            title="Empezar a cocinar con el fregadero lleno de platos sucios y sin haber picado ingredientes"
            language="bash"
            wrongCode={`# Cortar con prisa mientras el aceite humea y no hay espacio limpio en la encimera`}
            errorText="Provoca estrés, cortes accidentales, comida quemada y montaña de cacharros al final."
            fixedCode={`# 25 min de preparacion limpia inicial en frio -> luego ejecucion tranquila en paralelo`}
            explanation="Empezar con fregadero vacío hace que terminar y recoger lleve diez minutos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "En tu próxima sesión de cocina, aplica el bol de restos orgánicos + picado completo de verduras antes de encender el primer fogón."
            ]}
            solutionCode={`// Notarás cómo baja el ruido y desaparecen las prisas mientras cuecen las bases.`}
            language="javascript"
            solutionExplanation="Separar fase de corte de fase de calor ordena mentalmente toda la cocina."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-06" accentColor="orange" objective="Aplicas mise en place previa manteniendo encimera limpia y sin estrés." />

          {/* CAP 7 */}
          <h2 id="coccion-simultanea" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-orange-600 shrink-0" /> 7. Cocción simultánea: horno en bandejas, olla rápida, vapor y sartén
          </h2>
          <p>
            <strong>Introducción:</strong> El truco del tiempo en batch cooking no es picar más rápido: es aprovechar cocciones pasivas en paralelo. Mientras el horno asa verduras y muslos de pollo durante 30 minutos sin vigilarte, la olla cuece quinoa o lentejas y tú solo preparas dos salsas en frío.
          </p>
          <CodeBlock
            code={`// Uso simultaneo de 3 zonas de calor (tiempo total ~40 min por bloque):
const paralelo = {
  zonaHorno: "2 bandejas (arriba proteinas, abajo verduras duras/tuberculos a 200 °C)",
  zonaFogon1: "Olla con cereal/legumbre (arroz, quinoa o guiso lento con tapa)",
  zonaFria: "Lavar hojas verdes + batir 2 salsas + hervir 6 huevos en cazo 10 min"
};
console.log(paralelo);`}
            language="javascript"
            title="coccion_paralela_3_zonas.js"
          />
          <CodeBlock
            code={`// Por que no mezclar verduras de coccion lenta y rapida en la misma bandeja sin criterio:
// Calabaza/patata/zanahoria requieren 30-35 min; brocoli/calabacin/pimiento quedan perfectos en 18-22 min.`}
            language="javascript"
            title="tiempos_bandeja_horno.js"
          />
          <MistakeCard
            title="Poner demasiadas verduras amontonadas en una sola bandeja pequeña de horno"
            language="bash"
            wrongCode={`# Apilar 1.5 kg de verduras unas encima de otras -> sueltan agua y se cuecen blandas sin dorar`}
            errorText="El vapor atrapado deja textura aguada en lugar de bordes caramelizados sabrosos."
            fixedCode={`# Repartir en 2 bandejas amplias sin solapar piezas, con poco aceite y sal al gusto`}
            explanation="El espacio libre entre trozos permite evaporar humedad y dorar de verdad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Diseña tu próxima tanda combinando al menos dos cocciones pasivas simultáneas (ej. horno + olla) mientras preparas una salsa rápida en frío."
            ]}
            solutionCode={`// Pon temporizador visible independiente para cada fuente de calor para no olvidar ninguna bandeja.`}
            language="javascript"
            solutionExplanation="Los temporizadores liberan atención para trabajar relajado."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-07" accentColor="orange" objective="Orquestas horno, fuegos y preparaciones frías en paralelo sin caos." />

          {/* CAP 8 */}
          <h2 id="proteinas-base" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-orange-600 shrink-0" /> 8. Proteínas base jugosas y seguras: legumbres, aves, pescado, huevo y tofu
          </h2>
          <p>
            <strong>Introducción:</strong> Las pechugas secas de táper arruinaron la fama del batch cooking. Elegir cortes más jugosos (contramuslos deshuesados, guisos en salsa, albóndigas al horno), respetar temperatura exacta con termómetro, usar legumbres especiadas, huevos cocidos con cáscara y tofu marinado mantiene jugosidad hasta el cuarto día.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Proteína base</th>
                  <th className="p-4 font-bold">Preparación ideal batch</th>
                  <th className="p-4 font-bold">Plazo seguro en nevera</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Pollo / Pavo (contramuslo / guiso)</td>
                  <td className="p-4 text-slate-700">Horno o estofado justo hasta 74 °C internos</td>
                  <td className="p-4 text-slate-700">3–4 días (congelar el resto)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Legumbres cocidas (lentejas/garbanzos)</td>
                  <td className="p-4 text-slate-700">Olla con laurel/comino o bote bien enjuagado</td>
                  <td className="p-4 text-emerald-700 font-semibold">4 días (congelan excelente)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Huevos cocidos</td>
                  <td className="p-4 text-slate-700">Cocer 10 min → enfriar en agua fría → guardar con cáscara</td>
                  <td className="p-4 text-emerald-700 font-semibold">Hasta 5–7 días con cáscara entera</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Pescado azul / blanco</td>
                  <td className="p-4 text-slate-700">Horno o plancha solo para primeros 1–2 días</td>
                  <td className="p-4 text-amber-700 font-semibold">1–2 días máx. (o comer conservas naturales)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Truco para contramuslos o tofu super jugosos al recalentar:
// Marina en aceite de oliva, limon/vinagre suave, ajo en polvo, pimenton y sal antes de hornear 22 min a 200 °C.`}
            language="javascript"
            title="marinado_proteina_jugosa.js"
          />
          <MistakeCard
            title="Cocinar pescado fresco el domingo para comerlo el viernes tras cinco días en nevera"
            language="bash"
            wrongCode={`# Guardar merluza cocinada 5 dias en frigorifico`}
            errorText="El pescado cocinado pierde rápidamente textura y seguridad microbiológica pasadas 48 horas."
            fixedCode={`# Comer pescado fresco lunes-martes; jueves-viernes usar legumbres, huevo, carne congelada o buenas conservas (sardinas/caballa)`}
            explanation="Ajustar cada proteína al día exacto de la semana evita desperdicio y riesgos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Prepara una tanda de 6 huevos cocidos refrigerados con cáscara intacta: resuelven desayunos, ensaladas y cenas en treinta segundos."
            ]}
            solutionCode={`// Etiqueta con lápiz la fecha en el cartón o recipiente para llevar control exacto.`}
            language="javascript"
            solutionExplanation="Los huevos cocidos con cáscara mantienen mucho mejor la humedad que ya pelados."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-08" accentColor="orange" objective="Preparas proteínas jugosas adaptadas al día semanal de consumo." />

          {/* CAP 9 */}
          <h2 id="vegetales-y-granos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 9. Carbohidratos complejos y vegetales asados conservando buena textura
          </h2>
          <p>
            <strong>Introducción:</strong> Verduras ligeramente firmes (al dente) al sacarlas del horno quedan perfectas al recalentar dos días después; si las sacas ya pasadas el domingo, al microondas el miércoles quedarán puré. Igual con patatas, boniatos, quinoa y granos bien escurridos.
          </p>
          <CodeBlock
            code={`// Dos estrategias de vegetales complementarias para toda la semana:
// 1. Cocinados firmes al horno/vapor: brocoli, coliflor, pimientos, zanahoria, calabacin, boniato.
// 2. Crudos lavados, escurridos y envueltos en papel absorbente dentro de tupper: espinacas, rucula, zanahoria rallada, cherrys.`}
            language="javascript"
            title="vegetales_cocidos_y_crudos.js"
          />
          <CodeBlock
            code={`// Truco para hojas verdes que duren 5-6 dias frescas:
// Lavar -> centrifugar/secar MUY bien -> guardar con 1 hoja de papel cocina arriba y abajo para absorber condensacion.`}
            language="javascript"
            title="truco_hojas_verdes_5_dias.js"
          />
          <MistakeCard
            title="Guardar espinacas o lechuga húmedas en bolsa cerrada haciendo que se pudran en 48 horas"
            language="bash"
            wrongCode={`# Meter hojas mojadas recien lavadas en bolsa hermetica`}
            errorText="El exceso de agua estancada pudre las hojas en dos días."
            fixedCode={`# Secar bien y añadir papel absorbente renovado a mitad de semana`}
            explanation="Controlar la humedad alarga el doble la vida crujiente de cualquier vegetal."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Lava, seca y guarda hoy un táper grande de hojas verdes o crudités listos (bastones de zanahoria/pepino) con papel absorbente."
            ]}
            solutionCode={`// Abrir la nevera y encontrar verdura ya lista para emplatar en 10 segundos garantiza que la comas cada día.`}
            language="javascript"
            solutionExplanation="Eliminar el paso de lavar y pelar entre semana multiplica tu consumo real de vegetales."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-09" accentColor="orange" objective="Conservas textura firme en verduras asadas, granos y hojas frescas." />

          {/* CAP 10 */}
          <h2 id="salsas-y-variedad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-orange-600 shrink-0" /> 10. Salsas rápidas y especias para variar sabores en treinta segundos
          </h2>
          <p>
            <strong>Introducción:</strong> La misma pechuga y arroz asados saben a Mediterráneo con pesto/limón, a Oriente Medio con tahini-comino o a cocina asiática con soja-jengibre-sésamo. Tener dos o tres frascos de salsa casera en puerta de nevera transforma cualquier base neutra al instante.
          </p>
          <CodeBlock
            code={`// Tres salsas rapidas en 3 minutos (duran 5-7 dias en frasco cristal cerrado):
const salsas = {
  mediterranea: "AOVE + limon + oregano + ajo picado + pizca sal",
  cremosaLigera: "Yogur natural + zumo limon + pepino rallado/eneldo + pimienta (estilo tzatziki)",
  asiaticaRapida: "Salsa soja baja sal + vinagre arroz + jengibre + aceite sesamo + gota miel/datil"
};
console.log(salsas);`}
            language="javascript"
            title="tres_salsas_versatiles.js"
          />
          <CodeBlock
            code={`// Condimentos secos de despensa que cambian perfil al instante:
// Pimenton ahumado, curry suave, comino, oregano, levadura nutricional, semillas tostadas.`}
            language="javascript"
            title="especias_perfil_sabor.js"
          />
          <MistakeCard
            title="Añadir aderezos comerciales cargados de azúcar, aceites refinados y aditivos a bases saludables"
            language="bash"
            wrongCode={`# Echar 3 cucharadas de salsa industrial de bote con 25g de azucar/100g encima de la ensalada`}
            errorText="Anulas parte del beneficio nutricional gastando el doble en envases."
            fixedCode={`# Batir 3 minutos un tarro semanal con aceite virgen, limon/yogur y hierbas reales`}
            explanation="Una salsa casera tarda tres minutos y eleva el sabor de toda la semana."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Prepara hoy un tarro pequeño con una de las tres salsas de este capítulo para acompañar tus platos de la semana."
            ]}
            solutionCode={`// Usa un tarro reciclado limpio de cristal con tapa metálica para agitar la vinagreta en diez segundos.`}
            language="javascript"
            solutionExplanation="Agitar y servir evita ensuciar batidoras."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Ejecución y Sabor"
            question="¿Qué truco evita que las verduras asadas en bandeja salgan cocidas y aguadas en vez de sabrosas y doradas?"
            options={[
              "Repartirlas separadas sin amontonar en dos bandejas amplias a temperatura alta (~200 °C) agrupando tiempos de cocción similares",
              "Apilar 2 kilos de verduras juntas en una fuente honda",
              "Aliñar las hojas de lechuga cuatro días antes",
              "Cocer el pollo siempre sin medir punto de temperatura ni jugosidad"
            ]}
            correctIndex={0}
            explanation="Correcto: dejar espacio entre trozos permite evaporar humedad y dorar; las salsas aparte evitan reblandecer."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-10" accentColor="orange" objective="Multiplicas variedad gastronómica con salsas rápidas y especias base." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Conservación, Congelado y Ahorro</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: plazos en nevera, congelación, recalentado y reducción de desperdicio.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="nevera-plazos-fifo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-orange-600 shrink-0" /> 11. Plazos reales en nevera (3–4 días), organización FIFO y etiquetado claro
          </h2>
          <p>
            <strong>Introducción:</strong> ¿Cuántas veces encontraste un táper misterioso al fondo de la balda sin recordar si llevaba tres o nueve días ahí? Usar cinta de pintor y marcador para poner nombre y fecha ("Lentejas — Dom 06/12") más la regla <strong>FIFO</strong> (lo más antiguo delante) elimina dudas y desperdicio.
          </p>
          <CodeBlock
            code={`// Mapa de vida util segura aproximada en nevera a <= 4 °C:
const diasSegurosNevera = {
  pescadoCocinados: 2,
  arrozYPastaCocidos: 3,
  avesCarnesYLegumbres: 4,
  huevosDurosConCascara: 6,
  salsasBaseVinagreta: 7
};
console.log(diasSegurosNevera);`}
            language="javascript"
            title="plazos_seguros_nevera.js"
          />
          <CodeBlock
            code={`// Formato de etiqueta legible para evitar dudas el jueves:
// "POLLO LIMON | Hecho: Dom 06/12 | Consumir antes de: Mie 09/12 (o Congelar)"`}
            language="javascript"
            title="formato_etiqueta_fifo.js"
          />
          <MistakeCard
            title="Confiar en la memoria ('creo que esto lo cociné el lunes, o fue el sábado pasado') o usar la regla de oler"
            language="bash"
            wrongCode={`# Oler comida cocinada de hace 6 dias y decidir comerla porque "no huele agrio"`}
            errorText="Muchas bacterias causantes de toxiinfección alimentaria no alteran el olor ni el sabor inicial del alimento."
            fixedCode={`# Etiquetar con fecha de coccion y pasar a congelador el dia 1 todo lo previsto para final de semana`}
            explanation="El etiquetado tarda diez segundos y elimina dudas por completo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Coloca un rollo pequeño de cinta de papel y un rotulador permanente en un cajón de la cocina para fechar cada táper y bolsa que guardes."
            ]}
            solutionCode={`// Escribe siempre: [Qué es] + [Fecha cocinado o caducidad].`}
            language="javascript"
            solutionExplanation="Ver las fechas al abrir la nevera organiza automáticamente qué comes primero."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-11" accentColor="orange" objective="Aplicas plazos seguros de 3–4 días, etiquetado claro y rotación FIFO." />

          {/* CAP 12 */}
          <h2 id="congelacion-segura" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 12. Congelación y descongelación segura sin pérdida de textura ni agua
          </h2>
          <p>
            <strong>Introducción:</strong> El congelador es el mejor aliado del batch cooking para jueves, viernes o semanas futuras: congela en porciones individuales planas (enfrían y descongelan mucho más rápido), saca el máximo aire para evitar quemaduras por frío y descongela siempre dentro de la nevera desde la noche anterior.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Comportamiento al congelar</th>
                  <th className="p-4 font-bold">Alimentos y platos</th>
                  <th className="p-4 font-bold">Consejo práctico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-emerald-700">Congela excelente</td>
                  <td className="p-4 text-slate-700">Legumbres guisadas, cremas sin nata, salsas tomate, arroz porcionado, carnes estofadas</td>
                  <td className="p-4 text-slate-700">Porcionar en envases individuales planos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-amber-700">Requiere escaldado previo</td>
                  <td className="p-4 text-slate-700">Brócoli, judías verdes, zanahoria cruda</td>
                  <td className="p-4 text-slate-700">Blanquear 2–3 min y enfriar con hielo antes</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-rose-700">Evitar congelar</td>
                  <td className="p-4 text-slate-700">Lechuga fresca, pepino, patata entera cocida, mayonesa/emulsiones lácteas</td>
                  <td className="p-4 text-slate-700">Consumir frescos o añadir tras recalentar</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Que congela excelente vs que pierde textura al congelar:
// EXCELENTE: Guisos de legumbres, salsas tomate/pesto, cremas sin nata, albondigas, pechuga/muslos en salsa, pan rebanado, arroz en porcion.
// EVITAR CONGELAR: Lechuga, pepino, patata cocida en trozos grandes (queda arenosa), mayonesa o salsas con mucha nata (se cortan).`}
            language="javascript"
            title="guia_congelacion_textura.js"
          />
          <CodeBlock
            code={`// Tres pasos para congelar sin quemadura por frio:
// 1. Enfriar bien antes | 2. Extraer maximo aire posible / envase ajustado | 3. Etiquetar fecha + racion`}
            language="javascript"
            title="congelado_sin_aire.js"
          />
          <MistakeCard
            title="Dejar descongelar filetes de pollo o guisos encima de la encimera de 08:00 a 14:00"
            language="bash"
            wrongCode={`# Sacar carne congelada por la manana y dejarla horas a temperatura ambiente`}
            errorText="La capa exterior pasa varias horas en la zona de peligro térmico (4 °C–60 °C) mientras el centro aún sigue congelado."
            fixedCode={`# Pasar del congelador a un plato hondo en la balda inferior de la nevera 12-24h antes`}
            explanation="La descongelación lenta en nevera es segura, conserva jugos y evita contaminación."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Congela en porciones individuales etiquetadas dos raciones de tu próximo guiso o crema para tener 'comida de emergencia saludable' lista dentro de dos semanas."
            ]}
            solutionCode={`// Al congelar en bolsa zip aplastada en horizontal, apilas como libros y descongelas en la mitad de tiempo.`}
            language="javascript"
            solutionExplanation="Tener 4–6 raciones sanas en congelador salva las semanas caóticas sin pedir comida rápida."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-12" accentColor="orange" objective="Congelas en raciones individuales protegiendo textura y descongelas seguro." />

          {/* CAP 13 */}
          <h2 id="recalentado-seguro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Thermometer className="w-8 h-8 text-orange-600 shrink-0" /> 13. Recalentado uniforme seguro y gestión prudente de sobras y arroz cocido
          </h2>
          <p>
            <strong>Introducción:</strong> El microondas calienta de fuera hacia dentro dejando a veces bordes ardiendo y centro tibio. Tapar sin cerrar hermético (dejando rendija de vapor), añadir una cucharadita de agua si es arroz o pasta, y remover a mitad del tiempo asegura temperatura uniforme (≥ 74 °C) y mejor textura.
          </p>
          <CodeBlock
            code={`// Pasos de recalentado uniforme en microondas o sarten:
const recalentarBien = [
  "1. Sacar solo la porcion exacta del dia (no recalentar todo el tupper grande).",
  "2. Anadir 1 cucharada de agua/caldo sobre arroces o carnes + cubrir suelto para generar vapor.",
  "3. Calentar al 70-80% potencia en dos tandas removiendo en medio hasta que humee el centro (>= 74 °C)."
];
console.log("Reglas recalentar:", recalentarBien.length);`}
            language="javascript"
            title="protocolo_recalentado.js"
            output="Reglas recalentar: 3"
          />
          <MistakeCard
            title="Volver a congelar alimentos crudos que ya fueron descongelados en nevera sin haberlos cocinado antes"
            language="bash"
            wrongCode={`# Descongelar pollo crudo y volverlo a meter crudo al congelador sin cocinarlo`}
            errorText="Aumenta el deterioro celular y la carga bacteriana acumulada."
            fixedCode={`# Si descongelaste carne o pescado crudo, cocinalo primero completamente; luego ya cocinado si puede congelarse`}
            explanation="Cocinar completamente reinicia con seguridad la posibilidad de congelar la receta terminada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Prueba esta semana recalentar tu arroz o salteado con una cucharadita de agua y pausa intermedia para remover."
            ]}
            solutionCode={`// Notarás al instante que recupera suavidad sin quedar seco ni gomoso en los bordes.`}
            language="javascript"
            solutionExplanation="El vapor retenido suavemente evita resecar proteínas y granos."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-13" accentColor="orange" objective="Recalentas raciones puntuales uniformemente cuidando humedad e inocuidad." />

          {/* CAP 14 */}
          <h2 id="ahorro-desperdicio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 14. Ahorro económico semanal y despensa viva contra el desperdicio
          </h2>
          <p>
            <strong>Introducción:</strong> Tirar verduras marchitas o pedir comida por cansancio a última hora sangra el presupuesto mensual silenciosamente. Planificar una "noche de reciclaje creativo" los jueves (tortillas, salteados, cremas o fajitas con restos buenos) limpia la nevera y ahorra cientos al año.
          </p>
          <CodeBlock
            code={`// Impacto economico anual de sustituir solo 2 pedidos/comidas improvisadas por semana ($14 vs $4 casero):
const ahorroPorComida = 14 - 4; // $10
const comidasMes = 8;
console.log("Ahorro anual directo estimado:", ahorroPorComida * comidasMes * 12);`}
            language="javascript"
            title="ahorro_anual_batch.js"
            output="Ahorro anual directo estimado: 960"
          />
          <MistakeCard
            title="Comprar bolsas gigantes 'oferta 3x2' de productos frescos perecederos que no vas a consumir en cuatro días"
            language="bash"
            wrongCode={`# Comprar 3 mallas de espinaca o fresas por oferta -> tirar la mitad con moho el viernes`}
            errorText="Pagar tres para tirar uno y medio resulta más caro que comprar la cantidad exacta fresca."
            fixedCode={`# Aplicar ofertas 2x1 solo en no perecederos (legumbres, aceite, conservas, avena) o productos congelables`}
            explanation="La oferta falsa en productos muy perecederos es la trampa más común del desperdicio doméstico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Revisa tu basura alimentaria durante siete días anotando qué alimento terminó tirado para ajustar a la baja su cantidad en la siguiente lista."
            ]}
            solutionCode={`// Reducir solo dos compras excesivas semanales paga de sobra unos envases buenos de vidrio.`}
            language="javascript"
            solutionExplanation="Ajustar cantidades según consumo real optimiza presupuesto sin esfuerzo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Conservación y Recalentado"
            question="¿Cuál es la práctica más segura si descongelas carne o pescado crudo en la nevera y finalmente cambias de planes ese día?"
            options={[
              "Cocinarlo completamente por encima de la temperatura segura antes de volver a refrigerarlo por 2–3 días o congelar el plato ya cocinado",
              "Volver a congelarlo en crudo inmediatamente tras haber estado descongelado",
              "Dejarlo descongelar sobre la mesa de la cocina todo el día siguiente",
              "Comprobar el olor crudo y congelarlo dos semanas más"
            ]}
            correctIndex={0}
            explanation="Correcto: cocinar el alimento descongelado asegura eliminación bacteriana antes de refrigerar o congelar de nuevo."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-14" accentColor="orange" objective="Reduces desperdicio y ahorras presupuesto mediante rotación y despensa viva." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Cronograma Domingo 150 Min</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: hoja de ruta cronometrada paso a paso para empezar este fin de semana.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="cronograma-150-min" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-orange-600 shrink-0" /> 15. Cronograma exacto de una sesión de batch cooking de 150 minutos
          </h2>
          <p>
            <strong>Introducción:</strong> Seguir una línea temporal ordenada convierte el batch cooking en una actividad relajada con música o podcast mientras todo avanza sin embotellamientos. Aquí tienes el cronograma exacto listo para replicar este mismo domingo.
          </p>
          <CodeBlock
            code={`// Cronograma maestro de 150 minutos (2.5 horas total incluyendo limpieza):
const cronogramaDomingo = {
  min_00_10: "Precalentar horno 200 °C + vaciar fregadero + sacar tablas, cuchillo y tuppers",
  min_10_35: "Lavar y picar TODAS las verduras limpias; alinear en 2 bandejas con papel vegetal",
  min_35_55: "Horno en marcha (verduras + proteina en tabla separada) + poner a hervir cereal/legumbre y huevos",
  min_55_85: "Lavar y secar hojas verdes; preparar 2 salsas rapidas en frascos + crema/salteado rapido en sarten",
  min_85_115: "Sacar bandejas y ollas; dividir guisos calientes en tuppers bajos para enfriar rapido",
  min_115_150: "Limpiar encimera y ollas, etiquetar envases con fecha, refrigerar <=4 °C y congelar porciones jue/vie"
};
console.log(cronogramaDomingo);`}
            language="javascript"
            title="cronograma_150_minutos.js"
          />
          <MistakeCard
            title="Intentar cocinar siete comidas, siete cenas y cinco desayunos desde cero el primer domingo"
            language="bash"
            wrongCode={`# Empezar con 14 platos distintos en una sesion -> acabar agotado a las 22:00 sin ganas de repetir`}
            errorText="La ambición excesiva en la primera sesión quema el hábito."
            fixedCode={`# Empezar resolviendo SOLO 4 comidas laborales de lunes a jueves en 90-120 min`}
            explanation="Cuando dominas las cuatro comidas base en menos de dos horas, ampliar después es facilísimo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Bloquea un hueco de dos horas este fin de semana y ejecuta una versión reducida preparando únicamente dos proteínas base, dos verduras asadas, un grano y una salsa."
            ]}
            solutionCode={`// Lunes a miércoles resueltos sin cocinar entre semana -> comprueba cuánto tiempo y paz ganas por la tarde.`}
            language="javascript"
            solutionExplanation="Sentir el alivio del lunes y martes por la tarde engancha al hábito positivo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Ejecución"
            question="¿Cuál es el mejor alcance para tu primera sesión real de batch cooking sin quemarte?"
            options={[
              "Preparar bases modulares suficientes para 3–4 días laborales (lunes a jueves) en 90–120 minutos, etiquetar por fecha y congelar excedentes",
              "Intentar cocinar 21 platos complejos distintos el primer día",
              "Dejar todo enfriando fuera de nevera durante seis horas antes de tapar",
              "Guardar toda la comida en envases de plástico sin fecha"
            ]}
            correctIndex={0}
            explanation="Correcto: empezar cubriendo de lunes a jueves de forma ágil y segura consolida el hábito sin agotamiento."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-15" accentColor="orange" objective="Ejecutas una sesión batch completa ordenada, segura y libre de estrés." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 6 Planes y Guías Prácticas de Batch Cooking
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas en JSON y JavaScript para armar combinaciones semanales, validar seguridad HACCP y controlar tu despensa y congelador.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Menú modular JSON lunes a viernes con 4 bases</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "lunes": "Bowl de quinoa + pollo limon + brocoli asado + salsa yogur",
  "martes": "Garbanzos salteados + pimiento/cebolla asados + tahini + hojas verdes",
  "miercoles": "Ensalada tibia patata asada + huevos cocidos + tomate + pesto",
  "jueves": "Arroz (descongelado) + pollo limon + verduras + salsa soja-sesamo",
  "viernes": "Crema verduras (descongelada) + tosta integral con conserva sardinas"
}`}
              language="json"
              title="proyecto_1_menu_modular_5d.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Tabla de referencia de temperaturas seguras HACCP</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`const temperaturasHACCP = {
  neveraMaxC: 4,
  congeladorMaxC: -18,
  zonaPeligroMinC: 4,
  zonaPeligroMaxC: 60,
  centroAvesYRecalentadoMinC: 74
};
console.log(temperaturasHACCP);`}
              language="javascript"
              title="proyecto_2_temperaturas_haccp.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Validador de días seguros según tipo de plato cocinado</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function destinoRecomendado(tipoPlato, diaObjetivoDeSemana) {
  const maxDiasNevera = tipoPlato === "pescado" ? 2 : tipoPlato === "arroz" ? 3 : 4;
  return diaObjetivoDeSemana <= maxDiasNevera ? "Refrigerar <=4 °C" : "Congelar en porcion desde Dia 0";
}
console.log("Arroz para Jueves (dia 4):", destinoRecomendado("arroz", 4));`}
              language="javascript"
              title="proyecto_3_destino_nevera_congelador.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Checklist de limpieza e higiene anti-contaminación cruzada</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "lavadoManosAntesYTrasCrudos": true,
  "tablaVerdurasSeparadaDeCrudos": true,
  "polloNoLavadoEnFregadero": true,
  "enfriadoEnRecipientesBajos": true,
  "etiquetaConFechaVisible": true
}`}
              language="json"
              title="proyecto_4_higiene_cruzada.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Fondo de Despensa Viva para improvisar en 10 minutos</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "botesConserva": ["garbanzos cocidos", "lentejas cocidas", "tomate triturado natural", "sardinas/caballa"],
  "secos": ["avena", "quinoa", "arroz basmati", "pasta integral", "nueces"],
  "congeladorEmergencia": ["espinacas", "guisantes", "brocoli", "frutos rojos", "2 cremas porcionadas"]
}`}
              language="json"
              title="proyecto_5_despensa_viva.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Calculador de ahorro anual en presupuesto alimentario</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function ahorroBatchAnual(pedidosEvitadosSemana, costePedido, costeCasero) {
  return (costePedido - costeCasero) * pedidosEvitadosSemana * 50; // 50 semanas utiles
}
console.log("Ahorro anual evitando 3 pedidos/sem ($13 vs $4):", ahorroBatchAnual(3, 13, 4));`}
              language="javascript"
              title="proyecto_6_ahorro_anual_cocina.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario de Cocina Batch e Inocuidad (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-orange-600 shrink-0" /> Preguntas Frecuentes sobre Cocina y Nutrición Batch
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-orange-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes oficiales de seguridad alimentaria y guías</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">FoodSafety.gov — Tablas oficiales de conservación en frío y temperaturas <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.who.int/es/publications/i/item/9789241594639" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OMS — Cinco claves para la inocuidad de los alimentos <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Combina tu cocina semanal con estas guías prácticas:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/alimentacion-saludable" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-orange-600 hover:bg-orange-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Alimentación Saludable
                </Link>
                <Link href="/guias/como-ahorrar-dinero" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-orange-800 bg-orange-100 hover:bg-orange-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Cómo Ahorrar Dinero
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="cocina-nutricion-batch" />

          <div className="bg-orange-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Completa Tu Semana Saludable con Nutrición y Descanso
              </h2>
              <p className="text-orange-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Cocinar bases limpias libera horas cada tarde para moverte al aire libre, cenar ligero más temprano y mejorar tu descanso nocturno.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/alimentacion-saludable" className="no-underline bg-white text-orange-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 transition-all shadow-lg flex items-center gap-2">
                  Alimentación Saludable <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/nutricion-antiinflamatoria" className="no-underline bg-orange-700 text-white border border-orange-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-800 transition-all shadow-lg flex items-center gap-2">
                  Nutrición Anti-inflamatoria <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
