import Link from 'next/link';
import Image from 'next/image';
import {
  TrendingUp, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Wallet, Calculator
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
    dateModified: '2026-12-02',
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
            <strong>Introducción:</strong> No puedes corregir una fuga que no ves. El primer paso no es prohibirte todo sino descargar los últimos 30 días de movimientos de tu banco y tarjeta y clasificar cada salida en tres cajas: <strong>Esencial</strong>, <strong>Deseos/Opcional</strong> y <strong>Deudas/Ahorro</strong>.
          </p>
          <CodeBlock
            code={`// Calcular tu Tasa de Ahorro real este mes en JS o calculadora:
const ingresoNeto = 1600;
const gastoTotal = 1440;
const ahorrado = ingresoNeto - gastoTotal;
const tasaAhorro = ((ahorrado / ingresoNeto) * 100).toFixed(1);
console.log(\`Ahorraste \$\${ahorrado} (\${tasaAhorro}%)\`);`}
            language="javascript"
            title="tasa_ahorro_real.js"
            output="Ahorraste $160 (10.0%)"
          />
          <CodeBlock
            code={`// Categorías rápidas para tu radiografía de 30 días:
// 1. Vivienda y servicios | 2. Supermercado | 3. Transporte | 4. Deudas
// 5. Suscripciones fijas  | 6. Comida fuera / Ocio | 7. Compras varias`}
            language="javascript"
            title="categorias_radiografia.js"
          />
          <MistakeCard
            title="Hacer tu presupuesto calculando sobre el sueldo BRUTO en lugar del NETO real en banco"
            language="javascript"
            wrongCode={`// Ganar $2,000 brutos pero presupuestar como si llegaran $2,000 cuando tras impuestos entran $1,600`}
            errorText="Dejas un agujero automático de $400 todos los meses desde el día 1."
            fixedCode={`// Toma exactamente la cifra neta transferida a tu cuenta bancaria`}
            explanation="Solo puedes repartir el dinero efectivo que realmente aterriza en tu cuenta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Descarga el extracto bancario de los últimos 30 días y suma cuánto se fue exactamente en comida fuera, envíos y compras pequeñas."
            ]}
            solutionCode={`// Fórmula tasa de ahorro: ((Ingreso Neto - Gastos Totales) / Ingreso Neto) * 100.`}
            language="javascript"
            solutionExplanation="Poner un número real sobre la mesa suele revelar de inmediato 100-300 dólares recuperables."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-01" accentColor="teal" objective="Conoces tu ingreso neto exacto y tu foto real de gastos." />

          {/* CAP 2 */}
          <h2 id="psicologia-gasto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 2. Psicología del gasto: compras por impulso y fricción positiva
          </h2>
          <p>
            <strong>Introducción:</strong> Las tiendas de internet están diseñadas para eliminar fricción (comprar con 1 clic en 3 segundos). Vencer el impulso funciona mejor añadiendo <strong>fricción positiva</strong> en tu entorno que peleando contra tu fuerza de voluntad a las 11 de la noche.
          </p>
          <CodeBlock
            code={`// 3 barreras prácticas de fricción positiva (coste 0):
// 1. Borrar tarjetas guardadas del navegador y de apps de entrega
// 2. Regla de las 48 horas para cualquier compra no esencial superior a $40
// 3. Quitar notificaciones push de ofertas ("Solo por hoy 40% OFF")`}
            language="javascript"
            title="friccion_positiva.js"
          />
          <CodeBlock
            code={`// Traducir precio a horas reales de tu trabajo antes de comprar por impulso:
const precioProducto = 180;
const valorHoraNeta = 12;
console.log("Equivale a", precioProducto / valorHoraNeta, "horas de tu vida laboral.");`}
            language="javascript"
            title="costo_en_horas_vida.js"
            output="Equivale a 15 horas de tu vida laboral."
          />
          <MistakeCard
            title="Ir de compras o navegar tiendas online como entretenimiento para aliviar el estrés"
            language="bash"
            wrongCode={`# Abrir apps de compras por aburrimiento tarde por la noche`}
            errorText="Asocia compras pequeñas con alivio rápido de dopamina sumando decenas de paquetes innecesarios."
            fixedCode={`# Lista de espera de 48h en notas del móvil: el 70 % de los caprichos pierden interés dos días después`}
            explanation="Separar el estímulo del pago protege tanto tu cuenta como tu espacio en casa."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Anota cuánto equivale en horas de tu trabajo neto una compra que pensabas hacer esta semana."
            ]}
            solutionCode={`// Horas reales = Precio / (Ingreso Neto Mensual / Horas trabajadas al mes).`}
            language="javascript"
            solutionExplanation="Valorar precios en horas de trabajo vuelve cristalina cada decisión."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-02" accentColor="teal" objective="Añades fricción saludable para frenar compras emocionales." />

          {/* CAP 3 */}
          <h2 id="regla-50-30-20" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-teal-600 shrink-0" /> 3. La regla 50/30/20 adaptada a tu ciudad y realidad actual
          </h2>
          <p>
            <strong>Introducción:</strong> La regla <strong>50/30/20</strong> divide tu ingreso neto en 3 grandes cubos sin necesidad de rastrear 40 subcategorías: <strong>50 % Necesidades</strong>, <strong>30 % Estilo de vida/Deseos</strong> y <strong>20 % Ahorro y amortización extra de deudas</strong>. Si tu ciudad tiene alquileres altos, ajústala temporalmente a 60/25/15 o 65/25/10 sin culpa.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Bloque</th>
                  <th className="px-4 py-3 font-bold">Base 50/30/20</th>
                  <th className="px-4 py-3 font-bold">Ejemplo con $1,500 netos</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Necesidades básicas</td>
                  <td className="px-4 py-3 text-slate-700">50 % (hasta 60-65 % en ciudades caras)</td>
                  <td className="px-4 py-3 text-slate-600">$750 (vivienda, luz, comida básica, transporte)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Deseos y ocio</td>
                  <td className="px-4 py-3 text-slate-700">30 %</td>
                  <td className="px-4 py-3 text-slate-600">$450 (salidas, streaming, viajes, hobbies)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Ahorro / Metas</td>
                  <td className="px-4 py-3 text-slate-700">20 % (o empezar en 10 % e ir subiendo)</td>
                  <td className="px-4 py-3 text-slate-600">$300 (fondo de emergencia, metas, inversión)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`function repartir503020(ingresoNeto) {
  return {
    necesidades: Math.round(ingresoNeto * 0.50),
    deseos: Math.round(ingresoNeto * 0.30),
    ahorro: Math.round(ingresoNeto * 0.20),
  };
}
console.log(repartir503020(1800));`}
            language="javascript"
            title="calculadora_50_30_20.js"
            output="{ necesidades: 900, deseos: 540, ahorro: 360 }"
          />
          <MistakeCard
            title="Abandonar por completo el hábito porque hoy solo puedes apartar 5 % o 10 % en vez de 20 %"
            language="javascript"
            wrongCode={`// "Si no puedo ahorrar $300 al mes entonces ni vale la pena ahorrar"`}
            errorText="Dejar pasar años enteros en cero impide construir el músculo ni juntar colchón."
            fixedCode={`// Empieza hoy apartando $40 o 5-10 % fijo y sube +2 % cada semestre`}
            explanation="Construir primero el hábito importa más que la cifra exacta del primer mes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Calcula tus tres bloques exactos usando nuestra herramienta interactiva Calculadora 50/30/20 enlazada al final."
            ]}
            solutionCode={`// Revisa si tus gastos fijos de vivienda + servicios superan el 55 % y evalúa qué gasto fijo puedes optimizar.`}
            language="javascript"
            solutionExplanation="Tener topes claros por bloque quita culpa cuando gastas dentro del 30 % de ocio."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-03" accentColor="teal" objective="Repartes ingresos con equilibrio entre necesidades, disfrute y ahorro." />

          {/* CAP 4 */}
          <h2 id="presupuesto-base-cero" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 4. Presupuesto base cero frente al método de cuentas o sobres
          </h2>
          <p>
            <strong>Introducción:</strong> El <strong>presupuesto base cero</strong> da nombre a cada dólar el día 1 del mes (incluyendo diversión y ahorro) para que nada quede flotando sin propósito. Puedes aplicarlo sin hojas complejas usando 3 subcuentas gratuitas: <em>Cuenta Fijos</em>, <em>Cuenta Ocio</em> y <em>Cuenta Colchón</em>.
          </p>
          <CodeBlock
            code={`// Estructura simple de 3 subcuentas bancarias sin registrar cafés uno por uno:
// 1. Cuenta Nómina / Fijos: recibe sueldo, paga alquiler, recibos y supermercado
// 2. Cuenta Ocio / Tarjeta diaria: recibe asignación fija semanal para salidas y caprichos
// 3. Cuenta Ahorro separada (idealmente en otro banco sin tarjeta a mano): recibe el % de ahorro`}
            language="javascript"
            title="sistema_3_cuentas.js"
          />
          <CodeBlock
            code={`// Verificación Base Cero: la resta de todas tus partidas asignadas debe dar exactamente 0
const ingreso = 1500;
const asignado = 750 + 400 + 250 + 100; // fijos + variable + ahorro + metas
console.log("Pendiente por asignar:", ingreso - asignado);`}
            language="javascript"
            title="verificacion_base_cero.js"
            output="Pendiente por asignar: 0"
          />
          <MistakeCard
            title="Guardar el fondo de emergencia en la misma cuenta corriente donde pasas la tarjeta todos los días"
            language="bash"
            wrongCode={`# Ver "$3,500" totales en la misma app donde pagas el supermercado`}
            errorText="Mentalmente parece que sobra dinero y terminas gastando parte del colchón sin notarlo."
            fixedCode={`# Separa el ahorro en otra cuenta o subcuenta visualmente aparte desde el día de cobro`}
            explanation="Ojos que no ven la reserva, tarjeta que no la gasta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "¿Qué beneficio psicológico aporta asignar una partida explícita de 'Ocio sin culpa' dentro del presupuesto?"
            ]}
            solutionCode={`// Evita sentir privación extrema, haciendo sostenible el plan durante años sin rebotes de gasto.`}
            language="javascript"
            solutionExplanation="Un presupuesto realista incluye disfrutar dentro de un límite claro."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-04" accentColor="teal" objective="Organizas tus cuentas por propósito separando gasto diario de ahorro." />

          {/* CAP 5 */}
          <h2 id="auditoria-gastos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 5. Auditoría de gastos fijos, suscripciones fantasma y gasto hormiga
          </h2>
          <p>
            <strong>Introducción:</strong> Cuatro plataformas de video que no ves juntas suman casi USD 60/mes (USD 720 al año). Auditar cargos recurrentes y calcular el peso anual de pequeños hábitos revela dinero disponible al instante sin bajar tu calidad de vida.
          </p>
          <CodeBlock
            code={`// Impacto anual real de suscripciones y fugas pequeñas:
const fugasMensuales = [
  { concepto: '2 plataformas video sin uso', mensual: 24 },
  { concepto: 'Comisiones envío comida 3x/sem', mensual: 36 },
  { concepto: 'Plan móvil sobredimensionado', mensual: 15 }
];
const ahorroAnual = fugasMensuales.reduce((s, x) => s + x.mensual * 12, 0);
console.log("Recuperable al año:", ahorroAnual);`}
            language="javascript"
            title="impacto_anual_fugas.js"
            output="Recuperable al año: 900"
          />
          <CodeBlock
            code={`// Técnica de rotación mensual para streaming:
// Mantén 1 sola plataforma activa por mes, cancela al terminar la serie y rota al mes siguiente.`}
            language="javascript"
            title="rotacion_suscripciones.js"
          />
          <MistakeCard
            title="Pagar planes anuales automáticos en pruebas gratuitas que olvidaste cancelar"
            language="bash"
            wrongCode={`# Activar '7 días gratis' con tu tarjeta principal sin poner alarma el día 5`}
            errorText="Al día 8 te cobran la anualidad completa por sorpresa."
            fixedCode={`# Cancela la renovación el mismo día que activas la prueba (sigues disfrutando los 7 días gratis) o usa tarjeta virtual con $1`}
            explanation="Cancelar al instante mantiene el acceso del periodo de prueba sin cobros fantasma."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Revisa tus últimos 2 meses de extractos y cancela hoy mismo al menos 1 suscripción o cargo recurrente que no hayas aprovechado en 30 días."
            ]}
            solutionCode={`// Ejemplo: pasar plan de gimnasio/app sin uso o rotar servicios digitales dejando solo 1 activo.`}
            language="javascript"
            solutionExplanation="Ahorrar en algo que ni siquiera usas no se siente como sacrificio."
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
            <strong>Introducción:</strong> Programa en tu banca online una transferencia periódica el día siguiente al cobro de tu nómina. Con eso tomas la decisión correcta una sola vez y dejas que trabaje sola doce veces al año.
          </p>
          <CodeBlock
            code={`// Calendario automatizado mensual ejemplo (cobro día 1 o día 28):
// Día 2: Transferencia automática del 15-20% hacia Cuenta Colchón / Metas
// Día 3: Pago automático de servicios fijos (evitar recargos por olvido)
// Resto del mes: vives tranquilo con el saldo restante en cuenta diaria`}
            language="javascript"
            title="flujo_automatico_dia_cobro.js"
          />
          <CodeBlock
            code={`// Porcentaje sugerido progresivo si empiezas desde cero:
// Mes 1-3: 10 % automático | Mes 4-6: 12 % | Mes 7+: 15-20 %`}
            language="javascript"
            title="progresion_ahorro_gradual.js"
          />
          <MistakeCard
            title="Esperar a sentir que 'este mes fue tranquilo' para transferir manualmente el día 30"
            language="bash"
            wrongCode={`# Decidir cada mes a mano cuánto apartar`}
            errorText="Siempre aparece algún cumpleaños, imprevisto o salida que deja cero ahorro."
            fixedCode={`# Programa transferencia automática el día 2 por un monto realista sostenible`}
            explanation="La automatización convierte el ahorro en un hábito por defecto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Entra hoy en tu app bancaria y configura una transferencia periódica mensual aunque empieces con una cantidad modesta."
            ]}
            solutionCode={`// Monto fijo programado el día siguiente al ingreso de nómina hacia cuenta separada.`}
            language="javascript"
            solutionExplanation="Siempre puedes ajustar el monto hacia arriba conforme pagas deudas o suben ingresos."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-06" accentColor="teal" objective="Dejas de depender de disciplina diaria automatizando tu ahorro." />

          {/* CAP 7 */}
          <h2 id="fondo-emergencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 7. Fondo de emergencia: por qué 3 a 6 meses de gastos esenciales
          </h2>
          <p>
            <strong>Introducción:</strong> El <strong>fondo de emergencia</strong> se calcula sobre tus <strong>gastos básicos indispensables</strong> (vivienda, comida, luz, deuda mínima, transporte), NO sobre tu sueldo total ni contando vacaciones. Tener 3 meses (empleo estable) a 6 meses (freelance o familia) evita endeudarte ante cualquier golpe.
          </p>
          <CodeBlock
            code={`// Cálculo exacto de tu meta de Fondo de Emergencia:
const gastosBasicosMes = 950; // vivienda + comida + transporte + servicios mínimos
const metaMinima3Meses = gastosBasicosMes * 3;
const metaSolida6Meses = gastosBasicosMes * 6;
console.log({ metaMinima3Meses, metaSolida6Meses });`}
            language="javascript"
            title="calcular_fondo_emergencia.js"
            output="{ metaMinima3Meses: 2850, metaSolida6Meses: 5700 }"
          />
          <CodeBlock
            code={`// Qué SÍ es emergencia vs qué NO lo es:
// SÍ: perder empleo, urgencia médica, reparación vital del auto/techo
// NO: rebajas de ropa, regalo olvidado, vacaciones de verano (para eso van Sinking Funds)`}
            language="javascript"
            title="reglas_uso_fondo.js"
          />
          <MistakeCard
            title="Invertir tu fondo de emergencia en bolsa o criptomonedas buscando más rendimiento"
            language="bash"
            wrongCode={`# Meter tu único colchón de seguridad en acciones volátiles`}
            errorText="Si pierdes empleo justo durante una caída de mercado del 30 %, vendes en pérdidas forzadas."
            fixedCode={`# El fondo de emergencia prioriza liquidez y estabilidad 100%, nunca riesgo de precio`}
            explanation="Su trabajo es protegerte como seguro, no hacerse rico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Calcula tu cifra mensual mínima de supervivencia y multiplícala por 3 para fijar tu primer gran hito."
            ]}
            solutionCode={`// Usa la Calculadora de Fondo de Emergencia de AldiaDeTodo para validar exactamente cuántos meses te faltan al ritmo actual.`}
            language="javascript"
            solutionExplanation="Tener una meta numérica concreta mantiene alta la motivación."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-07" accentColor="teal" objective="Dimensionas tu fondo de emergencia sobre gastos básicos reales." />

          {/* CAP 8 */}
          <h2 id="donde-guardar-fondo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-teal-600 shrink-0" /> 8. Dónde guardar el colchón: liquidez inmediata vs cuentas remuneradas
          </h2>
          <p>
            <strong>Introducción:</strong> Tener el colchón bajo el colchón físico pierde valor cada año por inflación; tenerlo bloqueado a 2 años sin cancelación no sirve en una urgencia. Busca cuentas remuneradas a la vista o depósitos flexibles en bancos cubiertos por el fondo de garantía de depósitos de tu país.
          </p>
          <CodeBlock
            code={`// Checklist de cuenta ideal para el fondo de emergencia:
// 1. Disponibilidad en 0-48 horas sin penalización de retiro
// 2. Cero comisiones de mantenimiento ni obligación de compras
// 3. Cubierta por garantía bancaria oficial / entidad regulada
// 4. Tasa de interés que amortigüe parte de la inflación`}
            language="javascript"
            title="checklist_cuenta_remunerada.js"
          />
          <CodeBlock
            code={`// Rentabilidad simple neta anual aproximada sobre un colchón líquido de $3,600:
const colchon = 3600;
const tasaRemunerada = 0.04;
console.log("Interés bruto anual:", colchon * tasaRemunerada);`}
            language="javascript"
            title="calculo_interes_colchon.js"
            output="Interés bruto anual: 144"
          />
          <MistakeCard
            title="Dejar el colchón en una cuenta corriente al 0 % de interés pagando comisiones mensuales"
            language="bash"
            wrongCode={`# Pagar $8/mes de mantenimiento bancario con rendimiento 0 %`}
            errorText="Pierdes dinero por partida doble: inflación + comisiones."
            fixedCode={`# Mueve la reserva a una cuenta remunerada gratuita o instrumentos líquidos de bajo riesgo`}
            explanation="Hacer que el colchón genere algo sin perder liquidez no requiere asumir riesgo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Compara cuánta rentabilidad anual produce $3,000 en una cuenta al 0 % vs una cuenta remunerada al 3.5 %."
            ]}
            solutionCode={`// $3,000 * 3.5 % = $105 extras al año con disponibilidad inmediata.`}
            language="javascript"
            solutionExplanation="Sin riesgo extra mantienes liquidez y amortiguas la inflación."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-08" accentColor="teal" objective="Eliges vehículos líquidos y regulados para custodiar tu colchón." />

          {/* CAP 9 */}
          <h2 id="salir-de-deudas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-teal-600 shrink-0" /> 9. Salir de deudas caras: método Bola de Nieve vs Avalancha
          </h2>
          <p>
            <strong>Introducción:</strong> Pagar el pago mínimo de una tarjeta al 40 % anual mientras ahorras en una cuenta al 4 % es como llenar un balde agujereado. Tras juntar un mini colchón base, dirige todo esfuerzo extra usando uno de estos dos sistemas probados.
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
          <CodeBlock
            code={`// En ambos métodos: pagas el MÍNIMO en todas las deudas para evitar moras
// y vuelcas 100 % del dinero extra sobre UNA sola deuda objetivo hasta liquidarla.
const deudas = [
  { nombre: 'Tarjeta A', saldo: 1200, tasaAnual: 42 },
  { nombre: 'Préstamo B', saldo: 450, tasaAnual: 18 }
];
// Avalancha ataca primero Tarjeta A (42%); Bola de Nieve ataca Préstamo B ($450).`}
            language="javascript"
            title="avalancha_vs_bola_nieve.js"
          />
          <MistakeCard
            title="Repartir pequeños abonos extras entre 4 deudas a la vez o pagar solo el mínimo de la tarjeta"
            language="javascript"
            wrongCode={`// Abonar +$25 a cada una de las 4 deudas -> sientes que ninguna desaparece nunca`}
            errorText="Diluye el impacto y prolonga años de intereses compuestos en contra."
            fixedCode={`// Concentra todo abono extra sobre 1 deuda objetivo y suma su cuota liberada al siguiente objetivo`}
            explanation="Ese efecto cascada acelera exponencialmente la liberación de flujo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Ordena tus deudas actuales (si las tienes) en papel poniendo Nombre, Saldo pendiente y Tasa anual (CAT/TAE)."
            ]}
            solutionCode={`// Enlistar saldos y tasas te permite elegir Avalancha (ahorro matemático) o Bola de Nieve (motivación).`}
            language="javascript"
            solutionExplanation="Salir de deudas al 30-50 % equivale a lograr una rentabilidad garantizada libre de impuestos de ese mismo porcentaje."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-09" accentColor="teal" objective="Aplicas estrategias estructuradas para eliminar deudas de alto interés." />

          {/* CAP 10 */}
          <h2 id="inflacion-estilo-vida" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-teal-600 shrink-0" /> 10. Inflación del estilo de vida: qué hacer cuando sube tu ingreso
          </h2>
          <p>
            <strong>Introducción:</strong> Muchas personas que ganan tres veces más que hace cinco años siguen sin ahorros porque cada ascenso trajo coche más caro, casa más costosa y más entregas. Aplicar la regla de <strong>guardar al menos el 50 % de cualquier ingreso extra</strong> dispara tu patrimonio sin privarte de mejorar tu nivel de vida.
          </p>
          <CodeBlock
            code={`// Regla 50/50 ante aumentos salariales o bonos:
const aumentoMensual = 300;
const mejoraEstiloVida = aumentoMensual * 0.5; // +$150 para disfrutar hoy
const incrementoAhorro = aumentoMensual * 0.5; // +$150 directo a ahorro automático
console.log({ mejoraEstiloVida, incrementoAhorro });`}
            language="javascript"
            title="regla_aumento_50_50.js"
            output="{ mejoraEstiloVida: 150, incrementoAhorro: 150 }"
          />
          <MistakeCard
            title="Asumir nuevos gastos fijos mensuales largos el mismo mes que recibes un ingreso puntual"
            language="bash"
            wrongCode={`# Subir tu alquiler o financiar auto de lujo a 5 años por un bono anual único`}
            errorText="El bono ocurre una vez; la cuota fija se queda 60 meses."
            fixedCode={`# Mantén tus compromisos fijos bajos y celebra con mejoras pagadas al contado`}
            explanation="Bajos gastos fijos mensuales equivalen a libertad de maniobra si cambias de empleo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Si recibes una devolución fiscal o bono de $1,000, ¿cómo lo dividirías con criterio 50/50?"
            ]}
            solutionCode={`// $500 hacia tu fondo de emergencia o amortización de deuda cara + $500 para un capricho o viaje sin culpa.`}
            language="javascript"
            solutionExplanation="Previene resentimiento financiero y acelera metas."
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
            <strong>Introducción:</strong> Diciembre, el seguro del vehículo y las revisiones médicas no son "emergencias": ocurren todos los años. Crear <strong>Sinking Funds</strong> (apartar 1/12 cada mes) evita que esos gastos previsibles rompan tu presupuesto o toquen tu fondo de emergencia.
          </p>
          <CodeBlock
            code={`// Prorrateo mensual de gastos previsibles no mensuales:
const metasAnuales = [
  { nombre: 'Seguro anual + mantenimiento', total: 600 },
  { nombre: 'Regalos / Fiestas fin de año', total: 360 },
  { nombre: 'Vacaciones planeadas', total: 960 }
];
const apartadoMensual = metasAnuales.reduce((s, m) => s + m.total / 12, 0);
console.log("Apartar al mes para Sinking Funds:", apartadoMensual);`}
            language="javascript"
            title="sinking_funds_mensual.js"
            output="Apartar al mes para Sinking Funds: 160"
          />
          <CodeBlock
            code={`// Sinking fund para reemplazo futuro de computadora / electrodoméstico cada 4 años ($1,200 / 48 meses):
console.log("Cuota preventiva mensual:", 1200 / 48);`}
            language="javascript"
            title="fondo_tecnologia_48m.js"
            output="Cuota preventiva mensual: 25"
          />
          <MistakeCard
            title="Llamar 'emergencia inesperada' a gastos anuales sabidos como Navidad, matrícula o seguro"
            language="bash"
            wrongCode={`# Vaciar el fondo de emergencia en diciembre o enero cada año`}
            errorText="Te deja desprotegido ante verdaderas urgencias en febrero."
            fixedCode={`# Separa una subcuenta llamada 'Gastos Anuales / Metas' y deposita ahí la doceava parte cada mes`}
            explanation="Suavizar picos anuales vuelve estable todos tus meses del año."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Lista 3 gastos fuertes que sabes que llegarán en los próximos 12 meses y divide su suma entre 12."
            ]}
            solutionCode={`// Ejemplo: ($480 seguro + $240 dentista + $600 vacaciones) / 12 = $110/mes en Sinking Fund.`}
            language="javascript"
            solutionExplanation="Cuando llega el recibo anual, el dinero ya espera completo."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-11" accentColor="teal" objective="Aplanas picos previsibles del año usando Sinking Funds." />

          {/* CAP 12 */}
          <h2 id="ingresos-variables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 12. Presupuesto con ingresos variables o trabajo freelance
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando no tienes nómina fija el error clásico es gastar según tu mejor mes y ahogarte en tu peor mes. Trabaja calculando tu <strong>suelo básico mensual</strong> e implementando una cuenta puente de "Auto-Sueldo" (además de apartar impuestos el mismo día que cobra el cliente).
          </p>
          <CodeBlock
            code={`// Flujo sano para ingresos freelance al recibir cada factura pagada ($1,000):
// 1. Separar al instante 20-30 % hacia subcuenta exclusiva de IMPUESTOS
// 2. Pasar el resto a la 'Cuenta Puente Empresarial / Reserva Variable'
// 3. Transferirte los días 1 de cada mes siempre el mismo sueldo fijo hacia tu cuenta personal`}
            language="javascript"
            title="auto_sueldo_freelance.js"
          />
          <CodeBlock
            code={`// Calcular suelo mínimo mensual imprescindible antes de fijar tu auto-sueldo:
const sueldoMinimoBase = 850 + 300 + 120; // alquiler + comida + servicios
console.log("Suelo mensual freelance:", sueldoMinimoBase);`}
            language="javascript"
            title="suelo_supervivencia_freelance.js"
            output="Suelo mensual freelance: 1270"
          />
          <MistakeCard
            title="Gastar el 100 % de una factura cobrada olvidando el pago anual de impuestos"
            language="bash"
            wrongCode={`# Cobrar $3,000 como freelance y usar todo antes de la declaración fiscal`}
            errorText="Llega la obligación fiscal sin liquidez y fuerza préstamos caros."
            fixedCode={`# Aparta automáticamente el porcentaje fiscal el mismo día que entra cada cobro`}
            explanation="El dinero de impuestos nunca fue tuyo; separarlo evita crisis anuales."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si tus gastos básicos mensuales suman $1,100, ¿cuánto debes juntar en la cuenta puente antes de pagarte un bono extra?"
            ]}
            solutionCode={`// Idealmente al menos 2-3 meses ($2,200-$3,300) de sueldo fijo acumulado para absorber meses flojos sin estrés.`}
            language="javascript"
            solutionExplanation="Estabilizar tu flujo convierte ingresos irregulares en tranquilidad mensual."
          />
          <ChapterCompleteButton guideSlug="como-ahorrar-dinero" chapterId="ah-12" accentColor="teal" objective="Estabilizas ingresos variables separando impuestos y auto-sueldo." />

          {/* CAP 13 */}
          <h2 id="negociar-fijos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-teal-600 shrink-0" /> 13. Negociar facturas fijas grandes (seguros, telefonía, alquiler)
          </h2>
          <p>
            <strong>Introducción:</strong> Renunciar a dos cafés ahorra $25 al mes con esfuerzo diario; llamar 15 minutos al año para ajustar tarifa de internet, seguro de auto y comisiones bancarias ahorra $30–80 todos los meses sin privarte de nada.
          </p>
          <CodeBlock
            code={`// Guion corto respetuoso y efectivo para bajar tarifas fijas recurrentes:
// "Hola, llevo X años con ustedes y valoro el servicio, pero la competencia me ofrece lo mismo por $Y.
// ¿Tienen alguna tarifa vigente de retención o descuento para no tener que cambiarme esta semana?"`}
            language="bash"
            title="guion_negociar_tarifa.txt"
          />
          <CodeBlock
            code={`// Impacto anual de renegociar apenas 2 contratos fijos (-$22 en internet/móvil y -$18 en seguro):
console.log("Ahorro anual garantizado:", (22 + 18) * 12);`}
            language="javascript"
            title="ahorro_renegociacion.js"
            output="Ahorro anual garantizado: 480"
          />
          <MistakeCard
            title="Renovar automáticamente seguros y planes de internet años seguidos a precio antiguo inflado"
            language="bash"
            wrongCode={`# Aceptar subidas automáticas anuales del 12 % sin revisar ofertas vigentes`}
            errorText="Muchas empresas ofrecen mejores precios a clientes nuevos que a clientes fieles."
            fixedCode={`# Revisa una vez al año internet, móvil, electricidad y seguros comparando al menos 2 alternativas`}
            explanation="Una llamada anual suele rendir cientos de dólares por hora invertida."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Elige tu servicio fijo más fácil de comparar (móvil o internet) y revisa hoy qué cuesta el mismo ancho de banda para clientes nuevos."
            ]}
            solutionCode={`// Si hay brecha > $8/mes, llama con el guion para igualar plan o portar.`}
            language="javascript"
            solutionExplanation="Impacta inmediatamente los 12 meses siguientes."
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
            <strong>Introducción:</strong> El marketing financiero vende cuotas minúsculas ("solo $25 al mes") escondiendo intereses altos o atando tu sueldo futuro por docenas de microcréditos <em>Buy Now Pay Later</em>. Mira siempre el <strong>precio total pagado</strong> y el <strong>CAT/TAE anual</strong>.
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
          <CodeBlock
            code={`// Comparativa real al financiar $1,000 en tarjeta rotativa al 45 % anual pagando cerca del mínimo:
// Puedes terminar pagando más de $1,900 en total y tardar años en salir.
// Regla sana: usa tarjeta de crédito SOLO como débito diferido pagando 100 % del saldo cada mes.`}
            language="javascript"
            title="regla_totalero_tarjeta.js"
          />
          <MistakeCard
            title="Acumular 7 compras distintas a '12 cuotas sin intereses' que ya suman $420 mensuales fijos"
            language="bash"
            wrongCode={`# "Solo son $35 más al mes..." repetido siete veces`}
            errorText="Compromete tu ingreso futuro entero: si un mes bajan tus ingresos no puedes recortar esos fijos."
            fixedCode={`# Regla tope: máximo 1 sola compra planificada a cuotas sin intereses (y solo para bienes durables)`}
            explanation="Pagar al contado tras ahorrar con Sinking Fund te da 100 % flexibilidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Revisa tu próximo estado de cuenta y localiza dos cifras exactas: 'Pago para no generar intereses' vs 'Pago mínimo'."
            ]}
            solutionCode={`// Automatiza siempre débito directo sobre 'Pago total / para no generar intereses'.`}
            language="javascript"
            solutionExplanation="Nunca regales intereses evitando recargos por olvido."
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
            <strong>Introducción:</strong> Las finanzas personales no requieren obsesión diaria. Basta una cita de 15 minutos el último domingo del mes con café en mano: actualizar tu patrimonio neto, revisar si subió alguna suscripción y confirmar cuánto avanzó tu fondo de emergencia.
          </p>
          <CodeBlock
            code={`// Rutina de 15 minutos al cierre de mes:
// 1. Anotar saldos actuales (Ahorro + Inversiones - Deudas = Patrimonio Neto)
// 2. Detectar 1 categoría que se pasó del plan sin sermonearte, solo ajustar el mes siguiente
// 3. Si tu Fondo de Emergencia ya completó 3-6 meses -> derivar exceso hacia inversión diversificada`}
            language="javascript"
            title="cierre_mes_15_minutos.js"
          />
          <MistakeCard
            title="Tirar todo el presupuesto por la ventana tras un mes malo con un gasto imprevisto"
            language="bash"
            wrongCode={`# "Este mes tuve un arreglo del auto y no ahorré nada -> ya fallé"`}
            errorText="Un mes atípico es precisamente para lo que existe el fondo de emergencia."
            fixedCode={`# Repones gradualmente el colchón en los meses siguientes y sigues adelante`}
            explanation="La constancia imperfecta durante 5 años gana siempre a la perfección de 3 semanas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige uno de los 6 planes prácticos siguientes y ejecuta hoy el paso #1."
            ]}
            solutionCode={`// Empieza por el Plan 1 (Plantilla 50/30/20 ajustada a tu salario) y usa nuestras calculadoras de presupuesto y emergencia.`}
            language="javascript"
            solutionExplanation="Pasar de lectura a acción hoy consolida el cambio."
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
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-teal-600 shrink-0" /> 6 Planes y Modelos Prácticos de Ahorro
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Plantilla personal de presupuesto 50/30/20 o adaptado</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "ingresoNeto": 1500,
  "necesidades_55": 825,
  "deseos_25": 375,
  "ahorro_automatico_20": 300
}`}
              language="json"
              title="proyecto_1_presupuesto_mensual.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Checklist semanal de auditoría anti-fugas y suscripciones</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`[ ] Listar todos los débitos automáticos de los últimos 30 días
[ ] Cancelar al menos 1 servicio sin uso reciente
[ ] Revisar tarifas vigentes de internet y plan móvil
[ ] Borrar tarjetas guardadas de apps de compras impulsivas`}
              language="bash"
              title="proyecto_2_auditoria_fugas.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Calculadora de meta para Fondo de Emergencia en 3 y 6 meses</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function planFondo(gastosBasicosMes, ahorroMensual, meses = 6) {
  const meta = gastosBasicosMes * meses;
  return { meta, mesesParaCompletar: Math.ceil(meta / ahorroMensual) };
}
console.log(planFondo(900, 250, 6));`}
              language="javascript"
              title="proyecto_3_meta_emergencia.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Planificador de salida de deudas (Avalancha vs Bola de Nieve)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const deudas = [
  { nombre: 'Tarjeta', saldo: 900, tasa: 42 },
  { nombre: 'Tienda', saldo: 300, tasa: 28 }
];
const ordenAvalancha = [...deudas].sort((a, b) => b.tasa - a.tasa);
const ordenNieve = [...deudas].sort((a, b) => a.saldo - b.saldo);`}
              language="javascript"
              title="proyecto_4_orden_deudas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Tabla de Sinking Funds anuales sin sobresaltos</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "seguroAnual": { "meta": 480, "mensual": 40 },
  "saludPreventiva": { "meta": 360, "mensual": 30 },
  "tecnologia": { "meta": 600, "mensual": 50 }
}`}
              language="json"
              title="proyecto_5_sinking_funds.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Hoja de seguimiento mensual de Patrimonio Neto</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function calcularPatrimonio(activos, deudas) {
  const totAct = activos.reduce((a, b) => a + b, 0);
  const totDeu = deudas.reduce((a, b) => a + b, 0);
  return { activos: totAct, deudas: totDeu, patrimonioNeto: totAct - totDeu };
}
console.log(calcularPatrimonio([3200, 1400], [900]));`}
              language="javascript"
              title="proyecto_6_patrimonio_neto.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> Glosario de Ahorro y Finanzas Personales (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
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
