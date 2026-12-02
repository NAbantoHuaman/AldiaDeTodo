import Link from 'next/link';
import Image from 'next/image';
import {
  LineChart, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Calculator, Scale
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
    dateModified: '2026-12-02',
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
            <strong>Aviso importante:</strong> Contenido estrictamente educativo e informativo. No constituye asesoría financiera, legal ni recomendación personalizada de compra o venta de activos. Toda inversión bursátil conlleva riesgo de volatilidad y posibles pérdidas temporales o definitivas; evalúa tu horizonte, perfil y normativa fiscal local antes de invertir.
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
            <strong>Introducción:</strong> Ahorrar protege emergencias de hoy; invertir busca proteger y hacer crecer poder adquisitivo a 10 o 20 años frente a la inflación. Si necesitas el dinero para pagar la entrada de una casa en 18 meses, NO va a bolsa; si es para tu retiro en 20 años, dejarlo al 0 % pierde valor real cada año.
          </p>
          <CodeBlock
            code={`// Efecto erosivo de una inflación del 3.5 % anual sobre $10,000 quietos al 0 % en 15 años:
const valorReal = 10000 / Math.pow(1.035, 15);
console.log("Poder de compra equivalente tras 15 años:", Math.round(valorReal));`}
            language="javascript"
            title="erosion_inflacion_15a.js"
            output="Poder de compra equivalente tras 15 años: 5969"
          />
          <CodeBlock
            code={`// Regla simple de horizonte temporal:
// < 3 años -> Cuenta remunerada / depósito líquido (cero riesgo de caída)
// 3-7 años -> Mezcla conservadora renta fija + liquidez
// >= 7-10 años -> Capacidad para absorber caídas de renta variable diversificada`}
            language="javascript"
            title="horizonte_segun_meta.js"
          />
          <MistakeCard
            title="Invertir dinero que necesitas dentro de 1 año en ETFs 100 % acciones"
            language="javascript"
            wrongCode={`// Meter ahorro de la boda del próximo año en el S&P 500`}
            errorText="Si ocurre una corrección bursátil de -20 % ese semestre, vendes en pérdidas forzadas."
            fixedCode={`// Dinero con fecha < 3 años va siempre a cuentas líquidas o renta fija muy corta`}
            explanation="El horizonte temporal manda siempre sobre la expectativa de rentabilidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Separa tus objetivos reales en 2 listas: (a) metas < 3 años (fondo liquidez) y (b) metas > 10 años (candidato a inversión diversificada)."
            ]}
            solutionCode={`// Ejemplo: Fondo emergencia y viaje 2027 -> Liquidez segura. Jubilación 2045 -> Cartera indexada largo plazo.`}
            language="javascript"
            solutionExplanation="Clasificar el dinero por fecha te vacuna contra ventas precipitadas."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-01" accentColor="emerald" objective="Distingues ahorro líquido de corto plazo frente a inversión a largo plazo." />

          {/* CAP 2 */}
          <h2 id="que-es-un-etf" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Qué es un ETF y un fondo indexado frente a acciones sueltas
          </h2>
          <p>
            <strong>Introducción:</strong> Comprar acciones de una única empresa te expone a que un mal trimestre o escándalo derrumbe el 60 % de tu capital. Un <strong>ETF indexado</strong> compra automáticamente una cesta amplia (ej. 500 o 1,500 empresas ponderadas por tamaño) reduciendo drásticamente el riesgo de una empresa concreta.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Vehículo</th>
                  <th className="px-4 py-3 font-bold">Diversificación</th>
                  <th className="px-4 py-3 font-bold">Costo típico anual (TER)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Acción individual</td>
                  <td className="px-4 py-3 text-slate-700">1 empresa (riesgo específico alto)</td>
                  <td className="px-4 py-3 text-slate-600">0 % (solo comisión compra/venta)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">ETF / Fondo Indexado</td>
                  <td className="px-4 py-3 text-slate-700">500 a 3,700 empresas automáticas</td>
                  <td className="px-4 py-3 text-slate-600">0.05 % a 0.22 % anual</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Fondo Activo tradicional</td>
                  <td className="px-4 py-3 text-slate-700">Selección discrecional de gestores</td>
                  <td className="px-4 py-3 text-slate-600">1.20 % a 2.50 % anual</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Simulación conceptual: una cesta indexada ajusta automáticamente pesos ganadores/perdedores
// sin que tengas que estar analizando balances contables cada trimestre.
const cestaEjemplo = { tecnologias: '24%', salud: '12%', finanzas: '15%', industria_y_otros: '49%' };`}
            language="javascript"
            title="composicion_indice_ejemplo.js"
          />
          <MistakeCard
            title="Comprar 10 ETFs distintos creyendo que diversificas más cuando todos repiten las mismas 10 empresas"
            language="javascript"
            wrongCode={`// Tener ETF S&P500 + ETF Nasdaq100 + ETF Tech + ETF MSCI World`}
            errorText="Concentra más del 35 % en apenas cinco gigantes tecnológicos duplicando riesgo y comisiones."
            fixedCode={`// Un único ETF global bien diversificado ya incluye miles de compañías de todos los sectores`}
            explanation="La simplicidad de 1 a 3 ETFs bien elegidos suele superar carteras complejas llenas de solapamientos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "¿Por qué la mayoría de estudios SPIVA muestran que tras 15 años más del 85 % de fondos activos pierden frente a su índice?"
            ]}
            solutionCode={`// Principalmente porque cobran comisiones anuales de 1.5 %-2.2 % que drenan rendimiento compuesto año tras año.`}
            language="javascript"
            solutionExplanation="Minimizar costos fijos es una de las pocas variables bajo tu control total."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-02" accentColor="emerald" objective="Comprendes la ventaja estructural de los ETFs indexados de bajo costo." />

          {/* CAP 3 */}
          <h2 id="interes-compuesto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Interés compuesto en números reales y el peso del tiempo
          </h2>
          <p>
            <strong>Introducción:</strong> Con aportes constantes, al inicio casi todo el crecimiento viene de tu propio dinero aportado; pasada una década, el crecimiento acumulado empieza a aportar más cada año que tus propios depósitos. Por eso empezar cinco años antes pesa más que duplicar el monto tarde.
          </p>
          <CodeBlock
            code={`// Simulador educativo de interés compuesto mensual (NO garantiza retornos futuros reales)
function simularCompuesto(aporteMensual, tasaAnualPct, anos) {
  const r = tasaAnualPct / 100 / 12;
  const n = anos * 12;
  const total = aporteMensual * ((Math.pow(1 + r, n) - 1) / r);
  const aportado = aporteMensual * n;
  return { aportado, acumuladoEstimado: Math.round(total) };
}
console.log(simularCompuesto(200, 7, 20));`}
            language="javascript"
            title="interes_compuesto_20a.js"
            output="{ aportado: 48000, acumuladoEstimado: 104185 }"
          />
          <CodeBlock
            code={`// Impacto brutal de pagar 1.8 % extra de comisión anual durante 20 años:
console.log("Con 7.0 % neto:", simularCompuesto(200, 7.0, 20).acumuladoEstimado);
console.log("Con 5.2 % neto:", simularCompuesto(200, 5.2, 20).acumuladoEstimado);`}
            language="javascript"
            title="impacto_comision_compuesto.js"
            output={`Con 7.0 % neto: 104185
Con 5.2 % neto: 84639`}
          />
          <MistakeCard
            title="Hacer cálculos ilusorios proyectando 15 % o 25 % anual fijo en línea recta"
            language="javascript"
            wrongCode={`// Proyectar +18 % anual garantizado sin contar inflación ni años negativos`}
            errorText="Crea expectativas falsas que llevan a sobreendeudarse o abandonar en el primer año rojo."
            fixedCode={`// Usa supuestos conservadores reales (descontando inflación) como 4 %-6 % real anual a largo plazo`}
            explanation="Planificar con márgenes prudentes protege tus metas financieras."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Prueba diferentes aportes mensuales y plazos usando nuestra Calculadora de Interés Compuesto enlazada al final."
            ]}
            solutionCode={`// Observa cuánto cambia el saldo acumulado entre 10 años, 20 años y 30 años manteniendo el mismo aporte.`}
            language="javascript"
            solutionExplanation="El tiempo es el exponente en la fórmula del compuesto."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-03" accentColor="emerald" objective="Visualizas cómo el plazo y bajas comisiones multiplican el efecto compuesto." />

          {/* CAP 4 */}
          <h2 id="leer-ficha-etf" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Cómo leer una ficha (KID) de ETF: TER, índice y réplica
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de elegir un ETF consulta siempre su ficha oficial (KID / Factsheet o plataformas como JustETF / Morningstar) fijándote en 5 campos exactos identificados por su código único <strong>ISIN</strong>: Índice replicado, TER, tamaño del fondo (&gt;100M ideal para liquidez), réplica física y política de dividendos.
          </p>
          <CodeBlock
            code={`// Checklist de lectura rápida al abrir la ficha técnica de un ETF:
const fichaEjemplo = {
  isin: 'IE00B4L5Y983 (ejemplo formato ISIN)',
  indice: 'MSCI World Net TR',
  terAnual: '0.20 %',
  replica: 'Física (compra las acciones reales)',
  patrimonioFondo: '> 500 millones (alta liquidez, bajo spread)'
};`}
            language="javascript"
            title="ficha_tecnica_etf.js"
          />
          <CodeBlock
            code={`// Preferir réplica FÍSICA frente a sintética en ETFs centrales salvo casos muy específicos,
// evitando contratos derivados complejos de contraparte cuando existe versión física barata.`}
            language="javascript"
            title="replica_fisica_vs_sintetica.js"
          />
          <MistakeCard
            title="Comprar por el nombre bonito del Ticker sin verificar el código ISIN ni la bolsa donde cotiza"
            language="bash"
            wrongCode={`# Confundir dos tickers parecidos en bolsas de Europa vs EE. UU. o con cobertura cara`}
            errorText="Puedes terminar comprando un ETF apalancado 3x o en otra divisa con comisiones altas."
            fixedCode={`# Confirma siempre mediante los 12 caracteres exactos del ISIN antes de lanzar orden`}
            explanation="El ticker puede variar por bolsa (Frankfurt, Milán, Londres); el ISIN es único."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "¿Por qué conviene evitar ETFs recién creados muy diminutos (< 20 millones de dólares bajo gestión)?"
            ]}
            solutionCode={`// Tienen menor liquidez (spread más ancho entre compra y venta) y mayor riesgo de que la gestora cierre el fondo obligando a vender y tributar.`}
            language="javascript"
            solutionExplanation="Los fondos grandes consolidados ofrecen horquillas ajustadas y estabilidad."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-04" accentColor="emerald" objective="Inspeccionas fichas KID por ISIN verificando TER, réplica y tamaño." />

          {/* CAP 5 */}
          <h2 id="acumulacion-distribucion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Acumulación (Acc) vs Distribución (Dist) e impacto fiscal
          </h2>
          <p>
            <strong>Introducción:</strong> Casi todo ETF global existe en dos versiones gemelas: <strong>Acumulación (Acc)</strong>, que reinvierte automáticamente cada dividendo dentro del fondo, y <strong>Distribución (Dist)</strong>, que lo ingresa cada trimestre en tu cuenta obligándote a pagar impuestos cada año si aún estás acumulando.
          </p>
          <CodeBlock
            code={`// Comparación práctica en fase de construcción de patrimonio (sin necesitar renta hoy):
// ETF Dist: cobra dividendo -> retención fiscal inmediata -> pagas comisión al reinvertir manual
// ETF Acc:  el dividendo se reinvierte íntegro dentro del fondo automáticamente sin clic manual`}
            language="javascript"
            title="acc_vs_dist.js"
          />
          <CodeBlock
            code={`// Comparativa de coste real: TER + tracking difference
const fondos = [
  { nombre: "ETF Global A", ter: 0.0012, trackingDiff: -0.0004 },
  { nombre: "Fondo Indexado B", ter: 0.0018, trackingDiff: 0.0002 },
];

fondos.forEach((f) => {
  const costeRealPct = ((f.ter + f.trackingDiff) * 100).toFixed(2);
  console.log(f.nombre + ": " + costeRealPct + "%");
});`}
            language="javascript"
            title="tracking_difference_etf.js"
            output="ETF Global A: 0.08% | Fondo Indexado B: 0.20%"
          />
          <MistakeCard
            title="Elegir ETFs de alto dividendo por ilusión de 'sueldo extra' cuando aún estás en fase de aportar cada mes"
            language="bash"
            wrongCode={`# Cobrar dividendos trimestrales, pagar 15-30 % de impuestos por ellos y volverlos a invertir`}
            errorText="Frena el compuesto mediante fricción fiscal innecesaria."
            fixedCode={`# En etapa acumulativa prefieren muchos inversores versiones Acc (donde la ley fiscal lo permita)`}
            explanation="Revisa siempre el tratamiento concreto de dividendos extranjeros en tu país de residencia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "¿En qué etapa vital suele preferirse un vehículo de distribución o retiros programados?"
            ]}
            solutionCode={`// En etapa de retiro o independencia cuando realmente deseas usar el flujo periódico para vivir sin vender participaciones manualmente.`}
            language="javascript"
            solutionExplanation="Durante los primeros años, reinvertir sin fricción maximiza el crecimiento."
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
            <LineChart className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Diversificación global: S&P 500, MSCI World y FTSE All-World
          </h2>
          <p>
            <strong>Introducción:</strong> Con uno o dos índices globales evitas apostar todo a la economía de un único país. Los tres grandes referentes más seguidos en educación indexada son <strong>S&amp;P 500</strong> (500 grandes de EE. UU.), <strong>MSCI World</strong> (~23 países desarrollados) y <strong>FTSE All-World / MSCI ACWI</strong> (desarrollados + emergentes en un solo ticket).
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Índice</th>
                  <th className="px-4 py-3 font-bold">Cobertura</th>
                  <th className="px-4 py-3 font-bold">Empresas aprox.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">S&amp;P 500</td>
                  <td className="px-4 py-3 text-slate-700">Grandes compañías de EE. UU.</td>
                  <td className="px-4 py-3 text-slate-600">~500</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">MSCI World</td>
                  <td className="px-4 py-3 text-slate-700">23 economías desarrolladas globales</td>
                  <td className="px-4 py-3 text-slate-600">~1,400</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">FTSE All-World / ACWI</td>
                  <td className="px-4 py-3 text-slate-700">Desarrollados + mercados emergentes</td>
                  <td className="px-4 py-3 text-slate-600">~3,000+</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Modelo educativo clásico minimalista (1 solo ETF mundial de renta variable):
const modeloUnicoFondo = { etfGlobal: '100 % Renta Variable Global (Desarrollados + Emergentes)' };`}
            language="javascript"
            title="modelo_1_etf_global.js"
          />
          <MistakeCard
            title="Concentrar todo tu sueldo, tu casa Y tus inversiones bursátiles únicamente en tu mismo país (Home Bias)"
            language="bash"
            wrongCode={`# Invertir 100 % en las 5 empresas locales donde también trabajas`}
            errorText="Si tu economía local entra en recesión prolongada golpeará empleo y ahorros al mismo tiempo."
            fixedCode={`# Diversificar globalmente desvincula tus ahorros de la suerte de un único mercado`}
            explanation="El mundo entero produce valor; capturar todo el índice global suaviza ciclos locales."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "¿Qué diferencia clave separa al índice MSCI World del índice FTSE All-World / MSCI ACWI?"
            ]}
            solutionCode={`// MSCI World cubre solo países desarrollados; All-World / ACWI incluye además ~10 % en economías emergentes (India, Taiwán, Brasil, etc.).`}
            language="javascript"
            solutionExplanation="Con ACWI/All-World capturas prácticamente todo el mercado mundial invertible en un ETF."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-06" accentColor="emerald" objective="Comprendes la cobertura de los principales índices mundiales." />

          {/* CAP 7 */}
          <h2 id="renta-variable-fija" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Renta variable vs renta fija (bonos) según tu tolerancia real
          </h2>
          <p>
            <strong>Introducción:</strong> Todos dicen tolerar riesgo mientras el mercado sube. El rol de la <strong>renta fija (bonos gubernamentales/calidad alta)</strong> en una cartera mixta (ej. 80/20 o 60/40) es amortiguar los golpes cuando las acciones caen, evitando que vendas por miedo y dándote munición para rebalancear barato.
          </p>
          <CodeBlock
            code={`// Modelos educativos ilustrativos de asignación según horizonte y tolerancia al vaivén:
const perfilesEducativos = {
  conservador: { rentaVariableGlobal: 40, rentaFijaCortaMedia: 60 },
  equilibrado: { rentaVariableGlobal: 60, rentaFijaCortaMedia: 40 },
  crecimiento: { rentaVariableGlobal: 80, rentaFijaCortaMedia: 20 }
};`}
            language="javascript"
            title="asignacion_activos_ejemplo.js"
          />
          <CodeBlock
            code={`// Regla práctica para saber si tienes demasiada renta variable:
// "Si una caída del 30 % en tu saldo invertido te quita el sueño esta semana,
// tu porcentaje de acciones excede tu tolerancia real actual."`}
            language="javascript"
            title="test_almohada_volatilidad.js"
          />
          <MistakeCard
            title="Asumir que 'renta fija' significa imposible que baje nunca de precio"
            language="javascript"
            wrongCode={`// Comprar bonos a 25-30 años pensando que nunca fluctúan`}
            errorText="Cuando suben rápido los tipos de interés (como en 2022), los bonos de muy larga duración caen fuerte."
            fixedCode={`// Para estabilizar cartera frente a inflación/tipos usa duración corta o media (1-7 años)`}
            explanation="A menor duración del bono, menor sensibilidad ante subidas de tasas de interés."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Si tienes $10,000 en una cartera 70/30 y la bolsa cae un -30 % mientras tus bonos quedan planos, ¿cuánto cae la cartera total?"
            ]}
            solutionCode={`// Solo 70 % * (-30 %) = -21 % en lugar de -30 %, y además ahora tienes ~38 % en bonos para rebalancear comprando bolsa barata.`}
            language="javascript"
            solutionExplanation="La renta fija actúa como amortiguador emocional y reserva de rebalanceo."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-07" accentColor="emerald" objective="Ajustas la mezcla de renta variable y fija a tu estómago real." />

          {/* CAP 8 */}
          <h2 id="elegir-broker" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Elegir bróker regulado: custodia, comisiones y seguridad legal
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de depositar un solo dólar en un bróker verifica 4 cosas: qué organismo público serio lo supervisa (SEC/FINRA en EE. UU., BaFin, CNMV, FCA, etc.), si ofrece <strong>cuentas segregadas</strong> reales (y no solo CFDs), cuál es su tarifa por compra/cambio de divisa y si soporta 2FA TOTP/Passkey.
          </p>
          <CodeBlock
            code={`// Checklist antes de abrir cuenta en cualquier bróker o plataforma:
// 1. ¿Compro el ETF real o me venden un CFD/derivado sintético? (Exigir ETF real al contado)
// 2. Regulador verificable en el registro oficial del país (no islas opacas sin supervisión)
// 3. Cero comisión de custodia o tarifas transparentes competitivas + 2FA sin SMS
// 4. Facilidad comprobada para retirar dinero a tu cuenta bancaria o traspasar títulos`}
            language="javascript"
            title="checklist_broker_regulado.js"
          />
          <CodeBlock
            code={`// Comparativa de orden de mercado vs orden limitada (limit order)
function evaluarEjecucion({ precioMid, spreadPct, tipoOrden, limite }) {
  const slippageEstimado = spreadPct / 2;
  if (tipoOrden === "LIMIT" && limite <= precioMid * 1.001) {
    return "Ejecucion controlada sin deslizamiento inesperado";
  }
  return "Riesgo de slippage: " + (slippageEstimado * 100).toFixed(2) + "%";
}

console.log(evaluarEjecucion({ precioMid: 100, spreadPct: 0.001, tipoOrden: "LIMIT", limite: 100.05 }));`}
            language="javascript"
            title="orden_limitada_etf.js"
            output="Ejecucion controlada sin deslizamiento inesperado"
          />
          <MistakeCard
            title="Invertir a largo plazo comprando CFDs apalancados en lugar de ETFs reales al contado"
            language="bash"
            wrongCode={`# Abrir cuenta en bróker que ofrece ETFs como 'CFD 5x sin comisiones'`}
            errorText="Pagas costos diarios overnight altísimos, no tienes propiedad real del activo y un movimiento rápido puede liquidar tu cuenta."
            fixedCode={`# Confirma siempre en la pantalla de orden que compras acciones/ETFs reales al contado (sin apalancamiento)`}
            explanation="El ahorro indexado de largo plazo jamás usa apalancamiento ni CFDs."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Verifica hoy si tu bróker elegido permite proteger retiros con app autenticadora TOTP (2FA) y qué cobra por cambio de divisa."
            ]}
            solutionCode={`// Evita brókeres que cobren 0.5 %-1.5 % oculto en cada conversión de moneda si inviertes mensual en USD/EUR.`}
            language="javascript"
            solutionExplanation="Las comisiones FX pequeñas suman miles de dólares con el paso de los años."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-08" accentColor="emerald" objective="Evalúas brókeres por regulación real, custodia y costos transparentes." />

          {/* CAP 9 */}
          <h2 id="metodo-dca" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Dollar-Cost Averaging (DCA): aportar cada mes sin predecir picos
          </h2>
          <p>
            <strong>Introducción:</strong> Intentar esperar a que "baje un poco más para entrar" hace que muchos pierdan años enteros mirando desde la barrera. Con <strong>DCA</strong> aportas exactamente el mismo día cada mes: cuando el mercado está caro compras menos títulos y cuando cae compras más títulos automáticamente.
          </p>
          <CodeBlock
            code={`// Demostración numérica simple de DCA con $100 al mes durante 3 meses con caída y rebote:
const precios = [50, 25, 50]; // bajó a la mitad en el mes 2
const participaciones = precios.reduce((acc, p) => acc + 100 / p, 0); // 2 + 4 + 2 = 8 títulos
console.log("Total aportado:", 300, "| Títulos:", participaciones, "| Valor final a $50:", participaciones * 50);`}
            language="javascript"
            title="ejemplo_matematico_dca.js"
            output="Total aportado: 300 | Títulos: 8 | Valor final a $50: 400"
          />
          <CodeBlock
            code={`// Usa órdenes Limitadas (Limit) dentro del horario de apertura de la bolsa donde cotiza el ETF
// para controlar el precio máximo exacto por participación en cada compra DCA.`}
            language="javascript"
            title="orden_limitada_dca.js"
          />
          <MistakeCard
            title="Pausar tus aportes mensuales DCA en cuanto aparecen malas noticias en las noticias financieras"
            language="bash"
            wrongCode={`# Aportar alegre en máximos históricos y pausar 18 meses justo cuando el índice está en descuento -25 %`}
            errorText="Compras solo caro y pierdes exactamente los meses que construyen el retorno futuro."
            fixedCode={`# Automatiza el día de aporte mensual y mantén el ritmo igual en meses verdes y meses rojos`}
            explanation="El DCA solo funciona completo si sigues comprando durante las rebajas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Observando ejemplo_matematico_dca.js, ¿por qué terminó en $400 si el precio al final del mes 3 volvió al mismo $50 inicial?"
            ]}
            solutionCode={`// Porque en el mes 2 de caída ($25) compraste 4 títulos completos con los mismos $100, reduciendo tu precio medio real a $37.50.`}
            language="javascript"
            solutionExplanation="Para el ahorrador mensual en fase acumulativa, las caídas temporales son compras en descuento."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-09" accentColor="emerald" objective="Ejecutas aportes periódicos disciplinados mediante DCA y órdenes Limit." />

          {/* CAP 10 */}
          <h2 id="rebalanceo-cartera" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Rebalanceo anual para controlar riesgo sin operar todos los días
          </h2>
          <p>
            <strong>Introducción:</strong> Si elegiste una meta 80 % renta variable / 20 % renta fija y tras dos años muy buenos la bolsa subió hasta dejar tu cartera en 90/10, tu riesgo real creció sin quererlo. <strong>Rebalancear</strong> una vez al año (idealmente dirigiendo tus aportes nuevos al bloque rezagado) devuelve la cartera al 80/20 original.
          </p>
          <CodeBlock
            code={`// Rebalanceo sin pagar comisiones de venta: dirigir el aporte nuevo del mes al activo rezagado
function dondeAportarEsteMes(valorRV, valorRF, metaRV = 0.80) {
  const total = valorRV + valorRF;
  return valorRV / total < metaRV ? 'Comprar Renta Variable' : 'Comprar Renta Fija';
}
console.log(dondeAportarEsteMes(8800, 1200, 0.80));`}
            language="javascript"
            title="rebalanceo_con_aportes.js"
            output="Comprar Renta Fija"
          />
          <CodeBlock
            code={`// Regla de banda de tolerancia (+/- 5%) para evitar comisiones innecesarias
function necesitaRebalanceo(pesoActual, pesoObjetivo, banda = 0.05) {
  const desviacion = Math.abs(pesoActual - pesoObjetivo);
  return desviacion >= banda;
}

console.log("Desviacion 3%:", necesitaRebalanceo(0.83, 0.80));
console.log("Desviacion 6%:", necesitaRebalanceo(0.86, 0.80));`}
            language="javascript"
            title="bandas_rebalanceo.js"
            output="Desviacion 3%: false | Desviacion 6%: true"
          />
          <MistakeCard
            title="Rebalancear vendiendo cada semana tras movimientos de 1 %"
            language="bash"
            wrongCode={`# Vender y recomprar cada viernes para clavar 80.0 % exacto`}
            errorText="Genera comisiones, impuestos por plusvalías y estrés inútil."
            fixedCode={`# Rebalancea solo 1 vez al año o cuando alguna banda se desvíe >= 5 puntos porcentuales (ej. > 85 % o < 75 %)`}
            explanation="Rebalanceo por bandas o calendario anual captura beneficios sin ruido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Si tu cartera 80/20 pasa a 71 % acciones y 29 % bonos tras un desplome bursátil, ¿qué compras con tu próximo aporte?"
            ]}
            solutionCode={`// Compras Renta Variable (acciones) que está rezagada por debajo de su 80 %, aprovechando precios bajos automáticamente.`}
            language="javascript"
            solutionExplanation="El rebalanceo sistematiza 'comprar barato y vender caro' sin emociones."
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
            <strong>Introducción:</strong> La historia bursátil enseña que caídas del 10 % ocurren casi todos los años y desplomes del 25-45 % suceden varias veces por década. Esa volatilidad no es un fallo del sistema: es el precio de entrada que paga quien invierte en renta variable a largo plazo.
          </p>
          <CodeBlock
            code={`// Simular tu pérdida temporal máxima ANTES de invertir $10,000 (prueba psicológica):
const capitalInvertido = 10000;
const caidaSevera = -0.35; // -35 % histórico posible
console.log("Saldo temporal visible en pantalla durante crisis:", capitalInvertido * (1 + caidaSevera));`}
            language="javascript"
            title="simulacion_crisis_psicologica.js"
            output="Saldo temporal visible en pantalla durante crisis: 6500"
          />
          <CodeBlock
            code={`// Calculo de DCA (Dollar-Cost Averaging) durante una caida del 25%
const preciosMes = [100, 85, 75, 90, 105];
const aporteMensual = 300;
let participaciones = 0;

preciosMes.forEach((p) => {
  participaciones += aporteMensual / p;
});

const valorFinal = participaciones * preciosMes[preciosMes.length - 1];
console.log("Invertido:", aporteMensual * preciosMes.length, "| Valor final:", valorFinal.toFixed(2));`}
            language="javascript"
            title="dca_en_caidas.js"
            output="Invertido: 1500 | Valor final: 1769.12"
          />
          <MistakeCard
            title="Vender todo tras una caída del 30 % prometiendo 'volver cuando esté todo más tranquilo'"
            language="bash"
            wrongCode={`# Vender en el fondo del miedo -> pierdes los mejores días de rebote posteriores`}
            errorText="Consolidar pérdidas temporales y volver a comprar años después mucho más caro."
            fixedCode={`# Tener Fondo de Emergencia intacto + Política escrita (IPS) para no necesitar tocar el capital`}
            explanation="El comportamiento del inversor pesa muchas veces más en su resultado final que el ETF concreto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si ver caer tu saldo temporalmente un -35 % te haría vender, ¿qué porcentaje aproximado de renta fija deberías valorar añadir?"
            ]}
            solutionCode={`// Pasar de 100 % acciones hacia 60/40 o 50/50 para acotar la caída temporal total cerca de -18 % / -22 %.`}
            language="javascript"
            solutionExplanation="Dormir tranquilo vale más que unos puntos teóricos que abandonarías en la primera crisis."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-11" accentColor="emerald" objective="Anticipas caídas normales de mercado para evitar ventas emocionales." />

          {/* CAP 12 */}
          <h2 id="riesgo-divisa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Riesgo divisa (USD, EUR, moneda local) en inversiones globales
          </h2>
          <p>
            <strong>Introducción:</strong> El riesgo de moneda depende de los activos internos que posee el ETF, NO de la moneda en que cotiza la pantalla del bróker. Comprar acciones globales en dólares suele actuar incluso como protección si vives en una moneda local históricamente débil, mientras los ETFs con cobertura (<em>Hedged</em>) cobran más comisión para tu renta variable a largo plazo.
          </p>
          <CodeBlock
            code={`// Regla general de divisa en carteras globales a largo plazo:
// - Renta Variable Global (10-20 años): normalmente SIN cobertura cambiaria (ahorra costo anual del hedge)
// - Renta Fija estabilizadora (bonos): idealmente en TU moneda local o con cobertura hacia tu moneda`}
            language="javascript"
            title="criterio_divisa_rv_vs_rf.js"
          />
          <CodeBlock
            code={`// Estimacion de rentabilidad real neta tras inflacion y comisiones
function rentabilidadReal({ nominalPct, terPct, inflacionPct }) {
  const netaNominal = nominalPct - terPct;
  return (((1 + netaNominal) / (1 + inflacionPct) - 1) * 100).toFixed(2) + "%";
}

console.log(rentabilidadReal({ nominalPct: 0.08, terPct: 0.002, inflacionPct: 0.025 }));`}
            language="javascript"
            title="rentabilidad_real_neta.js"
            output="5.17%"
          />
          <MistakeCard
            title="Pagar un ETF de acciones globales cubierto (EUR-Hedged) pensando que evita el riesgo de bolsa"
            language="bash"
            wrongCode={`# Creer que 'Hedged' protege frente a caídas bursátiles`}
            errorText="Solo cubre oscilaciones del tipo de cambio añadiendo costo anual; si la bolsa cae 25 %, tu ETF cae 25 %."
            fixedCode={`# Reserva la cobertura cambiaria para la porción estable de bonos si la usas`}
            explanation="Distingue siempre riesgo de mercado del riesgo de tipo de cambio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "¿En qué moneda conviene tener tu Fondo de Emergencia y tu parte estable de Renta Fija?"
            ]}
            solutionCode={`// En la misma moneda en que pagas tu alquiler, comida y gastos cotidianos (o moneda fuerte estable según país).`}
            language="javascript"
            solutionExplanation="Evita sorpresas de tipo de cambio justo cuando necesitas gastar."
          />
          <ChapterCompleteButton guideSlug="inversion-etfs-bolsa" chapterId="et-12" accentColor="emerald" objective="Comprendes cómo opera el riesgo cambiario en acciones vs bonos." />

          {/* CAP 13 */}
          <h2 id="costos-ocultos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Costos ocultos: comisiones, spread, cambio de divisa y rotación
          </h2>
          <p>
            <strong>Introducción:</strong> Incluso cuando un bróker anuncia "0 % comisión de compra", revisa cuatro costos menos visibles: tipo de cambio inflado (spread FX), diferencia Bid/Ask al operar fuera de hora, comisiones por inactividad y pagar impuestos por rotar cartera sin necesidad.
          </p>
          <CodeBlock
            code={`// Calcular costo real total de una compra de $100 con $3 de comisión fija:
const monto = 100, comisionFija = 3;
console.log("Costo porcentual de entrada:", ((comisionFija / monto) * 100).toFixed(1) + "%");
// Conclusión: si tu bróker cobra comisión mínima fija alta, agrupa aportes cada 2 o 3 meses en vez de $50/mes`}
            language="javascript"
            title="regla_comision_minima.js"
            output="Costo porcentual de entrada: 3.0%"
          />
          <MistakeCard
            title="Aportar $50 cada semana pagando $2.50 fijos en comisiones (5 % perdido antes de empezar)"
            language="javascript"
            wrongCode={`// 5 % de peaje de entrada inmediato cada viernes`}
            errorText="Destruye casi todo el rendimiento de los primeros meses."
            fixedCode={`// Mantén los costos de compra/FX por debajo de 0.3 %-0.5 % acumulando bimestral o eligiendo bróker sin mínimo alto`}
            explanation="La frecuencia óptima de compra equilibra constancia con comisión mínima real."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Si un bróker cobra mínimo $2 por orden, ¿cuánto debes reunir como mínimo por compra para mantener la comisión debajo de 0.5 %?"
            ]}
            solutionCode={`// $2 / 0.005 = al menos $400 por orden (o buscar otro bróker regulado con comisión proporcional ~0.1 %).`}
            language="javascript"
            solutionExplanation="Una división rápida protege tus retornos netos."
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
            <strong>Introducción:</strong> El mayor enemigo del pequeño inversor no es la caída normal de la bolsa, sino perder el 100 % en esquemas piramidales disfrazados de "bots de IA o trading garantizado". Si alguien promete retornos fijos altos mensuales sin riesgo, aléjate de inmediato.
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
                  <td className="px-4 py-3 font-bold text-slate-900">"10 % mensual garantizado sin riesgo"</td>
                  <td className="px-4 py-3 text-slate-700">Imposible matemáticamente en finanzas reales → esquema Ponzi</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Grupo privado de Telegram + prisa</td>
                  <td className="px-4 py-3 text-slate-700">Ingeniería social y esquemas pump-and-dump</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">No aparece en ningún regulador oficial</td>
                  <td className="px-4 py-3 text-slate-700">Si desaparecen con tus fondos no hay protección ni reclamo</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Regla de oro antifraude en inversiones:
// Mayor rendimiento esperado SIEMPRE implica aceptar mayor variabilidad temporal.
// Renta sin riesgo real ≈ tasa de bonos soberanos cortos del banco central (~3-5 % según moneda/época), jamás 5 % semanal.`}
            language="javascript"
            title="regla_antifraude.js"
          />
          <MistakeCard
            title="Depositar ahorros en plataformas recomendadas por mensajes directos de desconocidos o influencers sin licencia"
            language="bash"
            wrongCode={`# Transferir cripto o saldo a una app desconocida porque un 'mentor' mostró capturas de ganancias`}
            errorText="Al intentar retirar te piden pagar 'impuestos previos' infinitos hasta perder todo."
            fixedCode={`# Invierte únicamente a través de entidades registradas en CNMV, SEC, FINRA o el regulador oficial de tu país`}
            explanation="Comprobar el registro del regulador antes de transferir un centavo tarda 60 segundos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Aplica las 3 banderas rojas de la tabla ante una oferta hipotética que prometa 'bot automático con 8 % mensual fijo y bono por traer amigos'."
            ]}
            solutionCode={`// Cumple las 3 alertas clásicas de esquema fraudulento (retorno fijo imposible + promesa automática + captación multinivel).`}
            language="javascript"
            solutionExplanation="Descartarlo en 5 segundos protege años de ahorro."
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
            <strong>Introducción:</strong> Escribir una <strong>IPS</strong> de media página mientras estás tranquilo te da un mapa claro al que volver cuando haya euforia o titulares catastróficos en televisión: horizonte, porcentaje objetivo, monto mensual y fecha exacta de revisión anual.
          </p>
          <CodeBlock
            code={`// Plantilla de Política de Inversión Personal (IPS) educativa:
// 1. Prerrequisito: 0 deudas caras + Fondo de Emergencia completo en cuenta líquida
// 2. Horizonte mínimo de este capital: 15 años
// 3. Composición objetivo: 80 % ETF Renta Variable Global / 20 % Renta Fija corta
// 4. Aporte automático mensual DCA: día 5 de cada mes con orden Limit
// 5. Revisión y rebalanceo: únicamente 1 vez al año (enero)`}
            language="javascript"
            title="plantilla_ips_personal.js"
          />
          <MistakeCard
            title="Cambiar de estrategia cada 6 meses persiguiendo el activo o sector de moda del último año"
            language="bash"
            wrongCode={`# Vender índice global para comprar el tema de moda después de que ya subió 150 %`}
            errorText="Performance chasing: compras tarde al máximo y vendes justo antes del ciclo siguiente."
            fixedCode={`# Mantén un núcleo simple diversificado y cumple tu IPS año tras año`}
            explanation="El aburrimiento disciplinado es una virtud gigante en inversión indexada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige uno de los 6 modelos educativos siguientes para simular tus números hoy con nuestra calculadora."
            ]}
            solutionCode={`// Empieza redactando tu IPS (Modelo 6) tras comprobar tus plazos en la Calculadora de Interés Compuesto.`}
            language="javascript"
            solutionExplanation="Tener reglas escritas antes de invertir evita improvisaciones futuras."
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

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Checklist previo de requisitos antes del primer dólar invertido</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`[ ] Cero deudas de tarjetas de crédito o consumo de tasa alta
[ ] Fondo de emergencia líquido cubriendo 3–6 meses de gastos básicos
[ ] Dinero destinado a inversión NO requerido en los próximos 7+ años
[ ] Bróker verificado con regulación sólida, custodia y 2FA`}
              language="bash"
              title="proyecto_1_requisitos_previos.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Comparador educativo de costo por comisión TER en 25 años</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function compararComision(inicial, retornoBruto, ter, anos) {
  return Math.round(inicial * Math.pow(1 + (retornoBruto - ter), anos));
}
console.log({ etfBarato: compararComision(10000, 0.07, 0.0015, 25), fondoCaro: compararComision(10000, 0.07, 0.019, 25) });`}
              language="javascript"
              title="proyecto_2_comparar_ter.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Ficha comparativa de evaluación de ETF por ISIN</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "criterioISIN": "Identificador único 12 chars",
  "terMaximoObjetivo": "<= 0.25 % en índices amplios",
  "tamanoMinimo": "> 100M USD bajo gestión",
  "replica": "Física preferible",
  "politicaDividendos": "Acumulación (Acc) en etapa de crecimiento"
}`}
              language="json"
              title="proyecto_3_ficha_evaluacion.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Simulador educativo de carteras modelo (100/0, 80/20, 60/40)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const modelosEducativos = [
  { nombre: '1 Fondo Global (100 % RV)', rv: 100, rf: 0, caidaTipicaCrisis: '-35% a -45%' },
  { nombre: '2 Fondos Clásico (80/20)', rv: 80, rf: 20, caidaTipicaCrisis: '-25% a -32%' },
  { nombre: 'Equilibrada (60/40)', rv: 60, rf: 40, caidaTipicaCrisis: '-18% a -24%' }
];`}
              language="javascript"
              title="proyecto_4_modelos_asignacion.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Calculador de rebalanceo anual por bandas de tolerancia (5 %)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function necesitaRebalancear(valorRV, valorRF, metaRV = 0.80, banda = 0.05) {
  const pesoActual = valorRV / (valorRV + valorRF);
  return Math.abs(pesoActual - metaRV) >= banda;
}
console.log("¿Rebalancear 86/14?:", necesitaRebalancear(8600, 1400));`}
              language="javascript"
              title="proyecto_5_rebalanceo_bandas.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Declaración personal escrita IPS (Investment Policy Statement)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`{
  "objetivo": "Complemento de retiro a 20 años",
  "asignacion": "80 % Índice Global / 20 % Renta Fija corta duración",
  "aporteDCA": "Día 5 de cada mes pase lo que pase en noticias",
  "reglaCrisis": "Prohibido vender renta variable durante caídas; rebalancear con nuevos aportes"
}`}
              language="json"
              title="proyecto_6_ips_escrita.json"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de ETFs e Inversión Indexada (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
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
