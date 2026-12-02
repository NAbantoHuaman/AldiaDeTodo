import Link from 'next/link';
import Image from 'next/image';
import {
  LineChart, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Scale, Shield, AlertTriangle, TrendingUp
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
    dateModified: '2026-12-02',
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
            <strong>Introducción:</strong> La mayoría de personas evalúan opciones preguntando "¿qué tan probable es ganar?"; la planificación asimétrica pregunta primero "¿qué pasa en el peor escenario si me equivoco?". Una decisión sana tiene daño máximo pequeño y conocido frente a beneficio potencial amplio.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Tipo de decisión</th>
                  <th className="p-4 font-bold">Pérdida máxima</th>
                  <th className="p-4 font-bold">Potencial favorable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Asimetría Positiva</td>
                  <td className="p-4 text-emerald-700 font-semibold">Pequeña y conocida de antemano</td>
                  <td className="p-4 text-slate-700">Múltiples veces superior al riesgo inicial</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Asimetría Negativa</td>
                  <td className="p-4 text-rose-700 font-semibold">Grave o catastrófica (deuda, ruina)</td>
                  <td className="p-4 text-slate-700">Limitado y pequeño en comparación</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Comparacion de valor esperado y dano maximo:
const opcionNegativa = { probabilidadExito: 0.90, ganancia: 500, perdidaSiFalla: -25000 };
const opcionPositiva = { probabilidadExito: 0.25, ganancia: 8000, perdidaSiFalla: -300 };

const ev = (o) => Math.round(o.probabilidadExito * o.ganancia + (1 - o.probabilidadExito) * o.perdidaSiFalla);
console.log("EV Asimetria Negativa:", ev(opcionNegativa), "| EV Asimetria Positiva:", ev(opcionPositiva));`}
            language="javascript"
            title="valor_esperado_asimetrico.js"
            output="EV Asimetria Negativa: -2050 | EV Asimetria Positiva: 1775"
          />
          <CodeBlock
            code={`// Regla de oro asimetrica:
// Evita apuestas que ganan 9 veces de cada 10 pero te arruinan la decima vez.`}
            language="javascript"
            title="principio_supervivencia.js"
          />
          <MistakeCard
            title="Juzgar una estrategia por su porcentaje de aciertos en meses normales ignorando el daño de una sola crisis"
            language="javascript"
            wrongCode={`// "Llevo 14 meses ganando un 2% mensual apalancado, esto es super estable"`}
            errorText="Un único evento extremo puede borrar en 48 horas varios años de pequeñas ganancias acumuladas."
            fixedCode={`// Preguntar siempre antes de entrar: ¿Cual es mi perdida maxima exacta si ocurre lo peor?`}
            explanation="La frecuencia de aciertos engaña cuando las pérdidas potenciales no están acotadas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Clasifica dos decisiones recientes de dinero o carrera según su lado negativo máximo frente a su beneficio potencial."
            ]}
            solutionCode={`// Ejemplo: Curso técnico o proyecto ligero (coste máx $100 + 20h) vs préstamo para negocio sin validar ($20k deuda).`}
            language="javascript"
            solutionExplanation="Ver las dos caras de la asimetría cambia al instante qué proyectos vale la pena probar."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-01" accentColor="emerald" objective="Evalúas opciones financieras por pérdida máxima acotada y valor esperado." />

          {/* CAP 2 */}
          <h2 id="riesgo-de-ruina" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Riesgo de ruina y por qué evitar el cero importa más que el rendimiento promedio
          </h2>
          <p>
            <strong>Introducción:</strong> El rendimiento promedio engaña en series multiplicativas: si multiplicas tu capital por +50 % cuatro años y por -100 % un solo año, terminas exactamente en cero para siempre. En finanzas personales, eliminar primero todo riesgo de ruina es condición previa para que el tiempo trabaje a tu favor.
          </p>
          <CodeBlock
            code={`// Demostracion matematica de por que una caida fuerte exige una subida muchisimo mayor para empatar:
[0.10, 0.30, 0.50, 0.80].forEach((caida) => {
  const recuperacionNecesaria = ((1 / (1 - caida) - 1) * 100).toFixed(1);
  console.log("Caida -" + caida * 100 + "% exige +" + recuperacionNecesaria + "% para volver a empatar");
});`}
            language="javascript"
            title="asimetria_recuperacion_perdida.js"
            output="Caida -10% exige +11.1% | Caida -30% exige +42.9% | Caida -50% exige +100.0% | Caida -80% exige +400.0%"
          />
          <CodeBlock
            code={`// Causas reales de ruina financiera cotidiana:
// 1. Deuda personal cara + perdida simultanea de empleo sin colchon.
// 2. Falta de seguro medico o de responsabilidad civil ante accidente grave.
// 3. Concentrar el 100% de ahorros en un unico activo especulativo o negocio sin validar.`}
            language="javascript"
            title="fuentes_riesgo_ruina.js"
          />
          <MistakeCard
            title="Arriesgar una parte esencial de tu patrimonio buscando recuperar rápido una pérdida anterior"
            language="javascript"
            wrongCode={`// Perder 25% y doblar el apalancamiento "para empatar esta semana"`}
            errorText="Doblar el tamaño de apuesta tras una pérdida dispara exponencialmente la probabilidad de ruina total."
            fixedCode={`// Reducir exposicion tras errores, proteger la base y dejar al tiempo hacer su trabajo en activos sanos`}
            explanation="Para terminar primero en maratones financieros, primero hay que terminar la carrera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Audita si existe hoy algún escenario creíble (avería médica, despido, caída bursátil del 40 %) capaz de dejarte sin liquidez en menos de 60 días."
            ]}
            solutionCode={`// Identifica cuál de las tres barreras falta: Fondo de emergencia | Seguros esenciales | Reducir deuda fija.`}
            language="javascript"
            solutionExplanation="Cerrar cualquier camino hacia el cero es la inversión con mejor retorno de tranquilidad."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-02" accentColor="emerald" objective="Priorizas eliminar caminos hacia la ruina antes que optimizar rentabilidades." />

          {/* CAP 3 */}
          <h2 id="arquitectura-barbell" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Arquitectura Barbell aplicada a finanzas personales: extremo seguro + opcionalidad
          </h2>
          <p>
            <strong>Introducción:</strong> Inspirada en el concepto popularizado por Nassim Taleb, la estrategia <strong>Barbell</strong> divide tus recursos en dos polos claros: un bloque amplio conservador, diversificado y líquido que asegura tu tranquilidad, y un extremo pequeño acotado destinado a proyectos u opcionalidad de alto potencial sin riesgo sistémico.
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

          <CodeBlock
            code={`// Reparto ejemplo Barbell sobre $40,000 totales invertibles (tras fondo de emergencia aparte):
const capitalInvertible = 40000;
const nucleoDiversificadoETFs = capitalInvertible * 0.90; // $36,000 en indices amplios + renta fija
const opcionalidadAcotada = capitalInvertible * 0.10;      // $4,000 max en experimentos/proyectos
console.log({ nucleoDiversificadoETFs, opcionalidadAcotada });`}
            language="javascript"
            title="ejemplo_barbell_personal.js"
            output="{ nucleoDiversificadoETFs: 36000, opcionalidadAcotada: 4000 }"
          />
          <MistakeCard
            title="Invertir el 50 % o más en activos altamente especulativos creyendo que estás haciendo una estrategia Barbell"
            language="javascript"
            wrongCode={`// "Mitad en efectivo y mitad en opciones o tokens volatiles sin limite" -> riesgo enorme de perdida`}
            errorText="Eso no es una haltera segura: perder la mitad de tu patrimonio cambia gravemente tu estabilidad."
            fixedCode={`// Mantener el extremo especulativo estrictamente en <= 5-10% (y solo si el suelo ya esta completo)`}
            explanation="El bloque seguro y el núcleo diversificado siempre deben dominar ampliamente el total."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Clasifica todo tu ahorro e inversiones actuales en las tres cajas del cuadro: Suelo Líquido, Núcleo Diversificado y Extremo Opcional."
            ]}
            solutionCode={`// Comprueba si tu bloque opcional supera hoy el 10 % antes de haber consolidado suelo y núcleo.`}
            language="javascript"
            solutionExplanation="Dibujar tus porcentajes actuales revela desequilibrios ocultos en dos minutos."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-03" accentColor="emerald" objective="Estructuras tus activos entre suelo blindado, núcleo compuesto y extremo acotado." />

          {/* CAP 4 */}
          <h2 id="matriz-riesgos-personales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Matriz de vulnerabilidades personales: salud, ingresos, deuda e inflación
          </h2>
          <p>
            <strong>Introducción:</strong> Pensar el riesgo solo como "si sube o baja la bolsa" deja descubiertos tus riesgos mayores: incapacidad laboral temporal sin cobertura, concentración en un solo empleador o deuda fija cara cuando suben imprevistos. Cubrir esos flancos blinda toda tu vida financiera.
          </p>
          <CodeBlock
            code={`// Auditoria rapida de 4 riesgos vitales (puntuar proteccion):
const proteccion = {
  saludYResponsabilidadCivil: "Cobertura medica publica/privada + seguro hogar/auto vigentes",
  continuidadIngresos: "6 meses liquidez + habilidades transferibles fuera de 1 empresa",
  cargaDeudaFija: "Cero tarjetas revolving / cuota vivienda <= 30-35% ingreso neto",
  proteccionInflacion: "Excedente largo plazo no queda parado al 0% decadas"
};
console.log("Pilares revisados:", Object.keys(proteccion).length);`}
            language="javascript"
            title="matriz_vulnerabilidades.js"
            output="Pilares revisados: 4"
          />
          <CodeBlock
            code={`// Regla sobre seguros:
// Asegura SIEMPRE los eventos catastroficos que no puedes pagar de tu bolsillo (salud grave, incendio, responsabilidad civil);
// no gastes primas caras en seguros para cosas menores que tu fondo de emergencia cubre (ej. rotura pantalla movil).`}
            language="javascript"
            title="criterio_seguros.js"
          />
          <MistakeCard
            title="Optimizar el rendimiento del 0.5 % extra en cuenta bancaria mientras conduces o trabajas sin seguro de responsabilidad o salud"
            language="bash"
            wrongCode={`# Pasar horas cazando depositos promocionales mientras ignoras coberturas ante accidentes graves`}
            errorText="Un siniestro serio sin cobertura borra diez años de ahorro en una sola semana."
            fixedCode={`# Cubrir primero riesgos catastroficos mediante fondo líquido + seguros esenciales proporcionales`}
            explanation="Proteger la base elimina los mayores riesgos reales de ruina familiar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Revisa tus pólizas y coberturas actuales (salud, hogar, auto, actividad profesional si eres freelance) detectando si falta algún riesgo catastrófico o sobran microseguros inútiles."
            ]}
            solutionCode={`// Cancela garantías redundantes pequeñas y refuerza límites ante daños a terceros o salud mayor.`}
            language="javascript"
            solutionExplanation="Los seguros existen para la cola catastrófica, no para averías menores."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-04" accentColor="emerald" objective="Mapeas y cubres riesgos vitales de salud, ingresos y deuda antes de especular." />

          {/* CAP 5 */}
          <h2 id="falsa-seguridad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 5. El coste oculto de la falsa seguridad y la concentración en un único activo
          </h2>
          <p>
            <strong>Introducción:</strong> Creer que tener el 100 % en efectivo bajo el colchón o en un solo banco/inmueble/empresa "no tiene riesgo" es una ilusión óptica. La inflación constante garantiza pérdida silenciosa de poder adquisitivo, y la concentración extrema depende de un solo fallo local.
          </p>
          <CodeBlock
            code={`// Perdida silenciosa de poder de compra en efectivo sin remunerar (inflacion 3% anual):
const nominal = 20000;
[5, 10, 20].forEach((anos) => {
  const realHoy = Math.round(nominal / Math.pow(1.03, anos));
  console.log("En " + anos + " años, $20,000 compran equivalente a:", realHoy);
});`}
            language="javascript"
            title="erosion_inflacion_efectivo.js"
            output="En 5 años, $20,000 compran equivalente a: 17252 | En 10 años: 14882 | En 20 años: 11074"
          />
          <CodeBlock
            code={`// Ejemplo tipico de falsa seguridad concentrada:
// Trabajar en Empresa X + tener el 80% de tus ahorros en acciones de Empresa X -> doble riesgo correlacionado.`}
            language="javascript"
            title="concentracion_oculta.js"
          />
          <MistakeCard
            title="Confundir estabilidad nominal ('el número en pantalla no cambia') con preservación real de valor"
            language="javascript"
            wrongCode={`// Guardar ahorros previstos para 20 anos dentro de cuenta corriente al 0%`}
            errorText="Tras veinte años con 3 % de inflación media pierdes casi la mitad del poder adquisitivo real."
            fixedCode={`// Guardar en cuenta liquida/remunerada lo de 1-3 años y diversificar el resto en activos productivos globales`}
            explanation="Asignar el vehículo correcto a cada plazo protege simultáneamente liquidez y poder de compra."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Calcula qué porcentaje de tu patrimonio total depende hoy de un único país, moneda o empleador y evalúa si conviene diversificar gradualmente."
            ]}
            solutionCode={`// Un ETF global diversificado expone automáticamente a miles de compañías y varias divisas fuertes.`}
            language="javascript"
            solutionExplanation="La diversificación internacional reduce el riesgo idiosincrásico de una sola economía."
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
            <strong>Introducción:</strong> Tu suelo financiero se construye por capas de accesibilidad: efectivo inmediato para imprevistos urgentes (1–2 meses), reserva remunerada o letras de muy corto plazo (4–6 meses) y eliminación total de préstamos de consumo con tipos altos.
          </p>
          <CodeBlock
            code={`// Escalonamiento practico del suelo liquido (ejemplo para gastos esenciales de $1,500/mes):
const suelo = {
  capa1_Inmediata: 2500,          // Cuenta corriente / ahorro instantaneo disponible en 1 minuto
  capa2_RemuneradaSegura: 6500,   // Cuenta remunerada o fondo monetario corto plazo (1-2 dias habiles)
  totalColchonMeses: (2500 + 6500) / 1500
};
console.log("Meses blindados:", suelo.totalColchonMeses);`}
            language="javascript"
            title="liquidez_escalonada.js"
            output="Meses blindados: 6"
          />
          <CodeBlock
            code={`// Antes de invertir a largo plazo:
// Liquidar cualquier deuda al > 8-10% TAE ofrece una ganancia segura equivalente libre de riesgo e impuestos.`}
            language="javascript"
            title="prioridad_deuda_cara.js"
          />
          <MistakeCard
            title="Inmovilizar todo tu fondo de emergencia en depósitos bloqueados con penalización por rescate anticipado"
            language="bash"
            wrongCode={`# Meter el ultimo euro del colchon en un plazo fijo a 24 meses sin salida liquida`}
            errorText="Si ocurre una urgencia médica o avería el mes 4, pagas penalizaciones fuertes o recurres a tarjetas."
            fixedCode={`# Mantener liquidez real disponible al instante o en 24-48h para la capa de emergencia`}
            explanation="En el fondo de emergencia manda la disponibilidad inmediata, no ganar décimas extra de interés."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Divide hoy tu colchón en Capa 1 inmediata y Capa 2 remunerada a la vista confirmando que ningún imprevisto quede atascado."
            ]}
            solutionCode={`// Usa /herramientas/calculadora-fondo-emergencia para validar tus meses objetivo según estabilidad laboral.`}
            language="javascript"
            solutionExplanation="Un suelo bien dimensionado reduce drásticamente el estrés financiero diario."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-06" accentColor="emerald" objective="Estructuras liquidez escalonada sólida y libre de deuda cara." />

          {/* CAP 7 */}
          <h2 id="nucleo-compuesto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 7. El núcleo compuesto: fondos indexados diversificados y renta fija de bajo coste
          </h2>
          <p>
            <strong>Introducción:</strong> La columna vertebral del patrimonio a 10–30 años no necesita apuestas exóticas; funciona mejor con activos productivos globales diversificados (ETFs o fondos indexados con comisiones muy bajas) combinados con renta fija de calidad según tu tolerancia psicológica.
          </p>
          <CodeBlock
            code={`// El nucleo compuesto no busca pelotazos: captura el crecimiento economico global a bajo coste.
const nucleoEjemplo = {
  rentaVariableGlobal: 0.80, // Miles de empresas mundiales (TER <= 0.22%)
  rentaFijaCortaMedia: 0.20, // Amortiguador ante caidas severas
  aportacionAutomaticaMensual: 400
};
console.log(nucleoEjemplo);`}
            language="javascript"
            title="nucleo_compuesto_simple.js"
          />
          <CodeBlock
            code={`// Diferencia de costes tras 20 anos ($300/mes orientativos al 6.5% bruto):
// Con TER 0.20% vs fondo tradicional caro 2.00% -> decenas de miles retenidos en tu bolsillo en comisiones ahorradas.`}
            language="javascript"
            title="importancia_bajas_comisiones.js"
          />
          <MistakeCard
            title="Complicar el núcleo compuesto con quince fondos temáticos solapados de comisiones altas"
            language="javascript"
            wrongCode={`// 15 ETFs distintos que compran las mismas 20 grandes tecnologicas pagando mas comision`}
            errorText="Añades complejidad administrativa para rebalancear sin aportar diversificación verdadera."
            fixedCode={`// 1 o 2 fondos/ETFs indexados globales amplios + amortiguador simple de renta fija`}
            explanation="La simplicidad barata y constante supera casi siempre a carteras complejas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Revisa el TER anual de tus fondos o planes actuales: ¿pagas comisiones por encima del 0.50 % pudiendo indexarte más barato?"
            ]}
            solutionCode={`// Anota el ISIN y TER de cada producto en cartera y compáralo con alternativas indexadas equivalentes.`}
            language="javascript"
            solutionExplanation="Las comisiones compuestas son uno de los pocos factores 100 % bajo tu control."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-07" accentColor="emerald" objective="Consolidar un núcleo pasivo diversificado y barato como motor principal." />

          {/* CAP 8 */}
          <h2 id="apuestas-acotadas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Diseñar apuestas asimétricas acotadas (máximo 5–10 %) sin comprometer el futuro
          </h2>
          <p>
            <strong>Introducción:</strong> Solo cuando tu suelo blindado está completo y tu núcleo automático funciona cada mes tiene sentido destinar una pequeña fracción opcional (máximo 5–10 % o tiempo libre) a iniciativas de alto potencial donde aceptas tranquilamente perder hasta el 100 % de ese presupuesto acotado.
          </p>
          <CodeBlock
            code={`// Regla de presupuesto estricto para experimentacion asimetrica:
function presupuestoExperimental(patrimonioInvertible, sueloCompleto) {
  if (!sueloCompleto) return 0; // Primero el colchon completo!
  return Math.round(patrimonioInvertible * 0.05); // 5% maximo inicial
}
console.log("Tope experimental sobre $30,000:", presupuestoExperimental(30000, true));`}
            language="javascript"
            title="presupuesto_experimental_5pct.js"
            output="Tope experimental sobre $30,000: 1500"
          />
          <CodeBlock
            code={`// Mejores ejemplos cotidianos de asimetria positiva real:
// 1. Validar un micro-servicio digital o plantilla por $80 y horas de sabado.
// 2. Aprender un idioma o certificacion tecnica demandada que eleva salario 20% durante 15 anos.`}
            language="javascript"
            title="ejemplos_asimetria_cotidiana.js"
          />
          <MistakeCard
            title="Romper tu límite del 5–10 % transfiriendo dinero del núcleo indexado tras perder en una apuesta opcional"
            language="javascript"
            wrongCode={`// "Perdi los $1,500 opcionales -> saco otros $5,000 de los ETFs para recuperar"`}
            errorText="Destruyes precisamente la contención del riesgo que hacía segura tu arquitectura."
            fixedCode={`// Si el cubo opcional falla, se detiene y solo vuelve a llenarse poco a poco con flujo nuevo futuro`}
            explanation="La disciplina del cortafuegos protege tu núcleo frente a cualquier racha negativa."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Si decides mantener un bloque opcional, anota un techo duro en porcentaje y escríbelo en tus reglas personales."
            ]}
            solutionCode={`// Ejemplo: "Mi cubo experimental nunca superará el 5 % de mi cartera total invertible."`}
            language="javascript"
            solutionExplanation="Los límites numéricos firmados en calma evitan excepciones emocionales."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-08" accentColor="emerald" objective="Aíslas el riesgo opcional tras cortafuegos estrictos sin tocar núcleo ni colchón." />

          {/* CAP 9 */}
          <h2 id="opcionalidad-profesional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Opcionalidad profesional: construir asimetría positiva con tiempo y habilidades
          </h2>
          <p>
            <strong>Introducción:</strong> A menudo la mejor jugada asimétrica disponible no está en la bolsa sino en tu carrera: aprender habilidades complementarias raras, escribir en público, construir una red honesta de contactos o lanzar proyectos ligeros cuyo único riesgo real son algunas horas semanales.
          </p>
          <CodeBlock
            code={`// Comparacion de asimetria entre invertir horas vs arriesgar ahorros:
// Lanzar herramienta gratuita o guia util en fin de semana:
// - Coste maximo: $20 dominio + 30 horas (aprendes tecnologia/diseno/escritura igualmente).
// - Potencial positivo: clientes, ofertas laborales mejores, trafico o ingresos adicionales durante anos.`}
            language="javascript"
            title="asimetria_habilidades_tiempo.js"
          />
          <CodeBlock
            code={`// Combinacion rara de 2 habilidades medianamente buenas ("Skill Stacking"):
// Ejemplo: Programacion + Finanzas claras | Diseno + Redaccion persuasiva -> enorme diferenciacion sin ser el top 1 mundial en nada.`}
            language="javascript"
            title="skill_stacking.js"
          />
          <MistakeCard
            title="Buscar atajos financieros especulativos en lugar de aumentar tu capacidad de generar ingresos y ahorro mensual"
            language="bash"
            wrongCode={`# Pasar 15 horas semanales mirando graficos de corto plazo con una cuenta de $1,000`}
            errorText="Incluso acertando un +30 % ganas $300 antes de impuestos; esas 750 horas anuales valían miles en tu profesión."
            fixedCode={`# Invertir esa energia en negociar sueldo, captar clientes o crear activos profesionales duraderos`}
            explanation="Elevar tu tasa de ahorro mensual es el acelerador asimétrico más seguro cuando empiezas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Elige una habilidad complementaria a tu trabajo actual que puedas entrenar 3 horas por semana durante los próximos 90 días."
            ]}
            solutionCode={`// Ejemplo: automatización, análisis de datos, comunicación escrita o negociación en inglés.`}
            language="javascript"
            solutionExplanation="Apilar habilidades aumenta tanto tu sueldo potencial como tu seguridad ante cambios sectoriales."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-09" accentColor="emerald" objective="Aprovechas tu tiempo y apilamiento de habilidades como palanca asimétrica segura." />

          {/* CAP 10 */}
          <h2 id="correlaciones-crisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Correlaciones ocultas en crisis y estrés de cartera ante caídas simultáneas
          </h2>
          <p>
            <strong>Introducción:</strong> En mercados tranquilos parece que cinco acciones tecnológicas o distintos activos de riesgo están diversificados; en una crisis de liquidez, casi todo activo riesgoso cae al unísono. Solo la liquidez real, los bonos públicos de alta calidad y tu capacidad laboral descorrelacionada amortiguan el golpe.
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

          <CodeBlock
            code={`// Simulador conjunto de caida combinada (stress patrimonial completo):
function stressTotal({ fondoLiquido, nucleoRV, opcional, caidaRV = 0.35, caidaOpcional = 0.80 }) {
  const saldoCrisis = fondoLiquido + nucleoRV * (1 - caidaRV) + opcional * (1 - caidaOpcional);
  return { saldoCrisis: Math.round(saldoCrisis), liquidezIntacta: fondoLiquido };
}
console.log(stressTotal({ fondoLiquido: 10000, nucleoRV: 35000, opcional: 3000 }));`}
            language="javascript"
            title="stress_test_patrimonial.js"
            output="{ saldoCrisis: 33350, liquidezIntacta: 10000 }"
          />
          <MistakeCard
            title="Confundir tener 10 activos distintos del mismo sector (ej. 10 techs o 10 altcoins) con diversificación real"
            language="javascript"
            wrongCode={`// Cartera "diversificada": 10 tokens similares o 8 empresas SaaS todas dependientes de tipos bajos`}
            errorText="Cuando cambia el ciclo de liquidez caen todas entre un 60 % y un 90 % juntas."
            fixedCode={`// Diversificar entre liquidez corta, indice amplio multi-sector/multi-pais y renta fija`}
            explanation="La verdadera diversificación junta cosas que reaccionan distinto cuando llega una tormenta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Simula con el script anterior qué pasaría si tu núcleo de renta variable cayera un 35 % y tu bloque opcional un 80 % al mismo tiempo: ¿tu liquidez sigue intacta?"
            ]}
            solutionCode={`// Mientras tu fondo líquido permanezca al 100 % separado, no vendes nada en el fondo del ciclo.`}
            language="javascript"
            solutionExplanation="Probar la caída sobre papel quita miedo antes de que ocurra de verdad."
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
            <strong>Introducción:</strong> El mejor analista puede equivocarse en una tesis concreta; lo que decide si sobrevive es el <strong>tamaño de posición</strong>. Si una idea experimental pesa máximo 2–3 % del patrimonio, un error total del 100 % apenas representa un rasguño temporal compensado en un trimestre de ahorro.
          </p>
          <CodeBlock
            code={`// Regla de limite individual de posicion especulativa (ej. max 2% por apuesta):
const patrimonioInvertible = 50000;
const limiteIndividual = patrimonioInvertible * 0.02;
console.log("Maximo por experimento/proyecto aislado:", limiteIndividual);`}
            language="javascript"
            title="tamano_max_posicion.js"
            output="Maximo por experimento/proyecto aislado: 1000"
          />
          <CodeBlock
            code={`// Calculo rapido del impacto maximo si una posicion especulativa cae a cero:
function impactoEnPatrimonio(pesoPosicionPct) {
  return "Si cae 100% a cero, tu patrimonio baja solo un " + pesoPosicionPct + "% (recuperable en meses de ahorro)";
}
console.log(impactoEnPatrimonio(2));`}
            language="javascript"
            title="impacto_limite_posicion.js"
            output="Si cae 100% a cero, tu patrimonio baja solo un 2% (recuperable en meses de ahorro)"
          />
          <MistakeCard
            title="Aumentar progresivamente el porcentaje en una posición individual tras tener dos rachas buenas"
            language="javascript"
            wrongCode={`// Empezar con 3%, ganar confianza y mover el 45% a la siguiente idea "casi segura"`}
            errorText="La estadística demuestra que las convicciones excesivas sin límites duros causan las grandes pérdidas."
            fixedCode={`// Respetar el techo por posición siempre, sin importar cuán segura parezca la oportunidad`}
            explanation="El límite de posición protege precisamente cuando te sientes más invencible."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Comprueba si alguna acción individual, proyecto único o token supera hoy tu límite cómodo por posición aislada."
            ]}
            solutionCode={`// Si alguna posición individual no indexada supera el 5 %, evalúa recortar exceso hacia tu núcleo global.`}
            language="javascript"
            solutionExplanation="Mantener pesos acotados quita la tentación de vigilar precios todo el día."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-11" accentColor="emerald" objective="Acotas pérdidas máximas mediante techos estrictos por posición." />

          {/* CAP 12 */}
          <h2 id="liquidez-estrategica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Liquidez estratégica: estar listo para aprovechar rebajas reales cuando falta efectivo
          </h2>
          <p>
            <strong>Introducción:</strong> Durante las crisis económicas o correcciones severas, la liquidez no solo compra tranquilidad; otorga capacidad de actuar mientras quienes iban sobre-apalancados se ven forzados a vender activos valiosos con descuento. No confundas tu fondo de emergencia con liquidez de inversión, pero entiende cómo tener ambos te vuelve resiliente.
          </p>
          <CodeBlock
            code={`// Separacion estricta entre 2 bolsas liquidas:
// Bolsa A (Intocable): Fondo Emergencia 6 meses -> solo salud, hogar, desempleo.
// Bolsa B (Rebalanceo Renta Fija / Monetario): dentro de tu cartera, al caer la bolsa un 25-30%,
// puedes rebalancear parte hacia renta variable barata manteniendo intacta la Bolsa A.`}
            language="javascript"
            title="liquidez_emergencia_vs_rebalanceo.js"
          />
          <CodeBlock
            code={`// Ejemplo numerico de rebalanceo contraciclico con regla fija 80/20:
const carteraAntes = { rv: 40000, rf: 10000 }; // Total $50k -> 80% / 20%
const carteraTrasCaidaRV30pct = { rv: 28000, rf: 10000 }; // Total $38k -> 73.7% / 26.3%
const comprarRVDesdeRF = Math.round(38000 * 0.80 - 28000);
console.log("Traspasar de Renta Fija hacia RV barata:", comprarRVDesdeRF);`}
            language="javascript"
            title="rebalanceo_contraciclico.js"
            output="Traspasar de Renta Fija hacia RV barata: 2400"
          />
          <MistakeCard
            title="Gastar tu fondo de emergencia familiar para 'comprar la caída' en bolsa o cripto"
            language="bash"
            wrongCode={`# Vaciar el colchon de 6 meses porque el mercado bajo un 20% -> al mes siguiente baja otro 25% y pierdes el trabajo`}
            errorText="Si llega un imprevisto personal mientras el mercado sigue cayendo, vendes forzado en pérdidas."
            fixedCode={`# Mantener el fondo de emergencia sagrado aparte; usar solo la parte de renta fija del rebalanceo`}
            explanation="Nunca sacrifiques el suelo de seguridad para acelerar una compra."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Define por escrito en qué umbral exacto de desviación de tu cartera (ej. +/- 5 % entre renta variable y renta fija) ejecutarías un rebalanceo tranquilo."
            ]}
            solutionCode={`// Ejemplo: Si 80/20 pasa a 73/27 por caída bursátil, traspasar el 7 % de renta fija/liquidez cartera hacia índice global.`}
            language="javascript"
            solutionExplanation="Las reglas mecánicas previas reemplazan emociones en momentos de miedo generalizado."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-12" accentColor="emerald" objective="Distingues fondo intocable de reserva de rebalanceo dentro de tu cartera." />

          {/* CAP 13 */}
          <h2 id="asimetrias-negativas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Detectar y evitar asimetrías negativas ocultas (apalancamiento, avales y modas)
          </h2>
          <p>
            <strong>Introducción:</strong> Gran parte del éxito financiero consiste simplemente en decir no a trampas cotidianas con asimetría negativa oculta: avalar préstamos de terceros poniendo en riesgo tu casa, usar cuentas de margen o derivados complejos que prometen ingresos mensuales fijos con riesgo ilimitado detrás.
          </p>
          <CodeBlock
            code={`// Lista negra de asimetrias negativas en finanzas cotidianas:
const evitarSiempre = [
  "Avalar deudas ajenas comprometiendo todo tu patrimonio presente y futuro",
  "Operar futuros, CFDs o margen con apalancamiento elevado",
  "Vender opciones descubiertas con beneficio acotado y perdida potencial ilimitada",
  "Firmar hipoteca al 100% con tasa variable al limite absoluto de ingresos"
];
console.log("Trampas identificadas:", evitarSiempre.length);`}
            language="javascript"
            title="trampas_asimetria_negativa.js"
            output="Trampas identificadas: 4"
          />
          <MistakeCard
            title="Creer que un esquema que promete '1 % semanal fijo sin riesgo' existe en mercados reales"
            language="bash"
            wrongCode={`# Entregar ahorros a gestores opacos o bots milagrosos con rentabilidad fija desorbitada`}
            errorText="Todo rendimiento muy superior al bono público esconde riesgo extremo de crédito, fraude Ponzi o cola catastrófica."
            fixedCode={`# Invertir unicamente en vehiculos regulados transparentes donde entiendes exactamente de donde sale el retorno`}
            explanation="Si no puedes explicar en dos frases el riesgo detrás del rendimiento, el riesgo oculto eres tú."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Revisa tus compromisos financieros o firmas actuales para verificar que no existan avales, márgenes o productos opacos que no comprendas al 100 %."
            ]}
            solutionCode={`// Lee los anexos de riesgo de cualquier cuenta o contrato financiero antes de usarlo.`}
            language="javascript"
            solutionExplanation="Eliminar riesgos asimétricos ocultos protege el patrimonio acumulado durante décadas."
          />
          <ChapterCompleteButton guideSlug="planificacion-financiera-asimetrica" chapterId="asi-13" accentColor="emerald" objective="Identificas y evitas trampas de apalancamiento, avales y opacidad." />

          {/* CAP 14 */}
          <h2 id="rebalanceo-barbell" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Rebalanceo disciplinado: capturar ganancias asimétricas hacia el extremo seguro
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un proyecto opcional o una inversión puntual crece mucho más rápido que el resto, la inercia humana dicta "no tocarlo porque quizá siga subiendo infinito". Sin una regla de rebalanceo hacia el núcleo seguro, ese éxito temporal puede desinflarse dejando el mismo saldo inicial años después.
          </p>
          <CodeBlock
            code={`// Regla automatica de rebalanceo cuando el bloque opcional supera el doble de su peso objetivo:
const objetivoOpcionalPct = 0.05;
const techoDisparadorPct = 0.10;
const totalCartera = 60000;
const valorActualOpcional = 8400; // 14% del total!
if (valorActualOpcional / totalCartera >= techoDisparadorPct) {
  const excesoATrasladar = valorActualOpcional - totalCartera * objetivoOpcionalPct;
  console.log("Asegurar hacia nucleo/liquidez:", excesoATrasladar);
}`}
            language="javascript"
            title="rebalanceo_al_seguro.js"
            output="Asegurar hacia nucleo/liquidez: 5400"
          />
          <MistakeCard
            title="No retirar ni un euro al núcleo seguro tras multiplicar una apuesta arriesgada"
            language="javascript"
            wrongCode={`// Ver crecer una posicion especulativa de $2,000 a $22,000 -> no rebalancear -> vuelve a $1,800`}
            errorText="La euforia impide consolidar ganancias reales en activos estables para tu familia."
            fixedCode={`// Aplicar regla preescrita de toma parcial hacia nucleo indexado o liquidez (ej. al llegar al 10% total)`}
            explanation="Consolidar parte del éxito en el extremo seguro transforma ganancias de papel en libertad permanente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Establece hoy tu umbral objetivo (ej. 5 %) y umbral techo (ej. 10 %) para trasladar excesos hacia el núcleo seguro."
            ]}
            solutionCode={`// Tener la cifra antes de una subida evita la codicia en caliente.`}
            language="javascript"
            solutionExplanation="Vender parcialmente según regla escrita en frío protege ganancias acumuladas."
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
            <strong>Introducción:</strong> La complejidad innecesaria rompe en momentos difíciles. Resume toda tu arquitectura en una sola página con cuatro apartados claros (Suelo líquido, Seguros y cero deudas caras, Núcleo indexado, Opcionalidad acotada) y revísala en calma una vez al año.
          </p>
          <CodeBlock
            code={`// Declaracion de Politica Patrimonial en 1 Pagina:
const mapaAnual = {
  sueloLiquidoIntactoMeses: 6,
  deudaToxica: 0,
  segurosCriticosVigentes: true,
  nucleoIndexadoObjetivoPct: 95,
  opcionalidadAcotadaTopePct: 5,
  fechaProximaRevisionAnual: "Cada enero (60 minutos)"
};
console.log(mapaAnual);`}
            language="javascript"
            title="mapa_patrimonial_1_pagina.js"
          />
          <MistakeCard
            title="Cambiar de estrategia cada tres meses siguiendo el último libro, video o noticia económica"
            language="bash"
            wrongCode={`# Modificar porcentajes objetivo cada trimestre segun titulares macroeconomicos`}
            errorText="Rotar estrategias constantemente acumula costes, errores fiscales y pérdidas de timming."
            fixedCode={`# Mantener tu política escrita 5+ años ajustando solo por cambios vitales reales (hijos, vivienda, edad)`}
            explanation="Una estrategia buena sostenida diez años vence siempre a ir saltando entre teorías."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Escribe hoy tu propia Declaración de Política Patrimonial de una página con porcentajes exactos y fecha de revisión anual."
            ]}
            solutionCode={`// Guarda una copia accesible y revísala una vez al año ajustando liquidez si suben o bajan gastos fijos.`}
            language="javascript"
            solutionExplanation="Tener las reglas escritas reduce la improvisación ante cualquier noticia."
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
            Herramientas en JavaScript y JSON para dimensionar tu suelo, simular caídas combinadas, acotar posiciones y ejecutar rebalanceos.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculador de recuperación matemática tras caída porcentual</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function subidaNecesaria(caidaDecimal) {
  return ((1 / (1 - caidaDecimal) - 1) * 100).toFixed(1) + "%";
}
console.log("Caida 40% exige subida:", subidaNecesaria(0.40));`}
              language="javascript"
              title="proyecto_1_recuperacion_caida.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de Suelo Blindado en 2 capas líquidas</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "gastoEsencialMes": 1600,
  "capa1_InmediataCuentaVista": 3200,
  "capa2_Remunerada24h": 6400,
  "deudasConsumoCaras": 0,
  "segurosCatastroficosAlDia": true
}`}
              language="json"
              title="proyecto_2_suelo_blindado.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Asignador automático Barbell para cartera invertible</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function asignarBarbell(invertible, opcionalPct = 0.05) {
  return {
    nucleoGlobalIndexado: Math.round(invertible * (1 - opcionalPct)),
    extremoOpcionalTope: Math.round(invertible * opcionalPct)
  };
}
console.log(asignarBarbell(45000));`}
              language="javascript"
              title="proyecto_3_asignador_barbell.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Simulador Stress-Test conjunto (caída RV + caída opcional)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const estado = { suelo: 9600, nucleo: 42750, opcional: 2250 };
const peorCaso = estado.suelo + estado.nucleo * 0.65 + estado.opcional * 0.15;
console.log("Patrimonio en crisis severa:", Math.round(peorCaso), "| Suelo intacto:", estado.suelo);`}
              language="javascript"
              title="proyecto_4_stress_barbell.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Calculador de rebalanceo al superar techo opcional (10 %)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function excesoRebalancear(nucleoActual, opcionalActual, metaOpcionalPct = 0.05, techoPct = 0.10) {
  const tot = nucleoActual + opcionalActual;
  if (opcionalActual / tot < techoPct) return 0;
  return Math.round(opcionalActual - tot * metaOpcionalPct);
}
console.log("Consolidar hacia nucleo seguro:", excesoRebalancear(42000, 6200));`}
              language="javascript"
              title="proyecto_5_rebalanceo_techo.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Hoja maestra JSON de revisión patrimonial anual</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`{
  "revisionAnualMes": "Enero",
  "mesesSueloLiquido": 6,
  "ceroDeudasConsumoYAvles": true,
  "maxPesoPosicionIndividualPct": 3,
  "maxBloqueOpcionalPct": 5,
  "rebalanceoAutomaticoAplicado": true
}`}
              language="json"
              title="proyecto_6_politica_anual.json"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Planificación Asimétrica (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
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
