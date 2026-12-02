import Link from 'next/link';
import Image from 'next/image';
import {
  Wallet, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Brain, Scale, TrendingUp, AlertTriangle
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
    dateModified: '2026-12-02',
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
            <strong>Introducción:</strong> Conocer la fórmula del interés compuesto o saber qué es un presupuesto toma diez minutos; aplicarlo con constancia durante diez años sin sabotearlo en momentos de euforia o miedo es el verdadero reto financiero.
          </p>
          <CodeBlock
            code={`// Comparativa entre constancia simple vs perfeccionismo intermitente (ejemplo orientativo)
function simularAhorro(aporteMes, rentabilidadAnual, anos, pausasMiedo) {
  let saldo = 0;
  for (let m = 1; m <= anos * 12; m++) {
    const enPanico = pausasMiedo.includes(Math.ceil(m / 12));
    saldo = saldo * (1 + rentabilidadAnual / 12) + (enPanico ? 0 : aporteMes);
  }
  return Math.round(saldo);
}
console.log("Constante 10 años:", simularAhorro(250, 0.06, 10, []));
console.log("Parando años 3 y 7 por miedo:", simularAhorro(250, 0.06, 10, [3, 7]));`}
            language="javascript"
            title="conducta_vs_constancia.js"
            output="Constante 10 años: 40970 | Parando años 3 y 7 por miedo: 33285"
          />
          <CodeBlock
            code={`// Regla conductual base:
// 1. Reduce decisiones diarias repetitivas automatizando el ahorro.
// 2. Simplifica tus cuentas para no depender de motivacion alta cada mes.`}
            language="javascript"
            title="automatizar_conducta.js"
          />
          <MistakeCard
            title="Creer que necesitas leer otro curso complejo antes de corregir hábitos simples de gasto y reserva"
            language="javascript"
            wrongCode={`// Buscar estrategias avanzadas de derivados mientras pagas 40% TAE en tarjeta de credito`}
            errorText="La sofisticación técnica no compensa una conducta desordenada en liquidez y deuda."
            fixedCode={`// Consolidar automatismos simples: ahorro dia 1, cero deuda cara, plan sencillo`}
            explanation="Los fundamentos bien ejecutados generan el 90 % de los resultados financieros cotidianos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Anota las últimas tres decisiones financieras de las que te arrepentiste: ¿faltó información matemática o falló la gestión emocional del momento?"
            ]}
            solutionCode={`// Clasifica cada caso: Impulso nocturno | Miedo a perder | Presión social | Falta de colchón previo.`}
            language="javascript"
            solutionExplanation="Nombrar el patrón real muestra exactamente qué barrera ambiental necesitas añadir."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-01" accentColor="amber" objective="Priorizas sistemas conductuales simples frente a complejidad innecesaria." />

          {/* CAP 2 */}
          <h2 id="historia-guiones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 2. Tu historia personal con el dinero y los guiones aprendidos en casa
          </h2>
          <p>
            <strong>Introducción:</strong> Dos personas con exactamente el mismo salario toman decisiones opuestas según el clima económico en que crecieron. Identificar tus <strong>guiones monetarios</strong> heredados te permite conservar los útiles y actualizar los que hoy te frenan.
          </p>
          <CodeBlock
            code={`// Inventario rapido de 4 guiones monetarios frecuentes:
const guiones = {
  evitacion: "Prefiero no mirar el extracto del banco para no agobiarme",
  vigilanciaExtrema: "Si gasto un dolar en disfrutar, algo malo va a pasar",
  estatus: "Si no muestro exito material, nadie me valorara",
  adoracion: "Cuando gane el doble se resolveran todos mis problemas"
};
console.log("Guiones a auditar:", Object.keys(guiones).length);`}
            language="javascript"
            title="guiones_monetarios.js"
            output="Guiones a auditar: 4"
          />
          <CodeBlock
            code={`// Reemplazo consciente de guion:
// De: "Mirar mis cuentas da ansiedad" -> A: "Revisar 10 min cada viernes me da control y paz."`}
            language="javascript"
            title="reencuadre_practico.js"
          />
          <MistakeCard
            title="Asumir que tu forma actual de gastar o temer al dinero es tu personalidad inmutable"
            language="bash"
            wrongCode={`# "Yo soy malo con los numeros, siempre he sido un desastre"`}
            errorText="Esta etiqueta te da permiso inconsciente para no mirar extractos ni automatizar reservas."
            fixedCode={`# Ver el manejo del dinero como una habilidad entrenable por sistemas pequeños`}
            explanation="No necesitas amar las finanzas para operar bien; basta respetar tres reglas automáticas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Escribe una frase que escuchabas frecuentemente sobre el dinero en tu infancia y pregúntate si sigue ayudándote hoy."
            ]}
            solutionCode={`// Ejemplo: "El dinero cuesta mucho ganarlo, mejor gástalo hoy" -> actualizar a equilibrio presente + reserva.`}
            language="javascript"
            solutionExplanation="Hacer explícito el guion oculto reduce inmediatamente su fuerza automática."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-02" accentColor="amber" objective="Identificas y actualizas guiones emocionales heredados sobre el dinero." />

          {/* CAP 3 */}
          <h2 id="aversion-perdida" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-amber-600 shrink-0" /> 3. Aversión a la pérdida y el dolor asimétrico al ver caer una inversión
          </h2>
          <p>
            <strong>Introducción:</strong> Perder $1,000 produce un malestar psicológico aproximadamente el doble de intenso que la satisfacción de ganar $1,000. Por esa asimetría, revisar cotizaciones cada hora convierte una fluctuación normal en ansiedad continua.
          </p>
          <CodeBlock
            code={`// Efecto de frecuencia de revision sobre la percepcion emocional:
// Mirar cartera 1 vez al dia -> ~47% dias en rojo (sensacion constante de perdida)
// Mirar cartera 1 vez al trimestre -> ~70%+ trimestres en verde (mucho menos ruido)
const frecuenciaAnual = { diaria: 252, mensual: 12, trimestral: 4 };
console.log("Veces que disparas estres al año si miras diario:", frecuenciaAnual.diaria);`}
            language="javascript"
            title="frecuencia_revision_estres.js"
            output="Veces que disparas estres al año si miras diario: 252"
          />
          <CodeBlock
            code={`// Solucion conductual ante aversion a la perdida:
// 1. Elimina apps de bolsa de la pantalla principal del movil.
// 2. Define fecha fija trimestral para revisar y rebalancear.`}
            language="javascript"
            title="higiene_atencion_cartera.js"
          />
          <MistakeCard
            title="Dejar el 100 % de ahorros de largo plazo en efectivo perdiendo poder adquisitivo por miedo a caídas temporales"
            language="javascript"
            wrongCode={`// 15 años con dinero parado al 0% para "no arriesgar nada" con 3% de inflacion anual`}
            errorText="$10,000 pierden aproximadamente un 36 % de capacidad de compra real en quince años."
            fixedCode={`// Separar dinero de corto plazo (liquido seguro) del largo plazo (diversificado acorde a tolerancia)`}
            explanation="El riesgo cero absoluto no existe: o aceptas volatilidad temporal o aceptas erosión silenciosa por inflación."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Desactiva durante 30 días todas las notificaciones push de variaciones de precio en bolsa o cripto."
            ]}
            solutionCode={`// Deja solo alertas operativas reales (ej. confirmación de depósito bancario o seguridad de acceso).`}
            language="javascript"
            solutionExplanation="Menos estímulos diarios reducen drásticamente las decisiones impulsivas."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-03" accentColor="amber" objective="Mitigas la aversión a la pérdida reduciendo ruido diario y ajustando horizontes." />

          {/* CAP 4 */}
          <h2 id="riqueza-invisible" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-amber-600 shrink-0" /> 4. Ingresos altos frente a patrimonio real: lo visible contra lo invisible
          </h2>
          <p>
            <strong>Introducción:</strong> El coche de $50,000, el reloj caro y las vacaciones en redes se ven a simple vista. El saldo del fondo de emergencia, la cartera indexada y la tranquilidad de no tener deudas son totalmente invisibles, pero son los únicos que compran libertad de tiempo.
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

          <CodeBlock
            code={`// Comparativa de dos sueldos iguales tras 5 años:
const perfilA = { ingresoAnual: 48000, gastoAnual: 47000, ahorroAnual: 1000 };
const perfilB = { ingresoAnual: 48000, gastoAnual: 34000, ahorroAnual: 14000 };
console.log("Colchon acumulado 5 años (sin intereses): A =", perfilA.ahorroAnual * 5, "| B =", perfilB.ahorroAnual * 5);`}
            language="javascript"
            title="visible_vs_invisible.js"
            output="Colchon acumulado 5 años (sin intereses): A = 5000 | B = 70000"
          />
          <MistakeCard
            title="Juzgar la solidez financiera de alguien (o la propia) por el nivel de gasto que exhibe"
            language="javascript"
            wrongCode={`// Comparar tu ahorro discreto contra alguien que financia coche y viajes a 48 cuotas`}
            errorText="Intentas replicar un estilo de vida sostenido a crédito perdiendo tu propia libertad."
            fixedCode={`// Medir tu avance exclusivamente por tu Patrimonio Neto y meses de gastos cubiertos`}
            explanation="Gastar dinero para demostrar que tienes dinero es la forma más directa de tener menos dinero."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Calcula hoy tu 'índice de libertad en meses': divide tu liquidez neta disponible entre tus gastos mensuales esenciales."
            ]}
            solutionCode={`// Ejemplo: $9,000 líquidos / $1,500 gastos esenciales = 6 meses de autonomía personal.`}
            language="javascript"
            solutionExplanation="Ese número refleja seguridad real mucho mejor que cualquier cifra de sueldo bruto."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-04" accentColor="amber" objective="Mides tu salud financiera por patrimonio real y meses de autonomía." />

          {/* CAP 5 */}
          <h2 id="consumo-estatus" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600 shrink-0" /> 5. Consumo posicional y la trampa silenciosa de perseguir estatus material
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando compras algo caro buscando admiración ajena existe una paradoja: los demás observan el objeto imaginándose a sí mismos con él, no pensándote a ti. Disfrutar lo funcional y elegir compras por gusto propio ahorra miles sin sensación de renuncia.
          </p>
          <CodeBlock
            code={`// Test simple antes de compras importantes > $200:
function testIntencionalidad(gustaSinNadieViendolo, cubreNecesidadReal, noUsaDeuda) {
  return gustaSinNadieViendolo && cubreNecesidadReal && noUsaDeuda;
}
console.log("¿Compra intencional sana?:", testIntencionalidad(true, true, true));`}
            language="javascript"
            title="test_compra_estatus.js"
            output="¿Compra intencional sana?: true"
          />
          <CodeBlock
            code={`// Pregunta filtro:
// "Si estuviera prohibido contarle a nadie o publicarlo en redes que lo compre, ¿pagaria igual este precio?"`}
            language="javascript"
            title="filtro_privacidad_compra.js"
          />
          <MistakeCard
            title="Aumentar tus costes fijos de prestigio cada vez que consigues un ascenso o cliente grande"
            language="bash"
            wrongCode={`# Subir sueldo +$500/mes -> alquilar piso +$450 y pagar cuota coche +$250`}
            errorText="Terminas trabajando más horas y con más estrés que antes del ascenso."
            fixedCode={`# Aplicar regla 50/50 en cada subida: mitad mejora calidad de vida, mitad va directo a ahorro automático`}
            explanation="Conservar parte de cada mejora salarial acelera el patrimonio casi sin sentir sacrificio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Lista tres cosas en las que sí te encanta gastar conscientemente y tres categorías donde gastas por inercia o comparación y puedes recortar hoy."
            ]}
            solutionCode={`// Ejemplo: mantener presupuesto para viajes en familia y recortar ropa de marca impulsiva y delivery frecuente.`}
            language="javascript"
            solutionExplanation="El ahorro funciona a largo plazo cuando protege tus prioridades genuinas."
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
            <strong>Introducción:</strong> El cerebro percibe a nuestro "yo dentro de veinte años" casi como si fuera un desconocido. Por eso preferimos gastar hoy en algo pequeño que apartar para una tranquilidad enorme dentro de una década.
          </p>
          <CodeBlock
            code={`// Visualizar el costo futuro de $100 mensuales orientativos al 6% anual compuesto:
const pmt = 100, r = 0.06 / 12;
[10, 20, 30].forEach((anos) => {
  const n = anos * 12;
  const fv = Math.round(pmt * ((Math.pow(1 + r, n) - 1) / r));
  console.log("En " + anos + " años:", fv, "| Aportado:", pmt * n);
});`}
            language="javascript"
            title="descuento_hiperbolico_costo.js"
            output="En 10 años: 16388 | En 20 años: 46204 | En 30 años: 100452"
          />
          <CodeBlock
            code={`// Truco practico contra el sesgo de presente:
// Negociar contigo metas de 12 meses ("fondo tranquilidad 1 año") en paralelo a aportes automaticos largos.`}
            language="javascript"
            title="puente_yo_futuro.js"
          />
          <MistakeCard
            title="Posponer el ahorro diciendo 'empezaré fuerte cuando gane más dentro de cinco años'"
            language="javascript"
            wrongCode={`// "Cuando tenga 40 ahorraré el doble; hoy prefiero no apartar nada"`}
            errorText="Por la naturaleza exponencial del tiempo, retrasar diez años exige aportar más del doble mensual para igualar la misma meta."
            fixedCode={`// Empezar hoy aunque sea con 5-10 % del ingreso para poner el tiempo a trabajar primero`}
            explanation="Construir el hábito con montos modestos hoy vale oro cuando crecen tus ingresos mañana."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Usa la calculadora de interés compuesto para comparar cuánto cambia acumular durante 25 años frente a empezar 8 años después."
            ]}
            solutionCode={`// Abre /herramientas/calculadora-interes-compuesto con tu aporte mensual actual.`}
            language="javascript"
            solutionExplanation="Ver la diferencia exacta hace tangible lo que hoy parece lejano."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-06" accentColor="amber" objective="Vences el sesgo de presente con automatismos desde montos tempranos." />

          {/* CAP 7 */}
          <h2 id="sesgo-recencia-fomo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-amber-600 shrink-0" /> 7. Sesgo de recencia y FOMO: comprar euforia tras subidas y vender en pánico
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un activo sube un 80 % en pocos meses, la historia reciente domina titulares y conversaciones. El <strong>FOMO</strong> empuja a comprar justo cuando el riesgo es mayor y las expectativas ya están infladas.
          </p>
          <CodeBlock
            code={`// El ciclo emocional clasico que destruye rentabilidad del inversor:
// 1. Subida silenciosa -> escepticismo ("eso es arriesgado")
// 2. Titulares de prensa y conocidos ganando -> FOMO ("tengo que entrar ya!")
// 3. Correccion del 30-50% -> panico y venta en minimos ("nunca debí entrar")
const comportamientoSano = "Aportar la misma cantidad cada mes sin perseguir modas";
console.log(comportamientoSano);`}
            language="javascript"
            title="ciclo_fomo_recencia.js"
          />
          <CodeBlock
            code={`// Regla anti-FOMO de 72 horas para cualquier "oportunidad urgente":
// Cualquier inversion legitima y seria seguira ahi dentro de 3 dias mientras lees su documentacion completa.`}
            language="javascript"
            title="regla_72h_anti_fomo.js"
          />
          <MistakeCard
            title="Romper tu estrategia diversificada para meter capital en lo que más subió los últimos 6 meses"
            language="javascript"
            wrongCode={`// Sacar el fondo de emergencia para comprar el activo viral que subio 300% este trimestre`}
            errorText="Comprando euforia ajena asumes la máxima caída posible con dinero que no podías perder."
            fixedCode={`// Si deseas explorar sectores puntuales, acota maximo 5 % del capital invertido ("caja diversion") y no toques el nucleo`}
            explanation="Acotar la curiosidad evita que una moda dañe tu estabilidad principal."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Recuerda alguna moda financiera pasada (acciones concretas, tokens, burbujas) que parecía imparable hace 3 años: ¿cómo evolucionó después?"
            ]}
            solutionCode={`// Documentar en notas 2 ejemplos históricos te vacuna ante el siguiente titular urgente.`}
            language="javascript"
            solutionExplanation="La memoria histórica corta alimenta cada nueva burbuja."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-07" accentColor="amber" objective="Detectas euforias recientes y bloqueas el FOMO con regla de espera." />

          {/* CAP 8 */}
          <h2 id="confirmacion-manada" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 8. Sesgo de confirmación y efecto manada en redes, grupos y noticias
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando ya queremos comprar algo caro o entrar en una inversión arriesgada, buscamos inconscientemente videos que nos den la razón e ignoramos las advertencias técnicas. Practicar la objeción contraria (<strong>abogado del diablo</strong>) equilibra el juicio.
          </p>
          <CodeBlock
            code={`// Ejercicio de "Abogado del Diablo" antes de cualquier decision > $1,000:
const analisisEquilibrado = {
  tesisAFavor: ["Argumento 1 con datos", "Argumento 2"],
  tresMotivosParaQueFalle: ["Riesgo regulatorio", "Sobrevaloracion / iliquidez", "Sobrecoste imprevisto"],
  planSiSaleMal: "Limite maximo de perdida asumible sin comprometer mi mes a mes"
};
console.log("Riesgos identificados antes de actuar:", analisisEquilibrado.tresMotivosParaQueFalle.length);`}
            language="javascript"
            title="abogado_del_diablo.js"
            output="Riesgos identificados antes de actuar: 3"
          />
          <CodeBlock
            code={`// Cuidado con el efecto manada:
// Las personas en redes muestran sus aciertos visibles, casi nunca sus 4 perdidas anteriores.`}
            language="javascript"
            title="sesgo_supervivencia_redes.js"
          />
          <MistakeCard
            title="Tomar consejos de inversión de alguien cuyo incentivo real es venderte un curso, referido o comisión"
            language="bash"
            wrongCode={`# Confiar en capturas de pantalla de ganancias diarias en redes sin auditoria`}
            errorText="Las capturas pueden editarse en 10 segundos o mostrar solo una operación ganadora ocultando nueve pérdidas."
            fixedCode={`# Buscar fuentes educativas transparentes que explican riesgos reales, comisiones y probabilidades`}
            explanation="Siempre pregunta primero: ¿cómo gana dinero quien me recomienda esto?"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Antes de tu próxima compra o inversión importante, escribe obligatoriamente tres argumentos serios en contra."
            ]}
            solutionCode={`// Si no eres capaz de encontrar ningún riesgo en una inversión, aún no la entiendes lo suficiente.`}
            language="javascript"
            solutionExplanation="Ver los dos lados de la moneda protege tu capital."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-08" accentColor="amber" objective="Neutralizas sesgo de confirmación y manada buscando argumentos contrarios." />

          {/* CAP 9 */}
          <h2 id="anclaje-contabilidad-mental" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600 shrink-0" /> 9. Efecto anclaje, precios psicológicos y contabilidad mental
          </h2>
          <p>
            <strong>Introducción:</strong> El comercio y la bolsa explotan el <strong>anclaje</strong> ("antes $400, ahora $240") para hacerte sentir que ahorraste $160 cuando en realidad gastaste $240 que quizá no necesitabas. Además, la <strong>contabilidad mental</strong> nos lleva a derrochar pagas extras como si valieran menos que el sueldo normal.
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

          <CodeBlock
            code={`// Regla uniforme para ingresos extraordinarios (bonus, herencia pequeña, reintegro):
const ingresoExtra = 1200;
const reglaAhorroMeta = ingresoExtra * 0.70; // $840 deuda / fondo / inversion
const reglaDisfrute = ingresoExtra * 0.30;   // $360 disfrute consciente sin culpa
console.log({ reglaAhorroMeta, reglaDisfrute });`}
            language="javascript"
            title="regla_ingresos_extra.js"
            output="{ reglaAhorroMeta: 840, reglaDisfrute: 360 }"
          />
          <MistakeCard
            title="Comprar cosas innecesarias solo porque están en Black Friday o rebajas"
            language="bash"
            wrongCode={`# "Me ahorré $80 en una chaqueta de $120 que ni necesitaba"`}
            errorText="No ahorraste $80: tu cuenta bancaria tiene exactamente $120 menos."
            fixedCode={`# Lista previa cerrada 30 dias antes: solo buscas rebaja de articulos ya planeados`}
            explanation="El único descuento del 100 % es no comprar lo que no aporta valor real."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Define hoy por escrito qué porcentaje exacto de cualquier ingreso extra (paga doble, bono, venta usada) irá directo a deuda o inversión."
            ]}
            solutionCode={`// Decidir 70/30 en frío antes de cobrar elimina la contabilidad mental impulsiva.`}
            language="javascript"
            solutionExplanation="Tener la regla decidida antes de que entre el dinero evita malgastarlo."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-09" accentColor="amber" objective="Reconoces precios ancla y unificas el valor de cada euro ingresado." />

          {/* CAP 10 */}
          <h2 id="costo-hundido" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-amber-600 shrink-0" /> 10. Falacia del costo hundido: por qué aguantamos activos o gastos perdedores
          </h2>
          <p>
            <strong>Introducción:</strong> El ego odia admitir que una compra, negocio o inversión fue un error. Por eso seguimos metiendo dinero o tiempo bueno detrás de dinero malo intentando "empatar", en lugar de preguntar qué haríamos hoy partiendo desde cero con ese efectivo.
          </p>
          <CodeBlock
            code={`// La pregunta definitiva contra la falacia del costo hundido:
function pruebaPizarraLimpia(valorActualHoy, loVolveriaAComprarHoy) {
  if (!loVolveriaAComprarHoy) {
    return "Vender/cancelar hoy y reasignar $" + valorActualHoy + " a tu plan principal";
  }
  return "Mantener con conviccion basada en fundamentos actuales";
}
console.log(pruebaPizarraLimpia(1800, false));`}
            language="javascript"
            title="prueba_pizarra_limpia.js"
            output="Vender/cancelar hoy y reasignar $1800 a tu plan principal"
          />
          <CodeBlock
            code={`// Aplica igual a suscripciones, cursos o proyectos que ya no usas:
// Haber pagado 1 ano de gimnasio o software no es motivo para perder otros 6 meses mas si encontraste una opcion mejor.`}
            language="javascript"
            title="cortar_costos_hundidos.js"
          />
          <MistakeCard
            title="Mantener años una acción hundida o negocio ruinoso solo para no 'materializar la pérdida'"
            language="javascript"
            wrongCode={`// "No vendo hasta que vuelva al precio al que compre en 2021"`}
            errorText="El mercado no sabe ni le importa a qué precio compraste; mientras esperas empatar pierdes años de coste de oportunidad."
            fixedCode={`// Usar la Prueba de Pizarra Limpia: si hoy tuvieras efectivo, ¿comprarias exactamente esto?`}
            explanation="Cerrar a tiempo un error libera capital y atención mental para opciones sanas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Revisa tus suscripciones, objetos parados o inversiones heredadas y aplica a cada una la Prueba de Pizarra Limpia."
            ]}
            solutionCode={`// Si la respuesta es "hoy con ese efectivo no lo compraría", planifica su salida ordenada.`}
            language="javascript"
            solutionExplanation="Mirar hacia adelante en vez de anclarte en el pasado libera recursos de inmediato."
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
            <strong>Introducción:</strong> Sin un objetivo definido de bienestar y suficiencia, cada meta alcanzada se reemplaza automáticamente por la siguiente comparación hacia arriba. Arriesgar lo que ya tienes y necesitas para ganar lo que no necesitas es el error financiero más costoso.
          </p>
          <CodeBlock
            code={`// Calculo concreto de tu vida tranquila mensual ("Numero Suficiente"):
const vidaSuficiente = {
  viviendaYSuministros: 800,
  alimentacionYSalud: 450,
  transporteYObligaciones: 250,
  ocioViajesYGenerosidad: 400
};
const totalMes = Object.values(vidaSuficiente).reduce((a, b) => a + b, 0);
console.log("Ingreso neto suficiente/mes:", totalMes, "| Al año:", totalMes * 12);`}
            language="javascript"
            title="numero_suficiente.js"
            output="Ingreso neto suficiente/mes: 1900 | Al año: 22800"
          />
          <CodeBlock
            code={`// Principio de suficiencia:
// A partir de cubrir salud, techo, comida, colchón e inversiones simples, el tiempo libre aporta mucha mas felicidad que lujo extra.`}
            language="javascript"
            title="principio_suficiencia.js"
          />
          <MistakeCard
            title="Asumir riesgos extremos o jornadas interminables después de haber alcanzado estabilidad suficiente"
            language="javascript"
            wrongCode={`// Apostar ahorros esenciales en apalancamiento para intentar doblar rapido`}
            errorText="Si sale mal pierdes años de tranquilidad por intentar conseguir un excedente marginal que ni cambia tu día a día."
            fixedCode={`// Nunca arriesgar seguridad vital, reputación ni colchón básico por dinero no indispensable`}
            explanation="Proteger tu suelo importa siempre más que intentar exprimir el último porcentaje de techo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Calcula el presupuesto mensual real de una vida plenamente tranquila para ti, sin lujos vacíos ni privaciones extremas."
            ]}
            solutionCode={`// Verás que esa cifra concreta es mucho más alcanzable de lo que imagina la ansiedad sin números.`}
            language="javascript"
            solutionExplanation="Poner techo claro a tus deseos reduce el estrés competitivo al instante."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-11" accentColor="amber" objective="Estableces un umbral claro de suficiencia que protege tu tiempo y calma." />

          {/* CAP 12 */}
          <h2 id="razonable-vs-racional" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-amber-600 shrink-0" /> 12. Plan razonable frente a plan estrictamente racional: la prueba de la almohada
          </h2>
          <p>
            <strong>Introducción:</strong> No somos robots de hoja de cálculo. Un plan matemáticamente "óptimo" (como ir 100 % renta variable o exprimir cada euro sin ocio) fracasa si lo abandonas en la primera crisis. Un plan <strong>razonable</strong> que sí mantienes 20 años gana siempre.
          </p>
          <CodeBlock
            code={`// La prueba de la almohada:
// Si tu cartera o deuda te impide dormir bien cuando caen las noticias un 25%, tienes demasiado riesgo.
// Ejemplo: pasar de 100% Renta Variable a 75% RV + 25% Renta Fija/Liquidez reduce ligeramente retorno teorico,
// pero multiplica por 3 la probabilidad de mantener el plan durante toda una crisis.`}
            language="javascript"
            title="prueba_de_la_almohada.js"
          />
          <CodeBlock
            code={`// Comparativa de resultado real tras abandono por estres:
const planOptimoAbandonadoEnAno4 = 18000; // Vende en minimo por panico
const planRazonableAguantado20Anos = 95000; // Mas conservador pero constante
console.log("Diferencia a favor del plan aguantable:", planRazonableAguantado20Anos - planOptimoAbandonadoEnAno4);`}
            language="javascript"
            title="razonable_gana_a_optimo.js"
            output="Diferencia a favor del plan aguantable: 77000"
          />
          <MistakeCard
            title="Copiar la cartera agresiva de otra persona solo porque ofrece mayor rentabilidad histórica media"
            language="bash"
            wrongCode={`# Imitar asignacion 100% volatil teniendo ingresos inestables e hijos a cargo`}
            errorText="La primera recesión fuerte coincide con necesidades de liquidez y te obliga a malvender."
            fixedCode={`# Diseñar una asignacion donde duermas tranquilo incluso ante un -30 % temporal`}
            explanation="La tolerancia real al riesgo es personal e intransferible."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Imagina que el valor de tus inversiones cae un 30 % el próximo trimestre: ¿seguirías aportando tranquilo o sentirías urgencia por vender?"
            ]}
            solutionCode={`// Ajusta hoy tu porcentaje en liquidez y renta fija hasta que la respuesta honesta sea 'seguiría tranquilo'.`}
            language="javascript"
            solutionExplanation="Calibrar el riesgo en tiempos de calma evita decisiones destructivas en tormenta."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-12" accentColor="amber" objective="Eliges planes realistas que aguantan tu psicología en ciclos adversos." />

          {/* CAP 13 */}
          <h2 id="margen-seguridad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-amber-600 shrink-0" /> 13. Margen de seguridad, riesgo de cola y sobrevivir a errores inevitables
          </h2>
          <p>
            <strong>Introducción:</strong> La parte más importante de cualquier plan es planificar qué pasa cuando el plan no sale como esperabas. Un <strong>margen de seguridad</strong> amplio (reservas, baja deuda, seguros esenciales, presupuestos holgados) absorbe imprevistos sin romper tu trayectoria.
          </p>
          <CodeBlock
            code={`// Aplicar margen de seguridad en tus supuestos financieros:
const estimacionConservadora = {
  retornoInvertidoCalculo: 0.05,   // En vez de asumir 10% optimista
  mesesColchonEmergencia: 6,       // En vez de vivir al dia
  ingresosFreelanceProyectados: 0.75 // Presupuestar sobre 75% de meses buenos
};
console.log(estimacionConservadora);`}
            language="javascript"
            title="margen_de_seguridad.js"
          />
          <MistakeCard
            title="Construir un presupuesto y compromisos donde todo debe salir perfecto cada mes para no caer en impago"
            language="javascript"
            wrongCode={`// Comprometer el 95 % del salario en hipoteca, cuota coche y colegios sin colchón`}
            errorText="Una sola avería grave o retraso de pago desata una cascada de intereses de demora."
            fixedCode={`// Mantener gastos fijos esenciales bajo control (<= 50-55 %) y cero puntos únicos de fallo`}
            explanation="El margen de seguridad transforma catástrofes potenciales en simples inconvenientes manejables."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Identifica cuál es tu mayor punto único de fallo financiero actual (un solo cliente, ausencia de seguro médico/hogar, cero fondo de emergencia)."
            ]}
            solutionCode={`// Prioriza resolver ese único punto crítico antes de buscar mayor rentabilidad financiera.`}
            language="javascript"
            solutionExplanation="Eliminar riesgos de ruina precede siempre a optimizar rendimientos."
          />
          <ChapterCompleteButton guideSlug="psicologia-dinero" chapterId="psi-13" accentColor="amber" objective="Incorporas márgenes amplios ante imprevistos y riesgos de cola." />

          {/* CAP 14 */}
          <h2 id="reglas-y-pareja" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> 14. Reglas automáticas, fricción positiva y acuerdos transparentes en pareja
          </h2>
          <p>
            <strong>Introducción:</strong> Las discusiones de pareja sobre dinero raramente tratan de matemáticas; tratan de seguridad, autonomía y valores distintos. Establecer un sistema de cuentas transparente (modelo de tres cubos: común, ahorro conjunto e individual libre) resuelve la mayoría de roces.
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

          <CodeBlock
            code={`// Acuerdo practico de pareja modelo "3 Cuentas" (aporte proporcional a ingresos):
const sueldoA = 2400, sueldoB = 1600, gastosComunes = 2000;
const total = sueldoA + sueldoB;
console.log("Aporte A:", Math.round((sueldoA / total) * gastosComunes));
console.log("Aporte B:", Math.round((sueldoB / total) * gastosComunes));`}
            language="javascript"
            title="sistema_pareja_proporcional.js"
            output="Aporte A: 1200 | Aporte B: 800"
          />
          <MistakeCard
            title="Evitar hablar de dinero en pareja hasta que surge una crisis o deuda oculta"
            language="bash"
            wrongCode={`# No acordar metas ni limites mutuos por "no parecer frio"`}
            errorText="La incertidumbre financiera se acumula y explota en momentos de cansancio."
            fixedCode={`# Reunion relajada de 20 minutos una vez al trimestre revisando metas comunes y avances`}
            explanation="Hablar de números en calma con café de por medio convierte un tema tenso en proyecto compartido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Define qué techo de gasto discrecional individual resulta cómodo y acuerda una regla de transparencia para gastos mayores."
            ]}
            solutionCode={`// Ejemplo: cuenta individual libre de $200/mes sin explicaciones + consultas mutuas para compras > $200.`}
            language="javascript"
            solutionExplanation="La autonomía acotada mantiene la armonía mejor que fiscalizarse cada café."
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
            <strong>Introducción:</strong> Conocer diez sesgos en abstracto no basta si en momentos cansados vuelves a los viejos hábitos. Escribe en una sola hoja tu <strong>Manifiesto Financiero Personal</strong> con cinco reglas simples y léelo antes de cualquier decisión relevante.
          </p>
          <CodeBlock
            code={`// Manifiesto personal corto (5 reglas para momentos emocionales):
const manifiesto = [
  "1. No tomo decisiones mayores de dinero cansado, enfadado o de madrugada.",
  "2. Regla de 72 horas para toda compra > $100 o nueva inversion.",
  "3. Mi fondo de emergencia (6 meses) no se toca nunca para especular.",
  "4. Ahorro e inversion automaticos el dia siguiente al cobro.",
  "5. Revision tranquila cada 90 dias, ignorando titulares diarios."
];
console.log(manifiesto.join("\\n"));`}
            language="javascript"
            title="manifiesto_financiero_personal.js"
          />
          <MistakeCard
            title="Creer que tras leer una guía desaparecerán para siempre los sesgos cognitivos"
            language="javascript"
            wrongCode={`// Confiar solo en fuerza de voluntad permanente sin reglas escritas ni cuentas separadas`}
            errorText="Incluso expertos financieros caen en FOMO o aversión a la pérdida cuando operan sin reglas previas."
            fixedCode={`// Apoyarte en arquitectura permanente: pre-compromisos, automatizacion y lista escrita en frio`}
            explanation="Los mejores sistemas están diseñados pensando en protegerte en tus peores días, no solo en tus mejores."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Redacta tus propias 5 reglas financieras personales de una página y agenda recordatorios trimestrales en tu calendario."
            ]}
            solutionCode={`// Guarda tu manifiesto en notas fijadas y reléelo obligatoriamente antes de comprar o vender activos.`}
            language="javascript"
            solutionExplanation="Leer tus propias reglas escritas en calma actúa como ancla racional en momentos de ruido."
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
            Herramientas ejecutables en JavaScript y JSON para cuantificar sesgos, calibrar tu tolerancia al riesgo y diseñar reglas anti-impulsos.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculador de compras en horas reales de trabajo neto</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function costoEnHoras(precio, ingresoNetoMes, horasMes = 160) {
  const tarifaHora = ingresoNetoMes / horasMes;
  return Number((precio / tarifaHora).toFixed(1));
}
console.log("Horas de vida por compra $240:", costoEnHoras(240, 1600));`}
              language="javascript"
              title="proyecto_1_horas_vida.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Índice de Libertad Financiera en meses de autonomía</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function mesesLibertad(liquidezNeta, gastoEsencialMes) {
  return Number((liquidezNeta / gastoEsencialMes).toFixed(1));
}
console.log("Meses de autonomia:", mesesLibertad(10800, 1350));`}
              language="javascript"
              title="proyecto_2_autonomia_meses.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Checklist anti-FOMO y anti-anclaje previo a comprar</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "pasaron72Horas": true,
  "noVieneDePublicidadUrgente": true,
  "entendimientoRiesgosEscrito": true,
  "noTocaFondoEmergencia": true,
  "duermoTranquiloSiCae30pct": true
}`}
              language="json"
              title="proyecto_3_checklist_anti_fomo.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Simulador de caída máxima tolerable (Prueba de la Almohada)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function caidaDolorReal(carteraTotal, pctRentaVariable) {
  const drawdownSeveroRV = 0.40;
  return Math.round(carteraTotal * pctRentaVariable * drawdownSeveroRV);
}
console.log("Bajada temporal estimada en crisis (80% RV sobre $30k):", caidaDolorReal(30000, 0.80));`}
              language="javascript"
              title="proyecto_4_prueba_almohada.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Regla automática para aumentos salariales e ingresos extra</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function repartirAumento(aumentoNetoMes) {
  return {
    ahorroInversionExtra: Number((aumentoNetoMes * 0.5).toFixed(2)),
    mejoraCalidadVida: Number((aumentoNetoMes * 0.5).toFixed(2))
  };
}
console.log(repartirAumento(400));`}
              language="javascript"
              title="proyecto_5_regla_aumentos.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Manifiesto JSON de revisión conductual trimestral</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`{
  "revisionCadaDias": 90,
  "fondoEmergenciaIntacto": true,
  "aportesAutomaticosSinInterrupcion": true,
  "comprasImpulsivasEvitadas": 4,
  "objetivoSuficienteActualizado": true
}`}
              language="json"
              title="proyecto_6_auditoria_conductual.json"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-600 shrink-0" /> Glosario de Psicología del Dinero (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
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
