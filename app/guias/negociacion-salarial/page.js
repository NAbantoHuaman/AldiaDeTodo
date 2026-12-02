import Link from 'next/link';
import Image from 'next/image';
import {
  Briefcase, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, TrendingUp, Scale, Target, MessageSquare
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
    dateModified: '2026-12-02',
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
            <strong>Introducción:</strong> Aceptar $35,000 en lugar de negociar $39,000 parece una diferencia pequeña de $4,000 al año; sin embargo, si tus incrementos futuros del 5 % anual parten de esa base, el efecto acumulado en ingresos e inversión durante 15 años supera fácilmente varias decenas de miles.
          </p>
          <CodeBlock
            code={`// Impacto compuesto en 10 años de negociar +10% en oferta inicial ($40k vs $44k con subida 4%/año)
let sSinNegociar = 40000, sNegociado = 44000, diffAcumulada = 0;
for (let a = 1; a <= 10; a++) {
  diffAcumulada += (sNegociado - sSinNegociar);
  sSinNegociar *= 1.04;
  sNegociado *= 1.04;
}
console.log("Diferencia bruta acumulada en 10 años:", Math.round(diffAcumulada));`}
            language="javascript"
            title="compuesto_salarial_10a.js"
            output="Diferencia bruta acumulada en 10 años: 48024"
          />
          <CodeBlock
            code={`// Principio basico:
// Las empresas suelen presupuestar margen de +5% a +15% sobre la oferta inicial esperando negociacion.`}
            language="javascript"
            title="margen_presupuestario.js"
          />
          <MistakeCard
            title="No negociar nunca una oferta por gratitud o miedo a parecer ambicioso"
            language="javascript"
            wrongCode={`// "Que bien que me llamaron, firmo ahora mismo sin preguntar nada"`}
            errorText="Dejas sobre la mesa un margen ya previsto en el presupuesto de contratación para tu puesto."
            fixedCode={`// Agradecer la oferta con entusiasmo y abrir dialogo constructivo sobre banda y paquete total`}
            explanation="Negociar con calma demuestra precisamente madurez profesional, la misma que querrán ver con sus clientes o equipos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Calcula cuánto suman en 10 años $250 mensuales extra ahorrados e invertidos gracias a una única negociación exitosa hoy."
            ]}
            solutionCode={`// Usa /herramientas/calculadora-interes-compuesto con $250/mes a 10–15 años.`}
            language="javascript"
            solutionExplanation="Ver el impacto acumulado te motiva a preparar seriamente la conversación."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-01" accentColor="emerald" objective="Comprendes el efecto compuesto a largo plazo de cada ajuste base." />

          {/* CAP 2 */}
          <h2 id="bandas-salariales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Investigar bandas salariales reales con múltiples fuentes fiables
          </h2>
          <p>
            <strong>Introducción:</strong> Pedir un aumento diciendo "creo que merezco ganar más" suena subjetivo. Decir "según tres guías salariales recientes de nuestro sector y mi nivel de responsabilidades, el rango medio está entre X e Y" apoya tu petición en datos del mercado.
          </p>
          <CodeBlock
            code={`// Triangulacion de fuentes salariales (evitar sesgo de 1 sola web):
const fuentes = [
  "1. Portales con rango obligatorio en ofertas publicadas (LinkedIn, Manfred, Levels.fyi, Glassdoor)",
  "2. Encuestas anuales de consultoras de talento (Robert Walters, Hays, Michael Page)",
  "3. Conversaciones confidenciales con 3 colegas de nivel similar en otras empresas",
  "4. Entrevistas exploratorias reales de mercado aunque no quieras cambiar"
];
console.log("Fuentes a cruzar:", fuentes.length);`}
            language="javascript"
            title="triangulacion_bandas.js"
            output="Fuentes a cruzar: 4"
          />
          <CodeBlock
            code={`// Ajusta siempre por 3 variables reales:
// Ciudad/pais (o politica remota global) + Tamano de empresa (startup vs multinacional) + Sector.`}
            language="javascript"
            title="variables_banda.js"
          />
          <MistakeCard
            title="Comparar tu salario local con capturas salariales de Silicon Valley sin ajustar coste ni mercado"
            language="bash"
            wrongCode={`# Pedir $160,000 en una pyme local solo porque viste esa cifra en un foro de EE. UU.`}
            errorText="Pierdes credibilidad instantánea por desconocer la estructura de costes de tu mercado."
            fixedCode={`# Presentar rangos comparables de empresas similares por tamaño, país o modalidad remota internacional`}
            explanation="Los datos precisos y realistas son imposibles de rebatir con ligereza."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Consulta hoy al menos dos informes salariales o diez ofertas publicadas con rango abierto para tu puesto y extrae percentiles 25, 50 y 75."
            ]}
            solutionCode={`// Anota: Percentil 25 (entrada), Mediana P50 (mercado estándar) y P75 (alto rendimiento).`}
            language="javascript"
            solutionExplanation="Conocer los percentiles ubica exactamente dónde está tu sueldo actual."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-02" accentColor="emerald" objective="Recopilas bandas objetivas triangulando varias fuentes reales." />

          {/* CAP 3 */}
          <h2 id="brag-document" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 3. El Brag Document: cuantificar logros e impacto antes de pedir aumento
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando llega la evaluación anual en diciembre, casi nadie —ni siquiera tu manager— recuerda qué problema crítico salvaste en febrero. Llevar un documento privado actualizado cada dos semanas con hechos y cifras convierte tu petición en evidencia sólida.
          </p>
          <CodeBlock
            code={`// Formula CAR / XYZ para redactar cada logro en tu Brag Document:
// "Logre [RESULTADO MEDIBLE] mediante [ACCION CONCRETA], resolviendo [PROBLEMA INICIAL]."
const logro = "Reduje el tiempo de despliegue de 45 min a 6 min automatizando CI/CD, evitando 12h/mes de paradas.";
console.log(logro);`}
            language="javascript"
            title="formula_brag_document.js"
          />
          <CodeBlock
            code={`// Que guardar cada mes en tu Brag Document (10 minutos los viernes):
// - Proyectos lanzados a tiempo y su impacto (% ventas, % ahorro tiempo, % errores menos)
// - Mentoria a compañeros nuevos o documentacion creada
// - Emails/mensajes de felicitacion de clientes internos o externos`}
            language="javascript"
            title="contenido_brag_doc.js"
          />
          <MistakeCard
            title="Describir tareas rutinarias en lugar de resultados al preparar tu evaluación o CV"
            language="bash"
            wrongCode={`# "Fui responsable de atender tickets y mantener bases de datos"`}
            errorText="Suena igual que cualquier otro candidato del mismo puesto."
            fixedCode={`# "Baje el tiempo medio de resolucion de tickets un 38 % creando 15 guias internas usadas por 4 equipos"`}
            explanation="Los números y el impacto visible justifican salarios en el tramo alto de la banda."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Abre una nota hoy y escribe tus cinco logros principales de los últimos 12 meses cuantificando impacto en tiempo, dinero, calidad o clientes."
            ]}
            solutionCode={`// Aunque no tengas cifras exactas de ingresos, estima horas ahorradas/semana x 50 semanas.`}
            language="javascript"
            solutionExplanation="Ese documento te servirá tanto para aumento interno como para entrevistas externas."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-03" accentColor="emerald" objective="Documentas evidencia cuantificada continua de tu aportación profesional." />

          {/* CAP 4 */}
          <h2 id="compensacion-total" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Compensación total más allá del bruto: bonus, remoto, formación y tiempo
          </h2>
          <p>
            <strong>Introducción:</strong> Comparar dos ofertas mirando únicamente el salario bruto anual induce errores caros. Un empleo híbrido con 90 minutos diarios de trayecto frente a uno remoto completo con seguro médico y formación puede equivaler a miles netos al año de diferencia real.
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

          <CodeBlock
            code={`// Comparador real de 2 ofertas por "Valor Total Neto + Horas Libres":
const ofertaA = { base: 46000, bonusReal: 0, ahorroRemoto: 0, diasExtraLibreValor: 0 };       // Presencial 2h viaje/dia
const ofertaB = { base: 44000, bonusReal: 3000, ahorroRemoto: 2200, diasExtraLibreValor: 1000 }; // Remoto + bonus
console.log("Total A:", 46000, "| Total B equivalente:", ofertaB.base + ofertaB.bonusReal + ofertaB.ahorroRemoto + ofertaB.diasExtraLibreValor);`}
            language="javascript"
            title="comparador_total_comp.js"
            output="Total A: 46000 | Total B equivalente: 50200"
          />
          <MistakeCard
            title="Contar un 'bonus variable hasta el 20 %' como sueldo seguro del mes a mes"
            language="javascript"
            wrongCode={`// Presupuestar alquiler contando con un bonus discrecional que depende de resultados globales`}
            errorText="En un año flojo de la empresa el variable baja a cero y tus gastos fijos quedan descubiertos."
            fixedCode={`// Valorar variable historico al 50% de probabilidad y basar presupuesto diario solo en salario fijo`}
            explanation="El fijo paga tus facturas seguras; el variable acelera tu ahorro."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Calcula cuánto te cuesta al año en dinero directo y horas de desplazamiento ir a oficina frente a modalidad remota o híbrida."
            ]}
            solutionCode={`// Transporte mensual x 12 + comidas fuera + horas viaje al mes valoradas.`}
            language="javascript"
            solutionExplanation="Ese número vuelve objetiva la comparación entre ofertas."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-04" accentColor="emerald" objective="Evalúas ofertas por compensación integral y coste real en tiempo y dinero." />

          {/* CAP 5 */}
          <h2 id="batna-y-rangos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Preparar tu BATNA, rango objetivo y suelo mínimo aceptable
          </h2>
          <p>
            <strong>Introducción:</strong> Tu poder de negociación no depende de hablar más fuerte en la sala; depende directamente de qué ocurre si te levantas de la mesa (<strong>BATNA</strong>). Tener fondo de emergencia, empleo actual estable o dos procesos abiertos te da serenidad real.
          </p>
          <CodeBlock
            code={`// Definir tus 3 cifras ANTES de iniciar cualquier negociacion:
const preparacion = {
  sueloMinimoWalkAway: 42000, // Por debajo de aqui rechazo con cortesia
  objetivoRealista: 47000,    // Rango medio-alto acorde a banda y logros
  anclaInicialAlta: 51000     // Techo creible para iniciar con margen
};
console.log(preparacion);`}
            language="javascript"
            title="tres_cifras_negociacion.js"
          />
          <CodeBlock
            code={`// Como fortalecer tu BATNA antes de negociar:
// 1. Mantener fondo de emergencia liquido de 6 meses.
// 2. Tener procesos paralelos activos o habilidades demandadas al dia.`}
            language="javascript"
            title="fortalecer_batna.js"
          />
          <MistakeCard
            title="Dar tu 'suelo mínimo desesperado' cuando te preguntan cuánto aspiras a ganar"
            language="javascript"
            wrongCode={`// Minimo aceptable = $42k -> "Bueno, por $42k estaria bien" -> te ofrecen $40k-$42k sin margen`}
            errorText="Te quedas sin espacio para bajar ni negociar beneficios si empezaste en tu piso mínimo."
            fixedCode={`// Abrir en rango objetivo alto respaldado por datos (ej. $47k–$51k si tu piso real es $42k)`}
            explanation="El rango que dices primero fija el techo mental de la otra parte."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Define por escrito tus tres números (suelo Walk-Away, objetivo realista y apertura alta) para tu posición actual."
            ]}
            solutionCode={`// Verifica que tu apertura alta esté respaldada por las bandas del Capítulo 2 para no sonar fuera de mercado.`}
            language="javascript"
            solutionExplanation="Tener las tres cifras fijas evita ceder de golpe bajo presión en directo."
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
            <MessageSquare className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Cómo responder a '¿cuál es tu expectativa salarial?' sin anclarte abajo
          </h2>
          <p>
            <strong>Introducción:</strong> En la primera llamada de filtrado suelen preguntar expectativas antes de que conozcas siquiera el alcance real del puesto. Si das un número prematuro, arriesgas quedar por debajo de su presupuesto o auto-descartarte antes de demostrar tu valor en entrevista técnica.
          </p>
          <CodeBlock
            code={`// Guion educado para devolver la pregunta en la primera toma de contacto:
const respuestaFiltro =
  "Me entusiasma mucho el equipo y el proyecto. Antes de concretar cifras, me gustaria conocer mejor el alcance completo del rol y ver como encajo. ¿Teneis ya definida la banda presupuestada para esta posicion?";
console.log(respuestaFiltro);`}
            language="javascript"
            title="guion_devolver_banda.js"
          />
          <CodeBlock
            code={`// Plan B si insisten tras devolverla una vez:
// Da un rango amplio basado en investigacion previa dejando claro que depende del paquete total (bonus, remoto, vacaciones).`}
            language="javascript"
            title="rango_flexible_plan_b.js"
          />
          <MistakeCard
            title="Responder improvisando un número bajo para 'no perder el proceso' en la llamada inicial"
            language="bash"
            wrongCode={`# "Lo que pagueis vosotros esta bien" o dar cifra 20% menor al mercado`}
            errorText="Si encajas en el puesto, rara vez te ofrecerán más de lo que tú mismo dijiste en el minuto 5."
            fixedCode={`# Preguntar primero por su banda asignada; si no la dan, ofrecer rango medio-alto investigado`}
            explanation="En entrevistas, quien pregunta primero con educación obtiene valiosa información de mercado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Practica en voz alta dos veces la respuesta para devolver la banda salarial sin sonar defensivo ni evasivo."
            ]}
            solutionCode={`// Tono relajado y curioso: "Por curiosidad para confirmar alineación, ¿en qué banda se mueve este rol?"`}
            language="javascript"
            solutionExplanation="Practicar en voz alta elimina el bloqueo nervioso de la llamada real."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-06" accentColor="emerald" objective="Navegas la pregunta de expectativa sin regalar margen inicial." />

          {/* CAP 7 */}
          <h2 id="recibir-oferta-escrita" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Protocolo al recibir una oferta escrita: pausa de 24–48 horas
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando te llaman felices diciendo "¡Queremos ofrecerte el puesto por $X!", la emoción impulsa a responder en el acto. La regla profesional es expresar entusiasmo genuino, pedir los detalles completos por escrito y tomarte 24–48 horas tranquilas para revisar todo.
          </p>
          <CodeBlock
            code={`// Respuesta exacta en el momento de recibir la oferta verbal:
const respuestaInmediata =
  "¡Que gran noticia! Me hace mucha ilusion trabajar con vosotros. ¿Me enviais la oferta con todos los detalles de salario, bonus y beneficios por escrito para revisarla con calma hoy y conversar mañana?";
console.log(respuestaInmediata);`}
            language="javascript"
            title="pausa_oferta_48h.js"
          />
          <CodeBlock
            code={`// Nunca respondas un contraoferta por impulso en la misma llamada telefonica donde te acaban de leer la cifra.`}
            language="javascript"
            title="regla_no_negociar_en_caliente.js"
          />
          <MistakeCard
            title="Aceptar una oferta verbal sin ver contrato ni detalle por escrito de variable, jornada y beneficios"
            language="bash"
            wrongCode={`# "Si, acepto ya!" -> luego en el contrato el bonus y los dias remotos no aparecen escritos`}
            errorText="Lo que no queda documentado por escrito en la carta oferta suele diluirse en meses posteriores."
            fixedCode={`# Revisar carta oferta completa + compensación total durante 24h antes de responder`}
            explanation="Ningún equipo serio espera que decidas los próximos años de tu carrera en treinta segundos al teléfono."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Haz una lista de los 6 puntos que verificarás siempre en cualquier carta oferta escrita antes de responder."
            ]}
            solutionCode={`// Base bruta, pagas, condiciones reales del bonus, modalidad remota escrita, vacaciones y fecha revisión.`}
            language="javascript"
            solutionExplanation="Una lista previa evita pasar por alto detalles relevantes."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-07" accentColor="emerald" objective="Ganas tiempo sereno pidiendo detalles por escrito antes de negociar." />

          {/* CAP 8 */}
          <h2 id="contraoferta-datos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Estructurar una contraoferta respetuosa respaldada por datos
          </h2>
          <p>
            <strong>Introducción:</strong> Una buena contraoferta no es un ultimátum hostil; es una invitación colaborativa a resolver una pequeña brecha para firmar entusiasmado. Combina gratitud clara, una petición específica realista y el motivo basado en experiencia y mercado.
          </p>
          <CodeBlock
            code={`// Formula de email/llamada de contraoferta (3 bloques):
// 1. Agradecimiento + entusiasmo: "Estoy muy ilusionado por sumarme al equipo..."
// 2. Peticion clara con respaldo: "Revisando el paquete frente a mi experiencia en [X] y rango de mercado, ¿podriamos acercar el fijo a $49,000?"
// 3. Apertura constructiva: "Si llegamos ahi (o compensamos con signing bonus), firmo esta semana sin dudarlo."`}
            language="javascript"
            title="estructura_contraoferta.js"
          />
          <CodeBlock
            code={`// Regla de margen al contraofertar:
// Pide un ajuste creible (+8% a +15% segun distancia al mercado), nunca +60% fuera de realidad.`}
            language="javascript"
            title="calibrar_contraoferta.js"
          />
          <MistakeCard
            title="Negociar punto por punto en tres correos separados desgastando al equipo de RRHH"
            language="bash"
            wrongCode={`# Correo 1: pedir mas base -> Correo 2 tras aprobar base: pedir ahora bonus -> Correo 3: pedir mas vacaciones`}
            errorText="Frustra profundamente a quien negocia contigo porque siente que la meta nunca termina."
            fixedCode={`# Agrupar todas tus prioridades en UNA sola contraoferta clara e integrada`}
            explanation="Agrupar todas tus peticiones de una vez muestra orden, transparencia y respeto por su tiempo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Redacta un borrador de correo de contraoferta agrupando salario base objetivo más una palanca alternativa (signing bonus o revisión a 6 meses)."
            ]}
            solutionCode={`// Mantén el tono cálido: "Me encantaría que encontremos este punto de encuentro para arrancar juntos."`}
            language="javascript"
            solutionExplanation="El tono amable con petición firme logra mejores acuerdos que la rigidez."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-08" accentColor="emerald" objective="Presentas contraofertas integradas, amables y respaldadas por evidencia." />

          {/* CAP 9 */}
          <h2 id="aumento-interno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Cómo negociar un aumento interno con tu manager paso a paso
          </h2>
          <p>
            <strong>Introducción:</strong> Tu jefe directo raramente decide presupuestos en solitario; suele tener que defender tu subida ante dirección o RRHH. Facilítale el trabajo preparándole un resumen conciso de impacto para que tenga munición positiva al defender tu caso arriba.
          </p>
          <CodeBlock
            code={`// Cronograma de exito para aumento interno (empezar 60-90 dias antes del cierre presupuestario):
// T-90 dias: Alinear expectativas ("¿Que logros claros necesito demostrar antes de la revision para pasar al siguiente nivel?")
// T-30 dias: Enviar Brag Document resumido de 1 pagina previo a la reunion formal
// Dia D: Conversacion estructurada mirando al futuro ("Seguir aportando X en el proximo semestre")`}
            language="javascript"
            title="cronograma_aumento_interno.js"
          />
          <CodeBlock
            code={`// Mensaje previo para agendar la charla sin emboscar a tu manager:
// "Hola [Manager], me gustaria que dediquemos 20 min la proxima semana a revisar mi evolucion, impacto este ano y plan de compensacion para el siguiente ciclo."`}
            language="javascript"
            title="agendar_charla_aumento.js"
          />
          <MistakeCard
            title="Pedir el aumento por sorpresa un martes después de cerrarse los presupuestos del año"
            language="bash"
            wrongCode={`# Esperar a febrero cuando los aumentos se aprobaron en noviembre`}
            errorText="Aunque tu jefe quiera ayudarte, la partida presupuestaria del año ya quedó asignada."
            fixedCode={`# Preguntar hoy cuándo cierra el ciclo de revisiones de tu empresa e iniciar conversaciones 2–3 meses antes`}
            explanation="El momento oportuno multiplica la probabilidad de aprobación sin fricciones."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Averigua en qué mes exacto se aprueban las revisiones salariales en tu empresa y fija recordatorio 75 días antes."
            ]}
            solutionCode={`// Prepara una reunión de alineación trimestral: "Quiero crecer aquí; ¿qué impacto clave esperas de mí hasta la próxima revisión?"`}
            language="javascript"
            solutionExplanation="Convertir a tu manager en aliado temprano quita tensión al día final."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-09" accentColor="emerald" objective="Alineas tiempos presupuestarios y armas a tu responsable con evidencia clara." />

          {/* CAP 10 */}
          <h2 id="manejar-objeciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Responder objeciones reales: 'no hay presupuesto' o 'revisamos en 6 meses'
          </h2>
          <p>
            <strong>Introducción:</strong> Que digan "no hay presupuesto ahora" casi nunca cierra todas las puertas; suele significar "no hay margen para subir ese concepto en este formato hoy". Saber reconducir con serenidad hacia calendario cerrado o beneficios alternativos rescata acuerdos valiosos.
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
                  <td className="p-4 font-bold text-slate-900">"No hay presupuesto este año"</td>
                  <td className="p-4 text-slate-700">Límite fijo del trimestre actual</td>
                  <td className="p-4 text-slate-700">Negociar fecha exacta próxima ventana + objetivos medibles por escrito + días/formación hoy</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">"Está en el tope de la banda"</td>
                  <td className="p-4 text-slate-700">RRHH no puede superar tabla sin cambio de nivel</td>
                  <td className="p-4 text-slate-700">Pedir signing bonus, revisión a Senior/siguiente grado o bonus ligado a metas</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">"Lo revisamos en 6 meses"</td>
                  <td className="p-4 text-slate-700">Promesa vaga que suele olvidarse</td>
                  <td className="p-4 text-slate-700">"Perfecto: pongamos fecha en calendario y 2 KPIs claros por email para revisarlo ese día"</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Guion breve ante "lo vemos dentro de 6 meses":
// "Entiendo perfectamente el momento presupuestario. ¿Podemos dejar anotados hoy por email 2 hitos concretos
//  y agendar ya la revision del 15 de junio para evaluar el paso a la banda de $X si los cumplo?"`}
            language="javascript"
            title="guion_revision_6_meses.js"
          />
          <MistakeCard
            title="Aceptar un 'ya lo veremos más adelante' verbal sin fecha ni criterios concretos"
            language="bash"
            wrongCode={`# Salir de la reunion con promesa vaga sin nada anotado`}
            errorText="Seis meses después el responsable puede haber olvidado o cambiado de prioridad sin rastro."
            fixedCode={`# Enviar correo amable de resumen tras la charla confirmando fecha de revision e hitos`}
            explanation="Si la promesa es seria, no tendrán ningún problema en confirmar los hitos por correo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Prepara tu respuesta ante un 'el salario base está totalmente cerrado en este tramo' listando tres alternativas concretas que sí valorarías."
            ]}
            solutionCode={`// Ejemplo: 1) Signing bonus $2,000, 2) +4 días vacaciones, 3) Presupuesto formación $1,500/año.`}
            language="javascript"
            solutionExplanation="Tener plan B concreto evita quedarte en blanco si dicen no al fijo."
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
            <strong>Introducción:</strong> Cuando aceptas un ascenso a mayor responsabilidad ("ahora lideras un equipo de 5"), el título bonito no paga las facturas: el cambio de rol debe reflejar el salto de banda correspondiente. Y si buscas fuera para forzar una contraoferta interna, evalúa si quieres quedarte solo por dinero donde ya decidiste marcharte.
          </p>
          <CodeBlock
            code={`// Criterio al asumir promocion con nuevo alcance:
// Nunca aceptes "prueba primero 1 ano gratis en el rol superior y luego vemos si subimos".
// Pide al menos ajuste parcial al asumir funciones + fecha exacta para completar la banda al consolidar.`}
            language="javascript"
            title="regla_promociones.js"
          />
          <CodeBlock
            code={`// Por que las contraofertas reactivas cuando entregas renuncia suelen fallar:
// 1. Si podian pagarte +20% hoy, eligieron no hacerlo hasta que te ibas.
// 2. Los motivos no salariales (cultura, jefe, falta de proyecto) permanecen intactos.`}
            language="javascript"
            title="riesgo_contraoferta_reactiva.js"
          />
          <MistakeCard
            title="Usar una oferta externa falsa o real solo como farol para exprimir a tu jefe actual"
            language="bash"
            wrongCode={`# Amenazar con marcharte sin estar realmente dispuesto a aceptar la otra oferta`}
            errorText="Si responden 'te deseamos lo mejor en tu nueva etapa', quedas atrapado en tu propio farol."
            fixedCode={`# Negociar internamente primero por logros y banda; solo traer otra oferta si realmente estás listo para irte`}
            explanation="Nunca lances un órdago que no estés preparado para ejecutar tranquilo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si planeas optar a un puesto superior interno en los próximos 6 meses, empieza desde hoy a pedir visibilidad del siguiente nivel."
            ]}
            solutionCode={`// Pregunta: "¿Qué habilidades o entregables concretos definen el paso al nivel siguiente en esta área?"`}
            language="javascript"
            solutionExplanation="Hacer explícito tu interés profesional evita sorpresas cuando surgen vacantes."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-11" accentColor="emerald" objective="Gestionas promociones y ofertas externas con criterio estratégico limpio." />

          {/* CAP 12 */}
          <h2 id="equity-y-variable" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Evaluar stock options, RSUs y salario variable sin ilusiones
          </h2>
          <p>
            <strong>Introducción:</strong> En empresas tecnológicas suele ofrecerse compensación en acciones. Es clave diferenciar <strong>RSUs de empresa cotizada en bolsa</strong> (que puedes vender al consolidarse) de <strong>Stock Options de startup privada</strong> (que son ilíquidas y pueden valer cero si nunca hay venta o salida a bolsa).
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

          <CodeBlock
            code={`// Preguntas obligatorias si te ofrecen Stock Options en startup privada:
const preguntasEquity = [
  "¿Que porcentaje real de la empresa diluida representa el paquete?",
  "¿Cual es el strike price (precio ejercicio) y la valoracion actual 409A?",
  "Si dejo la empresa en el año 3, ¿cuantos dias tengo para ejercer las ya consolidadas?"
];
console.log("Preguntas criticas sobre options:", preguntasEquity.length);`}
            language="javascript"
            title="auditoria_stock_options.js"
            output="Preguntas criticas sobre options: 3"
          />
          <MistakeCard
            title="Aceptar recorte del 30 % en sueldo fijo a cambio de 'acciones que valdrán millones'"
            language="javascript"
            wrongCode={`// Renunciar a $15,000 anuales en efectivo seguro por papel iliquido sin preferencia ni liquidez`}
            errorText="La inmensa mayoría de startups nunca logran un exit que devuelva múltiplos altos a empleados no fundadores."
            fixedCode={`// Exigir un fijo que cubra tu vida y ahorro tranquilamente; ver el equity privado como un extra`}
            explanation="El efectivo mensual compra tranquilidad hoy; las opciones ilíquidas son una apuesta incierta a muchos años."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Calcula el valor anualizado real de un paquete hipotético de $24,000 en RSUs con calendario vesting de 4 años."
            ]}
            solutionCode={`// $24,000 / 4 años = $6,000 brutos/año antes de impuestos y variaciones de cotización.`}
            language="javascript"
            solutionExplanation="Dividir siempre los paquetes multianuales entre sus años de consolidación evita espejismos."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-12" accentColor="emerald" objective="Valoras RSU, options y bonos con realismo y margen de seguridad." />

          {/* CAP 13 */}
          <h2 id="errores-psicologicos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Errores emocionales: síndrome del impostor y justificar por gastos personales
          </h2>
          <p>
            <strong>Introducción:</strong> Muchas personas capaces no negocian porque sienten "suerte de tener trabajo" o explican su petición diciendo "es que me subió la hipoteca". En negociación profesional nunca pides un favor personal; alineas el pago con el valor que produces en mercado.
          </p>
          <CodeBlock
            code={`// Comparativa de argumentos en reunion salarial:
// DEBIL (centrado en necesidad personal): "Necesito 4,000 mas porque tuve gastos medicos y subio mi alquiler."
// FUERTE (centrado en negocio): "Asumi el soporte de 2 cuentas clave y automatice los reportes, situando mi alcance en la banda de $X."`}
            language="javascript"
            title="argumento_negocio_vs_personal.js"
          />
          <MistakeCard
            title="Disculparte por negociar ('Perdona que te moleste con esto del dinero, sé que está difícil...')"
            language="bash"
            wrongCode={`# Pedir perdon antes de mencionar el rango salarial acordado en el mercado`}
            errorText="Desautorizas tu propia petición antes de que la otra parte responda."
            fixedCode={`# Hablar de compensación con naturalidad profesional, igual que hablas de plazos o arquitectura`}
            explanation="La empresa habla de dinero todos los días; tú también tienes todo el derecho a hacerlo con calma."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Sustituye cualquier frase justificativa de gastos personales en tus notas por un dato concreto de aportación profesional."
            ]}
            solutionCode={`// Conecta siempre: Responsabilidad extra / Impacto medible -> Valor de mercado del puesto.`}
            language="javascript"
            solutionExplanation="Los responsables aprueban presupuestos basándose en ROI del puesto, no en facturas privadas."
          />
          <ChapterCompleteButton guideSlug="negociacion-salarial" chapterId="neg-13" accentColor="emerald" objective="Comunicas tu valor con seguridad serena sin excusas ni cargas emocionales." />

          {/* CAP 14 */}
          <h2 id="acuerdos-por-escrito" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Confirmar acuerdos, metas de revisión y beneficios siempre por escrito
          </h2>
          <p>
            <strong>Introducción:</strong> En empresas crecientes, los managers cambian de equipo y las áreas de RRHH rotan. Un correo amable de resumen tras cada negociación exitosa garantiza que todo lo pactado (salario, fecha de efecto, modalidad remota o metas semestrales) quede registrado.
          </p>
          <CodeBlock
            code={`// Correo corto de cierre positivo tras pactar mejora o oferta:
const emailConfirmacion = \`Hola [Nombre], muchas gracias por la charla de hoy.
Para dejar todo alineado de mi parte, confirmo lo acordado:
- Salario base anual: $[Cifra] efectivo desde [Fecha]
- Modalidad / Beneficios: [Detalle]
- Proxima revision: [Fecha]
¡Muy contento de seguir/empezar construyendo juntos!\`;
console.log(emailConfirmacion);`}
            language="javascript"
            title="email_confirmacion_acuerdo.js"
          />
          <MistakeCard
            title="Asumir que una promesa hablada en pasillo sobrevivirá si cambia tu jefe directo dos meses después"
            language="bash"
            wrongCode={`# No documentar acuerdo verbal de teletrabajo o subida progresiva`}
            errorText="Cuando llega otra jefatura o auditoría de RRHH, nadie reconoce acuerdos informales no escritos."
            fixedCode={`# Enviar resumen educado el mismo día agradeciendo y confirmando cada punto`}
            explanation="El registro escrito amable protege a ambos lados ante cambios organizativos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Guarda en tu carpeta personal todas tus cartas de oferta, anexos de revisión salarial y evaluaciones anuales."
            ]}
            solutionCode={`// Respalda también copias en tu correo personal (no únicamente en el correo corporativo del trabajo).`}
            language="javascript"
            solutionExplanation="Nunca guardes documentación laboral crítica solo en servidores a los que pierdes acceso si cambias de empleo."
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
            <strong>Introducción:</strong> Tu carrera financiera funciona mejor con una revisión anual consciente: actualiza tu Brag Document, comprueba bandas actuales de mercado, fortalece habilidades valiosas y entra a cada conversación con datos, respeto y calma.
          </p>
          <CodeBlock
            code={`// Sistema anual en 4 pasos (repetir cada año):
const cicloAnual = {
  todoElAno: "Registrar 1 logro cada 15 dias en Brag Document",
  tMenos90Dias: "Investigar bandas salariales actualizadas en 3 fuentes",
  tMenos60Dias: "Alinear expectativas de impacto con manager antes de presupuestos",
  postAcuerdo: "Automatizar ahorro del 50%+ de cada mejora neta obtenida"
};
console.log(cicloAnual);`}
            language="javascript"
            title="sistema_anual_salarial.js"
          />
          <MistakeCard
            title="Olvidar negociar durante cinco años seguidos mientras la inflación erosiona tu poder adquisitivo"
            language="javascript"
            wrongCode={`// Quedarse 5 años sin revisar salario ni mercado mientras contrataciones nuevas ganan +25%`}
            errorText="La lealtad pasiva sin visibilidad acaba penalizando salarialmente a quienes menos hablan."
            fixedCode={`// Revisar tu posicionamiento en mercado una vez al año de forma constructiva y profesional`}
            explanation="Cuidar tu valor de mercado protege tu economía familiar durante toda tu vida laboral."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Agenda hoy un recordatorio recurrente trimestral de 15 minutos en tu calendario con el título 'Actualizar Brag Document y revisar mercado'."
            ]}
            solutionCode={`// 4 revisiones cortas al año hacen que cualquier entrevista o evaluación futura tome 20 minutos de preparación.`}
            language="javascript"
            solutionExplanation="La constancia ligera vence al pánico de última hora."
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

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Guiones y Modelos Aplicados de Negociación Salarial
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas listas y scripts de cálculo en JavaScript y JSON para cuantificar ofertas, redactar contraofertas y medir impacto neto.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora comparadora de Compensación Total</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function totalComp({ base, bonusProbablePct, beneficiosAnuales, ahorroRemoto }) {
  return Math.round(base + base * bonusProbablePct + beneficiosAnuales + ahorroRemoto);
}
console.log("Total Comp:", totalComp({ base: 45000, bonusProbablePct: 0.05, beneficiosAnuales: 1800, ahorroRemoto: 2000 }));`}
              language="javascript"
              title="proyecto_1_total_comp.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Guion JSON de respuesta ante pregunta salarial inicial</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "paso1_entusiasmo": "Me atrae mucho el reto tecnico del equipo.",
  "paso2_devolverBanda": "Antes de dar cifra cerrada, ¿cual es la banda aprobada para el puesto?",
  "paso3_rangoBackup": "Segun mercado actual y paquete total, busco entre $48k y $54k brutos."
}`}
              language="json"
              title="proyecto_2_guion_expectativa.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Plantilla de Brag Document estructurado por impacto</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const bragItems = [
  { fecha: "2026-03", proyecto: "Migracion API", impacto: "-42% latencia y cero incidencias en pico" },
  { fecha: "2026-08", proyecto: "Onboarding equipo", impacto: "Redujo rampa de entrada de 6 a 3 semanas" }
];
console.table(bragItems);`}
              language="javascript"
              title="proyecto_3_brag_document.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Simulador de contraoferta con alternativa de Signing Bonus</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const ofertaInicial = 44000;
const objetivoBase = 48500;
const brechaAno1 = objetivoBase - ofertaInicial;
console.log("Si techo banda base es 46k, pedir base 46k + signing bonus:", brechaAno1 - 2000);`}
              language="javascript"
              title="proyecto_4_contraoferta_hibrida.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Checklist de verificación de carta oferta y RSUs/Options</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "baseBrutaYNumPagasClara": true,
  "condicionesBonusObjetivas": true,
  "teletrabajoEscritoEnContrato": true,
  "vestingYStrikeAclarados": true,
  "fechaProximaRevision": "12 meses"
}`}
              language="json"
              title="proyecto_5_checklist_oferta.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Plan automático de destino tras aumento salarial</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function asignarAumentoNeto(subidaNetaMes) {
  return { ahorroOInversion60pct: Math.round(subidaNetaMes * 0.6), disfrute40pct: Math.round(subidaNetaMes * 0.4) };
}
console.log(asignarAumentoNeto(350));`}
              language="javascript"
              title="proyecto_6_destino_aumento.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario de Negociación Salarial (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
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
