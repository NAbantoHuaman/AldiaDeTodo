import Link from 'next/link';
import Image from 'next/image';
import {
  Rocket, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Calculator, Target, Globe, Briefcase,
  Search, Workflow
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
    a: "Cuando ya convertiste orgánicamente a tus primeros clientes, sabes qué mensaje funciona y confirmaste que tu LTV supera claramente al CAC (idealmente ratio ≥ 3:1). Pagar anuncios antes de validar producto solo acelera la pérdida de caja."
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
    dateModified: '2026-12-07',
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
            <strong>Aviso educativo y financiero (YMYL):</strong> Esta guía ofrece un marco operativo general de producto, validación y finanzas empresariales; no constituye asesoría fiscal, legal ni financiera personalizada y ningún modelo garantiza ingresos rápidos ni resultados asegurados. Verifica siempre las obligaciones fiscales y mercantiles de tu país.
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
            Una idea brillante sin comprador dispuesto a pagar es un pasatiempo caro. Cuando empiezas un proyecto digital desde cero, el mayor riesgo no es la competencia ni la falta de financiación, sino invertir tres o seis meses construyendo una solución impecable para un inconveniente menor que el mercado tolera sin inmutarse. Un negocio digital sano nace al revés: primero observas un dolor frecuente, cuantificable y costoso que afecta a un segmento bien delimitado —por ejemplo, clínicas dentales independientes que pierden citas por no responder mensajes fuera de horario— y solo después diseñas la forma más directa de eliminarlo.
          </p>
          <p>
            Para filtrar oportunidades con rigor antes de gastar dinero en herramientas o diseño, evalúa cada problema con cuatro criterios puntuados del 1 al 5: <strong>urgencia</strong> (cuánto dinero o tiempo se pierde hoy si no se resuelve), <strong>frecuencia</strong> (si ocurre cada día o solo una vez al año), <strong>capacidad de pago</strong> (si el comprador tiene presupuesto real y percibe retorno inmediato) y <strong>acceso directo</strong> (si puedes localizar y escribir a veinte decisores esta misma semana sin intermediarios). Una oportunidad que supera los 15 puntos sobre 20 ofrece mucha mejor base que una ocurrencia masiva dirigida a «todo el mundo».
          </p>
          <p>
            Una vez elegido el dolor concreto, condensa tu hipótesis en una propuesta de valor de una sola frase sin jerga ni adjetivos vacíos. Si necesitas tres párrafos para explicar qué vendes, el cliente potencial cerrará la pestaña en cinco segundos. Acompaña esa frase de un <strong>Lean Canvas de una página</strong> que recoja en papel tus supuestos críticos sobre cliente, canal, estructura de costes y flujo de ingresos; ese documento no es un contrato rígido, sino un mapa vivo que irás tachando y corrigiendo conforme hables con compradores reales.
          </p>

          <EditorialTemplateCard
            title="Lean Canvas rápido y filtro de oportunidad (1 página)"
            category="Estrategia inicial"
            accentColor="orange"
            template={`FILTRO DE OPORTUNIDAD (puntúa 1 a 5; objetivo ≥ 15/20)
• Nicho concreto: [Ej. Clínicas dentales de 2 a 6 gabinetes]
• Urgencia del dolor (1-5): [Ej. 4 — Pierden pacientes al tardar en contestar]
• Frecuencia semanal (1-5): [Ej. 5 — Ocurre a diario]
• Capacidad de pago (1-5): [Ej. 4 — Cada paciente recuperado vale $80–$300]
• Acceso directo al decisor (1-5): [Ej. 4 — Contacto por email, teléfono o visita]
→ Puntuación total: ___ / 20

PROPUESTA DE VALOR EN 1 FRASE
"Ayudamos a [CLIENTE CONCRETO] a resolver [PROBLEMA MEDIBLE] en [PLAZO REALISTA] sin [PRINCIPAL FRICCIÓN ACTUAL]."

LEAN CANVAS DE 5 BLOQUES
1. Problema actual y alternativa que usan hoy (Excel, agencia, manual):
2. Solución mínima (resultado tangible, no lista de funciones):
3. Canal directo para llegar a los primeros 10 clientes:
4. Precio inicial y margen estimado por cliente:
5. Evidencia mínima que validaría la hipótesis en 14 días:`}
            usageTip="Rellena esta ficha en menos de 20 minutos para dos o tres problemas que ya hayas visto de cerca en tu trabajo o sector. Descarta de entrada cualquier opción que puntúe por debajo de 13/20."
          />

          <MythVsEvidenceCard
            title="Empezar por la tecnología y el logotipo frente a empezar por el mercado"
            mythLabel="Error frecuente"
            myth="Dedicar las primeras tres semanas a comprar varios dominios, diseñar un logotipo, registrar marca y montar infraestructura compleja en la nube antes de haber hablado con un solo comprador."
            consequence="Consumes capital, energía y entusiasmo en el envoltorio cuando aún desconoces si el problema duele lo suficiente como para justificar un pago."
            evidenceLabel="Práctica recomendada"
            evidence="Definir un segmento específico, formular un problema medible y mantener al menos diez conversaciones reales con decisores durante la primera semana usando un documento sencillo."
            explanation="El nombre comercial, la identidad visual y la arquitectura técnica se moldean a partir del lenguaje exacto que usan tus clientes al describir su problema, nunca al revés."
            source="Principios de Customer Development (Steve Blank) y Y Combinator Startup Library"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Identifica tres problemas recurrentes que conozcas de primera mano en tu sector laboral o entorno cercano y puntúalos del 1 al 20 con el filtro de cuatro variables.",
              "Redacta una propuesta de valor en una sola frase para la opción mejor puntuada evitando adjetivos genéricos como 'innovador' o 'integral'."
            ]}
            solutionText={`Ejemplo resuelto (17/20):
• Nicho: Estudios contables de 2 a 5 personas.
• Propuesta en 1 frase: "Ayudamos a estudios contables pequeños a recopilar y clasificar las facturas mensuales de sus clientes en 48 horas sin perseguir correos ni archivos perdidos por WhatsApp."`}
            solutionExplanation="Cuanto más acotados sean el comprador, el plazo y la fricción eliminada, mayor será la tasa de respuesta cuando contactes con potenciales clientes."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-01" accentColor="orange" objective="Formulas oportunidades enfocadas en problemas concretos y medibles." />

          {/* CAP 2 */}
          <h2 id="validacion-temprana" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 2. Validación temprana y entrevistas de descubrimiento sin sesgo
          </h2>
          <p>
            El error clásico de validación consiste en presentar tu proyecto a amigos, familiares o conocidos y preguntarles si comprarían algo así. Por pura educación, casi todo el mundo responderá que le parece una idea estupenda y que sin duda la probaría. Esos elogios no predicen ventas; generan una falsa sensación de seguridad que luego se estrella contra el silencio del mercado el día del lanzamiento. La entrevista de descubrimiento bien ejecutada —inspirada en el enfoque conocido como <em>The Mom Test</em>— prohíbe hablar de futuros hipotéticos y se centra exclusivamente en hechos comprobables del pasado reciente.
          </p>
          <p>
            Cuando entrevistas a un posible comprador, dedica al menos el 80 % del tiempo a escuchar cómo afronta hoy el problema. Pregunta cuándo fue la última vez que ocurrió el incidente, qué solución improvisada utilizó (una hoja de cálculo, un empleado, una herramienta cara), cuántas horas perdió y qué presupuesto destinó el último trimestre a mitigarlo. Si alguien afirma que el problema es terrible pero no recuerda haber dedicado ni diez minutos a buscar una alternativa en los últimos seis meses, estás ante una molestia cosmética, no ante una demanda con intención de compra.
          </p>
          <p>
            Tras completar diez entrevistas estructuradas, clasifica tus hallazgos con un semáforo objetivo. Estás en <strong>rojo</strong> si recibes cumplidos genéricos pero nadie recuerda un coste concreto; en <strong>ámbar</strong> si el dolor existe pero los entrevistados se declaran satisfechos con soluciones gratuitas; y en <strong>verde</strong> cuando varios perfiles ya gastan dinero u horas semanales en parches imperfectos y te preguntan espontáneamente cuándo pueden probar tu piloto o cuánto costaría contratarlo.
          </p>

          <EditorialTemplateCard
            title="Guion de entrevista de descubrimiento sin sesgo (15 minutos)"
            category="Validación cualitativa"
            accentColor="orange"
            template={`APERTURA (sin mencionar tu producto)
"Gracias por estos 15 minutos. Estoy investigando cómo gestionan [PROCESO] equipos como el tuyo para entender dónde se pierde más tiempo hoy. No vengo a venderte nada."

4 PREGUNTAS SOBRE HECHOS PASADOS
1. "¿Cuál fue la última vez que tuviste que resolver [PROBLEMA]? ¿Me cuentas paso a paso cómo fue?"
2. "¿Qué herramienta, hoja de cálculo o persona usaste para salir del paso en esa ocasión?"
3. "¿Cuánto tiempo del equipo o cuánto presupuesto aproximado les costó ese intento el mes pasado?"
4. "Si pudieras eliminar mañana una sola parte manual o frustrante de ese flujo, ¿cuál elegirías primero?"

CIERRE PARA DETECTAR COMPROMISO REAL
• "¿Qué otras personas de tu sector conoces que sufran esto mismo y acepten una charla de 15 minutos?"
• Solo si el entrevistado muestra urgencia real: "Estoy preparando una prueba piloto manual para 3 equipos el próximo mes; ¿te interesaría revisarla si te ahorro [X horas]?"

SEMÁFORO DE DECISIÓN TRAS 10 ENTREVISTAS
• ROJO: Elogios amables sin hechos pasados ni coste medible → Descartar o reformular problema.
• ÁMBAR: Dolor reconocido pero conforme con parches gratis → Buscar nicho con mayor urgencia.
• VERDE: Gasto actual demostrado + interés en piloto o reserva → Avanzar al MVP en 14 días.`}
            usageTip="Registra las respuestas literales en una hoja con cinco columnas: Persona, Dolor expresado, Solución actual, Coste estimado y Nivel de compromiso. Copia las frases textuales del cliente; serán el titular de tu futura página de ventas."
          />

          <MythVsEvidenceCard
            title="Vender tu idea desde el minuto uno de la entrevista"
            mythLabel="Error frecuente"
            myth="Abrir la llamada diciendo: 'Hola, estoy creando una plataforma con inteligencia artificial que automatiza todo tu departamento, ¿verdad que la usarías por $49 al mes?'"
            consequence="Activas el sesgo de cortesía del entrevistado, sesgas toda la conversación hacia tu solución y sales con falsos positivos que no se traducen en pagos."
            evidenceLabel="Práctica recomendada"
            evidence="Escuchar durante el 80 % de la conversación sobre su flujo real actual, los gastos que ya realiza y los fallos de sus herramientas presentes antes de revelar que estás construyendo algo."
            explanation="Cuando un profesional se queja de forma espontánea de un cuello de botella y te enseña la hoja de cálculo rota con la que sobrevive, tienes evidencia genuina de demanda."
            source="Rob Fitzpatrick — The Mom Test: cómo hablar con clientes y validar ideas"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Prepara una lista de 10 contactos del perfil objetivo (LinkedIn, comunidades del sector o negocios locales) y agenda 5 llamadas breves de 15 minutos con el guion de hechos pasados.",
              "Al terminar cada entrevista, anota en una tabla si el interlocutor ha gastado dinero o más de 2 horas semanales intentando resolver ese problema en los últimos 30 días."
            ]}
            solutionText={`Estructura mínima de registro:
• Entrevistado | Hecho reciente citado | Parche actual | Coste mensual estimado | Semáforo (Rojo/Ámbar/Verde).
• Criterio de avance: mínimo 3 entrevistas en verde con dolor cuantificado antes de abrir una herramienta de diseño o desarrollo.`}
            solutionExplanation="Cinco notas estructuradas sobre comportamientos pasados valen más que cincuenta páginas de proyecciones teóricas."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-02" accentColor="orange" objective="Distingues elogios amables de demanda real mediante entrevistas de hechos." />

          {/* CAP 3 */}
          <h2 id="mvp-nocode" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 3. MVP mínimo viable sin programar de más: No-Code y páginas de prueba
          </h2>
          <p>
            Un Producto Mínimo Viable (MVP) no es un software defectuoso lleno de errores; es el camino más corto y económico para entregar el resultado prometido y confirmar si el cliente está dispuesto a pagar por él. Durante las primeras dos semanas, la programación a medida suele ser un lastre innecesario. Con una página estática clara, un formulario de captura (Tally o Typeform), un enlace de pago directo (Stripe Payment Link) y una entrega manual o semiautomática detrás del telón —el llamado <strong>MVP Conserje o Mago de Oz</strong>— puedes validar el valor real en cinco a catorce días gastando menos de cincuenta dólares.
          </p>
          <p>
            Lo que dejas fuera de un MVP inicial es tan importante como lo que incluyes. En la fase piloto no necesitas registro con cuatro proveedores sociales, ni paneles de analítica avanzados, ni aplicación móvil nativa, ni soporte en cinco idiomas. Todo lo que no sea estrictamente indispensable para resolver la promesa central retrasa el contacto con el usuario y encarece cada cambio de dirección. Ejecutar manualmente la entrega para los primeros tres o cinco compradores te obliga a ver cada caso borde con tus propios ojos, de modo que cuando llegue el momento de construir software sabrás con exactitud qué merece automatizarse.
          </p>
          <p>
            Comparar ambos enfoques en números despeja cualquier duda: dedicar seis meses a construir en privado consume cientos de horas y miles de euros antes de recibir la primera factura, mientras que un ciclo de validación de catorce días acota la pérdida máxima a dos semanas de trabajo y te devuelve aprendizaje real, objeciones concretas y, cuando la oferta encaja, los primeros cobros que financian la siguiente iteración.
          </p>

          <ProtocolCard
            title="Protocolo de validación de MVP en 14 días"
            subtitle="Secuencia paso a paso para comprobar disposición real de pago antes de desarrollar producto complejo."
            duration="14 días"
            intensity="10–12 h/semana"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Días 1–2: Definir promesa única y alcance cerrado del piloto",
                detail: "Redacta un único entregable medible, plazo de entrega (ej. 48–72 horas) y precio especial para los primeros 3 clientes fundadores.",
                cue: "Elimina toda funcionalidad que no cambie el resultado final."
              },
              {
                label: "Días 3–5: Montar página de prueba y cobro sin código",
                detail: "Publica una landing de una página (problema, solución, proceso en 3 pasos, precio transparente) conectada a un formulario Tally y un enlace de pago de Stripe.",
                cue: "Presupuesto máximo en herramientas: ≤ $30."
              },
              {
                label: "Días 6–9: Presentar el piloto a 20 contactos calificados",
                detail: "Retoma las entrevistas en verde del capítulo 2 y añade nuevos prospectos con el mismo perfil, ofreciendo acceso inmediato a la plaza piloto.",
                cue: "Mide objeciones literales de precio, alcance o confianza."
              },
              {
                label: "Días 10–12: Entregar el resultado de forma manual (MVP Conserje)",
                detail: "Ejecuta el servicio o flujo manualmente para los primeros 1–3 compradores cumpliendo el plazo al milímetro y documentando cada paso repetitivo.",
                cue: "Anota qué partes consumieron más tiempo real."
              },
              {
                label: "Días 13–14: Revisar evidencia y decidir siguiente iteración",
                detail: "Recoge testimonios concretos con métricas, evalúa si repetirían la compra y decide si escalar la oferta, ajustar el precio o pivotar el enfoque.",
                cue: "Sin pagos ni uso repetido, ajusta el ángulo antes de programar."
              }
            ]}
            note="Si consigues al menos 2 o 3 clientes de pago con entrega manual, ya tienes liquidez inicial y especificaciones reales para construir tecnología con certeza."
          />

          <ScenarioCompareCard
            title="Validar en 14 días vs. construir 6 meses a ciegas"
            subtitle="Impacto en tiempo, caja personal y aprendizaje real de un proyecto digital primerizo."
            accentColor="orange"
            scenarios={[
              {
                label: "Construir 6 meses en silencio",
                badge: "Alto riesgo",
                tone: "rose",
                metrics: [
                  { label: "Tiempo hasta primer contacto real", value: "180 días" },
                  { label: "Inversión previa antes de cobrar", value: "$3,000–$12,000" },
                  { label: "Coste emocional de pivotar", value: "Muy alto" },
                  { label: "Evidencia de demanda al día 30", value: "0 ventas" }
                ],
                summary: "Se invierte todo el presupuesto y la motivación en suposiciones técnicas sin comprobar si el comprador valora el resultado."
              },
              {
                label: "MVP Conserje / No-Code en 14 días",
                badge: "Recomendado",
                tone: "emerald",
                metrics: [
                  { label: "Tiempo hasta primer contacto real", value: "7–14 días" },
                  { label: "Inversión previa antes de cobrar", value: "$20–$120" },
                  { label: "Coste emocional de pivotar", value: "Bajo" },
                  { label: "Evidencia de demanda al día 30", value: "Pilotos pagos o datos claros" }
                ],
                summary: "Reduce casi a cero el riesgo patrimonial, valida el mensaje comercial rápido y permite financiar el producto con caja real."
              }
            ]}
            takeaway="La velocidad de aprendizaje por cada euro invertido es la ventaja competitiva más fuerte de un emprendedor independiente frente a empresas lentas."
          />

          <MythVsEvidenceCard
            title="Añadir quince funciones secundarias para 'sentirse listo' antes de lanzar"
            mythLabel="Error frecuente"
            myth="Retrasar el lanzamiento al cuarto mes argumentando que todavía faltan el modo oscuro, los reportes exportables en PDF, un panel de permisos y una aplicación móvil."
            consequence="Postergas el único contacto con el mercado que te revelaría qué sobra, qué falta y cuánto está dispuesto a pagar realmente el cliente."
            evidenceLabel="Práctica recomendada"
            evidence="Publicar en 7–14 días una sola promesa resuelta de principio a fin con tres usuarios beta reales y priorizar mejoras solo a partir de fricciones observadas."
            explanation="El primer comprador con un problema urgente perdona una interfaz austera si le ahorras tiempo o dinero desde el primer día."
            source="Eric Ries — The Lean Startup y casos documentados de validación temprana"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Divide tu solución ideal en dos columnas: lo mínimo necesario para entregar el resultado a tus primeros 3 clientes y todo lo que puede esperar a la versión 2.",
              "Describe qué partes del proceso puedes ejecutar manualmente entre bastidores durante el primer mes sin que empeore la experiencia del cliente."
            ]}
            solutionText={`Ejemplo de MVP Mago de Oz:
• Cara visible: Página de aterrizaje + formulario de solicitud + enlace de pago seguro.
• Entre bastidores (manual los primeros 5 clientes): Recibes los datos, procesas el análisis en tu hoja de cálculo y envías el informe limpio por correo en menos de 24 horas.
• Aplazado a versión 2: Dashboard interactivo con login, alertas automáticas e integraciones API.`}
            solutionExplanation="Hacer el trabajo a mano con los primeros compradores te da claridad quirúrgica para no programar funciones que nadie utilizará."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-03" accentColor="orange" objective="Diseñas MVPs rápidos centrados en entrega de valor y aprendizaje." />

          {/* CAP 4 */}
          <h2 id="modelos-digitales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 4. Modelos digitales: servicios productizados, micro-SaaS e infoproductos
          </h2>
          <p>
            No todos los modelos digitales exigen el mismo capital, ni el mismo tamaño de audiencia, ni tardan los mismos meses en generar el primer ingreso. Elegir un modelo incompatible con tu situación actual —por ejemplo, lanzar un producto de $15 sin tráfico ni comunidad— suele llevar al abandono prematuro no porque el mercado no exista, sino por pura aritmética comercial. Antes de elegir vehículo, analiza tres variables honestas: cuántas horas semanales tienes disponibles, si ya cuentas con audiencia propia y cuánta liquidez necesitas generar en los próximos noventa días.
          </p>
          <p>
            Una secuencia progresiva que reduce drásticamente el riesgo se conoce como la <strong>escalera de modelos digitales</strong>. En la primera etapa ofreces un <strong>servicio productizado</strong> (alcance fijo, precio cerrado y entrega estandarizada, como una auditoría técnica o una implementación específica por $350–$900): genera caja en semanas y te paga mientras aprendes las entrañas del problema. En la segunda etapa empaquetas los procesos repetitivos descubiertos en plantillas, guías operativas o formación práctica de alto margen. En la tercera etapa, si identificas un cuello de botella recurrente y transversal, construyes un <strong>micro-SaaS</strong> con ingresos mensuales recurrentes (MRR) respaldado por clientes que ya confían en tu criterio.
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

          <p>
            Observa la relación entre precio medio y tráfico requerido: facturar $1,500 al mes vendiendo un recurso de $19 exige cerrar 79 ventas cada mes (lo que implica entre 4,000 y 8,000 visitas cualificadas mensuales), mientras que con un servicio productizado B2B de $450 bastan cuatro clientes al mes para superar la misma cifra. Empezar por ticket más alto cuando partes sin audiencia propia acorta el camino hacia la sostenibilidad financiera y te permite financiar el crecimiento de activos más escalables sin endeudarte.
          </p>

          <MythVsEvidenceCard
            title="Copiar modelos de audiencia masiva partiendo con cero seguidores"
            mythLabel="Error frecuente"
            myth="Lanzar un libro electrónico de $12 o una comunidad de $9/mes esperando vivir del proyecto cuando tu sitio recibe apenas 200 visitas mensuales."
            consequence="Alcanzar $1,500 brutos mensuales con un ticket de $12 requiere 125 ventas cada mes de forma constante, una meta inalcanzable sin distribución consolidada."
            evidenceLabel="Práctica recomendada"
            evidence="Arrancar con un servicio productizado o solución B2B de $300–$500 donde 3 o 4 clientes mensuales validan la caja mientras construyes audiencia orgánica y activos escalables."
            explanation="Un ticket medio mayor reduce drásticamente el volumen de tráfico necesario al principio y te ofrece contacto directo con el cliente para perfeccionar tu oferta."
            source="Análisis comparativo de modelos bootstrapped B2B y economía de creadores"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Calcula cuántas ventas mensuales necesitarías para alcanzar $1,500 brutos con tres precios distintos: $19, $99 y $450.",
              "Evalúa cuántos contactos o visitas mensuales requerirías en cada escenario asumiendo una tasa de conversión realista del 2 % en web o del 15 % en llamadas directas."
            ]}
            solutionText={`Comparativa directa para facturar $1,500 brutos al mes:
• Ticket $19 → 79 ventas/mes (al 2 % de conversión web exige ~3,950 visitas cualificadas/mes).
• Ticket $99 → 16 ventas/mes (al 2 % exige ~800 visitas cualificadas/mes).
• Ticket $450 → 4 ventas/mes (al 15 % en llamadas directas exige ~27 conversaciones/mes).`}
            solutionExplanation="Poner las cifras frente a frente aclara de inmediato qué modelo digital encaja con tu alcance y tus horas actuales."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-04" accentColor="orange" objective="Seleccionas un modelo digital acorde a tu capital, habilidades y tráfico actual." />

          {/* CAP 5 */}
          <h2 id="unit-economics" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 5. Pricing y Unit Economics: margen bruto, CAC, LTV y punto de equilibrio
          </h2>
          <p>
            Facturar cifras llamativas no garantiza la supervivencia si cada venta nueva destruye caja al restar pasarela de pago, servidores, horas de soporte y coste de adquisición. La disciplina de <strong>Unit Economics</strong> analiza la salud financiera de una sola unidad económica —un cliente o una transacción— antes de invertir en crecimiento. Si un cliente te deja margen neto negativo o tarda dieciocho meses en devolver lo que costó captarlo, acelerar el marketing solo acelerará el agotamiento de tus ahorros.
          </p>
          <p>
            En productos digitales y suscripciones recurrentes, tres indicadores marcan el pulso del negocio: el <strong>margen bruto</strong> (idealmente ≥ 75–85 % en software e infoproductos y ≥ 55–70 % en servicios productizados), el <strong>Valor de Vida del Cliente o LTV</strong> (cuánto margen neto aporta un comprador durante toda su permanencia) y el <strong>Coste de Adquisición o CAC</strong> (cuánto inviertes en marketing, herramientas y tiempo comercial para cerrar cada alta). Un estándar saludable busca una relación <strong>LTV / CAC ≥ 3:1</strong> y un periodo de recuperación del CAC (<em>payback</em>) inferior a seis meses en proyectos autofinanciados.
          </p>
          <p>
            El complemento imprescindible es conocer tu <strong>punto de equilibrio mensual</strong> y tu tarifa mínima real si entregas servicios. Muchos emprendedores copian el precio del competidor más barato ignorando que las plataformas masivas amortizan costes sobre millones de usuarios, mientras un proyecto independiente necesita margen unitario suficiente para cubrir impuestos, herramientas, horas comerciales no facturables y atención cercana.
          </p>

          <FormulaCard
            title="LTV, CAC y periodo de recuperación (Payback)"
            formula="LTV = Precio mensual × Meses de vida × Margen bruto  |  Ratio = LTV ÷ CAC"
            accentColor="orange"
            variables={[
              { symbol: "LTV", label: "Margen bruto acumulado que genera un cliente promedio antes de darse de baja" },
              { symbol: "CAC", label: "Gasto total en captación (anuncios, herramientas y ventas) dividido por nuevos clientes" },
              { symbol: "Margen bruto", label: "Porcentaje del precio que queda tras costes directos (pasarela, API, hosting)" },
              { symbol: "Payback", label: "Meses necesarios para recuperar el CAC: CAC ÷ (Precio mensual × Margen bruto)" }
            ]}
            example={{
              title: "Micro-SaaS B2B con suscripción mensual",
              inputs: ["Precio: $39/mes", "Vida media: 10 meses", "Margen bruto: 85 %", "CAC: $95"],
              calculation: "LTV = $39 × 10 × 0.85 = $331.50\nRatio LTV/CAC = $331.50 ÷ $95 = 3.49 : 1\nPayback = $95 ÷ ($39 × 0.85) = 2.9 meses",
              result: "LTV $331.50 · Ratio 3.49:1 · Payback 2.9 meses (saludable)"
            }}
            takeaway="Cuando el ratio supera 3:1 y recuperas el CAC en menos de 3 meses, el propio flujo de clientes financia la adquisición de los siguientes."
          />

          <FormulaCard
            title="Punto de Equilibrio mensual (Break-Even)"
            formula="Ventas mínimas al mes = Costes fijos mensuales ÷ (Precio unitario − Coste variable unitario)"
            accentColor="orange"
            variables={[
              { symbol: "Costes fijos", label: "Gastos obligatorios aunque no vendas (herramientas, dominio, gestoría, correo)" },
              { symbol: "Precio unitario", label: "Importe cobrado al cliente por cada venta o paquete" },
              { symbol: "Coste variable", label: "Comisión de pasarela, API, subcontratación o horas directas por entrega" },
              { symbol: "Margen contribución", label: "Diferencia entre precio unitario y coste variable por venta" }
            ]}
            example={{
              title: "Servicio productizado o paquete digital",
              inputs: ["Costes fijos: $420/mes", "Precio: $120", "Coste variable: $24"],
              calculation: "Margen de contribución = $120 − $24 = $96 por venta\nVentas mínimas = $420 ÷ $96 = 4.375 → redondear siempre al alza",
              result: "5 ventas al mes para cubrir el 100 % de los costes operativos"
            }}
            takeaway="Mantener los costes fijos bajos durante el primer año reduce drásticamente el número de ventas necesarias para operar sin pérdidas."
          />

          <FinanceCalculatorCard
            mode="freelanceRate"
            title="Simulador de tarifa mínima sostenible para servicios productizados"
            subtitle="Calcula cuánto debes facturar por hora productiva para cubrir impuestos, gastos fijos y semanas no facturables antes de empaquetar tu precio."
            accentColor="orange"
            defaults={{ targetNetAnnual: 36000, annualExpenses: 4200, taxPct: 26, billableWeeks: 44, billableHoursWeek: 24 }}
          />

          <MythVsEvidenceCard
            title="Fijar precios mirando al competidor más barato"
            mythLabel="Error frecuente"
            myth="Decidir que si un software gigante cobra $9 al mes, tu solución nueva debe cobrarse a $5 al mes para atraer a los primeros usuarios."
            consequence="Sin economías de escala, un precio de $5 impide pagar soporte humano, adquisición y mantenimiento; terminas atrayendo a los clientes más exigentes con el peor margen."
            evidenceLabel="Práctica recomendada"
            evidence="Fijar el precio según el valor económico ahorrado o generado en un nicho específico, apuntando a un margen bruto ≥ 75 % en digital y compitiendo por especialización y soporte cercano."
            explanation="Los compradores profesionales pagan con gusto $39 o $199 si resuelves un problema de $1,000 con menos fricción y mayor precisión que una herramienta genérica."
            source="Patrick Campbell (ProfitWell) — Principios de Value-Based Pricing en SaaS"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Lista todos tus costes fijos mínimos mensuales (dominio, correo, pasarela, gestoría, software esencial) y súmalos.",
              "Aplica la fórmula del punto de equilibrio con tu precio objetivo y determina cuántas ventas mensuales te permiten cubrir gastos y cuántas te dejan un beneficio neto de $1,500."
            ]}
            solutionText={`Fórmula aplicada:
• Equilibrio = Costes fijos ÷ (Precio − Coste variable).
• Meta de beneficio = (Costes fijos + $1,500) ÷ (Precio − Coste variable).
• Ejemplo con fijos de $350, precio $190 y variable $25 (margen $165): equilibrio en 3 ventas/mes; meta de $1,500 netos en 12 ventas/mes.`}
            solutionExplanation="Conocer tu umbral exacto de equilibrio elimina la ansiedad financiera diaria y convierte objetivos difusos en metas semanales concretas."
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
            Un producto sólido sin un canal repetible de distribución permanece invisible. Muchos fundadores técnicos confían en que basta publicar la web para que los clientes lleguen solos, o saltan directamente a comprar publicidad en Meta o Google Ads sin haber validado el mensaje. Pagar anuncios antes de tener conversión orgánica comprobada suele quemar presupuesto porque todavía desconoces qué argumento resuena, qué objeción bloquea la compra y cuál es tu tasa real de cierre.
          </p>
          <p>
            La disciplina más rentable en los primeros sesenta días es la regla de <strong>un canal principal más un canal secundario</strong>. Si vendes a empresas o profesionales (B2B), tu canal principal más rápido suele ser la prospección directa personalizada con valor demostrable: enviar diez mensajes diarios genuinos —unos 220 contactos al mes hábil— acompañados de una mini-observación real sobre la web, proceso o embudo del destinatario, nunca correos masivos robóticos. Como canal secundario, documenta una o dos veces por semana casos prácticos resueltos en la comunidad o red donde ya conversa tu cliente.
          </p>
          <p>
            Medir acciones bajo tu control directo (contactos útiles enviados, demostraciones realizadas, piezas publicadas) evita la parálisis cuando los resultados tardan unas semanas en madurar. Una vez que el canal orgánico convierte de forma predecible y conoces tu LTV real, la publicidad pagada puede actuar como amplificador medido, nunca como parche de una oferta sin tracción.
          </p>

          <EditorialTemplateCard
            title="Mensaje de primer contacto B2B con valor demostrable (sin spam)"
            category="Distribución orgánica"
            accentColor="orange"
            template={`Asunto: Breve observación sobre [PROCESO CONCRETO] en [NOMBRE DE EMPRESA]

Hola [Nombre],

1. OBSERVACIÓN REAL (demuestra que miraste su negocio)
Estuve revisando [su página de reservas / flujo de presupuestos / fichas locales] y noté que [detalle concreto verificable, ej. el formulario móvil tarda más de 6 segundos y no confirma cita inmediata].

2. IMPACTO CONCRETO EN SU NEGOCIO
En equipos similares al suyo esto suele traducirse en [pérdida estimada o fricción medible, ej. entre un 15 % y un 25 % de consultas fuera de horario que no vuelven a escribir].

3. MICRO-PRUEBA SIN COMPROMISO
Grabé un vídeo corto de 90 segundos mostrándote dos ajustes concretos que pueden aplicar esta misma semana con sus herramientas actuales. ¿Te importa si te paso el enlace?

Un saludo,
[Tu nombre] — [Tu especialidad en 1 línea]`}
            usageTip="Envía solo 8 a 10 mensajes verdaderamente personalizados al día y haz un único seguimiento amable a los 4 días hábiles. Nunca adjuntes enlaces pesados ni discursos largos en el primer correo."
          />

          <MythVsEvidenceCard
            title="Abrir perfiles en seis redes sociales a la vez desde el primer mes"
            mythLabel="Error frecuente"
            myth="Intentar publicar a diario en TikTok, Instagram, X, YouTube, LinkedIn y un blog corporativo trabajando solo o en horario parcial."
            consequence="Tu tiempo se fragmenta en formatos incompatibles, la calidad cae en picado y ningún canal alcanza la consistencia mínima necesaria para traer clientes."
            evidenceLabel="Práctica recomendada"
            evidence="Elegir el único canal donde tu comprador ya busca soluciones o toma decisiones y ejecutarlo con disciplina durante ocho semanas consecutivas antes de abrir un segundo frente."
            explanation="La consistencia concentrada en un solo canal construye reconocimiento y datos accionables mucho más rápido que la presencia dispersa en cinco plataformas."
            source="Gabriel Weinberg & Justin Mares — Traction: marco Bullseye de distribución"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Elige un único canal principal de adquisición para los próximos 30 días basado en dónde pasa el tiempo tu comprador.",
              "Fija una cuota semanal cuantificable que dependa exclusivamente de tu ejecución (ej. 15 contactos B2B personalizados + 2 casos prácticos públicos por semana)."
            ]}
            solutionText={`Ejemplo de cadencia semanal viable (8 horas de distribución):
• Lunes a jueves (45 min/día): investigar 4 prospectos y enviar 4 mensajes personalizados con observación real (16/semana).
• Viernes (2 horas): publicar 1 caso práctico detallado con capturas del problema resuelto y revisar respuestas de la semana.`}
            solutionExplanation="Separar horas fijas para distribución impide que el desarrollo del producto absorba el 100 % de tu agenda."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-06" accentColor="orange" objective="Concentras esfuerzo en un canal orgánico repetible antes de invertir en pauta." />

          {/* CAP 7 */}
          <h2 id="seo-practico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-orange-600 shrink-0" /> 7. SEO práctico y contenido útil que capta demanda real
          </h2>
          <p>
            Una publicación en redes sociales tiene una vida útil media de veinticuatro a cuarenta y ocho horas; cuando dejas de publicar, el flujo se detiene. En cambio, una guía técnica bien estructurada, una comparativa honesta o una calculadora gratuita posicionada en buscadores capta usuarios con intención activa durante años sin pagar por cada clic. El posicionamiento orgánico (SEO) es lento al arrancar —suele requerir de tres a seis meses para consolidarse—, pero crea uno de los activos digitales con mejor retorno compuesto para un negocio independiente.
          </p>
          <p>
            El secreto de un SEO rentable con recursos limitados no consiste en perseguir palabras genéricas dominadas por gigantes editoriales, sino en mapear la <strong>intención específica de búsqueda</strong> (<em>long-tail</em>) justo antes de la compra. En lugar de competir por «facturación», construye piezas de referencia para búsquedas concretas como «alternativas a [herramienta] para clínicas pequeñas», «calculadora de tarifa horaria freelance» o «plantilla de contrato de diseño web con límite de revisiones». Cada una de esas consultas revela un problema inmediato y convierte mucho mejor que el tráfico masivo indiferenciado.
          </p>
          <p>
            En el plano técnico, la higiene básica resuelve el 80 % del trabajo: utiliza un único encabezado principal claro que responda directamente a la búsqueda, redacta títulos únicos de ≤ 60 caracteres y descripciones honestas, optimiza imágenes para carga rápida en móvil y construye enlaces internos lógicos entre tus guías, plantillas y calculadoras. Aporta siempre tablas comparativas, ejemplos numéricos propios o herramientas prácticas que ningún texto genérico pueda replicar en segundos.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Tipo de activo SEO</th>
                  <th className="p-4 font-bold">Ejemplo de búsqueda objetivo</th>
                  <th className="p-4 font-bold">Intención del usuario</th>
                  <th className="p-4 font-bold">Conversión natural</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Comparativa honesta</td>
                  <td className="p-4 text-slate-700">Alternativas a [Herramienta] para [Nicho]</td>
                  <td className="p-4 text-emerald-700 font-semibold">Alta (decisión de compra)</td>
                  <td className="p-4 text-slate-700">Prueba piloto o reserva directa</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Calculadora / Utilidad</td>
                  <td className="p-4 text-slate-700">Calculadora de tarifa freelance o margen</td>
                  <td className="p-4 text-amber-700 font-semibold">Media–Alta (uso práctico)</td>
                  <td className="p-4 text-slate-700">Captura de correo o herramienta pro</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Guía paso a paso</td>
                  <td className="p-4 text-slate-700">Cómo resolver [proceso] sin errores</td>
                  <td className="p-4 text-slate-700 font-semibold">Educativa (descubrimiento)</td>
                  <td className="p-4 text-slate-700">Checklist descargable y newsletter</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Publicar decenas de artículos superficiales generados en masa"
            mythLabel="Error frecuente"
            myth="Subir cincuenta textos genéricos de 400 palabras creados automáticamente sin ejemplos reales, tablas útiles ni experiencia directa para 'llenar el blog'."
            consequence="Los buscadores actuales descartan contenido repetitivo sin valor añadido y los pocos visitantes que llegan rebotan en segundos sin confiar en tu marca."
            evidenceLabel="Práctica recomendada"
            evidence="Publicar cinco piezas de referencia profundas —con calculadoras, plantillas copiables y ejemplos numéricos verificables— orientadas a resolver de principio a fin una búsqueda concreta."
            explanation="Una sola página verdaderamente útil atrae enlaces naturales, genera tiempo de lectura real y posiciona mejor que cincuenta artículos de relleno."
            source="Google Search Central — Directrices de contenido útil y fiable"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Lista cinco búsquedas específicas (long-tail) que escribiría tu comprador ideal en Google justo la semana previa a necesitar tu producto o servicio.",
              "Asigna a cada búsqueda el formato más útil: comparativa, calculadora gratuita o guía con plantilla descargable."
            ]}
            solutionText={`Ejemplo para un servicio de diseño o consultoría digital:
1. "plantilla contrato servicio web límite revisiones" → Guía + plantilla copiable.
2. "cómo calcular precio por hora diseño UX" → Calculadora interactiva.
3. "alternativas a [CRM caro] para agencias de 5 personas" → Comparativa con tabla.
4. "checklist velocidad web tienda online" → Protocolo interactivo.
5. "cuánto cuesta migrar tienda a Shopify sin perder SEO" → Guía de costes y riesgos.`}
            solutionExplanation="Atacar consultas concretas reduce la competencia directa y atrae visitantes mucho más cercanos a la decisión de compra."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-07" accentColor="orange" objective="Estructuras activos SEO orientados a intención y utilidad real." />

          {/* CAP 8 */}
          <h2 id="embudos-retencion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 8. Embudos simples, email marketing y retención de primeros clientes
          </h2>
          <p>
            Más del 95 % de las personas que descubren tu sitio web por primera vez no comprarán ese mismo día, aunque el producto les encaje. Si dejas que se marchen sin ofrecerles un siguiente paso de baja fricción, tendrás que pagar o esforzarte de nuevo para volver a encontrarlos. Construir un <strong>embudo sencillo</strong> sobre canales propios —tu dominio web y una lista de correo con consentimiento explícito— transforma visitas puntuales en relaciones duraderas que no dependen del capricho de un algoritmo externo.
          </p>
          <p>
            Un embudo eficaz no necesita automatizaciones laberínticas de veinticinco correos. Basta conectar un recurso práctico directamente ligado al paso previo a tu oferta (por ejemplo, una plantilla de presupuesto o una calculadora gratuita) con una secuencia de bienvenida breve y genuinamente útil. Si cada mes recibes 3,000 visitas cualificadas, un 4 % se suscribe (120 personas) y un 5 % de esa lista contrata una oferta de $90, generas seis clientes y $540 recurrentes o adicionales sin aumentar un solo visitante; duplicar la relevancia del recurso o mejorar el seguimiento duplica ingresos con el mismo tráfico.
          </p>
          <p>
            La otra mitad olvidada del embudo ocurre justo después del pago: el <strong>onboarding</strong>. Los primeros siete días definen si el comprador experimentará una victoria rápida o se arrepentirá de la suscripción. Acompañar el alta con una guía clara de tres minutos, un primer hito alcanzable el primer día y un correo humano preguntando si algo se atascó reduce reembolsos y eleva la retención desde el primer mes.
          </p>

          <ProtocolCard
            title="Secuencia editorial de bienvenida y activación en 7 días"
            subtitle="Embudo minimalista de correo orientado a entregar utilidad inmediata antes de presentar tu oferta."
            duration="7 días"
            intensity="4 correos automatizados"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Día 0 (Inmediato): Entrega limpia del recurso prometido",
                detail: "Envía el enlace directo a la plantilla o calculadora sin rodeos y cierra con una pregunta de una línea: '¿Cuál es el mayor bloqueo que tienes ahora mismo con [tema]?'",
                cue: "Las respuestas a este correo te regalan ideas exactas de producto y copy."
              },
              {
                label: "Día 2: El error más caro al aplicar el paso 1",
                detail: "Comparte un fallo común que cometen quienes intentan resolver el problema por su cuenta y muestra en 3 minutos cómo evitarlo.",
                cue: "Demuestra criterio práctico en lugar de repetir teoría genérica."
              },
              {
                label: "Día 5: Caso práctico verificable + invitación suave",
                detail: "Relata cómo un cliente o proyecto concreto pasó de un problema específico a un resultado medible, e invita a conocer tu servicio o prueba piloto sin presión artificial.",
                cue: "Usa cifras reales y un único botón o enlace claro."
              },
              {
                label: "Día 7 (Post-compra o seguimiento): Activación de primera victoria",
                detail: "Si compró, guíalo a completar su primer resultado útil en menos de 15 minutos; si no compró, pásalo a tu boletín periódico útil y respetuoso.",
                cue: "Incluye siempre enlace visible de baja en un clic para cuidar la entregabilidad."
              }
            ]}
            note="Una lista pequeña de 500 lectores interesados que abren el 45 % de tus correos genera más negocio sostenible que 20,000 seguidores pasivos en una red social."
          />

          <MythVsEvidenceCard
            title="Depender únicamente de seguidores en redes sociales"
            mythLabel="Error frecuente"
            myth="Construir toda la audiencia en Instagram, TikTok o X sin capturar correos ni dirigir visitas a un sitio web bajo tu control porque 'las redes traen más alcance rápido'."
            consequence="Un cambio de algoritmo, una reducción del alcance orgánico o una suspensión errónea de cuenta corta de golpe el contacto con tus compradores."
            evidenceLabel="Práctica recomendada"
            evidence="Tratar las redes sociales como escaparate de descubrimiento y convertir sistemáticamente a los lectores interesados hacia activos propios: dominio web, herramientas útiles y lista de correo con permiso."
            explanation="Tu dominio y tu base de suscriptores exportable en CSV son activos patrimoniales portables que nadie puede confiscarte."
            source="Mejores prácticas de distribución propia y entregabilidad email (SPF/DKIM/DMARC)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Diseña un recurso gratuito específico (checklist, plantilla o miniherramienta) que resuelva el paso inmediatamente anterior a tu oferta de pago.",
              "Redacta el asunto y el primer párrafo del correo de Día 0 incluyendo la pregunta abierta de diagnóstico para tus suscriptores."
            ]}
            solutionText={`Ejemplo coherente de puente recurso → oferta:
• Recurso gratuito: "Plantilla de auditoría de velocidad y conversión para tiendas pequeñas".
• Oferta natural siguiente: "Implementación técnica completa en 7 días por $450".
• Pregunta de Día 0: "¿Qué porcentaje de tus visitas móviles abandona antes de llegar al carrito?"`}
            solutionExplanation="Cuando el recurso gratuito atrae exactamente al perfil que sufre el problema de pago, la transición comercial se siente natural y sin fricción."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-08" accentColor="orange" objective="Construyes un embudo propio de email y onboarding orientado a retención." />

          {/* CAP 9 */}
          <h2 id="finanzas-flujo-caja" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 9. Finanzas del proyecto: separar cuentas, flujo de caja y runway
          </h2>
          <p>
            Muchos proyectos digitales rentables en papel mueren por asfixia de liquidez, mientras otros que pierden dinero cada mes sobreviven meses ocultos porque su fundador paga herramientas desde su tarjeta personal y cobra facturas en la misma cuenta donde paga el supermercado. La primera regla de higiene financiera es tajante: desde el primer cobro, <strong>separa por completo la cuenta bancaria del proyecto de tus finanzas personales</strong>. Solo así sabes con exactitud cuánto entra, cuánto sale y si el negocio se sostiene por sí mismo.
          </p>
          <p>
            Implementa un sistema sencillo de reparto automático por sobres o subcuentas cada vez que recibes un pago. Por ejemplo, de cada $1,000 cobrados brutos, aparta de inmediato un 25 % ($250) a una <strong>subcuenta fiscal intocable</strong> para impuestos e IVA, cubre tus costes operativos recurrentes (pasarela, servidores, software), reserva un 10 % para construir un colchón del propio negocio equivalente a tres meses de gastos fijos, y solo el excedente neto queda disponible para reinversión o retiro del fundador. Ver un saldo menor en la cuenta operativa protege al proyecto contra gastos impulsivos y sobresaltos trimestrales.
          </p>
          <p>
            El segundo indicador vital es el <strong>runway</strong>: cuántos meses de oxígeno tiene tu proyecto al ritmo actual de gasto neto. Si operas en paralelo a tu empleo con costes fijos reducidos de $120 al mes, tu runway es enorme y decides con serenidad; si renuncias demasiado pronto con gastos altos y sin ventas recurrentes, el reloj de caja te empujará a aceptar malos clientes o malvender tu tiempo.
          </p>

          <FormulaCard
            title="Cálculo de Runway (meses de oxígeno financiero)"
            formula="Runway (meses) = Caja disponible exclusiva del proyecto ÷ Déficit mensual neto (Burn Rate)"
            accentColor="orange"
            variables={[
              { symbol: "Caja disponible", label: "Efectivo líquido asignado al negocio (sin tocar tu fondo de emergencia familiar)" },
              { symbol: "Burn Rate neto", label: "Gastos mensuales totales menos ingresos netos recurrentes cobrados ese mes" },
              { symbol: "Punto rentable", label: "Si los ingresos netos ≥ gastos mensuales, el Burn Rate es cero y el runway es ilimitado" }
            ]}
            example={{
              title: "Proyecto en fase de crecimiento inicial",
              inputs: ["Caja dedicada: $4,500", "Gastos mensuales: $900", "Ingresos netos mes: $400"],
              calculation: "Déficit mensual neto (Burn Rate) = $900 − $400 = $500/mes\nRunway = $4,500 ÷ $500 = 9 meses de margen operativo",
              result: "9 meses de oxígeno (o runway infinito al sumar $500 más en ventas netas)"
            }}
            takeaway="Recortar $200 en suscripciones innecesarias produce el mismo alivio en tu runway que conseguir $200 netos adicionales cada mes."
          />

          <FinanceCalculatorCard
            mode="compound"
            title="Simulador de reserva del negocio y reinversión disciplinada"
            subtitle="Observa cómo acumular un porcentaje constante de los beneficios mensuales crea un colchón patrimonial resistente sin depender de deuda."
            accentColor="orange"
            defaults={{ initial: 2000, monthly: 400, years: 5, nominalRate: 5, inflation: 2.5, ter: 0.2 }}
          />

          <MythVsEvidenceCard
            title="Gastar el ingreso bruto de un mes bueno como si fuera sueldo neto"
            mythLabel="Error frecuente"
            myth="Cobrar $2,400 en una buena semana de lanzamientos y gastar el importe completo en gastos personales o equipo caro antes de liquidar impuestos y meses flojos."
            consequence="Cuando llegan las liquidaciones trimestrales de impuestos o dos meses de menor venta, el negocio entra en descubierto o te obliga a endeudarte con tarjetas."
            evidenceLabel="Práctica recomendada"
            evidence="Mantener cuenta operativa separada, apartar automáticamente 20–30 % en subcuenta fiscal el mismo día del cobro y acumular un colchón de 2 a 3 meses de gastos fijos del negocio."
            explanation="Tratar los impuestos como dinero ajeno desde el minuto uno elimina el estrés fiscal y te muestra la rentabilidad real disponible."
            source="Mike Michalowicz — Principios de gestión de caja por cuentas separadas"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Abre o asigna una cuenta bancaria separada exclusivamente para los movimientos de tu proyecto y configura una regla manual o automática para apartar el 25 % de cada cobro.",
              "Audita todos tus cargos SaaS actuales y cancela cualquier suscripción cuyo coste mensual supere el tiempo o ingresos demostrables que genera hoy."
            ]}
            solutionText={`Reparto orientativo por cada $1,000 cobrados:
• $250 (25 %) → Subcuenta fiscal intocable.
• $100 (10 %) → Colchón de liquidez del negocio (hasta cubrir 3 meses de fijos).
• $150 (15 %) → Costes fijos y herramientas imprescindibles.
• $500 (50 %) → Disponible para reinversión controlada o retribución personal.`}
            solutionExplanation="Reducir costes fijos y separar impuestos alarga tu runway y te permite tomar decisiones estratégicas sin urgencia."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-09" accentColor="orange" objective="Separas finanzas personales del proyecto y controlas flujo de caja e impuestos." />

          {/* CAP 10 */}
          <h2 id="bootstrapping-vs-vc" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-orange-600 shrink-0" /> 10. Bootstrapping frente a capital externo: coste real de cada ruta
          </h2>
          <p>
            La cultura mediática de las startups suele celebrar las rondas de inversión como si levantar dinero fuera un logro en sí mismo. En la práctica, aceptar capital riesgo (VC) no es dinero gratis: es vender una parte relevante de tu empresa junto con derechos políticos y económicos preferentes a cambio de un mandato explícito de crecimiento acelerado y una venta futura en siete a diez años. Ese vehículo tiene sentido cuando construyes biotecnología, infraestructura intensiva en I+D o marketplaces que requieren efectos de red masivos desde el inicio, pero encaja mal en la inmensa mayoría de proyectos digitales de nicho.
          </p>
          <p>
            El <strong>bootstrapping</strong> —financiar el crecimiento con ahorros acotados y flujo de caja de tus propios clientes— te obliga a ser disciplinado desde el primer mes, te mantiene enfocado en resolver problemas rentables y conserva el 100 % del control sobre tu agenda, tus precios y tus dividendos. Una empresa autofinanciada que factura $150,000 anuales con un 60 % de margen neto puede aportar mayor calidad de vida y patrimonio personal real a su fundador que una startup valorada en dos millones tras sucesivas rondas de dilución sin reparto de beneficios.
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

          <ScenarioCompareCard
            title="Patrimonio personal a 4 años: Bootstrapping vs. Ronda VC"
            subtitle="Ejemplo ilustrativo comparando propiedad, flujo de caja anual y valor neto del fundador tras dilución."
            accentColor="orange"
            scenarios={[
              {
                label: "Negocio Bootstrapped (100 % propio)",
                badge: "Control total",
                tone: "emerald",
                metrics: [
                  { label: "Valoración estimada del activo", value: "$400,000" },
                  { label: "Participación del fundador", value: "100 %" },
                  { label: "Dividendos / beneficio anual", value: "$80,000/año" },
                  { label: "Patrimonio en la empresa", value: "$400,000" }
                ],
                summary: "Conservas control completo, recibes liquidez anual recurrente y decides libremente si vender o mantener el activo."
              },
              {
                label: "Startup financiada (75 % dilución)",
                badge: "Alta presión",
                tone: "amber",
                metrics: [
                  { label: "Valoración estimada del activo", value: "$1,500,000" },
                  { label: "Participación del fundador", value: "25 %" },
                  { label: "Dividendos anuales", value: "$0 (todo se reinvierte)" },
                  { label: "Patrimonio ilíquido en papel", value: "$375,000" }
                ],
                summary: "Incluso valiendo casi cuatro veces más, la dilución y las cláusulas de preferencia pueden dejar al fundador con menos patrimonio líquido."
              }
            ]}
            takeaway="Antes de ceder capital, comprueba si el problema real es falta de dinero o falta de validación comercial: el capital externo es gasolina, nunca el motor."
          />

          <MythVsEvidenceCard
            title="Buscar inversores antes de tener tracción para compensar la falta de ventas"
            mythLabel="Error frecuente"
            myth="Pasar cuatro meses perfeccionando una presentación de diapositivas y acudiendo a eventos de inversión con cero clientes de pago."
            consequence="Sin ingresos ni retención verificable, pierdes meses valiosos, negocias desde la debilidad y dejas abandonado el producto."
            evidenceLabel="Práctica recomendada"
            evidence="Demostrar primero tracción real con clientes que pagan usando bootstrapping ligero; si más adelante decides captar capital, negociarás desde la solvencia y con métricas reales."
            explanation="Los mejores socios financieros buscan modelos que ya funcionan solos y necesitan escala, no ideas sin contrastar."
            source="Basecamp (Jason Fried & DHH) y guías de financiación de Stripe Atlas"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Define por escrito qué tipo de negocio deseas operar dentro de 3 años: un activo rentable de caja predecible o una startup orientada a crecimiento acelerado y venta.",
              "Establece tus tres límites no negociables (horas máximas por semana, margen mínimo objetivo y grado de control que deseas conservar)."
            ]}
            solutionText={`Ejemplo de criterios personales escritos:
• Objetivo a 3 años: micro-SaaS + consultoría acotada con $6,000/mes de beneficio neto.
• Límites no negociables: ≤ 40 horas/semana, 100 % propiedad, cero deuda bancaria personal y margen neto ≥ 50 %.`}
            solutionExplanation="Alinear el modelo de financiación con el estilo de vida que persigues evita construir un negocio exitoso en cifras pero insostenible para ti."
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
            <Workflow className="w-8 h-8 text-orange-600 shrink-0" /> 11. Automatización operativa básica para ahorrar horas semanales
          </h2>
          <p>
            Automatizar sin criterio es una forma sofisticada de procrastinar. Conectar herramientas visuales como Make, Zapier o n8n aporta un apalancamiento extraordinario únicamente cuando ya ejecutaste el proceso manualmente al menos diez veces, conoces sus excepciones y sabes que genera dinero de forma repetida. Si automatizas una tarea inmadura, solo consigues ejecutar errores a mayor velocidad y dedicar tardes enteras a depurar integraciones frágiles.
          </p>
          <p>
            El primer punto con retorno inmediato en casi cualquier negocio digital es el <strong>flujo de alta tras el pago</strong>. Cuando un cliente completa su compra, la automatización puede disparar en segundos cuatro tareas rutinarias: crear su espacio o carpeta de trabajo, enviar el correo de bienvenida con el formulario de inicio, emitir el recibo o asiento contable y notificarte internamente. Si cada alta manual consumía quince minutos y cierras veinte clientes o pedidos al mes, recuperas cinco horas mensuales de trabajo administrativo justo en el momento donde la rapidez causa la mejor impresión.
          </p>
          <p>
            Antes de construir cualquier automatización adicional, calcula su retorno real en tiempo: multiplica los minutos ahorrados por la frecuencia mensual y compáralo con las horas de configuración y mantenimiento anual. Prioriza siempre tareas frecuentes, repetitivas y propensas al olvido humano —facturación, recordatorios de citas, copias de seguridad y etiquetado de solicitudes— y deja el criterio estratégico o la conversación comercial en manos humanas.
          </p>

          <ProtocolCard
            title="Flujo de onboarding automatizado tras el primer cobro"
            subtitle="Los 4 eslabones de mayor impacto para eliminar retrasos administrativos sin contratar personal."
            duration="2 h de montaje"
            intensity="Ahorro ≥ 4 h/mes"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Disparador: Confirmación de pago verificado",
                detail: "Usa el evento de pago completado de tu pasarela (Stripe, Lemon Squeezy o Paddle) como única fuente de verdad para iniciar el alta.",
                cue: "Evita disparar accesos con simples envíos de formulario sin cobro confirmado."
              },
              {
                label: "Acción 1: Crear espacio de trabajo o activar acceso",
                detail: "Genera automáticamente la carpeta compartida del proyecto, el registro en tu CRM o la licencia del producto digital.",
                cue: "Utiliza una convención de nombres uniforme: AAAA-MM_NombreCliente."
              },
              {
                label: "Acción 2: Enviar correo de bienvenida con primer paso claro",
                detail: "Entrega la factura o recibo, un enlace a tu formulario inicial y la opción de agendar la sesión de arranque si es un servicio.",
                cue: "El cliente recibe respuesta profesional en menos de 60 segundos."
              },
              {
                label: "Acción 3: Registrar asiento contable y alerta interna",
                detail: "Añade automáticamente fecha, cliente, importe bruto, comisión e impuesto estimado en tu hoja financiera y envía un aviso a tu canal privado.",
                cue: "Incluye un paso de aviso de error para enterarte si alguna conexión falla."
              }
            ]}
            note="Prueba siempre el circuito completo con un cupón del 100 % o modo de prueba antes de activarlo para clientes reales."
          />

          <MythVsEvidenceCard
            title="Pasar treinta horas automatizando una tarea que haces una vez al mes"
            mythLabel="Error frecuente"
            myth="Montar seis escenarios complejos encadenados con webhooks y filtros avanzados cuando apenas gestionas dos clientes nuevos al mes."
            consequence="El mantenimiento de las integraciones rotas consume más horas que realizar la tarea manualmente en diez minutos."
            evidenceLabel="Práctica recomendada"
            evidence="Aplicar la regla de las diez repeticiones: ejecuta el proceso a mano las primeras diez veces y automatiza únicamente cuando el volumen supere dos horas mensuales repetitivas."
            explanation="Hacerlo manual primero revela las excepciones reales y garantiza que solo automatizas los pasos que perduran."
            source="Principios de operaciones Lean aplicadas a negocios digitales"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Anota durante cinco días laborables todas las tareas administrativas repetitivas que realizas y cuánto tiempo consume cada una.",
              "Elige la única tarea que supere las 2 horas al mes y dibuja en papel sus 3 pasos: disparador, acción principal y comprobación final."
            ]}
            solutionText={`Ejemplo de cálculo de ROI de automatización:
• Tarea: Emitir factura + enviar bienvenida + crear carpeta (15 min por alta × 16 altas/mes = 4 horas/mes → 48 horas/año).
• Tiempo de montaje: 2 horas una sola vez. Retorno recuperado en los primeros 15 días.`}
            solutionExplanation="Automatizar por orden de horas recuperadas garantiza impacto directo sobre tu capacidad productiva."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-11" accentColor="orange" objective="Automatizas cuellos de botella probados con retorno real en horas." />

          {/* CAP 12 */}
          <h2 id="metricas-atencion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 12. Atención al cliente y métricas clave: churn, MRR y activación
          </h2>
          <p>
            Captar un cliente nuevo cuesta entre cuatro y seis veces más en tiempo y presupuesto que conservar a un cliente satisfecho. Por eso, en modelos de suscripción, membresía o igualas de servicio, la retención manda sobre la adquisición. Un proyecto con un <strong>churn mensual</strong> del 10 % pierde casi tres cuartas partes de su base de clientes a lo largo de un año; cada trimestre tienes que remar el doble simplemente para no retroceder. Reducir ese churn al 2 % o 3 % transforma por completo la trayectoria de tu <strong>MRR</strong> (Ingreso Mensual Recurrente) sin gastar un euro adicional en captación.
          </p>
          <p>
            Tu bandeja de soporte al cliente no es una molestia administrativa que convenga esconder detrás de un formulario inaccesible: es el radar más fiable para detectar fugas de retención. Clasifica cada consulta que llegue cada semana con cuatro etiquetas sencillas: <strong>Fallo técnico</strong> (algo no funciona), <strong>Fricción de uso</strong> (el usuario no encontró cómo hacerlo), <strong>Petición de mejora</strong> (necesita una capacidad adicional) y <strong>Facturación</strong> (dudas sobre cobros o facturas). Cuando una misma fricción aparece cuatro veces en un mes, arreglarla en el producto o en la documentación elimina docenas de cancelaciones silenciosas futuras.
          </p>
          <p>
            Vigila además la <strong>tasa de activación</strong>: el porcentaje de nuevos clientes que logran su primer resultado valioso en los primeros siete días. Casi todas las cancelaciones del mes dos o tres se gestan en realidad en la primera semana, cuando el comprador paga con ilusión pero nunca llega a integrar tu producto o servicio en su rutina real.
          </p>

          <FormulaCard
            title="Impacto acumulado del Churn mensual a 12 meses"
            formula="Retención anual (%) = (1 − Churn mensual)^12 × 100"
            accentColor="orange"
            variables={[
              { symbol: "Churn mensual", label: "Porcentaje de clientes o ingresos recurrentes que cancelan cada mes (en decimal)" },
              { symbol: "Retención anual", label: "Porcentaje de la cohorte inicial que sigue activa tras 12 meses" },
              { symbol: "Vida media", label: "Estimación rápida de duración media del cliente: 1 ÷ Churn mensual" }
            ]}
            example={{
              title: "Comparativa entre 2 % y 10 % de cancelación mensual",
              inputs: ["Escenario A: 2 % churn mensual", "Escenario B: 10 % churn mensual"],
              calculation: "Escenario A: (1 − 0.02)^12 = 0.7847 → 78.5 % retenidos al año (vida media 50 meses)\nEscenario B: (1 − 0.10)^12 = 0.2824 → 28.2 % retenidos al año (vida media 10 meses)",
              result: "Bajar el churn del 10 % al 2 % casi triplica la retención anual y multiplica por 5 el LTV"
            }}
            takeaway="Antes de duplicar tu inversión en tráfico, repara los agujeros del cubo: mejorar la retención multiplica cada cliente futuro que adquieras."
          />

          <MythVsEvidenceCard
            title="Obsesionarse con traer visitas nuevas con un 'cubo agujereado'"
            mythLabel="Error frecuente"
            myth="Inyectar cada vez más esfuerzo comercial y publicidad mientras el 12 % de los clientes cancelan cada mes porque no entienden cómo sacar partido al servicio."
            consequence="El crecimiento toca techo rápidamente (techo de churn) y trabajas el doble cada trimestre solo para reponer las bajas."
            evidenceLabel="Práctica recomendada"
            evidence="Entrevistar a cinco clientes que cancelaron recientemente, corregir la principal fricción de activación y etiquetar semanalmente el soporte antes de acelerar la captación."
            explanation="Cada punto porcentual que recortas en churn se compone mes tras mes sobre toda tu base de clientes actuales y futuros."
            source="David Skok (For Entrepreneurs) — Dinámica matemática de SaaS y retención"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Crea una encuesta de salida de una sola pregunta que aparezca automáticamente cuando un cliente cancele o no renueve.",
              "Define qué evento concreto marca que un cliente nuevo está 'activado' en tu proyecto (ej. completó su primer informe, publicó su primera página o aprobó la primera entrega)."
            ]}
            solutionText={`Encuesta de cancelación en 10 segundos:
"Sentimos verte marchar. Para mejorar, ¿cuál fue el motivo principal?"
1. No tuve tiempo para implementarlo.
2. No logré el resultado que esperaba.
3. El precio supera el valor que percibí.
4. Cambié a otra alternativa o dejé de necesitarlo.
+ Campo opcional breve: "¿Qué habría evitado tu baja?"`}
            solutionExplanation="Recoger el motivo real en el momento de la baja sustituye las conjeturas internas por prioridades claras de mejora."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-12" accentColor="orange" objective="Mides activación y churn usando el feedback de soporte como motor de mejora." />

          {/* CAP 13 */}
          <h2 id="delegacion-sops" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 13. Delegación ligera y documentación mediante SOPs claros
          </h2>
          <p>
            Llega un punto en todo proyecto digital saludable donde tu agenda alcanza el techo: si dedicas treinta horas semanales a producir y atender entregas, no te queda margen para mejorar producto ni para vender. Sin embargo, contratar personal en nómina fija demasiado pronto multiplica tus costes fijos y reduce tu margen de maniobra. El paso intermedio inteligente es la <strong>delegación ligera por proyecto o bolsa de horas</strong> con especialistas independientes, apoyada en documentación clara.
          </p>
          <p>
            El instrumento que hace viable delegar sin perder calidad ni repetir explicaciones cada lunes es el <strong>SOP (Procedimiento Operativo Estándar)</strong>. Un buen SOP no es un manual corporativo de cuarenta páginas que nadie lee; es una hoja breve de una página acompañada de una grabación de pantalla de cinco minutos donde ejecutas la tarea real paso a paso. Al incluir explícitamente los insumos necesarios, el orden de ejecución y una <strong>Definición de Hecho</strong> verificable, cualquier colaborador competente puede replicar tu estándar desde la segunda entrega.
          </p>
          <p>
            Documenta tus SOPs sobre la marcha mientras realizas tus tareas habituales: basta activar la grabadora de pantalla una vez y convertir el vídeo en una lista numerada de seis a diez pasos comprobables. Cada procedimiento documentado reduce tu dependencia operativa diaria y convierte tu conocimiento personal en un activo transferible que eleva incluso el valor de venta futuro de tu negocio.
          </p>

          <EditorialTemplateCard
            title="Plantilla de SOP operativo en 1 página (estándar replicable)"
            category="Operaciones y delegación"
            accentColor="orange"
            template={`SOP: [Nombre exacto del proceso, ej. Publicación semanal de artículo / Entrega de auditoría]
• Responsable: [Rol o colaborador]
• Frecuencia y plazo: [Ej. Todos los martes antes de las 11:00]
• Enlace al vídeo de referencia (≤ 5 min): [URL grabación de pantalla]
• Insumos necesarios antes de empezar: [Documento borrador, accesos, carpeta de imágenes]

PASOS DE EJECUCIÓN
1. [Paso concreto y verificable, ej. Revisar título principal y meta descripción ≤ 155 caracteres]
2. [Paso concreto, ej. Comprimir imágenes en formato WebP por debajo de 150 KB y añadir texto alt]
3. [Paso concreto, ej. Insertar enlaces internos hacia 2 guías o herramientas relacionadas]
4. [Paso concreto, ej. Comprobar visualización en móvil y enlaces activos en entorno previo]
5. [Paso concreto, ej. Publicar y registrar URL y fecha en la hoja de control]

DEFINICIÓN DE HECHO (Criterio de calidad)
✓ Sin enlaces rotos ni errores ortográficos.
✓ Comprobado en pantalla móvil y escritorio.
✓ Aviso enviado en el canal del proyecto con el enlace final.`}
            usageTip="Pide al colaborador que actualice el propio documento si detecta un paso desactualizado o una mejora más rápida: así los SOPs permanecen vivos sin depender solo de ti."
          />

          <MythVsEvidenceCard
            title="Delegar mediante audios improvisados por chat cada semana"
            mythLabel="Error frecuente"
            myth="Explicar cada encargo enviando cuatro notas de voz distintas por WhatsApp o mensajes sueltos en el chat mientras el colaborador intenta adivinar qué esperas exactamente."
            consequence="Cada entrega sale con criterios diferentes, pierdes horas corrigiendo detalles obvios y terminas frustrado pensando que 'es más rápido hacerlo yo mismo'."
            evidenceLabel="Práctica recomendada"
            evidence="Grabar la pantalla una sola vez ejecutando la tarea al nivel deseado y entregar un checklist de seis a ocho puntos con criterio explícito de 'Hecho'."
            explanation="Cuando el criterio de calidad está escrito y visible para ambos, la revisión pasa de ser subjetiva a ser una comprobación objetiva de dos minutos."
            source="Sistemas operativos de pequeñas empresas digitales y gestión de procesos"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Elige un proceso que repitas cada semana en tu proyecto (publicación, reporte de métricas, preparación de entrega o respuesta de presupuestos).",
              "Redacta su SOP en menos de 10 pasos verificables e incluye al final 3 criterios objetivos que definan cuándo la tarea está terminada correctamente."
            ]}
            solutionText={`Estructura mínima verificable:
• Objetivo en 1 frase → Herramientas/accesos → Pasos numerados 1 a 7 → Definición de Hecho (3 verificaciones sí/no).
• Prueba de fuego: entrégaselo a otra persona y observa en qué paso hace una pregunta; ahí es donde faltaba claridad.`}
            solutionExplanation="Un proceso que cualquiera puede ejecutar siguiendo tus pasos te devuelve horas cada semana sin sacrificar reputación."
          />
          <ChapterCompleteButton guideSlug="emprendimiento-digital" chapterId="emp-13" accentColor="orange" objective="Documentas procesos en SOPs replicables para delegar con control de calidad." />

          {/* CAP 14 */}
          <h2 id="orden-legal-fiscal" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 14. Orden legal, contratos, privacidad y fiscalidad básica digital
          </h2>
          <p>
            Aunque un negocio digital pueda arrancarse desde un portátil en casa, opera en el mundo real con obligaciones mercantiles, fiscales y de protección de datos. Ignorar el orden básico al principio suele pasar factura justo cuando el proyecto empieza a ir bien: un cliente que exige cambios infinitos porque no había contrato de alcance, una disputa con un cofundador que abandonó al tercer mes sin pacto de socios, o una sanción por enviar correos sin consentimiento demostrable ni política de privacidad visible.
          </p>
          <p>
            En servicios digitales B2B, un contrato claro de dos páginas protege a ambas partes: especifica exactamente qué entregables están incluidos y qué queda fuera de presupuesto, fija un calendario de cobro escalonado (por ejemplo, 50 % para reservar agenda y 50 % a la entrega), limita las rondas de revisión incluidas y establece que la cesión de derechos de propiedad intelectual se perfecciona únicamente tras el pago íntegro. En productos digitales y SaaS, publica de forma transparente tus términos de servicio, política de privacidad conforme a la normativa aplicable (como RGPD/LOPD en Europa), política de reembolsos y un correo real de soporte en el pie de página.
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

          <p>
            Respecto a la fiscalidad, no te fíes de consejos genéricos de redes sociales pensados para otro país: consulta desde el inicio con un asesor fiscal de tu jurisdicción cuándo corresponde darte de alta como autónomo o constituir sociedad, cómo gestionar el IVA o impuestos indirectos en ventas internacionales y qué gastos operativos resultan deducibles con factura válida. Si trabajas con socios, firma un pacto sencillo con consolidación progresiva de participaciones (<em>vesting</em>) para que el capital responda al compromiso real a lo largo del tiempo.
          </p>

          <MythVsEvidenceCard
            title="Trabajar con clientes o socios sin acuerdo escrito porque 'hay confianza'"
            mythLabel="Error frecuente"
            myth="Acordar de palabra un reparto de participaciones 50/50 entre dos amigos o arrancar un encargo de $2,000 por chat sin fijar entregables, fechas ni condiciones de salida."
            consequence="Si un socio abandona al tercer mes conservando el 50 % intacto, el proyecto queda paralizado; si un cliente cambia de idea a mitad de obra, surgen impagos y conflictos."
            evidenceLabel="Práctica recomendada"
            evidence="Firmar acuerdos breves y legibles desde el día uno: contrato de alcance con pago por hitos para clientes y pacto de socios con calendario de vesting para cofundadores."
            explanation="Dejar las reglas escritas cuando todo va bien protege precisamente la relación personal cuando aparecen discrepancias o cambios de planes."
            source="Guías legales básicas de Stripe Atlas y práctica mercantil en empresas tecnológicas"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Revisa tu web actual o boceto de página de cobro y verifica si muestra claramente términos de servicio, política de privacidad, condiciones de reembolso y correo visible de soporte.",
              "Anota tres consultas concretas para tu primera cita con un gestor contable local (umbral de alta, facturación a clientes extranjeros y calendario de declaraciones)."
            ]}
            solutionText={`Verificación rápida en pie de página:
• Enlaces activos a /privacidad, /terminos y política de reembolso clara antes del botón de pago.
• Datos identificativos del titular/empresa y correo de soporte atendido.
• En ventas B2B: modelo de propuesta con cláusula de alcance cerrado, 2 rondas de revisión incluidas y pago 50/50.`}
            solutionExplanation="La transparencia legal no solo evita problemas administrativos; también aumenta la confianza del comprador y mejora la tasa de conversión en el checkout."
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
            Leer guías de negocio sin fijar fechas, bloques horarios ni métricas de avance genera una ilusión de progreso sin resultados tangibles. El emprendimiento sostenible rara vez nace de jornadas maratonianas esporádicas impulsadas por motivación pasajera; se construye protegiendo de diez a quince horas semanales innegociables en tu calendario durante un ciclo completo de noventa días.
          </p>
          <p>
            Dividir ese trimestre en tres bloques de treinta días elimina la dispersión. En los <strong>días 1 al 30</strong> el único objetivo es validar evidencia real: completar entrevistas sin sesgo, publicar una oferta mínima clara y cerrar entre uno y tres clientes piloto de pago. En los <strong>días 31 al 60</strong> concentras toda tu energía en entregar resultados sobresalientes, recoger testimonios con cifras verificables y consolidar un canal principal de adquisición orgánica. En los <strong>días 61 al 90</strong> conviertes lo aprendido en sistema: redactas tus SOPs esenciales, automatizas el cobro y la bienvenida, separas tus cuentas financieras y revisas tus unit economics para decidir con datos si escalar, ajustar precios o pivotar.
          </p>
          <p>
            Cumplir un ciclo completo de noventa días con costes mínimos ofrece una asimetría excelente: si la oferta despega, dispones ya de caja real, clientes satisfechos y procesos ordenados; si descubres que el nicho no responde al nivel esperado, habrás ganado criterio real de entrevistas, redacción comercial, métricas y ejecución sin haber puesto en riesgo tu estabilidad financiera personal.
          </p>

          <ProtocolCard
            title="Hoja de ruta operativa 30–60–90 días"
            subtitle="Plan ejecutable en horario paralelo (10–15 h/semana) sin comprometer ahorros personales."
            duration="90 días"
            intensity="10–15 h/semana"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Días 1–15: Selección de problema y 10 entrevistas sin sesgo",
                detail: "Aplica el filtro de 4 variables, agenda 10 conversaciones breves sobre hechos pasados y confirma semáforo verde antes de diseñar nada.",
                cue: "Meta: 10 notas estructuradas y frase exacta de propuesta de valor."
              },
              {
                label: "Días 16–30: Lanzamiento de MVP ligero y primeros 1–3 pagos",
                detail: "Publica página de prueba, formulario y enlace de cobro; presenta el piloto a los contactos más urgentes y cierra las primeras ventas.",
                cue: "Meta: validar disposición real de pago con costes fijos ≤ $120."
              },
              {
                label: "Días 31–45: Entrega impecable y recolección de casos con cifras",
                detail: "Ejecuta el servicio o producto con cercanía extrema, mide el ahorro o mejora conseguida y solicita 3 testimonios concretos.",
                cue: "Documenta cada paso repetitivo mientras lo haces a mano."
              },
              {
                label: "Días 46–60: Ritmo constante en 1 canal principal + lista propia",
                detail: "Sostén tu cuota semanal de distribución orgánica, publica 2 activos SEO de alta intención y activa tu secuencia de bienvenida por correo.",
                cue: "Meta: flujo semanal estable de conversaciones o pruebas."
              },
              {
                label: "Días 61–75: SOPs clave, orden legal y automatización del alta",
                detail: "Redacta los 3 SOPs críticos, revisa contratos/privacidad, automatiza cobro + bienvenida y separa tu subcuenta fiscal del 25 %.",
                cue: "Recupera al menos 3–5 horas administrativas mensuales."
              },
              {
                label: "Días 76–90: Auditoría de Unit Economics y decisión trimestral",
                detail: "Evalúa ingresos netos, margen bruto, CAC, retención y horas invertidas para decidir si duplicar el canal actual, subir precios o iterar enfoque.",
                cue: "Decide con hoja de métricas delante, nunca por estado de ánimo."
              }
            ]}
            note="Reserva 30 minutos cada viernes para actualizar tus cuatro métricas clave (visitas/contactos, conversiones, ingresos netos y retención) y planificar la semana siguiente."
          />

          <MythVsEvidenceCard
            title="Cambiar de nicho o modelo cada dos semanas antes de completar un ciclo"
            mythLabel="Error frecuente"
            myth="Arrancar un micro-SaaS la semana 1, saltar a comercio electrónico la semana 3 y abrir una agencia la semana 5 porque aún no aparecieron resultados inmediatos."
            consequence="Acumulas comienzos a medias, desperdicias la curva de aprendizaje de cada mercado y nunca llegas a ver cómo funcionan la distribución y la retención reales."
            evidenceLabel="Práctica recomendada"
            evidence="Comprometerte con un único problema y canal durante un ciclo completo de 90 días con revisiones semanales objetivas antes de evaluar un cambio de rumbo."
            explanation="Incluso cuando el primer ángulo requiere ajustes, completar 90 días de datos reales te indica exactamente qué pieza cambiar en lugar de volver a empezar desde cero."
            source="Patrones de ejecución en fundadores independientes (Indie Hackers / YC)"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Bloquea ahora mismo en tu calendario tres franjas fijas semanales dedicadas al proyecto (por ejemplo martes y jueves de 19:00 a 21:00 más sábado de 09:00 a 13:00).",
              "Escribe la acción concreta e inequívoca de tu Día 1 para que al sentarte no pierdas tiempo decidiendo por dónde empezar."
            ]}
            solutionText={`Agenda mínima sostenible (8–10 h/semana):
• Martes 19:00–21:00: Investigación y envío de mensajes de descubrimiento/prospección.
• Jueves 19:00–21:00: Llamadas de entrevistas o entregas a clientes piloto.
• Sábado 09:00–13:00: Construcción de activos (landing, guía SEO, SOPs) y revisión de métricas semanales.`}
            solutionExplanation="Proteger bloques recurrentes en el calendario convierte el emprendimiento en hábito operativo sostenible."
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
            Plantillas editoriales listas para copiar en tu cuaderno, Notion o hoja de cálculo y modelar ideas, precios, canales, flujo de caja y lanzamientos antes de comprometer capital.
          </p>

          <EditorialTemplateCard
            title="1. Matriz de puntuación para elegir tu idea inicial"
            category="Nivel: Principiante"
            accentColor="orange"
            template={`COMPARATIVA DE IDEAS INICIALES (puntúa cada factor de 1 a 5)
Criterios: Dolor real | Acceso directo al comprador | Rapidez de MVP (≤ 14 días) | Capacidad de pago

• Idea A: Auditoría SEO local para clínicas
  Dolor: 5 | Acceso: 5 | Rapidez MVP: 5 | Pago: 4 → Total: 19/20 (Prioritaria)

• Idea B: Aplicación social para dueños de mascotas
  Dolor: 2 | Acceso: 2 | Rapidez MVP: 1 | Pago: 2 → Total: 7/20 (Descartar)

• Tu Idea 1: [Nombre]
  Dolor: __ | Acceso: __ | Rapidez MVP: __ | Pago: __ → Total: __/20

• Tu Idea 2: [Nombre]
  Dolor: __ | Acceso: __ | Rapidez MVP: __ | Pago: __ → Total: __/20

REGLA DE DECISIÓN: Avanza solo con la opción de mayor puntuación que supere 15/20.`}
            usageTip="Si ninguna idea supera los 15 puntos, no fuerces el lanzamiento: dedica una semana más a observar problemas administrativos o comerciales en negocios que ya pagan por soluciones lentas."
          />

          <EditorialTemplateCard
            title="2. Hoja de cálculo de punto de equilibrio y metas mensuales de venta"
            category="Nivel: Principiante"
            accentColor="orange"
            template={`MODELO DE PUNTO DE EQUILIBRIO MENSUAL
• Costes fijos mensuales del proyecto (herramientas, dominio, gestoría): $350
• Precio de tu oferta o paquete: $190
• Coste variable por venta (pasarela, API, horas/costes directos): $25
• Margen de contribución unitario ($190 − $25): $165
• Meta de beneficio neto mensual antes de impuestos: $1,500

RESULTADOS CLAVE
→ Ventas mínimas para cubrir gastos (Equilibrio): $350 ÷ $165 = 3 ventas/mes
→ Ventas necesarias para lograr tu meta: ($350 + $1,500) ÷ $165 = 12 ventas/mes
→ Objetivo semanal derivado: 3 ventas cerradas por semana`}
            usageTip="Sustituye las cifras por tus costes reales y recalcula el plan cada trimestre cuando varíen tus herramientas o subas tarifas."
          />

          <EditorialTemplateCard
            title="3. Evaluador de ratio LTV / CAC por canal de adquisición"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`COMPARATIVA DE RENTABILIDAD POR CANAL
Fórmulas: Ratio = LTV ÷ CAC  |  Payback = CAC ÷ Margen bruto mensual por cliente

• Canal 1 — SEO editorial y guías útiles
  LTV neto: $320 | CAC estimado: $25 → Ratio LTV/CAC: 12.8x (Excelente, escalar inversión en contenido)

• Canal 2 — Prospección B2B personalizada
  LTV neto: $320 | CAC estimado: $65 → Ratio LTV/CAC: 4.9x (Saludable, mantener cadencia semanal)

• Canal 3 — Anuncios pagados en tráfico frío
  LTV neto: $320 | CAC estimado: $140 → Ratio LTV/CAC: 2.3x (Ajustado; pausar o mejorar página y retención antes de escalar)

UMBRAL OPERATIVO: Escala presupuesto solo en canales con ratio ≥ 3.0x y payback ≤ 6 meses.`}
            usageTip="Incluye el valor de tus horas dedicadas a crear contenido o prospectar dentro del CAC cuando compares canales orgánicos frente a pauta."
          />

          <EditorialTemplateCard
            title="4. Presupuesto mensual operativo y reparto con reserva fiscal"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`REPARTO AUTOMÁTICO DE CAJA MENSUAL (ejemplo sobre $2,400 brutos)
• Facturación bruta cobrada en el mes: $2,400 (100 %)
• Subcuenta de impuestos (25 % apartado el día del cobro): $600
• Software, dominio, servidores y pasarela: $140 (5.8 %)
• Colchón de emergencia del negocio (10 %): $240
• Retribución disponible para fundador o reinversión: $1,420 (59.2 %)

REGLA DE DISCIPLINA
1. Ningún gasto personal sale directamente de la cuenta del proyecto sin transferencia registrada.
2. El colchón del negocio se acumula hasta cubrir 3 meses completos de costes fijos.`}
            usageTip="Ajusta el porcentaje fiscal al tramo efectivo de tu país junto con tu asesor contable y transfiere la provisión cada viernes sin excepciones."
          />

          <EditorialTemplateCard
            title="5. Proyección de MRR compuesto con control de churn (6 meses)"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`SEGUIMIENTO MENSUAL DE MRR (Fórmula: MRR nuevo = MRR anterior × (1 − Churn) + Altas nuevas)
Supuesto ejemplo: MRR inicial $600 | Nuevas altas: +$250/mes | Churn mensual: 4 %

• Mes 1: $600 × 0.96 + $250 = $826
• Mes 2: $826 × 0.96 + $250 = $1,043
• Mes 3: $1,043 × 0.96 + $250 = $1,251
• Mes 4: $1,251 × 0.96 + $250 = $1,451
• Mes 5: $1,451 × 0.96 + $250 = $1,643
• Mes 6: $1,643 × 0.96 + $250 = $1,827

LECTURA PRÁCTICA: Con 4 % de churn mensual el techo matemático al añadir $250/mes es $6,250 de MRR; reducir el churn al 2 % duplica ese techo hasta $12,500 con el mismo esfuerzo comercial.`}
            usageTip="Actualiza esta tabla el último día de cada mes anotando por separado altas nuevas, expansiones de plan y cancelaciones para detectar pronto cualquier deterioro en la retención."
          />

          <EditorialTemplateCard
            title="6. Checklist técnico-legal antes de activar pasarela de cobro"
            category="Nivel: Intermedio-Avanzado"
            accentColor="orange"
            template={`VERIFICACIÓN PREVIA AL PRIMER COBRO EN PRODUCCIÓN
[ ] Dominio propio con certificado HTTPS activo y sin alertas de seguridad.
[ ] Correo corporativo configurado con registros SPF, DKIM y DMARC para no caer en spam.
[ ] Cuenta bancaria exclusiva del proyecto vinculada a la pasarela de pago.
[ ] Páginas visibles y enlazadas de Términos de servicio, Política de privacidad y Política de reembolsos.
[ ] Prueba real de compra completada verificando correo de confirmación, recibo/factura y acceso entregado.
[ ] Correo de soporte humano visible en el pie de página y tiempo máximo de respuesta definido (≤ 24–48 h).`}
            usageTip="Ejecuta una compra real con tu propia tarjeta (o un cupón de $1) desde el móvil antes de compartir tu página de lanzamiento en público."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario de Emprendimiento Digital (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="orange" />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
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
