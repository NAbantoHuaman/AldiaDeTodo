import Link from 'next/link';
import Image from 'next/image';
import {
  Landmark, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Rocket, ExternalLink, TrendingUp, PiggyBank, Clock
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
            <strong>Introducción:</strong> El envejecimiento demográfico presiona las tasas de reemplazo de los sistemas públicos de reparto en casi toda Iberoamérica y Europa. Asumir desde hoy una brecha conservadora te devuelve margen de maniobra con años de ventaja.
          </p>
          <CodeBlock
            code={`// Calcular tasa de reemplazo estimada frente al último sueldo neto
const ultimoSueldoNeto = 2200;
const pensionPublicaEstimada = 1380;
const tasaReemplazoPct = (pensionPublicaEstimada / ultimoSueldoNeto) * 100;
console.log("Cobertura estimada:", tasaReemplazoPct.toFixed(1) + "%");`}
            language="javascript"
            title="tasa_reemplazo.js"
            output="Cobertura estimada: 62.7%"
          />
          <CodeBlock
            code={`// Brecha mensual que debe cubrir tu ahorro privado o renta propia
const gastoDeseadoRetiro = 1950;
const brechaMensual = Math.max(0, gastoDeseadoRetiro - pensionPublicaEstimada);
console.log("Brecha mensual a cubrir:", brechaMensual, "EUR/mes");`}
            language="javascript"
            title="brecha_mensual.js"
            output="Brecha mensual a cubrir: 570 EUR/mes"
          />
          <MistakeCard
            title="Suponer que el día de jubilarte tus gastos bajarán mágicamente al 40 %"
            language="text"
            wrongCode={`"En jubilación no necesito casi dinero porque ya no trabajo"`}
            errorText="Aunque baje transporte o hipoteca, aumentan tiempo libre, cuidado de la salud y mantenimiento del hogar."
            fixedCode={`// Proyecta entre el 75 % y 85 % de tu gasto actual no hipotecario`}
            explanation="Una estimación realista evita quedarte corto justo cuando ya no puedes extender tu vida laboral."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={["Estima tu gasto mensual actual sin ahorro ni cuota de hipoteca que terminará antes de los 65, y réstale una estimación prudente del 60 % de pensión."]}
            solutionCode={`// Ejemplo: gasto neto sin hipoteca 1,800 - pensión estimada 1,200 = 600 EUR/mes de brecha (7,200 EUR/año).`}
            language="javascript"
            solutionExplanation="Poner cifra concreta a la brecha convierte una preocupación difusa en meta manejable."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-01" accentColor="emerald" objective="Dimensionas tu brecha real entre gasto deseado y pensión pública." />

          {/* CAP 2 */}
          <h2 id="brecha-mensual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Calcular tu número objetivo y la brecha mensual real de ingresos
          </h2>
          <p>
            <strong>Introducción:</strong> Para transformar esa brecha anual en un fondo necesario, divide la renta anual deseada entre tu tasa inicial de retiro conservadora (por ejemplo <code>0.038</code> o <code>0.04</code>), equivalente a multiplicar la brecha anual por 25 a 26 veces.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Brecha mensual</th>
                  <th className="px-4 py-3 font-bold">Brecha anual</th>
                  <th className="px-4 py-3 font-bold">Capital meta (x25)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">400 / mes</td>
                  <td className="px-4 py-3 text-slate-700">4,800 / año</td>
                  <td className="px-4 py-3 text-slate-600">120,000 (poder de compra hoy)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">800 / mes</td>
                  <td className="px-4 py-3 text-slate-700">9,600 / año</td>
                  <td className="px-4 py-3 text-slate-600">240,000 (poder de compra hoy)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1,500 / mes</td>
                  <td className="px-4 py-3 text-slate-700">18,000 / año</td>
                  <td className="px-4 py-3 text-slate-600">450,000 (poder de compra hoy)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`function calcularMetaRetiro(brechaMensual, tasaRetiro = 0.04) {
  const brechaAnual = brechaMensual * 12;
  return Math.round(brechaAnual / tasaRetiro);
}
console.log("Meta para 570/mes:", calcularMetaRetiro(570));`}
            language="javascript"
            title="meta_retiro.js"
            output="Meta para 570/mes: 171000"
          />
          <CodeBlock
            code={`// Ajuste si buscas jubilación temprana (40 años de duración -> usa tasa 3.5 %)
console.log("Meta retiro temprano 570/mes:", calcularMetaRetiro(570, 0.035));`}
            language="javascript"
            title="meta_retiro_temprano.js"
            output="Meta retiro temprano 570/mes: 195429"
          />
          <MistakeCard
            title="Confundir patrimonio total bruto con capital invertible líquido"
            language="text"
            wrongCode={`Sumar el valor de tu vivienda habitual en la regla del 4 %`}
            errorText="No puedes vender el cuarto de baño cada mes para pagar facturas sin mudarte ni hipotecarla."
            fixedCode={`// Cuenta solo activos generadores de renta (fondos, bonos, alquileres netos)`}
            explanation="Tu casa libre de cargas reduce gastos de alquiler futuro, pero no produce efectivo líquido automático."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={["Calcula el capital objetivo necesario para cubrir 750 al mes usando la tasa conservadora del 3.7 %."]}
            solutionCode={`// (750 * 12) / 0.037 = 9,000 / 0.037 ≈ 243,243`}
            language="javascript"
            solutionExplanation="Cuanto más largo esperas que dure tu retiro, menor tasa inicial conviene usar."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-02" accentColor="emerald" objective="Conviertes tu brecha mensual en una meta patrimonial tangible." />

          {/* CAP 3 */}
          <h2 id="tasa-ahorro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <PiggyBank className="w-8 h-8 text-emerald-600 shrink-0" /> 3. La tasa de ahorro importa más que perseguir rentabilidades extremas
          </h2>
          <p>
            <strong>Introducción:</strong> Buscar acciones milagro para duplicar capital rápido dispara el riesgo de pérdida permanente. En cambio, subir tu <strong>tasa de ahorro</strong> del 10 % al 20 % recorta años enteros de dependencia laboral mientras reduces tu costo de vida necesario al retirarte.
          </p>
          <CodeBlock
            code={`// Simular efecto combinado de mayor ahorro mensual durante 22 años al 5 % real anual
function simular(aporteMensual, anios = 22, tasaRealAnual = 0.05) {
  const r = tasaRealAnual / 12;
  const n = anios * 12;
  return Math.round(aporteMensual * ((Math.pow(1 + r, n) - 1) / r));
}
console.log("Con 250/mes:", simular(250), "| Con 450/mes:", simular(450));`}
            language="javascript"
            title="impacto_tasa_ahorro.js"
            output="Con 250/mes: 119752 | Con 450/mes: 215553"
          />
          <CodeBlock
            code={`// Automatizar transferencia el día 2 tras cobrar evita depender de fuerza de voluntad el día 29
const ingresoNeto = 2100;
const porcentajeRetiro = 0.18;
console.log("Transferencia automática día 2:", Math.round(ingresoNeto * porcentajeRetiro));`}
            language="javascript"
            title="pagarse_primero.js"
            output="Transferencia automática día 2: 378"
          />
          <MistakeCard
            title="Ahorrar únicamente lo que sobra al final de cada mes"
            language="text"
            wrongCode={`Esperar al día 30 para ver cuánto quedó en la cuenta corriente`}
            errorText="El gasto suele expandirse automáticamente hasta ocupar todo el saldo visible."
            fixedCode={`// Programa débito automático al inicio del mes hacia tu cuenta de inversión`}
            explanation="Automatizar primero tu ahorro convierte el presupuesto restante en gasto libre sin culpa."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={["Si recibes un aumento neto de 200 al mes, ¿qué regla sencilla acelera tu retiro sin privarte hoy?"]}
            solutionCode={`// Regla 50/50: destina 100 al ahorro automático del retiro y 100 a mejorar tu nivel de vida actual.`}
            language="javascript"
            solutionExplanation="Evitas la inflación de estilo de vida total manteniendo motivación presente."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-03" accentColor="emerald" objective="Priorizas tasa de ahorro constante y aportación automática mensual." />

          {/* CAP 4 */}
          <h2 id="interes-compuesto-real" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Interés compuesto e inflación: distinguir retorno nominal de retorno real
          </h2>
          <p>
            <strong>Introducción:</strong> Con una inflación media del 3 % anual, mil euros guardados debajo del colchón pierden cerca de la mitad de su poder de compra en 24 años. Evaluar tus inversiones en <strong>términos reales</strong> mantiene tus cuentas conectadas con lo que realmente podrás comprar.
          </p>
          <CodeBlock
            code={`// Fórmula exacta de Fisher para rentabilidad real ajustada por inflación
function retornoReal(nominal, inflacion) {
  return (1 + nominal) / (1 + inflacion) - 1;
}
console.log("Real si ganas 7.5% con 2.8% inflacion:", (retornoReal(0.075, 0.028) * 100).toFixed(2) + "%");`}
            language="javascript"
            title="formula_fisher_real.js"
            output="Real si ganas 7.5% con 2.8% inflacion: 4.57%"
          />
          <CodeBlock
            code={`// Poder adquisitivo perdido en 25 años manteniendo efectivo parado al 0 % con 3 % de inflación
const poderCompra = 10000 / Math.pow(1.03, 25);
console.log("10,000 hoy valen equivalente real de:", Math.round(poderCompra));`}
            language="javascript"
            title="erosion_inflacion.js"
            output="10,000 hoy valen equivalente real de: 4776"
          />
          <MistakeCard
            title="Celebrar un depósito bancario al 3 % anual cuando la inflación está en el 3.5 %"
            language="text"
            wrongCode={`"No pierdo nada porque el saldo bancario sube cada mes"`}
            errorText="En poder adquisitivo neto tras impuestos estás retrocediendo año tras año."
            fixedCode={`// Evalúa siempre rentabilidad real después de comisiones e impuestos`}
            explanation="El dinero en efectivo sirve para emergencias y tranquilidad inmediata, no para multiplicar retiro a 25 años."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={["Calcula con la fórmula de Fisher cuál es el retorno real si un bono paga 4.5 % y la inflación anual es del 2.5 %."]}
            solutionCode={`// (1.045 / 1.025) - 1 = 0.0195 -> 1.95 % real anual antes de impuestos.`}
            language="javascript"
            solutionExplanation="Restar mentalmente 4.5 - 2.5 da una buena aproximación rápida (2 %)."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-04" accentColor="emerald" objective="Proyectas metas financieras en términos reales descontando inflación." />

          {/* CAP 5 */}
          <h2 id="colchon-previo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Colchón de tranquilidad previo antes de bloquear ahorros para el retiro
          </h2>
          <p>
            <strong>Introducción:</strong> Nunca inviertas dinero destinado al retiro sin tener antes un <strong>fondo de emergencia</strong> líquido de 3 a 6 meses de gastos y haber eliminado deudas caras de tarjeta de crédito. Quien invierte sin colchón acaba vendiendo en el peor momento ante cualquier reparación urgente.
          </p>
          <CodeBlock
            code={`// Regla de orden financiero previo al ahorro para retiro
const pasosOrden = [
  { paso: 1, meta: "Liquidar tarjetas y créditos > 7 % TAE" },
  { paso: 2, meta: "Fondo de emergencia líquido (4-6 meses gastos esenciales)" },
  { paso: 3, meta: "Aporte mensual automático para retiro largo plazo" }
];`}
            language="javascript"
            title="prioridad_previa.js"
          />
          <CodeBlock
            code={`// Fondo emergencia necesario para gastos fijos de 1,350/mes (objetivo 5 meses)
const fondoEmergencia = 1350 * 5;
console.log("Colchón mínimo en cuenta líquida:", fondoEmergencia);`}
            language="javascript"
            title="calculo_colchon.js"
            output="Colchón mínimo en cuenta líquida: 6750"
          />
          <MistakeCard
            title="Meter todo el ahorro disponible en un plan de pensiones bloqueado hasta los 65 años teniendo solo 500 EUR en banco"
            language="text"
            wrongCode={`Liquidez = 500 EUR | Aporte a plan ilíquido = 400 EUR/mes`}
            errorText="Una avería de coche o gasto médico obliga a pedir préstamos caros al 18 %."
            fixedCode={`// Completa primero 3-6 meses de liquidez segura y luego activa aportaciones ilíquidas o invertidas`}
            explanation="La liquidez previa protege tus inversiones de largo plazo contra ventas forzadas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={["¿Dónde deberías guardar el fondo de emergencia de 6 meses frente al fondo para jubilación dentro de 20 años?"]}
            solutionCode={`// Emergencia: cuenta remunerada o fondo monetario líquido inmediato.
// Retiro (20 años): cartera diversificada de largo plazo acorde a tu tolerancia al riesgo.`}
            language="text"
            solutionExplanation="Cada objetivo temporal merece un vehículo con liquidez y volatilidad compatibles."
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
            <strong>Introducción:</strong> Aprovecha primero aportaciones empresariales compartidas (<em>employer match</em> si existen en tu empresa) y combina cuentas fiscales ventajosas con fondos o ETFs globales de índice amplio que ofrezcan liquidez y transparencia frente a comisiones ocultas.
          </p>
          <CodeBlock
            code={`// Comparar ventaja de aportación de empresa (match 100 % hasta el 4 % del salario)
const salarioAnual = 36000;
const aportePropio = salarioAnual * 0.04;
const matchEmpresa = aportePropio; // Retorno inmediato garantizado del 100 %
console.log("Total invertido al año gracias al match:", aportePropio + matchEmpresa);`}
            language="javascript"
            title="employer_match.js"
            output="Total invertido al año gracias al match: 2880"
          />
          <CodeBlock
            code={`// Criterios básicos al evaluar cualquier fondo indexado para largo plazo:
// 1) Índice amplio diversificado (ej. MSCI World / ACWI / FTSE All-World)
// 2) TER <= 0.25 % anual
// 3) Replicación física y tamaño sólido del fondo`}
            language="javascript"
            title="criterios_fondo.js"
          />
          <MistakeCard
            title="Contratar productos bancarios complejos con permanencias de 10 años y penalizaciones por rescate"
            language="text"
            wrongCode={`Firmar seguros vinculados opacos sin leer la tabla de rescate ni el TER real`}
            errorText="Muchas comisiones iniciales y de póliza comen los primeros 3 a 5 años de rentabilidad."
            fixedCode={`// Exige siempre el documento de datos fundamentales (KID/DFI) y suma todas las comisiones anuales`}
            explanation="La transparencia de costos totales es tu primer filtro defensivo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={["Tu empresa iguala hasta un 3 % de tu salario si aportas un 3 % al plan de empleo corporativo. ¿Qué harías antes de invertir por tu cuenta fuera?"]}
            solutionCode={`// Capturar primero el 3 % completo para no dejar dinero de compensación sobre la mesa; luego invertir excedentes en cuenta propia indexada.`}
            language="text"
            solutionExplanation="Ningún mercado ofrece de partida un retorno garantizado instantáneo como el match laboral."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-06" accentColor="emerald" objective="Seleccionas vehículos transparentes y priorizas ventajas laborales reales." />

          {/* CAP 7 */}
          <h2 id="renta-variable-fija" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Renta variable frente a renta fija según décadas faltantes hasta el retiro
          </h2>
          <p>
            <strong>Introducción:</strong> La renta variable aporta el motor de crecimiento real por encima de la inflación, mientras la renta fija de calidad amortigua las caídas para que puedas dormir tranquilo durante recesiones sin vender por pánico.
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
                  <td className="px-4 py-3 text-slate-600">Proteger rentas inmediatas sin frenar del todo la lucha contra inflación</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Calcular caída aproximada de cartera en un desplome severo bursátil (-35 %)
function caidaEstimada(pctRentaVariable) {
  return (pctRentaVariable * -0.35).toFixed(1) + "%";
}
console.log("Cartera 80/20:", caidaEstimada(0.8), "| Cartera 50/50:", caidaEstimada(0.5));`}
            language="javascript"
            title="test_tolerancia_caida.js"
            output="Cartera 80/20: -28.0% | Cartera 50/50: -17.5%"
          />
          <CodeBlock
            code={`// Pregunta honesta antes de elegir peso en bolsa:
// ¿Dormirías tranquilo viendo caer temporalmente tu saldo en esa magnitud sin vender?`}
            language="javascript"
            title="filtro_psicologico.js"
          />
          <MistakeCard
            title="Pasar toda la cartera a 100 % liquidez al jubilarse a los 65 años"
            language="text"
            wrongCode={`"Ya me jubilé, vendo todo a cuenta corriente porque no quiero riesgos"`}
            errorText="Si vives hasta los 90 años, 25 años de inflación pulverizan dinero sin rendimiento real."
            fixedCode={`// Conserva parte en activos reales / renta variable moderada dentro de tu retiro`}
            explanation="El riesgo de la jubilación no es solo la bolsa: también es quedarte sin poder de compra a los 82 años."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={["Con una cartera valorada en 100,000 en mezcla 70 % renta variable / 30 % renta fija, ¿qué importe máximo de caída bursátil temporal deberías tolerar serenamente si cae un 30 % la bolsa?"]}
            solutionCode={`// 70,000 * 30 % = ~21,000 de retroceso temporal en la pata variable.`}
            language="javascript"
            solutionExplanation="Traducir porcentajes a moneda real te revela tu verdadera tolerancia al riesgo."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-07" accentColor="emerald" objective="Ajustas la proporción entre renta variable y fija a tu horizonte y tolerancia." />

          {/* CAP 8 */}
          <h2 id="aportaciones-dca" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Aportaciones automáticas periódicas (DCA) frente al miedo a máximos históricos
          </h2>
          <p>
            <strong>Introducción:</strong> Aportar la misma cantidad cada mes convierte las bajadas temporales del mercado en rebajas automáticas donde tu cuota compra más participaciones, eliminando la parálisis por análisis ante noticias diarias.
          </p>
          <CodeBlock
            code={`// DCA automático sobre 3 meses con fluctuación de precio de participación
const aportes = [300, 300, 300];
const precios = [100, 80, 110];
const participacionesTotales = aportes.reduce((acc, a, i) => acc + a / precios[i], 0);
console.log("Participaciones acumuladas:", participacionesTotales.toFixed(2));`}
            language="javascript"
            title="simulacion_dca.js"
            output="Participaciones acumuladas: 8.48"
          />
          <CodeBlock
            code={`// Coste medio por participación obtenido gracias al DCA: 900 / 8.48 = 106.13
// Compraste 3.75 participaciones en el mes de rebaja (80) vs 2.72 en el mes caro (110).`}
            language="javascript"
            title="efecto_rebajas.js"
          />
          <MistakeCard
            title="Pausar las aportaciones mensuales cada vez que los titulares anuncian 'posible recesión'"
            language="text"
            wrongCode={`Apagar la orden mensual cuando cae la bolsa y reactivarla tras subir un 25 %`}
            errorText="Pierdes precisamente los mejores meses de compra barata que elevan el retorno compuesto final."
            fixedCode={`// Automatiza transferencia + orden de compra y revisa una sola vez al año`}
            explanation="En inversiones periódicas a 20 años, las correcciones tempranas favorecen al ahorrador constante."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={["¿Por qué las caídas en los primeros 5 años de un plan DCA a 25 años benefician al inversor que sigue aportando?"]}
            solutionCode={`// Porque tu patrimonio previo aún es pequeño mientras acumulas más participaciones baratas cada mes para décadas futuras.`}
            language="text"
            solutionExplanation="El momento ideal para caídas bursátiles es durante la fase joven de acumulación."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-08" accentColor="emerald" objective="Sostienes aportaciones periódicas ignorando el ruido informativo diario." />

          {/* CAP 9 */}
          <h2 id="comisiones-anuales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 9. El peso silencioso de las comisiones: por qué un 1.8 % anual recorta tu retiro
          </h2>
          <p>
            <strong>Introducción:</strong> No controlas qué hará la bolsa el próximo año, pero sí controlas exactamente cuánto pagas en comisiones de gestión y custodia. Reducir gastos del 1.8 % al 0.2 % se queda íntegramente compuesto dentro de tu patrimonio.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Comisión anual (TER)</th>
                  <th className="px-4 py-3 font-bold">Capital tras 25 años (350/mes)</th>
                  <th className="px-4 py-3 font-bold">Capital cedido en costes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">0.20 % (Indexado bajo coste)</td>
                  <td className="px-4 py-3 text-slate-700">235,483</td>
                  <td className="px-4 py-3 text-slate-600">Referencia base</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1.00 % (Gestión moderada)</td>
                  <td className="px-4 py-3 text-slate-700">208,650</td>
                  <td className="px-4 py-3 text-slate-600">-26,833</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1.80 % (Fondo tradicional caro)</td>
                  <td className="px-4 py-3 text-slate-700">185,081</td>
                  <td className="px-4 py-3 text-slate-600">-50,402</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Comparación idéntica a 25 años aportando 350/mes al 6 % bruto antes de comisiones
function capitalFinal(aporte, anios, tasaNeta) {
  const r = tasaNeta / 12, n = anios * 12;
  return Math.round(aporte * ((Math.pow(1 + r, n) - 1) / r));
}
console.log("Comisión 0.2%:", capitalFinal(350, 25, 0.058), "| Comisión 1.8%:", capitalFinal(350, 25, 0.042));`}
            language="javascript"
            title="erosion_comisiones.js"
            output="Comisión 0.2%: 235483 | Comisión 1.8%: 185081"
          />
          <CodeBlock
            code={`// Diferencia acumulada por elegir vehículo caro: más de 50,000 perdidos solo en comisiones`}
            language="javascript"
            title="costo_comision.js"
          />
          <MistakeCard
            title="Fijarse solo en la comisión de compra-venta ignorando el TER anual interno"
            language="text"
            wrongCode={`"Mi banco no me cobra comisión al aportar" (TER oculto del fondo: 2.1 % anual)`}
            errorText="Una comisión recurrente del 2.1 % anual sobre todo el saldo es muchísimo más cara que 2 EUR puntuales."
            fixedCode={`// Evalúa siempre el coste total recurrente (TER + comisión de custodia del bróker)`}
            explanation="A largo plazo, las comisiones recurrentes mandan mucho más que el coste puntual de entrada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={["Revisa el último resumen anual o ficha DFI de un producto financiero actual y anota su porcentaje exacto de gastos corrientes anuales."]}
            solutionCode={`// Meta saludable de mercado indexado global: <= 0.30 % total anual; por encima de 1.0 % merece auditar alternativas equivalentes.`}
            language="text"
            solutionExplanation="Auditar comisiones suele producir el mayor aumento de rentabilidad garantizada sin riesgo extra."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-09" accentColor="emerald" objective="Evalúas el coste total anual y eliminas fricciones innecesarias." />

          {/* CAP 10 */}
          <h2 id="rebalanceo-anual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Rebalanceo disciplinado anual: mantener el riesgo bajo control sin predecir mercados
          </h2>
          <p>
            <strong>Introducción:</strong> Si tras un gran año bursátil tu cartera 70/30 pasó a ser 80/20, asumes más riesgo del previsto justo antes de una corrección. Rebalancear cada 12 meses —o usando tus nuevas aportaciones— te obliga mecánicamente a comprar lo barato y recortar excesos.
          </p>
          <CodeBlock
            code={`// Rebalanceo sin vender (ideal cuando sigues en fase de acumulación): dirige el nuevo aporte al rezagado
const metaRV = 0.70, totalActual = 50000, rvActual = 37500;
const nuevoAporte = 1000;
const objetivoRV = (totalActual + nuevoAporte) * metaRV;
console.log("Diferencia RV:", Math.round(objetivoRV - rvActual), "→ aporta todo a Renta Fija este mes");`}
            language="javascript"
            title="rebalanceo_con_aportes.js"
            output="Diferencia RV: -1800 → aporta todo a Renta Fija este mes"
          />
          <CodeBlock
            code={`// Banda recomendada de tolerancia para no operar de más: ±5 puntos porcentuales anuales`}
            language="javascript"
            title="banda_rebalanceo.js"
          />
          <MistakeCard
            title="Rebalancear cada semana pagando comisiones e impuestos en ventas innecesarias"
            language="text"
            wrongCode={`Ajustar pesos todos los viernes con cada oscilación del 1 %`}
            errorText="Generas peajes fiscales y fricción operativa sin mejora real."
            fixedCode={`// Haz revisión única anual en fecha fija o usando traspasos exentos si tu jurisdicción lo permite`}
            explanation="Una vez al año ofrece el mejor equilibrio entre control de riesgo y eficiencia fiscal."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={["Tu cartera objetivo es 60/40 y hoy suma 100,000 con 52,000 en RV y 48,000 en RF tras una caída bursátil. ¿Qué movimiento devuelve la mezcla 60/40?"]}
            solutionCode={`// Mover o traspasar 8,000 desde Renta Fija hacia Renta Variable (quedando en 60,000 / 40,000).`}
            language="javascript"
            solutionExplanation="Ese movimiento automático te hace comprar acciones tras una rebaja sin dudar emocionalmente."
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
            <strong>Introducción:</strong> La zona de mayor vulnerabilidad patrimonial va desde 5 años antes hasta 5 años después de tu fecha de jubilación. Un <strong>Glidepath</strong> gradual reduce el peso de renta variable paso a paso antes de colgar la oficina para proteger tu fecha meta.
          </p>
          <CodeBlock
            code={`// Reducción progresiva del peso en acciones 5 años antes del retiro (de 75 % a 55 %)
for (let faltan = 5; faltan >= 0; faltan--) {
  const rv = 55 + faltan * 4;
  console.log(\`Faltan \${faltan} años -> RV \${rv}% / RF + Liquidez \${100 - rv}%\`);
}`}
            language="javascript"
            title="glidepath_5_anios.js"
          />
          <MistakeCard
            title="Esperar literalmente al último mes de trabajo para bajar de 90 % acciones a 50 % acciones"
            language="text"
            wrongCode={`"Vendo mitad de mis acciones la semana que cumplo 65 años"`}
            errorText="Si justo ese trimestre estalla una crisis bursátil, vendes con fuerte descuento."
            fixedCode={`// Inicia la transición gradual 4-5 años antes de tu fecha prevista`}
            explanation="Escalonar los ajustes reduce la exposición a la suerte de un único año."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={["Faltan 3 años para tu jubilación y tienes 80 % en renta variable. ¿Cómo diseñarías la transición hacia 60 %?"]}
            solutionCode={`// Reducir ~6.5 puntos por año redirigiendo nuevas aportaciones + aportes de primas a renta fija corta y liquidez.`}
            language="text"
            solutionExplanation="Usar tus últimos aportes laborales para llenar renta fija evita pagar impuestos por ventas."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-11" accentColor="emerald" objective="Planificas el aterrizaje suave de riesgo cinco años antes del retiro." />

          {/* CAP 12 */}
          <h2 id="secuencia-retornos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Riesgo de secuencia de retornos y cómo evitar vender acciones en un desplome
          </h2>
          <p>
            <strong>Introducción:</strong> Durante el retiro, dos personas con idéntico retorno promedio de 30 años pueden obtener desenlaces opuestos si una sufre caídas fuertes al principio mientras retira efectivo mensualmente. Construir un <strong>colchón de liquidez (cubo 1 + cubo 2)</strong> bloquea ese riesgo.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Cubo patrimonial</th>
                  <th className="px-4 py-3 font-bold">Horizonte cubierto</th>
                  <th className="px-4 py-3 font-bold">Instrumento típico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cubo 1 (Liquidez)</td>
                  <td className="px-4 py-3 text-slate-700">1 a 2 años de retiros</td>
                  <td className="px-4 py-3 text-slate-600">Cuenta remunerada, monetario o letras cortas</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cubo 2 (Estabilidad)</td>
                  <td className="px-4 py-3 text-slate-700">Años 3 a 6 de retiros</td>
                  <td className="px-4 py-3 text-slate-600">Renta fija gubernamental de alta calidad</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cubo 3 (Crecimiento)</td>
                  <td className="px-4 py-3 text-slate-700">Más de 7 años</td>
                  <td className="px-4 py-3 text-slate-600">Renta variable global indexada de bajas comisiones</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Estructura de 3 cubos para 250,000 con retiro anual de 10,000
const cubos = {
  cubo1_efectivo_2_anios: 20000,   // Cubre 24 meses de gasto sin tocar mercado
  cubo2_bonos_cortos_4_anios: 40000, // Rellena cubo 1 en años adversos
  cubo3_renta_variable_global: 190000 // Motor de crecimiento contra inflación
};`}
            language="javascript"
            title="arquitectura_3_cubos.js"
          />
          <MistakeCard
            title="Sacar el gasto mensual vendiendo proporcionalmente cada fondo incluso en mitad de un crash"
            language="text"
            wrongCode={`Liquidar participaciones de renta variable cuando está -28 % abajo para pagar alquiler`}
            errorText="Cristalizas pérdidas permanentes reduciendo las participaciones que luego subirían."
            fixedCode={`// Gasta del Cubo 1 (efectivo) o Cubo 2 (bonos) y repón desde Cubo 3 solo cuando haya subidas`}
            explanation="El tiempo que compra el cubo de liquidez permite que la bolsa se recupere."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={["Con retiros necesarios de 900 al mes sobre pensión, ¿cuánto dinero debería vivir en tu Cubo 1 de efectivo para cubrir 2 años completos?"]}
            solutionCode={`// 900 * 24 meses = 21,600 EUR/USD en cuenta monetaria o letras muy cortas.`}
            language="javascript"
            solutionExplanation="Dos años de visibilidad financiera apagan casi por completo la ansiedad ante caídas."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-12" accentColor="emerald" objective="Blinda tus primeros años jubilado mediante arquitectura de cubos." />

          {/* CAP 13 */}
          <h2 id="regla-retiro-seguro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Tasa segura de retiro (regla del 4 % ajustada y retiro flexible por cubos)
          </h2>
          <p>
            <strong>Introducción:</strong> La regla del 4 % nació como prueba histórica rígida; en la vida real puedes hacerla mucho más segura adoptando <strong>reglas de retiro dinámicas</strong> (<em>Guardrails</em>): congelas el ajuste por inflación en años negativos severos y disfrutas extras moderados cuando tu cartera crece holgadamente.
          </p>
          <CodeBlock
            code={`// Cálculo de retiro flexible con bandas superior e inferior (Guardrails)
function retiroAnualFlexible(capitalActual, retiroBase, bandaMin = 0.032, bandaMax = 0.05) {
  const tasaActual = retiroBase / capitalActual;
  if (tasaActual > bandaMax) return Math.round(retiroBase * 0.9); // Recorte temporal -10 %
  if (tasaActual < bandaMin) return Math.round(retiroBase * 1.08); // Bonus +8 %
  return retiroBase;
}
console.log("Retiro sugerido:", retiroAnualFlexible(210000, 10000));`}
            language="javascript"
            title="retiro_guardrails.js"
            output="Retiro sugerido: 10000"
          />
          <MistakeCard
            title="Aplicar mecánicamente el retiro fijo del 4 % aumentando siempre inflación tras una caída de -25 %"
            language="text"
            wrongCode={`"La regla dice que debo subirme 4 % por IPC aunque mi cartera bajó un cuarto"`}
            errorText="Acelera innecesariamente el desgaste del fondo en malas rachas iniciales."
            fixedCode={`// Congela solo 1 o 2 años la subida de IPC cuando el mercado retrocede`}
            explanation="Una flexibilidad mínima del 5-10 % en gasto discrecional aumenta enormemente la longevidad de tu fondo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={["Nombra dos gastos discrecionales fáciles de pausar temporalmente si un año bursátil cierra con caída fuerte."]}
            solutionCode={`// Ejemplo: aplazar un viaje internacional grande o retrasar el cambio de vehículo 12 meses.`}
            language="text"
            solutionExplanation="Los gastos fijos básicos se mantienen intactos; ajustas solo lo opcional."
          />
          <ChapterCompleteButton guideSlug="jubilacion-retiro-temprano" chapterId="jub-13" accentColor="emerald" objective="Aplicas tasas de retiro flexibles superiores a modelos rígidos." />

          {/* CAP 14 */}
          <h2 id="fiscalidad-rescates" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Fiscalidad de rescates y errores comunes que disparan impuestos al jubilarte
          </h2>
          <p>
            <strong>Introducción:</strong> El mismo euro retirado puede pagar el doble de impuestos según de qué cuenta salga y en qué orden lo rescates. Planificar el orden de consumo (liquidez/cuentas gravadas solo por plusvalía vs planes que tributan íntegros como renta general) ahorra miles de euros legales.
          </p>
          <CodeBlock
            code={`// Principio general educativo al ordenar rescates (verificar ley fiscal local vigente):
// Comparar rescate en forma de renta anual escalonada vs rescate único en capital total
const rescateTotal = 80000; // Suele saltar a tramos marginales elevados
const rescateEscalonadoAnual = 80000 / 10; // Mantiene base imponible en tramos moderados`}
            language="javascript"
            title="simulacion_tramos.js"
          />
          <MistakeCard
            title="Vender fondos o rescatar planes enteros el mismo año en que todavía recibes sueldo laboral"
            language="text"
            wrongCode={`Cobrar indemnización o último año de sueldo + rescatar plan de pensiones el mismo diciembre`}
            errorText="Ambos ingresos se suman en la declaración anual elevando tu tipo marginal."
            fixedCode={`// Inicia rescates en enero del primer año fiscal COMPLETO ya sin ingresos salariales`}
            explanation="Esperar unas semanas al cambio de año calendario reduce notablemente la factura tributaria."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={["Si te jubilas en octubre de 2026, ¿qué mes conviene habitualmente empezar a rescatar un plan que tributa como renta del trabajo?"]}
            solutionCode={`// Enero de 2027, cuando tu salario laboral de 2026 ya salió de la base imponible anual.`}
            language="text"
            solutionExplanation="Tirar del colchón líquido los primeros 2-3 meses evita solapar nómina y rescate."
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
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 scripts calculadores para probar tus propios números.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="revision-vital" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Plan vital de revisión anual y adaptación a salud, familia e imprevistos
          </h2>
          <p>
            <strong>Introducción:</strong> Tu plan de retiro es un documento vivo de una sola página: una vez al año dedicas 45 minutos a actualizar saldo real, recalcular brecha con tu gasto actual, revisar beneficiarios legales de tus cuentas y ajustar aportes si cambiaron tus ingresos o familia.
          </p>
          <CodeBlock
            code={`// Agenda anual única (ej. primer domingo de noviembre):
// 1. Actualizar patrimonio neto líquido y pensión estimada
// 2. Comprobar desviación RV/RF y rebalancear si > 5 %
// 3. Ajustar aporte automático por inflación o subida salarial`}
            language="javascript"
            title="ritual_anual_retiro.js"
          />
          <MistakeCard
            title="Olvidar actualizar beneficiarios o dejar todas las contraseñas financieras sin mapa claro para tu pareja/familia"
            language="text"
            wrongCode={`Cuentas dispersas sin inventario documental accesible ante emergencias médicas`}
            errorText="Bloquea trámites esenciales para tus seres queridos en momentos delicados."
            fixedCode={`// Mantén un inventario actualizado de entidades, cuentas y beneficiarios (sin claves en claro en la nube)`}
            explanation="Cuidar a quienes quieres incluye ordenar la legibilidad de tu patrimonio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={["Redacta en 3 líneas la regla personal de inversión para tu yo futuro antes de la próxima crisis bursátil."]}
            solutionCode={`// "Mis aportes mensuales son automáticos hasta los 60. No vendo ante caídas de mercado; reviso pesos una vez al año y respeto mi colchón de 6 meses."`}
            language="text"
            solutionExplanation="Una política escrita previamente previene decisiones impulsivas en momentos de pánico."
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
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-8 border-b-2 border-emerald-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Calculadoras y Modelos Cuantitativos en JavaScript
          </h2>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">1. Calculadora de brecha mensual neta</h3>
            <CodeBlock
              code={`const gastoRetiro = 2000, pensionEstimada = 1320;
const brecha = Math.max(0, gastoRetiro - pensionEstimada);
console.log("Brecha:", brecha, "-> Fondo 4%:", brecha * 12 * 25);`}
              language="javascript"
              title="proyecto_1_brecha_y_meta.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">2. Proyector real ajustado por inflación</h3>
            <CodeBlock
              code={`function proyectarReal(actual, aporteMes, anios, nominal = 0.07, inflacion = 0.025) {
  const real = (1 + nominal) / (1 + inflacion) - 1;
  const rm = real / 12, meses = anios * 12;
  return Math.round(actual * Math.pow(1 + rm, meses) + aporteMes * ((Math.pow(1 + rm, meses) - 1) / rm));
}
console.log("Capital real 25 años:", proyectarReal(10000, 350, 25));`}
              language="javascript"
              title="proyecto_2_proyector_real.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">3. Detector de impacto de comisiones</h3>
            <CodeBlock
              code={`const bruto = 0.065;
console.log("Diferencia 25 años (0.2% vs 1.75%):",
  proyectarReal(0, 300, 25, bruto - 0.002) - proyectarReal(0, 300, 25, bruto - 0.0175));`}
              language="javascript"
              title="proyecto_3_impacto_ter.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">4. Generador de tabla Glidepath</h3>
            <CodeBlock
              code={`const glidepath = Array.from({ length: 6 }, (_, i) => ({
  aniosFaltantes: 5 - i, rvPct: 75 - i * 4, rfPct: 25 + i * 4
}));
console.table(glidepath);`}
              language="javascript"
              title="proyecto_4_tabla_glidepath.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">5. Asignador de los 3 Cubos del Retiro</h3>
            <CodeBlock
              code={`function asignarCubos(capital, retiroAnual) {
  const cubo1 = retiroAnual * 2, cubo2 = retiroAnual * 4;
  return { cubo1, cubo2, cubo3: Math.max(0, capital - cubo1 - cubo2) };
}
console.log(asignarCubos(240000, 9600));`}
              language="javascript"
              title="proyecto_5_asignador_cubos.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">6. Regla de aumento salarial 50/50</h3>
            <CodeBlock
              code={`const subidaNeta = 240;
console.log({ paraAhorroRetiro: subidaNeta * 0.5, paraCalidadVidaHoy: subidaNeta * 0.5 });`}
              language="javascript"
              title="proyecto_6_regla_subida_salarial.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario Financiero de Jubilación y Rentas (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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
