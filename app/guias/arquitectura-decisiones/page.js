import Link from 'next/link';
import Image from 'next/image';
import {
  Layers, ChevronLeft, BookOpen, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Target, Compass, Brain, Activity
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import FormulaCard from '@/components/guias/FormulaCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Arquitectura de Decisiones desde Cero: Marcos, Sesgos y Claridad bajo Presión (2026)",
  description: "Guía práctica de toma de decisiones en 15 capítulos: calidad de decisión vs resultado (resulting), decisiones reversibles vs irreversibles, vencer parálisis por análisis, encuadre sin falsos dilemas, sesgos cognitivos, segundo orden, Pre-mortem, valor esperado, regla 10-10-10, diario de decisiones y 6 modelos.",
  openGraph: {
    title: "Arquitectura de Decisiones desde Cero: Marcos, Sesgos y Claridad bajo Presión (2026)",
    description: "Decide con menos duda y menos sesgos usando puertas bidireccionales, Pre-mortem, valor esperado y diarios de decisión.",
    url: "https://aldiadetodo.com/guias/arquitectura-decisiones",
    type: "article",
    images: [{ url: '/images/arquitectura-decisiones.png' }]
  },
  alternates: { canonical: '/guias/arquitectura-decisiones' },
};

const chapters = [
  { id: "01", label: "Calidad de decisión frente a suerte del resultado (evitar Resulting)", href: "#calidad-vs-resultado" },
  { id: "02", label: "Puertas reversibles (Tipo 2) frente a decisiones irreversibles (Tipo 1)", href: "#reversibles-vs-irreversibles" },
  { id: "03", label: "Superar la parálisis por análisis fijando presupuestos de tiempo", href: "#paralisis-por-analisis" },
  { id: "04", label: "Encuadre del problema: escapar de falsos dilemas binarios ('o A o B')", href: "#encuadre-sin-dilemas" },
  { id: "05", label: "Definir tus criterios explícitos antes de enamorarte de una opción", href: "#criterios-antes-opciones" },
  { id: "06", label: "Cuatro sesgos costosos: coste hundido, confirmación, anclaje y aversión", href: "#cuatro-sesgos-clave" },
  { id: "07", label: "Pensamiento de segundo y tercer orden: '¿y qué pasa después de eso?'", href: "#segundo-tercer-orden" },
  { id: "08", label: "Análisis Pre-mortem (Gary Klein) para blindar proyectos antes de empezar", href: "#analisis-premortem" },
  { id: "09", label: "Matriz ponderada simple y noción clara de Valor Esperado (EV)", href: "#matriz-y-valor-esperado" },
  { id: "10", label: "Valor de la información y pequeños experimentos baratos antes de apostar fuerte", href: "#experimentos-reversibles" },
  { id: "11", label: "Regla 10-10-10 y marco de minimización del arrepentimiento futuro", href: "#regla-10-10-10" },
  { id: "12", label: "Decidir en equipo evitando pensamiento de grupo (voto anónimo y disenso)", href: "#decisiones-en-equipo" },
  { id: "13", label: "Diario de decisiones: cómo calibrar tu juicio seis meses después", href: "#diario-de-decisiones" },
  { id: "14", label: "Cuándo confiar en intuición experta y cuándo exigir checklist analítico", href: "#intuicion-vs-checklist" },
  { id: "15", label: "Tu sistema personal anual para decidir rápido lo menor y despacio lo clave", href: "#sistema-decisiones-anual" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Criterio Base y Encuadre",
    subtitle: "Separar suerte de proceso, reversibilidad, frenar parálisis, opciones reales y criterios",
    chapters: [
      { id: "dec-01", num: "01", label: "Proceso vs suerte", href: "#calidad-vs-resultado" },
      { id: "dec-02", num: "02", label: "Puertas Tipo 1 y 2", href: "#reversibles-vs-irreversibles" },
      { id: "dec-03", num: "03", label: "Cortar parálisis", href: "#paralisis-por-analisis" },
      { id: "dec-04", num: "04", label: "Evitar falsos dilemas", href: "#encuadre-sin-dilemas" },
      { id: "dec-05", num: "05", label: "Criterios previos", href: "#criterios-antes-opciones" },
    ],
  },
  {
    levelNumber: 2,
    title: "Sesgos, Riesgos y Probabilidad",
    subtitle: "Sesgos clásicos, segundo orden, Pre-mortem, matrices, valor esperado y pruebas",
    chapters: [
      { id: "dec-06", num: "06", label: "Cuatro sesgos clave", href: "#cuatro-sesgos-clave" },
      { id: "dec-07", num: "07", label: "Segundo y tercer orden", href: "#segundo-tercer-orden" },
      { id: "dec-08", num: "08", label: "Análisis Pre-mortem", href: "#analisis-premortem" },
      { id: "dec-09", num: "09", label: "Matriz y EV", href: "#matriz-y-valor-esperado" },
      { id: "dec-10", num: "10", label: "Pruebas reversibles", href: "#experimentos-reversibles" },
    ],
  },
  {
    levelNumber: 3,
    title: "Tiempo, Equipos y Calibración",
    subtitle: "Perspectiva 10-10-10, disenso grupal sano, diario de decisiones e intuición",
    chapters: [
      { id: "dec-11", num: "11", label: "Regla 10-10-10", href: "#regla-10-10-10" },
      { id: "dec-12", num: "12", label: "Equipos sin sesgo grupal", href: "#decisiones-en-equipo" },
      { id: "dec-13", num: "13", label: "Diario de decisiones", href: "#diario-de-decisiones" },
      { id: "dec-14", num: "14", label: "Intuición vs checklist", href: "#intuicion-vs-checklist" },
    ],
  },
  {
    levelNumber: 4,
    title: "Sistema Personal Completo",
    subtitle: "Velocidad inteligente en decisiones cotidianas y rigor en apuestas grandes",
    chapters: [
      { id: "dec-15", num: "15", label: "Sistema de decisión", href: "#sistema-decisiones-anual" },
    ],
  },
];

const glossaryTerms = [
  { term: "Resulting (Sesgo de Resultado)", definition: "Error de juzgar si una decisión fue buena o mala únicamente mirando cómo salió por suerte final, ignorando el proceso y las probabilidades previas.", example: "Creer que cruzar sin mirar fue buena idea porque no venía coche" },
  { term: "Decisión Tipo 1 (Unidireccional)", definition: "Elección muy costosa o casi imposible de deshacer tras tomarla; merece análisis lento, consultas externas y Pre-mortem.", example: "Venta de vivienda, cirugía electiva, hipoteca larga" },
  { term: "Decisión Tipo 2 (Bidireccional)", definition: "Elección fácilmente reversible en días o semanas si no funciona; debe tomarse rápido con criterio del 70 %.", example: "Probar herramienta de software nueva o horario distinto" },
  { term: "Parálisis por Análisis", definition: "Bloqueo al buscar certeza imposible del 100 % recopilando datos interminables incluso ante decisiones baratas de corregir.", example: "Tardar tres semanas en elegir una app gratuita" },
  { term: "Falso Dilema Binario", definition: "Presentar un problema complejo como si solo existieran dos salidas opuestas ('o sigo aquí infeliz o renuncio mañana').", example: "Buscar tercera vía híbrida o experimento temporal" },
  { term: "Falacia del Coste Hundido", definition: "Seguir invirtiendo tiempo o dinero en algo ruinoso únicamente porque ya gastaste mucho antes en ello.", example: "No cancelar proyecto fallido por 'todo lo invertido ya'" },
  { term: "Sesgo de Confirmación", definition: "Tendencia automática a buscar pruebas que respalden tu preferencia inicial e ignorar señales contrarias.", example: "Leer solo reseñas positivas del coche que ya quieres" },
  { term: "Pensamiento de Segundo Orden", definition: "Preguntarse no solo qué pasa inmediatamente después de una decisión, sino qué consecuencias encadenadas trae en meses.", example: "Bajar precios sube ventas hoy → pero atrae clientes conflictivos" },
  { term: "Pre-mortem (Gary Klein)", definition: "Ejercicio previo a lanzar un proyecto suponiendo que ya fracasó dentro de seis meses para listar causas probables y prevenirlas hoy.", example: "Detecta fallos ocultos antes de gastar presupuesto" },
  { term: "Valor Esperado (EV)", definition: "Promedio ponderado de posibles desenlaces multiplicando el valor de cada escenario por su probabilidad estimada.", example: "Ayuda a comparar apuestas inciertas con cabeza fría" },
  { term: "Riesgo de Ruina", definition: "Probabilidad de sufrir una pérdida irreversible que te saque del juego completo, aunque el valor esperado promedio pareciera alto.", example: "Nunca arriesgues el fondo vital en apuestas volátiles" },
  { term: "Valor de la Información", definition: "Evaluar si investigar más días realmente puede cambiar tu elección final o solo retrasa lo que ya sabes.", example: "Si dos opciones empatan casi igual, decide ya por moneda o rapidez" },
  { term: "Pensamiento de Grupo (Groupthink)", definition: "Dinámica donde un equipo suprime críticas por miedo o deseo de armonía rápida aprobando planes mediocres.", example: "Se rompe votando por escrito antes de hablar" },
  { term: "Abogado del Diablo / Red Team", definition: "Rol rotativo asignado a alguien en reuniones importantes para atacar honesta y constructivamente el plan favorito.", example: "Legitima señalar defectos sin parecer negativo" },
  { term: "Regla 10-10-10 (Suzy Welch)", definition: "Evaluar cómo te sentirás y qué impacto tendrá la decisión en 10 minutos, 10 meses y 10 años.", example: "Corta impulsos emocionales y clarifica prioridades" },
  { term: "Diario de Decisiones", definition: "Registro breve de decisiones importantes en el momento de tomarlas (contexto, opciones, estado de ánimo, por qué) para auditar meses después.", example: "Evita que tu memoria reescriba por qué decidiste así" },
  { term: "Satisfacción Suficiente (Satisficing)", definition: "Estrategia racional de Herbert Simon de elegir la primera opción que cumple todos tus criterios esenciales en decisiones menores en lugar de buscar la óptima teórica.", example: "Elegir restaurante sano cercano en 3 minutos" },
  { term: "Opcionalidad", definition: "Preferir caminos que mantienen abiertas múltiples salidas futuras favorables limitando el riesgo máximo abajo.", example: "Aprender habilidad útil que sirve en cinco sectores" },
];

const faqs = [
  { q: "¿Por qué puedo tomar una buena decisión y aun así obtener un mal resultado?", a: "Porque vivimos bajo incertidumbre. Si un conductor respeta semáforos y conduce sobrio (excelente decisión), puede igualmente sufrir un golpe por un tercero imprudente; inversamente, cruzar mirando el móvil sin choque no convierte cruzar mirando el móvil en una decisión inteligente. Audita siempre tu proceso, no solo la suerte puntual." },
  { q: "¿Cómo supero el miedo paralizante a equivocarme en decisiones medianas?", a: "Pregúntate dos cosas: ¿esto es puerta reversible (Tipo 2)? Si puedes deshacerlo en menos de un mes sin pérdida crítica, fija un límite de reloj corto (ej. 30 minutos para comparar 3 opciones) y actúa al llegar al 70 % de información." },
  { q: "¿Por qué funciona mejor el Pre-mortem que preguntar 'qué puede salir mal'?", a: "Cuando preguntas en futuro hipotético ('¿qué podría salir mal?') la gente optimista responde 'nada grave, lo controlamos'. En el Pre-mortem afirmas como hecho imaginario que el proyecto YA fracasó dentro de un año; eso desbloquea permiso psicológico inmediato para nombrar riesgos reales ocultos." },
  { q: "¿Sirven las listas de pros y contras o son una pérdida de tiempo?", a: "Las listas simples sin peso suelen fallar porque cinco contras minúsculos ('hay que cambiar de calle') parecen empatar con un pro gigante ('duplica sueldo y aprendizaje'). Usar una tabla con 3–5 criterios ponderados según su importancia real corrige ese fallo." },
  { q: "¿Cuándo debo fiarme de mi intuición y cuándo no?", a: "Según Daniel Kahneman y Gary Klein, la intuición experta es fiable únicamente en entornos estables con reglas repetidas y feedback rápido donde acumulas miles de horas (ej. un bombero experimentado o ajedrecista). En mercados impredecibles, inversiones nuevas o contrataciones sin práctica previa, la intuición suele ser sesgo disfrazado." },
  { q: "¿Qué escribo exactamente en un Diario de Decisiones para que no dé pereza?", a: "Cinco líneas en cinco minutos solo para decisiones medianas/grandes: fecha, qué decides, alternativas descartadas, qué esperas que ocurra y cómo te sentías físicamente ese día. Pones un aviso a 6 meses para revisar qué acertaste." },
  { q: "¿Cómo evito que la persona con mayor cargo en una reunión imponga su idea por inercia?", a: "Recogiendo opiniones o puntuaciones anónimas por escrito en 4 minutos antes de abrir el debate verbal, y pidiendo al jefe o líder que hable al final después de escuchar al equipo." },
  { q: "¿Cuál es la trampa más peligrosa cuando invertimos dinero o tiempo en algo que no funciona?", a: "La falacia del coste hundido: pensar 'como ya invertí tres años o diez mil euros, no puedo parar'. Haz siempre la pregunta limpia del día cero: 'Si hoy tuviera el dinero o tiempo libre en la mano sin haber empezado esto, ¿entraría otra vez?'. Si la respuesta es no, toca pivotar o salir." },
];

export default function ArquitecturaDecisionesGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Arquitectura de Decisiones desde Cero: Marcos, Sesgos y Claridad bajo Presión (2026)",
    "description": "Guía práctica de toma de decisiones en 15 capítulos: decisiones reversibles vs irreversibles, sesgos cognitivos, Pre-mortem, valor esperado y diario.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-05-18",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/arquitectura-decisiones"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-slate-950 text-white pt-10 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Arquitectura de Decisiones' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" /> Estrategia & Criterio 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Sesgos & Pre-mortem • 6 Modelos</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Arquitectura de Decisiones: <span className="text-indigo-400">Elige Claro bajo Presión</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo salir de la parálisis por análisis, distinguir decisiones reversibles de apuestas críticas, evitar sesgos costosos y calibrar tu propio juicio mes a mes.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Marcos</div>
              <div className="font-black text-indigo-300 text-base">Tipo 1/2 & Pre-mortem</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Defensa</div>
              <div className="font-black text-white text-base">Anti-Sesgos</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Modelos + Diario</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/arquitectura-decisiones.png"
            alt="Arquitectura de decisiones, modelos mentales y prevención de sesgos bajo incertidumbre"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="arquitectura-decisiones"
          levels={levels}
          accentColor="indigo"
          title="Tu Ruta de Arquitectura de Decisiones (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-indigo-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-indigo-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-indigo-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Modelos y Matrices</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-indigo-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-indigo-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-indigo-700">

          {/* CAP 01 */}
          <h2 id="calidad-vs-resultado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-indigo-600 shrink-0" /> 1. Calidad de decisión frente a suerte del resultado (evitar Resulting)
          </h2>
          <p>
            A diferencia del ajedrez, donde toda la información está sobre el tablero y no existe azar, la vida profesional, financiera y personal se parece más al póker: mezcla calidad de decisión con información incompleta y suerte. Como popularizó la autora Annie Duke, el error más dañino al aprender de la experiencia es el <strong>resulting</strong>: juzgar si una decisión fue inteligente o torpe mirando únicamente cómo salió al final.
          </p>
          <p>
            Si concentras todos tus ahorros en un activo especulativo sin investigar y sube un 40 % por puro azar, no tomaste una buena decisión: corriste un riesgo imprudente que por suerte no explotó todavía. A la inversa, una decisión impecable respaldada por datos puede terminar en mal resultado por un imprevisto externo. Auditar tus elecciones preguntando <em>&ldquo;qué información real tenía entonces y qué probabilidades manejaba&rdquo;</em> evita tanto abandonar buenos métodos por pánico como repetir imprudencias disfrazadas de éxito.
          </p>
          <ScenarioCompareCard
            title="Matriz de Annie Duke: Proceso de decisión frente a suerte del desenlace"
            subtitle="Cómo interpretar resultados para mejorar tu criterio sin engañarte"
            accentColor="indigo"
            scenarios={[
              {
                label: "Buen proceso + Mal resultado",
                badge: "Varianza normal",
                tone: "amber",
                metrics: [
                  { label: "Diagnóstico", value: "Mala suerte puntual" },
                  { label: "Error habitual", value: "Tirar el método por pánico" },
                  { label: "Acción lúcida", value: "Ajustar detalles, mantener base" },
                ],
                summary: "Un buen proceso gana al repetirse decenas de veces, no necesariamente en un solo tiro.",
              },
              {
                label: "Mal proceso + Buen resultado",
                badge: "Peligro oculto",
                tone: "rose",
                metrics: [
                  { label: "Diagnóstico", value: "Suerte tonta" },
                  { label: "Error habitual", value: "Creerse invencible y subir apuesta" },
                  { label: "Acción lúcida", value: "Corregir antes del siguiente golpe" },
                ],
                summary: "Es el cuadrante más engañoso porque premia malos hábitos y construye exceso de confianza.",
              },
              {
                label: "Buen proceso + Buen resultado",
                badge: "Merecido",
                tone: "emerald",
                metrics: [
                  { label: "Diagnóstico", value: "Criterio + ejecución" },
                  { label: "Error habitual", value: "No documentar por qué funcionó" },
                  { label: "Acción lúcida", value: "Estandarizar como regla" },
                ],
                summary: "Refuerza el método documentando los supuestos que sí se cumplieron.",
              },
            ]}
            takeaway="Nunca copies una decisión ajena solo porque salió bien una vez; examina siempre el proceso y los riesgos ocultos detrás del resultado."
          />
          <MythVsEvidenceCard
            title="Abandonar una estrategia sólida tras el primer bache por varianza"
            mythLabel="Error frecuente"
            myth="«Esta inversión diversificada o este plan de prospección dio resultados planos dos semanas; claramente no sirve y voy a cambiar de estrategia hoy.»"
            consequence="Saltar constantemente de método al menor ruido de corto plazo destruye el interés compuesto y te mantiene siempre empezando de cero."
            evidenceLabel="Práctica recomendada"
            evidence="Evaluar primero si falló la ejecución o si el resultado cae dentro de la varianza normal esperada antes de tocar una estrategia bien fundamentada."
            explanation="Separar señal real de ruido estadístico es la base de toda arquitectura decisoria madura."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Recuerda una buena decisión tuya que salió mal hace meses y un descuido tuyo que salió bien por pura casualidad; sepáralos por escrito con honestidad."
            ]}
            solutionText={`Buen proceso con mala suerte: Comparé tres proveedores con referencias y contrato claro, pero el elegido sufrió un imprevisto logístico externo.\nMal proceso con buena suerte: Acepté un proyecto sin definir alcance por escrito y por suerte el cliente fue razonable.\nLección: No repetir la falta de contrato aunque aquella vez saliera bien.`}
            solutionExplanation="Reconocer dónde tuviste pura suerte te vuelve mucho más prudente antes de tu próxima apuesta relevante."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-01" accentColor="indigo" objective="Separar calidad de tu proceso decisorio de la varianza del resultado final." />

          {/* CAP 02 */}
          <h2 id="reversibles-vs-irreversibles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 2. Puertas reversibles (Tipo 2) frente a decisiones irreversibles (Tipo 1)
          </h2>
          <p>
            Uno de los mayores ladrones de energía mental es aplicar el mismo protocolo pesado a todas las elecciones por igual. Muchas decisiones diarias y profesionales son <strong>puertas bidireccionales (Tipo 2)</strong>: puedes cruzar, probar durante tres semanas y volver atrás con un coste mínimo si no encaja. En cambio, unas pocas decisiones al año son <strong>puertas unidireccionales (Tipo 1)</strong>, muy caras o prácticamente imposibles de deshacer una vez firmadas.
          </p>
          <p>
            Para decisiones Tipo 2 conviene aplicar la <strong>regla del 70 %</strong>: actúa en cuanto tengas cerca del 70 % de la información que te gustaría poseer, porque esperar al 95 % cuesta más en retraso y oportunidades perdidas que corregir el rumbo después. Al etiquetar cada decisión antes de empezar a debatirla, evitas tanto la imprudencia ante compromisos vitales como la burocracia asfixiante en pruebas baratas. Reservar deliberación lenta, Pre-mortem y segundas opiniones exclusivamente para puertas Tipo 1 multiplica a la vez tu velocidad operativa y tu seguridad estratégica.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Categoría</th>
                  <th className="p-3.5">Ejemplos Reales</th>
                  <th className="p-3.5">Velocidad Recomendada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Tipo 1 (Irreversible / Cara)</td><td className="p-3.5">Hipoteca, socio comercial, cirugía, despido masivo</td><td className="p-3.5">Lenta: días/semanas, Pre-mortem, segunda opinión</td></tr>
                <tr><td className="p-3.5 font-bold">Tipo 2 (Reversible / Barata)</td><td className="p-3.5">Herramienta SaaS mensual, precio piloto, formato reunión</td><td className="p-3.5">Rápida: horas, decidir con ~70 % de datos y medir</td></tr>
                <tr><td className="p-3.5 font-bold">Trivial (&lt; 5 min impacto)</td><td className="p-3.5">Qué cenar un martes o qué fuente tipográfica usar</td><td className="p-3.5">Inmediata: regla de satisfacción suficiente</td></tr>
              </tbody>
            </table>
          </div>
          <InteractiveChecklistCard
            storageKey="decisiones-filtro-tipo1"
            title="Clasificador rápido: ¿es realmente una puerta Tipo 1?"
            subtitle="Marca los criterios que se cumplen antes de abrir un análisis largo; si ninguno aplica, es Tipo 2 y puedes decidir hoy"
            accentColor="indigo"
            items={[
              { id: "t1-1", label: "Deshacer la decisión costaría ≥ 6 meses de tiempo o un daño financiero serio", detail: "Si puedes cancelar en 30 días sin penalización fuerte, trátala como puerta Tipo 2.", tag: "Coste" },
              { id: "t1-2", label: "Involucra contratos plurianuales, vivienda, salud, socios o reputación crítica", detail: "Compromisos que siguen condicionándote años después merecen protocolo completo.", tag: "Compromiso" },
              { id: "t1-3", label: "Un fallo afectaría de forma irreversible a terceros o a tu colchón vital", detail: "Cuando existe riesgo asimétrico a la baja, frena y exige segunda opinión externa.", tag: "Impacto" },
              { id: "t1-4", label: "He verificado si puedo convertirla primero en un piloto reversible pequeño", detail: "Muchas aparentes Tipo 1 se resuelven más seguro probando una versión Tipo 2 durante 14 días.", tag: "Piloto" },
              { id: "t1-5", label: "Si es Tipo 2: tengo ya ≥ 70 % de datos y fecha de revisión en 2–3 semanas", detail: "Decide hoy, mide resultados reales y corrige si no cumple expectativas.", tag: "Regla 70 %" },
            ]}
          />
          <MythVsEvidenceCard
            title="Aplicar comités lentos de semanas a una prueba reversible barata"
            mythLabel="Error frecuente"
            myth="«Tres reuniones de una hora con seis personas para aprobar una suscripción mensual de 20 € o un ajuste de página.»"
            consequence="El coste en tiempo y salarios de deliberar supera varias veces el coste total de probar la herramienta un mes y cancelar si no convence."
            evidenceLabel="Práctica recomendada"
            evidence="Delegar y ejecutar rápido todas las decisiones Tipo 2 fijando de antemano una fecha de revisión a las 3 semanas."
            explanation="Ahorrar rigor pesado para lo que de verdad cuesta revertir mantiene ágil a cualquier persona o equipo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Anota tres decisiones que tienes aparcadas esta semana, etiqueta cada una como Tipo 1 o Tipo 2 y cierra hoy mismo todas las Tipo 2."
            ]}
            solutionText={`1. Probar nuevo gestor de tareas mensual → Tipo 2 (decidir hoy en 15 min, revisar en 21 días).\n2. Cambiar tarifa piloto para nuevos clientes → Tipo 2 (probar con las próximas 3 propuestas).\n3. Firmar alquiler comercial de 3 años → Tipo 1 (reservar 2 semanas, criterios escritos y Pre-mortem).`}
            solutionExplanation="Desatascar hoy las puertas reversibles despeja tu mente para pensar con calma en la única decisión Tipo 1."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-02" accentColor="indigo" objective="Distinguir decisiones reversibles rápidas de compromisos críticos irreversibles." />

          {/* CAP 03 */}
          <h2 id="paralisis-por-analisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 3. Superar la parálisis por análisis fijando presupuestos de tiempo
          </h2>
          <p>
            Abrir dieciocho pestañas de reseñas para elegir unos auriculares de noventa euros o visitar treinta viviendas sin presentar nunca una oferta suele disfrazar miedo a equivocarse bajo el nombre de &ldquo;prudencia&rdquo;. El economista Herbert Simon distinguió entre <em>maximizadores</em> —que se agotan buscando la opción teóricamente perfecta y suelen quedar menos satisfechos tras elegir— y quienes practican <strong>satisfacción suficiente (satisficing)</strong>: fijan tres requisitos claros y eligen la primera opción que los cumple.
          </p>
          <p>
            Para cortar la parálisis antes de empezar, asigna siempre un <strong>presupuesto máximo de tiempo proporcional al impacto anual</strong> y fija una fecha límite real. En búsquedas secuenciales como alquileres o proveedores, una regla práctica inspirada en el problema de la parada óptima ayuda a calibrar el mercado sin quedar atrapado: observa las primeras 3 o 4 opciones para entender precios y calidades reales, y elige la primera siguiente que supere a las anteriores.
          </p>
          <ProtocolCard
            title="Presupuesto de tiempo y regla de cierre contra la parálisis"
            subtitle="Define antes de investigar cuánto tiempo máximo merece esta decisión"
            duration="Proporcional"
            intensity="Agilidad"
            accentColor="indigo"
            steps={[
              {
                label: "Impacto anual < 200 € → Máximo 15 minutos",
                detail: "Define 2 requisitos mínimos, revisa máximo 3 alternativas y compra o aprueba la primera que cumpla (satisficing).",
                cue: "Una hora de investigación buscando ahorrar 10 € destruye tu recurso más escaso: atención.",
              },
              {
                label: "Impacto anual entre 200 € y 2.000 € → Máximo 2 horas + 1 noche",
                detail: "Calibra 3–4 opciones, compara sobre una tabla breve de 3 criterios y cierra al día siguiente tras dormir.",
                cue: "Poner límite en el reloj impide caer en madrigueras infinitas de comparativas.",
              },
              {
                label: "Impacto > 2.000 € o decisión vital → Protocolo completo con fecha límite",
                detail: "Aplica criterios ponderados previos, ≥ 3 opciones reales, análisis Pre-mortem, segunda opinión y fecha límite inamovible.",
                cue: "Sin fecha límite escrita, incluso los análisis serios derivan en posposición indefinida.",
              },
            ]}
          />
          <MythVsEvidenceCard
            title="Creer que no decidir aún equivale a no haber tomado ninguna decisión"
            mythLabel="Error frecuente"
            myth="«Llevo seis meses dándole vueltas a actualizar mis tarifas o pedir cita médica, pero todavía no decido nada.»"
            consequence="No elegir es elegir activamente mantener el estado actual durante seis meses más, pagando todos sus costes acumulados."
            evidenceLabel="Práctica recomendada"
            evidence="Fijar una fecha y hora límite explícita con opción por defecto: «Si el viernes a las 12:00 no aparece un dato decisivo nuevo, ejecuto la opción A.»"
            explanation="Hacer visible el coste de oportunidad de la demora disuelve la falsa seguridad de quedarse quieto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Elige una compra o decisión menor que llevas días aplazando, pon un temporizador de exactamente 15 minutos y ciérrala hoy en cuanto una opción cumpla tus tres requisitos mínimos."
            ]}
            solutionText={`Decisión atascada: Elegir silla ergonómica o auriculares de trabajo.\nRequisitos mínimos: Garantía ≥ 2 años, presupuesto ≤ 180 €, buenas reseñas de durabilidad.\nCierre: Al minuto 12 elijo la primera que cumple los tres y cierro todas las pestañas.`}
            solutionExplanation="El alivio mental de cerrar pendientes pequeños supera con creces la diferencia marginal del 2 % entre la primera y la segunda opción."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-03" accentColor="indigo" objective="Acotar duración de análisis con criterios de suficiencia frente a perfeccionismo." />

          {/* CAP 04 */}
          <h2 id="encuadre-sin-dilemas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-indigo-600 shrink-0" /> 4. Encuadre del problema: escapar de falsos dilemas binarios (&apos;o A o B&apos;)
          </h2>
          <p>
            El investigador Paul Nutt analizó durante décadas cientos de decisiones organizacionales reales y halló un patrón llamativo: cuando una decisión se plantea como un dilema binario cerrado (&ldquo;¿hacemos A o hacemos B?&rdquo;), fracasa más de la mitad de las veces. En cambio, cuando las personas se obligan a generar al menos tres alternativas distintas antes de votar, la tasa de acierto sube drásticamente.
          </p>
          <p>
            Para romper esa visión de túnel, Chip y Dan Heath proponen el <strong>test de la desaparición</strong>: imagina que las dos opciones obvias que tienes en mente acaban de quedar prohibidas esta misma tarde; ¿qué tercera y cuarta vía diseñarías entonces? Sustituir la mentalidad de &ldquo;O&rdquo; por preguntas integradoras de &ldquo;Y&rdquo; —<em>&ldquo;¿cómo logramos calidad Y entrega el viernes acotando el alcance inicial?&rdquo;</em>— suele destapar soluciones híbridas mucho mejores que los dos extremos iniciales.
          </p>
          <DialogueCompareCard
            title="Test de desaparición: falso dilema binario frente a tercera vía híbrida"
            context="Te enfrentas a una disyuntiva laboral o de proyecto presentada como todo o nada."
            beforeLabel="Marco binario cerrado ('O A O B')"
            beforeText={`«O pago horas extra agotadoras para entregar todo el viernes, O entrego tarde al cliente y pierdo su confianza. Igual en mi carrera: o sigo infeliz aquí, o renuncio mañana sin red.»`}
            afterLabel="Encuadre ampliado (≥ 3 opciones + 'Y')"
            afterText={`«Si ambas opciones extremas estuvieran prohibidas, ¿qué más existe? Propongo entregar el viernes el núcleo crítico probado al 100 % y dejar el módulo secundario en fase 2 el miércoles siguiente. Y en carrera: pactar jornada reducida o validar proyectos piloto mientras busco con calma.»`}
            whyItWorks="Cuestiona restricciones artificiales asumidas sin comprobar y abre salidas donde preservas tanto calidad como estabilidad."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Aceptar sin cuestionar la primera disyuntiva cerrada que te presentan"
            mythLabel="Error frecuente"
            myth="«El cliente o mi jefe planteó dos opciones A o B, así que debo escoger la menos mala sin proponer nada distinto.»"
            consequence="Te encierra en soluciones extremas cuando las partes involucradas a menudo solo necesitaban ver una alternativa intermedia viable."
            evidenceLabel="Práctica recomendada"
            evidence="Reformular siempre el problema generando ≥ 3 opciones (incluyendo una vía híbrida o escalonada) antes de entrar a valorar pros y contras."
            explanation="El mayor salto de calidad en una decisión casi siempre ocurre al reescribir mejor la pregunta, no al analizar más deprisa dos malas opciones."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Toma un dilema actual que estás formulando como «o hago A o hago B» y oblígate a redactar dos opciones intermedias o híbridas adicionales."
            ]}
            solutionText={`Dilema original: «O acepto un trabajo mal pagado o sigo sin ingresos.»\nOpción C (híbrida): Aceptar jornada parcial temporal mientras reservo 15 h/semana a buscar roles mejor pagados.\nOpción D (piloto): Proponer un encargo freelance acotado de 3 semanas a dos antiguos contactos del sector.`}
            solutionExplanation="Ampliar el menú de alternativas disuelve tensiones que parecían callejones sin salida en blanco y negro."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-04" accentColor="indigo" objective="Romper falsos dilemas generando alternativas híbridas antes de elegir." />

          {/* CAP 05 */}
          <h2 id="criterios-antes-opciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 5. Definir tus criterios explícitos antes de enamorarte de una opción
          </h2>
          <p>
            Si visitas pisos en alquiler, concesionarios de coches o entrevistas a candidatos sin haber escrito previamente tus criterios, tu cerebro emocional toma el mando en los primeros cinco minutos. Una terraza soleada o una conversación carismática generan entusiasmo inmediato, y a partir de ese segundo tu mente racional deja de actuar como juez y pasa a trabajar como abogado defensor inventando excusas para justificar el capricho.
          </p>
          <p>
            El remedio es simple y sumamente eficaz: redactar en frío, antes de mirar ninguna alternativa, exactamente <strong>dos o tres líneas rojas de veto automático</strong> (condiciones no negociables como presupuesto máximo o distancia de desplazamiento) y <strong>tres criterios ponderados</strong> según su importancia real. Escribir esos pesos por adelantado te inmuniza contra el marketing llamativo y la presión comercial de última hora. Si una opción espectacular rompe una línea roja escrita en calma, queda descartada de inmediato sin debate emocional.
          </p>
          <EditorialTemplateCard
            title="Hoja de Líneas Rojas y Criterios en Frío (Antes de Mirar Opciones)"
            category="Blindaje anti-impulso"
            accentColor="indigo"
            template={`DECISIÓN: [Ej. Alquiler de vivienda / Cambio de empleo / Selección de proveedor]

1. LÍNEAS ROJAS DE VETO AUTOMÁTICO (si falla una sola → descartada sin excepciones):
   [ ] Límite 1: [Ej. Alquiler mensual ≤ 900 € gastos incluidos]
   [ ] Límite 2: [Ej. Trayecto al trabajo o transporte ≤ 35 minutos]

2. CRITERIOS PONDERADOS (suma total = 100 %):
   • Criterio A — [Ej. Luz natural y silencio nocturno]: Peso 40 %
   • Criterio B — [Ej. Estado de cocina, baño y aislamiento]: Peso 35 %
   • Criterio C — [Ej. Servicios y comercio en el barrio]: Peso 25 %

REGLA DE COMPROMISO:
«No modificaré las líneas rojas después de visitar una opción vistosa.»`}
            usageTip="Guarda esta hoja fechada antes de abrir portales o iniciar entrevistas; si una opción incumple un límite en frío, ahórrate la visita."
          />
          <MythVsEvidenceCard
            title="Mover los límites hacia arriba después de enamorarte de una opción llamativa"
            mythLabel="Error frecuente"
            myth="«Mi tope eran 900 € al mes, pero este piso de 1.150 € tiene unas vistas increíbles; ya recortaré de otro lado.»"
            consequence="Anula por completo el propósito protector de fijar reglas en calma y convierte un entusiasmo de una tarde en asfixia mensual durante años."
            evidenceLabel="Práctica recomendada"
            evidence="Respetar las líneas rojas escritas en frío como filtro binario de entrada; solo las opciones que pasan el veto llegan a la puntuación ponderada."
            explanation="Las reglas redactadas con cabeza fría protegen a tu versión futura de las concesiones que harías en caliente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Para tu próxima decisión relevante (compra importante, cambio laboral, formación o contratación), escribe hoy exactamente 2 líneas rojas de veto y 3 criterios ordenados por porcentaje."
            ]}
            solutionText={`Decisión: Elegir máster o formación profesional.\nLíneas rojas: Coste ≤ 2.500 € y compatible con jornada laboral (≤ 8 h/semana).\nCriterios: 45 % proyectos prácticos reales, 35 % reputación/profesorado verificable, 20 % red de antiguos alumnos.`}
            solutionExplanation="Cinco minutos escribiendo criterios previos ahorran meses de frustración financiera o profesional."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Proceso y Criterio"
            question="¿Qué distingue una arquitectura sana de decisiones cotidianas y críticas?"
            options={[
              "Evaluar la calidad del proceso y no solo la suerte final (Resulting), mover rápido puertas reversibles Tipo 2 al 70 % de datos, generar ≥ 3 opciones y fijar criterios previos en frío",
              "Analizar durante tres semanas todas las compras menores esperando certeza del 100 %",
              "Cambiar tus límites de presupuesto en cuanto ves una oferta vistosa",
              "Aceptar siempre que solo existen dos opciones posibles A o B"
            ]}
            correctIndex={0}
            explanation="Exacto: distinguir Tipo 1/2, evitar falsos dilemas, fijar criterios previos y no caer en Resulting."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-05" accentColor="indigo" objective="Establecer líneas rojas y pesos de evaluación antes de revisar alternativas." />

          {/* CAP 06 */}
          <h2 id="cuatro-sesgos-clave" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-indigo-600 shrink-0" /> 6. Cuatro sesgos costosos: coste hundido, confirmación, anclaje y aversión
          </h2>
          <p>
            Memorizar una lista enciclopédica de cien sesgos cognitivos apenas reduce tus errores cotidianos: incluso los psicólogos que los descubrieron caen en ellos cuando deciden deprisa o bajo presión. La única defensa práctica consiste en instalar <strong>preguntas antídoto externas</strong> justo antes de comprometer tiempo o dinero en los cuatro sesgos más frecuentes y costosos.
          </p>
          <p>
            El <strong>coste hundido</strong> te ata a proyectos zombis solo por lo ya gastado; el antídoto es la pregunta del sucesor (&ldquo;si entrara hoy de cero con presupuesto limpio, ¿invertiría aquí?&rdquo;). El <strong>sesgo de confirmación</strong> filtra solo pruebas favorables; el antídoto es redactar tres razones serias por las que tu opción favorita podría fracasar. El <strong>anclaje</strong> te hipnotiza con la primera cifra vista y la <strong>aversión a la pérdida</strong> te paraliza exagerando el miedo al cambio mientras oculta el coste silencioso de no hacer nada.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Sesgo Cognitivo</th>
                  <th className="p-3.5">Trampa Habitual</th>
                  <th className="p-3.5">Pregunta Antídoto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Coste Hundido</td><td className="p-3.5">Seguir en proyecto roto por lo ya gastado</td><td className="p-3.5">&ldquo;Si hoy empezara de cero, ¿invertiría aquí?&rdquo;</td></tr>
                <tr><td className="p-3.5 font-bold">Confirmación</td><td className="p-3.5">Buscar solo datos a favor de tu favorita</td><td className="p-3.5">&ldquo;¿Qué dato demostraría que estoy equivocado?&rdquo;</td></tr>
                <tr><td className="p-3.5 font-bold">Anclaje</td><td className="p-3.5">Quedar fijado a primer precio o cifra vista</td><td className="p-3.5">&ldquo;¿Qué dice referencia externa de mercado?&rdquo;</td></tr>
                <tr><td className="p-3.5 font-bold">Aversión a Pérdida</td><td className="p-3.5">Evitar un cambio bueno por miedo doble al fallo</td><td className="p-3.5">&ldquo;¿Qué pierdo seguro si no cambio en 1 año?&rdquo;</td></tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Antídoto contra el sesgo de confirmación al pedir consejo"
            context="Estás evaluando seguir inyectando presupuesto en una iniciativa que lleva meses sin despegar."
            beforeLabel="Pregunta sesgada buscando validación"
            beforeText={`«Ya invertimos 8.000 € y seis meses en esto, no podemos tirarlo ahora. ¿Verdad que con un último empujón tiene sentido seguir adelante?»`}
            afterLabel="Pregunta del sucesor + búsqueda activa de puntos ciegos"
            afterText={`«Olvida lo que ya gastamos, ese dinero no vuelve. Estoy dudando entre cerrar esta línea hoy o reasignar el equipo al proyecto B. Si llegaras nuevo a mi silla, ¿qué tres puntos ciegos ves en seguir con A?»`}
            whyItWorks="Libera a tu interlocutor de la presión social de darte la razón y corta el apego al gasto pasado para juzgar únicamente el valor futuro."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Pedir consejo formulado para que tus amigos te den la razón"
            mythLabel="Error frecuente"
            myth="«Le cuento a un amigo que piensa igual que yo todas las ventajas de mi idea y le pregunto si cree que hago bien.»"
            consequence="Convierte a personas bienintencionadas en un eco de tu sesgo de confirmación, reforzando ceguera justo antes de equivocarte."
            evidenceLabel="Práctica recomendada"
            evidence="Consultar a alguien con criterio independiente exponiendo los hechos en tono neutro y pidiendo explícitamente las objeciones más fuertes contra tu opción favorita."
            explanation="Una objeción incómoda escuchada antes de firmar vale diez veces más que diez aplausos corteses."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Pasa tu proyecto, suscripción o compromiso más dudoso actual por el Test de Coste Hundido del día cero y escribe honestamente qué haría un sucesor recién llegado."
            ]}
            solutionText={`Iniciativa evaluada: Un curso o proyecto secundario que llevo cuatro meses arrastrando sin tracción.\nPregunta del día cero: «Si hoy tuviera esas 5 horas semanales libres sin haber empezado esto, ¿lo elegiría de nuevo?» → No.\nDecisión: Cerrarlo esta semana y liberar energía para una iniciativa viva.`}
            solutionExplanation="Soltar proyectos zombis devuelve tiempo, capital y claridad a las apuestas que sí tienen futuro."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-06" accentColor="indigo" objective="Detectar sesgos mediante preguntas antídoto estructuradas antes de elegir." />

          {/* CAP 07 */}
          <h2 id="segundo-tercer-orden" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-indigo-600 shrink-0" /> 7. Pensamiento de segundo y tercer orden: &apos;¿y qué pasa después de eso?&apos;
          </h2>
          <p>
            El pensamiento de primer orden se queda en el efecto inmediato y visible: &ldquo;si recorto pruebas de calidad entrego tres días antes&rdquo;, &ldquo;si bajo un 30 % el precio cierro ventas esta semana&rdquo; o &ldquo;si pago solo tickets cerrados por hora el equipo irá más rápido&rdquo;. El problema es que cada decisión altera incentivos y desata reacciones en cadena semanas y meses después.
          </p>
          <p>
            El <strong>pensamiento de segundo y tercer orden</strong> obliga a hacer una pregunta sencilla antes de aprobar cualquier atajo atractivo: <em>&ldquo;¿y luego qué ocurre?&rdquo;</em>. Según la ley de Goodhart, cuando una métrica aislada se convierte en objetivo único deja de medir valor real (si pagas por tickets cerrados, la gente trocea incidencias o responde deprisa sin arreglar el problema). Trazar el efecto dominó a una semana, seis meses y dos años evita resolver hoy un problema creando una crisis mucho mayor el trimestre próximo.
          </p>
          <ScenarioCompareCard
            title="Efecto dominó en 1.º, 2.º y 3.º orden: atajo atractivo vs. solución estructural"
            subtitle="Ejemplo real al recortar pruebas de calidad o bajar precios para cumplir una meta mensual"
            accentColor="indigo"
            scenarios={[
              {
                label: "Atajo de primer orden",
                badge: "Brilla hoy, quema mañana",
                tone: "rose",
                metrics: [
                  { label: "1.º orden (días)", value: "Entrega 3 días antes / ahorro hoy" },
                  { label: "2.º orden (semanas)", value: "Errores en vivo y soporte saturado" },
                  { label: "3.º orden (meses)", value: "Rotación de clientes y retraso doble" },
                ],
                summary: "Hipoteca la confianza y la capacidad operativa futura para maquillar una métrica inmediata.",
              },
              {
                label: "Decisión de segundo orden",
                badge: "Sostenible",
                tone: "emerald",
                metrics: [
                  { label: "1.º orden (días)", value: "Acotar alcance + mantener calidad" },
                  { label: "2.º orden (semanas)", value: "Lanzamiento limpio sin incendios" },
                  { label: "3.º orden (meses)", value: "Más retención y velocidad real" },
                ],
                summary: "Asume una conversación franca hoy a cambio de meses de operación tranquila y margen sano.",
              },
            ]}
            takeaway="Buena parte de las crisis urgentes que apagas hoy son consecuencias de segundo orden de atajos que parecían listos hace seis meses."
          />
          <MythVsEvidenceCard
            title="Confundir ahorro contable inmediato con creación real de valor"
            mythLabel="Error frecuente"
            myth="«Recortar soporte senior o mantenimiento este trimestre mejora el margen del balance inmediatamente.»"
            consequence="Hunde la retención anual, dispara quejas y obliga a gastar el doble meses después contratando y recuperando clientes perdidos."
            evidenceLabel="Práctica recomendada"
            evidence="Mapear siempre los efectos encadenados a 1 semana, 6 meses y 2 años —incluyendo cómo reaccionarán clientes y equipo a los nuevos incentivos—."
            explanation="Anticipar la segunda y tercera ficha del dominó diferencia las decisiones estratégicas de los parches costosos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Ante tu próximo cambio de tarifa, hábito, contratación o regla interna, redacta en tres líneas sus efectos de 1.º orden (esta semana), 2.º orden (en 3 meses) y 3.º orden (en 1 año)."
            ]}
            solutionText={`Cambio evaluado: Bajar tarifa un 25 % para llenar agenda rápido.\n- 1.º orden (semana): Entran tres clientes nuevos enseguida.\n- 2.º orden (3 meses): Necesito trabajar 55 h/semana para mantener ingresos y cae la calidad.\n- 3.º orden (1 año): Agotamiento y posicionamiento percibido como proveedor barato.\nAlternativa elegida: Mantener tarifa y ofrecer un diagnóstico inicial acotado de entrada.`}
            solutionExplanation="Escribir la cadena completa suele frenar atajos tentadores antes de comprometer tu año."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-07" accentColor="indigo" objective="Evaluar efectos encadenados a medio plazo antes de aprobar atajos atractivos." />

          {/* CAP 08 */}
          <h2 id="analisis-premortem" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 8. Análisis Pre-mortem (Gary Klein) para blindar proyectos antes de empezar
          </h2>
          <p>
            En el momento en que un equipo o una persona termina de perfilar un proyecto ilusionante, el optimismo colectivo tiende a silenciar dudas razonables: nadie quiere parecer el pesimista que estropea el entusiasmo. Para resolver ese punto ciego, el psicólogo cognitivo Gary Klein desarrolló el <strong>Pre-mortem</strong>, una técnica de quince minutos que aumenta drásticamente la detección temprana de riesgos reales.
          </p>
          <p>
            A diferencia de preguntar en futuro hipotético &ldquo;¿qué podría salir mal?&rdquo; —que suele recibir respuestas defensivas—, el Pre-mortem parte de una premisa imaginaria en pasado: <em>&ldquo;ya pasó un año y este proyecto fracasó de forma rotunda; escribe en silencio durante cinco minutos la historia real de por qué ocurrió&rdquo;</em>. Al dar permiso explícito para imaginar el fracaso, afloran dependencias ocultas, proveedores únicos o supuestos frágiles justo cuando todavía es barato blindarlos.
          </p>
          <ProtocolCard
            title="Protocolo Pre-Mortem de Gary Klein en 15 minutos"
            subtitle="Ejecútalo justo antes de firmar presupuesto, cambiar de rumbo o lanzar un proyecto clave"
            duration="15 min"
            intensity="Preventivo"
            accentColor="indigo"
            steps={[
              {
                label: "Declarar la premisa del fracaso consumado (1 min)",
                detail: "Anuncia claramente: «Estamos dentro de 6 o 12 meses y esta iniciativa ha sido un fracaso completo. No discutimos si fallará; averiguamos por qué falló.»",
                cue: "Hablar en tiempo pasado activa la memoria prospectiva y reduce la autocensura.",
              },
              {
                label: "Escritura individual en silencio (5 min)",
                detail: "Cada participante —o tú en solitario— redacta de 3 a 5 causas plausibles sin comentarlo aún en voz alta.",
                cue: "La escritura silenciosa evita que el primero en hablar condicione a todos los demás.",
              },
              {
                label: "Priorizar las 3–5 causas más probables e impactantes (4 min)",
                detail: "Agrupa causas repetidas y destaca las que podrían descarrilar el proyecto o dañar clientes.",
                cue: "Ejemplo: depender de un único proveedor de envíos en temporada alta.",
              },
              {
                label: "Asignar una barrera preventiva y responsable hoy (5 min)",
                detail: "Convierte cada riesgo prioritario en un control concreto antes de arrancar: contrato secundario, prueba en móvil o plan de marcha atrás.",
                cue: "Sin acción preventiva fechada, el Pre-mortem se queda en anécdota.",
              },
            ]}
          />
          <EditorialTemplateCard
            title="Lienzo Pre-Mortem de 1 Página (Antes de Arrancar)"
            category="Gestión de riesgos"
            accentColor="indigo"
            template={`PROYECTO / DECISIÓN: [Ej. Migración de tienda online / Lanzamiento de servicio]
FECHA DE INICIO: [DD/MM/AAAA]   HORIZONTE IMAGINADO: [+6 meses]

ESCENARIO ASUMIDO: «Estamos en [MES + 6] y este proyecto fracasó seriamente.»

CAUSAS MÁS PROBABLES DEL FRACASO → CONTROL PREVENTIVO HOY:
1. Riesgo: [Ej. Fallo de pasarela de pago en móvil durante el primer día]
   → Prevención hoy: [Checklist de 5 compras reales en iOS/Android antes de abrir]
   → Responsable y fecha: [Nombre / D-3]

2. Riesgo: [Ej. Proveedor principal colapsa en picos de demanda]
   → Prevención hoy: [Dejar proveedor secundario pre-aprobado antes de campaña]
   → Responsable y fecha: [Nombre / D-7]

3. Riesgo: [Ej. Falta de aviso claro a clientes actuales genera avalancha en soporte]
   → Prevención hoy: [Correo claro 7 días antes + guía de 3 pasos + plan de rollback 5 min]
   → Responsable y fecha: [Nombre / D-7]`}
            usageTip="Aplícalo siempre antes de comprometer dinero o calendario; en solitario te lleva 5 minutos y ahorra semanas de incendios."
          />
          <MythVsEvidenceCard
            title="Hacer análisis de causas solo cuando el proyecto ya está ardiendo (post-mortem tardío)"
            mythLabel="Error frecuente"
            myth="«No perdamos tiempo pensando en fallos antes de empezar; ya resolveremos sobre la marcha si surge algo.»"
            consequence="Cuando aparece el fallo en mitad de la entrega, ya consumiste presupuesto, margen de tiempo y calma para corregir."
            evidenceLabel="Práctica recomendada"
            evidence="Invertir 15 minutos obligatorios de Pre-mortem antes de aprobar el plan definitivo de cualquier iniciativa Tipo 1."
            explanation="Prevenir un error en papel cuesta minutos; apagar el mismo error en producción cuesta semanas y reputación."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Aplica ahora un Pre-mortem en solitario de 5 minutos a tu proyecto principal de este trimestre escribiendo tres motivos realistas de fallo y un control preventivo para cada uno."
            ]}
            solutionText={`Proyecto: Lanzar servicio de consultoría independiente.\n1. Fallo: Depender de un solo canal de captación → Control: Mantener dos canales semanales fijos.\n2. Fallo: Subestimar horas de soporte post-entrega → Control: Fijar alcance y límite de revisiones en contrato.\n3. Fallo: Quedar sin liquidez el mes 2 → Control: Cobrar 50 % al inicio y conservar colchón de 4 meses.`}
            solutionExplanation="Traducir tres temores difusos en tres controles verificables blinda tu ejecución desde el primer día."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-08" accentColor="indigo" objective="Detectar puntos críticos de fallo anticipadamente mediante ejercicio Pre-mortem." />

          {/* CAP 09 */}
          <h2 id="matriz-y-valor-esperado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 9. Matriz ponderada simple y noción clara de Valor Esperado (EV)
          </h2>
          <p>
            Las listas simples de pros y contras engañan con facilidad porque colocan en el mismo plano cinco inconvenientes menores y una ventaja decisiva. Sustituirlas por una <strong>matriz ponderada</strong> de tres a cinco criterios con porcentaje asignado y veto previo por líneas rojas ofrece claridad inmediata sin necesidad de hojas de cálculo enrevesadas.
          </p>
          <p>
            Cuando la decisión implica incertidumbre cuantificable, el concepto de <strong>Valor Esperado (EV)</strong> te permite ponderar cada escenario por su probabilidad estimada y evitar tanto el miedo paralizante como las apuestas ciegas. Sin embargo, el valor esperado tiene una regla de oro innegociable que antecede a cualquier cálculo: comprobar primero el <strong>riesgo de ruina</strong>. Nunca aceptes una apuesta cuyo peor escenario te quiebre, comprometa tu vivienda o te saque del juego, aunque el promedio matemático parezca tentador; conservar margen de supervivencia te permite volver a elegir mañana.
          </p>
          <FormulaCard
            title="Valor Esperado (EV) + Filtro previo de Riesgo de Ruina"
            formula="EV = (P₁ × Valor₁) + (P₂ × Valor₂) + …  |  Condición: Pérdida máx. ≤ Suelo vital"
            variables={[
              { symbol: "P₁, P₂", label: "Probabilidad estimada realista de cada escenario (suman 100 %)" },
              { symbol: "Valor₁,₂", label: "Resultado neto positivo o negativo en dinero, tiempo o utilidad" },
              { symbol: "Suelo vital", label: "Límite máximo de pérdida plenamente sobrevivible sin romper tu estabilidad" },
            ]}
            example={{
              title: "Evaluar una propuesta comercial con inversión acotada",
              inputs: ["40 % éxito: +8.000 € netos", "60 % fallo: −2.000 €", "Colchón líquido disponible: 15.000 €"],
              calculation: "1) Filtro anti-ruina: 2.000 € ≤ 25 % del colchón (sobrevivible → pasa).\n2) EV = (0,40 × 8.000 €) + (0,60 × −2.000 €) = 3.200 € − 1.200 € = +2.000 €",
              result: "EV = +2.000 € con pérdida acotada y sobrevivible (asimetría favorable)",
            }}
            takeaway="Si el peor escenario te saca del juego, rechaza de plano aunque el EV sea positivo; sobrevivir precede siempre a maximizar."
            accentColor="indigo"
          />
          <EditorialTemplateCard
            title="Matriz Ponderada Multicriterio (con Veto por Línea Roja)"
            category="Comparativa objetiva"
            accentColor="indigo"
            template={`PASO 1 — VERIFICAR LÍNEAS ROJAS:
• Opción A: ¿Cumple todas las líneas rojas? [Sí / No → si es No, descartada]
• Opción B: ¿Cumple todas las líneas rojas? [Sí / No]
• Opción C: ¿Cumple todas las líneas rojas? [Sí / No]

PASO 2 — PUNTUAR DEL 1 AL 10 Y MULTIPLICAR POR PESO:
Criterio                  | Peso | Opción A (Nota × Peso) | Opción B (Nota × Peso)
--------------------------|------|------------------------|-----------------------
1. [Ej. Aprendizaje/Foco] | 40 % |  8 × 0,40 = 3,20       |  6 × 0,40 = 2,40
2. [Ej. Ingreso neto]     | 35 % |  7 × 0,35 = 2,45       |  9 × 0,35 = 3,15
3. [Ej. Conciliación]     | 25 % |  9 × 0,25 = 2,25       |  5 × 0,25 = 1,25
--------------------------|------|------------------------|-----------------------
NOTA TOTAL PONDERADA      | 100% |  7,90                  |  6,80`}
            usageTip="Si al ver el resultado sientes un rechazo visceral inesperado, revisa si olvidaste incluir un criterio importante que en realidad pesa mucho para ti."
          />
          <MythVsEvidenceCard
            title="Tratar una pérdida irreversible igual que un tropiezo recuperable"
            mythLabel="Error frecuente"
            myth="«Esta operación tiene un 80 % de probabilidades de multiplicar mi ahorro, así que pongo todo el fondo de vivienda.»"
            consequence="Un 20 % de ruina total en una sola jugada vital es matemáticamente inaceptable porque no existe segunda ronda para recuperar."
            evidenceLabel="Práctica recomendada"
            evidence="Blindar primero tu suelo vital (vivienda, fondo de emergencia, salud) y buscar asimetrías donde el peor caso sea pequeño y el techo amplio."
            explanation="El valor esperado solo funciona en tu favor cuando puedes seguir participando en la siguiente decisión."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Valora una oportunidad laboral, formativa o de proyecto usando tres escenarios (optimista, base y pesimista) verificando primero que el peor caso sea 100 % sobrevivible."
            ]}
            solutionText={`Oportunidad: Lanzar taller online piloto.\n- Peor caso (40 %): Pierdo 300 € y 15 horas; mi estabilidad intacta (cero riesgo de ruina).\n- Caso base (40 %): Recupero inversión y valido demanda real (+1.200 €).\n- Caso optimista (20 %): Línea recurrente trimestral (+4.000 €).\nConclusión: Asimetría favorable con pérdida totalmente acotada.`}
            solutionExplanation="Buscar apuestas con suelo protegido y techo abierto permite asumir iniciativa sin poner en peligro tu tranquilidad."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-09" accentColor="indigo" objective="Evaluar riesgos ponderando escenarios y descartando todo riesgo de ruina." />

          {/* CAP 10 */}
          <h2 id="experimentos-reversibles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 10. Valor de la información y pequeños experimentos baratos antes de apostar fuerte
          </h2>
          <p>
            Antes de firmar un alquiler comercial de cinco años, invertir veinte mil euros en desarrollar una plataforma compleja o renunciar a tu empleo sin red, hazte una pregunta de alto apalancamiento: <em>&ldquo;¿cómo puedo transformar esta apuesta gigante Tipo 1 en un experimento reversible barato de catorce días?&rdquo;</em>. Un pequeño contacto con la realidad produce diez veces más información fiable que seis meses de suposiciones teóricas.
          </p>
          <p>
            Evalúa también el <strong>valor real de la información adicional</strong> antes de seguir investigando: pregúntate si dedicar diez horas extra a buscar datos tiene probabilidad real de cambiar tu elección final. Cuando cada prueba pequeña te aporta evidencia conductual —un cliente reservando, un equipo probando un flujo real— y no meras opiniones, reduces incertidumbre a un coste mínimo. Si dos opciones están prácticamente empatadas y más investigación no cambiará el veredicto, el mayor retorno está en decidir rápido y aprender ejecutando.
          </p>
          <DialogueCompareCard
            title="De apuesta gigante a ciegas a experimento Tipo 2 de 14 días"
            context="Tienes una idea de servicio o negocio nuevo y dudas si dejar tu trabajo actual para construirla durante ocho meses."
            beforeLabel="Apuesta Tipo 1 sin validación real"
            beforeText={`«Renuncio el mes que viene, gasto 20.000 € en una plataforma completa durante ocho meses y confío en que funcione porque diez amigos me dijeron que les encantaría usarla.»`}
            afterLabel="Experimento barato con compromiso verificable"
            afterText={`«En las próximas dos semanas creo una página simple con 150 € de presupuesto y ofrezco el servicio de forma manual a 5 clientes reales con pre-reserva. Si pagan y repiten, entonces escalo con datos.»`}
            whyItWorks="Elimina el riesgo de ruina, sustituye cumplidos corteses por evidencia real de pago y reduce ocho meses de incertidumbre a catorce días de aprendizaje barato."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Tomar los cumplidos corteses de amigos como validación de mercado"
            mythLabel="Error frecuente"
            myth="«Les pregunté a mis amigos si comprarían mi idea y todos dijeron que es genial y que seguro la usarían.»"
            consequence="Por cortesía social casi nadie quiere desanimarte (principio de The Mom Test), llevándote a invertir meses en algo sin demanda real."
            evidenceLabel="Práctica recomendada"
            evidence="Medir conductas reales pasadas o compromisos concretos: pre-reservas pequeñas, pilotos manuales o entrevistas sobre cómo resuelven y pagan hoy ese problema."
            explanation="Una sola persona pagando o reservando tiempo real vale más que cincuenta elogios gratuitos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Toma una meta grande que te intimida probar y diseña un experimento reversible de ≤ 7 días que cueste menos de 50 € o menos de 5 horas."
            ]}
            solutionText={`Meta grande: Ofrecer mentorías de diseño web.\nExperimento de 7 días: Publicar una propuesta concreta de 3 plazas piloto a tarifa reducida, entregar la primera sesión manual y medir si los participantes recomiendan o contratan seguimiento.`}
            solutionExplanation="Probar en pequeño convierte un miedo abstracto en datos tangibles en una sola semana."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Sesgos, Riesgo y Experimentos"
            question="¿Qué secuencia protege mejor una iniciativa grande antes de comprometer recursos serios?"
            options={[
              "Evaluar segundo orden, ejecutar Pre-mortem de 15 minutos en silencio, descartar riesgo de ruina y diseñar un experimento reversible pequeño para validar en la práctica",
              "Seguir adelante por lo mucho que ya gastaste (coste hundido) preguntando solo a personas que piensan igual",
              "Apostar todo a una sola jugada aunque el peor caso suponga quiebra completa",
              "Confiar en cumplidos verbales de amigos sobre si comprarían tu idea"
            ]}
            correctIndex={0}
            explanation="Exacto: segundo orden + Pre-mortem + protección contra ruina + prueba pequeña real."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-10" accentColor="indigo" objective="Reducir incertidumbre convirtiendo apuestas grandes en pruebas pequeñas reversibles." />

          {/* CAP 11 */}
          <h2 id="regla-10-10-10" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-indigo-600 shrink-0" /> 11. Regla 10-10-10 y marco de minimización del arrepentimiento futuro
          </h2>
          <p>
            El cerebro humano sobrevalora de forma desproporcionada el alivio o la incomodidad de los próximos diez minutos: evitamos una conversación honesta, una revisión médica o un cambio de rol necesario solo para esquivar un momento breve de tensión hoy. Al mismo tiempo, ese pequeño alivio inmediato fabrica arrepentimientos pesados que duran años.
          </p>
          <p>
            La <strong>regla 10-10-10</strong> de Suzy Welch corrige esta miopía emocional proyectando cualquier decisión en tres horizontes concretos: cómo te sentirás y qué consecuencias verás en <strong>10 minutos</strong>, en <strong>10 meses</strong> y en <strong>10 años</strong>. Combinada con el marco de minimización del arrepentimiento —preguntarte desde los ochenta años qué lamentarías no haber intentado con honestidad—, alinea tus decisiones de hoy con tus valores profundos.
          </p>
          <ScenarioCompareCard
            title="Regla 10-10-10 aplicada a una conversación difícil o cambio de rol"
            subtitle="Por qué tolerar diez minutos incómodos protege los próximos años"
            accentColor="indigo"
            scenarios={[
              {
                label: "Evitar la conversación hoy",
                badge: "Alivio corto",
                tone: "rose",
                metrics: [
                  { label: "En 10 minutos", value: "Alivio inmediato por esquivarla" },
                  { label: "En 10 meses", value: "Misma frustración cronificada" },
                  { label: "En 10 años", value: "Lamento por haber callado años" },
                ],
                summary: "Cambia diez minutos de calma superficial por años de desgaste silencioso.",
              },
              {
                label: "Hablar claro con respeto hoy",
                badge: "Claridad larga",
                tone: "emerald",
                metrics: [
                  { label: "En 10 minutos", value: "Pulso alto e incomodidad breve" },
                  { label: "En 10 meses", value: "Situación encauzada o ruta nueva" },
                  { label: "En 10 años", value: "Orgullo de haber actuado con valor" },
                ],
                summary: "Invierte un trago breve de incomodidad constructiva a cambio de años de coherencia.",
              },
            ]}
            takeaway="Tu versión de dentro de cinco años casi siempre agradece la valentía serena de hoy y lamenta las decisiones dictadas solo por comodidad inmediata."
          />
          <MythVsEvidenceCard
            title="Maximizar únicamente la comodidad de los próximos 10 minutos"
            mythLabel="Error frecuente"
            myth="«Hoy no tengo ganas de pasar un mal rato hablando claro o revisando mis cuentas; ya lo haré otro mes.»"
            consequence="Permite que el sesgo del presente hipoteque tu salud, tus finanzas y tus relaciones más valiosas."
            evidenceLabel="Práctica recomendada"
            evidence="Aceptar de forma deliberada 10 minutos de incomodidad útil eligiendo desde el horizonte de 10 meses y 10 años."
            explanation="Alejar el zoom temporal devuelve proporción a las emociones momentáneas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Pasa una conversación o decisión importante que llevas semanas posponiendo por el filtro 10-10-10 en exactamente tres líneas."
            ]}
            solutionText={`Decisión: Solicitar cambio de equipo o conversación honesta sobre condiciones.\n- 10 minutos: Tensión breve y alivio inmediato al decirlo con respeto.\n- 10 meses: O bien condiciones mejoradas, o claridad total para avanzar hacia otro puesto.\n- 10 años: Satisfacción de haber cuidado mi trayectoria con criterio propio.`}
            solutionExplanation="Ver escrito el horizonte de diez meses suele disolver la parálisis de los primeros diez minutos."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-11" accentColor="indigo" objective="Equilibrar incomodidad inmediata frente a beneficios duraderos con perspectiva temporal." />

          {/* CAP 12 */}
          <h2 id="decisiones-en-equipo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 12. Decidir en equipo evitando pensamiento de grupo (voto anónimo y disenso)
          </h2>
          <p>
            Un grupo de profesionales brillantes puede producir peores decisiones que una sola persona si la reunión está mal diseñada. Cuando el directivo o la voz más segura abre la conversación declarando su preferencia, el resto del equipo se ancla y suaviza sus dudas para preservar armonía (<strong>pensamiento de grupo</strong>). Así se aprueban proyectos llenos de grietas que todo el mundo intuía en silencio.
          </p>
          <p>
            Tres mecánicas sencillas protegen la inteligencia colectiva sin caer en reuniones eternas: recoger <strong>votos o estimaciones escritas en privado</strong> durante tres minutos antes de abrir el micrófono, asignar de forma rotativa un <strong>Abogado del Diablo</strong> legitimado para señalar defectos reales del plan favorito y nombrar un <strong>Dueño Único (DRI)</strong> que escucha de verdad y decide con claridad bajo la norma de <em>disentir durante el debate y comprometerse tras la decisión</em>.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Dinámica Grupal</th>
                  <th className="p-3.5">Qué Evita</th>
                  <th className="p-3.5">Aplicación Rápida</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Voto Escrito Previo</td><td className="p-3.5">Anclaje por quien habla primero o manda más</td><td className="p-3.5">Todos escriben cifra o voto antes de compartir pantalla</td></tr>
                <tr><td className="p-3.5 font-bold">Abogado del Diablo Rotativo</td><td className="p-3.5">Falso consenso optimista</td><td className="p-3.5">Una persona asignada por turno busca defectos reales del plan</td></tr>
                <tr><td className="p-3.5 font-bold">Dueño Único (DRI)</td><td className="p-3.5">Responsabilidad difusa tras decidir</td><td className="p-3.5">Debate amplio, pero una persona nombrada firma decisión final</td></tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Conducir una decisión en equipo: jerarquía que silencia vs. disenso limpio"
            context="Un equipo de seis personas debe elegir arquitectura y fecha de lanzamiento de un producto nuevo."
            beforeLabel="Reunión dominada por el primero en hablar"
            beforeText={`Líder: «Yo veo clarísimo que debemos elegir la opción A y lanzar el día 15, ¿todos de acuerdo?»\nEquipo (en silencio incómodo): «Sí, claro, suena bien…» (nadie menciona los dos riesgos graves).`}
            afterLabel="Voto escrito previo + disenso respetuoso + DRI"
            afterText={`Líder: «Antes de que yo opine, dediquemos 3 minutos a escribir en privado nuestra opción, fecha realista y el mayor riesgo de A. Hoy Laura hace de Abogado del Diablo. Escuchamos a todos y cierro la decisión final explicando el porqué.»`}
            whyItWorks="Elimina el anclaje jerárquico, saca a la luz objeciones valiosas sin ataques personales y deja una decisión clara respaldada por todo el equipo."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Exigir consenso unánime del 100 % en cada decisión grupal"
            mythLabel="Error frecuente"
            myth="«Retocamos el plan cuatro veces para contentar hasta la última preferencia menor de ocho personas.»"
            consequence="Genera soluciones híbridas incoherentes, alarga semanas la ejecución y diluye la responsabilidad cuando algo falla."
            evidenceLabel="Práctica recomendada"
            evidence="Garantizar voz real a todas las objeciones críticas antes de decidir y dejar que un responsable único (DRI) elija explicando sus razones con transparencia."
            explanation="Las personas aceptan con madurez una decisión distinta a su favorita cuando comprueban que sus argumentos fueron escuchados en serio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "En la próxima estimación de tiempos o votación de tu equipo, pide que cada persona escriba su cifra en privado en el chat y la envíen todos simultáneamente a la cuenta de tres."
            ]}
            solutionText={`Mecánica '3-2-1 enviar': En 30 segundos afloran rangos honestos (por ejemplo de 2 a 6 semanas) que permiten conversar sobre los riesgos ocultos detrás de la estimación más larga.`}
            solutionExplanation="Un ajuste de medio minuto multiplica la independencia de juicio de toda la reunión."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-12" accentColor="indigo" objective="Recoger criterio independiente grupal evitando conformismo o parálisis por consenso." />

          {/* CAP 13 */}
          <h2 id="diario-de-decisiones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> 13. Diario de decisiones: cómo calibrar tu juicio seis meses después
          </h2>
          <p>
            Nuestra memoria no es una cámara de vídeo sino un editor creativo que reescribe el pasado para hacernos quedar coherentes: cuando algo sale mal afirmamos &ldquo;yo ya sabía que esto iba a fallar&rdquo;, y cuando sale bien olvidamos las dudas enormes que teníamos aquel día (<strong>sesgo retrospectivo</strong>). Sin un registro fechado previo al desenlace, resulta casi imposible mejorar la precisión de tu juicio.
          </p>
          <p>
            Un <strong>Diario de Decisiones</strong> ligero no se usa para trivialidades: basta registrar las 5 a 10 decisiones más relevantes del año en cinco minutos exactos justo cuando las tomas —contexto físico, decisión elegida, alternativas descartadas, probabilidad estimada de éxito y una cita en calendario a seis meses—. Anotar explícitamente tu grado de confianza en porcentaje convierte el aprendizaje en un hábito medible: si tus predicciones del 90 % solo se cumplen la mitad de las veces, descubres un sesgo de exceso de confianza fácil de corregir. Releer tus propias palabras medio año después revela con nitidez dónde sobreestimas tus probabilidades y dónde tus criterios aciertan.
          </p>
          <EditorialTemplateCard
            title="Ficha de Diario de Decisiones (5 Campos en 4 Minutos)"
            category="Calibración a 6 meses"
            accentColor="indigo"
            template={`FECHA: [DD/MM/AAAA]   TIPO: [Tipo 1 / Tipo 2 relevante]
1. CONTEXTO Y ESTADO FÍSICO (HALT):
   [Ej. Descansado tras dormir 7,5 h, sin prisa extrema ni enfado]

2. DECISIÓN TOMADA:
   [Ej. Rechazar cliente grande incompatible con margen y foco actual]

3. ALTERNATIVAS DESCARTADAS (≥ 2):
   - [Ej. Aceptar con tarifa rebajada]
   - [Ej. Subcontratar toda la ejecución asumiendo riesgo de calidad]

4. QUÉ ESPERO QUE OCURRA Y PROBABILIDAD ESTIMADA:
   [Ej. 75 % de mantener caja sana y captar 2 clientes mejor alineados en 6 meses]

5. AUDITORÍA AGENDADA PARA: [FECHA + 6 MESES]
   • Resultado real observado: [Rellenar dentro de 6 meses]
   • ¿Falló el proceso o fue varianza? [Rellenar dentro de 6 meses]`}
            usageTip="Anota la entrada siempre ANTES de conocer el resultado y añade un recordatorio automático en tu calendario a 180 días."
          />
          <MythVsEvidenceCard
            title="Analizar por qué decidiste algo únicamente después de conocer el resultado"
            mythLabel="Error frecuente"
            myth="«No hace falta apuntar nada; cuando pasen seis meses ya me acordaré de por qué tomé esa decisión.»"
            consequence="El sesgo retrospectivo borra tus dudas reales y te impide comprobar si tus estimaciones de riesgo son sistemáticamente optimistas o pesimistas."
            evidenceLabel="Práctica recomendada"
            evidence="Escribir cinco líneas fechadas en el instante exacto de decidir y contrastarlas seis meses después contra los hechos reales."
            explanation="Medir tus predicciones previas es el único gimnasio objetivo para afinar el buen juicio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Registra hoy tu decisión más importante de este mes usando los 5 campos anteriores y crea ahora mismo el recordatorio en tu calendario para revisarla dentro de 6 meses."
            ]}
            solutionText={`Entrada de hoy guardada en mi cuaderno o carpeta 'Decisiones 2026'.\nRecordatorio en calendario: «Auditar decisión de [tema] — leer ficha original de 5 líneas antes de opinar.»`}
            solutionExplanation="Sin retroalimentación escrita y fechada, acumulamos años de experiencia sin mejorar necesariamente la calibración."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-13" accentColor="indigo" objective="Calibrar precisión de juicio mediante registro fechado y revisión diferida." />

          {/* CAP 14 */}
          <h2 id="intuicion-vs-checklist" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600 shrink-0" /> 14. Cuándo confiar en intuición experta y cuándo exigir checklist analítico
          </h2>
          <p>
            El debate simplista entre &ldquo;hacer caso a tu instinto&rdquo; y &ldquo;meterlo todo en una hoja de cálculo&rdquo; ignora una conclusión célebre a la que llegaron juntos Daniel Kahneman y Gary Klein tras años de debate científico. La intuición humana no es magia: es reconocimiento rápido de patrones aprendido mediante experiencia repetida.
          </p>
          <p>
            Por eso la intuición experta es extraordinariamente fiable cuando coinciden dos condiciones: un <strong>entorno con regularidades estables</strong> y <strong>años de práctica con retroalimentación rápida e inequívoca</strong> (como un bombero veterano leyendo humo, un médico en urgencias comunes o un ajedrecista). En cambio, en entornos impredecibles, inversiones nuevas, contrataciones breves o proyectos inéditos, la &ldquo;corazonada&rdquo; suele ser sesgo disfrazado y un simple checklist estructurado de cinco puntos supera incluso a expertos muy seguros de sí mismos.
          </p>
          <ScenarioCompareCard
            title="Mapa de Kahneman y Klein: cuándo sirve la intuición y cuándo manda el checklist"
            subtitle="Elige la herramienta adecuada según la previsibilidad del entorno"
            accentColor="indigo"
            scenarios={[
              {
                label: "Intuición experta fiable",
                badge: "Entorno regular",
                tone: "emerald",
                metrics: [
                  { label: "Reglas del entorno", value: "Estables y repetidas" },
                  { label: "Feedback histórico", value: "Rápido e inequívoco" },
                  { label: "Ejemplos reales", value: "Oficio técnico, emergencias, ajedrez" },
                ],
                summary: "Tu patrón entrenado detecta señales sutiles en segundos; aun así contrasta si es Tipo 1.",
              },
              {
                label: "Checklist y rúbrica obligatorios",
                badge: "Entorno incierto",
                tone: "indigo",
                metrics: [
                  { label: "Reglas del entorno", value: "Volátiles o poco repetidas" },
                  { label: "Feedback histórico", value: "Lento, ruidoso o escaso" },
                  { label: "Ejemplos reales", value: "Entrevistas, bolsa, socios, lanzamientos" },
                ],
                summary: "Usa criterios ponderados, mismas preguntas para todos y verificación paso a paso.",
              },
            ]}
            takeaway="Igual que los pilotos con veinte años de vuelo usan checklist antes de despegar, la humildad operativa previene errores tontos bajo cansancio."
          />
          <MythVsEvidenceCard
            title="Confiar en «buenas vibras» en entrevistas breves o elecciones de socios"
            mythLabel="Error frecuente"
            myth="«En los primeros tres minutos de charla me transmitió mucha confianza; contratado sin prueba práctica ni referencias.»"
            consequence="La primera impresión social mide afinidad conversacional y similitud contigo, no desempeño real ni fiabilidad tras seis meses."
            evidenceLabel="Práctica recomendada"
            evidence="Aplicar una rúbrica estructurada con las mismas preguntas clave, una prueba práctica acotada y verificación real de referencias para todos los candidatos."
            explanation="Los checklists no sustituyen tu criterio humano: protegen tu criterio contra olvidos, prisas y sesgo de simpatía."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Redacta un mini-checklist de 5 puntos irrenunciables para una decisión que repites varias veces al año (contratar proveedor, publicar cambio importante o revisar contrato)."
            ]}
            solutionText={`Mini-checklist antes de contratar un proveedor externo:\n1. Alcance y entregables escritos sin ambigüedades.\n2. Dos referencias verificadas de clientes similares.\n3. Plazos con hitos intermedios visibles.\n4. Propiedad intelectual y cláusula de salida claras.\n5. Pago vinculado a entrega verificada, nunca 100 % por adelantado.`}
            solutionExplanation="Un checklist breve reutilizable ahorra errores repetitivos sin añadir burocracia pesada."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Calibración, Equipos e Intuición"
            question="¿Qué condiciones deben cumplirse para poder fiarse principalmente de una corazonada intuitiva sin checklist estructurado?"
            options={[
              "Un entorno con regularidades repetidas donde has acumulado práctica prolongada con retroalimentación rápida e inequívoca (ej. oficio repetido), no entornos inciertos nuevos",
              "Cuando sientes muchísima prisa o hambre por cerrar una negociación",
              "En entrevistas de 10 minutos para evaluar desconocidos",
              "Cuando todo el equipo coincide inmediatamente sin haber votado en privado"
            ]}
            correctIndex={0}
            explanation="Correcto: la intuición experta requiere entorno estable y años de feedback directo."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-14" accentColor="indigo" objective="Elegir adecuadamente cuándo apoyarte en intuición experta y cuándo en checklists." />

          {/* CAP 15 */}
          <h2 id="sistema-decisiones-anual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-indigo-600 shrink-0" /> 15. Tu sistema personal anual para decidir rápido lo menor y despacio lo clave
          </h2>
          <p>
            Una buena arquitectura de decisiones no consiste en vivir analizando menús ni rellenando matrices para comprar café. Consiste exactamente en lo contrario: automatizar y acelerar el 90 % de las decisiones triviales y reversibles para conservar intacta tu energía mental para las cinco o seis decisiones Tipo 1 que de verdad moldean tu año.
          </p>
          <p>
            El broche de seguridad que protege todo el sistema es la higiene fisiológica antes de confirmar compromisos serios, resumida en la regla <strong>HALT</strong>: nunca cierres una decisión irreversible cuando tienes <strong>Hambre</strong>, <strong>Enfado (Anger)</strong>, <strong>Soledad/presión aislada</strong> o <strong>Cansancio (Tired)</strong>. Dormir una noche completa sobre una decisión Tipo 1 y revisarla por la mañana descansado mejora drásticamente la calidad de tu criterio sin costarte un solo euro.
          </p>
          <InteractiveChecklistCard
            storageKey="decisiones-higiene-halt"
            title="Guardián HALT y Sistema en 4 Reglas antes de confirmar una decisión Tipo 1"
            subtitle="Pasa esta verificación final antes de firmar, aceptar o enviar una respuesta difícil"
            accentColor="indigo"
            items={[
              { id: "halt-1", label: "Higiene HALT verificada: sin hambre, ira alta ni cansancio extremo", detail: "Si son más de las 21:00 o estás alterado, pospón la confirmación hasta mañana descansado.", tag: "HALT" },
              { id: "halt-2", label: "Clasificación clara: trivial (< 3 min), Tipo 2 (70 % datos) o Tipo 1 (protocolo)", detail: "Asegura velocidad proporcional al coste real de revertir la decisión.", tag: "Tipo 1/2" },
              { id: "halt-3", label: "Mínimo 3 opciones reales evaluadas contra criterios y líneas rojas en frío", detail: "Confirma que escapaste de falsos dilemas binarios y no moviste tus límites en caliente.", tag: "Criterios" },
              { id: "halt-4", label: "Pre-mortem, segundo orden y filtro anti-ruina revisados", detail: "El peor escenario es sobrevivible y los riesgos principales tienen control preventivo.", tag: "Riesgo" },
              { id: "halt-5", label: "Una noche de sueño encima + entrada de 5 líneas en el Diario de Decisiones", detail: "Agenda la revisión a 6 meses para calibrar tu juicio con hechos reales.", tag: "Diario" },
            ]}
          />
          <MythVsEvidenceCard
            title="Firmar compromisos importantes agotado a última hora de la noche o enfadado"
            mythLabel="Error frecuente"
            myth="«A las 23:30, furioso tras una mala jornada, escribo la carta de renuncia o confirmo una compra impulsiva cara.»"
            consequence="El agotamiento y la activación emocional apagan el pensamiento de segundo orden y multiplican decisiones impulsivas difíciles de deshacer."
            evidenceLabel="Práctica recomendada"
            evidence="Imponer la regla inamovible de dormir una noche completa antes de enviar o firmar cualquier decisión Tipo 1."
            explanation="Ninguna decisión realmente buena desaparece por dormir ocho horas y revisarla con la cabeza despejada a las 09:00."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Adopta desde hoy la regla personal de «mañana por la mañana descansado» para toda decisión Tipo 1 y abre el documento o cuaderno donde guardarás tu Diario de Decisiones este año."
            ]}
            solutionText={`Regla personal instalada:\n- Trivialidades → < 3 min.\n- Tipo 2 → decidir hoy al 70 % con revisión en 3 semanas.\n- Tipo 1 → filtro HALT + noche de sueño + 5 líneas en Diario de Decisiones.`}
            solutionExplanation="Tener un proceso claro aporta serenidad operativa incluso en años llenos de incertidumbre externa."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Arquitectura Integral"
            question="¿Cuál es el resumen operativo más exacto de una buena arquitectura personal de decisiones?"
            options={[
              "Automatizar trivialidades, mover rápido pruebas reversibles Tipo 2, blindar decisiones críticas Tipo 1 con criterios previos, Pre-mortem y diario, y nunca decidir importante agotado o enfadado",
              "Analizar con tabla ponderada hasta qué desayuno tomar cada mañana",
              "Decidir solo mirando cómo resultaron los últimos casos por suerte",
              "Mantener proyectos fallidos indefinidamente para no perder lo invertido"
            ]}
            correctIndex={0}
            explanation="Correcto: velocidad proporcional a la reversibilidad + protección contra sesgos y agotamiento."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-15" accentColor="indigo" objective="Integrar velocidad en lo reversible y rigor calmado en decisiones críticas." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 6 Modelos y Plantillas de Toma de Decisiones
          </h2>
          <p className="text-slate-600 mb-8">
            Hojas de trabajo y modelos copiables para clasificar puertas Tipo 1/2, mantener un diario calibrado a seis meses, puntuar matrices ponderadas con veto, ejecutar Pre-mortem, evaluar Valor Esperado y aplicar el guardián HALT.
          </p>

          <EditorialTemplateCard
            title="1. Enrutador de Puertas Tipo 1 vs. Tipo 2 con Presupuesto de Tiempo"
            category="Nivel: Principiante • Clasificación"
            accentColor="indigo"
            template={`DECISIÓN A EVALUAR: [Describe en una línea]

1. ¿Se puede revertir en ≤ 30 días sin daño serio?           [Sí / No]
2. ¿La pérdida máxima posible es plenamente asumible hoy?    [Sí / No]

RUTA ASIGNADA:
• Ambas SÍ → PUERTA TIPO 2 (Reversible)
  - Presupuesto de análisis: ≤ 45 minutos.
  - Umbral de acción: ~70 % de datos y medir en 2–3 semanas.

• Alguna NO → PUERTA TIPO 1 (Irreversible / Crítica)
  - Presupuesto de análisis: Varios días + 1 noche de descanso.
  - Protocolo: Líneas rojas en frío → ≥ 3 opciones → Pre-mortem → Segunda opinión → Diario.`}
            usageTip="Aplica este filtro en 60 segundos cada vez que te sientas atascado; descubrirás que la mayoría de bloqueos eran puertas Tipo 2."
          />

          <EditorialTemplateCard
            title="2. Plantilla de Diario de Decisiones (Calibración a 6 Meses)"
            category="Nivel: Principiante • Calibración"
            accentColor="indigo"
            template={`FECHA: [DD/MM/AAAA]
ESTADO HALT: [Ej. Descansado y sereno tras dormir 7,5 h]

DECISIÓN TOMADA:
[Ej. Actualizar tarifas de servicios y acotar entregas semanales]

ALTERNATIVAS CONSIDERADAS (≥ 3):
1. [Mantener precios actuales]
2. [Subir 25 % manteniendo alcance]
3. [Subir 15 % con paquete anual cerrado]

RIESGO PRINCIPAL (PRE-MORTEM) Y MITIGACIÓN:
[Ej. Baja temporal de consultas en enero → mitigado con colchón de 4 meses]

EXPECTATIVA Y PROBABILIDAD: [Ej. 75 % de mantener o subir facturación neta]
FECHA DE AUDITORÍA (+6 MESES): [DD/MM/AAAA]`}
            usageTip="Guarda todas tus fichas en una sola carpeta o cuaderno numerado; releer diez entradas al año afina tu criterio más que cualquier teoría."
          />

          <EditorialTemplateCard
            title="3. Matriz Ponderada Multicriterio (con Veto por Línea Roja)"
            category="Nivel: Intermedio • Evaluación"
            accentColor="indigo"
            template={`LÍNEAS ROJAS (veto inmediato si falla):
- [Línea roja 1: __________________________________]
- [Línea roja 2: __________________________________]

CRITERIOS Y PESOS (total = 100 %):
1. [Criterio 1] → Peso: [40 %]
2. [Criterio 2] → Peso: [35 %]
3. [Criterio 3] → Peso: [25 %]

PUNTUACIÓN (escala 1–10):
• Opción A: (Nota1 × 0,40) + (Nota2 × 0,35) + (Nota3 × 0,25) = [Total A]
• Opción B: (Nota1 × 0,40) + (Nota2 × 0,35) + (Nota3 × 0,25) = [Total B]
• Opción C: (Nota1 × 0,40) + (Nota2 × 0,35) + (Nota3 × 0,25) = [Total C]

GANADORA Y REVISIÓN: [Opción con mayor nota que cumplió todas las líneas rojas]`}
            usageTip="Redacta siempre los pesos antes de empezar a puntuar para no inclinar los porcentajes hacia tu opción preferida."
          />

          <EditorialTemplateCard
            title="4. Lienzo de Análisis Pre-Mortem de 15 Minutos"
            category="Nivel: Intermedio • Prevención"
            accentColor="indigo"
            template={`PROYECTO: [Ej. Migración de tienda online en Q1]
HIPÓTESIS DE FRACASO (+6 MESES): «En junio perdimos pedidos y soporte colapsó.»

TOP 3 CAUSAS MÁS PROBABLES:
1. [Ej. No probar pasarela de pago en móvil real antes del lanzamiento]
2. [Ej. Falta de aviso previo claro a clientes habituales]
3. [Ej. Ausencia de plan de vuelta atrás rápido si falla algo crítico]

CONTROLES PREVENTIVOS INSTALADOS HOY:
1. [Checklist de compra real en móvil previo al cambio]
2. [Correo claro de aviso 7 días antes con guía rápida]
3. [Plan de reversión probado de ≤ 5 minutos]`}
            usageTip="Úsalo tanto en equipo (con 5 minutos de escritura silenciosa) como en decisiones personales importantes."
          />

          <EditorialTemplateCard
            title="5. Evaluador de Valor Esperado + Filtro Anti-Ruina"
            category="Nivel: Intermedio • Riesgo"
            accentColor="indigo"
            template={`APUESTA U OPORTUNIDAD: [Ej. Inversión en equipo / campaña / proyecto]

PASO 1 — FILTRO ANTI-RUINA (obligatorio antes de calcular EV):
• Patrimonio líquido / colchón disponible: [Ej. 12.000 €]
• Pérdida máxima en el peor escenario:     [Ej. 1.500 €]
• ¿La pérdida supera el 25 % de tu colchón o compromete gastos vitales?
  → Si es SÍ: RECHAZAR O REDUCIR TAMAÑO (no pasar al Paso 2).

PASO 2 — CÁLCULO DE VALOR ESPERADO (EV):
• Escenario positivo: [55 %] × [+6.000 €] = [+3.300 €]
• Escenario negativo: [45 %] × [−1.500 €] = [−675 €]
• EV NETO = +3.300 € − 675 € = +2.625 € (favorable y sobrevivible)`}
            usageTip="Sé conservador con la probabilidad de éxito y realista con el peor escenario; así tus estimaciones resistirán sorpresas."
          />

          <EditorialTemplateCard
            title="6. Guardián HALT previo a Confirmar Decisiones Tipo 1"
            category="Nivel: Intermedio-Avanzado • Higiene"
            accentColor="indigo"
            template={`VERIFICACIÓN ANTES DE FIRMAR, ENVIAR O COMPROMETERME:

[ ] H (Hambre / desgaste físico): ¿He comido y estoy físicamente estable?
[ ] A (Anger / enfado o euforia): ¿Estoy decidiendo en calma y no en caliente?
[ ] L (Lonely / aislamiento):     ¿He contrastado al menos con una perspectiva externa?
[ ] T (Tired / cansancio):        ¿He dormido una noche completa sobre esta decisión?

REGLA BINARIA:
• Si falla cualquiera de las cuatro → POSPONER hasta mañana por la mañana descansado.
• Si pasan las cuatro → Revisar criterios en frío y confirmar con tranquilidad.`}
            usageTip="Imprime o guarda esta ficha en tu teléfono: evitará la gran mayoría de decisiones impulsivas de las que uno se arrepiente al día siguiente."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> Glosario de Arquitectura de Decisiones (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="indigo" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600 shrink-0" /> Preguntas Frecuentes sobre Toma de Decisiones
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-indigo-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Lecturas clásicas sobre juicio, probabilidad y sesgos</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://hbr.org/2007/09/performing-a-project-premortem" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Harvard Business Review (Gary Klein) — Performing a Project Premortem <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://fs.blog/smart-decisions/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Farnam Street — Modelos mentales y decisiones de segundo orden <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://nobelprize.org/prizes/economic-sciences/2002/kahneman/facts/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Nobel Prize — Investigación de Daniel Kahneman sobre juicio bajo incertidumbre <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Conecta tu arquitectura decisoria con serenidad y finanzas:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/estoicismo-practico" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Estoicismo Práctico
                </Link>
                <Link href="/guias/planificacion-financiera-asimetrica" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-700 bg-indigo-100 hover:bg-indigo-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Planificación Asimétrica
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-05-18" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="arquitectura-decisiones" category="crecimiento" />
      </main>
    </div>
  );
}
