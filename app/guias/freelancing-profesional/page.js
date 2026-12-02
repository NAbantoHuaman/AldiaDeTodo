import Link from 'next/link';
import Image from 'next/image';
import {
  Rocket, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Briefcase, Users, Target, FileText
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
    dateModified: '2026-12-02',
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
            Deja de competir por precio bajo y estabiliza tu carrera independiente: 15 capítulos paso a paso sobre tarifas reales, nicho, propuestas en 3 opciones, contratos, ingresos variables y 6 planes prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Briefcase className="w-4 h-4 text-emerald-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> Fórmula Tarifa + Caja</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><FileText className="w-4 h-4 text-emerald-600" /> 6 planes + Glosario</span>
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
            <strong>Introducción:</strong> Ser buen diseñador, programador o redactor es solo la mitad del trabajo independiente; la otra mitad es vender, cobrar, administrar impuestos y decir que no a malos proyectos. Hacer la transición en paralelo mientras tienes nómina evita negociar desde la desesperación.
          </p>
          <CodeBlock
            code={`// Lista de comprobacion previa a dejar un empleo fijo:
const transicionSegura = {
  colchonEmergenciaMeses: 6,
  primerosClientesValidados: 2,
  tarifaCalculadaConImpuestos: true,
  fuenteSemanalDeLeadsActiva: true
};
console.log("Listo para transicion segura:", Object.values(transicionSegura).every((v) => v === true || v >= 2));`}
            language="javascript"
            title="checklist_transicion_freelance.js"
            output="Listo para transicion segura: true"
          />
          <CodeBlock
            code={`// Realidad semanal del tiempo freelance (40h/semana tipicas):
// 24h -> Trabajo facturable directo para clientes
// 8h  -> Prospeccion, llamadas, propuestas y seguimiento
// 4h  -> Facturacion, contabilidad y administracion
// 4h  -> Formacion continua y mejoras de procesos`}
            language="javascript"
            title="distribucion_tiempo_freelance.js"
          />
          <MistakeCard
            title="Renunciar el lunes sin ahorros pensando que los clientes llegarán solos en dos semanas"
            language="javascript"
            wrongCode={`// Dejar nomina con $800 en cuenta y cero conversaciones comerciales abiertas`}
            errorText="Al mes 2 aceptas proyectos mal pagados y clientes problemáticos por pura urgencia económica."
            fixedCode={`// Validar 1-2 clientes en paralelo durante 3 meses y acumular 6 meses de gastos antes del salto`}
            explanation="El colchón financiero es el mejor negociador de tarifas que existe."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Calcula exactamente cuántos meses de gastos esenciales actuales cubre hoy tu cuenta de ahorros."
            ]}
            solutionCode={`// Liquidez disponible / Gastos mensuales esenciales = Meses reales de margen.`}
            language="javascript"
            solutionExplanation="Conocer tu pista de aterrizaje elimina decisiones impulsivas."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-01" accentColor="emerald" objective="Planificas tu paso al trabajo independiente con colchón y métricas realistas." />

          {/* CAP 2 */}
          <h2 id="nicho-rentable" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Especialización en un nicho rentable frente a ofrecer de todo a todos
          </h2>
          <p>
            <strong>Introducción:</strong> Un generalista ("hago webs, logos, redes y videos para cualquiera") compite siempre por precio contra miles de perfiles baratos. Un especialista ("ayudo a clínicas dentales a automatizar reservas y captación local") cobra el triple porque reduce el riesgo percibido del comprador.
          </p>
          <CodeBlock
            code={`// Formula de posicionamiento en 1 frase:
const posicionamiento = (habilidad, publico, resultado) =>
  \`Construyo \${habilidad} para \${publico} que buscan \${resultado}\`;

console.log(posicionamiento("tiendas Shopify rapidas", "marcas de cosmetica", "subir conversion movil"));`}
            language="javascript"
            title="posicionamiento_nicho.js"
            output="Construyo tiendas Shopify rapidas para marcas de cosmetica que buscan subir conversion movil"
          />
          <CodeBlock
            code={`// Criterios de un buen nicho freelance:
// 1. El cliente gana o ahorra dinero claro con tu trabajo (ROI facil de explicar).
// 2. Puedes identificar y contactar empresas de ese nicho en minutos (LinkedIn/Directorios).
// 3. Tiene capacidad de pago recurrente (B2B suele pagar mejor que particulares).`}
            language="javascript"
            title="criterios_nicho.js"
          />
          <MistakeCard
            title="Tener miedo a especializarte creyendo que perderás clientes potenciales"
            language="bash"
            wrongCode={`# Perfil en LinkedIn: "Desarrollador, Diseñador, Community Manager y Consultor IA"`}
            errorText="Quien busca un experto en un problema concreto descarta al instante al que parece hacer de todo."
            fixedCode={`# Destacar 1 especialidad principal arriba del todo; siempre puedes aceptar recomendaciones aparte`}
            explanation="Especializar tu mensaje atrae más y mejores clientes, no menos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Define dos posibles especializaciones combinando tu habilidad fuerte con un tipo concreto de empresa cliente."
            ]}
            solutionCode={`// Ejemplo: Habilidad (Copywriting / Automatización) + Industria (SaaS B2B / Clínicas / Despachos).`}
            language="javascript"
            solutionExplanation="Puedes probar un nicho durante 60 días y ajustar si ves poca tracción."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-02" accentColor="emerald" objective="Defines un posicionamiento específico que te saca de competir por precio." />

          {/* CAP 3 */}
          <h2 id="portafolio-resultados" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Portafolio orientado a resultados de negocio aunque partas desde cero
          </h2>
          <p>
            <strong>Introducción:</strong> A un cliente no le importa qué librería usaste ni cuántas capas tiene tu archivo; quiere saber qué problema resolviste y cómo impactó en ventas, tiempo ahorrado o reducción de errores. Tres casos bien explicados superan a veinte capturas sin contexto.
          </p>
          <CodeBlock
            code={`// Estructura ganadora de 1 Caso de Estudio (300 palabras):
const casoEstudio = {
  clienteYContexto: "Tienda local con tasa de rebote del 72% en movil",
  diagnostico: "Imagenes de 8 MB sin comprimir y checkout de 6 pasos",
  solucionAplicada: "Optimizacion WebP, cache edge y checkout en 1 pagina",
  resultadoMedible: "Tiempo de carga de 5.4s a 1.3s y +22% ventas en 60 dias"
};
console.log("Caso listo:", casoEstudio.resultadoMedible);`}
            language="javascript"
            title="estructura_caso_estudio.js"
          />
          <CodeBlock
            code={`// Si empiezas sin clientes previos: crea "Proyectos de Muestra Dirigidos":
// Elige 3 empresas reales de tu nicho y publica un analisis + prototipo de mejora concreto para cada una.`}
            language="javascript"
            title="portafolio_sin_clientes.js"
          />
          <MistakeCard
            title="Mostrar solo capturas visuales bonitas sin explicar qué problema del cliente resolvieron"
            language="javascript"
            wrongCode={`// "Aqui hay 12 pantallas que disene en Figma el ano pasado"`}
            errorText="Un cliente B2B ve estética pero no sabe si sabes resolver un cuello de botella comercial real."
            fixedCode={`// Cada proyecto debe responder: ¿Cuál era el bloqueo inicial? ¿Qué decidiste y por qué? ¿Qué mejoró?`}
            explanation="El contexto de negocio convierte un portafolio amateur en una herramienta de ventas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Reescribe uno de tus trabajos previos (o crea un proyecto demostrativo nuevo) siguiendo las 4 secciones: Contexto, Diagnóstico, Acción y Resultado."
            ]}
            solutionCode={`// Resume todo en 1 pantalla legible con datos concretos antes y después.`}
            language="javascript"
            solutionExplanation="Los casos concretos son tu mejor argumento en llamadas y correos."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-03" accentColor="emerald" objective="Estructuras casos demostrativos centrados en impacto medible para el cliente." />

          {/* CAP 4 */}
          <h2 id="tarifa-minima-viable" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Cálculo de tu tarifa mínima viable: horas facturables reales frente a salario
          </h2>
          <p>
            <strong>Introducción:</strong> Calcular mal tu precio hace que cuanto más trabajes, más te agotes sin ahorrar un euro extra. Suma tu ingreso neto objetivo, impuestos, seguridad social, costes operativos y divide solo entre las <strong>horas realmente facturables</strong> del año (~1,050–1,200 h, descontando vacaciones y gestión).
          </p>
          <CodeBlock
            code={`// Calculadora exacta de Tarifa Minima Viable Freelance
function calcularTarifaMinima({ netoDeseadoAnual, impuestosPct, gastosNegocioAnual, horasFacturablesAnual }) {
  const brutoNecesario = (netoDeseadoAnual + gastosNegocioAnual) / (1 - impuestosPct);
  const tarifaHora = brutoNecesario / horasFacturablesAnual;
  return { brutoNecesario: Math.round(brutoNecesario), tarifaMinimaHora: Math.ceil(tarifaHora) };
}

console.log(calcularTarifaMinima({
  netoDeseadoAnual: 30000,
  impuestosPct: 0.28,
  gastosNegocioAnual: 3600,
  horasFacturablesAnual: 1100
}));`}
            language="javascript"
            title="tarifa_minima_viable.js"
            output="{ brutoNecesario: 46667, tarifaMinimaHora: 43 }"
          />
          <CodeBlock
            code={`// Por que 1,100 horas y NO 2,000 horas anuales:
// 48 semanas utiles x 23 horas facturables netas/semana = 1,104 horas.
// Las otras 15-17h semanales se van en ventas, propuestas, emails y formacion.`}
            language="javascript"
            title="horas_facturables_reales.js"
          />
          <MistakeCard
            title="Dividir el sueldo mensual que deseas entre 160 horas y cobrar eso a clientes"
            language="javascript"
            wrongCode={`// Quiero $2,400 netos -> 2400 / 160 = $15/hora -> cobro $15/hora`}
            errorText="Tras impuestos (~28 %), software y semanas sin llenar al 100 %, acabas ganando menos del salario mínimo."
            fixedCode={`// Usar siempre la calculadora con impuestos + gastos fijos + vacaciones + margen de horas no facturables`}
            explanation="Poner matemáticas frías detrás de tu tarifa te da firmeza absoluta al presentar presupuestos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Calcula tu tarifa mínima horaria exacta usando tus gastos personales reales y un margen del 15 % para ahorro."
            ]}
            solutionCode={`// Usa la herramienta /herramientas/calculadora-tarifa-freelance para ajustar impuestos y días libres.`}
            language="javascript"
            solutionExplanation="Ese número es tu suelo no negociable para proyectos estándar."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-04" accentColor="emerald" objective="Calculas tu suelo horario real incluyendo impuestos, costes y tiempo comercial." />

          {/* CAP 5 */}
          <h2 id="modelos-de-cobro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Modelos de cobro: por hora, proyecto cerrado, por valor e iguala mensual
          </h2>
          <p>
            <strong>Introducción:</strong> Cobrar por horas penaliza tu propia velocidad: cuanto mejor te vuelves y más rápido entregas, menos cobras por el mismo resultado. Conocer los cuatro modelos te permite pasar gradualmente de horas hacia proyecto cerrado, valor e igualas recurrentes.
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
                  <td className="p-4 text-slate-700">Permitir que "horas ilimitadas" desborden agenda</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Regla practica de margen en proyectos a precio cerrado:
// Horas estimadas x Tarifa Hora Real x 1.25 (colchon 25% por fricciones normales) = Precio Base Proyecto.`}
            language="javascript"
            title="precio_proyecto_con_margen.js"
          />
          <MistakeCard
            title="Aceptar igualas mensuales con 'soporte ilimitado' sin tope mensual de horas ni entregables"
            language="javascript"
            wrongCode={`// "Por $500/mes me escribes por WhatsApp cuando necesites lo que sea"`}
            errorText="Un cliente exigente puede consumir 40 horas al mes por $500 hundiendo tu tarifa a $12/h."
            fixedCode={`// Definir limite mensual claro (ej. hasta 12h o 2 sprints) + caducidad sin acumulacion excesiva`}
            explanation="Poner techo operativo claro protege la rentabilidad del modelo recurrente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Toma tu servicio principal y escribe qué parte podrías vender por proyecto cerrado con margen de seguridad y qué parte como iguala posterior."
            ]}
            solutionCode={`// Ejemplo: Auditoría e implementación inicial ($1,800 cerrado) -> Soporte y optimización mensual ($450/mes).`}
            language="javascript"
            solutionExplanation="Este modelo doble genera flujo inicial inmediato y base recurrente predecible."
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
            <strong>Introducción:</strong> Los primeros clientes rara vez salen de esperar en redes esperando que alguien pregunte; llegan activando tu red profesional cercana (excompañeros, agencias con picos de carga) y enviando prospección directa muy personalizada con valor tangible.
          </p>
          <CodeBlock
            code={`// Embudo realista de prospeccion B2B directa:
const mensajesEnviadosMes = 80;    // 4 mensajes personalizados al dia util
const tasaRespuesta = 0.20;        // 16 conversaciones
const tasaLlamada = 0.50;          // 8 llamadas de diagnostico
const tasaCierre = 0.30;           // 2-3 clientes nuevos cerrados
console.log("Clientes esperables:", Math.round(mensajesEnviadosMes * tasaRespuesta * tasaLlamada * tasaCierre));`}
            language="javascript"
            title="embudo_prospeccion_b2b.js"
            output="Clientes esperables: 2"
          />
          <CodeBlock
            code={`// Tres fuentes rapidas de primeros clientes con buena tasa de cierre:
// 1. Ex-jefes / colegas / proveedores que ya conocen tu calidad tecnica
// 2. Agencias pequenas de tu sector que subcontratan cuando van saturadas
// 3. Prospeccion en frio enviando auditoria de 2 min sobre un fallo visible suyo`}
            language="javascript"
            title="fuentes_primeros_clientes.js"
          />
          <MistakeCard
            title="Enviar 500 mensajes idénticos de copiar y pegar diciendo 'Soy experto en X, contrátame'"
            language="bash"
            wrongCode={`# Spam generico sin mencionar siquiera el nombre ni el problema de la empresa receptora`}
            errorText="Acabas en spam con tasa de respuesta inferior al 1 % y dañas tu reputación personal."
            fixedCode={`# Enviar 4 mensajes diarios investigando 10 minutos cada empresa y aportando 1 mejora concreta gratis`}
            explanation="La personalización honesta demuestra interés profesional antes de pedir un minuto de atención."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Haz hoy una lista de 15 contactos profesionales que ya confían en ti y avísales de forma natural en qué tipo de proyectos estás ayudando ahora."
            ]}
            solutionCode={`// Ejemplo: "Hola [Nombre], abrí disponibilidad este trimestre para ayudar a [nicho] con [problema]. Si sabes de alguien, feliz de conversar."`}
            language="javascript"
            solutionExplanation="Avisar con claridad a tu red cercana suele generar la primera conversación en menos de 7 días."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-06" accentColor="emerald" objective="Ejecutas prospección diaria personalizada y activas tu red con tacto." />

          {/* CAP 7 */}
          <h2 id="llamadas-descubrimiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Llamadas de descubrimiento sin parecer vendedor agresivo
          </h2>
          <p>
            <strong>Introducción:</strong> Una llamada de descubrimiento funciona como una consulta médica: diagnosticas antes de recetar. Quien más escucha e indaga en impacto, plazos y presupuesto tiene mucha mayor tasa de cierre sin presionar a nadie.
          </p>
          <CodeBlock
            code={`// Guion de 5 preguntas clave en llamada de 25 minutos:
const preguntasDiagnostico = [
  "1. ¿Que os llevo a buscar ayuda justo ahora y no hace seis meses?",
  "2. Si resolvemos esto bien en 60 dias, ¿que habra cambiado en vuestro negocio?",
  "3. ¿Que habeis intentado antes y por que no termino de funcionar?",
  "4. ¿Para que fecha limite necesitais tenerlo operativo?",
  "5. Para que merezca la pena, ¿que rango de presupuesto manejais para este proyecto?"
];
console.log("Preguntas clave:", preguntasDiagnostico.length);`}
            language="javascript"
            title="guion_llamada_descubrimiento.js"
            output="Preguntas clave: 5"
          />
          <CodeBlock
            code={`// Regla de oro en llamada: habla el 30 % del tiempo (preguntas y resumen) y deja hablar al cliente el 70 %.`}
            language="javascript"
            title="regla_30_70_llamada.js"
          />
          <MistakeCard
            title="Enviar presupuestos por escrito antes de entender el objetivo ni calificar si existe presupuesto"
            language="bash"
            wrongCode={`# "Mandame un PDF con precios ya" -> trabajas 4 horas redactando propuesta a ciegas sin hablar`}
            errorText="Sueles fallar el alcance o el presupuesto real y el prospecto desaparece sin responder."
            fixedCode={`# Pedir 15 minutos breves de diagnóstico o dar rango orientativo antes de redactar propuesta formal`}
            explanation="Una llamada breve filtra clientes sin encaje antes de invertir horas redactando propuestas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Prepara tu plantilla de notas de llamada con las 5 preguntas clave para usar en tu próxima conversación comercial."
            ]}
            solutionCode={`// Anota textualmente las palabras exactas con que el cliente describe su dolor: úsalas luego en la propuesta.`}
            language="javascript"
            solutionExplanation="Reflejar el vocabulario propio del cliente genera sintonía inmediata."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-07" accentColor="emerald" objective="Diagnosticas problemas, urgencia y presupuesto antes de proponer precios." />

          {/* CAP 8 */}
          <h2 id="propuestas-3-opciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FileText className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Propuestas que convierten usando tres opciones y alcance blindado
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando entregas un presupuesto único de $2,000, el cliente solo piensa: "¿lo tomo o busco más barato?". Cuando presentas tres opciones bien diferenciadas (Esencial, Recomendado, Completo), la pregunta cambia a "¿qué nivel nos conviene más ahora?".
          </p>
          <CodeBlock
            code={`// Arquitectura de propuesta en 3 niveles (precios ejemplo):
const opcionesPropuesta = [
  { nivel: "A - Esencial", precio: 1400, incluye: "Alcance base sin extras ni soporte posterior" },
  { nivel: "B - Recomendado", precio: 2200, incluye: "Alcance base + analitica + 30 dias soporte" },
  { nivel: "C - Integral", precio: 3400, incluye: "Todo lo anterior + formacion equipo + prioridad 60d" }
];
console.table(opcionesPropuesta);`}
            language="javascript"
            title="propuesta_3_niveles.js"
          />
          <CodeBlock
            code={`// Secciones de 1 propuesta ganadora (maximo 3-4 paginas):
// 1. Resumen del problema con palabras del cliente | 2. Objetivos medibles
// 3. Que SI incluye y que NO incluye cada opcion   | 4. Inversion, hitos y validez 15 dias`}
            language="javascript"
            title="anatomia_propuesta.js"
          />
          <MistakeCard
            title="Dejar abierta una propuesta sin fecha de validez ni seguimiento acordado"
            language="bash"
            wrongCode={`# Enviar PDF diciendo "Quedo a tu disposicion" y no volver a escribir nunca`}
            errorText="Los clientes ocupados olvidan responder aunque sí querían avanzar."
            fixedCode={`# Acordar al enviarla: "¿Revisamos cualquier duda el jueves a las 11:00 en 10 minutos?" + validez 15 dias`}
            explanation="Un seguimiento amable y estructurado recupera cerca de un tercio de proyectos estancados."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Estructura una plantilla propia de propuesta con 3 opciones escalonadas dejando explícita una lista de 'Qué queda fuera de este presupuesto'."
            ]}
            solutionCode={`// Listar exclusiones claras en la propuesta evita el 80 % de discusiones futuras sobre revisiones.`}
            language="javascript"
            solutionExplanation="La claridad previa es sinónimo de profesionalismo, no de rigidez."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-08" accentColor="emerald" objective="Presentas propuestas de tres opciones con alcance claro y seguimiento activo." />

          {/* CAP 9 */}
          <h2 id="contratos-scope-creep" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Contratos simples, anticipos del 50 % y defensa frente al scope creep
          </h2>
          <p>
            <strong>Introducción:</strong> Un contrato corto de dos páginas protege a ambos lados: deja claro cuándo pagará el cliente, cuántas rondas de cambios incluye el precio y qué ocurre si una parte retrasa meses los materiales necesarios para avanzar.
          </p>
          <CodeBlock
            code={`// Cinco clausulas indispensables en todo contrato freelance:
const clausulasClave = [
  "1. Entregables concretos + limite de 2 rondas de revisiones incluidas",
  "2. Calendario pagos: 50% para iniciar + 50% al finalizar antes de entregar codigo/archivos finales",
  "3. Cláusula de pausa: si cliente tarda >15 dias en dar feedback, la fecha final se reajusta",
  "4. Orden de cambio escrita y presupuestada aparte para extras fuera de alcance",
  "5. Propiedad intelectual transferida solo tras liquidar el 100% pactado"
];
console.log("Clausulas clave:", clausulasClave.length);`}
            language="javascript"
            title="clausulas_contrato_freelance.js"
            output="Clausulas clave: 5"
          />
          <CodeBlock
            code={`// Respuesta amable ante scope creep sin friccion:
// "Genial idea añadir ese modulo extra. Como no estaba en el alcance original,
//  puedo prepararte hoy mismo presupuesto aparte (orden de cambio) para sumarlo tras esta fase."`}
            language="javascript"
            title="guion_anti_scope_creep.js"
          />
          <MistakeCard
            title="Empezar a trabajar el mismo día de la llamada 'mientras redactan el pago luego'"
            language="bash"
            wrongCode={`# Entregar 80% del proyecto antes de recibir ni un euro ni firma`}
            errorText="Si el proyecto se cancela o el cliente desaparece, pierdes semanas de trabajo sin respaldo."
            fixedCode={`# Regla invariable: la fecha en calendario empieza cuando entra la firma y el anticipo inicial`}
            explanation="Los buenos clientes respetan sin problemas el estándar del anticipo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Prepara tu modelo base de contrato breve o carta de acuerdo con un asesor legal local antes de tu próximo cliente."
            ]}
            solutionCode={`// Incluye datos fiscales de ambos, alcance exacto, hitos de pago, entregas, revisiones y cancelación.`}
            language="javascript"
            solutionExplanation="Tener la plantilla lista acelera el arranque de nuevos proyectos en 5 minutos."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-09" accentColor="emerald" objective="Blindas plazos, anticipos y límites de revisiones con contratos claros." />

          {/* CAP 10 */}
          <h2 id="comunicacion-referidos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Comunicación de cliente, entregas impecables y motor de referidos
          </h2>
          <p>
            <strong>Introducción:</strong> La mayoría de freelancers mediocres obligan al cliente a preguntar "¿cómo va esto?". Enviar un resumen breve cada viernes con tres líneas ("Qué hicimos, qué sigue, qué necesitamos de ti") convierte clientes de una vez en referidos recurrentes durante años.
          </p>
          <CodeBlock
            code={`// Plantilla de reporte semanal de 60 segundos cada viernes:
const emailViernes = \`Hola [Cliente], resumen rapido de la semana:
- Completado: [Hito 1 y enlace avance]
- Proxima semana: [Siguiente paso]
- Necesitamos de ti: [Aprobacion o archivo pendiente antes del martes]\`;
console.log(emailViernes);`}
            language="javascript"
            title="reporte_viernes_cliente.js"
          />
          <CodeBlock
            code={`// Momento ideal para pedir testimonio y referido:
// Justo 7-10 dias despues de entregar un hito exitoso mientras la satisfaccion esta fresca.`}
            language="javascript"
            title="pedir_referidos_oportuno.js"
          />
          <MistakeCard
            title="Desaparecer dos semanas trabajando en silencio cuando surge un retraso en lugar de avisar pronto"
            language="bash"
            wrongCode={`# Callarse un bloqueo tecnico hasta el dia mismo de la fecha limite`}
            errorText="Rompes la confianza del cliente mucho más por el silencio que por el retraso mismo."
            fixedCode={`# Comunicar cualquier desvio 4-5 dias antes proponiendo dos soluciones concretas`}
            explanation="La proactividad comunicativa diferencia a los profesionales fiables del resto del mercado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Implementa la rutina de actualización semanal cada viernes en tus proyectos activos o prácticas actuales."
            ]}
            solutionCode={`// Bloquea viernes 16:00–16:30 para enviar resúmenes cortos a todos los clientes activos.`}
            language="javascript"
            solutionExplanation="Ese hábito reduce correos de seguimiento urgentes durante el fin de semana."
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
            <strong>Introducción:</strong> Facturar $5,000 en marzo y $1,200 en abril genera ansiedad solo si gastas en marzo como si ganaras $5,000 siempre. La solución es pagarte un <strong>sueldo fijo mensual estable</strong> desde la cuenta del negocio hacia tu cuenta personal dejando los picos en el colchón de empresa.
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

          <CodeBlock
            code={`// Suavizador mensual cuando facturas variable (ej. media conservadora):
const ingresosUltimos6Meses = [4200, 1800, 3900, 5100, 2100, 3600];
const promedioBruto = ingresosUltimos6Meses.reduce((a, b) => a + b, 0) / 6; // 3450
const sueldoPropioSeguro = Math.round(promedioBruto * 0.55); // Deja ~28% impuestos + ~17% reserva negocio
console.log({ promedioBruto, sueldoPropioSeguro });`}
            language="javascript"
            title="sueldo_fijo_freelance.js"
            output="{ promedioBruto: 3450, sueldoPropioSeguro: 1898 }"
          />
          <MistakeCard
            title="Subir tu nivel de gasto personal justo después de dos meses excepcionales de facturación"
            language="javascript"
            wrongCode={`// Facturar $6,000 en noviembre y firmar alquiler personal alto asumiendo que todos los meses seran iguales`}
            errorText="En enero-febrero si baja la demanda entras en estrés de liquidez inmediato."
            fixedCode={`// Ajustar tu sueldo propio solo tras validar 6-12 meses sostenidos de caja acumulada`}
            explanation="El amortiguador entre el negocio y tu vida privada es tu sueldo fijo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Define qué cantidad mensual fija mínima necesita tu cuenta personal y compárala contra tu colchón acumulado actual en negocio."
            ]}
            solutionCode={`// Meta prioritaria: acumular 3 meses de tu sueldo fijo en la cuenta operativa antes de repartir bonos.`}
            language="javascript"
            solutionExplanation="Dormir tranquilo en meses flojos vale más que cualquier gasto impulsivo."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-11" accentColor="emerald" objective="Transformas ingresos irregulares en un sueldo personal predecible y estable." />

          {/* CAP 12 */}
          <h2 id="agenda-sin-burnout" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Gestión de agenda, múltiples clientes y prevención del agotamiento
          </h2>
          <p>
            <strong>Introducción:</strong> Sin horarios ni jefe externo es fácil trabajar sábados por ansiedad o no tomar vacaciones nunca. Bloquear en calendario tus bloques de producción profunda, tu bloque fijo semanal de prospección y descansos reales evita el ciclo festín-o-hambruna.
          </p>
          <CodeBlock
            code={`// Regla simple para evitar el ciclo "Festin o Hambruna":
// Nunca dejes pasar una semana entera con 0 horas dedicadas a marketing/prospeccion,
// aunque estes al 100% de carga de trabajo hoy (esos contactos cierran para dentro de 4-8 semanas).`}
            language="javascript"
            title="anti_festin_hambruna.js"
          />
          <MistakeCard
            title="Aceptar cuatro proyectos urgentes a la vez con entregas superpuestas por miedo a decir que no"
            language="bash"
            wrongCode={`# Prometer entrega para el viernes en 3 proyectos distintos simultaneamente`}
            errorText="Trabajas madrugadas, bajas calidad, incumples plazos y quemas tu salud y reputación."
            fixedCode={`# Mantener calendario visual con capacidad maxima semanal y dar fechas honestas ("inicio dia 15")`}
            explanation="Decir 'tengo hueco a partir del lunes 18' aumenta la percepción de demanda y calidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Reserva en tu calendario semanal dos bloques de 90 minutos sagrados exclusivamente para prospección, portafolio y seguimiento."
            ]}
            solutionCode={`// Ejemplo: Martes y Jueves de 09:00 a 10:30 antes de abrir entregas operativas.`}
            language="javascript"
            solutionExplanation="Lo que se agenda primero antes del ruido diario sí se cumple."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-12" accentColor="emerald" objective="Proteges bloques de prospección continua y límites sanos de capacidad." />

          {/* CAP 13 */}
          <h2 id="subir-tarifas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Cuándo y cómo subir tarifas con clientes nuevos y actuales
          </h2>
          <p>
            <strong>Introducción:</strong> Si el 90 % de tus presupuestos recientes se aprueban al instante sin ninguna objeción ni negociación, estás cobrando por debajo de tu valor de mercado. Subir precios un 15–25 % cada pocos clientes nuevos mejora ingresos manteniendo menos horas de trabajo.
          </p>
          <CodeBlock
            code={`// Simulador matematico de subir tarifa un 25%:
const antes = { tarifa: 40, horasMes: 100 };  // $4,000 trabajando 100h
const despues = { tarifa: 50, horasMes: 85 }; // $4,250 trabajando 15h menos!
console.log("Ingresos antes:", antes.tarifa * antes.horasMes, "| Despues:", despues.tarifa * despues.horasMes);`}
            language="javascript"
            title="impacto_subida_tarifa.js"
            output="Ingresos antes: 4000 | Despues: 4250"
          />
          <MistakeCard
            title="Subir el precio por sorpresa a un cliente recurrente antiguo de un día para otro sin preaviso"
            language="bash"
            wrongCode={`# Mandar factura de este mes con +30% sin avisar ni explicar mejoras`}
            errorText="Generas malestar innecesario incluso con clientes leales que habrían aceptado con aviso previo."
            fixedCode={`# Avisar con 30-45 dias de antelacion al renovar etapa, resumiendo valor aportado o manteniendo tarifa antigua un trimestre de cortesia`}
            explanation="Los clientes nuevos siempre estrenan la tarifa actual; los antiguos reciben transición respetuosa."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Redacta el correo de actualización anual de tarifas con 45 días de preaviso para clientes recurrentes."
            ]}
            solutionCode={`// Tono: agradecimiento + resumen de mejoras entregadas + nueva tarifa efectiva dentro de 45 días.`}
            language="javascript"
            solutionExplanation="Tratar con transparencia fortalece relaciones duraderas."
          />
          <ChapterCompleteButton guideSlug="freelancing-profesional" chapterId="fre-13" accentColor="emerald" objective="Escalas tus precios progresivamente sin perder clientes clave." />

          {/* CAP 14 */}
          <h2 id="servicios-productizados" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Escalar con cabeza: servicios productizados frente a contratar estructura
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando llegas al tope de horas facturables, no tienes que convertirte obligatoriamente en una agencia con diez nóminas fijas. Empaquetar tu mejor solución repetida en un <strong>servicio productizado</strong> (plantillas, SOPs, alcance fijo y precio transparente) duplica tu eficiencia por proyecto.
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

          <CodeBlock
            code={`// Como transformar un servicio artesanal en Servicio Productizado:
// 1. Elige el problema que ya resolviste 5 veces con exito.
// 2. Define exactamente 4 entregables identicos, plazo fijo (ej. 10 dias) y precio cerrado.
// 3. Usa checklists y plantillas reutilizables para bajar tu esfuerzo de 25h a 10h con mayor calidad.`}
            language="javascript"
            title="diseno_servicio_productizado.js"
          />
          <MistakeCard
            title="Montar una agencia con costes fijos altos solo por ego cuando preferías el trabajo técnico"
            language="javascript"
            wrongCode={`// Contratar 3 personas fijas sin tener 6 meses de ingresos recurrentes asegurados`}
            errorText="Dejas de hacer lo que te gusta para pasar 40 horas a la semana resolviendo ventas y nóminas."
            fixedCode={`// Escalar primero tarifas, productizacion y alianzas puntuales con otros especialistas`}
            explanation="Crecer en margen neto importa siempre más que crecer en facturación bruta o empleados."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Identifica qué parte de tu trabajo se repite casi igual en cada cliente y diseña su versión productizada con plazo fijo."
            ]}
            solutionCode={`// Ejemplo: "Pack Diagnóstico + Optimización en 7 días por precio fijo con entrega estandarizada."`}
            language="javascript"
            solutionExplanation="Los clientes valoran saber exactamente qué compran, cuánto cuesta y cuándo lo reciben."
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
            <strong>Introducción:</strong> El éxito como independiente no depende de un golpe de suerte viral sino de cien acciones pequeñas sostenidas durante un trimestre. Sigue esta secuencia de 30–60–90 días para transformar habilidades técnicas en negocio ordenado.
          </p>
          <CodeBlock
            code={`// Plan 90 dias freelance:
const trimestre = {
  mes1_Base: "Definir nicho + 2 casos estudio + tarifa minima real + avisar red cercana + 60 prospecciones",
  mes2_Cierre: "Llamadas diagnostico + propuestas 3 opciones + contrato con anticipo 50% + cuentas separadas",
  mes3_Estabilidad: "Reportes viernes impecables + pedir referidos + evaluar subida tarifa + rutina anti-hambruna"
};
console.log(trimestre);`}
            language="javascript"
            title="plan_90_dias_freelance.js"
          />
          <MistakeCard
            title="Medir tu semana por 'horas sentado frente al PC' en vez de conversaciones comerciales y entregables"
            language="bash"
            wrongCode={`# Cambiar 14 veces el color de tu web portfolio mientras enviaste 0 mensajes a clientes`}
            errorText="La actividad estética interna disfraza la falta de validación comercial."
            fixedCode={`# Priorizar siempre primero las acciones que generan conversaciones e ingresos reales`}
            explanation="Una web simple clara más cuatro contactos diarios genera más clientes que el portafolio más premiado escondido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Define tu meta semanal controlable para los próximos 30 días (ej. 15 contactos personalizados + 1 caso publicado) y comprométete en calendario."
            ]}
            solutionCode={`// Registra tus avances cada viernes en tu pipeline simple de 4 columnas.`}
            language="javascript"
            solutionExplanation="Medir acciones bajo tu control mantiene la calma cuando los ciclos de cierre tardan semanas."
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

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Planes y Calculadoras para Tu Carrera Freelance
          </h2>
          <p className="text-slate-600 mb-8">
            Herramientas prácticas en JavaScript y JSON para fijar precios, armar propuestas, organizar cuentas y controlar tu capacidad mensual.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculador completo de Tarifa Hora y Tarifa Día</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function tarifas(netoAnual, impuestos, fijos, horasFacturables = 1100) {
  const tarifaH = Math.ceil(((netoAnual + fijos) / (1 - impuestos)) / horasFacturables);
  return { tarifaHora: tarifaH, jornadaDia6h: tarifaH * 6 };
}
console.log(tarifas(36000, 0.28, 3000));`}
              language="javascript"
              title="proyecto_1_tarifa_hora_dia.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla de presupuesto en 3 opciones JSON</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "validezDias": 15,
  "anticipoPorcentaje": 50,
  "opcionEsencial": { "precio": 1200, "rondasRevision": 1 },
  "opcionRecomendada": { "precio": 1950, "rondasRevision": 2, "soporteDias": 30 },
  "opcionIntegral": { "precio": 3100, "rondasRevision": 3, "soporteDias": 60, "formacion": true }
}`}
              language="json"
              title="proyecto_2_propuesta_3_niveles.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Control de concentración de clientes (regla anti-dependencia)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const clientesMes = [1800, 950, 800, 650];
const total = clientesMes.reduce((a, b) => a + b, 0);
const maxPeso = ((Math.max(...clientesMes) / total) * 100).toFixed(1);
console.log("Peso maximo 1 solo cliente:", maxPeso + "% (ideal <= 45%)");`}
              language="javascript"
              title="proyecto_3_riesgo_concentracion.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Reparto automático de factura cobrada (3 cuentas)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function repartirCobro(bruto) {
  return {
    impuestos30: bruto * 0.30,
    reservaNegocio15: bruto * 0.15,
    disponibleSueldo55: bruto * 0.55
  };
}
console.log(repartirCobro(2400));`}
              language="javascript"
              title="proyecto_4_reparto_cobro.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Checklist de onboarding y contrato antes de arrancar proyecto</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "contratoFirmado": true,
  "anticipo50EnBanco": true,
  "exclusionesExplicitas": true,
  "accesosYBriefingCompletos": true,
  "primerReporteViernesAgendado": true
}`}
              language="json"
              title="proyecto_5_checklist_arranque.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Planificador de capacidad semanal (horas tope por cliente)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`const capacidadFacturableSemana = 24;
const proyectosActivosHoras = [10, 8, 4];
const usadas = proyectosActivosHoras.reduce((a, b) => a + b, 0);
console.log("Horas libres para nuevo proyecto:", capacidadFacturableSemana - usadas);`}
              language="javascript"
              title="proyecto_6_capacidad_semanal.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Freelancing Profesional (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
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
