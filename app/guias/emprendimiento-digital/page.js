import Link from 'next/link';
import Image from 'next/image';
import {
  Rocket, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Calculator, Target, Globe, Briefcase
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
  title: "Emprendimiento Digital desde Cero: Validación, Producto, Finanzas y Escala (2026)",
  description: "Guía práctica de emprendimiento digital en 15 capítulos: problema real, validación sin sesgo, MVP No-Code, modelos micro-SaaS y creadores, unit economics, SEO, flujo de caja, automatización y 6 planes accionables.",
  openGraph: {
    title: "Emprendimiento Digital desde Cero: Validación, Producto, Finanzas y Escala (2026)",
    description: "Aprende a validar, lanzar y operar proyectos digitales sostenibles con métricas claras, control de costes y procesos repetibles.",
    url: "https://aldiadetodo.com/guias/emprendimiento-digital",
    type: "article",
    images: [{ url: '/images/guias/emprendimiento.png' }]
  },
  alternates: { canonical: '/guias/emprendimiento-digital' },
};

const chapters = [
  { id: "01", label: "Mentalidad operativa: resolver problemas reales frente a enamorarse de ideas", href: "#problema-propuesta" },
  { id: "02", label: "Validación temprana y entrevistas de descubrimiento sin sesgo", href: "#validacion-temprana" },
  { id: "03", label: "MVP mínimo viable sin programar de más: No-Code y páginas de prueba", href: "#mvp-nocode" },
  { id: "04", label: "Modelos digitales: servicios productizados, micro-SaaS e infoproductos", href: "#modelos-digitales" },
  { id: "05", label: "Pricing y Unit Economics: margen bruto, CAC, LTV y punto de equilibrio", href: "#unit-economics" },
  { id: "06", label: "Adquisición orgánica y canales de distribución antes de pagar anuncios", href: "#adquisicion-organica" },
  { id: "07", label: "SEO práctico y contenido útil que capta demanda real", href: "#seo-practico" },
  { id: "08", label: "Embudos simples, email marketing y retención de primeros clientes", href: "#embudos-retencion" },
  { id: "09", label: "Finanzas del proyecto: separar cuentas, flujo de caja y runway", href: "#finanzas-flujo-caja" },
  { id: "10", label: "Bootstrapping frente a capital externo: coste real de cada ruta", href: "#bootstrapping-vs-vc" },
  { id: "11", label: "Automatización operativa básica para ahorrar horas semanales", href: "#automatizacion-operativa" },
  { id: "12", label: "Atención al cliente y métricas clave: churn, MRR y activación", href: "#metricas-atencion" },
  { id: "13", label: "Delegación ligera y documentación mediante SOPs claros", href: "#delegacion-sops" },
  { id: "14", label: "Orden legal, contratos, privacidad y fiscalidad básica digital", href: "#orden-legal-fiscal" },
  { id: "15", label: "Hoja de ruta de 90 días: de hipótesis validada a operación estable", href: "#plan-90-dias" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Validación y Economía Unitaria",
    subtitle: "Problema real, entrevistas, MVP ligero, modelos digitales y precios sostenibles",
    chapters: [
      { id: "emp-01", num: "01", label: "Problema y propuesta", href: "#problema-propuesta" },
      { id: "emp-02", num: "02", label: "Validación sin sesgo", href: "#validacion-temprana" },
      { id: "emp-03", num: "03", label: "MVP y No-Code", href: "#mvp-nocode" },
      { id: "emp-04", num: "04", label: "Modelos digitales", href: "#modelos-digitales" },
      { id: "emp-05", num: "05", label: "Pricing y Unit Economics", href: "#unit-economics" },
    ],
  },
  {
    levelNumber: 2,
    title: "Distribución y Finanzas del Proyecto",
    subtitle: "Tráfico orgánico, SEO, email, flujo de caja y bootstrapping vs inversión",
    chapters: [
      { id: "emp-06", num: "06", label: "Adquisición orgánica", href: "#adquisicion-organica" },
      { id: "emp-07", num: "07", label: "SEO y demanda útil", href: "#seo-practico" },
      { id: "emp-08", num: "08", label: "Embudos y retención", href: "#embudos-retencion" },
      { id: "emp-09", num: "09", label: "Cuentas y flujo de caja", href: "#finanzas-flujo-caja" },
      { id: "emp-10", num: "10", label: "Bootstrapping vs VC", href: "#bootstrapping-vs-vc" },
    ],
  },
  {
    levelNumber: 3,
    title: "Operación, Métricas y Cumplimiento",
    subtitle: "Automatización, churn/MRR, SOPs para delegar y base legal/fiscal",
    chapters: [
      { id: "emp-11", num: "11", label: "Automatización operativa", href: "#automatizacion-operativa" },
      { id: "emp-12", num: "12", label: "Métricas y soporte", href: "#metricas-atencion" },
      { id: "emp-13", num: "13", label: "Delegación y SOPs", href: "#delegacion-sops" },
      { id: "emp-14", num: "14", label: "Orden legal y fiscal", href: "#orden-legal-fiscal" },
    ],
  },
  {
    levelNumber: 4,
    title: "Plan de Ejecución 90 Días",
    subtitle: "Secuencia semanal realista sin quemar ahorros personales",
    chapters: [
      { id: "emp-15", num: "15", label: "Hoja de ruta 90 días", href: "#plan-90-dias" },
    ],
  },
];

const glossaryTerms = [
  { term: "MVP (Producto Mínimo Viable)", definition: "Versión más simple posible de una solución capaz de entregar valor real y comprobar si alguien paga o la usa.", example: "Formulario + entrega manual antes de programar panel" },
  { term: "Validación Temprana", definition: "Comprobar con hechos reales (preventas, reservas o pruebas de uso) que un problema existe antes de invertir meses.", example: "3 clientes pagando piloto antes de construir" },
  { term: "Unit Economics", definition: "Rentabilidad individual de cada cliente o transacción restando costes variables y de adquisición.", example: "LTV $240 vs CAC $60 → Ratio 4:1" },
  { term: "CAC (Coste de Adquisición)", definition: "Gasto total en marketing, herramientas y ventas necesario para conseguir un nuevo cliente de pago.", example: "$300 invertidos / 5 clientes = $60 CAC" },
  { term: "LTV (Valor de Vida del Cliente)", definition: "Margen bruto neto total que genera un cliente durante todo el tiempo que permanece activo.", example: "$25/mes × 12 meses × 80 % margen = $240" },
  { term: "MRR (Ingreso Mensual Recurrente)", definition: "Ingresos predecibles generados cada mes por suscripciones activas o igualas de servicio.", example: "40 clientes × $29 = $1,160 MRR" },
  { term: "Churn (Tasa de Cancelación)", definition: "Porcentaje de clientes o ingresos recurrentes que abandonan el servicio cada mes.", example: "3 bajas sobre 100 activos = 3 % churn" },
  { term: "Servicio Productizado", definition: "Servicio con alcance cerrado, precio fijo y proceso estandarizado que evita presupuestos eternos a medida.", example: "Auditoría SEO técnica en 7 días por $450" },
  { term: "Micro-SaaS", definition: "Software pequeño y enfocado en un nicho concreto operado por una persona o equipo mínimo con costes bajos.", example: "Complemento de facturación para clínicas" },
  { term: "Bootstrapping", definition: "Financiar y hacer crecer un proyecto con ahorros propios y flujo de caja de los primeros clientes sin ceder capital.", example: "Reinvertir el 70 % de beneficios iniciales" },
  { term: "Runway", definition: "Número de meses que el proyecto puede seguir operando con la caja disponible al ritmo actual de gasto neto.", example: "$6,000 caja / $750 déficit mensual = 8 meses" },
  { term: "Punto de Equilibrio", definition: "Volumen mínimo de ventas necesario para cubrir todos los costes fijos y variables del mes sin pérdidas.", example: "Costes fijos $600 / Margen $30 = 20 ventas" },
  { term: "PMF (Product-Market Fit)", definition: "Momento en que el producto resuelve una necesidad clara y los clientes repiten, recomiendan y retienen sin empujón artificial.", example: "Retención estable tras 90 días y referidos orgánicos" },
  { term: "SEO Programático / Editorial", definition: "Creación de páginas útiles que responden búsquedas específicas con intención clara para captar tráfico sin coste por clic.", example: "Calculadoras y guías paso a paso" },
  { term: "Embudo de Conversión", definition: "Recorrido por etapas desde que un usuario descubre tu proyecto hasta que prueba, compra y vuelve.", example: "Artículo → Recurso gratis → Demo → Cliente" },
  { term: "SOP (Procedimiento Operativo Estándar)", definition: "Documento breve con pasos reproducibles para ejecutar una tarea rutinaria sin improvisar ni depender de memoria.", example: "Checklist de alta de cliente nuevo" },
  { term: "Margen Bruto", definition: "Porcentaje de cada venta que queda tras pagar costes directos (servidor, pasarela, comisiones, soporte directo).", example: "($100 ingreso - $15 directos) = 85 %" },
  { term: "No-Code / Low-Code", definition: "Herramientas visuales y automatizaciones que permiten lanzar flujos, webs y bases de datos en días sin desarrollo pesado.", example: "Webflow + Stripe + n8n/Make" },
];

const faqs = [
  {
    q: "¿Cuánto dinero necesito para empezar un proyecto digital desde cero?",
    a: "Muchos negocios digitales de servicios productizados, contenido o micro-herramientas pueden validarse con menos de $50–$150 (dominio, correo profesional y herramientas con plan gratuito). Lo más costoso no suele ser el software, sino perder 6 meses construyendo algo que nadie pidió."
  },
  {
    q: "¿Debo dejar mi empleo actual antes de emprender?",
    a: "En la mayoría de casos es mucho más seguro validar en horario paralelo (8–12 horas semanales) mientras mantienes tus ingresos fijos y tu fondo de emergencia intacto. Solo conviene dar el salto completo cuando el proyecto ya genera flujo validado o cuentas con al menos 6–12 meses de runway personal separado."
  },
  {
    q: "¿Es mejor empezar por un servicio o por un SaaS programado desde cero?",
    a: "Un servicio especializado o productizado suele generar caja en semanas y te enseña exactamente qué le duele al cliente con tus propias manos. Muchos micro-SaaS exitosos nacieron automatizando el problema repetitivo que su creador descubrió prestando un servicio."
  },
  {
    q: "¿Cómo sé si una idea está validada de verdad y no es solo amabilidad de amigos?",
    a: "Los cumplidos ('qué buena idea, yo la usaría') no validan nada. Solo cuentan compromisos verificables: un pago anticipado, un depósito reembolsable, una reserva con tiempo agendado para resolver el problema o uso recurrente en una prueba piloto."
  },
  {
    q: "¿Cuándo tiene sentido pagar publicidad en Meta o Google Ads?",
    a: "Cuando ya convertiste orgánicamente a tus primeros clientes, sabes qué mensaje funciona y confirmaste que tu LTV supera claramente al CAC ( idealmente ratio >= 3:1). Pagar anuncios antes de validar producto solo acelera la pérdida de caja."
  },
  {
    q: "¿Qué porcentaje debo reservar desde el día uno para impuestos?",
    a: "Aunque depende totalmente de tu país y régimen fiscal, separar de forma automática entre un 20 % y un 30 % de cada cobro en una subcuenta fiscal evita sorpresas al presentar declaraciones trimestrales o anuales. Consulta siempre con un asesor contable local."
  },
  {
    q: "¿Cuántas métricas debo vigilar si trabajo solo al principio?",
    a: "Cuatro bastan: visitas calificadas semanales, tasa de conversión a conversación/prueba, ingresos netos cobrados y retención/recurrencia al mes siguiente. Medir treinta indicadores al empezar solo distrae de hablar con usuarios."
  },
  {
    q: "¿Qué ocurre si mi primer proyecto digital no despega tras 90 días?",
    a: "Si validaste ligero y no quemaste ahorros, en 90 días habrás adquirido habilidades reales de producto, redacción, ventas y métricas que reutilizas en tu siguiente iteración o en tu carrera profesional. Iterar el enfoque a tiempo es parte normal del proceso."
  },
];

export default function GuiaEmprendimiento() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Emprendimiento Digital desde Cero: Validación, Producto, Finanzas y Escala (2026)',
    description: 'Guía práctica en 15 capítulos sobre validación temprana, MVP No-Code, modelos digitales, unit economics, flujo de caja y operación sostenible.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-26',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/emprendimiento-digital',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-orange-50 to-white py-20 md:py-24 border-b border-orange-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-700 hover:text-orange-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-orange-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-orange-200 rotate-3 border-4 border-white">
              <Rocket className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Emprendimiento Digital <span className="text-orange-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            De hipótesis a negocio operativo sin quemar ahorros: 15 capítulos paso a paso sobre validación temprana, MVP ligero, precios, SEO orgánico, flujo de caja y 6 planes prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><BookOpen className="w-4 h-4 text-orange-600" /> 15 capítulos progresivos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-orange-600" /> Modelos CAC/LTV + Caja</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Target className="w-4 h-4 text-orange-600" /> 6 planes + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-orange-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Emprendimiento Digital desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/emprendimiento.png" alt="Guía práctica de emprendimiento digital paso a paso" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo:</strong> Esta guía ofrece un marco operativo general de producto, validación y finanzas empresariales; no constituye asesoría fiscal, legal ni financiera personalizada y ningún modelo garantiza ingresos rápidos ni resultados asegurados. Verifica siempre las obligaciones fiscales y mercantiles de tu país.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-orange-500 pl-6 bg-orange-50/70 py-6 rounded-r-3xl pr-6">
            La mayoría de proyectos digitales fracasan no porque falle la programación ni el diseño, sino porque se construyen durante meses en silencio para un problema que nadie estaba intentando resolver. Validar ligero, cobrar pronto y controlar márgenes cambia por completo las probabilidades.
          </p>

          <GuideProgressIndex guideSlug="emprendimiento-digital" levels={levels} accentColor="orange" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Validación y Economía Unitaria</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: detectar dolores reales, entrevistas, MVP No-Code, modelos y unit economics.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="problema-propuesta" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-orange-600 shrink-0" /> 1. Mentalidad operativa: resolver problemas reales frente a enamorarse de ideas
          </h2>
          <p>
            <strong>Introducción:</strong> Una idea brillante sin comprador concreto es un pasatiempo caro. Un negocio digital sano empieza identificando un dolor específico, frecuente y costoso que sufre un grupo concreto de personas o empresas y formulando una propuesta medible para aliviarlo.
          </p>
          <CodeBlock
            code={`// Filtro inicial de problema en 4 variables (puntuacion 1 a 5)
const oportunidad = {
  nicho: "Clinicas dentales independientes",
  urgencia: 4,      // Les cuesta pacientes no atender WhatsApp a tiempo
  frecuencia: 5,    // Ocurre todos los dias
  capacidadPago: 4, // Cada paciente perdido vale $80-$300
  accesoDirecto: 4  // Puedes contactarlas por email o visita local
};

const total = Object.values(oportunidad)
  .filter((v) => typeof v === "number")
  .reduce((a, b) => a + b, 0);
console.log("Puntuacion oportunidad:", total, "/ 20");`}
            language="javascript"
            title="filtro_oportunidad.js"
            output="Puntuacion oportunidad: 17 / 20"
          />
          <CodeBlock
            code={`// Plantilla de Propuesta de Valor en 1 frase clara:
// "Ayudamos a [CLIENTE CONCRETO] a resolver [PROBLEMA MEDIBLE]
//  en [PLAZO REALISTA] sin [PRINCIPAL FRICCION ACTUAL]."`}
            language="javascript"
            title="propuesta_valor.js"
          />
          <MistakeCard
            title="Empezar eligiendo la tecnología o diseñando el logotipo antes de hablar con el mercado"
            language="javascript"
            wrongCode={`// Semana 1: comprar 3 dominios, configurar Kubernetes y pagar logo antes de tener 1 cliente`}
            errorText="Gastas tiempo y dinero en envoltorio cuando aún no sabes si el problema duele lo suficiente para pagar."
            fixedCode={`// Semana 1: definir segmento concreto, 1 problema medible y 10 conversaciones reales`}
            explanation="El nombre, la marca y la arquitectura técnica se adaptan al feedback del mercado, nunca al revés."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Redacta tres propuestas de valor usando la fórmula de una frase para problemas que conozcas de cerca en tu sector o entorno."
            ]}
            solutionCode={`// Ejemplo: "Ayudamos a estudios contables de 2-5 personas a automatizar la recopilación de facturas mensuales sin perseguir correos."`}
            language="javascript"
            solutionExplanation="Cuanto más específico el cliente y el dolor, más fácil es conseguir respuestas."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-01" accentColor="orange" objective="Formulas oportunidades enfocadas en problemas concretos y medibles." />

          {/* CAP 2 */}
          <h2 id="validacion-temprana" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 2. Validación temprana y entrevistas de descubrimiento sin sesgo
          </h2>
          <p>
            <strong>Introducción:</strong> Si preguntas "¿comprarías una app que haga X?", la gente dirá que sí por cortesía. En su lugar, investiga hechos pasados: cómo intentan resolver el problema hoy, cuánto tiempo pierden y cuánto pagan ya por alternativas imperfectas.
          </p>
          <CodeBlock
            code={`// Preguntas basadas en hechos pasados (estilo Mom Test):
const guionEntrevista = [
  "¿Cual fue la ultima vez que tuviste que resolver [problema]?",
  "¿Que herramienta, hoja de calculo o persona usaste para salir del paso?",
  "¿Cuanto tiempo o dinero te costo ese intento el mes pasado?",
  "Si pudieras quitar una parte manual de ese proceso mañana, ¿cual seria?"
];
console.log("Preguntas sin sesgo:", guionEntrevista.length);`}
            language="javascript"
            title="entrevista_sin_sesgo.js"
            output="Preguntas sin sesgo: 4"
          />
          <CodeBlock
            code={`// Semaforo de validacion real tras 10 entrevistas:
// ROJO:  Todos dicen "muy interesante" pero nadie recuerda cuando sufrio el problema.
// AMBAR: Sufren el problema, pero ya estan conformes con Excel gratis.
// VERDE: Ya gastan dinero/horas buscandolo resolver y piden probar tu solucion piloto.`}
            language="javascript"
            title="semaforo_validacion.js"
          />
          <MistakeCard
            title="Presentar tu solución desde el minuto uno de la entrevista"
            language="bash"
            wrongCode={`# "Hola, estoy creando una plataforma con IA para hacer X, ¿a que te parece genial?"`}
            errorText="Induces una respuesta amable y obtienes elogios falsos en lugar de datos honestos."
            fixedCode={`# Escucha 80 % del tiempo sobre su flujo actual antes de mencionar que estás construyendo algo`}
            explanation="Cuando alguien se queja sin que le hayas vendido nada, estás ante un dolor genuino."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Prepara una lista de 5 personas del perfil objetivo y agenda llamadas de 15 minutos con el guion de 4 preguntas."
            ]}
            solutionCode={`// Registra en una tabla: Persona | Dolor expresado | Solución actual | Coste actual | Interés en piloto.`}
            language="javascript"
            solutionExplanation="Cinco notas estructuradas valen más que diez hipótesis personales."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-02" accentColor="orange" objective="Distingues elogios amables de demanda real mediante entrevistas de hechos." />

          {/* CAP 3 */}
          <h2 id="mvp-nocode" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 3. MVP mínimo viable sin programar de más: No-Code y páginas de prueba
          </h2>
          <p>
            <strong>Introducción:</strong> Un MVP no es un producto roto; es la ruta más corta para entregar el resultado prometido. Puedes usar formularios, hojas de cálculo conectadas y pasarelas de pago ya existentes antes de escribir infraestructura compleja.
          </p>
          <CodeBlock
            code={`// Comparativa de MVP Conserje / No-Code frente a desarrollo completo:
const mvpLigero = {
  captacion: "Landing estatica (1 pagina + CTA)",
  formularios: "Tally / Typeform",
  pagos: "Stripe Payment Link",
  entregaInicial: "Ejecucion semi-manual en 48h",
  diasParaLanzar: 5
};
console.log(JSON.stringify(mvpLigero, null, 2));`}
            language="javascript"
            title="stack_mvp_ligero.js"
          />
          <CodeBlock
            code={`// Que NO entra en un MVP de las primeras 2 semanas:
// - Login social con 4 proveedores si basta acceso por enlace o reserva
// - Panel de analitica avanzado antes de tener 20 usuarios reales
// - Multi-idioma o app movil nativa desde el dia uno`}
            language="javascript"
            title="regla_alcance_mvp.js"
          />
          <MistakeCard
            title="Construir 15 funcionalidades secundarias para 'sentirse listo' antes de mostrar nada"
            language="javascript"
            wrongCode={`// Mes 4: "Todavia no lo lanzo porque falta el modo oscuro y los reportes en PDF"`}
            errorText="Retrasas el único contacto con la realidad que te diría qué sobra y qué falta."
            fixedCode={`// Dia 7: una sola promesa resuelta de principio a fin con 3 usuarios beta`}
            explanation="El primer usuario perdona falta de adornos si le ahorras un problema real."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Define qué partes de tu MVP puedes simular temporalmente de forma manual ('MVP Mago de Oz') durante los primeros 5 clientes."
            ]}
            solutionCode={`// Ejemplo: recibir petición por formulario -> procesar manualmente en 24h -> entregar por correo mientras mides satisfacción.`}
            language="javascript"
            solutionExplanation="Hacer tareas manuales al inicio te da claridad absoluta para automatizar lo correcto."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-03" accentColor="orange" objective="Diseñas MVPs rápidos centrados en entrega de valor y aprendizaje." />

          {/* CAP 4 */}
          <h2 id="modelos-digitales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 4. Modelos digitales: servicios productizados, micro-SaaS e infoproductos
          </h2>
          <p>
            <strong>Introducción:</strong> No todos los negocios digitales exigen el mismo capital ni tardan lo mismo en dar ingresos. Elegir el modelo adecuado según tu tiempo disponible, audiencia actual y habilidad técnica evita frustraciones innecesarias.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Modelo digital</th>
                  <th className="p-4 font-bold">Tiempo a primer ingreso</th>
                  <th className="p-4 font-bold">Escalabilidad</th>
                  <th className="p-4 font-bold">Riesgo inicial</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Servicio Productizado</td>
                  <td className="p-4 text-slate-700">1–3 semanas</td>
                  <td className="p-4 text-slate-700">Media (requiere horas o equipo)</td>
                  <td className="p-4 text-emerald-700 font-semibold">Muy bajo</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Infoproducto / Plantillas</td>
                  <td className="p-4 text-slate-700">4–12 semanas (si hay audiencia)</td>
                  <td className="p-4 text-slate-700">Alta (margen 90 %+)</td>
                  <td className="p-4 text-amber-700 font-semibold">Bajo–Medio</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Micro-SaaS B2B</td>
                  <td className="p-4 text-slate-700">2–6 meses</td>
                  <td className="p-4 text-slate-700">Muy alta (MRR recurrente)</td>
                  <td className="p-4 text-amber-700 font-semibold">Medio (soporte y producto)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Economía de Creadores / Media</td>
                  <td className="p-4 text-slate-700">3–12 meses</td>
                  <td className="p-4 text-slate-700">Alta (sponsors, afiliados, comunidad)</td>
                  <td className="p-4 text-amber-700 font-semibold">Medio (constancia editorial)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Escalera progresiva recomendada para empezar con poco riesgo:
// Etapa 1: Servicio 1:1 o productizado (aprendes el problema y haces caja rapida)
// Etapa 2: Plantillas / guias operativas basadas en los casos reales resueltos
// Etapa 3: Software / automatizacion recurrente para el cuello de botella repetido`}
            language="javascript"
            title="escalera_modelos.js"
          />
          <MistakeCard
            title="Copiar modelos de audiencia masiva cuando partes con cero seguidores y poco margen de tiempo"
            language="javascript"
            wrongCode={`// Vender un ebook de $12 esperando vivir de ello con 200 visitas al mes`}
            errorText="Para facturar $1,500 al mes con tickets de $12 necesitas 125 ventas mensuales constantes."
            fixedCode={`// Empezar con un servicio o solucion B2B de $300-$500 donde 3-4 clientes validan el mes`}
            explanation="El precio unitario alto reduce drásticamente el volumen de tráfico necesario al principio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Calcula cuántas ventas mensuales necesitarías para alcanzar $1,500 brutos con tres precios distintos: $19, $99 y $450."
            ]}
            solutionCode={`// $1,500 / 19 = 79 ventas | $1,500 / 99 = 16 ventas | $1,500 / 450 = 4 ventas.`}
            language="javascript"
            solutionExplanation="Ver las cantidades frente a frente aclara qué modelo encaja con tu alcance actual."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-04" accentColor="orange" objective="Seleccionas un modelo digital acorde a tu capital, habilidades y tráfico actual." />

          {/* CAP 5 */}
          <h2 id="unit-economics" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 5. Pricing y Unit Economics: margen bruto, CAC, LTV y punto de equilibrio
          </h2>
          <p>
            <strong>Introducción:</strong> Facturar mucho no sirve si cada venta pierde dinero tras comisiones, reembolsos, tiempo de soporte y adquisición. Dominar tres fórmulas básicas te dice de inmediato si tu precio aguanta o te hunde al crecer.
          </p>
          <CodeBlock
            code={`// Evaluador rapido de Unit Economics (SaaS o suscripcion)
function evaluarUnitEconomics({ precioMes, mesesVida, margenBruto, cac }) {
  const ltv = precioMes * mesesVida * margenBruto;
  const ratio = ltv / cac;
  const paybackMeses = cac / (precioMes * margenBruto);
  return { ltv: Number(ltv.toFixed(2)), ratio: Number(ratio.toFixed(2)), paybackMeses: Number(paybackMeses.toFixed(1)) };
}

console.log(evaluarUnitEconomics({ precioMes: 39, mesesVida: 10, margenBruto: 0.85, cac: 95 }));`}
            language="javascript"
            title="unit_economics_saas.js"
            output="{ ltv: 331.5, ratio: 3.49, paybackMeses: 2.9 }"
          />
          <CodeBlock
            code={`// Calculo de Punto de Equilibrio (Break-even) mensual
const costesFijosMes = 420; // Herramientas, dominio, gestoria
const precioUnitario = 120;
const costeVariableUnitario = 24; // Pasarela + horas entrega / API
const margenContribucion = precioUnitario - costeVariableUnitario;
console.log("Ventas minimas al mes:", Math.ceil(costesFijosMes / margenContribucion));`}
            language="javascript"
            title="punto_equilibrio.js"
            output="Ventas minimas al mes: 5"
          />
          <MistakeCard
            title="Fijar precios mirando al competidor más barato y olvidando tu propio coste de adquisición y soporte"
            language="javascript"
            wrongCode={`// "Si el gigante cobra $9/mes, yo pondre $5/mes para competir"`}
            errorText="Un proyecto pequeño no tiene economías de escala; a $5/mes el coste de soporte y adquisición vuelve inviable crecer."
            fixedCode={`// Cobrar por valor y resultado en un nicho específico con margen >= 75 % en digital`}
            explanation="Compite por especialización y cercanía, no destruyendo tus márgenes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Estima tus costes fijos mínimos mensuales y calcula cuántas ventas de tu oferta cubren el punto de equilibrio."
            ]}
            solutionCode={`// Usa: Unidades = CostesFijos / (Precio - CosteVariablePorVenta).`}
            language="javascript"
            solutionExplanation="Conocer tu umbral de equilibrio elimina la incertidumbre financiera diaria."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Validación y Pricing"
            question="¿Qué señal confirma mejor que existe demanda real antes de programar o producir a gran escala?"
            options={[
              "Compromisos concretos: clientes pagando un piloto, preventa o usuarios resolviendo ya el problema con un flujo mínimo",
              "Diez personas conocidas diciendo que el logotipo y la idea parecen innovadores",
              "Tener un plan de negocio de 40 páginas sin haber entrevistado clientes",
              "Bajar el precio al mínimo posible por debajo del coste de adquisición"
            ]}
            correctIndex={0}
            explanation="Correcto: solo el uso real o pago anticipado valida demanda; la economía unitaria sana exige margen suficiente frente al CAC."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-05" accentColor="orange" objective="Calculas LTV, CAC, payback y punto de equilibrio antes de escalar." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Distribución y Finanzas del Proyecto</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: tráfico orgánico, SEO, email marketing, flujo de caja y financiación.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="adquisicion-organica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Globe className="w-8 h-8 text-orange-600 shrink-0" /> 6. Adquisición orgánica y canales de distribución antes de pagar anuncios
          </h2>
          <p>
            <strong>Introducción:</strong> El mejor producto sin canal de distribución pasa desapercibido. Antes de gastar presupuesto en pauta publicitaria, valida un canal repetible combinando prospección directa útil, comunidades donde ya vive tu cliente y contenido demostrable.
          </p>
          <CodeBlock
            code={`// Regla de 1 canal principal + 1 secundario durante 60 dias:
const estrategiaDistribucion = {
  canalPrincipal: "Outreach personalizado con mini-auditoria en video de 2 min",
  metaDiaria: 10, // mensajes con valor concreto, nunca spam generico
  canalSecundario: "Publicar casos practicos semanales en LinkedIn / comunidad nicho"
};
console.log("Contactos en 30 dias habiles:", estrategiaDistribucion.metaDiaria * 22);`}
            language="javascript"
            title="cadencia_distribucion.js"
            output="Contactos en 30 dias habiles: 220"
          />
          <CodeBlock
            code={`// Estructura de primer contacto B2B sin sonar a plantilla robotica:
// 1. Observacion real de su web o flujo ("Vi que en su formulario de reserva...")
// 2. Impacto concreto ("Probablemente pierden citas fuera de horario")
// 3. Prueba pequena sin compromiso ("Grabe un ejemplo de 90s para ustedes; ¿lo envio?")`}
            language="javascript"
            title="outreach_con_valor.js"
          />
          <MistakeCard
            title="Intentar estar activo en seis redes sociales a la vez desde el primer mes"
            language="bash"
            wrongCode={`# Publicar a medias en TikTok, Instagram, X, YouTube, LinkedIn y Blog con una persona sola`}
            errorText="La energía se diluye y ningún canal alcanza masa crítica para generar clientes."
            fixedCode={`# Elegir el único canal donde tu comprador busca soluciones y dominarlo 8 semanas seguidas`}
            explanation="La consistencia concentrada en un canal supera al ruido disperso en cinco."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Elige tu canal principal de los próximos 30 días y fija una meta semanal cuantificable de envíos o publicaciones."
            ]}
            solutionCode={`// Ejemplo: 15 mensajes personalizados B2B/semana + 2 casos documentados públicos/semana.`}
            language="javascript"
            solutionExplanation="Las metas basadas en acciones bajo tu control evitan ansiedad por resultados lentos."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-06" accentColor="orange" objective="Concentras esfuerzo en un canal orgánico repetible antes de invertir en pauta." />

          {/* CAP 7 */}
          <h2 id="seo-practico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 7. SEO práctico y contenido útil que capta demanda real
          </h2>
          <p>
            <strong>Introducción:</strong> A diferencia de un post efímero en redes sociales que desaparece en 24 horas, una guía profunda o una herramienta gratuita bien posicionada en buscadores trae usuarios con intención activa durante años sin pagar por cada clic.
          </p>
          <CodeBlock
            code={`// Matriz de intencion SEO para proyectos digitales:
const paginasClave = [
  { tipo: "Comparativa", ejemplo: "Alternativas a [Herramienta] para [Nicho]", intencion: "Alta (compra)" },
  { tipo: "Herramienta gratuita", ejemplo: "Calculadora de tarifa freelance", intencion: "Media-Alta" },
  { tipo: "Guia paso a paso", ejemplo: "Como hacer [proceso] sin errores", intencion: "Educativa (captura email)" }
];
console.table(paginasClave);`}
            language="javascript"
            title="matriz_intencion_seo.js"
          />
          <CodeBlock
            code={`// Checklist tecnico minimo de cada pagina SEO (HTML limpio):
// - Un solo <h1> claro coincidente con la busqueda principal
// - <title> unico <= 60 caracteres + meta description persuasiva
// - Enlaces internos hacia guias relacionadas y calculadoras propias
// - Velocidad rapida en movil e imagenes con alt descriptivo`}
            language="javascript"
            title="checklist_onpage_seo.js"
          />
          <MistakeCard
            title="Publicar artículos genéricos generados en masa que no resuelven nada mejor que el primer resultado"
            language="bash"
            wrongCode={`# Subir 50 textos superficiales de 400 palabras sin ejemplos, tablas ni herramientas`}
            errorText="Los buscadores los ignoran y el visitante rebota en segundos sin confiar en tu proyecto."
            fixedCode={`# Crear 5 piezas de referencia completas con calculadoras, plantillas o casos reales propios`}
            explanation="Una sola página excelente supera a cincuenta artículos genéricos de relleno."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Lista cinco búsquedas específicas (long-tail) que haría tu cliente justo antes de necesitar tu producto o servicio."
            ]}
            solutionCode={`// Ejemplo: "como calcular precio por hora diseno ux", "plantilla contrato servicio web mexico".`}
            language="javascript"
            solutionExplanation="Atacar búsquedas específicas reduce la competencia frente a portales gigantes."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-07" accentColor="orange" objective="Estructuras activos SEO orientados a intención y utilidad real." />

          {/* CAP 8 */}
          <h2 id="embudos-retencion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 8. Embudos simples, email marketing y retención de primeros clientes
          </h2>
          <p>
            <strong>Introducción:</strong> El 95 % de quienes visitan tu sitio hoy no compran en la primera visita. Capturar un canal propio —como una lista de correo útil— y cuidar la primera experiencia tras el alta (onboarding) multiplica la conversión sin necesitar el doble de tráfico.
          </p>
          <CodeBlock
            code={`// Simulador de impacto de mejorar retencion y conversion:
function proyectarIngresos({ visitasMes, optInRate, convEmailRate, ticket }) {
  const suscriptores = visitasMes * optInRate;
  const clientes = suscriptores * convEmailRate;
  return { suscriptores: Math.round(suscriptores), clientes: Math.round(clientes), ingresos: Math.round(clientes * ticket) };
}
console.log("Base:", proyectarIngresos({ visitasMes: 3000, optInRate: 0.04, convEmailRate: 0.05, ticket: 90 }));`}
            language="javascript"
            title="embudo_simple.js"
            output="Base: { suscriptores: 120, clientes: 6, ingresos: 540 }"
          />
          <CodeBlock
            code={`// Secuencia educativa corta tras suscripcion (3 correos utiles):
// Dia 0: Entrega inmediata del recurso prometido (checklist/calculadora)
// Dia 2: Error tipico que vemos al aplicar el paso 1 y como evitarlo
// Dia 5: Caso practico real + invitacion suave a probar tu oferta o llamada`}
            language="javascript"
            title="secuencia_bienvenida.js"
          />
          <MistakeCard
            title="Depender únicamente de seguidores en redes sociales cuyo algoritmo puede cambiar mañana"
            language="javascript"
            wrongCode={`// "Tengo 20,000 seguidores en Instagram, no necesito newsletter ni web propia"`}
            errorText="Una caída de alcance orgánico o suspensión de cuenta corta tu contacto directo con los compradores."
            fixedCode={`// Convertir audiencia prestada en base propia (email + web + herramientas utiles)`}
            explanation="Tu dominio web y lista de correo con permiso explícito son activos que nadie te quita."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Diseña un recurso descargable o herramienta breve (imán de suscriptores) directamente ligada al paso previo a tu producto."
            ]}
            solutionCode={`// Ejemplo: Calculadora de flujo de caja → servicio de consultoría financiera o plantilla Notion.`}
            language="javascript"
            solutionExplanation="El recurso atrae exactamente a quien ya necesita resolver el siguiente escalón."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-08" accentColor="orange" objective="Construyes un embudo propio de email y onboarding orientado a retención." />

          {/* CAP 9 */}
          <h2 id="finanzas-flujo-caja" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 9. Finanzas del proyecto: separar cuentas, flujo de caja y runway
          </h2>
          <p>
            <strong>Introducción:</strong> Mezclar el dinero de tu negocio con tu cuenta personal oculta si el proyecto gana dinero o vive subsidiado por tu salario. Usar una cuenta bancaria aparte y controlar el flujo de caja neto mensual mantiene la salud financiera desde el primer euro o dólar.
          </p>
          <CodeBlock
            code={`// Distribucion basica de cada cobro del proyecto digital:
const cobroBruto = 1000;
const reservaImpuestos = cobroBruto * 0.25; // Apartado fiscal inmediato
const costesOperativos = 150;               // Software, pasarela, ads
const beneficioDisponible = cobroBruto - reservaImpuestos - costesOperativos;
console.log({ reservaImpuestos, costesOperativos, beneficioDisponible });`}
            language="javascript"
            title="reparto_caja_negocio.js"
            output="{ reservaImpuestos: 250, costesOperativos: 150, beneficioDisponible: 600 }"
          />
          <CodeBlock
            code={`// Calculo de Runway del proyecto:
const cajaProyecto = 4500;
const gastoMensualNeto = 500; // Si ya eres rentable, runway es ilimitado
console.log("Meses de oxigeno:", cajaProyecto / gastoMensualNeto);`}
            language="javascript"
            title="runway_proyecto.js"
            output="Meses de oxigeno: 9"
          />
          <MistakeCard
            title="Gastar todo el ingreso bruto del mes bueno sin apartar reserva para impuestos ni meses flojos"
            language="javascript"
            wrongCode={`// Entra $2,000 en la cuenta -> te gastas $2,000 en gastos personales el mismo mes`}
            errorText="Al llegar el pago trimestral o anual de impuestos te quedas sin liquidez y entras en deuda."
            fixedCode={`// Separar cuenta operativa, subcuenta de impuestos (25 %) y colchón del negocio (2-3 meses de fijos)`}
            explanation="Ver menos dinero disponible en la cuenta operativa protege al negocio de forma automática."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Abre o designa una cuenta separada exclusiva para el proyecto y revisa en qué herramientas mensuales pagas suscripciones innecesarias."
            ]}
            solutionCode={`// Audita cargos SaaS recurrentes: elimina todo software cuyo coste supere el ahorro real que aporta hoy.`}
            language="javascript"
            solutionExplanation="Bajar los costes fijos mensuales alarga tu runway sin necesitar nuevas ventas."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-09" accentColor="orange" objective="Separas finanzas personales del proyecto y controlas flujo de caja e impuestos." />

          {/* CAP 10 */}
          <h2 id="bootstrapping-vs-vc" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-orange-600 shrink-0" /> 10. Bootstrapping frente a capital externo: coste real de cada ruta
          </h2>
          <p>
            <strong>Introducción:</strong> Levantar capital de inversores no es un premio ni un requisito para emprender: es vender parte de tu empresa a cambio de presión de crecimiento acelerado. El 99 % de proyectos digitales rentables y estilos de vida sostenibles funcionan mejor con bootstrapping.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Criterio</th>
                  <th className="p-4 font-bold">Bootstrapping (Autofinanciado)</th>
                  <th className="p-4 font-bold">Capital Riesgo / Inversores (VC)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Objetivo principal</td>
                  <td className="p-4 text-slate-700">Flujo de caja positivo y rentabilidad pronto</td>
                  <td className="p-4 text-slate-700">Crecimiento rápido y cuota de mercado (exit en 7–10 años)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Propiedad y control</td>
                  <td className="p-4 text-slate-700">100 % en manos del equipo fundador</td>
                  <td className="p-4 text-slate-700">Dilución progresiva + junta directiva y preferencias</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Cuándo encaja</td>
                  <td className="p-4 text-slate-700">Servicios, micro-SaaS, contenido, nichos B2B rentables</td>
                  <td className="p-4 text-slate-700">I+D intensiva, hardware, marketplaces con efecto red masivo</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Comparativa de salida neta personal tras 4 años (ejemplo ilustrativo):
const bootstrap = { valorEmpresa: 400000, porcentajeTuyo: 1.0, dividendoAnual: 80000 };
const rondaVC   = { valorEmpresa: 1500000, porcentajeTuyo: 0.25, dividendoAnual: 0 };
console.log("Patrimonio Bootstrap:", bootstrap.valorEmpresa * bootstrap.porcentajeTuyo);
console.log("Patrimonio con 75% dilucion:", rondaVC.valorEmpresa * rondaVC.porcentajeTuyo);`}
            language="javascript"
            title="comparativa_dilucion.js"
            output="Patrimonio Bootstrap: 400000 | Patrimonio con 75% dilucion: 375000"
          />
          <MistakeCard
            title="Buscar inversores antes de tener tracción solo para cubrir falta de ventas"
            language="bash"
            wrongCode={`# Pasar 4 meses preparando un pitch deck bonito con 0 usuarios activos`}
            errorText="Sin métricas ni clientes, pierdes poder de negociación y dejas de validar el producto."
            fixedCode={`# Demostrar ventas con clientes reales primero; el capital es gasolina, no el motor`}
            explanation="Quien ya genera caja negocia siempre desde la calma, sea para seguir solo o buscar socios."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Define qué tipo de negocio deseas construir en 3 años: un activo rentable de caja constante o una startup de alto crecimiento."
            ]}
            solutionCode={`// Escribe tus límites no negociables: horario máximo semanal, margen mínimo, permanencia de control.`}
            language="javascript"
            solutionExplanation="Alinear el vehículo con tu estilo de vida deseado evita construir una jaula dorada."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Distribución y Caja"
            question="¿Por qué es arriesgado depender exclusivamente de un algoritmo de red social sin web ni lista de correo propia?"
            options={[
              "Porque cualquier cambio de algoritmo o bloqueo te deja sin alcance directo hacia tus clientes de un día para otro",
              "Porque las redes sociales prohíben mostrar enlaces a webs",
              "Porque el email marketing cuesta siempre más que la publicidad",
              "Porque el SEO garantiza ventas automáticas en 24 horas"
            ]}
            correctIndex={0}
            explanation="Correcto: combinar canales orgánicos con activos propios (web + lista de correo con permiso) protege tu distribución a largo plazo."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-10" accentColor="orange" objective="Decides modelo de financiación y proteges control y liquidez." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Operación, Métricas y Cumplimiento</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: automatizaciones prácticas, churn/MRR, SOPs y marco legal.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="automatizacion-operativa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 11. Automatización operativa básica para ahorrar horas semanales
          </h2>
          <p>
            <strong>Introducción:</strong> Automatiza únicamente procesos que ya ejecutaste manualmente diez veces y sabes que generan dinero. Conectar pagos, creación de accesos, facturación y avisos internos libera horas cada semana sin contratar plantilla antes de tiempo.
          </p>
          <CodeBlock
            code={`// Flujo tipico de onboarding automatizado mediante webhook:
// 1. Evento: payment.succeeded en Stripe
// 2. Accion A: crear usuario o carpeta compartida de cliente
// 3. Accion B: enviar correo de bienvenida con enlace a formulario inicial
// 4. Accion C: registrar factura en hoja contable y avisar en Slack/Telegram`}
            language="javascript"
            title="flujo_onboarding_webhook.js"
          />
          <CodeBlock
            code={`// Calcular retorno en tiempo antes de construir una automatizacion:
const minutosPorTareaManual = 15;
const vecesAlMes = 20;
const horasAhorradasMes = (minutosPorTareaManual * vecesAlMes) / 60;
console.log("Horas recuperadas/mes:", horasAhorradasMes);`}
            language="javascript"
            title="roi_automatizacion.js"
            output="Horas recuperadas/mes: 5"
          />
          <MistakeCard
            title="Pasar 30 horas automatizando una tarea que haces solo una vez al mes"
            language="javascript"
            wrongCode={`// Montar 6 escenarios complejos en Make/Zapier para 2 leads al mes`}
            errorText="Mantener automatizaciones frágiles sin volumen consume más tiempo que hacerlas a mano."
            fixedCode={`// Regla practica: hazlo manual las primeras 10 veces; automatiza cuando duela por volumen`}
            explanation="Automatizar tras validar te asegura conectar los pasos exactos que realmente perduran."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Registra durante una semana tus tareas administrativas repetitivas y elige la que supere las 2 horas mensuales para automatizar."
            ]}
            solutionCode={`// Ejemplo: cobro -> emisión automática de recibo + envío de enlace de agenda.`}
            language="javascript"
            solutionExplanation="Empezar por cobro y bienvenida elimina retrasos justo cuando el cliente acaba de pagar."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-11" accentColor="orange" objective="Automatizas cuellos de botella probados con retorno real en horas." />

          {/* CAP 12 */}
          <h2 id="metricas-atencion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 12. Atención al cliente y métricas clave: churn, MRR y activación
          </h2>
          <p>
            <strong>Introducción:</strong> Adquirir un cliente nuevo cuesta cinco veces más que retener al actual. Escuchar los tickets de soporte es tu mina de oro para detectar fricciones del producto y reducir el churn mensual.
          </p>
          <CodeBlock
            code={`// Impacto brutal del Churn mensual a 12 meses:
function retencionAnual(churnMensual) {
  return ((1 - churnMensual) ** 12 * 100).toFixed(1) + "%";
}
console.log("Con 2% churn:", retencionAnual(0.02));
console.log("Con 10% churn:", retencionAnual(0.10));`}
            language="javascript"
            title="impacto_churn_12m.js"
            output="Con 2% churn: 78.5% | Con 10% churn: 28.2%"
          />
          <CodeBlock
            code={`// Etiquetado minimo de soporte para mejorar producto cada viernes:
// [BUG] Error tecnico | [UX] No encontro donde hacer clic | [FEATURE] Faltaba funcion | [BILLING] Dudas cobro`}
            language="javascript"
            title="taxonomia_soporte.js"
          />
          <MistakeCard
            title="Centrarse solo en traer visitas nuevas mientras la puerta trasera pierde el 12 % de clientes cada mes"
            language="javascript"
            wrongCode={`// Inyectar trafico a un embudo con retencion rota ("cubo agujereado")`}
            errorText="Trabajas el doble cada trimestre simplemente para mantener el mismo nivel de facturación."
            fixedCode={`// Entrevistar a 5 clientes que cancelaron y corregir la causa principal antes de acelerar adquisicion`}
            explanation="Bajar el churn del 8 % al 3 % duplica el tamaño del negocio sin gastar un dólar más en marketing."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Diseña una pregunta breve de salida ('¿Qué te faltó o qué frenó tu uso?') automática cuando un cliente cancele o no renueve."
            ]}
            solutionCode={`// 4 opciones rápidas + 1 campo opcional libre: precio, falta de tiempo, no vi resultado, cambié a alternativa.`}
            language="javascript"
            solutionExplanation="Los motivos reales de baja guían la hoja de ruta mejor que cualquier suposición interna."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-12" accentColor="orange" objective="Mides activación y churn usando el feedback de soporte como motor de mejora." />

          {/* CAP 13 */}
          <h2 id="delegacion-sops" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 13. Delegación ligera y documentación mediante SOPs claros
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando llegas al límite de tus horas semanales, contratar sin procesos claros solo multiplica el caos. Un SOP (video corto de 5 minutos + checklist por pasos) permite delegar tareas concretas a colaboradores freelance por horas sin atarte a nóminas fijas prematuras.
          </p>
          <CodeBlock
            code={`# Plantilla SOP (Markdown - 1 pagina por proceso)
## Proceso: Publicar articulo semanal en el CMS
- **Responsable:** Editor / Asistente
- **Frecuencia:** Cada martes antes de las 11:00
- **Checklist:**
  1. Revisar titulo H1 y meta description (<= 155 chars)
  2. Comprimir imagenes WebP (< 150 KB)
  3. Verificar enlaces internos a guias y herramientas
  4. Probar vista movil tras publicar`}
            language="bash"
            title="sop_publicacion.md"
          />
          <MistakeCard
            title="Delegar explicando todo de palabra por chat cada vez que se repite la tarea"
            language="bash"
            wrongCode={`# Escribir audios de 4 minutos distintos en WhatsApp para cada encargo`}
            errorText="Generas errores distintos cada semana y acabas diciendo 'mejor lo hago yo'."
            fixedCode={`# Grabar pantalla una vez ejecutando la tarea + checklist de 6 puntos verificables`}
            explanation="Los SOPs vivos convierten conocimiento tácito en sistema independiente de tu memoria."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Elige un proceso operativo de tu proyecto y redacta su SOP en menos de 10 pasos verificables."
            ]}
            solutionCode={`// Incluye: Objetivo, Entradas necesarias, Pasos exactos 1..N, Criterio de calidad ("Definición de Hecho").`}
            language="javascript"
            solutionExplanation="Tener criterio claro de 'Hecho' evita idas y vueltas infinitas con colaboradores."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-13" accentColor="orange" objective="Documentas procesos en SOPs replicables para delegar con control de calidad." />

          {/* CAP 14 */}
          <h2 id="orden-legal-fiscal" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 14. Orden legal, contratos, privacidad y fiscalidad básica digital
          </h2>
          <p>
            <strong>Introducción:</strong> En negocios digitales cobras globalmente, tratas datos de usuarios y trabajas con propiedad intelectual. Un contrato sencillo de alcance para servicios, aviso legal/privacidad transparente y facturación ordenada evitan sanciones y disputas por impagos o malentendidos.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Área de cumplimiento</th>
                  <th className="p-4 font-bold">Documento / Acción mínima</th>
                  <th className="p-4 font-bold">Riesgo que previene</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Servicios B2B</td>
                  <td className="p-4 text-slate-700">Contrato con alcance, plazos de pago (50 % inicio) y revisiones límite</td>
                  <td className="p-4 text-slate-700">Scope creep infinito e impagos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Privacidad web (RGPD / LOPD)</td>
                  <td className="p-4 text-slate-700">Política de privacidad, consentimiento real para newsletter y mínimos datos</td>
                  <td className="p-4 text-slate-700">Sanciones administrativas y baja entregabilidad</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Impuestos e IVA / Renta</td>
                  <td className="p-4 text-slate-700">Registro contable mensual + cuenta bancaria separada + asesoría local</td>
                  <td className="p-4 text-slate-700">Recargos tributarios y mezcla patrimonial</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Clausulas basicas antes de arrancar cualquier servicio o proyecto digital:
// 1. Entregables exactos incluidos y que queda explicitamente fuera
// 2. Calendario de pago (ej. 50% reserva / 50% entrega) y dias maximos de factura
// 3. Cesion de derechos solo tras pago integro liquidado
// 4. Politica clara de cancelacion y reembolso publicada en la web`}
            language="javascript"
            title="checklist_legal_basico.js"
          />
          <MistakeCard
            title="Empezar un proyecto con clientes o socios sin acuerdo escrito porque 'hay confianza'"
            language="bash"
            wrongCode={`# Acordar reparto de porcentajes 50/50 de palabra sin pacto de dedicacion ni salida`}
            errorText="Si un socio abandona el mes 3 con el 50 % intacto, el proyecto queda bloqueado."
            fixedCode={`# Pacto de socios o contrato simple desde el inicio con vesting (consolidacion por tiempo)`}
            explanation="Poner reglas claras al inicio protege precisamente la buena relación cuando surgen desacuerdos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Revisa si tu web o página de cobro muestra claramente términos de servicio, política de privacidad, método de contacto real y condiciones de reembolso."
            ]}
            solutionCode={`// Completa /privacidad, /terms y correo de soporte visible en el pie de página.`}
            language="javascript"
            solutionExplanation="La transparencia legal además eleva la confianza y la tasa de conversión de pago."
          />
          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Operación y Cumplimiento"
            question="¿Por qué conviene documentar tareas repetitivas en SOPs antes de contratar ayuda o automatizar?"
            options={[
              "Porque estandariza el paso a paso probado y define un criterio claro de calidad antes de delegar o conectar webhooks",
              "Porque los SOPs sustituyen todos los contratos legales con clientes",
              "Porque evita la necesidad de medir el churn mensual",
              "Porque impide usar herramientas No-Code"
            ]}
            correctIndex={0}
            explanation="Correcto: un proceso probado y escrito en pasos verificables reduce errores al delegar y evita automatizar flujos equivocados."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-14" accentColor="orange" objective="Proteges acuerdos con clientes, privacidad de datos y orden tributario básico." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Plan de Ejecución 90 Días</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: hoja de ruta ejecutable paso a paso para los próximos 3 meses.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="plan-90-dias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-orange-600 shrink-0" /> 15. Hoja de ruta de 90 días: de hipótesis validada a operación estable
          </h2>
          <p>
            <strong>Introducción:</strong> El conocimiento sin fecha ni entregable se convierte en teoría pasiva. Divide tus próximos noventa días en tres bloques de treinta días centrados sucesivamente en validar demanda, cerrar los primeros cobros y estabilizar distribución y procesos.
          </p>
          <CodeBlock
            code={`// Plan 30-60-90 dias realista (10-15 horas/semana):
const roadmap90 = {
  dias_01_30: "10 entrevistas + landing 1 pagina + oferta piloto manual + buscar primeros 1-3 pagos",
  dias_31_60: "Entregar piloto impecable + recoger 3 testimonios con cifras + 1 canal organico constante",
  dias_61_90: "Documentar SOPs clave + automatizar alta/cobro + revisar unit economics y decidir escalar o pivotar"
};
console.log(roadmap90);`}
            language="javascript"
            title="roadmap_90_dias.js"
          />
          <MistakeCard
            title="Cambiar de nicho o de idea cada dos semanas antes de completar un ciclo de validación"
            language="javascript"
            wrongCode={`// Semana 1: SaaS de fitness | Semana 3: tienda dropshipping | Semana 5: agencia IA`}
            errorText="Acumulas comienzos incompletos sin aprender nunca cómo funciona la distribución y retención real."
            fixedCode={`// Compromiso mínimo de 90 días con métricas semanales antes de evaluar un cambio de rumbo`}
            explanation="Incluso si el primer enfoque no funciona, los datos de 90 días te dicen exactamente por qué."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Bloquea en tu calendario dos bloques semanales fijos (por ejemplo martes y jueves 19:00–21:00 + sábado 09:00–12:00) y define la acción de tu Día 1."
            ]}
            solutionCode={`// Meta Semana 1: escribir propuesta de valor + enviar 15 mensajes para entrevistas de descubrimiento.`}
            language="javascript"
            solutionExplanation="El emprendimiento sostenible avanza por horas constantes en calendario, no por rachas de motivación."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 y 4 — Operación y Escala"
            question="¿Cuándo conviene automatizar o delegar un proceso en un proyecto digital naciente?"
            options={[
              "Después de haberlo ejecutado manualmente varias veces con clientes reales, documentado en un SOP y confirmado su valor",
              "Antes de conseguir el primer cliente para ahorrar esfuerzo futuro",
              "Solo cuando contratas a diez empleados fijos",
              "Nunca, el fundador debe hacer manualmente todo para siempre"
            ]}
            correctIndex={0}
            explanation="Correcto: automatizar o delegar un flujo probado ahorra tiempo sin congelar suposiciones equivocadas."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-15" accentColor="orange" objective="Cuentas con plan realista de 90 días de ejecución sin quemar capital." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 6 Planes y Modelos Aplicados de Emprendimiento Digital
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas prácticas en JavaScript y JSON para modelar precios, flujo de caja, entrevistas y objetivos reales antes de gastar capital.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Matriz de scoring para elegir tu idea inicial</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`const ideas = [
  { nombre: "Auditoria SEO local", dolor: 5, acceso: 5, tiempoMVP: 5 },
  { nombre: "App red social mascotas", dolor: 2, acceso: 2, tiempoMVP: 1 }
];
ideas.forEach((i) => console.log(i.nombre, "→ score:", i.dolor + i.acceso + i.tiempoMVP));`}
              language="javascript"
              title="proyecto_1_scoring_ideas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Simulador de Break-Even y objetivos de venta</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function planVentas(fijos, ticket, variable, metaBeneficio) {
  const margen = ticket - variable;
  return {
    equilibrio: Math.ceil(fijos / margen),
    meta: Math.ceil((fijos + metaBeneficio) / margen)
  };
}
console.log(planVentas(350, 190, 25, 1500));`}
              language="javascript"
              title="proyecto_2_break_even.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Calculadora de LTV/CAC por canal de adquisición</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const canales = [
  { canal: "SEO / Guías", cac: 25, ltv: 320 },
  { canal: "Anuncios frios", cac: 140, ltv: 320 }
];
canales.forEach((c) => console.log(c.canal, "LTV/CAC:", (c.ltv / c.cac).toFixed(1) + "x"));`}
              language="javascript"
              title="proyecto_3_ltv_cac_canal.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Presupuesto mensual operativo y reserva fiscal</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "facturacionMes": 2400,
  "reservaImpuestos25pct": 600,
  "softwareYServidores": 140,
  "colchonEmergenciaNegocio10pct": 240,
  "retiroFundadorDisponible": 1420
}`}
              language="json"
              title="proyecto_4_presupuesto_operativo.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Proyección de MRR compuesto con control de churn</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`let mrr = 600;
const nuevoMrrMes = 250;
const churn = 0.04;
for (let mes = 1; mes <= 6; mes++) {
  mrr = mrr * (1 - churn) + nuevoMrrMes;
}
console.log("MRR al mes 6:", Math.round(mrr));`}
              language="javascript"
              title="proyecto_5_proyeccion_mrr.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Checklist técnico-legal antes de lanzar pasarela de cobro</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`{
  "dominioConHTTPS": true,
  "correoCorporativoSPF_DKIM": true,
  "cuentaBancariaSeparada": true,
  "politicaPrivacidadYTerminos": true,
  "emailConfirmacionYFactura": true,
  "soporteVisibleEnPie": true
}`}
              language="json"
              title="proyecto_6_checklist_lanzamiento.json"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario de Emprendimiento Digital (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-orange-600 shrink-0" /> Preguntas Frecuentes sobre Emprendimiento Digital
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-orange-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://www.ycombinator.com/library" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Y Combinator Startup Library — Validación, métricas y producto <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://stripe.com/atlas/guides" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Stripe Guides — Operaciones, pagos y modelos de negocio <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Google Search Central — Guía oficial de fundamentos SEO <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Herramientas útiles para tus cálculos iniciales:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/herramientas/calculadora-tarifa-freelance" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-orange-600 hover:bg-orange-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Tarifa Freelance
                </Link>
                <Link href="/herramientas/calculadora-50-30-20" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-orange-800 bg-orange-100 hover:bg-orange-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora 50/30/20
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="emprendimiento-digital" />

          <div className="bg-orange-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Protege Tus Finanzas Personales Mientras Construyes
              </h2>
              <p className="text-orange-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Emprender con colchón financiero marca la diferencia entre decidir con calma o aceptar cualquier cliente por urgencia. Refuerza tu base con estas dos guías.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/como-ahorrar-dinero" className="no-underline bg-white text-orange-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 transition-all shadow-lg flex items-center gap-2">
                  Cómo Ahorrar Dinero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/freelancing-profesional" className="no-underline bg-orange-700 text-white border border-orange-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-800 transition-all shadow-lg flex items-center gap-2">
                  Freelancing Profesional <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
