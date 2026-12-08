import Link from 'next/link';
import Image from 'next/image';
import {
  LineChart, ChevronLeft, BookOpen, Globe, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Calculator, Scale
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';
import FinanceCalculatorCard from '@/components/guias/FinanceCalculatorCard';
import FormulaCard from '@/components/guias/FormulaCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';

export const metadata = {
  title: "Inversión en ETFs y Fondos Indexados desde Cero: Cartera, Riesgo y Largo Plazo (2026)",
  description: "Aprende inversión indexada desde cero en 15 capítulos educativos: inflación, ETFs vs fondos vs acciones, interés compuesto, TER y tracking difference, acumulación vs distribución, diversificación global, renta fija, DCA, rebalanceo y 6 modelos prácticos.",
  openGraph: {
    title: "Inversión en ETFs y Fondos Indexados desde Cero: Cartera, Riesgo y Largo Plazo (2026)",
    description: "Guía educativa en 4 niveles sobre inversión pasiva con ETFs, gestión del riesgo real de volatilidad, costos ocultos y disciplina DCA.",
    url: "https://aldiadetodo.com/guias/inversion-etfs-bolsa",
    type: "article",
    images: [{ url: '/images/guias/etfs.png' }]
  },
  alternates: { canonical: '/guias/inversion-etfs-bolsa' },
};

const chapters = [
  { id: "01", label: "Ahorrar vs Invertir: inflación, poder adquisitivo y horizonte", href: "#ahorrar-vs-invertir" },
  { id: "02", label: "Qué es un ETF y un fondo indexado frente a acciones sueltas", href: "#que-es-un-etf" },
  { id: "03", label: "Interés compuesto en números reales y el peso del tiempo", href: "#interes-compuesto" },
  { id: "04", label: "Cómo leer una ficha (KID) de ETF: TER, índice y réplica", href: "#leer-ficha-etf" },
  { id: "05", label: "Acumulación (Acc) vs Distribución (Dist) e impacto fiscal", href: "#acumulacion-distribucion" },
  { id: "06", label: "Diversificación global: S&P 500, MSCI World y FTSE All-World", href: "#diversificacion-global" },
  { id: "07", label: "Renta variable vs renta fija (bonos) según tu tolerancia real", href: "#renta-variable-fija" },
  { id: "08", label: "Elegir bróker regulado: custodia, comisiones y seguridad legal", href: "#elegir-broker" },
  { id: "09", label: "Dollar-Cost Averaging (DCA): aportar cada mes sin predecir picos", href: "#metodo-dca" },
  { id: "10", label: "Rebalanceo anual para controlar riesgo sin operar todos los días", href: "#rebalanceo-cartera" },
  { id: "11", label: "Volatilidad real: caídas del 20-40 % y psicología en crisis", href: "#volatilidad-psicologia" },
  { id: "12", label: "Riesgo divisa (USD, EUR, moneda local) en inversiones globales", href: "#riesgo-divisa" },
  { id: "13", label: "Costos ocultos: comisiones, spread, cambio de divisa y rotación", href: "#costos-ocultos" },
  { id: "14", label: "Señales de alerta ante estafas y promesas de retorno garantizado", href: "#alertas-fraude" },
  { id: "15", label: "Tu Política de Inversión Personal (IPS) y repaso anual simple", href: "#politica-ips" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos de Inversión Indexada",
    subtitle: "Inflación, qué es un ETF, interés compuesto, ficha técnica TER y Acc vs Dist",
    chapters: [
      { id: "et-01", num: "01", label: "Ahorro vs Inversión", href: "#ahorrar-vs-invertir" },
      { id: "et-02", num: "02", label: "ETFs y fondos indexados", href: "#que-es-un-etf" },
      { id: "et-03", num: "03", label: "Interés compuesto real", href: "#interes-compuesto" },
      { id: "et-04", num: "04", label: "Leer ficha TER y réplica", href: "#leer-ficha-etf" },
      { id: "et-05", num: "05", label: "Acumulación vs Distribución", href: "#acumulacion-distribucion" },
    ],
  },
  {
    levelNumber: 2,
    title: "Construcción de Cartera y Aportes",
    subtitle: "Índices globales, bonos de estabilidad, bróker regulado, DCA y rebalanceo",
    chapters: [
      { id: "et-06", num: "06", label: "Índices globales clave", href: "#diversificacion-global" },
      { id: "et-07", num: "07", label: "Renta variable y fija", href: "#renta-variable-fija" },
      { id: "et-08", num: "08", label: "Bróker regulado y custodia", href: "#elegir-broker" },
      { id: "et-09", num: "09", label: "Aportes periódicos DCA", href: "#metodo-dca" },
      { id: "et-10", num: "10", label: "Rebalanceo periódico", href: "#rebalanceo-cartera" },
    ],
  },
  {
    levelNumber: 3,
    title: "Psicología, Costos y Defensa",
    subtitle: "Caídas de bolsa, riesgo de moneda, comisiones ocultas y antifraude",
    chapters: [
      { id: "et-11", num: "11", label: "Psicología ante caídas", href: "#volatilidad-psicologia" },
      { id: "et-12", num: "12", label: "Riesgo divisa práctico", href: "#riesgo-divisa" },
      { id: "et-13", num: "13", label: "Costos y spread ocultos", href: "#costos-ocultos" },
      { id: "et-14", num: "14", label: "Detectar fraudes", href: "#alertas-fraude" },
    ],
  },
  {
    levelNumber: 4,
    title: "Plan Personal a Largo Plazo",
    subtitle: "Redactar tu IPS por escrito y mantener simplicidad",
    chapters: [
      { id: "et-15", num: "15", label: "Tu IPS anual simple", href: "#politica-ips" },
    ],
  },
];

const glossaryTerms = [
  { term: "ETF (Exchange-Traded Fund)", definition: "Fondo cotizado en bolsa que agrupa cientos o miles de activos replicando un índice, comprable como una acción.", example: "ETF global MSCI World / S&P 500" },
  { term: "Índice Bursátil", definition: "Cesta reglada de empresas (ej. las 500 mayores cotizadas de EE. UU. o ~1,500 globales) usada como referencia objetiva.", example: "S&P 500, MSCI ACWI, FTSE All-World" },
  { term: "TER (Total Expense Ratio)", definition: "Comisión anual interna cobrada automáticamente dentro del precio del ETF o fondo.", example: "0.12 % anual vs 1.80 % en banca tradicional" },
  { term: "Tracking Difference", definition: "Diferencia real entre el rendimiento del índice y el rendimiento neto entregado por el ETF tras costos.", example: "Mide fidelidad real mejor que solo el TER" },
  { term: "ETF de Acumulación (Acc)", definition: "Fondo que reinvierte internamente los dividendos de las empresas sin repartir efectivo ni tributar en ese momento en varias jurisdicciones.", example: "Ideal en etapa de acumulación" },
  { term: "ETF de Distribución (Dist)", definition: "Fondo que deposita periódicamente los dividendos en tu cuenta del bróker.", example: "Útil si buscas flujo periódico ya retirado" },
  { term: "Diversificación", definition: "Repartir el capital entre cientos de compañías, sectores y países para que la quiebra de una empresa no arruine tu ahorro.", example: "1 ETF global = +1,400 empresas" },
  { term: "Renta Variable", definition: "Acciones o ETFs accionarios cuyo valor fluctúa a diario con potencial histórico mayor a largo plazo pero caídas temporales fuertes.", example: "Horizonte mínimo sugerido >= 7-10 años" },
  { term: "Renta Fija (Bonos)", definition: "Deuda emitida por gobiernos o empresas que aporta menor volatilidad y estabiliza la cartera frente a sustos bursátiles.", example: "Bonos soberanos de corta/media duración" },
  { term: "DCA (Dollar-Cost Averaging)", definition: "Invertir siempre la misma cantidad fija cada mes sin intentar adivinar si la bolsa está cara o barata hoy.", example: "Aportar $200 el día 5 de cada mes" },
  { term: "Rebalanceo", definition: "Ajustar periódicamente (ej. una vez al año) tus porcentajes objetivo vendiendo parte de lo que subió demasiado o dirigiendo nuevos aportes.", example: "Volver de 88/12 hacia meta 80/20" },
  { term: "Volatilidad y Drawdown", definition: "Drawdown mide la caída porcentual desde el máximo reciente hasta el mínimo temporal en una crisis.", example: "Drawdown de -34 % en marzo 2020" },
  { term: "Spread (Horquilla Bid/Ask)", definition: "Diferencia entre el precio de compra y venta instantánea; es mayor fuera de horario principal o en ETFs poco líquidos.", example: "Usar órdenes Limitadas (Limit)" },
  { term: "Orden Limitada vs Mercado", definition: "Una orden Limit fija el precio máximo exacto que aceptas pagar por participación evitando saltos sorpresa.", example: "Preferir orden Limit en horas de mercado" },
  { term: "Custodia Segregada", definition: "Separación legal por la que tus títulos pertenecen a tu nombre/entidad custodio fuera del balance propio del bróker si quebrase.", example: "Exigir regulador sólido (SEC/FINRA, BaFin, CNMV)" },
  { term: "Domicilio Fiscal del ETF (ej. UCITS Irlanda)", definition: "País donde está registrado el fondo; afecta retenciones de dividendos en origen y herencia según tu residencia.", example: "UCITS irlandés suele optimizar retención EE. UU." },
  { term: "ISIN", definition: "Código identificador único internacional de 12 caracteres para localizar exactamente un ETF sin confusiones de ticker.", example: "IE00BK5BQT80 (ejemplo formato ISIN)" },
  { term: "IPS (Investment Policy Statement)", definition: "Documento personal de 1 página con tu horizonte, asignación objetivo y reglas para no improvisar durante caídas.", example: "'No vender en pánico si cae > 25 %'" },
];

const faqs = [
  {
    q: "¿Cuánto dinero necesito como mínimo para empezar a invertir en ETFs?",
    a: "Hoy existen brókeres regulados con participaciones fraccionadas o ETFs con valor por título entre $15 y $120 sin mínimo de entrada alto. Sin embargo, antes de empezar, asegúrate de no tener deudas caras ni carecer de tu fondo de emergencia."
  },
  {
    q: "¿Puedo perder dinero invirtiendo en ETFs diversificados?",
    a: "Sí, a corto o medio plazo la bolsa fluctúa con fuerza y ha tenido años negativos del -20 % al -40 %. Solo invierte en renta variable dinero que NO vayas a necesitar en los próximos 7 a 10 años; las caídas solo se vuelven pérdidas permanentes si vendes en pánico."
  },
  {
    q: "¿Qué conviene más: un ETF global (MSCI World / FTSE All-World) o comprar solo S&P 500?",
    a: "S&P 500 concentra las 500 mayores empresas de Estados Unidos (ya tienen ventas globales), mientras un índice mundial añade Europa, Japón, Canadá y mercados emergentes reduciendo la dependencia de un solo país durante décadas."
  },
  {
    q: "¿Qué diferencia práctica existe entre ETF y Fondo Indexado tradicional?",
    a: "Ambos replican índices pasivamente con comisiones bajas. El ETF cotiza segundo a segundo en bolsa como una acción (disponible globalmente en casi todo bróker). El fondo indexado tradicional se suscribe una vez al día al valor liquidativo de cierre y en países como España permite traspasos sin peaje fiscal."
  },
  {
    q: "¿Por qué la mayoría de expertos advierte contra comisiones del 1.5 % o 2 % anual?",
    a: "Porque un 2 % anual compuesto durante 25 años puede comerse más de un tercio de todo tu beneficio final sin asumir ningún beneficio extra sobre el índice. Un ETF indexado típico cobra entre 0.05 % y 0.22 %."
  },
  {
    q: "¿Es mejor invertir todo de golpe o mediante DCA mes a mes?",
    a: "Para la mayoría que invierte desde su salario mensual, el DCA mensual es automático y natural. Si recibes una suma grande puntual, estudios muestran mejor promedio entrando directo si toleras volatilidad, o repartido en 3–6 tramos si te da mayor paz mental."
  },
  {
    q: "¿Qué pasa si el bróker donde compré mis ETFs llega a quebrar?",
    a: "En brókeres debidamente regulados con cuentas segregadas, tus acciones y ETFs NO forman parte de los activos del bróker; en caso de insolvencia del intermediario, los activos se transfieren a otro custodio bajo supervisión del regulador."
  },
  {
    q: "¿Cada cuánto tiempo debo mirar mi cartera indexada?",
    a: "Una vez al mes para hacer tu aporte DCA o incluso una vez por trimestre/año para revisar si toca rebalanceo. Mirar cotizaciones diez veces al día dispara ansiedad y errores impulsivos."
  }
];

export default function GuiaInversionETFsCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Inversión en ETFs y Fondos Indexados desde Cero: Cartera, Riesgo y Largo Plazo (2026)',
    description: 'Curso educativo de 15 capítulos sobre ETFs, fondos indexados, interés compuesto, TER, diversificación global, renta fija, DCA, rebalanceo y prevención de fraudes.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-04-19',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/inversion-etfs-bolsa',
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
              <LineChart className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Inversión en ETFs y Fondos Indexados: <span className="text-emerald-600">Largo Plazo</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Aprende sin mitos ni promesas mágicas cómo funcionan los índices globales, el interés compuesto, las comisiones TER, la gestión del riesgo con renta fija, aportes DCA y 6 modelos educativos prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Scale className="w-4 h-4 text-emerald-600" /> 15 capítulos claros</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> Interés compuesto + DCA</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-emerald-600" /> 6 modelos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Enfoque educativo 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Inversión en ETFs y Fondos Indexados desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/etfs.png" alt="Guía educativa sobre inversión en ETFs y fondos indexados" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y financiero (YMYL):</strong> Contenido estrictamente educativo e informativo. No constituye asesoría financiera, legal ni recomendación personalizada de compra o venta de activos. Toda inversión bursátil conlleva riesgo de volatilidad y posibles pérdidas temporales o definitivas; evalúa tu horizonte, perfil y normativa fiscal local antes de invertir.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6 bg-emerald-50/70 py-6 rounded-r-3xl pr-6">
            Invertir indexado a largo plazo no consiste en adivinar qué empresa subirá mañana ni mirar gráficos todo el día, sino en comprar a bajo costo una participación amplia de la economía global con disciplina mensual y horizonte de años.
          </p>

          <GuideProgressIndex guideSlug="inversion-etfs-bolsa" levels={levels} accentColor="emerald" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de Inversión Indexada</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: inflación, ETFs, compuesto, fichas técnicas TER y dividendos.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="ahorrar-vs-invertir" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 1. Ahorrar vs Invertir: inflación, poder adquisitivo y horizonte
          </h2>
          <p>
            Ahorrar e invertir cumplen misiones distintas y complementarias dentro de una economía familiar sana. El ahorro en cuenta líquida o depósito remunerado sirve para absorber imprevistos, cubrir gastos cercanos y ofrecer certeza absoluta sobre el saldo nominal disponible mañana por la mañana. Sin embargo, el dinero inmóvil sufre una erosión silenciosa y continua llamada inflación: aunque el número impreso en tu extracto bancario permanezca intacto, cada año compra una fracción menor de alimentos, energía, vivienda o servicios médicos.
          </p>
          <p>
            La frontera que decide si un euro o dólar pertenece al ahorro seguro o a la inversión diversificada es el <strong>horizonte temporal</strong>. Para metas con fecha inferior a 3 años —como el fondo de emergencia, la matrícula del próximo semestre o la entrada de una vivienda—, la prioridad es preservar capital sin sobresaltos → liquidez inmediata o renta fija muy corta. Para objetivos situados entre 3 y 7 años conviene una combinación prudente con mayoría de renta fija y liquidez; solo a partir de horizontes ≥ 7–10 años la bolsa global dispone de margen histórico suficiente para absorber ciclos bajistas y recomponerse.
          </p>
          <p>
            Invertir no consiste en apostar el dinero que necesitas para el alquiler, sino en poner a trabajar los excedentes de largo plazo en activos productivos —empresas reales que venden bienes, ajustan precios con la inflación y reinvierten beneficios— para defender y ampliar tu poder de compra futuro. Separar ambos mundos desde el primer día reduce la ansiedad y evita el error más costoso del ahorrador novato: mezclar metas cercanas con volatilidad bursátil.
          </p>

          <FormulaCard
            title="Erosión del poder adquisitivo por inflación acumulada"
            formula="Poder de compra real = Capital nominal ÷ (1 + i)ⁿ"
            variables={[
              { symbol: 'Capital', label: 'Saldo mantenido sin rentabilidad real en cuenta corriente' },
              { symbol: 'i', label: 'Inflación media anual expresada en decimal (ej. 3.5 % = 0.035)' },
              { symbol: 'n', label: 'Número de años que permanece inmóvil el dinero' },
            ]}
            example={{
              title: 'Ejemplo: $10,000 inmóviles al 0 % con 3.5 % de inflación durante 15 años',
              inputs: ['Capital inicial: $10,000', 'Inflación anual: 3.5 %', 'Plazo: 15 años'],
              calculation: '10,000 ÷ (1.035)¹⁵ = 10,000 ÷ 1.6753 ≈ 5,969',
              result: '$5,969 de poder de compra equivalente hoy (-40.3 % perdido)',
            }}
            takeaway="Dejar ahorros de largo plazo al 0 % no significa asumir cero riesgo: significa aceptar una pérdida lenta y casi segura de capacidad adquisitiva."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Invertir dinero que necesitas dentro de 1 año en ETFs 100 % acciones"
            mythLabel="Error frecuente"
            myth="Meter el ahorro de la entrada de una casa o de una boda prevista para dentro de 12 meses en un ETF del S&P 500 buscando «sacarle un extra rápido»."
            consequence="Si llega una corrección bursátil normal del -20 % ese semestre, te ves obligado a vender en pérdidas justo cuando vence la factura."
            evidenceLabel="Práctica recomendada"
            evidence="Asignar cada meta a un vehículo compatible con su fecha: dinero con plazo ≤ 3 años permanece en cuentas remuneradas, depósitos o fondos monetarios líquidos; renta variable solo para horizontes ≥ 7–10 años."
            explanation="El horizonte temporal manda siempre sobre la expectativa de rentabilidad porque en plazos cortos el ruido de mercado domina sobre los fundamentos empresariales."
            source="SEC Investor.gov — Asset Allocation & Time Horizon"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Divide tus objetivos reales en dos columnas: (a) metas con horizonte ≤ 3 años (fondo de liquidez) y (b) metas con horizonte ≥ 10 años (candidato a cartera indexada diversificada)."
            ]}
            solutionText={`Columna A (≤ 3 años → Liquidez segura sin riesgo bursátil):
• Fondo de emergencia (3 a 6 meses de gastos esenciales).
• Renovación de equipo de trabajo o viaje previsto para el próximo año.
• Reserva para impuestos anuales o mantenimiento del hogar.

Columna B (≥ 10 años → Candidato a inversión indexada):
• Complemento de jubilación dentro de 20 años.
• Fondo educativo universitario para hijos pequeños.`}
            solutionExplanation="Clasificar cada euro o dólar por su fecha de uso real te vacuna contra ventas precipitadas cuando el mercado atraviese una tormenta temporal."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-01" accentColor="emerald" objective="Distingues ahorro líquido de corto plazo frente a inversión a largo plazo." />

          {/* CAP 2 */}
          <h2 id="que-es-un-etf" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Qué es un ETF y un fondo indexado frente a acciones sueltas
          </h2>
          <p>
            Cuando compras acciones de una sola compañía, tu resultado depende de una única dirección ejecutiva, un sector concreto y el riesgo de que un competidor, una regulación adversa o un escándalo contable recorten el 60 % de su valor sin recuperación garantizada. Un <strong>ETF (Exchange-Traded Fund)</strong> o un <strong>fondo indexado</strong> resuelve ese problema de raíz: en lugar de intentar elegir la aguja ganadora, compras el pajar entero mediante una cesta reglada que replica automáticamente un índice bursátil con cientos o miles de empresas.
          </p>
          <p>
            Además de diversificar de golpe entre tecnología, salud, industria, consumo, energía y finanzas, el índice se autodepura con el paso de las décadas. Las empresas que pierden cuota de mercado reducen su peso progresivamente hasta salir del índice, mientras que las nuevas líderes ganan protagonismo de forma automática sin que tú debas estudiar estados contables cada trimestre ni pagar comisiones elevadas a un gestor discrecional.
          </p>
          <p>
            La diferencia práctica entre un ETF y un fondo indexado tradicional radica en su operativa y fiscalidad local. El ETF cotiza en bolsa en tiempo real durante la sesión bursátil, lo que permite comprarlo en casi cualquier bróker regulado internacional desde importes pequeños; el fondo indexado se suscribe una vez al día al valor liquidativo de cierre y en jurisdicciones como España disfruta de traspasos entre fondos sin tributar plusvalías hasta el reembolso final. Ambos comparten la misma filosofía central: replicar el mercado al menor costo posible.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Vehículo</th>
                  <th className="px-4 py-3 font-bold">Diversificación</th>
                  <th className="px-4 py-3 font-bold">Costo típico anual (TER)</th>
                  <th className="px-4 py-3 font-bold">Riesgo específico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Acción individual</td>
                  <td className="px-4 py-3 text-slate-700">1 empresa</td>
                  <td className="px-4 py-3 text-slate-600">0 % (solo compra/venta)</td>
                  <td className="px-4 py-3 text-slate-600">Muy alto (quiebra o disrupción)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">ETF / Fondo Indexado</td>
                  <td className="px-4 py-3 text-slate-700">500 a 3,700+ empresas automáticas</td>
                  <td className="px-4 py-3 text-slate-600">0.05 % a 0.22 % anual</td>
                  <td className="px-4 py-3 text-slate-600">Diluido en toda la economía</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Fondo Activo tradicional</td>
                  <td className="px-4 py-3 text-slate-700">Selección discrecional de gestores</td>
                  <td className="px-4 py-3 text-slate-600">1.20 % a 2.50 % anual</td>
                  <td className="px-4 py-3 text-slate-600">Depende del gestor y altas tarifas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Comprar 10 ETFs distintos creyendo que diversificas más"
            mythLabel="Mito frecuente"
            myth="Combinar en la misma cartera un ETF del S&P 500, otro del Nasdaq 100, un ETF temático de tecnología, un ETF de inteligencia artificial y un MSCI World pensando que «más fondos = menos riesgo»."
            consequence="Terminas concentrando más del 35 % de tu ahorro en las mismas cinco grandes tecnológicas estadounidenses, pagando mayores comisiones y complicando el seguimiento."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Un único ETF global amplio (MSCI World o FTSE All-World) ya integra más de 1,400 a 3,500 compañías de todos los sectores ponderadas por capitalización real."
            explanation="La diversificación efectiva se mide por los activos subyacentes distintos que posees, no por el número de líneas que aparecen en la pantalla del bróker."
            source="Bogleheads Wiki — Three-Fund Portfolio & Overlap"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "¿Por qué los informes SPIVA de S&P Global muestran de forma repetida que, tras 15 años, más del 85 % de los fondos de gestión activa obtienen menos rentabilidad que su índice de referencia?"
            ]}
            solutionText="Porque el conjunto de gestores activos ES prácticamente el propio mercado antes de gastos, pero cobra comisiones anuales del 1.5 % al 2.2 % más costos ocultos de rotación de cartera. Tras descontar esas tarifas compuestas durante 15 años, solo una pequeña minoría logra superar al índice de forma consistente, y es imposible identificar de antemano cuál repetirá en la década siguiente."
            solutionExplanation="Minimizar costos fijos y rotación innecesaria es una de las pocas variables bajo tu control directo como inversor."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-02" accentColor="emerald" objective="Comprendes la ventaja estructural de los ETFs indexados de bajo costo." />

          {/* CAP 3 */}
          <h2 id="interes-compuesto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Interés compuesto en números reales y el peso del tiempo
          </h2>
          <p>
            El interés compuesto suele describirse como una bola de nieve, pero esa metáfora solo cobra sentido cuando observas su ritmo por etapas. Durante los primeros 5 a 7 años de aportes mensuales constantes, casi todo el crecimiento de tu saldo proviene de tu propio esfuerzo ahorrador; los rendimientos parecen modestos y resulta fácil impacientarse. Sin embargo, al cruzar la primera década, los rendimientos acumulados empiezan a generar rendimientos propios que igualan y después superan tus depósitos anuales.
          </p>
          <p>
            Por la forma exponencial de la fórmula, el tiempo pesa con frecuencia más que la cantidad inicial. Empezar a aportar $200 al mes cinco o diez años antes permite aprovechar la parte más empinada de la curva sin exigir sacrificios desproporcionados en tu presupuesto actual. Al mismo tiempo, las comisiones actúan como un interés compuesto en sentido contrario: pagar 1.80 % anual frente a 0.20 % parece insignificante en un solo trimestre, pero recorta decenas de miles de dólares al cabo de dos o tres décadas.
          </p>
          <p>
            Para que tus proyecciones sean honestas y útiles, acostúmbrate a descontar siempre tanto la inflación esperada como el coste anual del fondo (TER). Evaluar tu meta en <strong>poder adquisitivo real</strong> —en moneda constante de hoy— evita autoengañarte con cifras nominales abultadas que dentro de veinte años comprarán mucho menos de lo que imaginas. Prueba distintos escenarios directamente en el simulador interactivo siguiente.
          </p>

          <FinanceCalculatorCard
            mode="compound"
            title="Simulador de interés compuesto real e impacto del TER"
            subtitle="Compara capital nominal, poder adquisitivo real ajustado por inflación y coste acumulado de las comisiones anuales."
            accentColor="emerald"
            defaults={{ initial: 2000, monthly: 250, years: 20, nominalRate: 7, inflation: 2.5, ter: 0.2 }}
          />

          <FormulaCard
            title="Fórmula de Fisher: rentabilidad real neta tras TER e inflación"
            formula="r_real = [ (1 + r_nominal − TER) ÷ (1 + inflación) ] − 1"
            variables={[
              { symbol: 'r_nominal', label: 'Rentabilidad anual media antes de inflación (ej. 7.5 %)' },
              { symbol: 'TER', label: 'Comisión anual total del ETF o fondo (ej. 0.20 %)' },
              { symbol: 'inflación', label: 'Subida media anual de precios esperada (ej. 2.5 %)' },
            ]}
            example={{
              title: 'Ejemplo: cartera global al 7.5 % nominal, TER 0.20 % e inflación 2.5 %',
              inputs: ['Retorno nominal: 7.5 %', 'TER anual: 0.20 %', 'Inflación anual: 2.5 %'],
              calculation: 'Retorno neto nominal = 7.5 % − 0.20 % = 7.30 %\n(1.0730 ÷ 1.0250) − 1 = 1.0468 − 1 = 0.0468',
              result: '4.68 % de rentabilidad real anual en poder adquisitivo',
            }}
            takeaway="Planificar con tasas reales conservadoras entre 4 % y 5.5 % anual mantiene tus metas aterrizadas en lo que realmente podrás comprar en el futuro."
            accentColor="emerald"
          />

          <ScenarioCompareCard
            title="Impacto del TER en 25 años con el mismo esfuerzo de ahorro"
            subtitle="Aporte constante de $300/mes durante 25 años ($90,000 aportados) sobre una cartera con 7.0 % bruto anual antes de comisiones."
            accentColor="emerald"
            scenarios={[
              {
                label: 'ETF Indexado (TER 0.20 %)',
                badge: 'Bajo coste',
                tone: 'emerald',
                metrics: [
                  { label: 'Retorno neto', value: '6.80 % anual' },
                  { label: 'Capital final', value: '$233,700' },
                  { label: 'Coste cedido', value: 'Referencia' },
                ],
                summary: 'Casi toda la rentabilidad compuesta del índice se queda trabajando dentro de tu patrimonio.'
              },
              {
                label: 'Fondo Moderado (TER 1.00 %)',
                badge: 'Coste medio',
                tone: 'amber',
                metrics: [
                  { label: 'Retorno neto', value: '6.00 % anual' },
                  { label: 'Capital final', value: '$207,898' },
                  { label: 'Capital perdido', value: '-$25,802' },
                ],
                summary: 'Un punto porcentual anual equivale aquí a más de 7 años de aportes mensuales perdidos.'
              },
              {
                label: 'Fondo Tradicional (TER 1.80 %)',
                badge: 'Alto coste',
                tone: 'rose',
                metrics: [
                  { label: 'Retorno neto', value: '5.20 % anual' },
                  { label: 'Capital final', value: '$185,294' },
                  { label: 'Capital perdido', value: '-$48,406' },
                ],
                summary: 'Cedes casi $50,000 de tu propio interés compuesto sin garantía alguna de batir al índice.'
              }
            ]}
            takeaway="En inversión a largo plazo recibes exactamente lo que NO pagas en comisiones recurrentes."
          />

          <MythVsEvidenceCard
            title="Proyectar rentabilidades del 15 % o 25 % anual fijo en línea recta"
            mythLabel="Ilusión peligrosa"
            myth="Construir hojas de cálculo asumiendo +18 % anual garantizado cada año sin contar inflación, impuestos ni periodos bajistas."
            consequence="Genera expectativas irreales que empujan a asumir deudas peligrosas, perseguir productos especulativos o abandonar el plan en el primer año en rojo."
            evidenceLabel="Práctica recomendada"
            evidence="Modelar escenarios prudentes con rentabilidad real del 4 % al 6 % anual para renta variable global diversificada, sabiendo que el recorrido real alternará años de +20 % con años de -15 %."
            explanation="Usar márgenes conservadores hace que cualquier sorpresa positiva juegue a tu favor y evita frustraciones prematuras."
            source="Credit Suisse / UBS Global Investment Returns Yearbook"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Usa el simulador superior manteniendo fijo un aporte de $250/mes al 7 % nominal y 2.5 % de inflación, y compara el poder adquisitivo real a 10 años, 20 años y 30 años."
            ]}
            solutionText={`Con $2,000 iniciales + $250/mes (7 % nominal, 2.5 % inflación, 0.2 % TER):
• A 10 años: el capital aportado representa la mayor parte del saldo final.
• A 20 años: el interés compuesto ya genera una porción sustancial del poder de compra real.
• A 30 años: el rendimiento acumulado supera ampliamente al total de dinero salido de tu bolsillo.`}
            solutionExplanation="El tiempo ocupa el exponente en la fórmula del interés compuesto: empezar pronto con importes modestos suele vencer a empezar tarde con esfuerzos desesperados."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-03" accentColor="emerald" objective="Visualizas cómo el plazo y bajas comisiones multiplican el efecto compuesto." />

          {/* CAP 4 */}
          <h2 id="leer-ficha-etf" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Cómo leer una ficha (KID) de ETF: TER, índice y réplica
          </h2>
          <p>
            Antes de invertir un solo dólar en cualquier ETF conviene abrir su documento oficial de datos fundamentales —llamado <strong>KID</strong> en Europa o <strong>Factsheet / Prospectus</strong> en Estados Unidos— y comprobar cinco datos objetivos sin dejarte guiar por el marketing del nombre comercial. El punto de partida es siempre el código <strong>ISIN</strong> de 12 caracteres (por ejemplo, empezando por IE para fondos domiciliados en Irlanda o US para Estados Unidos), que identifica de manera única esa clase exacta del fondo sin confusión entre tickers similares.
          </p>
          <p>
            El segundo filtro es el <strong>índice replicado</strong> y la <strong>comisión anual (TER)</strong>. Para índices globales amplios, un TER saludable suele moverse entre 0.05 % y 0.25 % anual. Junto al TER revisa el tamaño del fondo (AUM o patrimonio bajo gestión): priorizar fondos consolidados superiores a $100 millones —y mejor aún por encima de $500 millones— asegura liquidez diaria, horquillas de compra-venta ajustadas y un riesgo mínimo de que la gestora cierre el producto por falta de escala.
          </p>
          <p>
            Por último, verifica el <strong>método de réplica</strong> y el <strong>domicilio fiscal</strong>. En ETFs centrales de renta variable conviene preferir la <strong>réplica física</strong> (el fondo compra directamente las acciones reales del índice, total o por muestreo optimizado) frente a la réplica sintética basada en derivados swap con riesgo de contraparte. Asimismo, el domicilio del fondo influye en las retenciones de dividendos en origen y en las normas sucesorias según tu país de residencia fiscal.
          </p>

          <ProtocolCard
            title="Protocolo en 5 pasos para auditar la ficha KID de cualquier ETF"
            subtitle="Comprobación rápida de 5 minutos antes de añadir un fondo a tu lista de compra."
            duration="5 min"
            intensity="Obligatorio antes de invertir"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Confirmar el código ISIN exacto de 12 caracteres',
                detail: 'Busca el ETF por su ISIN en la web de la gestora o en buscadores como JustETF/Morningstar, nunca solo por un apodo o ticker abreviado.',
                cue: 'Evita confundir versiones apalancadas, inversas o con cobertura cambiaria.'
              },
              {
                label: 'Verificar el índice replicado y su cobertura real',
                detail: 'Comprueba cuántas compañías incluye, qué peso tiene Estados Unidos y si abarca solo desarrollados o también emergentes.'
              },
              {
                label: 'Revisar el TER anual y el patrimonio bajo gestión (AUM)',
                detail: 'Busca TER ≤ 0.25 % en índices amplios y un tamaño de fondo ≥ $100M–$500M para asegurar liquidez y permanencia.'
              },
              {
                label: 'Comprobar réplica física y domicilio del fondo',
                detail: 'Prioriza réplica física completa o muestreo optimizado y verifica el domicilio (ej. UCITS Irlanda para residentes en Europa/LatAm según convenio).'
              },
              {
                label: 'Validar política de dividendos (Acc vs Dist)',
                detail: 'Asegúrate de que coincide con tu etapa actual: acumulación si reinviertes todo, distribución solo si necesitas flujo periódico.'
              }
            ]}
            note="Guarda el PDF del KID o factsheet en tu carpeta personal el día que elijas tus ETFs núcleo."
          />

          <MythVsEvidenceCard
            title="Comprar por el ticker comercial sin verificar el ISIN ni la bolsa"
            mythLabel="Error frecuente"
            myth="Escribir un ticker de 3 o 4 letras en el buscador del bróker y pulsar «Comprar» en el primer resultado que coincide con el nombre popular del índice."
            consequence="Puedes acabar comprando un ETF apalancado 3x, un producto en otra divisa con comisión de cambio o una versión de distribución cuando buscabas acumulación."
            evidenceLabel="Práctica recomendada"
            evidence="Confirmar siempre los 12 caracteres exactos del ISIN, la divisa de cotización de la bolsa seleccionada y la etiqueta Acc/Dist antes de enviar la orden."
            explanation="El mismo fondo puede cotizar con tickers diferentes en Fráncfort, Milán, Ámsterdam o Londres, pero su ISIN es único e inequívoco."
            source="ESMA / KID PRIIPs Standard Documentation"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "¿Por qué resulta prudente evitar ETFs recién lanzados con patrimonio diminuto (inferior a $20 millones bajo gestión) para el núcleo de tu cartera?"
            ]}
            solutionText="Por dos motivos prácticos: primero, suelen negociar poco volumen diario, lo que ensancha la diferencia entre el precio de compra y venta (spread) encareciendo cada operación; segundo, si el fondo no alcanza rentabilidad comercial para la gestora, pueden liquidarlo y devolverte el efectivo, obligándote a tributar plusvalías antes de tiempo y a reinvertir de nuevo."
            solutionExplanation="Los fondos grandes y consolidados ofrecen liquidez constante, costos bajos y estabilidad operativa a lo largo de los años."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-04" accentColor="emerald" objective="Inspeccionas fichas KID por ISIN verificando TER, réplica y tamaño." />

          {/* CAP 5 */}
          <h2 id="acumulacion-distribucion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Acumulación (Acc) vs Distribución (Dist) e impacto fiscal
          </h2>
          <p>
            Las compañías que forman parte de un índice global reparten parte de sus beneficios en forma de dividendos a lo largo del año. Casi todos los ETFs globales europeos (UCITS) ofrecen dos clases gemelas del mismo fondo: la clase de <strong>Acumulación (Acc)</strong>, que reinvierte automáticamente cada dividendo dentro del propio fondo aumentando el valor de cada participación, y la clase de <strong>Distribución (Dist)</strong>, que deposita ese efectivo en tu cuenta del bróker cada trimestre o semestre.
          </p>
          <p>
            Si te encuentras en fase de construcción de patrimonio y no necesitas gastar esos dividendos hoy, la versión de acumulación elimina dos fricciones importantes. Por un lado, en numerosos países pospone el pago de impuestos sobre esos dividendos hasta que decidas vender participaciones en el futuro, permitiendo que ese dinero siga generando interés compuesto. Por otro lado, te ahorra comisiones y trabajo manual al evitar que tengas que reinvertir pagos pequeños cada pocos meses.
          </p>
          <p>
            Al comparar dos ETFs que replican el mismo índice, conviene mirar más allá del TER anunciado y revisar la <strong>Tracking Difference</strong> (diferencia de seguimiento real). Este dato compara la rentabilidad neta que entregó el ETF frente al rendimiento exacto del índice durante varios años. A veces un ETF con TER del 0.15 % logra una Tracking Difference más favorable que otro con 0.12 % gracias a una gestión más eficiente de retenciones fiscales o ingresos por préstamo de valores controlados.
          </p>

          <FormulaCard
            title="Coste real efectivo de un ETF: TER + Tracking Difference"
            formula="Coste real frente al índice = Rentabilidad del índice − Rentabilidad neta del ETF"
            variables={[
              { symbol: 'TER', label: 'Comisión anual fija publicada en la ficha KID del fondo' },
              { symbol: 'TD', label: 'Tracking Difference histórica media (incluye TER, retenciones y eficiencia operativa)' },
            ]}
            example={{
              title: 'Comparativa real entre dos fondos sobre el mismo índice global',
              inputs: ['Índice anual: 8.00 %', 'ETF A: TER 0.12 %, entrega 7.92 %', 'Fondo B: TER 0.18 %, entrega 7.80 %'],
              calculation: 'Coste real ETF A = 8.00 % − 7.92 % = 0.08 % (TD negativa favorable de -0.04 %)\nCoste real Fondo B = 8.00 % − 7.80 % = 0.20 %',
              result: 'ETF A ahorra 0.12 % adicional cada año frente al Fondo B',
            }}
            takeaway="El TER es la etiqueta de precio; la Tracking Difference histórica te muestra la factura real tras todos los ajustes operativos."
            accentColor="emerald"
          />

          <ScenarioCompareCard
            title="Acumulación (Acc) vs Distribución (Dist) en etapa de ahorro"
            subtitle="Diferencia práctica cuando todavía aportas mensualmente y tu meta está a más de 10 años."
            accentColor="emerald"
            scenarios={[
              {
                label: 'ETF de Acumulación (Acc)',
                badge: 'Etapa acumulativa',
                tone: 'emerald',
                metrics: [
                  { label: 'Reinversión', value: '100 % automática' },
                  { label: 'Peaje fiscal anual', value: 'Diferido (según país)' },
                  { label: 'Comisión al reinvertir', value: '$0' },
                ],
                summary: 'Cada dividendo trabaja desde el primer día dentro del fondo sin intervención manual ni retenciones innecesarias.'
              },
              {
                label: 'ETF de Distribución (Dist)',
                badge: 'Etapa de rentas',
                tone: 'slate',
                metrics: [
                  { label: 'Reinversión', value: 'Manual en bróker' },
                  { label: 'Peaje fiscal anual', value: 'Retención inmediata (15–30 %)' },
                  { label: 'Uso recomendado', value: 'Cobro de rentas al retirarse' },
                ],
                summary: 'Útil cuando ya vives de tu patrimonio y deseas recibir flujo periódico sin vender participaciones.'
              }
            ]}
            takeaway="Confirma siempre las normas fiscales de tu país de residencia: en algunos territorios los dividendos acumulados tienen tratamiento específico."
          />

          <MythVsEvidenceCard
            title="Elegir ETFs de alto dividendo por ilusión de «sueldo extra» mientras aún ahorras"
            mythLabel="Sesgo mental frecuente"
            myth="Comprar ETFs enfocados exclusivamente en alto dividendo durante tus años laborales porque «ver entrar efectivo cada trimestre se siente como dinero gratis»."
            consequence="El dividendo se descuenta del precio de la acción el día del reparto, genera impuestos cada año y suele concentrar tu cartera en sectores maduros de menor crecimiento."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Enfocarse en el retorno total (revalorización + dividendos reinvertidos) mediante índices amplios de acumulación durante la fase de ahorro."
            explanation="El dividendo no crea dinero de la nada: transfiere valor desde el balance de la empresa hacia tu cuenta bancaria pasando antes por hacienda."
            source="Miller & Modigliani (Dividend Irrelevance Principle) / Vanguard Research"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "¿En qué etapa de tu vida financiera cobra sentido utilizar un ETF de distribución o programar ventas periódicas de participaciones?"
            ]}
            solutionText="En la etapa de retiro o de disfrute de rentas, cuando ya dejaste de aportar dinero nuevo y deseas complementar tu pensión o tus ingresos con un flujo periódico previsible. Incluso entonces, muchos inversores mantienen fondos de acumulación y venden únicamente la fracción exacta que necesitan cada año para controlar con precisión su base imponible."
            solutionExplanation="Separar claramente fase de acumulación y fase de consumo evita pagar impuestos adelantados que frenan el interés compuesto."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Fundamentos ETF"
            question="¿Qué identificador único garantiza que estás mirando exactamente el ETF correcto sin confundirlo por bolsa o apodo?"
            options={[
              "El código ISIN de 12 caracteres (junto con revisar TER y ficha KID)",
              "Solo las primeras 3 letras del nombre comercial",
              "El color del logo de la gestora",
              "La tasa de inflación anual"
            ]}
            correctIndex={0}
            explanation="Correcto: el ISIN identifica inequívocamente cada fondo y clase."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-05" accentColor="emerald" objective="Diferencias acumulación y distribución minimizando fricción fiscal." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Construcción de Cartera y Aportes</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: índices mundiales, renta fija, bróker regulado, DCA y rebalanceo.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="diversificacion-global" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <LineChart className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Diversificación global: S&amp;P 500, MSCI World y FTSE All-World
          </h2>
          <p>
            Nadie sabe qué potencia económica liderará los mercados bursátiles dentro de veinte años. A finales de los años ochenta, Japón representaba más del 40 % de la bolsa mundial y parecía imparable; durante las tres décadas siguientes su mercado apenas avanzó mientras Estados Unidos y otras economías crecían con fuerza. Apostar todo tu patrimonio a un solo país introduce un riesgo geopolítico y económico innecesario que puedes eliminar con un único índice global.
          </p>
          <p>
            En educación financiera indexada destacan tres grandes referencias. El <strong>S&amp;P 500</strong> agrupa a las 500 mayores empresas cotizadas de Estados Unidos, muchas con ingresos internacionales pero concentradas en una única jurisdicción. El <strong>MSCI World</strong> amplía la cobertura a unas 1,400 compañías de 23 países desarrollados (Estados Unidos, Europa occidental, Japón, Canadá y Australia). Por último, el <strong>FTSE All-World</strong> y el <strong>MSCI ACWI</strong> suman tanto países desarrollados como mercados emergentes (India, Taiwán, China, Brasil, México) en una sola participación.
          </p>
          <p>
            Para la inmensa mayoría de ahorradores que buscan sencillez y eficacia, un solo ETF que replique FTSE All-World o MSCI ACWI —o bien combinar MSCI World (~88–90 %) con un ETF de Mercados Emergentes (~10–12 %)— captura prácticamente todo el crecimiento empresarial mundial invertible. Si en el futuro cambia el liderazgo económico entre regiones, el propio índice ajustará sus pesos automáticamente por capitalización bursátil sin que debas acertar pronósticos macroeconómicos.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Índice</th>
                  <th className="px-4 py-3 font-bold">Cobertura geográfica</th>
                  <th className="px-4 py-3 font-bold">Empresas aprox.</th>
                  <th className="px-4 py-3 font-bold">Peso EE. UU. aprox.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">S&amp;P 500</td>
                  <td className="px-4 py-3 text-slate-700">Grandes compañías de EE. UU.</td>
                  <td className="px-4 py-3 text-slate-600">~500</td>
                  <td className="px-4 py-3 text-slate-600">100 %</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">MSCI World</td>
                  <td className="px-4 py-3 text-slate-700">23 economías desarrolladas globales</td>
                  <td className="px-4 py-3 text-slate-600">~1,400</td>
                  <td className="px-4 py-3 text-slate-600">~68–72 %</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">FTSE All-World / MSCI ACWI</td>
                  <td className="px-4 py-3 text-slate-700">Desarrollados + mercados emergentes</td>
                  <td className="px-4 py-3 text-slate-600">~3,000–3,700</td>
                  <td className="px-4 py-3 text-slate-600">~60–64 %</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Concentrar sueldo, vivienda e inversiones en tu mismo país (Home Bias)"
            mythLabel="Sesgo de familiaridad"
            myth="Invertir el 100 % de tus ahorros únicamente en las cinco grandes empresas de tu bolsa nacional porque «son marcas que ves todos los días en la calle»."
            consequence="Si tu país entra en una recesión local o crisis cambiaria, golpeará tu empleo, el valor de tu vivienda y tus inversiones bursátiles exactamente al mismo tiempo."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Diversificar tus inversiones financieras a escala global desvincula tu patrimonio de la suerte económica de un único mercado doméstico."
            explanation="Tu capital humano (tu salario futuro) ya está altamente expuesto a tu país; tu capital financiero sirve precisamente para equilibrar esa concentración."
            source="Vanguard Research — Global Equity Investing & Home Bias"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "¿Qué diferencia clave separa al índice MSCI World del índice FTSE All-World / MSCI ACWI y por qué conviene conocerla antes de comprar?"
            ]}
            solutionText="MSCI World invierte exclusivamente en países desarrollados (EE. UU., Europa, Japón, Canadá, Australia), dejando fuera a las economías emergentes. En cambio, FTSE All-World y MSCI ACWI incorporan alrededor de un 10 % en mercados emergentes (como India, Taiwán, China, Brasil o Corea/México según metodología), ofreciendo una exposición mundial completa en un solo ETF."
            solutionExplanation="Conocer la cobertura exacta evita duplicar regiones o creer que compras el planeta entero cuando falta una parte relevante."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-06" accentColor="emerald" objective="Comprendes la cobertura de los principales índices mundiales." />

          {/* CAP 7 */}
          <h2 id="renta-variable-fija" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Renta variable vs renta fija (bonos) según tu tolerancia real
          </h2>
          <p>
            Cuando los mercados llevan dos años seguidos en verde, casi cualquier persona afirma tener una tolerancia al riesgo altísima y se siente tentada de poner el 100 % en renta variable. La tolerancia real solo se descubre cuando abres tu cuenta en medio de una crisis y ves que tu saldo ha retrocedido un 30 % en pocos meses mientras los informativos anuncian el fin del ciclo económico. Si ese susto te lleva a vender en el mínimo, una cartera teóricamente «más rentable» te habrá hecho ganar menos que una moderada que sí hubieras mantenido.
          </p>
          <p>
            Aquí entra el papel fundamental de la <strong>renta fija de alta calidad</strong> (bonos gubernamentales y deuda corporativa de grado de inversión, especialmente de duración corta o media entre 1 y 7 años). Los bonos no están ahí para competir en rentabilidad con las acciones, sino para actuar como frenos de seguridad: amortiguan la caída total de tu patrimonio, te permiten dormir tranquilo y te entregan reserva lista para comprar acciones baratas cuando toque rebalancear.
          </p>
          <p>
            Una regla práctica muy útil antes de fijar tu mezcla es la llamada «prueba de la almohada»: multiplica el importe que vas a invertir por la caída histórica posible de tu porcentaje en bolsa (aproximadamente -35 % a -40 % en una crisis severa). Si ver esa cifra en negativo en tu pantalla te quitaría el sueño o te empujaría a cambiar de plan, reduce el peso en acciones de 100 % a 80/20, 60/40 o 40/60 hasta encontrar un punto de equilibrio sostenible durante décadas.
          </p>

          <ScenarioCompareCard
            title="Comparativa de carteras modelo según tolerancia a la volatilidad"
            subtitle="Comportamiento orientativo en una crisis bursátil severa donde las acciones caen -35 % y los bonos cortos permanecen planos."
            accentColor="emerald"
            scenarios={[
              {
                label: 'Crecimiento (80/20)',
                badge: 'Horizonte ≥ 15 años',
                tone: 'emerald',
                metrics: [
                  { label: 'Renta Variable', value: '80 % Global' },
                  { label: 'Renta Fija', value: '20 % Bonos cortos/medios' },
                  { label: 'Caída aprox. en crisis', value: '-28 % temporal' },
                ],
                summary: 'Motor de crecimiento potente con un amortiguador moderado para rebalancear en caídas.'
              },
              {
                label: 'Equilibrada (60/40)',
                badge: 'Estándar clásico',
                tone: 'indigo',
                metrics: [
                  { label: 'Renta Variable', value: '60 % Global' },
                  { label: 'Renta Fija', value: '40 % Bonos calidad' },
                  { label: 'Caída aprox. en crisis', value: '-21 % temporal' },
                ],
                summary: 'Balance probado entre crecimiento por encima de la inflación y serenidad emocional.'
              },
              {
                label: 'Conservadora (40/60)',
                badge: 'Baja volatilidad',
                tone: 'slate',
                metrics: [
                  { label: 'Renta Variable', value: '40 % Global' },
                  { label: 'Renta Fija', value: '60 % Bonos cortos/medios' },
                  { label: 'Caída aprox. en crisis', value: '-14 % temporal' },
                ],
                summary: 'Prioriza estabilidad del patrimonio para horizontes intermedios o perfiles muy cautelosos.'
              }
            ]}
            takeaway="La mejor cartera no es la que luce más alta en un simulador, sino la que eres capaz de mantener sin vender durante una recesión."
          />

          <MythVsEvidenceCard
            title="Asumir que «renta fija» significa que nunca puede bajar de precio"
            mythLabel="Malentendido común"
            myth="Comprar ETFs de bonos a 25 o 30 años pensando que, por llamarse renta fija, su cotización jamás puede caer en negativo."
            consequence="Cuando los bancos centrales suben los tipos de interés rápidamente (como ocurrió en 2022), los bonos de duración muy larga pueden caer entre un -20 % y un -35 %."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Para estabilizar tu cartera frente a caídas de bolsa y subidas de tipos, prioriza bonos de alta calidad crediticia con duración corta o media (1 a 7 años) o letras del Tesoro."
            explanation="El precio de un bono se mueve en sentido inverso a los tipos de interés; cuanto menor es su duración media, menor es su sensibilidad a cambios de tasas."
            source="Vanguard — Bond Duration & Interest Rate Risk Explained"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Si tienes $10,000 en una cartera 70/30 (70 % acciones globales / 30 % bonos cortos) y la bolsa cae un -30 % mientras tus bonos se mantienen estables, ¿cuánto retrocede tu cartera total en dólares y porcentaje?"
            ]}
            solutionText={`• Renta variable: $7,000 × (1 − 0.30) = $4,900 (caída de -$2,100).
• Renta fija: $3,000 sin cambios.
• Nuevo total de cartera: $7,900 → caída total de solo -21 % en lugar de -30 %.
• Bonus estructural: tus bonos ahora pesan el 38 % de la cartera, dándote margen para rebalancear comprando bolsa en descuento.`}
            solutionExplanation="Traducir las caídas porcentuales a dinero real te muestra cómo la renta fija atenúa el impacto psicológico y prepara el rebalanceo."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-07" accentColor="emerald" objective="Ajustas la mezcla de renta variable y fija a tu estómago real." />

          {/* CAP 8 */}
          <h2 id="elegir-broker" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Elegir bróker regulado: custodia, comisiones y seguridad legal
          </h2>
          <p>
            El bróker es el intermediario que ejecuta tus órdenes en bolsa y custodia el registro de tus participaciones. Elegirlo únicamente por una campaña de «acciones gratis» o por una interfaz llamativa en el teléfono móvil puede resultar muy caro a largo plazo. Tu primer filtro debe ser siempre regulatorio: comprueba en el registro público oficial que la entidad está supervisada por un organismo serio y exigible (como SEC/FINRA en EE. UU., CNMV en España, BaFin en Alemania, FCA en Reino Unido o el regulador bursátil equivalente de tu jurisdicción).
          </p>
          <p>
            El segundo requisito irrenunciable es la <strong>propiedad real al contado con cuentas segregadas</strong>. En un bróker regulado de activos reales, tus ETFs están separados legalmente del balance empresarial de la plataforma; si el intermediario quebrase, tus títulos no pueden usarse para pagar a sus acreedores y se transfieren a otro custodio bajo supervisión del regulador. Rechaza de plano cualquier plataforma que te ofrezca «ETFs» empaquetados como CFDs o derivados apalancados.
          </p>
          <p>
            Por último, revisa la seguridad operativa y las tarifas completas: exige autenticación en dos pasos mediante aplicación autenticadora (TOTP) o llave Passkey (evitando depender solo de SMS), comprueba que no existan comisiones de custodia o inactividad escondidas y aprende a lanzar siempre <strong>órdenes limitadas (Limit)</strong> dentro del horario de apertura de la bolsa principal donde cotiza tu ETF para fijar exactamente el precio máximo que aceptas pagar por cada participación.
          </p>

          <ProtocolCard
            title="Protocolo de verificación de bróker y ejecución segura de órdenes"
            subtitle="Revisión previa antes de depositar capital y pasos limpios al comprar tu ETF."
            duration="15 min"
            intensity="Seguridad patrimonial"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Confirmar licencia directa en el registro del regulador oficial',
                detail: 'Busca el nombre legal exacto de la sociedad en SEC/FINRA, CNMV, BaFin, FCA o regulador local; descarta entidades domiciliadas en jurisdicciones opacas sin supervisión real.'
              },
              {
                label: 'Verificar activos reales al contado (cero CFDs)',
                detail: 'Comprueba en la boleta de orden que compras el ETF real con su ISIN y sin apalancamiento (1:1), con custodia segregada.'
              },
              {
                label: 'Auditar tarifas de compraventa, custodia y cambio de divisa (FX)',
                detail: 'Suma comisión por orden + coste de cambio de moneda + posibles tarifas de retiro o traspaso de cartera hacia otra entidad.'
              },
              {
                label: 'Activar 2FA con app autenticadora y cuenta bancaria vinculada única',
                detail: 'Configura TOTP o Passkey y verifica con un depósito y retiro pequeño inicial que el flujo de vuelta a tu banco funciona sin trabas.'
              },
              {
                label: 'Lanzar siempre orden Limitada (Limit) en horario de mercado',
                detail: 'Opera cuando la bolsa principal del ETF esté abierta y fija un precio límite pegado a la cotización actual para evitar deslizamientos (slippage).',
                cue: 'Evita comprar en los primeros 15 minutos tras la apertura o fuera de horario.'
              }
            ]}
            note="Guardar un PDF mensual o anual de tus extractos de posiciones y comprobantes de compra facilita futuras declaraciones fiscales."
          />

          <MythVsEvidenceCard
            title="Invertir a largo plazo comprando CFDs apalancados en lugar de ETFs reales"
            mythLabel="Trampa comercial frecuente"
            myth="Abrir cuenta en una plataforma publicitada como «sin comisiones» que en realidad ofrece réplicas del S&P 500 mediante CFDs con apalancamiento 5x."
            consequence="Pagas intereses diarios de financiación (swap overnight), no eres propietario de las acciones reales y una caída rápida del -20 % puede liquidar por completo tu cuenta."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Comprar exclusivamente ETFs o fondos indexados reales al contado (sin apalancamiento) en brókeres regulados con cuentas segregadas."
            explanation="Los CFDs están diseñados para especulación de muy corto plazo; la mayoría de reguladores obligan a advertir que más del 70 % de cuentas minoristas pierden dinero con ellos."
            source="CNMV / ESMA — Advertencia oficial sobre CFDs minoristas"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Comprueba en la tabla de tarifas de tu bróker candidato tres puntos exactos: (1) si admite 2FA mediante app autenticadora, (2) cuánto cobra por cambio de divisa y (3) si permite traspasar títulos a otro bróker."
            ]}
            solutionText="Si compras ETFs cotizados en dólares desde una cuenta en moneda local o euros, una comisión oculta de cambio de divisa del 0.75 % al 1.50 % en cada compra mensual encarece tu cartera más que el TER de varios años. Optar por ETFs cotizados en tu propia moneda principal (cuando existan con liquidez) o por brókeres con cambio de divisa cercano al 0.02 %–0.15 % protege tu capital desde el primer día."
            solutionExplanation="Una auditoría de tarifas de 10 minutos al abrir la cuenta te ahorra años de comisiones innecesarias."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-08" accentColor="emerald" objective="Evalúas brókeres por regulación real, custodia y costos transparentes." />

          {/* CAP 9 */}
          <h2 id="metodo-dca" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Dollar-Cost Averaging (DCA): aportar cada mes sin predecir picos
          </h2>
          <p>
            Uno de los mayores frenos para el inversor principiante es el miedo a entrar «justo antes de una caída». Esa duda paraliza a miles de personas que se quedan años mirando desde la barrera esperando un desplome que nunca llega al precio exacto que imaginaban, perdiendo mientras tanto dividendos y revalorizaciones acumuladas. El método <strong>Dollar-Cost Averaging (DCA)</strong> elimina el intento de adivinar el mercado sustituyéndolo por una regla mecánica: aportar una cantidad fija el mismo día de cada mes.
          </p>
          <p>
            El DCA convierte las fluctuaciones naturales de la bolsa en un aliado matemático. Imagina que aportas $100 durante tres meses consecutivos en los que el precio de tu ETF pasa de $50 a $25 y luego regresa a $50. En el primer mes compras 2 participaciones, en el mes de caída compras 4 participaciones y en el tercero compras otras 2: acumulas 8 títulos por $300 invertidos. Cuando el precio simplemente vuelve a su punto de partida ($50), tu saldo ya vale $400 gracias a que tu cuota compró más barato durante el bache.
          </p>
          <p>
            Para que este sistema funcione sin desgaste mental, automatiza la transferencia desde tu cuenta bancaria hacia el bróker justo después de cobrar tu salario mensual. Si en algún momento recibes una suma grande puntual (herencia, venta de un bien o bono anual), los estudios históricos muestran que invertir de golpe suele rendir ligeramente mejor en promedio porque el mercado pasa más tiempo subiendo que bajando; no obstante, dividir esa entrada en 3 a 6 tramos mensuales sigue siendo una alternativa excelente si te ayuda a dormir tranquilo y ejecutar el plan sin arrepentimientos.
          </p>

          <ScenarioCompareCard
            title="DCA disciplinado mes a mes vs intentar esperar la «caída perfecta»"
            subtitle="Cómo influye la conducta real de compra durante un ciclo con corrección y rebote."
            accentColor="emerald"
            scenarios={[
              {
                label: 'DCA mensual automático',
                badge: 'Disciplina constante',
                tone: 'emerald',
                metrics: [
                  { label: 'Decisiones emocionales', value: 'Cero (fecha fija)' },
                  { label: 'Compra en caídas', value: 'Automática y más títulos' },
                  { label: 'Tiempo en mercado', value: 'Máximo desde el día 1' },
                ],
                summary: 'Promedia precios de compra a lo largo del ciclo y captura todos los rebotes sin necesidad de predecir noticias.'
              },
              {
                label: 'Esperar caída en efectivo',
                badge: 'Market timing',
                tone: 'rose',
                metrics: [
                  { label: 'Decisiones emocionales', value: 'Constantes cada semana' },
                  { label: 'Riesgo principal', value: 'Quedarse fuera años alcistas' },
                  { label: 'En desplomes reales', value: 'El miedo impide comprar' },
                ],
                summary: 'Quien espera un -20 % suele dudar cuando llega esperando un -40 %, y acaba comprando más caro tras la recuperación.'
              }
            ]}
            takeaway="El tiempo invertido dentro del mercado ha vencido históricamente a casi cualquier intento de adivinar el momento perfecto de entrada."
          />

          <MythVsEvidenceCard
            title="Pausar tus aportes mensuales DCA cuando aparecen malas noticias financieras"
            mythLabel="Error conductual clásico"
            myth="Aportar con entusiasmo cuando los índices marcan máximos históricos y pausar las compras durante 18 meses justo cuando el mercado entra en descuento del -25 %."
            consequence="Terminas comprando exclusivamente a precios altos y te pierdes precisamente los meses de rebaja que construyen gran parte del retorno compuesto futuro."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Mantener la transferencia mensual automática exactamente igual en meses verdes y meses rojos, siempre que tu empleo y fondo de emergencia sigan cubiertos."
            explanation="El mecanismo matemático del DCA solo despliega toda su ventaja si continúas acumulando participaciones durante las correcciones."
            source="Schwab Center for Financial Research — Does Market Timing Work?"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "En el ejemplo de $100 mensuales a precios de $50, $25 y $50, ¿por qué terminaste con $400 tras aportar $300 aunque el mercado regresó exactamente al precio inicial?"
            ]}
            solutionText="Porque tu inversión fija de $100 compró el doble de títulos (4 participaciones) en el mes de caída a $25 que en los meses a $50 (2 participaciones cada uno). Así obtuviste 8 participaciones por $300, reduciendo tu coste medio real a $37.50 por título ($300 ÷ 8), muy por debajo del precio medio aritmético de $41.67."
            solutionExplanation="Para el ahorrador mensual en etapa de acumulación, las caídas temporales son compras en descuento siempre que mantenga sus aportes."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-09" accentColor="emerald" objective="Ejecutas aportes periódicos disciplinados mediante DCA y órdenes Limit." />

          {/* CAP 10 */}
          <h2 id="rebalanceo-cartera" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Rebalanceo anual para controlar riesgo sin operar todos los días
          </h2>
          <p>
            Con el paso de los años, los distintos activos de tu cartera crecen a velocidades diferentes. Si diseñaste una cartera 80 % renta variable global y 20 % renta fija para mantener tu riesgo acotado, un par de años bursátiles muy fuertes pueden empujar tus pesos reales hacia 90/10 sin que hayas tocado nada. En ese punto estás asumiendo más volatilidad de la que decidiste en frío, justo cuando las valoraciones han subido.
          </p>
          <p>
            El <strong>rebalanceo</strong> devuelve tu cartera a sus porcentajes objetivo de manera sistemática y sin emociones. Su objetivo principal no es predecir el futuro, sino controlar el riesgo y obligarte mecánicamente a comprar el activo que se ha quedado rezagado y a no sobreexponerte al que más ha corrido. La vía más limpia desde el punto de vista fiscal y de comisiones mientras sigues ahorrando consiste en <strong>rebalancear con nuevos aportes</strong>: en lugar de vender con ganancias y pagar impuestos, diriges tus cuotas mensuales al bloque que quedó por debajo de su meta.
          </p>
          <p>
            Cuando el tamaño de tu cartera crece y los aportes mensuales ya no bastan para corregir una desviación amplia, conviene combinar una revisión anual fija con <strong>bandas de tolerancia de ±5 puntos porcentuales</strong>. Por ejemplo, en una cartera 80/20 solo vendes o traspasas si la renta variable supera el 85 % o cae por debajo del 75 %. Así evitas operar por ruido semanal y mantienes tus costes e impuestos al mínimo.
          </p>

          <ProtocolCard
            title="Protocolo de rebalanceo anual por bandas (±5 %) sin operar de más"
            subtitle="Revisión tranquila de 20 minutos una vez al año para mantener tu perfil de riesgo intacto."
            duration="20 min / año"
            intensity="1 vez al año"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Fijar una única fecha anual en tu calendario',
                detail: 'Elige un día previsible (por ejemplo, la primera semana de enero o el mes de tu cumpleaños) y evita mirar desviaciones cada semana.'
              },
              {
                label: 'Calcular el peso real de cada bloque',
                detail: 'Divide el valor actual de tu Renta Variable y de tu Renta Fija entre el total invertido para compararlo con tu meta (ej. 80/20 o 60/40).'
              },
              {
                label: 'Aplicar la regla de la banda de ±5 puntos',
                detail: 'Si la desviación es inferior a 5 puntos porcentuales (ej. estás en 83/17 frente a 80/20), no vendas nada: continúa con tus aportes normales.'
              },
              {
                label: 'Priorizar el ajuste con dinero nuevo',
                detail: 'Si superas la banda, dirige tus próximos aportes mensuales al activo infraponderado antes de plantear cualquier venta.'
              },
              {
                label: 'Solo si hace falta, vender o traspasar el exceso exacto',
                detail: 'Si el desvío es grande y tu país permite traspasos sin peaje fiscal (fondos indexados) o cuentas con ventajas fiscales, ejecuta el ajuste exacto hacia tu meta.',
                cue: 'Anota la nueva foto de la cartera en tu hoja anual y cierra el bróker hasta el próximo aporte.'
              }
            ]}
            note="Un rebalanceo anual o por bandas del ±5 % captura casi todo el beneficio de control de riesgo sin generar fricción operativa."
          />

          <MythVsEvidenceCard
            title="Rebalancear vendiendo cada semana tras movimientos de 1 %"
            mythLabel="Exceso de actividad"
            myth="Entrar todos los viernes a vender y recomprar participaciones para clavar exactamente el 80.0 % en acciones y el 20.0 % en bonos."
            consequence="Multiplicas comisiones de corretaje, spreads y peajes fiscales por plusvalías sin mejorar el rendimiento ajustado al riesgo."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Rebalancear únicamente una vez al año o cuando la desviación alcance al menos ±5 puntos porcentuales, priorizando siempre los nuevos aportes mensuales."
            explanation="Estudios de Vanguard sobre frecuencias de rebalanceo confirman que revisar anualmente ofrece resultados casi idénticos al rebalanceo mensual con muchos menos costos e impuestos."
            source="Vanguard Research — Best Practices for Portfolio Rebalancing"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Tu cartera objetivo es 80/20. Tras un desplome bursátil temporal, tu distribución pasa a ser 71 % acciones globales y 29 % bonos. ¿Hacia qué activo diriges tu próximo aporte mensual y por qué?"
            ]}
            solutionText="Diriges el 100 % de tu próximo aporte mensual a comprar Renta Variable (acciones globales), porque ha caído 9 puntos porcentuales por debajo de su meta del 80 %. Si el patrimonio ya es grande y deseas cerrar la brecha por completo, también podrías mover parte del exceso en bonos hacia renta variable."
            solutionExplanation="El rebalanceo sistematiza comprar barato y recortar excesos sin depender de corazonadas ni pronósticos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Cartera y DCA"
            question="¿Cuál es la forma más fiscal y económicamente limpia de rebalancear una cartera 80/20 mientras sigues aportando cada mes?"
            options={[
              "Dirigir tus nuevos aportes mensuales hacia el activo que quedó por debajo de su porcentaje objetivo antes de recurrir a vender",
              "Vender toda la cartera cada viernes",
              "Comprar CFDs apalancados",
              "Cambiar a 10 ETFs superpuestos"
            ]}
            correctIndex={0}
            explanation="Correcto: rebalancear con dinero nuevo evita disparar ventas imponibles y comisiones extras."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-10" accentColor="emerald" objective="Mantienes el nivel de riesgo constante mediante rebalanceo anual." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Psicología, Costos y Defensa</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: caídas reales, divisa, costos ocultos y detección de estafas.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="volatilidad-psicologia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 11. Volatilidad real: caídas del 20-40 % y psicología en crisis
          </h2>
          <p>
            Los mercados de renta variable no recompensan la ausencia de sobresaltos, sino la paciencia para soportarlos. La historia bursátil de más de un siglo muestra un patrón constante: retrocesos del 10 % ocurren casi todos los años, mercados bajistas superiores al 20 % aparecen cada pocos años y crisis profundas del 30 % al 45 % (como 2000–2002, 2008 o marzo de 2020) suceden varias veces durante la vida de cualquier inversor. Esa volatilidad no es una avería del sistema; es el peaje emocional que explica por qué las acciones han rendido más que el efectivo a largo plazo.
          </p>
          <p>
            El verdadero peligro en una crisis no es ver caer tu saldo en pantalla, sino transformar una caída temporal en una pérdida definitiva vendiendo por miedo. Estudios sobre el comportamiento de inversores reales demuestran una brecha sistemática entre lo que rinden los fondos y lo que gana el inversor promedio dentro de esos mismos fondos: gran parte de esa diferencia se debe a entrar con euforia tras años de subidas y salir con pánico cuando los titulares anuncian recesión.
          </p>
          <p>
            La vacuna psicológica se construye antes de que llegue la tormenta, nunca en medio de ella. Dos pilares la sostienen: mantener un fondo de emergencia líquido de 3 a 6 meses que te impida necesitar el dinero invertido en mal momento, y ensayar por anticipado cuánto podría bajar temporalmente tu saldo en moneda real (por ejemplo, ver pasar $10,000 a $6,500 en un -35 %). Cuando ya esperas esa tormenta, dejas de vivirla como una catástrofe y la reconoces como una estación normal del viaje.
          </p>

          <MythVsEvidenceCard
            title="Vender todo tras un -30 % prometiendo «volver cuando esté todo más tranquilo»"
            mythLabel="Reacción de pánico"
            myth="Liquidar tu ETF global en plena caída bursátil pensando que esperarás unos meses a que mejoren las noticias económicas para recomprar sin sustos."
            consequence="Consolidar pérdidas reales y quedar fuera durante los días de mayor rebote, que históricamente se concentran pegados a los momentos de máximo pesimismo."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Apoyarte en tu fondo de emergencia intacto, reducir la frecuencia con que miras cotizaciones y ceñirte a tu Política de Inversión Personal escrita en frío."
            explanation="Los mercados se anticipan meses a las buenas noticias económicas; cuando el ambiente vuelve a sentirse cómodo, los precios suelen haber recuperado gran parte del terreno."
            source="J.P. Morgan Guide to the Markets — Impact of Missing Best Days"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Si al hacer la prueba mental de ver caer temporalmente tu patrimonio un -35 % sabes con honestidad que sentirías el impulso de vender, ¿qué ajuste preventivo conviene hacer hoy en tu asignación?"
            ]}
            solutionText="Reducir tu peso en renta variable antes de invertir más, pasando de un 100 % o 80/20 hacia una mezcla 60/40 o 50/50 con renta fija de corta/media duración. Así acotas la caída temporal estimada en una crisis severa cerca de -17 % a -21 % en lugar de -35 %."
            solutionExplanation="Dormir tranquilo con una cartera 60/40 mantenida durante 20 años supera siempre a una 100 % acciones abandonada en la primera recesión."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-11" accentColor="emerald" objective="Anticipas caídas normales de mercado para evitar ventas emocionales." />

          {/* CAP 12 */}
          <h2 id="riesgo-divisa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Globe className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Riesgo divisa (USD, EUR, moneda local) en inversiones globales
          </h2>
          <p>
            Una confusión muy habitual entre inversores principiantes consiste en creer que el riesgo cambiario depende de la moneda en la que se muestra el precio del ETF en la pantalla del bróker. En realidad, el riesgo de divisa nace de los <strong>activos subyacentes y los ingresos de las empresas que contiene el fondo</strong>. Un ETF del S&amp;P 500 cotizado en euros en Fráncfort y el mismo ETF cotizado en dólares en Londres tienen exactamente la misma exposición económica al dólar estadounidense si ninguno lleva cobertura cambiaria.
          </p>
          <p>
            A la hora de decidir si cubrir o no la divisa (etiqueta <em>Hedged</em>), conviene tratar por separado la renta variable y la renta fija. En <strong>renta variable global a 15–20 años</strong>, la mayoría de guías educativas desaconsejan pagar cobertura cambiaria: añade un coste anual recurrente (tanto en TER más alto como en diferencial de tipos de interés) y las grandes multinacionales ya facturan en decenas de monedas, actuando incluso como escudo natural si vives en una moneda históricamente más volátil frente al dólar o el euro.
          </p>
          <p>
            El criterio opuesto se aplica a la <strong>renta fija estabilizadora y a tu fondo de emergencia</strong>. Como ese dinero existe precisamente para dar certidumbre y estabilidad en los gastos de tu vida cotidiana, conviene mantenerlo en tu moneda de gasto (o en una divisa fuerte estable si tu moneda local sufre inflación crónica elevada), utilizando fondos de bonos globales cubiertos a tu moneda si inviertes en deuda internacional.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Bloque de cartera</th>
                  <th className="px-4 py-3 font-bold">Enfoque habitual de divisa</th>
                  <th className="px-4 py-3 font-bold">Motivo principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Fondo de emergencia</td>
                  <td className="px-4 py-3 text-slate-700">Tu moneda de gasto (o divisa fuerte líquida)</td>
                  <td className="px-4 py-3 text-slate-600">Cero incertidumbre al pagar facturas inmediatas</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Renta Fija (bonos)</td>
                  <td className="px-4 py-3 text-slate-700">Moneda local o bonos globales <em>Hedged</em></td>
                  <td className="px-4 py-3 text-slate-600">Evita que la volatilidad cambiaria anule la calma del bono</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Renta Variable Global</td>
                  <td className="px-4 py-3 text-slate-700">Sin cobertura (<em>Unhedged</em>) a largo plazo</td>
                  <td className="px-4 py-3 text-slate-600">Ahorra coste anual de cobertura y diversifica divisas productivas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Pagar un ETF de acciones cubierto (EUR-Hedged) pensando que evita caídas de bolsa"
            mythLabel="Confusión frecuente"
            myth="Elegir una versión con cobertura cambiaria (Hedged) de un ETF bursátil creyendo que protege tu dinero cuando se desploman las acciones."
            consequence="Asumes una comisión anual superior y el coste oculto del diferencial de tipos de interés, pero si el índice accionario cae un 25 %, tu ETF cubierto cae igualmente cerca de un 25 %."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Distinguir siempre riesgo de mercado de riesgo cambiario: reserva la cobertura de divisa para la parte estabilizadora de bonos, no para la renta variable a décadas."
            explanation="El hedge cambiario solo neutraliza la oscilación entre monedas, nunca la volatilidad empresarial ni los ciclos bajistas bursátiles."
            source="Vanguard Research — To Hedge or Not to Hedge (Equity vs Bonds)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "¿En qué moneda conviene guardar tu fondo de emergencia y tu tramo conservador de renta fija, y qué diferencia hay frente a tu tramo de acciones globales?"
            ]}
            solutionText="Tu fondo de emergencia y tu renta fija estabilizadora deben estar alineados con la moneda en la que pagas alquiler, comida e impuestos (o en moneda fuerte de reserva si resides en un país con alta inflación cambiaria). En cambio, tu renta variable global a ≥ 10 años puede permanecer sin cobertura cambiaria para evitar pagar costes extra de hedge durante décadas."
            solutionExplanation="Alinear la moneda del dinero cercano con tus gastos reales evita sorpresas de tipo de cambio justo cuando necesitas liquidez."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-12" accentColor="emerald" objective="Comprendes cómo opera el riesgo cambiario en acciones vs bonos." />

          {/* CAP 13 */}
          <h2 id="costos-ocultos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Costos ocultos: comisiones, spread, cambio de divisa y rotación
          </h2>
          <p>
            Muchos brókeres modernos anuncian «0 % de comisión de compraventa» en letras gigantes, pero ninguna plataforma opera gratis. Cuando la tarifa explícita desaparece, conviene examinar con lupa cuatro costos discretos que erosionan tu rentabilidad sin aparecer destacados en portada: el margen inflado al cambiar de divisa (spread FX), la diferencia entre precio de compra y venta (spread Bid/Ask) al operar fuera de horario principal, las comisiones de custodia o inactividad y los impuestos innecesarios por rotar cartera con demasiada frecuencia.
          </p>
          <p>
            Otro error habitual ocurre con las comisiones mínimas fijas por orden. Si un bróker sólido cobra un mínimo de $3 por operación y tú inviertes $60 cada mes, estás regalando un 5 % inmediato antes siquiera de empezar a participar del mercado. En ese escenario, la solución práctica es sumamente sencilla: acumulas tu ahorro en una cuenta líquida y lanzas una compra cada trimestre ($180–$300) o eliges una tarifa proporcional baja para mantener el coste total de entrada por debajo del 0.3 %–0.5 %.
          </p>
          <p>
            Cuidar cada décima porcentual no es tacañería, sino matemática aplicada. Entre el TER, el spread de ejecución, el cambio de divisa y la rotación fiscal, un inversor descuidado puede perder fácilmente entre un 1 % y un 2 % anual sin darse cuenta; un inversor ordenado que agrupa órdenes, usa órdenes limitadas en horario de mercado y mantiene sus ETFs durante décadas retiene ese margen íntegramente para su futuro.
          </p>

          <FormulaCard
            title="Regla de eficiencia de entrada: coste porcentual por orden"
            formula="Coste real de entrada (%) = [ (Comisión fija + Coste FX) ÷ Importe invertido ] × 100"
            variables={[
              { symbol: 'Comisión fija', label: 'Tarifa mínima que cobra tu bróker por ejecutar cada compra' },
              { symbol: 'Coste FX', label: 'Comisión o margen oculto por convertir tu moneda (si aplica)' },
              { symbol: 'Importe', label: 'Dinero total destinado a esa compra concreta' },
            ]}
            example={{
              title: 'Comparativa con tarifa fija de $3 por orden',
              inputs: ['Compra pequeña: $100', 'Compra agrupada trimestral: $600', 'Comisión fija: $3'],
              calculation: 'Con $100: ($3 ÷ $100) × 100 = 3.00 % perdido al entrar\nCon $600: ($3 ÷ $600) × 100 = 0.50 % de coste de entrada',
              result: 'Agrupar cada 2–3 meses recorta el coste de entrada en 6 veces',
            }}
            takeaway="Mantén siempre el coste total por compra (comisión + cambio de divisa) idealmente ≤ 0.3 %–0.5 % del importe invertido."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Aportar $50 cada semana pagando $2.50 fijos en comisiones"
            mythLabel="Fricción silenciosa"
            myth="Comprar participaciones cada viernes con montos muy pequeños sin revisar la tarifa mínima del bróker ni el margen de conversión de divisa."
            consequence="Pagas un peaje del 5 % instantáneo en cada operación, destruyendo prácticamente toda la rentabilidad esperada de los primeros meses."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Calcular siempre el porcentaje real de comisión respecto al importe: si hay tarifa mínima fija, agrupa aportes de forma mensual, bimestral o trimestral para mantener el gasto ≤ 0.5 %."
            explanation="La frecuencia óptima de compra equilibra disciplina DCA con eficiencia en comisiones de ejecución."
            source="Bogleheads Wiki — Expense Ratios & Transaction Costs"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Si tu bróker regulado cobra un mínimo fijo de $2 por cada compra de ETF, ¿cuál es el importe mínimo que conviene reunir por orden para mantener la comisión ≤ 0.5 %?"
            ]}
            solutionText="Divide la comisión fija entre el porcentaje máximo aceptado en decimal: $2 ÷ 0.005 = $400 por orden. Si ahorras $200 al mes, comprar cada dos meses ($400) cumple tu techo del 0.5 % sin renunciar a la constancia; alternativamente puedes comparar otro bróker regulado con tarifa proporcional cercana al 0.1 % o planes de inversión automatizados sin comisión mínima."
            solutionExplanation="Una división rápida antes de configurar tu calendario de aportes evita regalar rentabilidad en microoperaciones."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Costos y Volatilidad"
            question="¿Qué pasa si aportas $40 mensuales en un bróker que cobra $4 mínimos fijos por operación?"
            options={[
              "Pierdes el 10 % de cada aporte solo en comisión de entrada; conviene agrupar trimestralmente o cambiar a tarifa proporcional baja",
              "Ganas 10 % extra por interés compuesto",
              "Eliminas la volatilidad de la bolsa",
              "Mejoras el Tracking Difference"
            ]}
            correctIndex={0}
            explanation="Correcto: vigilar el porcentaje real de comisión respecto al monto invertido es esencial."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-13" accentColor="emerald" objective="Identificas y recortas costos invisibles en comisiones, FX y spread." />

          {/* CAP 14 */}
          <h2 id="alertas-fraude" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Señales de alerta ante estafas y promesas de retorno garantizado
          </h2>
          <p>
            El mayor peligro para el patrimonio de un pequeño ahorrador no es una caída pasajera de los mercados indexados, sino perder el 100 % de sus ahorros en fraudes financieros disfrazados de tecnología moderna. Cada año aparecen nuevos envoltorios —«bots de inteligencia artificial», «arbitraje automático», «clubes privados de señales» o «mentores» que muestran pantallas de ganancias— pero el mecanismo subyacente casi siempre repite el mismo esquema piramidal o de apropiación directa.
          </p>
          <p>
            Existe una brújula matemática infalible para descartar estafas en menos de diez segundos: en finanzas reales, <strong>mayor rendimiento esperado exige siempre aceptar mayor incertidumbre temporal</strong>. La única rentabilidad cercana a «sin riesgo» es la que ofrecen los bonos soberanos cortos del banco central correspondiente (alrededor del 2 % al 5 % anual según moneda y ciclo económico), nunca un 8 % o 10 % mensual garantizado. Si alguien descubriera un algoritmo capaz de generar un 10 % mensual sin riesgo, en pocos años compraría el planeta entero sin necesidad de captar depósitos por Telegram.
          </p>
          <p>
            Proteger tu dinero exige adoptar una regla de higiene absoluta: desconfía de cualquier contacto no solicitado en redes sociales, ignora presiones de urgencia («la plaza cierra hoy»), verifica personalmente el registro de la entidad en el listado público de tu regulador financiero y consulta siempre las listas de advertencias de chiringuitos financieros antes de transferir un solo céntimo.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Bandera roja (Alerta)</th>
                  <th className="px-4 py-3 font-bold">Realidad financiera</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">«10 % mensual garantizado sin riesgo»</td>
                  <td className="px-4 py-3 text-slate-700">Imposible matemáticamente en finanzas reales → esquema Ponzi</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Grupo privado de Telegram + prisa</td>
                  <td className="px-4 py-3 text-slate-700">Ingeniería social y manipulación pump-and-dump</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">No aparece en ningún regulador oficial</td>
                  <td className="px-4 py-3 text-slate-700">Si desaparecen con tus fondos no hay protección ni reclamo</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Piden pagar «impuestos previos» para retirar</td>
                  <td className="px-4 py-3 text-slate-700">Táctica clásica de doble estafa; jamás envíes más dinero</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Protocolo antifraude de 60 segundos antes de transferir dinero"
            subtitle="Filtro rápido para proteger tus ahorros frente a chiringuitos y estafas digitales."
            duration="60 s"
            intensity="Filtro crítico"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Comprobar si prometen rentabilidad fija alta o «garantizada»',
                detail: 'Cualquier oferta superior a los tipos de deuda pública corta anunciada como segura o mensual garantizada queda descartada al instante.'
              },
              {
                label: 'Buscar la entidad en el registro oficial del regulador nacional',
                detail: 'Verifica directamente en CNMV, SEC, FINRA, FCA o la comisión de valores de tu país, así como en su lista pública de entidades no autorizadas.'
              },
              {
                label: 'Verificar que el dinero va a una cuenta a tu nombre en entidad supervisada',
                detail: 'Nunca transfieras fondos a cuentas personales de terceros, billeteras desconocidas ni plataformas instaladas desde enlaces enviados por mensajería.'
              },
              {
                label: 'Detectar presión artificial o captación multinivel',
                detail: 'Si el modelo premia traer amigos con bonos o exige ingresar hoy mismo bajo amenaza de perder una «oportunidad única», cierra la conversación y bloquea.'
              }
            ]}
            note="Ningún regulador ni bróker legítimo te pedirá jamás transferir dinero adicional desde fuera para «desbloquear» un retiro."
          />

          <MythVsEvidenceCard
            title="Depositar ahorros en plataformas recomendadas por desconocidos o «mentores» sin licencia"
            mythLabel="Trampa de ingeniería social"
            myth="Transferir saldo o criptomonedas a una app desconocida porque un perfil en redes mostró capturas de beneficios diarios y te guió amablemente por chat."
            consequence="El panel de la app muestra ganancias ficticias; cuando intentas retirar, bloquean la cuenta y exigen pagos sucesivos de «tasas» o «impuestos» hasta vaciar tus ahorros."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Invertir exclusivamente mediante intermediarios inscritos en reguladores oficiales verificables y comprobar siempre la URL exacta sin seguir enlaces de mensajes directos."
            explanation="Comprobar el registro del regulador oficial tarda menos de un minuto y previene las pérdidas irreversibles más graves en finanzas personales."
            source="SEC Investor.gov — How to Avoid Fraud / CNMV Advertencias"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Aplica el protocolo antifraude ante esta oferta hipotética: «Bot automático de arbitraje con 8 % mensual garantizado, sin riesgo de pérdida y bono del 15 % por cada amigo invitado»."
            ]}
            solutionText="Descarte inmediato por acumulación de 4 banderas rojas críticas: (1) rentabilidad mensual fija matemáticamente inviable (8 % mensual compuesto supera el 150 % anual), (2) promesa explícita de «sin riesgo», (3) caja negra automatizada no auditable y (4) estructura de captación multinivel para sostener pagos con dinero de nuevos entrantes."
            solutionExplanation="Reconocer el patrón en segundos protege años de esfuerzo ahorrador mejor que cualquier estrategia de mercado."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-14" accentColor="emerald" objective="Detectas esquemas fraudulentos al instante verificando regulación y riesgo." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Plan Personal a Largo Plazo</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: redactar tu IPS de 1 página y mantener constancia tranquila.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="politica-ips" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Tu Política de Inversión Personal (IPS) y repaso anual simple
          </h2>
          <p>
            Llegado a este punto ya dispones de todas las piezas técnicas que necesita un inversor indexado: horizonte temporal claro, vehículos diversificados de bajo coste, control de comisiones ocultas, disciplina mensual DCA y protección frente a fraudes. El último eslabón es el que mantiene unido el sistema durante veinte años: redactar tu <strong>Política de Inversión Personal (IPS, Investment Policy Statement)</strong> en una sola hoja mientras estás sereno y con la mente fría.
          </p>
          <p>
            Tu IPS funciona como un contrato contigo mismo para los momentos en que las emociones aprietan, tanto si el mercado cae un 30 % y cunde el pesimismo como si un sector de moda duplica su precio y sientes miedo a quedarte fuera. En esa hoja quedan fijados tus prerrequisitos de seguridad, tu horizonte, tus porcentajes objetivo, los ISIN exactos de tus dos o tres fondos núcleo, el día del mes en que aportas y tu regla expresa de no vender en pánico.
          </p>
          <p>
            Una vez puesta en marcha, la inversión indexada bien diseñada resulta deliberadamente tranquila y casi aburrida. En lugar de consumir horas cada semana siguiendo comentarios bursátiles, dedicas 30 minutos una vez al año a revisar tu IPS, comprobar si la asignación se desvió más de ±5 puntos, actualizar tus aportes si subieron tus ingresos y devolver tu atención a tu carrera profesional, tu familia y tu salud.
          </p>

          <ProtocolCard
            title="Ritual anual de revisión de cartera e IPS (30 minutos)"
            subtitle="Agenda única anual para mantener tu estrategia alineada sin caer en el exceso de operativa."
            duration="30 min / año"
            intensity="Revisión anual"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Confirmar que el fondo de emergencia sigue cubriendo 3–6 meses de gastos',
                detail: 'Si tus gastos familiares subieron durante el año, ajusta primero tu colchón líquido antes de aumentar el aporte bursátil.'
              },
              {
                label: 'Revisar pesos reales frente a tu asignación objetivo en la IPS',
                detail: 'Comprueba si la renta variable y la renta fija siguen dentro de tu banda de ±5 puntos porcentuales y rebalancea solo si corresponde.'
              },
              {
                label: 'Auditar comisiones TER y extractos fiscales del ejercicio',
                detail: 'Descarga el resumen anual del bróker, verifica que no han cambiado tarifas y archiva comprobantes de compras para tu contabilidad.'
              },
              {
                label: 'Actualizar el importe mensual DCA si crecieron tus ingresos',
                detail: 'Aplica una regla sencilla (por ejemplo, destinar la mitad de cada aumento neto al ahorro indexado) y confirma si tu horizonte se acercó a la meta.'
              }
            ]}
            note="La constancia anual supera con holgura a la hiperactividad diaria en inversión de largo plazo."
          />

          <EditorialTemplateCard
            title="Plantilla de Política de Inversión Personal (IPS) en 1 página"
            category="Documento rector personal"
            accentColor="emerald"
            template={`POLÍTICA DE INVERSIÓN PERSONAL (IPS)
Fecha de redacción / revisión: [dd/mm/aaaa]

1. PRERREQUISITOS DE SEGURIDAD
- Deudas de consumo o tarjeta de tasa alta: $0.
- Fondo de emergencia líquido: [X] meses de gastos esenciales en [Entidad/Cuenta].

2. OBJETIVO Y HORIZONTE
- Meta principal: [Complemento de retiro / Independencia financiera / Patrimonio a largo plazo].
- Horizonte mínimo del capital invertido: [≥ 15 años].

3. ASIGNACIÓN OBJETIVO Y VEHÍCULOS (1 a 3 fondos núcleo)
- [80 %] Renta Variable Global (Acc) — ISIN: [completar] — TER: [≤ 0.22 %].
- [20 %] Renta Fija calidad duración corta/media — ISIN: [completar] — TER: [≤ 0.20 %].

4. REGLAS DE APORTE (DCA) Y EJECUCIÓN
- Importe mensual automático: [$ / €] cada día [5] del mes tras cobrar.
- Tipo de orden: siempre Orden Limitada (Limit) en horario de mercado abierto.

5. REGLAS DE REBALANCEO Y CRISIS
- Revisión programada: 1 vez al año en [Enero], banda de tolerancia ±5 puntos.
- Prioridad de rebalanceo: dirigir nuevos aportes al bloque infraponderado.
- Cláusula de crisis: PROHIBIDO vender renta variable por caídas de mercado o titulares alarmistas; solo cambio esta IPS si cambia mi horizonte vital o situación familiar real.`}
            usageTip="Guárdala impresa o en tu carpeta financiera personal y reléela obligatoriamente antes de hacer cualquier modificación a tu cartera."
          />

          <MythVsEvidenceCard
            title="Cambiar de estrategia cada 6 meses persiguiendo el sector de moda"
            mythLabel="Persecución de rentabilidades pasadas"
            myth="Vender tu ETF global diversificado para comprar el ETF temático de moda después de leer que subió un +120 % el último año."
            consequence="El conocido «performance chasing» te hace entrar tarde cerca de máximos y salir decepcionado cuando el ciclo rota, rindiendo mucho menos que el índice amplio."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Mantener un núcleo simple de 1 a 3 fondos globales indexados y respetar tu IPS año tras año por encima del ruido mediático."
            explanation="Los fondos temáticos suelen captar la mayor entrada de dinero justo después de su mejor tramo, provocando retornos pobres para el inversor tardío."
            source="Morningstar — Mind the Gap Study (Investor Returns vs Fund Returns)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Copia la plantilla de IPS anterior, rellena tus propios porcentajes y fechas realistas y elige cuál de las 6 hojas prácticas siguientes vas a completar primero hoy."
            ]}
            solutionText="Empieza por la Hoja 1 (Checklist previo de requisitos) para validar que tu colchón líquido y ausencia de deuda cara están resueltos; después completa la Hoja 6 (IPS completa) tras verificar tu horizonte y tolerancia al riesgo con el simulador del Capítulo 3."
            solutionExplanation="Poner tus reglas por escrito en un momento tranquilo es el mejor seguro contra decisiones impulsivas en el futuro."
          />

          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Qué señala inmediatamente una oferta de inversión fraudulenta sin necesidad de ser analista financiero?"
            options={[
              "Prometer rentabilidades fijas altas mensuales 'sin riesgo' desde entidades sin registro oficial regulatorio",
              "Explicar claramente volatilidad y posibles caídas del -30 %",
              "Mostrar su código ISIN oficial y comisión TER transparente",
              "Requerir un horizonte largo de 10+ años"
            ]}
            correctIndex={0}
            explanation="Correcto: en mercados legítimos la rentabilidad esperada siempre va acompañada de riesgo y regulación verificable."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-15" accentColor="emerald" objective="Documentas tu Política de Inversión Personal y priorizas simplicidad." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Modelos y Herramientas Educativas de Cartera
          </h2>
          <p>
            A continuación tienes seis hojas de trabajo copiables para llevar cada principio de esta guía a tu propia economía personal sin depender de hojas de cálculo complejas ni tecnicismos innecesarios. Puedes copiarlas directamente a tus notas o documento financiero y actualizarlas una vez al año.
          </p>

          <EditorialTemplateCard
            title="1. Checklist previo de requisitos antes del primer dólar invertido"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`VERIFICACIÓN PREVIA A LA PRIMERA INVERSIÓN
[ ] Cero deudas de tarjetas de crédito o préstamos de consumo con interés > 7 %.
[ ] Fondo de emergencia líquido cubriendo 3 a 6 meses de gastos esenciales.
[ ] Importe destinado a bolsa NO necesario en los próximos ≥ 7–10 años.
[ ] Bróker verificado en registro oficial con custodia segregada, ETFs reales y 2FA.
[ ] Presupuesto mensual equilibrado con capacidad de aporte constante (DCA).`}
            usageTip="Si falta alguno de los dos primeros puntos, destina tu ahorro actual a completarlos antes de comprar tu primer ETF."
          />

          <EditorialTemplateCard
            title="2. Hoja comparativa de coste por comisión TER en 25 años"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`AUDITORÍA DE COMISIONES ANUALES (HORIZONTE 25 AÑOS)
Producto actual / candidato A: ______________________
- Comisión anual TER + custodia: ______ %
- Capital estimado con $10,000 iniciales al 7 % bruto:
  • Con TER 0.15 % (6.85 % neto) → ~$52,390
  • Con TER 1.00 % (6.00 % neto) → ~$42,919 (-$9,471)
  • Con TER 1.90 % (5.10 % neto) → ~$34,681 (-$17,709)

Decisión de mejora:
- Ahorro anual en comisiones al pasar a índice de bajo coste: ______ %
- ¿Existen gastos de salida o peaje fiscal antes de cambiar?: Sí / No`}
            usageTip="Aplica esta misma tabla a cualquier fondo bancario o plan actual revisando el apartado «Gastos corrientes» de su ficha oficial."
          />

          <EditorialTemplateCard
            title="3. Ficha de auditoría y selección de ETF por ISIN"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`FICHA INDIVIDUAL DE EVALUACIÓN DE ETF
Nombre comercial: __________________________________
Código ISIN (12 caracteres): ________________________
Índice replicado: __________________________________
TER anual (meta ≤ 0.25 %): _________ %
Tracking Difference media (3–5 años): _________ %
Patrimonio bajo gestión (meta ≥ $100M): ____________
Método de réplica: [ ] Física completa  [ ] Muestreo  [ ] Sintética (evitar)
Política de dividendos: [ ] Acumulación (Acc)  [ ] Distribución (Dist)
Domicilio fiscal / Divisa de cotización: ___________ / ___________`}
            usageTip="Rellena una ficha por cada fondo de tu cartera (lo habitual son solo 1 a 3 fichas en total)."
          />

          <EditorialTemplateCard
            title="4. Hoja de elección entre carteras modelo (100/0, 80/20, 60/40)"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`SELECCIÓN DE ASIGNACIÓN SEGÚN HORIZONTE Y PRUEBA DE CAÍDA
Capital a invertir: $_______________

Opción A — 1 Fondo Global (100 % RV / 0 % RF)
• Caída típica en crisis severa: -35 % a -45 % → Pérdida temporal aprox.: $_________

Opción B — 2 Fondos Crecimiento (80 % RV / 20 % RF corta)
• Caída típica en crisis severa: -25 % a -32 % → Pérdida temporal aprox.: $_________

Opción C — 2 Fondos Equilibrada (60 % RV / 40 % RF corta/media)
• Caída típica en crisis severa: -18 % a -24 % → Pérdida temporal aprox.: $_________

Mezcla elegida con la que dormiría tranquilo sin vender: ____ % RV / ____ % RF`}
            usageTip="Multiplica tu capital real por cada porcentaje de caída para comprobar tus emociones con cifras tangibles antes de elegir."
          />

          <EditorialTemplateCard
            title="5. Hoja de control de rebalanceo anual por bandas (±5 %)"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`CONTROL ANUAL DE REBALANCEO — AÑO [20__]
Meta definida en IPS: ____ % Renta Variable / ____ % Renta Fija
Banda de tolerancia: ±5 puntos porcentuales

Valor actual Renta Variable: $___________ → Peso real: _____ %
Valor actual Renta Fija:     $___________ → Peso real: _____ %
Total cartera invertida:     $___________

Desviación respecto a la meta: _____ puntos porcentuales
¿Supera los 5 puntos? [ ] No (mantener aportes normales)  [ ] Sí (actuar)
Acción elegida:
[ ] Dirigir próximos aportes mensuales a: _______________________
[ ] Rebalancear exceso exacto de $___________ hacia el bloque rezagado`}
            usageTip="Actualiza esta hoja una sola vez al año en fecha fija para evitar operar por ruido semanal."
          />

          <EditorialTemplateCard
            title="6. Resumen ejecutivo de tu IPS y compromiso de disciplina"
            category="Nivel: Intermedio-Avanzado"
            accentColor="emerald"
            template={`COMPROMISO ESCRITO DE LARGO PLAZO (IPS RESUMEN)
1. Objetivo y plazo: [Complemento de retiro a 20 años].
2. Asignación núcleo: [80 % ETF Global Acc / 20 % Renta Fija corta duración].
3. Aporte automático DCA: [$___ el día 5 de cada mes, pase lo que pase en noticias].
4. Regla de costes: [Coste por orden ≤ 0.5 %, TER medio ≤ 0.25 %, órdenes Limit].
5. Regla ante crisis: [No vendo renta variable en caídas; reviso mi fondo de emergencia y continúo aportando o rebalanceando].

Firma y fecha: ___________________________  [dd/mm/aaaa]`}
            usageTip="Coloca este resumen en la primera página de tu carpeta financiera para releerlo en cualquier semana de titulares alarmistas."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de ETFs e Inversión Indexada (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="emerald" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600 shrink-0" /> Preguntas Frecuentes sobre ETFs e Inversión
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
              <li><a href="https://www.investor.gov/introduction-investing" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">SEC Investor.gov — Introducción oficial a fondos, ETFs y prevención de fraude <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.bogleheads.org/wiki/Bogleheads%C2%AE_investment_philosophy" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Bogleheads Philosophy — Diversificación, bajos costos y simplicidad <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.spglobal.com/spdji/en/research-insights/spiva/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">S&amp;P SPIVA Scorecard — Comparativa histórica gestión activa vs índices <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Simulando ahora tus aportes mensuales y plazos de interés compuesto?</span>
              <Link href="/herramientas/calculadora-interes-compuesto" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Calculadora de Interés Compuesto
              </Link>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="inversion-etfs-bolsa" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Asegura Primero Tus Bases de Ahorro y Psicología
              </h2>
              <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Refuerza tu presupuesto y fondo de emergencia o entiende los sesgos emocionales que afectan a todo inversor a largo plazo.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/como-ahorrar-dinero" className="no-underline bg-white text-emerald-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2">
                  Cómo Ahorrar Dinero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/psicologia-dinero" className="no-underline bg-emerald-700 text-white border border-emerald-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-lg flex items-center gap-2">
                  Psicología del Dinero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
