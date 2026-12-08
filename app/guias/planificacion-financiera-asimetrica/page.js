import Link from 'next/link';
import Image from 'next/image';
import {
  LineChart, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Scale, Shield, AlertTriangle, TrendingUp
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
  title: "Planificación Financiera Asimétrica desde Cero: Estrategia Barbell, Liquidez y Riesgo (2026)",
  description: "Guía práctica de planificación patrimonial asimétrica en 15 capítulos: riesgo de ruina, estrategia Barbell, suelo blindado, núcleo compuesto, apuestas acotadas, opcionalidad profesional y 6 modelos ejecutables.",
  openGraph: {
    title: "Planificación Financiera Asimétrica desde Cero: Estrategia Barbell, Liquidez y Riesgo (2026)",
    description: "Estructura tus finanzas para blindar el riesgo de ruina mientras conservas opcionalidad ante oportunidades favorables.",
    url: "https://aldiadetodo.com/guias/planificacion-financiera-asimetrica",
    type: "article",
    images: [{ url: '/images/planificacion-financiera.png' }]
  },
  alternates: { canonical: '/guias/planificacion-financiera-asimetrica' },
};

const chapters = [
  { id: "01", label: "Qué es realmente una decisión asimétrica: pérdida acotada frente a potencial favorable", href: "#que-es-asimetria" },
  { id: "02", label: "Riesgo de ruina y por qué evitar el cero importa más que el rendimiento promedio", href: "#riesgo-de-ruina" },
  { id: "03", label: "Arquitectura Barbell aplicada a finanzas personales: extremo seguro + opcionalidad", href: "#arquitectura-barbell" },
  { id: "04", label: "Matriz de vulnerabilidades personales: salud, ingresos, deuda e inflación", href: "#matriz-riesgos-personales" },
  { id: "05", label: "El coste oculto de la falsa seguridad y la concentración en un único activo", href: "#falsa-seguridad" },
  { id: "06", label: "Construir tu suelo blindado: liquidez escalonada, seguros esenciales y cero deuda tóxica", href: "#suelo-blindado" },
  { id: "07", label: "El núcleo compuesto: fondos indexados diversificados y renta fija de bajo coste", href: "#nucleo-compuesto" },
  { id: "08", label: "Diseñar apuestas asimétricas acotadas (máximo 5–10 %) sin comprometer el futuro", href: "#apuestas-acotadas" },
  { id: "09", label: "Opcionalidad profesional: construir asimetría positiva con tiempo y habilidades", href: "#opcionalidad-profesional" },
  { id: "10", label: "Correlaciones ocultas en crisis y estrés de cartera ante caídas simultáneas", href: "#correlaciones-crisis" },
  { id: "11", label: "Tamaño de posición y límites duros de pérdida máxima asumible", href: "#tamano-posicion" },
  { id: "12", label: "Liquidez estratégica: estar listo para aprovechar rebajas reales cuando falta efectivo", href: "#liquidez-estrategica" },
  { id: "13", label: "Detectar y evitar asimetrías negativas ocultas (apalancamiento, avales y modas)", href: "#asimetrias-negativas" },
  { id: "14", label: "Rebalanceo disciplinado: capturar ganancias asimétricas hacia el extremo seguro", href: "#rebalanceo-barbell" },
  { id: "15", label: "Tu mapa patrimonial asimétrico en una página y revisión anual en calma", href: "#mapa-patrimonial-anual" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos de Asimetría y Ruina",
    subtitle: "Asimetría positiva, cero tolerancia a ruina, Barbell, vulnerabilidades y falsa seguridad",
    chapters: [
      { id: "asi-01", num: "01", label: "Qué es asimetría real", href: "#que-es-asimetria" },
      { id: "asi-02", num: "02", label: "Evitar riesgo de ruina", href: "#riesgo-de-ruina" },
      { id: "asi-03", num: "03", label: "Arquitectura Barbell", href: "#arquitectura-barbell" },
      { id: "asi-04", num: "04", label: "Matriz de riesgos", href: "#matriz-riesgos-personales" },
      { id: "asi-05", num: "05", label: "Falsa seguridad", href: "#falsa-seguridad" },
    ],
  },
  {
    levelNumber: 2,
    title: "Suelo, Núcleo y Opcionalidad",
    subtitle: "Liquidez blindada, núcleo diversificado, acotar riesgo, carrera y correlaciones",
    chapters: [
      { id: "asi-06", num: "06", label: "Suelo blindado líquido", href: "#suelo-blindado" },
      { id: "asi-07", num: "07", label: "Núcleo compuesto", href: "#nucleo-compuesto" },
      { id: "asi-08", num: "08", label: "Apuestas acotadas 5–10 %", href: "#apuestas-acotadas" },
      { id: "asi-09", num: "09", label: "Opcionalidad profesional", href: "#opcionalidad-profesional" },
      { id: "asi-10", num: "10", label: "Correlaciones en crisis", href: "#correlaciones-crisis" },
    ],
  },
  {
    levelNumber: 3,
    title: "Control de Daños y Rebalanceo",
    subtitle: "Tamaño de posición, liquidez ante oportunidades, asimetrías negativas y rebalanceo",
    chapters: [
      { id: "asi-11", num: "11", label: "Tamaño de posición", href: "#tamano-posicion" },
      { id: "asi-12", num: "12", label: "Liquidez estratégica", href: "#liquidez-estrategica" },
      { id: "asi-13", num: "13", label: "Asimetrías negativas", href: "#asimetrias-negativas" },
      { id: "asi-14", num: "14", label: "Rebalanceo al seguro", href: "#rebalanceo-barbell" },
    ],
  },
  {
    levelNumber: 4,
    title: "Mapa de Una Página",
    subtitle: "Síntesis ejecutable de toda tu arquitectura financiera y revisión anual",
    chapters: [
      { id: "asi-15", num: "15", label: "Mapa patrimonial anual", href: "#mapa-patrimonial-anual" },
    ],
  },
];

const glossaryTerms = [
  { term: "Asimetría Positiva", definition: "Situación donde la pérdida potencial máxima está estrictamente limitada de antemano mientras el beneficio posible supera varias veces el riesgo asumido.", example: "Invertir 20 horas y $50 en validar un servicio digital" },
  { term: "Asimetría Negativa", definition: "Situación engañosa que produce ganancias pequeñas frecuentes pero expone a una pérdida catastrófica ocasional (recoger monedas delante de una apisonadora).", example: "Apalancamiento extremo o avalar deudas ajenas" },
  { term: "Estrategia Barbell (Haltera)", definition: "Asignación que evita la zona tibia ambigua combinando un bloque muy seguro y líquido (85–95 %) con una porción pequeña de alto potencial acotado (5–15 %).", example: "Liquidez + Indexados amplios vs 5 % proyectos" },
  { term: "Riesgo de Ruina", definition: "Probabilidad de sufrir una pérdida irreversible que te saque del juego y no permita recuperarte ni aprovechar años posteriores.", example: "Multiplicar cualquier número por cero da cero" },
  { term: "Antifragilidad Financiera", definition: "Propiedad de una economía personal diseñada para resistir golpes externos y además mejorar su posición relativa durante crisis.", example: "Cero deudas + alta liquidez al caer precios" },
  { term: "Opcionalidad", definition: "Posibilidad real de capturar oportunidades valiosas en el futuro sin estar obligado ni expuesto a un coste fijo alto si no salen.", example: "Tener red profesional, idioma extra y habilidades digitales" },
  { term: "Tamaño de Posición (Position Sizing)", definition: "Porcentaje exacto del patrimonio total asignado a una única decisión o activo para acotar el daño máximo si falla al 100 %.", example: "Ninguna apuesta especulativa > 3 % individual" },
  { term: "Riesgo de Cola (Tail Risk)", definition: "Eventos improbables pero de gran impacto (crisis sistémica, enfermedad prolongada, caída sectorial) que ocurren más seguido de lo que predicen modelos gaussianos.", example: "Mantener seguros básicos + reserva líquida" },
  { term: "Correlación en Crisis", definition: "Tendencia de activos supuestamente distintos a caer todos juntos al mismo tiempo cuando el mercado busca liquidez urgente.", example: "Acciones sectoriales + cripto + iliquidez laboral" },
  { term: "Concentración Oculta", definition: "Depender simultáneamente de una misma industria en salario, acciones de tu empresa y vivienda en la misma ciudad.", example: "Tech worker con RSUs de su empresa + sector tech" },
  { term: "Suelo Blindado", definition: "Conjunto de fondo de emergencia líquido, coberturas de salud/responsabilidad civil y ausencia de deudas caras que garantiza continuidad vital.", example: "6 meses en cuenta líquida regulada" },
  { term: "Núcleo Compuesto", definition: "Bloque principal de crecimiento a largo plazo invertido en índices globales diversificados con comisiones muy bajas.", example: "80–90 % de cartera invertida pasiva" },
  { term: "Límite de Pérdida Máxima (Max Drawdown Tolerado)", definition: "Caída porcentual máxima soportable en tu patrimonio sin entrar en pánico ni incumplir obligaciones mensuales.", example: "Calibrar deuda y renta variable al sueño tranquilo" },
  { term: "Rebalanceo al Seguro", definition: "Disciplina de recortar periódicamente beneficios excesivos en el bloque arriesgado para consolidarlos en liquidez o núcleo indexado.", example: "Si el bloque opcional crece del 5 % al 15 %, recortar" },
  { term: "Pérdida Irreversible vs Volatilidad", definition: "Volatilidad es un precio bajando temporalmente en un índice sano; pérdida irreversible es quiebra, estafa, venta por pánico o liquidación apalancada.", example: "El apalancamiento vuelve permanente una caída temporal" },
  { term: "Margen de Seguridad", definition: "Diferencia deliberada entre lo que asumes en cálculos y la holgura real de tu presupuesto y reservas para absorber fallos.", example: "Presupuestar con retorno moderado y gastos holgados" },
  { term: "Single Point of Failure (Punto Único de Fallo)", definition: "Elemento solitario cuya falla simultánea colapsa todo el sistema financiero familiar (ej. ingreso único sin ahorros ni seguro).", example: "Crear respaldo de liquidez y habilidades transferibles" },
  { term: "Asimetría de Tiempo", definition: "Proyectos o activos que exigen esfuerzo limitado hoy pero pueden seguir generando valor durante años sin multiplicar horas invertidas.", example: "Software, formación escalable, activos indexados" },
];

const faqs = [
  {
    q: "¿La planificación asimétrica consiste en buscar inversiones milagrosas o cripto especulativas?",
    a: "Al contrario: su principio número uno es eliminar primero el riesgo de ruina protegiendo tu suelo (fondo de emergencia, cero deudas tóxicas, núcleo indexado diversificado). La mayor parte de las asimetrías positivas reales de la vida vienen de combinar una base financiera aburrida y muy segura con experimentos de bajo coste en carrera profesional, proyectos digitales o habilidades nuevas."
  },
  {
    q: "¿Cuánto dinero debería ir al extremo especulativo o arriesgado de una estrategia Barbell?",
    a: "Solo una porción estrictamente acotada cuyo eventual cero no altere en absoluto tu vida ni tus metas (por ejemplo 0 % a 5 % si estás empezando o consolidando tu fondo de emergencia, y rara vez más del 5 %–10 % de tu patrimonio neto invertible). Para mucha gente, un núcleo 100 % indexado + liquidez es ya suficiente sin necesidad de apuestas aparte."
  },
  {
    q: "¿Por qué es peligrosa la 'zona media tibia' en finanzas?",
    a: "A veces la gente evita invertir por miedo y deja todo en productos con comisiones altas o deuda al límite creyendo estar segura, o asume asimetrías negativas (apalancamiento para ganar un 4 % extra mientras arriesga el 100 % si algo sale mal). Es mucho más sano tener clara la parte ultra segura y la parte de crecimiento."
  },
  {
    q: "¿Cómo aplico la asimetría si hoy no tengo un gran patrimonio para invertir?",
    a: "La mejor aplicación sin gran capital está en tu tiempo y carrera: blindar tus gastos básicos con un colchón modesto mientras inviertes 4–6 horas semanales en desarrollar habilidades demandadas, proyectos ligeros o negociar mejoras salariales tiene coste económico casi nulo y enorme retorno potencial en tu vida."
  },
  {
    q: "¿El apalancamiento con crédito o margen sirve para mejorar la asimetría?",
    a: "Casi nunca en finanzas personales bursátiles: la deuda añade asimetría negativa porque transforma caídas temporales normales del mercado en ventas forzadas permanentes (margin calls). Mantener deuda bajo estricto control protege tu capacidad de aguantar cualquier ciclo."
  },
  {
    q: "¿Qué hago si mi empleo y mis ahorros dependen del mismo sector o empresa?",
    a: "Tienes una concentración oculta alta (si el sector entra en crisis puedes perder empleo y valor de cartera a la vez). Procura no acumular más del 5–10 % de patrimonio en acciones de tu propio empleador y diversifica tu núcleo invertido globalmente fuera de tu industria."
  },
  {
    q: "¿Cuándo toca rebalancear desde el bloque opcional hacia el extremo seguro?",
    a: "Cuando una posición pequeña tiene una subida extraordinaria y pasa de representar el 5 % de tu cartera al 15 % o 20 %, vende el exceso conforme a tu regla preescrita y trasládalo al núcleo diversificado o liquidez. Aseguras el beneficio sin depender de seguir acertando indefinidamente."
  },
  {
    q: "¿Esta estrategia protege frente a cualquier caída de mercado?",
    a: "Ninguna estrategia elimina el riesgo ni garantiza rendimientos positivos en cada periodo. Lo que sí logra una arquitectura conservadora en liquidez y diversificación es que las caídas normales nunca te obliguen a vender en pérdidas ni destruyan tu estabilidad vital."
  },
];

export default function GuiaPlanificacionAsimetrica() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Planificación Financiera Asimétrica desde Cero: Estrategia Barbell, Liquidez y Riesgo (2026)',
    description: 'Manual práctico en 15 capítulos sobre gestión prudente de riesgos, arquitectura Barbell, prevención de riesgo de ruina, opcionalidad y 6 modelos ejecutables.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-18',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/planificacion-financiera-asimetrica',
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
            Planificación Financiera <span className="text-emerald-600">Asimétrica</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Blinda primero tu suelo vital y acota los errores antes de buscar crecimiento: 15 capítulos sobre riesgo de ruina, estrategia Barbell, liquidez escalonada, opcionalidad profesional y 6 modelos prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Shield className="w-4 h-4 text-emerald-600" /> 15 capítulos estratégicos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Scale className="w-4 h-4 text-emerald-600" /> Barbell + Riesgo de Ruina</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> 6 modelos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Planificación Financiera Asimétrica" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/planificacion-financiera.png" alt="Guía educativa sobre planificación financiera asimétrica y control de riesgos" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo (YMYL):</strong> Esta guía expone marcos conceptuales de gestión de riesgos y asignación patrimonial con fines estrictamente educativos. No constituye asesoría financiera personalizada ni promete rendimientos garantizados, crecimiento exponencial automático ni inmunidad frente a pérdidas de mercado.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6 bg-emerald-50/70 py-6 rounded-r-3xl pr-6">
            En finanzas personales no necesitas acertar la mayoría de veces si tus errores son pequeños y sobrevivibles, mientras tus aciertos tienen espacio para madurar. Todo empieza por blindar la base para que ningún imprevisto te saque del tablero.
          </p>

          <GuideProgressIndex guideSlug="planificacion-financiera-asimetrica" levels={levels} accentColor="emerald" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de Asimetría y Ruina</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: asimetría positiva frente a negativa, riesgo de ruina, Barbell y riesgos ocultos.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-asimetria" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 1. Qué es realmente una decisión asimétrica: pérdida acotada frente a potencial favorable
          </h2>
          <p>
            Cuando la mayoría de personas evalúan un cambio laboral, una inversión o un proyecto propio, formulan la pregunta en el orden inverso: «¿qué probabilidad tengo de que salga bien?». La planificación financiera asimétrica empieza por el lado opuesto y pregunta primero: «si sale mal en el peor escenario razonable, ¿cuánto pierdo exactamente y puedo absorber ese daño sin alterar mi estabilidad familiar?». Esa inversión del orden separa la prudencia patrimonial de la especulación impulsiva.
          </p>
          <p>
            Una decisión posee <strong>asimetría positiva</strong> (también llamada estructura convexa) cuando su pérdida máxima está cerrada desde el minuto uno, mientras su potencial favorable supera varias veces el capital o tiempo comprometido. Por el contrario, una <strong>asimetría negativa</strong> ofrece pequeñas ganancias frecuentes que generan falsa sensación de calma, pero esconde una pérdida desproporcionada el día que cambia el ciclo. Recoger monedas en la vía del tren funciona durante meses seguidos hasta el único día en que pasa el tren.
          </p>
          <p>
            Aplicar este filtro transforma cómo asignas tus recursos cotidianos. Puedes permitirte fallar cuatro veces en experimentos ligeros de coste acotado —como validar un servicio digital, negociar mejores condiciones o presentar una propuesta profesional— si un solo acierto paga diez veces todos los intentos previos. En cambio, una sola apuesta con riesgo abierto o deuda excesiva puede anular años de ahorro disciplinado aunque aciertes nueve veces de cada diez.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Tipo de decisión</th>
                  <th className="p-4 font-bold">Pérdida máxima</th>
                  <th className="p-4 font-bold">Potencial favorable</th>
                  <th className="p-4 font-bold">Ejemplo cotidiano</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Asimetría Positiva</td>
                  <td className="p-4 text-emerald-700 font-semibold">Pequeña y conocida de antemano</td>
                  <td className="p-4 text-slate-700">Múltiples veces superior al riesgo inicial</td>
                  <td className="p-4 text-slate-700">Validar un producto digital con $150 y 20 horas</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Simétrica Lineal</td>
                  <td className="p-4 text-slate-700 font-semibold">Proporcional al importe invertido</td>
                  <td className="p-4 text-slate-700">Proporcional al riesgo asumido</td>
                  <td className="p-4 text-slate-700">Cartera indexada global diversificada a 20 años</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Asimetría Negativa</td>
                  <td className="p-4 text-rose-700 font-semibold">Grave o catastrófica (deuda, ruina)</td>
                  <td className="p-4 text-slate-700">Limitado y pequeño en comparación</td>
                  <td className="p-4 text-slate-700">Avalar un préstamo ajeno o usar apalancamiento alto</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Valor Esperado Asimétrico (VE)"
            formula="VE = (p × Ganancia) − ((1 − p) × Pérdida máxima)"
            variables={[
              { symbol: "p", label: "Probabilidad estimada de éxito (entre 0 y 1)" },
              { symbol: "Ganancia", label: "Beneficio neto si el escenario favorable se materializa" },
              { symbol: "1 − p", label: "Probabilidad de fallo o escenario adverso" },
              { symbol: "Pérdida máxima", label: "Daño total asumido en el peor caso, nunca superior a tu límite" },
            ]}
            example={{
              title: "Por qué acertar el 90 % puede arruinarte frente a acertar solo el 25 %",
              inputs: [
                "Opción A (Negativa): 90 % de ganar $500 | 10 % de perder $25,000",
                "Opción B (Positiva): 25 % de ganar $8,000 | 75 % de perder $300",
              ],
              calculation:
                "VE Opción A = (0.90 × $500) − (0.10 × $25,000) = $450 − $2,500 = −$2,050\nVE Opción B = (0.25 × $8,000) − (0.75 × $300) = $2,000 − $225 = +$1,775",
              result: "Opción A: −$2,050 (destruye valor)  |  Opción B: +$1,775 (asimetría favorable)",
            }}
            takeaway="La tasa de aciertos por sí sola no dice nada. Importa la combinación entre cuánto pierdes cuando fallas y cuánto multiplicas cuando aciertas."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Frecuencia de aciertos frente a magnitud del daño"
            mythLabel="Error frecuente"
            myth="«Llevo catorce meses seguidos ganando un 2 % mensual con operativa apalancada; si acierto casi siempre, la estrategia es segura y predecible.»"
            consequence="Un único evento de volatilidad extrema o caída de liquidez puede borrar en 48 horas varios años de pequeñas ganancias acumuladas e incluso dejarte con deuda."
            evidenceLabel="Práctica asimétrica"
            evidence="Auditar antes de entrar cuál es la pérdida máxima exacta en un escenario de estrés y descartar de inmediato cualquier operación donde un solo error comprometa tu estabilidad."
            explanation="En sistemas con colas gruesas, una racha larga de aciertos pequeños suele ocultar exposición a un evento raro pero devastador. Supervivencia siempre precede a frecuencia."
            source="Nassim N. Taleb, Antifrágil; teoría de decisión bajo incertidumbre"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Elige dos decisiones reales que estés valorando este trimestre (una financiera y otra profesional) y escribe en dos columnas: pérdida máxima si sale mal frente a beneficio realista si sale bien.",
              "Identifica si alguna de tus rutinas actuales (deudas, contratos, inversiones) tiene forma de asimetría negativa oculta."
            ]}
            solutionText={`Ejemplo comparativo resuelto:
• Decisión 1 (Asimetría positiva): Dedicar 20 horas y $100 a preparar una certificación técnica o lanzar un servicio de consultoría ligero → pérdida máxima conocida ($100 + 20 h de aprendizaje reutilizable); potencial favorable de +$3,000 a +$8,000 anuales en ingresos.
• Decisión 2 (Asimetría negativa): Pedir un préstamo personal de $20,000 al 12 % para abrir un negocio sin clientes validados → pérdida máxima grave (deuda plurianual); beneficio incierto.`}
            solutionExplanation="Poner por escrito el suelo de pérdida antes de calcular el potencial transforma el criterio con el que filtras oportunidades."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-01" accentColor="emerald" objective="Evalúas opciones financieras por pérdida máxima acotada y valor esperado." />

          {/* CAP 2 */}
          <h2 id="riesgo-de-ruina" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Riesgo de ruina y por qué evitar el cero importa más que el rendimiento promedio
          </h2>
          <p>
            El rendimiento promedio que muestran los folletos y las redes sociales engaña porque la riqueza personal funciona de manera <strong>multiplicativa</strong>, no aditiva. Si cien personas juegan a un juego riesgoso en paralelo, el promedio del grupo puede parecer alto; pero si una misma persona repite ese riesgo año tras año, basta con tocar el cero una sola vez para quedar fuera para siempre. Cuatro años de +50 % seguidos de un año de −100 % no dejan un promedio brillante: dejan exactamente cero.
          </p>
          <p>
            Incluso sin llegar a la quiebra total, las pérdidas profundas imponen una penalización aritmética brutal. Perder un 10 % se recupera con una subida del 11.1 %, algo habitual en cualquier ciclo bursátil sano. En cambio, sufrir una caída del 50 % exige duplicar tu capital (+100 %) simplemente para volver al punto de partida, y desplomarse un 80 % requiere multiplicar por cinco (+400 %) lo que queda. Por eso, evitar caídas irreversibles pesa más en tu patrimonio a veinte años que cazar unos puntos extra de rentabilidad en años buenos.
          </p>
          <p>
            En la vida cotidiana de una familia, el riesgo de ruina rara vez viene de la bolsa diversificada: suele llegar por tres puertas muy concretas. La primera es combinar deuda de consumo cara con pérdida repentina de empleo sin fondo líquido. La segunda es sufrir un siniestro médico, de vivienda o de responsabilidad civil sin cobertura adecuada. La tercera es concentrar todos los ahorros en un único activo especulativo, negocio sin validar o fraude de alta rentabilidad prometida.
          </p>

          <FormulaCard
            title="Asimetría Matemática de la Recuperación tras una Caída"
            formula="Subida necesaria = [ 1 / (1 − Caída) ] − 1"
            variables={[
              { symbol: "Caída", label: "Descenso porcentual expresado en decimal (ej. 0.50 para −50 %)" },
              { symbol: "Subida necesaria", label: "Porcentaje de revalorización requerido solo para empatar" },
            ]}
            example={{
              title: "Escala real de recuperación según la profundidad de la pérdida",
              inputs: [
                "Caída de −10 % → requiere +11.1 %",
                "Caída de −30 % → requiere +42.9 %",
                "Caída de −50 % → requiere +100.0 %",
                "Caída de −80 % → requiere +400.0 %",
              ],
              calculation:
                "Si $10,000 caen un 50 %, quedan $5,000. Para volver a $10,000 necesitas ganar $5,000 sobre $5,000 → +100 %.\nSi caen un 80 %, quedan $2,000. Volver a $10,000 exige ganar $8,000 sobre $2,000 → +400 %.",
              result: "A partir de −50 %, la cuesta arriba se vuelve exponencial",
            }}
            takeaway="Proteger la base frente a pérdidas irrecuperables es la palanca más eficaz para que el interés compuesto trabaje sin interrupciones."
            accentColor="emerald"
          />

          <ProtocolCard
            title="Auditoría de Riesgo de Cola y Barreras contra el Cero"
            subtitle="Revisa en orden las cinco defensas que impiden que un imprevisto te saque del tablero financiero."
            duration="20 minutos"
            intensity="Prioridad crítica"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Verifica tu pista de liquidez ante pérdida de ingresos",
                detail: "Calcula cuántos meses de gastos esenciales (vivienda, comida, suministros, transporte básico) cubres hoy con efectivo inmediato sin tocar inversiones ni pedir crédito.",
                cue: "Meta mínima: ≥ 3–6 meses (o ≥ 9 meses si eres autónomo o tus ingresos son variables).",
              },
              {
                label: "Elimina puntos únicos de fallo en seguros catastróficos",
                detail: "Confirma vigencia y límites de cobertura en salud mayor, responsabilidad civil (hogar/auto/profesional) e invalidez o vida si hay dependientes económicos.",
                cue: "Asegura solo eventos capaces de quebrar tus finanzas, no averías pequeñas.",
              },
              {
                label: "Detecta deuda tóxica o cuotas fijas al límite",
                detail: "Lista tarjetas revolving, microcréditos o préstamos al consumo con TAE superior al 8 % y comprueba que tu cuota de vivienda sea ≤ 30 %–35 % del ingreso neto.",
                cue: "Sin deuda rígida alta, una caída temporal de ingresos es manejable.",
              },
              {
                label: "Audita concentración extrema en un solo activo o entidad",
                detail: "Comprueba que ni tu empresa empleadora, ni una acción individual, ni una plataforma no regulada concentren un porcentaje capaz de dañar tu plan vital.",
                cue: "Ningún activo individual no indexado debería superar el 5 %–10 % del patrimonio.",
              },
              {
                label: "Revisa avales, márgenes y compromisos con terceros",
                detail: "Asegúrate de no haber firmado avales solidarios ni mantener cuentas de margen que puedan exigir liquidez forzosa en una caída brusca.",
                cue: "Sin riesgo de liquidación forzosa, las caídas de mercado son solo ruido temporal.",
              },
            ]}
            note="Cerrar estas cinco puertas elimina la inmensa mayoría de caminos reales hacia la ruina financiera doméstica."
          />

          <MythVsEvidenceCard
            title="Recuperar pérdidas aumentando el riesgo"
            mythLabel="Error frecuente"
            myth="«He perdido un 25 % de mi cartera en dos meses; voy a doblar el tamaño de la siguiente operación o usar margen para empatar antes de fin de año.»"
            consequence="Escalar el riesgo justo tras una racha negativa multiplica exponencialmente la probabilidad de ruina total y conduce a decisiones impulsivas bajo estrés."
            evidenceLabel="Práctica asimétrica"
            evidence="Reducir la exposición volátil cuando se comete un error, revisar el tamaño de posición y dejar que el ahorro mensual más el núcleo diversificado reconstruyan el capital con calma."
            explanation="En horizontes financieros largos, sobrevivir para seguir invirtiendo durante décadas siempre vence a intentar recuperar en semanas una pérdida puntual."
            source="Principio de ergodicidad en gestión patrimonial (Ole Peters; Edward Thorp)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Simula mentalmente tres golpes creíbles (una baja laboral prolongada, un gasto médico o familiar urgente de $4,000 y una caída bursátil del −40 %) y comprueba si alguno te dejaría sin liquidez en menos de 60 días."
            ]}
            solutionText={`Diagnóstico rápido en 3 barreras:
1. Si la urgencia de $4,000 te obliga a usar tarjeta revolving → tu prioridad número uno es completar el fondo de emergencia líquido.
2. Si un accidente o enfermedad grave desborda tus ahorros → refuerza primero tus seguros esenciales.
3. Si una caída bursátil del −40 % te obligaría a vender para pagar facturas → tienes dinero de corto plazo mal ubicado en renta variable.`}
            solutionExplanation="Identificar hoy qué barrera falta permite reforzarla en calma, cuando todavía no cuesta dinero ni sueño."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-02" accentColor="emerald" objective="Priorizas eliminar caminos hacia la ruina antes que optimizar rentabilidades." />

          {/* CAP 3 */}
          <h2 id="arquitectura-barbell" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Arquitectura Barbell aplicada a finanzas personales: extremo seguro + opcionalidad
          </h2>
          <p>
            Popularizada en finanzas y gestión del riesgo por Nassim Taleb, la estrategia <strong>Barbell</strong> (halterofilia o mancuerna) rechaza las soluciones intermedias ambiguas donde crees estar protegido pero asumes riesgos ocultos. En su lugar, concentra el peso en dos polos transparentes y separados por un cortafuegos: una base amplia sumamente conservadora, líquida y diversificada que asegura tu tranquilidad pase lo que pase, y una porción pequeña estrictamente acotada destinada a proyectos u opcionalidad de alto potencial.
          </p>
          <p>
            Adaptada a la economía real de una persona o familia, esta arquitectura se ordena en tres bloques con funciones bien distintas. El primero es el <strong>suelo líquido seguro</strong> (6 a 12 meses de gastos esenciales en cuentas reguladas o monetarios de muy corto plazo), cuyo papel es impedir que una crisis te obligue a vender activos buenos en mal momento. El segundo es el <strong>núcleo compuesto global</strong> (85 % a 95 % del capital invertible en fondos indexados de bajo coste y renta fija de calidad), encargado de hacer crecer tu poder adquisitivo durante décadas.
          </p>
          <p>
            Solo cuando los dos primeros bloques están consolidados tiene sentido habilitar el tercer polo: un <strong>extremo opcional acotado</strong> de entre el 0 % y el 10 % máximo del capital invertible (o, mejor aún, unas horas semanales dedicadas a proyectos propios y formación). Si ese extremo opcional pierde el 50 % o incluso cae a cero, tu vida cotidiana y tu plan de jubilación no cambian en absoluto; pero si una sola iniciativa despega, el beneficio puede transformar tu trayectoria económica.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Bloque patrimonial</th>
                  <th className="p-4 font-bold">Peso orientativo</th>
                  <th className="p-4 font-bold">Función en tu vida</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">1. Suelo Líquido Seguro</td>
                  <td className="p-4 text-slate-700">6–12 meses de gastos esenciales</td>
                  <td className="p-4 text-emerald-700 font-semibold">Evita ventas forzadas en crisis o desempleo</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Núcleo Compuesto Global</td>
                  <td className="p-4 text-slate-700">85 %–95 % de cartera invertible</td>
                  <td className="p-4 text-slate-700">Crecimiento indexado diversificado de bajo coste</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Extremo Opcional Acotado</td>
                  <td className="p-4 text-slate-700">0 %–10 % máx. (o tiempo libre)</td>
                  <td className="p-4 text-slate-700">Proyectos propios, habilidades, apuestas limitadas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FinanceCalculatorCard
            mode="barbell"
            title="Simulador de Estrategia Barbell: Suelo Patrimonial y Pata Asimétrica"
            subtitle="Ajusta tu capital total, el porcentaje blindado y una caída severa en la pata asimétrica para comprobar cuánto resiste tu patrimonio."
            accentColor="emerald"
            defaults={{ totalCapital: 50000, safePct: 85, safeYield: 3.2, riskyDrawdown: 50 }}
          />

          <ScenarioCompareCard
            title="Barbell disciplinado frente a cartera media frágil"
            subtitle="Comparación sobre $50,000 de patrimonio financiero ante una crisis severa de mercado (−50 % en activos volátiles)."
            accentColor="emerald"
            scenarios={[
              {
                label: "Arquitectura Barbell (90 % sólido / 10 % opcional)",
                badge: "Resiliente",
                tone: "emerald",
                metrics: [
                  { label: "Base segura + núcleo", value: "$45,000" },
                  { label: "Extremo opcional", value: "$5,000" },
                  { label: "Daño si el opcional cae −50 %", value: "−$2,500 (−5 %)" },
                ],
                summary: "El suelo permanece intacto, puedes dormir tranquilo y conservas intacta la capacidad de aportar durante la caída.",
              },
              {
                label: "Cartera media frágil (productos opacos / apalancados)",
                badge: "Riesgo oculto",
                tone: "rose",
                metrics: [
                  { label: "Exposición concentrada", value: "$35,000+" },
                  { label: "Liquidez real sin penalización", value: "$3,000" },
                  { label: "Daño en crisis de liquidez", value: "−$18,000 a −$25,000" },
                ],
                summary: "Parece «moderada» en años alcistas, pero combina comisiones elevadas, baja liquidez y fuertes caídas simultáneas cuando más necesitas efectivo.",
              },
            ]}
            takeaway="La claridad entre lo intocable y lo acotado protege mucho mejor que mezclar productos intermedios complejos cuyo riesgo real solo aparece en crisis."
          />

          <MythVsEvidenceCard
            title="Confundir especulación al 50 % con estrategia Barbell"
            mythLabel="Error frecuente"
            myth="«Tengo la mitad de mis ahorros en efectivo y la otra mitad en activos altamente especulativos u opciones: estoy aplicando una estrategia Barbell.»"
            consequence="Perder la mitad de tu patrimonio neto altera seriamente tu horizonte vital y suele provocar ventas por pánico en el peor punto del ciclo."
            evidenceLabel="Práctica asimétrica"
            evidence="Mantener la suma de suelo seguro y núcleo indexado diversificado en el 90 %–100 % del patrimonio, limitando cualquier apuesta especulativa estrictamente a ≤ 5 %–10 %."
            explanation="En una haltera patrimonial bien calibrada, el bloque conservador y compuesto domina ampliamente el total; el extremo opcional es deliberadamente pequeño para que su pérdida no duela."
            source="Asignación patrimonial conservadora y control de drawdown"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Clasifica cada cuenta, fondo o activo que posees hoy dentro de las tres cajas (Suelo Líquido, Núcleo Compuesto, Extremo Opcional) y calcula el porcentaje exacto de cada bloque."
            ]}
            solutionText={`Regla de diagnóstico inmediato:
• Si tu Suelo Líquido está por debajo de 3–6 meses de gastos esenciales → detén aportaciones al bloque opcional hasta completarlo.
• Si tu Extremo Opcional supera el 10 % del total invertible → define un plan ordenado para reducir concentración hacia el Núcleo Compuesto.`}
            solutionExplanation="Ver tus pesos reales sobre una hoja limpia revela desequilibrios que normalmente pasan desapercibidos al mirar cuentas sueltas."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-03" accentColor="emerald" objective="Estructuras tus activos entre suelo blindado, núcleo compuesto y extremo acotado." />

          {/* CAP 4 */}
          <h2 id="matriz-riesgos-personales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Matriz de vulnerabilidades personales: salud, ingresos, deuda e inflación
          </h2>
          <p>
            Reducir el riesgo financiero a «si la bolsa sube o baja este trimestre» deja sin vigilar las mayores amenazas de tu economía doméstica. Para la gran mayoría de personas en edad laboral, el activo más valioso que poseen no es su cartera actual, sino su <strong>capital humano</strong>: la capacidad de generar ingresos estables durante los próximos diez, veinte o treinta años. Una incapacidad laboral sin cobertura, un accidente con daños a terceros o una deuda fija ahogadora causan mucho más daño que una corrección temporal del mercado.
          </p>
          <p>
            Por esa razón, la planificación asimétrica exige revisar cuatro flancos antes de optimizar rentabilidades: salud y responsabilidad civil, continuidad de ingresos, carga de deuda fija y protección frente a la inflación. Si tres de esos pilares están impecables pero el cuarto queda abierto, tu sistema completo hereda la fragilidad del eslabón más débil.
          </p>
          <p>
            Este enfoque también aclara cómo contratar seguros con cabeza fría. El seguro existe para transferir <strong>eventos catastróficos</strong> de baja probabilidad e impacto impagable de tu bolsillo (hospitalización mayor, incendio del hogar, responsabilidad civil frente a terceros o fallecimiento si sostienes a tu familia). En cambio, pagar primas caras para asegurar la pantalla del teléfono o pequeños electrodomésticos destruye valor porque tu fondo de emergencia absorbe esos incidentes sin despeinarse.
          </p>

          <ProtocolCard
            title="Matriz de Auditoría en 4 Pilares Vitales"
            subtitle="Evalúa la solidez real de tu economía doméstica más allá de la cartera de inversión."
            duration="25 minutos"
            intensity="Revisión semestral"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Pilar 1 — Salud y responsabilidad civil",
                detail: "Comprueba que cuentas con cobertura médica suficiente y seguros vigentes de hogar, vehículo o actividad profesional con límites altos ante daños a terceros.",
                cue: "Cancela microseguros redundantes y prioriza coberturas catastróficas.",
              },
              {
                label: "Pilar 2 — Continuidad de ingresos",
                detail: "Evalúa cuánto tardarías en reemplazar tu fuente principal de ingresos si tu empleador o cliente clave desapareciera mañana.",
                cue: "Combina ≥ 6 meses de liquidez con habilidades transferibles fuera de una sola empresa.",
              },
              {
                label: "Pilar 3 — Carga de deuda fija",
                detail: "Suma todas tus cuotas mensuales obligatorias (vivienda, préstamos, financiaciones) y divídelas entre tu ingreso neto estable.",
                cue: "Objetivo sano: cero deuda de consumo cara y cuota de vivienda ≤ 30 %–35 %.",
              },
              {
                label: "Pilar 4 — Protección contra la erosión inflacionaria",
                detail: "Verifica que el ahorro destinado a horizontes mayores de cinco años no permanezca parado al 0 % perdiendo poder adquisitivo cada ejercicio.",
                cue: "Separa liquidez de corto plazo del patrimonio productivo de largo plazo.",
              },
            ]}
            note="Corregir un agujero en cualquiera de estos cuatro pilares aporta mayor estabilidad real que perseguir dos puntos extra en tu cartera."
          />

          <MythVsEvidenceCard
            title="Optimizar décimas bancarias ignorando riesgos catastróficos"
            mythLabel="Error frecuente"
            myth="«Dedico horas cada mes a mover ahorros entre cuentas promocionales para ganar un 0.5 % adicional, pero circulo o trabajo por cuenta propia con coberturas mínimas de responsabilidad y salud.»"
            consequence="Un único siniestro serio sin cobertura adecuada puede consumir diez años de ahorro disciplinado en cuestión de días."
            evidenceLabel="Práctica asimétrica"
            evidence="Cubrir primero los riesgos catastróficos mediante seguros bien dimensionados y fondo líquido intocable; optimizar rentabilidades marginales solo después."
            explanation="El ahorro de unas decenas de dólares en primas necesarias crea una asimetría negativa extrema: ahorro mínimo garantizado frente a pérdida potencial ilimitada."
            source="Principios de gestión integral del riesgo familiar (CFP Board)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Reúne tus pólizas vigentes (salud, hogar, auto, vida o responsabilidad profesional) y marca dos columnas: qué riesgo catastrófico sigue descubierto y qué microseguro prescindible puedes cancelar."
            ]}
            solutionText={`Acción recomendada:
• Elimina seguros de garantía extendida o roturas menores cuyo coste de reposición sea inferior al 15 % de tu fondo de emergencia.
• Destina ese ahorro anual a elevar límites de responsabilidad civil o completar la cobertura médica y de incapacidad si eres el sostén principal del hogar.`}
            solutionExplanation="Los seguros inteligentes compran tranquilidad frente a la cola extrema, nunca frente a gastos cotidianos previsibles."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-04" accentColor="emerald" objective="Mapeas y cubres riesgos vitales de salud, ingresos y deuda antes de especular." />

          {/* CAP 5 */}
          <h2 id="falsa-seguridad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 5. El coste oculto de la falsa seguridad y la concentración en un único activo
          </h2>
          <p>
            Existe una ilusión óptica muy extendida en finanzas personales: creer que mantener el 100 % de los ahorros inmovilizados en una cuenta corriente al 0 % equivale a «no asumir riesgo». En realidad, dejar parado dinero destinado a diez o veinte años garantiza casi con certeza una pérdida silenciosa de poder adquisitivo. Aunque la cifra en pantalla no oscile ni un céntimo, la cesta de bienes, vivienda y servicios que puedes comprar con ese saldo se encoge año tras año bajo la inflación acumulada.
          </p>
          <p>
            La segunda forma de falsa seguridad es la <strong>concentración familiar en lo conocido</strong>. Muchas personas acumulan ahorros exclusivamente en acciones de la misma empresa donde trabajan (vía planes de compra o RSUs), en un único banco local o en un inmueble situado en el mismo barrio que depende de la misma industria que paga su nómina. Todo parece sólido mientras el sector prospera, pero si esa industria entra en crisis, puedes perder empleo, valor de acciones y liquidez del inmueble exactamente el mismo semestre.
          </p>
          <p>
            Superar la falsa seguridad no implica volverse temerario, sino emparejar cada horizonte con su vehículo adecuado. El dinero que necesitarás en los próximos uno a tres años pertenece a instrumentos líquidos, regulados y de mínima volatilidad; el patrimonio de largo plazo (≥ 7–10 años) necesita activos productivos diversificados globalmente en múltiples sectores y divisas para defender su valor real.
          </p>

          <FormulaCard
            title="Erosión Real del Efectivo por Inflación Acumulada"
            formula="Poder adquisitivo real = Capital nominal / (1 + i)^n"
            variables={[
              { symbol: "Capital nominal", label: "Saldo que aparece hoy en tu cuenta bancaria" },
              { symbol: "i", label: "Tasa media de inflación anual (ej. 0.03 para 3 %)" },
              { symbol: "n", label: "Número de años que el dinero permanece sin remuneración real" },
            ]}
            example={{
              title: "Qué ocurre con $20,000 parados al 0 % bajo una inflación media del 3 % anual",
              inputs: [
                "Capital nominal: $20,000",
                "Inflación anual media: 3 %",
                "Horizontes: 5, 10 y 20 años",
              ],
              calculation:
                "En 5 años: $20,000 / 1.03^5 = $17,252 reales (−13.7 %)\nEn 10 años: $20,000 / 1.03^10 = $14,882 reales (−25.6 %)\nEn 20 años: $20,000 / 1.03^20 = $11,074 reales (−44.6 %)",
              result: "En 20 años pierdes casi la mitad de tu poder de compra sin ver jamás un número rojo",
            }}
            takeaway="La ausencia de volatilidad diaria en pantalla no equivale a seguridad real a largo plazo; el riesgo inflacionario es lento, invisible y acumulativo."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Estabilidad nominal frente a preservación real de valor"
            mythLabel="Error frecuente"
            myth="«Prefiero guardar todo mi ahorro para la jubilación de dentro de veinte años en cuenta corriente: así el número nunca baja y no corro riesgos.»"
            consequence="Tras dos décadas con un 3 % de inflación media, pierdes cerca del 45 % del poder adquisitivo real de tu esfuerzo de ahorro."
            evidenceLabel="Práctica asimétrica"
            evidence="Mantener en cuentas líquidas remuneradas el colchón de emergencia y los gastos previstos a 1–3 años, mientras el excedente de largo plazo trabaja en activos productivos diversificados."
            explanation="Asignar el instrumento correcto a cada plazo protege al mismo tiempo tu tranquilidad a corto plazo y tu capacidad de compra futura."
            source="Datos históricos de inflación CPI y rendimientos reales (UBS Global Investment Returns Yearbook)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Calcula qué porcentaje de tu patrimonio neto total y de tus ingresos anuales depende hoy de un único país, una sola divisa o una única empresa empleadora."
            ]}
            solutionText={`Criterio de ajuste gradual:
• Si tienes más del 10 % de tu patrimonio en acciones de tu propia empresa (RSUs/ESPP), planifica ventas ordenadas conforme consoliden para trasladarlas a índices globales multisectoriales.
• Un único fondo o ETF indexado mundial diversifica automáticamente entre miles de compañías de distintos sectores y monedas fuertes.`}
            solutionExplanation="Desvincular tus ahorros de la suerte de tu empleador reduce de golpe uno de los riesgos más subestimados en finanzas personales."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Asimetría y Ruina"
            question="¿Qué define correctamente una arquitectura financiera Barbell?"
            options={[
              "Combinar una base amplia muy segura, líquida y diversificada con una fracción pequeña estrictamente acotada destinada a opcionalidad",
              "Invertir el 100 % en activos volátiles sin fondo de emergencia",
              "Dejar todo el patrimonio de 25 años en cuenta corriente sin remunerar",
              "Asumir apalancamiento alto para ganar un pequeño porcentaje mensual"
            ]}
            correctIndex={0}
            explanation="Correcto: blindar el suelo y mantener un núcleo diversificado permite explorar opcionalidad acotada sin riesgo de ruina."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-05" accentColor="emerald" objective="Evitas falsa seguridad de concentración o erosión silenciosa por inflación." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Suelo, Núcleo y Opcionalidad</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: liquidez escalonada, núcleo indexado, apuestas acotadas y correlaciones.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="suelo-blindado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Construir tu suelo blindado: liquidez escalonada, seguros esenciales y cero deuda tóxica
          </h2>
          <p>
            Un suelo financiero sólido no se construye mezclando todo en un solo depósito bloqueado, sino escalonando la liquidez por velocidad de acceso. Para un hogar con gastos esenciales de $1,500 mensuales y meta de seis meses ($9,000 en total), la <strong>Capa 1 inmediata</strong> reúne entre uno y dos meses ($2,500–$3,000) en una cuenta corriente o de ahorro a la vista disponible en segundos para urgencias médicas, reparaciones críticas o viajes imprevistos.
          </p>
          <p>
            La <strong>Capa 2 remunerada</strong> aloja el resto del colchón ($6,000–$6,500) en una cuenta remunerada cubierta por el fondo de garantía de depósitos, letras del tesoro a corto plazo o un fondo monetario líquido rescatable en 24–48 horas hábiles. Así tu reserva combate parcialmente la inflación sin sacrificar disponibilidad real cuando llega un bache laboral o familiar.
          </p>
          <p>
            El complemento indispensable de esa escalera es eliminar toda deuda de consumo con tipos altos antes de buscar inversiones sofisticadas. Liquidar una tarjeta revolving o un préstamo personal al 12 % o 18 % TAE equivale a obtener una rentabilidad garantizada del 12 % o 18 % anual, libre de volatilidad y libre de impuestos. Ninguna inversión regulada ofrece una asimetría tan clara como extinguir deuda cara.
          </p>

          <ProtocolCard
            title="Protocolo de Escalera de Liquidez en 2 Capas"
            subtitle="Orden paso a paso para levantar tu suelo patrimonial antes de invertir en activos volátiles."
            duration="15 días de configuración"
            intensity="Base obligatoria"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Calcula tu gasto mensual estrictamente esencial",
                detail: "Suma alquiler o hipoteca, alimentación básica, suministros, seguros obligatorios y transporte imprescindible. Excluye ocio y caprichos recortables.",
                cue: "Ese número define cuánto vale realmente cada mes de tranquilidad.",
              },
              {
                label: "Levanta primero la Capa 1 de acceso instantáneo",
                detail: "Sitúa entre 1 y 2 meses de gastos esenciales en una cuenta bancaria corriente o remunerada sin comisiones ni retenciones.",
                cue: "Debe estar disponible en menos de cinco minutos un domingo por la noche.",
              },
              {
                label: "Extingue toda deuda tóxica (> 8 %–10 % TAE)",
                detail: "Dirige todo excedente mensual a liquidar tarjetas de crédito aplazadas y préstamos personales caros antes de abrir posiciones de riesgo.",
                cue: "Pagar una deuda al 15 % TAE es ganar un 15 % neto garantizado.",
              },
              {
                label: "Completa la Capa 2 remunerada a 24–48 horas",
                detail: "Acumula los 4 a 6 meses adicionales en cuenta remunerada garantizada o fondo monetario de muy baja duración sin penalización de rescate.",
                cue: "Para ingresos freelance o sectores cíclicos, extiende el total a 9–12 meses.",
              },
              {
                label: "Separa físicamente el suelo de tu cuenta de gastos diarios",
                detail: "Usa una subcuenta o entidad distinta para que el colchón nunca se diluya por error en compras cotidianas.",
                cue: "Solo se toca ante emergencia real y se repone con prioridad máxima.",
              },
            ]}
            note="Con el suelo completo y sin deudas caras, tu capacidad para resistir caídas de mercado aumenta de forma drástica."
          />

          <EditorialTemplateCard
            title="Matriz Personal de Liquidez Escalonada"
            category="Plantilla de suelo patrimonial"
            accentColor="emerald"
            template={`MATRIZ DE SUELO BLINDADO — REVISIÓN SEMESTRAL
Fecha de revisión: [Mes / Año]

1. Gasto mensual esencial del hogar: $[1,500]
2. Objetivo de cobertura (meses): [6 meses] → Meta total: $[9,000]

CAPA 1 — LIQUIDEZ INMEDIATA (1–2 meses, acceso en minutos)
• Entidad / Cuenta: [Nombre del banco regulado]
• Importe actual: $[2,500]  |  Objetivo: $[3,000]

CAPA 2 — LIQUIDEZ REMUNERADA (4–6 meses, acceso 24–48 h sin penalización)
• Vehículo: [Cuenta remunerada / Fondo monetario corto plazo]
• Importe actual: $[6,500]  |  Objetivo: $[6,000]
• Rentabilidad orientativa: [X.X % TAE]

BARRERAS COMPLEMENTARIAS
• Deudas de consumo > 8 % TAE: [$0 — objetivo obligatorio]
• Seguro de salud y responsabilidad civil al día: [Sí / Fecha renovación]
• Regla de uso: Solo desempleo, salud, avería grave del hogar o emergencia familiar.`}
            usageTip="Guarda esta ficha en tu carpeta financiera y actualízala cada seis meses o cada vez que cambien tus gastos fijos del hogar."
          />

          <MythVsEvidenceCard
            title="Inmovilizar el fondo de emergencia por unas décimas extra"
            mythLabel="Error frecuente"
            myth="«Voy a meter todo mi colchón de emergencia en un depósito cerrado a 24 meses con penalización por rescate para rascar un 0.6 % más de interés.»"
            consequence="Si ocurre una urgencia médica, laboral o del hogar en el mes cuatro, pagas penalizaciones severas o terminas financiándote con tarjeta cara."
            evidenceLabel="Práctica asimétrica"
            evidence="Priorizar liquidez real inmediata o a 24–48 horas sin penalizaciones en el bloque de emergencia, dejando la búsqueda de rentabilidad para el núcleo de largo plazo."
            explanation="El trabajo del fondo de emergencia es ser un seguro líquido, no batir al mercado. Sacrificar disponibilidad por unos dólares al año rompe su propósito."
            source="Guía de reservas de liquidez doméstica (Finanzas para Todos / CFPB)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Divide hoy tu colchón actual en Capa 1 inmediata y Capa 2 remunerada a la vista y comprueba si existe algún plazo bloqueado o deuda cara pendiente."
            ]}
            solutionText={`Paso práctico inmediato:
Usa la herramienta /herramientas/calculadora-fondo-emergencia para validar tus meses objetivo según estabilidad laboral y dependientes. Si aún te falta capital para cerrar el colchón, automatiza una transferencia el día siguiente al cobro de tu nómina hasta completarlo.`}
            solutionExplanation="Un suelo bien dimensionado reduce de raíz el estrés financiero diario y te permite invertir el resto sin ansiedad."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-06" accentColor="emerald" objective="Estructuras liquidez escalonada sólida y libre de deuda cara." />

          {/* CAP 7 */}
          <h2 id="nucleo-compuesto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 7. El núcleo compuesto: fondos indexados diversificados y renta fija de bajo coste
          </h2>
          <p>
            Una vez que tu suelo está protegido, la columna vertebral de tu patrimonio a diez, veinte o treinta años no necesita genialidades ni predicciones macroeconómicas: necesita captura disciplinada del crecimiento productivo global al menor coste posible. Un <strong>núcleo compuesto</strong> típico combina entre un 70 % y un 90 % en uno o dos fondos o ETFs indexados mundiales (que engloban miles de compañías de decenas de países con comisiones anuales TER ≤ 0.22 %) junto a un 10 %–30 % en renta fija de calidad de duración corta o media que actúa como amortiguador psicológico en caídas severas.
          </p>
          <p>
            El enemigo silencioso de este bloque no suele ser la volatilidad temporal, sino las <strong>comisiones compuestas</strong>. Pagar un 2.00 % anual en un fondo bancario tradicional frente a un 0.20 % en un fondo indexado equivalente parece una diferencia pequeña en un año aislado, pero repetida durante veinte o treinta años de aportaciones periódicas traslada decenas de miles de dólares de tu bolsillo hacia la gestora. Las comisiones son uno de los pocos factores 100 % seguros y bajo tu control directo.
          </p>
          <p>
            Automatizar la aportación mensual (por ejemplo, $300 o $400 cada inicio de mes sin mirar titulares) completa el diseño del núcleo. Comprar de forma mecánica cuando los mercados suben y cuando caen elimina la tentación de esperar «el momento perfecto» y deja que el tiempo haga el trabajo pesado mientras tú concentras tu energía en tu carrera y tu vida.
          </p>

          <FinanceCalculatorCard
            mode="compound"
            title="Simulador del Núcleo Compuesto: Poder Adquisitivo Real e Impacto del TER"
            subtitle="Comprueba cómo crece tu núcleo indexado a largo plazo ajustado por inflación y cuánto capital retienes al mantener comisiones bajas."
            accentColor="emerald"
            defaults={{ initial: 10000, monthly: 400, years: 20, nominalRate: 7, inflation: 2.5, ter: 0.2 }}
          />

          <MythVsEvidenceCard
            title="Coleccionar fondos temáticos solapados de comisiones altas"
            mythLabel="Error frecuente"
            myth="«Para diversificar bien mi núcleo voy a repartir el ahorro en quince ETFs temáticos distintos: inteligencia artificial, robótica, nube, energía limpia y diez sectores más.»"
            consequence="Terminas comprando repetidas veces las mismas grandes empresas con comisiones más altas y una cartera difícil de rebalancear en momentos de estrés."
            evidenceLabel="Práctica asimétrica"
            evidence="Construir el núcleo con uno o dos vehículos indexados globales amplios (TER ≤ 0.25 %) complementados con un único fondo sencillo de renta fija gubernamental o agregada."
            explanation="La simplicidad transparente y barata facilita sostener la estrategia durante décadas y reduce drásticamente los errores de ejecución."
            source="SPIVA Scorecards (S&P Dow Jones Indices); filosofía Bogleheads"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Revisa hoy el documento de datos fundamentales (KIID/DFI) de tus fondos, planes de pensiones o carteras actuales y anota el TER anual de cada producto."
            ]}
            solutionText={`Criterio de auditoría de costes:
• Lista en una tabla simple: Nombre del fondo | ISIN | TER anual (%) | Alternativa indexada equivalente.
• Si pagas más de 0.60 %–1.00 % anual en fondos de renta variable general sin ventaja fiscal que lo justifique, evalúa migrar ordenadamente (revisando impacto fiscal en tu país) hacia vehículos indexados de bajo coste.`}
            solutionExplanation="Cada punto porcentual ahorrado en comisiones queda dentro de tu patrimonio generando interés compuesto año tras año."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-07" accentColor="emerald" objective="Consolidar un núcleo pasivo diversificado y barato como motor principal." />

          {/* CAP 8 */}
          <h2 id="apuestas-acotadas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Diseñar apuestas asimétricas acotadas (máximo 5–10 %) sin comprometer el futuro
          </h2>
          <p>
            Solo cuando tu suelo líquido está completo y tu núcleo indexado recibe aportaciones automáticas cada mes aparece el espacio legítimo para el extremo opcional de la haltera. Este bloque tiene una condición innegociable: su tamaño debe ser lo bastante pequeño (entre el 0 % y el 5 % al principio, y rara vez superior al 10 % del capital invertible) como para que perder el 100 % de ese presupuesto no retrase tu jubilación, no afecte tus recibos ni altere tu estado de ánimo.
          </p>
          <p>
            El error más común al oír hablar de «apuestas asimétricas» es pensar exclusivamente en activos financieros volátiles o especulación de pantalla. Sin embargo, las mejores asimetrías positivas cotidianas suelen ocurrir en el mundo real: destinar $80 y varios sábados a lanzar una plantilla profesional o un microservicio digital validado con clientes reales, financiar una certificación técnica demandada o probar un proyecto independiente con costes fijos casi nulos.
          </p>
          <p>
            Para que este bloque conserve su ventaja matemática necesita un <strong>cortafuegos estricto</strong>. El dinero puede salir del bloque opcional hacia el núcleo seguro cuando algo sale extraordinariamente bien, pero jamás debe circular en dirección contraria para «rescatar» una apuesta perdedora. Si un experimento agota su presupuesto acotado, se cierra, se anota el aprendizaje y el bloque solo vuelve a llenarse poco a poco con nuevo ahorro futuro.
          </p>

          <FormulaCard
            title="Presupuesto Máximo del Bloque Opcional Acotado"
            formula="Tope opcional = Capital invertible × Porcentaje límite (0 %–10 %)"
            variables={[
              { symbol: "Capital invertible", label: "Patrimonio financiero neto excluyendo tu fondo de emergencia" },
              { symbol: "Porcentaje límite", label: "Techo preescrito (0 % si falta el suelo; 5 % prudente; 10 % máximo)" },
            ]}
            example={{
              title: "Cálculo del techo experimental sobre $30,000 invertibles (suelo ya completo)",
              inputs: [
                "Suelo líquido de 6 meses: completo y separado",
                "Capital invertible: $30,000",
                "Techo opcional elegido: 5 %",
              ],
              calculation:
                "Núcleo compuesto diversificado (95 %) = $30,000 × 0.95 = $28,500\nTope máximo experimental (5 %) = $30,000 × 0.05 = $1,500",
              result: "Presupuesto máximo acotado: $1,500 (cero riesgo para tu base)",
            }}
            takeaway="Si el suelo líquido aún no está completo, el presupuesto experimental correcto es exactamente $0; primero se asegura la supervivencia."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Romper el cortafuegos para rescatar una apuesta perdedora"
            mythLabel="Error frecuente"
            myth="«He perdido los $1,500 de mi cubo experimental; voy a sacar otros $5,000 del núcleo indexado para promediar a la baja y recuperar lo perdido.»"
            consequence="Destruyes exactamente la barrera de contención que hacía segura la arquitectura Barbell y conviertes un rasguño controlado en una hemorragia patrimonial."
            evidenceLabel="Práctica asimétrica"
            evidence="Aceptar el límite firmado en frío: si el bloque opcional cae a cero, se detiene la experimentación y no se toca un solo céntimo del núcleo ni del colchón."
            explanation="El valor del cortafuegos existe precisamente para los días difíciles; si se levanta ante la primera pérdida, la regla nunca existió."
            source="Gestión disciplinada de presupuestos de riesgo (Risk Budgeting)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Define por escrito si hoy te conviene un bloque opcional del 0 %, 5 % o 10 % máximo y redacta tu regla de cortafuegos en una sola frase clara."
            ]}
            solutionText={`Ejemplo de cláusula escrita:
«Mientras mi fondo de emergencia sea inferior a 6 meses, mi bloque opcional es 0 %. Una vez completo, nunca destinaré más del 5 % de mi capital invertible a experimentos o posiciones no indexadas, y jamás transferiré dinero del núcleo compuesto para cubrir pérdidas del bloque opcional.»`}
            solutionExplanation="Los techos numéricos decididos en calma evitan improvisar excepciones emocionales cuando llega una moda o una racha negativa."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-08" accentColor="emerald" objective="Aíslas el riesgo opcional tras cortafuegos estrictos sin tocar núcleo ni colchón." />

          {/* CAP 9 */}
          <h2 id="opcionalidad-profesional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Opcionalidad profesional: construir asimetría positiva con tiempo y habilidades
          </h2>
          <p>
            Cuando el patrimonio financiero todavía está creciendo, la jugada más asimétrica que existe rara vez se encuentra en un gráfico bursátil: está en tu <strong>capacidad de generar ingresos</strong> y en la estructura de tu carrera profesional. Aprender una habilidad complementaria con demanda real, publicar trabajo útil con constancia o lanzar un microproyecto los fines de semana arriesga apenas unas horas semanales y costes simbólicos, pero puede elevar tus ingresos durante los próximos quince años.
          </p>
          <p>
            Una forma especialmente práctica de crear esta ventaja es el <strong>apilamiento de habilidades</strong> (<em>skill stacking</em>). Competir para ser el mejor del mundo en una sola disciplina exige años de sacrificio incierto; en cambio, combinar dos o tres habilidades sólidas en el 20 % superior —por ejemplo, análisis financiero más automatización, programación más comunicación clara, o diseño técnico más inglés profesional— te vuelve escaso y difícil de sustituir sin depender de golpes de suerte.
          </p>
          <p>
            Compara las matemáticas con frialdad. Pasar quince horas semanales vigilando pantallas de corto plazo con una cuenta de $1,000, incluso logrando un extraordinario +30 % anual antes de impuestos, genera apenas $300 al año —menos de $0.40 por hora invertida—. Esas mismas 750 horas anuales aplicadas a conseguir un ascenso, cambiar a una empresa mejor remunerada o desarrollar una cartera propia de clientes pueden aumentar tu capacidad de ahorro en miles de dólares todos los años.
          </p>

          <ScenarioCompareCard
            title="Dónde invertir 15 horas semanales con capital inicial pequeño"
            subtitle="Misma inversión de tiempo (750 horas al año) asignada a dos palancas muy distintas."
            accentColor="emerald"
            scenarios={[
              {
                label: "Trading de corto plazo sobre $1,000",
                badge: "Asimetría pobre",
                tone: "rose",
                metrics: [
                  { label: "Capital expuesto", value: "$1,000" },
                  { label: "Escenario optimista (+30 %)", value: "+$300 / año bruto" },
                  { label: "Retorno por hora", value: "~$0.40 / hora" },
                ],
                summary: "Alto estrés, comisiones, impuestos a corto plazo y riesgo real de perder capital sin construir habilidades transferibles.",
              },
              {
                label: "Apilamiento profesional + activos propios",
                badge: "Alta asimetría positiva",
                tone: "emerald",
                metrics: [
                  { label: "Coste económico directo", value: "$50 – $200" },
                  { label: "Mejora salarial o clientes", value: "+$3,000 a +$10,000 / año" },
                  { label: "Efecto acumulado a 10 años", value: "Recurrente y componible" },
                ],
                summary: "Aunque un proyecto no despegue a la primera, te quedas con el conocimiento, el portafolio y los contactos profesionales.",
              },
            ]}
            takeaway="Al inicio de tu camino patrimonial, subir tu tasa de ahorro mensual mediante mejores ingresos multiplica tu riqueza mucho más rápido que intentar exprimir rentabilidades extremas sobre un capital pequeño."
          />

          <MythVsEvidenceCard
            title="Buscar atajos especulativos en vez de elevar tu tasa de ahorro"
            mythLabel="Error frecuente"
            myth="«Como solo puedo ahorrar $200 al mes, necesito multiplicar mi dinero rápido con activos muy volátiles para poder construir patrimonio algún día.»"
            consequence="Asumir riesgo desmedido con capital pequeño suele acabar en pérdidas recurrentes, frustración y años perdidos sin consolidar ni carrera ni cartera."
            evidenceLabel="Práctica asimétrica"
            evidence="Invertir tu energía disponible en habilidades demandadas, negociación salarial y proyectos ligeros de bajo coste que eleven tu ahorro mensual, canalizando luego ese excedente al núcleo compuesto."
            explanation="Pasar de ahorrar $200 a $600 mensuales triplica el ritmo de crecimiento de tu base sin añadir un ápice de riesgo de ruina."
            source="Economía del capital humano y planificación de carrera a largo plazo"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Elige una habilidad complementaria directamente vinculada a tu sector que puedas practicar 3 horas por semana durante los próximos 90 días y define un entregable concreto verificable."
            ]}
            solutionText={`Plan de 90 días de Skill Stacking:
• Habilidad base actual + Habilidad complementaria (ej. gestión comercial + análisis de datos; diseño + redacción persuasiva; contabilidad + inglés técnico).
• Entregable al día 90: una cartera de 3 casos reales publicados, una automatización que ahorre horas en tu equipo o una propuesta formal de revisión salarial respaldada en métricas.`}
            solutionExplanation="Medir la formación por un resultado tangible evita acumular cursos pasivos y convierte el tiempo libre en opcionalidad real."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-09" accentColor="emerald" objective="Aprovechas tu tiempo y apilamiento de habilidades como palanca asimétrica segura." />

          {/* CAP 10 */}
          <h2 id="correlaciones-crisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Correlaciones ocultas en crisis y estrés de cartera ante caídas simultáneas
          </h2>
          <p>
            En mercados tranquilos y alcistas resulta muy fácil engañarse con una sensación aparente de diversificación. Quien posee cinco empresas tecnológicas distintas, dos fondos temáticos de crecimiento y tres activos digitales puede pensar que reparte su riesgo entre diez cestas independientes. Sin embargo, cuando llega una contracción súbita del crédito o una crisis de liquidez, los inversores venden al mismo tiempo todo lo que perciben como arriesgado y las correlaciones entre esos diez activos saltan repentinamente hacia uno.
          </p>
          <p>
            Lo más incómodo de una crisis real es que suele golpear varios frentes en simultáneo: caen los mercados de renta variable, se encarece la financiación, se congelan los bonus o las ventas de tu negocio y aparecen titulares alarmistas a diario. En ese entorno, lo único que verdaderamente amortigua el golpe es aquello que no depende de la euforia de mercado: tu suelo líquido intacto, bonos públicos de alta calidad y corto plazo, ausencia de deudas asfixiantes y una red profesional saludable.
          </p>
          <p>
            Por eso conviene ejecutar periódicamente una <strong>prueba de estrés patrimonial conjunto</strong> sobre papel antes de que ocurra la tormenta. Simular qué valor tendría tu patrimonio si tu núcleo de renta variable cayera un 35 % y tu bloque opcional se desplomara un 80 % la misma semana revela al instante si tu arquitectura te permite resistir sin vender ni una participación en mínimos.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Escenario conjunto</th>
                  <th className="p-4 font-bold">Qué suele caer a la vez</th>
                  <th className="p-4 font-bold">Qué resiste y da margen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Recesión + contracción crédito</td>
                  <td className="p-4 text-slate-700">Acciones globales, cripto, bonus variable, startups</td>
                  <td className="p-4 text-emerald-700 font-semibold">Fondo líquido, deuda nula, bonos cortos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Alta inflación + subida tipos</td>
                  <td className="p-4 text-slate-700">Bonos muy largos, efectivo sin remunerar, hipotecas variables</td>
                  <td className="p-4 text-emerald-700 font-semibold">Letras/monetarios cortos, salario adaptable, hipoteca fija</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Crisis sectorial específica</td>
                  <td className="p-4 text-slate-700">Empleo + RSUs de tu industria</td>
                  <td className="p-4 text-emerald-700 font-semibold">ETFs multisectoriales globales + red contactos amplia</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Prueba de Estrés Patrimonial Combinado"
            formula="Patrimonio en crisis = Suelo líquido + Núcleo × (1 − c₁) + Opcional × (1 − c₂)"
            variables={[
              { symbol: "Suelo líquido", label: "Fondo de emergencia separado en liquidez segura (caída 0 %)" },
              { symbol: "c₁", label: "Caída simulada severa en el núcleo de renta variable (ej. 35 %)" },
              { symbol: "c₂", label: "Caída extrema simulada en el bloque opcional (ej. 80 %)" },
            ]}
            example={{
              title: "Simulación adversa sobre $48,000 totales ($10k suelo + $35k núcleo + $3k opcional)",
              inputs: [
                "Suelo líquido: $10,000 (intacto)",
                "Núcleo RV: $35,000 con caída de −35 %",
                "Bloque opcional: $3,000 con caída de −80 %",
              ],
              calculation:
                "Suelo: $10,000\nNúcleo estresado: $35,000 × 0.65 = $22,750\nOpcional estresado: $3,000 × 0.20 = $600\nTotal en el peor punto: $10,000 + $22,750 + $600 = $33,350",
              result: "Saldo en crisis: $33,350  |  Liquidez intacta para vivir: $10,000",
            }}
            takeaway="Cuando tu liquidez permanece 100 % separada de la caída, la corrección es solo un número temporal en pantalla que nunca te obliga a malvender."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Falsa diversificación dentro del mismo factor de riesgo"
            mythLabel="Error frecuente"
            myth="«Mi cartera está muy diversificada porque tengo repartido el dinero entre diez criptomonedas distintas y ocho empresas tecnológicas de crecimiento.»"
            consequence="Todos esos activos dependen del mismo ciclo de tipos bajos y apetito especulativo; en una contracción monetaria caen entre un 60 % y un 90 % a la vez."
            evidenceLabel="Práctica asimétrica"
            evidence="Combinar activos con motores económicos realmente distintos: liquidez corta regulada, índices globales multisectoriales de todos los continentes y renta fija de calidad."
            explanation="La diversificación auténtica no se mide por el número de tickers en tu bróker, sino por cuán distinto reaccionan tus bloques durante una recesión."
            source="Teoría moderna de carteras y estudios de correlación condicional en crisis"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Aplica la fórmula de estrés patrimonial a tus cifras reales actuales (−35 % en renta variable y −80 % en posiciones especulativas) y verifica si tu fondo líquido sigue cubriendo ≥ 6 meses de gastos."
            ]}
            solutionText={`Lectura de tu prueba de estrés:
• Si tu caída simulada total te provoca vértigo o te impediría dormir tranquilo → aumenta el peso de renta fija de calidad o liquidez antes de que llegue una corrección real.
• Si tu fondo líquido permanece intacto y no necesitas ese capital durante los próximos 7+ años → tu arquitectura resiste el ciclo sin ventas forzadas.`}
            solutionExplanation="Ensayar la caída sobre papel quita sorpresa y pánico el día en que los titulares financieros se tiñan de rojo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Suelo y Correlaciones"
            question="¿Por qué se considera falsa diversificación repartir tus ahorros entre ocho activos del mismo sector o naturaleza volátil?"
            options={[
              "Porque en episodios de tensión financiera su correlación sube bruscamente y tienden a caer juntos al mismo tiempo",
              "Porque la diversificación obliga siempre a tener veinte cuentas bancarias",
              "Porque los ETFs globales cobran más comisiones que comprar ocho acciones individuales",
              "Porque el efectivo líquido cae igual que la renta variable"
            ]}
            correctIndex={0}
            explanation="Correcto: diversificar requiere combinar activos con distinta sensibilidad económica más un suelo líquido intacto."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-10" accentColor="emerald" objective="Verificas correlaciones en crisis para proteger liquidez ante caídas simultáneas." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Control de Daños y Rebalanceo</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: tamaño de posición, liquidez estratégica, evitar trampas y rebalanceo.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="tamano-posicion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 11. Tamaño de posición y límites duros de pérdida máxima asumible
          </h2>
          <p>
            Incluso analistas profesionales con décadas de experiencia se equivocan con frecuencia en tesis concretas sobre empresas, sectores o proyectos emergentes. Lo que decide si un inversor prospera o se descapitaliza no es tener razón siempre, sino el <strong>tamaño de posición</strong> (<em>position sizing</em>) asignado a cada idea individual. Si una apuesta no indexada pesa como máximo un 2 % o 3 % de tu patrimonio invertible, un error catastrófico del 100 % apenas genera un rasguño recuperable en pocos meses de ahorro.
          </p>
          <p>
            Fijar un techo duro por posición aporta además un beneficio psicológico inmediato: te libera de vigilar cotizaciones cada hora. Cuando sabes exactamente cuánto es lo peor que puede pasar en dólares reales —por ejemplo, $1,000 sobre una cartera de $50,000—, desaparece la necesidad de reaccionar con nervios ante cada movimiento diario.
          </p>
          <p>
            El momento de mayor peligro para el tamaño de posición no ocurre tras una pérdida, sino tras dos o tres aciertos consecutivos. La sobreconfianza susurra que «esta vez es seguro» y empuja a concentrar el 30 % o 40 % del capital en la siguiente oportunidad. Mantener el límite inamovible exactamente cuando te sientes más seguro es la marca de una disciplina patrimonial madura.
          </p>

          <FormulaCard
            title="Impacto Patrimonial Máximo por Posición Individual"
            formula="Daño máximo = Peso de posición (%) × Pérdida máxima del activo (%)"
            variables={[
              { symbol: "Peso de posición", label: "Porcentaje del patrimonio invertible dedicado a una única idea no indexada" },
              { symbol: "Pérdida máxima", label: "Hasta el 100 % en activos especulativos o proyectos propios sin deuda" },
            ]}
            example={{
              title: "Límite del 2 % individual sobre una cartera invertible de $50,000",
              inputs: [
                "Patrimonio invertible: $50,000",
                "Techo individual por experimento o acción aislada: 2 % ($1,000)",
                "Escenario extremo: caída total del −100 %",
              ],
              calculation:
                "Importe máximo por posición = $50,000 × 0.02 = $1,000\nImpacto patrimonial total si cae a cero = 2 % × 100 % = −2 % del total",
              result: "Pérdida máxima absoluta: $1,000 (−2 % total, recuperable en 2–3 meses de ahorro)",
            }}
            takeaway="Nunca permitas que una sola tesis individual —por convincente que suene— tenga el tamaño suficiente para herir tu plan de diez años."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="Ampliar el tamaño de apuesta por exceso de confianza"
            mythLabel="Error frecuente"
            myth="«Mis últimas dos ideas individuales subieron un 60 %; ahora que entiendo cómo funciona esto, voy a mover el 45 % de mis ahorros a mi próxima gran convicción.»"
            consequence="La historia financiera muestra que las grandes pérdidas patrimoniales nacen casi siempre de convicciones excesivas concentradas justo tras una buena racha."
            evidenceLabel="Práctica asimétrica"
            evidence="Respetar un techo fijo por posición individual (≤ 2 %–3 % en apuestas especulativas y ≤ 5 % en acciones individuales consolidadas) sin hacer excepciones por entusiasmo."
            explanation="El límite de posición no se diseñó para cuando dudas, sino precisamente para protegerte el día en que te sientes invencible."
            source="Sesgo de sobreconfianza en finanzas conductuales (Barber & Odean)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Revisa todas tus posiciones individuales no indexadas (acciones sueltas, tokens, proyectos privados) y calcula qué porcentaje representa la más grande sobre tu patrimonio invertible."
            ]}
            solutionText={`Regla práctica de ajuste:
• Si alguna posición aislada supera hoy el 5 % de tu cartera invertible sin formar parte de un índice amplio, define una reducción escalonada para devolverla bajo tu límite y redirigir el exceso hacia tu núcleo global diversificado.`}
            solutionExplanation="Podar concentraciones excesivas en días tranquilos evita descubrir tu exposición real el día que la empresa anuncia un problema."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-11" accentColor="emerald" objective="Acotas pérdidas máximas mediante techos estrictos por posición." />

          {/* CAP 12 */}
          <h2 id="liquidez-estrategica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Liquidez estratégica: estar listo para aprovechar rebajas reales cuando falta efectivo
          </h2>
          <p>
            Durante las correcciones severas de mercado, el efectivo cambia de valor psicológico y práctico: mientras los participantes sobreendeudados se ven obligados a liquidar buenos activos con descuento para cubrir pagos, quien mantiene liquidez ordenada conserva capacidad de elección. Sin embargo, para aprovechar esas rebajas sin poner en peligro a tu familia, debes trazar una línea infranqueable entre dos bolsas de dinero distintas.
          </p>
          <p>
            La <strong>Bolsa A</strong> es tu fondo de emergencia familiar (6 a 12 meses de gastos esenciales). Es sagrada e intocable para invertir: existe exclusivamente para desempleo, salud y averías graves. La <strong>Bolsa B</strong> es el bloque de renta fija corta o monetario que vive <em>dentro</em> de tu cartera de inversión según tu distribución objetivo (por ejemplo, el 20 % de renta fija dentro de un núcleo 80/20).
          </p>
          <p>
            Cuando la renta variable cae un 30 %, una cartera de $50,000 estructurada 80/20 ($40,000 en acciones globales y $10,000 en renta fija) pasa automáticamente a $28,000 en renta variable y $10,000 en renta fija ($38,000 totales, es decir, 73.7 % / 26.3 %). Al aplicar tu regla de rebalanceo para devolverla al 80/20, trasladas $2,400 desde la renta fija hacia renta variable rebajada, comprando barato de forma automática mientras tu Bolsa A familiar sigue al 100 % intacta.
          </p>

          <ScenarioCompareCard
            title="Cómo actuar ante una caída bursátil del −30 %"
            subtitle="Diferencia entre rebalancear con reglas internas frente a invadir tu fondo de emergencia familiar."
            accentColor="emerald"
            scenarios={[
              {
                label: "Rebalanceo contracíclico (Bolsa B interna)",
                badge: "Disciplinado",
                tone: "emerald",
                metrics: [
                  { label: "Fondo de emergencia (Bolsa A)", value: "100 % intacto" },
                  { label: "Traspaso de Renta Fija → RV barata", value: "$2,400 mecánicos" },
                  { label: "Riesgo de venta forzada", value: "Mínimo" },
                ],
                summary: "Compras participaciones con descuento siguiendo tu porcentaje preescrito sin comprometer ni un día de seguridad doméstica.",
              },
              {
                label: "Vaciar el fondo de emergencia para «comprar la caída»",
                badge: "Alto riesgo",
                tone: "rose",
                metrics: [
                  { label: "Fondo de emergencia (Bolsa A)", value: "Agotado" },
                  { label: "Si el mercado cae otro −25 %", value: "Sin colchón ni margen" },
                  { label: "Riesgo de venta forzada", value: "Muy alto" },
                ],
                summary: "Si coincide un imprevisto laboral o familiar con la continuación de la caída, te ves obligado a vender inversiones en el peor mínimo.",
              },
            ]}
            takeaway="La liquidez estratégica nace de tu distribución interna de activos y de tu ahorro mensual continuo, jamás de desproteger el suelo familiar."
          />

          <MythVsEvidenceCard
            title="Confundir fondo de emergencia con liquidez para cazar gangas"
            mythLabel="Error frecuente"
            myth="«La bolsa acaba de caer un 20 %, es una oportunidad histórica: voy a invertir la mitad de mi fondo de emergencia y ya lo repondré el año que viene.»"
            consequence="Las caídas bursátiles suelen coincidir con despidos y frenazos económicos; vaciar tu colchón justo entonces te deja expuesto a vender en pérdidas."
            evidenceLabel="Práctica asimétrica"
            evidence="Mantener la Bolsa A completamente separada en otra entidad y ejecutar compras contracíclicas únicamente con la parte de renta fija de tu cartera (Bolsa B) y tus aportes mensuales."
            explanation="Solo puedes aprovechar oportunidades en una recesión si primero garantizas que tu propia economía doméstica no necesita ese dinero."
            source="Principios de rebalanceo por bandas en gestión de carteras (Vanguard Research)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Define por escrito tu banda de rebalanceo (por ejemplo, ±5 puntos porcentuales respecto a tu reparto objetivo de renta variable y renta fija) y confirma en qué cuenta separada vive tu Bolsa A."
            ]}
            solutionText={`Regla mecánica sugerida:
• Reparto objetivo del núcleo: 80 % Renta Variable Global / 20 % Renta Fija Corta.
• Disparador de rebalanceo: si la renta variable baja del 75 % o supera el 85 %, restauro el 80/20 primero redirigiendo aportes nuevos y, si la desviación persiste, traspasando entre ambos bloques sin tocar nunca el fondo de emergencia.`}
            solutionExplanation="Tener la regla escrita antes de una crisis sustituye el miedo y la duda por una operación rutinaria de cinco minutos."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-12" accentColor="emerald" objective="Distingues fondo intocable de reserva de rebalanceo dentro de tu cartera." />

          {/* CAP 13 */}
          <h2 id="asimetrias-negativas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Detectar y evitar asimetrías negativas ocultas (apalancamiento, avales y modas)
          </h2>
          <p>
            Gran parte de la preservación patrimonial consiste en aprender a decir «no» con rapidez a compromisos que ofrecen una recompensa pequeña o socialmente cómoda a cambio de un riesgo potencialmente devastador. Avalar un préstamo de un familiar o socio poniendo en garantía tu vivienda y tus ingresos futuros es el ejemplo clásico: si todo sale bien no ganas nada, pero si el negocio falla pierdes tu estabilidad durante una década.
          </p>
          <p>
            En los mercados financieros, las asimetrías negativas suelen disfrazarse de ingresos constantes o herramientas sofisticadas: cuentas de margen con apalancamiento alto, contratos por diferencia (CFDs), venta de opciones descubiertas con beneficio limitado y pérdida teóricamente ilimitada, o plataformas no reguladas que prometen rentabilidades fijas desorbitadas. También pertenece a esta categoría firmar una hipoteca al 100 % a tipo variable cuando la cuota ya consume el límite absoluto de tu nómina.
          </p>
          <p>
            Una regla práctica te protege de casi todas estas trampas: si no puedes explicar en dos frases sencillas de dónde sale exactamente el rendimiento y quién asume la pérdida en un escenario malo, el riesgo oculto eres tú. Los mercados regulados no regalan rentabilidades altas sin riesgo equivalente detrás.
          </p>

          <ProtocolCard
            title="Filtro Anti-Trampas antes de Firmar o Invertir"
            subtitle="Cinco comprobaciones rápidas para descartar asimetrías negativas ocultas antes de comprometer tu dinero."
            duration="10 minutos"
            intensity="Filtro obligatorio"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Comprueba supervisión oficial y custodia segregada",
                detail: "Verifica que la entidad o bróker esté regulado por el organismo competente (CNMV, SEC, FCA u homólogo) y que tus activos estén segregados del balance de la plataforma.",
                cue: "Si no aparece en el registro oficial del regulador, descártalo de inmediato.",
              },
              {
                label: "Revisa si puedes perder más dinero del que aportas",
                detail: "Descarta cuentas de margen, futuros minoristas, CFDs o avales solidarios donde una caída pueda generar deudas superiores al capital inicial.",
                cue: "Regla asimétrica: la pérdida máxima nunca puede exceder lo asignado.",
              },
              {
                label: "Contrasta la rentabilidad prometida contra el bono público",
                detail: "Cualquier oferta de «rendimiento fijo garantizado» muy por encima de la deuda pública sin volatilidad esconde riesgo extremo de impago o estructura fraudulenta.",
                cue: "A mayor promesa de retorno sin riesgo, mayor probabilidad de estafa o quiebra.",
              },
              {
                label: "Analiza la liquidez real y las comisiones de salida",
                detail: "Lee la letra pequeña sobre ventanas de reembolso, permanencias, comisiones ocultas o penalizaciones por cancelar anticipadamente.",
                cue: "Si cuesta mucho salir, entra solo con dinero prescindible o no entres.",
              },
              {
                label: "Aplica la prueba de las dos frases",
                detail: "Intenta explicar por escrito en dos oraciones cómo genera dinero el producto y qué ocurre si falla. Si no queda cristalino, pasa de largo.",
                cue: "La opacidad siempre favorece a quien cobra la comisión, nunca al ahorrador.",
              },
            ]}
            note="Decir «no» a diez productos complejos cada año protege más patrimonio que cualquier acierto aislado."
          />

          <MythVsEvidenceCard
            title="Promesas de rentabilidad fija extraordinaria sin riesgo"
            mythLabel="Error frecuente"
            myth="«Un conocido lleva ocho meses cobrando un 1 % semanal garantizado con un bot automático privado; me dice que entre cuanto antes.»"
            consequence="Detrás de retornos fijos desorbitados suele haber esquemas Ponzi, apalancamiento extremo o contrapartes insolventes que colapsan de la noche a la mañana."
            evidenceLabel="Práctica asimétrica"
            evidence="Invertir exclusivamente en vehículos transparentes, regulados y auditados donde comprendes el origen económico del retorno (dividendos, crecimiento empresarial o intereses reales)."
            explanation="Un 1 % semanal compuesto equivale a más del 67 % anual; ningún sistema legítimo y sin riesgo ofrece ese rendimiento a inversores minoristas."
            source="Alertas de prevención de fraude financiero (SEC Investor.gov / CNMV)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Revisa tus contratos bancarios, tarjetas, cuentas de inversión y compromisos con terceros para verificar que no existan avales, productos estructurados opacos ni margen activado por defecto."
            ]}
            solutionText={`Checklist de limpieza contractual:
• Desactiva el margen o préstamo sobre valores en tu bróker si no lo necesitas.
• Verifica que tus tarjetas estén configuradas en pago total a fin de mes (0 % financiación aplazada).
• Lee los anexos de riesgo de cualquier producto bancario antes de renovar o aportar nuevo capital.`}
            solutionExplanation="Eliminar riesgos asimétricos silenciosos cierra fugas que pueden costar décadas de esfuerzo."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-13" accentColor="emerald" objective="Identificas y evitas trampas de apalancamiento, avales y opacidad." />

          {/* CAP 14 */}
          <h2 id="rebalanceo-barbell" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Rebalanceo disciplinado: capturar ganancias asimétricas hacia el extremo seguro
          </h2>
          <p>
            Cuando una apuesta acotada o un activo volátil funciona extraordinariamente bien, aparece el segundo gran desafío emocional de la estrategia Barbell: la euforia. Si una posición diseñada para pesar el 5 % de tu cartera se multiplica y pasa a representar el 15 % o el 20 % del total, la inercia humana empuja a no tocarla por miedo a «perderse el resto de la subida». Sin una regla previa de recogida, ese triunfo sobre el papel puede evaporarse por completo en el siguiente cambio de ciclo.
          </p>
          <p>
            El <strong>rebalanceo al seguro</strong> convierte ganancias volátiles temporales en riqueza consolidada permanente. El mecanismo es sencillo y mecánico: defines de antemano un peso objetivo para el bloque opcional (por ejemplo, 5 %) y un techo disparador (por ejemplo, 10 %). Cada vez que el bloque opcional alcanza o supera ese 10 %, vendes el exceso y trasladas ese dinero hacia tu núcleo compuesto diversificado o refuerzas tu suelo líquido.
          </p>
          <p>
            De este modo conservas todavía tu 5 % expuesto por si la tendencia continúa, pero ya has asegurado el grueso de la ganancia en activos que protegerán a tu familia durante décadas. Es la diferencia entre presumir de una captura de pantalla durante seis meses y mejorar de verdad tu libertad financiera.
          </p>

          <FormulaCard
            title="Regla de Rebalanceo al Seguro por Techo Opcional"
            formula="Exceso a consolidar = Valor actual opcional − (Cartera total × Peso objetivo)"
            variables={[
              { symbol: "Valor actual opcional", label: "Importe que vale hoy tu bloque opcional tras una subida fuerte" },
              { symbol: "Cartera total", label: "Suma de núcleo compuesto + bloque opcional" },
              { symbol: "Peso objetivo", label: "Porcentaje diana preescrito (ej. 5 %; se activa al llegar al techo del 10 %)" },
            ]}
            example={{
              title: "Consolidación cuando el bloque opcional salta al 14 % sobre $60,000",
              inputs: [
                "Cartera total actual: $60,000 ($51,600 núcleo + $8,400 opcional)",
                "Peso actual opcional: 14 % (supera el techo disparador del 10 %)",
                "Peso objetivo opcional: 5 %",
              ],
              calculation:
                "Objetivo en dinero del bloque opcional = $60,000 × 0.05 = $3,000\nExceso a trasladar al núcleo seguro = $8,400 − $3,000 = $5,400",
              result: "Consolidar $5,400 hacia el núcleo indexado o liquidez (manteniendo $3,000 opcionales)",
            }}
            takeaway="Considera siempre el impacto fiscal local antes de ejecutar ventas y, cuando sea posible, combina el recorte con aportes nuevos hacia el núcleo."
            accentColor="emerald"
          />

          <MythVsEvidenceCard
            title="No consolidar ganancias tras multiplicar una apuesta arriesgada"
            mythLabel="Error frecuente"
            myth="«Mi pequeña posición de $2,000 ya vale $22,000; si vendo una parte ahora y sigue subiendo me arrepentiré toda la vida.»"
            consequence="El ciclo gira bruscamente, la posición vuelve a $1,800 y pierdes la oportunidad de haber asegurado $15,000 reales en tu núcleo patrimonial."
            evidenceLabel="Práctica asimétrica"
            evidence="Aplicar tu regla preescrita de toma parcial al alcanzar el techo porcentual, trasladando el excedente hacia activos diversificados o liquidez sin intentar adivinar el máximo exacto."
            explanation="Nadie acierta el pico exacto de ningún mercado; recoger ganancias de manera escalonada transforma suerte pasajera en patrimonio estable."
            source="Disciplina de rebalanceo sistemático y gestión de sesgo de arrepentimiento"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Establece hoy por escrito tu peso objetivo del bloque opcional (ej. 5 %) y tu techo disparador de consolidación (ej. 10 %) junto con el destino exacto del dinero retirado."
            ]}
            solutionText={`Regla lista para copiar en tu política personal:
«Si mi bloque opcional alcanza el 10 % del patrimonio invertible total, venderé el exceso necesario para devolverlo al 5 % y transferiré el importe neto de impuestos directamente a mi fondo indexado global (o a reforzar mi Capa 2 si mis gastos fijos han crecido).»`}
            solutionExplanation="Decidir la cifra en frío elimina la codicia en caliente cuando ves subidas rápidas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Daños y Rebalanceo"
            question="¿Qué sucede cuando el pequeño bloque opcional (objetivo 5 %) crece tras un éxito hasta representar el 14 % de tu patrimonio invertible?"
            options={[
              "Aplicas tu regla previa de rebalanceo vendiendo el exceso por encima del 5 % para consolidarlo en el núcleo diversificado o suelo líquido",
              "Trasladas todo el núcleo indexado hacia esa posición para concentrar más",
              "Pides crédito bancario aprovechando la subida",
              "Eliminas tu fondo de emergencia familiar"
            ]}
            correctIndex={0}
            explanation="Correcto: consolidar ganancias desde la parte volátil hacia la parte sólida materializa progreso real."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-14" accentColor="emerald" objective="Consolidar beneficios asimétricos protegiendo el crecimiento alcanzado." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Mapa de Una Página</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: hoja maestra de política patrimonial y revisión tranquila anual.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="mapa-patrimonial-anual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <LineChart className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Tu mapa patrimonial asimétrico en una página y revisión anual en calma
          </h2>
          <p>
            Los sistemas financieros demasiado complejos parecen elegantes en una hoja de cálculo, pero se rompen justo cuando se dispara la volatilidad o falta tiempo en tu vida diaria. Toda tu arquitectura asimétrica debe caber en <strong>una sola página</strong> legible en tres minutos: tu meta de suelo líquido en meses, tu compromiso de cero deuda tóxica y seguros vigentes, el reparto exacto de tu núcleo compuesto y los techos estrictos de tu bloque opcional.
          </p>
          <p>
            Esta declaración escrita cumple una función similar a la lista de verificación de un piloto antes del despegue: te protege de ti mismo cuando los titulares anuncian el fin del mundo o cuando tu entorno presume de la moda financiera del mes. No se modifica por ruido trimestral, sino únicamente en una cita tranquila anual de sesenta minutos —por ejemplo cada mes de enero— o ante cambios vitales reales como el nacimiento de un hijo, una compra de vivienda, un cambio profesional importante o la cercanía de la jubilación.
          </p>
          <p>
            Al cierre de esos sesenta minutos anuales solo verificas cuatro preguntas: ¿sigue intacto mi suelo de liquidez frente a mis gastos actuales?, ¿mis comisiones continúan bajas y sin deudas tóxicas?, ¿necesita rebalanceo mi núcleo o mi bloque opcional?, y ¿qué habilidad o proyecto asimétrico merece mi tiempo los próximos doce meses? Si las cuatro respuestas son sólidas, cierras la carpeta y vuelves a vivir tu vida.
          </p>

          <EditorialTemplateCard
            title="Declaración de Política Patrimonial Asimétrica (1 Página)"
            category="Hoja maestra anual"
            accentColor="emerald"
            template={`DECLARACIÓN DE POLÍTICA PATRIMONIAL ASIMÉTRICA
Titular: [Tu nombre]  |  Última actualización: [Enero 2026]

1. SUELO BLINDADO (INTOCABLE PARA INVERTIR)
• Fondo de emergencia líquido: [6 meses] de gastos esenciales ($[9,600])
  - Capa 1 inmediata: $[3,200]  |  Capa 2 remunerada 24–48 h: $[6,400]
• Deudas de consumo > 8 % TAE y avales a terceros: $0 (prohibición permanente)
• Seguros catastróficos vigentes: Salud, Hogar/Auto y Responsabilidad Civil.

2. NÚCLEO COMPUESTO GLOBAL (MOTOR PRINCIPAL)
• Peso objetivo sobre capital invertible: [95 %]
• Distribución interna: [80 %] Renta Variable Global (TER ≤ 0.25 %) / [20 %] Renta Fija Corta-Media
• Aportación automática mensual: $[400] el día [2] de cada mes.
• Banda de rebalanceo: ±5 % sobre peso objetivo.

3. EXTREMO OPCIONAL ACOTADO
• Peso objetivo: [5 %]  |  Techo máximo disparador de recorte: [10 %]
• Tope por posición individual aislada: ≤ [2 %–3 %]
• Cortafuegos: jamás se transfieren fondos desde el Suelo ni el Núcleo para cubrir pérdidas.

4. REVISIÓN PROGRAMADA
• Cita anual: [Primer fin de semana de enero — 60 minutos en calma].
• Único motivo para cambiar estas reglas fuera de fecha: cambio vital real (familia, vivienda, ingresos o salud).`}
            usageTip="Imprime una copia o guárdala en tu gestor de notas y reléela siempre antes de tomar cualquier decisión patrimonial importante."
          />

          <MythVsEvidenceCard
            title="Saltar de estrategia cada trimestre siguiendo titulares"
            mythLabel="Error frecuente"
            myth="«El trimestre pasado me pasé a bonos por miedo a una recesión, ahora leí un libro sobre dividendos y el mes que viene probaré rotación sectorial.»"
            consequence="Cambiar de rumbo constantemente multiplica comisiones, genera peajes fiscales innecesarios y provoca comprar caro tras subidas y vender barato tras caídas."
            evidenceLabel="Práctica asimétrica"
            evidence="Sostener una política patrimonial sencilla y escrita durante 5–10+ años, revisándola una vez al año y ajustándola únicamente ante cambios reales en tu situación personal."
            explanation="Una estrategia sensata ejecutada con constancia durante quince años supera de forma abrumadora a saltar cada semestre entre teorías de moda."
            source="Estudios de brecha de comportamiento inversor (Morningstar Mind the Gap)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Rellena hoy tu Declaración de Política Patrimonial de una página usando la plantilla superior y agenda en tu calendario un recordatorio recurrente anual de 60 minutos."
            ]}
            solutionText={`Cierre de implementación:
1. Completa tus números reales en los cuatro bloques de la plantilla.
2. Verifica que tu pareja o persona de confianza sepa dónde está guardada la hoja en caso de emergencia.
3. Bloquea una hora cada enero para recalcular gastos esenciales, revisar pólizas y ejecutar el rebalanceo si procede.`}
            solutionExplanation="Convertir principios abstractos en una página concreta y una cita en el calendario cierra la brecha entre leer y ejecutar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Síntesis"
            question="¿Cuándo debe modificarse tu mapa patrimonial asimétrico de una página?"
            options={[
              "Únicamente en revisiones programadas (ej. anuales) o ante cambios importantes de situación vital/familiar, no por ruido diario de noticias",
              "Cada lunes según las noticias financieras del fin de semana",
              "Cada vez que un conocido presume ganancias en redes",
              "Solo después de pedir deuda para invertir"
            ]}
            correctIndex={0}
            explanation="Correcto: cambiar reglas solo por cambios vitales reales o en revisión anual preserva la disciplina a largo plazo."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-15" accentColor="emerald" objective="Consolidar tu estrategia en una hoja clara revisable una vez al año." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Modelos Prácticos de Planificación Asimétrica
          </h2>
          <p className="text-slate-600 mb-8">
            Seis fichas y plantillas copiables listas para trasladar a tu cuaderno, hoja de cálculo o gestor de notas y aplicar cada bloque de esta guía a tus números reales.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Tabla de referencia de recuperación matemática tras caída</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <EditorialTemplateCard
              title="Referencia rápida de asimetría de pérdidas"
              category="Modelo 1 · Control de ruina"
              accentColor="emerald"
              template={`TABLA DE RECUPERACIÓN TRAS CAÍDA PORCENTUAL
Fórmula: Subida necesaria = [1 / (1 − Caída)] − 1

• Caída de −10 % → exige +11.1 % para empatar (ruido normal de mercado)
• Caída de −20 % → exige +25.0 % para empatar (corrección habitual)
• Caída de −30 % → exige +42.9 % para empatar (mercado bajista moderado)
• Caída de −40 % → exige +66.7 % para empatar (crisis seria)
• Caída de −50 % → exige +100.0 % para empatar (duplicar capital restante)
• Caída de −75 % → exige +300.0 % para empatar (cuadriplicar capital)
• Caída de −90 % → exige +900.0 % para empatar (casi irrecuperable)

Regla de uso: antes de aumentar exposición a un activo volátil, anota su caída histórica máxima y verifica que puedes soportarla sin vender.`}
              usageTip="Pega esta tabla en la primera pestaña de tu hoja de patrimonio para recordar siempre por qué proteger el suelo importa más que perseguir picos."
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Ficha de Suelo Blindado en 2 capas líquidas</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <EditorialTemplateCard
              title="Ficha de construcción de suelo líquido"
              category="Modelo 2 · Liquidez escalonada"
              accentColor="emerald"
              template={`FICHA DE SUELO BLINDADO EN 2 CAPAS
• Gasto mensual esencial del hogar: $[1,600]
• Meses de cobertura objetivo: [6 meses] → Total objetivo: $[9,600]

Capa 1 (Acceso inmediato — 2 meses):
  - Cuenta corriente / vista regulada: $[3,200]
  - Plazo de disponibilidad: instantáneo

Capa 2 (Remunerada segura — 4 meses):
  - Cuenta remunerada / fondo monetario corto: $[6,400]
  - Plazo de disponibilidad: 24–48 horas sin penalización

Verificaciones de cierre:
  [ ] Deudas de consumo > 8 % TAE liquidadas ($0)
  [ ] Seguros catastróficos (salud + responsabilidad civil) vigentes
  [ ] Cuenta separada de los gastos cotidianos`}
              usageTip="Sustituye las cifras entre corchetes por tu presupuesto real y revisa los importes si cambian tu alquiler, hipoteca o situación familiar."
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Hoja de asignación Barbell para cartera invertible</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <EditorialTemplateCard
              title="Calculadora manual de reparto Barbell"
              category="Modelo 3 · Asignación patrimonial"
              accentColor="emerald"
              template={`ASIGNACIÓN BARBELL (TRAS COMPLETAR EL SUELO LÍQUIDO)
Capital invertible disponible: $[45,000]

1. Bloque Núcleo Compuesto Global ([95 %]):
   • Importe asignado: $[42,750]
   • Sub-reparto sugerido:
     - 80 % Renta Variable Global (TER ≤ 0.25 %): $[34,200]
     - 20 % Renta Fija Corta/Media de calidad: $[8,550]

2. Bloque Extremo Opcional Acotado ([5 %] máx.):
   • Importe asignado: $[2,250]
   • Techo por idea/posición individual (≤ 2 % del total): $[900]

Comprobación de seguridad:
• Si el bloque opcional cae a $0, el impacto total sobre la cartera es −5 % ($2,250), sin tocar el suelo familiar.`}
              usageTip="Ajusta el peso del extremo opcional entre 0 % y 10 % según tu perfil; si prefieres simplicidad total, un 100 % en el núcleo compuesto es perfectamente válido."
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Ficha de Stress-Test conjunto (caída RV + caída opcional)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <EditorialTemplateCard
              title="Plantilla de simulación de crisis combinada"
              category="Modelo 4 · Prueba de estrés"
              accentColor="emerald"
              template={`PRUEBA DE ESTRÉS PATRIMONIAL CONJUNTO
Estado actual antes de crisis:
• Suelo líquido (intacto): $[9,600]
• Núcleo compuesto: $[42,750]
• Extremo opcional: $[2,250]
• Patrimonio financiero total: $[54,600]

Escenario adverso simulado (caída −35 % núcleo y −85 % opcional):
• Suelo líquido tras crisis: $[9,600] (100 % intacto)
• Núcleo tras −35 %: $[42,750] × 0.65 = $[27,788]
• Opcional tras −85 %: $[2,250] × 0.15 = $[338]
• Total en el fondo de la crisis: $[37,726]

Pregunta de validación psicológica:
¿Puedo ver mi patrimonio bajar temporalmente a $[37,726] manteniendo mis $[9,600] líquidos intactos sin vender por pánico? [Sí / Ajustar peso de renta fija]`}
              usageTip="Repite este ejercicio una vez al año a medida que crece tu capital: una caída del 30 % en porcentaje duele distinto en dinero real cuando tu cartera pasa de $10,000 a $100,000."
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Protocolo de rebalanceo al superar el techo opcional (10 %)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <EditorialTemplateCard
              title="Ficha de cálculo de rebalanceo al seguro"
              category="Modelo 5 · Recogida disciplinada"
              accentColor="emerald"
              template={`REGLA DE CONSOLIDACIÓN DE GANANCIAS ASIMÉTRICAS
Parámetros preescritos:
• Meta del bloque opcional: [5 %]
• Techo disparador de recorte: [10 %]

Ejemplo de chequeo semestral:
• Valor actual del núcleo: $[42,000]
• Valor actual del bloque opcional: $[6,200]
• Cartera total: $[48,200]
• Peso real del bloque opcional: $6,200 / $48,200 = 12.9 % (≥ 10 % → activar recorte)

Cálculo de consolidación:
• Objetivo opcional (5 % de $48,200): $[2,410]
• Exceso a trasladar hacia el núcleo seguro: $6,200 − $2,410 = $[3,790]
• Destino: [Fondo indexado global / Renta fija corta], reservando impuestos de plusvalía si aplica.`}
              usageTip="Aplica esta ficha con sangre fría cada vez que una posición especulativa se dispare; así aseguras el progreso real sin depender de adivinar techos."
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Checklist de revisión patrimonial anual (60 minutos)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <EditorialTemplateCard
              title="Guion completo de cita patrimonial anual"
              category="Modelo 6 · Revisión anual"
              accentColor="emerald"
              template={`REVISIÓN PATRIMONIAL ANUAL — CITA DE 60 MINUTOS (ENERO)
Minutos 0–15 · Suelo y defensas:
[ ] Recalcular gasto esencial mensual y ajustar Capa 1 + Capa 2 a ≥ 6 meses.
[ ] Confirmar $0 en deudas de consumo caras y $0 en avales a terceros.
[ ] Revisar pólizas de salud, hogar, auto y responsabilidad civil.

Minutos 15–35 · Núcleo compuesto y costes:
[ ] Verificar que el TER medio del núcleo se mantiene ≤ 0.25 %.
[ ] Comprobar desviaciones entre Renta Variable y Renta Fija (rebalancear si supera ±5 %).
[ ] Actualizar importe de aportación automática mensual si subieron los ingresos.

Minutos 35–50 · Extremo opcional y concentración:
[ ] Verificar que ninguna posición aislada supera el 2 %–3 % ni el bloque opcional supera el 10 %.
[ ] Consolidar excesos hacia el núcleo seguro según regla escrita.
[ ] Auditar dependencia de acciones del empleador (≤ 5 %–10 %).

Minutos 50–60 · Opcionalidad profesional:
[ ] Elegir una habilidad complementaria o proyecto ligero para los próximos 12 meses.
[ ] Cerrar carpeta y fijar fecha de la próxima revisión en enero del año siguiente.`}
              usageTip="Acompaña esta revisión con un café tranquilo un fin de semana de enero; sesenta minutos ordenados valen más que mirar gráficos todo el año."
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Planificación Asimétrica (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="emerald" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600 shrink-0" /> Preguntas Frecuentes sobre Planificación Asimétrica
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Recursos educativos y calculadoras</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.bogleheads.org/wiki/Asset_allocation" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Bogleheads Wiki — Principios de asignación diversificada y riesgo <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.investor.gov/introduction-investing/getting-started/asset-allocation" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Investor.gov (SEC) — Fundamentos de diversificación y riesgo <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Calcula primero tu suelo blindado y proyecciones:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/herramientas/calculadora-fondo-emergencia" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Fondo Emergencia
                </Link>
                <Link href="/herramientas/calculadora-interes-compuesto" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Interés Compuesto
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="planificacion-financiera-asimetrica" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Construye Tu Núcleo Compuesto y Domina Tus Sesgos
              </h2>
              <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Un plan asimétrico funciona cuando ejecutas el núcleo diversificado con comisiones bajas y mantienes serenidad psicológica ante los ciclos del mercado.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/inversion-etfs-bolsa" className="no-underline bg-white text-emerald-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2">
                  Inversión en ETFs y Fondos <ArrowRight className="w-4 h-4" />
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
