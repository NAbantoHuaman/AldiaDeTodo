import Link from 'next/link';
import Image from 'next/image';
import {
  Landmark, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Scale, Building2, TrendingUp, AlertTriangle
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import FinanceCalculatorCard from '@/components/guias/FinanceCalculatorCard';
import FormulaCard from '@/components/guias/FormulaCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
    dateModified: '2026-12-07',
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
            «Las casas siempre suben» y «el inquilino te paga la hipoteca» son frases peligrosas cuando ignoran impuestos de compra, derramas, vacancia y subidas de tipos de interés. Una buena operación inmobiliaria se sostiene con números conservadores el mismo día que firmas.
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
            Todo inmueble destinado a inversión genera retorno a través de dos motores radicalmente distintos: el <strong>flujo de caja operativo</strong> (la renta neta que entra mes a mes tras descontar impuestos, gastos operativos, mantenimiento y cuota hipotecaria) y la <strong>plusvalía</strong> (el posible incremento del precio de mercado al vender años después). Confundir ambos motores es la raíz de la mayoría de malas compras en el sector residencial.
          </p>
          <p>
            El flujo de caja es verificable hoy con datos del barrio y sostiene el activo durante recesiones; la plusvalía, en cambio, depende de variables que no controlas —ciclos de tipos de interés, crédito bancario, evolución demográfica y normativa municipal— y no existe en tu cuenta bancaria hasta el día que vendes. Cuando compras una vivienda que pierde dinero todos los meses confiando en venderla más cara dentro de cinco años, no estás invirtiendo por flujo: estás especulando con el ciclo de precios.
          </p>
          <p>
            El principio de prudencia inmobiliaria es directo: adquiere una propiedad únicamente cuando el alquiler conservador de mercado cubre todos los gastos, la vacancia, la provisión de mantenimiento y la cuota hipotecaria dejando un colchón mensual positivo desde el primer año. Si además el barrio se revaloriza a lo largo de una década, disfrutas esa plusvalía como un extra bienvenido, jamás como la única tabla de salvación.
          </p>

          <ScenarioCompareCard
            title="Compra por flujo de caja frente a apuesta de plusvalía"
            subtitle="Dos viviendas reales evaluadas bajo el mismo ciclo económico de diez años."
            accentColor="emerald"
            scenarios={[
              {
                label: "Piso A — Inversión por flujo operativo",
                badge: "Autosostenible",
                tone: "emerald",
                metrics: [
                  { label: "Coste total llave en mano", value: "$140,000" },
                  { label: "Flujo neto anual", value: "+$5,600 / año" },
                  { label: "Dependencia de venta futura", value: "Baja (apreciación como extra)" },
                ],
                summary: "Se paga solo desde el primer año. Si el mercado cae un 15 % durante tres años, mantienes el inmueble cobrando rentas sin presión por vender.",
              },
              {
                label: "Piso B — Apuesta pura de plusvalía",
                badge: "Vulnerable al ciclo",
                tone: "rose",
                metrics: [
                  { label: "Coste total llave en mano", value: "$250,000" },
                  { label: "Déficit anual de caja", value: "−$1,800 / año" },
                  { label: "Dependencia de subida de precios", value: "Crítica (≥ +6 % anual)" },
                ],
                summary: "Exige poner dinero de tu bolsillo cada mes. Si llega una recesión o un imprevisto laboral en el año tres, vendes forzado con pérdidas dobles.",
              },
            ]}
            takeaway="El flujo de caja positivo te regala el recurso más valioso en bienes raíces: tiempo para atravesar cualquier ciclo bajista sin verte obligado a malvender."
          />

          <MythVsEvidenceCard
            title="Justificar flujo mensual negativo esperando revalorización segura"
            mythLabel="Error frecuente"
            myth="«Entre hipoteca, comunidad e impuestos pago $1,100 al mes y cobro $850 de alquiler, pero da igual poner $250 mensuales porque en cinco años el piso valdrá el doble.»"
            consequence="Si los precios se estancan siete años o necesitas liquidez antes de tiempo, terminas malvendiendo tras haber drenado tu ahorro mensual año tras año."
            evidenceLabel="Práctica fundamentada"
            evidence="Exigir que la renta conservadora del mismo edificio cubra OpEx, vacancia, provisión CapEx y cuota hipotecaria con saldo neto positivo desde el día uno."
            explanation="Los precios inmobiliarios han atravesado en numerosos países periodos de 8 a 12 años sin subir en términos reales; solo el flujo operativo protege tu patrimonio durante esos tramos."
            source="Series históricas de precios reales de vivienda (Case-Shiller / Eurostat House Price Index)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Busca un anuncio real de vivienda en venta en tu ciudad y busca tres pisos equivalentes en alquiler en la misma calle o edificio para contrastar el precio anunciado contra la renta real."
            ]}
            solutionText={`Paso de verificación rápida:
1. Suma un 10 % estimado al precio de venta anunciado (impuestos de transmisión, notaría y registro).
2. Multiplica el alquiler real mensual de pisos comparables por 11.4 meses (descontando 5 % de vacancia).
3. Resta un 20 % aproximado de gastos operativos anuales y compara el resultado con la cuota hipotecaria real antes de ilusionarte con la operación.`}
            solutionExplanation="Contrastar precio de venta con alquileres verificables del mismo barrio suele enfriar fantasías comerciales en menos de cinco minutos."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-01" accentColor="emerald" objective="Distingues rendimiento operativo verificable de especulación de plusvalía." />

          {/* CAP 2 */}
          <h2 id="rentabilidad-bruta-neta" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Rentabilidad bruta frente a rentabilidad neta real sobre inversión total
          </h2>
          <p>
            Los portales y escaparates inmobiliarios anuncian casi siempre la <strong>rentabilidad bruta</strong>: toman doce meses teóricos de alquiler sin fallos y los dividen únicamente entre el precio de escritura publicado. Esa cifra sirve como filtro rápido de descarte en cinco segundos —si ya en bruto no llega a un nivel atractivo, ni siquiera merece visita—, pero resulta completamente engañosa para decidir una compra.
          </p>
          <p>
            La cifra que manda sobre tu dinero es la <strong>rentabilidad neta real sobre inversión total</strong>. En el denominador debes sumar cada dólar que sale de tu cuenta hasta entregar llaves: precio de escritura, impuestos de compra, notaría, registro, tasación, posible comisión de agencia y reforma o amueblamiento inicial. En el numerador debes partir del alquiler real, restar al menos un 5 % de vacancia entre inquilinos y descontar todos los gastos anuales recurrentes (comunidad, impuesto municipal IBI/predial, seguros de hogar e impago y mantenimiento).
          </p>
          <p>
            Ese paso de la teoría a la realidad suele recortar entre 1.8 y 2.6 puntos porcentuales de golpe. Un apartamento anunciado en $120,000 con $700 mensuales de alquiler ($8,400 al año) presume de un llamativo 7.00 % bruto; cuando sumas $18,000 de impuestos y puesta a punto ($138,000 de inversión real) y restas $420 de vacancia más $1,950 de gastos anuales ($6,030 de NOI), su rentabilidad neta real cae exactamente al <strong>4.37 %</strong> antes de pagar impuestos sobre la renta.
          </p>

          <FormulaCard
            title="Rentabilidad Neta Real sobre Inversión Total"
            formula="Rentabilidad Neta = [ Renta Anual × (1 − Vacancia) − OpEx ] / Inversión Total"
            variables={[
              { symbol: "NOI", label: "Ingreso Operativo Neto = Renta efectiva anual menos gastos operativos (OpEx)" },
              { symbol: "Vacancia", label: "Porcentaje del año sin inquilino (mínimo prudente: 5 %, aprox. 2–3 semanas/año)" },
              { symbol: "OpEx", label: "Comunidad, IBI/predial, seguros, reparaciones menores y gestión si aplica" },
              { symbol: "Inversión Total", label: "Precio de escritura + impuestos de compra + notaría/registro + reforma inicial" },
            ]}
            example={{
              title: "Cómo un aparente 7.00 % bruto se convierte en 4.37 % neto real",
              inputs: [
                "Precio escritura: $120,000 + Impuestos y reforma: $18,000 → Total: $138,000",
                "Renta bruta: $700/mes ($8,400/año) → Bruta aparente: 7.00 %",
                "Vacancia 5 %: $420  |  OpEx anual: $1,950",
              ],
              calculation:
                "NOI anual = $8,400 − $420 − $1,950 = $6,030\nRentabilidad Neta Real = ($6,030 / $138,000) × 100 = 4.37 %",
              result: "7.00 % bruta anunciada → 4.37 % neta real antes de IRPF",
            }}
            takeaway="Nunca compares la rentabilidad bruta de un piso con el rendimiento neto de un fondo indexado o un bono soberano: estarías midiendo peras contra manzanas."
            accentColor="emerald"
          />

          <ScenarioCompareCard
            title="Ilusión de rentabilidad bruta frente a vivienda realmente rentable"
            subtitle="Por qué comprar un 12 % más barato o controlar costes fijos cambia por completo el resultado."
            accentColor="emerald"
            scenarios={[
              {
                label: "Ilusión comercial (precio anunciado sin negociar)",
                badge: "4.37 % neto",
                tone: "amber",
                metrics: [
                  { label: "Inversión total real", value: "$138,000" },
                  { label: "Bruta en escaparate", value: "7.00 %" },
                  { label: "Neta real tras gastos y vacancia", value: "4.37 %" },
                ],
                summary: "Muy cerca del rendimiento de la renta fija sin riesgo, pero con trabajo de gestión, iliquidez y riesgo de derramas.",
              },
              {
                label: "Operación negociada con gastos contenidos",
                badge: "5.85 % neto",
                tone: "emerald",
                metrics: [
                  { label: "Inversión total real", value: "$118,000" },
                  { label: "NOI anual verificado", value: "$6,900" },
                  { label: "Neta real tras gastos y vacancia", value: "5.85 %" },
                ],
                summary: "El margen de seguridad se construye comprando bien y evitando comunidades infladas, no maquillando la hoja de cálculo.",
              },
            ]}
            takeaway="Dos puntos y medio de diferencia entre bruta y neta son habituales; exígelos siempre en tu análisis antes de reservar una visita."
          />

          <MythVsEvidenceCard
            title="Dividir la renta anual solo por el precio del anuncio"
            mythLabel="Error frecuente"
            myth="«Alquilo el piso a $700 al mes ($8,400 al año) y cuesta $120,000: me da un 7 % redondo, mucho mejor que cualquier alternativa conservadora.»"
            consequence="Al omitir el 15 % adicional de impuestos y puesta a punto más el 28 % entre gastos operativos y vacancia, sobreestimas el retorno real en más de 2.6 puntos."
            evidenceLabel="Práctica fundamentada"
            evidence="Calcular siempre el NOI honesto dividido entre el desembolso total llave en mano y comprobar si esa rentabilidad neta compensa el trabajo y la iliquidez frente a activos líquidos."
            explanation="El dinero que pagaste en impuestos de transmisión, notaría y reforma salió exactamente del mismo bolsillo y no produce intereses en otro sitio."
            source="Estándares de valoración de ingresos inmobiliarios (NOI / RICS)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Calcula la rentabilidad bruta aparente y la rentabilidad neta real de un piso anunciado en $150,000 con alquiler de mercado de $850/mes, $16,000 en gastos de cierre y reforma, 5 % de vacancia y $2,190 de gastos anuales."
            ]}
            solutionText={`Resolución paso a paso:
• Rentabilidad bruta aparente = ($850 × 12) / $150,000 = $10,200 / $150,000 = 6.80 %
• Desembolso total real = $150,000 + $16,000 = $166,000
• Vacancia (5 %) = $510  |  OpEx anual = $2,190 → Total deducciones = $2,700
• NOI real = $10,200 − $2,700 = $7,500
• Rentabilidad neta real = $7,500 / $166,000 = 4.52 %`}
            solutionExplanation="Ver caer 2.28 puntos porcentuales al pasar de bruta a neta cambia por completo el precio que estás dispuesto a ofertar."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-02" accentColor="emerald" objective="Calculas rentabilidad neta real incluyendo compra total, gastos y vacancia." />

          {/* CAP 3 */}
          <h2 id="costes-ocultos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Todos los costes ocultos: impuestos de compra, notaría, vacancia y mantenimiento
          </h2>
          <p>
            A diferencia de un ETF indexado que puedes comprar y vender en segundos con comisiones casi simbólicas, el mercado inmobiliario físico está rodeado de <strong>altas fricciones de entrada, tenencia y salida</strong>. Cada euro que olvidas presupuestar antes de firmar reduce directamente tu margen o te obliga a echar mano de tus ahorros personales apenas recibes las llaves.
          </p>
          <p>
            Al entrar, los impuestos de transmisión patrimonial (o IVA en obra nueva), los honorarios de notaría, registro, gestoría, tasación bancaria, comisión de agencia cuando aplica y la puesta a punto inicial (pintura, cerraduras, electrodomésticos y mobiliario) añaden habitualmente entre un 8 % y un 15 % por encima del precio de escritura. En una compra de $150,000, el desembolso real «llave en mano» escala con facilidad por encima de los $173,000.
          </p>
          <p>
            Durante la tenencia corren gastos permanentes aunque el piso permanezca vacío sesenta días entre inquilinos: impuesto municipal anual (IBI o predial), cuota ordinaria de comunidad, seguro de continente y responsabilidad civil, seguro de protección de rentas y la provisión para desgaste y reparaciones. Finalmente, si decides vender pronto, los costes de agencia (3 %–5 %) más impuestos sobre la ganancia o plusvalía municipal castigan con dureza cualquier horizonte inferior a siete o diez años.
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

          <FormulaCard
            title="Presupuesto Completo de Entrada (Llave en Mano)"
            formula="Coste Total = Precio Escritura + Impuesto Compra + Notaría/Registro + Agencia + Tasación + Puesta a Punto"
            variables={[
              { symbol: "Impuesto Compra", label: "ITP vivienda usada o IVA/AJD obra nueva según región (habitual 6 %–11 %)" },
              { symbol: "Notaría/Registro", label: "Aranceles notariales, inscripción registral y gestoría de cierre" },
              { symbol: "Puesta a Punto", label: "Pintura, cerradura nueva, electrodomésticos y pequeñas reparaciones iniciales" },
            ]}
            example={{
              title: "Desglose real de una vivienda de $150,000 hasta estar lista para alquilar",
              inputs: [
                "Escritura: $150,000  |  Impuesto (9 %): $13,500",
                "Notaría y registro: $2,200  |  Agencia: $3,000",
                "Tasación: $450  |  Puesta a punto y mobiliario: $4,500",
              ],
              calculation:
                "Total desembolsado = $150,000 + $13,500 + $2,200 + $3,000 + $450 + $4,500 = $173,650 (+15.8 % sobre escritura)",
              result: "Coste real llave en mano: $173,650 (requiere +$23,650 sobre el precio anunciado)",
            }}
            takeaway="Nunca agotes tu liquidez en la escritura olvidando los últimos $5,000–$10,000 necesarios para dejar el inmueble alquilable y con reserva."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Ignorar los costes de entrada y salida en plazos cortos"
            mythLabel="Error frecuente"
            myth="«Voy a probar comprando este piso; si en dos años veo que me da trabajo o me mudo de ciudad, lo vendo y recupero mi dinero.»"
            consequence="Entre impuestos de compra (8 %–10 %), agencia de venta (3 %–5 %) y tributos de transmisión, entrar y salir en pocos años destruye entre un 12 % y un 16 % del valor total del activo."
            evidenceLabel="Práctica fundamentada"
            evidence="Comprar inmueble físico exclusivamente cuando tienes visibilidad razonable de un horizonte mínimo de 7 a 10+ años que amortice por completo los costes de transacción."
            explanation="El ladrillo premia la permanencia prolongada y castiga severamente la rotación temprana por sus fricciones fiscales y comerciales."
            source="Guía de costes de compraventa residencial (CFPB / registros fiscales locales)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Investiga hoy el porcentaje exacto del impuesto de transmisión de vivienda usada, aranceles aproximados de notaría/registro y comisiones habituales de agencia en tu ciudad o país."
            ]}
            solutionText={`Fórmula rápida para tu región:
Anótalo en tu hoja de análisis como tu «Factor de Cierre Local» (por ejemplo: 8 % ITP + 1.5 % notaría/registro + tasación = 9.8 %). Aplícalo automáticamente a cada anuncio que revises antes de concertar visitas.`}
            solutionExplanation="Conocer tu porcentaje exacto de impuestos locales determina cuánta liquidez real necesitas ahorrada antes de empezar a ofertar."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-03" accentColor="emerald" objective="Contabilizas cada coste de entrada, tenencia y salida antes de ofertar." />

          {/* CAP 4 */}
          <h2 id="metricas-cap-rate" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Métricas clave: Cap Rate, Cash-on-Cash Return y apalancamiento
          </h2>
          <p>
            Para analizar bienes raíces con precisión necesitas separar dos preguntas que los principiantes suelen mezclar: qué tan buena es la propiedad en sí misma y qué tan eficiente resulta tu financiación. El <strong>Cap Rate</strong> (tasa de capitalización) responde a la primera pregunta dividiendo el Ingreso Operativo Neto (NOI) entre la inversión total como si pagaras al contado, lo que permite comparar en igualdad de condiciones un estudio económico y una vivienda familiar cara.
          </p>
          <p>
            El <strong>Cash-on-Cash Return</strong> responde a la segunda pregunta midiendo el flujo de caja neto anual que queda en tu bolsillo tras pagar la cuota hipotecaria, dividido entre el efectivo real que aportaste (entrada + impuestos de compra + reforma). Complementariamente, el <strong>PER inmobiliario</strong> (inversión total dividida entre la renta bruta anual) indica cuántos años de alquiler hacen falta para igualar el precio de compra: un PER de 15 a 18 años suele reflejar mercados equilibrados, mientras que un PER de 30 años delata precios muy exigentes frente a los alquileres.
          </p>
          <p>
            Esta separación desvela de inmediato cuándo el apalancamiento juega a tu favor y cuándo te perjudica. Si el Cap Rate del inmueble (por ejemplo 5.0 %) supera el coste total TAE de tu hipoteca (3.5 %), la deuda amplifica tu rentabilidad sobre el capital propio (<strong>apalancamiento positivo</strong>). Si el Cap Rate (3.8 %) es inferior al interés hipotecario (5.2 %), la deuda destruye tu retorno cada año (<strong>apalancamiento negativo</strong>).
          </p>

          <FormulaCard
            title="Cap Rate, Cash-on-Cash Return y PER Inmobiliario"
            formula="Cap Rate = NOI / Inversión Total  |  Cash-on-Cash = Flujo Neto / Efectivo Aportado"
            variables={[
              { symbol: "Cap Rate", label: "Rentabilidad operativa pura del activo sin deuda (NOI / Inversión total)" },
              { symbol: "Cash-on-Cash", label: "Retorno líquido anual sobre tu efectivo desembolsado tras pagar la hipoteca" },
              { symbol: "PER Inmobiliario", label: "Inversión total / Renta anual bruta (años de renta para pagar el piso)" },
              { symbol: "Apalancamiento", label: "Positivo si Cap Rate > TAE hipotecaria; negativo si Cap Rate < TAE" },
            ]}
            example={{
              title: "Evaluación completa de un inmueble de $165,000 con hipoteca de $120,000",
              inputs: [
                "Inversión total: $165,000  |  Efectivo puesto: $45,000",
                "Renta bruta anual: $10,200  |  NOI anual: $7,920",
                "Cuota hipoteca anual (capital + intereses): $5,900",
              ],
              calculation:
                "Cap Rate = ($7,920 / $165,000) × 100 = 4.80 %\nFlujo neto antes de IRPF = $7,920 − $5,900 = $2,020 / año ($168/mes)\nCash-on-Cash = ($2,020 / $45,000) × 100 = 4.49 %\nPER Inmobiliario = $165,000 / $10,200 = 16.2 años",
              result: "Cap Rate: 4.80 %  |  Cash-on-Cash: 4.49 %  |  PER: 16.2 años",
            }}
            takeaway="A estas métricas de liquidez se suma a largo plazo la amortización mensual del capital hipotecado, pero jamás confundas patrimonio ilíquido amortizado con efectivo disponible hoy."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Confundir amortización de hipoteca con flujo de caja líquido"
            mythLabel="Error frecuente"
            myth="«Aunque el piso me deja −$150 mensuales de flujo, cada mes amortizo $350 de principal de hipoteca, así que en realidad estoy ganando $200 netos líquidos.»"
            consequence="La amortización aumenta tu patrimonio neto a futuro, pero no paga una caldera rota, una derrama ni el impuesto municipal el mes que llegan."
            evidenceLabel="Práctica fundamentada"
            evidence="Llevar dos líneas separadas en tu control: Flujo de Caja Líquido (supervivencia y sostenibilidad hoy) y Amortización de Deuda (construcción patrimonial a largo plazo)."
            explanation="Los propietarios entran en dificultades por falta de liquidez mensual, no porque les falte patrimonio inmovilizado en ladrillo."
            source="Principios de análisis financiero inmobiliario (CCIM Institute)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Calcula el Cap Rate y el PER inmobiliario de dos propiedades reales de distinto precio en tu ciudad para identificar cuál produce mayor NOI por cada dólar invertido."
            ]}
            solutionText={`Criterio de comparación objetiva:
• Propiedad A ($120,000 totales, NOI $6,240) → Cap Rate 5.20 %
• Propiedad B ($240,000 totales, NOI $9,120) → Cap Rate 3.80 %
Aunque la Propiedad B genere más dólares absolutos de renta, la Propiedad A es mucho más eficiente por cada unidad de capital inmovilizado.`}
            solutionExplanation="El Cap Rate coloca viviendas de distinto tamaño y precio sobre una misma regla objetiva antes de añadir financiación."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-04" accentColor="emerald" objective="Distingues Cap Rate del activo frente a Cash-on-Cash del capital propio." />

          {/* CAP 5 */}
          <h2 id="inmuebles-vs-etfs-reits" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Liquidez inmobiliaria frente a fondos indexados y REITs/SOCIMIs
          </h2>
          <p>
            Comprar una vivienda directa no es el único camino para construir patrimonio, ni siquiera el único modo de obtener exposición al sector inmobiliario. Antes de inmovilizar $45,000 o $60,000 de entrada y asumir veinte años de gestión en un único código postal, resulta imprescindible medir el <strong>coste de oportunidad</strong> frente a alternativas cotizadas líquidas como los ETFs indexados globales y los REITs o SOCIMIs.
          </p>
          <p>
            Cada vehículo tiene fortalezas y compromisos muy definidos. El inmueble físico posee una ventaja singular para un ahorrador con ingresos estables: el acceso a <strong>crédito hipotecario a largo plazo y tipo fijo sin llamadas de margen</strong> (<em>margin calls</em>), de modo que si los precios caen temporalmente el banco no te exige devolver el préstamo mientras pagues tus cuotas. A cambio, concentra gran parte de tu patrimonio en un solo edificio, tarda meses en convertirse en efectivo y consume horas reales de administración.
          </p>
          <p>
            Los fondos indexados globales y los REITs cotizados ocupan el extremo opuesto: puedes empezar desde $50, diversificas instantáneamente entre miles de empresas o propiedades comerciales y residenciales de distintos países, vendes parcialmente en un clic si necesitas liquidez y dedicas cero horas a reformas o incidencias. Comparar ambos con frialdad te permite elegir según tu momento vital o combinarlos en equilibrio.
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

          <FinanceCalculatorCard
            mode="compound"
            title="Coste de Oportunidad: Qué Hace tu Entrada Invertida de Forma Pasiva"
            subtitle="Compara el capital inicial que inmovilizarías en entrada y cierre ($50,000) frente a una cartera indexada líquida sin gestión a 10 años."
            accentColor="emerald"
            defaults={{ initial: 50000, monthly: 0, years: 10, nominalRate: 6.5, inflation: 2.5, ter: 0.2 }}
          />

          <MythVsEvidenceCard
            title="Etiquetar el alquiler directo como ingreso 100 % pasivo"
            mythLabel="Error frecuente"
            myth="«Comprar un piso para alquilar es dinero pasivo: firmas en notaría, metes un inquilino y cobras cada mes sin hacer nada.»"
            consequence="Subestimas las horas reales en visitas, búsqueda de inquilinos, averías, juntas vecinales y fiscalidad; o descubres tarde que delegar la gestión consume un 8 %–10 % de la renta."
            evidenceLabel="Práctica fundamentada"
            evidence="Imputar siempre un coste de gestión del 8 %–10 % en tu análisis (aunque al principio lo gestiones tú) para comprobar si la operación compensa tu tiempo frente a un ETF pasivo."
            explanation="Valorar tus propias horas te asegura que solo compras inmuebles cuando la rentabilidad ajustada por esfuerzo y apalancamiento supera con holgura alternativas sin trabajo."
            source="Análisis comparativo de activos reales y financieros (Nareit / Vanguard)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Evalúa honestamente tu situación en los próximos 3–5 años (ahorro acumulado, estabilidad geográfica, tiempo libre y capacidad hipotecaria) para decidir si hoy te conviene más liquidez en ETFs/REITs o preparar una compra directa."
            ]}
            solutionText={`Regla de alineación con tu fase vital:
• Si todavía estás completando tu fondo de emergencia de 6 meses o podrías mudarte de país pronto → prioriza liquidez diversificada (ETFs/REITs).
• Si ya tienes suelo blindado, estabilidad laboral ≥ 2 años, tiempo disponible y entrada + cierre ahorrados aparte → tiene sentido analizar operaciones directas con números exigentes.`}
            solutionExplanation="La etapa personal y la disponibilidad de tiempo mandan por encima de cualquier moda inversora."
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
            Puedes sustituir una cocina anticuada, cambiar ventanas y renovar toda la instalación eléctrica, pero jamás podrás cambiar la calle, el ruido nocturno, la calidad del transporte público ni la economía del barrio. En bienes raíces, la <strong>micro-ubicación</strong> define tanto la velocidad con la que encuentras un inquilino solvente como la liquidez real el día que decidas vender.
          </p>
          <p>
            Una zona saludable para inversión residencial de largo plazo reúne motores reales y diversificados de empleo cercanos (hospitales, universidades, parques empresariales, administraciones o nodos logísticos), acceso a pie al transporte público en menos de diez minutos, servicios cotidianos consolidados y una velocidad de absorción rápida —viviendas bien mantenidas que se alquilan en ≤ 15 días a precios de mercado—.
          </p>
          <p>
            Al analizar el precio por metro cuadrado, evita caer en la trampa de los portales inmobiliarios: los anuncios visibles representan el <strong>precio de oferta</strong> (<em>asking price</em>), no el precio real de cierre. Los inmuebles sobrevalorados permanecen publicados durante seis meses deformando el promedio aparente, mientras las viviendas a precio justo desaparecen en pocos días. Contrastar precios registrales oficiales, consultar a agentes locales y hacer seguimiento quincenal a los anuncios que realmente se retiran te da la referencia verdadera.
          </p>

          <ProtocolCard
            title="Auditoría de Micro-Ubicación y Demanda en 5 Pasos"
            subtitle="Valida la liquidez real de alquiler de un barrio antes de perder tiempo visitando viviendas."
            duration="14 días de observación"
            intensity="Filtro de zona"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Mapea polos de empleo y transporte público cercano",
                detail: "Verifica que existan múltiples empleadores estables a menos de 20–30 minutos y parada de metro, tren o autobús frecuente a ≤ 8 minutos caminando.",
                cue: "Evita depender de una sola fábrica o empresa local.",
              },
              {
                label: "Mide la velocidad real de absorción en alquiler",
                detail: "Guarda diez anuncios reales de alquiler en ese barrio y comprueba catorce días después cuántos se han retirado del portal.",
                cue: "Zona sana: anuncios a precio justo desaparecen en ≤ 15 días.",
              },
              {
                label: "Separa precio de oferta de precio real de cierre",
                detail: "Consulta estadísticas notariales/registrales oficiales del distrito por m² y descarta los anuncios que llevan más de 90 días sin venderse.",
                cue: "Tu referencia de compra es el cierre real, nunca el deseo del vendedor.",
              },
              {
                label: "Inspecciona el entorno físico a dos horas distintas",
                detail: "Camina la calle entre semana por la mañana y un viernes por la noche para observar conservación de portales, comercios activos, iluminación y ruido.",
                cue: "Un portal limpio y cuidado suele reflejar una comunidad solvente.",
              },
              {
                label: "Comprueba la normativa local de alquiler vigente",
                detail: "Revisa si la zona está declarada tensionada, si existen topes de renta, requisitos energéticos mínimos o restricciones de uso.",
                cue: "La seguridad jurídica local forma parte inseparable de la ubicación.",
              },
            ]}
            note="Preferir un barrio consolidado con demanda líquida constante protege mucho más tu patrimonio que perseguir gangas aisladas sin inquilinos solventes."
          />

          <MythVsEvidenceCard
            title="Comprar en zonas sin demanda solo porque el precio parece barato"
            mythLabel="Error frecuente"
            myth="«He encontrado un piso en un pueblo alejado por $35,000 que promete un 11 % bruto sobre papel; es imposible conseguir eso en la ciudad.»"
            consequence="Sin masa crítica de inquilinos solventes ni mercado activo de reventa, el piso pasa nueve meses vacío o sufre impagos recurrentes, hundiendo la rentabilidad real cerca de cero."
            evidenceLabel="Práctica fundamentada"
            evidence="Priorizar barrios urbanos o metropolitanos consolidados con demografía estable, múltiples fuentes de empleo y rotación rápida de alquiler, aunque el retorno teórico inicial sea 2 puntos menor."
            explanation="Una rentabilidad del 5.5 % cobrada puntualmente doce meses al año durante una década destruye a un 11 % teórico que nunca entra en la cuenta."
            source="Análisis de riesgo de liquidez y vacancia en mercados secundarios"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Selecciona un barrio objetivo y realiza un seguimiento de 14 días sobre diez viviendas en alquiler anotando superficie útil, habitaciones, precio mensual y cuántos días tardan en desaparecer del portal."
            ]}
            solutionText={`Qué observar en tu registro de 14 días:
• Identifica la tipología exacta más demandada (por ejemplo, 2 dormitorios con ascensor entre $800 y $950/mes).
• Calcula el alquiler real por m² únicamente de los pisos que se retiraron rápido; descarta los que siguen colgados tras dos semanas por estar fuera de mercado.`}
            solutionExplanation="Medir la absorción real elimina suposiciones y te dice con exactitud qué producto quiere alquilar ese barrio."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-06" accentColor="emerald" objective="Validas demanda real del micro-mercado antes de analizar hipotecas." />

          {/* CAP 7 */}
          <h2 id="financiacion-hipotecas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Financiación e hipotecas: tasa fija vs variable, LTV, TAE y riesgo de deuda
          </h2>
          <p>
            La hipoteca convierte un activo ilíquido en un compromiso financiero de veinte o treinta años. En la mayoría de mercados residenciales se utiliza el <strong>sistema de amortización francés</strong> (cuota constante en tipo fijo), donde al principio pagas mayor proporción de intereses y con el paso de los años crece la parte que reduce el capital adeudado. Negociar bien esas condiciones tiene un impacto de decenas de miles de dólares a lo largo de la vida del préstamo.
          </p>
          <p>
            Al comparar bancos, ignora el tipo nominal publicitario (TIN) y fija tu atención exclusivamente en la <strong>TAE o CAT real</strong>. Muchas entidades ofrecen un aparente 3.10 % TIN que exige contratar seguros de vida, hogar o tarjetas de costes inflados ($600 o más al año), resultando finalmente más caro que otro banco al 3.35 % TIN sin vinculaciones obligatorias. Compara siempre ofertas vinculantes completas de al menos tres o cuatro entidades en el mismo documento.
          </p>
          <p>
            La elección entre <strong>tipo fijo y tipo variable</strong> debe alinearse con tu tolerancia al riesgo y el margen de la operación. Cuando el plan depende de estabilidad mensual en el flujo de caja, pagar unas décimas más por un tipo fijo (o mixto con tramo fijo largo) compra certeza absoluta durante décadas: sabes exactamente cuánto pagarás en el año quince pase lo que pase con los bancos centrales.
          </p>

          <FinanceCalculatorCard
            mode="mortgage"
            title="Simulador Hipotecario e Inmobiliario: Cuota, Cap Rate, Cashflow y Cash-on-Cash"
            subtitle="Introduce precio, entrada, impuestos de cierre, tipo de interés, alquiler mensual y gastos anuales para evaluar cualquier operación en tiempo real."
            accentColor="emerald"
            defaults={{ price: 180000, downPct: 20, closingPct: 10, interestRate: 3.5, years: 25, monthlyRent: 950, annualCosts: 2400 }}
          />

          <ScenarioCompareCard
            title="Hipoteca a tipo fijo frente a tipo variable bajo estrés de +2 %"
            subtitle="Préstamo de $120,000 a 25 años respaldado por un alquiler neto operativo de $690/mes ($8,280 NOI/año)."
            accentColor="emerald"
            scenarios={[
              {
                label: "Hipoteca Tipo Fijo (3.5 % constante)",
                badge: "Predecible",
                tone: "emerald",
                metrics: [
                  { label: "Cuota mensual constante", value: "$601 / mes" },
                  { label: "Flujo mensual tras cuota", value: "+$89 / mes" },
                  { label: "Impacto si tipos suben +2 %", value: "$0 (inmune)" },
                ],
                summary: "Margen estable durante los 25 años mientras el alquiler tiende a actualizarse gradualmente con la inflación.",
              },
              {
                label: "Hipoteca Tipo Variable (3.1 % inicial → 5.1 %)",
                badge: "Riesgo de tipos",
                tone: "rose",
                metrics: [
                  { label: "Cuota inicial (3.1 %)", value: "$575 / mes" },
                  { label: "Cuota tras subida +2 % (5.1 %)", value: "$709 / mes (+$134)" },
                  { label: "Flujo mensual estresado", value: "−$19 / mes (déficit)" },
                ],
                summary: "Ahorrar $26 mensuales el primer año te expone a entrar en flujo negativo durante años si suben los tipos de referencia.",
              },
            ]}
            takeaway="Una subida de dos puntos porcentuales en un préstamo variable puede transformar en pocos meses una operación sana en una fuente constante de estrés."
          />

          <MythVsEvidenceCard
            title="Firmar hipoteca variable al límite por ahorrar 0.4 % hoy"
            mythLabel="Error frecuente"
            myth="«El tipo variable está 0.4 % más barato que el fijo y me deja $40 de margen al mes; si algún día suben los tipos ya veré cómo lo cubro.»"
            consequence="Un repunte de 2 puntos porcentuales en el índice de referencia eleva la cuota entre $130 y $200 mensuales y borra de golpe tu margen positivo."
            evidenceLabel="Práctica fundamentada"
            evidence="Priorizar financiación a tipo fijo (o mixto con tramo fijo largo y plan de amortización) manteniendo un LTV moderado (≤ 70 %–80 %) y comparando siempre TAE sin vinculaciones caras."
            explanation="El tipo fijo transfiere el riesgo de inflación y tipos de interés al banco, permitiéndote planificar a veinte años con costes fijos conocidos."
            source="Estudios de sensibilidad hipotecaria y protección al consumidor (CFPB / Banco de España)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Usa el simulador superior con una hipoteca de $120,000 a 25 años y comprueba cuánto sube exactamente la cuota mensual si el interés pasa del 3.0 % al 5.5 %."
            ]}
            solutionText={`Resultado numérico verificado:
• Al 3.0 % durante 25 años → cuota mensual de $569/mes.
• Al 5.5 % durante 25 años → cuota mensual de $737/mes.
• Diferencia real: +$168 cada mes (+$2,016 al año), suficiente para voltear el flujo de caja de la mayoría de pisos residenciales.`}
            solutionExplanation="Ver la cifra exacta del salto de cuota antes de firmar te inmuniza frente a argumentos comerciales cortoplacistas."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-07" accentColor="emerald" objective="Comparas financiación hipotecaria por TAE real y tolerancia al cambio de tipos." />

          {/* CAP 8 */}
          <h2 id="stress-test" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Stress-test financiero: subidas de tipos de interés, vacancia e impagos
          </h2>
          <p>
            Cualquier operación parece atractiva en una hoja de cálculo donde el inquilino paga el día uno durante treinta años seguidos, nunca se avería la caldera y los tipos nunca suben. La realidad es menos complaciente: los inquilinos rotan, las reformas de comunidad llegan sin avisar y los ciclos económicos se enfrían. Por eso todo inversor prudente somete cada candidatura a un <strong>stress-test financiero</strong> antes de presentar una oferta.
          </p>
          <p>
            Un stress-test riguroso combina tres tensiones simultáneas: una vacancia elevada del 12 % al 15 % anual (casi dos meses sin cobrar renta), un aumento de gastos o una caída temporal del alquiler de mercado y, si la deuda no es fija, una subida de tipos de +2 %. Si bajo ese escenario adverso aparece un pequeño déficit temporal, debes comprobar dos cosas: que tu <strong>ratio de esfuerzo hipotecario total</strong> sigue por debajo del 30 %–35 % de tus ingresos familiares netos y que cuentas con una reserva exclusiva del inmueble capaz de absorberlo sin despeinarte.
          </p>
          <p>
            Regla innegociable de supervivencia: jamás utilices tu fondo de emergencia familiar para completar la entrada del piso de inversión. Además de tu colchón personal intacto (6 meses de gastos del hogar), cada vivienda en cartera debe arrancar con su propia subcuenta blindada equivalente a <strong>seis meses de cuota más gastos fijos</strong> junto a $2,000 iniciales para averías imprevistas.
          </p>

          <FormulaCard
            title="Ratio de Esfuerzo Hipotecario y Colchón Exclusivo del Inmueble"
            formula="Esfuerzo = Cuotas Totales / Ingreso Neto Hogar (≤ 35 %)  |  Colchón Piso = 6 × (Cuota + OpEx) + $2,000"
            variables={[
              { symbol: "Cuotas Totales", label: "Suma de todas tus cuotas hipotecarias y préstamos personales mensuales" },
              { symbol: "Ingreso Neto", label: "Ingresos mensuales estables del hogar sin contar el alquiler hipotético" },
              { symbol: "Colchón Piso", label: "Liquidez exclusiva e independiente del fondo de emergencia familiar" },
            ]}
            example={{
              title: "Prueba de estrés con 12 % vacancia y cálculo de reserva dedicada",
              inputs: [
                "Renta normal: $850/mes  |  Vacancia adversa: 12 % → Ingreso efectivo: $748/mes",
                "Gastos fijos mensuales (OpEx): $190  |  Cuota adversa: $620",
              ],
              calculation:
                "Flujo en escenario adverso = $748 − $190 − $620 = −$62 / mes\nColchón exclusivo requerido = 6 × ($620 + $190) + $2,000 = $4,860 + $2,000 = $6,860",
              result: "Con $6,860 reservados para el piso, un año difícil (−$62/mes) se absorbe sin tocar tu vida cotidiana",
            }}
            takeaway="Si el déficit bajo estrés supera el 10 % de tu ahorro mensual o no llegas a reunir el colchón del piso aparte de tu fondo personal, todavía no es momento de comprar."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Vaciar el fondo de emergencia familiar para llegar a la entrada"
            mythLabel="Error frecuente"
            myth="«Me faltan $6,000 para pagar impuestos y notaría: saco casi todo de mi fondo de emergencia personal y en seis meses lo recupero con el alquiler.»"
            consequence="Quedas con $400 en cuenta justo al salir de la notaría; la primera avería de fontanería o treinta días sin inquilino te empujan a tarjetas de crédito caras."
            evidenceLabel="Práctica fundamentada"
            evidence="Mantener intactos los 3–6 meses de fondo de emergencia familiar más una reserva independiente de 6 cuotas por propiedad antes de firmar las arras."
            explanation="Una inversión patrimonial debe ampliar tu seguridad financiera futura, nunca dejar vulnerable tu estabilidad presente."
            source="Criterios de solvencia prudencial para propietarios particulares"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Toma tu operación candidata y aplica simultáneamente 15 % de vacancia y +2 % de interés (si es variable): comprueba cuánto déficit mensual produce y calcula el colchón exacto que necesitarías antes de comprar."
            ]}
            solutionText={`Criterio de decisión tras el stress-test:
• Si el flujo adverso se mantiene cercano a cero o ligeramente negativo pero fácilmente cubierto por el colchón del piso → operación resistente.
• Si el déficit adverso te genera angustia o consume más del 10 % de tu capacidad mensual de ahorro → reduce el precio ofertado, aporta mayor entrada o descarta el inmueble.`}
            solutionExplanation="Corregir el riesgo bajando el precio antes de ofertar resuelve de raíz lo que después no arregla ningún deseo."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-08" accentColor="emerald" objective="Validas cada operación bajo escenarios adversos antes de comprometer ahorros." />

          {/* CAP 9 */}
          <h2 id="due-diligence" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Inspección técnica, due diligence registral y cargas ocultas de edificio
          </h2>
          <p>
            Una mano de pintura blanca recién aplicada cuesta menos de mil dólares y es el recurso más frecuente para disimular humedades activas, grietas estructurales o instalaciones eléctricas obsoletas de hace cuarenta años. En inversión inmobiliaria, lo que no inspeccionas antes de entregar arras o señal pasa a ser legalmente tu problema y tu factura al día siguiente de la escritura.
          </p>
          <p>
            Una <strong>due diligence</strong> seria opera siempre en dos planos complementarios: el físico y el registral-comunitario. En el plano físico revisas elementos caros de sustituir —bajantes generales, presión de agua en grifos y duchas, cuadro eléctrico con toma de tierra, estado de ventanas y carpintería, olores de humedad bajo fregaderos y conservación de fachada, cubierta y ascensor—. Si el edificio supera los 35–40 años, pagar unos cientos de dólares a un arquitecto técnico o aparejador para una inspección previa suele ahorrar miles en sorpresas.
          </p>
          <p>
            En el plano documental solicitas nota simple o certificado registral actualizado (para descartar hipotecas sin cancelar, embargos o usufructos), compruebas coincidencia entre metros útiles, catastro y escritura, revisas el certificado de estar al corriente en pagos con la comunidad e impuestos municipales y lees las <strong>dos últimas actas de junta de propietarios</strong> para detectar derramas aprobadas o pendientes en fachada, tejado o ascensor. Si financias, añade siempre una cláusula suspensiva de concesión hipotecaria y entrega libre de cargas en el contrato de arras.
          </p>

          <ProtocolCard
            title="Protocolo de Due Diligence Física y Registral en Visita de Piso"
            subtitle="Lista interactiva de verificación en seis pasos antes de entregar un solo dólar de señal o arras."
            duration="45 min visita + revisión documental"
            intensity="Obligatorio pre-arras"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Solicita nota simple / certificado registral reciente",
                detail: "Verifica titularidad real del vendedor y confirma ausencia de embargos, cargas urbanísticas, usufructos o litigios inscritos.",
                cue: "Pídela antes de reservar; cuesta pocos euros y evita desastres legales.",
              },
              {
                label: "Lee las dos últimas actas de la comunidad de vecinos",
                detail: "Busca derramas aprobadas o presupuestadas (tejado, fachada, bajantes, ascensor, inspección técnica ITE) y nivel de morosidad entre vecinos.",
                cue: "Una derrama de $8,000 aprobada borra tres años completos de flujo.",
              },
              {
                label: "Contrasta metros útiles, catastro y cédula de habitabilidad",
                detail: "Comprueba que la superficie real coincide con registro y catastro para evitar recortes inesperados en la tasación hipotecaria.",
                cue: "Discrepancias de metros sin legalizar bloquean hipotecas.",
              },
              {
                label: "Revisa agua, cuadro eléctrico, bajantes y humedad oculta",
                detail: "Abre todos los grifos a la vez, mira dentro de muebles bajo fregadero con linterna, comprueba diferenciales del cuadro y observa techos de baños y esquinas.",
                cue: "Olor fuerte a pintura fresca o ambientador intenso exige doble revisión.",
              },
              {
                label: "Exige certificados al corriente de comunidad e IBI/predial",
                detail: "Verifica que no existen recibos atrasados que puedan recaer sobre el nuevo propietario al inscribir la compraventa.",
                cue: "Solicita también recibos reales de suministros y certificado energético.",
              },
              {
                label: "Protege las arras con condición de financiación y cargas",
                detail: "Incluye por escrito que la operación queda sujeta a concesión de hipoteca en condiciones normales y entrega totalmente libre de cargas y ocupantes.",
                cue: "Jamás entregues arras penitenciales sin haber leído los documentos.",
              },
            ]}
            note="La prisa comercial suele beneficiar únicamente a quien quiere cerrar la operación antes de que detectes un defecto costoso."
          />

          <MythVsEvidenceCard
            title="Entregar arras penitenciales bajo presión comercial sin revisar actas"
            mythLabel="Error frecuente"
            myth="«El agente me dice que hay tres compradores detrás listos para firmar hoy; entrego $10,000 de señal ahora y ya pediré las actas de la comunidad la semana que viene.»"
            consequence="Descubres después de firmar que existe una derrama de $9,000 por rehabilitación de fachada o un problema de tasación y pierdes tu señal si desistes."
            evidenceLabel="Práctica fundamentada"
            evidence="Condicionar cualquier reserva a revisión completa de nota simple, actas vecinales e informe de tasación suficiente, aceptando perder el piso si el vendedor se niega a mostrar papeles."
            explanation="Un vendedor transparente con un activo sano facilita la documentación en 24–48 horas; ocultar actas casi siempre delata un coste inminente."
            source="Buenas prácticas de compraventa y protección contractual inmobiliaria"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Prepara tu kit físico de visita (linterna pequeña, metro láser o cinta, comprobador simple de enchufes y cámara del móvil) junto con cinco preguntas técnicas obligatorias para el vendedor o agente."
            ]}
            solutionText={`Cinco preguntas técnicas de alto valor en cada visita:
1. ¿De qué año son las bajantes generales, el cuadro eléctrico y la caldera?
2. ¿Cuándo pasó el edificio la última inspección técnica (ITE/IEE) y cuál fue el resultado?
3. ¿Existe alguna derrama aprobada, en estudio o problema de morosidad en la comunidad?
4. ¿Cuánto pagan exactamente al año de IBI/predial y cuánto al mes de comunidad ordinaria?
5. ¿Cuál es el motivo real de la venta y qué plazo necesitan para entregar llaves?`}
            solutionExplanation="Hacer preguntas técnicas directas revela información valiosa y transmite desde el primer minuto que eres un comprador informado."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-09" accentColor="emerald" objective="Ejecutas auditoría técnica y registral previa a comprometer señal económica." />

          {/* CAP 10 */}
          <h2 id="negociacion-comparables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Negociación basada en datos comparables y margen desde la compra
          </h2>
          <p>
            En el sector inmobiliario existe una máxima probada durante generaciones: <strong>el dinero se gana al comprar, no al vender</strong>. Cuando pagas un 10 % o un 15 % por encima del valor respaldado por los alquileres del barrio, condenas la rentabilidad neta de toda la década siguiente sin que ninguna reforma estética pueda compensarlo.
          </p>
          <p>
            Negociar bien no consiste en regatear de forma agresiva ni en ofender al propietario con ofertas arbitrarias, sino en trabajar hacia atrás desde tu rentabilidad mínima aceptable. Primero calculas el NOI realista del piso y lo divides entre tu Cap Rate objetivo para obtener tu inversión máxima permitida; luego restas el presupuesto objetivo de reforma y divides entre el factor de impuestos y gastos de cierre. El número resultante es tu <strong>precio máximo inamovible de escritura</strong>.
          </p>
          <p>
            Presentar una oferta por escrito respaldada en tres comparables reales del mismo barrio, un presupuesto claro de las mejoras necesarias (cuadro eléctrico, ventanas, pintura) y la certeza de financiación preaprobada cambia por completo la conversación. Ofreces seguridad y cierre rápido a cambio de un precio racional, y si el vendedor no acepta, agradeces el tiempo y pasas con calma a la siguiente oportunidad.
          </p>

          <FormulaCard
            title="Precio Máximo Admisible de Oferta según Cap Rate Objetivo"
            formula="Precio Máx. Escritura = [ (NOI Anual / Cap Rate Meta) − Reforma ] / (1 + % Gastos Cierre)"
            variables={[
              { symbol: "NOI Anual", label: "Ingreso operativo neto conservador tras vacancia y OpEx" },
              { symbol: "Cap Rate Meta", label: "Rentabilidad neta mínima que exiges al activo (ej. 0.05 para 5.0 %)" },
              { symbol: "Reforma", label: "Presupuesto realista de obra y puesta a punto incluyendo 15 % imprevistos" },
              { symbol: "% Gastos Cierre", label: "Impuestos de compra + notaría/registro + agencia (ej. 0.10 para 10 %)" },
            ]}
            example={{
              title: "Cálculo inverso para exigir un 5.0 % de Cap Rate real",
              inputs: [
                "NOI anual estimado: $7,500  |  Cap Rate objetivo: 5.0 %",
                "Reforma estimada: $12,000  |  Gastos de cierre: 10 % (factor 1.10)",
              ],
              calculation:
                "Inversión total máxima permitida = $7,500 / 0.05 = $150,000\nImporte disponible tras reforma = $150,000 − $12,000 = $138,000\nPrecio máximo de oferta en escritura = $138,000 / 1.10 = $125,455",
              result: "Techo máximo de oferta en escritura: $125,455 (no subir de aquí)",
            }}
            takeaway="Calcula tu techo numérico antes de entrar por la puerta de la vivienda; así la estética o la presión de otros compradores jamás secuestrarán tus cuentas."
            accentColor="emerald"
          />

          <EditorialTemplateCard
            title="Ficha de Evaluación de Inmueble y Guion de Oferta Objetiva"
            category="Negociación basada en datos"
            accentColor="emerald"
            template={`FICHA DE EVALUACIÓN Y OFERTA — [DIRECCIÓN / BARRIO]
1. Datos base: [m² útiles] | [Habitaciones] | [Planta / Ascensor] | [Año edificio]
2. Precio anunciado: $[145,000]  |  Comparables cerrados zona: $[1,950/m²]
3. Alquiler conservador verificado: $[800/mes] ($9,600/año)
4. Vacancia (5 %) + OpEx anual estimado: $[2,100] → NOI = $[7,500]
5. Cap Rate mínimo exigido: [5.0 %] → Inversión total máx.: $[150,000]
6. Reforma + puesta a punto (con +15 % colchón): $[12,000]
7. Gastos de cierre locales ([10 %]) → PRECIO MÁXIMO OFERTA: $[125,455]

GUION NEUTRAL PARA PRESENTAR OFERTA POR ESCRITO:
«Agradecemos la visita y el tiempo dedicado. Tras analizar los alquileres vigentes en la calle ($[800]/mes) y presupuestar la actualización necesaria de [instalación eléctrica / ventanas / pintura] ($[12,000]), nuestro techo económico cerrado es de $[125,000]. Contamos con financiación preaprobada y disponibilidad para firmar arras esta misma semana una vez revisada nota simple y actas de comunidad. Si encaja al propietario, avanzamos de inmediato.»`}
            usageTip="Envía siempre tu oferta por escrito con validez de 48–72 horas y un tono respetuoso; la solvencia demostrada y la rapidez de cierre valen dinero para muchos vendedores."
          />

          <MythVsEvidenceCard
            title="Subir tu techo de oferta en caliente por apego emocional"
            mythLabel="Error frecuente"
            myth="«Mi límite calculado era $125,000, pero el piso tiene mucha luz y hay otro interesado: ofrezco $140,000 para no dejarlo escapar.»"
            consequence="Pagar $15,000 de más hoy destruye tu margen de seguridad y te deja atrapado durante veinte años en una rentabilidad mediocre."
            evidenceLabel="Práctica fundamentada"
            evidence="Respetar a rajatabla el precio máximo calculado antes de la visita y aceptar con tranquilidad que nueve de cada diez ofertas sean rechazadas: siempre aparecen nuevas oportunidades."
            explanation="En bienes raíces, tu herramienta de negociación más poderosa es la serenidad real para levantarte de la mesa cuando los números dejan de cuadrar."
            source="Principios de margen de seguridad aplicados a activos reales"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Calcula el precio máximo de oferta en escritura para una vivienda cuyo NOI anual verificado es $8,400, con reforma estimada de $10,000 y gastos de cierre del 10 %, si exiges un Cap Rate mínimo del 5.2 %."
            ]}
            solutionText={`Cálculo inverso resuelto:
1. Inversión total máxima permitida = $8,400 / 0.052 = $161,538
2. Menos presupuesto de reforma ($10,000) = $151,538
3. Dividido entre factor de gastos de cierre (1.10) = $137,762
Precio máximo de oferta en escritura: $137,762 (si piden $160,000, ofertas con datos o descartas).`}
            solutionExplanation="Dominar este cálculo inverso te permite evaluar y fijar ofertas racionales en menos de dos minutos."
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
            No existe una única estrategia inmobiliaria válida para todos los perfiles. Como norma general, cada punto adicional de rentabilidad bruta prometida viene acompañado de más horas de gestión operativa, mayor rotación de inquilinos o mayor exposición a cambios regulatorios locales. El error habitual consiste en elegir la modalidad que luce más alta en un video promocional sin comprobar si encaja con tu jornada laboral y tu tranquilidad.
          </p>
          <p>
            El <strong>alquiler residencial tradicional de largo plazo</strong> ofrece el mejor equilibrio para quien mantiene un empleo a tiempo completo: baja rotación, desgaste contenido y gestión predecible. El <strong>alquiler por habitaciones</strong> eleva los ingresos por metro cuadrado en zonas universitarias o céntricas, pero multiplica altas y bajas, incidencias de convivencia, suministros incluidos y consumo de mobiliario. Las operaciones de <strong>compra, reforma y venta</strong> (<em>flipping</em>) constituyen en la práctica un negocio activo de construcción con fuerte carga fiscal y riesgo de ciclo, no una inversión pasiva.
          </p>
          <p>
            Por encima de todo, aplica la regla del <strong>Plan B residencial</strong>: si compras un inmueble pensando en explotación turística o por habitaciones, asegúrate de que los números también aguantan dignamente en alquiler residencial tradicional. Las ordenanzas municipales y los estatutos comunitarios pueden restringir usos intensivos de un año para otro, y contar con un Plan B sólido blinda tu inversión frente a cambios normativos.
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

          <MythVsEvidenceCard
            title="Modelar una compra dependiendo exclusivamente de licencia turística"
            mythLabel="Error frecuente"
            myth="«El piso es caro para alquiler normal, pero en alquiler vacacional de temporada alta se paga solo y deja el doble de margen.»"
            consequence="Una moratoria municipal, un cambio en los estatutos de la comunidad de vecinos o una caída turística hunden los ingresos y te dejan con una hipoteca insostenible."
            evidenceLabel="Práctica fundamentada"
            evidence="Verificar previamente estatutos comunitarios y normativa municipal, y exigir que la propiedad se sostenga en alquiler residencial clásico como Plan B seguro."
            explanation="El Plan B residencial elimina el riesgo existencial de depender de licencias revocables o temporadas pico."
            source="Regulación municipal de vivienda de uso turístico y propiedad horizontal"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Comprueba qué modalidad encaja con tus horas disponibles reales cada mes y revisa la normativa municipal vigente en tu ciudad sobre alquiler residencial, habitaciones y uso turístico."
            ]}
            solutionText={`Criterio de compatibilidad horaria:
• Si trabajas 40–50 h/semana o viajas con frecuencia → apuesta por alquiler residencial de largo plazo (o REITs cotizados si buscas cero gestión).
• Si decides explorar habitaciones, incluye en tu cálculo el 10 %–15 % de gestión delegada desde el principio para ver si sigue mereciendo la pena.`}
            solutionExplanation="Alinear la modalidad con tu agenda real evita el desgaste personal que lleva a malvender buenos activos."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-11" accentColor="emerald" objective="Seleccionas estrategia inmobiliaria ajustada a tu tiempo real y marco legal." />

          {/* CAP 12 */}
          <h2 id="gestion-inquilinos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Gestión de inquilinos, contratos claros y prevención de morosidad
          </h2>
          <p>
            Dejar una vivienda vacía tres semanas adicionales esperando al inquilino adecuado cuesta unos cientos de dólares; entregar las llaves con prisas a un candidato insolvente puede costarte miles en impagos, desperfectos y trámites judiciales prolongados. La selección profesional, objetiva y documentada es el seguro más rentable de todo tu proyecto inmobiliario.
          </p>
          <p>
            El estándar prudente de solvencia consiste en verificar que la renta mensual no supere el <strong>35 % de los ingresos netos estables y demostrables</strong> del hogar arrendatario (nóminas recientes, contrato laboral estable o declaraciones fiscales si es autónomo), idealmente respaldado por el filtro independiente de un seguro de protección de rentas. Aplicar exactamente los mismos criterios objetivos a todos los candidatos evita decisiones impulsivas basadas en simpatía o urgencia.
          </p>
          <p>
            Una vez seleccionado el buen inquilino, la relación profesional hace el resto: utiliza un contrato actualizado a la legislación vigente (nunca plantillas anticuadas bajadas al azar), firma un anexo de inventario con fotografías fechadas el día de entrega de llaves, deposita la fianza en el organismo oficial obligatorio y atiende con rapidez cualquier avería real. Tratar bien a un inquilino cumplidor fomenta estancias tranquilas de cinco o más años sin vacancia ni costes de rotación.
          </p>

          <FormulaCard
            title="Ratio de Solvencia del Inquilino (Regla del 35 %)"
            formula="Esfuerzo de Renta = (Alquiler Mensual / Ingresos Netos Demostrables del Hogar) × 100 ≤ 35 %"
            variables={[
              { symbol: "Alquiler Mensual", label: "Renta mensual pactada en contrato" },
              { symbol: "Ingresos Netos", label: "Suma de ingresos líquidos recurrentes y documentados de los titulares" },
              { symbol: "Límite ≤ 35 %", label: "Margen sano que permite afrontar imprevistos sin retrasarse en la renta" },
            ]}
            example={{
              title: "Evaluación objetiva para un alquiler de $800/mes",
              inputs: [
                "Renta mensual solicitada: $800",
                "Ingresos netos demostrables del hogar candidato: $2,600/mes",
              ],
              calculation:
                "Ratio de esfuerzo = ($800 / $2,600) × 100 = 30.8 % (≤ 35 % → cumple holgadamente)",
              result: "Esfuerzo 30.8 % → Candidato financieramente viable",
            }}
            takeaway="Cuando el alquiler consume más del 40 %–45 % de los ingresos netos, cualquier gasto inesperado del hogar amenaza de inmediato el pago mensual."
            accentColor="emerald"
          />

          <ProtocolCard
            title="Protocolo de Selección Objetiva y Entrega de Llaves"
            subtitle="Cinco pasos estandarizados para prevenir morosidad y malentendidos desde el primer día."
            duration="Proceso completo por rotación"
            intensity="Estándar profesional"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Define requisitos objetivos antes de publicar el anuncio",
                detail: "Establece por escrito esfuerzo ≤ 35 %, documentación de ingresos y número máximo de ocupantes para filtrar con transparencia desde el primer contacto.",
                cue: "Aplica el mismo criterio objetivo a todos los solicitantes.",
              },
              {
                label: "Verifica documentación y pasa estudio de seguro de impago",
                detail: "Solicita identificación, contrato laboral o actividad estable, últimas nóminas o declaración fiscal y somete el expediente a la aseguradora.",
                cue: "El filtro independiente de la aseguradora aporta una segunda capa objetiva.",
              },
              {
                label: "Redacta contrato actualizado a la normativa vigente",
                detail: "Emplea un contrato revisado por especialista legal local que precise duración, actualización de renta, reparto de suministros y conservación.",
                cue: "Las plantillas viejas suelen contener cláusulas nulas o desactualizadas.",
              },
              {
                label: "Firma inventario fotográfico fechado y lecturas de contadores",
                detail: "Documenta el estado de paredes, suelos, electrodomésticos y mobiliario más las lecturas de agua, luz y gas en el acta de entrega.",
                cue: "Evita el 90 % de discusiones al devolver la fianza años después.",
              },
              {
                label: "Deposita la fianza en el organismo oficial correspondiente",
                detail: "Cumple puntualmente con el depósito legal de fianza en tu región y guarda el resguardo junto al contrato en tu carpeta digital.",
                cue: "Incumplir el depósito conlleva sanciones y puede bloquear deducciones fiscales.",
              },
            ]}
            note="Un mantenimiento ágil y un trato respetuoso retienen a los mejores inquilinos durante años, minimizando la vacancia."
          />

          <MythVsEvidenceCard
            title="Alquilar por intuición o pagos en mano sin comprobar solvencia"
            mythLabel="Error frecuente"
            myth="«No traía nóminas claras pero parecía muy amable y me ofreció pagar tres meses en efectivo por adelantado, así que le entregué las llaves ese mismo día.»"
            consequence="Ofrecer varios meses en efectivo sin ingresos verificables suele ser una señal clásica de alerta; tras agotarse ese adelanto puede iniciarse un impago prolongado."
            evidenceLabel="Práctica fundamentada"
            evidence="Mantener siempre el filtro documental de ingresos estables (esfuerzo ≤ 35 %), verificación externa y contrato formal registrado sin excepciones por simpatía."
            explanation="La prevención documental en la semana previa a firmar cuesta muy poco y protege años enteros de rentabilidad acumulada."
            source="Recomendaciones de prevención de morosidad en arrendamientos urbanos"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Crea una carpeta modelo en la nube con las subcarpetas y lista exacta de documentos que pedirás a cualquier futuro candidato antes de firmar contrato."
            ]}
            solutionText={`Estructura recomendada del expediente del inquilino:
• 01_Identificacion_y_Solvencia (documento identidad, contrato laboral/alta fiscal, 3 últimas nóminas o renta anual)
• 02_Seguro_Impago_y_Polizas
• 03_Contrato_Firmado_y_Fianza_Oficial
• 04_Inventario_Fotografico_y_Contadores_Entrada`}
            solutionExplanation="Un proceso estandarizado te mantiene calmado, profesional y consistente en cada rotación."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-12" accentColor="emerald" objective="Estandarizas selección objetiva, inventario firmado y relación profesional." />

          {/* CAP 13 */}
          <h2 id="fondo-reserva-capex" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Fondo de reserva CapEx: caldera, cubierta, comunidad y reformas cíclicas
          </h2>
          <p>
            Todo inmueble envejece físicamente cada día aunque durante los tres primeros años no presente ni una sola avería. Las calderas duran alrededor de diez años, los electrodomésticos entre siete y diez, la pintura necesita refresco cada cinco años y un baño o cocina exigen renovación parcial cada quince años. Cuando no contemplas esa depreciación silenciosa en tus cuentas, el gasto futuro parece «mala suerte» en lugar de un coste matemático completamente previsible.
          </p>
          <p>
            La solución profesional es el <strong>fondo de reserva CapEx</strong> (gastos de capital): automatizar cada mes el traspaso de un 8 % a 10 % de la renta bruta hacia una subcuenta exclusiva de mantenimiento mayor del inmueble. Ese hábito convierte una factura inesperada de $1,800 por caldera nueva o una derrama comunitaria en un simple retiro programado que jamás altera tu presupuesto familiar.
          </p>
          <p>
            Además, calcular la vida útil restante de los componentes clave te da una ventaja enorme en la compra. Si visitas un apartamento cuya caldera tiene catorce años y cuyas ventanas tienen filtraciones, no es una sorpresa futura: es un gasto inminente de varios miles de dólares que debes descontar explícitamente en tu oferta desde el primer día.
          </p>

          <FormulaCard
            title="Provisión Mensual Realista de CapEx por Vida Útil"
            formula="CapEx Mensual = Suma de [ Coste de Reposición / (Vida Útil en Años × 12) ]"
            variables={[
              { symbol: "Coste de Reposición", label: "Presupuesto estimado actual para sustituir cada elemento al fin de su vida" },
              { symbol: "Vida Útil", label: "Duración media esperable del componente en alquiler residencial" },
            ]}
            example={{
              title: "Cálculo mensual realista para una vivienda residencial estándar",
              inputs: [
                "Caldera / termo: $1,800 ÷ 10 años ($15/mes)",
                "Electrodomésticos: $2,000 ÷ 8 años ($21/mes)",
                "Pintura y puesta a punto: $1,200 ÷ 5 años ($20/mes)",
                "Renovación parcial baño/cocina: $9,000 ÷ 15 años ($50/mes)",
              ],
              calculation:
                "Provisión mensual total = $15 + $21 + $20 + $50 = $106 / mes ($1,272 / año)",
              result: "Apartar ~$106/mes (aprox. 8 %–10 % de la renta) en subcuenta exclusiva CapEx",
            }}
            takeaway="Cuando tu subcuenta CapEx alcance un techo holgado (por ejemplo $6,000 por vivienda), el excedente adicional sí puede pasar libremente a ahorro o nueva inversión."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Gastar el 100 % del excedente mensual sin provisionar desgaste físico"
            mythLabel="Error frecuente"
            myth="«Este año no se ha roto nada, así que todo lo que sobra tras pagar la hipoteca es beneficio neto disponible para gastar cada mes.»"
            consequence="En el año cuatro coinciden la rotura de la caldera ($1,800) y una derrama de ascensor ($3,000), borrando de golpe años de supuesto beneficio y generando tensión de liquidez."
            evidenceLabel="Práctica fundamentada"
            evidence="Transferir automáticamente cada mes entre el 8 % y el 10 % de la renta bruta a una subcuenta remunerada dedicada únicamente a CapEx y derramas del inmueble."
            explanation="Provisionar el desgaste desde el mes uno refleja la rentabilidad real verdadera y elimina los sustos cuando envejecen las instalaciones."
            source="Contabilidad de reposición y mantenimiento de activos inmobiliarios"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Estima la vida útil restante de caldera, electrodomésticos, pintura, ventanas e instalación eléctrica en tu vivienda objetivo y calcula qué gastos caerán previsiblemente en los próximos cinco años."
            ]}
            solutionText={`Regla de valoración en compra:
• Todo elemento al final de su vida útil (ej. caldera > 12 años o termo oxidado) se suma directamente al presupuesto de «Puesta a punto inicial» en tu fórmula de precio máximo de oferta.
• Una vez en explotación, automatiza la transferencia mensual de $90–$120 a la subcuenta de reserva del inmueble.`}
            solutionExplanation="Diferenciar mantenimiento esperado de imprevistos reales profesionaliza tu gestión desde el primer inmueble."
          />
          <ChapterCompleteButton guideSlug="inversion-inmobiliaria" chapterId="inm-13" accentColor="emerald" objective="Presupuestas desgaste físico CapEx dentro de tu rentabilidad real." />

          {/* CAP 14 */}
          <h2 id="fiscalidad-contabilidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Fiscalidad general, gastos deducibles y registro contable del propietario
          </h2>
          <p>
            La única rentabilidad que mejora tu vida es la que permanece en tu cuenta <strong>después de impuestos</strong>. Aunque las tasas, reducciones por alquiler de vivienda habitual y porcentajes exactos varían según cada país y legislación regional, casi todos los sistemas fiscales permiten deducir los gastos necesarios para obtener las rentas siempre que estén debidamente justificados mediante factura a tu nombre y vinculados a la dirección exacta del inmueble.
          </p>
          <p>
            Entre las partidas habitualmente deducibles destacan los <strong>intereses del préstamo hipotecario</strong> (no la parte de capital amortizado), las cuotas ordinarias de comunidad, el impuesto municipal anual (IBI/predial), los seguros de hogar y de protección de rentas, los honorarios de gestión o asesoría, las reparaciones y conservación facturadas y la <strong>amortización legal del valor de construcción</strong> (excluyendo el valor del suelo) según el porcentaje admitido por tu autoridad tributaria.
          </p>
          <p>
            Llevar una contabilidad limpia no exige software caro: basta una hoja anual por vivienda junto a una carpeta digital organizada en la nube donde guardas cada PDF de factura el mismo día en que pagas. Además de agilizar la declaración anual y blindarte ante cualquier comprobación tributaria, conservar las facturas de mejoras y gastos de compra eleva tu valor de adquisición fiscal el día que decidas vender, reduciendo legalmente el impuesto sobre la ganancia patrimonial.
          </p>

          <EditorialTemplateCard
            title="Libro Contable Anual del Propietario (por Inmueble)"
            category="Registro fiscal y contable"
            accentColor="emerald"
            template={`LIBRO CONTABLE ANUAL — INMUEBLE: [Dirección / Referencia Catastral]
Ejercicio fiscal: [2026]  |  Días alquilado: [365]

1. INGRESOS BRUTOS COBRADOS
• Renta mensual cobrada (12 meses): $[9,600]

2. GASTOS DEDUCIBLES JUSTIFICADOS (CON FACTURA/RECIBO)
• Intereses hipotecarios del ejercicio (certificado bancario): $[3,100]
• Cuotas ordinarias de comunidad de propietarios: $[720]
• Impuesto municipal anual (IBI / Predial / Tasas): $[420]
• Seguros (hogar continente/RC + protección de rentas): $[380]
• Reparaciones y conservación con factura detallada: $[450]
• Otros (gestoría, agencia, suministros asumidos): $[0]
→ Total gastos operativos e intereses: $[5,070]

3. BASE PREVIA A AMORTIZACIÓN Y REDUCCIONES LEGALES
• Ingresos ($9,600) − Gastos ($5,070) = $[4,530]
• Amortización legal de construcción y mobiliario (consultar norma local): $[X,XXX]
• Reducciones fiscales aplicables a vivienda habitual (si existen en tu país): [XX %]

ARCHIVO DOCUMENTAL EN LA NUBE (CONSERVAR TODA LA TENENCIA + PLAZO PRESCRIPCIÓN):
[ ] Escritura compra + facturas notaría, registro e impuestos
[ ] Facturas de reformas/mejoras (suman al valor de adquisición al vender)
[ ] Certificado anual de intereses hipotecarios y pólizas
[ ] Recibos de comunidad, IBI y reparaciones ordenados por mes`}
            usageTip="Revisa siempre con un asesor fiscal de tu jurisdicción las reglas vigentes de amortización, límites de deducción de intereses y posibles reducciones por alquiler residencial."
          />

          <MythVsEvidenceCard
            title="Aceptar reparaciones o reformas sin factura para ahorrar IVA hoy"
            mythLabel="Error frecuente"
            myth="«El fontanero o contratista me ofrece descontarme el impuesto si le pago $5,000 en efectivo sin factura; así me ahorro dinero hoy.»"
            consequence="Pierdes la deducción fiscal del gasto, pierdes toda garantía legal si la obra presenta fallos ocultos y además pagas más impuestos por ganancia patrimonial el día que vendas."
            evidenceLabel="Práctica fundamentada"
            evidence="Exigir siempre factura completa con tus datos fiscales, dirección del inmueble y detalle de los trabajos, archivándola de inmediato en tu carpeta anual."
            explanation="La trazabilidad documental te protege frente a vicios ocultos, inspecciones fiscales y tributación excesiva en una futura venta."
            source="Normativa general de deducibilidad y conservación de justificantes fiscales"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Investiga qué porcentaje exacto de amortización del valor de construcción y qué reducciones fiscales sobre alquiler residencial aplica la autoridad tributaria de tu país."
            ]}
            solutionText={`Checklist de arranque contable:
1. Crea hoy una carpeta en la nube con estructura: [Año] / [Inmueble] / (01_Escrituras_y_Cierre, 02_Hipoteca_Seguros, 03_Comunidad_IBI, 04_Reparaciones_Facturas, 05_Contratos).
2. Guarda cada justificante en PDF el mismo día del pago con formato AAAA-MM-DD_Concepto_Importe.pdf.`}
            solutionExplanation="Hacer tu declaración anual en treinta minutos sin errores empieza por archivar el justificante el mismo día que pagas."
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
            Uno de los sesgos más costosos del comprador principiante es la <strong>fatiga de búsqueda</strong>. Tras analizar cuarenta anuncios y visitar quince viviendas durante cuatro meses sin cerrar ninguna operación, aparece el cansancio y la tentación de relajar los filtros «para terminar de una vez». Esa bajada de exigencia en el último tramo suele explicar la inmensa mayoría de compras mediocres que luego pesan durante una década.
          </p>
          <p>
            Tu mejor defensa contra el impulso es un <strong>semáforo binario de seis filtros</strong> que debe mostrar luz verde en todos sus puntos antes de presentar una oferta vinculante. Si falla incluso uno solo —por ejemplo, si para llegar a la entrada debes tocar tu fondo de emergencia personal, si el Cap Rate queda por debajo del coste de la deuda o si existen derramas ocultas sin descontar del precio—, la respuesta automática es <strong>no comprar</strong>.
          </p>
          <p>
            Recuerda que en inversión patrimonial nunca tienes la obligación de comprar ladrillo en un año concreto. Mientras esperas una operación que cumpla tus criterios con holgura, tu capital puede descansar seguro en cuentas remuneradas o trabajar diversificado en mercados líquidos globales. Saber decir «no» con serenidad protege años enteros de ahorro.
          </p>

          <ProtocolCard
            title="Semáforo de 6 Filtros Obligatorios antes de Ofertar"
            subtitle="Solo pasa a oferta vinculante cuando los seis puntos estén marcados en verde sin excepciones."
            duration="15 minutos de validación final"
            intensity="Filtro Go / No-Go"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Filtro 1 — Fondo de emergencia personal 100 % intacto",
                detail: "Confirmas que tras pagar entrada, impuestos de compra y reforma mantienes íntegros tus 3–6 meses de gastos domésticos.",
                cue: "Si debes tocar tu colchón familiar, detén la operación.",
              },
              {
                label: "Filtro 2 — Reserva independiente del inmueble lista (6 cuotas + $2,000)",
                detail: "El piso nace con su propia liquidez reservada para vacancia inicial, suministros y primeras incidencias.",
                cue: "Cada propiedad debe sostenerse sola ante imprevistos.",
              },
              {
                label: "Filtro 3 — Cap Rate real superior al coste TAE de la financiación",
                detail: "La rentabilidad neta sobre desembolso total genera apalancamiento positivo y compensa holgadamente la renta fija sin riesgo.",
                cue: "Evita comprar en apalancamiento negativo confiando en plusvalías.",
              },
              {
                label: "Filtro 4 — Supera el stress-test de 12 % vacancia y subida de tipos",
                detail: "Incluso en un año difícil de vacancia o tipos adversos, el flujo no pone en apuros tus finanzas familiares.",
                cue: "Ratio de esfuerzo hipotecario total del hogar ≤ 30 %–35 %.",
              },
              {
                label: "Filtro 5 — Due diligence física y registral limpia",
                detail: "Nota simple sin cargas, catastro coincidente y actas comunitarias revisadas sin derramas ocultas sin descontar en precio.",
                cue: "Incluye condición suspensiva de financiación en el contrato de arras.",
              },
              {
                label: "Filtro 6 — Horizonte real ≥ 8 años y Plan B en alquiler tradicional",
                detail: "No necesitas recuperar el capital a corto plazo y la vivienda funciona en alquiler residencial clásico ante cualquier cambio normativo.",
                cue: "Si falla un solo filtro: descarta sin remordimientos.",
              },
            ]}
            note="Analizar diez o quince operaciones en frío antes de ofertar por la primera afina tu criterio y elimina compras emocionales."
          />

          <MythVsEvidenceCard
            title="Comprar por miedo a quedarse fuera ignorando tus filtros numéricos"
            mythLabel="Error frecuente"
            myth="«Si no compro ya, el año que viene los pisos habrán subido otro 10 %; aunque solo dé un 2.8 % neto con hipoteca al 4.2 %, tengo que entrar hoy.»"
            consequence="Inmovilizas decenas de miles de dólares durante una década en una operación matemáticamente negativa que drena tu flujo de caja mes tras mes."
            evidenceLabel="Práctica fundamentada"
            evidence="Mantener disciplina estricta: nunca necesitas cerrar una mala operación inmobiliaria cuando existen liquidez remunerada y carteras globales indexadas disponibles cada día."
            explanation="No comprar cuando los números no salen es una de las decisiones de inversión más rentables que puedes tomar."
            source="Disciplina de asignación de capital y prevención del sesgo FOMO"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Toma dos anuncios reales de viviendas hoy en tu ciudad, pásalos por el semáforo completo de 6 filtros y redacta en cinco líneas por qué ofertarías (y a qué precio máximo) o por qué los descartarías."
            ]}
            solutionText={`Entrenamiento recomendado antes de visitar pisos:
Completa esta ficha sobre diez inmuebles reales consecutivos en tu hoja de cálculo. Descubrirás que 8 o 9 fallan por precio o gastos, y ese entrenamiento te permitirá reconocer al instante la décima oportunidad real cuando aparezca.`}
            solutionExplanation="Practicar en frío con anuncios reales antes de involucrar emociones construye criterio real sin costarte un solo dólar."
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
            Seis plantillas, hojas de cálculo manuales y checklists copiables para evaluar cualquier vivienda, hipoteca, due diligence o coste de oportunidad paso a paso.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Hoja de presupuesto completo de inversión total de compra</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <EditorialTemplateCard
              title="Plantilla de desembolso total llave en mano"
              category="Modelo 1 · Costes reales"
              accentColor="emerald"
              template={`PRESUPUESTO COMPLETO DE COMPRA (LLAVE EN MANO)
• Precio pactado en escritura: $[140,000]
• Impuesto de transmisión / IVA ([8 %]): $[11,200]
• Notaría, registro, gestoría y tasación: $[2,500]
• Comisión de agencia comprador (si aplica): $[0]
• Reforma inicial + pintura + electrodomésticos (+15 % margen): $[9,000]
------------------------------------------------------------
DESEMBOLSO TOTAL DE INVERSIÓN: $[162,700] (+16.2 % sobre escritura)

Desglose de efectivo necesario si financias el 80 % de escritura ($112,000):
• Entrada (20 % escritura): $[28,000]
• Impuestos + cierre + reforma (no financiados): $[22,700]
→ Efectivo propio mínimo requerido: $[50,700] (+ reserva independiente del piso)`}
              usageTip="Rellena esta plantilla antes de visitar cualquier vivienda para saber con exactitud cuánto efectivo real debes tener disponible aparte de tu fondo de emergencia."
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Evaluador de Rentabilidad Bruta, NOI y Cap Rate</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <EditorialTemplateCard
              title="Ficha de cálculo de NOI y Cap Rate neto"
              category="Modelo 2 · Rentabilidad real"
              accentColor="emerald"
              template={`ANÁLISIS OPERATIVO DEL INMUEBLE (SIN DEUDA)
• Inversión total llave en mano: $[162,700]
• Alquiler mensual conservador verificado: $[850] → Renta bruta anual: $[10,200]
• Rentabilidad Bruta aparente ($10,200 / $140,000 escritura): 7.29 %

Deducciones operativas anuales:
• Vacancia estimada (5 % de renta bruta): −$[510]
• Comunidad ordinaria anual: −$[720]
• Impuesto municipal anual (IBI / Predial): −$[420]
• Seguros (hogar + protección de rentas): −$[410]
• Mantenimiento menor y provisión CapEx básica: −$[550]
------------------------------------------------------------
• INGRESO OPERATIVO NETO (NOI): $[7,590] / año
• CAP RATE REAL ($7,590 / $162,700): 4.67 %
• PER Inmobiliario ($162,700 / $10,200): 15.95 años`}
              usageTip="Compara siempre el Cap Rate resultante contra la TAE de tu hipoteca y contra el bono público de tu país para validar si existe margen real."
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Tabla de sensibilidad de hipoteca (+1 %, +2 %, +3 %)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <EditorialTemplateCard
              title="Matriz de estrés de cuota hipotecaria"
              category="Modelo 3 · Sensibilidad de tipos"
              accentColor="emerald"
              template={`SENSIBILIDAD DE CUOTA MENSUAL (HIPOTECA $112,000 A 25 AÑOS)
• Al 3.0 % TAE → Cuota: $531 / mes  ($6,372 / año)
• Al 4.0 % TAE → Cuota: $591 / mes  ($7,092 / año)  [+$60 / mes]
• Al 5.0 % TAE → Cuota: $655 / mes  ($7,860 / año)  [+$124 / mes]
• Al 6.0 % TAE → Cuota: $722 / mes  ($8,664 / año)  [+$191 / mes]

Contraste con NOI mensual del ejemplo ($7,590 / 12 = $633 / mes):
• Al 3.0 %–4.0 %: flujo positivo (+$102 a +$42 / mes)
• Al 5.0 %–6.0 %: flujo negativo (−$22 a −$89 / mes)

Conclusión: si tu margen se vuelve negativo con +2 %, prioriza tipo fijo o reduce el importe financiado negociando el precio.`}
              usageTip="Usa el simulador hipotecario del Capítulo 7 para rellenar esta tabla con tu importe exacto y tu plazo."
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Ficha de Due Diligence documental y técnica pre-arras</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <EditorialTemplateCard
              title="Checklist pre-arras de verificación obligatoria"
              category="Modelo 4 · Due diligence"
              accentColor="emerald"
              template={`DUE DILIGENCE PRE-ARRAS — INMUEBLE: [Dirección]
Bloque Registral y Legal:
[ ] Nota simple / certificado registral reciente sin embargos ni cargas ocultas
[ ] Certificado de estar al corriente de comunidad y recibos IBI/predial
[ ] Superficie y distribución coincidentes entre realidad, catastro y escritura
[ ] Cédula de habitabilidad y certificado energético vigentes
[ ] Cláusula suspensiva de concesión de hipoteca incluida en arras

Bloque Comunidad y Edificio:
[ ] Lectura de las 2 últimas actas de junta (sin derramas ocultas sin descontar)
[ ] Estado de ITE / inspección técnica del edificio y estatutos (uso alquiler permitido)

Bloque Técnico en Visita:
[ ] Presión de agua, bajantes, cuadro eléctrico, caldera y ausencia de humedades`}
              usageTip="Lleva esta lista impresa o en el móvil a tu segunda visita y no firmes ninguna señal hasta marcar cada verificación crítica."
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Comparador Ladrillo Directo vs. ETF Indexado (coste de oportunidad)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <EditorialTemplateCard
              title="Hoja de coste de oportunidad a 10 años"
              category="Modelo 5 · Alternativas líquidas"
              accentColor="emerald"
              template={`COMPARADOR DE COSTE DE OPORTUNIDAD ($50,000 INICIALES A 10 AÑOS)
Opción A — ETF Indexado Global Diversificado (sin deuda, gestión nula):
• Capital inicial: $50,000
• Referencia ilustrativa al 6.5 % nominal compuesto (sin garantía): ~$93,857 en 10 años
• Liquidez: inmediata (1–2 días hábiles)  |  Horas de gestión/año: ~1 hora

Opción B — Inmueble Directo Financiado ($50,000 entrada + cierre):
• Flujo neto acumulado en 10 años (tras vacancia, OpEx y CapEx): $[XX,XXX]
• Capital hipotecario amortizado por las rentas en 10 años: $[XX,XXX]
• Liquidez: baja (meses en vender, costes de salida 4 %–6 %)  |  Gestión/año: 15–40 h

Pregunta de cierre: ¿El retorno combinado neto del inmueble supera claramente a la Opción A como para compensar la concentración, la iliquidez y tus horas?`}
              usageTip="Esta comparación evita comprar inmuebles con rentabilidades mediocres cuando una cartera global líquida ofrece mejor retorno por hora y menor riesgo concentrado."
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Plan de reserva CapEx + colchón de liquidez por inmueble</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <EditorialTemplateCard
              title="Ficha de reserva blindada por propiedad"
              category="Modelo 6 · Gestión de reservas"
              accentColor="emerald"
              template={`PLAN DE RESERVA Y CAPEX POR INMUEBLE
1. Colchón inicial bloqueado (aparte de tu fondo personal):
   • Cuota hipotecaria mensual: $[560]
   • Gastos fijos mensuales (comunidad + IBI/12 + seguros/12): $[165]
   • Reserva 6 meses de costes fijos (6 × $725): $[4,350]
   • Fondo base para avería mayor inicial: $[2,000]
   → RESERVA MÍNIMA BLOQUEADA AL FIRMAR: $[6,350]

2. Provisión mensual automática CapEx (en explotación):
   • Traspaso automático el día 5 de cada mes: $[95–$110] (8 %–10 % de la renta)
   • Subcuenta dedicada: [Cuenta remunerada exclusiva Inmueble #1]
   • Destino exclusivo: caldera, electrodomésticos, pintura entre inquilinos y derramas.`}
              usageTip="Mantén una subcuenta numerada por cada propiedad; así siempre sabrás en un vistazo la salud financiera real de cada activo."
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Inversión Inmobiliaria (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="emerald" />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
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
