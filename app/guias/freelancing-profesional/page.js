import Link from 'next/link';
import Image from 'next/image';
import {
  Rocket, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Briefcase, Users, Target, FileText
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
  title: "Freelancing Profesional desde Cero: Tarifas, Clientes, Contratos y Finanzas (2026)",
  description: "Guía práctica para profesionales independientes en 15 capítulos: nicho rentable, tarifa mínima viable, prospección ética, propuestas en 3 opciones, contratos anti-scope-creep, finanzas con ingresos variables y 6 planes accionables.",
  openGraph: {
    title: "Freelancing Profesional desde Cero: Tarifas, Clientes, Contratos y Finanzas (2026)",
    description: "Construye una carrera freelance estable calculando tarifas reales, consiguiendo mejores clientes y ordenando tu flujo de caja.",
    url: "https://aldiadetodo.com/guias/freelancing-profesional",
    type: "article",
    images: [{ url: '/images/guias/emprendimiento.png' }]
  },
  alternates: { canonical: '/guias/freelancing-profesional' },
};

const chapters = [
  { id: "01", label: "Realidad del freelancing y cómo hacer una transición segura sin quemar ahorros", href: "#realidad-transicion" },
  { id: "02", label: "Especialización en un nicho rentable frente a ofrecer de todo a todos", href: "#nicho-rentable" },
  { id: "03", label: "Portafolio orientado a resultados de negocio aunque partas desde cero", href: "#portafolio-resultados" },
  { id: "04", label: "Cálculo de tu tarifa mínima viable: horas facturables reales frente a salario", href: "#tarifa-minima-viable" },
  { id: "05", label: "Modelos de cobro: por hora, proyecto cerrado, por valor e iguala mensual", href: "#modelos-de-cobro" },
  { id: "06", label: "Cómo conseguir tus primeros 5 clientes con criterio (red, prospección y plataformas)", href: "#primeros-clientes" },
  { id: "07", label: "Llamadas de descubrimiento sin parecer vendedor agresivo", href: "#llamadas-descubrimiento" },
  { id: "08", label: "Propuestas que convierten usando tres opciones y alcance blindado", href: "#propuestas-3-opciones" },
  { id: "09", label: "Contratos simples, anticipos del 50 % y defensa frente al scope creep", href: "#contratos-scope-creep" },
  { id: "10", label: "Comunicación de cliente, entregas impecables y motor de referidos", href: "#comunicacion-referidos" },
  { id: "11", label: "Finanzas con ingresos variables: sueldo fijo propio y colchón de 6 meses", href: "#finanzas-variables" },
  { id: "12", label: "Gestión de agenda, múltiples clientes y prevención del agotamiento", href: "#agenda-sin-burnout" },
  { id: "13", label: "Cuándo y cómo subir tarifas con clientes nuevos y actuales", href: "#subir-tarifas" },
  { id: "14", label: "Escalar con cabeza: servicios productizados frente a contratar estructura", href: "#servicios-productizados" },
  { id: "15", label: "Plan operativo de 90 días para estabilizar tu carrera independiente", href: "#plan-90-dias-freelance" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Posicionamiento y Tarifas Reales",
    subtitle: "Transición segura, nicho, portafolio, tarifa mínima viable y modelos de precio",
    chapters: [
      { id: "fre-01", num: "01", label: "Transición segura", href: "#realidad-transicion" },
      { id: "fre-02", num: "02", label: "Nicho rentable", href: "#nicho-rentable" },
      { id: "fre-03", num: "03", label: "Portafolio de valor", href: "#portafolio-resultados" },
      { id: "fre-04", num: "04", label: "Tarifa mínima real", href: "#tarifa-minima-viable" },
      { id: "fre-05", num: "05", label: "Modelos de cobro", href: "#modelos-de-cobro" },
    ],
  },
  {
    levelNumber: 2,
    title: "Clientes, Propuestas y Contratos",
    subtitle: "Primeros clientes, diagnóstico en llamada, 3 opciones, contratos y referidos",
    chapters: [
      { id: "fre-06", num: "06", label: "Primeros 5 clientes", href: "#primeros-clientes" },
      { id: "fre-07", num: "07", label: "Llamadas de diagnóstico", href: "#llamadas-descubrimiento" },
      { id: "fre-08", num: "08", label: "Propuestas 3 opciones", href: "#propuestas-3-opciones" },
      { id: "fre-09", num: "09", label: "Contratos y anticipos", href: "#contratos-scope-creep" },
      { id: "fre-10", num: "10", label: "Entregas y referidos", href: "#comunicacion-referidos" },
    ],
  },
  {
    levelNumber: 3,
    title: "Estabilidad Financiera y Escala",
    subtitle: "Sueldo propio en ingresos variables, agenda sostenible, subida de tarifas y escala",
    chapters: [
      { id: "fre-11", num: "11", label: "Caja y sueldo fijo propio", href: "#finanzas-variables" },
      { id: "fre-12", num: "12", label: "Agenda sin burnout", href: "#agenda-sin-burnout" },
      { id: "fre-13", num: "13", label: "Subir tarifas con criterio", href: "#subir-tarifas" },
      { id: "fre-14", num: "14", label: "Servicios productizados", href: "#servicios-productizados" },
    ],
  },
  {
    levelNumber: 4,
    title: "Hoja de Ruta 90 Días",
    subtitle: "Plan semanal ejecutable para llenar pipeline con clientes de calidad",
    chapters: [
      { id: "fre-15", num: "15", label: "Plan 90 días freelance", href: "#plan-90-dias-freelance" },
    ],
  },
];

const glossaryTerms = [
  { term: "Tarifa Mínima Viable", definition: "Precio por hora o proyecto mínimo por debajo del cual trabajas en pérdidas reales tras contar horas no facturables, vacaciones, impuestos y software.", example: "($42k objetivo + gastos) / 1,100 horas facturables" },
  { term: "Horas Facturables Reales", definition: "Horas que realmente cobras a clientes cada año tras restar ventas, administración, formación y descansos; rara vez superan 22–28 por semana.", example: "~1,100 horas/año frente a 2,000 laborales" },
  { term: "Scope Creep (Deslizamiento de Alcance)", definition: "Acumulación paulatina de extras, revisiones y cambios pedidos fuera del contrato original sin ajuste en precio ni plazo.", example: "Añadir 4 páginas extra gratis sin orden de cambio" },
  { term: "Iguala / Retainer Mensual", definition: "Acuerdo recurrente donde el cliente paga una cuota fija cada mes a cambio de disponibilidad prioritaria o entregables continuos definidos.", example: "Mantenimiento y optimización SEO por $900/mes" },
  { term: "Pricing Basado en Valor", definition: "Fijar el precio en función del impacto económico o ahorro que genera al negocio del cliente, no de cuántas horas tardes tú.", example: "Cobrar $2,500 por embudo que genera $15k/trimestre" },
  { term: "Anticipo (Deposit)", definition: "Pago inicial previo a comenzar (habitualmente 40–50 %) que reserva tu agenda y verifica el compromiso serio del cliente.", example: "50 % reserva fecha + 50 % previo a entrega final" },
  { term: "Propuesta Anclada (3 Opciones)", definition: "Presentación de presupuesto con tres niveles claros (Esencial, Recomendado, Integral) para que el cliente elija cómo trabajar contigo en vez de sí/no.", example: "Básico $1,200 | Estándar $2,100 | Completo $3,500" },
  { term: "Pipeline Comercial", definition: "Lista organizada de prospectos activos en cada etapa (contacto, llamada, propuesta enviada, seguimiento) para evitar meses vacíos.", example: "Mantener siempre 5–8 conversaciones activas" },
  { term: "Ciclo Festín o Hambruna", definition: "Alternancia estresante entre semanas saturado ejecutando proyectos sin prospectar y semanas sin ingresos buscando clientes con urgencia.", example: "Se corrige bloqueando 4h semanales fijas de ventas" },
  { term: "Sueldo Propio (Owner Draw)", definition: "Cantidad fija mensual que transfieres desde tu cuenta profesional hacia tu cuenta personal suavizando meses altos y bajos.", example: "Facturas $4,500 → te pagas fijo $2,400 al mes" },
  { term: "Servicio Productizado", definition: "Servicio con alcance cerrado, precio público transparente y proceso estandarizado repetible para múltiples clientes.", example: "Auditoría de velocidad web en 5 días por $490" },
  { term: "Caso de Estudio (Case Study)", definition: "Relato breve de un trabajo previo estructurado en Problema inicial → Proceso aplicado → Resultado medible obtenido.", example: "Reducción del 35 % en tiempo de carga y +18 % leads" },
  { term: "Briefing / Onboarding", definition: "Cuestionario y reunión inicial estructurada donde recopilas accesos, objetivos y expectativas exactas antes de empezar a producir.", example: "Checklist de arranque de 10 minutos" },
  { term: "Orden de Cambio (Change Order)", definition: "Anexo breve firmado con precio y nueva fecha cada vez que el cliente solicita una ampliación fuera del presupuesto inicial.", example: "+3 días y +$350 por módulo adicional" },
  { term: "Cesión de Derechos", definition: "Cláusula contractual que establece cuándo pasan al cliente los derechos de uso o propiedad del entregable (recomendable: tras el pago completo).", example: "Propiedad intelectual transferida al 100 % pagado" },
  { term: "Colchón de Liquidez Freelance", definition: "Reserva líquida de 4 a 6 meses de gastos personales y fijos profesionales para absorber cobros retrasados o bajas por enfermedad.", example: "Evita aceptar clientes tóxicos por necesidad" },
  { term: "Nicho Vertical u Horizontal", definition: "Especialización por industria (ej. clínicas, SaaS B2B) o por problema técnico concreto (ej. migraciones Shopify, accesibilidad).", example: "Especialista en automatización para inmobiliarias" },
  { term: "Referido Activo", definition: "Cliente satisfecho al que pides de forma natural y oportuna recomendación tras una entrega exitosa.", example: "Pedir presentación justo tras celebrar un hito" },
];

const faqs = [
  {
    q: "¿Cómo fijo mi tarifa por hora si antes era empleado?",
    a: "Nunca dividas tu sueldo neto anterior entre 160 horas mensuales. Como independiente pagas impuestos propios, seguridad social, equipo, software, bajas, vacaciones y dedicas 30–40 % del tiempo a buscar clientes, enviar propuestas y administrar. Un multiplicador inicial realista suele estar entre 2.0x y 2.5x del equivalente horario asalariado."
  },
  {
    q: "¿Sirven las plataformas como Upwork o Fiverr para empezar?",
    a: "Pueden servir en los primeros meses para ganar experiencia con clientes reales, practicar propuestas y conseguir testimonios verificados si evitas competir solo por ser el más barato. A medio plazo conviene desarrollar tus propios canales directos (red profesional, prospección, contenido) para no pagar comisiones del 10–20 % ni depender de un único algoritmo."
  },
  {
    q: "¿Debo mostrar mis precios en la web o dar presupuestos personalizados?",
    a: "Para servicios productizados de alcance idéntico, publicar rangos o precios fijos filtra curiosos y ahorra horas de llamadas innecesarias. Para proyectos complejos a medida, indicar un rango mínimo de arranque ('Proyectos desde $1,500') logra el mismo efecto filtro sin encasillarte."
  },
  {
    q: "¿Qué hago si un cliente pide 'un pequeño ajuste extra' tras aprobar la entrega?",
    a: "Si lleva 10 minutos y refuerza la relación, hazlo con gusto recordando amablemente que fue un detalle incluido. Si pide horas o funcionalidades nuevas, responde con calma profesional: 'Encantado lo sumamos; como queda fuera del alcance acordado, te envío la orden de cambio por $X y el nuevo plazo'."
  },
  {
    q: "¿Conviene trabajar con un único cliente grande que cubre todo mi mes?",
    a: "Tener un solo cliente representando más del 60–70 % de tus ingresos te deja en situación de 'falso empleado' muy vulnerable: si ese cliente recorta presupuesto, pierdes casi toda tu facturación de un día para otro. Intenta diversificar gradualmente entre 3–5 clientes activos o combinar igualas con proyectos."
  },
  {
    q: "¿Cómo consigo mis primeros clientes si todavía no tengo portafolio real?",
    a: "Construye 2 o 3 piezas demostrativas enfocadas en problemas reales de empresas concretas (rediseño real de una página lenta, auditoría en video de 4 minutos para una clínica local, proyecto piloto con descuento honesto a cambio de caso de estudio y testimonio detallado)."
  },
  {
    q: "¿Qué porcentaje de anticipo debo pedir antes de comenzar?",
    a: "Para proyectos de duración corta o media, 50 % al inicio para reservar fechas y 50 % previo a la entrega final (o dividido en 3 hitos en proyectos largos de más de 2 meses) es un estándar sano. Empezar sin anticipo te expone a clientes que cambian de opinión a mitad de camino."
  },
  {
    q: "¿Cuándo paso de freelance individual a contratar colaboradores?",
    a: "Solo cuando hayas subido tarifas al menos dos veces, rechazado trabajos fuera de nicho y tengas procesos documentados (SOPs). Contratar con márgenes bajos solo añade gestión y estrés sin aumentar tu beneficio neto."
  },
];

export default function GuiaFreelancingProfesional() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Freelancing Profesional desde Cero: Tarifas, Clientes, Contratos y Finanzas (2026)',
    description: 'Manual completo en 15 capítulos para profesionales independientes: cálculo de tarifa real, nicho, prospección, contratos, caja variable y escala.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-18',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/freelancing-profesional',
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
              <Rocket className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Freelancing Profesional <span className="text-emerald-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Deja de competir por precio bajo y estabiliza tu carrera independiente: 15 capítulos paso a paso sobre tarifas reales, nicho, propuestas en 3 opciones, contratos, ingresos variables y 6 plantillas prácticas.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Briefcase className="w-4 h-4 text-emerald-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> Calculadora Tarifa + Caja</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><FileText className="w-4 h-4 text-emerald-600" /> 6 plantillas + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Freelancing Profesional desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/emprendimiento.png" alt="Guía completa de freelancing profesional, tarifas y clientes" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo:</strong> Esta guía proporciona principios prácticos de gestión comercial y finanzas para trabajo independiente; no constituye asesoría fiscal, laboral ni contractual personalizada, ni garantiza volúmenes concretos de ingresos o clientes.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6 bg-emerald-50/70 py-6 rounded-r-3xl pr-6">
            Trabajar por tu cuenta puede darte libertad real de horarios y clientes o convertirse en un empleo mal pagado sin vacaciones. La diferencia está en tratar tu actividad como una microempresa desde el día uno: precios calculados con costes reales, contratos claros y flujo continuo de prospección.
          </p>

          <GuideProgressIndex guideSlug="freelancing-profesional" levels={levels} accentColor="emerald" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Posicionamiento y Tarifas Reales</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: transición segura, nicho, portafolio, cálculo horario real y modelos de cobro.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="realidad-transicion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 1. Realidad del freelancing y cómo hacer una transición segura sin quemar ahorros
          </h2>
          <p>
            Ser excelente en tu oficio técnico —diseñar interfaces, escribir código, redactar textos comerciales o gestionar campañas— representa solo la mitad del trabajo independiente. La otra mitad consiste en dirigir un negocio unipersonal completo: conseguir clientes, diagnosticar problemas, presupuestar con margen, emitir facturas, reservar impuestos y decir que no a proyectos que drenan tu tiempo.
          </p>
          <p>
            En una semana laboral estándar de 40 horas, un freelancer sano rara vez dedica más de 22 a 26 horas a producción facturable directa. El resto se distribuye entre prospección y llamadas comerciales (unas 8 horas), administración y contabilidad (4 horas) y formación o mejora de procesos (4 horas). Ignorar esa distribución real lleva a prometer plazos imposibles o a descuidar la captación hasta que la agenda se vacía por completo.
          </p>
          <p>
            Por eso la transición más inteligente no ocurre con un salto al vacío un lunes por la mañana, sino construyendo una pista de aterrizaje mientras conservas nómina o ingresos estables. Validar tus primeros dos clientes reales en paralelo, probar tu proceso de entrega y acumular al menos seis meses de gastos esenciales en efectivo te permite negociar tarifas desde la calma y no desde la urgencia de pagar el alquiler.
          </p>

          <ProtocolCard
            title="Protocolo de transición segura hacia el freelancing"
            subtitle="Cuatro hitos verificables antes de dejar un empleo a tiempo completo"
            duration="3 a 6 meses en paralelo"
            intensity="Riesgo controlado"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Acumular colchón de liquidez ≥ 6 meses de gastos esenciales",
                detail: "Calcula alquiler, comida, suministros, seguros y cuota mínima de autónomo. Ese dinero vive en una cuenta remunerada separada, intocable para gastos del negocio.",
                cue: "Sin colchón, cualquier retraso de pago te obliga a aceptar tarifas ruinosas."
              },
              {
                label: "Validar 2 clientes reales de pago fuera de tu empresa actual",
                detail: "Confirma que desconocidos o contactos profesionales pagan tu tarifa calculada con impuestos, sin conflictos de interés ni uso de recursos de tu empleador.",
                cue: "Dos cobros reales valen más que seis meses de planificación teórica."
              },
              {
                label: "Definir tarifa mínima viable y flujo bancario de tres cuentas",
                detail: "Asegúrate de conocer tu precio suelo por hora y proyecto antes de enviar tu primera propuesta independiente, contemplando impuestos y semanas no facturables."
              },
              {
                label: "Activar un canal semanal repetible de conversaciones comerciales",
                detail: "Define si tus prospectos llegan por red de contactos, prospección B2B directa o alianzas con agencias, y valida que generas al menos 2 llamadas al mes."
              }
            ]}
            note="Cumplir los cuatro criterios reduce drásticamente el estrés financiero durante el primer año independiente."
          />

          <MythVsEvidenceCard
            title="Saltar sin red frente a transición validada"
            mythLabel="Mito o error frecuente"
            myth="Renunciar al empleo con ahorros mínimos pensando que, al tener 40 horas libres, los clientes llegarán solos en dos semanas."
            consequence="Al llegar el segundo mes sin ingresos estables, aceptas proyectos mal pagados, clientes conflictivos y condiciones abusivas por pura urgencia económica."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Validar 1 o 2 clientes reales en paralelo durante 3 meses y acumular un colchón de 6 meses de gastos esenciales antes de dar el paso completo."
            explanation="El colchón financiero es el mejor negociador de tarifas que existe: cuando puedes permitirte decir no a un mal encargo, tus precios y la calidad de tus clientes suben de inmediato."
            source="Encuestas anuales de trabajo independiente (Upwork Freelance Forward / Malt Europe)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Calcula exactamente cuántos meses de gastos esenciales actuales cubre hoy tu cuenta de ahorros líquida.",
              "Anota cuántas horas semanales realistas puedes reservar desde esta semana para validar tu primer cliente en paralelo."
            ]}
            solutionText={`Fórmula de pista de aterrizaje:\nMeses de margen real = Liquidez disponible en cuenta de ahorro ÷ Gastos mensuales esenciales (vivienda + alimentación + suministros + seguros + cuota profesional).\n\nEjemplo: $9,600 ahorrados ÷ $1,600 gastos esenciales = 6 meses completos de pista segura.\nBloque paralelo recomendado: 6 a 8 horas semanales fijas (por ejemplo, martes y jueves 19:00–21:00 más sábado mañana).`}
            solutionExplanation="Conocer tu pista de aterrizaje exacta en meses sustituye la ansiedad difusa por un plan medible y elimina decisiones impulsivas."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-01" accentColor="emerald" objective="Planificas tu paso al trabajo independiente con colchón y métricas realistas." />

          {/* CAP 2 */}
          <h2 id="nicho-rentable" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Especialización en un nicho rentable frente a ofrecer de todo a todos
          </h2>
          <p>
            Uno de los frenos más comunes al empezar es el temor a cerrar puertas: muchos independientes se presentan como "desarrollador, diseñador, consultor de marketing y gestor de redes para todo tipo de empresas". El efecto real es el opuesto al esperado. Quien contrata servicios B2B busca reducir el riesgo de equivocarse; entre un generalista barato y un especialista que ya resolvió ese mismo problema diez veces en su sector, las empresas con presupuesto eligen al especialista.
          </p>
          <p>
            Especializarte no significa rechazar por ley un buen encargo que llegue por recomendación desde otro sector, sino enfocar tu mensaje público, tus casos de estudio y tu prospección activa en un problema rentable y fácil de explicar. Un buen nicho reúne tres condiciones claras: el cliente gana o ahorra dinero medible gracias a tu trabajo (retorno claro), puedes localizar y contactar a los responsables de compra en minutos mediante LinkedIn o directorios sectoriales, y existe capacidad real de pago recurrente.
          </p>
          <p>
            Puedes especializarte en vertical —por industria concreta, como clínicas dentales, marcas de comercio electrónico o despachos jurídicos— o en horizontal —por problema técnico específico, como optimización de velocidad web, automatización de CRM o auditoría de accesibilidad—. Una frase directa de posicionamiento ahorra minutos de explicación y filtra prospectos en frío al instante.
          </p>

          <ScenarioCompareCard
            title="Generalista todo-terreno frente a especialista posicionado"
            subtitle="Impacto del posicionamiento en percepción de valor, cierre y tarifas"
            accentColor="emerald"
            scenarios={[
              {
                label: "Perfil generalista",
                badge: "Compite por precio",
                tone: "rose",
                metrics: [
                  { label: "Mensaje", value: "Webs, logos y redes para todos" },
                  { label: "Comparativa cliente", value: "Contra plataformas baratas" },
                  { label: "Esfuerzo de venta", value: "Alto en cada propuesta" }
                ],
                summary: "El cliente percibe tu servicio como una mercancía intercambiable y presiona siempre hacia el presupuesto más bajo."
              },
              {
                label: "Especialista en nicho",
                badge: "Compite por resultado",
                tone: "emerald",
                metrics: [
                  { label: "Mensaje", value: "1 problema concreto → 1 sector" },
                  { label: "Comparativa cliente", value: "Inversión con ROI medible" },
                  { label: "Eficiencia técnica", value: "Procesos y plantillas reutilizables" }
                ],
                summary: "Dominas el vocabulario del cliente, reduces horas de diagnóstico y puedes cobrar entre 2x y 3x más por entregas más rápidas."
              }
            ]}
            takeaway="Especializar tu comunicación pública te hace memorable y referible; siempre podrás aceptar excepciones interesantes en privado."
          />

          <EditorialTemplateCard
            title="Fórmula de posicionamiento en una frase y verificación de nicho"
            category="Posicionamiento"
            accentColor="emerald"
            template={`FÓRMULA DE BIO / TITULAR LINKEDIN:
Ayudo a [TIPO DE EMPRESA O SECTOR] a conseguir [RESULTADO MEDIBLE DE NEGOCIO] mediante [TU SERVICIO PRINCIPAL], sin [FRICCIÓN HABITUAL DEL SECTOR].

EJEMPLOS REALES:
- Ayudo a marcas de cosmética en Shopify a subir su conversión móvil mediante optimización de velocidad y checkout, sin rehacer toda la tienda.
- Ayudo a clínicas privadas a reducir un 40 % las citas perdidas mediante automatización de recordatorios y reservas, sin cargar al equipo de recepción.

CHECKLIST DE VALIDACIÓN (60 DÍAS):
1. ¿El cliente recupera mi tarifa con ventas nuevas o ahorro de horas? (Sí / No)
2. ¿Puedo listar 50 empresas objetivo en menos de una hora? (Sí / No)
3. ¿Tienen ticket medio suficiente para pagar ≥ $1,500 por proyecto? (Sí / No)`}
            usageTip="Prueba un posicionamiento concreto durante 60 días en tu titular, web y mensajes de prospección. Si el mercado no responde tras 40–50 conversaciones reales, ajusta el sector o el problema antes de descartar tu servicio."
          />

          <MythVsEvidenceCard
            title="Miedo a perder clientes por especializarse"
            mythLabel="Mito o error frecuente"
            myth="Cuantos más servicios distintos anuncie en mi perfil profesional, más probabilidades tendré de que alguien me contrate."
            consequence="Un comprador que necesita resolver un cuello de botella urgente desconfía del perfil que asegura dominar cinco disciplinas incompatibles y lo descarta en segundos."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Destacar una especialidad principal clara en tu titular y web, enfocada en un resultado comercial concreto, manteniendo la puerta abierta a recomendaciones puntuales."
            explanation="El posicionamiento enfocado aumenta tanto la tasa de respuesta en frío como el valor percibido de cada propuesta, y además hace facilísimo que tus contactos sepan exactamente a quién recomendarte."
            source="Principios de posicionamiento en servicios profesionales (David C. Baker / Blair Enns)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Define dos posibles especializaciones combinando tu habilidad más fuerte con un tipo concreto de empresa cliente.",
              "Redacta tu frase de posicionamiento en una sola línea y verifica que cualquier persona fuera de tu profesión entienda qué resultado entregas."
            ]}
            solutionText={`Ejemplo 1 (Vertical): "Redacción de secuencias de email y páginas de venta para academias online B2C que buscan aumentar su tasa de matrícula."\nEjemplo 2 (Horizontal): "Automatización de reportes financieros y conciliación en hojas de cálculo para pequeñas agencias de 5 a 20 personas."\n\nFiltro rápido: elige primero aquella donde ya conozcas el vocabulario del sector o tengas al menos 5 contactos accesibles.`}
            solutionExplanation="Probar un nicho durante dos meses no es un matrimonio permanente; es un experimento comercial rápido para detectar dónde tus habilidades generan mayor retorno."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-02" accentColor="emerald" objective="Defines un posicionamiento específico que te saca de competir por precio." />

          {/* CAP 3 */}
          <h2 id="portafolio-resultados" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Portafolio orientado a resultados de negocio aunque partas desde cero
          </h2>
          <p>
            A la inmensa mayoría de clientes empresariales no les interesa qué tecnología exacta elegiste, cuántas capas ordenaste en tu herramienta de diseño ni los tecnicismos internos de tu oficio. Les importa una sola pregunta: "¿Esta persona ha resuelto antes un problema parecido al mío y cómo impactó eso en ventas, ahorro de horas o reducción de errores?". Por esa razón, tres casos de estudio bien narrados convierten infinitamente mejor que una galería con veinte capturas visuales sin contexto.
          </p>
          <p>
            Un caso de estudio efectivo cabe en una sola pantalla y sigue una narrativa de negocio en cuatro pasos: situación inicial y dolor económico del cliente, diagnóstico técnico explicado en lenguaje llano, intervención concreta que diseñaste y resultado medible tras la entrega. Cuando no dispones de métricas directas de facturación, puedes cuantificar tiempo ahorrado por semana, reducción de pasos en un proceso, mejora de velocidad o disminución de incidencias de soporte.
          </p>
          <p>
            Si estás arrancando y todavía no tienes clientes comerciales previos —o tus trabajos anteriores están bajo acuerdos de confidencialidad—, nunca te quedes paralizado esperando. Crea dos o tres proyectos demostrativos dirigidos: selecciona empresas reales de tu nicho, identifica un cuello de botella público visible en su web, correos o proceso de captación, y documenta tu diagnóstico junto con un prototipo funcional de la mejora. Esa iniciativa demuestra criterio real mucho antes de la primera entrevista.
          </p>

          <EditorialTemplateCard
            title="Plantilla de Caso de Estudio orientado a resultados (300 palabras)"
            category="Portafolio B2B"
            accentColor="emerald"
            template={`TÍTULO CON RESULTADO:
Cómo [Tipo de cliente / Sector] logró [Resultado medible] en [Plazo]

1. CONTEXTO Y PROBLEMA INICIAL (3–4 líneas):
[Nombre o perfil de la empresa] perdía clientes potenciales porque [problema concreto visible, ej.: su tienda tardaba 5.4 s en cargar en móvil y el 72 % abandonaba antes del pago].

2. DIAGNÓSTICO (2–3 líneas):
Al auditar el flujo detectamos tres frenos principales: [causa 1], [causa 2] y [causa 3].

3. INTERVENCIÓN APLICADA (3–4 viñetas):
- [Decisión concreta 1 y por qué se eligió]
- [Decisión concreta 2 y qué simplificó]
- [Decisión concreta 3 y cómo se validó]

4. RESULTADO MEDIBLE Y TESTIMONIO:
- Antes: [Métrica inicial] → Después: [Métrica mejorada]
- Impacto en negocio: [Ventas extra, horas ahorradas o tasa de conversión]
- Frase del cliente: "[Cita breve con nombre y cargo]"`}
            usageTip="Si es un proyecto demostrativo sin cliente previo, indícalo con total honestidad bajo la etiqueta 'Auditoría y prototipo de mejora' y explica qué métrica objetivo esperas mover con esa solución."
          />

          <MythVsEvidenceCard
            title="Galería estética frente a evidencia de negocio"
            mythLabel="Mito o error frecuente"
            myth="Subir una docena de capturas bonitas o fragmentos técnicos sin explicar qué problema del cliente resolvieron ni qué cambió después."
            consequence="Un decisor B2B ve estética o complejidad técnica, pero no tiene pruebas de que sepas resolver un cuello de botella comercial real, por lo que compara solo por tarifa."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Presentar 3 casos breves estructurados en Contexto → Diagnóstico → Acción → Resultado medible, escritos en el idioma del negocio del comprador."
            explanation="El contexto de negocio transforma un portafolio amateur en una herramienta de ventas que responde las dudas del cliente antes incluso de agendar la llamada."
            source="Estudios de conversión en páginas de servicios B2B y portafolios consultivos."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Reescribe uno de tus trabajos previos —o crea un proyecto demostrativo para una empresa real de tu nicho— usando las 4 secciones: Contexto, Diagnóstico, Intervención y Resultado.",
              "Resume todo en una sola página escaneable con cifras claras de antes y después."
            ]}
            solutionText={`Ejemplo breve (proyecto demostrativo para clínica local):\n- Contexto: El formulario móvil de citas exigía 11 campos y no mostraba horarios libres.\n- Diagnóstico: Alta fricción en smartphone (donde llega el 80 % del tráfico local).\n- Intervención: Prototipo de reserva en 3 pasos con confirmación automática por correo.\n- Resultado esperado: Reducir el tiempo de reserva de 3 minutos a menos de 35 segundos y disminuir llamadas repetitivas a recepción.`}
            solutionExplanation="Los casos concretos y breves se convierten en tu mejor argumento tanto en correos de prospección como durante llamadas de descubrimiento."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-03" accentColor="emerald" objective="Estructuras casos demostrativos centrados en impacto medible para el cliente." />

          {/* CAP 4 */}
          <h2 id="tarifa-minima-viable" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Cálculo de tu tarifa mínima viable: horas facturables reales frente a salario
          </h2>
          <p>
            Poner precios mirando lo que cobra un conocido o dividiendo tu antiguo sueldo mensual entre 160 horas es la receta más rápida para trabajar cincuenta horas a la semana y terminar el año sin ahorros. Como profesional independiente asumes costes que antes cubría tu empleador en la sombra: cotizaciones sociales, impuestos sobre la renta, licencias de software, renovación de equipo, gestoría, seguro de responsabilidad, bajas médicas y vacaciones no remuneradas.
          </p>
          <p>
            El segundo factor que destruye las tarifas ingenuas son las <strong>horas realmente facturables</strong>. Aunque un año laboral estándar ronda las 1,900–2,000 horas de trabajo total, nadie factura el 100 % de su jornada durante 52 semanas. Cuando descuentas 4 semanas entre vacaciones y festivos, más una semana por enfermedad o imprevistos, te quedan unas 44–47 semanas útiles. Si en cada semana logras facturar unas 23–25 horas netas —reservando el resto a ventas, presupuestos, emails y administración—, tu denominador realista está entre 1,050 y 1,200 horas facturables al año.
          </p>
          <p>
            Calcular primero tu tarifa mínima viable y añadirle después un margen comercial del 20 % te proporciona un suelo objetivo innegociable. Cuando tus precios nacen de una aritmética transparente y no de una corazonada, presentas presupuestos con serenidad y detectas al instante qué encargos te harían perder dinero.
          </p>

          <FormulaCard
            title="Fórmula de Tarifa Mínima Viable Freelance"
            formula="Tarifa Mínima por Hora = [ (Ingreso Neto Anual + Gastos Fijos del Negocio) ÷ (1 − Tasa Fiscal Efectiva) ] ÷ Horas Facturables Anuales"
            accentColor="emerald"
            variables={[
              { symbol: "Neto Anual", label: "Ingreso neto deseado al año para vivir y ahorrar (ej. $36,000)" },
              { symbol: "Gastos Fijos", label: "Software, gestoría, equipo, coworking, seguros y cuotas (ej. $4,800)" },
              { symbol: "Tasa Fiscal", label: "Porcentaje combinado de impuestos sobre renta y cotización (ej. 0.28)" },
              { symbol: "Horas Facturables", label: "Semanas útiles × horas cobradas por semana (~1,100 h/año)" }
            ]}
            example={{
              title: "Cálculo paso a paso para un objetivo neto de $36,000/año",
              inputs: [
                "Neto anual: $36,000",
                "Gastos anuales: $4,800",
                "Carga fiscal estimada: 28 %",
                "44 semanas × 25 h = 1,100 h facturables"
              ],
              calculation: "1. Necesidad después de impuestos: $36,000 + $4,800 = $40,800\n2. Facturación bruta necesaria: $40,800 ÷ (1 − 0.28) = $56,667/año\n3. Tarifa mínima horaria: $56,667 ÷ 1,100 h = $51.52/h → redondeo suelo $52/h\n4. Tarifa recomendada con +20 % margen de seguridad y ahorro: $62/h",
              result: "Suelo: $52/hora | Tarifa objetivo recomendada: $62/hora"
            }}
            takeaway="Cualquier proyecto que te rinda por debajo de tu tarifa mínima real reduce tu sueldo neto o te obliga a trabajar sin vacaciones."
          />

          <FinanceCalculatorCard
            mode="freelanceRate"
            title="Calculadora interactiva de tarifa horaria freelance real"
            subtitle="Ajusta tu ingreso neto objetivo, gastos anuales, carga fiscal y horas facturables reales por semana"
            accentColor="emerald"
            defaults={{
              targetNetAnnual: 36000,
              annualExpenses: 4800,
              taxPct: 28,
              billableWeeks: 44,
              billableHoursWeek: 25
            }}
          />

          <MythVsEvidenceCard
            title="Dividir tu sueldo deseado entre 160 horas mensuales"
            mythLabel="Mito o error frecuente"
            myth="Quiero ganar $2,400 netos al mes, así que divido $2,400 entre 160 horas laborales y cobro $15 por hora a mis clientes."
            consequence="Tras descontar impuestos (~28 %), software, cuota social, semanas de baja ocupación y horas dedicadas a buscar clientes, tu ganancia real cae por debajo del salario mínimo."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Calcular siempre tu tarifa bruta necesaria sumando gastos fijos, carga fiscal, vacaciones y un denominador realista de 1,050–1,200 horas facturables anuales."
            explanation="Respaldar tu precio con matemáticas concretas elimina la culpa al presupuestar y te permite defender tus honorarios con total firmeza."
            source="Guías de fijación de precios para profesionales independientes (AIGA / Freelancers Union)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Introduce tus cifras personales reales en la calculadora interactiva superior incluyendo un 15 % extra para ahorro e imprevistos.",
              "Anota tu Tarifa Mínima Viable por hora y tu Tarifa Día estándar (tarifa hora × 6 horas productivas reales)."
            ]}
            solutionText={`Paso 1: Suma tus gastos personales mensuales × 12 y añádele tu meta anual de ahorro.\nPaso 2: Suma tus gastos profesionales anuales (software, gestoría, renovación de portátil cada 3 años, seguros).\nPaso 3: Aplica tu tasa fiscal conservadora (25–30 %) y divide entre 1,100 horas.\nPaso 4: Multiplica tu tarifa hora recomendada × 6 para fijar tu tarifa diaria cerrada (6 h de trabajo profundo real por jornada).`}
            solutionExplanation="Ese número se convierte en tu suelo innegociable para proyectos estándar y evita aceptar encargos que destruyen tu rentabilidad."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-04" accentColor="emerald" objective="Calculas tu suelo horario real incluyendo impuestos, costes y tiempo comercial." />

          {/* CAP 5 */}
          <h2 id="modelos-de-cobro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Modelos de cobro: por hora, proyecto cerrado, por valor e iguala mensual
          </h2>
          <p>
            Tu tarifa por hora es imprescindible como brújula interna de costes, pero rara vez es el mejor formato para presentar al cliente final. Cobrar estrictamente por horas genera un incentivo perverso: cuanto más experto te vuelves, mejores plantillas creas y más rápido resuelves problemas complejos, menos dinero ganas por entregar exactamente el mismo valor. Además, al cliente le genera ansiedad no saber cuál será la factura total al terminar el mes.
          </p>
          <p>
            A medida que consolidan su experiencia, los profesionales rentables migran progresivamente hacia tres formatos superiores: el <strong>precio cerrado por proyecto</strong> (cuando el alcance y los entregables están definidos con precisión), el <strong>pricing basado en valor</strong> (vinculado al impacto económico directo del proyecto) y la <strong>iguala o retainer mensual</strong> para servicios recurrentes con tope claro de entregables o dedicación.
          </p>
          <p>
            Una combinación especialmente saludable consiste en vender una fase inicial cerrada de diagnóstico e implementación —que genera liquidez inmediata y demuestra resultados— seguida de una iguala mensual acotada de mantenimiento, soporte u optimización continua que estabiliza tu base de ingresos mes tras mes.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Modelo de cobro</th>
                  <th className="p-4 font-bold">Cuándo conviene</th>
                  <th className="p-4 font-bold">Riesgo principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Por hora / día</td>
                  <td className="p-4 text-slate-700">Mantenimiento abierto, soporte o alcance incierto</td>
                  <td className="p-4 text-slate-700">Techo físico de ingresos y penaliza eficiencia</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Proyecto precio cerrado</td>
                  <td className="p-4 text-slate-700">Alcance muy definido con entregables listados</td>
                  <td className="p-4 text-slate-700">Subestimar horas si no controlas revisiones</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Basado en valor</td>
                  <td className="p-4 text-slate-700">Impacto económico directo alto para cliente</td>
                  <td className="p-4 text-slate-700">Exige buen diagnóstico previo del ROI</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Iguala / Retainer</td>
                  <td className="p-4 text-slate-700">Servicios recurrentes tras primer proyecto exitoso</td>
                  <td className="p-4 text-slate-700">Permitir que &quot;horas ilimitadas&quot; desborden agenda</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ScenarioCompareCard
            title="Cobro por hora frente a precio cerrado / por valor"
            subtitle="Mismo entregable de alto impacto ejecutado por un especialista eficiente"
            accentColor="emerald"
            scenarios={[
              {
                label: "Cobro por hora ($60/h)",
                badge: "Penaliza tu velocidad",
                tone: "amber",
                metrics: [
                  { label: "Horas invertidas", value: "20 horas reales" },
                  { label: "Factura total", value: "$1,200" },
                  { label: "Percepción del cliente", value: "Vigila cada minuto" }
                ],
                summary: "Tu experiencia te permite resolverlo en 20 horas en vez de 45, pero cobras menos de la mitad por ser rápido."
              },
              {
                label: "Proyecto cerrado / Valor",
                badge: "Alinea incentivos",
                tone: "emerald",
                metrics: [
                  { label: "Precio acordado", value: "$2,800 cerrados" },
                  { label: "Tarifa efectiva real", value: "$140/hora" },
                  { label: "Percepción del cliente", value: "Certeza total de inversión" }
                ],
                summary: "El cliente conoce el coste exacto desde el inicio y celebra que entregues rápido un resultado que le genera retorno."
              }
            ]}
            takeaway="Usa siempre tus horas estimadas × tarifa hora × 1.25 de margen como piso interno para no perder dinero en proyectos cerrados."
          />

          <FormulaCard
            title="Regla de margen de seguridad en proyectos a precio cerrado"
            formula="Precio Base Proyecto = Horas Estimadas × Tarifa Hora Recomendada × 1.25"
            accentColor="emerald"
            variables={[
              { symbol: "Horas Estimadas", label: "Suma desglosada tarea por tarea (incluyendo reuniones y revisiones)" },
              { symbol: "Tarifa Hora", label: "Tu tarifa objetivo calculada en el Capítulo 4" },
              { symbol: "× 1.25", label: "Colchón del 25 % para absorber fricciones normales y comunicación" }
            ]}
            example={{
              title: "Presupuesto de una landing y automatización de captación",
              inputs: ["Estimación real: 28 horas", "Tarifa recomendada: $60/h", "Margen contingencia: 25 %"],
              calculation: "28 horas × $60 = $1,680 coste base\n$1,680 × 1.25 = $2,100 precio base mínimo del proyecto cerrado",
              result: "Presupuesto cerrado mínimo: $2,100"
            }}
            takeaway="Si el impacto económico para el cliente supera con creces ese piso, puedes anclar tu precio hacia el valor generado."
          />

          <MythVsEvidenceCard
            title="Igualas mensuales con soporte ilimitado"
            mythLabel="Mito o error frecuente"
            myth="Ofrecer una iguala de $500 al mes diciendo al cliente que puede escribirte por WhatsApp cuando necesite lo que sea."
            consequence="Un cliente exigente puede consumir 35 o 40 horas mensuales en peticiones urgentes, hundiendo tu tarifa efectiva a $12/hora y desplazando clientes rentables."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Acotar cada iguala con un tope claro (ej. hasta 10 horas mensuales o 2 entregables definidos), canal oficial de solicitudes, tiempo de respuesta acordado y caducidad sin acumulación excesiva."
            explanation="Establecer un techo operativo transparente protege tu rentabilidad y mantiene la relación cordial durante años."
            source="Mejores prácticas de contratación en servicios recurrentes B2B."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Toma tu servicio principal y separa qué parte puedes vender como proyecto inicial a precio cerrado y qué parte encaja como iguala mensual posterior.",
              "Aplica el factor 1.25 a tu última estimación de horas para comprobar si estabas infra-presupuestando fricciones."
            ]}
            solutionText={`Ejemplo de estructura doble:\n1. Fase inicial cerrada (4 semanas): Auditoría técnica + implementación completa + documentación = $2,100 (50 % inicio / 50 % entrega).\n2. Iguala posterior opcional: Mantenimiento, 1 informe mensual de métricas y hasta 6 horas de mejoras prioritarias = $550/mes (sin acumulación más allá del mes en curso).`}
            solutionExplanation="Combinar proyecto cerrado con iguala acotada genera flujo de caja inmediato y construye una base recurrente predecible."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Tarifas y Nicho"
            question="¿Por qué dividir tu ingreso anual deseado entre 2,000 horas arroja una tarifa freelance ruinosamente baja?"
            options={[
              "Porque de ~2,000 horas anuales laborales solo unas 1,050–1,200 son facturables tras descontar ventas, gestión, vacaciones y formación, además de impuestos y gastos",
              "Porque los clientes prohíben trabajar más de 10 horas al mes",
              "Porque el freelance no paga impuestos sobre servicios",
              "Porque cobrar por proyecto siempre vale el doble automáticamente"
            ]}
            correctIndex={0}
            explanation="Correcto: calcular sobre horas facturables reales (~1,100 h) más carga fiscal y gastos fijos evita perder dinero."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-05" accentColor="emerald" objective="Seleccionas modelo de precios combinando proyectos cerrados e igualas." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Clientes, Propuestas y Contratos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: prospección directa, llamadas, 3 opciones, contratos y referidos.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="primeros-clientes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Cómo conseguir tus primeros 5 clientes con criterio (red, prospección y plataformas)
          </h2>
          <p>
            El error silencioso de muchos independientes nuevos es pasar semanas retocando su logotipo o publicando en redes sociales con la esperanza pasiva de que alguien escriba pidiendo presupuesto. Tus primeros cinco clientes casi siempre llegan por tres vías directas y medibles: activar tu red profesional cercana (excompañeros, antiguos jefes y proveedores que ya conocen tu seriedad), establecer alianzas de apoyo con pequeñas agencias que sufren picos de carga, y ejecutar prospección directa altamente personalizada.
          </p>
          <p>
            Cuando prospectas en frío con criterio, la matemática juega a tu favor incluso con tasas modestas. Enviar apenas 4 mensajes personalizados al día útil equivale a unos 80 contactos mensuales: con una tasa realista de respuesta del 20 % (16 conversaciones), pasando la mitad a una llamada breve de diagnóstico (8 llamadas) y cerrando alrededor del 30 %, obtienes entre 2 y 3 clientes nuevos al mes sin depender de algoritmos ni pagar comisiones del 15 % a plataformas.
          </p>
          <p>
            La clave que separa un mensaje ignorado de una respuesta amable es aportar observación genuina antes de pedir tiempo. Investigar diez minutos a una empresa de tu nicho y enviarle una observación específica y útil —o un vídeo corto de dos minutos señalando una mejora concreta— demuestra competencia en vivo sin sonar desesperado.
          </p>

          <EditorialTemplateCard
            title="Dos mensajes reales para activar tu red y prospectar en frío sin spam"
            category="Prospección ética"
            accentColor="emerald"
            template={`MODELO A — ACTIVAR RED CERCANA (WhatsApp / LinkedIn / Email):
Hola [Nombre], ¿cómo va todo por [Empresa]?
Te escribo breve porque este trimestre abrí disponibilidad como independiente ayudando a [nicho, ej. marcas ecommerce] con [problema concreto, ej. optimizar velocidad y checkout].
No te escribo para venderte nada a ti, pero si en algún momento escuchas de alguien que necesite una mano fiable con esto, me encantaría que me tuvieras presente. ¡Un abrazo!

MODELO B — PROSPECCIÓN DIRECTA CON VALOR TANGIBLE:
Asunto: Idea rápida para [Nombre de empresa] sobre [fallo visible]

Hola [Nombre],
Estuve revisando [su web / proceso / campaña] porque trabajo con empresas de [sector]. Noté que [observación específica verificable, ej. en móvil el botón de solicitud tarda 6 segundos en aparecer y obliga a rellenar 9 campos].
Grabé un resumen de 2 minutos mostrando cómo simplificarlo para recuperar parte de ese tráfico (sin compromiso): [Enlace o 3 viñetas claras].
Si te sirve de ayuda, perfecto; y si queréis que lo revisemos en 15 minutos esta semana, dime qué día te encaja mejor.
Un saludo,
[Tu nombre]`}
            usageTip="Envía un máximo de 4 a 5 mensajes bien investigados al día en lugar de automatizar cientos de plantillas genéricas. Lleva el seguimiento en una tabla simple con cuatro columnas: Contactado, Respondió, Llamada agendada y Propuesta enviada."
          />

          <MythVsEvidenceCard
            title="Spam masivo frente a prospección investigada"
            mythLabel="Mito o error frecuente"
            myth="Copiar y pegar el mismo mensaje genérico a 500 desconocidos diciendo 'Soy experto en X, ofrezco calidad y buen precio, contrátame'."
            consequence="Terminas en la carpeta de spam con una tasa de respuesta inferior al 1 %, desperdicias semanas y deterioras tu reputación profesional en tu sector."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Activar primero 15–20 contactos que ya confían en tu trabajo y complementar con 4 mensajes diarios personalizados aportando una observación útil concreta."
            explanation="La personalización honesta demuestra que respetas el tiempo del destinatario y prueba tu criterio profesional antes de pedirle una reunión."
            source="Métricas de conversión en prospección B2B consultiva."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Elabora hoy una lista de 15 contactos profesionales que ya conocen tu ética de trabajo y envíales el Modelo A adaptado en tus propias palabras.",
              "Identifica 5 agencias pequeñas o consultoras de tu sector que puedan necesitar apoyo externo en picos de trabajo."
            ]}
            solutionText={`Plan de los próximos 5 días laborables:\n- Día 1 y 2: Contactar a tus 15 conocidos cercanos (7–8 al día) sin presión comercial.\n- Día 3: Investigar 5 agencias complementarias (por ejemplo, si eres desarrollador, agencias de diseño; si eres copywriter, agencias de tráfico).\n- Día 4 y 5: Enviar 4 mensajes personalizados al día con una mejora concreta observada.\nMeta realista de la semana: 3 a 5 conversaciones abiertas y 1–2 llamadas de diagnóstico agendadas.`}
            solutionExplanation="Activar primero a quienes ya conocen tu rigor técnico suele generar las primeras conversaciones serias en menos de siete días."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-06" accentColor="emerald" objective="Ejecutas prospección diaria personalizada y activas tu red con tacto." />

          {/* CAP 7 */}
          <h2 id="llamadas-descubrimiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Llamadas de descubrimiento sin parecer vendedor agresivo
          </h2>
          <p>
            Muchos profesionales técnicos temen las llamadas comerciales porque las imaginan como un monólogo agresivo intentando convencer a alguien reacio. En realidad, una llamada de descubrimiento bien dirigida se parece mucho más a una consulta médica que a un anuncio: un buen médico nunca receta un tratamiento sin hacer primero preguntas claras sobre los síntomas, su duración y su impacto.
          </p>
          <p>
            La regla operativa más eficaz en una reunión de 25 minutos es la proporción 30/70: tú hablas alrededor del 30 % del tiempo —guiando la estructura, haciendo preguntas abiertas y resumiendo lo escuchado— y dejas que el cliente hable el 70 %. Cuanto mejor explica el cliente por qué el problema le cuesta tiempo, dinero o frustración ahora mismo, más claro queda el valor de contratar una solución profesional.
          </p>
          <p>
            Al cerrar la llamada, evita improvisar un precio definitivo sobre la marcha sin revisar el alcance completo. En su lugar, confirma un rango orientativo o pregunta por el presupuesto asignado, valida quién toma la decisión final y acuerda el día exacto en que presentarás tu propuesta formal con opciones claras.
          </p>

          <EditorialTemplateCard
            title="Guion de 5 preguntas clave para tu llamada de descubrimiento (25 min)"
            category="Diagnóstico comercial"
            accentColor="emerald"
            template={`APERTURA TRANQUILA (2 min):
"Gracias por el tiempo, [Nombre]. Mi objetivo hoy es entender bien qué queréis lograr, ver si soy la persona adecuada para ayudaros y, si encajamos, preparar una propuesta clara esta semana."

LAS 5 PREGUNTAS DE DIAGNÓSTICO (18 min):
1. Urgencia real: "¿Qué os llevó a buscar ayuda justo ahora y no hace seis meses?"
2. Éxito medible: "Si dentro de 60 días esto quedó resuelto a la perfección, ¿qué habrá cambiado en vuestro negocio?"
3. Fricciones previas: "¿Qué habéis intentado antes para solucionarlo y por qué no terminó de funcionar?"
4. Plazo y recursos: "¿Tenéis una fecha límite importante y quién del equipo participará dando aprobaciones?"
5. Presupuesto orientativo: "Para diseñar una propuesta realista y no haceros perder tiempo, ¿qué rango de inversión manejáis para este proyecto?"

CIERRE Y SIGUIENTE PASO (5 min):
"Perfecto, resumen rápido de lo que anoté: [3 puntos clave]. Te envío la propuesta el [día] con 3 opciones claras. ¿Dejamos bloqueados 10 minutos el [día + 2] para revisar dudas?"`}
            usageTip="Anota textualmente las frases exactas con las que el cliente describe su problema y sus objetivos. Repetir esas mismas palabras en la primera página de tu propuesta genera una sensación inmediata de comprensión."
          />

          <MythVsEvidenceCard
            title="Presupuestar a ciegas por correo sin diagnóstico previo"
            mythLabel="Mito o error frecuente"
            myth="Recibir un correo breve de tres líneas ('¿Cuánto cobras por hacer una web?') y pasar cuatro horas redactando un presupuesto cerrado sin haber hablado."
            consequence="Aciertas el alcance o el presupuesto real por pura casualidad; en la mayoría de los casos el prospecto desaparece sin responder y pierdes medio día de trabajo."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Compartir un rango orientativo inicial ('Proyectos similares arrancan desde $X') y proponer una llamada de diagnóstico de 15–20 minutos antes de redactar propuesta formal."
            explanation="Una conversación breve filtra curiosos sin presupuesto y te entrega los datos exactos para proponer soluciones alineadas con el retorno del cliente."
            source="Metodologías de venta consultiva para servicios profesionales."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Crea una plantilla fija de notas de llamada con las cinco preguntas de diagnóstico y un espacio para registrar el vocabulario literal del cliente.",
              "Ensaya en voz alta cómo formular la pregunta de presupuesto con tono relajado y natural."
            ]}
            solutionText={`Si el cliente responde "No tenemos presupuesto cerrado, dinos tú", responde con calma:\n"Sin problema. Según lo que me cuentas, proyectos con este alcance suelen moverse entre $1,800 y $3,200 dependiendo de si incluimos [extra A] y [extra B]. ¿Ese orden de magnitud encaja con lo que teníais previsto?"\nEsto evita redactar propuestas fuera de rango.`}
            solutionExplanation="Hablar de rangos económicos con naturalidad y sin disculparte transmite experiencia y ahorra tiempo a ambas partes."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-07" accentColor="emerald" objective="Diagnosticas problemas, urgencia y presupuesto antes de proponer precios." />

          {/* CAP 8 */}
          <h2 id="propuestas-3-opciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FileText className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Propuestas que convierten usando tres opciones y alcance blindado
          </h2>
          <p>
            Cuando entregas un presupuesto con una única cifra —por ejemplo, $2,200—, colocas al cliente frente a una decisión binaria: "¿acepto esto o busco a alguien más barato?". Cuando presentas tres opciones bien diferenciadas (Esencial, Recomendado e Integral), el marco psicológico cambia por completo: la pregunta pasa a ser "¿qué nivel de solución nos conviene más en este momento?".
          </p>
          <p>
            Una propuesta ganadora no necesita veinte páginas corporativas llenas de relleno; tres o cuatro páginas limpias funcionan mucho mejor. La primera página resume el diagnóstico y los objetivos medibles usando las palabras exactas del cliente. La segunda detalla las tres opciones, especificando tanto qué incluye cada nivel como <strong>qué queda explícitamente fuera de alcance</strong>. La tercera fija la inversión, el calendario de hitos, las condiciones de pago y una validez de 15 días naturales.
          </p>
          <p>
            Igual de importante que redactar bien el documento es controlar el seguimiento. Nunca envíes un PDF acompañado de un pasivo "quedo a tu disposición" y desaparezcas. Acuerda desde el envío una fecha breve para resolver dudas y haz un seguimiento amable a los cuatro y a los diez días si no hubo respuesta: los responsables de negocio suelen posponer respuestas por saturación, no por rechazo.
          </p>

          <EditorialTemplateCard
            title="Estructura de propuesta comercial en 3 opciones con exclusiones claras"
            category="Propuesta comercial"
            accentColor="emerald"
            template={`PROPUESTA PARA: [Nombre de Empresa] | VALIDEZ: 15 días naturales

1. DIAGNÓSTICO Y OBJETIVO
Actualmente [resumen del problema en palabras del cliente]. El objetivo de este proyecto es lograr [resultado concreto] en un plazo estimado de [X semanas].

2. OPCIONES DE INVERSIÓN
- OPCIÓN A — ESENCIAL ($1,400):
  Alcance base imprescindible + 1 ronda de revisiones + entrega documentada. Sin soporte posterior.
- OPCIÓN B — RECOMENDADA ($2,200):
  Todo lo de la Opción A + analítica/optimización clave + 2 rondas de revisiones + 30 días de soporte post-entrega.
- OPCIÓN C — INTEGRAL ($3,400):
  Todo lo de la Opción B + formación grabada para el equipo + prioridad de agenda + 60 días de optimización.

3. QUÉ NO INCLUYE ESTE PRESUPUESTO (EXCLUSIONES)
- Redacción de contenidos o licencias de pago de terceros (a cargo del cliente).
- Funcionalidades adicionales solicitadas tras aprobar el alcance (se cotizan mediante orden de cambio).

4. CONDICIONES Y ARRANQUE
50 % de anticipo para reservar fecha en calendario + 50 % previo a la entrega final.`}
            usageTip="Sitúa siempre tu opción preferida en el centro (Opción B) con una relación valor-precio evidente; habitualmente entre el 60 % y el 70 % de los clientes eligen la intermedia y una fracción opta por la integral."
          />

          <MythVsEvidenceCard
            title="Enviar propuestas abiertas sin fecha de validez ni seguimiento"
            mythLabel="Mito o error frecuente"
            myth="Adjuntar un PDF diciendo 'cuando lo veas me avisas' y esperar pasivamente durante semanas por miedo a molestar."
            consequence="Los clientes ocupados pierden tu correo entre decenas de urgencias diarias y alrededor de un tercio de proyectos que sí querían aprobarse se enfrían para siempre."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Incluir siempre una validez de 15 días y pactar una revisión de 10 minutos a las 48–72 horas, más un seguimiento cordial a los 7 días."
            explanation="El seguimiento estructurado y breve demuestra organización profesional, nunca pesadez, y recupera proyectos valiosos que solo estaban pendientes de firma."
            source="Análisis de ciclos de cierre en consultoría y freelancing B2B."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Adapta la plantilla de 3 opciones a tu servicio principal definiendo exactamente qué diferencia a la Opción A, B y C.",
              "Escribe al menos cuatro exclusiones concretas que históricamente te hayan generado trabajo extra no cobrado."
            ]}
            solutionText={`Ejemplo de exclusiones útiles:\n1. Compras de dominios, tipografías, plugins premium o bancos de imágenes.\n2. Cambios de dirección creativa una vez aprobada la fase de boceto/arquitectura.\n3. Traducciones a idiomas adicionales no contemplados inicialmente.\n4. Reuniones presenciales o soporte fuera del horario laboral pactado.`}
            solutionExplanation="Listar exclusiones claras desde la propuesta evita cerca del 80 % de discusiones futuras sobre revisiones y transmite rigor profesional."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-08" accentColor="emerald" objective="Presentas propuestas de tres opciones con alcance claro y seguimiento activo." />

          {/* CAP 9 */}
          <h2 id="contratos-scope-creep" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Contratos simples, anticipos del 50 % y defensa frente al scope creep
          </h2>
          <p>
            Muchos independientes evitan enviar contratos porque temen parecer desconfiados o burocráticos. La realidad es exactamente la contraria: un acuerdo claro de dos páginas redactado en lenguaje comprensible protege a ambas partes y transmite profesionalismo serio. El cliente obtiene certeza sobre qué recibirá y cuándo; tú proteges tu agenda, tus hitos de cobro y tus derechos sobre el trabajo hasta recibir el pago completo.
          </p>
          <p>
            Cinco cláusulas bastan para blindar la mayoría de proyectos freelance: entregables específicos con un máximo de dos rondas de revisiones, calendario de pagos con anticipo del 40–50 % antes de abrir el primer archivo, cláusula de pausa (si el cliente tarda más de 15 días en enviar materiales o feedback, las fechas se reprograman según disponibilidad), proceso de orden de cambio para extras y transferencia de propiedad intelectual únicamente tras liquidar el 100 % acordado.
          </p>
          <p>
            El deslizamiento de alcance o <em>scope creep</em> rara vez ocurre por malicia del cliente; casi siempre surge de ideas entusiastas a mitad del proyecto ("ya que estás, ¿podemos añadir también esta sección?"). Gestionarlo sin fricción consiste en validar la idea con entusiasmo y recordar el mecanismo acordado de orden de cambio antes de invertir una sola hora adicional.
          </p>

          <ProtocolCard
            title="Protocolo de onboarding y arranque blindado de cliente"
            subtitle="Cinco pasos obligatorios antes de iniciar la primera hora de producción"
            duration="15 a 30 minutos"
            intensity="Estándar profesional"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Recibir propuesta aceptada y contrato breve firmado",
                detail: "Incluye entregables cerrados, límite de revisiones, exclusiones, cláusula de pausa y cesión de derechos condicionada al pago final."
              },
              {
                label: "Confirmar el ingreso efectivo del anticipo (40–50 %) en tu cuenta",
                detail: "La fecha de inicio en tu calendario se activa el día en que el pago queda liquidado, no el día de la aprobación verbal.",
                cue: "Los clientes serios asumen el anticipo con total naturalidad."
              },
              {
                label: "Enviar cuestionario de briefing y recopilar todos los accesos",
                detail: "Pide en una sola lista contraseñas, guías de marca, textos y responsables de aprobación para evitar bloqueos a mitad de semana."
              },
              {
                label: "Confirmar calendario de hitos y canal único de comunicación",
                detail: "Define si los avisos van por correo o herramienta de proyecto (evitando instrucciones dispersas por notas de voz) y agenda los hitos de revisión."
              },
              {
                label: "Programar tu primer reporte semanal de viernes",
                detail: "Avisa al cliente que cada viernes recibirá un resumen conciso de avances, siguientes pasos y pendientes."
              }
            ]}
            note="Un arranque ordenado previene la gran mayoría de malentendidos y retrasos durante la ejecución."
          />

          <EditorialTemplateCard
            title="Cláusula anti-scope-creep y guion amable de Orden de Cambio"
            category="Contratos y alcance"
            accentColor="emerald"
            template={`CLÁUSULA BREVE PARA CONTRATO (revisar con asesor legal local):
"Alcance y ampliaciones: El presupuesto cubre exclusivamente los entregables descritos en el Anexo A y hasta dos (2) rondas consolidadas de revisión. Cualquier solicitud adicional, cambio de alcance o nueva funcionalidad posterior a la aprobación inicial se valorará mediante una Orden de Cambio escrita indicando coste y ajuste de plazo antes de su ejecución. Si el cliente demora más de 15 días naturales en entregar materiales o aprobaciones, el calendario restante se reprogramará según disponibilidad."

GUION AMABLE ANTE UN EXTRA FUERA DE ALCANCE:
"¡Qué buena idea añadir [función/sección extra]! Va a aportar mucho al proyecto. Como no estaba contemplada en el alcance original que aprobamos, tengo dos opciones muy fáciles:
1) Terminamos primero la fase actual en fecha y la sumamos justo después como fase 2; o
2) La incorporamos ya mismo mediante una orden de cambio de $[importe] ajustando la entrega final al [nueva fecha].
¿Cuál prefieres que activemos?"`}
            usageTip="Ofrecer siempre dos caminos constructivos (posponer a fase 2 o aprobar orden de cambio) elimina cualquier sensación de confrontación y deja la decisión en manos del cliente."
          />

          <MythVsEvidenceCard
            title="Empezar a producir antes de firmar contrato y cobrar anticipo"
            mythLabel="Mito o error frecuente"
            myth="Comenzar a trabajar esa misma tarde 'para demostrar buena voluntad mientras administración tramita el pago la semana próxima'."
            consequence="Si el proyecto se congela por cambios internos del cliente o surge un desacuerdo, has invertido semanas enteras sin respaldo jurídico ni compensación."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Mantener como regla invariable que la reserva de fechas y el trabajo comienzan únicamente tras recibir firma y anticipo en cuenta bancaria."
            explanation="El anticipo filtra clientes indecisos y valida que el proyecto tiene prioridad y presupuesto real aprobado."
            source="Estándares contractuales de asociaciones profesionales de diseño y consultoría."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Prepara el borrador de tu contrato corto de servicios (con revisión de un asesor legal de tu país) incorporando las cinco cláusulas clave.",
              "Guarda el guion de Orden de Cambio en tus respuestas rápidas de correo para usarlo sin dudar la próxima vez que surja un extra."
            ]}
            solutionText={`Checklist mínimo de tu contrato base:\n1. Datos fiscales completos de ambas partes.\n2. Descripción exacta de entregables y exclusiones + límite de 2 rondas de cambios.\n3. Importe total, anticipo 50 %, pago final previo a entrega de archivos editables/código.\n4. Cláusula de pausa por retrasos del cliente (>15 días) y gastos por cancelación anticipada.\n5. Transferencia de propiedad intelectual al completarse el 100 % del pago.`}
            solutionExplanation="Tener tu plantilla contractual lista reduce el arranque de cada nuevo cliente a cinco minutos y protege tu flujo de caja."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-09" accentColor="emerald" objective="Blindas plazos, anticipos y límites de revisiones con contratos claros." />

          {/* CAP 10 */}
          <h2 id="comunicacion-referidos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Comunicación de cliente, entregas impecables y motor de referidos
          </h2>
          <p>
            La mayoría de profesionales independientes subestiman cuánto valoran los clientes la tranquilidad comunicativa. Cuando un cliente tiene que escribirte el jueves por la tarde preguntando "¿cómo va todo?", ya empezó a perder confianza aunque tu trabajo técnico sea brillante. Invertir cinco minutos cada viernes en enviar un resumen proactivo de tres puntos elimina la incertidumbre y te sitúa automáticamente en el grupo reducido de proveedores con los que da gusto trabajar.
          </p>
          <p>
            La misma lógica aplica cuando aparece un obstáculo técnico o un retraso inevitable. Desaparecer en silencio esperando resolverlo a última hora destruye la relación comercial; avisar con cuatro o cinco días de antelación explicando el bloqueo y proponiendo dos alternativas concretas refuerza la confianza porque demuestra control y transparencia.
          </p>
          <p>
            Un proyecto bien comunicado y entregado con una guía clara de cierre alimenta tu canal comercial más rentable: los referidos activos. El momento óptimo para pedir testimonio y recomendación no es tres meses después, sino entre siete y diez días tras celebrar un hito exitoso, cuando la satisfacción está fresca y el cliente recuerda con claridad el alivio que le aportaste.
          </p>

          <EditorialTemplateCard
            title="Plantilla de reporte semanal de viernes y solicitud natural de referidos"
            category="Retención y referidos"
            accentColor="emerald"
            template={`REPORTE SEMANAL DE VIERNES (60 segundos):
Asunto: Avance semanal — [Nombre del proyecto]

Hola [Cliente], te comparto el resumen rápido de esta semana:
- Completado: [Hito entregado + enlace directo para revisar]
- Próxima semana: [Siguiente bloque de trabajo previsto]
- Necesitamos de ti: [Aprobación o archivo concreto antes del martes para mantener fecha]
¡Buen fin de semana!

SOLICITUD DE TESTIMONIO Y REFERIDO (7–10 días tras entrega exitosa):
Hola [Cliente], me alegra muchísimo ver que [resultado o entrega] ya está funcionando tan bien.
Estoy documentando este proyecto para mi portafolio: ¿te importaría compartir en 2–3 líneas qué te resultó más útil de trabajar juntos?
Además, el mes próximo tengo espacio para 1 nuevo proyecto similar. Si conoces a algún colega en [sector] al que le venga bien resolver [problema], te agradecería mucho que nos pusieras en contacto.`}
            usageTip="Bloquea cada viernes de 16:00 a 16:20 exclusivamente para enviar estos reportes a todos tus clientes activos. Evitarás correos urgentes durante el fin de semana y multiplicarás renovaciones."
          />

          <MythVsEvidenceCard
            title="Trabajar en silencio ante un retraso o incidencia"
            mythLabel="Mito o error frecuente"
            myth="Guardar silencio durante días cuando surge un bloqueo técnico esperando llegar a tiempo de milagro el día de la entrega."
            consequence="El cliente se entera tarde cuando ya no tiene margen de maniobra, lo que rompe su confianza mucho más por la falta de aviso que por el retraso en sí."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Enviar reportes cortos semanales fijos y comunicar cualquier desviación con al menos 4–5 días de margen proponiendo dos salidas prácticas."
            explanation="La previsibilidad y la comunicación proactiva diferencian al proveedor estratégico del freelance improvisado."
            source="Principios de gestión de cuentas y satisfacción de clientes en consultoría."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Programa hoy un recordatorio recurrente todos los viernes para enviar el reporte semanal de 3 líneas a tus clientes actuales.",
              "Identifica dos clientes anteriores satisfechos y envíales esta semana una nota amable pidiendo un breve testimonio orientado a resultados."
            ]}
            solutionText={`Cómo facilitar que el cliente escriba un gran testimonio en 2 minutos (envía 3 preguntas breves):\n1. ¿Cuál era el principal problema antes de empezar?\n2. ¿Qué fue lo que más valoraste del proceso de trabajo?\n3. ¿Qué resultado o tranquilidad concreta notaste tras la entrega?`}
            solutionExplanation="Hacer tres preguntas concretas elimina la página en blanco del cliente y produce testimonios específicos que ayudan a cerrar futuras ventas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Clientes y Contratos"
            question="¿Cómo manejas profesionalmente a un cliente que pide varias funciones nuevas no contempladas tras aprobar el presupuesto inicial?"
            options={[
              "Agradeciendo la idea y presentando una Orden de Cambio con su coste y ajuste de plazo antes de ejecutarla",
              "Haciéndolas gratis en silencio para no incomodar nunca",
              "Abandonando el proyecto sin explicar el motivo",
              "Cambiando el precio completo sin previo aviso en la factura final"
            ]}
            correctIndex={0}
            explanation="Correcto: gestionar extras mediante órdenes de cambio transparentes protege márgenes y relación comercial."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-10" accentColor="emerald" objective="Construyes confianza con reportes proactivos y obtienes referidos constantes." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Estabilidad Financiera y Escala</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: sueldo fijo propio, agenda sostenible, subir tarifas y productizar.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="finanzas-variables" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 11. Finanzas con ingresos variables: sueldo fijo propio y colchón de 6 meses
          </h2>
          <p>
            Facturar $5,200 en marzo y $1,400 en abril no es un problema financiero en sí mismo; se convierte en una fuente constante de ansiedad únicamente si adaptas tu estilo de vida a los meses pico. La arquitectura financiera que estabiliza cualquier carrera independiente consiste en colocar un amortiguador entre tu facturación comercial y tu economía doméstica: pagarte un <strong>sueldo fijo mensual estable</strong> cada día 1 desde tu cuenta de negocio.
          </p>
          <p>
            Para que ese sueldo propio funcione sin sobresaltos, separa físicamente tu dinero en tres compartimentos. La cuenta principal de negocio recibe todos los cobros y paga tus gastos profesionales fijos, acumulando el exceso de los meses fuertes hasta construir un colchón operativo de 3 a 6 meses de tu sueldo. En cuanto entra cada factura, transfieres automáticamente el porcentaje fiscal a tu subcuenta intocable de impuestos. Finalmente, el día 1 de cada mes transfieres siempre la misma cantidad a tu cuenta personal.
          </p>
          <p>
            Esta disciplina produce dos efectos inmediatos: tu presupuesto doméstico vuelve a ser tan predecible como el de una nómina tradicional, y el excedente acumulado en la cuenta del negocio te permite cobrar vacaciones, absorber bajas médicas o repartirte un bono semestral sin poner en riesgo ningún pago trimestral.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Cuenta bancaria</th>
                  <th className="p-4 font-bold">Qué entra / sale</th>
                  <th className="p-4 font-bold">Regla operativa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">1. Cuenta Negocio (Ingresos)</td>
                  <td className="p-4 text-slate-700">Todos los cobros + gastos software</td>
                  <td className="p-4 text-slate-700">Mantiene colchón de 3–6 meses de sueldo fijo</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Subcuenta Impuestos</td>
                  <td className="p-4 text-slate-700">25–30 % de cada factura cobrada</td>
                  <td className="p-4 text-slate-700">Intocable excepto para pagar declaraciones fiscales</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Cuenta Personal (Sueldo)</td>
                  <td className="p-4 text-slate-700">Transferencia fija día 1 de cada mes</td>
                  <td className="p-4 text-slate-700">Estabiliza tu presupuesto familiar 50/30/20</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Fórmula del Sueldo Propio Seguro (suavizador de ingresos variables)"
            formula="Sueldo Mensual Fijo = Promedio Facturación Bruta (últimos 6 meses) × 0.55"
            accentColor="emerald"
            variables={[
              { symbol: "Promedio 6M", label: "Media de tus cobros netos de IVA en los últimos 6 meses" },
              { symbol: "× 0.55", label: "Reserva ~28–30 % para impuestos y ~15–17 % para gastos y colchón del negocio" }
            ]}
            example={{
              title: "Estabilización de seis meses con ingresos irregulares",
              inputs: [
                "Cobros 6 meses: $4,200, $1,800, $3,900, $5,100, $2,100, $3,600",
                "Total semestral: $20,700",
                "Promedio mensual: $3,450"
              ],
              calculation: "Apartado impuestos (28 %): ~$966/mes\nGastos y colchón operativo (17 %): ~$586/mes\nSueldo propio fijo mensual (55 %): $3,450 × 0.55 = $1,898/mes",
              result: "Te transfieres $1,900 fijos cada día 1, tanto en el mes de $5,100 como en el de $1,800"
            }}
            takeaway="Solo revisa al alza tu sueldo fijo propio cuando lleves al menos 6 meses seguidos con un colchón superior a 3 sueldos en la cuenta operativa."
          />

          <MythVsEvidenceCard
            title="Subir gastos fijos tras dos meses excepcionales"
            mythLabel="Mito o error frecuente"
            myth="Facturar $6,000 dos meses seguidos y comprometerte inmediatamente con un alquiler o coche financiado asumiendo que ese será tu nuevo mínimo."
            consequence="En cuanto llegan dos meses de estacionalidad baja o un cliente retrasa el pago, entras en estrés agudo de liquidez y quemas ahorros personales."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Mantener estable tu sueldo propio mensual y ajustar tu nivel de gasto solo tras validar 6 a 12 meses sostenidos de facturación y colchón operativo."
            explanation="El sueldo fijo actúa como un amortiguador que aísla tu tranquilidad familiar de la volatilidad natural de los proyectos."
            source="Principios de tesorería para profesionales independientes (Profit First / gestión de caja Pyme)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Define la cifra mínima mensual fija que necesita tu cuenta personal y compárala contra tu colchón actual en la cuenta de negocio.",
              "Calcula el peso porcentual de tu cliente más grande sobre tu facturación total para comprobar si supera el límite sano del 45 %."
            ]}
            solutionText={`Regla anti-dependencia:\nPeso máximo de un cliente = (Facturación de tu mayor cliente ÷ Facturación total mensual) × 100.\n- ≤ 40 %: Cartera diversificada y resistente.\n- 41 % a 60 %: Riesgo moderado; prioriza incorporar 1–2 clientes medianos.\n- > 60 %: Dependencia alta ('falso empleado'); acelera prospección antes de que ese cliente recorte presupuesto.`}
            solutionExplanation="Dormir tranquilo en meses flojos y no depender de una única empresa te devuelve el control real de tu carrera independiente."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-11" accentColor="emerald" objective="Transformas ingresos irregulares en un sueldo personal predecible y estable." />

          {/* CAP 12 */}
          <h2 id="agenda-sin-burnout" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Gestión de agenda, múltiples clientes y prevención del agotamiento
          </h2>
          <p>
            Sin un horario impuesto desde fuera ni un responsable que mida tu carga, es sorprendentemente fácil caer en dos extremos dañinos: trabajar domingos por ansiedad ante entregas superpuestas, o vivir atrapado en el temido <strong>ciclo festín o hambruna</strong>. Ese ciclo ocurre cuando consigues dos proyectos grandes, abandonas por completo la prospección durante ocho semanas para entregarlos, terminas agotado y descubres el lunes siguiente que tu calendario está vacío.
          </p>
          <p>
            Romper ese vaivén exige una única norma de hierro: ninguna semana del año puede terminar con cero horas dedicadas a visibilidad, seguimiento comercial o cultivo de relaciones, incluso cuando estés al 100 % de capacidad de producción. Los contactos que cuidas hoy maduran en cuatro a ocho semanas, justo cuando terminarán tus proyectos actuales.
          </p>
          <p>
            Controlar tu capacidad semanal con honestidad también eleva tu posicionamiento. Cuando llevas un registro claro de cuántas horas facturables reales caben en tu semana (generalmente 22 a 26), dejas de prometer entregas imposibles para el viernes y empiezas a responder con serenidad: "Mi agenda actual está completa hasta el día 15; puedo reservar tu inicio para el lunes 18 con el anticipo". Lejos de ahuyentar buenos clientes, una agenda ordenada aumenta la confianza en tu trabajo.
          </p>

          <ProtocolCard
            title="Rutina semanal anti-burnout y anti-hambruna (40 horas reales)"
            subtitle="Arquitectura de bloques fijos para equilibrar entregas, ventas y descanso"
            duration="Semana tipo (L–V)"
            intensity="Sostenible a largo plazo"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Bloques de producción profunda (22–24 h/semana)",
                detail: "Asigna mañanas de lunes a viernes para el trabajo técnico que genera facturación directa, sin notificaciones ni reuniones improvisadas.",
                cue: "Nunca superes tu techo semanal real al comprometer fechas."
              },
              {
                label: "Dos bloques sagrados de prospección y pipeline (4–6 h/semana)",
                detail: "Por ejemplo, martes y jueves de 09:00 a 10:30 antes de abrir tareas de clientes: seguimiento de propuestas, contactos diarios y actualización de casos."
              },
              {
                label: "Ventana agrupada de llamadas y correos (4–5 h/semana)",
                detail: "Concentra llamadas de descubrimiento y revisiones en dos tardes concretas (ej. martes y miércoles tarde) para proteger tu concentración el resto de la semana."
              },
              {
                label: "Cierre administrativo y reporte de viernes (2–3 h/semana)",
                detail: "Viernes por la tarde: archivar facturas de la semana, conciliar cobros, enviar reportes de 3 líneas a clientes y revisar tu capacidad del mes siguiente."
              }
            ]}
            note="Reserva en enero al menos 3 a 4 semanas de descanso al año y avisa a tus clientes recurrentes con 30 días de antelación."
          />

          <MythVsEvidenceCard
            title="Aceptar todos los proyectos urgentes a la vez por miedo a decir no"
            mythLabel="Mito o error frecuente"
            myth="Decir que sí a tres entregas urgentes simultáneas para la misma semana pensando que rechazar un encargo te hará perder dinero."
            consequence="Trabajas madrugadas, cae la calidad de tu entrega, incumples plazos y desgastas tanto tu salud como la recomendación futura de tres clientes a la vez."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Llevar un control visual de capacidad semanal máxima (≤ 25 h facturables) y ofrecer fechas realistas de arranque ('tengo hueco a partir del lunes 18') o recargo explícito por urgencia."
            explanation="Decir con serenidad cuándo tienes disponibilidad real demuestra demanda genuina y protege la calidad que hace que te vuelvan a contratar."
            source="Principios de gestión de capacidad en estudios independientes."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Bloquea ahora en tu calendario dos sesiones fijas de 90 minutos semanales dedicadas exclusivamente a prospección y seguimiento comercial.",
              "Suma las horas semanales comprometidas de tus proyectos activos y comprueba cuántas horas libres reales te quedan sobre un techo de 24 horas facturables."
            ]}
            solutionText={`Cálculo rápido de capacidad semanal:\nTecho facturable sano: 24 horas/semana.\nProyectos activos actuales: Cliente A (10 h) + Cliente B (8 h) + Cliente C (4 h) = 22 horas comprometidas.\nMargen disponible real: 2 horas/semana → Agenda cerrada para nuevos proyectos grandes hasta liberar al Cliente B; solo acepta reservas con fecha de inicio futura.`}
            solutionExplanation="Lo que se agenda primero antes del ruido diario sí se cumple, y conocer tus horas libres reales te impide sobrevender tu semana."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-12" accentColor="emerald" objective="Proteges bloques de prospección continua y límites sanos de capacidad." />

          {/* CAP 13 */}
          <h2 id="subir-tarifas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Cuándo y cómo subir tarifas con clientes nuevos y actuales
          </h2>
          <p>
            Existe un indicador inequívoco de que estás cobrando por debajo de tu valor de mercado: si ocho o nueve de cada diez propuestas que envías se aprueban al instante sin una sola pregunta sobre el precio, tus tarifas son demasiado bajas. Una tasa de cierre sana en servicios profesionales especializados suele situarse entre el 30 % y el 50 %; si nadie objeta nunca tu inversión, estás financiando el margen de tus clientes con tu propio tiempo.
          </p>
          <p>
            Subir tarifas tiene un efecto multiplicador que a menudo sorprende cuando se calcula en papel. Aumentar tu precio un 25 % no solo compensa perder uno de cada cinco clientes sensibles al precio: te permite facturar incluso más dinero trabajando quince horas menos al mes. Esas horas recuperadas puedes invertirlas en profundizar tu especialización, mejorar resultados o disfrutar de mejor calidad de vida.
          </p>
          <p>
            La estrategia más limpia distingue dos ritmos distintos. Con <strong>clientes nuevos</strong> aplicas la tarifa actualizada desde el primer presupuesto cada vez que llenas tu agenda o acumulas tres nuevos casos de éxito. Con <strong>clientes recurrentes antiguos</strong> comunicas el ajuste anual con 30 a 45 días de preaviso, resumiendo el valor aportado, explicando la fecha de entrada en vigor y ofreciendo la opción de ajustar el alcance si su presupuesto anual ya está cerrado.
          </p>

          <FormulaCard
            title="Efecto matemático de subir tus tarifas un 25 %"
            formula="Ingreso Mensual = Tarifa Efectiva × Horas Facturadas"
            accentColor="emerald"
            variables={[
              { symbol: "Escenario A", label: "Tarifa $40/h trabajando 100 horas facturables al mes" },
              { symbol: "Escenario B", label: "Tarifa $50/h (+25 %) trabajando solo 85 horas facturables al mes" }
            ]}
            example={{
              title: "Facturar más dinero trabajando 15 horas menos cada mes",
              inputs: ["Antes: $40/h × 100 h", "Después: $50/h × 85 h (−15 % horas)"],
              calculation: "Antes: $40 × 100 h = $4,000 brutos/mes (agenda saturada)\nDespués: $50 × 85 h = $4,250 brutos/mes (+$250 extra y 15 horas libres recuperadas cada mes)",
              result: "+$250/mes adicionales trabajando casi 2 jornadas completas menos"
            }}
            takeaway="No necesitas convencer a todos tus clientes actuales para ganar más; subir tarifas reemplaza trabajo de bajo margen por proyectos sostenibles."
          />

          <EditorialTemplateCard
            title="Correo profesional de actualización anual de tarifas (preaviso 45 días)"
            category="Actualización de precios"
            accentColor="emerald"
            template={`Asunto: Actualización de tarifas a partir del [Fecha + 45 días]

Hola [Nombre],
Antes de nada, gracias por la confianza durante estos últimos [X meses / años]; ha sido un placer trabajar juntos en [logro concreto 1 y logro concreto 2].

Te escribo con tiempo para avisarte de que, a partir del [Fecha], actualizaré mis tarifas estándar para reflejar la evolución del servicio y la demanda actual de agenda. En tu caso, la nueva cuota/tarifa pasará de $[Tarifa actual] a $[Nueva tarifa].

Hasta el [Fecha anterior] mantendremos sin cambios las condiciones actuales. Si tu presupuesto de este año está cerrado en la cifra anterior, podemos revisar juntos el alcance mensual para mantener la misma inversión ajustando entregables.

¿Te parece si lo confirmamos en nuestra próxima revisión?
Un saludo cordial,
[Tu nombre]`}
            usageTip="Envía este correo siempre con 30 a 45 días de antelación y justo después de un trimestre con entregas sólidas, nunca en medio de una incidencia sin resolver."
          />

          <MythVsEvidenceCard
            title="Subir precios de golpe y sin preaviso a clientes fieles"
            mythLabel="Mito o error frecuente"
            myth="Mandar la factura de este mes con un 30 % de incremento sin haberlo conversado antes, o no subir tarifas jamás durante cuatro años por miedo al rechazo."
            consequence="El ajuste por sorpresa genera enfado innecesario en clientes leales; no actualizar precios nunca hace que la inflación erosione tu poder adquisitivo año tras año."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Estrenar tarifas nuevas con clientes entrantes y comunicar a clientes recurrentes una revisión anual transparente con 30–45 días de margen y opción de ajustar alcance."
            explanation="El preaviso respetuoso ofrece dignidad y previsibilidad a tu cliente, logrando una aceptación muy alta sin dañar la relación."
            source="Prácticas de gestión de tarifas en consultoría independiente."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Revisa tus últimas 10 propuestas enviadas: calcula tu tasa de aprobación para diagnosticar si tus precios están demasiado bajos.",
              "Adapta el correo de actualización de tarifas fijando una fecha concreta para tu próxima revisión anual."
            ]}
            solutionText={`Diagnóstico rápido por tasa de cierre:\n- Tasa > 75 %: Estás cobrando por debajo de tu valor; sube un 15–25 % en tus próximos 3 presupuestos nuevos.\n- Tasa 30 %–55 %: Zona sana de equilibrio entre valor percibido y precio.\n- Tasa < 20 %: Revisa antes el diagnóstico en llamada, la calidad de prospectos o la claridad de tus casos de estudio.`}
            solutionExplanation="Tratar tus tarifas con indicadores objetivos elimina el miedo subjetivo a actualizarlas cada año."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-13" accentColor="emerald" objective="Escalas tus precios progresivamente sin perder clientes clave." />

          {/* CAP 14 */}
          <h2 id="servicios-productizados" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Escalar con cabeza: servicios productizados frente a contratar estructura
          </h2>
          <p>
            Cuando alcanzas tu techo de horas facturables y ya has subido tus tarifas varias veces, suele aparecer una trampa de ego muy frecuente: pensar que el único paso lógico es abrir una agencia tradicional con oficina y varias nóminas fijas. Antes de multiplicar tus gastos estructurales y pasar cuarenta horas semanales gestionando personal, nóminas y ventas urgentes, analiza una ruta mucho más rentable y ágil: el <strong>servicio productizado</strong>.
          </p>
          <p>
            Productizar un servicio consiste en tomar el problema que ya resolviste con éxito cinco o diez veces y empaquetarlo con alcance idéntico, precio transparente, plazo fijo y procesos internos documentados (checklists, plantillas reutilizables y guías de onboarding). Al estandarizar todo lo repetible sin perder calidad, un proyecto que antes exigía veinticinco horas artesanales pasa a ejecutarse en diez o doce horas con menos errores y un margen neto del 65 % al 75 %.
          </p>
          <p>
            Si más adelante decides apoyarte en otros profesionales, colabora primero con especialistas externos por proyecto concreto antes de asumir costes fijos permanentes. En negocios de servicios, el indicador que de verdad transforma tu libertad no es cuánto facturas en bruto ni cuántas personas aparecen en tu organigrama, sino el margen neto que conservas por cada hora de estrés y dedicación.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Ruta de crecimiento</th>
                  <th className="p-4 font-bold">Complejidad operativa</th>
                  <th className="p-4 font-bold">Margen neto típico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Especialista de alta tarifa</td>
                  <td className="p-4 text-slate-700">Muy baja (1 persona, pocos clientes)</td>
                  <td className="p-4 text-emerald-700 font-semibold">75–85 %</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Servicio productizado + SOPs</td>
                  <td className="p-4 text-slate-700">Media (alcance repetido, apoyo puntual)</td>
                  <td className="p-4 text-emerald-700 font-semibold">65–75 %</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Agencia tradicional con nóminas</td>
                  <td className="p-4 text-slate-700">Alta (gestión RRHH, ventas constantes)</td>
                  <td className="p-4 text-amber-700 font-semibold">15–30 %</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ScenarioCompareCard
            title="Servicio productizado frente a agencia con estructura fija"
            subtitle="Comparativa de esfuerzo directivo, riesgo de costes y beneficio neto real"
            accentColor="emerald"
            scenarios={[
              {
                label: "Servicio productizado",
                badge: "Alto margen y agilidad",
                tone: "emerald",
                metrics: [
                  { label: "Facturación mensual", value: "$8,000 (4 packs × $2,000)" },
                  { label: "Costes fijos mes", value: "~$1,200 (herramientas + apoyo puntual)" },
                  { label: "Margen operativo", value: "~$6,800 (85 %)" }
                ],
                summary: "Alcance cerrado, entregas predecibles en plazos fijos y mínima sobrecarga administrativa."
              },
              {
                label: "Agencia tradicional pequeña",
                badge: "Alta carga fija",
                tone: "amber",
                metrics: [
                  { label: "Facturación mensual", value: "$22,000" },
                  { label: "Nóminas y costes fijos", value: "~$16,500 obligatorios cada mes" },
                  { label: "Margen operativo", value: "~$5,500 (25 %)" }
                ],
                summary: "Facturas casi el triple en bruto, pero conservas menos margen neto con mucho mayor riesgo comercial cada mes."
              }
            ]}
            takeaway="Escala primero tus tarifas y tus procesos documentados; contrata estructura fija únicamente cuando el volumen recurrente y tu vocación gestora lo justifiquen."
          />

          <MythVsEvidenceCard
            title="Montar una agencia con nóminas fijas por apariencia o ego"
            mythLabel="Mito o error frecuente"
            myth="Contratar a tres empleados fijos en cuanto llegan dos trimestres buenos para 'parecer una empresa más grande', sin tener procesos documentados ni ingresos recurrentes asegurados."
            consequence="Dejas de ejercer el oficio técnico que disfrutas para pasar tu semana entera apagando incendios de ventas para cubrir nóminas cada día 30."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Estandarizar primero tus servicios más repetidos en paquetes productizados con SOPs claros y apoyarte en colaboradores independientes por proyecto cuando haya picos."
            explanation="El beneficio neto sostenible y el control sobre tu agenda importan siempre mucho más que la facturación bruta aparente."
            source="Análisis financiero de microagencias y modelos productizados (Productize / benchmarking de agencias)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Identifica qué parte de tu trabajo se repite de forma casi idéntica en cada cliente y diseña su versión productizada con 4 entregables exactos, plazo fijo y precio público.",
              "Anota qué 3 plantillas o listas de verificación reducirían tu tiempo de entrega un 40 % manteniendo o mejorando la calidad."
            ]}
            solutionText={`Ejemplo de servicio productizado:\n- Nombre: "Sprint de Optimización de Conversión y Velocidad en 7 días".\n- Precio cerrado: $1,200 (pago único previo al inicio).\n- 4 Entregables fijos: 1) Auditoría en vídeo de 15 min, 2) Optimización técnica de velocidad móvil, 3) Simplificación del formulario/checkout, 4) Informe antes/después con métricas.\n- Plantillas internas: Checklist técnico de 25 puntos + cuestionario automático de accesos + plantilla de informe final.`}
            solutionExplanation="A los clientes les encanta comprar claridad: saber exactamente qué incluye el paquete, cuánto cuesta y qué día exacto lo reciben."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Estabilidad y Escala"
            question="¿Cuál es la mejor defensa contra el estrés del 'ciclo festín o hambruna' en ingresos variables freelance?"
            options={[
              "Pagarte un sueldo fijo mensual estable desde tu cuenta de negocio manteniendo colchón de reserva y bloquear tiempo semanal fijo para prospección aunque estés ocupado",
              "Gastar el 100 % de lo facturado en meses altos sin apartar impuestos",
              "Dejar de buscar clientes durante tres meses cada vez que firmas un proyecto",
              "Trabajar exclusivamente con un solo cliente grande"
            ]}
            correctIndex={0}
            explanation="Correcto: combinar sueldo fijo propio, apartado fiscal automático y prospección constante estabiliza toda tu actividad."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-14" accentColor="emerald" objective="Aumentas margen mediante estandarización productizada sin inflar estructura." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Hoja de Ruta 90 Días</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: secuencia práctica para consolidar cartera y flujo predecible.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="plan-90-dias-freelance" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Plan operativo de 90 días para estabilizar tu carrera independiente
          </h2>
          <p>
            Consolidar una carrera independiente rentable rara vez depende de un golpe de suerte viral ni de tener la web más sofisticada del mercado. Depende de ejecutar con constancia acciones controlables durante noventa días consecutivos: definir una oferta clara, abrir conversaciones reales cada semana, diagnosticar antes de presupuestar, cobrar anticipos y cuidar cada entrega como si de ella dependieran tus próximos tres clientes.
          </p>
          <p>
            Dividir el trimestre en tres fases de treinta días evita la parálisis por perfeccionismo. El primer mes construye cimientos y tracción inicial (nicho, dos casos de estudio, tarifa mínima real, aviso a tu red y primeras prospecciones). El segundo mes afina el sistema comercial y contractual (llamadas de diagnóstico, propuestas de tres opciones, anticipo del 50 % y cuentas bancarias separadas). El tercer mes instala la estabilidad a largo plazo (reportes de viernes, motor de referidos, control de capacidad y primera revisión de tarifas).
          </p>
          <p>
            Mide tu progreso por indicadores que dependan exclusivamente de ti —mensajes personalizados enviados, seguimientos hechos, reportes entregados a tiempo— y no únicamente por respuestas ajenas. Cuando cumples tus hábitos comerciales cada semana, los ingresos dejan de ser una lotería y se convierten en la consecuencia natural de tu sistema.
          </p>

          <ProtocolCard
            title="Hoja de ruta operativa 30–60–90 días para freelancers"
            subtitle="Secuencia accionable para pasar de ingresos inciertos a un flujo estable"
            duration="12 semanas"
            intensity="Enfoque progresivo"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Días 1–30: Cimientos, oferta y primeras conversaciones",
                detail: "Define tu frase de nicho, publica 2 casos de estudio orientados a resultados, calcula tu tarifa mínima viable, avisa a 15–20 contactos de tu red y envía 60 prospecciones personalizadas.",
                cue: "Objetivo del mes 1: validar interés real y agendar tus primeras 4–6 llamadas de diagnóstico."
              },
              {
                label: "Días 31–60: Cierre profesional, contratos y flujo bancario",
                detail: "Presenta propuestas en 3 opciones con exclusiones claras, activa tu contrato base con anticipo del 50 % y abre tu sistema de 3 cuentas con apartado fiscal automático.",
                cue: "Objetivo del mes 2: cerrar 2–3 clientes bien presupuestados sin regalar alcance."
              },
              {
                label: "Días 61–90: Entregas impecables, referidos y ritmo sostenible",
                detail: "Envía reportes breves cada viernes, pide testimonios y referidos tras cada hito exitoso, fija tu sueldo propio mensual y protege 4 horas semanales de prospección.",
                cue: "Objetivo del mes 3: cartera diversificada, primeras igualas o pack productizado y agenda bajo control."
              }
            ]}
            note="Revisa tus métricas cada último viernes de mes: tasa de respuesta, tasa de cierre, tarifa efectiva real y porcentaje de concentración por cliente."
          />

          <MythVsEvidenceCard
            title="Medir productividad por horas frente a la pantalla en vez de conversaciones"
            mythLabel="Mito o error frecuente"
            myth="Pasar tres semanas cambiando tipografías, colores y animaciones de tu web personal mientras enviaste cero mensajes a posibles clientes."
            consequence="Sientes cansancio de haber trabajado mucho, pero tu facturación sigue en cero porque confundiste actividad estética interna con validación comercial."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Priorizar cada mañana las acciones que generan conversaciones e ingresos reales (prospección, seguimientos, entregas y testimonios) antes de pulir detalles cosméticos."
            explanation="Una página sencilla con un posicionamiento claro y cuatro contactos diarios bien investigados produce infinitamente más clientes que el portafolio más premiado escondido."
            source="Principios de desarrollo comercial temprano para independientes."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige hoy tus dos métricas semanales controlables para los próximos 30 días (por ejemplo: 15 prospecciones personalizadas + 1 caso de estudio o mejora publicada).",
              "Registra cada viernes tu avance en un tablero sencillo de 4 columnas: Contactado → En conversación → Propuesta enviada → Cerrado."
            ]}
            solutionText={`Tablero semanal de control (viernes 16:30):\n- Contactos personalizados enviados esta semana: ___ / 15\n- Seguimientos pendientes realizados: ___ / ___\n- Llamadas de diagnóstico realizadas: ___\n- Propuestas activas con fecha de revisión agendada: ___\n- Horas facturables comprometidas próxima semana: ___ / 24 h`}
            solutionExplanation="Medir acciones bajo tu control directo mantiene la calma y la constancia incluso cuando los ciclos de cierre empresarial tardan varias semanas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Ejecución"
            question="¿Qué actividad semanal debes proteger incluso cuando tienes la agenda de entregas llena al 100 %?"
            options={[
              "Dedicar un bloque mínimo semanal a prospección, visibilidad y seguimiento comercial para tener pipeline activo dentro de 4–8 semanas",
              "Aceptar todos los proyectos urgentes por debajo de tu tarifa mínima",
              "Cambiar el logotipo y la web personal cada lunes",
              "Eliminar contratos escritos para ahorrar tiempo"
            ]}
            correctIndex={0}
            explanation="Correcto: los contactos que cultivas hoy aseguran los ingresos de dentro de uno o dos meses."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-15" accentColor="emerald" objective="Ejecutas plan de 90 días sostenible con flujo comercial constante." />

          {/* PROYECTOS / PLANTILLAS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Plantillas y Modelos Operativos para Tu Carrera Freelance
          </h2>
          <p className="text-slate-600 mb-8">
            Seis modelos listos para copiar y adaptar en tu día a día: fijación de tarifas, propuesta en tres niveles, control de concentración de clientes, reparto de cobros, checklist de onboarding y planificador de capacidad semanal.
          </p>

          <EditorialTemplateCard
            title="1. Hoja de cálculo manual de Tarifa Hora y Tarifa Día"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`HOJA DE TARIFA MÍNIMA VIABLE (rellena con tus cifras anuales):
1. Ingreso neto anual deseado (vida + ahorro): $________
2. Gastos fijos profesionales anuales (software, gestoría, equipo, seguros): $________
3. Suma necesaria neta (1 + 2): $________
4. Carga fiscal efectiva estimada (ej. 28 % → dividir entre 0.72): $________ bruto/año
5. Horas facturables reales al año (semanas útiles × horas facturables/semana; ej. 44 × 25 = 1,100 h): ________ h
6. TARIFA HORA SUELO (4 ÷ 5): $________ / hora
7. TARIFA HORA RECOMENDADA (+20 % margen): $________ / hora
8. TARIFA JORNADA / DÍA (Tarifa recomendada × 6 h productivas): $________ / día`}
            usageTip="Revisa esta hoja una vez cada seis meses o cada vez que suban tus costes fijos de software, gestoría o impuestos."
          />

          <EditorialTemplateCard
            title="2. Modelo de presupuesto en 3 opciones ancladas"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`RESUMEN DE PROPUESTA — [PROYECTO / CLIENTE]
Validez: 15 días naturales | Condiciones: 50 % anticipo + 50 % previo a entrega final

- OPCIÓN 1 — ESENCIAL ($1,200):
  Entregable principal cerrado | 1 ronda consolidada de revisión | Plazo: 10 días útiles | Sin soporte posterior.

- OPCIÓN 2 — RECOMENDADA ($1,950):
  Todo lo de Esencial + configuración analítica y optimización clave | 2 rondas de revisión | 30 días de soporte por correo | Plazo: 14 días útiles.

- OPCIÓN 3 — INTEGRAL ($3,100):
  Todo lo de Recomendada + sesión grabada de formación para el equipo + 60 días de optimización prioritaria | 3 rondas de revisión.

EXCLUSIONES EXPLÍCITAS: Licencias de pago de terceros, extras solicitados tras aprobación (cotizados aparte por orden de cambio) y creación de materiales de base no especificados.`}
            usageTip="Ajusta siempre la proporción entre opciones aproximadamente en 1x (Esencial), 1.6x (Recomendada) y 2.5x (Integral)."
          />

          <EditorialTemplateCard
            title="3. Matriz mensual de concentración de clientes (regla anti-dependencia)"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`CONTROL DE DIVERSIFICACIÓN DE CARTERA — MES: [Mes/Año]
Facturación mensual total sin IVA: $4,200 (ejemplo)

- Cliente A: $1,800 → 42.9 % del total [Sano: ≤ 45 %]
- Cliente B: $950   → 22.6 % del total
- Cliente C: $800   → 19.0 % del total
- Cliente D: $650   → 15.5 % del total

SEMÁFORO DE RIESGO:
- Mayor cliente ≤ 45 % → Cartera equilibrada.
- Mayor cliente 46 %–60 % → Alerta amarilla: añade 1 cliente nuevo o iguala pequeña este trimestre.
- Mayor cliente > 60 % → Alerta roja: dependencia crítica, prioriza prospección semanal inmediata.`}
            usageTip="Actualiza estos cuatro porcentajes el último viernes de cada mes para evitar descubrir demasiado tarde que dependes de una sola cuenta."
          />

          <EditorialTemplateCard
            title="4. Protocolo de reparto automático al cobrar cada factura"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`REPARTO EL MISMO DÍA EN QUE ENTRA UN COBRO (ejemplo sobre $2,400 base sin IVA):
1. IVA / Impuesto indirecto cobrado en factura: 100 % directo a Subcuenta Impuestos (nunca se mezcla).
2. Reserva Impuesto sobre la Renta (28–30 % de la base): $720 → Subcuenta Impuestos.
3. Reserva operativa del negocio (15 % de la base): $360 → Cuenta Negocio (software, equipo, colchón).
4. Disponible para Sueldo Propio fijo (55 % de la base): $1,320 → acumula para transferencia fija del día 1.

REGLA DE ORO: Realiza las transferencias en los 5 minutos siguientes al cobro antes de pagar cualquier gasto personal.`}
            usageTip="Si tu banco permite cuentas secundarias o espacios sin comisiones, automatiza las etiquetas 'Impuestos', 'Colchón Negocio' y 'Sueldo Propio'."
          />

          <EditorialTemplateCard
            title="5. Checklist de onboarding y blindaje antes de arrancar proyecto"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`CHECKLIST PRE-ARRANQUE — PROYECTO: [Nombre]
[ ] Propuesta con alcance y exclusiones aprobada por escrito.
[ ] Contrato breve firmado (límite de revisiones, cláusula de pausa y cesión de derechos tras pago total).
[ ] Anticipo del 50 % recibido y verificado en cuenta bancaria.
[ ] Cuestionario de briefing completado + todos los accesos y activos entregados.
[ ] Fecha de hitos intermedios y canal oficial de comunicación confirmados.
[ ] Primer reporte semanal de viernes bloqueado en calendario.`}
            usageTip="No inicies producción hasta marcar al menos los tres primeros puntos; ahorrarás semanas de malentendidos y cobros incobrables."
          />

          <EditorialTemplateCard
            title="6. Planificador de capacidad semanal por cliente"
            category="Nivel: Intermedio-Avanzado"
            accentColor="emerald"
            template={`PLANIFICADOR DE CAPACIDAD — SEMANA DEL [Fecha]
Techo facturable semanal sano: 24 horas (de 40 h laborales totales)

ASIGNACIÓN ACTUAL:
- Proyecto / Cliente 1: ___ horas (Entrega: ___)
- Proyecto / Cliente 2: ___ horas (Entrega: ___)
- Igualas / Mantenimiento: ___ horas
TOTAL COMPROMETIDO: ___ / 24 horas
HORAS LIBRES PARA NUEVOS ENCARGOS: ___ horas

BLOQUES NO FACTURABLES PROTEGIDOS (16 h):
- Prospección, llamadas y propuestas: 6–8 h
- Administración, facturación y reportes viernes: 4 h
- Formación y mejora de plantillas/SOPs: 4 h`}
            usageTip="Cuando tus horas comprometidas superen las 22 horas semanales durante tres semanas seguidas, cierra disponibilidad inmediata y sube un 15–20 % tu tarifa para nuevos prospectos."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Freelancing Profesional (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="emerald" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600 shrink-0" /> Preguntas Frecuentes sobre Trabajo Freelance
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Calculadoras y guías complementarias</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://stripe.com/atlas/guides" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Stripe Guides — Operaciones, facturación y servicios digitales <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.sba.gov/business-guide" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">SBA Business Guide — Fundamentos de planificación y contratos <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Calcula tu tarifa mínima hoy en segundos:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/herramientas/calculadora-tarifa-freelance" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Tarifa Freelance
                </Link>
                <Link href="/herramientas/calculadora-50-30-20" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora 50/30/20
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="freelancing-profesional" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Domina Ahora Tus Impuestos y Tu Escalado Digital
              </h2>
              <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Mantener orden fiscal desde la primera factura y entender cómo productizar servicios consolida tu independencia sin sobresaltos a fin de trimestre.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/impuestos-freelance" className="no-underline bg-white text-emerald-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2">
                  Impuestos Freelance <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/emprendimiento-digital" className="no-underline bg-emerald-700 text-white border border-emerald-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-lg flex items-center gap-2">
                  Emprendimiento Digital <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
