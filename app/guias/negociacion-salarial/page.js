import Link from 'next/link';
import Image from 'next/image';
import {
  Briefcase, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, TrendingUp, Scale, Target, MessageSquare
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
  title: "Negociación Salarial desde Cero: Investigación de Mercado, Guiones y Aumentos (2026)",
  description: "Guía práctica de negociación salarial en 15 capítulos: impacto compuesto, investigación de bandas, Brag Document, compensación total, expectativa salarial, contraofertas escritas, objeciones reales y 6 guiones listos.",
  openGraph: {
    title: "Negociación Salarial desde Cero: Investigación de Mercado, Guiones y Aumentos (2026)",
    description: "Negocia ofertas iniciales, aumentos anuales y compensación total con datos de mercado, calma profesional y guiones probados.",
    url: "https://aldiadetodo.com/guias/negociacion-salarial",
    type: "article",
    images: [{ url: '/images/guias/negociacion.png' }]
  },
  alternates: { canonical: '/guias/negociacion-salarial' },
};

const chapters = [
  { id: "01", label: "Por qué negociar tu salario compone durante décadas de carrera", href: "#impacto-compuesto-salario" },
  { id: "02", label: "Investigar bandas salariales reales con múltiples fuentes fiables", href: "#bandas-salariales" },
  { id: "03", label: "El Brag Document: cuantificar logros e impacto antes de pedir aumento", href: "#brag-document" },
  { id: "04", label: "Compensación total más allá del bruto: bonus, remoto, formación y tiempo", href: "#compensacion-total" },
  { id: "05", label: "Preparar tu BATNA, rango objetivo y suelo mínimo aceptable", href: "#batna-y-rangos" },
  { id: "06", label: "Cómo responder a '¿cuál es tu expectativa salarial?' sin anclarte abajo", href: "#expectativa-salarial" },
  { id: "07", label: "Protocolo al recibir una oferta escrita: pausa de 24–48 horas", href: "#recibir-oferta-escrita" },
  { id: "08", label: "Estructurar una contraoferta respetuosa respaldada por datos", href: "#contraoferta-datos" },
  { id: "09", label: "Cómo negociar un aumento interno con tu manager paso a paso", href: "#aumento-interno" },
  { id: "10", label: "Responder objeciones reales: 'no hay presupuesto' o 'revisamos en 6 meses'", href: "#manejar-objeciones" },
  { id: "11", label: "Negociar ascensos, cambios de rol y riesgos de aceptar contraofertas al irte", href: "#ascensos-y-retencion" },
  { id: "12", label: "Evaluar stock options, RSUs y salario variable sin ilusiones", href: "#equity-y-variable" },
  { id: "13", label: "Errores emocionales: síndrome del impostor y justificar por gastos personales", href: "#errores-psicologicos" },
  { id: "14", label: "Confirmar acuerdos, metas de revisión y beneficios siempre por escrito", href: "#acuerdos-por-escrito" },
  { id: "15", label: "Guion completo de reunión y sistema anual de evolución salarial", href: "#sistema-anual-salarial" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Preparación con Datos y Valor",
    subtitle: "Efecto compuesto salarial, bandas de mercado, Brag Document y BATNA",
    chapters: [
      { id: "neg-01", num: "01", label: "Impacto compuesto salarial", href: "#impacto-compuesto-salario" },
      { id: "neg-02", num: "02", label: "Bandas salariales reales", href: "#bandas-salariales" },
      { id: "neg-03", num: "03", label: "Brag Document de logros", href: "#brag-document" },
      { id: "neg-04", num: "04", label: "Compensación total", href: "#compensacion-total" },
      { id: "neg-05", num: "05", label: "BATNA y rangos claros", href: "#batna-y-rangos" },
    ],
  },
  {
    levelNumber: 2,
    title: "Conversación, Ofertas y Objeciones",
    subtitle: "Expectativa salarial, ofertas escritas, contraoferta y objeciones comunes",
    chapters: [
      { id: "neg-06", num: "06", label: "Pregunta de expectativa", href: "#expectativa-salarial" },
      { id: "neg-07", num: "07", label: "Pausa ante oferta", href: "#recibir-oferta-escrita" },
      { id: "neg-08", num: "08", label: "Contraoferta con datos", href: "#contraoferta-datos" },
      { id: "neg-09", num: "09", label: "Pedir aumento interno", href: "#aumento-interno" },
      { id: "neg-10", num: "10", label: "Manejar objeciones", href: "#manejar-objeciones" },
    ],
  },
  {
    levelNumber: 3,
    title: "Equity, Emociones y Cierre Formal",
    subtitle: "Ascensos, RSUs/bonus, sesgos del impostor y confirmación por escrito",
    chapters: [
      { id: "neg-11", num: "11", label: "Ascensos y contraofertas", href: "#ascensos-y-retencion" },
      { id: "neg-12", num: "12", label: "Valorar equity y variable", href: "#equity-y-variable" },
      { id: "neg-13", num: "13", label: "Errores emocionales", href: "#errores-psicologicos" },
      { id: "neg-14", num: "14", label: "Acuerdos por escrito", href: "#acuerdos-por-escrito" },
    ],
  },
  {
    levelNumber: 4,
    title: "Guion y Revisión Anual",
    subtitle: "Secuencia integral de conversación y seguimiento profesional",
    chapters: [
      { id: "neg-15", num: "15", label: "Guion y sistema anual", href: "#sistema-anual-salarial" },
    ],
  },
];

const glossaryTerms = [
  { term: "Banda Salarial", definition: "Rango económico asignado internamente por una empresa para un puesto y nivel de responsabilidad concretos.", example: "Nivel Senior: $55,000 – $72,000" },
  { term: "Brag Document", definition: "Documento vivo personal donde registras cada semana logros cuantificables, proyectos liderados, ahorros y agradecimientos recibidos.", example: "Base objetiva para evaluación anual" },
  { term: "BATNA (Mejor Alternativa)", definition: "Tu plan alternativo real si la negociación no llega a acuerdo (tu puesto actual, otra oferta o colchón financiero).", example: "Quien tiene alternativa negocia con calma" },
  { term: "Compensación Total (Total Comp)", definition: "Suma valorada del sueldo fijo base más bonus variable, acciones/equity, seguros médicos, teletrabajo, vacaciones extras y aportes pensión.", example: "Base $50k + Bonus $5k + Seguro $2k" },
  { term: "Anclaje Salarial", definition: "Efecto donde la primera cifra puesta sobre la mesa condiciona todo el rango posterior de la negociación.", example: "Investigar antes de dar número bajo" },
  { term: "Contraoferta Formal", definition: "Propuesta razonada y respetuosa por escrito o llamada donde solicitas ajuste en fijo o beneficios respaldada por banda y logros.", example: "Proponer paquete alternativo tras oferta escrita" },
  { term: "Salario Emocional / Beneficios", definition: "Elementos no monetarios directos con valor económico real (jornada flexible, remoto completo, días libres adicionales, formación pagada).", example: "Ahorro de $2,500/año en transporte al ser remoto" },
  { term: "RSUs (Restricted Stock Units)", definition: "Acciones de empresa cotizada otorgadas como compensación que se consolidan por calendario; su valor real es líquido al consolidarse.", example: "4 años vesting con 1 año de cliff" },
  { term: "Stock Options", definition: "Derecho a comprar acciones futuras de una startup a precio fijo (strike); en empresas privadas pueden valer cero si no hay liquidez.", example: "No sustituir salario vital por papel ilíquido" },
  { term: "Vesting y Cliff", definition: "Calendario de consolidación temporal de acciones o bonus (cliff típico: 1 año mínimo antes de adquirir el primer tramo).", example: "25 % año 1, resto mensual 36 meses" },
  { term: "Signing Bonus", definition: "Pago único de incorporación negociable cuando el salario base alcanzó el techo de banda interna de la empresa.", example: "$3,000 de bienvenida compensando diferencia" },
  { term: "Revisión de Desempeño", definition: "Ventana anual o semestral en la que RRHH y dirección asignan presupuestos de incrementos salariales y promociones.", example: "Empezar conversación 60–90 días antes" },
  { term: "Walk-Away Point (Suelo)", definition: "Cifra mínima total por debajo de la cual rechazas la oferta educadamente porque no compensa tiempo ni mercado.", example: "Fijarlo antes de sentarte a negociar" },
  { term: "Contraoferta de Retención", definition: "Subida de sueldo urgente ofrecida por tu empresa actual solo después de entregar tu carta de renuncia.", example: "Riesgo frecuente de desgaste en 6–12 meses" },
  { term: "Compresión Salarial", definition: "Situación donde empleados antiguos cobran menos que nuevas contrataciones del mismo nivel porque los aumentos anuales no igualan al mercado.", example: "Requiere ajuste a banda de mercado" },
  { term: "Plan de Revisión a 6 Meses", definition: "Acuerdo escrito cuando hoy no hay margen presupuestario fijando objetivos exactos medibles y fecha cerrada de nueva revisión.", example: "Si cumples KPI X e Y → paso a Banda Z" },
  { term: "Síndrome del Impostor", definition: "Sensación subjetiva de no merecer el sueldo de mercado pese a demostrar competencia y resultados verificables.", example: "Combatir con hechos del Brag Document" },
  { term: "Tasa de Aceptación Inmediata", definition: "Error común de aceptar una primera oferta al instante por alivio o miedo a que retiren la propuesta.", example: "Las empresas serias esperan 24–72h de respuesta" },
];

const faqs = [
  {
    q: "¿Pueden retirar la oferta si pido una mejora educadamente?",
    a: "Las empresas serias esperan cierto grado de negociación profesional cuando se hace con respeto, agradecimiento y argumentos de mercado. Es rarísimo que retiren una oferta por preguntar con buen tono; si una compañía cancela una oferta por hacer una pregunta educada sobre compensación, suele ser una señal de alerta sobre su cultura interna."
  },
  {
    q: "¿Cómo contesto cuando el formulario online exige un número obligatorio en 'Expectativa salarial'?",
    a: "Si el campo admite texto, escribe 'Negociable según compensación total y responsabilidades'. Si solo acepta dígitos numéricos, investiga primero la mediana real del mercado para ese puesto y pon un valor coherente con el extremo medio-alto que realmente te satisfaga, nunca tu mínimo desesperado."
  },
  {
    q: "¿Debo decir mi salario actual si me lo pregunta el reclutador?",
    a: "En muchas regiones ya incluso está restringido preguntar por historial salarial porque perpetúa brechas pasadas. Responde con amabilidad enfocando hacia el valor del nuevo puesto: 'Prefiero centrarme en el rango asignado al rol actual; según mis responsabilidades y mercado busco en torno a X–Y'."
  },
  {
    q: "¿Qué argumento funciona mejor para pedir aumento dentro de la misma empresa?",
    a: "Los argumentos centrados en valor aportado y mercado: nuevos proyectos o responsabilidades asumidas desde tu última revisión, ahorro o ingresos generados (con cifras) y comparativa de bandas externas actuales. Nunca bases la petición en 'subió mi alquiler o tengo más gastos personales'."
  },
  {
    q: "¿Qué hago si dicen literalmente que la banda salarial del puesto no admite ni un euro más?",
    a: "Explora palancas paralelas de compensación total: un bonus de incorporación (signing bonus), revisión salarial pactada a los 6 meses con métricas claras por escrito, presupuesto anual de formación, días de vacaciones adicionales o mayor flexibilidad remota."
  },
  {
    q: "¿Conviene aceptar una contraoferta de tu empresa actual cuando ya ibas a irte a otra?",
    a: "Estudios laborales muestran que una alta proporción de quienes aceptan contraofertas reactivas vuelven a buscar empleo antes de 12–18 meses: a menudo los problemas de fondo (carga, cultura, falta de crecimiento) siguen ahí y la confianza tras amagar con irte queda tocada. Si decides quedarte, exige cambios reales además del dinero."
  },
  {
    q: "¿Cada cuánto tiempo tiene sentido revisar o renegociar el salario?",
    a: "Una vez al año en el ciclo regular de evaluación, o cuando cambies sustancialmente de responsabilidades, liderazgo o carga técnica. Pedir revisiones cada tres meses sin hitos nuevos desgasta la relación."
  },
  {
    q: "¿Cómo ahorro la diferencia si consigo un aumento de $300 o $500 al mes?",
    a: "El mismo mes que entre en vigor el aumento, programa una transferencia automática por al menos el 50 % de la subida neta hacia tu fondo o cartera de inversión. Así mejoras tu nivel de vida sin caer en inflación total del estilo de vida."
  },
];

export default function GuiaNegociacionSalarial() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Negociación Salarial desde Cero: Investigación de Mercado, Guiones y Aumentos (2026)',
    description: 'Manual práctico en 15 capítulos para negociar ofertas y aumentos salariales usando datos de bandas, Brag Document, contraofertas y 6 guiones.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-18',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/negociacion-salarial',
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
              <Briefcase className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Negociación Salarial <span className="text-emerald-600">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Deja de aceptar primeras ofertas por miedo: 15 capítulos paso a paso con bandas salariales, Brag Document, cálculo de compensación total, contraofertas escritas y 6 guiones prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><TrendingUp className="w-4 h-4 text-emerald-600" /> 15 capítulos tácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><MessageSquare className="w-4 h-4 text-emerald-600" /> Guiones palabra por palabra</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Calculator className="w-4 h-4 text-emerald-600" /> 6 plantillas + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Negociación Salarial desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/negociacion.png" alt="Guía táctica de negociación salarial y aumentos profesionales" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo:</strong> Esta guía ofrece estrategias profesionales generales para preparar negociaciones laborales; los resultados concretos dependen del mercado local, tamaño de empresa, situación presupuestaria y desempeño individual demostrable.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6 bg-emerald-50/70 py-6 rounded-r-3xl pr-6">
            Negociar bien una sola oferta de entrada o un ajuste anual no cambia únicamente tu nómina de este año: como los siguientes aumentos porcentuales y cambios de empleo suelen partir de tu sueldo actual, esa conversación se compone durante diez o veinte años de carrera.
          </p>

          <GuideProgressIndex guideSlug="negociacion-salarial" levels={levels} accentColor="emerald" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Preparación con Datos y Valor</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: efecto compuesto, bandas reales, Brag Document y compensación total.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="impacto-compuesto-salario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 1. Por qué negociar tu salario compone durante décadas de carrera
          </h2>
          <p>
            La mayoría de profesionales ven una negociación salarial como una conversación incómoda por apenas $300 o $400 mensuales y prefieren evitarla para no incomodar al reclutador. Ese cálculo instantáneo ignora cómo funciona realmente el crecimiento salarial corporativo: los incrementos anuales por mérito, los bonos variables ligados a porcentaje del fijo, las aportaciones a planes de pensiones e incluso las futuras ofertas al cambiar de compañía toman como punto de partida tu salario actual.
          </p>
          <p>
            Cuando aceptas $40,000 en lugar de negociar un +12 % inicial ($44,800) sobre el margen que la empresa ya tenía presupuestado para el puesto, no dejas sobre la mesa únicamente $4,800 el primer año. Con subidas anuales modestas del 4 %, la diferencia bruta acumulada en diez años supera los $57,600; y si canalizas esa mejora mensual ($400/mes) hacia ahorro e inversión diversificada a largo plazo, el impacto patrimonial acumulado en una década se dispara todavía más por efecto del interés compuesto.
          </p>
          <p>
            Los equipos de Recursos Humanos y los directores de contratación suelen contemplar un margen de negociación de entre el 5 % y el 15 % sobre la primera propuesta escrita. Negociar con educación, datos objetivos y entusiasmo genuino por el puesto no proyecta avaricia: demuestra precisamente el criterio calmado que la empresa espera ver cuando representes sus intereses.
          </p>

          <FormulaCard
            title="Impacto acumulado a 10 años de negociar un +12 % inicial"
            formula="Diferencia Acumulada (10 años) = Σ [ Salario Negociado × (1 + g)ⁿ − Salario Inicial × (1 + g)ⁿ ]"
            accentColor="emerald"
            variables={[
              { symbol: "Salario Inicial", label: "Primera oferta sin negociar (ej. $40,000 brutos/año)" },
              { symbol: "+12 % Negociado", label: "Oferta ajustada dentro de banda ($44,800 brutos/año; +$4,800 año 1)" },
              { symbol: "g (4 %)", label: "Subida salarial media anual compuesta sobre tu base" },
              { symbol: "n (10 años)", label: "Horizonte de una década donde cada porcentaje multiplica la brecha" }
            ]}
            example={{
              title: "Brecha acumulada entre aceptar $40,000 frente a negociar $44,800 (+12 %)",
              inputs: [
                "Oferta inicial: $40,000",
                "Oferta negociada (+12 %): $44,800",
                "Crecimiento anual: 4 % durante 10 años"
              ],
              calculation: "Suma 10 años sin negociar: $480,244\nSuma 10 años con +12 % inicial: $537,873\nDiferencia bruta acumulada en una sola década: $537,873 − $480,244 = $57,629",
              result: "+$57,629 brutos extra en 10 años derivados de una única conversación de 20 minutos"
            }}
            takeaway="Invertir la diferencia mensual conseguida ($400/mes) añade además el crecimiento compuesto de tus inversiones."
          />

          <FinanceCalculatorCard
            mode="compound"
            title="Simulador del impacto patrimonial a 10 años de negociar un +12 % salarial"
            subtitle="Calcula cuánto patrimonio real construyes si inviertes la mejora mensual lograda (+$400/mes sobre $40,000) durante 10 años"
            accentColor="emerald"
            defaults={{
              initial: 4800,
              monthly: 400,
              years: 10,
              nominalRate: 7,
              inflation: 2.5,
              ter: 0.2
            }}
          />

          <MythVsEvidenceCard
            title="Firmar la primera oferta al instante por gratitud o miedo"
            mythLabel="Mito o error frecuente"
            myth="Agradecer emocionado y aceptar la primera cifra en el mismo minuto de la llamada para parecer humilde y evitar cualquier riesgo de perder el puesto."
            consequence="Dejas sin reclamar un margen del 5 % al 15 % ya previsto en el presupuesto de contratación y arrastras una base salarial comprimida durante años."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Mostrar entusiasmo sincero por el equipo, solicitar la oferta completa por escrito, revisarla durante 24–48 horas y presentar una contraoferta respetuosa apoyada en mercado."
            explanation="Los empleadores serios esperan negociación estructurada y la interpretan como señal de madurez profesional y preparación."
            source="Encuestas de reclutamiento corporativo (Salary.com / Robert Half / Harvard Program on Negotiation)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Ajusta en la calculadora superior el ahorro mensual que representaría conseguir un +10 % o +12 % en tu salario actual (por ejemplo, $250 a $400 al mes) proyectado a 10 años.",
              "Anota el poder adquisitivo real ajustado por inflación que genera esa única mejora salarial."
            ]}
            solutionText={`Ejemplo con +$300/mes invertidos durante 10 años al 7 % nominal (2.5 % inflación):\n- Total aportado desde tu subida salarial: $36,000\n- Capital nominal aproximado a 10 años: ~$51,900\n- Poder adquisitivo real ajustado por inflación: ~$40,500\nUna sola conversación de 20 minutos bien preparada equivale a más de un año entero de salario neto acumulado.`}
            solutionExplanation="Visualizar el impacto patrimonial a diez años elimina la vergüenza y te da la motivación necesaria para preparar tus datos en serio."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-01" accentColor="emerald" objective="Comprendes el efecto compuesto a largo plazo de cada ajuste base." />

          {/* CAP 2 */}
          <h2 id="bandas-salariales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Investigar bandas salariales reales con múltiples fuentes fiables
          </h2>
          <p>
            Entrar a una revisión salarial diciendo "siento que llevo mucho tiempo trabajando duro y merezco ganar más" convierte la conversación en una discusión subjetiva fácil de rechazar. En cambio, presentar una referencia sólida —"según tres guías salariales recientes de nuestro sector y diez ofertas abiertas para este nivel de responsabilidad, la mediana de mercado se sitúa entre $X e $Y"— cambia el plano de la charla de una opinión personal a un dato verificable.
          </p>
          <p>
            El secreto de una investigación creíble es la <strong>triangulación</strong>. Ninguna web aislada es perfecta: los portales de reseñas a veces contienen datos desactualizados y las ofertas en redes pueden sesgar hacia empresas tecnológicas más grandes. Cruzar al menos tres o cuatro fuentes distintas te permite construir los tres hitos reales de tu mercado: el percentil 25 (entrada al nivel), la mediana o percentil 50 (mercado estándar) y el percentil 75 (desempeño consolidado de alto impacto).
          </p>
          <p>
            Ajusta siempre tus referencias por tres variables concretas: geografía o política remota (mercado local frente a remoto europeo o estadounidense), tamaño y fase de la compañía (pyme local, startup en crecimiento o multinacional cotizada) y sector económico. Un rango ajustado con rigor resulta casi imposible de desacreditar en una mesa de negociación.
          </p>

          <EditorialTemplateCard
            title="Hoja de triangulación de bandas salariales (4 fuentes verificables)"
            category="Investigación de mercado"
            accentColor="emerald"
            template={`FICHA DE MERCADO — PUESTO: [Ej. Product Manager / Analista Senior]
Ajuste: [Ciudad / Remoto] | Tamaño empresa: [Pyme / Scaleup / Corporativo] | Sector: [___]

FUENTE 1 — Ofertas publicadas con banda transparente (LinkedIn, Manfred, Welcome to the Jungle):
- Rango observado en 8–10 vacantes actuales: $________ a $________

FUENTE 2 — Plataformas de compensación verificada (Levels.fyi, Glassdoor, Payscale):
- Base mediana: $________ | Bonus/Variable típico: ____ %

FUENTE 3 — Informes salariales anuales de consultoras (Hays, Michael Page, Robert Walters):
- Banda publicada para tu experiencia (___ años): $________ a $________

FUENTE 4 — Contraste real humano (2–3 colegas del sector o entrevistas exploratorias):
- Confirmación real de mercado hoy: $________

RESULTADO TRIANGULADO:
- Percentil 25 (entrada): $________
- Mediana P50 (mercado estándar): $________
- Percentil 75 (alto impacto): $________`}
            usageTip="Revisa esta ficha una vez al año aunque no planees cambiar de empresa; conocer tu valor actual evita sufrir compresión salarial silenciosa."
          />

          <MythVsEvidenceCard
            title="Comparar tu puesto local con salarios de Silicon Valley sin ajustar"
            mythLabel="Mito o error frecuente"
            myth="Pedir $160,000 en una empresa mediana local únicamente porque viste esa cifra publicada en un foro de tecnología de Estados Unidos."
            consequence="Pierdes credibilidad al instante ante RRHH y dirección, que concluyen que desconoces la estructura económica real de tu industria y región."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Triangular tres o cuatro fuentes comparables filtradas por país o política remota, tamaño de compañía y nivel real de responsabilidad."
            explanation="Cuando tus cifras coinciden con los estudios que ya maneja el propio departamento de Compensación, tus argumentos se vuelven sólidos y respetables."
            source="Metodología de benchmarking salarial y bandas corporativas (Mercer / Radford / Hays)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Consulta hoy al menos dos guías salariales recientes o diez ofertas activas con sueldo visible para tu puesto exacto.",
              "Anota tus tres percentiles reales (P25, P50 y P75) y marca dónde se encuentra exactamente tu salario actual."
            ]}
            solutionText={`Interpretación de tu posición actual:\n- Por debajo de P25: Existe una brecha clara de compresión salarial; prepara caso documentado urgente o explora mercado.\n- Entre P25 y P50: Margen sano para negociar ajuste hacia la mediana demostrando autonomía y logros.\n- En P50–P75: Tu siguiente salto salarial exige demostrar mayor alcance, liderazgo transversal o cambio de banda/nivel.`}
            solutionExplanation="Ubicar exactamente tu percentil convierte la incertidumbre en un mapa claro de negociación."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-02" accentColor="emerald" objective="Recopilas bandas objetivas triangulando varias fuentes reales." />

          {/* CAP 3 */}
          <h2 id="brag-document" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 3. El Brag Document: cuantificar logros e impacto antes de pedir aumento
          </h2>
          <p>
            Existe un sesgo cognitivo universal llamado efecto de recencia: cuando llega la evaluación anual en noviembre o diciembre, casi nadie —ni siquiera un responsable que te aprecia— recuerda el cuello de botella crítico que desbloqueaste en febrero ni las mejoras silenciosas que implantaste en mayo. Confiar en que tu trabajo hable solo por sí mismo suele traducirse en aumentos mínimos ligados solo al IPC.
          </p>
          <p>
            La solución profesional es mantener un <strong>Brag Document</strong> (documento de logros): una nota privada donde dedicas diez minutos cada viernes o cada quince días a registrar hechos verificables. Incluye proyectos entregados a tiempo, métricas de negocio movidas (ventas, conversión, ahorro de horas, reducción de errores), documentación interna creada, mentoría a nuevas incorporaciones y mensajes de agradecimiento de clientes o compañeros de otras áreas.
          </p>
          <p>
            La diferencia entre un listado aburrido de tareas ("gestioné incidencias y soporte") y un logro memorable reside en la estructura <strong>CAR / XYZ</strong>: "Logré [Resultado Medible] mediante [Acción Concreta], resolviendo [Problema Inicial]". Incluso si tu rol no maneja ingresos directos, siempre puedes cuantificar tiempo ahorrado por semana multiplicado por cincuenta semanas al año, velocidad de respuesta o tasa de errores evitados.
          </p>

          <EditorialTemplateCard
            title="Plantilla de Brag Document estructurado con fórmula CAR / XYZ"
            category="Evidencia de impacto"
            accentColor="emerald"
            template={`BRAG DOCUMENT — [TU NOMBRE] | PERIODO: [Año / Semestre]

FÓRMULA DE REDACCIÓN:
"Logré [RESULTADO MEDIBLE] mediante [ACCIÓN CONCRETA], resolviendo [PROBLEMA INICIAL]."

1. PROYECTOS E IMPACTO EN NEGOCIO:
- [Fecha] [Proyecto]: Reduje el tiempo de despliegue de 45 min a 6 min automatizando pruebas y CI/CD, eliminando 12 horas/mes de paradas en el equipo.
- [Fecha] [Proyecto]: Optimicé el flujo de onboarding de clientes reduciendo incidencias de soporte un 38 % en el primer trimestre.

2. RESPONSABILIDADES EXTRA ASUMIDAS (POR ENCIMA DE MI DESCRIPCIÓN INICIAL):
- Liderazgo técnico / coordinación de [iniciativa o 2 cuentas clave].
- Mentoría y formación de [N] nuevas incorporaciones (rampa reducida de 6 a 3 semanas).

3. RECONOCIMIENTOS Y FEEDBACK RECIBIDO:
- "[Cita literal de cliente interno/externo o manager agradeciendo una entrega] — [Fecha]"

RESUMEN EJECUTIVO DE 1 PÁGINA PARA EVALUACIÓN:
[Selecciona tus 4–5 logros de mayor impacto antes de cada reunión salarial].`}
            usageTip="Guarda tu Brag Document en una cuenta personal segura (sin incluir datos confidenciales ni código propietario de la empresa) para que sirva tanto para evaluaciones internas como para actualizar tu CV."
          />

          <MythVsEvidenceCard
            title="Describir funciones rutinarias en lugar de resultados medibles"
            mythLabel="Mito o error frecuente"
            myth="Preparar tu reunión salarial o tu currículum listando obligaciones genéricas como 'responsable de atender tickets, mantener informes y apoyar al equipo'."
            consequence="Suenas idéntico a cualquier otro profesional que simplemente cumple el mínimo de su puesto, lo que dificulta justificar salarios en la mitad superior de la banda."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Documentar cada dos semanas logros concretos con cifras antes/después (horas ahorradas, errores reducidos, ingresos o retención) usando la fórmula CAR / XYZ."
            explanation="Los números y el impacto visible en otros equipos demuestran que generas un retorno superior a tu coste salarial actual."
            source="Prácticas de gestión de carrera y evaluación por competencias (Julia Evans — Brag Documents)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Abre hoy un documento personal y redacta tus cinco logros principales de los últimos 12 meses cuantificando impacto en tiempo, dinero, calidad o clientes.",
              "Transforma al menos una tarea rutinaria de tu semana en una métrica anualizada de impacto."
            ]}
            solutionText={`Ejemplo de conversión de tarea a impacto:\n- Antes (tarea): "Creo reportes semanales para ventas y respondo dudas."\n- Después (impacto): "Automaticé los 4 reportes semanales del equipo comercial ahorrando 5 horas/semana (250 horas/año) y eliminando errores manuales en cierre de mes."`}
            solutionExplanation="Tener cinco frases cuantificadas listas transforma tu seguridad en evaluaciones anuales y entrevistas externas."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-03" accentColor="emerald" objective="Documentas evidencia cuantificada continua de tu aportación profesional." />

          {/* CAP 4 */}
          <h2 id="compensacion-total" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Compensación total más allá del bruto: bonus, remoto, formación y tiempo
          </h2>
          <p>
            Comparar dos ofertas laborales fijándote únicamente en la cifra de salario bruto anual provoca decisiones financieramente engañosas. Un puesto presencial de $46,000 que exige noventa minutos diarios de desplazamiento en transporte o coche más comidas fuera de casa puede dejarte menos dinero neto disponible —y cuatrocientas horas menos de vida libre al año— que un puesto remoto de $44,000 con bonus anual realista, seguro médico y presupuesto de formación.
          </p>
          <p>
            Aprender a valorar la <strong>Compensación Total (Total Comp)</strong> también multiplica tus cartas durante una negociación. Muchas organizaciones tienen bandas rígidas para el salario base fijo, pero disponen de flexibilidad real en otras partidas: un bono único de incorporación (<em>signing bonus</em>), días adicionales de vacaciones, teletrabajo garantizado por contrato, seguro de salud familiar, aportaciones a planes de retiro o presupuesto anual para certificaciones y equipo.
          </p>
          <p>
            Al calcular tu paquete integral, aplica siempre una disciplina conservadora con los componentes variables: tu presupuesto mensual doméstico debe cubrirse al 100 % con el salario fijo garantizado, valorando los bonos discrecionales únicamente por su pago histórico probable (por ejemplo, al 50 %–70 % del máximo anunciado) y nunca como renta fija segura.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Componente del paquete</th>
                  <th className="p-4 font-bold">Cómo valorarlo económicamente</th>
                  <th className="p-4 font-bold">¿Negociable si fijo está cerrado?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Salario Base Bruto</td>
                  <td className="p-4 text-slate-700">100 % garantizado mes a mes (base futura)</td>
                  <td className="p-4 text-slate-700">Prioridad 1 dentro de banda</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Signing Bonus</td>
                  <td className="p-4 text-slate-700">Efectivo año 1 (no consolida en año 2)</td>
                  <td className="p-4 text-emerald-700 font-semibold">Muy negociable en contrataciones</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Teletrabajo + Días libres</td>
                  <td className="p-4 text-slate-700">Ahorro transporte/comidas + horas recuperadas</td>
                  <td className="p-4 text-emerald-700 font-semibold">Alta flexibilidad</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Presupuesto formación / equipo</td>
                  <td className="p-4 text-slate-700">Valor neto libre de gasto personal directo</td>
                  <td className="p-4 text-emerald-700 font-semibold">Fácil aprobación por departamento</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Fórmula de Compensación Total Anual Real"
            formula="Compensación Total = Salario Base + Bonus Probable + Equity Líquido Anualizado + Beneficios y Ahorro Remoto"
            accentColor="emerald"
            variables={[
              { symbol: "Salario Base", label: "Sueldo bruto fijo garantizado por contrato (tu prioridad #1)" },
              { symbol: "Bonus Probable", label: "Variable objetivo ajustado a su tasa histórica real de cumplimiento" },
              { symbol: "Equity Líquido", label: "RSUs cotizadas divididas entre años de vesting (opciones ilíquidas = $0 base)" },
              { symbol: "Beneficios/Remoto", label: "Seguro médico, aporte pensión, formación y ahorro en transporte/comidas" }
            ]}
            example={{
              title: "Valoración integral de una oferta remota competitiva",
              inputs: [
                "Base fija: $44,000",
                "Bonus probable (5 %): $2,200",
                "Seguro + formación: $1,800",
                "Ahorro transporte/comidas remoto: $2,200"
              ],
              calculation: "$44,000 base + $2,200 variable probable + $1,800 beneficios + $2,200 ahorro remoto = $50,200 de valor anual equivalente (más ~350 horas/año recuperadas sin desplazamientos).",
              result: "Valor económico equivalente real: $50,200/año"
            }}
            takeaway="Negocia siempre primero el salario base (porque compone cada año) y usa el resto de palancas cuando choques con un techo real de banda."
          />

          <ScenarioCompareCard
            title="Oferta presencial con mayor bruto frente a oferta remota integral"
            subtitle="Por qué comparar únicamente el número de nómina bruta puede hacerte perder dinero y tiempo"
            accentColor="emerald"
            scenarios={[
              {
                label: "Oferta A — Presencial (2 h viaje/día)",
                badge: "Mayor bruto aparente",
                tone: "amber",
                metrics: [
                  { label: "Salario base bruto", value: "$46,000" },
                  { label: "Gasto transporte y comidas", value: "−$2,200/año" },
                  { label: "Tiempo perdido en trayectos", value: "~440 horas/año" }
                ],
                summary: "A primera vista parece pagar $2,000 más, pero su coste real en dinero y fatiga anual reduce notablemente el valor por hora invertida."
              },
              {
                label: "Oferta B — Remota + Bonus + Días extra",
                badge: "Mayor valor total real",
                tone: "emerald",
                metrics: [
                  { label: "Base + Bonus probable", value: "$47,000 ($44k + $3k)" },
                  { label: "Ahorro remoto + beneficios", value: "+$3,200/año" },
                  { label: "Equivalente total", value: "$50,200 y +440 h libres" }
                ],
                summary: "Ofrece mayor liquidez real tras gastos laborales y te devuelve el equivalente a once semanas laborales de tiempo personal al año."
              }
            ]}
            takeaway="Pon siempre en dos columnas cada oferta convirtiendo beneficios, desplazamientos y días libres a una misma unidad anual."
          />

          <MythVsEvidenceCard
            title="Presupuestar gastos fijos contando un bonus variable discrecional"
            mythLabel="Mito o error frecuente"
            myth="Asumir que un 'bonus variable de hasta el 20 %' es parte asegurada de tu sueldo mensual y comprometer tu alquiler o hipoteca contando con ese dinero."
            consequence="Si la empresa atraviesa un trimestre flojo o cambia objetivos corporativos, el variable cae a cero y tus gastos domésticos fijos quedan descubiertos."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Cubrir el 100 % de tu presupuesto mensual con el salario fijo base y valorar el variable según su histórico real como acelerador extra de ahorro e inversión."
            explanation="El salario fijo paga tu estabilidad mensual; el variable construye patrimonio extra cuando llega."
            source="Principios de planificación financiera personal y compensación ejecutiva."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Calcula cuánto gastas actualmente al año en desplazamientos, combustible/transporte y comidas fuera asociadas a la oficina.",
              "Suma el valor real de todos los beneficios de tu puesto actual (seguro, vacaciones extra, formación, aportes pensión) para conocer tu Compensación Total exacta."
            ]}
            solutionText={`Cálculo rápido de coste de presencialidad:\n(Gasto mensual transporte/gasolina + aparcamiento + comidas fuera) × 11 meses trabajados = Coste directo anual.\nHoras de trayecto al día × 220 días laborables = Horas anuales no remuneradas.\nEjemplo: $200/mes × 11 = $2,200 netos al año (equivalentes a ~$3,000 brutos) + 330 horas/año.`}
            solutionExplanation="Cuantificar estos elementos convierte comparaciones emocionales en decisiones matemáticas transparentes."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-04" accentColor="emerald" objective="Evalúas ofertas por compensación integral y coste real en tiempo y dinero." />

          {/* CAP 5 */}
          <h2 id="batna-y-rangos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Preparar tu BATNA, rango objetivo y suelo mínimo aceptable
          </h2>
          <p>
            Tu fuerza real en una negociación salarial nunca viene de adoptar un tono duro ni de improvisar respuestas ingeniosas bajo presión; nace de tu <strong>BATNA</strong> (<em>Best Alternative to a Negotiated Agreement</em>), es decir, qué tan buena es tu alternativa si decides levantarte educadamente de la mesa sin firmar. Quien negocia con un fondo de emergencia de seis meses, un empleo actual estable o dos procesos paralelos abiertos transmite una calma natural que se nota al instante.
          </p>
          <p>
            Antes de hablar de números con cualquier reclutador o responsable, fija por escrito en frío tres cifras inamovibles basadas en tu investigación del Capítulo 2. Primero, tu <strong>suelo mínimo (Walk-Away Point)</strong>, por debajo del cual rechazas con cortesía porque no compensa tu tiempo ni el mercado. Segundo, tu <strong>objetivo realista</strong>, situado en el tramo medio-alto de la banda que te haría firmar entusiasmado. Tercero, tu <strong>ancla inicial alta</strong>, un techo creíble respaldado por datos que te otorga margen para converger hacia tu objetivo.
          </p>
          <p>
            Decidir estas tres fronteras con la cabeza fría antes de entrar a la sala te inmuniza contra el impulso de ceder en directo ante silencios incómodos o presiones de urgencia artificial.
          </p>

          <ProtocolCard
            title="Protocolo de preparación de BATNA y tus 3 cifras clave"
            subtitle="Cuatro pasos en frío antes de sentarte a negociar oferta o aumento"
            duration="20 minutos"
            intensity="Antes de cada proceso"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Auditarte tu BATNA real y reforzarlo si está débil",
                detail: "Evalúa tu colchón líquido (meta ≥ 6 meses), estabilidad de tu puesto actual o procesos paralelos activos. Entrevistar en 2–3 empresas simultáneas fortalece tu serenidad.",
                cue: "Tener alternativa real te permite ser amable y firme al mismo tiempo."
              },
              {
                label: "Fijar por escrito tu Suelo Mínimo (Walk-Away Point)",
                detail: "Cifra de compensación total por debajo de la cual agradeces el proceso y declinas educadamente sin arrepentimientos (ej. $42,000)."
              },
              {
                label: "Definir tu Objetivo Realista dentro de banda (P50–P75)",
                detail: "Número concreto con el que te sentirías plenamente valorado y motivado durante los próximos 12–18 meses (ej. $47,000)."
              },
              {
                label: "Establecer tu Ancla Inicial Alta creíble y palancas Plan B",
                detail: "Sitúa tu apertura un 8 %–12 % por encima de tu objetivo (ej. $51,000) y anota tres alternativas secundarias si el fijo está cerrado (signing bonus, días libres, revisión 6 meses)."
              }
            ]}
            note="Nunca reveles tu suelo mínimo en la primera conversación: la otra parte siempre interpretará tu suelo como tu techo."
          />

          <MythVsEvidenceCard
            title="Abrir la conversación diciendo tu suelo mínimo desesperado"
            mythLabel="Mito o error frecuente"
            myth="Tener un mínimo aceptable de $42,000 y responder al reclutador 'bueno, por $42,000 estaría bien' esperando que te ofrezcan algo más por generosidad."
            consequence="El ancla queda fijada en tu piso mínimo y la oferta final suele llegar en $40,000–$42,000 sin margen alguno para mejorar fijo ni beneficios."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Abrir siempre en tu rango objetivo medio-alto respaldado por datos de mercado (ej. $47,000–$51,000 cuando tu piso real es $42,000)."
            explanation="En negociación, el extremo inferior del rango que mencionas suele ser la única cifra que el comprador retiene y presupuesta."
            source="Estudios experimentales sobre efecto de anclaje en negociación salarial (Program on Negotiation, Harvard Law School)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Escribe ahora tus tres cifras personales para tu rol actual: Suelo Walk-Away, Objetivo Realista y Ancla Inicial Alta.",
              "Anota una acción concreta que puedes ejecutar este mes para fortalecer tu BATNA (aumentar ahorro líquido, actualizar tu LinkedIn o aceptar dos entrevistas exploratorias)."
            ]}
            solutionText={`Ejemplo de ficha privada antes de negociar:\n- Suelo Walk-Away (privado): $42,000 total comp\n- Objetivo Realista: $47,000 base\n- Rango a comunicar si piden cifra: $48,000–$52,000 según paquete completo\n- Palancas Plan B: Signing bonus $2,500 + 3 días adicionales de vacaciones + revisión escrita a 6 meses.`}
            solutionExplanation="Tener tu ficha escrita delante durante una llamada evita decisiones impulsivas bajo tensión."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Datos y Preparación"
            question="¿Qué es lo que realmente te da mayor serenidad y poder al sentarte a negociar un salario?"
            options={[
              "Contar con datos objetivos (bandas + Brag Document) y un BATNA sólido (empleo actual, ahorros u otras ofertas) que te permita decir no si no encaja",
              "Amenazar con marcharte sin tener ningún plan alternativo",
              "Aceptar la primera cifra para mostrar humildad",
              "Pedir aumento basándote en tus gastos personales mensuales"
            ]}
            correctIndex={0}
            explanation="Correcto: datos verificables más una alternativa real (BATNA) eliminan la ansiedad y mejoran el resultado."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-05" accentColor="emerald" objective="Entras a negociar con BATNA firme y rango de cifras definido en frío." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Conversación, Ofertas y Objeciones</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: expectativa salarial, pausa de 48h, contraoferta escrita y objeciones.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="expectativa-salarial" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Cómo responder a &apos;¿cuál es tu expectativa salarial?&apos; sin anclarte abajo
          </h2>
          <p>
            La pregunta más delicada de todo proceso de selección suele llegar en el minuto cinco de la primera llamada telefónica con RRHH, cuando todavía no conoces el alcance real del rol, el tamaño del equipo, las guardias, ni si existe bonus o teletrabajo. Responder improvisando una cifra prematura te expone a dos errores opuestos: anclarte muy por debajo de su banda aprobada o auto-descartarte antes de haber demostrado tu experiencia en la entrevista técnica.
          </p>
          <p>
            La estrategia más eficaz en esa primera toma de contacto consiste en devolver la pregunta con tono cordial y curioso pidiendo la banda presupuestada para la posición. Muchas empresas ya publican o comparten su rango en cuanto se les pregunta con naturalidad, porque necesitan validar encaje mutuo desde el inicio.
          </p>
          <p>
            Si el reclutador insiste educadamente en que necesita una referencia tuya para avanzar en el sistema, pasa sin rigidez a tu Plan B: comunica un rango investigado cuyo extremo inferior sea ya tu objetivo real (nunca tu suelo desesperado) y deja explícito que esa horquilla depende del paquete completo de compensación total.
          </p>

          <EditorialTemplateCard
            title="Guiones literales: Qué dice RRHH → Qué responder en el primer contacto"
            category="Guion palabra por palabra"
            accentColor="emerald"
            template={`ESCENARIO 1 — PRIMERA LLAMADA DE FILTRADO
Qué dice RRHH: "¿Cuáles son tus expectativas salariales para este puesto?"
→ Qué responder:
"Me entusiasma mucho el equipo y el reto que me cuentas. Antes de cerrar una cifra concreta, me gustaría entender mejor el alcance completo del rol y el paquete total. Para confirmar que estamos alineados, ¿tenéis ya definida la banda salarial presupuestada para esta posición?"

ESCENARIO 2 — INSISTEN EN QUE DES UN NÚMERO TÚ PRIMERO
Qué dice RRHH: "Ahora mismo la banda es abierta, necesito anotar una cifra orientativa tuya."
→ Qué responder:
"Sin problema. Según el mercado actual para este nivel de responsabilidad y mi experiencia en [área clave], me estoy moviendo en un rango de $[Objetivo] a $[Ancla alta] brutos anuales, flexible en función de la compensación total (bonus, modalidad remota y beneficios)."

ESCENARIO 3 — PREGUNTAN POR TU SALARIO ACTUAL
Qué dice RRHH: "¿Cuánto estás ganando actualmente en tu empresa?"
→ Qué responder:
"Prefiero centrarme en el valor y las responsabilidades de este nuevo rol, ya que el alcance aquí es distinto. Con base en mercado y mi experiencia, busco situarme en torno a $[Objetivo]–$[Ancla alta]."`}
            usageTip="Practicar estas tres frases en voz alta dos veces antes de una llamada elimina el tono defensivo y hace que suenen completamente naturales y relajadas."
          />

          <MythVsEvidenceCard
            title="Dar una cifra baja al inicio para 'no perder el proceso'"
            mythLabel="Mito o error frecuente"
            myth="Responder 'lo que paguéis vosotros está bien' o soltar un número un 20 % inferior al mercado en la llamada de filtrado por miedo a quedar descartado."
            consequence="Si superas todas las entrevistas y quieren contratarte, rara vez te ofrecerán más de lo que tú mismo pediste el primer día; te pusiste tu propio techo."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Preguntar primero con educación por la banda presupuestada; si insisten, ofrecer un rango investigado cuyo piso ya te satisfaga plenamente."
            explanation="Conocer la banda aprobada antes de comprometerte evita perder dinero y ahorra semanas de entrevistas si la posición está fuera de tu rango real."
            source="Manuales de entrevistas y transparencia salarial en procesos de selección."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Ensaya en voz alta los tres guiones anteriores sustituyendo los corchetes por tus rangos investigados del Capítulo 2.",
              "Prepara qué escribirás en formularios web donde el campo 'Expectativa salarial' es obligatorio."
            ]}
            solutionText={`Respuesta para formularios online:\n- Si admite texto libre: "Negociable según alcance completo y compensación total."\n- Si exige solo números: introduce tu Objetivo Realista (o el punto medio de tu rango objetivo-alto), nunca tu mínimo desesperado ni un "0" que pueda filtrar automáticamente tu perfil.`}
            solutionExplanation="Ensayar tus respuestas antes de que suene el teléfono neutraliza los nervios y protege tu poder de anclaje desde el primer minuto."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-06" accentColor="emerald" objective="Navegas la pregunta de expectativa sin regalar margen inicial." />

          {/* CAP 7 */}
          <h2 id="recibir-oferta-escrita" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Protocolo al recibir una oferta escrita: pausa de 24–48 horas
          </h2>
          <p>
            Cuando llevas semanas superando entrevistas técnicas y por fin recibes la llamada con la frase "¡Queremos hacerte una oferta para unirte al equipo!", el alivio emocional es enorme. Ese pico de adrenalina es el peor momento posible para tomar decisiones financieras o improvisar una contraoferta por teléfono: tu impulso inmediato será decir que sí de inmediato o soltar un número sin haber leído la letra pequeña del paquete.
          </p>
          <p>
            El protocolo universal de los negociadores serenos tiene una regla de oro inquebrantable: <strong>nunca aceptes ni rechaces ni contraofertes en la misma llamada donde escuchas la cifra por primera vez</strong>. Expresa alegría genuina por la noticia, agradece el proceso, pide que te envíen la carta oferta completa por escrito con todos los conceptos detallados y acuerda responder en 24 a 48 horas.
          </p>
          <p>
            Esas 24–48 horas de pausa te permiten auditar tranquilamente cada línea del documento (base bruta, número de pagas, fórmulas reales del bonus, política de teletrabajo por escrito, días de vacaciones, periodo de prueba, equity y cláusulas de no competencia) y diseñar una respuesta estructurada sin improvisaciones.
          </p>

          <ProtocolCard
            title="Protocolo de pausa y auditoría de oferta en 24–48 horas"
            subtitle="Qué decir al teléfono y qué seis puntos revisar antes de responder"
            duration="24 a 48 horas"
            intensity="Obligatorio ante toda oferta"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Mostrar entusiasmo genuino y pedir la carta oferta por escrito",
                detail: "Frase exacta: '¡Qué gran noticia! Me hace muchísima ilusión sumarme al equipo. ¿Me enviáis la oferta por escrito con el detalle de salario, variable y beneficios para revisarla con calma hoy y hablar mañana?'",
                cue: "Ninguna empresa seria espera que decidas tus próximos años laborales en 30 segundos al teléfono."
              },
              {
                label: "Auditar salario base, número de pagas y condiciones del variable",
                detail: "Comprueba si el bruto se divide en 12 o 14 pagas y pregunta qué porcentaje del bonus se pagó históricamente en los últimos dos años."
              },
              {
                label: "Verificar modalidad remota, horario y días de vacaciones por escrito",
                detail: "Asegúrate de que lo prometido en entrevistas (ej. 100 % remoto o 3 días en casa) figure explícitamente reflejado en la carta oferta o contrato."
              },
              {
                label: "Revisar beneficios, fecha de revisión salarial y cláusulas restrictivas",
                detail: "Comprueba seguro médico, formación, fecha de tu primera evaluación salarial y que no existan pactos abusivos de no competencia sin compensación."
              },
              {
                label: "Calcular Compensación Total y definir tu respuesta integrada",
                detail: "Compara el paquete real contra tu ficha del Capítulo 5 antes de enviar tu correo de aceptación o tu contraoferta estructurada."
              }
            ]}
            note="Si una empresa te presiona agresivamente con una 'oferta explosiva que caduca hoy a las 18:00' para impedirte pensar, tómalo como una señal de alerta sobre su cultura."
          />

          <MythVsEvidenceCard
            title="Aceptar ofertas verbales sin leer el contrato ni los anexos"
            mythLabel="Mito o error frecuente"
            myth="Decir '¡sí, acepto ya mismo!' en la llamada de oferta confiando en que el teletrabajo, el bonus o la revisión a seis meses que mencionaron se cumplirán solos."
            consequence="Al firmar el contrato semanas después descubres que los beneficios verbales no quedaron escritos y al cambiar de responsable nadie los reconoce."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Solicitar siempre la carta oferta completa por escrito, tomarte 24–48 horas de análisis frío y verificar que cada condición relevante esté documentada."
            explanation="Pedir un día para revisar con calma los detalles transmite seriedad profesional y evita sorpresas desagradables tras renunciar a tu empleo anterior."
            source="Recomendaciones de derecho laboral preventivo y negociación de ofertas."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Guarda en tus notas personales la frase exacta de pausa de 24–48 horas para tenerla a mano cuando recibas una llamada de oferta.",
              "Anota qué tres condiciones no salariales son irrenunciables para ti y exigirás siempre ver por escrito en cualquier carta oferta."
            ]}
            solutionText={`Checklist rápido de 6 puntos de toda carta oferta:\n1. Salario base bruto anual y distribución de pagas.\n2. Criterios objetivos y calendario de pago del bonus variable.\n3. Modalidad de trabajo (remoto / híbrido exacto) por escrito.\n4. Días anuales de vacaciones y política de festivos.\n5. Detalle de acciones/RSUs (vesting, cliff, strike) si aplica.\n6. Fecha de inicio y fecha prevista de primera revisión salarial.`}
            solutionExplanation="Una lista previa evita olvidar detalles importantes justo cuando la emoción del momento es más alta."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-07" accentColor="emerald" objective="Ganas tiempo sereno pidiendo detalles por escrito antes de negociar." />

          {/* CAP 8 */}
          <h2 id="contraoferta-datos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Estructurar una contraoferta respetuosa respaldada por datos
          </h2>
          <p>
            Muchos candidatos evitan contraofertar porque confunden negociar con discutir. Una contraoferta excelente jamás suena a amenaza ni a exigencia fría: suena a una invitación colaborativa donde dejas claro que quieres aceptar el puesto y buscas resolver una pequeña brecha económica para arrancar al 100 % de entusiasmo.
          </p>
          <p>
            Toda contraoferta eficaz se construye en <strong>tres bloques claros y en una sola comunicación integrada</strong>. Primero, reafirmas tu gratitud e ilusión concreta por el equipo y el proyecto (para que la empresa sepa que no estás perdiendo el tiempo). Segundo, presentas tu petición calibrada —habitualmente un +8 % a +15 % realista según la distancia frente a tu banda investigada— respaldada por dos logros o competencias específicas que aportas desde el día uno. Tercero, ofreces una salida constructiva ("si acercamos el base a $X, o cerramos la brecha con un signing bonus, firmo esta misma semana").
          </p>
          <p>
            Evita a toda costa la negociación por goteo en tres correos distintos (pedir primero más fijo, al aprobarlo pedir bonus y al aprobarlo pedir vacaciones): agrupa todas tus prioridades en una única propuesta limpia y transparente que respete el tiempo del equipo de contratación.
          </p>

          <ScenarioCompareCard
            title="Aceptar la primera oferta frente a enviar contraoferta documentada"
            subtitle="Ejemplo realista sobre una oferta inicial de $44,000 con banda interna hasta $50,000"
            accentColor="emerald"
            scenarios={[
              {
                label: "Aceptar primera oferta sin preguntar",
                badge: "Sin negociación",
                tone: "amber",
                metrics: [
                  { label: "Salario año 1", value: "$44,000" },
                  { label: "Signing bonus", value: "$0" },
                  { label: "Brecha acumulada 10 años", value: "−$45,000 a −$57,000" }
                ],
                summary: "Firmas rápido, pero dejas intacto el presupuesto de flexibilidad que RRHH ya tenía aprobado para cerrar tu incorporación."
              },
              {
                label: "Contraoferta integrada con datos",
                badge: "Colaborativa y firme",
                tone: "emerald",
                metrics: [
                  { label: "Petición calibrada", value: "$49,000 (+11.4 %)" },
                  { label: "Acuerdo típico logrado", value: "$47,500 base + $2,000 signing" },
                  { label: "Relación con equipo", value: "Intacta y respetada" }
                ],
                summary: "Incluso si la empresa converge a mitad de camino, mejoras tanto tu base compuesta como tu liquidez del primer año sin fricción."
              }
            ]}
            takeaway="Dar una señal clara de compromiso ('si llegamos a este punto, firmo encantado mañana') motiva al reclutador a defender tu petición ante finanzas."
          />

          <EditorialTemplateCard
            title="Plantilla literal de correo de contraoferta respetuosa (3 bloques)"
            category="Correo de contraoferta"
            accentColor="emerald"
            template={`Asunto: Oferta [Nombre del puesto] — [Tu nombre]

Hola [Nombre reclutador/manager],

Muchas gracias por enviarme la oferta completa y por la claridad durante todo el proceso. Después de hablar con el equipo, estoy todavía más ilusionado con la oportunidad de sumarme y aportar en [proyecto o reto clave mencionado en entrevista].

Revisando el paquete frente a mi experiencia directa en [competencia crítica 1 y logro concreto 2] y las referencias actuales de mercado para este nivel de responsabilidad, quería consultarte si existe margen para acercar el salario base a $[Cifra objetivo, ej. 49,000].

Sé que a veces las bandas internas tienen límites cerrados; si el fijo no permite llegar ahí, también estaría encantado de explorar un punto intermedio combinando el máximo posible de base con un signing bonus de incorporación (o una revisión salarial documentada a los 6 meses). Si logramos encontrar ese punto de encuentro, firmo esta misma semana sin dudarlo.

¿Tienes 10 minutos mañana para comentarlo brevemente?
Un saludo cordial,
[Tu nombre]`}
            usageTip="Calibra tu petición entre un +8 % y un +15 % sobre la oferta inicial según la evidencia de bandas; evita saltos desconectados de la realidad (como pedir +50 %) que rompan la credibilidad."
          />

          <MythVsEvidenceCard
            title="Negociar por goteo en varios correos sucesivos"
            mythLabel="Mito o error frecuente"
            myth="Pedir más salario base el lunes; cuando lo aprueban el miércoles, pedir un signing bonus; y el viernes solicitar una semana extra de vacaciones."
            consequence="Desgastas la paciencia de tu futuro manager y del equipo de RRHH, generando la sensación de que nunca quedas satisfecho y estropeando tu arranque."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Agrupar todas tus prioridades (salario base, variable, fecha de incorporación o flexibilidad) en una sola contraoferta limpia y bien explicada."
            explanation="Presentar tus prioridades de una sola vez facilita que la empresa tramite una única aprobación interna y proyecta orden profesional."
            source="Mejores prácticas de negociación con departamentos de Talent Acquisition."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Adapta la plantilla de correo de contraoferta a un caso concreto integrando tus dos logros más fuertes del Brag Document.",
              "Define qué combinación híbrida (base máxima dentro de banda + signing bonus) aceptarías si te confirman que el fijo llegó a su techo."
            ]}
            solutionText={`Ejemplo de contraoferta híbrida:\n- Oferta inicial: $44,000 | Objetivo: $48,500 (brecha año 1 = $4,500).\n- Si RRHH indica que el techo absoluto de banda base es $46,000:\n  Propones: "$46,000 de salario base + $2,500 de signing bonus al incorporarme + revisión al siguiente nivel a los 6 meses".\nAsí cubres el 100 % de tu objetivo del año 1 respetando la estructura interna de bandas de la compañía.`}
            solutionExplanation="Conocer alternativas creativas convierte un posible bloqueo presupuestario en un acuerdo satisfactorio para ambos lados."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-08" accentColor="emerald" objective="Presentas contraofertas integradas, amables y respaldadas por evidencia." />

          {/* CAP 9 */}
          <h2 id="aumento-interno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Cómo negociar un aumento interno con tu manager paso a paso
          </h2>
          <p>
            Negociar un aumento dentro de tu empresa actual funciona con reglas distintas a una oferta externa. Un detalle que la mayoría pasa por alto es que tu jefe directo casi nunca aprueba presupuestos salariales en solitario: suele recibir una bolsa limitada del departamento financiero o de RRHH y tiene que defender tu caso frente a dirección compitiendo con otros equipos.
          </p>
          <p>
            Por eso el peor error es emboscar a tu manager con una petición improvisada en febrero, cuando los presupuestos de todo el año ya quedaron cerrados en noviembre. Una negociación interna exitosa comienza entre <strong>60 y 90 días antes del cierre presupuestario</strong>, convirtiendo a tu responsable en tu principal aliado mediante alineación temprana de expectativas y entregándole un resumen conciso de tu impacto que pueda reenviar directamente hacia arriba.
          </p>
          <p>
            Enmarca siempre la conversación mirando hacia el futuro, no solo cobrando facturas del pasado: combina tu evidencia de resultados logrados con el valor adicional y los proyectos estratégicos que vas a impulsar durante el siguiente ciclo.
          </p>

          <ProtocolCard
            title="Cronograma T−90 a Día D para conseguir un aumento interno"
            subtitle="Convierte a tu responsable directo en el defensor de tu caso ante dirección"
            duration="90 días antes del cierre anual"
            intensity="Planificación estratégica"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "T−90 días: Alinear expectativas y confirmar calendario presupuestario",
                detail: "Pregunta en un 1:1 normal: 'Quiero seguir creciendo aquí este año; ¿qué dos resultados concretos necesito demostrar antes de la próxima revisión para justificar un ajuste salarial o paso de nivel?'",
                cue: "Averigua exactamente en qué mes se aprueban los presupuestos salariales de tu compañía."
              },
              {
                label: "T−45 días: Cumplir hitos acordados y triangular bandas actuales",
                detail: "Cierra las metas fijadas con tu manager, documenta métricas en tu Brag Document y actualiza tus referencias externas de mercado."
              },
              {
                label: "T−15 días: Agendar reunión dedicada sin sorpresas y enviar resumen previo",
                detail: "Manda una invitación clara ('Revisión de evolución, impacto y plan salarial') adjuntando un resumen ejecutivo de 1 página 48 horas antes para que tu manager pueda prepararse."
              },
              {
                label: "Día D: Conversación colaborativa orientada a impacto presente y futuro",
                detail: "Presenta tus 4 logros principales, tu rango de mercado objetivo y pregunta qué pasos necesitan completar juntos con RRHH para aprobarlo."
              }
            ]}
            note="Enviar un resumen de una página facilita enormemente que tu jefe defienda tu subida ante finanzas sin tener que redactar el caso desde cero."
          />

          <MythVsEvidenceCard
            title="Pedir aumento por sorpresa después de cerrarse los presupuestos"
            mythLabel="Mito o error frecuente"
            myth="Esperar a un martes cualquiera después de la evaluación anual para pedir de improviso una subida del 15 % sin haber avisado antes del tema."
            consequence="Aunque tu responsable valore mucho tu trabajo, los fondos del ejercicio ya fueron asignados meses atrás y solo puede darte largas hasta el año siguiente."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Confirmar con antelación el calendario de revisiones de tu empresa, alinear criterios de éxito 90 días antes y entregar un resumen breve de impacto previo a la reunión."
            explanation="Anticipar tiempos presupuestarios y facilitar argumentos escritos multiplica la tasa de aprobación interna sin generar tensión interpersonal."
            source="Guías de gestión de talento y ciclos de compensación corporativa."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Averigua esta semana en qué mes exacto se deciden los presupuestos de aumentos en tu organización y coloca una alarma 75 días antes.",
              "Redacta el mensaje breve de tres líneas para solicitar una charla de alineación temprana con tu responsable."
            ]}
            solutionText={`Mensaje modelo para agendar la charla sin emboscar:\n"Hola [Manager], me gustaría que reservemos 20 minutos la próxima semana para revisar mi evolución e impacto durante estos meses y alinear qué objetivos clave esperas de mí de cara al próximo ciclo de revisión salarial. Te compartiré antes un resumen breve de una página para aprovechar bien el tiempo."`}
            solutionExplanation="Avisar del objetivo de la reunión con respeto evita que tu manager se ponga a la defensiva y le permite llegar preparado para ayudarte."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-09" accentColor="emerald" objective="Alineas tiempos presupuestarios y armas a tu responsable con evidencia clara." />

          {/* CAP 10 */}
          <h2 id="manejar-objeciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Responder objeciones reales: &apos;no hay presupuesto&apos; o &apos;revisamos en 6 meses&apos;
          </h2>
          <p>
            Escuchar "ahora mismo no hay presupuesto" o "estás en el techo de la banda" suele paralizar a quien no se preparó un segundo movimiento. Sin embargo, en el entorno empresarial casi ninguna objeción inicial significa un rechazo definitivo a tu valor: generalmente expresa una restricción puntual de caja en el trimestre en curso o una regla administrativa de tabla salarial.
          </p>
          <p>
            Tu papel frente a una objeción es mantener la calma, empatizar con la restricción operativa de la empresa y reconducir la conversación hacia una de dos salidas concretas: palancas alternativas de compensación total disponibles hoy (bono puntual, días libres, teletrabajo, formación o cambio formal de título/grado) o un <strong>Plan de Revisión a 6 Meses por escrito</strong> con dos métricas objetivas verificables y fecha cerrada en calendario.
          </p>
          <p>
            Aterrizar cualquier promesa futura en objetivos concretos y fecha escrita cumple una doble función valiosísima: si la empresa habla en serio, confirmará encantada los hitos; si se niegan sistemáticamente a concretar criterios ni fechas, obtienes información transparente para decidir con serenidad tus próximos pasos profesionales.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Objeción habitual</th>
                  <th className="p-4 font-bold">Qué suele significar</th>
                  <th className="p-4 font-bold">Respuesta constructiva</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">&quot;No hay presupuesto este año&quot;</td>
                  <td className="p-4 text-slate-700">Límite fijo del trimestre actual</td>
                  <td className="p-4 text-slate-700">Negociar fecha exacta próxima ventana + objetivos medibles por escrito + días/formación hoy</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">&quot;Está en el tope de la banda&quot;</td>
                  <td className="p-4 text-slate-700">RRHH no puede superar tabla sin cambio de nivel</td>
                  <td className="p-4 text-slate-700">Pedir signing bonus, revisión a Senior/siguiente grado o bonus ligado a metas</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">&quot;Lo revisamos en 6 meses&quot;</td>
                  <td className="p-4 text-slate-700">Promesa vaga que suele olvidarse</td>
                  <td className="p-4 text-slate-700">&quot;Perfecto: pongamos fecha en calendario y 2 KPIs claros por email para revisarlo ese día&quot;</td>
                </tr>
              </tbody>
            </table>
          </div>

          <EditorialTemplateCard
            title="Guiones literales ante objeciones: Qué dice RRHH → Qué responder"
            category="Manejo de objeciones"
            accentColor="emerald"
            template={`OBJECIÓN 1 — "NO HAY PRESUPUESTO ESTE TRIMESTRE"
Qué dice RRHH / Manager: "Valoramos mucho tu trabajo, pero ahora mismo las subidas están congeladas."
→ Qué responder:
"Entiendo perfectamente el contexto presupuestario actual y agradezco la transparencia. Mientras se abre la próxima ventana, ¿podemos acordar dos cosas? Primero, ver si existe margen hoy en beneficios que no tocan nómina fija (como días adicionales de descanso o presupuesto de formación); y segundo, fijar ya qué fecha se abre el próximo presupuesto y qué hitos concretos justifican pasar a la banda de $[Objetivo]."

OBJECIÓN 2 — "HAS LLEGADO AL TOPE DE LA BANDA DEL PUESTO"
Qué dice RRHH / Manager: "Tu nivel actual tiene un techo cerrado y no podemos saltarlo."
→ Qué responder:
"Tiene todo el sentido respetar las bandas internas. Dado que ya estoy asumiendo responsabilidades como [proyecto/liderazgo], ¿qué criterios exactos faltan para formalizar el paso al siguiente nivel/grado, o podemos cubrir la diferencia este año mediante un bonus por objetivos?"

OBJECIÓN 3 — "LO REVISAMOS DENTRO DE 6 MESES"
Qué dice RRHH / Manager: "Aguanta un poco y en seis meses volvemos a sentarnos."
→ Qué responder:
"Me parece un plazo muy razonable. Para asegurarnos de llegar alineados ese día, ¿te parece si anotamos hoy por correo los 2 objetivos medibles que debo cumplir y dejamos ya bloqueada en calendario la reunión del [Fecha exacta + 6 meses] para revisar el paso a $[Objetivo]?"`}
            usageTip="Mantén siempre la voz tranquila y el lenguaje corporal abierto: tu postura no es 'dame esto o me enfado', sino 'resolvamos juntos cómo avanzar'."
          />

          <MythVsEvidenceCard
            title="Salir de la reunión con un 'ya lo veremos' verbal sin fecha ni criterios"
            mythLabel="Mito o error frecuente"
            myth="Aceptar con alivio una promesa informal como 'no te preocupes, en unos meses lo arreglamos' sin anotar qué resultados se esperan ni qué día volveréis a hablar."
            consequence="Seis meses después las prioridades han cambiado, tu responsable puede haber rotado de puesto y nadie recuerda el compromiso verbal."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Enviar ese mismo día un breve correo amable resumiendo los dos KPIs concretos acordados, el rango objetivo y la fecha reservada en calendario."
            explanation="Poner por escrito una promesa futura protege la buena fe de ambas partes y separa compromisos reales de evasivas."
            source="Principios de negociación colaborativa (Getting to Yes — Fisher & Ury)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Prepara tu lista personal de tres palancas alternativas (por orden de prioridad) para usar si el salario base fijo está completamente bloqueado.",
              "Anota dos objetivos cuantificables de tu rol actual que podrían servir como KPIs en un Plan de Revisión a 6 Meses."
            ]}
            solutionText={`Ejemplo de paquete alternativo cuando el base está congelado:\n1. Prioridad 1: Bono puntual de retención / signing bonus ($2,000–$3,000).\n2. Prioridad 2: +4 días adicionales de vacaciones al año o jornada intensiva viernes todo el año.\n3. Prioridad 3: Presupuesto anual de $1,500 para formación/certificaciones + plan escrito de promoción a nivel superior en 6 meses.`}
            solutionExplanation="Tener tu plan B ordenado previamente evita bloquearte cuando escuchas un 'no' inicial sobre el salario base."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Ofertas y Objeciones"
            question="¿Qué debes hacer inmediatamente cuando un responsable dice 'este trimestre no podemos subir el sueldo, pero en 6 meses lo revisamos'?"
            options={[
              "Proponer con amabilidad dejar anotados por escrito dos hitos medibles concretos y agendar fecha cerrada de revisión dentro de 6 meses",
              "Insistir enfadado exigiendo firma inmediata en ese segundo",
              "Confiar en que se acordarán dentro de medio año sin anotar nada",
              "Dejar de cumplir tus tareas hasta recibir el aumento"
            ]}
            correctIndex={0}
            explanation="Correcto: aterrizar promesas futuras en objetivos verificables y fecha escrita distingue compromisos reales de evasivas."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-10" accentColor="emerald" objective="Transformas objeciones presupuestarias en acuerdos alternativos o hitos escritos." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Equity, Emociones y Cierre Formal</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: ascensos, valorar RSUs/options, psicología y confirmación formal.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="ascensos-y-retencion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-emerald-600 shrink-0" /> 11. Negociar ascensos, cambios de rol y riesgos de aceptar contraofertas al irte
          </h2>
          <p>
            Aceptar una promoción interna con mayor responsabilidad —pasar de contribuidor individual a liderar un equipo de cinco personas o asumir un proyecto estratégico crítico— es una gran oportunidad profesional, pero conviene evitar la llamada <strong>promoción seca</strong> (nuevo título y doble presión manteniendo el sueldo antiguo durante un año "a prueba"). Cuando el alcance de tu puesto sube de banda, solicita al menos un ajuste parcial inmediato al asumir funciones junto con una fecha escrita a 6 meses para completar la nueva banda tras consolidar resultados.
          </p>
          <p>
            El otro cruce delicado aparece cuando decides marcharte con una oferta externa en la mano y tu empresa actual reacciona de urgencia igualando o superando el sueldo para retenerte. Antes de aceptar una <strong>contraoferta de retención</strong>, pregúntate dos cosas con total honestidad: primero, por qué solo encontraron presupuesto +20 % cuando pusiste tu renuncia sobre la mesa; y segundo, si los motivos no económicos que te llevaron a buscar fuera (sobrecarga crónica, falta de crecimiento, cultura interna) van a desaparecer realmente por cobrar más.
          </p>
          <p>
            Si finalmente valoras quedarte porque tu único problema era la brecha salarial y amas a tu equipo, exige que la mejora salarial y los cambios de alcance queden firmados formalmente antes de declinar tu oferta externa. Y nunca uses una oferta falsa ni amenaces con marcharte si no estás genuinamente dispuesto a ejecutar el cambio.
          </p>

          <ScenarioCompareCard
            title="Aceptar contraoferta reactiva al irte frente a transición planificada"
            subtitle="Por qué las subidas de última hora tras entregar renuncia conllevan riesgos ocultos"
            accentColor="emerald"
            scenarios={[
              {
                label: "Aceptar contraoferta reactiva",
                badge: "Alto riesgo de desgaste",
                tone: "rose",
                metrics: [
                  { label: "Problemas de fondo", value: "Cultura y carga siguen iguales" },
                  { label: "Confianza interna", value: "A menudo queda resentida" },
                  { label: "Siguiente subida", value: "Suele congelarse 18–24 meses" }
                ],
                summary: "Una proporción alta de profesionales que aceptan contraofertas reactivas vuelven a buscar empleo antes de 12–18 meses."
              },
              {
                label: "Negociar antes o ejecutar cambio limpio",
                badge: "Trayectoria sana",
                tone: "emerald",
                metrics: [
                  { label: "Relación profesional", value: "Sales por la puerta grande" },
                  { label: "Techo de crecimiento", value: "Nueva banda y aprendizajes" },
                  { label: "Red de referencias", value: "Antiguos jefes siguen recomendándote" }
                ],
                summary: "Primero agotas la negociación interna constructiva con datos; si no avanza, das el salto con tranquilidad y sin quemar puentes."
              }
            ]}
            takeaway="Negocia siempre tu subida internamente antes de buscar fuera; si decides marcharte, hazlo por una suma de proyecto, aprendizaje y compensación."
          />

          <MythVsEvidenceCard
            title="Lanzar un farol con una oferta externa que no piensas aceptar"
            mythLabel="Mito o error frecuente"
            myth="Amenazar con renunciar usando una oferta externa (real o inventada) únicamente para presionar a tu jefe actual sin tener intención real de marcharte."
            consequence="Si la empresa responde con serenidad 'no podemos igualarlo, te deseamos lo mejor en tu nueva etapa', quedas atrapado en tu propio órdago o destruyes tu credibilidad."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Agotar primero la vía interna con Brag Document y datos de mercado; traer una oferta externa a la mesa únicamente si estás 100 % preparado para aceptarla tranquilo."
            explanation="La integridad en las negociaciones protege tu reputación a largo plazo en sectores donde las referencias circulan rápido."
            source="Estudios de retención y rotación tras contraofertas (Harvard Business Review / SHRM)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si aspiras a una promoción interna en los próximos 6–12 meses, solicita esta semana los criterios oficiales del siguiente nivel en tu departamento.",
              "Si alguna vez recibes una contraoferta de retención, aplica el test de las dos preguntas: ¿era el salario mi único motivo de salida? ¿Cambiará algo más que la nómina?"
            ]}
            solutionText={`Guion proactivo para promociones sin asumir 'año gratis a prueba':\n"Me ilusiona muchísimo liderar esta nueva responsabilidad. Para alinearlo bien desde el inicio, ¿podemos aplicar un ajuste inicial del 50 % hacia la nueva banda al asumir el rol y fijar por escrito completar la banda a los 6 meses al cumplir [hito A y hito B]?"`}
            solutionExplanation="Hacer visible tu ambición de crecimiento con meses de antelación evita que las vacantes internas se asignen sin contar contigo."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-11" accentColor="emerald" objective="Gestionas promociones y ofertas externas con criterio estratégico limpio." />

          {/* CAP 12 */}
          <h2 id="equity-y-variable" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Evaluar stock options, RSUs y salario variable sin ilusiones
          </h2>
          <p>
            En empresas tecnológicas y scaleups cada vez es más común recibir parte del paquete retributivo en participación accionaria (<em>equity</em>). Confundir sus dos formatos principales puede costarte decenas de miles en decisiones equivocadas. Las <strong>RSUs (Restricted Stock Units)</strong> de una empresa que ya cotiza en bolsa pública tienen un valor de mercado observable y puedes venderlas en cuanto se consolidan según su calendario de <em>vesting</em> (habitualmente cuatro años con un año inicial de <em>cliff</em>).
          </p>
          <p>
            Las <strong>Stock Options</strong> de una startup privada en fase temprana son un animal financiero completamente distinto: representan el derecho a comprar acciones futuras a un precio fijado (<em>strike price</em>), pero carecen de liquidez real hasta que ocurra una venta de la compañía o una salida a bolsa (evento que puede tardar siete a diez años o no producirse jamás). Además, el número aislado de opciones ("te damos 10,000 opciones") no significa nada si desconoces el total de acciones emitidas y tu porcentaje diluido real.
          </p>
          <p>
            La regla de prudencia patrimonial ante el equity privado es cristalina: exige un salario fijo que cubra cómodamente tu vida y tu tasa de ahorro mensual, trata las opciones de startups tempranas como un boleto de potencial extra a largo plazo y haz siempre las tres preguntas clave de auditoría antes de firmar.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Tipo de Equity</th>
                  <th className="p-4 font-bold">Liquidez real</th>
                  <th className="p-4 font-bold">Cómo valorarlo al negociar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">RSUs empresa cotizada</td>
                  <td className="p-4 text-emerald-700 font-semibold">Alta al consolidarse (vesting)</td>
                  <td className="p-4 text-slate-700">Valor mercado con descuento prudente por volatilidad</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Options startup temprana</td>
                  <td className="p-4 text-rose-700 font-semibold">Nula hasta venta o IPO (7–10 años)</td>
                  <td className="p-4 text-slate-700">Tratar como potencial extra opcional; nunca sacrificar sueldo vital</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaCard
            title="Valor anualizado real de un paquete de RSUs cotizadas"
            formula="Valor Anual RSUs = (Paquete Total Otorgado ÷ Años de Vesting) × Factor de Prudencia"
            accentColor="emerald"
            variables={[
              { symbol: "Paquete Total", label: "Importe total anunciado en la oferta para todo el periodo (ej. $24,000)" },
              { symbol: "Años Vesting", label: "Plazo estándar de consolidación (habitualmente 4 años con cliff de 1 año)" },
              { symbol: "Prudencia", label: "Descuento orientativo (0.80–0.90) para absorber volatilidad bursátil e impuestos" }
            ]}
            example={{
              title: "Paquete de $24,000 en RSUs a 4 años de una tecnológica cotizada",
              inputs: ["Paquete 4 años: $24,000", "Calendario: 25 % año 1 (cliff), luego trimestral", "Descuento prudencia volatilidad: 15 %"],
              calculation: "Valor bruto nominal anual: $24,000 ÷ 4 años = $6,000/año\nValor prudente ajustado por volatilidad: $6,000 × 0.85 = $5,100/año (antes de impuestos sobre renta al consolidar).",
              result: "Suma ~$5,100–$6,000 brutos/año a tu Compensación Total (nunca $24,000 el primer año)"
            }}
            takeaway="Si abandonas la empresa en el mes 11 antes de cumplir el cliff de 1 año, normalmente pierdes el 100 % del paquete."
          />

          <EditorialTemplateCard
            title="Las 3 preguntas obligatorias antes de aceptar Stock Options en una startup"
            category="Auditoría de equity"
            accentColor="emerald"
            template={`PREGUNTAS PROFESIONALES PARA RRHH / FUNDADORES (por email o llamada):
1. Porcentaje real y dilución:
   "Para entender correctamente el valor del paquete de [X] opciones, ¿qué porcentaje exacto representa sobre el capital totalmente diluido actual (fully diluted shares)?"

2. Precio de ejercicio y valoración reciente:
   "¿Cuál es el strike price (precio de ejercicio), la última valoración preferente de ronda y la valoración fiscal actual (ej. 409A o equivalente)?"

3. Ventana de ejercicio al salir (PTEW) y preferencias:
   "Si dejara la empresa tras haber consolidado parte del paquete en el año 3, ¿de cuántos días dispongo para comprar mis opciones consolidadas (90 días estándar o ventana ampliada)?"`}
            usageTip="Si una ventana de ejercicio al salir es solo de 90 días y comprar tus opciones exige desembolsar $20,000 en efectivo más impuestos por acciones aún ilíquidas, esas opciones pierden gran parte de su valor práctico."
          />

          <MythVsEvidenceCard
            title="Sacrificar un 30 % de salario fijo por promesas de acciones ilíquidas"
            mythLabel="Mito o error frecuente"
            myth="Aceptar un recorte fuerte de sueldo base por debajo de tus necesidades de ahorro a cambio de 'opciones de una startup que algún día valdrán millones'."
            consequence="La gran mayoría de startups nunca logran una salida con múltiplos relevantes para empleados no fundadores; acabas financiando el riesgo de los inversores con tu propio bolsillo."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Proteger siempre un salario base digno que cubra vida y ahorro mensual, auditar dilución/strike/ventana de ejercicio y valorar el equity privado como un extra potencial."
            explanation="El efectivo en nómina te da libertad financiera cierta hoy; el papel ilíquido es una opción asimétrica que no paga tus facturas."
            source="Guías de compensación en startups tecnológicas (Carta / Holloway Guide to Equity Compensation)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Calcula el valor anualizado real de un paquete de $32,000 en RSUs con calendario de 4 años (10 % año 1, 20 % año 2, 30 % año 3, 40 % año 4) para ver cuánto recibes realmente el primer año.",
              "Guarda las tres preguntas de auditoría de Stock Options en tu carpeta de carrera."
            ]}
            solutionText={`Cuidado con calendarios 'back-loaded' (cargados al final):\n- Año 1 (10 %): solo $3,200 brutos (no $8,000).\n- Año 2 (20 %): $6,400 brutos.\n- Año 3 (30 %): $9,600 brutos.\n- Año 4 (40 %): $12,800 brutos.\nEn calendarios asimétricos, negociar un signing bonus en el año 1 compensa exactamente el menor vesting inicial.`}
            solutionExplanation="Leer siempre el porcentaje exacto de cada año evita sorpresas de liquidez durante tus primeros veinticuatro meses."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-12" accentColor="emerald" objective="Valoras RSU, options y bonos con realismo y margen de seguridad." />

          {/* CAP 13 */}
          <h2 id="errores-psicologicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Errores emocionales: síndrome del impostor y justificar por gastos personales
          </h2>
          <p>
            Incluso con las bandas salariales y el Brag Document preparados, muchas negociaciones se debilitan en el último segundo por dos trampas psicológicas muy humanas. La primera es el <strong>síndrome del impostor</strong>: sentir que tuviste suerte de que te contrataran y empezar la conversación pidiendo disculpas ("perdona que saque el tema incómodo del dinero, sé que los tiempos están difíciles..."). Desautorizar tu propia petición antes de enunciarla invita inconscientemente al rechazo.
          </p>
          <p>
            La segunda trampa consiste en justificar tu solicitud por necesidades domésticas ("me subió el alquiler", "tuve gastos familiares", "la inflación me aprieta"). Aunque tus motivos privados sean completamente legítimos, una empresa no fija salarios como obra social: asigna presupuestos en función del valor económico del puesto y del coste de reemplazar tus capacidades en el mercado.
          </p>
          <p>
            Reencuadrar tu mente hacia un intercambio profesional entre iguales elimina toda culpa: la compañía negocia precios con proveedores y clientes cada semana sin disculparse; tú tienes exactamente el mismo derecho sereno a alinear tu retribución con el retorno que produces.
          </p>

          <EditorialTemplateCard
            title="Reencuadre verbal: Argumento emocional débil → Argumento sólido de negocio"
            category="Comunicación ejecutiva"
            accentColor="emerald"
            template={`EJEMPLO 1 — JUSTIFICACIÓN DEL AUMENTO
× Débil (necesidad personal): "Necesito $4,000 más este año porque subió mi alquiler y el coste de vida."
→ Fuerte (valor de negocio): "Durante el último año asumí dos cuentas clave y automaticé los reportes mensuales ahorrando 200 h/año al área; según mercado, este alcance se sitúa en la banda de $[Objetivo]."

EJEMPLO 2 — APERTURA DE LA CONVERSACIÓN
× Débil (disculpa previa): "Perdona que te moleste con esto del sueldo, sé que está complicado..."
→ Fuerte (naturalidad serena): "Gracias por reservar este espacio; me gustaría revisar la alineación de mi compensación actual frente al impacto entregado este año y las bandas de mercado."

EJEMPLO 3 — SILENCIO TRAS DAR TU CIFRA
× Débil (llenarlo bajándote solo): "...busco $49,000, bueno, pero si no se puede entiendo que $44,000 también estaría bien."
→ Fuerte (pausa tranquila): "...busco acercarme a $49,000 según mercado y experiencia." [Guarda silencio amable 5 segundos y deja que la otra parte responda.]`}
            usageTip="Después de enunciar tu cifra o propuesta con una sonrisa calmada, guarda silencio unos segundos. Llenar el silencio por nerviosismo suele provocar concesiones unilaterales innecesarias."
          />

          <MythVsEvidenceCard
            title="Pedir perdón por hablar de dinero en el trabajo"
            mythLabel="Mito o error frecuente"
            myth="Introducir la revisión salarial con excusas emocionales, minimizando tus logros o bajando tu propia cifra antes de que el interlocutor diga una sola palabra."
            consequence="Transmites inseguridad sobre tu propio valor y facilitas que la empresa mantenga la oferta mínima sin sentirse obligada a acercarse a tu rango."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Hablar de compensación con el mismo tono objetivo, cordial y estructurado con el que hablas de plazos, arquitectura técnica o presupuestos de proyecto."
            explanation="Tratar el salario como un parámetro profesional normal eleva tu credibilidad y reduce la incomodidad para ambas partes."
            source="Psicología de la negociación y sesgos cognitivos en entornos corporativos."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Revisa tus notas de preparación y elimina cualquier frase basada en gastos personales o disculpas previas.",
              "Practica enunciar tu cifra objetivo y permanecer en silencio relajado durante cinco segundos contando mentalmente antes de volver a hablar."
            ]}
            solutionText={`Regla de los 3 filtros para cada argumento de tu guion:\n1. ¿Habla de impacto medible o valor de mercado? (Sí)\n2. ¿Evita disculpas o problemas personales? (Sí)\n3. ¿Termina con una pregunta abierta o una pausa tranquila? (Sí)`}
            solutionExplanation="Los responsables defienden presupuestos basándose en el retorno del puesto, nunca en facturas privadas."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-13" accentColor="emerald" objective="Comunicas tu valor con seguridad serena sin excusas ni cargas emocionales." />

          {/* CAP 14 */}
          <h2 id="acuerdos-por-escrito" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Confirmar acuerdos, metas de revisión y beneficios siempre por escrito
          </h2>
          <p>
            En organizaciones dinámicas los equipos se reorganizan, los managers cambian de departamento y las personas de RRHH rotan con frecuencia. Un acuerdo verbal excelente pactado en una reunión cordial puede evaporarse por completo si dos meses después llega un nuevo responsable que no tiene constancia escrita de lo convenido.
          </p>
          <p>
            Documentar lo acordado nunca tiene por qué resultar desconfiado ni legalista. Basta con enviar ese mismo día un correo electrónico breve, cálido y agradecido bajo la fórmula "para dejar todo bien alineado por mi parte, resumo los puntos que acordamos hoy". En seis líneas confirmas la cifra exacta, la fecha de entrada en vigor en nómina, cualquier cambio de modalidad o beneficios y la fecha de tu próxima revisión.
          </p>
          <p>
            Igualmente importante es dónde archivas tu historial laboral: guarda siempre copias personales de tus cartas oferta, anexos de subida salarial, evaluaciones anuales y planes de revisión en tu propia nube privada, nunca exclusivamente en tu correo corporativo de empresa al que perderás acceso el día que cambies de compañía.
          </p>

          <EditorialTemplateCard
            title="Correo breve de confirmación escrita tras pactar aumento, oferta o revisión"
            category="Cierre formal"
            accentColor="emerald"
            template={`Asunto: Resumen de nuestra conversación de hoy — [Tu nombre]

Hola [Nombre manager / RRHH],

Muchas gracias de nuevo por la charla de hoy y por el apoyo. Para dejar todo bien alineado de mi parte y facilitar el seguimiento administrativo, resumo los puntos acordados:

- Nuevo salario base bruto anual: $[Cifra] (efectivo a partir de la nómina de [Mes/Año]).
- Condiciones adicionales / beneficios: [Ej. Modalidad híbrida 3 días remoto / Bonus objetivo X % / Presupuesto formación $Y].
- Próxima revisión y objetivos clave: [Fecha concreta + 2 hitos acordados si aplica].

Por favor avísame si hay algún matiz que ajustar antes de formalizar el anexo. ¡Muy ilusionado con lo que vamos a construir en esta siguiente etapa!

Un saludo,
[Tu nombre]`}
            usageTip="Envía este correo siempre en las 24 horas siguientes a la reunión mientras cada cifra y fecha está fresca en la memoria de ambos."
          />

          <MythVsEvidenceCard
            title="Confiar en acuerdos de pasillo sin confirmación escrita"
            mythLabel="Mito o error frecuente"
            myth="No enviar un correo de confirmación por miedo a parecer desconfiado cuando tu jefe te promete teletrabajo permanente o una subida progresiva en dos tramos."
            consequence="Al cambiar la jefatura o entrar una nueva política global de oficina, nadie reconoce acuerdos verbales no registrados en tu expediente."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Enviar un resumen agradecido por correo el mismo día, pedir el anexo contractual oficial y guardar copia en tu archivo personal fuera del servidor corporativo."
            explanation="La confirmación escrita amable protege tanto a tu responsable como a ti frente a cambios organizativos imprevistos."
            source="Buenas prácticas de documentación laboral y gestión de carrera."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Crea hoy una carpeta privada en tu nube personal ('Carrera / Documentación Laboral') y respalda tu contrato actual, anexos de salario y evaluaciones pasadas.",
              "Guarda la plantilla de correo de confirmación para enviarla tras tu próxima evaluación o entrevista final."
            ]}
            solutionText={`Contenido mínimo de tu carpeta laboral privada:\n1. Contrato inicial y todas las cartas oferta recibidas.\n2. Anexos de actualización salarial y cartas de bonus/equity.\n3. Resúmenes de evaluaciones de desempeño anuales.\n4. Tu Brag Document actualizado cada trimestre.\nNunca dejes estos archivos únicamente en tu portátil o correo del trabajo.`}
            solutionExplanation="Tener tu expediente laboral respaldado te protege ante cambios de empresa, trámites bancarios o futuras negociaciones."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Equity, Psicología y Cierre"
            question="¿Cómo debes evaluar unas Stock Options de una startup privada no cotizada al negociar tu oferta?"
            options={[
              "Como un posible extra ilíquido a varios años vista, manteniendo un salario base fijo que cubra cómodamente tu vida y ahorro sin asumir que valdrán millones",
              "Como dinero líquido equivalente al 100 % a un ingreso en cuenta bancaria",
              "Aceptando un salario base un 50 % por debajo de gastos básicos sin preguntar strike ni dilución",
              "Vendiendo las opciones inmediatamente el primer mes en bolsa pública"
            ]}
            correctIndex={0}
            explanation="Correcto: las opciones privadas son ilíquidas y de alto riesgo; protege primero tu salario fijo y pregunta dilución y ventana de ejercicio."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-14" accentColor="emerald" objective="Aseguras cada acuerdo y condición laboral relevante por escrito." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Guion y Revisión Anual</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: guion integrado de conversación y disciplina profesional cada año.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="sistema-anual-salarial" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Guion completo de reunión y sistema anual de evolución salarial
          </h2>
          <p>
            Las personas que progresan de manera constante a lo largo de décadas rara vez son las que improvisan una gran batalla cada cinco años cuando ya están quemadas; son las que operan un <strong>sistema anual ligero y constante</strong>. Con cuatro pequeñas rutinas al año —actualizar tu Brag Document cada quince días, triangular bandas una vez al año, alinear expectativas antes del presupuesto y confirmar acuerdos por escrito— negociar deja de generar ansiedad.
          </p>
          <p>
            Antes de entrar a cualquier reunión salarial importante, dedica quince minutos a recorrer un protocolo de preparación final: repasa tus tres cifras, selecciona tus tres logros más potentes, ensaya en voz alta tus dos respuestas ante objeciones y define qué harás exactamente con el incremento neto en cuanto llegue a tu nómina.
          </p>
          <p>
            Ese último paso es el puente que convierte tu carrera profesional en verdadera libertad financiera: el mismo mes que cobras tu primera nómina con el aumento, programa una transferencia automática por al menos el 50 %–60 % de la mejora neta hacia ahorro e inversión, disfrutando el resto sin culpa y evitando que la inflación del estilo de vida devore todo tu esfuerzo negociador.
          </p>

          <ProtocolCard
            title="Protocolo de preparación de reunión salarial y sistema anual"
            subtitle="Lista interactiva para entrar sereno a la reunión y capturar el aumento"
            duration="Sistema anual + 15 min pre-reunión"
            intensity="Disciplina continua"
            accentColor="emerald"
            interactive={true}
            steps={[
              {
                label: "Todo el año: Actualizar Brag Document cada 15 días (10 min)",
                detail: "Anota proyectos cerrados, horas ahorradas, mentoría y agradecimientos mientras los datos están frescos."
              },
              {
                label: "T−90 días: Triangular bandas de mercado en 3–4 fuentes",
                detail: "Verifica tus percentiles P25, P50 y P75 actualizados al ejercicio en curso y ajusta tus 3 cifras (suelo, objetivo, ancla)."
              },
              {
                label: "T−60 días: Alinear expectativas y entregar resumen de 1 página",
                detail: "Asegúrate de que tu manager conozca tu ambición de crecimiento y disponga de evidencia escrita antes del cierre presupuestario."
              },
              {
                label: "15 minutos antes de la reunión: Repasar guion y respuestas a objeciones",
                detail: "Ten a mano tus 4 logros principales, tu cifra objetivo, tus 3 palancas Plan B y la regla de pausa de 5 segundos tras presentar tu propuesta.",
                cue: "Respira lento, mantén tono cordial y enfócate en soluciones mutuas."
              },
              {
                label: "Post-acuerdo: Confirmar por escrito y automatizar ahorro del ≥ 50 %",
                detail: "Envía el email de resumen el mismo día y programa transferencia automática de al menos la mitad de la subida neta el primer mes de cobro."
              }
            ]}
            note="Repetir este ciclo una vez al año evita la compresión salarial y multiplica tu patrimonio acumulado sin sacrificar tu equilibrio personal."
          />

          <MythVsEvidenceCard
            title="Dejar pasar cinco años sin revisar tu posición frente al mercado"
            mythLabel="Mito o error frecuente"
            myth="Permanecer cinco años en la misma empresa aceptando subidas simbólicas del 2 % sin investigar bandas ni conversar jamás sobre evolución salarial."
            consequence="La inflación erosiona tu poder adquisitivo real y las nuevas contrataciones con tu mismo nivel entran ganando un 20 %–30 % más que tú (compresión salarial)."
            evidenceLabel="Evidencia y práctica recomendada"
            evidence="Evaluar una vez al año tu posicionamiento en mercado, documentar tu impacto de forma continua y mantener conversaciones constructivas con tu responsable."
            explanation="Gestionar activamente tu valor de mercado protege el bienestar de tu familia y te mantiene comprometido con tu carrera."
            source="Estudios de compresión salarial y brecha de lealtad pasiva (ADP Research / Forbes Career Analytics)."
          />

          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Agenda hoy cuatro recordatorios trimestrales de 15 minutos en tu calendario con el título 'Actualizar Brag Document y pulsar mercado'.",
              "Define qué porcentaje exacto (ej. 60 % ahorro/inversión y 40 % mejora de vida) asignarás automáticamente en tu próximo aumento salarial."
            ]}
            solutionText={`Regla 60/40 tras un aumento neto de $350/mes:\n- Transferencia automática día 2 hacia ahorro/inversión (60 %): $210/mes ($2,520/año extra invertidos).\n- Mejora consciente de calidad de vida (40 %): $140/mes.\nAsí notas el premio inmediato de tu esfuerzo sin caer en inflación total del estilo de vida.`}
            solutionExplanation="Cuatro revisiones breves al año hacen que cualquier futura entrevista o evaluación requiera apenas veinte minutos de preparación."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Sistema Anual"
            question="¿Qué hábito financiero multiplica el beneficio real justo después de conseguir un aumento salarial?"
            options={[
              "Automatizar el ahorro o inversión de al menos el 50 % del incremento neto el mismo mes para evitar inflar todos tus gastos fijos",
              "Financiar compras fijas mensuales superiores al aumento recibido",
              "Dejar de mantener tu fondo de emergencia",
              "No volver a registrar logros profesionales nunca más"
            ]}
            correctIndex={0}
            explanation="Correcto: dirigir parte de cada mejora salarial a ahorro automático evita el lifestyle creep."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-15" accentColor="emerald" objective="Mantienes sistema anual continuo de documentación, bandas y ahorro." />

          {/* PROYECTOS / GUIONES */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Guiones y Modelos Aplicados de Negociación Salarial
          </h2>
          <p className="text-slate-600 mb-8">
            Seis plantillas copiables para utilizar directamente en entrevistas, evaluaciones y comparativas de ofertas: calculadora manual de compensación total, guion de expectativa inicial, Brag Document, contraoferta híbrida, checklist de carta oferta y plan de destino tras el aumento.
          </p>

          <EditorialTemplateCard
            title="1. Hoja comparadora de Compensación Total (Oferta A vs. Oferta B)"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`COMPARADOR DE COMPENSACIÓN TOTAL ANUAL
Concepto                            | Oferta A     | Oferta B
------------------------------------|--------------|--------------
1. Salario base bruto fijo          | $________    | $________
2. Bonus probable (al % histórico)  | $________    | $________
3. RSUs cotizadas / años de vesting | $________    | $________
4. Beneficios (seguro, formación)   | $________    | $________
5. Ahorro anual modalidad remota    | $________    | $________
====================================|==============|==============
TOTAL COMP EQUIVALENTE ANUAL        | $________    | $________
Horas de trayecto al año            | ____ h/año   | ____ h/año`}
            usageTip="Rellena siempre esta tabla durante tus 24–48 horas de pausa antes de tomar cualquier decisión entre dos empleos."
          />

          <EditorialTemplateCard
            title="2. Guion de respuesta rápida ante la pregunta salarial inicial"
            category="Nivel: Principiante"
            accentColor="emerald"
            template={`SECUENCIA DE 3 PASOS EN PRIMERA LLAMADA CON RRHH:
- Paso 1 (Entusiasmo): "Me atrae muchísimo el reto técnico del equipo y el producto."
- Paso 2 (Devolver banda): "Antes de concretar una cifra cerrada, ¿cuál es la banda salarial aprobada para esta posición?"
- Paso 3 (Plan B si insisten): "Según referencias actuales de mercado y el alcance del puesto, busco situarme entre $[Objetivo] y $[Ancla alta] brutos, valorando siempre la compensación total (variable, remoto y beneficios)."`}
            usageTip="Ten esta tarjeta visible junto a tu pantalla durante llamadas telefónicas o videollamadas de filtrado inicial."
          />

          <EditorialTemplateCard
            title="3. Resumen ejecutivo de Brag Document (1 página para tu manager)"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`RESUMEN DE IMPACTO — [TU NOMBRE] | PERIODO: [Fecha – Fecha]

LOGROS PRINCIPALES (FÓRMULA CAR / XYZ):
1. [2026-03] Migración de API crítica → Reduje la latencia un 42 % con cero incidencias en pico de tráfico.
2. [2026-06] Automatización de reportes → Ahorré 220 horas/año al equipo comercial eliminando errores manuales.
3. [2026-08] Guía de onboarding interno → Reduje la curva de incorporación de nuevos compañeros de 6 a 3 semanas.

ALCANCE FUTURO PROPUESTO (PRÓXIMOS 12 MESES):
- Liderar [iniciativa estratégica] y apoyar la formación de [área].

SOLICITUD DE ALINEACIÓN:
Ajustar compensación a la banda actual de mercado ($[Objetivo]–$[Ancla alta]) acorde al nivel de impacto entregado.`}
            usageTip="Envía esta hoja 48 horas antes de tu reunión anual para que tu responsable tenga todos los datos ordenados."
          />

          <EditorialTemplateCard
            title="4. Modelo de contraoferta híbrida cuando el salario base alcanzó el techo"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`CÁLCULO Y GUION DE CONTRAOFERTA HÍBRIDA:
- Oferta inicial recibida: $44,000 base
- Objetivo real de mercado: $48,500 (brecha año 1 = $4,500)
- Techo confirmado de banda base por RRHH: $46,000 (+$2,000 en base)
- Brecha restante año 1: $2,500

PROPUESTA INTEGRADA PARA CERRAR ACUERDO:
"Entiendo perfectamente que $46,000 sea el límite de la banda fija actual. Si podemos fijar el salario base en esos $46,000, sumar un signing bonus único de $2,500 al incorporarme y dejar pautada una revisión al siguiente nivel a los 6 meses con dos objetivos claros, firmo encantado esta misma semana."`}
            usageTip="Esta fórmula resuelve simultáneamente el límite administrativo de RRHH y tu objetivo financiero del primer año."
          />

          <EditorialTemplateCard
            title="5. Checklist de verificación de carta oferta y paquete de RSUs / Options"
            category="Nivel: Intermedio"
            accentColor="emerald"
            template={`AUDITORÍA DE CARTA OFERTA ANTES DE FIRMAR:
[ ] Salario base bruto anual y número de pagas (12 o 14) especificados con claridad.
[ ] Criterios objetivos, porcentaje y fecha de pago del bonus variable detallados.
[ ] Modalidad de trabajo (remoto / días híbridos) y horario escritos en documento oficial.
[ ] Días de vacaciones, seguro médico y presupuesto de formación reflejados.
[ ] Si incluye equity: tipo (RSUs vs Options), % diluido, calendario vesting/cliff, strike price y ventana de ejercicio al salir aclarados.
[ ] Fecha de inicio y fecha prevista de primera revisión salarial confirmadas.`}
            usageTip="Si falta alguno de estos seis puntos en el borrador de oferta, solicita aclaración escrita amable antes de comunicar tu baja en tu empleo actual."
          />

          <EditorialTemplateCard
            title="6. Plan automático 60/40 de destino financiero tras tu aumento"
            category="Nivel: Intermedio-Avanzado"
            accentColor="emerald"
            template={`DISTRIBUCIÓN INMEDIATA EL PRIMER MES CON NUEVA NÓMINA:
- Subida neta mensual conseguida (ejemplo): +$350/mes (+$4,200 netos/año)

REGLA AUTOMÁTICA ANTI-LIFESTYLE-CREEP:
1. Ahorro / Inversión automática el día 2 de mes (60 %): +$210/mes → +$2,520/año directos a patrimonio.
2. Mejora consciente de calidad de vida (40 %): +$140/mes → disfrute sin culpa manteniendo control total.

ACCIÓN EN BANCA ONLINE: Programar la transferencia periódica antes de gastar el primer cobro del aumento.`}
            usageTip="Automatizar el reparto en los primeros cinco días tras cobrar el aumento garantiza que tu negociación mejore tanto tu presente como tu patrimonio futuro."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Negociación Salarial (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="emerald" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600 shrink-0" /> Preguntas Frecuentes sobre Negociación Salarial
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes de bandas salariales y calculadoras</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.levels.fyi/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Levels.fyi — Compensación total verificada en tecnología y producto <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.glassdoor.com/Salaries/index.htm" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Glassdoor Salaries — Referencias salariales por puesto y ciudad <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Convierte tu mejora salarial en patrimonio futuro:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/herramientas/calculadora-50-30-20" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora 50/30/20
                </Link>
                <Link href="/herramientas/calculadora-interes-compuesto" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Calculadora Interés Compuesto
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="negociacion-salarial" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Convierte Tu Siguiente Aumento en Libertad Financiera
              </h2>
              <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Ganar más solo mejora tu tranquilidad si capturas la diferencia sin caer en consumo automático. Refuerza tu plan con estas guías complementarias.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/como-ahorrar-dinero" className="no-underline bg-white text-emerald-800 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2">
                  Cómo Ahorrar Dinero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/psicologia-dinero" className="no-underline bg-emerald-700 text-white border border-emerald-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-lg flex items-center gap-2">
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
