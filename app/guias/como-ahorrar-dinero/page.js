import Link from 'next/link';
import Image from 'next/image';
import {
  TrendingUp, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Wallet, Calculator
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
  title: "Cómo Ahorrar Dinero desde Cero: Presupuesto 50/30/20 y Fondo de Emergencia (2026)",
  description: "Aprende a ahorrar dinero paso a paso en 15 capítulos: diagnóstico de 30 días, regla 50/30/20, presupuesto base cero, auditoría de gastos hormiga, ahorro automático, fondo de emergencia, deudas bola de nieve vs avalancha, sinking funds y 6 planes prácticos.",
  openGraph: {
    title: "Cómo Ahorrar Dinero desde Cero: Presupuesto 50/30/20 y Fondo de Emergencia (2026)",
    description: "Curso práctico de finanzas personales en 4 niveles para controlar tus gastos, salir de deudas caras y construir colchón financiero real.",
    url: "https://aldiadetodo.com/guias/como-ahorrar-dinero",
    type: "article",
    images: [{ url: '/images/guias/ahorro.png' }]
  },
  alternates: { canonical: '/guias/como-ahorrar-dinero' },
};

const chapters = [
  { id: "01", label: "Diagnóstico honesto: ingreso neto real y radiografía de 30 días", href: "#diagnostico-30-dias" },
  { id: "02", label: "Psicología del gasto: compras por impulso y fricción positiva", href: "#psicologia-gasto" },
  { id: "03", label: "La regla 50/30/20 adaptada a tu ciudad y realidad actual", href: "#regla-50-30-20" },
  { id: "04", label: "Presupuesto base cero frente al método de cuentas o sobres", href: "#presupuesto-base-cero" },
  { id: "05", label: "Auditoría de gastos fijos, suscripciones fantasma y gasto hormiga", href: "#auditoria-gastos" },
  { id: "06", label: "Págate primero: automatizar transferencias el mismo día de cobro", href: "#pagate-primero" },
  { id: "07", label: "Fondo de emergencia: por qué 3 a 6 meses de gastos esenciales", href: "#fondo-emergencia" },
  { id: "08", label: "Dónde guardar el colchón: liquidez inmediata vs cuentas remuneradas", href: "#donde-guardar-fondo" },
  { id: "09", label: "Salir de deudas caras: método Bola de Nieve vs Avalancha", href: "#salir-de-deudas" },
  { id: "10", label: "Inflación del estilo de vida: qué hacer cuando sube tu ingreso", href: "#inflacion-estilo-vida" },
  { id: "11", label: "Ahorro por metas con fecha (Sinking Funds: viajes, salud, impuestos)", href: "#sinking-funds" },
  { id: "12", label: "Presupuesto con ingresos variables o trabajo freelance", href: "#ingresos-variables" },
  { id: "13", label: "Negociar facturas fijas grandes (seguros, telefonía, alquiler)", href: "#negociar-fijos" },
  { id: "14", label: "Trampas habituales: meses sin intereses mal usados y préstamos rápidos", href: "#trampas-credito" },
  { id: "15", label: "Revisión mensual en 15 minutos y siguiente paso hacia inversión", href: "#revision-mensual" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Diagnóstico y Presupuesto Real",
    subtitle: "Ingreso neto, psicología del consumo, regla 50/30/20 y fuga de suscripciones",
    chapters: [
      { id: "ah-01", num: "01", label: "Radiografía de 30 días", href: "#diagnostico-30-dias" },
      { id: "ah-02", num: "02", label: "Compras por impulso", href: "#psicologia-gasto" },
      { id: "ah-03", num: "03", label: "Regla 50/30/20", href: "#regla-50-30-20" },
      { id: "ah-04", num: "04", label: "Base cero y cuentas", href: "#presupuesto-base-cero" },
      { id: "ah-05", num: "05", label: "Auditoría de fijos y hormiga", href: "#auditoria-gastos" },
    ],
  },
  {
    levelNumber: 2,
    title: "Sistema Automático y Deudas",
    subtitle: "Págate primero, fondo de emergencia seguro y estrategia contra deudas",
    chapters: [
      { id: "ah-06", num: "06", label: "Ahorro automático", href: "#pagate-primero" },
      { id: "ah-07", num: "07", label: "Fondo de emergencia", href: "#fondo-emergencia" },
      { id: "ah-08", num: "08", label: "Liquidez y remuneradas", href: "#donde-guardar-fondo" },
      { id: "ah-09", num: "09", label: "Bola de Nieve vs Avalancha", href: "#salir-de-deudas" },
      { id: "ah-10", num: "10", label: "Evitar inflar tu gasto", href: "#inflacion-estilo-vida" },
    ],
  },
  {
    levelNumber: 3,
    title: "Metas, Ingresos Variables y Defensa",
    subtitle: "Sinking funds, ingresos freelance, renegociar contratos y trampas de crédito",
    chapters: [
      { id: "ah-11", num: "11", label: "Sinking Funds por metas", href: "#sinking-funds" },
      { id: "ah-12", num: "12", label: "Ingresos variables", href: "#ingresos-variables" },
      { id: "ah-13", num: "13", label: "Negociar gastos fijos", href: "#negociar-fijos" },
      { id: "ah-14", num: "14", label: "Trampas del crédito", href: "#trampas-credito" },
    ],
  },
  {
    levelNumber: 4,
    title: "Hábito Mensual Sostenible",
    subtitle: "Cierre de mes de 15 minutos y puente hacia el ahorro invertido",
    chapters: [
      { id: "ah-15", num: "15", label: "Revisión mensual 15 min", href: "#revision-mensual" },
    ],
  },
];

const glossaryTerms = [
  { term: "Ingreso Neto", definition: "Dinero real que llega a tu cuenta tras impuestos, seguridad social y retenciones.", example: "Salario bruto $2,000 → Neto $1,650" },
  { term: "Regla 50/30/20", definition: "Marco orientativo de reparto: 50 % necesidades esenciales, 30 % estilo de vida y 20 % ahorro/deuda.", example: "Ajustar a 60/20/20 si el alquiler es alto" },
  { term: "Presupuesto Base Cero", definition: "Asignar cada unidad de tu ingreso a una categoría (gasto, meta o ahorro) antes del mes para que saldo sin asignar sea 0.", example: "Ingresos - Asignaciones = 0" },
  { term: "Gasto Hormiga", definition: "Pequeños desembolsos frecuentes no planificados (cafés diarios, entregas, comisiones) cuya suma anual sorprende.", example: "$5 diarios = $1,825 al año" },
  { term: "Gasto Fantasma (Suscripción)", definition: "Cargo mensual automático por gimnasios, apps o plataformas que ya apenas usas.", example: "Auditoría trimestral de extractos" },
  { term: "Págate Primero", definition: "Transferir el porcentaje de ahorro el mismo día en que cobras, antes de pagar ocio o gastos discrecionales.", example: "Transferencia automática día 1" },
  { term: "Fondo de Emergencia", definition: "Reserva líquida equivalente a 3–6 meses de gastos esenciales destinada exclusivamente a imprevistos reales.", example: "Desempleo, avería médica o reparación urgente" },
  { term: "Liquidez", definition: "Facilidad y rapidez para convertir un dinero o activo en efectivo usable sin penalización ni pérdida de valor.", example: "Cuenta bancaria a la vista = alta liquidez" },
  { term: "CAT / TAE (Costo Anual Total)", definition: "Tasa anual real de un préstamo o tarjeta incluyendo comisiones y seguros, mucho más útil que el pago mensual.", example: "Tarjeta al 45 % TAE vs 8 % ahorro" },
  { term: "Método Avalancha", definition: "Pagar primero todo dinero extra hacia la deuda con la tasa de interés más alta para ahorrar máximo dinero matemático.", example: "Liquidar tarjeta 48 % antes que auto 11 %" },
  { term: "Método Bola de Nieve", definition: "Pagar primero el saldo adeudado más pequeño para obtener victorias psicológicas rápidas y liberar flujo.", example: "Cerrar préstamo de $300 antes que el de $4,000" },
  { term: "Sinking Fund (Fondo de Meta)", definition: "Apartado mensual programado para un gasto futuro previsible y no urgente (seguro anual, vacaciones, laptop).", example: "$600 anual / 12 = $50/mes" },
  { term: "Inflación del Estilo de Vida", definition: "Aumentar automáticamente tus gastos fijos cada vez que consigues un ascenso o cliente nuevo manteniendo el ahorro en cero.", example: "Guardar 50 % de cada aumento salarial" },
  { term: "Fricción Positiva", definition: "Pequeños obstáculos intencionales (borrar tarjetas guardadas, regla de 48h) para frenar compras impulsivas.", example: "Esperar 48 horas antes de comprar > $50" },
  { term: "Tasa de Ahorro", definition: "Porcentaje exacto de tus ingresos netos que logras retener cada mes tras todos los gastos.", example: "(Ahorrado / Ingreso Neto) * 100" },
  { term: "Patrimonio Neto", definition: "Diferencia real entre todo lo que tienes (efectivo, cuentas, activos) menos todo lo que debes (deudas, préstamos).", example: "Activos - Pasivos = Patrimonio Neto" },
  { term: "Interés Compuesto", definition: "Crecimiento exponencial donde los intereses ganados generan nuevos intereses en periodos sucesivos.", example: "Ahorro temprano gana tiempo extra" },
  { term: "Gasto Fijo vs Variable", definition: "Fijo se repite cada mes con monto predecible (alquiler, internet); variable cambia semana a semana (comida, ocio).", example: "Bajar un gasto fijo ahorra los 12 meses" },
];

const faqs = [
  {
    q: "¿Puedo ahorrar usando la regla 50/30/20 si el alquiler en mi ciudad se lleva el 45 % de mi sueldo?",
    a: "Sí: el 50/30/20 es una brújula orientativa, no una ley rígida. Si vivienda + comida básica te consumen el 60 % o 65 %, adapta a 65/20/15 o 65/25/10 reduciendo gastos opcionales mientras buscas aumentar ingresos. Lo importante es preservar un porcentaje automático constante."
  },
  {
    q: "¿Conviene más ahorrar primero o pagar todas mis deudas de tarjeta de crédito?",
    a: "Construye primero un mini colchón inicial rápido (ej. 1 mes de gastos básicos o USD 500–1,000) para no volver a usar la tarjeta ante cualquier imprevisto, y enseguida ataca con todo las deudas caras (>15-20 % anual) antes de invertir en bolsa."
  },
  {
    q: "¿Dónde guardo mi fondo de emergencia para que no pierda todo valor por inflación?",
    a: "Nunca en acciones volátiles ni bloqueado a años: debe estar disponible en 24-48 horas. El sitio ideal es una cuenta bancaria remunerada de liquidez inmediata o fondo monetario gubernamental de muy bajo riesgo en entidad regulada."
  },
  {
    q: "¿Qué método funciona mejor: ahorrar en sobres físicos, hojas de cálculo o apps?",
    a: "El mejor sistema es el que sigues durante todo el año sin abandonarlo a la segunda semana. Muchos logran máxima constancia usando 3 subcuentas bancarias separadas con transferencia automática el día de cobro (Gastos Fijos / Ahorro / Ocio diario) sin registrar cada café."
  },
  {
    q: "¿Los 'meses sin intereses' son realmente una buena forma de ahorrar?",
    a: "Solo si ya tenías el dinero completo guardado en cuenta remunerada y pagas estrictamente a tiempo una compra necesaria. Si te empujan a comprar algo más caro o acumular 6 mensualidades pequeñas que ahogan tu flujo mensual, son una trampa de consumo."
  },
  {
    q: "¿Cómo aplico esto si trabajo freelance y un mes gano $2,500 y otro $700?",
    a: "Calcula tu presupuesto mensual tomando como base tu gasto esencial mínimo (tu 'suelo de supervivencia'). En meses buenos, llena primero una cuenta colchón de ingresos variables hasta cubrir 2 meses suaves, y páguate un 'sueldo mensual fijo' desde ahí."
  },
  {
    q: "¿De verdad sirve revisar gastos pequeños diarios como cafés o entregas a domicilio?",
    a: "Sirve para tomar conciencia durante 30 días, pero los mayores ahorros durables suelen venir de renegociar contratos fijos (plan celular, seguros, comisiones bancarias, alquiler compartido) donde un ajuste de 1 hora ahorra dinero todos los meses automáticamente."
  },
  {
    q: "¿Cuándo sé que ya terminé de ahorrar suficiente colchón para empezar a invertir en ETFs o fondos?",
    a: "Cuando tienes 0 deudas de tarjeta de consumo pendientes y tu fondo de emergencia cubre de 3 a 6 meses de gastos básicos en cuenta líquida. Desde ese día, cada ahorro mensual extra puede ir de forma tranquila al largo plazo."
  }
];

export default function GuiaComoAhorrarCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Cómo Ahorrar Dinero desde Cero: Presupuesto 50/30/20 y Fondo de Emergencia (2026)',
    description: 'Guía práctica en 15 capítulos sobre presupuesto personal, regla 50/30/20, fondo de emergencia, salida de deudas y 6 planes accionables.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-31',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/como-ahorrar-dinero',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-teal-50 to-white py-20 md:py-24 border-b border-teal-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-700 hover:text-teal-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-teal-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-teal-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-teal-200 rotate-3 border-4 border-white">
              <TrendingUp className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Cómo Ahorrar Dinero desde Cero: <span className="text-teal-600">Método Práctico</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Deja de llegar justo a fin de mes sin depender de fuerza de voluntad: 15 capítulos paso a paso con radiografía real de gastos, regla 50/30/20, fondo de emergencia, salida de deudas y 6 planes listos para aplicar.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Wallet className="w-4 h-4 text-teal-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-teal-600" /> Calculadoras + Ejemplos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-teal-600" /> 6 planes + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-teal-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Cómo Ahorrar Dinero desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/ahorro.png" alt="Guía práctica paso a paso sobre cómo ahorrar dinero y construir fondo de emergencia" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo:</strong> Esta guía ofrece educación financiera general y modelos de cálculo orientativos; no constituye asesoría financiera ni fiscal personalizada. Adapta siempre los porcentajes a tu realidad familiar y normativa local.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-teal-500 pl-6 bg-teal-50/70 py-6 rounded-r-3xl pr-6">
            Ahorrar intentando guardar "lo que sobre al final del mes" casi nunca funciona porque el dinero disponible en cuenta tiende a gastarse solo; cuando separas primero tu meta el día del cobro y automatizas cuentas simples, el ahorro ocurre sin esfuerzo diario.
          </p>

          <GuideProgressIndex guideSlug="como-ahorrar-dinero" levels={levels} accentColor="teal" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Diagnóstico y Presupuesto Real</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: radiografía real, impulsos, regla 50/30/20 y auditoría de fugas.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="diagnostico-30-dias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-teal-600 shrink-0" /> 1. Diagnóstico honesto: ingreso neto real y radiografía de 30 días
          </h2>
          <p>
            No puedes corregir una fuga financiera que todavía no has visto sobre el papel. La mayoría de las personas estima de memoria cuánto gasta al mes en comida fuera, transporte o compras menores y suele quedarse entre un 20 % y un 35 % por debajo de la realidad. Por eso el primer paso para ahorrar no consiste en prohibirte nada ni en descargar diez aplicaciones complejas, sino en abrir el extracto de tu cuenta bancaria y de tus tarjetas de los últimos treinta días para mirar los números exactos sin juzgarte.
          </p>
          <p>
            El segundo punto clave del diagnóstico es partir exclusivamente de tu <strong>ingreso neto real</strong>: la cifra exacta que aterriza en tu banco después de impuestos, cotizaciones y retenciones. Si tu contrato menciona $2,000 brutos pero cada mes recibes $1,600 en cuenta, tu presupuesto vive en el mundo de los $1,600. Clasificar cada salida del último mes en siete grupos sencillos —vivienda y servicios, supermercado, transporte, deudas, suscripciones, ocio y compras varias— convierte una sensación difusa de agobio en un mapa manejable.
          </p>
          <p>
            Una vez que sumas todos los gastos y los restas de tu ingreso neto, obtienes tu punto de partida: tu <strong>tasa de ahorro actual</strong>. Aunque hoy sea del 2 %, del 0 % o incluso negativa por el uso de tarjeta, conocer la cifra exacta te devuelve el timón. Al poner luz sobre treinta días reales, casi siempre aparecen entre $100 y $300 mensuales en pagos repetidos, pedidos improvisados o comisiones que puedes redirigir de inmediato hacia tu tranquilidad.
          </p>

          <FormulaCard
            title="Tasa de Ahorro Mensual Real"
            formula="Tasa de Ahorro (%) = ((Ingreso Neto − Gastos Totales) ÷ Ingreso Neto) × 100"
            variables={[
              { symbol: "Ingreso Neto", label: "Dinero efectivo recibido en cuenta bancaria tras impuestos y retenciones." },
              { symbol: "Gastos Totales", label: "Suma de todos los pagos fijos, variables, ocio y cuotas de deuda del mes." },
              { symbol: "Ahorro Neto", label: "Diferencia positiva retenida en cuentas separadas o destinada a amortizar capital." },
            ]}
            example={{
              title: "Ejemplo con nómina mensual estándar",
              inputs: ["Ingreso neto: $1,600", "Gastos totales del mes: $1,440"],
              calculation: "Ahorro del mes = $1,600 − $1,440 = $160\nTasa de ahorro = ($160 ÷ $1,600) × 100 = 10.0 %",
              result: "$160 ahorrados → 10.0 % de tasa de ahorro mensual",
            }}
            takeaway="Medir tu tasa en porcentaje permite comparar tu progreso aunque cambie tu salario o tu moneda."
            accentColor="teal"
          />

          <ProtocolCard
            title="Radiografía financiera de 30 días"
            subtitle="Completa tu foto real en menos de 40 minutos sin hojas sofisticadas"
            duration="35–40 min"
            intensity="Diagnóstico inicial"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Descarga los últimos 30 días de movimientos",
                detail: "Reúne el extracto de tu cuenta corriente principal, tarjetas de crédito/débito y billeteras digitales.",
                cue: "Incluye retiros de efectivo indicando en qué categoría se usaron.",
              },
              {
                label: "Anota tu ingreso neto exacto recibido",
                detail: "Suma únicamente el dinero disponible en banco, ignorando salario bruto y promesas de bonos futuros.",
              },
              {
                label: "Etiqueta cada gasto en 3 grandes cajas",
                detail: "Marca cada movimiento como Esencial (techo, comida básica, luz, transporte), Opcional (ocio, delivery, caprichos) o Deudas/Ahorro.",
                cue: "Si dudas sobre un cargo, pregúntate: si perdiera el empleo mañana, ¿seguiría pagándolo?",
              },
              {
                label: "Identifica las 3 mayores fugas recuperables",
                detail: "Subraya las tres partidas opcionales que sumaron más dinero sin haberte aportado una satisfacción proporcional.",
              },
            ]}
            note="Esta radiografía es informativa, no un juicio moral. Mirar tus datos con calma el primer día vale más que diez promesas de fuerza de voluntad."
          />

          <MythVsEvidenceCard
            title="Presupuestar sobre el sueldo bruto frente al ingreso neto real"
            mythLabel="Error frecuente"
            myth="Calcular tus límites de alquiler, cuotas y gastos tomando como referencia el salario bruto anual que figura en el contrato ($2,000/mes) en lugar del dinero líquido que entra al banco ($1,600/mes)."
            consequence="Arrancas cada mes con un agujero estructural de $400 que suele cubrirse tirando de tarjeta de crédito o vaciando ahorros previos."
            evidenceLabel="Práctica recomendada"
            evidence="Construye todas tus proporciones sobre el ingreso neto depositado en cuenta. Si recibes pagas extra o comisiones irregulares, déjalas fuera del gasto fijo mensual y asígnalas aparte."
            explanation="Solo puedes repartir el dinero efectivo que realmente controla tu cuenta corriente; todo lo retenido antes de cobrar no existe para pagar facturas cotidianas."
            source="Principios básicos de planificación del flujo de caja familiar — CFPB Consumer Tools."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Descarga el extracto bancario de los últimos 30 días y suma cuánto se fue exactamente en comida fuera, entregas a domicilio y compras pequeñas.",
              "Calcula tu tasa de ahorro real del último mes dividiendo lo retenido entre tu ingreso neto depositado."
            ]}
            solutionText={`Paso 1 — Suma los ingresos netos depositados en el periodo (ejemplo: $1,600).\nPaso 2 — Suma todas las salidas reales, incluyendo pagos con tarjeta aunque venzan el mes siguiente (ejemplo: $1,440).\nPaso 3 — Calcula la brecha: $1,600 − $1,440 = $160 → ($160 ÷ $1,600) × 100 = 10.0 %.\nPaso 4 — Revisa específicamente el bloque de comida fuera y pedidos: suele concentrar la primera oportunidad rápida de liberar $80–$200 mensuales.`}
            solutionExplanation="Poner una cifra concreta sobre la mesa transforma el estrés difuso en decisiones simples y medibles."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-01" accentColor="teal" objective="Conoces tu ingreso neto exacto y tu foto real de gastos." />

          {/* CAP 2 */}
          <h2 id="psicologia-gasto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 2. Psicología del gasto: compras por impulso y fricción positiva
          </h2>
          <p>
            El comercio electrónico moderno invierte millones de dólares en eliminar cualquier obstáculo entre el deseo momentáneo y el pago: compra en un clic, tarjetas guardadas en el navegador, envíos en horas y alertas de "últimas unidades" justo cuando estás cansado por la noche. Si intentas competir contra ese diseño únicamente con disciplina mental a las once de la noche tras una jornada larga, terminarás cediendo varias veces al mes.
          </p>
          <p>
            La alternativa que sí resiste el paso de los años se llama <strong>fricción positiva</strong>: introducir deliberadamente pequeños pasos intermedios que te devuelven treinta segundos o cuarenta y ocho horas de calma antes de pagar. Cuando tienes que levantarte a buscar la tarjeta física, escribir los dieciséis dígitos a mano y esperar dos días para confirmar si todavía quieres ese artículo, el pico emocional se disipa y la parte racional retoma el control.
          </p>
          <p>
            Una segunda herramienta sumamente efectiva consiste en traducir las etiquetas de precio a <strong>horas reales de tu trabajo neto</strong>. Un par de auriculares o una chaqueta de $180 suena distinta cuando descubres que, con un salario neto de $12 por hora, te costarán quince horas completas de tu vida laboral —casi dos jornadas enteras—. Esta conversión no busca prohibirte disfrutar, sino asegurarte de que intercambias tu tiempo por cosas que de verdad valoras.
          </p>

          <FormulaCard
            title="Coste Real de una Compra en Horas de Vida Laboral"
            formula="Horas de Vida = Precio del Producto ÷ (Ingreso Neto Mensual ÷ Horas Trabajadas al Mes)"
            variables={[
              { symbol: "Precio", label: "Importe total de la compra, incluyendo envío, impuestos o intereses." },
              { symbol: "Ingreso Neto", label: "Tu sueldo neto mensual real recibido en banco." },
              { symbol: "Horas / Mes", label: "Horas laborales efectivas al mes (incluyendo desplazamientos si deseas máxima precisión)." },
            ]}
            example={{
              title: "Evaluar una compra impulsiva de $180",
              inputs: ["Precio: $180", "Ingreso neto: $1,920/mes", "Jornada: 160 horas/mes ($12/hora)"],
              calculation: "Tarifa neta real = $1,920 ÷ 160 h = $12 por hora\nCoste en tiempo = $180 ÷ $12/h = 15 horas de trabajo neto",
              result: "$180 equivalen a 15 horas completas de tu vida laboral",
            }}
            takeaway="Pregúntate antes de pagar: ¿aceptaría trabajar dos jornadas enteras gratis a cambio de este objeto?"
            accentColor="teal"
          />

          <ProtocolCard
            title="Barreras de fricción positiva (coste $0)"
            subtitle="Instala estas 4 reglas una sola vez para blindar tus decisiones nocturnas"
            duration="15 min"
            intensity="Configuración única"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Borra tarjetas guardadas del navegador y tiendas",
                detail: "Elimina el autocompletado de pagos en apps de compras y entregas a domicilio.",
                cue: "Tener que teclear los 16 dígitos frena más de la mitad de los caprichos de madrugada.",
              },
              {
                label: "Activa la regla de las 48 horas para compras ≥ $40",
                detail: "Anota el enlace y el precio en una nota llamada 'Lista de espera 48h' y cierra la pestaña.",
                cue: "Si dos días después sigue encajando en tu presupuesto de ocio, cómpralo sin culpa.",
              },
              {
                label: "Silencia notificaciones push y boletines de ofertas",
                detail: "Desuscríbete de correos promocionales con cuentas regresivas y desactiva alertas de tiendas en tu móvil.",
              },
              {
                label: "Sustituye el 'navegar tiendas' como descanso",
                detail: "Quita los iconos de marketplaces de la primera pantalla del teléfono para evitar abrirlos por aburrimiento.",
              },
            ]}
            note="No necesitas fuerza de voluntad infinita cuando tu entorno hace fácil ahorrar e incómodo gastar por impulso."
          />

          <MythVsEvidenceCard
            title="Navegar tiendas online como entretenimiento para aliviar el estrés"
            mythLabel="Hábito perjudicial"
            myth="Abrir aplicaciones de compras o comida rápida tarde por la noche para desconectar de un mal día, justificando cada pedido porque 'solo son $25 o $30'."
            consequence="El cerebro asocia comprar con alivio inmediato de dopamina, acumulando decenas de paquetes poco usados y cientos de dólares fugados cada trimestre."
            evidenceLabel="Práctica recomendada"
            evidence="Mantén una lista de espera de 48 horas en las notas del teléfono y elimina las tarjetas guardadas en un clic. Alrededor del 70 % de los caprichos pierden su atractivo dos días después."
            explanation="Separar el estímulo emocional del acto de pago rompe el bucle automático sin privarte de las compras que realmente deseas planificar."
            source="Economía conductual aplicada al consumo digital y arquitectura de decisiones."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Calcula tu tarifa neta por hora real dividiendo tu ingreso neto mensual entre tus horas trabajadas al mes.",
              "Toma una compra no esencial que pensabas realizar esta semana, tradúcela a horas de trabajo y ponla en una lista de espera de 48 horas."
            ]}
            solutionText={`Ejemplo guiado:\n• Ingreso neto mensual: $1,600 ÷ 160 horas = $10/hora.\n• Compra evaluada: zapatillas de $120 → equivalen a 12 horas completas de trabajo.\n• Acción: anota fecha y artículo en tu lista de espera; revisa dentro de 48 horas si sigue siendo prioritario frente a tus metas del mes.`}
            solutionExplanation="Poner el precio en unidades de tiempo vivido vuelve cristalina la comparación entre comprar hoy o conservar tu libertad."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-02" accentColor="teal" objective="Añades fricción saludable para frenar compras emocionales." />

          {/* CAP 3 */}
          <h2 id="regla-50-30-20" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-teal-600 shrink-0" /> 3. La regla 50/30/20 adaptada a tu ciudad y realidad actual
          </h2>
          <p>
            Muchos presupuestos fracasan antes de cumplir un mes porque exigen clasificar cada recibo en treinta subcategorías distintas. La <strong>regla 50/30/20</strong>, popularizada por Elizabeth Warren, resuelve ese agotamiento dividiendo tu ingreso neto en tres grandes bloques claros: <strong>50 % para necesidades básicas</strong>, <strong>30 % para estilo de vida y deseos</strong> y <strong>20 % para ahorro, metas y amortización extra de deudas</strong>.
          </p>
          <p>
            Ahora bien, un marco útil debe servirte a ti y no convertirse en una camisa de fuerza. En ciudades con alquileres elevados o durante los primeros años de carrera profesional, es habitual que vivienda, suministros y alimentación básica consuman el 60 % o el 65 % del salario neto. En ese escenario, la respuesta sana no es abandonar el ahorro, sino reequilibrar temporalmente los bloques a <strong>60/25/15</strong> o <strong>65/25/10</strong> mientras reduces compromisos fijos o aumentas tus ingresos.
          </p>
          <p>
            La verdadera fortaleza de este reparto está en el equilibrio psicológico: cuando tienes un bloque explícito destinado a disfrute y salidas, puedes tomar un café con amigos o ir al cine sin culpa siempre que respetes ese techo. Al mismo tiempo, blindar un porcentaje fijo de ahorro —aunque hoy empieces por el 8 % o 10 % y lo subas dos puntos cada semestre— construye el hábito que transforma tu patrimonio a cinco y diez años.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Bloque</th>
                  <th className="px-4 py-3 font-bold">Base 50/30/20</th>
                  <th className="px-4 py-3 font-bold">Ciudad cara (60/25/15)</th>
                  <th className="px-4 py-3 font-bold">Ejemplo con $1,500 netos (base)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Necesidades básicas</td>
                  <td className="px-4 py-3 text-slate-700">50 %</td>
                  <td className="px-4 py-3 text-slate-700">60 % ($900)</td>
                  <td className="px-4 py-3 text-slate-600">$750 (vivienda, luz, comida básica, transporte)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Deseos y ocio</td>
                  <td className="px-4 py-3 text-slate-700">30 %</td>
                  <td className="px-4 py-3 text-slate-700">25 % ($375)</td>
                  <td className="px-4 py-3 text-slate-600">$450 (salidas, streaming, viajes, hobbies)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Ahorro / Metas</td>
                  <td className="px-4 py-3 text-slate-700">20 %</td>
                  <td className="px-4 py-3 text-slate-700">15 % ($225)</td>
                  <td className="px-4 py-3 text-slate-600">$300 (fondo de emergencia, metas, inversión)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FinanceCalculatorCard
            mode="budget503020"
            title="Simulador interactivo de Presupuesto 50/30/20"
            subtitle="Introduce tu ingreso neto mensual y ajusta los porcentajes a tu ciudad para ver tus topes reales y cuánto acumulas en 12 meses."
            accentColor="teal"
            defaults={{ netIncome: 1800, needsPct: 50, wantsPct: 30, savingsPct: 20 }}
          />

          <MythVsEvidenceCard
            title="Abandonar el ahorro porque hoy no llegas al 20 % exacto"
            mythLabel="Mito del todo o nada"
            myth="Pensar que si hoy solo puedes apartar $50 o un 7 % de tu salario en vez del 20 % ideal, entonces no merece la pena empezar a ahorrar hasta que ganes mucho más."
            consequence="Dejas pasar años enteros con saldo cero, sin construir el músculo del ahorro ni un pequeño colchón que te proteja de deudas caras."
            evidenceLabel="Práctica recomendada"
            evidence="Empieza hoy con el porcentaje sostenible que permita tu realidad (5 %, 8 % o 10 %) en transferencia automática y súbelo +2 % cada seis meses o con cada incremento salarial."
            explanation="Construir primero la rutina y la arquitectura bancaria importa más que la cifra exacta del primer mes; cuando suban tus ingresos, el sistema ya estará funcionando."
            source="Finanzas para Todos (CNMV / Banco de España) — Planificación presupuestaria progresiva."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Introduce tu ingreso neto actual en el simulador 50/30/20 de este capítulo y comprueba qué porcentaje exacto absorben hoy tus gastos básicos.",
              "Define tu reparto realista para los próximos 3 meses (por ejemplo 60/25/15) asegurando que los tres bloques sumen exactamente 100 %."
            ]}
            solutionText={`Cómo interpretar tu resultado:\n• Si Necesidades ≤ 50 %: puedes aplicar 50/30/20 directo o acelerar ahorro al 25 %.\n• Si Necesidades está entre 55 % y 65 %: ajusta Deseos al 20–25 % y protege al menos 10–15 % de ahorro mientras evalúas optimizar vivienda, transporte o ingresos.\n• Si Necesidades > 65 %: prioriza primero renegociar gastos fijos (Capítulo 13) y aumentar ingresos sin endeudarte.`}
            solutionExplanation="Tener techos claros por bloque elimina la ansiedad y te permite disfrutar tu partida de ocio sin remordimientos."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-03" accentColor="teal" objective="Repartes ingresos con equilibrio entre necesidades, disfrute y ahorro." />

          {/* CAP 4 */}
          <h2 id="presupuesto-base-cero" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 4. Presupuesto base cero frente al método de cuentas o sobres
          </h2>
          <p>
            El <strong>presupuesto base cero</strong> parte de una premisa sencilla y poderosa: antes de empezar el mes, cada unidad de tu ingreso neto recibe un nombre y un destino concreto —vivienda, comida, transporte, ocio, metas o ahorro— de modo que el dinero "sin asignar" quede exactamente en cero. Eso no significa vaciar tu cuenta bancaria, sino evitar que queden cientos de dólares flotando sin dueño que acaban evaporándose en compras sin rastro.
          </p>
          <p>
            Para quienes disfrutan revisando categorías, una hoja sencilla con presupuesto base cero ofrece máxima precisión. Sin embargo, si sabes que te cansarás de apuntar cada café a la segunda semana, existe una versión igual de eficaz y casi libre de mantenimiento: el <strong>sistema de tres cuentas separadas</strong> (o sobres digitales). En este esquema, el dinero se reparte físicamente el día de cobro entre una cuenta para fijos, una tarjeta con saldo acotado para ocio y una cuenta aparte para ahorro.
          </p>
          <p>
            Separar el ahorro en una entidad o subcuenta distinta —idealmente sin tarjeta de débito en tu cartera— introduce una barrera visual imbatible. Cuando abres la app de tu cuenta diaria y ves solo lo asignado a la semana en curso, tu cerebro ajusta el ritmo de gasto de forma natural y tu colchón queda fuera del alcance de un impulso momentáneo.
          </p>

          <ScenarioCompareCard
            title="Presupuesto Base Cero Detallado vs. Sistema de 3 Cuentas Automáticas"
            subtitle="Dos formas válidas de asignar el 100 % de tu ingreso; elige la que sostendrás todo el año"
            accentColor="teal"
            scenarios={[
              {
                label: "Presupuesto Base Cero en Hoja",
                badge: "Máximo detalle",
                tone: "indigo",
                metrics: [
                  { label: "Tiempo semanal", value: "15–20 min" },
                  { label: "Control por categoría", value: "Muy alto" },
                  { label: "Riesgo de abandono", value: "Medio-alto si es rígido" },
                ],
                summary: "Ideal durante tus primeros 2–3 meses de diagnóstico o si tienes varias metas y deudas que ajustar al céntimo.",
              },
              {
                label: "Sistema de 3 Subcuentas",
                badge: "Recomendado a largo plazo",
                tone: "emerald",
                metrics: [
                  { label: "Tiempo semanal", value: "0–5 min" },
                  { label: "Control de fugas", value: "Automático por saldo" },
                  { label: "Adherencia anual", value: "Muy alta" },
                ],
                summary: "Cuenta 1 (Nómina y Fijos), Cuenta 2 (Ocio semanal con tope) y Cuenta 3 (Ahorro separado sin tarjeta a mano).",
              },
            ]}
            takeaway="Puedes combinar ambos: haz el reparto base cero en 10 minutos el día 1 y ejecuta el movimiento mediante 3 cuentas separadas."
          />

          <FormulaCard
            title="Verificación del Presupuesto Base Cero"
            formula="Pendiente por Asignar = Ingreso Neto − (Fijos + Variables + Ahorro + Metas) = 0"
            variables={[
              { symbol: "Fijos", label: "Alquiler/hipoteca, suministros, seguros, internet y cuotas mínimas." },
              { symbol: "Variables", label: "Supermercado, transporte diario y ocio consciente presupuestado." },
              { symbol: "Ahorro + Metas", label: "Fondo de emergencia, Sinking Funds e inversión de largo plazo." },
            ]}
            example={{
              title: "Reparto completo de $1,500 netos el día 1",
              inputs: ["Ingreso neto: $1,500", "Fijos: $750", "Variables y ocio: $400", "Ahorro: $250", "Metas anuales: $100"],
              calculation: "Total asignado = $750 + $400 + $250 + $100 = $1,500\nSaldo sin asignar = $1,500 − $1,500 = $0",
              result: "$0 flotando sin propósito → cada dólar tiene trabajo asignado",
            }}
            takeaway="Dar nombre al dinero antes de gastarlo evita preguntarte el día 25 en qué se fue el sueldo."
            accentColor="teal"
          />

          <MythVsEvidenceCard
            title="Guardar el ahorro en la misma cuenta corriente donde pasas la tarjeta a diario"
            mythLabel="Trampa visual"
            myth="Mantener tu fondo de emergencia mezclado en la misma cuenta corriente donde pagas el supermercado, viendo un saldo total abultado de $3,500."
            consequence="El cerebro interpreta que sobra dinero disponible y, entre salidas y caprichos graduales, vas comiendo tu colchón sin darte cuenta."
            evidenceLabel="Práctica recomendada"
            evidence="Separa el ahorro desde el día del cobro hacia una cuenta remunerada distinta o subcuenta sin tarjeta asociada. Deja en la cuenta diaria solo el flujo del mes."
            explanation="La separación física de cuentas aprovecha el principio de 'ojos que no ven la reserva, tarjeta que no la gasta'."
            source="Arquitectura de cuentas separadas — Finanzas conductuales aplicadas al ahorro familiar."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Diseña tu esquema de 3 cuentas indicando qué banco o subcuenta cumplirá el rol de Fijos, Ocio diario y Ahorro separado.",
              "Explica por qué incluir una partida explícita de 'Ocio sin culpa' hace más duradero un presupuesto base cero."
            ]}
            solutionText={`Estructura sugerida sin comisiones:\n1. Cuenta A (Fijos): recibe la nómina y paga alquiler, suministros, supermercado y recibos.\n2. Cuenta B (Ocio): recibe una transferencia semanal fija (ej. $70 cada lunes) para restaurantes, cafés y hobbies.\n3. Cuenta C (Colchón): cuenta remunerada aparte que recibe el ahorro el día 2.\n\nPor qué incluir 'Ocio sin culpa': un presupuesto prohibitivo genera fatiga y rebotes de gasto; acotar un margen libre vuelve sostenible el sistema durante años.`}
            solutionExplanation="Un sistema sencillo que aguanta tu rutina real siempre vence a una hoja perfecta que abandonas al tercer martes."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-04" accentColor="teal" objective="Organizas tus cuentas por propósito separando gasto diario de ahorro." />

          {/* CAP 5 */}
          <h2 id="auditoria-gastos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 5. Auditoría de gastos fijos, suscripciones fantasma y gasto hormiga
          </h2>
          <p>
            Los cargos recurrentes están diseñados para pasar desapercibidos: $12 por una plataforma de series que apenas abres, $10 por almacenamiento duplicado, $15 de exceso en tu tarifa móvil y $9 cada vez que pides comida con comisión de envío. Mirados de uno en uno parecen insignificantes, pero cuando los multiplicas por doce meses descubres que se llevan entre $800 y $1,200 al año —el equivalente a unas vacaciones completas o un mes entero de tu fondo de emergencia—.
          </p>
          <p>
            Una auditoría inteligente no consiste en vivir con austeridad extrema ni en renunciar al café que realmente disfrutas cada mañana. Consiste en eliminar el <strong>gasto fantasma</strong> (pagos automáticos por servicios que ya no aprovechas) y el <strong>gasto hormiga inconsciente</strong> (comisiones de envío, recargos evitables o compras por inercia que no te generan alegría real).
          </p>
          <p>
            Para el entretenimiento digital funciona de maravilla la <strong>técnica de rotación mensual</strong>: en lugar de pagar cuatro plataformas de streaming en paralelo durante todo el año, mantén activa solo una cada mes, disfruta las series pendientes, cancela la renovación y cambia a la siguiente el mes próximo. Verás exactamente el mismo contenido pagando una cuarta parte del coste anual.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Fuga recurrente habitual</th>
                  <th className="px-4 py-3 font-bold">Coste mensual</th>
                  <th className="px-4 py-3 font-bold">Impacto anual</th>
                  <th className="px-4 py-3 font-bold">Acción sin perder calidad de vida</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">2 plataformas de video sin uso</td>
                  <td className="px-4 py-3 text-slate-700">$24</td>
                  <td className="px-4 py-3 text-rose-700 font-semibold">$288 / año</td>
                  <td className="px-4 py-3 text-slate-600">Rotar 1 sola suscripción activa cada mes</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Comisiones de envío comida (3x/sem)</td>
                  <td className="px-4 py-3 text-slate-700">$36</td>
                  <td className="px-4 py-3 text-rose-700 font-semibold">$432 / año</td>
                  <td className="px-4 py-3 text-slate-600">Recoger en local o dejar cena lista para 2 noches</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Plan móvil sobredimensionado</td>
                  <td className="px-4 py-3 text-slate-700">$15</td>
                  <td className="px-4 py-3 text-rose-700 font-semibold">$180 / año</td>
                  <td className="px-4 py-3 text-slate-600">Ajustar gigas al consumo real de los últimos 3 meses</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Total recuperable ejemplo</td>
                  <td className="px-4 py-3 font-bold text-teal-800">$75</td>
                  <td className="px-4 py-3 font-bold text-teal-800">$900 / año</td>
                  <td className="px-4 py-3 text-slate-700">Redirigir directo a transferencia automática de ahorro</td>
                </tr>
              </tbody>
            </table>
          </div>

          <EditorialTemplateCard
            title="Plantilla de Auditoría Trimestral de Suscripciones y Fugas"
            category="Auditoría de Gastos"
            accentColor="teal"
            template={`AUDITORÍA DE CARGOS RECURRENTES (Fecha: ____ / ____ / 2026)

1. Servicio / App: ________________________
   - Coste mensual: $______  | Coste anual (×12): $______
   - Última vez que lo usé realmente: ___________________
   - Decisión: [ ] Mantener  [ ] Rotar  [ ] Cancelar hoy

2. Servicio / App: ________________________
   - Coste mensual: $______  | Coste anual (×12): $______
   - Última vez que lo usé realmente: ___________________
   - Decisión: [ ] Mantener  [ ] Rotar  [ ] Cancelar hoy

3. Revisión de comisiones bancarias y tarifas:
   - Mantenimiento de cuenta / tarjeta: $______ → ¿Eliminable? Sí / No
   - Comisiones de entregas a domicilio último mes: $______

RESUMEN DE AHORRO RECUPERADO:
• Ahorro mensual liberado: $______
• Ahorro anual (×12): $______ → Aumentar transferencia automática de ahorro en esa cifra.`}
            usageTip="Revisa esta ficha el primer fin de semana de cada trimestre mirando el buscador de tu correo con palabras como 'recibo', 'factura', 'suscripción' o 'renovación'."
          />

          <MythVsEvidenceCard
            title="Activar pruebas gratuitas sin cancelar la renovación automática"
            mythLabel="Fuga silenciosa"
            myth="Suscribirte a una prueba de '7 días gratis' con tu tarjeta principal confiando en que recordarás cancelarla la próxima semana."
            consequence="Al octavo día llega un cargo sorpresa —muchas veces por la anualidad completa— por un servicio que apenas abriste una vez."
            evidenceLabel="Práctica recomendada"
            evidence="Cancela la renovación automática el mismo minuto en que activas la prueba gratuita (la mayoría mantiene el acceso completo durante los 7 días) o crea una alarma inmediata para el día 5."
            explanation="Desactivar la renovación al instante protege tu cuenta sin renunciar a probar la herramienta con calma."
            source="Protección al consumidor frente a renovaciones automáticas — CFPB."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Revisa tus últimos 2 meses de extractos bancarios y tiendas de aplicaciones (App Store / Google Play) y cancela hoy mismo al menos 1 suscripción sin uso en los últimos 30 días.",
              "Multiplica el ahorro mensual obtenido por 12 y programa ese mismo monto hacia tu cuenta de ahorro."
            ]}
            solutionText={`Ejemplo real de impacto:\n• Cancelar 1 plataforma de streaming sin uso ($14/mes) + 1 app de productividad duplicada ($8/mes) = $22/mes.\n• Impacto anual: $22 × 12 = $264 recuperados sin renunciar a nada que estuvieras usando.\n• Acción clave: si no trasladas esos $22 a tu ahorro automático, acabarán diluyéndose en otros gastos menores.`}
            solutionExplanation="Recortar aquello que ni siquiera estás usando produce alivio financiero inmediato con cero sensación de sacrificio."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Presupuesto y Fugas"
            question="¿Por qué funciona mejor tener el ahorro en una cuenta separada y automatizada que intentar guardar 'lo que sobre a fin de mes'?"
            options={[
              "Porque el gasto tiende a expandirse hasta cubrir todo el saldo disponible en tu cuenta diaria; separar primero garantiza la meta",
              "Porque los bancos prohíben ahorrar en cuenta nómina",
              "Porque la regla 50/30/20 exige cuentas en efectivo",
              "Porque elimina la necesidad de revisar suscripciones"
            ]}
            correctIndex={0}
            explanation="Correcto: automatizar el apartado el día 1 protege tu meta frente al gasto cotidiano."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-05" accentColor="teal" objective="Eliminas cargos fantasma y dimensionas ahorros en escala anual." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Sistema Automático y Deudas</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: ahorro automático, fondo de emergencia y estrategia de deudas.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="pagate-primero" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-teal-600 shrink-0" /> 6. Págate primero: automatizar transferencias el mismo día de cobro
          </h2>
          <p>
            Intentar ahorrar lo que sobra el día 30 choca contra una ley cotidiana del comportamiento: el gasto se expande de forma silenciosa hasta ocupar casi todo el dinero visible en la cuenta. El principio de <strong>págate primero</strong> invierte exactamente esa secuencia: tratas tu ahorro como la primera factura obligatoria del mes, transfiriéndolo el día siguiente al ingreso de tu nómina antes de empezar a gastar en salidas o compras opcionales.
          </p>
          <p>
            La verdadera magia aparece cuando configuras esa orden como una <strong>transferencia periódica automática</strong> en tu banca online. Así tomas una buena decisión una sola vez —en cinco minutos tranquilos— y el sistema la ejecuta doce veces al año incluso en meses estresantes, festivos o llenos de trabajo. Si hoy partes desde cero, comienza con un porcentaje cómodo como el 10 % durante tres meses, sube al 12 % en el segundo trimestre y apunta gradualmente al 15–20 %.
          </p>
          <p>
            Al sostener esa transferencia automática durante varios años —y pasar el excedente a vehículos rentables una vez cubierto tu colchón—, el tiempo trabaja a tu favor mediante el interés compuesto. Usa el simulador interactivo de abajo para observar cómo una aportación automática constante construye un capital real muy superior a la suma de tus aportes mensuales.
          </p>

          <ProtocolCard
            title="Calendario bancario automático al cobrar"
            subtitle="Configura una vez tu circuito mensual para ahorrar sin pensar"
            duration="10 min"
            intensity="Automatización base"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Día 1 (o día de nómina): entrada de ingreso neto",
                detail: "Tu salario entra en la cuenta principal destinada a gastos fijos del hogar.",
              },
              {
                label: "Día 2: transferencia automática de ahorro y metas",
                detail: "Se mueve automáticamente tu 10–20 % hacia la cuenta de colchón/metas (más la cuota mensual de Sinking Funds).",
                cue: "Programa siempre al día siguiente del cobro habitual para evitar sobregiros si el banco retrasa unas horas.",
              },
              {
                label: "Día 3–5: domiciliación de recibos esenciales",
                detail: "Alquiler, internet, electricidad y pago total de tarjeta quedan automatizados para evitar intereses por olvido.",
              },
              {
                label: "Resto del mes: vive tranquilo con el saldo libre",
                detail: "Lo que queda en tu cuenta de ocio semanal puedes gastarlo sin culpa sabiendo que tu futuro ya fue financiado primero.",
              },
            ]}
            note="Progresión sugerida desde cero: Meses 1–3 al 10 % → Meses 4–6 al 12 % → Mes 7 en adelante al 15–20 %."
          />

          <FinanceCalculatorCard
            mode="compound"
            title="Simulador de Ahorro Automático e Interés Compuesto"
            subtitle="Visualiza cuánto capital nominal y poder adquisitivo real acumula una transferencia automática constante con el paso de los años."
            accentColor="teal"
            defaults={{ initial: 500, monthly: 200, years: 15, nominalRate: 6, inflation: 2.5, ter: 0.2 }}
          />

          <MythVsEvidenceCard
            title="Decidir manualmente el día 30 cuánto transferir a ahorros"
            mythLabel="Dependencia de la motivación"
            myth="Esperar al final del mes para comprobar si 'fue un mes tranquilo' y transferir a mano lo que haya sobrado en la cuenta corriente."
            consequence="Casi todos los meses surge un cumpleaños, una cena o un capricho menor que consume el sobrante y deja el ahorro en cero."
            evidenceLabel="Práctica recomendada"
            evidence="Automatiza una transferencia periódica el día posterior al cobro por una cantidad realista y sostenible, y ajústala al alza cada semestre."
            explanation="Cuando el ahorro ocurre por defecto, tu vida cotidiana se adapta en pocas semanas al saldo restante sin sentir privación diaria."
            source="Estudios de automatización del ahorro (Save More Tomorrow — Thaler & Benartzi)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Entra hoy en tu app bancaria y programa una transferencia periódica mensual hacia una cuenta separada para el día siguiente a tu fecha habitual de cobro.",
              "Anota en tu calendario un recordatorio dentro de 90 días para evaluar si puedes subir esa transferencia un 2 % adicional."
            ]}
            solutionText={`Checklist de configuración exitosa:\n• Importe inicial sostenible: por ejemplo, $120 o el 10 % de tu ingreso neto.\n• Fecha de ejecución: 24–48 horas después del ingreso de tu nómina.\n• Destino: subcuenta o cuenta remunerada distinta a tu tarjeta diaria.\n• Resultado: 12 aportes garantizados al año sin depender de tu estado de ánimo.`}
            solutionExplanation="Una transferencia automática modesta mantenida 12 meses acumula mucho más que una promesa ambiciosa que solo cumples en enero."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-06" accentColor="teal" objective="Dejas de depender de disciplina diaria automatizando tu ahorro." />

          {/* CAP 7 */}
          <h2 id="fondo-emergencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 7. Fondo de emergencia: por qué 3 a 6 meses de gastos esenciales
          </h2>
          <p>
            El <strong>fondo de emergencia</strong> es el cimiento de toda salud financiera: sin él, cualquier avería del coche, urgencia dental o retraso salarial te obliga a recurrir a tarjetas de crédito caras o a vender inversiones en el peor momento. Su función no es hacerse rico ni batir al mercado, sino comprar tranquilidad inmediata y tiempo para tomar buenas decisiones cuando ocurre un imprevisto serio.
          </p>
          <p>
            Un error muy común al dimensionarlo consiste en multiplicarlo sobre el salario total. En realidad, el colchón se calcula sobre tus <strong>gastos básicos indispensables</strong> —vivienda, alimentación en casa, suministros, transporte necesario, seguros y pagos mínimos de deuda—, excluyendo viajes, suscripciones de ocio o compras discrecionales que pausarías al instante en una crisis. Con esa cifra clara, una meta de <strong>3 meses</strong> suele bastar si tienes empleo muy estable y pocos dependientes, mientras que <strong>6 meses</strong> es el objetivo prudente para familias con hijos o profesionales con ingresos variables.
          </p>
          <p>
            Tan importante como juntar el dinero es definir de antemano qué califica como emergencia real y qué no. Si llamas emergencia a las rebajas de invierno, a una invitación de boda o a las vacaciones de verano, vaciarás el colchón cada pocos meses y quedarás desprotegido cuando de verdad lo necesites.
          </p>

          <FormulaCard
            title="Cálculo Exacto de tu Fondo de Emergencia"
            formula="Meta de Colchón = Gastos Esenciales Mensuales × Meses de Cobertura (3 a 6)"
            variables={[
              { symbol: "Gastos Esenciales", label: "Mínimo vital mensual: techo, comida básica, luz/agua, transporte y cuotas obligatorias." },
              { symbol: "3 Meses", label: "Nivel mínimo operativo para empleo estable, sin dependientes y sector con alta demanda." },
              { symbol: "6 Meses", label: "Nivel sólido para familias, un solo ingreso en casa o trabajadores independientes." },
            ]}
            example={{
              title: "Hogar con gastos esenciales de $950 al mes",
              inputs: ["Vivienda + servicios: $550", "Comida básica: $260", "Transporte + mínimos: $140", "Total esencial: $950/mes"],
              calculation: "Meta mínima (3 meses) = $950 × 3 = $2,850\nMeta sólida (6 meses) = $950 × 6 = $5,700",
              result: "Hito 1: $2,850 (3 meses) → Hito 2: $5,700 (6 meses)",
            }}
            takeaway="Al ritmo de $250 mensuales de ahorro, alcanzas tu primer hito de 1 mes en menos de 4 meses y 3 meses completos en menos de un año."
            accentColor="teal"
          />

          <ScenarioCompareCard
            title="Regla de Uso: Emergencia Real vs. Falsa Emergencia"
            subtitle="Una emergencia genuina cumple tres filtros: es inesperada, necesaria y urgente"
            accentColor="teal"
            scenarios={[
              {
                label: "SÍ es una emergencia real",
                badge: "Usar colchón sin culpa",
                tone: "emerald",
                metrics: [
                  { label: "Ingresos", value: "Despido o baja sin sueldo" },
                  { label: "Salud", value: "Urgencia médica o dental" },
                  { label: "Hogar / Trabajo", value: "Avería vital del auto o techo" },
                ],
                summary: "Usa el fondo con tranquilidad; para eso lo construiste. Después prioriza reponerlo gradualmente.",
              },
              {
                label: "NO es una emergencia",
                badge: "Planificar con Sinking Fund",
                tone: "rose",
                metrics: [
                  { label: "Consumo", value: "Rebajas de ropa o móvil nuevo" },
                  { label: "Calendario", value: "Navidad o regalos olvidados" },
                  { label: "Ocio", value: "Vacaciones o escapadas" },
                ],
                summary: "Todos estos gastos son previsibles o discrecionales; se financian con ahorro por metas, nunca tocando la red de seguridad.",
              },
            ]}
            takeaway="Si un gasto ocurre todos los años en la misma fecha, no es una emergencia: es falta de prorrateo mensual."
          />

          <MythVsEvidenceCard
            title="Invertir tu fondo de emergencia en bolsa o criptomonedas"
            mythLabel="Riesgo mal ubicado"
            myth="Colocar tu único colchón de seguridad en acciones volátiles o criptoactivos porque 'en una cuenta bancaria renta poco'."
            consequence="Las crisis laborales suelen coincidir con caídas bursátiles del 25–40 %; si necesitas el dinero en ese momento, vendes a la fuerza consolidando pérdidas graves."
            evidenceLabel="Práctica recomendada"
            evidence="El fondo de emergencia prioriza liquidez inmediata y estabilidad de capital al 100 %. La búsqueda de rentabilidad alta corresponde exclusivamente al dinero que sobra por encima del colchón."
            explanation="El fondo de emergencia actúa como seguro financiero de tu patrimonio: su éxito se mide por estar íntegro y disponible el día que ocurre un imprevisto."
            source="Bogleheads Wiki — Principios de reserva líquida y asignación de activos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Suma únicamente tus gastos indispensables de supervivencia mensual (sin ocio ni suscripciones opcionales).",
              "Multiplica esa cifra por 3 y por 6, y calcula cuántos meses tardarías en llegar al primer hito con tu ahorro mensual actual."
            ]}
            solutionText={`Ejemplo de cálculo rápido:\n• Gastos básicos mensuales: $900.\n• Primer mini-hito (1 mes): $900 → elimina el riesgo de volver a usar tarjeta por imprevistos menores.\n• Meta 3 meses: $2,700 | Meta 6 meses: $5,400.\n• Si apartas $225/mes: completas el primer mes en 4 meses y los 3 meses en 12 meses.`}
            solutionExplanation="Dividir la meta grande en hitos visibles (1 mes → 3 meses → 6 meses) mantiene alta la motivación."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-07" accentColor="teal" objective="Dimensionas tu fondo de emergencia sobre gastos básicos reales." />

          {/* CAP 8 */}
          <h2 id="donde-guardar-fondo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-teal-600 shrink-0" /> 8. Dónde guardar el colchón: liquidez inmediata vs cuentas remuneradas
          </h2>
          <p>
            Guardar tu fondo de emergencia en efectivo dentro de casa lo expone a robos, incendios y pérdida segura frente a la inflación cada año. En el extremo opuesto, encerrarlo en un depósito a plazo fijo de veinticuatro meses con penalización por rescate o en un inmueble ilíquido anula por completo su propósito cuando necesitas pagar una reparación el lunes por la mañana.
          </p>
          <p>
            El hogar ideal para tu colchón combina tres cualidades: <strong>liquidez en 0 a 48 horas</strong> sin penalizaciones, <strong>seguridad regulatoria</strong> en una entidad supervisada y cubierta por el fondo de garantía de depósitos de tu país, y una <strong>remuneración razonable</strong> que amortigüe parte de la inflación sin introducir sobresaltos de mercado. Las cuentas remuneradas a la vista y los fondos monetarios gubernamentales de muy corto plazo suelen cumplir muy bien este equilibrio.
          </p>
          <p>
            Antes de abrir una cuenta remunerada, lee dos detalles en la letra pequeña: comprueba que no existan comisiones de mantenimiento ocultas ni requisitos absurdos de gasto mínimo con tarjeta, y verifica si la tasa anunciada es permanente o una promoción temporal de tres meses que luego cae cerca del 0 %.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Vehículo de custodia</th>
                  <th className="px-4 py-3 font-bold">Disponibilidad</th>
                  <th className="px-4 py-3 font-bold">Riesgo de precio</th>
                  <th className="px-4 py-3 font-bold">Adecuado para colchón</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Efectivo físico en casa</td>
                  <td className="px-4 py-3 text-slate-700">Inmediata</td>
                  <td className="px-4 py-3 text-rose-700 font-semibold">Alto (robo + 100 % inflación)</td>
                  <td className="px-4 py-3 text-slate-600">Solo pequeña caja menor (1–2 semanas)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cuenta corriente al 0 % con comisión</td>
                  <td className="px-4 py-3 text-slate-700">Inmediata</td>
                  <td className="px-4 py-3 text-amber-700 font-semibold">Erosión doble (inflación + comisiones)</td>
                  <td className="px-4 py-3 text-slate-600">No recomendable</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cuenta remunerada regulada sin comisiones</td>
                  <td className="px-4 py-3 text-emerald-700 font-semibold">0–24 horas</td>
                  <td className="px-4 py-3 text-emerald-700 font-semibold">Muy bajo (garantía oficial)</td>
                  <td className="px-4 py-3 text-emerald-700 font-semibold">Ideal para la mayoría</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Fondo monetario / Letras corto plazo</td>
                  <td className="px-4 py-3 text-slate-700">24–48 horas hábiles</td>
                  <td className="px-4 py-3 text-emerald-700 font-semibold">Muy bajo</td>
                  <td className="px-4 py-3 text-emerald-700 font-semibold">Excelente complemento para tramo 2</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Checklist para elegir cuenta remunerada segura"
            subtitle="Valida estos 4 criterios antes de transferir tu reserva de emergencia"
            duration="15 min"
            intensity="Filtro de seguridad"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Disponibilidad total en 0–48 horas sin penalización",
                detail: "Comprueba que puedes transferir de vuelta a tu cuenta principal cualquier día laborable sin perder los intereses ya devengados.",
              },
              {
                label: "Cero comisiones de mantenimiento ni vinculaciones forzadas",
                detail: "Evita cuentas que exijan contratar seguros caros o gastar un mínimo mensual con tarjeta para mantener la tasa.",
              },
              {
                label: "Entidad supervisada y cobertura de garantía de depósitos",
                detail: "Verifica en el regulador bancario oficial de tu país que la entidad está autorizada y protegida hasta el límite legal vigente.",
                cue: "Desconfía de apps no reguladas que prometen rentabilidades garantizadas muy por encima de los bonos del Estado.",
              },
              {
                label: "Separación visual respecto a tu cuenta diaria",
                detail: "Mantén la reserva en una cuenta o entidad diferente para no confundirla con el presupuesto mensual.",
              },
            ]}
            note="Ejemplo orientativo: un colchón de $3,600 al 4 % anual bruto genera $144 al año con disponibilidad inmediata y sin asumir volatilidad bursátil."
          />

          <MythVsEvidenceCard
            title="Dejar el fondo parado al 0 % pagando comisiones de mantenimiento"
            mythLabel="Inercia costosa"
            myth="Mantener $3,000 o $5,000 en la cuenta tradicional de toda la vida que paga 0 % de interés y cobra $8 al mes de mantenimiento."
            consequence="Pierdes dinero por partida doble cada año: $96 en comisiones evitables más el poder adquisitivo que se lleva la inflación."
            evidenceLabel="Práctica recomendada"
            evidence="Mueve tu fondo a una cuenta remunerada gratuita o instrumento líquido de bajo riesgo en entidad regulada: mantienes la misma liquidez y compensas parte de la inflación."
            explanation="Optimizar la custodia del colchón es una mejora de diez minutos que trabaja todos los días del año sin añadir riesgo de mercado."
            source="Educación financiera sobre productos de ahorro líquidos — Banco de España / CNMV."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Calcula la diferencia anual entre mantener $3,000 en una cuenta al 0 % (con $6/mes de comisión) frente a una cuenta remunerada gratuita al 3.5 %.",
              "Compara hoy dos cuentas remuneradas reguladas disponibles en tu país revisando liquidez, comisiones y límite de cobertura oficial."
            ]}
            solutionText={`Cálculo comparativo sobre $3,000:\n• Cuenta tradicional al 0 % con comisión de $6/mes → −$72 al año.\n• Cuenta remunerada gratuita al 3.5 % bruto → +$105 al año antes de impuestos.\n• Brecha total anual: $177 de mejora real con exactamente la misma disponibilidad inmediata.`}
            solutionExplanation="Sin asumir riesgo extra, cuidar dónde duerme tu colchón evita fugas silenciosas año tras año."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-08" accentColor="teal" objective="Eliges vehículos líquidos y regulados para custodiar tu colchón." />

          {/* CAP 9 */}
          <h2 id="salir-de-deudas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-teal-600 shrink-0" /> 9. Salir de deudas caras: método Bola de Nieve vs Avalancha
          </h2>
          <p>
            Pagar únicamente el mínimo de una tarjeta de crédito al 40 % anual mientras guardas dinero en una cuenta al 4 % equivale a llenar un balde con un agujero enorme en el fondo. Cada mes que arrastras deuda de consumo cara, el interés compuesto trabaja activamente en tu contra. Por eso, tras reunir un mini colchón inicial equivalente a un mes básico para evitar recaídas, tu máxima prioridad financiera es liquidar las deudas con tasas superiores al 12–15 % anual.
          </p>
          <p>
            Existen dos estrategias estructuradas y probadas para lograrlo: el <strong>método Avalancha</strong> y el <strong>método Bola de Nieve</strong>. En ambos sistemas pagas puntualmente el mínimo en todas tus deudas para evitar recargos por mora y concentras el 100 % de tu capacidad extra de pago sobre una única deuda objetivo. Cuando esa deuda queda en cero, sumas toda su cuota liberada al pago de la siguiente, creando un efecto cascada cada vez más rápido.
          </p>
          <p>
            La diferencia está en el criterio de ordenación: <strong>Avalancha</strong> ataca primero la deuda con la tasa de interés (CAT/TAE) más alta, logrando el máximo ahorro matemático en intereses; <strong>Bola de Nieve</strong> ataca primero el saldo pendiente más pequeño para cerrar cuentas rápido y generar victorias psicológicas visibles. Elegir el método que te mantenga constante hasta la última cuota importa más que la discusión teórica.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Método</th>
                  <th className="px-4 py-3 font-bold">Orden de pago extra</th>
                  <th className="px-4 py-3 font-bold">Cuándo elegirlo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Avalancha</td>
                  <td className="px-4 py-3 text-slate-700">De tasa de interés MÁS ALTA → más baja</td>
                  <td className="px-4 py-3 text-slate-600">Ahorras máximo dinero en intereses totales</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Bola de Nieve</td>
                  <td className="px-4 py-3 text-slate-700">De saldo pendiente MÁS PEQUEÑO → más grande</td>
                  <td className="px-4 py-3 text-slate-600">Necesitas motivación rápida liquidando cuentas chicas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ScenarioCompareCard
            title="Ejemplo Práctico: Tarjeta A ($1,200 al 42 %) y Préstamo B ($450 al 18 %)"
            subtitle="Suponiendo que pagas los mínimos en ambas y destinas $250 extra cada mes a una sola deuda objetivo"
            accentColor="teal"
            scenarios={[
              {
                label: "Estrategia Avalancha",
                badge: "Menor coste total",
                tone: "emerald",
                metrics: [
                  { label: "Objetivo #1", value: "Tarjeta A ($1,200 al 42 %)" },
                  { label: "Ventaja principal", value: "Corta intereses caros rápido" },
                  { label: "Ahorro en intereses", value: "Máximo matemático" },
                ],
                summary: "Destinas los $250 extra a la tarjeta del 42 % hasta dejarla en $0; luego vuelcas toda su cuota sobre el préstamo del 18 %.",
              },
              {
                label: "Estrategia Bola de Nieve",
                badge: "Victoria rápida",
                tone: "indigo",
                metrics: [
                  { label: "Objetivo #1", value: "Préstamo B ($450 al 18 %)" },
                  { label: "Primera deuda en $0", value: "En menos de 2 meses" },
                  { label: "Ventaja principal", value: "Impulso psicológico inmediato" },
                ],
                summary: "Eliminas el préstamo pequeño casi de inmediato, reduces a la mitad tus recibos y atacas la tarjeta con flujo reforzado.",
              },
            ]}
            takeaway="Ambas estrategias vencen con creces a repartir pagos pequeños al azar; cancelar una deuda al 42 % equivale a ganar un 42 % garantizado y libre de impuestos."
          />

          <MythVsEvidenceCard
            title="Repartir abonos pequeños entre cuatro deudas a la vez"
            mythLabel="Esfuerzo diluido"
            myth="Abonar $25 extra a cada una de tus cuatro deudas en paralelo —o limitarte al pago mínimo— intentando avanzar en todas simultáneamente."
            consequence="Ninguna deuda desaparece durante años, el pago mensual obligatorio no baja y el desánimo hace que abandones el plan."
            evidenceLabel="Práctica recomendada"
            evidence="Paga el mínimo en todas menos en una sola deuda objetivo, donde concentras el 100 % de tu abono extra. Al liquidarla, suma toda su cuota liberada a la siguiente."
            explanation="Concentrar el flujo genera un efecto cascada que acorta drásticamente el plazo total y libera liquidez mensual visible."
            source="Metodologías de amortización acelerada de deudas de consumo — CFPB."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Haz una lista en una sola hoja con todas tus deudas actuales anotando: Acreedor, Saldo pendiente, Tasa anual (CAT/TAE) y Cuota mínima mensual.",
              "Ordénalas según Avalancha y según Bola de Nieve, y elige cuál aplicarás desde tu próximo cobro."
            ]}
            solutionText={`Modelo de tabla personal:\n1. Tarjeta A | Saldo: $1,200 | TAE: 42 % | Mínimo: $60\n2. Préstamo B | Saldo: $450 | TAE: 18 % | Mínimo: $45\n\nDecisión: si la brecha de intereses es muy grande (42 % vs 18 %) y te motiva ahorrar cada dólar, elige Avalancha. Si tienes 4–5 deudas chicas que te saturan mentalmente, usa Bola de Nieve para cerrar las dos más pequeñas en los primeros 90 días.`}
            solutionExplanation="Ver las tasas reales escritas en papel hace evidente por qué cancelar deuda cara es tu mejor inversión inmediata."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-09" accentColor="teal" objective="Aplicas estrategias estructuradas para eliminar deudas de alto interés." />

          {/* CAP 10 */}
          <h2 id="inflacion-estilo-vida" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-teal-600 shrink-0" /> 10. Inflación del estilo de vida: qué hacer cuando sube tu ingreso
          </h2>
          <p>
            Resulta sorprendente ver cuántas personas que hoy ganan el doble o el triple que hace cinco años siguen sintiendo exactamente la misma tensión antes de fin de mes. El fenómeno se llama <strong>inflación del estilo de vida</strong>: cada ascenso, cambio de empleo o cliente nuevo viene acompañado de un alquiler más alto, un coche financiado nuevo y cenas más frecuentes que absorben el 100 % de la mejora salarial.
          </p>
          <p>
            El truco para romper ese ciclo sin vivir como un asceta es preacordar la <strong>regla 50/50 para aumentos e ingresos extra</strong>. Cada vez que sube tu salario neto o recibes un bono, destinas automáticamente al menos la mitad del incremento a reforzar tu transferencia de ahorro o amortizar deuda, y disfrutas la otra mitad mejorando tu calidad de vida hoy.
          </p>
          <p>
            Este enfoque funciona porque nunca llegas a acostumbrarte a gastar el 100 % del dinero nuevo. Mejoras tu día a día de forma real, celebras tu esfuerzo profesional sin resentimiento y, al mismo tiempo, tu tasa de ahorro escala del 10 % al 20 % o 30 % en pocos años casi sin esfuerzo consciente.
          </p>

          <FormulaCard
            title="Regla 50/50 ante Aumentos Salariales y Bonos"
            formula="Incremento de Ahorro = Aumento Neto × 50 %   |   Mejora de Vida = Aumento Neto × 50 %"
            variables={[
              { symbol: "Aumento Neto", label: "Subida mensual líquida real tras impuestos o importe neto de un bono/devolución." },
              { symbol: "50 % Ahorro", label: "Se añade el mismo primer mes a tu transferencia automática de ahorro o pago de deuda." },
              { symbol: "50 % Disfrute", label: "Se incorpora a tu presupuesto de calidad de vida evitando compromisos fijos rígidos." },
            ]}
            example={{
              title: "Ascenso de +$300 netos mensuales",
              inputs: ["Aumento neto mensual: +$300", "Ahorro previo: $200/mes"],
              calculation: "Nuevo ahorro adicional = $300 × 50 % = +$150/mes → total $350/mes\nMejora de estilo de vida = $300 × 50 % = +$150/mes",
              result: "Ahorras +$1,800 extras al año mientras mejoras tu mes a mes en $150",
            }}
            takeaway="Capturar la mitad de cada subida salarial acelera tu libertad financiera sin sentir ningún recorte."
            accentColor="teal"
          />

          <MythVsEvidenceCard
            title="Comprometer cuotas fijas plurianuales tras un ingreso puntual"
            mythLabel="Trampa del bono"
            myth="Recibir un bono anual o un proyecto extraordinario y celebrar financiando un coche de gama superior o mudándote a un alquiler mucho más caro."
            consequence="El bono entra una sola vez, pero las cuotas fijas se quedan sesenta meses reduciendo tu margen de maniobra si cambian tus ingresos."
            evidenceLabel="Práctica recomendada"
            evidence="Mantén tus gastos fijos estructurales contenidos y celebra los ingresos puntuales con experiencias o mejoras pagadas al contado tras apartar tu 50 % hacia metas."
            explanation="Unos costes fijos bajos equivalen a libertad real para cambiar de trabajo, emprender o superar un bache sin pánico."
            source="Gestión de ingresos marginales y prevención de lifestyle creep — Finanzas conductuales."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Si recibieras mañana una devolución fiscal o un bono neto de $1,000, escribe exactamente a qué dos destinos lo repartirías con la regla 50/50.",
              "Define qué ajuste harás en tu transferencia automática la próxima vez que suba tu salario neto."
            ]}
            solutionText={`Ejemplo de reparto de un bono de $1,000:\n• $500 (50 %) → directo al fondo de emergencia o amortización de la deuda más cara el mismo día del cobro.\n• $500 (50 %) → un viaje breve, renovar una herramienta útil o cena especial pagada al contado sin culpa.\n• Regla ante aumento mensual: actualizar la transferencia automática antes de cobrar la primera nómina nueva.`}
            solutionExplanation="Decidir el reparto antes de recibir el dinero impide que la emoción del momento lo convierta en nuevas cuotas fijas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Fondo y Deudas"
            question="¿Qué orden financiero tiene más sentido cuando tienes deudas de tarjeta al 45 % anual y cero ahorros?"
            options={[
              "Juntar primero un mini colchón rápido (ej. 1 mes básico) para evitar nuevas deudas y luego atacar deudas caras con Avalancha/Bola de Nieve",
              "Meter todo el sueldo en acciones volátiles",
              "Ahorrar en cuenta al 0 % ignorando la tarjeta del 45 %",
              "Pagar siempre solo el mínimo de la tarjeta"
            ]}
            correctIndex={0}
            explanation="Correcto: un pequeño colchón evita recaídas y liquidar el 45 % anual te libera intereses brutales."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-10" accentColor="teal" objective="Capitalizas aumentos de ingresos evitando la trampa del gasto fijo." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Metas, Ingresos Variables y Defensa</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: Sinking Funds, freelance, negociación y crédito.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="sinking-funds" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-teal-600 shrink-0" /> 11. Ahorro por metas con fecha (Sinking Funds: viajes, salud, impuestos)
          </h2>
          <p>
            Cada año llegan gastos grandes que descolocan a millones de presupuestos: el seguro del automóvil, los regalos de diciembre, la matrícula escolar, el mantenimiento dental o la sustitución de un ordenador cada cuatro años. Aunque muchos los viven como sobresaltos, ninguno es realmente inesperado: todos tienen fecha conocida en el calendario y pueden planificarse con calma.
          </p>
          <p>
            La herramienta para neutralizar esos picos se llama <strong>Sinking Fund</strong> (fondo de meta con fecha). Funciona de manera tan simple como eficaz: calculas cuánto costará ese gasto futuro, lo divides entre el número de meses que faltan y apartas esa fracción cada mes en una subcuenta dedicada llamada "Metas y Gastos Anuales". Cuando llega el recibo de $600 del seguro, el dinero ya lleva doce meses esperándote.
          </p>
          <p>
            Este método también protege tu fondo de emergencia de sufrir retiros constantes. Al separar en dos cajas distintas lo <em>imprevisible</em> (emergencias reales) y lo <em>previsible no mensual</em> (Sinking Funds), tus doce meses del año se vuelven estables, predecibles y libres de deudas estacionales.
          </p>

          <FormulaCard
            title="Prorrateo Mensual de Sinking Funds"
            formula="Cuota Mensual de Meta = Coste Total Estimado ÷ Meses Hasta la Fecha Objetivo"
            variables={[
              { symbol: "Coste Estimado", label: "Importe anual o plurianual del gasto previsible (seguro, viaje, equipo, impuestos)." },
              { symbol: "Meses Restantes", label: "Número de cobros disponibles antes de que llegue la fecha de pago (12, 24 o 48 meses)." },
              { symbol: "Subcuenta Metas", label: "Apartado separado del fondo de emergencia donde se acumulan estas cuotas." },
            ]}
            example={{
              title: "Plan anual combinado + renovación tecnológica a 4 años",
              inputs: ["Seguro + mantenimiento: $600/año", "Fiestas y regalos: $360/año", "Vacaciones: $960/año", "Ordenador cada 4 años: $1,200"],
              calculation: "Metas anuales = ($600 + $360 + $960) ÷ 12 = $160/mes\nRenovación tecnológica = $1,200 ÷ 48 meses = $25/mes",
              result: "$185/mes en Sinking Funds eliminan sobresaltos todo el año",
            }}
            takeaway="Convertir un golpe anual de $1,920 en cuotas planificadas de $160 evita endeudarte cada diciembre."
            accentColor="teal"
          />

          <MythVsEvidenceCard
            title="Vaciar el fondo de emergencia por gastos anuales previsibles"
            mythLabel="Confusión frecuente"
            myth="Tratar el seguro anual del coche, la vuelta al colegio o Navidad como 'emergencias inesperadas' y pagarlas sacando dinero de tu colchón principal."
            consequence="El fondo de emergencia nunca llega a consolidarse y te quedas vulnerable si en febrero aparece una avería o baja laboral real."
            evidenceLabel="Práctica recomendada"
            evidence="Abre una subcuenta separada llamada 'Gastos Anuales / Metas' y automatiza cada mes 1/12 de la suma de tus compromisos previsibles."
            explanation="Suavizar los picos del calendario convierte meses caóticos en meses idénticos y tranquilos."
            source="Planificación de gastos irregulares del hogar — CFPB Consumer Tools."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Anota 3 gastos grandes que sabes con certeza que llegarán en los próximos 12 meses (seguros, salud, viajes, regalos o impuestos).",
              "Suma los tres importes y divide el resultado entre 12 para conocer tu cuota mensual de Sinking Fund."
            ]}
            solutionText={`Ejemplo resuelto:\n• Seguro anual del vehículo: $480\n• Revisión dental y gafas: $240\n• Vacaciones de verano: $600\n• Suma anual = $1,320 ÷ 12 meses = $110/mes.\n• Resultado: apartando $110 cada día 2 en tu subcuenta de metas, cubres los tres eventos al contado sin tocar tu colchón.`}
            solutionExplanation="Anticipar lo previsible es una de las formas más rápidas de reducir el estrés financiero durante el año."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-11" accentColor="teal" objective="Aplanas picos previsibles del año usando Sinking Funds." />

          {/* CAP 12 */}
          <h2 id="ingresos-variables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 12. Presupuesto con ingresos variables o trabajo freelance
          </h2>
          <p>
            Si trabajas por cuenta propia, cobras comisiones o tienes ingresos estacionales, el mayor peligro consiste en adaptar tu estilo de vida a tu mejor mes del año y sufrir angustia cada vez que llega un trimestre flojo. Cuando facturas $2,600 en marzo y $800 en abril, un presupuesto pensado para nóminas fijas fracasa a menos que añadas una capa intermedia que estabilice el flujo.
          </p>
          <p>
            Esa capa se construye con dos reglas sencillas: primero, definir tu <strong>suelo básico mensual</strong> (lo mínimo imprescindible para cubrir vivienda, comida, suministros y compromisos esenciales); segundo, operar una <strong>cuenta puente de Auto-Sueldo</strong>. Todos los pagos de clientes aterrizan en esa cuenta profesional, de la cual separas al instante tu provisión de impuestos y solo te transfieres a ti mismo el mismo sueldo fijo cada día 1.
          </p>
          <p>
            En los meses de facturación alta, el excedente permanece en la cuenta puente hasta acumular dos o tres meses completos de tu auto-sueldo fijo. Desde ese momento, aunque un cliente se retrase tres semanas o agosto sea más lento, tu economía personal funciona con la misma calma que la de alguien con nómina estable.
          </p>

          <ProtocolCard
            title="Sistema de Auto-Sueldo para Ingresos Variables"
            subtitle="Convierte facturas irregulares en un salario mensual estable sin sustos fiscales"
            duration="20 min"
            intensity="Arquitectura freelance"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Calcula tu suelo mínimo mensual de supervivencia",
                detail: "Suma vivienda, alimentación básica, suministros y gastos esenciales (ejemplo: $850 + $300 + $120 = $1,270/mes).",
              },
              {
                label: "Separa impuestos el mismo día que cobra cada factura",
                detail: "Aparta de inmediato entre un 20 % y un 30 % (según tu tramo y país) hacia una subcuenta exclusiva para impuestos.",
                cue: "Ese dinero nunca fue ingreso disponible; tratarlo como intocable evita crisis en la declaración anual.",
              },
              {
                label: "Deposita el neto restante en tu Cuenta Puente",
                detail: "Acumula allí los excedentes de los meses fuertes hasta reunir un colchón operativo de 2–3 meses de sueldo base.",
              },
              {
                label: "Transfiérete un auto-sueldo fijo el día 1 de cada mes",
                detail: "Págate siempre la misma cifra hacia tu cuenta personal; solo reparte un bono extra cuando tu cuenta puente supere su techo.",
              },
            ]}
            note="Recuerda que un trabajador independiente necesita idealmente un fondo de emergencia personal de 6 meses además de su cuenta puente operativa."
          />

          <MythVsEvidenceCard
            title="Gastar el 100 % de una factura cobrada olvidando impuestos"
            mythLabel="Error clásico freelance"
            myth="Cobrar $3,000 por un proyecto grande y usarlo entero para gastos personales sin apartar la porción correspondiente a impuestos y cuotas sociales."
            consequence="Al llegar el trimestre o la declaración anual no hay liquidez disponible, obligando a pedir préstamos caros o pagar recargos fiscales."
            evidenceLabel="Práctica recomendada"
            evidence="Cada vez que entra un pago de cliente, transfiere ese mismo día el porcentaje fiscal estimado a una subcuenta separada que nunca utilizas para gastos cotidianos."
            explanation="Automatizar la provisión fiscal desde el primer cobro convierte el pago de impuestos en un trámite sin sobresaltos."
            source="Buenas prácticas de gestión de tesorería para autónomos y profesionales independientes."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Calcula tu suelo básico mensual si trabajas con ingresos variables (o el de tus últimos 3 meses si recibes comisiones).",
              "Si tus gastos básicos suman $1,100 al mes, determina cuánto debe acumular tu cuenta puente antes de repartirte un bono discrecional."
            ]}
            solutionText={`Referencia práctica:\n• Suelo mensual esencial: $1,100.\n• Meta inicial de Cuenta Puente (2–3 meses): entre $2,200 y $3,300 netos (ya descontada la provisión de impuestos).\n• Regla de bono: cuando la cuenta puente supere $3,300 tras un trimestre fuerte, puedes aplicar la regla 50/50 sobre el excedente (mitad a inversión/ahorro largo plazo y mitad a mejora personal).`}
            solutionExplanation="Estabilizar tu flujo mensual elimina la montaña rusa emocional típica del trabajo independiente."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-12" accentColor="teal" objective="Estabilizas ingresos variables separando impuestos y auto-sueldo." />

          {/* CAP 13 */}
          <h2 id="negociar-fijos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-teal-600 shrink-0" /> 13. Negociar facturas fijas grandes (seguros, telefonía, alquiler)
          </h2>
          <p>
            Privarte de un café pequeño varias veces por semana exige disciplina constante para ahorrar quizá $25 al mes. En cambio, dedicar quince minutos una vez al año a comparar y renegociar tu tarifa de internet, tu plan móvil, el seguro del automóvil o las comisiones bancarias suele ahorrar entre $30 y $80 todos los meses de forma automática y sin reducir en absoluto tu comodidad diaria.
          </p>
          <p>
            En telecomunicaciones, seguros y energía existe una asimetría muy conocida: las empresas reservan sus tarifas más competitivas para captar clientes nuevos mientras aplican subidas silenciosas del 8 % al 15 % a quienes renuevan por inercia. Antes de llamar, busca dos ofertas reales de la competencia con prestaciones equivalentes y anota sus precios exactos para hablar con serenidad y datos en la mano.
          </p>
          <p>
            Un ajuste aparentemente modesto —por ejemplo, bajar $22 al mes tu paquete de fibra y móvil y reducir $18 mensuales en el seguro manteniendo coberturas— equivale a <strong>$480 netos ahorrados al año</strong>. Repetido durante cinco años y sumado a tu cuenta de ahorro, supera con facilidad los $2,400 por apenas una hora anual de llamadas amables.
          </p>

          <EditorialTemplateCard
            title="Guion Educado y Efectivo para Renegociar Tarifas Fijas"
            category="Negociación de Contratos"
            accentColor="teal"
            template={`PREPARACIÓN PREVIA (5 minutos):
• Mi tarifa actual: $______ / mes (permanencia: Sí / No)
• Oferta competidor A: $______ / mes con las mismas prestaciones
• Oferta competidor B: $______ / mes

GUION DE LLAMADA (Departamento de Retención / Bajas):
"Hola, buenos días. Llevo ____ años como cliente con ustedes y estoy satisfecho con el servicio, pero revisando mis gastos anuales veo que [Competidor A] ofrece exactamente el mismo plan por $______ al mes. Antes de iniciar la portabilidad esta semana, quería consultar si disponen de alguna tarifa vigente de fidelización o descuento que iguale esa oferta para poder quedarme con ustedes."

SI LA PRIMERA RESPUESTA ES NEGATIVA:
"Entiendo perfectamente que desde su área no puedan aplicarlo. ¿Podría transferirme por favor con el departamento de retención o indicarme el procedimiento para solicitar la baja al finalizar este ciclo?"

REGISTRO DE AHORRO LOGRADO:
• Ahorro mensual conseguido: $______ × 12 = $______ al año.`}
            usageTip="Mantén siempre un tono cordial y tranquilo: la persona al teléfono suele tener incentivos para retenerte si demuestras que conoces la oferta vigente de la competencia."
          />

          <MythVsEvidenceCard
            title="Renovar seguros y telecomunicaciones por inercia año tras año"
            mythLabel="Impuesto a la lealtad"
            myth="Aceptar automáticamente cada subida anual del 10–15 % en internet, telefonía, electricidad o seguros asumiendo que cambiar da demasiado trabajo."
            consequence="Acabas pagando cientos de dólares más al año que un cliente nuevo por exactamente el mismo servicio."
            evidenceLabel="Práctica recomendada"
            evidence="Agenda un recordatorio anual 30 días antes del vencimiento de tus pólizas y contratos fijos para comparar dos alternativas y pedir mejora de tarifa."
            explanation="Optimizar gastos fijos recurrentes ofrece uno de los mayores retornos por hora invertida de todas las finanzas personales."
            source="Guía de comparación de servicios y contratos recurrentes — Finanzas para Todos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Elige tu servicio fijo más fácil de comparar hoy (telefonía móvil o internet en casa) y consulta qué precio pagan los clientes nuevos por el mismo paquete.",
              "Si existe una brecha ≥ $8 al mes, usa el guion anterior esta misma semana para igualar tarifa o cambiar de proveedor."
            ]}
            solutionText={`Ejemplo de impacto real:\n• Plan actual de fibra + móvil: $68/mes.\n• Tarifa equivalente vigente: $46/mes → diferencia de $22/mes.\n• Resultado tras 15 minutos de llamada: $264 ahorrados en los próximos 12 meses sin cambiar de velocidad ni perder calidad.`}
            solutionExplanation="Cada dólar que reduces de un gasto fijo te genera ahorro automático los doce meses siguientes sin volver a esforzarte."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Metas y Control"
            question="¿Para qué sirve un Sinking Fund dentro de tu sistema mensual?"
            options={[
              "Para apartar mensualmente 1/12 de gastos previsibles anuales (seguros, viajes, mantenimiento) sin tocar el fondo de emergencia",
              "Para especular en bolsa a corto plazo",
              "Para esconder ingresos variables de impuestos",
              "Para aumentar gastos fijos"
            ]}
            correctIndex={0}
            explanation="Correcto: convierte gastos anuales duros en pequeñas cuotas mensuales planificadas."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-13" accentColor="teal" objective="Reduces gastos fijos estructurales con alto retorno anual." />

          {/* CAP 14 */}
          <h2 id="trampas-credito" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 14. Trampas habituales: meses sin intereses mal usados y préstamos rápidos
          </h2>
          <p>
            El marketing financiero rara vez destaca el coste total de una compra financiada; en su lugar repite una cuota pequeña ("solo $29 al mes") diseñada para anestesiar el dolor de pagar. Bajo esa misma lógica han crecido los servicios de pago fraccionado (<em>Buy Now, Pay Later</em>), las tarjetas <em>revolving</em> y los microcréditos instantáneos desde el teléfono, cuyas tasas efectivas anuales (CAT/TAE) pueden dispararse por encima del 40 % o incluso superar el 100 %.
          </p>
          <p>
            Usada con disciplina, una tarjeta de crédito puede ser una herramienta práctica que te protege frente a fraudes, construye historial y ofrece devoluciones modestas —pero únicamente bajo la <strong>regla del totalero</strong>: pagar automáticamente el 100 % del saldo cada mes en la fecha límite para generar exactamente 0 % de intereses—. En el instante en que pasas a pagar cerca del mínimo, la deuda puede tardar años en cerrarse y costarte casi el doble del importe original.
          </p>
          <p>
            Incluso los conocidos "meses sin intereses" esconden una trampa frecuente: acumular seis o siete cuotas pequeñas a la vez que terminan hipotecando $350 o $450 de tu salario futuro cada mes. Si un mes necesitas recortar gastos, esas cuotas siguen llegando puntuales. Fija un límite sano: como máximo una sola compra planificada a cuotas sin intereses para un bien durable necesario, y solo cuando ya cuentes con el respaldo en cuenta.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Práctica financiera</th>
                  <th className="px-4 py-3 font-bold">Efecto real en tu bolsillo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Pago total mensual de tarjeta (Totalero)</td>
                  <td className="px-4 py-3 text-slate-700">0 % de interés + historial limpio + beneficios</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Pago mínimo / Revolving</td>
                  <td className="px-4 py-3 text-slate-700">Deuda se multiplica con intereses del 35–80 % anual</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Microcréditos instantáneos app</td>
                  <td className="px-4 py-3 text-slate-700">Tasas ocultas altísimas; evitar salvo emergencia vital sin otra vía</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ScenarioCompareCard
            title="Financiar $1,000 con Tarjeta: Totalero vs. Pago Mínimo (45 % TAE)"
            subtitle="Cómo cambia el coste final de exactamente la misma compra según la modalidad de pago"
            accentColor="teal"
            scenarios={[
              {
                label: "Modalidad Totalero (100 % al cierre)",
                badge: "Uso saludable",
                tone: "emerald",
                metrics: [
                  { label: "Total pagado", value: "$1,000" },
                  { label: "Intereses pagados", value: "$0" },
                  { label: "Tiempo atado", value: "1 mes" },
                ],
                summary: "La tarjeta funciona como un débito diferido: proteges tu cuenta corriente, mantienes flexibilidad y nunca pagas intereses.",
              },
              {
                label: "Pago Mínimo / Revolving (45 % TAE)",
                badge: "Trampa de deuda",
                tone: "rose",
                metrics: [
                  { label: "Total pagado aprox.", value: "≥ $1,900" },
                  { label: "Intereses perdidos", value: "≥ $900" },
                  { label: "Tiempo atado", value: "Más de 3 años" },
                ],
                summary: "La mayor parte de cada cuota se va solo en intereses y el capital baja a paso de tortuga mientras bloquea tu ahorro.",
              },
            ]}
            takeaway="Antes de aceptar cualquier financiamiento, mira siempre dos cifras: el CAT/TAE anual y el importe total acumulado que pagarás al final."
          />

          <MythVsEvidenceCard
            title="Encadenar siete compras distintas a '12 cuotas sin intereses'"
            mythLabel="Ilusión de cuota baja"
            myth="Aprobar varias compras al año pensando 'solo son $35 más al mes' hasta acumular siete planes simultáneos que restan $420 fijos de tu sueldo."
            consequence="Comprometes tu ingreso futuro entero: si bajan tus ingresos o aparece un imprevisto, no puedes pausar esas cuotas sin incurrir en intereses moratorios altísimos."
            evidenceLabel="Práctica recomendada"
            evidence="Limítate a un máximo de una compra planificada a cuotas sin intereses (para bienes durables necesarios) y financia el resto al contado mediante tus Sinking Funds."
            explanation="Pagar al contado tras ahorrar previamente preserva el 100 % de tu flexibilidad mensual y te impide gastar dinero que aún no has ganado."
            source="Educación sobre crédito al consumo y modalidades BNPL — CFPB."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Abre tu próximo estado de cuenta de tarjeta y localiza las dos cifras clave: 'Pago para no generar intereses' frente a 'Pago mínimo'.",
              "Configura el débito automático sobre el pago total mensual (si hoy no arrastras deuda rotativa) para evitar recargos por despiste."
            ]}
            solutionText={`Regla operativa de higiene crediticia:\n• Si estás al día: activa cargo automático por el 100 % ('Pago para no generar intereses').\n• Si arrastras saldo antiguo: deja de usar la tarjeta para gastos nuevos, cambia tus compras cotidianas a débito y aplica Avalancha o Bola de Nieve (Capítulo 9) hasta dejarla en $0.`}
            solutionExplanation="Un solo olvido de fecha de vencimiento puede borrar en comisiones e intereses el ahorro de dos meses."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-14" accentColor="teal" objective="Evitas deudas rotativas y proteges tu flujo mensual futuro." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Hábito Mensual Sostenible</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: rutina mensual de 15 minutos y salto hacia la inversión.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="revision-mensual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-teal-600 shrink-0" /> 15. Revisión mensual en 15 minutos y siguiente paso hacia inversión
          </h2>
          <p>
            Un buen sistema financiero no exige pasar horas cada semana peleando con recibos ni vivir pendiente de tus cuentas. Una vez que tus transferencias automáticas, tu fondo de emergencia y tus Sinking Funds están en marcha, basta una <strong>cita mensual de 15 minutos</strong> —por ejemplo el último domingo del mes con un café— para comprobar que el barco mantiene el rumbo.
          </p>
          <p>
            En esa breve revisión te enfocas en una sola brújula maestra: tu <strong>Patrimonio Neto</strong> (todo lo que tienes en cuentas, efectivo e inversiones menos todo lo que debes). Ver cómo esa cifra sube poco a poco —ya sea porque crece tu ahorro o porque bajan tus deudas— te demuestra que tu esfuerzo real está funcionando, incluso en meses en los que hubo algún gasto extraordinario.
          </p>
          <p>
            Cuando hayas cumplido dos hitos —cero deudas de consumo de alto interés y un fondo de emergencia completo de 3 a 6 meses en cuenta líquida— estarás listo para el siguiente escalón natural: derivar automáticamente cada nuevo excedente mensual hacia inversión diversificada de largo plazo (como fondos indexados o ETFs de bajo coste), dejando que el tiempo multiplique tu esfuerzo.
          </p>

          <ProtocolCard
            title="Ritual de Cierre de Mes en 15 Minutos"
            subtitle="Agenda esta rutina el último domingo de cada mes para mantener el control sin obsesión"
            duration="15 min"
            intensity="Mantenimiento mensual"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Actualiza tu Patrimonio Neto en 4 minutos",
                detail: "Suma los saldos de tus cuentas de ahorro, colchón e inversiones, y réstales el total de tus deudas pendientes.",
              },
              {
                label: "Detecta 1 sola desviación sin sermonearte",
                detail: "Observa qué categoría se pasó del plan este mes y decide un ajuste pequeño para el siguiente, sin culpa ni dramatismo.",
              },
              {
                label: "Verifica que no apareció ningún cargo fantasma nuevo",
                detail: "Echa un vistazo rápido a los cobros recurrentes para confirmar que todas las domiciliaciones siguen siendo deseadas.",
              },
              {
                label: "Evalúa el salto hacia inversión a largo plazo",
                detail: "Si tu fondo de emergencia ya alcanzó los 3–6 meses y estás libre de deuda cara, redirige el excedente automático a tu plan de inversión.",
                cue: "Mantén el fondo de emergencia intacto y separado de tus inversiones volátiles.",
              },
            ]}
            note="La constancia imperfecta durante cinco años construye infinitamente más patrimonio que la perfección estricta durante tres semanas."
          />

          <MythVsEvidenceCard
            title="Abandonar todo el sistema tras un mes atípico con imprevistos"
            mythLabel="Efecto descarrilamiento"
            myth="Pensar 'este mes tuve que reparar el coche y no ahorré nada, así que mi presupuesto no sirve' y dejar de revisar las cuentas durante meses."
            consequence="Un bache puntual y normal se convierte en medio año de descontrol financiero por puro abandono."
            evidenceLabel="Práctica recomendada"
            evidence="Acepta que habrá meses irregulares —precisamente para eso existe el fondo de emergencia—, repón gradualmente el colchón y retoma tu transferencia habitual al mes siguiente."
            explanation="El ahorro sostenible funciona como la salud física: una comida fuera de plan no arruina un año de buenos hábitos si retomas la rutina al día siguiente."
            source="Adherencia a largo plazo en hábitos financieros — Economía conductual."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Bloquea ahora en tu calendario una cita recurrente de 15 minutos el último domingo de cada mes llamada 'Cierre financiero'.",
              "Elige uno de los 6 planes copiables de la sección siguiente y completa hoy el paso #1."
            ]}
            solutionText={`Plan de arranque inmediato en 3 pasos:\n1. Copia el Modelo 1 (Presupuesto 50/30/20 adaptado) en tus notas u hoja de cálculo.\n2. Ejecuta el Modelo 2 (Auditoría anti-fugas) para liberar liquidez hoy mismo.\n3. Programa tu primera transferencia automática de ahorro para el próximo día de cobro.`}
            solutionExplanation="Pasar de la lectura a una acción concreta en las primeras 24 horas multiplica la probabilidad de mantener el hábito todo el año."
          />

          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Cuál es el indicador financiero más sano para comprobar si realmente estás progresando año tras año?"
            options={[
              "La evolución de tu Patrimonio Neto (Activos/Ahorros totales menos Deudas totales)",
              "El límite máximo disponible de tu tarjeta de crédito",
              "Cuántas cuotas sin intereses acumulaste",
              "Tu salario bruto antes de descuentos"
            ]}
            correctIndex={0}
            explanation="Correcto: aumentar tus ahorros/activos y bajar deudas sube tu patrimonio neto mes a mes."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-15" accentColor="teal" objective="Mantienes finanzas tranquilas con revisiones mensuales de 15 minutos." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-teal-600 shrink-0" /> 6 Planes y Modelos Prácticos de Ahorro
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas editoriales listas para copiar en tus notas, cuaderno o hoja de cálculo y poner en marcha tu sistema de ahorro desde hoy mismo.
          </p>

          <EditorialTemplateCard
            title="1. Plantilla personal de presupuesto 50/30/20 o adaptado"
            category="Nivel: Principiante"
            accentColor="teal"
            template={`PRESUPUESTO MENSUAL ADAPTADO (Mes: ____________)
Ingreso Neto Real en Banco: $1,500

BLOQUE 1 — NECESIDADES BÁSICAS (55 % = $825)
• Vivienda / Alquiler: $520
• Suministros (luz, agua, internet): $105
• Supermercado esencial: $140
• Transporte básico: $60

BLOQUE 2 — DESEOS Y OCIO CONSCIENTE (25 % = $375)
• Salidas, cafés y restaurantes: $200
• Suscripción rotativa + hobbies: $75
• Compras personales planificadas: $100

BLOQUE 3 — AHORRO AUTOMÁTICO Y METAS (20 % = $300)
• Fondo de emergencia (transferencia día 2): $200
• Sinking Funds (gastos anuales previsibles): $100

Verificación Base Cero: $1,500 − ($825 + $375 + $300) = $0 sin asignar.`}
            usageTip="Sustituye $1,500 por tu ingreso neto exacto y ajusta los porcentajes (50/30/20, 60/25/15 o 65/25/10) según el coste de vivienda en tu ciudad."
          />

          <EditorialTemplateCard
            title="2. Checklist semanal de auditoría anti-fugas y suscripciones"
            category="Nivel: Principiante"
            accentColor="teal"
            template={`CHECKLIST ANTI-FUGAS (Ejecución rápida: 20 minutos)

[ ] Listar todos los débitos automáticos y suscripciones de los últimos 30 días.
[ ] Cancelar hoy al menos 1 servicio o app que no hayas usado en el último mes.
[ ] Revisar tarifas vigentes de internet y móvil comparando 2 competidores.
[ ] Borrar tarjetas guardadas en navegadores y apps de compras impulsivas.
[ ] Activar la regla de espera de 48 horas en notas para compras ≥ $40.
[ ] Transferir el ahorro recuperado directo a la cuenta de ahorro automático.`}
            usageTip="Realiza este chequeo completo la primera semana y repítelo de forma ligera al inicio de cada trimestre."
          />

          <EditorialTemplateCard
            title="3. Hoja de meta para Fondo de Emergencia en 3 y 6 meses"
            category="Nivel: Intermedio"
            accentColor="teal"
            template={`PLAN DE FONDO DE EMERGENCIA
1. Gastos esenciales mensuales (mínimo vital): $900
   - Vivienda + suministros: $550
   - Alimentación básica: $230
   - Transporte y mínimos obligatorios: $120

2. Hitos objetivos:
   - Hito 1 (Mini-colchón 1 mes): $900
   - Hito 2 (Base estable 3 meses): $2,700
   - Hito 3 (Protección sólida 6 meses): $5,400

3. Ritmo actual de aporte automático: $250 / mes
   - Tiempo al Hito 1: 4 meses
   - Tiempo al Hito 2 (3 meses): 11 meses
   - Tiempo al Hito 3 (6 meses): 22 meses

4. Cuenta de custodia: Cuenta remunerada regulada sin comisiones (liquidez 0–24 h).`}
            usageTip="Si recibes devoluciones fiscales, bonos o ventas de objetos sin uso, destina el 50 % a acortar meses hasta tu Hito 2."
          />

          <EditorialTemplateCard
            title="4. Planificador de salida de deudas (Avalancha vs. Bola de Nieve)"
            category="Nivel: Intermedio"
            accentColor="teal"
            template={`MAPA DE SALIDA DE DEUDAS
Presupuesto mensual extra dedicado a amortización: $______

INVENTARIO ACTUAL:
• Deuda 1: Tarjeta A | Saldo: $900 | Tasa anual: 42 % | Mínimo: $45
• Deuda 2: Tienda B  | Saldo: $300 | Tasa anual: 28 % | Mínimo: $25

ORDEN SEGÚN MÉTODO ELEGIDO:
→ Si eliges AVALANCHA (máximo ahorro en intereses):
  1.ª Tarjeta A (42 %) → 2.ª Tienda B (28 %)

→ Si eliges BOLA DE NIEVE (victoria psicológica rápida):
  1.ª Tienda B ($300) → 2.ª Tarjeta A ($900)

REGLA DE CASCADA:
Pago el mínimo en todas las deudas y vuelco el 100 % del dinero extra sobre la 1.ª. Cuando llega a $0, sumo su cuota mínima + el dinero extra sobre la 2.ª.`}
            usageTip="Tacha visualmente cada deuda liquidada y evita abrir nuevas cuotas mientras ejecutas el plan."
          />

          <EditorialTemplateCard
            title="5. Tabla de Sinking Funds anuales sin sobresaltos"
            category="Nivel: Intermedio"
            accentColor="teal"
            template={`SUBCUENTA DE METAS CON FECHA (SINKING FUNDS)

1. Seguro anual y mantenimiento
   - Meta anual: $480 | Fecha: Octubre | Cuota mensual (÷12): $40

2. Salud preventiva (dentista, óptica, revisiones)
   - Meta anual: $360 | Fecha: Variable | Cuota mensual (÷12): $30

3. Renovación tecnológica / electrodomésticos
   - Meta 12 meses: $600 | Fecha: Próximo año | Cuota mensual (÷12): $50

4. Regalos y celebraciones de fin de año
   - Meta anual: $360 | Fecha: Diciembre | Cuota mensual (÷12): $30

TOTAL TRANSFERENCIA AUTOMÁTICA A SINKING FUNDS: $150 / mes`}
            usageTip="Guarda todas estas partidas sumadas en una única subcuenta de metas y lleva el desglose en esta simple lista para no abrir diez cuentas bancarias."
          />

          <EditorialTemplateCard
            title="6. Hoja de seguimiento mensual de Patrimonio Neto"
            category="Nivel: Intermedio-Avanzado"
            accentColor="teal"
            template={`CIERRE MENSUAL DE PATRIMONIO NETO (Fecha: ____ / ____ / 2026)

ACTIVOS (Lo que posees):
• Cuenta de ahorro / Fondo de emergencia: $3,200
• Sinking Funds y liquidez disponible: $600
• Inversiones largo plazo (ETFs / Fondos): $1,400
= TOTAL ACTIVOS: $5,200

PASIVOS (Lo que debes):
• Saldo pendiente tarjetas de crédito: $0
• Préstamos personales / consumo: $900
= TOTAL PASIVOS: $900

PATRIMONIO NETO = Activos ($5,200) − Pasivos ($900) = $4,300
Variación frente al mes anterior: +$______

NOTA DEL MES (1 ajuste sin culpa para el próximo mes):
_____________________________________________________________`}
            usageTip="Actualiza esta ficha en 5 minutos el último domingo del mes; observar la tendencia de 6 a 12 meses vale más que cualquier variación puntual."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> Glosario de Ahorro y Finanzas Personales (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="teal" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-teal-600 shrink-0" /> Preguntas Frecuentes sobre Cómo Ahorrar
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-teal-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y calculadoras interactivas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.consumerfinance.gov/consumer-tools/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">CFPB Consumer Tools — Recursos educativos de presupuesto y crédito <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://finanzasparatodos.es/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Finanzas para Todos (CNMV / Banco de España) — Educación financiera <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.bogleheads.org/wiki/Getting_started" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Bogleheads Wiki — Principios simples de ahorro e inversión <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Calcula ahora tus números en segundos:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/herramientas/calculadora-50-30-20" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-teal-600 hover:bg-teal-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora 50/30/20
                </Link>
                <Link href="/herramientas/calculadora-fondo-emergencia" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-teal-800 bg-teal-100 hover:bg-teal-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Fondo Emergencia
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="como-ahorrar-dinero" />

          <div className="bg-teal-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Da el Siguiente Paso: Pon Tu Ahorro a Trabajar
              </h2>
              <p className="text-teal-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Cuando tu fondo de emergencia esté completo, aprende inversión indexada diversificada con ETFs o comprende tus sesgos psicológicos con el dinero.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/inversion-etfs-bolsa" className="no-underline bg-white text-teal-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-50 transition-all shadow-lg flex items-center gap-2">
                  Inversión en ETFs y Fondos <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/psicologia-dinero" className="no-underline bg-teal-700 text-white border border-teal-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-800 transition-all shadow-lg flex items-center gap-2">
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
