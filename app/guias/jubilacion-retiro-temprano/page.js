import Link from 'next/link';
import Image from 'next/image';
import {
  Landmark, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Rocket, ExternalLink, TrendingUp, PiggyBank, Clock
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
  title: "Planificación de Jubilación y Retiro desde Cero: Interés Compuesto y Rentas (2026)",
  description: "Planifica tu retiro en 15 capítulos prácticos: cálculo de brecha pensional, tasa de ahorro, interés compuesto real descontando inflación, cuentas con ventaja fiscal, renta fija frente a variable, glidepath, regla del 4 % y 6 calculadoras prácticas.",
  openGraph: {
    title: "Planificación de Jubilación y Retiro desde Cero: Interés Compuesto y Rentas (2026)",
    description: "Curso completo en 4 niveles para construir patrimonio a largo plazo, blindar tu poder adquisitivo frente a la inflación y diseñar rentas sostenibles.",
    url: "https://aldiadetodo.com/guias/jubilacion-retiro-temprano",
    type: "article",
    images: [{ url: '/images/guias/jubilacion.png' }]
  },
  alternates: { canonical: '/guias/jubilacion-retiro-temprano' },
};

const chapters = [
  { id: "01", label: "Realidad pensional: por qué depender solo de la pensión pública ya no alcanza", href: "#realidad-pensional" },
  { id: "02", label: "Calcular tu número objetivo y la brecha mensual real de ingresos", href: "#brecha-mensual" },
  { id: "03", label: "La tasa de ahorro importa más que perseguir rentabilidades extremas", href: "#tasa-ahorro" },
  { id: "04", label: "Interés compuesto e inflación: distinguir retorno nominal de retorno real", href: "#interes-compuesto-real" },
  { id: "05", label: "Colchón de tranquilidad previo antes de bloquear ahorros para el retiro", href: "#colchon-previo" },
  { id: "06", label: "Cuentas privadas, planes con diferimiento fiscal y fondos indexados globales", href: "#vehiculos-retiro" },
  { id: "07", label: "Renta variable frente a renta fija según décadas faltantes hasta el retiro", href: "#renta-variable-fija" },
  { id: "08", label: "Aportaciones automáticas periódicas (DCA) frente al miedo a máximos históricos", href: "#aportaciones-dca" },
  { id: "09", label: "El peso silencioso de las comisiones: por qué un 1.8 % anual recorta tu retiro", href: "#comisiones-anuales" },
  { id: "10", label: "Rebalanceo disciplinado anual: mantener el riesgo bajo control sin predecir mercados", href: "#rebalanceo-anual" },
  { id: "11", label: "Estrategia de transición (Glidepath) en los 5 años previos a retirarte", href: "#transicion-glidepath" },
  { id: "12", label: "Riesgo de secuencia de retornos y cómo evitar vender acciones en un desplome", href: "#secuencia-retornos" },
  { id: "13", label: "Tasa segura de retiro (regla del 4 % ajustada y retiro flexible por cubos)", href: "#regla-retiro-seguro" },
  { id: "14", label: "Fiscalidad de rescates y errores comunes que disparan impuestos al jubilarte", href: "#fiscalidad-rescates" },
  { id: "15", label: "Plan vital de revisión anual y adaptación a salud, familia e imprevistos", href: "#revision-vital" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Diagnóstico y Matemática Real",
    subtitle: "Brecha pensional, tasa de ahorro, retorno real vs nominal y liquidez base",
    chapters: [
      { id: "jub-01", num: "01", label: "Brecha pensional pública", href: "#realidad-pensional" },
      { id: "jub-02", num: "02", label: "Tu número objetivo", href: "#brecha-mensual" },
      { id: "jub-03", num: "03", label: "Peso de la tasa de ahorro", href: "#tasa-ahorro" },
      { id: "jub-04", num: "04", label: "Interés compuesto e inflación", href: "#interes-compuesto-real" },
      { id: "jub-05", num: "05", label: "Colchón previo seguro", href: "#colchon-previo" },
    ],
  },
  {
    levelNumber: 2,
    title: "Construcción del Patrimonio",
    subtitle: "Vehículos de inversión, mezcla renta variable/fija, DCA, comisiones y rebalanceo",
    chapters: [
      { id: "jub-06", num: "06", label: "Vehículos e indexación", href: "#vehiculos-retiro" },
      { id: "jub-07", num: "07", label: "Renta variable vs fija", href: "#renta-variable-fija" },
      { id: "jub-08", num: "08", label: "DCA automático mensual", href: "#aportaciones-dca" },
      { id: "jub-09", num: "09", label: "Impacto de comisiones", href: "#comisiones-anuales" },
      { id: "jub-10", num: "10", label: "Rebalanceo anual", href: "#rebalanceo-anual" },
    ],
  },
  {
    levelNumber: 3,
    title: "Transición y Retiro Sostenible",
    subtitle: "Glidepath, riesgo de secuencia, cubos de liquidez y rescates eficientes",
    chapters: [
      { id: "jub-11", num: "11", label: "Glidepath 5 años antes", href: "#transicion-glidepath" },
      { id: "jub-12", num: "12", label: "Secuencia de retornos", href: "#secuencia-retornos" },
      { id: "jub-13", num: "13", label: "Tasa de retiro flexible", href: "#regla-retiro-seguro" },
      { id: "jub-14", num: "14", label: "Fiscalidad en rescates", href: "#fiscalidad-rescates" },
    ],
  },
  {
    levelNumber: 4,
    title: "Gobernanza Familiar",
    subtitle: "Revisión anual vitalicia y 6 modelos cuantitativos prácticos",
    chapters: [
      { id: "jub-15", num: "15", label: "Plan de revisión anual", href: "#revision-vital" },
    ],
  },
];

const glossaryTerms = [
  { term: "Brecha Pensional", definition: "Diferencia entre el gasto mensual deseado durante la jubilación y la pensión pública estimada.", example: "2,200 EUR gasto - 1,350 EUR pensión = 850 EUR/mes" },
  { term: "Retorno Nominal", definition: "Rentabilidad anual bruta sin descontar subida de precios ni impuestos.", example: "8 % nominal" },
  { term: "Retorno Real", definition: "Rentabilidad ajustada por inflación; mide el crecimiento verdadero de tu capacidad de compra.", example: "~4.8 % real con 3 % de inflación" },
  { term: "Tasa de Ahorro", definition: "Porcentaje de tus ingresos netos mensuales destinado sistemáticamente a construir patrimonio.", example: "15 % a 25 % del ingreso neto" },
  { term: "Interés Compuesto", definition: "Crecimiento exponencial donde los rendimientos generados producen nuevos rendimientos año tras año.", example: "Aporte constante 25 años" },
  { term: "TER (Total Expense Ratio)", definition: "Comisión anual total cobrada internamente por un fondo o ETF sobre el capital invertido.", example: "0.18 % frente a 1.90 % tradicional" },
  { term: "DCA (Dollar-Cost Averaging)", definition: "Invertir una cantidad fija en fechas fijas sin intentar adivinar techos o suelos del mercado.", example: "350 EUR cada día 2 del mes" },
  { term: "Diferimiento Fiscal", definition: "Ventaja de postergar el pago de impuestos sobre ganancias mientras no retiras el dinero o traspasas fondos.", example: "Traspaso exento entre fondos" },
  { term: "Renta Variable Global", definition: "Participación diversificada en miles de empresas cotizadas alrededor del mundo para buscar crecimiento real.", example: "Índice MSCI World / ACWI" },
  { term: "Renta Fija de Corto/Medio Plazo", definition: "Bonos soberanos o letras de alta calidad crediticia usados para estabilizar volatilidad.", example: "Letras del Tesoro o bonos 1-5 años" },
  { term: "Rebalanceo", definition: "Ajuste anual que vende ligeramente lo que subió demasiado o aporta al activo rezagado para respetar pesos.", example: "Volver de 78/22 a 70/30" },
  { term: "Glidepath", definition: "Trayectoria gradual que reduce volatilidad de la cartera durante los 5 años anteriores a la jubilación.", example: "Bajar renta variable de 75 % a 55 %" },
  { term: "Riesgo de Secuencia", definition: "Peligro de sufrir fuertes caídas bursátiles justo al inicio del retiro mientras retiras efectivo mensualmente.", example: "Caída -25 % en año 1 del retiro" },
  { term: "Estrategia de Cubos (Buckets)", definition: "Dividir el retiro en 3 cubos: efectivo 2 años, renta fija intermedia 3-5 años y renta variable largo plazo.", example: "Cubo 1 cubre gastos sin vender acciones" },
  { term: "Regla del 4 %", definition: "Heurística clásica de retiro inicial del 4 % del patrimonio ajustada por inflación para horizontes de 30 años.", example: "300,000 EUR -> ~1,000 EUR/mes" },
  { term: "Retiro Dinámico (Guardrails)", definition: "Ajustar ligeramente el gasto anual en años muy malos y permitir aumentos moderados tras años alcistas.", example: "Banda flexible entre 3.5 % y 4.8 %" },
  { term: "Anualidad / Renta Vitalicia", definition: "Contrato asegurador o producto de renta garantizada que cubre longevidad extrema a cambio de capital.", example: "Piso mínimo vital garantizado" },
  { term: "Patrimonio Neto Real", definition: "Total de activos líquidos e inversiones menos deudas pendientes totales.", example: "Activos 210k - Hipoteca 60k = 150k" },
];

const faqs = [
  {
    q: "¿Cuánto dinero necesito realmente para jubilarme tranquilo?",
    a: "Multiplica el gasto anual que NO cubrirá tu pensión pública por 25 (equivalente a una tasa inicial de retiro del 4 %) o por 28 si planeas un retiro temprano de 40 años. Por ejemplo, si tu brecha mensual es de 600 EUR (7,200 EUR/año), un capital objetivo aproximado ronda los 180,000–200,000 EUR en poder adquisitivo actual."
  },
  {
    q: "¿Es demasiado tarde si empiezo a planificar mi jubilación a los 42 o 48 años?",
    a: "No es tarde en absoluto: todavía tienes entre 17 y 25 años de capitalización antes del retiro más 20-30 años adicionales invertidos durante la propia jubilación. A los 45 suele aumentar tu capacidad de ahorro neto, por lo que elevar tu tasa de aporte compensa gran parte del tiempo inicial."
  },
  {
    q: "¿Conviene más ahorrar en cuenta bancaria remunerada o invertir para la jubilación?",
    a: "Las cuentas remuneradas protegen tu fondo de emergencia de corto plazo (3-6 meses de gastos), pero rara vez superan la inflación después de impuestos durante décadas. Para objetivos a más de 10 años, diversificar en carteras indexadas globales con comisiones bajas protege mejor tu poder adquisitivo."
  },
  {
    q: "¿Qué riesgo corro si toda mi cartera de retiro está al 100 % en acciones justo al cumplir 65 años?",
    a: "Quedas expuesto al riesgo de secuencia de retornos: si ocurre una crisis financiera de -30 % en tus dos primeros años jubilado y vendes acciones cada mes para comer, agotas participaciones baratas que luego nunca participarán de la recuperación."
  },
  {
    q: "¿Por qué las comisiones de gestión del 1.8 % parecen pequeñas pero hacen tanta mella?",
    a: "Porque se cobran cada año sobre TODO tu patrimonio acumulado, incluso los años negativos. Tras 25 años de aportes idénticos, pagar 1.8 % frente a 0.2 % puede consumir cerca de una cuarta parte del capital final generado por tu esfuerzo."
  },
  {
    q: "¿Debo rescatar todo mi plan de pensiones o fondo privado en un único año al jubilarme?",
    a: "Por lo general es un error costoso en los sistemas fiscales donde el rescate tributa como renta del trabajo u ordinaria progresiva: sacar todo de golpe te empuja al tramo impositivo más alto. Planifica retiros escalonados año a año."
  },
  {
    q: "¿Cuánta parte de mi cartera debe ir a renta fija en jubilación?",
    a: "No existe una cifra rígida para todo el mundo, pero mantener entre 3 y 5 años de tus retiros netos anuales cubiertos entre efectivo y renta fija de alta calidad te da serenidad psicológica para atravesar mercados bajistas sin malvender renta variable."
  },
  {
    q: "¿Cómo afecta la inflación a mis cálculos de retiro?",
    a: "Si proyectas con rentabilidades nominales (ej. 8 %) olvidarás que en 25 años los precios casi se duplican con una inflación media del 2.5 %. Calcula siempre en euros/dólares constantes de hoy usando rentabilidad real (aprox. retorno esperado menos inflación)."
  }
];

export default function GuiaJubilacionRetiroTemprano() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Planificación de Jubilación y Retiro desde Cero: Interés Compuesto y Rentas (2026)',
    description: 'Guía financiera educativa de 15 capítulos para calcular tu brecha pensional, invertir con comisiones bajas y proteger tus ingresos durante la jubilación.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/jubilacion-retiro-temprano',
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
            <div className="w-20 h-20 bg-emerald-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-emerald-200 rotate-6 border-4 border-white">
              <Landmark className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Jubilación y Retiro desde Cero: <span className="text-emerald-600">Interés Compuesto y Rentas</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Calcula cuánto necesitarás realmente, blinda tus ahorros frente a la inflación y diseña un sistema automatizado en 15 capítulos para llegar al retiro con tranquilidad financiera.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><TrendingUp className="w-4 h-4 text-emerald-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><PiggyBank className="w-4 h-4 text-emerald-600" /> Retorno real + Comisiones</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> 6 modelos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Planificación de Jubilación y Retiro desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-8 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/jubilacion.png" alt="Ilustración editorial sobre planificación financiera del retiro y crecimiento constante a largo plazo" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y financiero (YMYL):</strong> El contenido de esta guía tiene finalidad estrictamente divulgativa sobre planificación financiera general. No constituye asesoramiento financiero personalizado, fiscal ni recomendación de compra o venta de activos concretos. Consulta las normas tributarias de tu país o a un asesor certificado antes de ejecutar decisiones patrimoniales importantes.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6 bg-emerald-50/70 py-6 rounded-r-3xl pr-6">
            Planificar el retiro no exige predecir la bolsa ni ahorrar sumas imposibles cada mes; exige entender el impacto multiplicador del tiempo, mantener comisiones mínimas y proteger tus últimos años laborales contra caídas bruscas de mercado.
          </p>

          <GuideProgressIndex guideSlug="jubilacion-retiro-temprano" levels={levels} accentColor="emerald" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Diagnóstico y Matemática Real</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: brecha pensional, meta cuantitativa, tasa de ahorro e inflación real.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="realidad-pensional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Landmark className="w-8 h-8 text-emerald-600 shrink-0" /> 1. Realidad pensional: por qué depender solo de la pensión pública ya no alcanza
          </h2>
          <p>
            Durante décadas, muchas familias pudieron confiar en que la pensión pública bastaría para sostener un nivel de vida cómodo al llegar a los 65 años. Hoy el mapa demográfico ha cambiado de forma profunda en casi toda Europa e Iberoamérica: vivimos veinte o veinticinco años más tras retirarnos, la natalidad ha descendido y cada vez hay menos trabajadores activos cotizando por cada persona jubilada. Esa ecuación presiona inevitablemente las tasas de reemplazo públicas o retrasa la edad legal de retiro.
          </p>
          <p>
            Reconocer esta realidad no busca generar alarma, sino devolverte el control con años de margen. La medida clave para diagnosticar tu situación es la <strong>tasa de reemplazo</strong>: qué porcentaje de tu último salario neto cubrirá aproximadamente tu pensión pública o obligatoria. Si ganas 2,200 EUR netos y tu pensión estimada ronda los 1,380 EUR, tu tasa de reemplazo es del 62.7 %.
          </p>
          <p>
            A partir de ese dato nace la cifra verdaderamente importante de toda la guía: tu <strong>brecha mensual de ingresos</strong>, es decir, la diferencia entre el gasto mensual realista que deseas mantener jubilado y la pensión esperada. Ponerle número concreto desde hoy —aunque falten quince o treinta años— transforma una inquietud abstracta en un plan mensual perfectamente medible y manejable.
          </p>

          <FormulaCard
            title="Tasa de reemplazo y brecha mensual pensional"
            formula="Brecha mensual = Gasto mensual deseado en retiro − Pensión pública estimada"
            variables={[
              { symbol: 'Tasa reemplazo', label: '(Pensión estimada ÷ Último salario neto) × 100' },
              { symbol: 'Gasto deseado', label: 'Presupuesto realista en retiro (habitualmente 75 %–85 % del gasto actual sin hipoteca)' },
              { symbol: 'Brecha', label: 'Renta mensual extra que deberá aportar tu patrimonio privado' },
            ]}
            example={{
              title: 'Diagnóstico ejemplo con salario neto de 2,200 EUR',
              inputs: ['Último salario neto: 2,200 EUR', 'Pensión estimada: 1,380 EUR', 'Gasto deseado en retiro: 1,950 EUR'],
              calculation: 'Tasa de reemplazo = (1,380 ÷ 2,200) × 100 = 62.7 %\nBrecha mensual = 1,950 − 1,380 = 570 EUR/mes → 6,840 EUR/año',
              result: 'Brecha privada a cubrir: 570 EUR/mes (6,840 EUR/año)',
            }}
            takeaway="No necesitas financiar el 100 % de tus gastos con patrimonio privado: solo la brecha que la pensión pública no llegue a cubrir."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Suponer que el día de jubilarte tus gastos bajarán mágicamente al 40 %"
            mythLabel="Supuesto arriesgado"
            myth="Asumir que «cuando deje de trabajar casi no gastaré dinero» y planificar tu retiro con menos de la mitad de tu presupuesto familiar actual."
            consequence="Aunque desaparezcan desplazamientos laborales o la cuota de una hipoteca ya pagada, aumentan el ocio en los primeros años activos, los cuidados médicos, los seguros y el mantenimiento del hogar."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Proyectar tu presupuesto base de jubilación entre el 75 % y el 85 % de tu gasto cotidiano actual no hipotecario, revisando la cifra cada año."
            explanation="Una estimación prudente te deja margen de maniobra para disfrutar la jubilación en lugar de descubrir recortes forzados cuando ya no deseas volver a trabajar."
            source="OECD Pensions at a Glance / Fidelity Retirement Guidelines"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Estima tu gasto mensual actual descontando el ahorro mensual y la cuota de hipoteca (si terminará antes de los 65), y réstale una estimación prudente del 60 % de pensión pública sobre tu ingreso."
            ]}
            solutionText={`Ejemplo orientativo paso a paso:
• Gasto cotidiano actual sin hipoteca ni ahorro: 1,800 EUR/mes.
• Estimación conservadora de pensión pública: 1,200 EUR/mes.
• Brecha mensual privada: 1,800 − 1,200 = 600 EUR/mes (7,200 EUR/año).`}
            solutionExplanation="Traducir el retiro a una brecha mensual concreta te permite calcular inmediatamente cuánto capital necesitas construir en el capítulo siguiente."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-01" accentColor="emerald" objective="Dimensionas tu brecha real entre gasto deseado y pensión pública." />

          {/* CAP 2 */}
          <h2 id="brecha-mensual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Calcular tu número objetivo y la brecha mensual real de ingresos
          </h2>
          <p>
            Una vez conocida tu brecha mensual, el segundo paso consiste en convertir ese flujo anual en un <strong>capital objetivo</strong> expresado en poder adquisitivo actual. Para horizontes de jubilación tradicionales de unos 30 años, la referencia histórica más conocida es la <strong>regla del 4 %</strong> (derivada del estudio Trinity y de William Bengen): consiste en multiplicar tu brecha anual por 25 (es decir, dividirla entre 0.04) asumiendo una cartera diversificada de acciones y bonos de bajas comisiones.
          </p>
          <p>
            Si tu objetivo incluye un <strong>retiro temprano</strong> —por ejemplo, a los 50 o 55 años, donde tu patrimonio deberá sostenerte durante 40 o 45 años— conviene aplicar un margen de prudencia mayor reduciendo la tasa inicial de retiro al <strong>3.5 % o 3.7 %</strong> (multiplicador de 27 a 28.5 veces la brecha anual). Esa pequeña diferencia en la tasa de partida aumenta sustancialmente la probabilidad histórica de que el fondo sobreviva incluso a décadas difíciles de mercado e inflación.
          </p>
          <p>
            Recuerda contabilizar dentro de esta meta exclusivamente <strong>activos financieros o generadores de renta neta</strong> (fondos indexados, ETFs, planes previsionales, bonos o inmuebles en alquiler neto), dejando fuera el valor de tu vivienda habitual. Tu casa pagada es un pilar extraordinario porque reduce enormemente tu gasto mensual en alquiler, pero no genera efectivo mensual automático salvo que decidas venderla o mudarte. Prueba tus propios números en el simulador de retiro e identifica cuánto necesitarías en cada uno de los 3 Cubos.
          </p>

          <FinanceCalculatorCard
            mode="retirement"
            title="Calculadora de brecha pensional, meta patrimonial y 3 Cubos"
            subtitle="Introduce tu gasto mensual deseado, tu pensión pública estimada y tu tasa de retiro para obtener tu capital objetivo y su reparto por cubos."
            accentColor="emerald"
            defaults={{ desiredMonthly: 2000, publicPension: 1300, withdrawalRate: 4 }}
          />

          <FormulaCard
            title="Capital objetivo de retiro: Regla del 4 % vs Retiro temprano (3.5 %)"
            formula="Capital objetivo = (Brecha mensual × 12) ÷ Tasa inicial de retiro"
            variables={[
              { symbol: '4 % (×25)', label: 'Referencia clásica para horizontes de jubilación de ~30 años' },
              { symbol: '3.5 % (×28.6)', label: 'Margen prudente para retiros tempranos de 40+ años' },
              { symbol: 'Brecha anual', label: 'Importe anual que debe cubrir tu cartera privada en moneda de hoy' },
            ]}
            example={{
              title: 'Ejemplo para una brecha privada de 570 EUR/mes (6,840 EUR/año)',
              inputs: ['Brecha mensual: 570 EUR', 'Horizonte 30 años: tasa 4.0 %', 'Retiro temprano 40 años: tasa 3.5 %'],
              calculation: 'Retiro tradicional (4.0 %): 6,840 ÷ 0.04 = 171,000 EUR\nRetiro temprano (3.5 %): 6,840 ÷ 0.035 ≈ 195,429 EUR',
              result: 'Meta: 171,000 EUR (estándar) o ~195,400 EUR (retiro temprano)',
            }}
            takeaway="Bajar apenas 0.5 puntos la tasa inicial de retiro aporta un colchón de seguridad enorme para horizontes largos."
            accentColor="emerald"
          />

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Brecha mensual</th>
                  <th className="px-4 py-3 font-bold">Brecha anual</th>
                  <th className="px-4 py-3 font-bold">Capital meta 4 % (×25)</th>
                  <th className="px-4 py-3 font-bold">Capital meta 3.5 % (×28.6)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">400 / mes</td>
                  <td className="px-4 py-3 text-slate-700">4,800 / año</td>
                  <td className="px-4 py-3 text-slate-600">120,000 (valor hoy)</td>
                  <td className="px-4 py-3 text-slate-600">137,143 (valor hoy)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">800 / mes</td>
                  <td className="px-4 py-3 text-slate-700">9,600 / año</td>
                  <td className="px-4 py-3 text-slate-600">240,000 (valor hoy)</td>
                  <td className="px-4 py-3 text-slate-600">274,286 (valor hoy)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1,500 / mes</td>
                  <td className="px-4 py-3 text-slate-700">18,000 / año</td>
                  <td className="px-4 py-3 text-slate-600">450,000 (valor hoy)</td>
                  <td className="px-4 py-3 text-slate-600">514,286 (valor hoy)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Confundir patrimonio total bruto con capital invertible líquido"
            mythLabel="Error de cálculo"
            myth="Sumar el valor de tasación de tu vivienda habitual dentro del cálculo de la regla del 4 % pensando que ya alcanzaste tu cifra de retiro."
            consequence="Sobrestimas tu renta mensual disponible porque no puedes vender una habitación cada trimestre para pagar el supermercado o los suministros."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Aplicar la tasa de retiro únicamente sobre tu cartera líquida invertible y rentas netas de alquileres; tu vivienda libre de hipoteca refleja su beneficio reduciendo tu gasto mensual deseado."
            explanation="Separar patrimonio de uso (vivienda habitual) de patrimonio productor de rentas evita cálculos ficticios de liquidez."
            source="Trinity Study / Financial Planning Association"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Calcula el capital objetivo necesario para cubrir una brecha privada de 750 al mes usando una tasa inicial conservadora del 3.7 %."
            ]}
            solutionText={`1. Brecha anual = 750 × 12 = 9,000 al año.
2. Capital objetivo = 9,000 ÷ 0.037 ≈ 243,243 en poder adquisitivo actual.`}
            solutionExplanation="Cuantos más años esperes disfrutar de tu retiro, más prudente conviene ser con la tasa inicial de extracción."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-02" accentColor="emerald" objective="Conviertes tu brecha mensual en una meta patrimonial tangible." />

          {/* CAP 3 */}
          <h2 id="tasa-ahorro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <PiggyBank className="w-8 h-8 text-emerald-600 shrink-0" /> 3. La tasa de ahorro importa más que perseguir rentabilidades extremas
          </h2>
          <p>
            Muchos ahorradores dedican horas buscando la acción secreta o el producto exótico que prometa duplicar su dinero en pocos años, asumiendo riesgos innecesarios de pérdida permanente. Sin embargo, las matemáticas de la jubilación muestran una palanca mucho más poderosa y 100 % bajo tu control: tu <strong>tasa de ahorro mensual</strong>. Durante los primeros diez a quince años de acumulación, aumentar el importe que ahorras cada mes tiene un efecto mayor sobre tu patrimonio final que rascar dos puntos extra de rentabilidad arriesgada.
          </p>
          <p>
            Elevar tu tasa de ahorro del 10 % al 20 % de tus ingresos netos produce un doble efecto acelerador casi mágico. Por un lado, inyecta el doble de capital mensual en el motor del interés compuesto. Por otro, demuestra que vives plenamente con un porcentaje menor de tus ingresos, lo que reduce automáticamente el capital objetivo que necesitarás para mantener tu estilo de vida al jubilarte.
          </p>
          <p>
            Para que esa tasa de ahorro sea sostenible sin depender de la fuerza de voluntad al final del mes, aplica el principio de «pagarte primero»: configura una transferencia automática el día 2 tras recibir tu nómina hacia tu cuenta de inversión. Y cada vez que obtengas un aumento salarial o un ingreso extra, aplica la regla 50/50: la mitad mejora tu calidad de vida hoy y la otra mitad sube tu aportación automática del retiro.
          </p>

          <ScenarioCompareCard
            title="Impacto de tu tasa de ahorro durante 22 años al 5 % real anual"
            subtitle="Mismo mercado, mismo plazo y misma rentabilidad real (5 %); cambia únicamente el aporte automático mensual."
            accentColor="emerald"
            scenarios={[
              {
                label: 'Aporte base: 250 / mes',
                badge: 'Inicio prudente',
                tone: 'slate',
                metrics: [
                  { label: 'Aportado total', value: '66,000' },
                  { label: 'Capital real 22 años', value: '119,752' },
                  { label: 'Renta mensual (4 %)', value: '~399 / mes' },
                ],
                summary: 'Excelente primer paso que casi duplica el capital aportado en poder adquisitivo real.'
              },
              {
                label: 'Aporte medio: 450 / mes',
                badge: 'Objetivo equilibrado',
                tone: 'emerald',
                metrics: [
                  { label: 'Aportado total', value: '118,800' },
                  { label: 'Capital real 22 años', value: '215,553' },
                  { label: 'Renta mensual (4 %)', value: '~718 / mes' },
                ],
                summary: 'Cubre cómodamente una brecha pensional estándar sin necesidad de asumir riesgos especulativos.'
              },
              {
                label: 'Aporte alto: 650 / mes',
                badge: 'Acelerador retiro',
                tone: 'indigo',
                metrics: [
                  { label: 'Aportado total', value: '171,600' },
                  { label: 'Capital real 22 años', value: '311,355' },
                  { label: 'Renta mensual (4 %)', value: '~1,038 / mes' },
                ],
                summary: 'Abre la puerta real a adelantar varios años tu jubilación o reducir jornada laboral antes de los 65.'
              }
            ]}
            takeaway="Controlar tu tasa de ahorro aporta resultados previsibles y directos; perseguir rentabilidades milagrosas suele terminar en pérdidas."
          />

          <MythVsEvidenceCard
            title="Ahorrar únicamente lo que sobra al final de cada mes"
            mythLabel="Hábito ineficaz"
            myth="Dejar todo el salario en la cuenta corriente y esperar al día 30 para transferir al plan de jubilación «lo que haya sobrado después de pagar todo»."
            consequence="El gasto discrecional tiende a expandirse hasta ocupar todo el saldo visible en cuenta (ley de Parkinson financiera), dejando meses enteros sin aportar."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Programar una transferencia automática el día 1 o 2 del mes, nada más cobrar tu salario, y organizar el resto de gastos con el saldo libre resultante."
            explanation="Automatizar primero tu ahorro elimina la fatiga de decisión mensual y convierte el presupuesto restante en dinero disfrutable sin culpa."
            source="Richard Thaler & Shlomo Benartzi — Save More Tomorrow (Behavioral Economics)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Si recibes un aumento neto de 200 al mes en tu trabajo o actividad profesional, ¿qué regla práctica acelera tu plan de jubilación sin sentir que te privas hoy?"
            ]}
            solutionText="Aplicar la regla 50/50: destinas automáticamente 100 adicionales cada mes a tu transferencia de inversión para el retiro y disfrutas los otros 100 en mejorar tu calidad de vida actual. Así evitas la inflación total de estilo de vida manteniendo la motivación intacta."
            solutionExplanation="Incrementar tu tasa de ahorro con dinero nuevo que aún no formaba parte de tus hábitos cotidianos resulta mucho más fácil que recortar gastos ya consolidados."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-03" accentColor="emerald" objective="Priorizas tasa de ahorro constante y aportación automática mensual." />

          {/* CAP 4 */}
          <h2 id="interes-compuesto-real" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Interés compuesto e inflación: distinguir retorno nominal de retorno real
          </h2>
          <p>
            Cuando planificas un objetivo a veinte o treinta años, tu adversario más silencioso no es una semana mala en bolsa, sino la <strong>inflación acumulada</strong>. Con una subida media de precios del 3 % anual, 10,000 euros o dólares guardados sin rendimiento en una cuenta corriente equivalen tras 25 años a apenas 4,776 en poder de compra actual: pierden más de la mitad de lo que permiten comprar sin que el saldo bancario baje ni un céntimo.
          </p>
          <p>
            Por esa razón, proyectar tu jubilación con rentabilidades nominales —por ejemplo, un 7.5 % u 8 % anual sin descontar la subida de precios— crea una ilusión numérica peligrosa. Puedes ver un saldo futuro que parece altísimo hoy, pero que dentro de veinticinco años pagará un alquiler y una cesta de la compra mucho más caros. Al trabajar siempre en <strong>términos reales</strong> mediante la fórmula de Fisher, todas tus metas quedan expresadas en moneda constante de hoy.
          </p>
          <p>
            Usa el simulador interactivo siguiente para comprobar la diferencia entre el capital nominal que aparecerá en tu pantalla dentro de 25 años y el <strong>poder adquisitivo real</strong> que realmente tendrá ese dinero una vez descontadas inflación y comisiones anuales (TER).
          </p>

          <FinanceCalculatorCard
            mode="compound"
            title="Proyector de interés compuesto real para jubilación (ajustado por inflación y TER)"
            subtitle="Ajusta capital inicial, aporte mensual, años hasta tu retiro, inflación esperada y comisión TER para ver tu patrimonio en poder de compra actual."
            accentColor="emerald"
            defaults={{ initial: 10000, monthly: 350, years: 25, nominalRate: 7, inflation: 2.5, ter: 0.2 }}
          />

          <FormulaCard
            title="Fórmula exacta de Fisher: retorno real frente a retorno nominal"
            formula="Retorno real = [ (1 + r_nominal) ÷ (1 + inflación) ] − 1"
            variables={[
              { symbol: 'r_nominal', label: 'Rentabilidad anual bruta o neta de comisiones antes de inflación' },
              { symbol: 'inflación', label: 'IPC medio anual esperado durante tu horizonte de retiro' },
              { symbol: 'Retorno real', label: 'Crecimiento verdadero anual de tu capacidad de compra' },
            ]}
            example={{
              title: 'Ejemplo: cartera al 7.5 % nominal neto con 2.8 % de inflación media',
              inputs: ['Retorno nominal: 7.5 %', 'Inflación esperada: 2.8 %'],
              calculation: '(1.075 ÷ 1.028) − 1 = 1.04572 − 1 = 0.04572',
              result: '4.57 % de rentabilidad real anual',
            }}
            takeaway="Una resta rápida (7.5 % − 2.8 % = 4.7 %) ofrece una buena aproximación mental; la fórmula de Fisher entrega la cifra exacta."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Celebrar un depósito al 3 % anual cuando la inflación ronda el 3.5 %"
            mythLabel="Ilusión monetaria"
            myth="Mantener ahorros destinados a la jubilación dentro de 25 años en cuentas o depósitos al 3 % pensando que «nunca pierdo dinero porque el saldo siempre sube»."
            consequence="Después de impuestos sobre los intereses y tras descontar la inflación, tu poder de compra real retrocede silenciosamente cada año."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Evaluar siempre la rentabilidad real neta tras comisiones e impuestos; usar cuentas remuneradas para tu fondo de emergencia y activos productivos diversificados para metas a ≥ 10 años."
            explanation="Preservar el número nominal en el extracto no equivale a preservar tu calidad de vida futura."
            source="SEC Investor.gov — Inflation & Purchasing Power Risk"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Calcula con la fórmula de Fisher el retorno real anual antes de impuestos de un bono soberano que paga 4.5 % nominal cuando la inflación se sitúa en el 2.5 %."
            ]}
            solutionText="Retorno real = (1.045 ÷ 1.025) − 1 = 1.0195 − 1 = 1.95 % real anual antes de impuestos. Como ves, la resta simple (4.5 % − 2.5 % = 2.0 %) sirve como atajo mental rápido muy cercano a la cifra exacta."
            solutionExplanation="Acostumbrarte a traducir cualquier oferta financiera a retorno real te permite comparar cuentas, bonos y bolsas con un criterio limpio."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-04" accentColor="emerald" objective="Proyectas metas financieras en términos reales descontando inflación." />

          {/* CAP 5 */}
          <h2 id="colchon-previo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Colchón de tranquilidad previo antes de bloquear ahorros para el retiro
          </h2>
          <p>
            Antes de comprometer un solo euro o dólar en vehículos de jubilación a veinte años —y especialmente en planes previsionales con restricciones de liquidez— necesitas levantar los cimientos defensivos de tu economía doméstica. Invertir para el largo plazo mientras arrastras deuda de tarjeta de crédito al 18 % TAE o con apenas unos cientos de euros en el banco es como intentar llenar un cubo con un agujero grande en el fondo.
          </p>
          <p>
            La secuencia más robusta sigue tres escalones claros. Primero, liquidar cualquier deuda cara de consumo (tarjetas revolving, microcréditos o préstamos personales por encima del 7 % TAE), porque cancelarla equivale a obtener una rentabilidad garantizada libre de impuestos igual al interés que dejas de pagar. Segundo, construir un <strong>fondo de emergencia líquido</strong> equivalente a 3–6 meses de tus gastos esenciales (alquiler/hipoteca, alimentación, suministros, salud y transporte) en una cuenta remunerada o fondo monetario accesible en 24–48 horas.
          </p>
          <p>
            Solo cuando esa red de seguridad está completa tiene sentido activar tus aportaciones periódicas a largo plazo. Ese colchón previo cumple además una función psicológica insustituible: si aparece una avería grave, una baja médica o un cambio laboral temporal, cubres el bache con efectivo y jamás te ves forzado a vender tus inversiones de retiro en mitad de una caída bursátil.
          </p>

          <ProtocolCard
            title="Escalera de orden financiero previo al ahorro para el retiro"
            subtitle="Verifica estos 4 escalones antes de bloquear capital en planes de largo plazo."
            duration="Revisión inicial"
            intensity="Cimiento obligatorio"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Presupuesto base positivo sin descubierto bancario',
                detail: 'Confirma que tus ingresos mensuales superan de forma estable tus gastos fijos y variables esenciales.'
              },
              {
                label: 'Liquidar deudas de consumo con interés superior al 7 % TAE',
                detail: 'Prioriza tarjetas de crédito aplazadas y préstamos personales caros antes de buscar rentabilidad en mercados financieros.'
              },
              {
                label: 'Completar un fondo de emergencia líquido de 3 a 6 meses de gastos esenciales',
                detail: 'Ejemplo: si tus gastos esenciales suman 1,350 EUR/mes, reúne entre 4,050 y 8,100 EUR en cuenta remunerada o fondo monetario inmediato.',
                cue: 'Si trabajas como autónomo o tienes dependientes, apunta hacia 6 meses completos.'
              },
              {
                label: 'Activar la transferencia automática mensual hacia tu cartera de retiro',
                detail: 'Con la retaguardia cubierta, tu capital de largo plazo puede atravesar ciclos bursátiles enteros sin interrupciones forzadas.'
              }
            ]}
            note="Excepción valiosa: si tu empresa iguala tu aporte al plan laboral (employer match), captura ese mínimo gratuito mientras terminas de completar el fondo de emergencia."
          />

          <MythVsEvidenceCard
            title="Bloquear todo tu ahorro en un plan ilíquido teniendo solo 500 EUR en cuenta"
            mythLabel="Orden invertido"
            myth="Aportar 400 EUR mensuales a un plan de pensiones bloqueado hasta la jubilación manteniendo menos de un mes de gastos disponibles en liquidez."
            consequence="Ante la primera reparación de coche, factura dental o mes sin ingresos, acabas recurriendo a préstamos al 18 % que destruyen varios años de rentabilidad del plan."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Completar primero 3 a 6 meses de liquidez segura en cuenta accesible y activar después las aportaciones regulares de inversión y planes de jubilación."
            explanation="La liquidez de corto plazo no compite con tu inversión a 25 años: es el escudo que le permite sobrevivir intacta."
            source="Finanzas para Todos (CNMV / Banco de España) — Fondo de emergencia"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "¿En qué vehículo concreto conviene guardar tu fondo de emergencia de 5 meses frente al capital destinado a tu jubilación dentro de 20 años?"
            ]}
            solutionText={`• Fondo de emergencia (horizonte inmediato): cuenta bancaria remunerada con garantía de depósitos o fondo monetario de muy corto plazo con liquidez diaria y volatilidad casi nula.
• Cartera de jubilación (horizonte ≥ 15–20 años): fondos indexados o ETFs globales diversificados combinados con renta fija según tu horizonte y tolerancia al riesgo.`}
            solutionExplanation="Emparejar cada objetivo temporal con un vehículo de liquidez y volatilidad compatibles previene ventas forzadas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Matemática del Retiro"
            question="¿Por qué es un error proyectar tu pensión privada dentro de 25 años usando un 8 % nominal sin descontar la inflación?"
            options={[
              "Porque sobreestima drásticamente lo que realmente podrás comprar con ese saldo en el futuro",
              "Porque la inflación aumenta automáticamente el valor de compra del dinero",
              "Porque las calculadoras financieras prohíben tasas mayores al 3 %",
              "Porque la renta fija siempre rinde más que la inflación"
            ]}
            correctIndex={0}
            explanation="Trabajar con retornos reales (descontando inflación estimada) expresa tu meta en capacidad de compra equivalente de hoy."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-05" accentColor="emerald" objective="Aseguras liquidez y ausencia de deuda cara antes de invertir." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Construcción del Patrimonio</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: vehículos fiscales, renta variable/fija, DCA, comisiones y rebalanceo.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="vehiculos-retiro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Cuentas privadas, planes con diferimiento fiscal y fondos indexados globales
          </h2>
          <p>
            Una vez definida tu meta y asegurado tu colchón líquido, toca elegir los envases legales donde vivirá tu dinero durante las próximas décadas. El orden de prioridad suele empezar en tu propio lugar de trabajo: si tu empleador ofrece aportación igualada (<em>employer match</em>, como un 401(k) en Estados Unidos o un plan de empleo corporativo en Europa y Latinoamérica), capturar el porcentaje máximo igualado representa una rentabilidad inmediata del 100 % sobre ese tramo que ningún mercado puede superar.
          </p>
          <p>
            El segundo bloque evalúa cuentas con <strong>ventaja o diferimiento fiscal</strong> frente a cuentas privadas abiertas de inversión. Los planes de pensiones individuales pueden aportar deducciones interesantes hoy si tributas en tramos marginales elevados, pero suelen imponer restricciones de rescate y tributar íntegramente al retirarlos. Por ello, muchos ahorradores combinan el aprovechamiento selectivo de planes fiscales de bajas comisiones con una cartera propia en <strong>fondos indexados globales o ETFs</strong> que mantiene flexibilidad total, transparencia diaria y costes mínimos (TER ≤ 0.25 %).
          </p>
          <p>
            Antes de contratar cualquier vehículo previsional —especialmente seguros de ahorro vinculados (unit-linked) o planes bancarios comercializados en oficina—, solicita siempre el documento oficial de datos fundamentales (KID/DFI) y suma todas las comisiones anuales: gestión, depositaría, costes de póliza y posibles penalizaciones por rescate anticipado. La sencillez y transparencia ganan casi siempre a los envoltorios complejos.
          </p>

          <ProtocolCard
            title="Auditoría de vehículos previsionales en 4 pasos"
            subtitle="Orden práctico para elegir dónde invertir cada euro destinado a tu retiro."
            duration="15 min"
            intensity="Selección de vehículos"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Revisar si existe aportación compartida de empresa (employer match)',
                detail: 'Ejemplo: con salario anual de 36,000 y match 100 % hasta el 4 %, aportar 1,440 añade otros 1,440 gratuitos → 2,880 invertidos al año desde el día uno.'
              },
              {
                label: 'Comparar beneficio fiscal real de planes previsionales en tu país',
                detail: 'Evalúa si la deducción actual supera el impuesto previsto al rescatar en tu jubilación y comprueba las condiciones de liquidez.'
              },
              {
                label: 'Exigir vehículos indexados amplios con TER ≤ 0.25 % y réplica física',
                detail: 'Prioriza índices globales amplios (MSCI World, FTSE All-World o ACWI) con gran tamaño de fondo y sin comisiones de entrada ni permanencias.'
              },
              {
                label: 'Complementar con cuenta privada indexada de libre disposición',
                detail: 'Si aspiras a jubilación temprana antes de la edad legal de rescate de planes públicos/privados, esta cartera puente financiará esos años intermedios.',
                cue: 'En países como España, los fondos indexados permiten traspasos entre fondos sin tributar plusvalías intermedias.'
              }
            ]}
            note="Nunca firmes un producto de ahorro a 20 años basándote solo en un folleto comercial; verifica siempre el coste total anual en el documento oficial."
          />

          <MythVsEvidenceCard
            title="Contratar productos bancarios complejos con permanencias de 10 años y comisiones ocultas"
            mythLabel="Trampa comercial"
            myth="Firmar seguros vinculados opacos o planes bancarios «recomendados» en sucursal sin revisar la tabla de penalizaciones por rescate ni la suma total de gastos anuales."
            consequence="Las comisiones iniciales, de póliza y de gestión interna del 2 %+ consumen los primeros tres a cinco años completos de rentabilidad."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Exigir siempre el documento KID/DFI oficial, verificar que no existen penalizaciones de salida y elegir fondos o planes indexados transparentes con comisiones bajas."
            explanation="La transparencia de costos totales es el filtro defensivo más eficaz para proteger décadas de ahorro."
            source="CNMV / EIOPA — Cost and Past Performance Reports"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Tu empresa iguala al 100 % tus aportaciones hasta un 3 % de tu salario bruto dentro de un plan de empleo corporativo con comisiones razonables. ¿Qué conviene hacer antes de invertir excedentes en tu bróker privado?"
            ]}
            solutionText="Aportar primero el 3 % completo al plan corporativo para capturar el 100 % de la igualación salarial —de lo contrario renuncias voluntariamente a parte de tu propia remuneración— y dirigir después el resto de tu ahorro mensual hacia tu cartera indexada personal."
            solutionExplanation="El employer match ofrece una ganancia inmediata y segura que multiplica tu base de capitalización desde el primer mes."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-06" accentColor="emerald" objective="Seleccionas vehículos transparentes y priorizas ventajas laborales reales." />

          {/* CAP 7 */}
          <h2 id="renta-variable-fija" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Renta variable frente a renta fija según décadas faltantes hasta el retiro
          </h2>
          <p>
            Diseñar una cartera para la jubilación consiste en equilibrar dos fuerzas opuestas: el riesgo de volatilidad a corto plazo (caídas bursátiles) y el riesgo de longevidad e inflación a largo plazo (quedarte sin poder de compra a los 85 años). La <strong>renta variable global</strong> aporta el motor histórico de crecimiento real por encima de la inflación, mientras la <strong>renta fija de calidad</strong> (bonos soberanos y deuda de corta/media duración) modera los vaivenes para que nunca abandones tu estrategia.
          </p>
          <p>
            La proporción adecuada evoluciona a lo largo de tu vida. Cuando te faltan entre 20 y 35 años para retirarte, cuentas con décadas para atravesar varias recesiones y aprovechar cada caída con nuevas aportaciones; mezclas de 80/20 o 75/25 suelen encajar bien si toleras retrocesos temporales de -25 % a -30 %. Al acercarte a la franja de 10 a 19 años antes del retiro, ir reforzando la renta fija hacia 65/35 o 60/40 protege el capital acumulado.
          </p>
          <p>
            Un error igual de grave que asumir demasiado riesgo es caer en el extremo opuesto y pasar toda tu cartera al 100 % efectivo el día de tu jubilación. Si te retiras a los 65 y vives hasta los 90 o 95, tu dinero todavía tiene un horizonte de veinticinco a treinta años de inversión: mantener una porción moderada en activos reales y renta variable (por ejemplo entre 45 % y 60 %) resulta vital para que tus rentas sigan el ritmo de los precios.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Horizonte al retiro</th>
                  <th className="px-4 py-3 font-bold">Mezcla orientativa (RV / RF)</th>
                  <th className="px-4 py-3 font-bold">Objetivo dominante</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">20 a 35 años</td>
                  <td className="px-4 py-3 text-slate-700">80–90 % Renta Variable / 10–20 % Renta Fija</td>
                  <td className="px-4 py-3 text-slate-600">Maximizar crecimiento real compuesto</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">10 a 19 años</td>
                  <td className="px-4 py-3 text-slate-700">65–75 % Renta Variable / 25–35 % Renta Fija</td>
                  <td className="px-4 py-3 text-slate-600">Equilibrar acumulación con control de caídas</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">0 a 9 años / Retiro</td>
                  <td className="px-4 py-3 text-slate-700">45–60 % Renta Variable / 40–55 % Renta Fija + Efectivo</td>
                  <td className="px-4 py-3 text-slate-600">Proteger rentas inmediatas sin frenar la defensa frente a inflación</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ScenarioCompareCard
            title="Caída temporal estimada en un desplome severo de bolsa (-35 %)"
            subtitle="Cómo reacciona cada asignación orientativa (asumiendo renta fija de corta/media duración estable) sobre un patrimonio de 100,000."
            accentColor="emerald"
            scenarios={[
              {
                label: 'Cartera 80/20',
                badge: 'Etapa joven',
                tone: 'emerald',
                metrics: [
                  { label: 'Caída porcentual', value: '-28.0 %' },
                  { label: 'Retroceso temporal', value: '-28,000' },
                  { label: 'Potencial real', value: 'Alto a 25+ años' },
                ],
                summary: 'Requiere estómago firme para seguir aportando sin dudar durante crisis profundas.'
              },
              {
                label: 'Cartera 60/40',
                badge: 'Transición / Equilibrio',
                tone: 'indigo',
                metrics: [
                  { label: 'Caída porcentual', value: '-21.0 %' },
                  { label: 'Retroceso temporal', value: '-21,000' },
                  { label: 'Potencial real', value: 'Moderado-Alto' },
                ],
                summary: 'El clásico equilibrio histórico para combinar crecimiento real y serenidad.'
              },
              {
                label: 'Cartera 40/60',
                badge: 'Cerca del retiro',
                tone: 'slate',
                metrics: [
                  { label: 'Caída porcentual', value: '-14.0 %' },
                  { label: 'Retroceso temporal', value: '-14,000' },
                  { label: 'Estabilidad', value: 'Prioritaria' },
                ],
                summary: 'Recorta a la mitad el golpe bursátil manteniendo todavía motor parcial contra inflación.'
              }
            ]}
            takeaway="Antes de fijar tu porcentaje en bolsa, pregúntate con honestidad si dormirías tranquilo viendo esa cifra concreta en negativo."
          />

          <MythVsEvidenceCard
            title="Pasar toda la cartera a 100 % liquidez al jubilarse a los 65 años"
            mythLabel="Exceso de cautela contraproducente"
            myth="Liquidar todas tus inversiones al efectivo el primer mes de jubilación pensando que «a partir de ahora ya no puedo asumir ningún riesgo»."
            consequence="Si vives hasta los 90 años, veinticinco años de inflación pulverizan el poder adquisitivo de un capital que no genera rendimiento real."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Conservar los primeros años de gasto en efectivo y bonos cortos, pero mantener una fracción relevante (40 %–60 %) en renta variable global diversificada para defender tus rentas a 25 años."
            explanation="En jubilación existen dos riesgos simultáneos: la volatilidad de corto plazo y la erosión silenciosa por longevidad e inflación."
            source="Vanguard — Investing in Retirement & Longevity Risk"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Con una cartera valorada en 100,000 invertida en una mezcla 70 % renta variable / 30 % renta fija, ¿qué retroceso temporal aproximado deberías tolerar con calma si las bolsas mundiales caen un -30 %?"
            ]}
            solutionText="La parte en renta variable son 70,000; una caída del -30 % equivale a -21,000 temporales en esa pata (un -21 % sobre tu cartera total si los bonos permanecen planos). Si ver caer tu saldo de 100,000 a 79,000 te haría vender, conviene aumentar hoy tu colchón en renta fija hacia 60/40 o 50/50."
            solutionExplanation="Traducir porcentajes abstractos a dinero real te revela tu verdadera tolerancia emocional antes de una crisis."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-07" accentColor="emerald" objective="Ajustas la proporción entre renta variable y fija a tu horizonte y tolerancia." />

          {/* CAP 8 */}
          <h2 id="aportaciones-dca" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Aportaciones automáticas periódicas (DCA) frente al miedo a máximos históricos
          </h2>
          <p>
            Uno de los obstáculos psicológicos más frecuentes al construir un patrimonio para la jubilación es ver los índices bursátiles cerca de máximos históricos y decidir «esperar un par de meses a que corrijan». Lo que casi nadie percibe es que, en mercados que crecen con la economía mundial a lo largo de décadas, los máximos históricos son un evento frecuente y normal, no una señal automática de desplome inminente.
          </p>
          <p>
            Las <strong>aportaciones automáticas periódicas (DCA, Dollar-Cost Averaging)</strong> desactivan por completo la parálisis por análisis. Cuando aportas una cifra fija —por ejemplo, 300 EUR cada día 2 del mes— suceden dos cosas muy beneficiosas: en meses alcistas tu patrimonio crece, y en meses bajistas esa misma cuota compra automáticamente más participaciones a precio rebajado. Con precios sucesivos de 100, 80 y 110, tres aportes de 300 compran 3.00, 3.75 y 2.73 participaciones (9.48 en total), rebajando tu coste medio y potenciando tu saldo en cuanto el ciclo se normaliza.
          </p>
          <p>
            Mirado con perspectiva de veinte o veinticinco años, sufrir correcciones bursátiles durante tus primeros cinco o diez años de ahorro no es una tragedia, sino una oportunidad extraordinaria: tu patrimonio acumulado previo es todavía pequeño mientras estás comprando miles de participaciones baratas que capitalizarán durante décadas.
          </p>

          <ProtocolCard
            title="Protocolo de aportación automática DCA a prueba de titulares"
            subtitle="Configura tu sistema una vez y deja que trabaje en segundo plano cada mes."
            duration="10 min (una sola vez)"
            intensity="Automatización mensual"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Programar transferencia periódica fija el día 2 tras cobrar',
                detail: 'Desvincula el aporte de tu estado de ánimo o de las noticias económicas de esa semana.'
              },
              {
                label: 'Activar compra periódica o recordatorio fijo en horario de mercado',
                detail: 'Usa planes de inversión periódicos sin coste mínimo alto o agrupa bimestralmente para mantener la comisión de compra ≤ 0.5 %.'
              },
              {
                label: 'Aplicar la regla de silencio informativo diario',
                detail: 'Desactiva alertas de cotizaciones en el móvil; tu horizonte se mide en décadas, no en titulares intradía.',
                cue: 'Si un mes cae la bolsa un -15 %, tu transferencia compra automáticamente más participaciones.'
              }
            ]}
            note="Solo se pausa una aportación DCA por cambios reales en tu empleo o emergencias familiares, nunca por pronósticos de prensa."
          />

          <MythVsEvidenceCard
            title="Pausar las aportaciones mensuales cada vez que la prensa anuncia «posible recesión»"
            mythLabel="Error de conducta"
            myth="Apagar la orden mensual cuando la bolsa empieza a caer y reactivarla meses después cuando los titulares vuelven a ser optimistas tras un rebote del +25 %."
            consequence="Te pierdes precisamente los meses de compra barata que elevan el rendimiento compuesto de los próximos quince años."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Mantener la transferencia mensual automática sin interrupciones a través de ciclos alcistas y bajistas, revisando únicamente una vez al año."
            explanation="En un plan DCA a 20–25 años, las caídas tempranas benefician al comprador constante que sigue acumulando participaciones."
            source="Bogleheads Wiki — Dollar-Cost Averaging & Stay the Course"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "¿Por qué una caída bursátil del -20 % durante los primeros 4 años de un plan de jubilación a 25 años beneficia al ahorrador que mantiene intactas sus aportaciones mensuales?"
            ]}
            solutionText="Porque al principio de tu plan el capital acumulado todavía es pequeño, de modo que la pérdida en papel es reducida mientras cada nueva cuota mensual compra un 25 % más de participaciones al mismo desembolso. Esas participaciones extra compradas en descuento compondrán durante los siguientes 20 años."
            solutionExplanation="Cambiar la mirada de «qué vale hoy mi cartera» a «cuántas participaciones de empresas productivas estoy acumulando» te aporta una calma enorme."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-08" accentColor="emerald" objective="Sostienes aportaciones periódicas ignorando el ruido informativo diario." />

          {/* CAP 9 */}
          <h2 id="comisiones-anuales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 9. El peso silencioso de las comisiones: por qué un 1.8 % anual recorta tu retiro
          </h2>
          <p>
            Nadie puede garantizarte qué rentabilidad ofrecerán las bolsas mundiales en la próxima década, pero sí existe una variable que puedes controlar al céntimo desde el primer día: <strong>las comisiones recurrentes que pagas cada año</strong>. A diferencia de una pequeña tarifa puntual de compraventa, la comisión anual total (TER + custodia) se descuenta todos los años sobre el 100 % de tu patrimonio acumulado, tanto en los años buenos como en los años negativos.
          </p>
          <p>
            Al principio, un 1.80 % anual frente a un 0.20 % parece poca cosa sobre 5,000 EUR (80 EUR al año). Pero cuando llevas quince o veinticinco años ahorrando y tu fondo supera los 150,000 o 200,000 EUR, ese 1.60 % extra de peaje anual equivale a miles de euros que salen de tu bolsillo cada año y que además dejan de generar interés compuesto para el resto de tu jubilación.
          </p>
          <p>
            Las cifras de la tabla y la comparativa siguientes lo ilustran con claridad: con el mismo esfuerzo de 350/mes durante 25 años y la misma cartera antes de gastos (6 % anual), pasar de un vehículo indexado al 0.20 % a un fondo tradicional caro al 1.80 % recorta más de <strong>50,400</strong> de tu capital final —más de una quinta parte de todo tu esfuerzo de un cuarto de siglo.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Comisión anual (TER)</th>
                  <th className="px-4 py-3 font-bold">Tasa neta anual</th>
                  <th className="px-4 py-3 font-bold">Capital tras 25 años (350/mes)</th>
                  <th className="px-4 py-3 font-bold">Capital cedido en costes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">0.20 % (Indexado bajo coste)</td>
                  <td className="px-4 py-3 text-slate-700">5.80 %</td>
                  <td className="px-4 py-3 text-slate-700">235,483</td>
                  <td className="px-4 py-3 text-slate-600">Referencia base</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1.00 % (Gestión moderada)</td>
                  <td className="px-4 py-3 text-slate-700">5.00 %</td>
                  <td className="px-4 py-3 text-slate-700">208,650</td>
                  <td className="px-4 py-3 text-slate-600">-26,833</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1.80 % (Fondo tradicional caro)</td>
                  <td className="px-4 py-3 text-slate-700">4.20 %</td>
                  <td className="px-4 py-3 text-slate-700">185,081</td>
                  <td className="px-4 py-3 text-slate-600">-50,402</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ScenarioCompareCard
            title="Efecto compuesto de las comisiones en tu pensión privada a 25 años"
            subtitle="Aportación idéntica de 350/mes (105,000 aportados) sobre una rentabilidad bruta idéntica del 6.0 % anual."
            accentColor="emerald"
            scenarios={[
              {
                label: 'Indexado (0.20 % TER)',
                badge: 'Óptimo',
                tone: 'emerald',
                metrics: [
                  { label: 'Capital final', value: '235,483' },
                  { label: 'Renta 4 % mensual', value: '785 / mes' },
                  { label: 'Fuga en costes', value: 'Mínima' },
                ],
                summary: 'Retienes el máximo fruto del interés compuesto para financiar tus años de retiro.'
              },
              {
                label: 'Coste medio (1.00 % TER)',
                badge: 'Mejorable',
                tone: 'amber',
                metrics: [
                  { label: 'Capital final', value: '208,650' },
                  { label: 'Renta 4 % mensual', value: '695 / mes' },
                  { label: 'Fuga en costes', value: '-26,833' },
                ],
                summary: 'Pierdes unos 90 al mes de pensión privada vitalicia solo por una diferencia del 0.8 %.'
              },
              {
                label: 'Tradicional (1.80 % TER)',
                badge: 'Muy caro',
                tone: 'rose',
                metrics: [
                  { label: 'Capital final', value: '185,081' },
                  { label: 'Renta 4 % mensual', value: '617 / mes' },
                  { label: 'Fuga en costes', value: '-50,402' },
                ],
                summary: 'Cedes más de 50,000 y 168 mensuales de renta futura sin recibir mayor seguridad a cambio.'
              }
            ]}
            takeaway="Auditar el TER de tus fondos o planes actuales suele ser el aumento de pensión futura más seguro y rápido que existe."
          />

          <MythVsEvidenceCard
            title="Fijarse solo en la comisión de compra-venta ignorando el TER anual interno"
            mythLabel="Trampa de visibilidad"
            myth="Elegir el fondo de la sucursal bancaria porque «no me cobran comisión al suscribir cada mes», pasando por alto que el fondo descuenta un 2.1 % anual interno en su valor liquidativo."
            consequence="El coste recurrente del 2.1 % anual sobre todo el saldo acumulado resulta decenas de veces más caro que pagar una tarifa pequeña puntual."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Sumar siempre el coste total recurrente (TER del fondo + depositaría + custodia del bróker) buscando un total ≤ 0.30 % anual para carteras indexadas."
            explanation="El TER se descuenta automáticamente cada día dentro del precio del fondo; no llega en una factura aparte, pero frena tu saldo sin descanso."
            source="SEC Investor.gov — How Fees and Expenses Affect Your Investment Portfolio"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Revisa hoy el último informe anual o la ficha DFI/KID de cualquier plan de pensiones o fondo que poseas y anota su porcentaje exacto de gastos corrientes anuales."
            ]}
            solutionText="Criterio de evaluación rápido: ≤ 0.30 % total anual es excelente para gestión indexada global; entre 0.31 % y 0.70 % es aceptable si incluye gestión automatizada (roboadvisor); por encima de 1.00 % merece comparar alternativas indexadas equivalentes y valorar un traspaso sin peaje fiscal si tu normativa lo permite."
            solutionExplanation="Recortar un 1.2 % de comisiones anuales produce una mejora directa, permanente y libre de riesgo sobre tu pensión futura."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-09" accentColor="emerald" objective="Evalúas el coste total anual y eliminas fricciones innecesarias." />

          {/* CAP 10 */}
          <h2 id="rebalanceo-anual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Rebalanceo disciplinado anual: mantener el riesgo bajo control sin predecir mercados
          </h2>
          <p>
            A lo largo de varios años alcistas, la renta variable suele crecer más deprisa que la renta fija, haciendo que una cartera diseñada como 70/30 derive de forma natural hacia un 80/20 o incluso 84/16. Si no corriges esa deriva, llegas a la siguiente recesión con bastante más riesgo del que habías aceptado inicialmente. El <strong>rebalanceo anual</strong> devuelve tus pesos a la mezcla prevista sin necesidad de adivinar cuándo llegará la próxima crisis.
          </p>
          <p>
            Durante la etapa de acumulación tienes una ventaja enorme: en lugar de vender participaciones con ganancias —lo que podría disparar impuestos en muchos países—, puedes <strong>rebalancear con tus nuevas aportaciones mensuales</strong>. Si tu cartera de 50,000 tiene 37,500 en renta variable (75 %) frente a tu meta del 70 %, simplemente diriges tus próximos aportes íntegramente a renta fija hasta restaurar el equilibrio.
          </p>
          <p>
            Cuando el patrimonio crece y los aportes nuevos no bastan para cerrar una brecha amplia, fija una única revisión al año combinada con una banda de tolerancia de ±5 puntos porcentuales. Si tu país ofrece traspasos exentos entre fondos indexados o cuentas previsionales con diferimiento fiscal, podrás ajustar el exceso con cero peaje tributario.
          </p>

          <ProtocolCard
            title="Protocolo de rebalanceo anual sin ventas innecesarias"
            subtitle="Procedimiento limpio en 4 pasos para mantener alineado el riesgo de tu cartera de jubilación."
            duration="15 min / año"
            intensity="1 vez al año"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Comprobar los pesos actuales frente a tu objetivo (ej. 70/30)',
                detail: 'Divide el saldo de cada bloque entre el total de tu cartera de retiro en una fecha fija del año.'
              },
              {
                label: 'Aplicar la banda de ±5 puntos porcentuales',
                detail: 'Si tu desviación está dentro de ±4.9 puntos, no ejecutes ventas: evita fricción y continúa tu plan normal.'
              },
              {
                label: 'Dirigir las nuevas aportaciones al bloque infraponderado',
                detail: 'Si la bolsa subió mucho, aporta a renta fija; si la bolsa cayó con fuerza, dirige tus cuotas a renta variable barata.'
              },
              {
                label: 'Ejecutar traspaso o ajuste solo por el exceso restante',
                detail: 'Prioriza traspasos exentos o ajustes dentro de cuentas con diferimiento fiscal antes de vender con plusvalías en cuenta gravada.'
              }
            ]}
            note="El rebalanceo disciplina tus emociones: te obliga a reducir peso en lo que está eufórico y a reforzar lo que está temporalmente castigado."
          />

          <MythVsEvidenceCard
            title="Rebalancear cada semana pagando comisiones e impuestos innecesarios"
            mythLabel="Hiperactividad costosa"
            myth="Entrar todos los viernes a mover dinero entre fondos por pequeñas oscilaciones del 1 % para mantener el porcentaje exacto al decimal."
            consequence="Multiplicas costes operativos, spreads y tributación por plusvalías sin obtener mejora real en el riesgo de tu retiro."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Realizar una revisión única anual en fecha fija o cuando algún activo se desvíe ≥ 5 puntos porcentuales de su peso objetivo."
            explanation="La revisión anual logra el mejor equilibrio práctico entre control del riesgo, paz mental y eficiencia fiscal."
            source="Vanguard Research — Portfolio Rebalancing Frequency Analysis"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Tu cartera objetivo es 60 % renta variable / 40 % renta fija y hoy suma 100,000 distribuidos en 52,000 en acciones y 48,000 en bonos tras un año bajista. ¿Qué ajuste exacto restaura la mezcla 60/40?"
            ]}
            solutionText="Debes mover o traspasar 8,000 desde tu bloque de Renta Fija hacia tu bloque de Renta Variable, dejando la cartera en 60,000 (60 %) y 40,000 (40 %). Así aprovechas los precios rebajados de la bolsa de forma puramente mecánica."
            solutionExplanation="Ese ajuste anual captura el rebote posterior sin exigir valentía ni predicciones macroeconómicas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Acumulación"
            question="¿Cómo puedes rebalancear una cartera 70/30 que se desvió a 76/24 sin generar impuestos por venta de participaciones con ganancias?"
            options={[
              "Dirigiendo tus nuevas aportaciones mensuales directamente hacia el activo que quedó por debajo de su peso objetivo",
              "Retirando el 100 % a efectivo y volviendo a comprar desde cero",
              "Duplicando la comisión del fondo cada diciembre",
              "Dejando de aportar durante tres años seguidos"
            ]}
            correctIndex={0}
            explanation="Rebalancear mediante flujos nuevos de ahorro corrige desviaciones suavemente sin desencadenar tributación por plusvalías."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-10" accentColor="emerald" objective="Rebalanceas con disciplina preservando riesgo objetivo y eficiencia fiscal." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Transición y Retiro Sostenible</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: glidepath, riesgo de secuencia, cubos de liquidez y fiscalidad.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="transicion-glidepath" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 11. Estrategia de transición (Glidepath) en los 5 años previos a retirarte
          </h2>
          <p>
            En planificación del retiro existe una ventana especialmente delicada conocida como la «zona de peligro patrimonial»: comprende los cinco años anteriores y los cinco años posteriores a tu fecha de jubilación. En ese momento tu patrimonio se encuentra cerca de su tamaño máximo, de modo que una caída fuerte de los mercados tiene un impacto monetario enorme y ya no te quedan veinticinco años de salario laboral para reponerla.
          </p>
          <p>
            Para atravesar esa frontera con suavidad se utiliza un <strong>Glidepath (senda de aterrizaje gradual)</strong>. En lugar de llegar al último mes de trabajo con un 80 % o 90 % en bolsa y jugarte la fecha de retiro a cara o cruz, comienzas cuatro o cinco años antes a reducir el peso de la renta variable de forma escalonada —por ejemplo, unos 4 puntos porcentuales por año desde 75 % hasta 55 %— mientras llenas tu colchón de liquidez y bonos cortos.
          </p>
          <p>
            La manera más elegante de ejecutar ese aterrizaje es utilizar tus últimos años de mayores ingresos laborales: en lugar de vender acciones con fuertes ganancias acumuladas, rediriges tus aportaciones nuevas, pagas extras y bonos directamente a construir los Cubos 1 y 2 de liquidez y renta fija. Así reduces volatilidad paso a paso y minimizas impuestos al mismo tiempo.
          </p>

          <ProtocolCard
            title="Protocolo Glidepath: aterrizaje suave en 5 años hacia tu retiro"
            subtitle="Ejemplo de transición escalonada desde 75 % RV / 25 % RF hasta 55 % RV / 45 % RF + liquidez."
            duration="5 años previos"
            intensity="Ajuste anual gradual"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Año -5: Auditoría real de fecha objetivo y brecha actualizada (75 % RV / 25 % RF)',
                detail: 'Recalcula tu pensión estimada oficial y comprueba si tu patrimonio previsto cubre tu meta con margen.'
              },
              {
                label: 'Año -4 y Año -3: Redirigir nuevos aportes hacia renta fija corta (71 % → 67 % RV)',
                detail: 'Empieza a llenar el Cubo 2 (bonos gubernamentales de alta calidad 1–5 años) usando tu flujo salarial sin malvender acciones.'
              },
              {
                label: 'Año -2: Comenzar a construir el Cubo 1 de efectivo líquido (63 % RV)',
                detail: 'Reserva el primer año completo de tu brecha anual en cuentas remuneradas o letras del Tesoro a corto plazo.'
              },
              {
                label: 'Año -1 y Fecha de retiro: Completar 2 años líquidos y fijar cartera inicial (59 % → 55 % RV)',
                detail: 'Llegas al día uno de jubilación con 24 meses de gastos cubiertos en liquidez y 3–4 años adicionales en bonos estables.',
                cue: 'Si en el año -2 hay una caída fuerte, tu flexibilidad de 12–24 meses te evita vender en el mínimo.'
              }
            ]}
            note="Ajusta los porcentajes finales a tu propia pensión garantizada: quien cubre el 80 % de sus gastos con pensión pública puede tolerar más RV en el resto."
          />

          <MythVsEvidenceCard
            title="Esperar al último mes de trabajo para bajar de 90 % acciones a 50 % acciones"
            mythLabel="Aterrizaje brusco"
            myth="Mantener casi toda la cartera en renta variable hasta la semana exacta en que cumples 65 años pensando «ese día vendo la mitad y paso a bonos»."
            consequence="Si justo en ese trimestre ocurre una crisis financiera, te ves atrapado entre vender con un descuento fuerte o retrasar tu jubilación varios años."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Iniciar la transición Glidepath 4 a 5 años antes de tu fecha prevista, escalonando ajustes anuales y priorizando el desvío de nuevos aportes."
            explanation="Repartir la transición en cinco ejercicios diluye por completo la dependencia de la suerte de un único año bursátil."
            source="Wade Pfau — Retirement Planning Guidebook (Glidepath & Sequence Risk)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Te faltan 3 años para jubilarte y tu cartera actual está en 80 % renta variable / 20 % renta fija. ¿Cómo diseñarías el paso gradual hacia una mezcla 60/40?"
            ]}
            solutionText="Reducir aproximadamente 6.5–7 puntos porcentuales de renta variable por año (80 % → 73 % → 66 % → 60 %) dirigiendo el 100 % de tus últimos aportes salariales y primas a construir el Cubo 1 de efectivo y el Cubo 2 de renta fija corta, complementando solo la parte que falte mediante traspasos o rebalanceos anuales."
            solutionExplanation="Usar tus últimos flujos de nómina para llenar la pata defensiva suaviza tanto la volatilidad como la factura fiscal."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-11" accentColor="emerald" objective="Planificas el aterrizaje suave de riesgo cinco años antes del retiro." />

          {/* CAP 12 */}
          <h2 id="secuencia-retornos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Riesgo de secuencia de retornos y cómo evitar vender acciones en un desplome
          </h2>
          <p>
            Durante la etapa de ahorro, el orden en que llegan los años buenos y los años malos importa relativamente poco si mantienes tu dinero invertido. Sin embargo, el día que comienzas a <strong>retirar efectivo mensualmente para vivir</strong>, el orden de las rentabilidades se vuelve decisivo. A este fenómeno se le llama <strong>riesgo de secuencia de retornos</strong>: dos jubilados con idéntica rentabilidad promedio a 30 años pueden obtener resultados opuestos si uno sufre un -25 % en sus dos primeros años mientras liquida participaciones cada mes.
          </p>
          <p>
            ¿Por qué es tan dañino vender renta variable durante un desplome? Porque para obtener los mismos 1,000 EUR mensuales debes vender muchas más participaciones a precio bajo; cuando el mercado rebota dos años después, esas participaciones ya no están en tu cuenta y nunca participan en la recuperación.
          </p>
          <p>
            La defensa práctica más clara y tranquilizadora es la <strong>Estrategia de los 3 Cubos (Buckets)</strong>. El <strong>Cubo 1</strong> guarda 1 a 2 años de tus retiros netos en efectivo remunerado o letras muy cortas; el <strong>Cubo 2</strong> aloja de 3 a 4 años adicionales en bonos soberanos de alta calidad; y el <strong>Cubo 3</strong> mantiene el resto en renta variable global para vencer a la inflación a largo plazo. Si llega un crash bursátil, vives con total calma de los Cubos 1 y 2 durante años y dejas que el Cubo 3 se recupere sin vender ni una sola acción barata.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Cubo patrimonial</th>
                  <th className="px-4 py-3 font-bold">Horizonte cubierto</th>
                  <th className="px-4 py-3 font-bold">Ejemplo (250k / retiro 10k año)</th>
                  <th className="px-4 py-3 font-bold">Instrumento típico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cubo 1 (Liquidez)</td>
                  <td className="px-4 py-3 text-slate-700">1 a 2 años de retiros</td>
                  <td className="px-4 py-3 text-slate-700">20,000</td>
                  <td className="px-4 py-3 text-slate-600">Cuenta remunerada, monetario o letras cortas</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cubo 2 (Estabilidad)</td>
                  <td className="px-4 py-3 text-slate-700">Años 3 a 6 de retiros</td>
                  <td className="px-4 py-3 text-slate-700">40,000</td>
                  <td className="px-4 py-3 text-slate-600">Renta fija gubernamental de alta calidad</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cubo 3 (Crecimiento)</td>
                  <td className="px-4 py-3 text-slate-700">Más de 7 años</td>
                  <td className="px-4 py-3 text-slate-700">190,000</td>
                  <td className="px-4 py-3 text-slate-600">Renta variable global indexada de bajas comisiones</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Sacar el gasto mensual vendiendo acciones en mitad de un crash bursátil"
            mythLabel="Error en fase de rentas"
            myth="Liquidar cada mes de forma ciega participaciones de tu fondo de renta variable cuando cotiza un -28 % por debajo de máximos para pagar facturas corrientes."
            consequence="Cristalizas pérdidas irreversibles reduciendo permanentemente el número de títulos que generarían la recuperación futura."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Retirar tus gastos mensuales del Cubo 1 (efectivo) o Cubo 2 (bonos cortos) durante los años bajistas, y rellenar esos cubos desde el Cubo 3 únicamente tras años positivos."
            explanation="Comprar entre 5 y 6 años de margen mediante los Cubos 1 y 2 neutraliza históricamente la mayoría de mercados bajistas severos."
            source="Morningstar — Bucket Approach to Retirement Income"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Si tu brecha mensual sobre la pensión pública es de 900 al mes, ¿cuánto dinero debería alojarse en tu Cubo 1 (2 años) y en tu Cubo 2 (4 años) al comenzar tu retiro?"
            ]}
            solutionText={`• Retiro anual necesario = 900 × 12 = 10,800 al año.
• Cubo 1 (2 años en liquidez inmediata) = 10,800 × 2 = 21,600.
• Cubo 2 (4 años en renta fija corta/media de alta calidad) = 10,800 × 4 = 43,200.
• Total defensivo = 64,800 (6 años enteros sin necesidad de vender acciones en caídas).`}
            solutionExplanation="Saber que tienes seis años de gastos cubiertos fuera de la bolsa apaga la ansiedad frente a cualquier titular financiero."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-12" accentColor="emerald" objective="Blinda tus primeros años jubilado mediante arquitectura de cubos." />

          {/* CAP 13 */}
          <h2 id="regla-retiro-seguro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Tasa segura de retiro (regla del 4 % ajustada y retiro flexible por cubos)
          </h2>
          <p>
            La famosa regla del 4 % nació como un experimento histórico deliberadamente rígido: asumía que el jubilado sacaba exactamente un 4 % inicial y subía esa cifra cada año con la inflación sin cambiar jamás un solo euro de gasto, aunque acabara de estallar una crisis bursátil histórica. En la vida real casi ninguna familia funciona como un robot ciego: todos distinguimos entre gastos fijos innegociables (vivienda, comida, salud) y gastos discrecionales flexibles (viajes largos, reformas estéticas o cambio de coche).
          </p>
          <p>
            Incorporar una flexibilidad modesta mediante <strong>reglas de retiro dinámicas o Guardrails</strong> (barandillas, popularizadas por Jonathan Guyton y William Klinger) eleva enormemente la durabilidad de tu patrimonio. El principio es muy sencillo: defines una banda saludable alrededor de tu tasa objetivo (por ejemplo, entre 3.2 % y 5.0 %). Si una caída bursátil empuja tu tasa actual por encima del 5.0 %, simplemente congelas la subida por inflación ese año o recortas temporalmente un 5 %–10 % de ocio discrecional; si varios años alcistas reducen tu tasa por debajo del 3.2 %, puedes permitirte un extra moderado.
          </p>
          <p>
            Para quienes valoran una certidumbre absoluta sobre los gastos básicos ante longevidad extrema (vivir hasta los 95 o 100 años), combinar tu pensión pública con una cartera de cubos —y en ciertos perfiles estudiar parcialmente una renta vitalicia transparente— crea un piso vital garantizado que libera el resto del capital para disfrutarlo con serenidad.
          </p>

          <FormulaCard
            title="Regla de retiro dinámico por bandas (Guardrails)"
            formula="Tasa actual de retiro = Retiro anual previsto ÷ Patrimonio actual de la cartera"
            variables={[
              { symbol: 'Banda normal', label: 'Entre 3.2 % y 5.0 % → mantienes tu retiro base ajustado por inflación' },
              { symbol: 'Alerta superior (> 5.0 %)', label: 'Congelas el ajuste de IPC o aplicas recorte temporal del 5 %–10 % en gasto opcional' },
              { symbol: 'Bonanza (< 3.2 %)', label: 'Puedes aumentar tu retiro un +5 % a +8 % para disfrutar la holgura acumulada' },
            ]}
            example={{
              title: 'Evaluación anual con retiro base de 10,000 sobre distintos saldos',
              inputs: ['Retiro base anual: 10,000', 'Caso A saldo: 210,000', 'Caso B saldo tras crisis: 185,000'],
              calculation: 'Caso A: 10,000 ÷ 210,000 = 4.76 % (dentro de banda → mantienes 10,000)\nCaso B: 10,000 ÷ 185,000 = 5.41 % (> 5.0 % → ajustas temporalmente a 9,000)',
              result: 'Ajustar apenas 1,000/año en años críticos blinda el fondo para décadas',
            }}
            takeaway="Una pequeña flexibilidad en gastos opcionales durante malos años protege tu patrimonio mucho mejor que bajar drásticamente tu nivel de vida de partida."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Aplicar mecánicamente el 4 % subiendo inflación incluso tras un -25 % bursátil"
            mythLabel="Rigidez innecesaria"
            myth="Exigirte subir tu retiro anual un +4 % por IPC en mitad de un año en que tu cartera ha caído un cuarto de su valor «porque lo dice la regla»."
            consequence="Aceleras innecesariamente la extracción de capital justo en el tramo más vulnerable de la curva."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Adoptar reglas flexibles (Guardrails): congelar uno o dos años la subida por inflación o pausar gastos discrecionales grandes cuando los mercados cierran muy en negativo."
            explanation="Estudios de simulación Monte Carlo demuestran que pausar el ajuste de inflación en años rojos aumenta drásticamente la tasa de éxito a 35–40 años."
            source="Guyton & Klinger — Decision Rules and Maximum Initial Withdrawal Rates"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Anota dos partidas de gasto discrecional de tu estilo de vida que podrías aplazar temporalmente 12 meses sin afectar tu bienestar básico si un año bursátil cierra con caída fuerte."
            ]}
            solutionText="Ejemplos prácticos habituales: (1) posponer un viaje internacional costoso sustituyéndolo ese año por escapadas locales, y (2) retrasar un año la renovación de coche, tecnología o mejoras estéticas del hogar. Los gastos fijos de vivienda, comida, energía y salud permanecen siempre intactos."
            solutionExplanation="Identificar de antemano tus válvulas de flexibilidad elimina el estrés y convierte cualquier ajuste en una decisión ya prevista."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-13" accentColor="emerald" objective="Aplicas tasas de retiro flexibles superiores a modelos rígidos." />

          {/* CAP 14 */}
          <h2 id="fiscalidad-rescates" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Fiscalidad de rescates y errores comunes que disparan impuestos al jubilarte
          </h2>
          <p>
            Después de veinticinco años construyendo pacientemente tu patrimonio, el orden y la forma en que retiras el dinero pueden cambiar tu factura fiscal en miles o decenas de miles de euros de forma completamente legal. No todos los vehículos tributan igual al salir: mientras los fondos de inversión o ETFs suelen gravar únicamente la <strong>plusvalía</strong> generada (el resto es devolución de tu propio capital ya tributado), los planes de pensiones tradicionales con deducción en entrada suelen tributar al 100 % como <strong>renta general o del trabajo</strong> dentro de tramos progresivos.
          </p>
          <p>
            El error más costoso al llegar a la jubilación consiste en rescatar todo el plan de pensiones de golpe en un único año calendario —y peor aún, el mismo año en que todavía cobraste diez u once meses de sueldo laboral o una indemnización de salida. Al sumar ambos ingresos en la misma declaración anual, gran parte de tus ahorros salta directamente a los tramos marginales más altos del impuesto sobre la renta.
          </p>
          <p>
            Planificar con un asesor fiscal local antes de ejecutar el primer reembolso te permite combinar fuentes de forma inteligente: esperar al mes de enero del primer ejercicio completo ya sin nómina, rescatar planes en forma de renta anual escalonada para permanecer en tramos bajos y combinar esos retiros con ventas parciales de fondos indexados o liquidez del Cubo 1 según convenga cada año.
          </p>

          <ScenarioCompareCard
            title="Rescate único en capital vs rescate escalonado anual (ejemplo ilustrativo)"
            subtitle="Diferencia conceptual sobre un plan de 80,000 que tributa en escala progresiva de renta general (verificar tramos exactos de tu país)."
            accentColor="emerald"
            scenarios={[
              {
                label: 'Rescate único de golpe',
                badge: 'Alto impacto fiscal',
                tone: 'rose',
                metrics: [
                  { label: 'Importe declarado año 1', value: '80,000 + pensión/nómina' },
                  { label: 'Efecto en escala', value: 'Salto a tramos máximos' },
                  { label: 'Capital que sigue invertido', value: '0 tras impuestos' },
                ],
                summary: 'Concentrar décadas de ahorro en un solo ejercicio dispara el tipo efectivo y frena el diferimiento.'
              },
              {
                label: 'Rescate escalonado (10 años)',
                badge: 'Planificación eficiente',
                tone: 'emerald',
                metrics: [
                  { label: 'Importe declarado / año', value: '8,000 / año sin nómina' },
                  { label: 'Efecto en escala', value: 'Tramos moderados' },
                  { label: 'Capital remanente', value: 'Sigue componiendo' },
                ],
                summary: 'Mantiene la base imponible anual suavizada y deja trabajando el resto del capital durante años.'
              }
            ]}
            takeaway="Antes de firmar la solicitud de rescate de cualquier plan previsional, simula dos o tres calendarios de cobro con la normativa vigente de tu país."
          />

          <MythVsEvidenceCard
            title="Rescatar planes enteros el mismo año en que todavía recibes sueldo laboral"
            mythLabel="Error tributario frecuente"
            myth="Jubilarte en octubre o noviembre y ordenar el rescate del plan de pensiones en diciembre de ese mismo año «para dejar todo cerrado antes de fin de año»."
            consequence="El rescate se suma íntegramente sobre casi todo tu salario anual laboral, elevando innecesariamente el tipo impositivo marginal aplicado a tus ahorros."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Cubrir esos dos o tres primeros meses de transición con el efectivo de tu Cubo 1 e iniciar los rescates escalonados en enero del primer año fiscal completo sin salario."
            explanation="Esperar apenas unas semanas al cambio de año natural puede ahorrarte miles de euros legales en una sola decisión."
            source="Finanzas para Todos — Guía de fiscalidad en el rescate de planes de pensiones"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Si dejas tu empleo en octubre de 2026 y tienes un plan que tributa como renta ordinaria progresiva junto a un Cubo 1 en liquidez, ¿en qué mes suele convenir empezar a rescatar ese plan?"
            ]}
            solutionText="En enero de 2027, una vez iniciado tu primer año fiscal completo sin ingresos salariales de nómina. Durante noviembre y diciembre de 2026 cubres tus gastos con tu Cubo 1 de efectivo, evitando que el rescate se apile encima de diez meses de sueldo."
            solutionExplanation="Coordinar la fecha del calendario fiscal con tu Cubo 1 es una de las optimizaciones legales más simples y rentables del retiro."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Riesgo y Retiro"
            question="¿Qué ventaja clave aporta mantener un Cubo 1 con 2 años de gastos en efectivo o renta fija muy corta al comenzar tu jubilación?"
            options={[
              "Te permite cubrir gastos corrientes sin verte obligado a vender acciones tras un desplome temporal de bolsa",
              "Garantiza rentabilidades superiores al 12 % anual libre de inflación",
              "Elimina el pago de impuestos en todos los países",
              "Sustituye cualquier revisión anual de presupuesto"
            ]}
            correctIndex={0}
            explanation="El colchón temporal absorbe las malas rachas iniciales neutralizando el riesgo de secuencia de retornos."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-14" accentColor="emerald" objective="Ordenas rescates escalonados evitando saltos innecesarios de tramo fiscal." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Gobernanza Familiar y Modelos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 hojas prácticas y modelos editoriales para tu retiro.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="revision-vital" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Plan vital de revisión anual y adaptación a salud, familia e imprevistos
          </h2>
          <p>
            Un plan de jubilación no es una escultura rígida tallada en piedra a los 35 años, sino un mapa sencillo de una sola página que evoluciona contigo. A lo largo de dos o tres décadas cambiarán tus ingresos, tu situación familiar, los gastos de salud, el saldo de tu vivienda o la normativa fiscal. Intentar monitorizar la cartera todos los días agota y genera errores, pero olvidarse de ella durante diez años también deja desajustes evitables.
          </p>
          <p>
            La cadencia óptima es una <strong>revisión anual única de 45 minutos</strong> en una fecha fija del calendario —por ejemplo, el primer domingo de noviembre o enero. En esa sesión tranquila actualizas tu patrimonio neto líquido, comparas tu gasto actual con tu brecha estimada, verificas si toca rebalanceo o ajuste de Glidepath y adaptas tu transferencia mensual automática a la inflación o a tu último aumento salarial.
          </p>
          <p>
            Cuidar a tu familia incluye también un gesto de responsabilidad frecuentemente olvidado: mantener ordenado un <strong>inventario patrimonial y mapa de beneficiarios</strong> (qué entidades, cuentas, seguros y fondos existen, sus números de contacto y quién figura como beneficiario, sin guardar jamás contraseñas en texto plano en la nube). Si algún día ocurre una emergencia médica o un imprevisto grave, esa hoja clara ahorra meses de trámites dolorosos a quienes más quieres.
          </p>

          <ProtocolCard
            title="Ritual anual de revisión del retiro y gobernanza familiar (45 min)"
            subtitle="Agenda fija una vez al año para mantener tu estrategia viva, ordenada y sin estrés."
            duration="45 min / año"
            intensity="Revisión anual"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: 'Actualizar tu patrimonio neto real y tu estimación de pensión pública',
                detail: 'Suma cuentas líquidas + inversiones de retiro − deudas pendientes y comprueba tu progreso hacia la meta.'
              },
              {
                label: 'Revisar pesos RV / RF y aplicar rebalanceo o paso de Glidepath',
                detail: 'Si la desviación supera ±5 puntos o estás a ≤ 5 años del retiro, ejecuta el ajuste anual correspondiente.'
              },
              {
                label: 'Actualizar tu aporte automático mensual (IPC o regla 50/50)',
                detail: 'Ajusta el débito del día 2 si tus ingresos crecieron durante el año y verifica que tus comisiones TER siguen bajas.'
              },
              {
                label: 'Revisar beneficiarios legales, seguros e inventario familiar',
                detail: 'Comprueba que tu pareja o persona de confianza sabe dónde se guarda el mapa de entidades y testamento actualizado.'
              }
            ]}
            note="Dedicar 45 minutos conscientes una vez al año te permite olvidar el ruido financiero los otros 364 días."
          />

          <EditorialTemplateCard
            title="Inventario patrimonial familiar y mapa de beneficiarios (sin claves en claro)"
            category="Gobernanza familiar"
            accentColor="emerald"
            template={`INVENTARIO PATRIMONIAL Y MAPA DE EMERGENCIA FAMILIAR
Última actualización: [dd/mm/aaaa] — Custodia física: [Carpeta en casa / Caja de seguridad]

1. CUENTAS BANCARIAS Y FONDO DE EMERGENCIA
- Banco / Entidad: ___________________ | Uso: Cuenta corriente / Fondo emergencia
- Titulares / Autorizados: ___________________________________________

2. CARTERA DE INVERSIÓN Y PLANES DE JUBILACIÓN
- Bróker / Gestora 1: ________________ | Tipo: Fondos indexados / ETFs
- Plan de empleo / pensiones: ________ | Beneficiarios designados: __________
- Mezcla objetivo actual: ____ % RV / ____ % RF | Regla crisis: No vender en pánico

3. SEGUROS, HIPOTECA Y CONTACTOS CLAVE
- Seguro de vida / hogar / salud (póliza y teléfono): _________________
- Asesor fiscal / gestor de confianza: _______________________________
- Gestor de contraseñas y acceso de emergencia: [Indicar método seguro, NUNCA escribir claves aquí]`}
            usageTip="Imprime esta hoja actualizada una vez al año y guárdala junto a tus documentos legales importantes informando a tu persona de confianza."
          />

          <MythVsEvidenceCard
            title="Dejar cuentas y beneficiarios dispersos sin mapa claro para tu familia"
            mythLabel="Descuido silencioso"
            myth="Mantener cuentas en varios brókeres, planes de empleo antiguos y seguros sin actualizar beneficiarios ni dejar un inventario legible para tu pareja o familia."
            consequence="Ante una enfermedad súbita o fallecimiento, tus seres queridos pueden enfrentarse a bloqueos administrativos, pólizas desconocidas o beneficiarios desactualizados de hace diez años."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Actualizar una vez al año un inventario documental de entidades y beneficiarios en formato seguro (sin contraseñas en texto claro en la nube) y revisar tu testamento tras cambios familiares."
            explanation="La buena planificación patrimonial protege tanto tus años de jubilación como la tranquilidad operativa de tu entorno cercano."
            source="Finanzas para Todos — Organización patrimonial y planificación sucesoria"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Redacta en 3 líneas tu regla personal de compromiso financiero para releerla antes de la próxima crisis bursátil."
            ]}
            solutionText="Ejemplo de regla personal en 3 líneas: «Mis aportaciones mensuales al retiro son automáticas el día 2 de cada mes hasta mis 60 años. No vendo renta variable ante caídas ni titulares alarmistas porque mi fondo de emergencia de 6 meses cubre cualquier imprevisto. Reviso mis pesos y comisiones únicamente una vez al año en noviembre»."
            solutionExplanation="Una promesa escrita en frío frena decisiones precipitadas en los momentos de mayor tensión emocional."
          />

          <QuickCheckQuiz
            title="Comprobación Final — Planificación del Retiro"
            question="¿Cuál es la frecuencia ideal para revisar saldo, brecha estimada y rebalanceo de tu cartera de jubilación?"
            options={[
              "Una vez al año en una fecha fija, manteniendo automáticas las aportaciones mensuales",
              "Tres veces al día al abrir y cerrar los mercados financieros",
              "Nunca, ni siquiera al cambiar de ingresos o acercarte a los 60 años",
              "Únicamente cuando aparece una noticia alarmista en redes sociales"
            ]}
            correctIndex={0}
            explanation="Automatizar en el día a día y revisar serenamente una vez al año evita errores emocionales y mantiene alineada la estrategia."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-15" accentColor="emerald" objective="Consolidaste un sistema claro, realista y revisable anualmente." />

          {/* SECCIÓN 6 MODELOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-emerald-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Hojas de Trabajo y Modelos Prácticos de Planificación del Retiro
          </h2>
          <p>
            Copia y completa estas seis hojas prácticas en tu libreta o gestor de notas para aterrizar tus propios números de jubilación, auditar comisiones y preparar tu transición hacia los tres cubos sin complicaciones técnicas.
          </p>

          <EditorialTemplateCard
            title="1. Hoja de cálculo de brecha mensual neta y capital objetivo"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`MI BRECHA MENSUAL Y META PATRIMONIAL (EN MONEDA DE HOY)
- Gasto mensual estimado en jubilación (sin hipoteca ya pagada): _________
- Pensión pública / obligatoria estimada prudente:               _________
- Brecha mensual a cubrir con patrimonio privado:                _________
- Brecha anual (Brecha mensual × 12):                            _________

Capital objetivo:
• Retiro tradicional 30 años (Brecha anual × 25 → tasa 4.0 %):   _________
• Retiro temprano 40+ años (Brecha anual × 28.6 → tasa 3.5 %):   _________`}
            usageTip="Revisa esta hoja en el simulador del Capítulo 2 y actualízala cada año con los datos actualizados de tu seguridad social o fondo previsional."
          />

          <EditorialTemplateCard
            title="2. Hoja de proyección real ajustada por inflación (Fisher)"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`PROYECCIÓN EN PODER ADQUISITIVO REAL
- Patrimonio invertible actual:      _________
- Aporte mensual automático:         _________
- Años hasta mi retiro deseado:      _________
- Rentabilidad nominal esperada:     _____ % (ej. 7.0 %)
- Inflación media esperada:          _____ % (ej. 2.5 %)
- Comisión anual total (TER):        _____ % (meta ≤ 0.25 %)

Cálculo de retorno real aproximado:
• Retorno real ≈ (Nominal − TER) − Inflación = _____ % real anual
• Capital estimado en moneda de hoy (ver simulador Cap. 4): _________
• Brecha que falta para alcanzar mi meta:                   _________`}
            usageTip="Usa siempre escenarios prudentes (4 %–5 % real en carteras con mayoría de renta variable) para evitar sorpresas desagradables."
          />

          <EditorialTemplateCard
            title="3. Auditoría de impacto de comisiones anuales (TER)"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`AUDITORÍA DE COMISIONES EN MIS PRODUCTOS DE RETIRO
Producto 1: _______________________ | Saldo: ________ | TER total: ____ %
Producto 2: _______________________ | Saldo: ________ | TER total: ____ %
Comisión anual media ponderada actual: _____ %

Referencia a 25 años (350/mes al 6 % bruto):
• Con 0.20 % anual → ~235,483
• Con 1.00 % anual → ~208,650 (-26,833 perdidos)
• Con 1.80 % anual → ~185,081 (-50,402 perdidos)

Plan de ahorro en costes:
[ ] Sustituir / traspasar productos > 1.00 % hacia índices globales ≤ 0.25 %.`}
            usageTip="Antes de cambiar de producto, verifica siempre si existe mecanismo de traspaso sin peaje fiscal en tu país."
          />

          <EditorialTemplateCard
            title="4. Planificador de transición Glidepath a 5 años"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`CALENDARIO GLIDEPATH — 5 AÑOS PREVIOS AL RETIRO
Fecha objetivo de retiro: [Mes / Año]
- Faltan 5 años ([20__]): 75 % Renta Variable / 25 % Renta Fija + Liquidez
- Faltan 4 años ([20__]): 71 % Renta Variable / 29 % Renta Fija + Liquidez
- Faltan 3 años ([20__]): 67 % Renta Variable / 33 % Renta Fija + Liquidez
- Faltan 2 años ([20__]): 63 % Renta Variable / 37 % Renta Fija + Liquidez
- Falta 1 año  ([20__]): 59 % Renta Variable / 41 % Renta Fija + Liquidez
- Año de retiro ([20__]): 55 % Renta Variable / 45 % Renta Fija + Liquidez

Método prioritario: dirigir aportes salariales y bonos a llenar Cubos 1 y 2 antes de vender renta variable.`}
            usageTip="Adapta los porcentajes de partida y llegada a tu tolerancia personal y al porcentaje de gasto que ya cubre tu pensión pública."
          />

          <EditorialTemplateCard
            title="5. Distribuidor práctico de los 3 Cubos del Retiro"
            category="Nivel: Intermedio-Avanzado"
            accentColor="emerald"
            template={`ARQUITECTURA DE MIS 3 CUBOS AL INICIAR EL RETIRO
Patrimonio total invertible al retirarme: ____________
Retiro anual neto necesario (Brecha × 12): ___________

• CUBO 1 — Liquidez inmediata (2 años de retiros):
  Importe = Retiro anual × 2 = ____________
  Vehículo: Cuenta remunerada / Fondo monetario / Letras cortas.

• CUBO 2 — Estabilidad (4 años de retiros):
  Importe = Retiro anual × 4 = ____________
  Vehículo: Renta fija gubernamental de alta calidad (1–5 años).

• CUBO 3 — Crecimiento frente a inflación (Resto del capital):
  Importe = Total − Cubo 1 − Cubo 2 = ____________
  Vehículo: Fondos o ETFs globales indexados de bajas comisiones.`}
            usageTip="En años positivos de bolsa repón el Cubo 1 desde las ganancias del Cubo 3; en años negativos gasta tranquilamente del Cubo 1 y 2 sin vender acciones."
          />

          <EditorialTemplateCard
            title="6. Hoja de aplicación de la regla 50/50 ante subidas salariales"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`PROTOCOLO DE AUMENTO DE INGRESOS (REGLA 50/50)
Fecha del aumento / nuevo ingreso: [dd/mm/aaaa]
- Incremento neto mensual recibido:               _________
- 50 % directo a subir mi aporte automático día 2: _________
- 50 % destinado a mejorar mi calidad de vida hoy: _________

Nuevo aporte mensual total al retiro:             _________
Nueva tasa de ahorro sobre mi salario neto:       _____ %`}
            usageTip="Ejecuta el cambio en tu transferencia bancaria el mismo día que recibas la primera nómina con el aumento, antes de acostumbrarte al ingreso extra."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario Financiero de Jubilación y Rentas (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="emerald" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600 shrink-0" /> Preguntas Frecuentes sobre Planificación del Retiro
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y lecturas recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.bogleheads.org/wiki/Getting_started" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline font-medium">Bogleheads Wiki — Principios de inversión de bajo coste a largo plazo <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.finanzasparatodos.es/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline font-medium">Finanzas para Todos (CNMV / Banco de España) — Educación financiera y ahorro previsional <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.investor.gov/financial-tools-calculators" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-emerald-700 hover:underline font-medium">Investor.gov (SEC) — Educación sobre interés compuesto y comisiones <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Quieres simular tus aportes mensuales con interés compuesto al instante?</span>
              <Link href="/herramientas/calculadora-interes-compuesto" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Calculadora Interés Compuesto
              </Link>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026-12-07" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="jubilacion-retiro-temprano" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Completa tu Estrategia de Cartera e Inflación
              </h2>
              <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Profundiza en el diseño de carteras indexadas con nuestra guía de ETFs o lee nuestro análisis actual sobre cómo proteger tus ahorros frente a tipos e inflación en 2026.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/inversion-etfs-bolsa" className="no-underline bg-white text-emerald-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2">
                  Inversión en ETFs y Bolsa <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/articulos/blindar-finanzas-personales-inflacion-tipos-2026" className="no-underline bg-emerald-700 text-white border border-emerald-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-lg flex items-center gap-2">
                  Artículo: Blindar Finanzas 2026 <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
