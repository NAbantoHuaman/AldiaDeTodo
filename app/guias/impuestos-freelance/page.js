import Link from 'next/link';
import Image from 'next/image';
import {
  Calculator, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, FileText, Landmark, AlertTriangle, CheckCircle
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
    dateModified: '2026-12-02',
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
            Controla tu contabilidad independiente sin miedo a fin de trimestre: 15 capítulos sobre apartado fiscal automático, facturación nacional/exterior, gastos deducibles, divisas y 6 modelos prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><FileText className="w-4 h-4 text-orange-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Landmark className="w-4 h-4 text-orange-600" /> Reservas + Facturación</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Wrench className="w-4 h-4 text-orange-600" /> 6 modelos + Glosario</span>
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
            <strong>Introducción:</strong> Cuando envías una factura de $1,000 más un 21 % de impuesto al consumo ($1,210 totales en banco), $210 no son tuyos ni un solo segundo: eres únicamente recaudador temporal. Confundir caja total en cuenta bancaria con ingreso propio es el origen de casi todos los sustos fiscales.
          </p>
          <CodeBlock
            code={`// Desglose honesto de 1 factura cobrada (ejemplo ilustrativo con 21% IVA y 25% reserva renta):
const baseImponible = 1000;
const ivaRecaudado = baseImponible * 0.21;
const ingresoEnBanco = baseImponible + ivaRecaudado; // $1,210
const reservaRentaSobreBase = baseImponible * 0.25;  // $250
const disponibleReal = baseImponible - reservaRentaSobreBase; // $750
console.log({ ingresoEnBanco, ivaRecaudado, reservaRentaSobreBase, disponibleReal });`}
            language="javascript"
            title="desglose_factura_real.js"
            output="{ ingresoEnBanco: 1210, ivaRecaudado: 210, reservaRentaSobreBase: 250, disponibleReal: 750 }"
          />
          <CodeBlock
            code={`// Regla mental obligatoria:
// Todo presupuesto, analisis de rentabilidad o meta de ahorro se calcula SIEMPRE sobre Base Imponible sin IVA.`}
            language="javascript"
            title="pensar_sin_iva.js"
          />
          <MistakeCard
            title="Celebrar haber ingresado $3,630 en cuenta y gastarlos olvidando los $630 de IVA y la renta"
            language="javascript"
            wrongCode={`// Ver $3,630 en el saldo de banco -> gastar $3,200 -> en abril faltan $1,400 de impuestos`}
            errorText="El saldo único en cuenta mezcla tu dinero con impuestos ajenos ya devengados."
            fixedCode={`// Separar el mismo dia del cobro el 100 % del IVA + 25 % de renta hacia Subcuenta Fiscal`}
            explanation="El dinero que apartas al instante deja de tentarte en el gasto diario."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Toma tu última factura (o una tarifa hipotética de $1,500) y calcula exactamente cuánto dinero neto real te queda libre tras IVA local y 25 % de reserva de renta."
            ]}
            solutionCode={`// Base $1,500: apartar 100 % del impuesto indirecto + $375 para renta -> neto disponible ~$1,125 (antes de gastos/cuota social).`}
            language="javascript"
            solutionExplanation="Trabajar con cifras netas realistas evita ilusiones de liquidez."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-01" accentColor="orange" objective="Separas claramente facturación bruta, impuesto indirecto y beneficio real." />

          {/* CAP 2 */}
          <h2 id="tres-bloques-fiscales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 2. Los tres bloques fiscales habituales: renta, impuesto al consumo y seguridad social
          </h2>
          <p>
            <strong>Introducción:</strong> Aunque los nombres y tipos cambian entre España, México, Colombia, EE. UU. o Argentina, casi todo profesional independiente lidia con tres obligaciones separadas: impuesto sobre sus beneficios (renta), impuesto sobre ventas (IVA/sales tax) y cotización social/salud.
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
                  <td className="p-4 text-slate-700">Beneficio neto (Ingresos - Gastos deducibles)</td>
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

          <CodeBlock
            code={`// Mapa mental para cualquier pais:
// Pregunta a tu asesor local exactamente 3 cosas antes de emitir tu factura #1:
// 1. ¿Que regimen fiscal de renta y cuota social me corresponde segun mis ingresos estimados?
// 2. ¿Mis facturas llevan impuesto indirecto (IVA/IGV) o estan exentas por exportacion/regimen?
// 3. ¿Que fechas exactas vencen las declaraciones mensuales, trimestrales y anuales?`}
            language="javascript"
            title="tres_preguntas_asesor.js"
          />
          <MistakeCard
            title="Dar por hecho que si un año ganas poco no hace falta presentar declaraciones informativas o en cero"
            language="bash"
            wrongCode={`# No presentar el modelo trimestral porque "este trimestre facture 0 euros"`}
            errorText="Muchas administraciones multan automáticamente la falta de presentación formal incluso cuando el resultado era $0 a pagar."
            fixedCode={`# Presentar siempre en plazo cada declaracion obligatoria del calendario, incluso con saldo cero o negativo`}
            explanation="Cumplir los plazos formales evita sanciones absurdas sin coste."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Investiga hoy cómo se llaman exactamente en tu país los tres bloques anteriores (renta, consumo y cotización) y su periodicidad."
            ]}
            solutionCode={`// Ejemplo España: IRPF (Mod 130) + IVA (Mod 303) + RETA | México: RESICO/PFAE ISR + IVA + IMSS.`}
            language="javascript"
            solutionExplanation="Identificar los nombres exactos te permite entender cualquier guía o formulario local."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-02" accentColor="orange" objective="Distingues los tres bloques tributarios y sus obligaciones formales." />

          {/* CAP 3 */}
          <h2 id="sistema-tres-cuentas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Landmark className="w-8 h-8 text-orange-600 shrink-0" /> 3. El sistema de tres cuentas bancarias y el apartado fiscal automático
          </h2>
          <p>
            <strong>Introducción:</strong> La técnica más sencilla del mundo para no deber nunca dinero a Hacienda es física: no dejes los impuestos en la cuenta desde donde pagas supermercado ni tarjetas. Crea una subcuenta exclusiva para impuestos y transfiere allí el porcentaje fiscal nada más cobrar.
          </p>
          <CodeBlock
            code={`// Flujo automatico de 3 cuentas el dia que entra un cobro de $2,000 + 21% IVA ($2,420):
const totalRecibido = 2420;
const cuentaImpuestos = 420 + 2000 * 0.25; // $920 (IVA integro + 25% reserva renta)
const cuentaOperativa = 2000 * 0.15;       // $300 (software, gestoria, colchon)
const sueldoPersonal = totalRecibido - cuentaImpuestos - cuentaOperativa; // $1,200
console.log({ cuentaImpuestos, cuentaOperativa, sueldoPersonal });`}
            language="javascript"
            title="flujo_tres_cuentas.js"
            output="{ cuentaImpuestos: 920, cuentaOperativa: 300, sueldoPersonal: 1200 }"
          />
          <CodeBlock
            code={`// Ventaja extra de tener cuenta exclusiva de negocio:
// Si algun dia hay revision bancaria, tus movimientos profesionales estan 100% aislados de compras del supermercado.`}
            language="javascript"
            title="aislamiento_bancario.js"
          />
          <MistakeCard
            title="Mezclar gastos familiares, supermercado y cobros de clientes en una sola tarjeta personal"
            language="bash"
            wrongCode={`# Buscar entre 300 cargos de cafe y compras de casa cuales eran gastos deducibles de trabajo`}
            errorText="Pierdes deducciones válidas por olvido y complicas enormemente la contabilidad."
            fixedCode={`# Pagar TODOS los gastos profesionales desde la cuenta/tarjeta dedicada exclusivamente a la actividad`}
            explanation="La separación bancaria limpia hace que tu contabilidad sea transparente y rápida."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Configura una subcuenta o cuenta adicional gratuita etiquetada 'Reserva Fiscal' y establece la regla de transferir allí ese mismo día cada cobro."
            ]}
            solutionCode={`// Si tu banco soporta 'espacios' o 'cajas' internas sin comisiones, basta un clic al recibir transferencia.`}
            language="javascript"
            solutionExplanation="Ver tu colchón fiscal lleno antes de pagar el trimestre da enorme tranquilidad mental."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-03" accentColor="orange" objective="Aislas dinero fiscal en una subcuenta dedicada desde el día de cobro." />

          {/* CAP 4 */}
          <h2 id="emitir-facturas-bien" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <FileText className="w-8 h-8 text-orange-600 shrink-0" /> 4. Cómo emitir facturas legales sin errores formales que bloqueen pagos
          </h2>
          <p>
            <strong>Introducción:</strong> Muchas empresas rechazan y devuelven facturas por un fallo formal mínimo (falta número correlativo, razón social incompleta o identificador fiscal erróneo), retrasando tu cobro otras tres semanas. Usar una plantilla verificada o software de facturación elimina rechazos.
          </p>
          <CodeBlock
            code={`// Campos obligatorios minimos en casi toda factura valida:
const camposFactura = [
  "Numero de serie correlativo unico (ej. 2026-014) y Fecha de emision",
  "Tus datos fiscales completos: Nombre legal, ID fiscal / NIF / RFC, direccion",
  "Datos fiscales completos del cliente (razon social + ID fiscal + direccion)",
  "Descripcion clara del servicio prestado + Fecha de prestacion",
  "Base imponible + Tipo e importe de IVA/Retencion (o nota legal de exencion) + Total",
  "Metodo y cuenta bancaria de pago + Fecha de vencimiento"
];
console.log("Campos esenciales:", camposFactura.length);`}
            language="javascript"
            title="campos_factura_valida.js"
            output="Campos esenciales: 6"
          />
          <CodeBlock
            code={`// Regla de numeracion correlativa:
// Nunca saltes numeros ni pongas fecha de febrero en la factura 15 si la 14 tenia fecha de marzo.`}
            language="javascript"
            title="regla_numeracion.js"
          />
          <MistakeCard
            title="Borrar o sobrescribir el número de una factura ya enviada para corregir un error"
            language="bash"
            wrongCode={`# Cambiar la factura 2026-008 por el mismo numero con otro importe despues que el cliente ya la registro`}
            errorText="Descuadra los registros declarados entre cliente y proveedor ante la autoridad tributaria."
            fixedCode={`# Emitir Factura Rectificativa / Nota de Credito anulando la original y generar nuevo numero correlativo`}
            explanation="La trazabilidad contable se corrige sumando documentos rectificativos, nunca borrando el pasado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Revisa tu plantilla actual de factura (o elige software sencillo compatible con facturación electrónica de tu país) comprobando los 6 campos clave."
            ]}
            solutionCode={`// Verifica con anticipación qué normativa de factura electrónica obligatoria aplica ya o entrará pronto en tu país (ej. Verifactu/CFDI).`}
            language="javascript"
            solutionExplanation="Adaptarte temprano a la facturación digital evita prisas de última hora."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-04" accentColor="orange" objective="Emitir facturas completas, correlativas y listas para aprobación rápida." />

          {/* CAP 5 */}
          <h2 id="clientes-internacionales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 5. Clientes nacionales frente a exportación de servicios al extranjero
          </h2>
          <p>
            <strong>Introducción:</strong> El trabajo remoto permite facturar desde tu ciudad a empresas de EE. UU., Unión Europea o Latinoamérica. Cada caso tiene reglas distintas sobre impuestos indirectos (IVA/VAT), registros previos obligatorios (como VIES en UE o formularios W-8BEN en EE. UU.) y menciones legales en factura.
          </p>
          <CodeBlock
            code={`// Ejemplos habituales en facturacion B2B internacional (verificar siempre con asesor local):
// - Cliente empresa dentro UE desde pais UE -> Alta ROI/VIES previa -> Inversion del sujeto pasivo (0% IVA local)
// - Cliente empresa fuera de tu bloque (ej. USA desde Latam/UE) -> Exportacion de servicios (generalmente 0% IVA + formulario W-8BEN si lo piden)
// - Cliente particular (B2C) -> Reglas especificas segun umbral y tipo de servicio digital.`}
            language="javascript"
            title="reglas_internacionales_resumen.js"
          />
          <CodeBlock
            code={`// Precaucion antes de emitir factura a empresa europea o extranjera:
// Solicita su numero fiscal VAT/Tax ID y verifica su validez oficial antes de facturar sin impuesto indirecto.`}
            language="javascript"
            title="validar_tax_id_cliente.js"
          />
          <MistakeCard
            title="Facturar sin IVA a un cliente extranjero porque 'creías que no aplicaba' sin darte de alta previa o sin verificar si es empresa"
            language="bash"
            wrongCode={`# Emitir 12 facturas a empresa UE sin tener alta en registro intracomunitario ni validar su VAT`}
            errorText="La autoridad fiscal puede reclamarte a ti el 21 % de IVA no cobrado más sanciones aunque ya hayas cobrado al cliente."
            fixedCode={`# Validar altas previas y la redacción exacta de exención / inversión del sujeto pasivo con tu gestor`}
            explanation="Una consulta de 20 minutos antes del primer cliente extranjero ahorra miles en correcciones."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Si planeas trabajar con empresas de EE. UU. o Europa, prepara qué formulario o registro previo necesitas (ej. W-8BEN para pagos desde EE. UU. o alta VIES en UE)."
            ]}
            solutionCode={`// Guarda una plantilla de factura diferenciada para cliente nacional frente a cliente B2B exterior.`}
            language="javascript"
            solutionExplanation="Tener las dos plantillas revisadas previene errores automáticos."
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
            <strong>Introducción:</strong> Deducir un gasto no significa que te "salga gratis"; significa que reduce tu beneficio fiscal sobre el que pagas impuestos. Para que sea legítimo, debe estar vinculado directamente a generar ingresos, tener factura completa a tu nombre fiscal y estar contabilizado correctamente.
          </p>
          <CodeBlock
            code={`// Ahorro real de un gasto deducible (ejemplo al 25% tipo marginal de renta):
const gastoSoftware = 400; // Factura completa anual a tu nombre
const impuestoAhorrado = gastoSoftware * 0.25; // $100 menos de renta + IVA deducible si aplica
const costeNetoReal = gastoSoftware - impuestoAhorrado; // $300 reales salidos de tu bolsillo
console.log("Coste neto tras ahorro fiscal:", costeNetoReal);`}
            language="javascript"
            title="ahorro_real_gasto_deducible.js"
            output="Coste neto tras ahorro fiscal: 300"
          />
          <CodeBlock
            code={`// Tres requisitos acumulativos casi universales para cualquier deduccion:
// 1. Correlación clara con tus ingresos (ej. dominio, Figma, coworking, asesoría).
// 2. Justificante valido: factura completa fiscal a tu nombre (no simple ticket anonimo de caja).
// 3. Registro contable en fecha y pago trazable por banco o tarjeta profesional.`}
            language="javascript"
            title="tres_requisitos_deduccion.js"
          />
          <MistakeCard
            title="Comprar cosas que no necesitas en diciembre 'para pagar menos impuestos'"
            language="javascript"
            wrongCode={`// Gastar $1,000 innecesarios para ahorrar $250 de impuestos -> pierdes $750 netos reales`}
            errorText="Un gasto inútil sigue destruyendo el 70–80 % en efectivo de tu bolsillo aunque sea deducible."
            fixedCode={`// Comprar o adelantar unicamente inversiones realmente utiles que ya necesitabas en tu actividad`}
            explanation="Ninguna deducción convierte un mal gasto en una buena decisión financiera."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Revisa tus suscripciones SaaS, hosting y dominios: comprueba si todas las facturas incluyen tus datos fiscales completos para poder deducirlas."
            ]}
            solutionCode={`// Entra en el panel de facturación de tus herramientas principales y añade tu ID fiscal/dirección hoy mismo.`}
            language="javascript"
            solutionExplanation="Sin tus datos fiscales en el recibo, muchas administraciones rechazan la deducción."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-06" accentColor="orange" objective="Aplicas los tres requisitos reales para validar gastos deducibles legítimos." />

          {/* CAP 7 */}
          <h2 id="gastos-mixtos-cuidado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-orange-600 shrink-0" /> 7. Gastos mixtos delicados (vivienda, móvil, vehículo) sin disparar inspecciones
          </h2>
          <p>
            <strong>Introducción:</strong> Donde más freelancers tropiezan frente a Hacienda es en los gastos de frontera: teléfono móvil único, coche particular, restaurantes y suministros del hogar. Aplicar criterios imprudentes sin respaldo documental convierte unos pocos dólares deducidos en revisiones caras.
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

          <CodeBlock
            code={`// Principio de prudencia ante gastos mixtos:
// Preguntate: "Si un inspector me pide mañana demostrar por que este gasto era 100% de trabajo, ¿tengo pruebas claras (agenda, contrato, factura)?".`}
            language="javascript"
            title="prueba_inspector.js"
          />
          <MistakeCard
            title="Pasar cenas de fin de semana o compras personales del súper como 'reuniones de trabajo'"
            language="bash"
            wrongCode={`# Incluir 20 tickets de restaurantes en sábado cerca de tu domicilio`}
            errorText="Es el patrón más rápido para invalidar todo el bloque de gastos y abrir revisión de varios ejercicios."
            fixedCode={`# Mantener contabilidad escrupulosamente limpia y conservadora; dormir tranquilo vale mucho más`}
            explanation="La paz mental de una contabilidad limpia compensa de sobra cualquier micro-ahorro dudoso."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Pregunta específicamente a tu asesor fiscal qué porcentaje exacto (si alguno) admite tu normativa local para teletrabajo desde casa, telefonía y dietas."
            ]}
            solutionCode={`// Documenta el criterio recibido por email y aplícalo de forma uniforme todo el año.`}
            language="javascript"
            solutionExplanation="Seguir exactamente la norma local escrita elimina interpretaciones arriesgadas."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-07" accentColor="orange" objective="Tratas gastos mixtos con rigor probatorio y prudencia conservadora." />

          {/* CAP 8 */}
          <h2 id="libro-diez-minutos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 8. Tu libro de ingresos y gastos al día en diez minutos por semana
          </h2>
          <p>
            <strong>Introducción:</strong> Acumular noventa días de recibos arrugados convierte cada cierre trimestral en una pesadilla de tres días. Dedicar diez minutos cada viernes a subir las facturas de la semana y actualizar tu tabla mantiene tus impuestos estimados al día en tiempo real.
          </p>
          <CodeBlock
            code={`// Esquema limpio de registro semanal (CSV o app contable):
const registroEjemplo = {
  fecha: "2026-12-04",
  tipo: "INGRESO",
  numeroDoc: "2026-042",
  tercero: "Cliente Acme SL",
  baseImponible: 1200.00,
  ivaPct: 21,
  retencionPct: 0,
  pagadoCobradoBanco: true
};
console.log("Registro limpio:", registroEjemplo.numeroDoc);`}
            language="javascript"
            title="esquema_libro_semanal.js"
            output="Registro limpio: 2026-042"
          />
          <CodeBlock
            code={`// Rutina Viernes 16:30 (10 minutos):
// 1. Descargar facturas PDF de correo/herramientas de la semana.
// 2. Renombrar: AAAA-MM-DD_Proveedor_Importe.pdf y guardar en carpeta Q4/Gastos.
// 3. Registrar base + IVA en hoja/software y verificar transferencia a Subcuenta Fiscal.`}
            language="javascript"
            title="rutina_viernes_contable.js"
          />
          <MistakeCard
            title="Dejar todas las facturas y recibos para la última tarde antes de que venza el plazo trimestral"
            language="bash"
            wrongCode={`# Buscar facturas perdidas en 4 cuentas de correo el dia 19 por la noche`}
            errorText="Olvidas deducciones válidas, cometes errores al teclear y te expones a fallos en portales saturados."
            fixedCode={`# Cierre ligero semanal de 10 minutos + entrega a gestoria el dia 5 del mes de cierre`}
            explanation="Dividir el trabajo en dosis semanales pequeñas elimina el estrés tributario."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Crea hoy la estructura anual de carpetas para tus comprobantes (ej. 2026 / Q1..Q4 / Emitidas y Recibidas)."
            ]}
            solutionCode={`// Usa formato de nombre uniforme: YYYY-MM-DD_Numero_Nombre_Importe.pdf para ordenar al instante.`}
            language="javascript"
            solutionExplanation="Encontrar cualquier factura en dos segundos simplifica auditorías y cierres."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-08" accentColor="orange" objective="Mantienes libros contables actualizados semanalmente sin acumulación." />

          {/* CAP 9 */}
          <h2 id="pagos-trimestrales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 9. Pagos fraccionados trimestrales y cómo evitar la trampa del primer año
          </h2>
          <p>
            <strong>Introducción:</strong> En algunos regímenes el primer año casi no pagas retenciones o te beneficias de cuotas reducidas iniciales; luego, al año siguiente coinciden la liquidación anual pendiente más los adelantos del año nuevo. Anticipar esa curva te evita un choque fuerte de liquidez en año 2.
          </p>
          <CodeBlock
            code={`// Simulacion del "Choque del Año 2" si no reservaste renta el Año 1:
const beneficioAno1 = 30000;
const impuestoRealAnual = 6200;
const pagadoEnTrimestres = 2500; // Ej. bonificacion o pagos menores al inicio
const saldoPendienteEnRentaAnual = impuestoRealAnual - pagadoEnTrimestres;
console.log("Sorpresa si no ahorraste reserva:", saldoPendienteEnRentaAnual);`}
            language="javascript"
            title="choque_ano_2.js"
            output="Sorpresa si no ahorraste reserva: 3700"
          />
          <CodeBlock
            code={`// Como neutralizarlo:
// Aunque pagues poco los primeros trimestres por inicio de actividad, manten tu 25% apartado en reserva hasta ver tu primera liquidacion anual completa.`}
            language="javascript"
            title="reserva_primer_ano.js"
          />
          <MistakeCard
            title="Creer que los pagos trimestrales son impuestos definitivos cuando en realidad son adelantos a cuenta"
            language="javascript"
            wrongCode={`// Gastarse el sobrante asumiendo que "ya pague mis impuestos del trimestre"`}
            errorText="Si tu tramo progresivo anual sube al crecer tus ingresos, la declaración anual pide la diferencia."
            fixedCode={`// Hacer una simulacion de renta estimada cada trimestre + pre-cierre en noviembre`}
            explanation="Estimar la cuota anual acumulada te avisa con meses de antelación si necesitas subir el apartado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Calcula hoy tu beneficio acumulado del año en curso y compáralo con lo que llevas pagado en retenciones/pagos a cuenta más tu saldo en Reserva Fiscal."
            ]}
            solutionCode={`// Reserva Fiscal + Pagos ya ingresados debe igualar o superar tu estimación anual de renta + IVA pendiente.`}
            language="javascript"
            solutionExplanation="Comprobar esa igualdad cada trimestre garantiza cero sorpresas."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-09" accentColor="orange" objective="Previenes el choque fiscal del segundo año mediante simulaciones periódicas." />

          {/* CAP 10 */}
          <h2 id="retenciones-conciliacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 10. Retenciones en factura y conciliación bancaria mensual exacta
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un cliente local te practica una retención fiscal en factura (por ejemplo, te resta un 15 % sobre base para ingresarlo a Hacienda en tu nombre), ese importe es dinero tuyo adelantado a cuenta de tu renta anual: verifica cada año que tu cliente realmente lo ingresó mediante su certificado oficial.
          </p>
          <CodeBlock
            code={`// Calculo exacto de factura con IVA y Retencion de Renta (donde aplique por ley):
const base = 1000;
const iva = base * 0.21;        // +210
const retencion = base * 0.15;  // -150 (el cliente lo ingresa a Hacienda por ti)
const transferenciaReal = base + iva - retencion;
console.log("Transferencia que debes recibir:", transferenciaReal);`}
            language="javascript"
            title="factura_con_retencion.js"
            output="Transferencia que debes recibir: 1060"
          />
          <CodeBlock
            code={`// Conciliacion mensual en 3 pasos (primer lunes de cada mes):
// Comparar extracto PDF del banco contra tu hoja de Emitidas + Recibidas; todo abono/cargo debe tener documento asociado.`}
            language="javascript"
            title="conciliacion_mensual.js"
          />
          <MistakeCard
            title="Olvidar pedir los certificados anuales de retenciones a tus clientes antes de presentar tu renta"
            language="bash"
            wrongCode={`# Presentar declaracion sin comprobar si todos tus clientes ingresaron tus retenciones`}
            errorText="Si un cliente declaró mal tu NIF o no ingresó la retención, Hacienda te reclama inconsistencias o pierdes el crédito fiscal."
            fixedCode={`# Solicitar certificado de retenciones en febrero/marzo y cotejar con datos fiscales oficiales`}
            explanation="Revisar el borrador contra tus facturas reales evita pagar dos veces el mismo impuesto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Haz una conciliación completa del último mes bancario: marca cada salida profesional confirmando que tienes su PDF guardado en carpeta."
            ]}
            solutionCode={`// Si falta un recibo de software o envío, descárgalo hoy mismo mientras recuerdas la compra.`}
            language="javascript"
            solutionExplanation="Conciliar un mes lleva 10 minutos; conciliar doce meses juntos lleva todo un fin de semana."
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
            <strong>Introducción:</strong> Delegar tus impuestos en una gestoría no significa olvidarte de ellos ni desentenderte de tus cifras: legalmente el responsable último ante Hacienda sigues siendo tú. Aprende qué preguntar al elegir asesor y qué justificantes de presentación pedirle cada trimestre.
          </p>
          <CodeBlock
            code={`// Checklist al trabajar con gestoria o contador:
const controlGestoria = [
  "Recibir borrador del calculo 48-72h antes del cierre del plazo",
  "Guardar SIEMPRE el PDF oficial de presentacion con codigo seguro de verificacion (CSV)",
  "Confirmar por escrito si aplican deducciones complejas o operaciones internacionales",
  "Revisar anualmente tu tipo efectivo y si conviene cambiar de regimen o tramo"
];
console.log("Controles al asesor:", controlGestoria.length);`}
            language="javascript"
            title="control_gestoria.js"
            output="Controles al asesor: 4"
          />
          <CodeBlock
            code={`// Calendario ideal de comunicacion con tu asesoria cada trimestre:
// Dia 1-5: subes facturas emitidas/recibidas + extracto CSV
// Dia 10-12: recibes borrador de impuestos y verificas saldo en Subcuenta Fiscal`}
            language="javascript"
            title="flujo_trimestral_asesoria.js"
          />
          <MistakeCard
            title="Delegar a un gestor que no te envía comprobantes presentados y enterarte un año después de recargos"
            language="bash"
            wrongCode={`# Pagar cuota mensual sin ver nunca los modelos sellados ni borradores trimestrales`}
            errorText="Si hay un error o retraso de presentación, las multas llegan a tu domicilio y cuenta bancaria."
            fixedCode={`# Exigir copia digital de cada declaracion presentada dentro de tu carpeta anual`}
            explanation="Una buena asesoría agradece clientes ordenados que revisan y archivan sus copias."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Verifica si tienes archivados en una misma carpeta los comprobantes oficiales de presentación de tus últimas declaraciones (o pide copia hoy)."
            ]}
            solutionCode={`// Guarda: Modelo presentado + Recibo bancario del cargo correspondiente.`}
            language="javascript"
            solutionExplanation="Tener presentación y justificante de pago juntos cierra cualquier reclamación por error."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-11" accentColor="orange" objective="Colaboras eficazmente con asesoría manteniendo control y comprobantes." />

          {/* CAP 12 */}
          <h2 id="autonomo-vs-sociedad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Landmark className="w-8 h-8 text-orange-600 shrink-0" /> 12. Persona física o autónomo frente a sociedad mercantil: el umbral real
          </h2>
          <p>
            <strong>Introducción:</strong> Muchos escuchan que "si creas una empresa pagas menos impuestos", olvidando sumar el impuesto de sociedades, la tributación posterior al repartir dividendos o sueldo propio, el coste contable mercantil mensual y las reglas contra sociedades interpuestas de un solo trabajador.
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

          <CodeBlock
            code={`// Comparacion rapida antes de constituir sociedad para 1 sola persona:
// Suma: Coste constitucion + gestoria extra ($1,500-$3,000/ano) + impuestos por sacar dinero a tu cuenta.
// Solo cuando tu beneficio neto anual supera un umbral alto y reinviertes gran parte dentro del negocio suele compensar tras estudio fiscal real.`}
            language="javascript"
            title="analisis_sociedad_vs_autonomo.js"
          />
          <MistakeCard
            title="Crear una sociedad mercantil el mes 1 gastando $2,500 en gestiones antes de validar ingresos constantes"
            language="bash"
            wrongCode={`# Abrir empresa compleja con 0 clientes solo para "parecer mas grande"`}
            errorText="Afrontas costes fijos mensuales obligatorios de contabilidad e impuestos incluso los meses que no factures nada."
            fixedCode={`# Empezar ágil como independiente; escalar estructura jurídica solo cuando las cifras lo exijan`}
            explanation="La forma jurídica sigue al volumen y riesgo del negocio, nunca al revés."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si ya tienes ingresos crecientes, pide a un fiscalista una comparativa numérica neta entre tu régimen actual y sociedad antes de cambiar nada."
            ]}
            solutionCode={`// Exige ver el cálculo completo incluyendo el impuesto final por llevar el dinero a tu cuenta personal.`}
            language="javascript"
            solutionExplanation="Comparar solo el tipo nominal societario sin el coste de retirada lleva a engaño."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-12" accentColor="orange" objective="Evalúas el salto a sociedad mercantil con cifras netas reales y costes." />

          {/* CAP 13 */}
          <h2 id="archivo-digital-ordenado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 13. Archivo digital ordenado de facturas ante inspecciones o auditorías
          </h2>
          <p>
            <strong>Introducción:</strong> Recibir un requerimiento tributario rutinario para comprobar tres facturas de hace tres años es totalmente normal y no implica haber hecho nada mal, pero se convierte en un problema si el recibo ya no existe o estaba guardado en un disco dañado.
          </p>
          <CodeBlock
            code={`// Regla 3-2-1 aplicada a tu archivo fiscal de 5-7 años:
// 1. Carpeta local sincronizada en nube cifrada (/Contabilidad/2026/Q1..Q4)
// 2. Copia mensual automatica en disco externo o segundo respaldo
// 3. Guardar siempre junto al gasto deducible grande una breve evidencia de uso profesional (ej. email/contrato).`}
            language="javascript"
            title="archivo_fiscal_321.js"
          />
          <MistakeCard
            title="Guardar tickets térmicos de papel en una caja de zapatos hasta que la tinta se borra en seis meses"
            language="bash"
            wrongCode={`# Confiar en recibos fisicos de papel termico que quedan completamente en blanco en un verano`}
            errorText="Al llegar una revisión dos años después no puedes acreditar el gasto."
            fixedCode={`# Digitalizar en PDF el mismo dia (solo si aplica a factura completa valida) y archivar en nube`}
            explanation="El archivo digital indexado por año y trimestre sobrevive intacto toda la prescripción legal."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Haz una prueba real: intenta localizar una factura pagada hace ocho meses en menos de 15 segundos en tu ordenador actual."
            ]}
            solutionCode={`// Si tardaste más de 30 segundos, unifica hoy todo bajo carpetas AÑO / TRIMESTRE.`}
            language="javascript"
            solutionExplanation="La velocidad de búsqueda refleja la calidad de tu archivo contable."
          />
          <ChapterCompleteButton guideSlug="impuestos-freelance" chapterId="imp-13" accentColor="orange" objective="Proteges toda la evidencia documental durante los años legales obligatorios." />

          {/* CAP 14 */}
          <h2 id="divisas-y-pasarelas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-orange-600 shrink-0" /> 14. Cobros en divisas extranjeras, pasarelas de pago y diferencias de cambio
          </h2>
          <p>
            <strong>Introducción:</strong> Facturar en USD desde Europa o Latinoamérica mediante Wise, Payoneer o Stripe introduce comisiones ocultas de tipo de cambio y diferencias contables entre la fecha de factura y la fecha real de liquidación bancaria.
          </p>
          <CodeBlock
            code={`// Registro correcto cuando cobras $1,000 USD con $32 de comision Stripe y conversion a EUR/MXN:
const brutoFacturaUSD = 1000;
const comisionPasarelaUSD = 32; // Descargar factura mensual de comisiones de Stripe/Wise como gasto!
const netoLiquidadoUSD = brutoFacturaUSD - comisionPasarelaUSD;
console.log({ brutoFacturaUSD, comisionPasarelaUSD, netoLiquidadoUSD });`}
            language="javascript"
            title="contabilidad_pasarelas_fx.js"
            output="{ brutoFacturaUSD: 1000, comisionPasarelaUSD: 32, netoLiquidadoUSD: 968 }"
          />
          <MistakeCard
            title="Contabilizar solo el importe neto convertido que llegó a tu banco ignorando la factura bruta y la comisión"
            language="javascript"
            wrongCode={`// Factura emitida por $1,000 -> llega al banco equivalente a $965 -> declaras ingreso $965`}
            errorText="Generas descuadres entre tu libro de facturas emitidas y las declaraciones fiscales."
            fixedCode={`// Declarar el ingreso por $1,000 (al tipo de cambio oficial de fecha devengo) + registrar comision/diferencia cambio aparte`}
            explanation="Separar ingreso bruto y comisión mantiene intacta la trazabilidad entre factura y extracto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Descarga hoy del panel de tu pasarela (Stripe/PayPal/Wise) el resumen mensual oficial de comisiones pagadas para verificar que lo contabilizas como gasto."
            ]}
            solutionCode={`// Todas las pasarelas emiten extracto o factura mensual descargable de sus tarifas cobradas.`}
            language="javascript"
            solutionExplanation="No deducir esas comisiones equivale a pagar impuestos por dinero que se quedó la pasarela."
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
            <strong>Introducción:</strong> Con calendario automático en el móvil avisando 15 días antes de cada plazo, carpeta digital ordenada cada viernes y Subcuenta Fiscal cargada desde el día de cobro, la época de impuestos deja de ser un evento estresante para durar apenas treinta minutos.
          </p>
          <CodeBlock
            code={`// Checklist de Cierre Trimestral (ejecutar los dias 3 al 7 tras fin de trimestre):
const cierreTrimestral = [
  "1. Verificar numeracion correlativa continua de todas las facturas emitidas",
  "2. Confirmar descarga de todas las facturas de gastos + extractos pasarelas",
  "3. Conciliar extracto bancario completo del trimestre sin cabos sueltos",
  "4. Revisar saldo en Subcuenta Fiscal antes de aprobar liquidacion al asesor",
  "5. Archivar PDFs sellados de declaracion y recibo de pago en carpeta del trimestre"
];
console.log("Pasos cierre:", cierreTrimestral.length);`}
            language="javascript"
            title="checklist_cierre_trimestral.js"
            output="Pasos cierre: 5"
          />
          <MistakeCard
            title="Esperar al último día de plazo fiscal para reunir documentos y realizar pagos por banca online"
            language="bash"
            wrongCode={`# Entrar al portal tributario a las 22:30 del ultimo dia y descubrir limite diario en tarjeta o caida web`}
            errorText="Un fallo técnico menor en el último minuto genera recargos automáticos por fuera de plazo."
            fixedCode={`# Fijar tu fecha limite personal 7 dias ANTES del vencimiento oficial del pais`}
            explanation="Ese margen de siete días absorbe errores de firma digital, fines de semana o límites bancarios."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Añade ahora mismo a tu calendario todas las fechas límite fiscales oficiales del año próximo con una alarma previa a T-10 días."
            ]}
            solutionCode={`// Incluye los cierres trimestrales, pre-cierre de noviembre y campaña de declaración anual.`}
            language="javascript"
            solutionExplanation="Externalizar los plazos en el calendario libera memoria y evita recargos."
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

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 6 Modelos Prácticos de Control Fiscal Freelance
          </h2>
          <p className="text-slate-600 mb-8">
            Calculadoras y esquemas en JavaScript y JSON para estimar reservas, desglosar facturas, controlar pasarelas y cerrar trimestres en orden.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Desglosador automático de cada cobro a 3 cuentas</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function desglosarCobro(base, tasaIva = 0.21, reservaRenta = 0.25) {
  const iva = base * tasaIva;
  const renta = base * reservaRenta;
  return { totalFactura: base + iva, apartadoFiscal: iva + renta, netoAntesGastos: base - renta };
}
console.log(desglosarCobro(1500));`}
              language="javascript"
              title="proyecto_1_desglose_tres_cuentas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Calculador de IVA trimestral a liquidar (repercutido vs soportado)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`const ivaCobradoClientes = 1890;
const ivaPagadoGastosAfectos = 240;
console.log("Liquidacion trimestral IVA:", ivaCobradoClientes - ivaPagadoGastosAfectos);`}
              language="javascript"
              title="proyecto_2_iva_trimestral.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Calculadora de coste neto real tras deducción fiscal</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function costeRealGasto(importeSinIva, tipoMarginalRenta) {
  return Math.round(importeSinIva * (1 - tipoMarginalRenta));
}
console.log("Laptop deducible $1,600 con marginal 30% -> coste real:", costeRealGasto(1600, 0.30));`}
              language="javascript"
              title="proyecto_3_coste_neto_deducible.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Plantilla JSON de validación previa de factura emitida</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "numeroCorrelativoSinSaltos": true,
  "datosFiscalesPropiosYCliente": true,
  "ivaYRetencionVerificados": true,
  "fechaVencimientoExplicita": true,
  "pdfGuardadoEnCarpetaTrimestre": true
}`}
              language="json"
              title="proyecto_4_validacion_factura.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Simulador de pre-cierre fiscal anual (noviembre)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const ingresosAnuales = 44000, gastosDeducibles = 6500, cuotaAnualEstimadaPct = 0.22;
const beneficioNeto = ingresosAnuales - gastosDeducibles;
const impuestoEstimado = Math.round(beneficioNeto * cuotaAnualEstimadaPct);
const yaAdelantado = 5900;
console.log("Diferencia estimada para cierre anual:", impuestoEstimado - yaAdelantado);`}
              language="javascript"
              title="proyecto_5_precierre_noviembre.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Checklist JSON de auditoría trimestral con gestoría</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`{
  "conciliacionBancaria100pct": true,
  "facturasPasarelasDescargadas": true,
  "borradorRevisadoAntesDelDia15": true,
  "saldoEnSubcuentaFiscalSuficiente": true,
  "justificantesSelladosArchivados": true
}`}
              language="json"
              title="proyecto_6_cierre_gestoria.json"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario de Impuestos Freelance (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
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
