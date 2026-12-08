import Link from 'next/link';
import Image from 'next/image';
import {
  Wallet, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Brain, Scale, TrendingUp, AlertTriangle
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
  title: "Psicología del Dinero desde Cero: Sesgos Cognitivos, Hábitos y Margen de Seguridad (2026)",
  description: "Guía práctica de finanzas conductuales en 15 capítulos: aversión a la pérdida, estatus frente a patrimonio, sesgos de presente, recencia y anclaje, costo hundido, definir 'suficiente', margen de seguridad y 6 protocolos accionables.",
  openGraph: {
    title: "Psicología del Dinero desde Cero: Sesgos Cognitivos, Hábitos y Margen de Seguridad (2026)",
    description: "Comprende los sesgos psicológicos detrás de tus decisiones de gasto, ahorro e inversión y diseña reglas simples para proteger tu tranquilidad.",
    url: "https://aldiadetodo.com/guias/psicologia-dinero",
    type: "article",
    images: [{ url: '/images/guias/psicologia_dinero.png' }]
  },
  alternates: { canonical: '/guias/psicologia-dinero' },
};

const chapters = [
  { id: "01", label: "Por qué el comportamiento financiero pesa más que las fórmulas complejas", href: "#comportamiento-vs-formulas" },
  { id: "02", label: "Tu historia personal con el dinero y los guiones aprendidos en casa", href: "#historia-guiones" },
  { id: "03", label: "Aversión a la pérdida y el dolor asimétrico al ver caer una inversión", href: "#aversion-perdida" },
  { id: "04", label: "Ingresos altos frente a patrimonio real: lo visible contra lo invisible", href: "#riqueza-invisible" },
  { id: "05", label: "Consumo posicional y la trampa silenciosa de perseguir estatus material", href: "#consumo-estatus" },
  { id: "06", label: "Sesgo de presente y descuento hiperbólico: por qué cuesta pensar en el año 20", href: "#sesgo-presente" },
  { id: "07", label: "Sesgo de recencia y FOMO: comprar euforia tras subidas y vender en pánico", href: "#sesgo-recencia-fomo" },
  { id: "08", label: "Sesgo de confirmación y efecto manada en redes, grupos y noticias", href: "#confirmacion-manada" },
  { id: "09", label: "Efecto anclaje, precios psicológicos y contabilidad mental", href: "#anclaje-contabilidad-mental" },
  { id: "10", label: "Falacia del costo hundido: por qué aguantamos activos o gastos perdedores", href: "#costo-hundido" },
  { id: "11", label: "Definir tu propio 'suficiente' para dejar de mover la línea de meta", href: "#definir-suficiente" },
  { id: "12", label: "Plan razonable frente a plan estrictamente racional: la prueba de la almohada", href: "#razonable-vs-racional" },
  { id: "13", label: "Margen de seguridad, riesgo de cola y sobrevivir a errores inevitables", href: "#margen-seguridad" },
  { id: "14", label: "Reglas automáticas, fricción positiva y acuerdos transparentes en pareja", href: "#reglas-y-pareja" },
  { id: "15", label: "Protocolo personal anti-impulsos y revisión conductual cada trimestre", href: "#protocolo-trimestral" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Identidad, Estatus y Dolor de Perder",
    subtitle: "Comportamiento, guiones heredados, aversión a la pérdida y riqueza invisible",
    chapters: [
      { id: "psi-01", num: "01", label: "Conducta vs fórmulas", href: "#comportamiento-vs-formulas" },
      { id: "psi-02", num: "02", label: "Guiones financieros", href: "#historia-guiones" },
      { id: "psi-03", num: "03", label: "Aversión a la pérdida", href: "#aversion-perdida" },
      { id: "psi-04", num: "04", label: "Riqueza visible vs real", href: "#riqueza-invisible" },
      { id: "psi-05", num: "05", label: "Consumo y estatus", href: "#consumo-estatus" },
    ],
  },
  {
    levelNumber: 2,
    title: "Mapa de Sesgos Cognitivos",
    subtitle: "Presente, recencia, FOMO, manada, anclaje, contabilidad mental y costo hundido",
    chapters: [
      { id: "psi-06", num: "06", label: "Sesgo de presente", href: "#sesgo-presente" },
      { id: "psi-07", num: "07", label: "Recencia y FOMO", href: "#sesgo-recencia-fomo" },
      { id: "psi-08", num: "08", label: "Confirmación y manada", href: "#confirmacion-manada" },
      { id: "psi-09", num: "09", label: "Anclaje y cajas mentales", href: "#anclaje-contabilidad-mental" },
      { id: "psi-10", num: "10", label: "Costo hundido", href: "#costo-hundido" },
    ],
  },
  {
    levelNumber: 3,
    title: "Arquitectura de Tranquilidad",
    subtitle: "Suficiente, planes aguantables, margen de seguridad y acuerdos familiares",
    chapters: [
      { id: "psi-11", num: "11", label: "Definir 'suficiente'", href: "#definir-suficiente" },
      { id: "psi-12", num: "12", label: "Razonable vs racional", href: "#razonable-vs-racional" },
      { id: "psi-13", num: "13", label: "Margen de seguridad", href: "#margen-seguridad" },
      { id: "psi-14", num: "14", label: "Reglas y dinero en pareja", href: "#reglas-y-pareja" },
    ],
  },
  {
    levelNumber: 4,
    title: "Sistema Conductual Sostenible",
    subtitle: "Protocolo anti-impulsos y auditoría trimestral de decisiones",
    chapters: [
      { id: "psi-15", num: "15", label: "Protocolo trimestral", href: "#protocolo-trimestral" },
    ],
  },
];

const glossaryTerms = [
  { term: "Finanzas Conductuales", definition: "Disciplina que estudia cómo emociones, sesgos cognitivos y entorno social desvían nuestras decisiones reales frente a la teoría económica pura.", example: "Vender fondos por miedo en caídas aunque el plan era a 15 años" },
  { term: "Aversión a la Pérdida", definition: "Tendencia psicológica estudiada por Kahneman y Tversky donde perder $100 duele aproximadamente el doble que la alegría de ganar $100.", example: "Evitar invertir por miedo a ver -10 % temporal aunque la inflación erosione el efectivo" },
  { term: "Riqueza Invisible", definition: "Dinero ahorrado, deudas liquidadas y activos productivos acumulados que nadie ve desde fuera porque no se gastaron en apariencia.", example: "Coche modesto + $80,000 invertidos sin deudas" },
  { term: "Consumo Posicional", definition: "Compras motivadas principalmente por proyectar nivel socioeconómico ante otros más que por utilidad funcional directa.", example: "Cambiar de móvil o coche cada 2 años financiado" },
  { term: "Descuento Hiperbólico", definition: "Valorar una recompensa pequeña inmediata mucho más que una recompensa claramente mayor pero distante en el tiempo.", example: "Gastar $150 hoy frente a ahorrar para libertad futura" },
  { term: "Sesgo de Recencia", definition: "Asumir que la tendencia de los últimos meses (alcista o bajista) continuará indefinidamente en el futuro cercano.", example: "Creer tras 3 años alcistas que las bolsas nunca caen" },
  { term: "FOMO (Fear of Missing Out)", definition: "Miedo ansioso a quedarse fuera cuando conocidos o redes presumen ganancias rápidas recientes en algún activo de moda.", example: "Comprar tarde en máximos sin entender el activo" },
  { term: "Sesgo de Confirmación", definition: "Buscar y recordar únicamente argumentos u opiniones que validan una compra o tesis financiera que ya querías hacer.", example: "Leer solo foros optimistas sobre una acción perdedora" },
  { term: "Efecto Anclaje", definition: "Quedar fijado mentalmente en una primera cifra arbitraria (un precio anterior máximo o un descuento 'antes $500') al juzgar valor.", example: "Creer que algo 'está barato' solo porque cayó desde su pico" },
  { term: "Contabilidad Mental", definition: "Tratar el dinero de forma distinta según su origen (bonus, reembolso, herencia, sueldo) aunque todo euro tenga el mismo valor.", example: "Malgastar un reintegro fiscal mientras se escatima con el sueldo" },
  { term: "Falacia del Costo Hundido", definition: "Seguir destinando tiempo o dinero a una decisión mala únicamente por lo ya invertido en el pasado, que no se puede recuperar.", example: "No cerrar una suscripción o inversión rota 'para recuperar lo puesto'" },
  { term: "Efecto Manada", definition: "Imitar decisiones financieras mayoritarias del grupo cercano asumiendo sin pruebas que la multitud ha investigado correctamente.", example: "Entrar en modas virales por presión social" },
  { term: "Margen de Seguridad", definition: "Colchón entre lo que tu plan exige y lo que necesitas para sobrevivir si los supuestos fallan o llegan imprevistos.", example: "Presupuestar retornos conservadores + guardar 6 meses líquidos" },
  { term: "Riesgo de Cola (Tail Risk)", definition: "Eventos poco frecuentes pero de impacto severo capaces de obligarte a liquidar patrimonio si estabas sobre-apalancado.", example: "Desempleo coincidiendo con caída bursátil fuerte" },
  { term: "Lifestyle Creep", definition: "Aumento automático del coste de vida fijo paralelo a cada subida salarial, dejando intacta la vulnerabilidad financiera.", example: "Subir sueldo 30 % y subir alquiler y cuotas el 35 %" },
  { term: "Suficiente (Enough)", definition: "Umbral personal definido conscientemente donde el dinero adicional deja de aportar bienestar proporcional frente al riesgo extra.", example: "Frenar exposición excesiva tras asegurar metas clave" },
  { term: "Guion Monetario", definition: "Creencias implícitas sobre el dinero ('el dinero corrompe', 'gasta mientras puedas', 'invertir es de ricos') heredadas de la infancia.", example: "Reemplazar creencias heredadas por datos propios" },
  { term: "Pre-compromiso", definition: "Decisión tomada en frío que bloquea automáticamente tu conducta futura ante tentaciones o momentos de pánico.", example: "Transferencia automática el día 1 y regla de 72h" },
];

const faqs = [
  {
    q: "¿Si entiendo racionalmente cómo funciona el interés compuesto, por qué sigo gastando por impulso?",
    a: "Porque las decisiones cotidianas se toman en segundos con sistemas emocionales rápidos, no con análisis matemático lento. Cambiar tu entorno (borrar tarjetas guardadas, cuentas bancarias separadas, regla de espera) funciona mucho mejor que leer más teoría económica."
  },
  {
    q: "¿Cómo puedo reducir la ansiedad cuando mis inversiones bajan un 15 % o 20 %?",
    a: "Dos ajustes prácticos ayudan de inmediato: primero, tener separado un fondo de emergencia líquido de 3 a 6 meses para no vender nunca en pérdidas; segundo, ajustar tu porcentaje de renta variable a un nivel que toleres dormir tranquilo sin mirar la app cada día."
  },
  {
    q: "¿Es malo gastar dinero en ocio, viajes o cosas que disfruto?",
    a: "En absoluto. El objetivo de las finanzas personales es dirigir dinero conscientemente hacia lo que realmente te importa a ti (gasto intencional) recortando sin culpa lo que solo compras por aburrimiento, impulso o comparación social."
  },
  {
    q: "¿Por qué la gente con sueldos muy altos a veces acaba sin ahorros?",
    a: "Por el lifestyle creep y el consumo posicional: al subir el sueldo, suben el coche financiado, la vivienda y los compromisos fijos al mismo ritmo. La riqueza real es la parte del ingreso que no se gasta, no el salario bruto que figura en nómina."
  },
  {
    q: "¿Cómo superar el miedo a invertir por primera vez sin paralizarse meses?",
    a: "Empieza con un importe pequeño que no afecte a tu tranquilidad mensual una vez completado tu fondo de emergencia. Probar con una cantidad reducida durante 3 meses educa emocionalmente ante fluctuaciones reales mucho mejor que esperar el 'momento perfecto'."
  },
  {
    q: "¿Cómo hablar de dinero en pareja si uno es más ahorrador y otro más gastador?",
    a: "Evita juzgar rasgos morales ('tú malgastas', 'tú eres tacaño') y acuerda reglas operativas neutras: por ejemplo, una cuenta común para gastos fijos y ahorro conjunto automatizado, más una asignación mensual libre para cada uno sin tener que justificarse."
  },
  {
    q: "¿Qué hago si cometí un error financiero caro y siento vergüenza o culpa?",
    a: "Separa el costo hundido del aprendizaje futuro: el dinero perdido en el pasado ya no cambia mirando atrás, pero la decisión de hoy sí. Evalúa qué regla concreta falló (falta de margen, prisa, FOMO), cierra la pérdida si la tesis ya no tiene sentido y anota la regla preventiva."
  },
  {
    q: "¿Sirven las apps de presupuestos o es mejor automatizar cuentas bancarias?",
    a: "Las apps de seguimiento sirven 30 días para diagnosticar dónde se va el dinero; después muchos las abandonan por cansancio. Automatizar el movimiento hacia ahorro/inversión el día de cobro funciona en piloto automático incluso en meses ocupados."
  },
];

export default function GuiaPsicologiaDinero() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Psicología del Dinero desde Cero: Sesgos Cognitivos, Hábitos y Margen de Seguridad (2026)',
    description: 'Manual práctico de economía conductual en 15 capítulos sobre aversión a pérdida, estatus, sesgos cognitivos, margen de seguridad y 6 protocolos accionables.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/psicologia-dinero',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-amber-50 to-white py-20 md:py-24 border-b border-amber-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-800 hover:text-amber-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-amber-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-amber-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-amber-200 rotate-3 border-4 border-white">
              <Wallet className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Psicología del Dinero <span className="text-amber-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Decidir bien con tu dinero depende más de dominar tus sesgos que de hojas de cálculo complejas: 15 capítulos sobre aversión a la pérdida, estatus, FOMO, margen de seguridad y 6 protocolos prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Brain className="w-4 h-4 text-amber-600" /> 15 capítulos conductuales</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-amber-600" /> Simuladores de sesgos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Scale className="w-4 h-4 text-amber-600" /> 6 protocolos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-amber-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Psicología del Dinero desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/psicologia_dinero.png" alt="Guía práctica sobre psicología del dinero y sesgos cognitivos" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo:</strong> Esta guía presenta principios generales de economía conductual y hábitos financieros con fines exclusivamente informativos. No sustituye asesoramiento financiero personalizado ni atención psicológica clínica profesional.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-amber-500 pl-6 bg-amber-50/70 py-6 rounded-r-3xl pr-6">
            En finanzas, la calma y la conducta pesan más que el coeficiente intelectual. Quien diseña reglas simples que le permiten resistir una caída del mercado o evitar deudas de estatus termina construyendo mucho más patrimonio y tranquilidad que quien busca jugadas perfectas.
          </p>

          <GuideProgressIndex guideSlug="psicologia-dinero" levels={levels} accentColor="amber" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-amber-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Identidad, Estatus y Dolor de Perder</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: conducta frente a cálculo, guiones heredados, pérdidas y estatus.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="comportamiento-vs-formulas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-amber-600 shrink-0" /> 1. Por qué el comportamiento financiero pesa más que las fórmulas complejas
          </h2>
          <p>
            Comprender la fórmula del interés compuesto o saber que conviene gastar menos de lo que ingresas toma diez minutos de lectura. Sin embargo, ejecutar esa regla con serenidad durante diez o veinte años —sin vender por pánico en una recesión ni gastar por euforia tras una buena racha— constituye el verdadero desafío de las finanzas personales. Las personas con carreras brillantes y salarios altos arruinan su estabilidad con la misma frecuencia que cualquiera cuando dejan sus decisiones en manos del impulso.
          </p>
          <p>
            La diferencia entre un resultado mediocre y un patrimonio sólido rara vez depende de encontrar un activo secreto que rinda un punto porcentual más; casi siempre depende de evitar pausas emocionales. Si aportas $250 cada mes al 6 % anual durante diez años sin interrupción, acumulas cerca de $40,970. Si el miedo a los titulares te lleva a detener tus aportes únicamente durante los años 3 y 7, tu capital final cae hasta $33,285: pierdes más de $7,600 no por desconocer matemáticas, sino por reaccionar a la ansiedad del momento.
          </p>
          <p>
            La solución práctica no consiste en exigirte fuerza de voluntad diaria, sino en diseñar <strong>arquitectura conductual simple</strong>: automatizar el ahorro al día siguiente de cobrar, reducir el número de decisiones repetitivas y mantener una estructura de cuentas tan clara que funcione igual de bien en tus semanas agotadoras que en tus días más inspirados.
          </p>

          <ScenarioCompareCard
            title="Constancia Simple vs. Perfeccionismo Intermitente (10 años, $250/mes al 6 %)"
            subtitle="El coste real de interrumpir tu plan durante apenas dos años por miedo a noticias o volatilidad"
            accentColor="amber"
            scenarios={[
              {
                label: "Plan Constante Automatizado",
                badge: "Sin pausas emocionales",
                tone: "emerald",
                metrics: [
                  { label: "Total aportado", value: "$30,000" },
                  { label: "Capital final aprox.", value: "$40,970" },
                  { label: "Decisiones manuales/año", value: "0 (piloto automático)" },
                ],
                summary: "Una regla aburrida ejecutada mes a mes deja trabajar al interés compuesto sin interrupciones ni desgaste mental.",
              },
              {
                label: "Pausando Años 3 y 7 por Miedo",
                badge: "−$7,685 perdidos",
                tone: "rose",
                metrics: [
                  { label: "Total aportado", value: "$24,000" },
                  { label: "Capital final aprox.", value: "$33,285" },
                  { label: "Brecha conductual", value: "−$7,685 en 10 años" },
                ],
                summary: "Esperar a que 'se aclare el panorama' cuesta no solo las cuotas omitidas, sino todos los intereses futuros que habrían generado.",
              },
            ]}
            takeaway="En finanzas personales, un plan sencillo ejecutado con constancia derrota casi siempre a una estrategia sofisticada abandonada a mitad de camino."
          />

          <MythVsEvidenceCard
            title="Creer que necesitas estrategias avanzadas antes de dominar hábitos básicos"
            mythLabel="Trampa de la sofisticación"
            myth="Estudiar derivados complejos o buscar acciones ganadoras mientras mantienes saldo rotativo al 40 % TAE en tarjeta de crédito y cero fondo de emergencia."
            consequence="La complejidad técnica no compensa una conducta desordenada en liquidez y deuda; añade estrés y errores evitables."
            evidenceLabel="Práctica recomendada"
            evidence="Consolida primero tres automatismos básicos: ahorro programado el día siguiente al cobro, cero deuda de consumo cara y un plan de cuentas sencillo."
            explanation="Los fundamentos conductuales bien ejecutados explican cerca del 90 % de los resultados financieros cotidianos."
            source="Economía conductual y diseño de sistemas de ahorro automático — Behavioral Economics Guide."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Anota las últimas tres decisiones financieras de las que te arrepentiste durante el último año.",
              "Clasifica junto a cada una si falló la información matemática o si falló el estado emocional del momento (impulso nocturno, prisa, miedo o presión social)."
            ]}
            solutionText={`Plantilla de autodiagnóstico rápido:\n1. Decisión: ________________ | Disparador real: [ ] Impulso cansado  [ ] Miedo a perder  [ ] Presión social  [ ] Sin colchón previo.\n2. Barrera preventiva: si el disparador fue impulso nocturno → borrar tarjeta guardada y regla 48h; si fue miedo a caídas → bajar ruido y reforzar colchón líquido.`}
            solutionExplanation="Nombrar el patrón conductual real revela exactamente qué barrera ambiental necesitas instalar."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-01" accentColor="amber" objective="Priorizas sistemas conductuales simples frente a complejidad innecesaria." />

          {/* CAP 2 */}
          <h2 id="historia-guiones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 2. Tu historia personal con el dinero y los guiones aprendidos en casa
          </h2>
          <p>
            Dos personas con exactamente el mismo salario, edad y ciudad suelen tomar decisiones completamente opuestas con su dinero. Una ahorra de forma compulsiva y siente culpa al pedir un café; la otra gasta todo antes del día veinte y evita abrir la aplicación del banco. Esa diferencia rara vez nace de la aritmética: nace del clima económico y emocional en el que cada una creció.
          </p>
          <p>
            La psicología financiera llama a estas creencias automáticas <strong>guiones monetarios</strong> (<em>money scripts</em>). Se forman temprano al escuchar frases repetidas en casa —como "el dinero siempre se acaba", "hablar de dinero es de mala educación" o "quien tiene éxito lo demuestra"— y siguen gobernando tus actos adultos en piloto automático mientras no los pones por escrito para examinarlos con calma.
          </p>
          <p>
            Reconocer tu guion predominante no sirve para buscar culpables en el pasado, sino para separar lo que te fue útil entonces de lo que hoy te frena. Cuando cambias una frase interna rígida ("mirar mis cuentas me genera angustia") por una conducta operativa concreta ("dedicar diez minutos cada viernes a revisar saldos me da control y paz"), el dinero deja de ser una fuente de culpa y se convierte en una herramienta neutra.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Guion monetario</th>
                  <th className="p-4 font-bold">Creencia implícita típica</th>
                  <th className="p-4 font-bold">Riesgo conductual</th>
                  <th className="p-4 font-bold">Reencuadre práctico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Evitación</td>
                  <td className="p-4 text-slate-700">"Prefiero no mirar el extracto para no agobiarme"</td>
                  <td className="p-4 text-rose-700">Comisiones, deudas crecientes y fugas invisibles</td>
                  <td className="p-4 text-slate-700">Revisar 10 min cada viernes devuelve calma y claridad</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Vigilancia extrema</td>
                  <td className="p-4 text-slate-700">"Si gasto un dólar en disfrutar, algo malo pasará"</td>
                  <td className="p-4 text-amber-700">Ansiedad crónica incluso con ahorros altos</td>
                  <td className="p-4 text-slate-700">Crear una partida fija de ocio sin culpa tras ahorrar</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Estatus</td>
                  <td className="p-4 text-slate-700">"Si no muestro éxito material, nadie me valorará"</td>
                  <td className="p-4 text-rose-700">Cuotas largas, estrés laboral y ahorro en cero</td>
                  <td className="p-4 text-slate-700">Medir tranquilidad por meses de autonomía real</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Adoración</td>
                  <td className="p-4 text-slate-700">"Cuando gane el doble se resolverán todos mis problemas"</td>
                  <td className="p-4 text-amber-700">Inflar gastos en cada ascenso sin ganar paz</td>
                  <td className="p-4 text-slate-700">Ordenar hábitos hoy con el ingreso actual</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Auditoría personal de guiones heredados"
            subtitle="Actualiza en 4 pasos las creencias automáticas que condicionan tus finanzas"
            duration="15 min"
            intensity="Reflexión práctica"
            accentColor="amber"
            interactive={true}
            steps={[
              {
                label: "Rescata dos frases que escuchabas en casa sobre el dinero",
                detail: "Anota textualmente las ideas que se repetían sobre ahorrar, gastar, invertir o pedir un aumento.",
              },
              {
                label: "Observa cómo se manifiestan hoy en tu conducta",
                detail: "Comprueba si evitas mirar cuentas, te da vértigo gastar en ti o compras para aliviar tensiones.",
              },
              {
                label: "Contrasta la creencia con hechos actuales",
                detail: "Pregúntate si esa regla nació en un contexto antiguo de escasez o riesgo que hoy puedes gestionar con sistemas modernos.",
              },
              {
                label: "Redacta una regla de reemplazo observable",
                detail: "Cambia etiquetas ('soy malo con los números') por rutinas ('automatizo mi ahorro el día 2 y reviso 15 min al mes').",
              },
            ]}
            note="No necesitas amar las hojas de cálculo para gestionar bien tu dinero; basta reconocer tus automatismos mentales y apoyarte en reglas claras."
          />

          <MythVsEvidenceCard
            title="Asumir que tu forma actual de tratar el dinero es tu personalidad fija"
            mythLabel="Etiqueta limitante"
            myth="Repetirte 'yo siempre he sido un desastre con los números, simplemente no nací para ahorrar' como si fuera un rasgo genético inmutable."
            consequence="Esa etiqueta otorga permiso inconsciente para no revisar extractos, no negociar comisiones y posponer el ahorro indefinidamente."
            evidenceLabel="Práctica recomendada"
            evidence="Trata el manejo del dinero como una habilidad práctica entrenable mediante tres hábitos pequeños automatizados, igual que aprender a conducir o cocinar."
            explanation="Cuando pasas de una identidad fija a hábitos observables, tus resultados mejoran desde el primer mes sin cambiar tu personalidad."
            source="Investigación sobre Money Scripts (Brad Klontz) — Psicología financiera aplicada."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Escribe una frase concreta que escuchabas a menudo sobre el dinero durante tu infancia o adolescencia.",
              "Redacta debajo una versión actualizada y equilibrada que guíe tus decisiones de este año."
            ]}
            solutionText={`Ejemplo de reencuadre:\n• Guion heredado: "El dinero cuesta mucho ganarlo, mejor gástalo hoy antes de que se vaya."\n• Versión actualizada: "Mi esfuerzo merece tanto disfrute presente dentro de un límite claro como una reserva automática que compre mi tranquilidad futura."`}
            solutionExplanation="Hacer visible en papel un guion que operaba en silencio reduce de inmediato su influencia automática."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-02" accentColor="amber" objective="Identificas y actualizas guiones emocionales heredados sobre el dinero." />

          {/* CAP 3 */}
          <h2 id="aversion-perdida" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-amber-600 shrink-0" /> 3. Aversión a la pérdida y el dolor asimétrico al ver caer una inversión
          </h2>
          <p>
            Daniel Kahneman y Amos Tversky demostraron una de las leyes más importantes de la psicología humana: el dolor emocional de perder $1,000 es aproximadamente el doble de intenso que la satisfacción de ganar $1,000. Esta <strong>aversión a la pérdida</strong> tuvo sentido evolutivo para protegernos de peligros físicos, pero en el mundo financiero nos juega dos malas pasadas opuestas: nos paraliza en efectivo perdiendo frente a la inflación o nos empuja a vender en pánico durante caídas normales del mercado.
          </p>
          <p>
            Existe un amplificador silencioso de este sesgo llamado <strong>aversión miope a la pérdida</strong>: cuanto más a menudo consultas el saldo de tus inversiones, más veces ves números en rojo y mayor es la ansiedad que sientes, aunque la tendencia de fondo sea perfectamente saludable. En un mercado bursátil diversificado, casi la mitad de los días laborables (~47 %) cierran en negativo; en cambio, si miras tus resultados una vez al trimestre o una vez al año, la proporción de periodos en positivo supera con claridad el 70 %.
          </p>
          <p>
            Reducir la frecuencia con la que consultas cotizaciones no cambia la rentabilidad matemática del activo, pero sí transforma radicalmente tu probabilidad de aguantar el plan sin sabotearlo. Separar el dinero que necesitas en los próximos tres años (siempre líquido y seguro) del capital invertido a largo plazo te permite mirar las fluctuaciones temporales como el precio normal del billete, no como una amenaza a tu sustento.
          </p>

          <ScenarioCompareCard
            title="Aversión Miope a la Pérdida: Revisar Cartera a Diario vs. Trimestralmente"
            subtitle="Exactamente la misma cartera diversificada produce experiencias emocionales opuestas según cuántas veces la miras"
            accentColor="amber"
            scenarios={[
              {
                label: "Revisión Diaria (App en portada)",
                badge: "252 disparos de estrés/año",
                tone: "rose",
                metrics: [
                  { label: "Consultas al año", value: "252 días bursátiles" },
                  { label: "Días en rojo aprox.", value: "~47 % del tiempo" },
                  { label: "Riesgo de venta emocional", value: "Muy alto" },
                ],
                summary: "Como perder duele el doble que ganar, ver caídas casi un día sí y otro no genera agotamiento y decisiones precipitadas.",
              },
              {
                label: "Revisión Trimestral Agendada",
                badge: "4 chequeos tranquilos/año",
                tone: "emerald",
                metrics: [
                  { label: "Consultas al año", value: "4 revisiones fijas" },
                  { label: "Trimestres en verde aprox.", value: "≥ 70 % históricos" },
                  { label: "Calma y adherencia", value: "Muy alta" },
                ],
                summary: "Filtras el ruido diario, respetas tu horizonte de 10–20 años y solo actúas si toca rebalancear según tus reglas.",
              },
            ]}
            takeaway="Controlar qué pantallas y notificaciones permites en tu móvil protege tu patrimonio tanto como elegir bajas comisiones."
          />

          <ProtocolCard
            title="Higiene de atención frente a la aversión a la pérdida"
            subtitle="Reduce el ruido financiero en 10 minutos para proteger tu tranquilidad"
            duration="10 min"
            intensity="Ajuste de entorno"
            accentColor="amber"
            interactive={true}
            steps={[
              {
                label: "Retira las apps de bolsa o cripto de tu pantalla principal",
                detail: "Muévelas a una carpeta secundaria o accede únicamente desde el ordenador en tus fechas de revisión.",
              },
              {
                label: "Desactiva alertas push de variaciones de precio",
                detail: "Conserva únicamente alertas operativas reales: seguridad de acceso, depósitos confirmados o vencimientos.",
              },
              {
                label: "Separa tu colchón líquido de 3–6 meses antes de invertir",
                detail: "Saber que tu alquiler y comida están cubiertos por meses elimina el miedo a necesitar vender en un mal trimestre.",
              },
              {
                label: "Fija cuatro fechas anuales en tu calendario",
                detail: "Revisa tu cartera únicamente al cierre de marzo, junio, septiembre y diciembre durante 15 minutos.",
              },
            ]}
            note="El riesgo cero absoluto no existe: o aceptas volatilidad temporal en tu capital de largo plazo o aceptas erosión segura por inflación en efectivo."
          />

          <MythVsEvidenceCard
            title="Dejar el 100 % de tus ahorros de largo plazo al 0 % para 'no arriesgar nada'"
            mythLabel="Ilusión de seguridad absoluta"
            myth="Mantener dinero que no necesitarás en 15 años parado en cuenta corriente al 0 % por miedo a ver una caída temporal del 15 % en bolsa."
            consequence="Con una inflación media del 3 % anual, $10,000 parados pierden alrededor de un 36 % de su poder adquisitivo real en quince años."
            evidenceLabel="Práctica recomendada"
            evidence="Divide el dinero por horizonte temporal: liquidez segura y remunerada para tu fondo de emergencia y metas ≤ 3 años; diversificación acorde a tu tolerancia para horizontes ≥ 10 años."
            explanation="Evitar por completo la volatilidad visible te condena a la pérdida invisible pero segura del poder de compra."
            source="Teoría Prospectiva y Aversión Miope a la Pérdida — Kahneman, Tversky y Benartzi & Thaler."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Desactiva hoy durante los próximos 30 días todas las notificaciones de variaciones de precio en apps de inversión, prensa financiera o cripto.",
              "Anota en tu calendario la próxima fecha fija trimestral en la que revisarás tus ahorros e inversiones con calma."
            ]}
            solutionText={`Regla práctica de alertas:\n• Alertas que SÍ dejas activas: seguridad de inicio de sesión, cobros con tarjeta y confirmación de transferencias.\n• Alertas que APAGAS: "El índice bajó 2 % hoy", "Acción X sube 8 %", noticias de última hora sin impacto en tu plan a 15 años.`}
            solutionExplanation="Eliminar estímulos alarmistas diarios reduce drásticamente la tentación de romper tu estrategia en el peor momento."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-03" accentColor="amber" objective="Mitigas la aversión a la pérdida reduciendo ruido diario y ajustando horizontes." />

          {/* CAP 4 */}
          <h2 id="riqueza-invisible" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-amber-600 shrink-0" /> 4. Ingresos altos frente a patrimonio real: lo visible contra lo invisible
          </h2>
          <p>
            Nuestra mente juzga el éxito económico por lo que puede ver a simple vista: un automóvil recién salido del concesionario, un reloj llamativo, una casa amplia o fotografías de hoteles en redes sociales. Sin embargo, todos esos símbolos demuestran únicamente una cosa con certeza: cuánto dinero <em>salió</em> de la cuenta bancaria de esa persona —o cuánta deuda asumió para financiarlo—, no cuánto patrimonio le queda realmente.
          </p>
          <p>
            La <strong>riqueza real es invisible</strong> por definición. Es el salario que decidiste no gastar, el fondo de emergencia que duerme tranquilo en tu cuenta remunerada, la hipoteca que se reduce mes a mes y las participaciones en fondos diversificados que nadie ve cuando caminas por la calle. Y aunque no produce aplausos inmediatos, compra el activo más valioso de todos: libertad para elegir proyectos, rechazar trabajos abusivos y dormir sin presión ante imprevistos.
          </p>
          <p>
            Dos profesionales pueden ganar exactamente $48,000 netos al año durante cinco años y terminar en universos opuestos. Si el perfil A gasta $47,000 manteniendo apariencia alta, acumula apenas $5,000 en cinco años (poco más de un mes de gastos); si el perfil B vive bien con $34,000 y aparta $14,000 al año, acumula $70,000 incluso antes de sumar intereses —más de dos años enteros de autonomía personal—.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Dimensión</th>
                  <th className="p-4 font-bold">Riqueza Aparente (Gasto visible)</th>
                  <th className="p-4 font-bold">Patrimonio Real (Riqueza invisible)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Dónde se nota</td>
                  <td className="p-4 text-slate-700">Ropa, vehículo nuevo, alquiler caro, fotos</td>
                  <td className="p-4 text-slate-700">Cuentas líquidas, ausencia de deudas, inversiones</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Efecto al perder empleo</td>
                  <td className="p-4 text-rose-700 font-semibold">Altas cuotas fijas y pánico rápido</td>
                  <td className="p-4 text-emerald-700 font-semibold">Meses o años de margen para elegir bien</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Dependencia del sueldo</td>
                  <td className="p-4 text-slate-700">Total mes a mes</td>
                  <td className="p-4 text-slate-700">Decreciente con el tiempo</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Índice de Libertad en Meses de Autonomía"
            formula="Meses de Autonomía = Liquidez Neta Disponible ÷ Gastos Mensuales Esenciales"
            variables={[
              { symbol: "Liquidez Neta", label: "Efectivo y ahorros disponibles sin penalización menos deudas de consumo vencibles." },
              { symbol: "Gastos Esenciales", label: "Coste mensual real para cubrir techo, alimentación, suministros y compromisos básicos." },
              { symbol: "Autonomía", label: "Cuántos meses podrías vivir con calma sin recibir ningún ingreso adicional." },
            ]}
            example={{
              title: "Medir tu seguridad real más allá del sueldo bruto",
              inputs: ["Liquidez neta disponible: $9,000", "Gastos mensuales esenciales: $1,500"],
              calculation: "Meses de autonomía = $9,000 ÷ $1,500 = 6.0 meses",
              result: "6 meses completos de autonomía personal y poder de decisión",
            }}
            takeaway="Subir tu índice de autonomía bajando costes fijos y acumulando reservas te hace más libre que duplicar tu gasto visible."
            accentColor="amber"
          />

          <MythVsEvidenceCard
            title="Medir tu éxito financiero comparando tu gasto visible con el de otros"
            mythLabel="Espejismo social"
            myth="Sentirte atrasado al ver conocidos que estrenan coche, móvil y viajes cada año financiándolos en cuotas largas."
            consequence="Intentas imitar un estilo de vida sostenido a crédito sacrificando tu propia tranquilidad y tus meses de autonomía."
            evidenceLabel="Práctica recomendada"
            evidence="Mide tu progreso exclusivamente contra dos indicadores privados: tu Patrimonio Neto anual y tu Índice de Autonomía en meses."
            explanation="Gastar dinero para demostrar que tienes dinero es la forma más rápida de quedarte sin dinero."
            source="Principios de riqueza acumulada frente a ingresos altos — Finanzas personales conductuales."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Calcula hoy tu Índice de Libertad en meses dividiendo tu liquidez neta actual entre tus gastos mensuales esenciales.",
              "Define qué cifra de meses de autonomía quieres alcanzar en los próximos 12 meses."
            ]}
            solutionText={`Ejemplo guiado:\n• Liquidez neta actual: $4,200 | Gastos esenciales: $1,400/mes → 3.0 meses de autonomía.\n• Meta a 12 meses: llegar a 6.0 meses ($8,400) apartando $350/mes en cuenta remunerada separada.\n• Beneficio tangible: ese número te da capacidad real para negociar mejor salario o cambiar de empleo sin angustia.`}
            solutionExplanation="Medir libertad en meses de tranquilidad te vacuna contra la comparación superficial con el gasto ajeno."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-04" accentColor="amber" objective="Mides tu salud financiera por patrimonio real y meses de autonomía." />

          {/* CAP 5 */}
          <h2 id="consumo-estatus" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600 shrink-0" /> 5. Consumo posicional y la trampa silenciosa de perseguir estatus material
          </h2>
          <p>
            Cuando alguien compra un coche de lujo o un bolso costoso buscando respeto y admiración, suele tropezar con lo que los psicólogos llaman la <strong>paradoja del estatus</strong>: los desconocidos que miran el coche casi nunca piensan en lo brillante o admirable que es el conductor; simplemente se imaginan a sí mismos al volante. Pagas decenas de miles de dólares por un reconocimiento ajeno que dura apenas tres segundos.
          </p>
          <p>
            La alternativa no es vivir con privaciones ni renunciar a las cosas buenas, sino practicar el <strong>gasto intencional</strong>: destinar presupuesto generoso a aquello que disfrutas genuinamente en privado (viajar con tu familia, buena comida, libros, deporte o comodidad diaria real) y recortar sin remordimientos todo lo que solo compras por inercia, etiqueta o comparación social.
          </p>
          <p>
            Una prueba sencilla desenmascara casi cualquier compra posicional en diez segundos: <em>"Si estuviera estrictamente prohibido contarle a nadie que lo compré o mostrarlo en redes, ¿seguiría pagando exactamente este precio?"</em>. Combinar esa pregunta con la regla 50/50 en cada ascenso salarial —mitad a calidad de vida genuina, mitad a ahorro automático— detiene en seco el <em>lifestyle creep</em>.
          </p>

          <ProtocolCard
            title="Filtro de Intencionalidad antes de compras ≥ $200"
            subtitle="Pasa cualquier compra discrecional relevante por estos 4 filtros antes de pagar"
            duration="5 min + 48 h"
            intensity="Defensa anti-estatus"
            accentColor="amber"
            interactive={true}
            steps={[
              {
                label: "Prueba de privacidad absoluta",
                detail: "Pregúntate si pagarías igual este importe si nadie fuera de tu casa pudiera verlo ni saber jamás que lo compraste.",
              },
              {
                label: "Utilidad funcional y frecuencia de uso",
                detail: "Estima cuántas veces al mes lo usarás realmente durante el próximo año (divide el precio entre usos estimados).",
              },
              {
                label: "Pago al contado sin tocar metas ni deuda",
                detail: "Confirma que sale de tu partida de ocio o Sinking Fund sin financiarse a cuotas ni reducir tu ahorro automático.",
              },
              {
                label: "Pausa de enfriamiento de 48 horas",
                detail: "Deja pasar dos noches; si al tercer día mantiene el mismo sentido para ti, disfrútalo sin culpa.",
              },
            ]}
            note="El objetivo no es gastar cero: es asegurarte de que tu dinero financie tu propia vida y no la expectativa imaginaria de terceros."
          />

          <MythVsEvidenceCard
            title="Subir tus costes fijos de prestigio tras cada ascenso o cliente grande"
            mythLabel="Trampa del lifestyle creep"
            myth="Conseguir una subida neta de +$500/mes e inmediatamente mudarte a un alquiler +$450 más caro y sumar una cuota de coche de +$250."
            consequence="Terminas trabajando más horas, con mayor responsabilidad y más asfixia financiera que antes del ascenso."
            evidenceLabel="Práctica recomendada"
            evidence="Aplica la regla 50/50 en cada aumento salarial: dedica la mitad a mejorar tu bienestar cotidiano sin atarte a cuotas eternas y envía la otra mitad a ahorro automático."
            explanation="Capturar la mitad de cada mejora de ingresos dispara tu tranquilidad a largo plazo casi sin percepción de sacrificio."
            source="Economía del consumo posicional y adaptación hedónica."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Escribe tres categorías en las que te encanta gastar conscientemente porque elevan tu bienestar real.",
              "Identifica tres categorías donde gastas por inercia, aburrimiento o comparación y decide cuánto recortarás este mes."
            ]}
            solutionText={`Ejemplo de gasto intencional:\n• SÍ invierto con alegría en: viajes cortos con familia, ingredientes frescos de calidad y gimnasio/deporte.\n• RECORTO sin pena: ropa comprada por aburrimiento, renovaciones anuales de móvil innecesarias y envíos de comida por cansancio.\n• Destino del ahorro liberado: transferencia automática a libertad futura.`}
            solutionExplanation="Un plan financiero aguanta décadas cuando protege lo que de verdad amas y poda solo lo que no te aporta valor."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Conducta y Estatus"
            question="¿Por qué suele generar menos ansiedad consultar una cartera de largo plazo de forma trimestral que cada día?"
            options={[
              "Porque la aversión a la pérdida hace que las caídas diarias frecuentes duelan el doble que las subidas equivalentes, induciendo ventas emocionales",
              "Porque los fondos prohíben consultar cotizaciones a diario",
              "Porque mirar trimestralmente cambia la rentabilidad real del mercado",
              "Porque el interés compuesto solo se calcula cada 90 días"
            ]}
            correctIndex={0}
            explanation="Correcto: menos ruido diario disminuye los impulsos provocados por la aversión a la pérdida."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-05" accentColor="amber" objective="Separas disfrute genuino de consumo posicional y proteges cada aumento salarial." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-amber-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Mapa de Sesgos Cognitivos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: presente, recencia, FOMO, confirmación, anclaje y costo hundido.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="sesgo-presente" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-amber-600 shrink-0" /> 6. Sesgo de presente y descuento hiperbólico: por qué cuesta pensar en el año 20
          </h2>
          <p>
            Estudios de neuroimagen han observado un detalle revelador: cuando imaginamos a nuestro "yo dentro de veinte años", el cerebro activa regiones muy parecidas a las que usa al pensar en un completo desconocido. Por culpa de este <strong>sesgo de presente</strong> (o descuento hiperbólico), una gratificación pequeña hoy —un pedido de $100 o una compra menor— nos parece emocionalmente más real y urgente que una tranquilidad financiera enorme dentro de dos décadas.
          </p>
          <p>
            El precio oculto de esta miopía temporal es gigantesco porque el interés compuesto hace la mayor parte de su trabajo en los últimos años. Destinar apenas $100 mensuales a un 6 % anual orientativo produce unos $16,388 en 10 años, salta hasta $46,204 en 20 años y supera los $100,452 en 30 años (habiendo aportado solo $36,000 de tu bolsillo). Cada año que pospones empezar esperando "ganar más adelante" le roba al futuro precisamente el tramo más productivo de la curva.
          </p>
          <p>
            Para vencer el sesgo de presente funciona mucho mejor construir <strong>puentes cercanos</strong> que depender de metas abstractas a treinta años: combina tu transferencia automática de largo plazo con hitos visibles de 12 meses ("completar mi fondo tranquilidad de este año") y usa el simulador interactivo de abajo para hacer tangible hoy el coste real de la procrastinación y los gastos hormiga.
          </p>

          <FinanceCalculatorCard
            mode="compound"
            title="Simulador del Coste Real de la Procrastinación y Gastos Hormiga"
            subtitle="Comprueba cuánto capital real pierdes al posponer un aporte modesto ($100/mes) o al dejar escapar pequeños gastos recurrentes durante 10, 20 o 30 años."
            accentColor="amber"
            defaults={{ initial: 0, monthly: 100, years: 20, nominalRate: 6, inflation: 2.5, ter: 0.2 }}
          />

          <MythVsEvidenceCard
            title="Posponer el ahorro diciendo 'empezaré fuerte cuando gane más en cinco años'"
            mythLabel="Procrastinación costosa"
            myth="Creer que ahorrar $80 o $100 hoy apenas mueve la aguja y que será mejor esperar a los 40 años para aportar el doble cada mes."
            consequence="Por el crecimiento exponencial del tiempo, retrasar diez años el inicio obliga a aportar más del doble mensual para alcanzar la misma meta final."
            evidenceLabel="Práctica recomendada"
            evidence="Empieza hoy mismo aunque sea con un 5–10 % automático de tu ingreso neto para poner el reloj del interés compuesto y el hábito a trabajar primero."
            explanation="Un monto modesto iniciado temprano vence en esfuerzo y flexibilidad a grandes aportes tardíos, y prepara el sistema para cuando crezcan tus ingresos."
            source="Descuento hiperbólico e impacto del horizonte temporal — Behavioral Economics Guide."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "En el simulador interactivo de este capítulo, compara el resultado real de aportar $150/mes durante 25 años frente a esperar 8 años y aportar lo mismo durante 17 años.",
              "Anota un gasto hormiga concreto de $60–$100/mes que puedas redirigir desde tu próximo cobro."
            ]}
            solutionText={`Contraste orientativo al 6 % anual (inflación 2.5 %):\n• 25 años aportando $150/mes: aportas $45,000 y superas los $100,000 nominales.\n• Empezar 8 años tarde (17 años): aportas $30,600 pero el capital final se reduce casi a la mitad (~$52,000).\n• Conclusión: los primeros años son los más valiosos aunque la cuota inicial parezca pequeña.`}
            solutionExplanation="Hacer visible el efecto del tiempo convierte un sacrificio lejano en una decisión concreta y motivadora hoy."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-06" accentColor="amber" objective="Vences el sesgo de presente con automatismos desde montos tempranos." />

          {/* CAP 7 */}
          <h2 id="sesgo-recencia-fomo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-amber-600 shrink-0" /> 7. Sesgo de recencia y FOMO: comprar euforia tras subidas y vender en pánico
          </h2>
          <p>
            El <strong>sesgo de recencia</strong> lleva a nuestro cerebro a proyectar indefinidamente lo que ocurrió en los últimos meses. Si un sector tecnológico, una acción individual o un token ha subido un 80 % este semestre, empezamos a asumir que seguirá subiendo para siempre; y si la bolsa cae un 20 %, sentimos que jamás volverá a recuperarse. Esa extrapolación del pasado reciente es el motor que alimenta casi todas las burbujas financieras.
          </p>
          <p>
            Cuando a la recencia se suma la conversación constante de conocidos y redes presumiendo ganancias rápidas, aparece el <strong>FOMO</strong> (<em>Fear of Missing Out</em>): una mezcla de ansiedad y prisa por entrar antes de "perder el tren". El ciclo emocional se repite década tras década: escepticismo durante la subida silenciosa, euforia tardía justo cerca de máximos y venta en pánico tras una corrección del 30–50 % jurando no volver a invertir nunca.
          </p>
          <p>
            Neutralizar este ciclo exige una regla tomada en frío: la <strong>pausa obligatoria de 72 horas</strong> ante cualquier supuesta "oportunidad urgente". Ninguna inversión seria y legítima desaparece por leer su documentación completa tres días más tarde. Y si aun así deseas explorar tendencias puntuales por curiosidad, acota ese experimento a un máximo del 5 % de tu capital invertido sin tocar jamás tu núcleo diversificado ni tu fondo de emergencia.
          </p>

          <ProtocolCard
            title="Regla Anti-FOMO de 72 Horas ante 'oportunidades urgentes'"
            subtitle="Activa este freno automático cada vez que sientas prisa por comprar un activo de moda"
            duration="72 horas"
            intensity="Freno de euforia"
            accentColor="amber"
            interactive={true}
            steps={[
              {
                label: "Declara una pausa obligatoria de 3 días naturales",
                detail: "Anota el activo y el motivo que te atrajo hoy, cierra el bróker y prohíbete ejecutar la orden antes de 72 horas.",
                cue: "Si alguien te presiona con 'entra hoy o te quedas fuera', es casi siempre una señal de alerta roja.",
              },
              {
                label: "Lee la documentación real, comisiones y caídas históricas",
                detail: "Comprueba cómo se comportó ese activo o sector en el último mercado bajista, no solo en los últimos seis meses.",
              },
              {
                label: "Verifica el origen del capital",
                detail: "Asegúrate de que el dinero NO sale de tu fondo de emergencia, de Sinking Funds ni de dinero necesario en los próximos 5 años.",
              },
              {
                label: "Aplica el límite máximo del 5 % ('caja curiosidad')",
                detail: "Si tras 72 horas decides seguir adelante, restringe la apuesta a ≤ 5 % de tu cartera invertida dejando intacto el 95 % central.",
              },
            ]}
            note="Aportar la misma cantidad cada mes a tu estrategia diversificada sin perseguir titulares vence históricamente a saltar de moda en moda."
          />

          <MythVsEvidenceCard
            title="Romper tu estrategia diversificada para perseguir el activo viral del trimestre"
            mythLabel="Trampa del FOMO"
            myth="Retirar dinero de tu fondo de emergencia o vender fondos diversificados para comprar el activo de moda que acaba de subir un 300 %."
            consequence="Entras cuando las expectativas ya están infladas al máximo y asumes caídas severas con dinero que no podías permitirte perder."
            evidenceLabel="Práctica recomendada"
            evidence="Mantén aportes periódicos constantes en tu plan principal y, si deseas explorar sectores específicos, limita la exposición a un máximo del 5 % del capital invertido."
            explanation="Acotar la curiosidad protege tu estabilidad vital frente a la corrección casi inevitable de toda euforia mediática."
            source="Estudios de brecha de rentabilidad del inversor (Behavior Gap — Morningstar / DALBAR)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Recuerda dos modas financieras populares de los últimos cinco años que parecían 'imparables' en titulares y comprueba qué ocurrió después con ellas.",
              "Escribe esos dos ejemplos en tus notas financieras como recordatorio para la próxima vez que sientas urgencia por entrar tarde en una subida."
            ]}
            solutionText={`Cómo te protege tu diario histórico:\n• Ejemplo tipo: empresas sin beneficios multiplicando su precio en 6 meses o tokens promocionados en redes que perdieron 70–90 % tras el pico de euforia.\n• Regla resultante: cuando todo el mundo habla de un activo en reuniones familiares, el riesgo suele ser máximo, no mínimo.`}
            solutionExplanation="La memoria financiera colectiva es muy corta; guardar tus propios ejemplos históricos te vacuna ante la siguiente ola de euforia."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-07" accentColor="amber" objective="Detectas euforias recientes y bloqueas el FOMO con regla de espera." />

          {/* CAP 8 */}
          <h2 id="confirmacion-manada" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 8. Sesgo de confirmación y efecto manada en redes, grupos y noticias
          </h2>
          <p>
            Cuando en el fondo ya tenemos ganas de hacer una compra cara o de invertir en una idea emocionante, nuestro cerebro deja de actuar como un juez imparcial y se convierte en un abogado defensor. Buscamos vídeos, foros y comentarios que confirmen nuestra tesis e ignoramos o descartamos cualquier advertencia técnica incómoda. A este mecanismo se le conoce como <strong>sesgo de confirmación</strong>, y los algoritmos de redes sociales lo amplifican sirviéndonos sin parar más contenido que nos da la razón.
          </p>
          <p>
            Junto a él opera el <strong>efecto manada</strong> reforzado por el sesgo de supervivencia: en grupos de mensajería y redes sociales la gente publica con orgullo sus aciertos y capturas en verde, pero casi nadie publica las cuatro operaciones perdedoras anteriores ni las comisiones pagadas. Concluir que una estrategia funciona solo porque un grupo numeroso habla bien de ella es confundir popularidad con evidencia.
          </p>
          <p>
            El antídoto más eficaz antes de cualquier decisión superior a $1,000 consiste en ejercer deliberadamente de <strong>abogado del diablo</strong>: obligarte a escribir tres motivos sólidos por los que esa decisión podría salir mal, comprobar qué incentivo económico tiene quien te la recomienda y definir de antemano cuál es la pérdida máxima asumible sin dañar tu estabilidad mensual.
          </p>

          <EditorialTemplateCard
            title="Ficha de Abogado del Diablo (antes de decisiones ≥ $1,000)"
            category="Pensamiento Crítico"
            accentColor="amber"
            template={`EVALUACIÓN EQUILIBRADA — DECISIÓN: __________________________
Importe comprometido: $______  | Fecha: ____ / ____ / 2026

1. TESIS A FAVOR (solo hechos y datos verificables):
   • Dato 1: ________________________________________________
   • Dato 2: ________________________________________________

2. TRES MOTIVOS CONCRETOS POR LOS QUE PUEDE FALLAR (obligatorio):
   • Riesgo 1 (ej. sobrecoste / iliquidez): _________________
   • Riesgo 2 (ej. comisiones / regulación): ________________
   • Riesgo 3 (ej. sobrevaloración / error propio): _________

3. AUDITORÍA DE INCENTIVOS:
   • ¿Cómo gana dinero quien me recomienda esto? (comisión, curso, referido, publicidad): _______________________________

4. PLAN SI SALE MAL:
   • Si pierdo el 30–50 % o el proyecto falla, ¿afecta a mi alquiler, comida o fondo de emergencia? [ ] Sí (DESCARTAR)  [ ] No`}
            usageTip="Si no logras escribir al menos tres riesgos concretos y creíbles sobre una inversión o compra importante, es señal inequívoca de que aún no la entiendes lo suficiente para poner tu dinero ahí."
          />

          <MythVsEvidenceCard
            title="Seguir consejos de inversión basados en capturas de pantalla en redes"
            mythLabel="Conflicto de incentivos"
            myth="Confiar tu ahorro a recomendaciones de perfiles que muestran capturas diarias de ganancias rápidas y venden acceso a grupos privados o enlaces de referido."
            consequence="Las capturas pueden editarse en segundos o mostrar una única operación ganadora ocultando nueve pérdidas, mientras el emisor cobra comisiones ganes o pierdas."
            evidenceLabel="Práctica recomendada"
            evidence="Prioriza fuentes educativas transparentes que expliquen riesgos reales, comisiones totales, fiscalidad y probabilidades históricas, y pregunta siempre cómo gana dinero quien recomienda."
            explanation="Alinear incentivos antes de escuchar un consejo elimina la inmensa mayoría de fraudes y malas decisiones por manada."
            source="Guía de prevención de sesgos y conflictos de interés — CNMV / Finanzas para Todos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Elige una compra importante o decisión de inversión que estés considerando este trimestre y completa la Ficha de Abogado del Diablo escribiendo obligatoriamente tres argumentos serios en contra.",
              "Anota qué incentivo económico tiene la persona, empresa o canal donde conociste esa opción."
            ]}
            solutionText={`Criterio de validación rápida:\n• Si tras escribir los 3 riesgos ves que son manejables y no comprometen tu colchón, la decisión sale fortalecida.\n• Si descubres que desconoces comisiones, liquidez o escenarios adversos, pausa la decisión hasta investigar fuentes independientes.`}
            solutionExplanation="Obligarte a mirar las dos caras de la moneda desactiva el sesgo de confirmación antes de comprometer capital."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-08" accentColor="amber" objective="Neutralizas sesgo de confirmación y manada buscando argumentos contrarios." />

          {/* CAP 9 */}
          <h2 id="anclaje-contabilidad-mental" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600 shrink-0" /> 9. Efecto anclaje, precios psicológicos y contabilidad mental
          </h2>
          <p>
            El comercio minorista y los mercados financieros explotan a diario el <strong>efecto anclaje</strong>: la tendencia mental a tomar como referencia la primera cifra que vemos aunque sea arbitraria. Cuando una tienda muestra una etiqueta tachada de "antes $400, hoy $240", tu atención queda anclada en los $160 de "ahorro" imaginario y olvida lo único real: que estás gastando $240 en un artículo que quizá ni siquiera planeabas comprar ayer.
          </p>
          <p>
            En inversión ocurre exactamente lo mismo con el precio al que compraste un activo o con su máximo histórico pasado: decirte "esta acción está barata porque hace un año valía $100 y hoy vale $50" ignora por completo si el negocio empeoró de forma permanente. La pregunta correcta nunca mira hacia atrás, sino hacia el presente: <em>"Si hoy tuviera ese efectivo libre en mi cuenta, ¿compraría esto a su precio actual?"</em>.
          </p>
          <p>
            Un sesgo primo del anclaje es la <strong>contabilidad mental</strong>, descrita por Richard Thaler: tratamos un dólar distinto según la etiqueta de origen que le ponemos. Cuidamos con celo cada billete de la nómina mensual, pero malgastamos con facilidad una devolución fiscal, un bono o dinero obtenido vendiendo algo usado como si fuera "dinero gratis". Unificar todo ingreso extraordinario bajo una regla escrita previa —por ejemplo, 70 % a metas/deuda y 30 % a disfrute— devuelve coherencia a cada moneda que entra en casa.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Trampa cognitiva</th>
                  <th className="p-4 font-bold">Cómo aparece en la práctica</th>
                  <th className="p-4 font-bold">Antídoto operativo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Anclaje de oferta</td>
                  <td className="p-4 text-slate-700">"50 % DTO solo hoy" → compras algo sin uso</td>
                  <td className="p-4 text-slate-700">Solo aplicar descuento si ya estaba en tu lista hace 15 días</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Anclaje de precio compra</td>
                  <td className="p-4 text-slate-700">"Pagué $100 por esa acción, no vendo hasta $100"</td>
                  <td className="p-4 text-slate-700">Preguntar: "¿Compraría esto hoy con efectivo a este precio?"</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Contabilidad mental</td>
                  <td className="p-4 text-slate-700">Malgastar devolución fiscal como "dinero gratis"</td>
                  <td className="p-4 text-slate-700">Todo ingreso extra entra a tu misma regla de reparto (ej. 70 % meta)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Regla Uniforme 70/30 para Ingresos Extraordinarios"
            formula="Meta / Deuda = Ingreso Extra × 70 %   |   Disfrute Consciente = Ingreso Extra × 30 %"
            variables={[
              { symbol: "Ingreso Extra", label: "Bono laboral, paga doble, devolución de impuestos, venta de artículos o pequeña herencia." },
              { symbol: "70 % Meta", label: "Se envía el mismo día a liquidar deuda cara, completar colchón o reforzar inversión." },
              { symbol: "30 % Disfrute", label: "Margen explícito para celebrar conscientemente sin sabotear tu progreso anual." },
            ]}
            example={{
              title: "Aplicar la regla ante un reintegro o bono neto de $1,200",
              inputs: ["Ingreso extraordinario neto: $1,200"],
              calculation: "Destino a deuda / fondo / inversión = $1,200 × 70 % = $840\nDestino a disfrute sin culpa = $1,200 × 30 % = $360",
              result: "$840 fortalecen tu patrimonio + $360 se disfrutan hoy",
            }}
            takeaway="Todo dinero tiene exactamente el mismo poder de compra sin importar si llegó por nómina, bono o devolución fiscal."
            accentColor="amber"
          />

          <MythVsEvidenceCard
            title="Comprar cosas que no necesitabas solo porque están en Black Friday o rebajas"
            mythLabel="Ahorro ilusorio"
            myth="Volver a casa satisfecho pensando 'me ahorré $80 en una chaqueta de $120 que tenía un 40 % de descuento' aunque ni la necesitabas."
            consequence="No ahorraste $80: tu cuenta bancaria tiene exactamente $120 menos y tu armario suma un objeto más con poco uso."
            evidenceLabel="Práctica recomendada"
            evidence="Cierra una lista de compras necesarias 30 días antes de las rebajas y busca descuentos exclusivamente en artículos que ya ibas a comprar de todas formas."
            explanation="El único descuento real del 100 % consiste en no comprar aquello que no aporta valor genuino a tu vida."
            source="Efecto anclaje y contabilidad mental — Richard Thaler (Misbehaving)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Define hoy por escrito qué porcentaje exacto (por ejemplo 70/30 o 60/40) aplicarás a cualquier ingreso extraordinario que recibas este año.",
              "Crea una nota llamada 'Lista cerrada para rebajas' donde solo entren artículos realmente necesarios con al menos 15 días de antelación."
            ]}
            solutionText={`Regla escrita anti-contabilidad mental:\n"Cada bono, devolución de impuestos o venta de segunda mano superior a $100 se divide el mismo día del ingreso: 70 % a mi meta financiera prioritaria y 30 % a disfrute libre."`}
            solutionExplanation="Decidir la proporción en frío antes de ver el dinero en cuenta neutraliza la tentación de gastarlo como si no contara."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-09" accentColor="amber" objective="Reconoces precios ancla y unificas el valor de cada euro ingresado." />

          {/* CAP 10 */}
          <h2 id="costo-hundido" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-amber-600 shrink-0" /> 10. Falacia del costo hundido: por qué aguantamos activos o gastos perdedores
          </h2>
          <p>
            Nuestro ego detesta admitir en voz alta que una inversión, un proyecto o una compra costosa salió mal. Para evitar ese pequeño golpe emocional, caemos en la <strong>falacia del costo hundido</strong>: seguimos inyectando dinero bueno, meses de tiempo o cuotas adicionales detrás de dinero irrecuperable simplemente por todo lo que ya pusimos en el pasado.
          </p>
          <p>
            Esta trampa aparece por todas partes en la vida cotidiana: mantener durante años una acción de una empresa deteriorada esperando "recuperar al menos el precio al que compré", seguir pagando un software o gimnasio que ya no te encaja porque pagaste matrícula, o sostener un negocio secundario ruinoso por orgullo. En todos los casos el mercado ignora por completo tu precio de entrada y tu pasado; solo importa qué rinde mejor tu dinero y tu tiempo desde hoy hacia adelante.
          </p>
          <p>
            Para romper este bloqueo emocional existe un filtro infalible llamado la <strong>Prueba de Pizarra Limpia</strong>: imagina que hoy mismo vendieras o cancelaras esa posición y tuvieras su valor actual ($1,800, por ejemplo) en efectivo sobre la mesa. Si con ese efectivo libre <em>no volverías a comprar exactamente lo mismo hoy</em>, mantenerlo solo por esperar a "empatar" te está costando años de oportunidad.
          </p>

          <ProtocolCard
            title="La Prueba de Pizarra Limpia en 4 pasos"
            subtitle="Aplica este filtro a inversiones estancadas, suscripciones heredadas o proyectos que ya no encajan"
            duration="15 min"
            intensity="Desbloqueo racional"
            accentColor="amber"
            interactive={true}
            steps={[
              {
                label: "Tapa mentalmente el precio o tiempo invertido en el pasado",
                detail: "Reconoce que el dinero ya gastado es irrecuperable tomes la decisión que tomes hoy.",
              },
              {
                label: "Anota el valor actual real y el coste futuro de mantenerlo",
                detail: "Mira cuánto vale hoy el activo (ejemplo: $1,800) o cuántas horas y cuotas adicionales te exigirá seguir dentro.",
              },
              {
                label: "Haz la pregunta decisiva de pizarra limpia",
                detail: "Si hoy tuvieras esos $1,800 líquidos en tu cuenta, ¿elegirías comprar exactamente esto frente a todas tus demás opciones?",
                cue: "Si la respuesta honesta es 'no', el único motivo que te retiene es el ego del pasado.",
              },
              {
                label: "Ejecuta una salida ordenada y anota el aprendizaje",
                detail: "Reasigna el capital a tu plan principal (valorando implicaciones fiscales si aplica) y registra qué regla mejorarás la próxima vez.",
              },
            ]}
            note="Cerrar a tiempo un error no es fracasar: es liberar capital, tiempo y atención mental para opciones más sanas."
          />

          <MythVsEvidenceCard
            title="Mantener años un activo hundido solo para no 'materializar la pérdida'"
            mythLabel="Sesgo de disposición"
            myth="Repetirte 'mientras no venda no he perdido nada; esperaré a que vuelva al precio que pagué en 2021 para salir sin pérdidas'."
            consequence="La pérdida de valor ya ocurrió en el mercado; esperar años a empatar en un negocio roto te hace perder el coste de oportunidad de activos sanos."
            evidenceLabel="Práctica recomendada"
            evidence="Evalúa toda posición periódicamente con la Prueba de Pizarra Limpia: conserva únicamente aquello que volverías a comprar hoy con fundamentos vigentes."
            explanation="Mirar hacia adelante en lugar de anclarte a un recibo antiguo permite que tu capital vuelva a crecer cuanto antes."
            source="Falacia del costo hundido y efecto disposición — Finanzas conductuales."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Revisa tus suscripciones anuales, cursos a medias, objetos acumulados o inversiones heredadas y somete cada uno a la Prueba de Pizarra Limpia.",
              "Elige un único costo hundido que puedas cerrar, vender o cancelar esta misma semana."
            ]}
            solutionText={`Ejemplo práctico de reasignación:\n• Activo o compromiso revisado: suscripción o posición estancada con valor actual de $600 que ya no elegirías hoy.\n• Decisión: cerrar/vender de forma ordenada y mover los $600 a tu fondo de emergencia o cartera indexada principal.\n• Resultado inmediato: recuperas claridad mental y pones ese recurso a trabajar a tu favor.`}
            solutionExplanation="Desprenderte de decisiones antiguas que ya no te representan libera tanto dinero como energía mental."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Sesgos Cognitivos"
            question="¿En qué consiste la 'Prueba de Pizarra Limpia' para vencer la falacia del costo hundido?"
            options={[
              "Preguntarte si, teniendo hoy ese dinero en efectivo, volverías a comprar ese mismo activo o servicio al precio actual",
              "Esperar obligatoriamente a recuperar tu precio inicial de compra antes de vender",
              "Prohibir las rebajas y descuentos todo el año",
              "Guardar los ingresos extra en una caja física aparte"
            ]}
            correctIndex={0}
            explanation="Correcto: evaluar la decisión desde cero hoy elimina el apego al dinero irrecuperable del pasado."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-10" accentColor="amber" objective="Detectas costos hundidos y reasignas recursos mirando al futuro." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-amber-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Arquitectura de Tranquilidad</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: definir 'suficiente', planes razonables, margen de seguridad y pareja.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="definir-suficiente" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-amber-600 shrink-0" /> 11. Definir tu propio 'suficiente' para dejar de mover la línea de meta
          </h2>
          <p>
            La habilidad financiera más difícil de entrenar no es ganar más dinero, sino lograr que la línea de meta deje de desplazarse hacia adelante cada vez que alcanzas un objetivo. Si tus expectativas crecen al mismo ritmo que tus ingresos —comparándote siempre con el siguiente escalón social—, puedes acumular cifras importantes y sentir exactamente la misma insatisfacción que cuando empezabas.
          </p>
          <p>
            Definir conscientemente tu propio <strong>"Número Suficiente"</strong> pone fin a esa carrera interminable. Se trata de calcular cuánto dinero neto mensual necesitas realmente para llevar una vida digna, cómoda y plena: vivienda agradable, buena alimentación, salud cubierta, margen para viajar o disfrutar tus aficiones y capacidad de ser generoso con los tuyos, sin lujos vacíos ni privaciones extremas.
          </p>
          <p>
            Conocer esa cifra concreta produce dos efectos liberadores casi de inmediato. Primero, suele ser mucho más alcanzable de lo que imagina la ansiedad sin números. Segundo, te recuerda la regla de oro de la prudencia: <em>jamás arriesgues lo que ya tienes y necesitas para intentar conseguir dinero extra que no necesitas</em>. Una vez cubiertas seguridad, salud y estabilidad, ganar control sobre tu tiempo aporta mucho más bienestar que añadir un cero innecesario.
          </p>

          <FormulaCard
            title="Cálculo de tu 'Número Suficiente' Mensual y Anual"
            formula="Suficiente Mensual = Vivienda y Suministros + Alimentación y Salud + Transporte/Obligaciones + Ocio y Generosidad"
            variables={[
              { symbol: "Vivienda", label: "Alquiler o cuota cómoda + suministros y mantenimiento en un entorno tranquilo." },
              { symbol: "Salud y Comida", label: "Alimentación nutritiva en casa, seguro o prevención médica y bienestar físico." },
              { symbol: "Ocio y Generosidad", label: "Viajes, aficiones genuinas, regalos y apoyo a seres queridos sin excesos posicionales." },
            ]}
            example={{
              title: "Presupuesto concreto de una vida tranquila y equilibrada",
              inputs: ["Vivienda y suministros: $800", "Alimentación y salud: $450", "Transporte y obligaciones: $250", "Ocio, viajes y generosidad: $400"],
              calculation: "Suficiente mensual = $800 + $450 + $250 + $400 = $1,900/mes\nSuficiente anual = $1,900 × 12 = $22,800/año",
              result: "$1,900 netos/mes ($22,800/año) financian tu vida tranquila",
            }}
            takeaway="Cuando conoces el coste real de tu bienestar, dejas de sacrificar salud, tiempo y tranquilidad por metas ajenas."
            accentColor="amber"
          />

          <MythVsEvidenceCard
            title="Asumir riesgos extremos después de haber alcanzado estabilidad suficiente"
            mythLabel="Codicia asimétrica"
            myth="Apostar ahorros esenciales con apalancamiento o aceptar jornadas agotadoras interminables para intentar doblar rápido un patrimonio que ya te daba tranquilidad."
            consequence="Si sale mal pierdes años de calma, salud o relaciones por intentar conseguir un excedente marginal que apenas habría mejorado tu día a día."
            evidenceLabel="Práctica recomendada"
            evidence="Traza una línea roja no negociable: nunca arriesgues tu colchón básico, tu salud, tu reputación ni tu estabilidad familiar por dinero no indispensable."
            explanation="Proteger tu suelo de tranquilidad importa siempre infinitamente más que intentar exprimir el último punto de techo."
            source="Principio de suficiencia y utilidad marginal del ingreso — Psicología económica."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Calcula en papel tu propio 'Número Suficiente' mensual sumando las cuatro categorías anteriores de forma honesta.",
              "Escribe tres cosas no negociables que nunca sacrificarías por ganar un 20 % adicional (por ejemplo: sueño, tardes con tu familia o tranquilidad sin deudas)."
            ]}
            solutionText={`Reflexión orientativa:\n• Al poner cifras reales a una vida plena, descubres si estás persiguiendo dinero por necesidad real o por inercia comparativa.\n• Tus tres líneas rojas actúan como filtro inmediato ante ofertas laborales, negocios o inversiones demasiado arriesgadas.`}
            solutionExplanation="Definir un techo consciente para tus deseos convierte el estrés competitivo en claridad y foco."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-11" accentColor="amber" objective="Estableces un umbral claro de suficiencia que protege tu tiempo y calma." />

          {/* CAP 12 */}
          <h2 id="razonable-vs-racional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-amber-600 shrink-0" /> 12. Plan razonable frente a plan estrictamente racional: la prueba de la almohada
          </h2>
          <p>
            Los libros técnicos suelen diseñar planes estrictamente racionales como si los seres humanos fuéramos hojas de cálculo sin emociones: invertir el 100 % en renta variable, mantener deuda hipotecaria máxima para arbitrar tipos de interés o recortar cada gasto de ocio al mínimo posible. En teoría esas decisiones maximizan la rentabilidad esperada; en la práctica, fracasan con estrépito en cuanto llega una crisis real y la persona abandona el plan en el peor momento.
          </p>
          <p>
            Un plan <strong>razonable</strong> acepta una verdad sencilla: somos personas con miedos, familia, días malos y necesidad de dormir tranquilos. Cambiar una cartera del 100 % renta variable a una combinación más serena (por ejemplo 75 % renta variable y 25 % renta fija o liquidez), o amortizar antes una deuda aunque el tipo sea bajo para ganar paz mental, reduce ligeramente el retorno teórico pero multiplica tu probabilidad de mantener el rumbo durante veinte años.
          </p>
          <p>
            Para calibrar tu propio punto de equilibrio antes de que llegue la tormenta aplica la <strong>Prueba de la Almohada</strong>: calcula en dólares o euros reales cuánto bajaría temporalmente tu cartera durante una crisis bursátil severa del −40 % en bolsa. Si mirar esa cifra te quita el sueño hoy en calma, significa que llevas más riesgo del que tu psicología tolera.
          </p>

          <ScenarioCompareCard
            title="Plan 'Óptimo' Abandonado en Crisis vs. Plan 'Razonable' Sostenido 20 Años"
            subtitle="El único rendimiento que cobra tu bolsillo es el del plan que logras aguantar sin vender en pánico"
            accentColor="amber"
            scenarios={[
              {
                label: "Plan 'Óptimo' 100 % Volátil",
                badge: "Abandonado en año 4",
                tone: "rose",
                metrics: [
                  { label: "Estrés en crisis (−40 %)", value: "Insoportable" },
                  { label: "Conducta real", value: "Vende en mínimos por pánico" },
                  { label: "Resultado real ejemplo", value: "$18,000 (bloqueado años)" },
                ],
                summary: "Ganar +1 % teórico sobre el papel no sirve de nada si el miedo te expulsa del mercado justo cuando los precios están rebajados.",
              },
              {
                label: "Plan Razonable (ej. 75 % RV / 25 % RF)",
                badge: "+$77,000 a favor",
                tone: "emerald",
                metrics: [
                  { label: "Prueba de la almohada", value: "Superada con calma" },
                  { label: "Conducta real", value: "Mantiene aportes 20 años" },
                  { label: "Resultado real ejemplo", value: "$95,000 constantes" },
                ],
                summary: "Un diseño ligeramente más conservador que te deja dormir bien permite que el interés compuesto trabaje durante dos décadas enteras.",
              },
            ]}
            takeaway="No busques la asignación con mayor rentabilidad histórica en un gráfico; busca la asignación más rentable que seas capaz de sostener en una recesión."
          />

          <FormulaCard
            title="Prueba de la Almohada: Caída Temporal Estimada en Crisis"
            formula="Bajada Temporal Estimada = Cartera Total × (% Renta Variable) × 0.40"
            variables={[
              { symbol: "Cartera Total", label: "Valor total actual o futuro previsto de tu capital invertido." },
              { symbol: "% Renta Variable", label: "Proporción invertida en acciones o ETFs bursátiles (ej. 80 % = 0.80)." },
              { symbol: "0.40 (−40 %)", label: "Escenario histórico realista de caída bursátil severa temporal en una recesión fuerte." },
            ]}
            example={{
              title: "Simular una crisis severa sobre una cartera de $30,000 al 80 % RV",
              inputs: ["Cartera total: $30,000", "Renta variable: 80 % ($24,000)", "Caída severa referencia: −40 %"],
              calculation: "Bajada temporal estimada = $30,000 × 0.80 × 0.40 = $9,600",
              result: "Verías −$9,600 temporales en pantalla sin que tu plan haya fallado",
            }}
            takeaway="Traducir porcentajes abstractos a dinero real te permite ajustar tu porcentaje de liquidez y renta fija antes de que llegue la caída."
            accentColor="amber"
          />

          <MythVsEvidenceCard
            title="Copiar la cartera agresiva de otra persona por su mayor rentabilidad media"
            mythLabel="Riesgo prestado"
            myth="Replicar una asignación 100 % volátil que viste en internet teniendo ingresos inestables, pocos ahorros líquidos o hijos a cargo."
            consequence="Cuando coincide una recesión fuerte con un bache laboral, te ves obligado a liquidar inversiones con fuertes pérdidas para pagar facturas."
            evidenceLabel="Práctica recomendada"
            evidence="Calibra tu porcentaje de renta variable, renta fija y liquidez según tu propia estabilidad laboral, horizonte y resultado honesto en la Prueba de la Almohada."
            explanation="La tolerancia real al riesgo es estrictamente personal y cambia según tu etapa de vida."
            source="Adecuación de perfiles de riesgo y finanzas razonables — Morgan Housel / Economía conductual."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Aplica la fórmula de la Prueba de la Almohada sobre el importe que tienes o planeas invertir en los próximos 3 años.",
              "Responde con total honestidad: si vieras esa cifra exacta en negativo durante nueve meses seguidos, ¿seguirías aportando tranquilo o sentirías urgencia por vender?"
            ]}
            solutionText={`Cómo calibrar tu respuesta:\n• Si sientes urgencia por vender → reduce tu peso en renta variable en bloques de 10–15 % (por ejemplo de 80 % a 60–65 %) y refuerza tu colchón líquido hasta que la cifra temporal te resulte soportable.\n• Calibrar en tiempos tranquilos evita errores irreversibles durante una tormenta.`}
            solutionExplanation="Conocer tu umbral real de dolor financiero antes de invertir es el mejor seguro contra las ventas en pánico."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-12" accentColor="amber" objective="Eliges planes realistas que aguantan tu psicología en ciclos adversos." />

          {/* CAP 13 */}
          <h2 id="margen-seguridad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-amber-600 shrink-0" /> 13. Margen de seguridad, riesgo de cola y sobrevivir a errores inevitables
          </h2>
          <p>
            La parte más importante de cualquier plan financiero consiste en planificar qué ocurre cuando el plan no sale como esperabas. Los imprevistos serios rara vez piden turno ni llegan de uno en uno: un despido, una enfermedad familiar o la pérdida de tu cliente principal suelen coincidir precisamente con periodos económicos difíciles. A esos eventos infrecuentes pero de impacto severo se los conoce como <strong>riesgos de cola</strong> (<em>tail risk</em>).
          </p>
          <p>
            El antídoto de ingeniería frente a la incertidumbre se llama <strong>margen de seguridad</strong>: construir tu vida y tus finanzas con holgura deliberada para poder equivocarte en tus previsiones y seguir completamente a flote. En la práctica significa presupuestar tus ingresos freelance sobre el 75 % de un año bueno en vez del 100 %, calcular planes de largo plazo asumiendo un 5 % conservador en lugar de un 10 % optimista y mantener tus compromisos fijos por debajo del 50–55 % de tu ingreso neto.
          </p>
          <p>
            Sobrevivir sin ser obligado a liquidar tus activos en el peor momento es el verdadero superpoder financiero. Un margen de seguridad amplio —colchón líquido de seis meses, seguros esenciales bien contratados, cero deuda cara y ausencia de puntos únicos de fallo— transforma posibles catástrofes en simples contratiempos manejables.
          </p>

          <ProtocolCard
            title="Auditoría de Margen de Seguridad y Puntos Únicos de Fallo"
            subtitle="Refuerza estos 4 pilares para que ningún imprevisto rompa tu trayectoria"
            duration="25 min"
            intensity="Blindaje estructural"
            accentColor="amber"
            interactive={true}
            steps={[
              {
                label: "Usa supuestos conservadores en tus cálculos",
                detail: "Proyecta inversiones con retornos prudentes (5–6 % nominal, ~3–4 % real) e ingresos variables sobre el 75 % de tus meses buenos.",
              },
              {
                label: "Mantén tus gastos fijos esenciales ≤ 50–55 %",
                detail: "Evita hipotecas, alquileres o cuotas de coche que te obliguen a que todo salga perfecto los 12 meses del año.",
              },
              {
                label: "Blindaje de liquidez y seguros esenciales",
                detail: "Asegura tu fondo de emergencia de 6 meses y verifica coberturas críticas (salud, hogar, responsabilidad civil o incapacidad según tu caso).",
              },
              {
                label: "Elimina puntos únicos de fallo en tus ingresos",
                detail: "Si el 90 % de tus ingresos depende de un solo cliente o habilidad obsoleta, prioriza diversificar fuentes antes de asumir nuevas deudas.",
                cue: "Eliminar riesgos de ruina precede siempre a intentar rascar una décima extra de rentabilidad.",
              },
            ]}
            note="Quien diseña con margen de seguridad rara vez necesita predecir el futuro porque está preparado para varios futuros distintos."
          />

          <MythVsEvidenceCard
            title="Vivir con compromisos fijos que exigen que todo salga perfecto cada mes"
            mythLabel="Fragilidad financiera"
            myth="Comprometer el 90–95 % del ingreso familiar entre hipoteca máxima, cuotas de vehículo, colegios y financiación sin mantener reservas líquidas."
            consequence="Una sola avería costosa, baja médica o retraso en una factura desencadena una cascada de descubiertos, préstamos urgentes y estrés severo."
            evidenceLabel="Práctica recomendada"
            evidence="Deja siempre un colchón estructural entre tu capacidad máxima de endeudamiento y tus compromisos fijos reales (≤ 50–55 %), respaldado por 6 meses líquidos."
            explanation="El margen de seguridad no es dinero desaprovechado: es la estructura que garantiza que puedas mantenerte en el juego el tiempo suficiente para prosperar."
            source="Principios de margen de seguridad y gestión del riesgo de cola."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Identifica cuál es hoy tu mayor punto único de fallo financiero (ejemplo: cero fondo de emergencia, depender de un único cliente freelance, ausencia de seguro médico o costes fijos > 70 %).",
              "Define una acción concreta que ejecutarás en los próximos 30 días para reducir esa vulnerabilidad."
            ]}
            solutionText={`Orden de prioridades recomendado:\n1. Si falta colchón → automatizar fondo de emergencia antes de buscar mayor riesgo.\n2. Si los fijos superan 65 % → revisar contratos grandes y evitar nuevas cuotas.\n3. Si dependes de 1 solo cliente → dedicar 3 horas semanales a construir cartera de al menos 3–4 clientes o red profesional activa.`}
            solutionExplanation="Cerrar tu mayor brecha de fragilidad te aporta mucha más tranquilidad y retorno real que optimizar detalles menores."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-13" accentColor="amber" objective="Incorporas márgenes amplios ante imprevistos y riesgos de cola." />

          {/* CAP 14 */}
          <h2 id="reglas-y-pareja" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 14. Reglas automáticas, fricción positiva y acuerdos transparentes en pareja
          </h2>
          <p>
            El dinero figura entre las principales fuentes de tensión en las relaciones de pareja, pero cuando rascas la superficie descubres que casi ninguna discusión trata realmente de matemáticas. Tratan de emociones profundas y guiones opuestos: para una persona ahorrar significa seguridad frente al miedo; para la otra, gastar en experiencias significa disfrutar el presente y sentirse libre. Cuando cada uno juzga al otro como "tacaño" o "irresponsable", el problema se enquista.
          </p>
          <p>
            El antídoto conductual consiste en sacar la negociación del día a día y reemplazarla por un <strong>sistema operativo transparente y neutro</strong>. Para la mayoría de parejas funciona extraordinariamente bien el <strong>modelo híbrido de tres cuentas</strong>: una cuenta común (aportada de forma proporcional a los ingresos de cada uno) para vivienda, comida y facturas del hogar; una cuenta de ahorro y metas compartidas; y una cuenta individual completamente libre para cada miembro sin necesidad de dar explicaciones por cafés, regalos o aficiones.
          </p>
          <p>
            Completar esa estructura con dos acuerdos simples —una <strong>regla de consulta mutua</strong> para gastos comunes que superen un umbral acordado (por ejemplo $150 o $200) y una charla relajada de veinte minutos cada trimestre tomando un café— convierte un foco de roces en un proyecto compartido que fortalece la confianza.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Estructura en pareja</th>
                  <th className="p-4 font-bold">Cómo funciona</th>
                  <th className="p-4 font-bold">Ventaja conductual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">100 % conjunta</td>
                  <td className="p-4 text-slate-700">Todo entra y sale de la misma cuenta</td>
                  <td className="p-4 text-slate-700">Simple si ambos coinciden plenamente en hábitos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Híbrida (3 cuentas)</td>
                  <td className="p-4 text-slate-700">Cuenta común proporcional + ahorro conjunto + cuenta personal libre cada uno</td>
                  <td className="p-4 text-emerald-700 font-semibold">Combina metas comunes con autonomía sin culpas</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Regla de consulta</td>
                  <td className="p-4 text-slate-700">Acuerdo de hablar antes de gastos comunes mayores a un umbral (ej. $150)</td>
                  <td className="p-4 text-slate-700">Evita sorpresas y protege confianza mutua</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Aporte Proporcional Justo en Pareja (Modelo 3 Cuentas)"
            formula="Aporte Individual = (Ingreso Neto Individual ÷ Ingreso Neto Total Pareja) × Gastos Comunes"
            variables={[
              { symbol: "Ingreso Individual", label: "Salario o ingreso neto mensual de cada integrante." },
              { symbol: "Ingreso Total", label: "Suma de los ingresos netos mensuales de ambos miembros." },
              { symbol: "Gastos Comunes", label: "Presupuesto mensual compartido de vivienda, comida, suministros y ahorro conjunto." },
            ]}
            example={{
              title: "Reparto equitativo cuando existen ingresos distintos",
              inputs: ["Ingreso A: $2,400 (60 %)", "Ingreso B: $1,600 (40 %)", "Gastos comunes + ahorro conjunto: $2,000"],
              calculation: "Aporte A = ($2,400 ÷ $4,000) × $2,000 = $1,200/mes\nAporte B = ($1,600 ÷ $4,000) × $2,000 = $800/mes",
              result: "A aporta $1,200 y B aporta $800 → ambos conservan el 50 % proporcional de su ingreso",
            }}
            takeaway="Aportar de forma proporcional cuando los salarios son distintos evita resentimientos y preserva la autonomía individual de ambos."
            accentColor="amber"
          />

          <MythVsEvidenceCard
            title="Evitar hablar de dinero en pareja por miedo a parecer frío o materialista"
            mythLabel="Silencio financiero"
            myth="Evitar acordar presupuestos, deudas previas o metas compartidas esperando que todo se resuelva solo con buena voluntad."
            consequence="Las diferencias de expectativas y la incertidumbre se acumulan en silencio hasta estallar en discusiones intensas en momentos de cansancio."
            evidenceLabel="Práctica recomendada"
            evidence="Celebra una reunión relajada de 20 minutos una vez al trimestre en un momento tranquilo para revisar metas comunes, saldos y ajustes de presupuesto."
            explanation="Hablar de números en calma con transparencia convierte el dinero en un aliado de vuestro proyecto de vida en lugar de un tabú."
            source="Acuerdos financieros saludables en pareja — CFPB / Finanzas para Todos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Define qué techo de gasto individual libre te resulta cómodo y qué umbral de consulta mutua propondrías para gastos compartidos.",
              "Si compartes finanzas, calcula hoy el reparto proporcional con tus cifras reales usando la fórmula del capítulo."
            ]}
            solutionText={`Ejemplo de acuerdo operativo claro:\n• Cuenta común: cubre vivienda, suministros, supermercado y metas comunes con aporte proporcional automático el día 2.\n• Cuenta individual libre: cada miembro dispone de su margen mensual sin fiscalizaciones.\n• Regla de consulta: cualquier gasto común ≥ $150 se conversa antes con calma.`}
            solutionExplanation="Acotar tanto lo compartido como lo libre elimina el 90 % de las discusiones cotidianas por dinero."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Margen y Acuerdos"
            question="¿Qué ventaja principal ofrece el modelo híbrido de tres cuentas en pareja frente a improvisar cada gasto?"
            options={[
              "Asegura metas y gastos comunes mediante aportes claros mientras preserva un margen individual libre sin discusiones cotidianas",
              "Elimina la necesidad de tener margen de seguridad personal",
              "Obliga a gastar el 100 % del ingreso cada mes",
              "Aumenta la exposición a riesgos de cola"
            ]}
            correctIndex={0}
            explanation="Correcto: combinar presupuesto común transparente con autonomía acotada reduce fricciones y mejora la constancia."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-14" accentColor="amber" objective="Diseñas acuerdos y barreras automáticas claras sin fricciones." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-amber-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Sistema Conductual Sostenible</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: protocolo anti-impulsos y auditoría trimestral en 15 minutos.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="protocolo-trimestral" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-amber-600 shrink-0" /> 15. Protocolo personal anti-impulsos y revisión conductual cada trimestre
          </h2>
          <p>
            Conocer de memoria el nombre de doce sesgos cognitivos no te vuelve inmune a ellos. Incluso economistas premiados y gestores veteranos caen en la aversión a la pérdida, el anclaje o el FOMO cuando deciden cansados, estresados o bajo presión social. La diferencia de quienes protegen su patrimonio durante décadas no es una mente invulnerable, sino contar con <strong>pre-compromisos escritos en frío</strong> que deciden por ellos en los días difíciles.
          </p>
          <p>
            La pieza central de este sistema es tu <strong>Manifiesto Financiero Personal</strong>: una única nota breve con cinco reglas claras que redactas hoy con la cabeza fría y que te comprometes a releer obligatoriamente antes de realizar cualquier compra importante, asumir una deuda o cambiar tu plan de inversión. Actúa como un ancla racional que te recuerda quién eres y qué buscas cuando el ruido externo intenta arrastrarte.
          </p>
          <p>
            Para cerrar el círculo, agenda una <strong>auditoría conductual de 15 minutos cada 90 días</strong>. En ella ignoras por completo las predicciones de prensa diaria y revisas únicamente lo que sí depende de ti: si tu fondo de emergencia sigue intacto, si tus aportes automáticos corrieron sin pausa, cuántas compras impulsivas evitaste con tu lista de espera y si tu "Número Suficiente" sigue alineado con tu momento vital.
          </p>

          <EditorialTemplateCard
            title="Manifiesto Financiero Personal (5 Reglas Escritas en Frío)"
            category="Pre-compromiso Conductual"
            accentColor="amber"
            template={`MI MANIFIESTO FINANCIERO PERSONAL (Leer antes de decisiones importantes)

1. ESTADO EMOCIONAL: No tomo decisiones relevantes de dinero cansado, enfadado, eufórico ni de madrugada.
2. REGLA DE ESPERA: Toda compra discrecional ≥ $100 espera 48 horas; toda nueva inversión espera 72 horas con análisis de riesgos por escrito.
3. FONDO INTOCABLE: Mi fondo de emergencia (3–6 meses líquidos) no se toca jamás para especular ni perseguir modas.
4. PILOTO AUTOMÁTICO: Mi ahorro y mis aportes programados se transfieren automáticamente el día siguiente a cada cobro.
5. HIGIENE DE ATENCIÓN: Reviso mis finanzas y mi cartera una vez al trimestre durante 15 minutos, ignorando titulares diarios.

Firmado en calma el: ____ / ____ / 2026`}
            usageTip="Fija esta nota al principio de tu aplicación de notas o guárdala en tu escritorio; leer tus propias palabras antes de actuar frena decisiones impulsivas al instante."
          />

          <MythVsEvidenceCard
            title="Creer que leer sobre sesgos cognitivos los elimina para siempre"
            mythLabel="Ilusión de control"
            myth="Confiar únicamente en tu conocimiento teórico y tu fuerza de voluntad futura sin instalar cuentas separadas, automatismos ni reglas escritas."
            consequence="En momentos de cansancio, caídas bruscas de mercado o presión social, los atajos emocionales rápidos vuelven a imponerse."
            evidenceLabel="Práctica recomendada"
            evidence="Apóyate en arquitectura permanente: pre-compromisos escritos, transferencias automáticas, listas de espera y revisiones trimestrales breves."
            explanation="Los mejores sistemas financieros están diseñados pensando en protegerte en tus peores días, no únicamente en tus días de máxima claridad."
            source="Pre-compromiso conductual y diseño de decisiones — Behavioral Economics Guide."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Copia y personaliza las 5 reglas de tu Manifiesto Financiero Personal en una nota fijada de tu teléfono.",
              "Crea cuatro eventos recurrentes en tu calendario (marzo, junio, septiembre y diciembre) titulados 'Revisión conductual 15 min'."
            ]}
            solutionText={`Check de implementación hoy mismo:\n• Manifiesto guardado y visible en menos de 2 toques desde tu móvil.\n• Notificaciones de precios desactivadas y transferencia automática activa.\n• Próxima cita trimestral agendada para evaluar conducta, margen de seguridad y avance patrimonial.`}
            solutionExplanation="Convertir esta guía en cinco reglas escritas y cuatro citas anuales cierra la brecha entre entender y actuar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 y 4 — Tranquilidad y Sistema"
            question="¿Por qué es preferible un plan financiero 'razonable' que te permite dormir tranquilo a un plan 'óptimo' en teoría?"
            options={[
              "Porque el único plan que genera interés compuesto real durante décadas es el que logras aguantar sin abandonarlo durante crisis",
              "Porque las matemáticas no influyen en los mercados a largo plazo",
              "Porque un plan razonable elimina la inflación completamente",
              "Porque evita la necesidad de tener fondo de emergencia"
            ]}
            correctIndex={0}
            explanation="Correcto: la continuidad durante 15–25 años pesa mucho más que exprimir rentabilidad teórica a costa de no resistir las caídas."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-15" accentColor="amber" objective="Cuentas con manifiesto conductual escrito y revisión trimestral sin estrés." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-amber-600 shrink-0" /> 6 Protocolos Prácticos de Psicología Financiera
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas y protocolos copiables listos para llevar a tu cuaderno, hoja de cálculo o notas del móvil para cuantificar sesgos, calibrar tu tolerancia al riesgo y blindar tus decisiones.
          </p>

          <EditorialTemplateCard
            title="1. Calculador manual de compras en horas reales de trabajo neto"
            category="Nivel: Principiante"
            accentColor="amber"
            template={`CONVERSOR DE PRECIO A HORAS DE VIDA
• Ingreso neto mensual en banco: $1,600
• Horas laborales efectivas al mes: 160 h
• Valor neto de 1 hora de tu vida: $1,600 ÷ 160 = $10 / hora

EVALUACIÓN DE COMPRA ANTES DE PAGAR:
• Artículo: ___________________________ | Precio total: $240
• Equivalente en horas de trabajo: $240 ÷ $10 = 24.0 horas (3 jornadas enteras)
• Pregunta filtro: ¿Trabajaría tres días completos gratis a cambio de este artículo?
  [ ] Sí, aporta gran valor real → Planificar
  [ ] No compensa mi tiempo → Descartar y ahorrar $240`}
            usageTip="Guarda tu valor neto por hora en la parte superior de tu lista de deseos para hacer la división mental en tres segundos."
          />

          <EditorialTemplateCard
            title="2. Ficha de Índice de Libertad Financiera en meses de autonomía"
            category="Nivel: Principiante"
            accentColor="amber"
            template={`ÍNDICE PERSONAL DE AUTONOMÍA (Fecha: ____ / ____ / 2026)
• Liquidez neta disponible (cuentas ahorro + colchón − deudas cortas): $10,800
• Gastos esenciales mensuales mínimos (vivienda, comida, luz, mínimos): $1,350

CÁLCULO:
Meses de autonomía = $10,800 ÷ $1,350 = 8.0 meses de libertad real

ESCALA DE REFERENCIA:
• < 1 mes → Prioridad urgente: crear mini-colchón inmediato
• 3 meses → Base estable para empleo seguro
• 6+ meses → Margen sólido para negociar, cambiar o invertir con calma`}
            usageTip="Recalcula este índice cada trimestre: ver cómo sube de 1 mes a 3 y luego a 6 meses transforma tu relación emocional con el dinero."
          />

          <EditorialTemplateCard
            title="3. Checklist anti-FOMO y anti-anclaje previo a comprar o invertir"
            category="Nivel: Intermedio"
            accentColor="amber"
            template={`FILTRO ANTI-FOMO Y ANTI-ANCLAJE (Requiere 5/5 para aprobar)

[ ] Han pasado al menos 72 horas desde que escuché o vi esta oportunidad.
[ ] La decisión NO nace de una oferta relámpago ni de capturas virales en redes.
[ ] He escrito 3 riesgos reales y entiendo todas las comisiones implicadas.
[ ] El importe NO sale del fondo de emergencia ni compromete pagos del próximo año.
[ ] Dormiría tranquilo si su valor cayera temporalmente un 30–40 %.

Resultado: si falta alguna casilla, posponer o descartar automáticamente.`}
            usageTip="Imprime o guarda esta lista junto a los datos de acceso de tu bróker para crear una pausa obligatoria antes de cualquier operación."
          />

          <EditorialTemplateCard
            title="4. Test de caída máxima tolerable (Prueba de la Almohada)"
            category="Nivel: Intermedio"
            accentColor="amber"
            template={`SIMULACIÓN DE ESTRÉS PERSONAL (PRUEBA DE LA ALMOHADA)
• Capital total invertido (o previsto a 3 años): $30,000
• Porcentaje asignado a Renta Variable: 80 % ($24,000)
• Caída temporal severa de referencia (−40 % en RV): −$9,600

EVALUACIÓN HONESTA:
Si el próximo año abro mi cuenta y veo $20,400 en vez de $30,000:
[ ] Seguiría aportando tranquilo y esperaría la recuperación (Asignación válida)
[ ] Sentiría ansiedad y ganas de vender (Reducir % de RV en −15 % y repetir test)`}
            usageTip="Vuelve a hacer este test cada vez que tu patrimonio se duplique: ver caer un 30 % sobre $5,000 no se siente igual que sobre $50,000."
          />

          <EditorialTemplateCard
            title="5. Regla escrita para aumentos salariales e ingresos extra"
            category="Nivel: Intermedio"
            accentColor="amber"
            template={`ACUERDO CONTRA EL LIFESTYLE CREEP
Cada vez que reciba un aumento salarial neto o ingreso extraordinario:

• Ejemplo con subida neta mensual de +$400:
  - 50 % directo a ahorro / inversión automática (+$200/mes)
  - 50 % a mejora consciente de calidad de vida (+$200/mes, sin cuotas largas)

• Ejemplo con bono puntual o devolución fiscal:
  - 70 % a amortizar deuda cara, colchón o cartera principal
  - 30 % a disfrute libre sin culpa

Acción obligatoria: ajustar la transferencia automática el mismo día del primer cobro nuevo.`}
            usageTip="Actualizar tu transferencia automática antes de gastar el primer salario nuevo evita que el dinero extra se diluya en fijos invisibles."
          />

          <EditorialTemplateCard
            title="6. Plantilla de revisión conductual trimestral cada 90 días"
            category="Nivel: Intermedio-Avanzado"
            accentColor="amber"
            template={`AUDITORÍA CONDUCTUAL TRIMESTRAL (Trimestre: Q__ / 2026)
Duración máxima: 15 minutos con café, sin mirar noticias del día.

1. Fondo de emergencia intacto (3–6 meses líquidos): [ ] Sí  [ ] En reposición
2. Aportes automáticos ejecutados sin interrupción: [ ] 3/3 meses  [ ] Revisar
3. Compras impulsivas evitadas gracias a regla 48h/72h: ____ compras (~$____)
4. Frecuencia de consulta de inversiones controlada: [ ] Sí  [ ] Reducir ruido
5. Mi "Número Suficiente" sigue alineado con mi vida actual: [ ] Sí  [ ] Ajustar

UNA SOLA MEJORA CONDUCTUAL PARA LOS PRÓXIMOS 90 DÍAS:
__________________________________________________________________`}
            usageTip="Enfócate siempre en métricas de conducta que sí controlas (aportes, calma, margen) en lugar de obsesionarte con movimientos del mercado que no controlas."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> Glosario de Psicología del Dinero (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="amber" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-amber-600 shrink-0" /> Preguntas Frecuentes sobre Psicología Financiera
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-amber-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://www.behavioraleconomics.com/resources/mini-encyclopedia-of-be/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Behavioral Economics Guide — Enciclopedia de sesgos y economía conductual <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://finanzasparatodos.es/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Finanzas para Todos (CNMV / Banco de España) — Toma de decisiones financieras <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.consumerfinance.gov/consumer-tools/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">CFPB Consumer Tools — Herramientas prácticas de planificación personal <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Lleva tus reglas a números concretos hoy:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/herramientas/calculadora-50-30-20" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-amber-600 hover:bg-amber-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora 50/30/20
                </Link>
                <Link href="/herramientas/calculadora-interes-compuesto" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-amber-900 bg-amber-100 hover:bg-amber-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Interés Compuesto
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="psicologia-dinero" />

          <div className="bg-amber-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Aplica Tus Nuevas Reglas en Presupuesto e Inversión
              </h2>
              <p className="text-amber-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Una mentalidad serena necesita sistemas prácticos simples: automatiza primero tu ahorro y aprende cómo estructurar una cartera indexada sencilla a largo plazo.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/como-ahorrar-dinero" className="no-underline bg-white text-amber-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-amber-50 transition-all shadow-lg flex items-center gap-2">
                  Cómo Ahorrar Dinero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/inversion-etfs-bolsa" className="no-underline bg-amber-700 text-white border border-amber-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-amber-800 transition-all shadow-lg flex items-center gap-2">
                  Inversión en ETFs y Fondos <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
