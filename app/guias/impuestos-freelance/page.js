import Link from 'next/link';
import Image from 'next/image';
import {
  Calculator, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, FileText, Landmark, AlertTriangle, CheckCircle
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
  title: "Impuestos para Freelancers desde Cero: Reservas, Facturación y Deducciones (2026)",
  description: "Guía práctica de contabilidad e impuestos freelance en 15 capítulos: bruto frente a neto, IVA/IRPF, cuentas separadas, facturación internacional, gastos deducibles, pagos trimestrales y 6 modelos organizativos.",
  openGraph: {
    title: "Impuestos para Freelancers desde Cero: Reservas, Facturación y Deducciones (2026)",
    description: "Organiza tus facturas, reservas fiscales, comprobantes deducibles y calendario trimestral sin sobresaltos ni recargos.",
    url: "https://aldiadetodo.com/guias/impuestos-freelance",
    type: "article",
    images: [{ url: '/images/guias/impuestos.png' }]
  },
  alternates: { canonical: '/guias/impuestos-freelance' },
};

const chapters = [
  { id: "01", label: "Facturación bruta, IVA recaudado e ingreso neto real del independiente", href: "#bruto-iva-neto" },
  { id: "02", label: "Los tres bloques fiscales habituales: renta, impuesto al consumo y seguridad social", href: "#tres-bloques-fiscales" },
  { id: "03", label: "El sistema de tres cuentas bancarias y el apartado fiscal automático", href: "#sistema-tres-cuentas" },
  { id: "04", label: "Cómo emitir facturas legales sin errores formales que bloqueen pagos", href: "#emitir-facturas-bien" },
  { id: "05", label: "Clientes nacionales frente a exportación de servicios al extranjero", href: "#clientes-internacionales" },
  { id: "06", label: "Gastos deducibles reales: el criterio estricto de afectación a la actividad", href: "#gastos-deducibles" },
  { id: "07", label: "Gastos mixtos delicados (vivienda, móvil, vehículo) sin disparar inspecciones", href: "#gastos-mixtos-cuidado" },
  { id: "08", label: "Tu libro de ingresos y gastos al día en diez minutos por semana", href: "#libro-diez-minutos" },
  { id: "09", label: "Pagos fraccionados trimestrales y cómo evitar la trampa del primer año", href: "#pagos-trimestrales" },
  { id: "10", label: "Retenciones en factura y conciliación bancaria mensual exacta", href: "#retenciones-conciliacion" },
  { id: "11", label: "Cuándo contratar gestoría o contador (y qué revisarle cada trimestre)", href: "#cuando-gestoria" },
  { id: "12", label: "Persona física o autónomo frente a sociedad mercantil: el umbral real", href: "#autonomo-vs-sociedad" },
  { id: "13", label: "Archivo digital ordenado de facturas ante inspecciones o auditorías", href: "#archivo-digital-ordenado" },
  { id: "14", label: "Cobros en divisas extranjeras, pasarelas de pago y diferencias de cambio", href: "#divisas-y-pasarelas" },
  { id: "15", label: "Calendario fiscal anual y checklist completo de cierre trimestral", href: "#calendario-cierre-trimestral" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos y Flujo Fiscal",
    subtitle: "IVA no es ingreso, renta/cuotas, sistema de 3 cuentas, facturas y exterior",
    chapters: [
      { id: "imp-01", num: "01", label: "Bruto vs IVA vs Neto", href: "#bruto-iva-neto" },
      { id: "imp-02", num: "02", label: "Tres bloques fiscales", href: "#tres-bloques-fiscales" },
      { id: "imp-03", num: "03", label: "Sistema 3 cuentas", href: "#sistema-tres-cuentas" },
      { id: "imp-04", num: "04", label: "Facturas sin errores", href: "#emitir-facturas-bien" },
      { id: "imp-05", num: "05", label: "Exportación de servicios", href: "#clientes-internacionales" },
    ],
  },
  {
    levelNumber: 2,
    title: "Deducciones, Libros y Trimestrales",
    subtitle: "Gastos deducibles, gastos mixtos, registro semanal, trimestrales y retenciones",
    chapters: [
      { id: "imp-06", num: "06", label: "Gastos deducibles", href: "#gastos-deducibles" },
      { id: "imp-07", num: "07", label: "Gastos mixtos delicados", href: "#gastos-mixtos-cuidado" },
      { id: "imp-08", num: "08", label: "Libro en 10 min/semana", href: "#libro-diez-minutos" },
      { id: "imp-09", num: "09", label: "Pagos trimestrales", href: "#pagos-trimestrales" },
      { id: "imp-10", num: "10", label: "Retenciones y conciliación", href: "#retenciones-conciliacion" },
    ],
  },
  {
    levelNumber: 3,
    title: "Gestoría, Sociedad y Divisas",
    subtitle: "Trabajar con asesoría, umbral de sociedad mercantil, archivo y multidivisa",
    chapters: [
      { id: "imp-11", num: "11", label: "Gestoría o contador", href: "#cuando-gestoria" },
      { id: "imp-12", num: "12", label: "Persona física vs sociedad", href: "#autonomo-vs-sociedad" },
      { id: "imp-13", num: "13", label: "Archivo para auditoría", href: "#archivo-digital-ordenado" },
      { id: "imp-14", num: "14", label: "Cobros en divisas", href: "#divisas-y-pasarelas" },
    ],
  },
  {
    levelNumber: 4,
    title: "Calendario sin Sobresaltos",
    subtitle: "Rutina anual y checklist exacto antes de cada cierre fiscal",
    chapters: [
      { id: "imp-15", num: "15", label: "Calendario y cierre", href: "#calendario-cierre-trimestral" },
    ],
  },
];

const glossaryTerms = [
  { term: "Base Imponible", definition: "Importe neto de tus servicios facturados antes de sumar impuestos indirectos (IVA) o restar retenciones fiscales.", example: "Servicio $1,000 + 21 % IVA = Base $1,000" },
  { term: "Impuesto Indirecto (IVA / IGV)", definition: "Impuesto al consumo que recaudas temporalmente del cliente por encargo de la autoridad fiscal y luego liquidas descontando el IVA soportado.", example: "Nunca es dinero tuyo para gastar" },
  { term: "Impuesto sobre la Renta (IRPF / ISR)", definition: "Impuesto directo progresivo aplicado sobre tu beneficio neto real (ingresos menos gastos deducibles).", example: "Ahorrar un 20–30 % en reserva" },
  { term: "Beneficio Neto Fiscal", definition: "Diferencia entre ingresos computables del periodo y gastos necesarios legalmente deducibles antes de impuestos personales.", example: "$40,000 ingresos - $5,000 gastos = $35,000" },
  { term: "Gasto Deducible", definition: "Desembolso vinculado directamente a generar ingresos de tu actividad, respaldado por factura completa a tu nombre fiscal y justificación contable.", example: "Servidor cloud, software, gestoría" },
  { term: "Gasto Mixto", definition: "Gasto utilizado tanto para uso personal como profesional (vivienda, teléfono, coche), sujeto habitualmente a límites estrictos por jurisdicción.", example: "Requiere criterio estricto de tu asesor" },
  { term: "Apartado Fiscal (Tax Vault)", definition: "Subcuenta bancaria separada donde transfieres automáticamente un porcentaje fijo de cada cobro el mismo día en que entra.", example: "25–30 % apartado intocable" },
  { term: "Pago Fraccionado / Adelanto Trimestral", definition: "Pago a cuenta realizado cada trimestre sobre beneficios acumulados que luego se descuenta en la declaración anual final.", example: "Evita facturas gigantes de golpe en abril/junio" },
  { term: "Retención en Factura", definition: "Porcentaje de impuesto sobre la renta que el cliente empresa descuenta de tu cobro e ingresa directamente a Hacienda a tu nombre.", example: "Verificada mediante certificado anual" },
  { term: "Inversión del Sujeto Pasivo", definition: "Regla en operaciones B2B internacionales (ej. intracomunitarias UE o exportación) donde la factura va sin IVA local y liquida el cliente en destino.", example: "Exige alta previa (ej. ROI/VIES en UE)" },
  { term: "Facturación Correlativa", definition: "Numeración secuencial continua y sin saltos ni fechas desordenadas en todas las facturas emitidas durante el año fiscal.", example: "2026-001, 2026-002, 2026-003" },
  { term: "Factura Rectificativa / Nota de Crédito", definition: "Documento contable oficial emitido para corregir o anular una factura emitida con error sin borrar ni reutilizar su número.", example: "Nunca editar ni borrar en secreto una emitida" },
  { term: "Conciliación Bancaria", definition: "Proceso mensual de verificar que cada movimiento de entrada y salida en tu extracto bancario coincide exactamente con una factura o recibo.", example: "Evita olvidar gastos deducibles pagados con tarjeta" },
  { term: "Amortización de Activos", definition: "Deducción gradual durante varios años fiscales del coste de equipos duraderos caros (portátil, cámara) en vez de imputarlo todo en un día según ley local.", example: "Ordenador de $2,400 amortizado en 3–4 años" },
  { term: "Diferencia de Cambio (FX)", definition: "Variación en divisa local entre la fecha en que emites factura en dólares/libras y el día real en que el banco liquida el dinero en tu cuenta.", example: "Registrar importe exacto recibido en divisa fiscal" },
  { term: "Sociedad Unipersonal (SL / LLC)", definition: "Persona jurídica distinta al profesional con contabilidad mercantil propia, mayores costes fijos anuales y tributación societaria específica.", example: "Solo suele compensar tras superar cierto beneficio" },
  { term: "Recargo / Interés de Demora", definition: "Penalización económica automática por presentar fuera de plazo o ingresar tarde una declaración tributaria obligatoria.", example: "Prevenible con calendario y reservas" },
  { term: "Pre-Cierre Fiscal (Noviembre)", definition: "Simulación realizada un mes antes de cerrar el año fiscal para estimar cuota final y ajustar pagos o compras realmente necesarias antes del 31 de diciembre.", example: "Cero sorpresas en la renta anual" },
];

const faqs = [
  {
    q: "¿Cuánto dinero debo apartar automáticamente de cada cobro para no tener sustos fiscales?",
    a: "Como regla conservadora inicial si aún no tienes histórico fiscal con tu gestor, apartar el 100 % del IVA/impuesto indirecto recaudado más entre un 20 % y un 30 % de tu beneficio neto en una cuenta separada cubre con tranquilidad la gran mayoría de escenarios. Al cerrar tu primer año ajustas el porcentaje real exacto con tu contador."
  },
  {
    q: "¿Puedo deducir la compra completa de un ordenador o teléfono el primer mes?",
    a: "Depende del límite unitario de bien de inversión y de la normativa de tu país: muchos países permiten deducir directo bienes menores hasta cierto umbral y obligan a amortizar en varios años equipos de mayor valor, siempre proporcional al uso profesional real."
  },
  {
    q: "¿Qué pasa si me equivoco en el importe o los datos de una factura ya enviada al cliente?",
    a: "Nunca borres el número ni edites en silencio el PDF reutilizando el mismo número si ya se contabilizó. Emite una factura rectificativa o nota de crédito haciendo referencia al número original erróneo y emite la factura correcta con el siguiente número correlativo."
  },
  {
    q: "¿Conviene abrir una sociedad mercantil (SL/LLC/SAS) nada más empezar a facturar como freelance?",
    a: "Habitualmente no. Una sociedad implica constitución notarial, gestoría mensual mucho más cara, libros mercantiles, impuestos societarios y requisitos administrativos para retirar dinero a tu cuenta personal. Para la mayoría de independientes al empezar, operar como persona física/autónomo es mucho más ágil y barato hasta consolidar ingresos altos."
  },
  {
    q: "¿Si trabajo desde casa puedo deducir automáticamente el 50 % del alquiler y la luz?",
    a: "Ten mucho cuidado aquí: las autoridades fiscales de casi todos los países exigen requisitos estrictos (superficie real destinada exclusivamente a oficina, afectación declarada en el alta fiscal o contratos separados) y vigilan de cerca deducciones infladas de vivienda particular. Consulta exactamente los porcentajes permitidos en tu jurisdicción."
  },
  {
    q: "¿Qué ocurre si cobro por Stripe, PayPal o Wise y luego transfiero menos dinero a mi banco?",
    a: "Contablemente debes registrar el importe bruto facturado al cliente como ingreso y registrar la comisión exacta de Stripe/PayPal/Wise como gasto financiero deducible aparte usando sus facturas mensuales de comisiones. Declarar solo lo que llega neto al banco descuadra frente a los modelos fiscales."
  },
  {
    q: "¿Necesito contratar contador o puedo llevarlo yo solo?",
    a: "Si emites pocas facturas sencillas nacionales en un régimen simplificado y dominas tu portal tributario local, puedes llevarlo ordenado tú mismo. Sin embargo, en cuanto tienes clientes internacionales, retenciones, IVA multidivisa o crecimientos de ingresos, una buena gestoría suele ahorrar más en errores evitados y deducciones legales correctas de lo que cuesta."
  },
  {
    q: "¿Cuánto tiempo debo guardar las facturas recibidas, emitidas y extractos bancarios?",
    a: "El plazo legal de prescripción tributaria varía habitualmente entre 4 y 7 años según el país (y más tiempo para amortizaciones o bienes inmuebles). Mantener copias PDF ordenadas por año y trimestre en dos ubicaciones seguras te protege totalmente."
  },
];

export default function GuiaImpuestosFreelance() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Impuestos para Freelancers desde Cero: Reservas, Facturación y Deducciones (2026)',
    description: 'Manual práctico de organización contable y fiscal para profesionales independientes en 15 capítulos: cuentas separadas, facturación, deducciones y calendario.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-18',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/impuestos-freelance',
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
              <Calculator className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Impuestos Freelance <span className="text-orange-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Controla tu contabilidad independiente sin miedo a fin de trimestre: 15 capítulos sobre apartado fiscal automático, facturación nacional y exterior, gastos deducibles, divisas y 6 plantillas prácticas.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><FileText className="w-4 h-4 text-orange-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Landmark className="w-4 h-4 text-orange-600" /> Reservas + Facturación</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Wrench className="w-4 h-4 text-orange-600" /> 6 plantillas + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-orange-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Impuestos y Contabilidad Freelance desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/impuestos.png" alt="Guía educativa sobre impuestos y contabilidad para freelancers" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y fiscal (YMYL):</strong> Esta guía presenta principios universales de orden contable, facturación y prevención financiera para trabajadores independientes. Los tipos impositivos, umbrales deducibles y obligaciones formales cambian según país, región y ejercicio fiscal; consulta siempre a un contador o asesor fiscal colegiado de tu jurisdicción antes de presentar declaraciones.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-orange-500 pl-6 bg-orange-50/70 py-6 rounded-r-3xl pr-6">
            La mayoría de multas y agobios tributarios de un independiente no ocurren por mala fe sino por desorden: gastar el IVA cobrado como si fuera ingreso propio, olvidar guardar facturas deducibles y llegar a fin de trimestre sin reserva líquida.
          </p>

          <GuideProgressIndex guideSlug="impuestos-freelance" levels={levels} accentColor="orange" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos y Flujo Fiscal</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: bruto frente a neto, 3 bloques de impuestos, 3 cuentas bancarias y facturación.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="bruto-iva-neto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 1. Facturación bruta, IVA recaudado e ingreso neto real del independiente
          </h2>
          <p>
            El primer cambio mental que necesita cualquier trabajador independiente al cobrar su primera factura es dejar de confundir el saldo total que entra en el banco con dinero disponible para gastar. Cuando emites una factura por $1,000 de servicios más un 21 % de impuesto al consumo ($1,210 ingresados en tu cuenta), esos $210 nunca te han pertenecido ni un solo segundo: actúas únicamente como recaudador temporal por cuenta de la autoridad fiscal.
          </p>
          <p>
            Sobre los $1,000 restantes —tu verdadera <strong>base imponible</strong>— todavía debes descontar dos capas adicionales antes de saber cuánto dinero neto te queda libre: tus gastos operativos del mes y la provisión proporcional de impuesto sobre la renta (IRPF, ISR o equivalente en tu país), que habitualmente oscila entre un 20 % y un 30 % del beneficio neto. Por eso todos tus presupuestos, análisis de rentabilidad y metas de ahorro deben calcularse siempre sobre base imponible sin IVA y considerando tu carga fiscal real.
          </p>
          <p>
            Incorporar ese peso tributario desde el primer día en tu tarifa horaria es lo que evita trabajar jornadas interminables para descubrir en abril o junio que tu ingreso neto real fue un tercio inferior al previsto. Utiliza la fórmula y la calculadora inferior para visualizar el puente exacto entre lo que cobras al cliente y lo que realmente conservas.
          </p>

          <FormulaCard
            title="Provisión inmediata de IVA e IRPF al cobrar una factura"
            formula="Disponible Real Antes de Gastos = Base Imponible − (Base Imponible × % Reserva Renta)"
            accentColor="orange"
            variables={[
              { symbol: "Base Imponible", label: "Precio neto acordado del servicio antes de impuestos indirectos" },
              { symbol: "IVA / IGV", label: "Impuesto indirecto cobrado al cliente: se aparta al 100 % el mismo día" },
              { symbol: "% Reserva Renta", label: "Margen conservador (20–30 %) para adelantos trimestrales y renta anual" },
              { symbol: "Total Banco", label: "Base Imponible + IVA recaudado (nunca equivale a tu ganancia)" }
            ]}
            example={{
              title: "Desglose de una factura cobrada de $1,000 + 21 % IVA",
              inputs: ["Base imponible: $1,000", "IVA 21 %: $210", "Reserva renta 25 %: $250"],
              calculation: "1. Total ingresado en cuenta bancaria: $1,000 + $210 = $1,210\n2. Apartado fiscal inmediato (100 % IVA + 25 % renta): $210 + $250 = $460\n3. Ingreso neto disponible antes de gastos fijos y cuota social: $1,000 − $250 = $750",
              result: "De $1,210 cobrados en banco, $460 son impuestos y $750 quedan para negocio y sueldo"
            }}
            takeaway="Todo presupuesto y objetivo de ingresos freelance se calcula siempre sobre Base Imponible sin IVA."
          />

          <FinanceCalculatorCard
            mode="freelanceRate"
            title="Calculadora de tarifa freelance ajustada a impuestos y horas no facturables"
            subtitle="Comprueba cuánto debes facturar por hora para alcanzar tu neto objetivo tras pagar impuestos y gastos"
            accentColor="orange"
            defaults={{
              targetNetAnnual: 36000,
              annualExpenses: 4800,
              taxPct: 28,
              billableWeeks: 44,
              billableHoursWeek: 25
            }}
          />

          <MythVsEvidenceCard
            title="Confundir el saldo total bancario con beneficio propio"
            mythLabel="Mito o error frecuente"
            myth="Celebrar que entraron $3,630 en tu cuenta bancaria y gastar $3,200 durante el mes olvidando que $630 eran de IVA recaudado y otra parte corresponde a renta."
            consequence="Al llegar el cierre del trimestre o la liquidación anual te faltan entre $1,200 y $1,800 en efectivo, obligándote a pedir aplazamientos con intereses o endeudarte."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Transferir el mismo día del cobro el 100 % del impuesto indirecto recaudado más un 25 % de la base imponible a una subcuenta fiscal separada."
            explanation="El dinero que sacas de tu vista el día del ingreso deja de generar una falsa sensación de riqueza y garantiza liquidez puntual en cada vencimiento."
            source="Principios contables básicos de devengo y gestión de tesorería para autónomos."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Toma tu última factura emitida —o una tarifa de ejemplo de $1,500 de base— y desglosa exactamente cuánto corresponde a IVA local, cuánto apartar para renta (25 %) y cuánto queda disponible neto.",
              "Ajusta la tasa fiscal en la calculadora superior para comprobar cómo sube tu tarifa mínima si pasas del 20 % al 30 % de carga impositiva."
            ]}
            solutionText={`Ejemplo con Base $1,500 y 21 % de IVA:\n- Total transferido por el cliente: $1,815\n- IVA apartado íntegro (100 %): $315\n- Provisión renta sobre base (25 %): $375\n- Total a mover a Subcuenta Fiscal el mismo día: $690\n- Disponible real para gastos operativos, cuota social y sueldo propio: $1,125`}
            solutionExplanation="Razonar desde el primer día con cifras netas realistas elimina las ilusiones de liquidez y te ayuda a fijar tarifas sostenibles."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-01" accentColor="orange" objective="Separas claramente facturación bruta, impuesto indirecto y beneficio real." />

          {/* CAP 2 */}
          <h2 id="tres-bloques-fiscales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 2. Los tres bloques fiscales habituales: renta, impuesto al consumo y seguridad social
          </h2>
          <p>
            Aunque las siglas, los formularios y los tipos impositivos cambian radicalmente entre España, México, Colombia, Argentina, Chile o Estados Unidos, casi todo trabajador independiente en cualquier jurisdicción gestiona exactamente tres bloques tributarios independientes. Confundirlos o asumir que pagar uno cubre los demás suele provocar olvidos formales que cuestan sanciones innecesarias.
          </p>
          <p>
            El primer bloque es el <strong>impuesto sobre la renta</strong> (IRPF, ISR o Income Tax), un impuesto directo y generalmente progresivo que grava tu beneficio neto anual: ingresos computables menos gastos legalmente deducibles. El segundo bloque es el <strong>impuesto indirecto sobre el consumo</strong> (IVA, IGV o GST), donde liquidas la diferencia entre el impuesto cobrado a tus clientes y el pagado a tus proveedores afectos. El tercer bloque corresponde a la <strong>seguridad social o cotización previsional</strong> (RETA, IMSS, Self-Employment Tax), que cubre salud y jubilación con reglas propias.
          </p>
          <p>
            Un principio clave en casi todos los países es que la obligación formal de declarar no desaparece por haber facturado cero en un trimestre concreto. Mientras tu alta fiscal siga activa, debes presentar puntualmente tus declaraciones —aunque el resultado sea cero o negativo— para evitar multas automáticas por omisión de presentación.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Bloque tributario</th>
                  <th className="p-4 font-bold">Sobre qué se calcula</th>
                  <th className="p-4 font-bold">Frecuencia típica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">1. Renta (IRPF / ISR / Income Tax)</td>
                  <td className="p-4 text-slate-700">Beneficio neto (Ingresos − Gastos deducibles)</td>
                  <td className="p-4 text-slate-700">Pagos a cuenta trimestrales + regularización anual</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">2. Consumo (IVA / IGV / GST)</td>
                  <td className="p-4 text-slate-700">IVA cobrado a clientes menos IVA pagado en gastos</td>
                  <td className="p-4 text-slate-700">Mensual o trimestral según volumen y país</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">3. Seguridad Social / Autónomos</td>
                  <td className="p-4 text-slate-700">Cuota fija, por tramos de ingresos o % beneficio</td>
                  <td className="p-4 text-slate-700">Mensual (o trimestral ej. SE Tax)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <EditorialTemplateCard
            title="Las 3 preguntas exactas para hacer a tu asesor fiscal antes de la factura #1"
            category="Alta fiscal"
            accentColor="orange"
            template={`GUION PARA PRIMERA CONSULTA CON CONTADOR / ASESOR LOCAL:
1. Régimen y cotización:
   "Con una previsión anual de $[importe estimado] en servicios de [actividad], ¿qué régimen fiscal de renta y qué tramo o modalidad de seguridad social me corresponde legalmente?"

2. Impuesto al consumo y exportación:
   "¿Mis facturas a clientes nacionales llevan [IVA/IGV] y retención? Si facturo a empresas en el extranjero, ¿qué alta previa o leyenda legal exacta debo incluir?"

3. Calendario formal obligatorio:
   "¿Cuáles son los nombres exactos de los formularios mensuales, trimestrales y anuales que debo presentar (incluso si un periodo facturo $0) y sus fechas límite oficiales?"`}
            usageTip="Pide siempre las respuestas resumidas por correo electrónico tras la consulta; ese email se convierte en tu hoja de referencia durante todo tu primer año fiscal."
          />

          <MythVsEvidenceCard
            title="Omitir declaraciones en trimestres sin facturación"
            mythLabel="Mito o error frecuente"
            myth="No presentar el modelo trimestral ni informativo porque este trimestre facturé cero euros y no hay nada que pagar."
            consequence="Muchas administraciones tributarias aplican sanciones automáticas por falta de presentación formal incluso cuando la cuota a ingresar era exactamente $0."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Presentar puntualmente en plazo cada formulario asociado a tu alta fiscal —marcado 'sin actividad' o saldo cero cuando corresponda— hasta tramitar una baja formal."
            explanation="Cumplir con las obligaciones formales en fecha cuesta diez minutos y te ahorra requerimientos y multas evitables."
            source="Normativa general de obligaciones formales tributarias (AEAT / SAT / IRS)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Anota hoy cómo se llaman exactamente en tu país los tres bloques anteriores (renta, consumo y seguridad social) y la periodicidad de cada uno.",
              "Confirma si existe algún régimen simplificado para el primer año o tope de ingresos que pueda aplicarte."
            ]}
            solutionText={`Ejemplos de referencia rápida (verificar siempre normativa vigente local):\n- España: IRPF (Modelo 130 / Renta anual) + IVA (Modelo 303 / 390) + RETA por tramos.\n- México: Régimen RESICO o PFAE (ISR mensual y anual) + IVA mensual + IMSS voluntario.\n- EE. UU.: Federal/State Income Tax + Self-Employment Tax (pagos estimados trimestrales 1040-ES).`}
            solutionExplanation="Conocer los nombres oficiales de tus impuestos locales te permite leer cualquier recordatorio del fisco o de tu asesoría con total claridad."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-02" accentColor="orange" objective="Distingues los tres bloques tributarios y sus obligaciones formales." />

          {/* CAP 3 */}
          <h2 id="sistema-tres-cuentas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Landmark className="w-8 h-8 text-orange-600 shrink-0" /> 3. El sistema de tres cuentas bancarias y el apartado fiscal automático
          </h2>
          <p>
            Confiar en tu fuerza de voluntad para recordar cuánto del saldo de tu cuenta corriente pertenece a Hacienda falla tarde o temprano. El método más eficaz para no deber jamás un solo euro al fisco es estructural y físico: separar el dinero en tres compartimentos bancarios diferenciados desde el mismo día en que recibes cada transferencia de cliente.
          </p>
          <p>
            La <strong>Cuenta 1 (Operativa de Negocio)</strong> recibe el 100 % de tus cobros y paga exclusivamente gastos afectos a tu actividad (software, gestoría, dominio, equipo), dejando un margen del 10–15 % para renovación y colchón. La <strong>Cuenta 2 (Apartado Fiscal / Tax Vault)</strong> recibe de inmediato el 100 % del IVA cobrado más un 25–30 % de la base imponible; de esa subcuenta solo sale dinero para pagar impuestos. La <strong>Cuenta 3 (Personal)</strong> recibe tu sueldo mensual fijo para vivienda, supermercado y ocio.
          </p>
          <p>
            Además de eliminar el pánico trimestral, esta separación bancaria aporta un beneficio probatorio enorme: si alguna vez recibes una comprobación tributaria, tus movimientos profesionales están completamente aislados de tus compras domésticas, facilitando conciliaciones limpias en cuestión de minutos.
          </p>

          <ScenarioCompareCard
            title="Cuenta única mezclada frente a sistema de tres cuentas"
            subtitle="Cómo cambia tu liquidez trimestral y claridad contable sobre una factura de $2,000 + 21 % IVA ($2,420)"
            accentColor="orange"
            scenarios={[
              {
                label: "Sin hucha fiscal (cuenta única)",
                badge: "Alto riesgo de déficit",
                tone: "rose",
                metrics: [
                  { label: "Saldo visible en banco", value: "$2,420 mezclados" },
                  { label: "Reserva fiscal apartada", value: "$0 reservados" },
                  { label: "Llegada del trimestre", value: "Estrés y descuadre de caja" }
                ],
                summary: "Los gastos personales y los impuestos compiten por el mismo saldo; además pierdes deducciones válidas enterradas entre compras del súper."
              },
              {
                label: "Sistema de 3 cuentas",
                badge: "Cero sustos trimestrales",
                tone: "emerald",
                metrics: [
                  { label: "Subcuenta Impuestos", value: "$920 ($420 IVA + $500 renta)" },
                  { label: "Cuenta Operativa (15 %)", value: "$300 (gastos y colchón)" },
                  { label: "Disponible Sueldo Personal", value: "$1,200 limpios" }
                ],
                summary: "Cuando vence el trimestre, el dinero ya espera completo en tu subcuenta fiscal y el extracto profesional está 100 % limpio."
              }
            ]}
            takeaway="Si tu banco ofrece subcuentas o huchas digitales sin comisión, configurar el apartado fiscal lleva menos de cinco minutos."
          />

          <MythVsEvidenceCard
            title="Mezclar gastos familiares y profesionales en una sola tarjeta"
            mythLabel="Mito o error frecuente"
            myth="Cobrar a clientes y pagar el supermercado, suscripciones de ocio y software profesional desde la misma cuenta personal para 'no complicarse abriendo otra'."
            consequence="Cada trimestre pierdes horas filtrando cientos de movimientos privados, olvidas deducir gastos legítimos y complicas enormemente cualquier revisión bancaria."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Operar con una cuenta y tarjeta dedicadas en exclusiva a tu actividad profesional, separando inmediatamente el apartado fiscal y transfiriendo un sueldo fijo a tu cuenta personal."
            explanation="El aislamiento bancario simplifica tu contabilidad, mejora el control de márgenes y protege tu privacidad financiera ante inspecciones."
            source="Buenas prácticas de organización contable para profesionales independientes."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Abre hoy una cuenta o subcuenta bancaria sin comisiones etiquetada 'Reserva Fiscal' y establece la regla de transferir allí tu porcentaje el mismo día de cada cobro.",
              "Revisa tus suscripciones profesionales actuales (hosting, herramientas, telefonía profesional) para domiciliarlas en tu tarjeta exclusiva de negocio."
            ]}
            solutionText={`Regla operativa rápida al recibir un pago:\n1. Identifica el IVA recaudado → transfiere el 100 % a 'Reserva Fiscal'.\n2. Calcula el 25 % de la base imponible → transfiere también a 'Reserva Fiscal'.\n3. Deja el 15 % de la base en 'Operativa Negocio' para gastos fijos.\n4. Transfiere el resto (o tu sueldo mensual fijo) a tu 'Cuenta Personal'.`}
            solutionExplanation="Ver tu colchón fiscal cubierto semanas antes del vencimiento trimestral elimina por completo la ansiedad al abrir el correo de tu asesoría."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-03" accentColor="orange" objective="Aislas dinero fiscal en una subcuenta dedicada desde el día de cobro." />

          {/* CAP 4 */}
          <h2 id="emitir-facturas-bien" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FileText className="w-8 h-8 text-orange-600 shrink-0" /> 4. Cómo emitir facturas legales sin errores formales que bloqueen pagos
          </h2>
          <p>
            En el entorno B2B, una factura con un error formal mínimo —un número repetido, una razón social abreviada, la falta del identificador fiscal del cliente o una fecha incoherente con la serie correlativa— es devuelta automáticamente por el departamento de administración del cliente. Ese pequeño descuido puede retrasar tu cobro entre dos y cuatro semanas hasta el siguiente ciclo de pagos de la empresa.
          </p>
          <p>
            Toda factura válida sigue dos reglas estructurales estrictas: <strong>integridad de datos</strong> (tus datos fiscales completos, los del cliente, descripción inequívoca del servicio, desglose de base, impuestos y vencimiento) y <strong>numeración correlativa continua</strong>. Nunca puedes saltar números arbitrariamente ni emitir la factura 2026-015 con fecha anterior a la 2026-014.
          </p>
          <p>
            Asimismo, conviene anticiparte a los sistemas de facturación electrónica obligatoria que están desplegándose o ya rigen en muchos países (como CFDI en México, facturación electrónica en Colombia/Chile/Perú o Verifactu y factura B2B en España). Emplear desde el principio un software de facturación sencillo homologado evita errores de cálculo, numeración y formato.
          </p>

          <EditorialTemplateCard
            title="Plantilla de verificación previa: 6 campos obligatorios de toda factura válida"
            category="Facturación sin rechazos"
            accentColor="orange"
            template={`CHECKLIST ANTES DE ENVIAR CADA FACTURA:
1. Serie y número correlativo único + Fecha de emisión coherente:
   Ejemplo: Serie 2026-014 | Fecha: 15/06/2026 (nunca anterior a la 2026-013).
2. Tus datos fiscales completos:
   Nombre legal completo, ID fiscal (NIF / RFC / RUT / EIN) y domicilio fiscal declarado.
3. Datos fiscales exactos del cliente:
   Razón social legal (no solo nombre comercial), ID fiscal y dirección de facturación.
4. Descripción clara y fecha de prestación:
   Concepto específico del servicio (evitar textos vagos como "servicios varios").
5. Desglose numérico transparente:
   Base imponible + % e importe de IVA/IGV (o mención legal exacta de exención) − Retención si aplica = Total a transferir.
6. Condiciones y datos de cobro:
   Cuenta bancaria completa (IBAN/SWIFT o CLABE) + fecha explícita de vencimiento (ej. "Pago a 15 días").`}
            usageTip="Antes de emitir la primera factura a un cliente nuevo, solicita por correo su 'ficha de datos de facturación' y el correo exacto del departamento de cuentas por pagar."
          />

          <MythVsEvidenceCard
            title="Borrar o sobrescribir una factura ya enviada para corregir un fallo"
            mythLabel="Mito o error frecuente"
            myth="Modificar en silencio el importe o los datos de la factura 2026-008 y reenviar el PDF con el mismo número después de que el cliente ya la recibió o contabilizó."
            consequence="Descuadras la trazabilidad entre tus libros y los del cliente ante los cruces automáticos de la autoridad fiscal, generando inconsistencias y posibles sanciones."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Emitir siempre una Factura Rectificativa o Nota de Crédito referenciando el número erróneo original y generar la nueva factura correcta con el siguiente número correlativo."
            explanation="En contabilidad profesional los errores se corrigen sumando documentos de ajuste trazables, nunca borrando ni alterando el pasado."
            source="Reglamentos de facturación y trazabilidad contable electrónica."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Audita hoy tu plantilla actual de factura —o el software de facturación que utilizas— comprobando uno a uno los seis bloques obligatorios.",
              "Verifica qué requisitos de facturación electrónica obligatoria aplican actualmente o entrarán en vigor próximamente en tu país."
            ]}
            solutionText={`Revisión rápida de tu sistema de facturación:\n- ¿Genera numeración correlativa bloqueada sin duplicados? (Sí / No)\n- ¿Permite emitir facturas rectificativas / notas de crédito con serie propia? (Sí / No)\n- ¿Exporta fácilmente el listado mensual en CSV/Excel para tu asesoría? (Sí / No)\n- ¿Cumple con el formato electrónico oficial de tu jurisdicción? (Sí / No)`}
            solutionExplanation="Usar una herramienta ordenada desde tu primera docena de facturas te evita migraciones apresuradas cuando crezca tu cartera."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-04" accentColor="orange" objective="Emitir facturas completas, correlativas y listas para aprobación rápida." />

          {/* CAP 5 */}
          <h2 id="clientes-internacionales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 5. Clientes nacionales frente a exportación de servicios al extranjero
          </h2>
          <p>
            Trabajar en remoto te permite facturar desde tu ciudad a empresas tecnológicas en Estados Unidos, Europa o cualquier país de Latinoamérica, pero cruzar fronteras introduce reglas específicas que nunca deben improvisarse. El punto más delicado suele ser el tratamiento del impuesto indirecto (IVA/VAT) y las obligaciones censales previas antes de emitir la primera factura internacional.
          </p>
          <p>
            En operaciones B2B (empresa a empresa) dentro de la Unión Europea, por ejemplo, facturar sin IVA bajo inversión del sujeto pasivo exige contar con alta previa en el registro de operadores intracomunitarios (ROI/VIES) y verificar que el VAT ID del cliente figure activo en la base oficial europea. Para exportaciones de servicios hacia empresas fuera de tu bloque fiscal —como facturar desde España o Latinoamérica a una empresa en Estados Unidos— habitualmente aplica exención de IVA por localización en destino, y las empresas estadounidenses suelen solicitar el formulario <strong>W-8BEN</strong> (o W-8BEN-E si eres sociedad) para acreditar que tributas fuera de EE. UU. sin retención estadounidense.
          </p>
          <p>
            Por el contrario, cuando vendes servicios digitales o formación a consumidores particulares (B2C) en otros países, las reglas cambian sustancialmente según umbrales y regímenes especiales (como OSS en la UE). Dedicar una consulta breve con tu asesor antes de tu primer contrato exterior evita tener que asumir de tu propio bolsillo un 21 % de IVA mal aplicado meses después.
          </p>

          <EditorialTemplateCard
            title="Protocolo y plantilla de verificación para clientes B2B internacionales"
            category="Facturación internacional"
            accentColor="orange"
            template={`VERIFICACIÓN ANTES DE EMITIR TU PRIMERA FACTURA EXTERIOR:
1. Confirmar si el cliente es empresa/profesional (B2B) o particular (B2C).
2. Solicitar su identificador fiscal internacional (VAT ID en UE, EIN/Tax ID en EE. UU., RFC/RUT en Latam) y dirección legal completa.
3. Si ambos estáis en la UE: comprobar validez del VAT ID en el portal oficial VIES y confirmar tu propia alta previa en ROI antes de la fecha de factura.
4. Si facturas a empresa en EE. UU.: preparar formulario W-8BEN firmado con tu número fiscal local (evita retenciones del 30 % en origen).
5. Incluir en el pie de la factura la mención legal exacta validada por tu asesor:
   - Ejemplo intracomunitario UE: "Operación no sujeta / Inversión del sujeto pasivo (Reverse Charge)".
   - Ejemplo exportación de servicios: "Exportación de servicios — Operación no sujeta a IVA por reglas de localización".`}
            usageTip="Guarda una captura PDF fechada de la validación oficial del VAT ID o de los datos fiscales del cliente extranjero dentro de tu carpeta anual del trimestre como respaldo documental."
          />

          <MythVsEvidenceCard
            title="Facturar sin IVA al extranjero por suposición sin validar requisitos"
            mythLabel="Mito o error frecuente"
            myth="Emitir doce facturas sin IVA a un cliente europeo o extranjero porque 'leí en un foro que fuera de mi país nunca se cobra IVA', sin tramitar altas previas ni verificar si es empresa."
            consequence="Si el cliente no era operador validado o tú no estabas dado de alta en el registro exigido, la autoridad fiscal puede reclamarte el impuesto íntegro no cobrado más intereses y sanción."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Verificar siempre la naturaleza B2B/B2C, tramitar el alta previa correspondiente (ej. ROI/VIES o equivalente) y validar con tu asesor la mención legal exacta antes de enviar la factura #1."
            explanation="Una consulta preventiva de veinte minutos protege miles en impuestos no repercutidos y te da plantillas listas para repetir con total seguridad."
            source="Directivas de localización de prestaciones de servicios B2B (Directiva IVA UE / normativa de exportación)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Si trabajas o planeas trabajar con clientes en EE. UU. o la UE, crea dos plantillas diferenciadas en tu software: una para cliente nacional y otra para cliente B2B exterior.",
              "Anota qué formulario o registro previo necesitas activar en tu país antes de cobrar tu primera factura internacional."
            ]}
            solutionText={`Checklist rápido de preparación internacional:\n- Plantilla 1 (Nacional): Incluye impuestos indirectos locales y retención si aplica.\n- Plantilla 2 (B2B Exterior): Incluye divisa, datos SWIFT/IBAN o cuenta multidivisa, ID fiscal verificado del cliente y leyenda legal de exención/inversión del sujeto pasivo revisada por tu contador.\n- Carpeta de soporte: Copia del contrato + formulario W-8BEN o validación VIES.`}
            solutionExplanation="Mantener plantillas pre-validadas según el tipo de cliente evita errores repetitivos cuando cierras un proyecto con prisa."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Flujo y Facturación"
            question="¿Por qué nunca debes considerar el IVA/impuesto indirecto recaudado como parte de tu ingreso disponible para gastos?"
            options={[
              "Porque únicamente lo custodian temporalmente en nombre de la autoridad fiscal y al cierre del periodo debes liquidar la diferencia frente al soportado",
              "Porque el IVA siempre supera el 50 % de la factura",
              "Porque los bancos prohíben transferir el IVA a otra cuenta",
              "Porque al gastarlo se vuelve automáticamente gasto deducible"
            ]}
            correctIndex={0}
            explanation="Correcto: apartar el 100 % del impuesto indirecto más un margen para renta desde el cobro evita déficits de tesorería."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-05" accentColor="orange" objective="Aplicas criterios correctos entre facturación local y exportación B2B." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Deducciones, Libros y Trimestrales</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: gastos deducibles, gastos mixtos, registro ágil, trimestrales y retenciones.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="gastos-deducibles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-orange-600 shrink-0" /> 6. Gastos deducibles reales: el criterio estricto de afectación a la actividad
          </h2>
          <p>
            Pocas ideas generan más decisiones financieras equivocadas que pensar que un gasto deducible "sale gratis porque lo descuenta Hacienda". Deducir un gasto legítimo reduce tu beneficio neto fiscal sobre el que se calcula el impuesto sobre la renta —y permite recuperar el IVA soportado cuando corresponde—, pero el 70 % u 80 % restante del desembolso sigue saliendo en efectivo de tu bolsillo.
          </p>
          <p>
            Para que un desembolso sea deducible sin controversias, casi todas las jurisdicciones exigen tres requisitos acumulativos: <strong>afectación directa</strong> (el gasto debe estar claramente correlacionado con la obtención de tus ingresos profesionales, como software, hosting, gestoría, formación técnica o coworking), <strong>justificante formal válido</strong> (factura completa emitida a tu nombre y número fiscal, nunca un simple ticket anónimo de caja) y <strong>registro y trazabilidad</strong> (contabilizado en fecha y pagado desde tu cuenta bancaria o tarjeta de negocio).
          </p>
          <p>
            Conviene recordar también la diferencia entre gasto corriente e inversión amortizable: equipos duraderos de importe relevante (un ordenador portátil de alta gama o una cámara profesional) suelen deducirse de forma gradual durante varios años según las tablas oficiales de amortización de tu país, en lugar de restarse al 100 % el día de la compra.
          </p>

          <FormulaCard
            title="Coste neto real de un gasto deducible profesional"
            formula="Coste Neto Real = Importe Sin IVA × (1 − Tipo Marginal de Renta)"
            accentColor="orange"
            variables={[
              { symbol: "Importe Sin IVA", label: "Base imponible del software, equipo o servicio profesional" },
              { symbol: "Tipo Marginal", label: "Porcentaje del tramo más alto de renta al que tributa tu último euro (ej. 0.25)" },
              { symbol: "Ahorro Fiscal", label: "Impuesto sobre la renta que dejas de pagar gracias a esa deducción legítima" }
            ]}
            example={{
              title: "Suscripción anual de software profesional de $400 (tipo marginal 25 %)",
              inputs: ["Base factura software: $400", "Tipo marginal renta: 25 %", "Factura completa a tu nombre"],
              calculation: "Ahorro estimado en renta: $400 × 0.25 = $100 (más el IVA soportado recuperable si corresponde)\nCoste real salido de tu caja: $400 − $100 = $300",
              result: "El software te cuesta $300 netos reales (un 25 % menos, pero nunca $0)"
            }}
            takeaway="Solo tiene sentido comprar o adelantar gastos que realmente mejoren tu trabajo y tu productividad; nunca compres cosas inútiles para ahorrar impuestos."
          />

          <MythVsEvidenceCard
            title="Comprar equipo innecesario en diciembre para pagar menos impuestos"
            mythLabel="Mito o error frecuente"
            myth="Gastar $1,000 en gadgets o caprichos el 28 de diciembre para reducir la base imponible y pagar menos impuestos."
            consequence="Ahorras alrededor de $250 en impuestos pero destruyes $750 netos reales de tu liquidez bancaria en algo que no necesitabas."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Adelantar antes de fin de año únicamente inversiones necesarias que ya ibas a realizar en el primer trimestre siguiente y exigir siempre factura fiscal completa a tu nombre."
            explanation="Ningún ahorro fiscal convierte una mala compra en una buena decisión patrimonial."
            source="Principios de planificación fiscal prudente para autónomos y profesionales."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Entra hoy en los paneles de facturación de tus cinco suscripciones profesionales principales (hosting, diseño, IA, correo, dominios) y verifica que tus facturas muestran tu nombre legal, dirección y número fiscal.",
              "Calcula cuánto impuesto estás dejando sobre la mesa al año por recibos profesionales que pagaste sin pedir factura completa."
            ]}
            solutionText={`Revisión rápida de proveedores SaaS:\n1. Abre Configuración → Facturación (Billing) en cada herramienta.\n2. Rellena exactamente tu Tax ID / NIF / RFC y dirección fiscal.\n3. Configura el reenvío automático de facturas PDF a una etiqueta 'Facturas-Gastos' en tu correo profesional.`}
            solutionExplanation="Configurar tus datos fiscales una sola vez en tus herramientas habituales asegura deducciones válidas durante todo el año sin perseguir comprobantes."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-06" accentColor="orange" objective="Aplicas los tres requisitos reales para validar gastos deducibles legítimos." />

          {/* CAP 7 */}
          <h2 id="gastos-mixtos-cuidado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-orange-600 shrink-0" /> 7. Gastos mixtos delicados (vivienda, móvil, vehículo) sin disparar inspecciones
          </h2>
          <p>
            Si existe un territorio donde los profesionales independientes acumulan requerimientos y liquidaciones paralelas, es el de los <strong>gastos mixtos</strong>: aquellos desembolsos que sirven al mismo tiempo para tu vida privada y tu actividad profesional. Hablamos de suministros del hogar cuando teletrabajas, tu único teléfono móvil, tu coche particular, viajes combinados o comidas en restaurantes.
          </p>
          <p>
            Las administraciones tributarias aplican criterios muy estrictos en estas partidas porque son las más susceptibles de abuso. En muchos países, deducir suministros domésticos solo se admite si declaraste formalmente los metros cuadrados exclusivos de despacho en tu alta censal, y únicamente en un porcentaje reducido sobre esa proporción. En el caso de vehículos particulares y comidas, suele exigirse demostración clara de uso exclusivo profesional o desplazamiento laboral acreditable.
          </p>
          <p>
            Antes de incluir un gasto fronterizo en tu contabilidad, aplícale siempre la prueba del inspector: "Si dentro de dos años me piden acreditar por escrito por qué este cargo era estrictamente necesario para facturar, ¿tengo pruebas sólidas como agenda, contrato, factura completa y lógica profesional?". Si dudas, es casi siempre más rentable descartar un micro-ahorro dudoso y conservar una contabilidad intachable.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Gasto mixto habitual</th>
                  <th className="p-4 font-bold">Riesgo de inspección</th>
                  <th className="p-4 font-bold">Práctica prudente habitual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Vivienda / suministros casa</td>
                  <td className="p-4 text-amber-700 font-semibold">Medio–Alto</td>
                  <td className="p-4 text-slate-700">Solo porcentaje estricto legal sobre m² afectos declarados</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Línea móvil / fibra</td>
                  <td className="p-4 text-amber-700 font-semibold">Medio</td>
                  <td className="p-4 text-slate-700">Línea separada profesional o criterio porcentual aprobado</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Vehículo y comidas</td>
                  <td className="p-4 text-rose-700 font-semibold">Muy Alto</td>
                  <td className="p-4 text-slate-700">Exigencia estricta de uso exclusivo/desplazamiento laboral probado</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Pasar cenas privadas y compras domésticas como gastos de empresa"
            mythLabel="Mito o error frecuente"
            myth="Incluir tickets de restaurantes en sábado cerca de tu domicilio, ropa común o compras del supermercado etiquetándolos como 'reuniones con clientes'."
            consequence="Es uno de los patrones estadísticos que más rápido activa comprobaciones fiscales, pudiendo tumbar bloques enteros de deducciones y abrir revisiones de varios ejercicios."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Consultar el criterio exacto de tu jurisdicción por escrito con tu asesor, usar una línea móvil profesional separada si corresponde y conservar soporte claro en cualquier viaje laboral."
            explanation="La tranquilidad de tener una contabilidad limpia y defendible compensa sobradamente cualquier pequeño descuento fiscal forzado."
            source="Criterios administrativos de comprobación de gastos deducibles en trabajadores autónomos."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Envía un correo breve a tu asesor fiscal preguntando el porcentaje exacto legal (si existe) para teletrabajo en vivienda habitual, telefonía y dietas en tu jurisdicción.",
              "Revisa tus gastos registrados del último trimestre y marca con lupa cualquier cargo personal que debas excluir."
            ]}
            solutionText={`Criterio de aplicación uniforme:\n1. Solicita la regla local escrita por correo (por ejemplo, porcentaje exacto de suministros sobre metros afectos).\n2. Aplica exactamente esa fórmula todo el año sin inflarla.\n3. Para teléfono profesional, evalúa una segunda línea eSIM económica facturada exclusivamente al negocio: cuesta muy poco y elimina cualquier discusión sobre uso mixto.`}
            solutionExplanation="Seguir fielmente la norma local documentada por escrito elimina interpretaciones arriesgadas y mantiene tu riesgo de inspección al mínimo."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-07" accentColor="orange" objective="Tratas gastos mixtos con rigor probatorio y prudencia conservadora." />

          {/* CAP 8 */}
          <h2 id="libro-diez-minutos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 8. Tu libro de ingresos y gastos al día en diez minutos por semana
          </h2>
          <p>
            El origen del estrés trimestral no son los formularios fiscales, sino la procrastinación administrativa: dejar sin tocar noventa días de recibos, facturas dispersas en cuatro correos y cargos bancarios que ya no recuerdas a qué corresponden. Intentar reconstruir un trimestre entero la tarde anterior al vencimiento produce fatiga, errores de tecleo y deducciones perdidas.
          </p>
          <p>
            Sustituir esa maratón agónica por una <strong>rutina fija de diez minutos cada viernes</strong> transforma radicalmente tu contabilidad. Cuando el volumen semanal son apenas dos o tres facturas emitidas y cuatro recibos de herramientas, descargar los PDFs, renombrarlos con una convención uniforme y registrarlos en tu hoja o software contable toma menos tiempo que preparar un café.
          </p>
          <p>
            Mantener tu libro de ingresos y gastos actualizado semana a semana tiene una ventaja estratégica añadida: sabes en tiempo real cuánto beneficio neto acumulado llevas en el trimestre y cuánto impuesto tendrás que liquidar, mucho antes de que cierre el mes.
          </p>

          <ProtocolCard
            title="Rutina contable semanal de los viernes (10 minutos)"
            subtitle="Hábito ligero para llegar al cierre de trimestre con todo listo y verificado"
            duration="10 minutos"
            intensity="Cada viernes 16:30"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Descargar todas las facturas de gastos de la semana",
                detail: "Revisa tu correo profesional y los paneles de software/pasarelas donde haya habido cargos esta semana."
              },
              {
                label: "Renombrar y archivar con formato ordenable",
                detail: "Usa siempre la estructura AAAA-MM-DD_Proveedor_Importe.pdf y guárdalo en la carpeta 2026 / Q[1-4] / Recibidas (y tus emitidas en Emitidas).",
                cue: "Empezar por AAAA-MM-DD ordena todo cronológicamente de forma automática."
              },
              {
                label: "Anotar cada documento en tu libro o software contable",
                detail: "Registra fecha, número de documento, tercero, base imponible, % IVA, % retención y si ya fue cobrado o pagado en banco."
              },
              {
                label: "Confirmar el movimiento hacia tu Subcuenta Fiscal",
                detail: "Verifica que cada ingreso recibido esa semana ya tuvo su apartado inmediato de IVA + provisión de renta."
              }
            ]}
            note="Con esta rutina semanal, entregar la documentación completa a tu gestoría el día 5 del mes de cierre te llevará literalmente cinco minutos."
          />

          <MythVsEvidenceCard
            title="Reunir todas las facturas la última tarde antes del plazo"
            mythLabel="Mito o error frecuente"
            myth="Ignorar la contabilidad durante tres meses y buscar recibos perdidos entre cuatro cuentas de correo el día 19 por la noche."
            consequence="Olvidas deducciones válidas que ya pagaste, cometes errores al transcribir importes y quedas expuesto a caídas de última hora en portales saturados."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Ejecutar una rutina de 10 minutos cada viernes con nomenclatura uniforme y cerrar tu carpeta trimestral antes del día 5 del mes siguiente."
            explanation="Dividir el registro contable en micro-sesiones semanales elimina el desgaste mental y garantiza precisión contable todo el año."
            source="Metodologías de gestión administrativa ágil para microempresas y autónomos."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Crea hoy en tu nube cifrada la estructura de carpetas anuales: Contabilidad / 2026 / Q1..Q4 / Emitidas, Recibidas, Bancos y Modelos.",
              "Agenda un bloque recurrente de 10 minutos todos los viernes por la tarde con el título 'Cierre contable semanal'."
            ]}
            solutionText={`Estructura recomendada de carpetas:\n/Contabilidad/2026/\n  ├── Q1/ (01_Emitidas, 02_Recibidas, 03_Extractos_Pasarelas, 04_Modelos_Presentados)\n  ├── Q2/ ...\n  ├── Q3/ ...\n  ├── Q4/ ...\n  └── 00_Anual_Certificados_Retenciones/\n\nEjemplo de archivo: 2026-12-04_2026-042_ClienteAcme_1200.pdf`}
            solutionExplanation="Encontrar cualquier factura en menos de diez segundos simplifica cierres trimestrales, consultas bancarias y cualquier revisión futura."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-08" accentColor="orange" objective="Mantienes libros contables actualizados semanalmente sin acumulación." />

          {/* CAP 9 */}
          <h2 id="pagos-trimestrales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 9. Pagos fraccionados trimestrales y cómo evitar la trampa del primer año
          </h2>
          <p>
            Muchos freelancers superan con facilidad su primer año fiscal, pero sufren un duro golpe de liquidez durante el segundo. Este fenómeno —conocido como el <strong>choque fiscal del año 2</strong>— ocurre porque durante los primeros meses muchos regímenes ofrecen bonificaciones, retenciones reducidas o pagos a cuenta más bajos que tu tipo efectivo anual real, especialmente si tus ingresos crecieron en el segundo semestre.
          </p>
          <p>
            Al llegar la campaña de declaración anual del ejercicio siguiente, descubres que los pagos trimestrales eran únicamente adelantos a cuenta y no la liquidación definitiva: debes ingresar de golpe la diferencia acumulada del año 1 exactamente en los mismos meses en que ya estás pagando adelantos mayores correspondientes al año 2.
          </p>
          <p>
            La vacuna contra esta trampa combina dos hábitos muy sencillos: mantener tu provisión conservadora del 25–30 % intacta en tu Subcuenta Fiscal durante todo tu primer año completo sin tocar el sobrante aparente, y realizar cada <strong>noviembre un pre-cierre fiscal</strong> simulando tu cuota anual real antes de que termine el ejercicio el 31 de diciembre.
          </p>

          <FormulaCard
            title="Simulación de Pre-Cierre Anual y detección del Choque del Año 2"
            formula="Saldo Pendiente en Renta Anual = Impuesto Anual Estimado − (Pagos Trimestrales + Retenciones)"
            accentColor="orange"
            variables={[
              { symbol: "Impuesto Anual", label: "Cuota real proyectada sobre tu beneficio neto acumulado del año" },
              { symbol: "Pagos Trimestrales", label: "Suma de adelantos fraccionados ingresados en Q1, Q2, Q3 y Q4" },
              { symbol: "Retenciones", label: "Impuesto adelantado directamente por tus clientes en factura" }
            ]}
            example={{
              title: "Freelancer cuyo beneficio neto crece a $30,000 en su primer año",
              inputs: [
                "Beneficio neto año 1: $30,000",
                "Cuota real anual progresiva: $6,200",
                "Adelantado en trimestres iniciales: $2,500"
              ],
              calculation: "Diferencia pendiente al presentar la declaración anual:\n$6,200 cuota anual real − $2,500 pagados a cuenta = $3,700 a ingresar en la renta anual.\nSi apartaste el 25 % ($7,500), ya tienes cubiertos tanto los $2,500 adelantados como los $3,700 pendientes y aún te sobran $1,300.",
              result: "$3,700 de choque neutralizados al 100 % gracias a tu reserva del primer año"
            }}
            takeaway="No gastes el saldo sobrante de tu Subcuenta Fiscal hasta haber presentado y liquidado completamente tu declaración anual del ejercicio."
          />

          <MythVsEvidenceCard
            title="Creer que los pagos trimestrales cierran definitivamente tu renta"
            mythLabel="Mito o error frecuente"
            myth="Asumir que, como ya pagaste tus trimestres en abril, julio, octubre y enero, no volverás a deber nada en la declaración anual y gastar el resto de la cuenta."
            consequence="Cuando tus ingresos suben de tramo progresivo a lo largo del año, la regularización anual exige un ajuste de miles de dólares que te pilla sin liquidez."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Tratar cada pago trimestral como un adelanto parcial y realizar una simulación anual acumulada en noviembre con tu asesor para ajustar tu reserva a tiempo."
            explanation="Anticipar la cuota definitiva dos meses antes del cierre de año elimina cualquier sobresalto en primavera."
            source="Mecánica de pagos fraccionados y liquidación progresiva del IRPF / ISR / Estimated Taxes."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Calcula hoy tu beneficio neto acumulado del año en curso (ingresos sin IVA menos gastos deducibles).",
              "Comprueba si la suma de (Pagos a cuenta ya ingresados + Retenciones + Saldo actual en tu Reserva Fiscal) cubre al menos el 25–28 % de ese beneficio acumulado."
            ]}
            solutionText={`Test rápido de solvencia fiscal acumulada:\nBeneficio acumulado hasta hoy: $________\nReserva prudente objetivo (25 %): $________\nSuma real disponible (ya ingresado + retenciones + saldo Subcuenta Fiscal): $________\n\nSi la suma real es menor al objetivo, incrementa un 5 % tu apartado en las próximas facturas hasta nivelarlo antes de fin de año.`}
            solutionExplanation="Verificar esta igualdad al final de cada trimestre te garantiza tranquilidad total cuando llega la declaración anual."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-09" accentColor="orange" objective="Previenes el choque fiscal del segundo año mediante simulaciones periódicas." />

          {/* CAP 10 */}
          <h2 id="retenciones-conciliacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 10. Retenciones en factura y conciliación bancaria mensual exacta
          </h2>
          <p>
            En numerosos países, cuando facturas servicios profesionales a empresas locales, el cliente tiene la obligación legal de practicarte una <strong>retención de renta en factura</strong> (por ejemplo, un 15 % sobre la base imponible). Esto significa que el cliente te paga un importe menor por transferencia y deposita esa diferencia directamente ante Hacienda a tu nombre como adelanto de tu declaración anual.
          </p>
          <p>
            Controlar esas retenciones es fundamental porque se trata de dinero tuyo ya devengado: si un cliente comete un error tipográfico en tu número fiscal o no ingresa correctamente lo retenido, puedes perder ese crédito fiscal o enfrentarte a discrepancias en tu borrador anual. Por eso conviene solicitar a cada cliente retenedor su certificado anual de retenciones en febrero o marzo y cotejarlo línea a línea con tus facturas emitidas.
          </p>
          <p>
            Junto al seguimiento de retenciones, la <strong>conciliación bancaria mensual</strong> cierra el círculo del orden contable. El primer lunes de cada mes dedicas quince minutos a descargar el extracto bancario del mes anterior y confirmar que cada abono y cada cargo profesional tiene su factura asociada, sin cargos huérfanos ni cobros pendientes de reclamar.
          </p>

          <FormulaCard
            title="Cálculo de transferencia neta en factura con IVA y retención de renta"
            formula="Total a Transferir por Cliente = Base Imponible + IVA − Retención de Renta"
            accentColor="orange"
            variables={[
              { symbol: "Base Imponible", label: "Honorarios acordados por tu servicio profesional" },
              { symbol: "+ IVA", label: "Impuesto indirecto que sumas y liquidas trimestralmente" },
              { symbol: "− Retención", label: "Adelanto de renta que descuenta el cliente e ingresa por ti a Hacienda" }
            ]}
            example={{
              title: "Factura profesional nacional de $1,000 (21 % IVA y 15 % retención)",
              inputs: ["Base: $1,000", "IVA (+21 %): +$210", "Retención (−15 %): −$150"],
              calculation: "Transferencia bancaria que entra en tu cuenta: $1,000 + $210 − $150 = $1,060\nCrédito fiscal ya adelantado a tu nombre ante Hacienda: $150\nIVA pendiente de liquidar (apartar en Subcuenta Fiscal): $210",
              result: "Recibes $1,060 en banco + $150 ya adelantados a tu renta"
            }}
            takeaway="Al llevar retención en factura, ya adelantaste parte de tu impuesto sobre la renta, pero el 100 % del IVA sigue debiendo apartarse intacto."
          />

          <MythVsEvidenceCard
            title="Presentar tu declaración anual sin cotejar certificados de retenciones"
            mythLabel="Mito o error frecuente"
            myth="Confirmar el borrador automático de la administración tributaria sin verificar si todos tus clientes ingresaron realmente las retenciones descontadas en tus facturas."
            consequence="Si un cliente omitió declarar tus retenciones o escribió mal tu identificador fiscal, acabas pagando dos veces ese impuesto o recibes un requerimiento por descuadre."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Solicitar los certificados anuales de retenciones a tus clientes en febrero/marzo, cotejarlos con tu libro de facturas emitidas y conciliar mensualmente tu extracto bancario."
            explanation="Una comprobación metódica protege créditos fiscales que ya te fueron descontados de tu liquidez durante el año."
            source="Procedimientos de verificación de retenciones a cuenta y conciliación contable."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Descarga el extracto bancario del último mes completo de tu cuenta profesional y cruza cada movimiento de entrada y salida contra tu carpeta de PDFs.",
              "Anota qué recibos faltan y descárgalos hoy mismo antes de que caduquen los enlaces en tus plataformas."
            ]}
            solutionText={`Protocolo mensual de conciliación (primer lunes de mes, 15 min):\n1. Exporta el extracto PDF/CSV del mes cerrado.\n2. Marca en verde cada ingreso que coincide con una factura emitida (detecta impagos vencidos de inmediato).\n3. Marca en verde cada gasto que ya tiene factura PDF en tu carpeta.\n4. Descarga el mismo día cualquier factura faltante (software, envíos, comisiones).`}
            solutionExplanation="Conciliar un mes recién cerrado lleva quince minutos porque recuerdas cada movimiento; intentar conciliar doce meses juntos consume un fin de semana entero."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Deducciones y Libros"
            question="¿Qué error financiero cometen muchos independientes al comprar equipo innecesario en diciembre 'para ahorrar impuestos'?"
            options={[
              "Olvidar que deducir un gasto solo reduce una fracción en impuestos (ej. 20–30 %), por lo que sigues perdiendo el resto en efectivo real si no necesitabas el equipo",
              "Creer que las herramientas profesionales no se pueden amortizar nunca",
              "Pensar que los bancos cobran IVA por hacer transferencias",
              "Guardar los comprobantes en formato PDF ordenado por trimestre"
            ]}
            correctIndex={0}
            explanation="Correcto: solo tiene sentido adelantar compras que realmente necesitas para trabajar, nunca gastar por el mero descuento fiscal."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-10" accentColor="orange" objective="Controlas retenciones practicadas y concilias tu banco cada mes." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Gestoría, Sociedad y Divisas</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: trabajar con asesor, sociedad vs persona física, archivo y divisas.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="cuando-gestoria" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 11. Cuándo contratar gestoría o contador (y qué revisarle cada trimestre)
          </h2>
          <p>
            Cuando empiezas facturando a dos o tres clientes nacionales en un régimen sencillo, es posible llevar tu propia contabilidad si dominas el portal tributario local. Sin embargo, en cuanto aparecen facturas internacionales, retenciones variadas, pagos multidivisa o un crecimiento sólido de ingresos, contar con un contador o gestoría especializada en profesionales digitales suele pagarse solo: un solo error evitado en IVA intracomunitario o una deducción legítima bien aplicada compensan toda la cuota anual.
          </p>
          <p>
            El error crítico al contratar asesoría es caer en la delegación ciega. Legalmente, el contribuyente responsable ante la autoridad tributaria sigues siendo tú, nunca el despacho: si se presenta un modelo fuera de plazo o con un dato erróneo, la carta de recargo y el embargo llegan a tu cuenta. Delegar inteligentemente significa trabajar en equipo con cuatro controles sencillos cada trimestre.
          </p>
          <p>
            Establece un calendario fluido: entre los días 1 y 5 tras cerrar el trimestre subes tu carpeta ordenada y conciliada; hacia los días 10 y 12 recibes el borrador de impuestos con margen suficiente para comprobar que las cifras cuadran con tus libros; y una vez presentado, archivas siempre en tu carpeta propia el justificante oficial sellado de presentación junto con el recibo bancario del cargo.
          </p>

          <EditorialTemplateCard
            title="Protocolo de control trimestral y correo estándar para tu gestoría"
            category="Relación con asesoría"
            accentColor="orange"
            template={`CORREO DE ENVÍO TRIMESTRAL (Días 1 al 5 del mes de cierre):
Asunto: Documentación cierre Q[X] 2026 — [Tu nombre]

Hola [Nombre asesor],
Te comparto la carpeta completa y conciliada del trimestre Q[X]:
- Facturas emitidas (del número ___ al ___)
- Facturas de gastos recibidas + extractos mensuales de comisiones (Stripe/Wise/PayPal)
- Extracto bancario CSV/PDF de la cuenta profesional

Quedo atento al borrador de liquidación unos días antes del vencimiento para confirmar que cuadra con mis cifras y validar el saldo en mi cuenta fiscal. Una vez presentados los modelos, por favor envíame los PDFs oficiales de presentación sellados para mi archivo. ¡Muchas gracias!

4 CONTROLES INDISPENSABLES A TU ASESOR:
1. Recibir borrador 48–72 h antes del plazo límite.
2. Archivar el PDF oficial sellado (con código de verificación) de cada declaración.
3. Pedir confirmación escrita ante dudas de deducciones complejas o clientes exteriores.
4. Revisar juntos en noviembre el pre-cierre anual y tu tipo impositivo efectivo.`}
            usageTip="Las buenas gestorías valoran muchísimo a los clientes ordenados que entregan todo los primeros cinco días; recibirás respuestas más rápidas y atención prioritaria en picos fiscales."
          />

          <MythVsEvidenceCard
            title="Delegación ciega sin revisar borradores ni guardar justificantes"
            mythLabel="Mito o error frecuente"
            myth="Pagar una cuota mensual a una gestoría durante años sin pedir jamás borradores previos ni archivar copias selladas de los modelos presentados."
            consequence="Si el despacho comete un error administrativo o retrasa una presentación, puedes enterarte un año después al recibir una notificación con recargo e intereses."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Revisar el borrador trimestral antes del envío y guardar en tu propia nube cada PDF oficial de declaración presentada junto con su recibo bancario."
            explanation="Supervisar cuatro puntos básicos lleva diez minutos al trimestre y convierte a tu asesoría en un aliado estratégico real."
            source="Mejores prácticas de cumplimiento tributario y gobierno personal."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Comprueba ahora mismo si tienes archivados en tu propio dispositivo o nube los justificantes oficiales sellados de tus últimas cuatro declaraciones fiscales.",
              "Si te falta alguno, solicítalo hoy a tu asesoría o descárgalo directamente desde tu sede electrónica con certificado digital."
            ]}
            solutionText={`Carpeta '04_Modelos_Presentados' por trimestre:\n- Modelo IVA presentado (PDF oficial) + Justificante de pago bancario.\n- Modelo Pago Fraccionado Renta (PDF oficial) + Justificante de pago.\n- Modelos informativos internacionales si aplican (ej. operaciones intracomunitarias).\nGuardar declaración y pago juntos cierra cualquier reclamación administrativa en segundos.`}
            solutionExplanation="Mantener control directo de tus justificantes te protege ante cambios de asesoría o incidencias administrativas."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-11" accentColor="orange" objective="Colaboras eficazmente con asesoría manteniendo control y comprobantes." />

          {/* CAP 12 */}
          <h2 id="autonomo-vs-sociedad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Landmark className="w-8 h-8 text-orange-600 shrink-0" /> 12. Persona física o autónomo frente a sociedad mercantil: el umbral real
          </h2>
          <p>
            En cuanto un freelancer comienza a facturar con regularidad, suele escuchar el consejo popular de "abre una sociedad limitada o una LLC para pagar menos impuestos". Ese consejo repetido sin números suele salir muy caro porque compara únicamente el tipo nominal del impuesto de sociedades con el tipo marginal personal, olvidando tres realidades clave: los costes fijos administrativos, la doble capa al retirar dinero a tu cuenta personal y las reglas contra sociedades interpuestas.
          </p>
          <p>
            En una sociedad mercantil el dinero que entra pertenece a la empresa, no a tu bolsillo personal. Para utilizarlo en tu vida cotidiana debes sacarlo mediante nómina o dividendos —pagando de nuevo impuestos personales y cotizaciones—, además de afrontar constitución notarial, contabilidad mercantil completa, depósito de cuentas anuales y honorarios de gestoría entre $1,500 y $3,500 más caros al año.
          </p>
          <p>
            Constituir una sociedad cobra verdadero sentido cuando concurren factores claros: beneficio neto anual elevado y sostenido donde planeas <strong>reinvertir una parte relevante dentro de la empresa</strong> sin retirarla a tu vida privada, incorporación de socios o inversores, contratación de equipo estable o necesidad real de limitar responsabilidad patrimonial frente a contratos de alto riesgo.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Aspecto</th>
                  <th className="p-4 font-bold">Persona Física / Autónomo</th>
                  <th className="p-4 font-bold">Sociedad Mercantil</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Coste de gestoría anual</td>
                  <td className="p-4 text-emerald-700 font-semibold">Bajo (libros simples)</td>
                  <td className="p-4 text-slate-700">Alto (contabilidad mercantil + cuentas anuales)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Uso del beneficio</td>
                  <td className="p-4 text-slate-700">Directo tras apartar impuestos</td>
                  <td className="p-4 text-slate-700">Pertenece a la sociedad (sale por nómina o dividendos)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Cuándo suele justificarse</td>
                  <td className="p-4 text-slate-700">Mayoría de freelancers individuales</td>
                  <td className="p-4 text-slate-700">Socios múltiples, reinversión alta o limitación de responsabilidad real</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ScenarioCompareCard
            title="Persona física / autónomo frente a sociedad unipersonal"
            subtitle="Evaluación práctica de agilidad, costes fijos y acceso al dinero ganado"
            accentColor="orange"
            scenarios={[
              {
                label: "Persona Física / Autónomo",
                badge: "Óptimo al iniciar y consolidar",
                tone: "emerald",
                metrics: [
                  { label: "Coste administrativo", value: "Bajo y sencillo" },
                  { label: "Liquidez personal", value: "Acceso directo tras impuestos" },
                  { label: "Burocracia anual", value: "Libros de ingresos/gastos" }
                ],
                summary: "Mínima fricción operativa; conservas mayor flexibilidad cuando gastas o ahorras personalmente la mayoría de tu beneficio."
              },
              {
                label: "Sociedad Mercantil (SL / SAS / LLC)",
                badge: "Solo tras umbral y estudio real",
                tone: "amber",
                metrics: [
                  { label: "Coste extra anual", value: "+$1,500 a $3,500 en gestoría" },
                  { label: "Retirada de fondos", value: "Solo vía nómina o dividendos" },
                  { label: "Ventaja clave", value: "Reinversión interna, socios o riesgo" }
                ],
                summary: "Compensa únicamente cuando el ahorro fiscal neto real (incluyendo retirada de dinero) supera con holgura los costes mercantiles."
              }
            ]}
            takeaway="La forma jurídica debe acompañar al volumen y riesgo real de tu negocio, nunca al revés."
          />

          <MythVsEvidenceCard
            title="Constituir una sociedad compleja antes de validar ingresos constantes"
            mythLabel="Mito o error frecuente"
            myth="Gastar $2,500 en notaría y constitución en el mes uno 'para parecer más serio ante clientes' teniendo aún cero facturación recurrente."
            consequence="Arrastras costes fijos mensuales obligatorios de contabilidad mercantil, impuestos societarios y cierres formales incluso en meses con cero ventas."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Operar ágilmente como profesional independiente al inicio y encargar a un fiscalista una comparativa numérica neta completa cuando tu beneficio neto se consolide en tramos altos."
            explanation="A la inmensa mayoría de clientes B2B les importa tu fiabilidad y resultados, no las siglas detrás de tu nombre comercial."
            source="Análisis comparativos de tributación entre autónomos y sociedades unipersonales."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si tus beneficios netos anuales ya crecen con fuerza, pide a un asesor fiscal una tabla comparativa con dos columnas: neto final en tu bolsillo personal como autónomo frente a neto final tras nómina + dividendos + gestoría en sociedad.",
              "Anota qué porcentaje de tu beneficio planeas dejar reinvertido dentro del negocio en los próximos 3 años."
            ]}
            solutionText={`Preguntas clave para tu estudio comparativo:\n1. ¿Cuánto dinero limpio llega finalmente a mi cuenta personal en ambos escenarios?\n2. ¿Qué normativa aplica en mi país sobre retribución obligatoria a valor de mercado si soy socio único que presta servicios personales?\n3. ¿Cuál es el coste de disolver la sociedad si decido volver a trabajar por cuenta ajena en dos años?`}
            solutionExplanation="Exigir el cálculo neto completo —incluyendo el coste de sacar el dinero a tu cuenta personal— evita dar pasos costosos basados en mitos."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-12" accentColor="orange" objective="Evalúas el salto a sociedad mercantil con cifras netas reales y costes." />

          {/* CAP 13 */}
          <h2 id="archivo-digital-ordenado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 13. Archivo digital ordenado de facturas ante inspecciones o auditorías
          </h2>
          <p>
            Recibir una notificación rutinaria de comprobación pidiendo los justificantes de tres facturas emitidas y cinco gastos deducidos hace tres años es un procedimiento habitual en cualquier sistema tributario moderno y no significa que hayas hecho nada irregular. La diferencia entre resolver ese trámite en veinte minutos o sufrir una liquidación costosa radica exclusivamente en la calidad de tu archivo documental.
          </p>
          <p>
            La ley tributaria obliga a conservar facturas emitidas, recibidas, contratos y extractos bancarios durante todo el periodo de prescripción —habitualmente entre <strong>4 y 7 años</strong> según el país, y aún más en el caso de activos amortizables o inmuebles—. Confiar en tickets térmicos guardados en una carpeta física que pierden la tinta al primer verano o en un único ordenador portátil sin copias de seguridad es un riesgo totalmente innecesario.
          </p>
          <p>
            Aplicar la regla informática 3-2-1 a tu archivo fiscal te blinda para toda una década: digitaliza en PDF legible el mismo día, organiza todo por año y trimestre, sincroniza una copia en nube cifrada y guarda un respaldo periódico adicional en un disco externo o segunda ubicación segura.
          </p>

          <ProtocolCard
            title="Protocolo de archivo fiscal 3-2-1 a prueba de auditorías"
            subtitle="Sistema sencillo para conservar tu respaldo documental durante 5 a 7 años"
            duration="5 minutos por semana"
            intensity="Obligatorio para tranquilidad legal"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Digitalizar y unificar todo en formato PDF legible",
                detail: "Convierte cualquier factura física en PDF el mismo día del gasto; jamás confíes en papel térmico que se borra en pocos meses."
              },
              {
                label: "Organizar con jerarquía AÑO → TRIMESTRE → TIPO",
                detail: "Separa siempre Emitidas, Recibidas, Extractos Bancarios/Pasarelas y Modelos Oficiales Presentados con nombres que empiecen por AAAA-MM-DD."
              },
              {
                label: "Adjuntar evidencia de negocio en gastos relevantes",
                detail: "En viajes de trabajo, equipos caros o formaciones técnicas, guarda en la misma carpeta el billete, agenda o email de confirmación que demuestra afectación directa.",
                cue: "Dos años después nadie recuerda por qué viajó a una feria; un PDF de evidencia lo prueba al instante."
              },
              {
                label: "Mantener doble respaldo seguro (nube cifrada + copia local)",
                detail: "Sincroniza automáticamente tu carpeta en nube con verificación en dos pasos y realiza una copia mensual en disco externo."
              }
            ]}
            note="Verifica con una prueba cronometrada una vez al semestre que puedes localizar cualquier factura de hace dos años en menos de 15 segundos."
          />

          <MythVsEvidenceCard
            title="Confiar en tickets de papel térmico guardados en una caja"
            mythLabel="Mito o error frecuente"
            myth="Guardar comprobantes físicos de papel térmico dentro de sobres o cajas de zapatos asumiendo que bastarán si alguien los pide años después."
            consequence="La tinta térmica se desvanece por calor y luz en seis a doce meses, dejando recibos completamente en blanco que pierden todo valor probatorio ante una comprobación."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Solicitar siempre factura digital PDF completa a tu nombre (o digitalizar de inmediato cuando proceda) y respaldarla por año y trimestre en dos ubicaciones seguras."
            explanation="Un archivo digital indexado sobrevive intacto todo el periodo legal de prescripción y permite contestar requerimientos en cuestión de minutos."
            source="Requisitos legales de conservación documental tributaria y digitalización certificada."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Haz una prueba real hoy: cronometra cuántos segundos tardas en localizar una factura pagada hace ocho meses en tu ordenador actual.",
              "Comprueba si tu carpeta de contabilidad tiene al menos dos copias independientes (por ejemplo, nube cifrada más disco externo)."
            ]}
            solutionText={`Evaluación del cronómetro:\n- ≤ 15 segundos: Tu archivo fiscal está en excelente estado.\n- 16 a 60 segundos: Unifica tus carpetas bajo la estructura AÑO/TRIMESTRE y estandariza nombres AAAA-MM-DD.\n- > 60 segundos o no aparece: Bloquea 45 minutos este fin de semana para consolidar el ejercicio actual antes del próximo trimestre.`}
            solutionExplanation="La velocidad de búsqueda refleja directamente lo preparado que estás ante cualquier comprobación rutinaria."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-13" accentColor="orange" objective="Proteges toda la evidencia documental durante los años legales obligatorios." />

          {/* CAP 14 */}
          <h2 id="divisas-y-pasarelas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 14. Cobros en divisas extranjeras, pasarelas de pago y diferencias de cambio
          </h2>
          <p>
            Cobrar a clientes internacionales mediante Stripe, PayPal, Wise o Payoneer simplifica enormemente la logística comercial, pero introduce dos fuentes muy frecuentes de descuadre contable: las <strong>comisiones retenidas en origen</strong> por la pasarela y las <strong>diferencias de tipo de cambio (FX)</strong> entre el día en que emites la factura y el día real en que conviertes el dinero a tu moneda fiscal local.
          </p>
          <p>
            El error contable más común consiste en declarar como ingreso únicamente el importe neto reducido que finalmente aterriza en tu cuenta bancaria local. Si emitiste una factura por $1,000 USD, la pasarela descontó $32 USD de comisión y transfirió $968 USD, tu libro de facturas emitidas sigue sumando $1,000 USD. Declarar $968 descuadra tus ingresos frente a las facturas enviadas a tus clientes y además oculta un gasto financiero legítimo.
          </p>
          <p>
            La contabilidad correcta separa ambos planos con total transparencia: registras el ingreso bruto de la factura al tipo de cambio oficial correspondiente a la fecha de devengo (según criterio del banco central de tu país), descargas cada mes la factura oficial de comisiones de Stripe, Wise o PayPal para contabilizar esos $32 como gasto deducible, y anotas cualquier pequeña variación de cambio en el momento del cobro como diferencia positiva o negativa de cambio.
          </p>

          <ScenarioCompareCard
            title="Declarar solo lo neto llegado al banco frente a registro bruto + comisión"
            subtitle="Ejemplo sobre una factura internacional de $1,000 cobrada con $32 de comisión de pasarela"
            accentColor="orange"
            scenarios={[
              {
                label: "Registrar solo el neto recibido",
                badge: "Genera descuadres",
                tone: "rose",
                metrics: [
                  { label: "Factura emitida", value: "$1,000" },
                  { label: "Ingreso declarado", value: "$968 (no coincide)" },
                  { label: "Gasto comisión", value: "No contabilizado" }
                ],
                summary: "Tu libro de ventas no cuadra con el total de facturas enviadas a clientes y deja cabos sueltos ante cualquier auditoría."
              },
              {
                label: "Bruto + factura de comisión aparte",
                badge: "Trazabilidad 100 % exacta",
                tone: "emerald",
                metrics: [
                  { label: "Ingreso bruto declarado", value: "$1,000 (cuadra con factura)" },
                  { label: "Gasto financiero deducible", value: "$32 (factura pasarela)" },
                  { label: "Beneficio neto fiscal", value: "$968 (exacto y trazable)" }
                ],
                summary: "El beneficio final tributable es idéntico, pero cada céntimo coincide entre factura emitida, reporte de pasarela y banco."
              }
            ]}
            takeaway="Descarga el extracto mensual de comisiones de Stripe, Wise o PayPal el primer lunes de cada mes junto con tu extracto bancario."
          />

          <MythVsEvidenceCard
            title="Ignorar las facturas mensuales de comisiones de pasarelas de pago"
            mythLabel="Mito o error frecuente"
            myth="Modificar retroactivamente el importe de tus registros para igualarlos a lo que transfirió PayPal o Stripe, o declarar el bruto sin descargar las facturas de comisiones."
            consequence="En el primer caso rompes la coincidencia entre factura y libros; en el segundo acabas pagando impuestos sobre comisiones que se quedó la pasarela y nunca cobraste."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Declarar el 100 % bruto facturado al tipo de cambio oficial aplicable y descargar cada mes la factura/resumen de tarifas de la pasarela como gasto financiero deducible."
            explanation="Separar ingreso bruto, comisión bancaria y diferencia de cambio mantiene limpia la conciliación y protege tu margen neto."
            source="Normas de valoración contable de operaciones en moneda extranjera."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Accede hoy a tu panel de Stripe, PayPal, Wise o Payoneer y localiza la sección de 'Documentos fiscales / Facturas mensuales de comisiones' (Tax invoices / Statements).",
              "Comprueba cuánto pagaste en comisiones y márgenes de cambio el último trimestre para evaluar si te conviene optimizar el método de cobro."
            ]}
            solutionText={`Checklist multidivisa mensual:\n1. Anota en cada factura en divisa el tipo de cambio oficial del día de emisión (ej. BCE, Banxico o banco central local).\n2. Descarga cada día 1 el PDF de comisiones cobradas por tu pasarela el mes anterior.\n3. Compara comisiones totales: pasar de un 4.5 % de comisión + margen FX a transferencias locales en cuentas multidivisa (≤ 0.6 %) puede ahorrarte más de $1,500 al año por cada $40,000 facturados.`}
            solutionExplanation="Optimizar tanto el registro contable como las comisiones de cobro internacional aumenta directamente tu beneficio neto sin trabajar una hora extra."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Asesoría, Estructura y Divisas"
            question="Cuando cobras una factura de $1,000 a través de una pasarela que descuenta $35 de comisión y transfiere $965 a tu banco, ¿cómo debes registrarlo contablemente?"
            options={[
              "Registrar el ingreso bruto de la factura ($1,000 al cambio aplicable) y contabilizar aparte los $35 como gasto financiero usando la factura mensual de la pasarela",
              "Modificar retroactivamente la factura enviada al cliente a $965",
              "Ignorar la comisión sin descargar recibos",
              "Abrir una sociedad mercantil solo para ahorrarte la comisión bancaria"
            ]}
            correctIndex={0}
            explanation="Correcto: así coinciden exactamente tu factura emitida, el reporte de la pasarela y tus movimientos bancarios."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-14" accentColor="orange" objective="Contabilizas cobros en divisas y comisiones de pasarelas sin descuadres." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Calendario sin Sobresaltos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: calendario anual de cierres y checklist trimestral completo.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="calendario-cierre-trimestral" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FileText className="w-8 h-8 text-orange-600 shrink-0" /> 15. Calendario fiscal anual y checklist completo de cierre trimestral
          </h2>
          <p>
            Cuando integras todos los hábitos de esta guía —cuentas separadas, apartado fiscal el mismo día del cobro, rutina de diez minutos cada viernes y conciliación mensual—, la temporada de impuestos deja de ser una fuente de angustia para convertirse en un trámite predecible de media hora cuatro veces al año.
          </p>
          <p>
            La pieza final del sistema es adelantar voluntariamente tu fecha límite personal <strong>siete días antes del vencimiento oficial</strong> de tu país. Ese colchón de una semana absorbe cualquier imprevisto real: un certificado digital caducado, una caída temporal del portal tributario, un límite diario en tu banca online o una factura de proveedor que requiera aclaración.
          </p>
          <p>
            Configura una vez al año en tu calendario digital los cuatro cierres trimestrales, el pre-cierre estratégico de noviembre y la revisión de certificados de retenciones de primavera. Con el calendario automatizado y el dinero apartado de antemano, tus impuestos dejan de competir con tu energía creativa.
          </p>

          <ProtocolCard
            title="Protocolo interactivo de cierre fiscal trimestral"
            subtitle="Ejecuta estos cinco pasos entre los días 3 y 7 tras finalizar cada trimestre"
            duration="30 minutos"
            intensity="4 veces al año"
            accentColor="orange"
            interactive={true}
            steps={[
              {
                label: "Verificar numeración correlativa y cobros de facturas emitidas",
                detail: "Confirma que no hay saltos de numeración, fechas incoherentes ni facturas rectificativas pendientes de vincular."
              },
              {
                label: "Completar carpeta de gastos deducibles y comisiones de pasarelas",
                detail: "Asegura que cada cargo profesional del trimestre tiene su PDF fiscal completo, incluyendo extractos de Stripe, Wise o PayPal."
              },
              {
                label: "Cerrar conciliación bancaria del trimestre al 100 %",
                detail: "Cruza los tres extractos mensuales de tu cuenta de negocio contra tus libros de ingresos y gastos sin dejar movimientos sin explicar."
              },
              {
                label: "Revisar borrador y confirmar liquidez en tu Subcuenta Fiscal",
                detail: "Comprueba que la liquidación propuesta cuadra con tus estimaciones y valida que el saldo reservado cubre el cargo con holgura.",
                cue: "Fija siempre tu fecha personal de presentación al menos 7 días antes del límite oficial."
              },
              {
                label: "Archivar los PDFs sellados y justificantes bancarios del pago",
                detail: "Guarda cada modelo presentado junto a su recibo de abono en la subcarpeta 04_Modelos_Presentados del trimestre correspondiente."
              }
            ]}
            note="En noviembre añade un sexto paso: simula el resultado anual completo antes del 31 de diciembre."
          />

          <EditorialTemplateCard
            title="Calendario fiscal anual maestro (personaliza con las fechas de tu país)"
            category="Planificación anual"
            accentColor="orange"
            template={`CALENDARIO ANUAL DEL FREELANCER ORDENADO:
- ENERO (Días 1–12): Cierre Q4 + resúmenes anuales informativos + revisión de tarifas del nuevo año.
- FEBRERO / MARZO: Solicitar certificados anuales de retenciones a clientes + preparar campaña de declaración anual.
- ABRIL (Días 1–12): Cierre Q1 + revisión del tipo efectivo proyectado del ejercicio.
- ABRIL / JUNIO: Presentación de Declaración Anual de Renta (cotejando datos oficiales contra tus libros).
- JULIO (Días 1–12): Cierre Q2 + auditoría rápida de suscripciones SaaS no usadas.
- OCTUBRE (Días 1–12): Cierre Q3 + comprobación de colchón fiscal acumulado.
- NOVIEMBRE (Semana 2): PRE-CIERRE FISCAL — simular cuota anual definitiva y valorar solo inversiones realmente necesarias antes del 31 de diciembre.

RECORDATORIO FIJO EN MÓVIL: Activar alarma a T−10 días y T−7 días de cada vencimiento oficial.`}
            usageTip="Copia estos siete hitos en tu calendario digital recurrente al inicio de cada enero para que ningún vencimiento dependa de tu memoria."
          />

          <MythVsEvidenceCard
            title="Dejar la presentación y el pago para el último día del plazo oficial"
            mythLabel="Mito o error frecuente"
            myth="Entrar al portal tributario a las 22:30 del último día de vencimiento para cargar datos y ordenar el pago por banca electrónica."
            consequence="Una caída del servidor público, un certificado digital vencido o un tope diario de transferencia provocan un retraso de horas que dispara recargos automáticos."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Fijar tu fecha límite interna 7 días antes del cierre legal y dejar todo conciliado durante la primera semana tras cerrar el trimestre."
            explanation="Siete días de margen absorben fallos técnicos, fines de semana y aclaraciones con tu asesoría sin pagar jamás un euro en recargos."
            source="Regímenes de recargos por declaración extemporánea sin requerimiento previo."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Carga hoy mismo en tu calendario digital todas las fechas límite fiscales oficiales del próximo año con alarmas automáticas a T−10 y T−7 días.",
              "Marca también en noviembre un bloque de 30 minutos para tu pre-cierre fiscal anual."
            ]}
            solutionText={`Alarma tipo recomendada:\n- Título: "Cierre Trimestral Q[X] — Fecha límite personal (T−7)"\n- Descripción: "1) Conciliar banco 2) Descargar facturas Stripe/Wise 3) Enviar carpeta a gestoría 4) Confirmar saldo Subcuenta Fiscal 5) Guardar PDFs sellados."`}
            solutionExplanation="Externalizar todas tus fechas críticas en el calendario libera carga mental y convierte el cumplimiento fiscal en un hábito automático."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Calendario y Disciplina"
            question="¿Qué combinación de hábitos elimina prácticamente todo el estrés fiscal de un freelancer en menos de 15 minutos semanales?"
            options={[
              "Cuenta bancaria exclusiva, apartado fiscal automático en cada cobro, archivo digital viernes a viernes y cierre propio 7 días antes del plazo oficial",
              "Usar una sola cuenta bancaria personal para todo y buscar tickets en abril",
              "Presentar declaraciones solo en los trimestres con beneficios muy altos",
              "Gastar todo el saldo en diciembre para reducir base a cero"
            ]}
            correctIndex={0}
            explanation="Correcto: pequeñas rutinas constantes con cuentas separadas evitan sorpresas, multas y estrés."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-15" accentColor="orange" objective="Operas un calendario anual ordenado con cierres trimestrales tranquilos." />

          {/* PROYECTOS / PLANTILLAS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 6 Modelos y Checklists Prácticos de Control Fiscal Freelance
          </h2>
          <p className="text-slate-600 mb-8">
            Seis plantillas copiables para aplicar de inmediato en tu actividad: reparto automático a tres cuentas, liquidación trimestral de IVA, cálculo de coste neto deducible, validación de facturas, simulador de pre-cierre y auditoría trimestral con tu gestoría.
          </p>

          <EditorialTemplateCard
            title="1. Hoja de desglose inmediato de cada cobro a 3 cuentas"
            category="Nivel: Principiante"
            accentColor="orange"
            template={`DESGLOSE EL DÍA DE COBRO — FACTURA Nº: [2026-___]
- Base imponible facturada: $1,500 (ejemplo)
- IVA / Impuesto indirecto cobrado (21 %): +$315
- Total recibido en cuenta bancaria: $1,815

MOVIMIENTOS INMEDIATOS:
1. Subcuenta Fiscal (100 % IVA + 25 % provisión renta): $315 + $375 = $690 → TRANSFERIR HOY
2. Cuenta Operativa Negocio (15 % de base): $225 → QUEDA PARA SOFTWARE Y COLCHÓN
3. Disponible para Sueldo Propio (60 % de base): $900 → ACUMULAR PARA TRANSFERENCIA DÍA 1`}
            usageTip="Ajusta el porcentaje de provisión de renta al tramo real que te confirme tu asesor al finalizar tu primer año fiscal."
          />

          <EditorialTemplateCard
            title="2. Cuadro de estimación trimestral de IVA a liquidar"
            category="Nivel: Principiante"
            accentColor="orange"
            template={`CONTROL DE IVA / IGV — TRIMESTRE Q[X] 2026
1. IVA repercutido (cobrado en tus facturas emitidas del trimestre): $1,890
2. IVA soportado deducible (pagado en facturas completas de gastos afectos): $240
3. LIQUIDACIÓN ESTIMADA A INGRESAR (1 − 2): $1,650

VERIFICACIÓN DE LIQUIDEZ:
- Saldo reservado para IVA en Subcuenta Fiscal: $________ (debe ser ≥ línea 3)
- Nota: Si el resultado es negativo, habitualmente queda a compensar en trimestres siguientes según tu normativa local.`}
            usageTip="Actualiza la línea 1 y la línea 2 cada viernes en tu libro contable; así sabrás con exactitud el importe de liquidación semanas antes de cerrar el trimestre."
          />

          <EditorialTemplateCard
            title="3. Evaluador de coste neto real antes de aprobar un gasto deducible"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`FILTRO DE COMPRA PROFESIONAL — CONCEPTO: [Ej. Portátil nuevo]
- Precio sin IVA: $1,600
- ¿Es estrictamente necesario para facturar o ahorrar tiempo real? (Sí / No)
- ¿Se deduce de una vez o se amortiza en varios años según ley local? (Directo / Amortizable en ___ años)
- Tipo marginal estimado de renta: 30 %
- Ahorro fiscal estimado total: $1,600 × 0.30 = $480
- COSTE REAL SALIDO DE TU BOLSILLO: $1,600 − $480 = $1,120

DECISIÓN: Aprobar únicamente si el equipo vale claramente esos $1,120 netos para tu productividad.`}
            usageTip="Aplica este filtro en noviembre y diciembre para evitar compras impulsivas justificadas por el falso mito de 'me lo desgravo'."
          />

          <EditorialTemplateCard
            title="4. Checklist de validación previa antes de enviar cualquier factura"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`CONTROL PRE-ENVÍO DE FACTURA — Nº [2026-___]
[ ] Número correlativo continuo sin saltos y fecha ≥ factura anterior.
[ ] Mis datos fiscales completos (nombre legal, ID fiscal, dirección).
[ ] Datos fiscales completos del cliente (razón social, ID fiscal, dirección).
[ ] Base imponible, tipo de IVA/IGV y retención (o leyenda legal de exención exterior) verificados.
[ ] Cuenta bancaria correcta y fecha explícita de vencimiento incluidas.
[ ] Copia PDF archivada en /2026/Q[X]/01_Emitidas y anotada en el libro de ingresos.`}
            usageTip="Dedicar treinta segundos a este control elimina el 95 % de facturas devueltas por los departamentos administrativos de tus clientes."
          />

          <EditorialTemplateCard
            title="5. Plantilla de Pre-Cierre Fiscal Anual (Noviembre)"
            category="Nivel: Intermedio"
            accentColor="orange"
            template={`SIMULACIÓN DE PRE-CIERRE ANUAL — FECHA: Noviembre 2026
1. Ingresos brutos acumulados + previsión diciembre (sin IVA): $44,000
2. Gastos deducibles documentados + previsión diciembre: $6,500
3. Beneficio neto fiscal proyectado (1 − 2): $37,500
4. Cuota anual estimada de renta (ej. 22 % efectivo orientativo): $8,250
5. Suma ya adelantada (pagos trimestrales + retenciones): $5,900
6. DIFERENCIA ESTIMADA PARA DECLARACIÓN ANUAL (4 − 5): $2,350

ACCIÓN ANTES DEL 31 DE DICIEMBRE:
- Verificar que la Subcuenta Fiscal tenga al menos $2,350 + IVA pendiente de Q4.
- Revisar con asesor si conviene alguna aportación legal incentivada o compra imprescindible ya planificada.`}
            usageTip="Revisa este cuadro en la segunda semana de noviembre junto a tu contador para evitar sorpresas en la campaña de declaración anual."
          />

          <EditorialTemplateCard
            title="6. Checklist de auditoría y cierre trimestral con gestoría"
            category="Nivel: Intermedio-Avanzado"
            accentColor="orange"
            template={`AUDITORÍA DE CIERRE CON ASESORÍA — TRIMESTRE Q[X]
[ ] Conciliación bancaria del trimestre completada al 100 % sin movimientos huérfanos.
[ ] Facturas mensuales de comisiones de Stripe, Wise o PayPal descargadas y enviadas.
[ ] Documentación entregada a la gestoría antes del día 5 del mes de cierre.
[ ] Borrador oficial revisado y aprobado al menos 48–72 h antes del vencimiento (día ≤ 13).
[ ] Saldo suficiente verificado en la Subcuenta Fiscal antes del cargo domiciliado.
[ ] PDFs oficiales sellados de presentación + recibo bancario archivados en la nube y respaldo local.`}
            usageTip="No des por cerrado un trimestre hasta marcar la última casilla: tener cada modelo sellado en tu propia carpeta te blinda ante cualquier incidencia futura."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario de Impuestos Freelance (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="orange" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-orange-600 shrink-0" /> Preguntas Frecuentes sobre Impuestos Freelance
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Portales oficiales y calculadoras prácticas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://sede.agenciatributaria.gob.es/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Agencia Tributaria (España) — Sede oficial de autónomos e impuestos <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.irs.gov/businesses/small-businesses-self-employed" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">IRS Self-Employed Tax Center — Recursos oficiales EE. UU. <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.sat.gob.mx/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">SAT (México) — Portal oficial de regímenes fiscales y facturación <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Calcula tus márgenes antes de facturar:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/herramientas/calculadora-tarifa-freelance" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-orange-600 hover:bg-orange-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Tarifa Freelance
                </Link>
                <Link href="/herramientas/calculadora-fondo-emergencia" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-orange-800 bg-orange-100 hover:bg-orange-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Fondo Emergencia
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="impuestos-freelance" />

          <div className="bg-orange-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Conecta Tu Orden Fiscal con Tarifas y Ahorro Sólido
              </h2>
              <p className="text-orange-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Cuando conoces exactamente tus impuestos y márgenes netos, pones precios justos sin regalar trabajo y consolidas tu colchón financiero mes a mes.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/freelancing-profesional" className="no-underline bg-white text-orange-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 transition-all shadow-lg flex items-center gap-2">
                  Freelancing Profesional <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/como-ahorrar-dinero" className="no-underline bg-orange-700 text-white border border-orange-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-800 transition-all shadow-lg flex items-center gap-2">
                  Cómo Ahorrar Dinero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
