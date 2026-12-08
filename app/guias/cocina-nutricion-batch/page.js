import Link from 'next/link';
import Image from 'next/image';
import {
  Utensils, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Clock, Thermometer, CheckCircle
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
  { term: "Enfriamiento Rápido en Poco Fondo", definition: "Repartir comida caliente en recipientes poco profundos (≤ 5 cm) para bajar temperatura rápido antes de cerrar hermético y meter en nevera.", example: "Evita condensación excesiva y riesgo térmico" },
  { term: "Cocción en Bandejas (Sheet Pan)", definition: "Asar simultáneamente una o dos bandejas amplias de horno con verduras variadas o proteínas aprovechando un único precalentamiento.", example: "Brócoli, calabacín, pimiento y cebolla en 25 min" },
  { term: "Almidón Resistente", definition: "Fracción de almidón que tras cocer y refrigerar 12–24 horas (patata, arroz, legumbres) cambia parcialmente su estructura y alimenta microbiota colónica.", example: "Ensalada fría o tibia de patata cocida refrigerada" },
  { term: "Remojo Activo de Legumbres", definition: "Hidratar legumbres secas 8–12 horas desechando el agua de remojo y cocerlas en agua limpia para acortar cocción y mejorar digestibilidad.", example: "Añadir laurel o comino al cocer garbanzos" },
  { term: "Termómetro de Sonda Alimentaria", definition: "Herramienta económica de cocina que verifica el centro interno de aves/carnes (por ejemplo, 74 °C en ave) evitando tanto riesgo crudo como carne reseca.", example: "Pechuga jugosa segura justo a 74 °C" },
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
    a: "Como regla segura general en frigorífico bien regulado (≤ 4 °C): pescados y mariscos cocinados 1–2 días; arroz o pasta cocidos 2–3 días (enfriados rápido tras cocer); carnes, aves y huevos cocidos 3–4 días; cremas vegetales y legumbres cocidas 3–4 días. Si vas a comer algo el jueves o viernes y cocinaste el domingo, congela directamente esas porciones el mismo domingo."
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
    a: "Ese problema solo pasa con el 'meal prep' rígido de poner exactamente los mismos cinco tápers idénticos de pollo con arroz. Si cocinas bases neutras modulares (bandeja de verduras, legumbres cocidas, quinoa o arroz, pollo o tofu) y añades en el último minuto una salsa distinta (pesto, tahini-limón, pico de gallo, curry rápido), cada comida parece recién hecha."
  },
  {
    q: "¿Necesito comprar veinte tápers nuevos caros para empezar a hacer batch cooking?",
    a: "Con 6 a 8 recipientes herméticos de vidrio de tamaño medio (750 ml–1 L) más 2 botes grandes para verduras o cremas sobra para empezar. Reutiliza botes limpios de conservas de cristal para salsas y aliños."
  },
  {
    q: "¿Qué alimentos NO conviene cocinar ni mezclar con cuatro días de antelación?",
    a: "Lechugas delicadas ya aliñadas con aceite y vinagre (se quedan lacias en horas; lávalas y sécalas bien y aliña al servir), huevo frito o poché, pescados crujientes rebozados y pasta muy pasada de cocción (cuécela al dente si irá refrigerada)."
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
    dateModified: '2026-12-07',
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
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Utensils className="w-4 h-4 text-orange-600" /> 6 plantillas + Glosario</span>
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
            <strong>Aviso educativo y de inocuidad alimentaria (YMYL):</strong> Esta guía divulga organización culinaria y buenas prácticas domésticas de higiene basadas en agencias de seguridad alimentaria; respeta siempre temperaturas seguras de cocción y refrigeración, fechas de caducidad y protocolos estrictos de alergias, especialmente al cocinar para niños pequeños, embarazadas, adultos mayores o personas inmunocomprometidas.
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
            Muchas personas intentan organizar su cocina el domingo rellenando cinco recipientes idénticos con pechuga seca, arroz blanco y brócoli cocido. El lunes sabe aceptable, el martes cansa un poco y el jueves, al abrir la nevera, acabas pidiendo comida a domicilio simplemente por hartazgo sensorial. Ese agotamiento no es culpa tuya: es el defecto estructural del <em>meal prep</em> rígido.
          </p>
          <p>
            El <strong>batch cooking modular</strong> resuelve el aburrimiento cambiando por completo la unidad de trabajo. En lugar de montar platos cerrados idénticos, cocinas <strong>bloques versátiles independientes</strong> con condimentos suaves: dos proteínas principales, dos fuentes de carbohidrato complejo, dos preparaciones vegetales (una asada y otra cruda lavada) y dos salsas caseras en frascos de cristal.
          </p>
          <p>
            Además, aplicas la <strong>regla 70/30 de frescura</strong>: dejas resuelto el 70 % u 80 % del trabajo pesado el fin de semana (lavar, picar, hornear, cocer legumbres y granos) y reservas un 20 % para toques rápidos del último momento —un huevo a la plancha, medio aguacate, semillas crujientes o unas hojas verdes sin aliñar— que devuelven sensación de comida recién hecha en menos de cinco minutos.
          </p>

          <FormulaCard
            title="Combinatoria del batch cooking modular (8 bloques → 16 platos)"
            formula="Platos distintos posibles = Proteínas × Granos/Tubérculos × Vegetales × Salsas"
            variables={[
              { symbol: "2 Proteínas", label: "Por ejemplo: pollo asado al limón y hierbas + garbanzos o lentejas especiadas" },
              { symbol: "2 Granos", label: "Por ejemplo: arroz basmati o integral + patatas panaderas al horno" },
              { symbol: "2 Vegetales", label: "Por ejemplo: bandeja de brócoli, pimiento y cebolla asados + hojas verdes lavadas" },
              { symbol: "2 Salsas", label: "Por ejemplo: salsa de tahini con limón + pesto ligero o salsa de yogur y hierbas" },
            ]}
            example={{
              title: "Una sola sesión de 2 horas para toda la semana laboral",
              inputs: ["2 proteínas", "2 carbohidratos complejos", "2 vegetales", "2 salsas caseras"],
              calculation: "2 × 2 × 2 × 2 = 16 combinaciones diferentes con los mismos 8 recipientes en nevera",
              result: "16 platos variados sin cocinar el mismo menú dos días seguidos"
            }}
            takeaway="Cuando guardas cada módulo por separado y mezclas justo antes de comer, conservas mucho mejor tanto el sabor como las texturas crujientes."
            accentColor="orange"
          />

          <MythVsEvidenceCard
            title="Mezclar pasta, salsa y ensalada aliñada dentro del mismo táper el domingo"
            mythLabel="Error habitual al empezar"
            myth="Aliñar el domingo una ensalada con aceite, vinagre y tomate y guardarla cerrada junto a pasta cocida para comerla el miércoles o jueves."
            consequence="En menos de 24 horas la acidez del vinagre y la sal oxidan y reblandecen las hojas, mientras la pasta absorbe toda la salsa quedando pastosa."
            evidenceLabel="Práctica basada en evidencia culinaria"
            evidence="Almacenar componentes secos, húmedos, crujientes y salsas en envases separados, combinándolos y aliñando solo en los 30 segundos previos a sentarte a comer."
            explanation="Mantener controlada la humedad libre entre ingredientes preserva tanto la calidad organoléptica como la frescura higiénica durante varios días."
            source="Principios de ciencia culinaria y conservación doméstica (McGee, On Food and Cooking; FoodSafety.gov)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 1"
            variant="editorial"
            tasks={[
              "Escribe tu primera matriz modular sencilla eligiendo 2 proteínas, 2 acompañamientos de grano o tubérculo, 2 preparaciones vegetales y 2 salsas frías que disfrutes de verdad."
            ]}
            solutionText="Matriz lista para empezar este domingo: Proteínas (contramuslos de pollo al limón + garbanzos especiados) | Carbohidratos (quinoa cocida + patata asada) | Vegetales (bandeja de calabacín, pimiento y brócoli + rúcula lavada y seca) | Salsas (tahini con limón + salsa de yogur con pepino y orégano)."
            solutionExplanation="Pensar en módulos descargará tu mente cada fin de semana: ya no tienes que inventar diez recetas elaboradas, solo rotar bloques simples."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-01" accentColor="orange" objective="Diseñas bloques modulares combinables en lugar de repetir tápers monótonos." />

          {/* CAP 2 */}
          <h2 id="menu-y-lista" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 2. Diseño de menú semanal y lista de compra cerrada en quince minutos
          </h2>
          <p>
            El mayor enemigo de una cocina semanal fluida es entrar al supermercado sin plan. Cuando improvisas entre los pasillos, terminas comprando ingredientes duplicados, verduras sueltas sin destino claro y salsas caras que caducan al fondo del armario. Dedicar apenas quince minutos el viernes por la tarde o el sábado por la mañana ordena todo el fin de semana y recorta la factura mensual.
          </p>
          <p>
            El truco que casi nadie aplica es <strong>empezar el menú por lo que ya existe en casa</strong>, no por una hoja en blanco. Abrir la nevera y el congelador durante tres minutos revela medio calabacín, unas zanahorias, un bote de garbanzos o pechugas congeladas que pueden convertirse en la columna vertebral de la semana siguiente antes de gastar un solo euro extra.
          </p>
          <p>
            Una segunda regla que simplifica muchísimo la compra consiste en elegir <strong>ingredientes multiuso</strong> capaces de entrar en al menos dos preparaciones distintas: una bolsa grande de espinacas sirve para tortillas y salteados; un par de cebollas y pimientos valen tanto para el sofrito de unas lentejas como para la bandeja del horno; los limones sirven para marinar el pollo y emulsionar dos vinagretas.
          </p>

          <ProtocolCard
            title="Flujo de planificación en 15 minutos antes de ir a comprar"
            subtitle="Convierte el inventario de tu nevera en una lista cerrada ordenada por pasillos"
            duration="15 minutos"
            intensity="Rutina semanal"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Minutos 0 a 3 — Inventario rápido de nevera, congelador y despensa",
                detail: "Anota tres o cuatro alimentos que conviene consumir primero esta semana para construir tus bases alrededor de ellos."
              },
              {
                label: "Minutos 3 a 8 — Define 4 bases de comida y 3 cenas rápidas",
                detail: "Aplica el Plato Equilibrado: elige dos proteínas, dos carbohidratos complejos, dos vegetales principales y dos salsas.",
                cue: "No planifiques más comidas de las que realmente harás en casa si ya sabes que el viernes cenas fuera."
              },
              {
                label: "Minutos 8 a 13 — Agrupa la lista por secciones del supermercado",
                detail: "Separa Frutería, Proteínas, Secos/Conservas y Lácteos/Congelados para recorrer la tienda en una sola pasada sin dar vueltas."
              },
              {
                label: "Minutos 13 a 15 — Filtro anti-complejidad",
                detail: "Comprueba que ninguna receta requiera un condimento exótico caro que solo usarás una cucharadita."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Elegir seis recetas complejas nuevas con dieciocho especias distintas cada domingo"
            mythLabel="Sobrecarga de planificación"
            myth="Buscar cada sábado en internet seis platos elaborados de distintas gastronomías que exigen comprar ingredientes especiales y cinco horas de fogones."
            consequence="Dispara el presupuesto semanal, alarga la sesión hasta la noche, llena la despensa de botes a medio usar y hace que abandones el hábito en dos semanas."
            evidenceLabel="Práctica basada en evidencia organizativa"
            evidence="Rotar cuatro o cinco bases sencillas que ya dominas de memoria y probar como máximo una receta o salsa nueva cada dos semanas."
            explanation="La eficiencia real en cocina doméstica nace de automatizar técnicas limpias repetibles con ingredientes cotidianos de temporada."
            source="Principios de diseño de hábitos y reducción de desperdicio alimentario (FAO / AESAN)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 2"
            variant="editorial"
            tasks={[
              "Abre hoy tu nevera y tu despensa durante tres minutos y anota tres ingredientes que ya tengas en casa para convertirlos en la base de tu próxima comida o sesión batch."
            ]}
            solutionText="Ejemplo real de rescate: medio calabacín + 3 zanahorias + 1 bote de garbanzos cocidos + cebolla → crema de calabacín y zanahoria en olla rápida + salteado crujiente de garbanzos con pimentón ahumado y comino para dos comidas completas."
            solutionExplanation="Planificar desde lo que ya tienes pagado ahorra dinero desde el primer día y mantiene la nevera siempre fresca."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-02" accentColor="orange" objective="Planificas compras eficientes por secciones partiendo del inventario en casa." />

          {/* CAP 3 */}
          <h2 id="equipamiento-recipientes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 3. Equipamiento esencial y recipientes seguros: vidrio frente a plástico
          </h2>
          <p>
            No hace falta comprar robots de cocina de ochocientos euros ni llenar tres armarios de aparatos específicos para cocinar rápido y seguro. De hecho, demasiados utensilios suelen estorbar y alargar la limpieza. Con un puñado pequeño de herramientas bien elegidas resuelves el 95 % de cualquier sesión semanal en menos de dos horas y media.
          </p>
          <p>
            La inversión más rentable en cocina doméstica son los <strong>recipientes herméticos de vidrio borosilicato</strong> con tapa de cierre a presión y junta de silicona extraíble. A diferencia del plástico blando antiguo, el borosilicato no se tiñe con salsa de tomate ni cúrcuma, no absorbe olores de ajo o pescado, tolera el paso seguro entre nevera, congelador y horno o microondas (sin la tapa), y dura años con el mismo aspecto limpio del primer día.
          </p>
          <p>
            El segundo accesorio humilde que cambia por completo tus resultados —tanto en seguridad como en sabor— es un <strong>termómetro digital de sonda alimentaria</strong>. Cuesta entre diez y quince euros y elimina las dudas al cocinar aves o carnes: dejas de sacar pechugas crudas por miedo y también de pasarlas diez minutos de más hasta dejarlas secas.
          </p>

          <ul>
            <li><strong>Corte limpio y seguro:</strong> 1 cuchillo cebollero de 20 cm bien afilado + 2 tablas amplias diferenciadas (una exclusiva para vegetales/frutas y otra para carnes o pescados crudos).</li>
            <li><strong>Cocción en paralelo:</strong> 2 bandejas grandes de horno con papel vegetal + 1 olla amplia (u olla rápida) + 1 sartén espaciosa de acero inoxidable o antiadherente en buen estado.</li>
            <li><strong>Control higiénico:</strong> 1 termómetro digital de sonda + cinta de papel y rotulador permanente para etiquetar fechas.</li>
            <li><strong>Almacenamiento:</strong> 6 a 8 recipientes de vidrio borosilicato de tamaño homogéneo (750 ml a 1 L) para apilar fácilmente, más 3 o 4 frascos reciclados de cristal para salsas y aliños.</li>
          </ul>

          <MythVsEvidenceCard
            title="Calentar guisos calientes o grasos dentro de envases plásticos rayados o reutilizados"
            mythLabel="Costumbre desaconsejada"
            myth="Meter al microondas salsa de tomate o guisos aceitosos dentro de tápers plásticos opacos, arañados o tarrinas de helado reutilizadas que no están diseñadas para calor."
            consequence="El calor combinado con grasas y acidez acelera la degradación del polímero, genera manchas y olores permanentes y aumenta la migración indeseada de compuestos al alimento."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Almacenar y calentar en recipientes de vidrio borosilicato o emplatar directamente en cerámica antes de calentar, retirando la tapa plástica o dejándola solo superpuesta sin sellar."
            explanation="El vidrio es un material inerte que no interactúa con alimentos ácidos ni calientes y facilita una higiene impecable en lavavajillas."
            source="EFSA y FDA — Recomendaciones de uso seguro de materiales en contacto con alimentos al calentar."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 3"
            variant="editorial"
            tasks={[
              "Vacía hoy tu cajón de tápers durante cinco minutos: descarta envases plásticos deformados, rayados o sin tapa y agrupa en un único lugar los recipientes con su tapa emparejada."
            ]}
            solutionText="Si estás empezando a pasar a vidrio, compra primero un pack de 4 o 6 recipientes idénticos del mismo tamaño (por ejemplo, 800 ml rectangulares): encajan uno dentro de otro, aprovechan mejor el espacio de la nevera y nunca pierdes minutos buscando qué tapa corresponde a cada base."
            solutionExplanation="Eliminar fricción al guardar hace que recoger la cocina tras cocinar lleve menos de diez minutos."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-03" accentColor="orange" objective="Cuentas con herramientas limpias y envases seguros de vidrio borosilicato." />

          {/* CAP 4 */}
          <h2 id="haccp-temperaturas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Thermometer className="w-8 h-8 text-orange-600 shrink-0" /> 4. Seguridad alimentaria HACCP doméstica: zona de peligro y temperaturas seguras
          </h2>
          <p>
            Cuando cocinas un plato para comerlo al instante, el margen de error microbiológico es grande. Sin embargo, al preparar comida el domingo que se consumirá entre el lunes y el jueves, aplicar los principios básicos del sistema <strong>HACCP</strong> (análisis de peligros y puntos críticos de control) se vuelve esencial para proteger tu salud y la de tu familia.
          </p>
          <p>
            El concepto más importante de toda esta guía es la <strong>zona de peligro térmico</strong>, comprendida entre <strong>4 °C y 60 °C</strong>. Dentro de esa franja templada, bacterias patógenas habituales pueden duplicar su población cada veinte minutos. Por eso, la norma de oro de las agencias internacionales de seguridad alimentaria es tajante: ningún alimento perecedero cocinado debe acumular más de <strong>2 horas</strong> fuera del frío o del calor intenso (y ese límite baja a solo <strong>1 hora</strong> si la cocina supera los 32 °C en pleno verano).
          </p>
          <p>
            También conviene verificar una realidad sorprendente: una proporción considerable de frigoríficos domésticos funciona a 7 °C u 8 °C sin que sus dueños lo sepan, lo que acorta a la mitad la vida útil segura de la comida cocinada. Comprobar que la balda central se mantiene entre 2 °C y 4 °C es una de las medidas preventivas más eficaces y baratas que existen.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Punto crítico térmico</th>
                  <th className="p-4 font-bold">Temperatura segura</th>
                  <th className="p-4 font-bold">Regla práctica doméstica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Nevera doméstica</td>
                  <td className="p-4 text-emerald-700 font-semibold">≤ 4 °C (ideal 2–4 °C)</td>
                  <td className="p-4 text-slate-700">Dejar circular aire frío; evitar guardar carnes cocinadas en la puerta</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Congelador</td>
                  <td className="p-4 text-emerald-700 font-semibold">≤ -18 °C</td>
                  <td className="p-4 text-slate-700">Mantiene inocuidad indefinida (calidad óptima de 2 a 4 meses)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Centro de aves y recalentado</td>
                  <td className="p-4 text-emerald-700 font-semibold">≥ 74 °C (165 °F)</td>
                  <td className="p-4 text-slate-700">Verificar el punto más grueso en pollo, pavo y platos recalentados</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Zona de peligro (evitar demora)</td>
                  <td className="p-4 text-rose-700 font-semibold">4 °C – 60 °C</td>
                  <td className="p-4 text-slate-700">Máximo 2 horas acumuladas (máximo 1 hora si hace ≥ 32 °C en cocina)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Regla de control térmico en 4 pasos para cada sesión batch"
            subtitle="Cómo atravesar la zona de peligro (4 °C–60 °C) lo más rápido posible"
            duration="Control continuo"
            intensity="Inocuidad obligatoria"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Cocina hasta alcanzar la temperatura interna segura",
                detail: "Al menos 74 °C en aves, carnes picadas y guisos recalentados; al menos 63 °C en pescados y cortes enteros de carne."
              },
              {
                label: "Mide el reloj en cuanto apagues el fuego",
                detail: "Dispones de un máximo de 2 horas para enfriar y meter en nevera (solo 1 hora en días calurosos por encima de 32 °C)."
              },
              {
                label: "Divide grandes volúmenes en recipientes bajos",
                detail: "Nunca dejes una olla profunda entera enfriándose sola: repartir en tápers de menos de 5 cm de altura triplica la velocidad de pérdida de calor.",
                cue: "En cuanto deje de desprender vapor intenso (20–30 min), ya puedes refrigerar destapado unos minutos y luego cerrar."
              },
              {
                label: "Ante la duda razonable, descarta sin arriesgarte",
                detail: "Si un arroz o un guiso pasó toda la tarde o la noche fuera de la nevera, ninguna recalentada garantiza la eliminación de toxinas termoestables."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Dejar la olla entera de lentejas o arroz enfriando en la cocina toda la tarde"
            mythLabel="Mito doméstico peligroso"
            myth="Cocinar a la una del mediodía y dejar la cazuela tapada sobre el fogón hasta las diez de la noche 'para que no se estropee la nevera'."
            consequence="El alimento pasa entre seis y nueve horas dentro de la zona de peligro térmico, permitiendo una multiplicación acelerada de bacterias y toxinas resistentes al calor posterior."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Repartir el guiso en recipientes poco profundos para disipar el calor en 20–30 minutos y refrigerar siempre dentro de las 2 primeras horas."
            explanation="Los frigoríficos modernos regulan perfectamente recipientes templados pequeños; el riesgo real no es para el electrodoméstico, sino para tu salud digestiva."
            source="FoodSafety.gov (USDA/FDA) — Regla de las 2 horas y refrigeración segura; OMS Cinco claves para la inocuidad."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 4"
            variant="editorial"
            tasks={[
              "Comprueba esta semana con un termómetro sencillo de nevera (o sumergiendo tu sonda digital en un vaso de agua que lleve 12 horas en la balda central) si tu frigorífico está realmente a ≤ 4 °C."
            ]}
            solutionText="Si el vaso de agua de prueba marca 6 °C o 7 °C, ajusta el selector de frío uno o dos puntos más bajo y evita abarrotar la pared trasera del frigorífico para no bloquear el flujo de aire frío. Guarda siempre los tápers de proteína en baldas interiores, nunca en la puerta."
            solutionExplanation="Bajar apenas dos o tres grados una nevera mal regulada duplica la seguridad y la frescura real de toda tu compra semanal."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-04" accentColor="orange" objective="Aplicas temperaturas seguras HACCP y controlas la zona de peligro." />

          {/* CAP 5 */}
          <h2 id="higiene-enfriamiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 5. Higiene cruzada, lavado correcto y enfriamiento rápido antes de refrigerar
          </h2>
          <p>
            Incluso cuando cocinas a temperaturas impecables, un pequeño descuido en la encimera puede arruinar el trabajo: si cortas pollo crudo sobre una tabla y minutos después picas tomate fresco en la misma superficie sin fregarla a fondo con agua caliente y jabón, transfieres bacterias crudas directamente a un alimento que no pasará por el fuego. A esto se le llama <strong>contaminación cruzada</strong>.
          </p>
          <p>
            La solución más sencilla no requiere una cocina profesional, sino establecer un <strong>orden estricto de manipulación</strong>. Empiezas siempre con las manos limpias y la encimera despejada cortando absolutamente todos los vegetales, frutas y hierbas en primer lugar; los apartas en boles o bandejas, y solo al final manipulas carnes, aves o pescados crudos sobre su propia tabla diferenciada.
          </p>
          <p>
            Por último, cuando terminas una olla grande de crema de verduras, caldo o legumbres, puedes acelerar el enfriado antes de guardar aplicando un <strong>baño frío doméstico</strong>: llenas el fregadero con cuatro dedos de agua fría del grifo (y unos cubitos de hielo si tienes), apoyas la olla dentro sin que entre agua y remueves durante diez minutos. La temperatura cae en picado de forma segura.
          </p>

          <ProtocolCard
            title="Orden higiénico anti-contaminación cruzada y enfriamiento rápido"
            subtitle="Cinco hábitos automáticos que blindan tu cocina semanal"
            duration="Durante toda la sesión"
            intensity="Higiene esencial"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Lávate las manos 20 segundos con agua y jabón antes de empezar y tras tocar crudos",
                detail: "Haz lo mismo después de manipular huevos crudos, basura orgánica o el teléfono móvil mientras cocinas."
              },
              {
                label: "Lava frutas y verduras bajo chorro de agua corriente",
                detail: "Frota suavemente las pieles firmes (zanahoria, pepino, manzana) y seca bien las hojas verdes; no utilices jabón ni detergente sobre alimentos."
              },
              {
                label: "Corta primero todo lo vegetal; deja carne, ave y pescado crudos para el final",
                detail: "Usa una tabla dedicada exclusiva para proteínas animales crudas y lava inmediatamente cuchillo y tabla con agua caliente y detergente al terminar."
              },
              {
                label: "Nunca laves pollo ni carne cruda bajo el grifo",
                detail: "El chorro de agua no elimina bacterias: las dispersa en microgotas hasta 80 cm alrededor contaminando vasos, bayetas y encimera.",
                cue: "Si necesitas secar humedad superficial para dorar mejor, usa papel de cocina desechable y tíralo directo a la basura."
              },
              {
                label: "Enfría guisos calientes en recipientes bajos (≤ 5 cm) o baño de agua fría",
                detail: "En 15 a 25 minutos dejarán de soltar vapor intenso y podrás refrigerarlos a ≤ 4 °C con total tranquilidad."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Enjuagar las pechugas de pollo crudas en el fregadero antes de cocinarlas"
            mythLabel="Costumbre tradicional riesgosa"
            myth="Lavar el pollo crudo bajo el chorro del grifo creyendo que así queda más limpio antes de ponerlo en la bandeja del horno."
            consequence="Las salpicaduras invisibles esparcen Campylobacter o Salmonella sobre el escurridor, platos limpios, grifos y verduras cercanas."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Retirar el pollo de su envase directo a la tabla dedicada, secar suavemente con papel absorbente desechable si hace falta y cocinar hasta ≥ 74 °C internos."
            explanation="El calor interno de cocción destruye los patógenos de forma eficaz; el agua fría del grifo solo los reparte por toda tu cocina."
            source="USDA / FoodSafety.gov y Agencia Española de Seguridad Alimentaria (AESAN) — Campañas sobre no lavar aves crudas."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 5"
            variant="editorial"
            tasks={[
              "Asigna desde hoy una distinción visual clara a tus dos tablas de cocina (por ejemplo, madera o color verde para vegetales/pan y blanca o roja para carne y pescado crudos) y practica el orden 'vegetales primero, crudos al final' en tu próxima comida."
            ]}
            solutionText="Si solo tienes una tabla en casa, considera incorporar una segunda tabla económica de polietileno lavable en lavavajillas exclusiva para carnes y pescados crudos. Ese pequeño cambio elimina de raíz la vía más frecuente de contaminación cruzada doméstica."
            solutionExplanation="Separar físicamente las superficies vuelve innecesario recordar en mitad de las prisas qué acabas de cortar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Plan e Inocuidad"
            question="¿Qué debes hacer con una olla grande de arroz o guiso recién cocinada que planeas comer durante la semana?"
            options={[
              "Repartir en recipientes bajos poco profundos, enfriar rápido (menos de 1–2 horas) y refrigerar a ≤ 4 °C (o congelar raciones del jueves y viernes)",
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
            El agotamiento al cocinar por lotes casi nunca viene de pelar zanahorias: viene de picar una cebolla con prisas mientras el aceite humea en la sartén, suena el temporizador del horno y no queda sitio libre en la encimera porque el fregadero está lleno de platos del desayuno. Cuando todo ocurre a la vez sin orden, cocinar se convierte en una carrera estresante.
          </p>
          <p>
            Las cocinas profesionales resuelven ese problema desde hace siglos con la <strong>mise en place</strong> («todo en su sitio»): antes de encender un solo fogón, vacías el escurridor o el lavavajillas, colocas un bol grande junto a la tabla para ir echando peladuras orgánicas sin pasearte hacia la basura, sacas todos los ingredientes que vas a usar y haces todo el trabajo de lavado y corte en bloque.
          </p>
          <p>
            Otro recurso humilde que ahorra veinte minutos de fregado al final de la tarde es forrar las bandejas del horno con papel vegetal antes de asar verduras o proteínas. Cuando terminas la sesión, recoges el papel, pasas una esponja suave y la bandeja queda impecable sin rascar restos quemados.
          </p>

          <ProtocolCard
            title="Secuencia limpia de mise en place en 25 minutos antes de cocinar"
            subtitle="Separa la fase de corte en frío de la fase de calor para trabajar relajado"
            duration="25 minutos"
            intensity="Orden clave"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Despeja encimera y vacía fregadero o lavavajillas",
                detail: "Empezar con zona de agua vacía permite ir enjuagando y guardando cacharros en los tiempos muertos del horno."
              },
              {
                label: "Precalienta el horno (200 °C) y coloca un bol grande para restos orgánicos",
                detail: "Mientras el horno alcanza temperatura, ya aprovechas cada minuto cortando verduras sin esperar después."
              },
              {
                label: "Saca todos los ingredientes, especias y recipientes a la vista",
                detail: "Agruparlos sobre la mesa evita olvidar un ingrediente a mitad de receta y reduce paseos innecesarios."
              },
              {
                label: "Lava y corta TODAS las verduras seguidas y forra las bandejas con papel vegetal",
                detail: "En veinte minutos tranquilos tienes lista la mitad de la sesión; a partir de ahí solo queda aplicar calor y recoger sobre la marcha.",
                cue: "Pon música o un pódcast agradable: cuando no hay prisas, el batch cooking se vuelve un rato despejado."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Empezar a cocinar con el fregadero lleno y picar sobre la marcha con el fuego encendido"
            mythLabel="Fuente clásica de estrés"
            myth="Poner la sartén con aceite a calentar antes de haber pelado el ajo y la cebolla, mientras la encimera sigue ocupada con platos sucios de la mañana."
            consequence="Aumenta el riesgo de quemar ingredientes, sufrir cortes accidentales por prisa y terminar la sesión frente a una montaña desalentadora de cacharros."
            evidenceLabel="Práctica basada en evidencia culinaria"
            evidence="Dedicar 20–25 minutos iniciales a despejar el fregadero y realizar el picado completo en frío, encendiendo fuegos solo cuando las piezas ya están listas."
            explanation="Separar preparación y cocción baja la carga mental, mejora los puntos de cocinado y permite acabar con la cocina prácticamente recogida."
            source="Principios clásicos de organización culinaria (mise en place) aplicados a cocina doméstica."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 6"
            variant="editorial"
            tasks={[
              "En tu próxima comida o sesión de fin de semana, coloca un bol para cáscaras al lado de la tabla y termina de cortar todas las verduras antes de encender el primer fuego."
            ]}
            solutionText="Observa la diferencia de ritmo: al encender el fuego ya con todo picado en cuencos o bandejas, desaparecen las carreras y puedes ir limpiando cuchillo y tabla mientras las ollas trabajan solas."
            solutionExplanation="Una cocina despejada al empezar garantiza una recogida de diez minutos al terminar."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-06" accentColor="orange" objective="Aplicas mise en place previa manteniendo encimera limpia y sin estrés." />

          {/* CAP 7 */}
          <h2 id="coccion-simultanea" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-orange-600 shrink-0" /> 7. Cocción simultánea: horno en bandejas, olla rápida, vapor y sartén
          </h2>
          <p>
            La verdadera razón por la que alguien resuelve cuatro días de comidas en dos horas mientras otra persona tarda cinco no es la velocidad con el cuchillo: es la <strong>cocción en paralelo</strong>. Si preparas cada receta de principio a fin una detrás de otra, sumas todos los tiempos muertos. Si lanzas primero las preparaciones pasivas que no requieren vigilancia constante, el tiempo total se desploma.
          </p>
          <p>
            Piensa en tu cocina dividida en tres zonas independientes que trabajan a la vez: el <strong>horno</strong> (con dos bandejas amplias asando verduras y proteínas al mismo tiempo), los <strong>fogones</strong> (una olla cociendo quinoa, arroz o un guiso de legumbres con tapa, más un cazo pequeño hirviendo seis huevos durante diez minutos) y la <strong>zona fría</strong> (donde tú lavas hojas verdes y bates dos salsas en frascos mientras el calor hace todo el trabajo).
          </p>
          <p>
            Al hornear verduras en bandeja, respetar los tiempos según densidad evita texturas desiguales: las hortalizas firmes como patata, boniato, zanahoria o calabaza necesitan entre 30 y 35 minutos a 200 °C, mientras que el brócoli, el calabacín, los pimientos y la cebolla quedan dorados y al dente en 18 a 22 minutos. O bien las separas en dos bandejas distintas, o incorporas las blandas quince minutos después.
          </p>

          <ProtocolCard
            title="Orquestación paralela de 3 zonas de calor (bloque de 40 minutos)"
            subtitle="Aprovecha un único precalentamiento del horno y tiempos muertos productivos"
            duration="40 minutos"
            intensity="Alta eficiencia"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Zona 1 — Horno en dos alturas (200 °C con aire)",
                detail: "Bandeja superior con proteína (contramuslos, tofu marinado o albóndigas); bandeja inferior con verduras cortadas en tamaño homogéneo sin amontonar."
              },
              {
                label: "Zona 2 — Fogones con cocción pasiva tapada",
                detail: "Olla con cereal integral o legumbres (15–35 min sin remover constantemente) + cazo pequeño para cocer 6 huevos (10 min exactos desde ebullición)."
              },
              {
                label: "Zona 3 — Trabajo en frío sin fuego mientras lo demás cuece",
                detail: "Centrifuga hojas verdes, prepara dos salsas en botes de cristal y etiqueta las tiras de cinta con nombre y fecha."
              },
              {
                label: "Usa temporizadores independientes para cada zona",
                detail: "Un aviso de 10 min para los huevos, otro de 20 min para revisar verduras tiernas y otro de 30 min para patatas o pollo.",
                cue: "Descargar el reloj en alarmas visibles evita quemar una bandeja por distracción."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Amontonar kilo y medio de verduras en una sola bandeja pequeña de horno"
            mythLabel="Error de textura frecuente"
            myth="Volcar brócoli, calabacín, cebolla y zanahoria apilados unos encima de otros en una fuente honda para ahorrar espacio en el horno."
            consequence="El vapor queda atrapado entre las piezas; las verduras se cuecen en su propia agua quedando blandas, pálidas y aguadas en lugar de sabrosas."
            evidenceLabel="Práctica basada en evidencia culinaria"
            evidence="Repartir las verduras en una sola capa holgada sobre dos bandejas amplias con papel vegetal, un hilo fino de aceite de oliva virgen extra y sal, dejando aire entre trozos."
            explanation="El espacio libre permite evaporar la humedad superficial y activar las reacciones de dorado (Maillard) que multiplican el sabor sin añadir salsas pesadas."
            source="Fundamentos de transferencia de calor y asado de hortalizas en cocina doméstica."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 7"
            variant="editorial"
            tasks={[
              "Planifica tu próxima sesión emparejando al menos dos cocciones pasivas simultáneas (por ejemplo, horno + olla de cereal o huevos) mientras preparas una salsa rápida en frío."
            ]}
            solutionText="Combinación de entrada facilísima: mete a la vez al horno una bandeja de brócoli y pimientos con otra de contramuslos de pollo (25 min); mientras se hornean, cuece quinoa en una olla (15 min) y agita en un bote de cristal aceite de oliva, limón, ajo y orégano (3 min). En media hora tienes resuelta la mitad de la semana."
            solutionExplanation="Ver cómo tres preparaciones avanzan a la vez con mínimo esfuerzo cambia por completo tu relación con cocinar en casa."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-07" accentColor="orange" objective="Orquestas horno, fuegos y preparaciones frías en paralelo sin caos." />

          {/* CAP 8 */}
          <h2 id="proteinas-base" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-orange-600 shrink-0" /> 8. Proteínas base jugosas y seguras: legumbres, aves, pescado, huevo y tofu
          </h2>
          <p>
            La mala fama del táper semanal nació casi por completo de las pechugas de pollo a la plancha recalentadas tres días después: secas, fibrosas y sin gracia. Sin embargo, mantener proteínas jugosas y apetecibles hasta el cuarto día es cuestión de elegir bien el corte, controlar la temperatura exacta y marinar brevemente antes de cocinar.
          </p>
          <p>
            En aves, cambiar pechuga fina a la plancha por <strong>contramuslos deshuesados al horno</strong>, guisos con salsa ligera de tomate o pechuga entera horneada y retirada exactamente al alcanzar los 74 °C internos (medidos con sonda) transforma el resultado. Un marinado sencillo de aceite de oliva, zumo de limón, ajo en polvo, pimentón y orégano durante quince minutos protege la humedad del exterior y da sabor incluso en frío.
          </p>
          <p>
            Junto a las aves, tres aliados imbatibles para el batch cooking son las <strong>legumbres</strong> (aguantan cuatro días en nevera y congelan de maravilla), el <strong>tofu firme marinado y horneado</strong> hasta dorar sus bordes, y los <strong>huevos cocidos guardados con su cáscara intacta</strong>, que se conservan frescos cinco a siete días listos para pelar en diez segundos. En cambio, el pescado fresco cocinado conviene consumirlo siempre lunes o martes y recurrir a buenas conservas de sardinas, caballa o atún al final de la semana.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Proteína base</th>
                  <th className="p-4 font-bold">Preparación ideal para batch</th>
                  <th className="p-4 font-bold">Plazo seguro en nevera (≤ 4 °C)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Pollo o pavo (contramuslo / guiso)</td>
                  <td className="p-4 text-slate-700">Horno o estofado retirado justo a 74 °C internos</td>
                  <td className="p-4 text-slate-700">3–4 días (congelar porciones del jueves y viernes)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Legumbres cocidas (lentejas, garbanzos)</td>
                  <td className="p-4 text-slate-700">Remojo activo + cocción con laurel/comino o bote bien enjuagado</td>
                  <td className="p-4 text-emerald-700 font-semibold">3–4 días (congelan excelente en porciones)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Huevos cocidos</td>
                  <td className="p-4 text-slate-700">Cocer 10 min → enfriar en agua fría → guardar con cáscara</td>
                  <td className="p-4 text-emerald-700 font-semibold">Hasta 5–7 días con cáscara intacta</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Pescado azul o blanco</td>
                  <td className="p-4 text-slate-700">Horno o plancha solo para inicio de semana (lunes–martes)</td>
                  <td className="p-4 text-amber-700 font-semibold">1–2 días máx. (usar conservas saludables jueves–viernes)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Tofu firme o tempeh</td>
                  <td className="p-4 text-slate-700">Prensar 10 min, marinar con soja/jengibre y hornear 22 min</td>
                  <td className="p-4 text-emerald-700 font-semibold">3–4 días manteniendo textura firme</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Cocinar pescado fresco el domingo para comerlo el viernes tras cinco días en nevera"
            mythLabel="Error de seguridad y calidad"
            myth="Hornear cinco lomos de merluza o salmón el domingo y dejarlos toda la semana laboral en el frigorífico hasta el viernes."
            consequence="El pescado cocinado se degrada mucho más rápido que las aves o las legumbres, perdiendo sabor, textura y margen de seguridad pasadas 48 horas."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Programar el pescado fresco cocinado para lunes y martes; reservar legumbres, huevo cocido, carnes congeladas o conservas limpias (sardinas, caballa, mejillones) para jueves y viernes."
            explanation="Ordenar las proteínas de la semana de menor a mayor vida útil evita tanto intoxicaciones como tirar comida."
            source="FoodSafety.gov — Cold Food Storage Chart (plazos de refrigeración de pescados, aves, huevos y legumbres)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 8"
            variant="editorial"
            tasks={[
              "Prepara una tanda de 6 huevos cocidos (10 minutos desde que hierve el agua, corte inmediato en agua fría) y guárdalos en nevera con su cáscara marcada con la fecha."
            ]}
            solutionText="Usos rápidos durante la semana: dos huevos picados sobre una crema de verduras, uno troceado dentro de una ensalada de garbanzos o dos sobre tostada integral con tomate y aceite de oliva para desayunar en tres minutos."
            solutionExplanation="Mantener la cáscara intacta protege la humedad y el aroma del huevo hasta el momento exacto de consumirlo."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-08" accentColor="orange" objective="Preparas proteínas jugosas adaptadas al día semanal de consumo." />

          {/* CAP 9 */}
          <h2 id="vegetales-y-granos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 9. Carbohidratos complejos y vegetales asados conservando buena textura
          </h2>
          <p>
            Uno de los secretos mejor guardados para que las verduras y los granos recalentados sepan como recién hechos consiste en <strong>retirarlos del fuego ligeramente al dente</strong>. Si cueces brócoli, judías verdes o pasta hasta que estén muy tiernos el domingo, al volver a pasarlos por calor el miércoles quedarán blandos y deshechos. Sacarlos dos o tres minutos antes de su punto máximo deja margen perfecto para el recalentado.
          </p>
          <p>
            En cuanto a los carbohidratos complejos —arroz integral o basmati, quinoa, patatas asadas, boniato y legumbres— conviene escurrirlos muy bien y extenderlos brevemente en una bandeja o fuente amplia para que pierdan exceso de humedad y calor antes de pasar al envase. Además, al refrigerar durante 12 a 24 horas patata, arroz o legumbres cocidas, parte de su almidón se transforma en <strong>almidón resistente</strong>, que actúa como fibra prebiótica beneficiosa para tu microbiota intestinal incluso si después los calientas suavemente.
          </p>
          <p>
            Combinar cada semana una bandeja de verduras asadas listas para calentar con un táper grande de vegetales crudos lavados y secos (hojas verdes, tomates cherry, zanahoria rallada o bastones de pepino) garantiza contraste de temperaturas y texturas frescas todos los días.
          </p>

          <ProtocolCard
            title="Cómo conservar hojas verdes crujientes durante 5 a 6 días en nevera"
            subtitle="Elimina la humedad estancada que pudre espinacas y lechugas a mitad de semana"
            duration="8 minutos"
            intensity="Truco de despensa"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Lava las hojas en agua fría abundante sin dejarlas a remojo largo",
                detail: "Agita suavemente para soltar tierra y escurre de inmediato."
              },
              {
                label: "Seca muy bien con centrifugadora de ensalada o paño limpio",
                detail: "Este paso decide todo: cuantas menos gotas de agua queden sobre la superficie de las hojas, más días durarán tersas."
              },
              {
                label: "Coloca una hoja de papel de cocina en la base y otra arriba del táper",
                detail: "El papel absorbe la condensación natural del frío sin aplastar el contenido.",
                cue: "No presiones las hojas al cerrar: deja algo de espacio de aire dentro del recipiente."
              },
              {
                label: "Cambia el papel absorbente el miércoles si lo notas húmedo",
                detail: "En cinco segundos alargas la frescura crujiente hasta el viernes sin desperdiciar ni una hoja."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Guardar espinacas o lechuga todavía húmedas dentro de una bolsa cerrada"
            mythLabel="Causa principal de desperdicio"
            myth="Lavar una bolsa de hojas verdes, escurrirlas apenas unos segundos y guardarlas mojadas dentro de un envase hermético o bolsa de plástico."
            consequence="El agua estancada acelera la descomposición celular y en 48 horas las hojas se vuelven viscosas, oscuras e inservibles."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Centrifugar o secar completamente antes de almacenar y colocar papel absorbente arriba y abajo dentro de un recipiente rígido con espacio libre."
            explanation="Controlar la humedad libre frena tanto el deterioro enzimático como el crecimiento de mohos y bacterias de alteración."
            source="Guías prácticas de conservación vegetal doméstica y reducción de desperdicio alimentario (AESAN)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 9"
            variant="editorial"
            tasks={[
              "Lava, seca bien y guarda hoy un recipiente grande con hojas verdes protegidas con papel absorbente y otro pequeño con bastones de zanahoria o pepino listos para emplatar."
            ]}
            solutionText="Cuando abres la nevera un martes a las 14:00 y ves la verdura ya lavada y lista en diez segundos, cumplir la mitad vegetal del plato deja de requerir esfuerzo."
            solutionExplanation="Eliminar la pequeña barrera de lavar, pelar y cortar cada mediodía multiplica de inmediato tu consumo real de verduras frescas."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-09" accentColor="orange" objective="Conservas textura firme en verduras asadas, granos y hojas frescas." />

          {/* CAP 10 */}
          <h2 id="salsas-y-variedad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-orange-600 shrink-0" /> 10. Salsas rápidas y especias para variar sabores en treinta segundos
          </h2>
          <p>
            Las salsas caseras y las especias son el verdadero puente entre una comida funcional aburrida y un plato que esperas con ganas. Piénsalo con un ejemplo concreto: el mismo bol de arroz integral, brócoli asado y pollo o garbanzos sabe a cocina mediterránea si lo aliñas con aceite de oliva, limón y orégano; cambia a Oriente Medio con crema de tahini y comino; y se transforma en un salteado asiático si le añades salsa de soja baja en sal, jengibre rallado y semillas de sésamo tostadas.
          </p>
          <p>
            Preparar dos o tres tarros pequeños de salsa casera durante la sesión del domingo lleva menos de cinco minutos —muchas ni siquiera necesitan batidora, solo agitar con fuerza en un frasco limpio de cristal con tapa— y se conservan perfectamente cinco a siete días en la nevera. Así mantienes las bases neutras para todos los miembros de la casa y cada persona remata su plato a su gusto al servir.
          </p>
          <p>
            Completa tu despensa aromática con cinco o seis condimentos secos de alto impacto: pimentón ahumado, curry suave, comino molido, orégano, pimienta negra recién molida, levadura nutricional (aporta un toque suave parecido al queso) y un bote de semillas tostadas para añadir crujiente final.
          </p>

          <EditorialTemplateCard
            title="Recetario exprés: 3 salsas caseras en 3 minutos (duran 5–7 días en frío)"
            category="Salsas para variar bases"
            accentColor="orange"
            template={`1. VINAGRETA MEDITERRÁNEA DE LIMÓN Y ORÉGANO (agitar en frasco)
- 4 cucharadas de aceite de oliva virgen extra
- Zumo de 1 limón grande (o 2 cucharadas de vinagre de manzana)
- 1 cucharadita de orégano seco, 1 diente de ajo muy picado o en polvo, pizca de sal y pimienta
→ Ideal para: verduras asadas, legumbres tibias, pescado y ensaladas.

2. SALSA CREMOSA DE YOGUR Y HIERBAS ESTILO TZATZIKI (mezclar con cuchara)
- 150 g de yogur griego natural sin azúcar
- 1 cucharada de zumo de limón + 1 cucharada de AOVE
- Pepino finamente rallado (escurrido), eneldo o menta seca, ajo en polvo y pimienta
→ Ideal para: pollo al horno, patatas asadas, garbanzos especiados y wraps.

3. ADEREZO ASIÁTICO DE SOJA, JENGIBRE Y SÉSAMO (agitar en frasco)
- 3 cucharadas de salsa de soja baja en sal
- 1 cucharada de vinagre de arroz (o manzana) + 1 cucharadita de aceite de sésamo
- 1 cucharadita de jengibre rallado + 1 cucharada de agua tibia + semillas de sésamo
→ Ideal para: salteados de brócoli, tofu horneado, arroz y fideos integrales.`}
            usageTip="Reutiliza frascos pequeños limpios de mermelada o conservas con tapa metálica: metes todos los ingredientes, cierras, agitas diez segundos y guardas sin ensuciar batidora."
          />

          <MythVsEvidenceCard
            title="Bañar bases saludables en salsas industriales cargadas de azúcar y aceites refinados"
            mythLabel="Sabotaje silencioso"
            myth="Preparar una ensalada fresca o pollo asado en casa y añadir tres cucharadas de salsa césar, barbacoa o miel-mostaza industrial con 20–25 g de azúcar por 100 g."
            consequence="Multiplicas el azúcar añadido y los aceites refinados del plato mientras gastas el doble en envases que suelen caducar a medias en la puerta de la nevera."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Preparar en tres minutos un par de frascos semanales con aceite de oliva virgen extra, yogur natural, tahini, limón y especias reales."
            explanation="Controlas la calidad de la grasa, ajustas la sal a tu gusto y consigues un sabor mucho más limpio y fresco por una fracción del precio."
            source="Evaluación nutricional de salsas comerciales frente a preparaciones caseras (AESAN / Harvard Nutrition Source)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 10"
            variant="editorial"
            tasks={[
              "Elige una de las tres salsas del recetario anterior y prepárala hoy en un frasco limpio de cristal para probarla sobre tus comidas de los próximos días."
            ]}
            solutionText="Si buscas máxima versatilidad desde el primer intento, empieza por la salsa de yogur, limón y hierbas: combina igual de bien con verduras al horno, legumbres, patatas, pollo y tofu."
            solutionExplanation="Comprobar cuánto cambia un mismo plato al variar el aderezo elimina para siempre el miedo a aburrirte con el batch cooking."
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
            A casi todo el mundo le ha ocurrido alguna vez: apartas un par de botes al fondo de la balda y encuentras un táper anónimo que no sabes si cocinaste el domingo pasado o hace nueve días. Cuando no hay fecha escrita, surgen dos finales igualmente malos: o lo tiras por precaución desperdiciando comida y trabajo, o decides arriesgarte confiando en que «todavía huele bien».
          </p>
          <p>
            Un rollo barato de cinta de pintor (papel adhesivo que se despega sin dejar pegamento) junto a un rotulador permanente en un cajón de la cocina acaba con ese problema en diez segundos. Al cerrar cada envase anotas únicamente tres datos: qué contiene, el día en que se cocinó y su destino (nevera o congelador). Ejemplo limpio: <em>«POLLO LIMÓN | Hecho: Dom 06/12 | Consumir antes: Mié 09/12»</em>.
          </p>
          <p>
            A ese etiquetado se suma el método <strong>FIFO</strong> (<em>First In, First Out</em> — lo primero que entra es lo primero que sale): colocas siempre en la parte delantera y a la altura de los ojos los platos con plazo más corto (pescado cocinado, arroz, sobras de ayer) y detrás los de mayor margen (huevos con cáscara, salsas ácidas, encurtidos).
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Tipo de preparación cocinada</th>
                  <th className="p-4 font-bold">Plazo seguro en nevera (≤ 4 °C)</th>
                  <th className="p-4 font-bold">Si se comerá jueves o viernes (hecho el domingo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Pescado y marisco cocinados</td>
                  <td className="p-4 text-amber-700 font-semibold">1 a 2 días</td>
                  <td className="p-4 text-slate-700">Consumir lunes–martes; usar conservas al final de semana</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Arroz y pasta cocidos (enfriados rápido)</td>
                  <td className="p-4 text-amber-700 font-semibold">2 a 3 días</td>
                  <td className="p-4 text-slate-700">Congelar desde el domingo las porciones del jueves–viernes</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Aves, carnes, cremas y legumbres</td>
                  <td className="p-4 text-emerald-700 font-semibold">3 a 4 días</td>
                  <td className="p-4 text-slate-700">Congelar porción del viernes directamente el domingo</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Huevos cocidos con cáscara entera</td>
                  <td className="p-4 text-emerald-700 font-semibold">5 a 7 días</td>
                  <td className="p-4 text-slate-700">Mantener en balda interior (nunca congelar enteros)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Vinagretas ácidas y salsas caseras</td>
                  <td className="p-4 text-emerald-700 font-semibold">5 a 7 días</td>
                  <td className="p-4 text-slate-700">Guardar en tarro de cristal limpio con tapa cerrada</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Confiar en la memoria o en 'oler la comida' para decidir si un táper de 6 días es seguro"
            mythLabel="Prueba poco fiable"
            myth="Abrir un recipiente cocinado hace seis días, olerlo brevemente y decidir comerlo porque 'no huele agrio ni tiene moho visible'."
            consequence="El olfato solo detecta bacterias de alteración organoléptica; muchos patógenos causantes de intoxicación alimentaria (como Listeria, Salmonella o toxinas de Bacillus cereus) no cambian ni el olor ni el sabor inicial."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Etiquetar con fecha exacta de cocción, respetar el límite de 3–4 días en frío (2–3 días en arroz y 1–2 en pescado) y congelar desde el primer día lo previsto para el final de semana."
            explanation="El etiquetado tarda diez segundos y sustituye las conjeturas por certeza objetiva."
            source="OMS y FoodSafety.gov — Guías sobre bacterias patógenas frente a bacterias de deterioro."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 11"
            variant="editorial"
            tasks={[
              "Deja hoy un rollo de cinta de papel y un rotulador en el primer cajón junto a tus recipientes y etiqueta con nombre y fecha los próximos tres envases que guardes en nevera o congelador."
            ]}
            solutionText="Formato ultracorto que funciona siempre: 'LENTEJAS | Dom 06/12'. Al abrir la nevera el miércoles, ves de un solo vistazo qué debe salir primero (FIFO) sin mover ningún recipiente."
            solutionExplanation="Ese gesto diminuto reduce casi a cero las dudas higiénicas y los tápers olvidados."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-11" accentColor="orange" objective="Aplicas plazos seguros de 3–4 días, etiquetado claro y rotación FIFO." />

          {/* CAP 12 */}
          <h2 id="congelacion-segura" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 12. Congelación y descongelación segura sin pérdida de textura ni agua
          </h2>
          <p>
            El congelador suele infrautilizarse como un almacén desordenado de cubitos de hielo y bolsas abiertas, cuando en realidad es el gran aliado del batch cooking inteligente. Si cocinas el domingo y sabes que el jueves o el viernes comerás guiso de lentejas, arroz o crema de verduras, congelar esas dos raciones el mismo domingo por la tarde garantiza que el jueves sepan exactamente igual de frescas que recién hechas y con plena inocuidad.
          </p>
          <p>
            Además, cocinar una vez al mes una doble tanda de albóndigas en salsa, pisto, caldo o lentejas y guardar cuatro raciones individuales planas te crea un «fondo de emergencia saludable». Cuando llegas de viaje o tienes una semana desbordada en el trabajo, rescatas una cena nutritiva en diez minutos sin caer en ultraprocesados.
          </p>
          <p>
            La textura al descongelar depende de dos detalles físicos: evitar el aire atrapado (causante de la <strong>quemadura por congelación</strong> que reseca la superficie) y descongelar siempre con calma dentro de la nevera —nunca sobre la encimera— durante 12 a 24 horas en la balda inferior dentro de un plato hondo que recoja posibles gotas.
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
                  <td className="p-4 text-slate-700">Legumbres guisadas, cremas sin nata, salsas de tomate, arroz porcionado, carnes estofadas, pan rebanado</td>
                  <td className="p-4 text-slate-700">Porcionar en envases individuales planos dejando 2 cm libres si lleva líquido</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-amber-700">Requiere escaldado previo</td>
                  <td className="p-4 text-slate-700">Brócoli, judías verdes, zanahoria y coliflor crudos</td>
                  <td className="p-4 text-slate-700">Blanquear 2–3 min en agua hirviendo y cortar en agua con hielo antes de congelar</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-rose-700">Evitar congelar</td>
                  <td className="p-4 text-slate-700">Lechuga fresca, pepino, patata cocida en trozos grandes, huevo cocido entero, mayonesa o salsas con mucha nata</td>
                  <td className="p-4 text-slate-700">Consumir frescos o añadir tras recalentar la base</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Protocolo de congelado sin quemadura por frío y descongelación segura"
            subtitle="Conserva sabor, jugosidad e inocuidad en cada ración congelada"
            duration="5 min al guardar"
            intensity="Conservación óptima"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Enfría primero por completo antes de meter al congelador",
                detail: "Introducir comida muy caliente forma escarcha interior y eleva temporalmente la temperatura de los alimentos vecinos."
              },
              {
                label: "Porciona en raciones individuales planas y extrae el máximo aire",
                detail: "Las bolsas reutilizables aplastadas en horizontal o tápers planos se congelan y descongelan el doble de rápido y se apilan como libros."
              },
              {
                label: "Deja 2 cm de margen en sopas, cremas y caldos",
                detail: "Los líquidos se expanden al congelarse; dejar margen evita que las tapas salten o se agriete el vidrio."
              },
              {
                label: "Descongela en la balda inferior de la nevera 12–24 h antes",
                detail: "Si tienes prisa, también es seguro descongelar directo en olla a fuego suave o en función descongelar del microondas cocinando inmediatamente después.",
                cue: "Coloca siempre un plato debajo de carnes o pescados crudos al descongelar para evitar goteos."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Dejar descongelar pollo o guisos encima de la encimera toda la mañana"
            mythLabel="Riesgo microbiológico clásico"
            myth="Sacar filetes de pollo congelados a las ocho de la mañana y dejarlos sobre la mesa de la cocina hasta las dos de la tarde."
            consequence="Mientras el interior sigue duro, la capa superficial supera rápidamente los 4 °C y permanece horas en la zona de peligro térmico multiplicando bacterias."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Pasar el alimento del congelador a la balda inferior del frigorífico la noche anterior (12–24 h), manteniéndolo siempre a temperatura segura."
            explanation="La descongelación lenta en frío preserva mejor los jugos internos de la carne y mantiene a raya la proliferación bacteriana."
            source="FoodSafety.gov (USDA) — Métodos seguros de descongelación doméstica."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 12"
            variant="editorial"
            tasks={[
              "La próxima vez que prepares un guiso de legumbres, una salsa de tomate natural o una crema de verduras, cocina dos raciones extra y congélalas en porciones individuales planas con fecha."
            ]}
            solutionText="Anota en una pequeña lista pegada con un imán en la puerta del congelador qué raciones de emergencia tienes disponibles (ej. '2× Lentejas, 2× Crema calabacín'). Así nunca se quedan enterradas meses al fondo."
            solutionExplanation="Contar con 4 a 6 raciones caseras listas en el congelador es el mejor seguro contra las semanas complicadas."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-12" accentColor="orange" objective="Congelas en raciones individuales protegiendo textura y descongelas seguro." />

          {/* CAP 13 */}
          <h2 id="recalentado-seguro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Thermometer className="w-8 h-8 text-orange-600 shrink-0" /> 13. Recalentado uniforme seguro y gestión prudente de sobras y arroz cocido
          </h2>
          <p>
            Muchas comidas caseras excelentes se arruinan en los últimos dos minutos por un recalentado apresurado al 100 % de potencia en el microondas: los bordes quedan secos y gomosos mientras el centro sigue frío. Además de empeorar el disfrute, los puntos fríos impiden alcanzar la temperatura segura de recalentado (<strong>≥ 74 °C</strong>).
          </p>
          <p>
            El truco es sencillísimo y marca una diferencia inmediata: sirve únicamente la porción exacta que vas a comer ese día (sin calentar y volver a enfriar el táper familiar grande), añade una cucharadita de agua o caldo sobre arroces, pastas o carnes para generar vapor suave, cubre el plato sin cerrar hermético y calienta al <strong>70–80 % de potencia en dos tandas</strong>, removiendo bien a mitad del tiempo.
          </p>
          <p>
            Con el <strong>arroz cocido</strong> merece la pena recordar su particularidad microbiológica: el grano crudo suele portar esporas naturales de <em>Bacillus cereus</em> que resisten la ebullición. Si el arroz se enfría rápido tras cocer y entra a la nevera en menos de una o dos horas, es completamente seguro durante dos o tres días; si en cambio quedó templándose horas en la cocina, esas esporas producen toxinas resistentes al calor que ni siquiera el microondas elimina.
          </p>

          <ProtocolCard
            title="Protocolo de recalentado homogéneo sin resecar la comida"
            subtitle="Alcanza ≥ 74 °C en el centro conservando textura jugosa"
            duration="3–4 minutos"
            intensity="Uso diario"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Extrae solo la ración exacta que vas a comer",
                detail: "Recalentar una única vez cada porción evita degradar textura y multiplicar ciclos de riesgo térmico."
              },
              {
                label: "Añade 1 cucharada de agua o caldo en arroces, pasta y aves",
                detail: "La humedad añadida genera vapor suave que rehidrata granos y proteínas en lugar de desecarlos."
              },
              {
                label: "Cubre de forma holgada (sin cerrar hermético) y calienta al 70–80 %",
                detail: "Hazlo en dos intervalos (por ejemplo, 90 segundos + remover + 60–90 segundos) para homogeneizar bordes y centro."
              },
              {
                label: "Comprueba que humee bien en el centro y deja reposar 1 minuto",
                detail: "Ese minuto final distribuye el calor por conducción y evita quemaduras superficiales.",
                cue: "Si dispones de cinco minutos en casa, recalentar salteados o pollo en sartén tapada con un chorrito de agua devuelve textura casi recién hecha."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Volver a congelar carne o pescado crudo descongelado sin haberlo cocinado antes"
            mythLabel="Error de congelación"
            myth="Descongelar pechugas de pollo crudas en la nevera el martes, cambiar de planes para la cena y volver a meterlas crudas al congelador."
            consequence="Cada ciclo de congelado y descongelado en crudo rompe fibras celulares, provoca gran pérdida de agua y aumenta la carga bacteriana acumulada."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Si descongelaste carne o pescado crudo en nevera y no lo comerás hoy, cocínalo completamente por encima de su temperatura segura; una vez cocinado sí puedes refrigerarlo 3 días o congelar el plato terminado."
            explanation="La cocción completa reduce la carga microbiana y te permite guardar con seguridad el plato listo para otra semana."
            source="USDA / FoodSafety.gov — Normas sobre recongelación segura de alimentos crudos y cocinados."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 13"
            variant="editorial"
            tasks={[
              "Prueba en tu próxima comida recalentada el método de la cucharada de agua + potencia al 75 % + pausa intermedia para remover y compara la textura con el recalentado habitual."
            ]}
            solutionText="En arroces y quinoa notarás al instante que el grano vuelve a quedar suelto y tierno en lugar de duro en los bordes; en aves al horno evitarás ese sabor reseco típico del microondas a máxima potencia."
            solutionExplanation="Cuidar los últimos tres minutos protege todo el esfuerzo culinario que hiciste el domingo."
          />
          <ChapterCompleteButton guideSlug="cocina-nutricion-batch" chapterId="coc-13" accentColor="orange" objective="Recalentas raciones puntuales uniformemente cuidando humedad e inocuidad." />

          {/* CAP 14 */}
          <h2 id="ahorro-desperdicio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 14. Ahorro económico semanal y despensa viva contra el desperdicio
          </h2>
          <p>
            El batch cooking no solo mejora la calidad de lo que comes: tiene un impacto directo y muy visible en tu cuenta bancaria. Dos fugas silenciosas disparan el gasto mensual en alimentación de la mayoría de hogares: tirar verduras frescas olvidadas en el cajón del frigorífico y pedir comida a domicilio (o comprar platos preparados caros) las noches de miércoles o jueves cuando llegas agotado sin cena prevista.
          </p>
          <p>
            Dos hábitos sencillos cierran esas dos fugas a la vez. El primero es reservar el jueves por la noche como <strong>«noche de aprovechamiento creativo»</strong>: cualquier resto bueno de verduras asadas, pollo, legumbres o arroz se convierte en diez minutos en una tortilla rellena, unas fajitas con especias, una crema triturada o un salteado rápido que limpia la nevera antes del fin de semana.
          </p>
          <p>
            El segundo hábito es mantener una <strong>despensa viva</strong> rotatoria con básicos económicos de larga duración —botes de legumbres cocidas, tomate triturado natural, sardinas o caballa en aceite de oliva, avena, arroz, pasta integral y bolsas de verduras congeladas al natural—. Cuando algún imprevisto laboral rompe tu planificación, esa despensa resuelve una cena completa por menos de tres euros en diez minutos.
          </p>

          <FormulaCard
            title="Impacto económico anual de sustituir pedidos improvisados por cocina batch"
            formula="Ahorro anual estimado = (Coste pedido/plato preparado − Coste ración casera) × Comidas sustituidas/semana × 50 semanas"
            variables={[
              { symbol: "14 € / $", label: "Coste medio orientativo de un pedido a domicilio o comida improvisada fuera de casa" },
              { symbol: "4 € / $", label: "Coste medio realista de una ración casera completa equilibrada en batch" },
              { symbol: "2–3 / sem", label: "Comidas o cenas improvisadas evitadas cada semana gracias a tener bases listas" },
            ]}
            example={{
              title: "Evitar apenas 2 comidas improvisadas por semana (8 al mes)",
              inputs: ["Ahorro por comida: 14 − 4 = 10", "2 comidas/semana × 50 semanas útiles = 100 comidas al año"],
              calculation: "10 × 100 = 1.000 unidades monetarias ahorradas al año (y hasta 1.500 si evitas 3/semana)",
              result: "Entre 960 y 1.500 €/$ de ahorro directo anual comiendo mejor"
            }}
            takeaway="Solo el ahorro del primer mes paga sobradamente un juego completo de recipientes de vidrio borosilicato y un termómetro de sonda."
            accentColor="orange"
          />

          <MythVsEvidenceCard
            title="Comprar ofertas gigantes '3×2' en productos frescos muy perecederos"
            mythLabel="Falsa sensación de ahorro"
            myth="Llevar tres bolsas grandes de espinacas, fresas o pan fresco por una promoción del supermercado sin plan realista para consumirlas en tres o cuatro días."
            consequence="Terminas tirando la mitad con moho el viernes, pagando más caro el kilo realmente comido y generando frustración."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Aprovechar ofertas por volumen únicamente en no perecederos (legumbres secas o en conserva, aceite de oliva, avena, conservas de pescado) o en alimentos que vas a congelar el mismo día."
            explanation="Comprar exactamente la cantidad fresca que sabes que comerás esta semana reduce el desperdicio doméstico y baja el gasto real mensual."
            source="Informes de desperdicio alimentario en hogares (FAO / Ministerio de Agricultura)."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 14"
            variant="editorial"
            tasks={[
              "Durante los próximos siete días, anota en una pequeña nota cada alimento que termines tirando a la basura y ajusta a la baja esa cantidad en tu siguiente lista de compra."
            ]}
            solutionText="Si descubres que siempre se estropea media bolsa de lechuga o un manojo de cilantro, compra formatos más pequeños o congela hierbas picadas en aceite dentro de una cubitera para futuros guisos."
            solutionExplanation="Medir durante una sola semana revela al instante qué dos o tres compras estaban drenando tu presupuesto."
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
            Llevar toda la teoría a la cocina resulta muchísimo más fácil cuando sigues una línea temporal clara en lugar de improvisar qué hacer a continuación. Un bloque tranquilo de <strong>150 minutos (dos horas y media con la cocina completamente recogida al final)</strong> basta para dejar listas las bases modulares de lunes a viernes para una o dos personas —o incluso una familia ajustando las cantidades—.
          </p>
          <p>
            Si esta va a ser tu primera sesión real, aplica una regla de oro de sostenibilidad: <strong>empieza en versión reducida de 90 minutos</strong> cubriendo únicamente tus comidas laborales de lunes a miércoles o jueves (dos proteínas, una bandeja grande de verduras, un grano y una salsa). En cuanto compruebes el alivio que se siente al llegar el lunes y martes por la tarde con la comida ya resuelta, ampliar a la semana completa te saldrá de manera natural.
          </p>
          <p>
            Marca los pasos del cronograma interactivo siguiente mientras cocinas este mismo fin de semana para evitar embotellamientos en el horno y mantener el fregadero despejado de principio a fin.
          </p>

          <ProtocolCard
            title="Cronograma maestro del domingo en 6 bloques (150 minutos en total)"
            subtitle="Incluye mise en place, cocción en paralelo, enfriado rápido, etiquetado y limpieza"
            duration="150 minutos"
            intensity="Sesión completa"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Min 00–10 — Arranque limpio y precalentamiento",
                detail: "Vacía fregadero/lavavajillas, precalienta el horno a 200 °C, saca ingredientes, cuchillo, tablas, bandejas con papel vegetal y bol para restos orgánicos."
              },
              {
                label: "Min 10–35 — Fase fría vegetal completa",
                detail: "Lava y corta todas las verduras limpias; aliña con aceite de oliva, sal y especias y repártelas sin amontonar en bandejas de horno."
              },
              {
                label: "Min 35–55 — Lanzamiento paralelo de calor",
                detail: "Mete verduras al horno; prepara y mete la proteína usando la tabla dedicada (lava tabla y cuchillo al terminar); pon a hervir cereal o legumbre en olla y 6 huevos en cazo (10 min)."
              },
              {
                label: "Min 55–85 — Zona fría productiva",
                detail: "Enfría huevos en agua fría, lava y centrifuga hojas verdes guardándolas con papel absorbente, agita 2 salsas caseras en frascos y prepara una crema o salteado rápido si toca."
              },
              {
                label: "Min 85–115 — Retirada, control térmico y enfriado rápido",
                detail: "Comprueba 74 °C internos en aves con sonda; saca bandejas y ollas; reparte guisos y arroz en recipientes bajos de vidrio (≤ 5 cm) para disipar vapor rápido."
              },
              {
                label: "Min 115–150 — Limpieza final, etiquetado y almacenamiento",
                detail: "Friega encimera y ollas, pega cinta con nombre y fecha en cada envase, ordena en nevera a ≤ 4 °C aplicando FIFO y congela directamente las porciones del jueves o viernes.",
                cue: "Terminas con la cocina impecable y cuatro días de comidas equilibradas listas para combinar."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Intentar cocinar siete comidas, siete cenas y cinco desayunos desde cero el primer domingo"
            mythLabel="Error de principiante"
            myth="Lanzarse en la primera sesión a preparar catorce platos diferentes y tres reposterías caseras durante seis horas seguidas."
            consequence="Terminas exhausto a las diez de la noche con la espalda cargada y cero ganas de repetir la semana siguiente."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Empezar resolviendo solo las 4 comidas principales de lunes a jueves en 90–120 minutos mediante bases modulares simples, y ampliar solo cuando el ritmo sea cómodo."
            explanation="Consolidar una sesión ligera y agradable durante un mes crea el hábito; una maratón agotadora lo destruye en el primer intento."
            source="Principios de adherencia y diseño progresivo de rutinas domésticas."
          />

          <ExerciseBox
            title="Ejercicio práctico — Capítulo 15"
            variant="editorial"
            tasks={[
              "Bloquea hoy en tu calendario un hueco real de 90 a 120 minutos este fin de semana para hacer tu primera sesión reducida (2 proteínas, 1 bandeja de verduras asadas, 1 grano y 1 salsa)."
            ]}
            solutionText="El lunes y el martes al llegar a casa, fíjate en cuánto tiempo libre y tranquilidad mental ganas al emplatar una comida nutritiva en menos de cinco minutos. Esa recompensa inmediata es el verdadero motor del hábito."
            solutionExplanation="Una primera sesión pequeña pero terminada con éxito vale mucho más que un plan gigantesco que nunca llega a empezar."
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
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 6 Planes y Plantillas Prácticas de Batch Cooking
          </h2>
          <p className="text-slate-600 mb-8">
            Seis hojas prácticas listas para copiar, imprimir o guardar en tu móvil: menú modular de cinco días, tabla HACCP para la puerta de la nevera, guía de nevera frente a congelador, checklist de higiene, fondo de despensa viva y cálculo de ahorro anual.
          </p>

          <EditorialTemplateCard
            title="1. Menú modular lunes a viernes a partir de 4 bases del domingo"
            category="Nivel: Principiante"
            accentColor="orange"
            template={`BASES PREPARADAS EL DOMINGO (90–120 MIN)
- Proteínas: pollo asado al limón + garbanzos especiados + 6 huevos cocidos
- Granos/Tubérculos: quinoa cocida + patatas asadas (más crema de verduras congelada)
- Vegetales: bandeja de brócoli, pimiento y cebolla + hojas verdes lavadas y secas
- Salsas: salsa de yogur-hierbas + tahini-limón + aderezo asiático

ENSAMBLAJE EN 5 MINUTOS CADA DÍA
• Lunes: Bowl de quinoa + pollo al limón + brócoli asado + salsa de yogur y hierbas.
• Martes: Garbanzos salteados 2 min + pimiento y cebolla asados + hojas verdes + tahini-limón.
• Miércoles: Ensalada tibia de patata asada + 2 huevos cocidos + tomate fresco + vinagreta mediterránea.
• Jueves: Arroz o quinoa (descongelado) + pollo al limón (descongelado) + verduras + salsa soja-sésamo.
• Viernes: Crema de verduras (descongelada) + tosta de pan integral con sardinas o caballa en conserva.`}
            usageTip="Puedes cambiar el pollo por tofu horneado o tempeh y el menú funciona exactamente igual en versión 100 % vegetal."
          />

          <EditorialTemplateCard
            title="2. Tarjeta de temperaturas seguras HACCP para la puerta de tu nevera"
            category="Nivel: Principiante"
            accentColor="orange"
            template={`REFERENCIA RÁPIDA DE INOCUIDAD DOMÉSTICA (HACCP)
• Frigorífico (balda central): ≤ 4 °C (rango óptimo 2 °C a 4 °C)
• Congelador: ≤ -18 °C
• Zona de peligro térmico: 4 °C a 60 °C (máximo 2 h fuera; máximo 1 h si hace ≥ 32 °C)
• Centro de aves, carne picada y recalentado: ≥ 74 °C (165 °F)
• Pescado y cortes enteros de carne: ≥ 63 °C (145 °F)
• Altura máxima de envase para enfriado rápido: ≤ 5 cm`}
            usageTip="Guárdala como nota fijada o imprímela en pequeño junto al imán de la nevera para resolver cualquier duda al instante mientras cocinas."
          />

          <EditorialTemplateCard
            title="3. Guía de decisión rápida: ¿nevera o congelador desde el Día 0?"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`REGLA DE DESTINO SI COCINAS EL DOMINGO
- Pescado fresco cocinado → Solo para Lunes o Martes (nevera ≤ 4 °C, máx. 2 días).
- Arroz o pasta cocidos → Lunes, Martes o Miércoles en nevera (máx. 3 días); Jueves/Viernes → Congelar desde el domingo.
- Pollo, carnes guisadas, legumbres y cremas → Lunes a Miércoles/Jueves en nevera (3–4 días); Viernes → Congelar desde el domingo.
- Huevos cocidos con cáscara → Nevera hasta 5–7 días (no congelar).
- Hojas verdes lavadas y secas con papel → Nevera 4–6 días (aliñar solo al comer).`}
            usageTip="Al terminar la sesión del domingo, aparta directamente al congelador los tápers pensados para el jueves y viernes: así jamás sobrepasas los plazos seguros."
          />

          <EditorialTemplateCard
            title="4. Checklist de higiene doméstica anti-contaminación cruzada"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`COMPROBACIÓN ANTES Y DURANTE CADA SESIÓN BATCH
[ ] Manos lavadas 20 segundos con agua y jabón antes de empezar y tras tocar crudos.
[ ] Fregadero y encimera vacíos y limpios antes de sacar los alimentos.
[ ] Verduras y frutas cortadas PRIMERO en su tabla exclusiva.
[ ] Carnes, aves y pescados crudos manipulados AL FINAL en tabla separada.
[ ] Cero lavado de pollo o carne cruda bajo el grifo (secar con papel desechable si hace falta).
[ ] Cuchillo y tabla de crudos lavados con agua caliente y detergente al instante.
[ ] Comidas calientes divididas en envases bajos y refrigeradas antes de 2 horas.
[ ] Cada recipiente etiquetado con nombre y fecha visible (rotación FIFO).`}
            usageTip="Revísala en tus tres primeras sesiones hasta que la secuencia se convierta en un reflejo automático."
          />

          <EditorialTemplateCard
            title="5. Fondo de Despensa Viva para resolver cenas en 10 minutos"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`BÁSICOS ROTATORIOS QUE SALVAN CUALQUIER SEMANA CAÓTICA
[CONSERVAS LIMPIAS]
- 2 botes de garbanzos cocidos + 2 botes de lentejas cocidas
- 2 botes de tomate triturado natural (solo tomate y sal)
- 3–4 latas de sardinas, caballa o atún al natural / en aceite de oliva virgen

[SECOS Y GRASAS]
- Copos de avena, arroz basmati o integral, quinoa, pasta integral
- Aceite de oliva virgen extra, nueces o almendras naturales, especias base (comino, curry, pimentón, orégano)

[CONGELADOR DE EMERGENCIA]
- Bolsas de verduras limpias sin salsas (espinacas, brócoli, judías verdes, guisantes)
- Frutos rojos congelados + 2 a 4 porciones individuales de crema o guiso casero`}
            usageTip="Cada vez que gastes el penúltimo bote de legumbres o conservas, apúntalo directamente en tu lista semanal para que la despensa nunca quede vacía."
          />

          <EditorialTemplateCard
            title="6. Plantilla de cálculo de ahorro anual en tu presupuesto alimentario"
            category="Nivel: Intermedio-Avanzado"
            accentColor="orange"
            template={`BALANCE REAL DE AHORRO CON BATCH COOKING
- Coste medio de una comida/pedido improvisado habitual: [ ___ ] €/$
- Coste medio de tu ración casera batch (aprox. 3–5 €/$): [ ___ ] €/$
- Ahorro neto por cada comida sustituida (A − B): [ ___ ] €/$
- Número de comidas improvisadas evitadas por semana: [ ___ ]
- Ahorro mensual estimado (Ahorro por comida × Comidas/sem × 4): [ ___ ] €/$
- Ahorro anual estimado (Ahorro por comida × Comidas/sem × 50 semanas): [ ___ ] €/$

Ejemplo rápido: (13 − 4) × 3 comidas/sem × 50 semanas = 1.350 €/$ ahorrados cada año.`}
            usageTip="Compara tu gasto total de supermercado más restaurantes durante un mes antes y después de hacer batch cooking: ver el ahorro real motiva enormemente a mantener el hábito."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario de Cocina Batch e Inocuidad (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="orange" />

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

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="2026-12-07" />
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
