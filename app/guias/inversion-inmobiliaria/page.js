import Link from 'next/link';
import Image from 'next/image';
import {
  Landmark, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Scale, Building2, TrendingUp, AlertTriangle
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
  title: "Inversión Inmobiliaria desde Cero: Rentabilidad Neta, Hipotecas y Riesgos (2026)",
  description: "Guía práctica de inversión inmobiliaria en 15 capítulos: flujo de caja frente a plusvalía, rentabilidad neta real, gastos ocultos, Cap Rate, Cash-on-Cash, stress-test hipotecario, due diligence, REITs y 6 modelos ejecutables.",
  openGraph: {
    title: "Inversión Inmobiliaria desde Cero: Rentabilidad Neta, Hipotecas y Riesgos (2026)",
    description: "Evalúa operaciones inmobiliarias con números fríos: costes reales de compra, mantenimiento, hipoteca, riesgo de tipos y alternativas líquidas.",
    url: "https://aldiadetodo.com/guias/inversion-inmobiliaria",
    type: "article",
    images: [{ url: '/images/guias/inmobiliaria.png' }]
  },
  alternates: { canonical: '/guias/inversion-inmobiliaria' },
};

const chapters = [
  { id: "01", label: "Cómo funciona el mercado inmobiliario: flujo de caja frente a plusvalía", href: "#flujo-vs-plusvalia" },
  { id: "02", label: "Rentabilidad bruta frente a rentabilidad neta real sobre inversión total", href: "#rentabilidad-bruta-neta" },
  { id: "03", label: "Todos los costes ocultos: impuestos de compra, notaría, vacancia y mantenimiento", href: "#costes-ocultos" },
  { id: "04", label: "Métricas clave: Cap Rate, Cash-on-Cash Return y apalancamiento", href: "#metricas-cap-rate" },
  { id: "05", label: "Liquidez inmobiliaria frente a fondos indexados y REITs/SOCIMIs", href: "#inmuebles-vs-etfs-reits" },
  { id: "06", label: "Análisis de ubicación, demanda de alquiler y precio real por metro cuadrado", href: "#analisis-ubicacion" },
  { id: "07", label: "Financiación e hipotecas: tasa fija vs variable, LTV, TAE y riesgo de deuda", href: "#financiacion-hipotecas" },
  { id: "08", label: "Stress-test financiero: subidas de tipos de interés, vacancia e impagos", href: "#stress-test" },
  { id: "09", label: "Inspección técnica, due diligence registral y cargas ocultas de edificio", href: "#due-diligence" },
  { id: "10", label: "Negociación basada en datos comparables y margen desde la compra", href: "#negociacion-comparables" },
  { id: "11", label: "Modalidades: alquiler tradicional, habitaciones, reforma y REITs cotizados", href: "#modalidades-explotacion" },
  { id: "12", label: "Gestión de inquilinos, contratos claros y prevención de morosidad", href: "#gestion-inquilinos" },
  { id: "13", label: "Fondo de reserva CapEx: caldera, cubierta, comunidad y reformas cíclicas", href: "#fondo-reserva-capex" },
  { id: "14", label: "Fiscalidad general, gastos deducibles y registro contable del propietario", href: "#fiscalidad-contabilidad" },
  { id: "15", label: "Checklist final previo a ofertar y criterios para saber cuándo NO comprar", href: "#checklist-cuando-no-comprar" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Números Reales y Costes Ocultos",
    subtitle: "Flujo vs plusvalía, rentabilidad neta, gastos reales, Cap Rate y liquidez",
    chapters: [
      { id: "inm-01", num: "01", label: "Flujo vs plusvalía", href: "#flujo-vs-plusvalia" },
      { id: "inm-02", num: "02", label: "Bruta vs Neta real", href: "#rentabilidad-bruta-neta" },
      { id: "inm-03", num: "03", label: "Costes ocultos compra", href: "#costes-ocultos" },
      { id: "inm-04", num: "04", label: "Cap Rate y Cash-on-Cash", href: "#metricas-cap-rate" },
      { id: "inm-05", num: "05", label: "Liquidez vs ETFs y REITs", href: "#inmuebles-vs-etfs-reits" },
    ],
  },
  {
    levelNumber: 2,
    title: "Ubicación, Hipoteca y Diligencia",
    subtitle: "Barrio, hipoteca, stress-test de tipos, inspección física y negociación",
    chapters: [
      { id: "inm-06", num: "06", label: "Ubicación y m²", href: "#analisis-ubicacion" },
      { id: "inm-07", num: "07", label: "Hipotecas, LTV y TAE", href: "#financiacion-hipotecas" },
      { id: "inm-08", num: "08", label: "Stress-test y vacancia", href: "#stress-test" },
      { id: "inm-09", num: "09", label: "Inspección y cargas", href: "#due-diligence" },
      { id: "inm-10", num: "10", label: "Negociación con datos", href: "#negociacion-comparables" },
    ],
  },
  {
    levelNumber: 3,
    title: "Explotación, Riesgos y Fiscalidad",
    subtitle: "Estrategias, inquilinos, reserva CapEx y contabilidad ordenada",
    chapters: [
      { id: "inm-11", num: "11", label: "Modalidades y REITs", href: "#modalidades-explotacion" },
      { id: "inm-12", num: "12", label: "Inquilinos y contratos", href: "#gestion-inquilinos" },
      { id: "inm-13", num: "13", label: "Fondo de reserva CapEx", href: "#fondo-reserva-capex" },
      { id: "inm-14", num: "14", label: "Fiscalidad y registro", href: "#fiscalidad-contabilidad" },
    ],
  },
  {
    levelNumber: 4,
    title: "Decisión Disciplinada",
    subtitle: "Checklist previo a oferta y señales claras para descartar una mala compra",
    chapters: [
      { id: "inm-15", num: "15", label: "Cuándo NO comprar", href: "#checklist-cuando-no-comprar" },
    ],
  },
];

const glossaryTerms = [
  { term: "Rentabilidad Bruta", definition: "Alquiler anual teórico dividido entre el precio anunciado de compra antes de descontar impuestos ni gastos.", example: "($9,600 / $160,000) = 6.0 % bruta" },
  { term: "Rentabilidad Neta", definition: "Ingreso anual real descontando vacancia, comunidad, IBI/predial, seguros y mantenimiento, dividido entre el desembolso total con impuestos de compra.", example: "Suele ser 1.5–2.5 puntos menor que la bruta" },
  { term: "NOI (Ingreso Operativo Neto)", definition: "Ingresos anuales de renta efectivos menos todos los gastos operativos del inmueble antes de pagar intereses hipotecarios ni renta.", example: "$9,120 renta - $2,120 gastos = $7,000 NOI" },
  { term: "Cap Rate", definition: "Relación entre el NOI anual y el valor total de adquisición del inmueble pagado al contado; sirve para comparar activos de forma homogénea.", example: "$7,000 NOI / $175,000 compra = 4.0 %" },
  { term: "Cash-on-Cash Return", definition: "Flujo de caja neto anual tras pagar la cuota hipotecaria dividido entre el efectivo real puesto de tu bolsillo (entrada + gastos).", example: "$2,200 flujo neto / $55,000 puestos = 4.0 %" },
  { term: "LTV (Loan-to-Value)", definition: "Porcentaje del valor del inmueble financiado mediante préstamo hipotecario frente al dinero aportado en efectivo.", example: "Hipoteca $120,000 sobre $150,000 = 80 % LTV" },
  { term: "Apalancamiento Financiero", definition: "Uso de deuda para ampliar el capital invertido; multiplica el retorno cuando el Cap Rate supera al interés, pero amplifica pérdidas si ocurre lo contrario.", example: "Apalancamiento negativo si hipoteca cuesta 5 % y neto da 3.5 %" },
  { term: "TAE / CAT Hipotecario", definition: "Coste anual total real de la hipoteca incluyendo tipo nominal, comisiones de apertura y seguros vinculados.", example: "TIN 3.1 % con seguros caros → TAE 3.8 %" },
  { term: "Vacancia", definition: "Porcentaje del año en que la vivienda permanece vacía entre inquilinos sin generar renta; conviene modelar al menos un 5 % (2–3 semanas/año).", example: "11.5 meses cobrados de 12" },
  { term: "CapEx (Gasto de Capital)", definition: "Sustituciones mayores no mensuales (caldera, tejado, fontanería, reforma de baño o cocina cada 8–15 años).", example: "Provisionar 5–10 % de la renta mensual" },
  { term: "OpEx (Gasto Operativo)", definition: "Gastos recurrentes para mantener el inmueble operando (comunidad, seguro hogar/impago, impuesto municipal, reparaciones menores).", example: "Aprox. 15–25 % de la renta bruta" },
  { term: "Plusvalía (Apreciación)", definition: "Aumento potencial de precio del activo en el tiempo; incierta y dependiente de ciclos de crédito, demografía e inflación.", example: "No se materializa hasta vender o refinanciar" },
  { term: "Due Diligence Registral", definition: "Revisión documental ante registro público, catastro y comunidad de propietarios para verificar cargas, deudas o derramas aprobadas.", example: "Nota simple + certificado de estar al corriente" },
  { term: "Derrama", definition: "Cuota extraordinaria aprobada por la comunidad de vecinos para reparaciones mayores (fachada, ascensor, bajantes).", example: "Derrama de $4,500 reduce años de flujo" },
  { term: "ITP / Gastos de Cierre", definition: "Impuestos de transmisión, notaría, registro y tasación sumados al precio de escritura; normalmente añaden 8–12 % al desembolso inicial.", example: "Piso $150,000 → coste total $165,000" },
  { term: "REIT / SOCIMI", definition: "Sociedades cotizadas en bolsa propietarias de inmuebles comerciales o residenciales que reparten la mayor parte de rentas en dividendos.", example: "Exposición inmobiliaria con liquidez diaria" },
  { term: "Stress-Test de Liquidez", definition: "Simulación adversa calculando si puedes sostener cuota e impuestos con varios meses sin inquilino y subida de tipos.", example: "Colchón propio de 6 cuotas por piso" },
  { term: "Coste de Oportunidad", definition: "Rentabilidad neta y liquidez a la que renuncias por inmovilizar tu capital inicial en un ladrillo frente a una cartera indexada diversificada.", example: "$60,000 parados vs cartera global" },
];

const faqs = [
  {
    q: "¿Es siempre mejor comprar una vivienda para alquilar que invertir en ETFs indexados?",
    a: "No necesariamente. Un piso exige capital inicial elevado, concentración en un solo código postal, tiempo de gestión, impuestos altos de compraventa y poca liquidez, pero permite usar hipoteca a interés fijo razonable. Los ETFs ofrecen diversificación global inmediata y liquidez diaria sin inquilinos ni reformas. Muchas personas combinan ambos según su capital y tolerancia a gestionar activos."
  },
  {
    q: "¿Qué rentabilidad neta mínima tiene sentido exigir para compensar el riesgo y gestión?",
    a: "Como referencia prudente, si el inmueble no ofrece una rentabilidad neta claramente superior al rendimiento libre de riesgo de los bonos soberanos tras contar todos los impuestos, vacancia y CapEx, la operación depende únicamente de esperar una subida de precio futura incerta."
  },
  {
    q: "¿Conviene apalancarse al 90 % o 100 % si consigo financiación?",
    a: "Un apalancamiento extremo deja muy poco margen mensual entre la renta y la cuota. Bastan dos meses de vacancia, una derrama inesperada o una subida de tipos variables para entrar en flujo negativo cada mes. Mantener un LTV moderado y 6 meses de reserva líquida por inmueble reduce mucho ese riesgo."
  },
  {
    q: "¿Cómo empiezo en inmobiliario si todavía tengo poco capital ahorrado?",
    a: "Si no tienes entrada + gastos de cierre (a menudo 25–32 % del precio de compra) más tu fondo de emergencia personal aparte, forzar una compra directa es arriesgado. Puedes ahorrar primero ese capital en cuentas seguras o estudiar vehículos cotizados como REITs/SOCIMIs mientras consolidas ahorros y perfil crediticio."
  },
  {
    q: "¿El alquiler por habitaciones siempre es mejor que el alquiler tradicional completo?",
    a: "Aumenta la renta bruta por metro cuadrado, pero también multiplica la rotación, las gestiones de convivencia, el desgaste del mobiliario y la exposición a cambios regulatorios municipales sobre pisos compartidos. Evalúa siempre la rentabilidad ajustada a tus horas reales de gestión."
  },
  {
    q: "¿Por qué la gente confunde rentabilidad bruta con neta?",
    a: "Porque los anuncios comerciales dividen simplemente '12 meses de renta / precio de piso'. Al añadir 8–12 % de impuestos de compra y reforma inicial al denominador, y restar comunidad, IBI, seguros, mantenimiento y un mes de vacancia del numerador, un aparente 7 % bruto suele convertirse en un 4.2 % neto real."
  },
  {
    q: "¿Qué pasa si el barrio tiene techos de alquiler o inseguridad jurídica?",
    a: "La regulación local impacta directamente tus proyecciones. Antes de ofertar, lee la normativa municipal y nacional vigente en esa ciudad (topes de renta, plazos de desahucio, licencias turísticas o requisitos de eficiencia energética)."
  },
  {
    q: "¿Debo crear una sociedad mercantil desde el primer piso?",
    a: "En la mayoría de países, empezar con 1 o 2 inmuebles como persona física suele ser fiscal y administrativamente mucho más simple y con menos costes fijos anuales que mantener una sociedad. Consulta con un asesor fiscal antes de constituir estructuras."
  },
];

export default function GuiaInversionInmobiliaria() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Inversión Inmobiliaria desde Cero: Rentabilidad Neta, Hipotecas y Riesgos (2026)',
    description: 'Manual práctico en 15 capítulos sobre análisis de bienes raíces: rentabilidad neta real, gastos ocultos, Cap Rate, stress-test hipotecario, due diligence y alternativas.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-23',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/inversion-inmobiliaria',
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
              <Landmark className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Inversión Inmobiliaria <span className="text-emerald-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Evalúa propiedades con números fríos y sin mitos: 15 capítulos sobre rentabilidad neta real, impuestos ocultos, Cap Rate, hipotecas, stress-test de liquidez y 6 modelos ejecutables.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Building2 className="w-4 h-4 text-emerald-600" /> 15 capítulos analíticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> Cap Rate + Stress-Test</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Scale className="w-4 h-4 text-emerald-600" /> 6 modelos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Inversión Inmobiliaria desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/inmobiliaria.png" alt="Guía educativa sobre inversión inmobiliaria y análisis financiero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo:</strong> Este contenido ofrece educación financiera general sobre análisis inmobiliario; no constituye asesoría financiera, inmobiliaria, hipotecaria, fiscal ni legal. Ningún inmueble garantiza revalorización ni rentas libres de vacancia o impago. Consulta siempre normativa local y especialistas regulados antes de comprar.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6 bg-emerald-50/70 py-6 rounded-r-3xl pr-6">
            "Las casas siempre suben" y "el inquilino te paga la hipoteca" son frases peligrosas cuando ignoran impuestos de compra, derramas, vacancia y subidas de tipos de interés. Una buena operación inmobiliaria se sostiene con números conservadores el mismo día que firmas.
          </p>

          <GuideProgressIndex guideSlug="inversion-inmobiliaria" levels={levels} accentColor="emerald" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Números Reales y Costes Ocultos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: flujo frente a plusvalía, cálculo neto honesto, métricas y liquidez.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="flujo-vs-plusvalia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 1. Cómo funciona el mercado inmobiliario: flujo de caja frente a plusvalía
          </h2>
          <p>
            <strong>Introducción:</strong> El retorno inmobiliario tiene dos motores muy distintos: el <strong>flujo de caja operativo</strong> (renta neta mensual tras gastos y cuota) y la <strong>plusvalía</strong> (variación de precio al vender años después). Depender solo de esperar que suba el mercado transforma la inversión en especulación cíclica.
          </p>
          <CodeBlock
            code={`// Comparativa basica: compra por flujo de caja vs apuesta de plusvalia
const pisoFlujo = { precioTotal: 140000, flujoNetoAnual: 5600, plusvaliaEsperadaAnual: 0.02 };
const pisoBurbuja = { precioTotal: 250000, flujoNetoAnual: -1800, plusvaliaEsperadaAnual: 0.06 };
console.log("Flujo neto piso A:", pisoFlujo.flujoNetoAnual, "| Deficit anual piso B:", pisoBurbuja.flujoNetoAnual);`}
            language="javascript"
            title="flujo_vs_plusvalia.js"
            output="Flujo neto piso A: 5600 | Deficit anual piso B: -1800"
          />
          <CodeBlock
            code={`// Principio de prudencia financiera en bienes raices:
// 1. Compra cuando el flujo de caja aguanta por si mismo sin contar plusvalia futura.
// 2. Considera cualquier apreciacion a 10 anos como un extra, nunca como plan principal.`}
            language="javascript"
            title="regla_flujo_seguro.js"
          />
          <MistakeCard
            title="Justificar una compra con flujo mensual negativo confiando en que el precio subirá 'seguro'"
            language="javascript"
            wrongCode={`// "Pago $1,100 de hipoteca+gastos y cobro $850 de alquiler, pero en 5 anos valdra el doble"`}
            errorText="Si llega una recesión o necesitas liquidez en año 3, vendes obligado con pérdidas tras haber perdido caja cada mes."
            fixedCode={`// Exigir que el alquiler neto esperado cubra gastos, vacancia, CapEx y cuota con colchón positivo`}
            explanation="El flujo de caja positivo te permite atravesar décadas de ciclos inmobiliarios sin vender nunca por pánico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Toma un anuncio real de vivienda en tu ciudad y comprueba cuánto se alquila un piso idéntico en la misma calle."
            ]}
            solutionCode={`// Compara Renta Mensual de mercado vs Precio Anunciado + 10 % de costes de cierre.`}
            language="javascript"
            solutionExplanation="Contrastar precio de venta con alquiler real del mismo edificio suele bajar muchas fantasías en 5 minutos."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-01" accentColor="emerald" objective="Distingues rendimiento operativo verificable de especulación de plusvalía." />

          {/* CAP 2 */}
          <h2 id="rentabilidad-bruta-neta" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Rentabilidad bruta frente a rentabilidad neta real sobre inversión total
          </h2>
          <p>
            <strong>Introducción:</strong> La rentabilidad bruta sirve solo como filtro rápido de descarte en cinco segundos; la decisión real se toma exclusivamente sobre la <strong>rentabilidad neta real</strong> usando todo el dinero desembolsado en el denominador.
          </p>
          <CodeBlock
            code={`// De 7.0% bruto aparente a realidad neta:
const precioEscritura = 120000;
const impuestosReformaInicial = 18000; // 10% impuestos/notaria + 6k reforma ligera
const desembolsoTotal = precioEscritura + impuestosReformaInicial;

const rentaBrutaAnual = 8400; // $700/mes
const brutaAparente = (rentaBrutaAnual / precioEscritura) * 100;

const vacancia5pct = rentaBrutaAnual * 0.05;
const gastosAnuales = 1950; // Comunidad, IBI, seguro hogar/impago, mantenimiento
const noi = rentaBrutaAnual - vacancia5pct - gastosAnuales;
const netaReal = (noi / desembolsoTotal) * 100;

console.log({ brutaAparente: brutaAparente.toFixed(2) + "%", netaReal: netaReal.toFixed(2) + "%" });`}
            language="javascript"
            title="bruta_vs_neta_real.js"
            output='{ brutaAparente: "7.00%", netaReal: "4.37%" }'
          />
          <CodeBlock
            code={`// Por que el denominador siempre es Precio + Impuestos + Notaria + Tasacion + Reforma Inicial:
// Tu capital real inmovilizado incluye cada dolar que salio de tu cuenta hasta entregar llaves.`}
            language="javascript"
            title="denominador_honesto.js"
          />
          <MistakeCard
            title="Dividir la renta anual solo por el precio anunciado del portal inmobiliario"
            language="javascript"
            wrongCode={`// Bruto = (700 * 12) / 120000 = 7.0% -> "¡Vendo ETFs para comprar esto!"`}
            errorText="Al ignorar el 15 % extra de impuestos/reforma y el 28 % de gastos/vacancia, sobreestimas el retorno real en 2.6 puntos."
            fixedCode={`// Calcular NOI honesto / Desembolso Total antes de impuestos sobre la renta`}
            explanation="Nunca compares la rentabilidad bruta de un piso contra el rendimiento neto de otro activo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Aplica la fórmula del snippet anterior a una vivienda de $150,000 con renta estimada de $850/mes."
            ]}
            solutionCode={`// Bruto = 10,200 / 150,000 = 6.80%. Desembolso total ~166,000; tras gastos+vacancia (~2,700), neto ~4.52%.`}
            language="javascript"
            solutionExplanation="Ver caer 2.3 puntos al pasar a números netos cambia por completo la comparación de activos."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-02" accentColor="emerald" objective="Calculas rentabilidad neta real incluyendo compra total, gastos y vacancia." />

          {/* CAP 3 */}
          <h2 id="costes-ocultos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Todos los costes ocultos: impuestos de compra, notaría, vacancia y mantenimiento
          </h2>
          <p>
            <strong>Introducción:</strong> A diferencia de comprar un fondo indexado con comisiones mínimas, adquirir bienes raíces conlleva fuertes fricciones de entrada y salida más gastos permanentes que corren tengas o no inquilino dentro.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Fase de la operación</th>
                  <th className="p-4 font-bold">Partidas típicas</th>
                  <th className="p-4 font-bold">Rango orientativo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Compra y cierre</td>
                  <td className="p-4 text-slate-700">Impuesto transmisión/IVA, notaría, registro, tasación</td>
                  <td className="p-4 text-slate-700">8 % – 12 % sobre escritura</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Tenencia anual (OpEx)</td>
                  <td className="p-4 text-slate-700">Comunidad, IBI/predial, seguros, mantenimiento menor</td>
                  <td className="p-4 text-slate-700">15 % – 25 % de renta bruta</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Reserva y salida</td>
                  <td className="p-4 text-slate-700">Vacancia + CapEx anual / agencia y plusvalía al vender</td>
                  <td className="p-4 text-slate-700">10 % – 15 % anual / 4 % – 6 % venta</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Presupuesto completo de entrada (sin olvidar ni una partida)
const compra = {
  precioPiso: 150000,
  impuestoTransmisionObraNueva: 13500, // varia segun pais/region (6-11%)
  notariaRegistroGestoria: 2200,
  comisionAgenciaSiAplica: 3000,
  tasacionYEstudio: 450,
  mobiliarioYPuestaAPunto: 4500
};
const totalOperacion = Object.values(compra).reduce((a, b) => a + b, 0);
console.log("Coste real llave en mano:", totalOperacion);`}
            language="javascript"
            title="costes_ocultos_compra.js"
            output="Coste real llave en mano: 173650"
          />
          <CodeBlock
            code={`// Partidas anuales recurrentes (aunque el piso este vacio 2 meses):
// 1. Impuesto municipal anual (IBI / Predial)
// 2. Cuota ordinaria comunidad de propietarios + derramas puntuales
// 3. Seguro de continente/responsabilidad + seguro de proteccion de rentas
// 4. Provision de mantenimiento y electrodomesticos (5-10% renta anual)`}
            language="javascript"
            title="gastos_operativos_anuales.js"
          />
          <MistakeCard
            title="Olvidar el coste de fricción al salir si vendes antes de 7 años"
            language="javascript"
            wrongCode={`// Comprar pensando "si no me convence, lo vendo en 2 años y recupero mi dinero"`}
            errorText="Entre impuestos de compra (8–10 %), agencia de venta (3–5 %) y plusvalía municipal, entrar y salir rápido destruye 12–16 % del capital."
            fixedCode={`// Solo comprar inmueble físico con horizonte real mínimo de 7 a 10+ años`}
            explanation="El ladrillo castiga severamente los plazos cortos por sus altísimos costes de transacción."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Consulta exactamente qué porcentaje de impuestos de transmisión, notaría y registro se paga por vivienda usada en tu región o país."
            ]}
            solutionCode={`// Suma: ITP/Impuesto local + 1.5% notaría/registro + tasación + puesta a punto antes de visitar pisos.`}
            language="javascript"
            solutionExplanation="Ese porcentaje exacto define cuánta liquidez real necesitas antes de poder ofertar."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-03" accentColor="emerald" objective="Contabilizas cada coste de entrada, tenencia y salida antes de ofertar." />

          {/* CAP 4 */}
          <h2 id="metricas-cap-rate" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Métricas clave: Cap Rate, Cash-on-Cash Return y apalancamiento
          </h2>
          <p>
            <strong>Introducción:</strong> El <strong>Cap Rate</strong> mide la calidad intrínseca del activo sin deuda; el <strong>Cash-on-Cash Return</strong> mide cuánto renta tu dinero puesto en efectivo tras pagar hipoteca. Separar ambos evita disfrazar un mal piso con deuda barata o al revés.
          </p>
          <CodeBlock
            code={`// Comparacion Cap Rate vs Cash-on-Cash con hipoteca
const inversionTotal = 165000;
const noiAnual = 7920;
const capRate = (noiAnual / inversionTotal) * 100; // 4.80%

const efectivoPuesto = 45000; // Entrada + gastos de cierre
const cuotaHipotecaAnual = 5900; // Capital + intereses de $120k financiados
const flujoAntesIRPF = noiAnual - cuotaHipotecaAnual;
const cashOnCash = (flujoAntesIRPF / efectivoPuesto) * 100;

console.log({ capRate: capRate.toFixed(2) + "%", cashOnCash: cashOnCash.toFixed(2) + "%", flujoAntesIRPF });`}
            language="javascript"
            title="cap_rate_vs_cash_on_cash.js"
            output='{ capRate: "4.80%", cashOnCash: "4.49%", flujoAntesIRPF: 2020 }'
          />
          <CodeBlock
            code={`// Regla de apalancamiento positivo frente a negativo:
// Si Cap Rate (4.8%) > Coste financiero TAE (3.5%) -> la deuda aumenta tu retorno sobre efectivo.
// Si Cap Rate (3.8%) < Coste financiero TAE (5.2%) -> la deuda DESTRUYE tu retorno (apalancamiento negativo).`}
            language="javascript"
            title="apalancamiento_positivo_negativo.js"
          />
          <MistakeCard
            title="Confundir amortización de principal de la hipoteca con dinero líquido disponible hoy"
            language="javascript"
            wrongCode={`// Contar lo que amortizas de deuda como efectivo para pagar gastos de hoy`}
            errorText="La amortización aumenta tu patrimonio a futuro, pero no paga una caldera rota ni impuestos este mes."
            fixedCode={`// Separar Cash Flow liquido (supervivencia hoy) del Patrimonio amortizado (riqueza a largo plazo)`}
            explanation="Los inversores quiebran por falta de liquidez mensual, no por patrimonio ilíquido sobre papel."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Calcula el Cap Rate de dos propiedades reales de precios distintos usando sus gastos reales para ver cuál genera más NOI por dólar invertido."
            ]}
            solutionCode={`// Cap Rate = NOI / (Precio + Impuestos compra + Reforma inicial).`}
            language="javascript"
            solutionExplanation="El Cap Rate nivela pisos caros y baratos en la misma escala objetiva."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-04" accentColor="emerald" objective="Distingues Cap Rate del activo frente a Cash-on-Cash del capital propio." />

          {/* CAP 5 */}
          <h2 id="inmuebles-vs-etfs-reits" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Liquidez inmobiliaria frente a fondos indexados y REITs/SOCIMIs
          </h2>
          <p>
            <strong>Introducción:</strong> Comprar un apartamento directo no es el único modo de invertir patrimonio, ni siquiera el único modo de invertir en inmobiliario. Comparar honestamente ladrillo directo frente a REITs y fondos indexados globales evita asumir trabajo extra innecesario.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Factor clave</th>
                  <th className="p-4 font-bold">Inmueble Directo</th>
                  <th className="p-4 font-bold">REITs / SOCIMIs cotizados</th>
                  <th className="p-4 font-bold">ETFs Indexados Globales</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Capital mínimo</td>
                  <td className="p-4 text-slate-700">Alto ($25,000–$80,000+ entrada)</td>
                  <td className="p-4 text-slate-700">Muy bajo ($50–$100)</td>
                  <td className="p-4 text-slate-700">Muy bajo ($50–$100)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Liquidez</td>
                  <td className="p-4 text-slate-700">Baja (meses en vender)</td>
                  <td className="p-4 text-slate-700">Inmediata (mercado bursátil)</td>
                  <td className="p-4 text-slate-700">Inmediata (mercado bursátil)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Trabajo requerido</td>
                  <td className="p-4 text-slate-700">Alto (inquilinos, reformas, gestiones)</td>
                  <td className="p-4 text-slate-700">Nulo (gestión profesional)</td>
                  <td className="p-4 text-slate-700">Nulo (aportes automáticos)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Apalancamiento accesible</td>
                  <td className="p-4 text-emerald-700 font-semibold">Hipotecas largas sin margin call</td>
                  <td className="p-4 text-slate-700">No recomendable con margen</td>
                  <td className="p-4 text-slate-700">No recomendable con margen</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Ventaja real y riesgo real del ladrillo directo frente a bolsa:
// Ventaja: credito hipotecario largo a interes fijo sin llamadas de margen si bajan precios.
// Riesgo: concentracion absoluta en 1 edificio/ciudad + iliquidez + trabajo operativo.`}
            language="javascript"
            title="tradeoff_ladrillo_bolsa.js"
          />
          <MistakeCard
            title="Llamar 'ingreso pasivo' a un piso alquilado que requiere reformas, seguros e inquilinos"
            language="bash"
            wrongCode={`# Comprar lejos de casa pensando que el piso se gestiona solo al 100 %`}
            errorText="Si contratas gestión externa pierdes 8–10 % de la renta; si lo llevas tú, consume horas reales."
            fixedCode={`# Imputar un coste de gestión (aunque lo hagas tú al principio) en tu cálculo de rentabilidad neta`}
            explanation="Valorar tus propias horas te permite ver si el inmueble rinde más por esfuerzo que un ETF pasivo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Evalúa si hoy tu prioridad es liquidez/cero gestión (ETFs/REITs) o construir flujo aprovechando capacidad hipotecaria estable."
            ]}
            solutionCode={`// Si tu fondo de emergencia aún no llega a 6 meses o puedes mudarte de país pronto, prioriza liquidez.`}
            language="javascript"
            solutionExplanation="La fase de vida personal manda sobre cualquier moda financiera."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Números y Costes"
            question="Si un piso se vende en $150,000, conlleva $15,000 en impuestos de compra y reforma, y genera $7,260 de NOI anual tras vacancia y gastos, ¿cuál es su rentabilidad neta sobre capital total?"
            options={[
              "4.40 % ($7,260 / $165,000)",
              "4.84 % ($7,260 / $150,000)",
              "7.26 % sobre valor catastral",
              "10.0 % contando revalorización esperada"
            ]}
            correctIndex={0}
            explanation="Correcto: el desembolso total real es $165,000 ($150k + $15k); $7,260 / $165,000 = 4.40 % neto real."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-05" accentColor="emerald" objective="Comparas inmuebles directos frente a activos líquidos con métricas honestas." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ubicación, Hipoteca y Diligencia</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: demanda local, condiciones hipotecarias, stress-test e inspección.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="analisis-ubicacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Building2 className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Análisis de ubicación, demanda de alquiler y precio real por metro cuadrado
          </h2>
          <p>
            <strong>Introducción:</strong> Puedes reformar un piso feo por dentro, pero nunca cambiar su calle, el ruido exterior ni la economía del barrio. Analiza demanda estable de empleo, transporte público, servicios y transacciones reales cerradas por m².
          </p>
          <CodeBlock
            code={`// Evaluacion de micro-ubicacion en 5 indicadores practicos:
const zona = {
  transportePublicoMin: 6,     // distancia a metro/bus
  empleadoresCercanos: true,   // hospital, universidad, polos trabajo
  diasEnAlquilarseSimilar: 10, // velocidad de absorcion
  conservacionPortal: "Media-Alta",
  normativaLocalAlquiler: "Estable y clara"
};
console.log("Demanda liquida en zona:", zona.diasEnAlquilarseSimilar <= 15 && zona.empleadoresCercanos);`}
            language="javascript"
            title="evaluador_ubicacion.js"
            output="Demanda liquida en zona: true"
          />
          <CodeBlock
            code={`// Trampa clasica de portales: precio de oferta (asking price) != precio de cierre real.
// Los pisos sobrevalorados llevan meses anunciados sin venderse; los buenos precios desaparecen rapido.`}
            language="javascript"
            title="asking_vs_closing_price.js"
          />
          <MistakeCard
            title="Comprar en un pueblo o zona sin demanda laboral solo porque el precio de compra parece muy barato"
            language="javascript"
            wrongCode={`// "Compre un piso por $35,000, da un 11% bruto sobre papel!" -> lleva 9 meses sin inquilino solvente`}
            errorText="Sin masa crítica de inquilinos ni mercado de reventa, la rentabilidad sobre papel vale cero."
            fixedCode={`// Priorizar barrios consolidados de demanda media constante frente a gangas aisladas sin liquidez`}
            explanation="La liquidez de alquiler (alquilar en menos de 15 días a perfil solvente) protege mucho más que un 2 % extra teórico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Haz seguimiento durante 14 días a diez pisos en alquiler de un mismo barrio para medir cuántos desaparecen en menos de dos semanas."
            ]}
            solutionCode={`// Anota precio/m², habitaciones y días publicado hasta desaparecer del portal.`}
            language="javascript"
            solutionExplanation="Ver la velocidad real de absorción revela qué tipología tiene demanda real inmediata."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-06" accentColor="emerald" objective="Validas demanda real del micro-mercado antes de analizar hipotecas." />

          {/* CAP 7 */}
          <h2 id="financiacion-hipotecas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Financiación e hipotecas: tasa fija vs variable, LTV, TAE y riesgo de deuda
          </h2>
          <p>
            <strong>Introducción:</strong> La hipoteca convierte un bien ilíquido en una operación apalancada durante veinte o treinta años. Compara varias entidades usando la <strong>TAE real</strong> (incluyendo comisiones y seguros obligados), no solo el tipo nominal publicitario.
          </p>
          <CodeBlock
            code={`// Calculo exacto de cuota mensual hipotecaria (sistema frances)
function cuotaHipoteca(capital, tasaAnualPct, anos) {
  const r = tasaAnualPct / 100 / 12;
  const n = anos * 12;
  const cuota = (capital * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
  return Number(cuota.toFixed(2));
}

console.log("Cuota $120k al 3.4% a 25a:", cuotaHipoteca(120000, 3.4, 25));`}
            language="javascript"
            title="cuota_hipoteca_francesa.js"
            output="Cuota $120k al 3.4% a 25a: 594.33"
          />
          <CodeBlock
            code={`// Compara coste real de bonificaciones:
// Banco A: 3.10% TIN + seguro de vida caro ($600/ano extra)
// Banco B: 3.35% TIN sin vinculaciones caras -> muchas veces Banco B sale mas barato en TAE neta.`}
            language="javascript"
            title="trampa_vinculaciones.js"
          />
          <MistakeCard
            title="Firmar hipoteca a tipo variable al límite de tu cuota mensual máxima solo por ahorrar 0.4 % hoy"
            language="javascript"
            wrongCode={`// Cuota variable $780 frente a alquiler neto $820 -> margen de seguridad de apenas $40`}
            errorText="Una subida de 2 puntos en el tipo de referencia dispara la cuota por encima de la renta."
            fixedCode={`// Si tu plan depende de flujo estable, priorizar tipo fijo o mixto largo con margen amplio`}
            explanation="Pagar un pequeño seguro de estabilidad en tipo fijo evita depender de decisiones futuras de bancos centrales."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Calcula cuánto sube la cuota mensual de una hipoteca de $120,000 a 25 años si el interés pasa del 3.0 % al 5.5 %."
            ]}
            solutionCode={`// Al 3.0%: $569/mes. Al 5.5%: $737/mes (+$168/mes o +$2,016/año).`}
            language="javascript"
            solutionExplanation="Calcular ese salto por adelantado muestra el riesgo exacto de la deuda variable."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-07" accentColor="emerald" objective="Comparas financiación hipotecaria por TAE real y tolerancia al cambio de tipos." />

          {/* CAP 8 */}
          <h2 id="stress-test" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Stress-test financiero: subidas de tipos de interés, vacancia e impagos
          </h2>
          <p>
            <strong>Introducción:</strong> Ninguna hoja de cálculo optimista garantiza que el mundo coopere. El <strong>stress-test</strong> simula el escenario malo (subida de tipos o caída del alquiler del 15 % + dos meses vacío + reparación) para verificar que nunca comprometes tu economía familiar.
          </p>
          <CodeBlock
            code={`// Simulador Stress-Test en escenario adverso
function stressTestInmueble({ rentaMensual, vacanciaPct, gastosFijosMes, cuotaAdversaMes }) {
  const ingresoEfectivo = rentaMensual * (1 - vacanciaPct);
  const flujoAdverso = ingresoEfectivo - gastosFijosMes - cuotaAdversaMes;
  return { ingresoEfectivo: Math.round(ingresoEfectivo), flujoAdverso: Math.round(flujoAdverso) };
}

console.log(stressTestInmueble({ rentaMensual: 850, vacanciaPct: 0.12, gastosFijosMes: 190, cuotaAdversaMes: 620 }));`}
            language="javascript"
            title="stress_test_inmueble.js"
            output="{ ingresoEfectivo: 748, flujoAdverso: -62 }"
          />
          <CodeBlock
            code={`// Colchon minimo exclusivo por propiedad antes de comprar:
// Reserva recomendada = 6 meses de (Cuota Hipoteca + Comunidad + IBI/12) + $2,000 emergencias`}
            language="javascript"
            title="reserva_liquidez_inmueble.js"
          />
          <MistakeCard
            title="Usar tu propio fondo de emergencia familiar para completar la entrada del piso de inversión"
            language="javascript"
            wrongCode={`// Quedar con $400 en cuenta bancaria justo el dia despues de firmar en notaria`}
            errorText="La primera avería de fontanería o vacancia de 30 días te obliga a financiarte con tarjetas caras."
            fixedCode={`// Separar intacto tu fondo personal (3-6 meses) + reserva independiente del piso antes de comprar`}
            explanation="Una buena inversión inmobiliaria nunca debe dejarte vulnerable en tu vida cotidiana."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Somete tu operación teórica a un 15 % de vacancia y +2 % de interés hipotecario: ¿puedes cubrir un déficit temporal con tu ingreso actual sin estrés?"
            ]}
            solutionCode={`// Si el déficit adverso supera el 10% de tu capacidad mensual de ahorro, pide mayor rebaja en precio o aporta más entrada.`}
            language="javascript"
            solutionExplanation="Ajustar el precio en fase de oferta resuelve lo que después no arregla ningún deseo."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-08" accentColor="emerald" objective="Validas cada operación bajo escenarios adversos antes de comprometer ahorros." />

          {/* CAP 9 */}
          <h2 id="due-diligence" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Inspección técnica, due diligence registral y cargas ocultas de edificio
          </h2>
          <p>
            <strong>Introducción:</strong> La pintura recién dada es el truco más barato para tapar humedades y grietas estructurales. Antes de entregar arras o señal, realiza doble verificación: física (instalaciones y estructura) y documental (registro, deudas del vendedor y actas vecinales).
          </p>
          <CodeBlock
            code={`// Checklist fisico + documental previo a firmar arras:
const dueDiligence = [
  "Nota simple / certificado registral reciente (cargas, embargos, usufructos)",
  "Ultimas 2 actas de junta de comunidad (derramas previstas en tejado/ascensor)",
  "Certificado de estar al corriente de pagos con comunidad e IBI/predial",
  "Presion de agua, cuadro electrico actualizado, bajantes y ventanas",
  "Metros utiles reales frente a escritura y cedula/licencia habitabilidad"
];
console.log("Puntos verificacion:", dueDiligence.length);`}
            language="javascript"
            title="checklist_due_diligence.js"
            output="Puntos verificacion: 5"
          />
          <CodeBlock
            code={`// Clausula protectora en arras si financias:
// "Contrato sujeto a concesion de financiacion hipotecaria en condiciones de mercado y entrega libre de cargas."`}
            language="javascript"
            title="condicion_suspensiva_arras.js"
          />
          <MistakeCard
            title="Firmar arras penitenciales sin haber pedido actas de comunidad ni nota simple registral"
            language="bash"
            wrongCode={`# Entregar $10,000 de señal rapido "porque hay tres compradores detras"`}
            errorText="Descubres tras firmar que hay una derrama de $9,000 aprobada por fachada o discrepancia de metros para tasar."
            fixedCode={`# Condicionar cualquier reserva a verificación documental y tasación suficiente`}
            explanation="La prisa comercial suele beneficiar únicamente a quien intenta ocultar un defecto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Prepara tu lista de inspección para visitas: linterna para bajos de fregadero, comprobador de enchufes y preguntas clave al agente."
            ]}
            solutionCode={`// Preguntar siempre: año de bajantes generales, fecha última ITE/inspección técnica y derramas votadas.`}
            language="javascript"
            solutionExplanation="Hacer preguntas técnicas precisas ahorra miles en reparaciones sorpresa."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-09" accentColor="emerald" objective="Ejecutas auditoría técnica y registral previa a comprometer señal económica." />

          {/* CAP 10 */}
          <h2 id="negociacion-comparables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Negociación basada en datos comparables y margen desde la compra
          </h2>
          <p>
            <strong>Introducción:</strong> En bienes raíces, el margen de seguridad se construye comprando bien, no esperando milagros al vender. Negociar con respeto pero armado con tres comparables reales y un presupuesto de reforma objetivo quita la emoción de la mesa.
          </p>
          <CodeBlock
            code={`// Formula de oferta maxima admisible por rentabilidad objetivo (Cap Rate meta = 5.0%):
const noiAnual = 7500;
const capRateObjetivo = 0.05;
const inversionMaximaPermitida = noiAnual / capRateObjetivo; // $150,000
const reformaEstimada = 12000;
const factorImpuestosCierre = 1.10; // 10% sobre precio escritura
const precioMaximoOferta = (inversionMaximaPermitida - reformaEstimada) / factorImpuestosCierre;

console.log("Precio maximo oferta escritura:", Math.round(precioMaximoOferta));`}
            language="javascript"
            title="precio_maximo_oferta.js"
            output="Precio maximo oferta escritura: 125455"
          />
          <CodeBlock
            code={`// Argumentario neutral para presentar oferta por debajo de anuncio:
// "Basado en el alquiler de la zona ($X) y el presupuesto tecnico de reforma/cuadro electrico ($Y),
//  nuestro techo economico cerrado con arras rapidas es $Z. Si encaja, avanzamos esta semana."`}
            language="javascript"
            title="guion_oferta_objetiva.js"
          />
          <MistakeCard
            title="Enamorarse de la estética de un piso y subir tu oferta máxima emocionalmente en plena puja"
            language="javascript"
            wrongCode={`// Limite calculado $125k -> "Por $15k mas no lo dejo escapar" -> tu flujo desaparece 20 anos`}
            errorText="Un pequeño exceso pagado hoy borra la rentabilidad neta durante años."
            fixedCode={`// Respetar el techo numérico calculado antes de visitar; siempre salen nuevas oportunidades`}
            explanation="La disciplina para levantarte de la mesa cuando no salen las cuentas es tu mejor herramienta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Calcula tu precio máximo de oferta para una vivienda si exige Cap Rate mínimo de 5.2 %, NOI de $8,400 y reforma de $10,000."
            ]}
            solutionCode={`// Inversión máx = $8,400 / 0.052 = $161,538. Precio escritura máx (~10% gastos) = ($161,538 - $10,000) / 1.10 = $137,762.`}
            language="javascript"
            solutionExplanation="Entrar a negociar con número cerrado evita improvisar ante presiones."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Hipoteca y Diligencia"
            question="¿Qué verifica principalmente un stress-test inmobiliario antes de comprar?"
            options={[
              "Si el flujo y reservas personales resisten vacancia alta, reparaciones y posible subida de tipos sin romper tu economía",
              "Si la pintura y los muebles combinan con las tendencias actuales",
              "Qué rentabilidad bruta aparece en el anuncio inmobiliario",
              "Cuánto subirá el barrio en los próximos seis meses"
            ]}
            correctIndex={0}
            explanation="Correcto: probar escenarios adversos garantiza que no tengas que malvender por falta de liquidez temporal."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-10" accentColor="emerald" objective="Calculas precios máximos objetivos y negocias sin apego emocional." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Explotación, Riesgos y Fiscalidad</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: estrategias de alquiler, inquilinos, reserva CapEx y contabilidad.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="modalidades-explotacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 11. Modalidades: alquiler tradicional, habitaciones, reforma y REITs cotizados
          </h2>
          <p>
            <strong>Introducción:</strong> A mayor rentabilidad bruta prometida suele corresponder mayor dedicación operativa o riesgo regulatorio. Elige la modalidad acorde al tiempo real del que dispones cada mes y la seguridad jurídica de tu ciudad.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Estrategia</th>
                  <th className="p-4 font-bold">Esfuerzo de gestión</th>
                  <th className="p-4 font-bold">Riesgo regulatorio</th>
                  <th className="p-4 font-bold">Perfil adecuado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Alquiler tradicional largo plazo</td>
                  <td className="p-4 text-slate-700">Bajo–Medio</td>
                  <td className="p-4 text-slate-700">Medio (topes / plazos)</td>
                  <td className="p-4 text-slate-700">Inversor con empleo a tiempo completo</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Alquiler por habitaciones</td>
                  <td className="p-4 text-slate-700">Alto (rotación y convivencia)</td>
                  <td className="p-4 text-slate-700">Medio–Alto</td>
                  <td className="p-4 text-slate-700">Quien vive en la ciudad y asume gestión</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Compra + Reforma + Venta (Flip)</td>
                  <td className="p-4 text-slate-700">Muy alto (obra y capital)</td>
                  <td className="p-4 text-slate-700">Alto (fiscalidad + ciclo)</td>
                  <td className="p-4 text-slate-700">Actividad profesional con experiencia en obra</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">REITs / SOCIMIs cotizados</td>
                  <td className="p-4 text-slate-700">Nulo</td>
                  <td className="p-4 text-slate-700">Bajo (diversificado)</td>
                  <td className="p-4 text-slate-700">Inversor pasivo con foco en liquidez</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Regla de compatibilidad de tiempo disponible:
// Si trabajas 45h/semana y viajas -> evita estrategias de alta rotacion (turistico/habitaciones)
// salvo que pagues gestion profesional y aun asi cuadre el margen neto.`}
            language="javascript"
            title="alinear_tiempo_modalidad.js"
          />
          <MistakeCard
            title="Modelar un piso pensando que tendrá licencia turística o uso por habitaciones indefinido sin respaldo legal"
            language="bash"
            wrongCode={`# Comprar caro confiando solo en ingresos de alquiler vacacional de temporada alta`}
            errorText="Un cambio de ordenanza municipal o prohibición de estatutos de vecinos hunde de golpe los ingresos."
            fixedCode={`# Asegurar que los números del piso aguantan también en alquiler residencial clásico de largo plazo`}
            explanation="El 'Plan B' en alquiler residencial tradicional protege tu inversión ante cambios normativos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Verifica qué permite exactamente la normativa de tu comunidad de vecinos y municipio respecto al uso de alquiler que planeas."
            ]}
            solutionCode={`// Revisar estatutos de comunidad (prohibiciones expresas) y ordenanza municipal de usos.`}
            language="javascript"
            solutionExplanation="Confirmar el marco de uso antes de comprar evita conflictos vecinales y multas."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-11" accentColor="emerald" objective="Seleccionas estrategia inmobiliaria ajustada a tu tiempo real y marco legal." />

          {/* CAP 12 */}
          <h2 id="gestion-inquilinos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Gestión de inquilinos, contratos claros y prevención de morosidad
          </h2>
          <p>
            <strong>Introducción:</strong> Tener el piso vacío un mes más buscando un inquilino solvente y cuidadoso es diez veces más barato que alquilar con prisas al primero que aparece. Contratos actualizados por un especialista, inventario fotográfico firmado y criterios objetivos de solvencia marcan toda la diferencia.
          </p>
          <CodeBlock
            code={`// Ratio prudente de esfuerzo de renta del inquilino:
function evaluarSolvencia(rentaMensual, ingresosNetosHogar) {
  const esfuerzo = rentaMensual / ingresosNetosHogar;
  return { esfuerzoPct: (esfuerzo * 100).toFixed(1) + "%", cumpleCriterio35pct: esfuerzo <= 0.35 };
}
console.log(evaluarSolvencia(800, 2600));`}
            language="javascript"
            title="filtro_solvencia_35pct.js"
            output='{ esfuerzoPct: "30.8%", cumpleCriterio35pct: true }'
          />
          <CodeBlock
            code={`// Documentos basicos del expediente del contrato:
// 1. Contrato redactado segun legislacion vigente (no plantillas viejas de internet)
// 2. Anexo de inventario con fotos fechadas el dia de entrega de llaves
// 3. Fianza depositada en el organismo oficial obligatorio de tu region
// 4. Seguro de impago evaluando previamente al candidato`}
            language="javascript"
            title="expediente_alquiler.js"
          />
          <MistakeCard
            title="Alquilar por intuición o simpatía saltándose la verificación de ingresos estables"
            language="bash"
            wrongCode={`# "Parecia muy majo y me pago 3 meses por adelantado en mano sin nominas"`}
            errorText="Un impago prolongado con proceso judicial largo consume años de beneficio acumulado."
            fixedCode={`# Aplicar el mismo estándar objetivo de solvencia (<35 % esfuerzo) y filtro documental a todos`}
            explanation="Tratar al buen inquilino con respeto, mantenimiento rápido y reglas claras fomenta estancias de 5+ años sin rotación."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Prepara una carpeta modelo digital con la lista de requisitos documentales estándar para cualquier futuro inquilino."
            ]}
            solutionCode={`// Contrato laboral/actividad estable, últimas nóminas o declaración renta, comprobación seguro impago, inventario foto.`}
            language="javascript"
            solutionExplanation="Un proceso estandarizado evita decisiones apresuradas."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-12" accentColor="emerald" objective="Estandarizas selección objetiva, inventario firmado y relación profesional." />

          {/* CAP 13 */}
          <h2 id="fondo-reserva-capex" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Fondo de reserva CapEx: caldera, cubierta, comunidad y reformas cíclicas
          </h2>
          <p>
            <strong>Introducción:</strong> Los inmuebles envejecen físicamente cada año aunque no se note día a día. Apartar mensualmente un porcentaje para futuras sustituciones mayores (CapEx) convierte averías caras en simples retiros planificados desde una subcuenta reservada.
          </p>
          <CodeBlock
            code={`// Calculo de provision mensual realista de CapEx (vida util estimada):
const componentes = [
  { elemento: "Caldera / Termo", coste: 1800, vidaAnos: 10 },
  { elemento: "Electrodomesticos", coste: 2000, vidaAnos: 8 },
  { elemento: "Pintura / puesta a punto", coste: 1200, vidaAnos: 5 },
  { elemento: "Reforma parcial bano/cocina", coste: 9000, vidaAnos: 15 }
];
const mensualCapex = componentes.reduce((s, c) => s + c.coste / (c.vidaAnos * 12), 0);
console.log("Provision CapEx recomendada/mes:", Math.round(mensualCapex));`}
            language="javascript"
            title="provision_capex_mensual.js"
            output="Provision CapEx recomendada/mes: 106"
          />
          <MistakeCard
            title="Gastarse el 100 % del excedente del alquiler como sueldo extra sin guardar reserva del inmueble"
            language="javascript"
            wrongCode={`// Año 4: se rompe la caldera ($1,800) y hay derrama de ascensor ($3,000) -> pánico financiero`}
            errorText="La rentabilidad acumulada se convierte en deuda si no reservaste depreciación real."
            fixedCode={`// Automatizar cada mes el 8-10 % de la renta bruta en cuenta exclusiva de mantenimiento/CapEx`}
            explanation="Cuando la reserva supera un techo cómodo (ej. $6,000), el excedente sí pasa a inversión o disfrute."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Calcula la vida útil restante aproximada de caldera, ventanas, instalación eléctrica y tejado en tu inmueble objetivo."
            ]}
            solutionCode={`// Suma las sustituciones previstas en los próximos 5 años e inclúyelas desde el Día 1 como sobrecoste de compra.`}
            language="javascript"
            solutionExplanation="Una caldera de 14 años no es sorpresa: es un gasto inminente negociable en el precio."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-13" accentColor="emerald" objective="Presupuestas desgaste físico CapEx dentro de tu rentabilidad real." />

          {/* CAP 14 */}
          <h2 id="fiscalidad-contabilidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Fiscalidad general, gastos deducibles y registro contable del propietario
          </h2>
          <p>
            <strong>Introducción:</strong> La rentabilidad que importa al final del año es la que queda después de impuestos. Conservar todas las facturas deducibles (intereses hipotecarios, seguros, comunidad, reparaciones, amortización permitida según país) reduce la factura fiscal legalmente.
          </p>
          <CodeBlock
            code={`// Estructura contable minima por inmueble (hoja anual ordenada):
const libroAnual = {
  ingresosRenta: 9600,
  gastosDeduciblesComunes: {
    comunidad: 720,
    impuestoMunicipal: 420,
    seguros: 380,
    reparacionesFacturadas: 450,
    interesesHipoteca: 3100
  }
};
const totalGastos = Object.values(libroAnual.gastosDeduciblesComunes).reduce((a, b) => a + b, 0);
console.log("Base neta previa a amortizacion/reducciones:", libroAnual.ingresosRenta - totalGastos);`}
            language="javascript"
            title="registro_fiscal_inmueble.js"
            output="Base neta previa a amortizacion/reducciones: 4530"
          />
          <MistakeCard
            title="Aceptar reparaciones o pagos sin factura para ahorrar un pequeño porcentaje hoy"
            language="bash"
            wrongCode={`# Pagar reforma de $5,000 en efectivo sin factura para "ahorrar IVA"`}
            errorText="Pierdes trazabilidad de gasto deducible, pierdes garantía legal frente a vicios ocultos y reduces tu base fiscal si vendes mañana."
            fixedCode={`# Exigir factura detallada con dirección del inmueble en cada reparación y mejora`}
            explanation="El archivo ordenado de facturas durante años protege tu margen ante inspecciones y ventas futuras."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Investiga qué porcentaje exacto de amortización del valor de construcción y qué gastos admite deducir la autoridad fiscal de tu país en alquiler."
            ]}
            solutionCode={`// Guarda una carpeta anual en la nube con subcarpetas: Escrituras | Hipoteca | Seguros | Comunidad | Reparaciones.`}
            language="javascript"
            solutionExplanation="Hacer la declaración anual en 30 minutos empieza por guardar el PDF correcto el día que pagas."
          />
          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Gestión y Fiscalidad"
            question="¿Qué filtro objetivo ayuda más a prevenir impagos al seleccionar inquilino?"
            options={[
              "Verificar estabilidad laboral/ingresos comprobables manteniendo un esfuerzo de renta <= 35 % junto con contrato actualizado e inventario firmado",
              "Aceptar pagos en mano sin revisar ingresos porque el candidato parece simpático",
              "Evitar redactar inventario fotográfico para ahorrar tiempo",
              "Invertir todo el excedente mensual sin dejar reserva CapEx"
            ]}
            correctIndex={0}
            explanation="Correcto: criterios objetivos de solvencia y documentación clara desde el inicio previenen la mayoría de conflictos."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-14" accentColor="emerald" objective="Mantienes contabilidad ordenada y documentación deducible por inmueble." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Decisión Disciplinada</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: checklist completo previo a ofertar y criterios de descarte.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="checklist-cuando-no-comprar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Landmark className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Checklist final previo a ofertar y criterios para saber cuándo NO comprar
          </h2>
          <p>
            <strong>Introducción:</strong> La mayoría de errores inmobiliarios ocurren porque el comprador siente prisa tras visitar veinte viviendas y termina bajando sus filtros por cansancio. Saber cuándo decir <strong>NO</strong> protege años de ahorro.
          </p>
          <CodeBlock
            code={`// Semáforo definitivo antes de pasar oferta (todos deben ser TRUE):
const filtros = {
  fondoEmergenciaPersonalIntacto: true,
  reserva6MesesDelPisoLista: true,
  capRateSuperaCosteDeuda: true,
  aguantaStressTest12pctVacancia: true,
  dueDiligenceSinDerramasOcultas: true,
  horizonteMinimo8Anos: true
};
const apta = Object.values(filtros).every(Boolean);
console.log("¿Operacion aprobada?:", apta);`}
            language="javascript"
            title="semaforo_aprobacion_compra.js"
            output="¿Operacion aprobada?: true"
          />
          <MistakeCard
            title="Comprar por presión de 'si no compro hoy subirá otro 10 %' ignorando tus filtros financieros"
            language="javascript"
            wrongCode={`// Comprar activo al 2.8% neto con hipoteca al 4.2% solo por miedo a quedarse fuera`}
            errorText="Inmovilizas decenas de miles durante una década en una operación matemáticamente negativa."
            fixedCode={`// Aplicar disciplina estricta: nunca necesitas cerrar una mala operación habiendo liquidez y fondos indexados`}
            explanation="No comprar cuando los números no salen también es una excelente decisión de inversión."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Evalua dos anuncios reales completos usando el semáforo de 6 filtros de este capítulo y redacta por qué aceptarías o descartarías cada uno."
            ]}
            solutionCode={`// Analizar 10 operaciones en hoja de cálculo antes de ofertar entrena tu ojo y elimina compras impulsivas.`}
            language="javascript"
            solutionExplanation="Analizar diez inmuebles sobre papel antes de visitar el primero multiplica tu criterio."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 y 4 — Gestión y Criterio"
            question="¿Para qué sirve apartar mensualmente un fondo de reserva CapEx aunque el piso sea nuevo o recién reformado?"
            options={[
              "Para cubrir sin sobresaltos la reposición cíclica futura de caldera, electrodomésticos, pintura y derramas comunitarias",
              "Para especular en bolsa a corto plazo",
              "Para evitar declarar el alquiler anual",
              "Para eliminar la necesidad de seguro de hogar"
            ]}
            correctIndex={0}
            explanation="Correcto: todo inmueble sufre desgaste acumulado; provisionar CapEx cada mes refleja la rentabilidad neta verdadera."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-15" accentColor="emerald" objective="Evalúas operaciones de forma integral con criterios estrictos para comprar o descartar." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Modelos Prácticos de Análisis Inmobiliario
          </h2>
          <p className="text-slate-600 mb-8">
            Calculadoras y checklists en JavaScript y JSON para evaluar cualquier vivienda, hipoteca o alternativa inmobiliaria paso a paso.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculador completo de inversión total de compra</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function totalInversion(precio, itpPct, gastosFijos, reforma) {
  return Math.round(precio * (1 + itpPct) + gastosFijos + reforma);
}
console.log("Desembolso total:", totalInversion(140000, 0.08, 2500, 9000));`}
              language="javascript"
              title="proyecto_1_total_inversion.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Evaluador de Rentabilidad Bruta, NOI y Cap Rate</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function analizarCapRate(rentaMes, invTotal, opexAnual, vacanciaPct = 0.05) {
  const brutaAnual = rentaMes * 12;
  const noi = brutaAnual * (1 - vacanciaPct) - opexAnual;
  return { noi: Math.round(noi), capRatePct: ((noi / invTotal) * 100).toFixed(2) };
}
console.log(analizarCapRate(850, 162700, 2100));`}
              language="javascript"
              title="proyecto_2_noi_cap_rate.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Simulador de sensibilidad de hipoteca (+1 %, +2 %, +3 %)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function cuota(cap, pct, anos) {
  const r = pct / 100 / 12, n = anos * 12;
  return Number(((cap * r * (1 + r) ** n) / ((1 + r) ** n - 1)).toFixed(0));
}
[3.0, 4.0, 5.0, 6.0].forEach((t) => console.log(t + "% -> cuota:", cuota(112000, t, 25)));`}
              language="javascript"
              title="proyecto_3_sensibilidad_tipos.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Ficha técnica JSON de Due Diligence pre-arras</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "notaSimpleSinCargas": true,
  "certificadoCorrienteComunidad": true,
  "ultimasActasSinDerramas": true,
  "superficieCatastroCoincide": true,
  "condicionFinanciacionEnArras": true
}`}
              language="json"
              title="proyecto_4_due_diligence.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Comparador Ladrillo Directo vs ETF Indexado (coste de oportunidad)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const efectivoInicial = 50000;
const valorETF10Anos = Math.round(efectivoInicial * Math.pow(1.065, 10)); // 6.5% anual orientativo sin garantia
console.log("Alternativa ETF sin gestion a 10a (orientativo):", valorETF10Anos);`}
              language="javascript"
              title="proyecto_5_coste_oportunidad.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Plan de reserva CapEx + colchón por inmueble</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`const reservaObjetivoMeses = 6;
const cuotaHipoteca = 560;
const gastosFijosMes = 165;
const mantenimientoImprevisto = 2000;
console.log("Reserva minima bloqueada:", reservaObjetivoMeses * (cuotaHipoteca + gastosFijosMes) + mantenimientoImprevisto);`}
              language="javascript"
              title="proyecto_6_colchon_inmueble.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Inversión Inmobiliaria (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600 shrink-0" /> Preguntas Frecuentes sobre Inversión Inmobiliaria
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes educativas y calculadoras</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.consumerfinance.gov/owning-a-home/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">CFPB Owning a Home — Guía educativa de hipotecas y cierre <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://finanzasparatodos.es/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Finanzas para Todos — Educación financiera sobre vivienda y deuda <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.nareit.com/what-reit" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Nareit — Fundamentos sobre vehículos REITs cotizados <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Compara alternativas antes de decidir:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/herramientas/calculadora-interes-compuesto" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Interés Compuesto
                </Link>
                <Link href="/herramientas/calculadora-fondo-emergencia" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Fondo Emergencia
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="inversion-inmobiliaria" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Compara Activos Reales Frente a Cartera Indexada
              </h2>
              <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Antes de inmovilizar décadas de ahorro en una sola propiedad, revisa cómo funciona la diversificación global líquida en ETFs o consolida primero tu base de ahorro.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/inversion-etfs-bolsa" className="no-underline bg-white text-emerald-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2">
                  Inversión en ETFs y Fondos <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/como-ahorrar-dinero" className="no-underline bg-emerald-700 text-white border border-emerald-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-lg flex items-center gap-2">
                  Cómo Ahorrar Dinero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
