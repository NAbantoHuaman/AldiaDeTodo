import Link from 'next/link';
import Image from 'next/image';
import {
  Layers, ChevronLeft, BookOpen, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Target, Compass, Brain, Activity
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
      <script type="application/ld+json" dangerouslySetHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetHTML={{ __html: JSON.stringify(faqSchema) }} />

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
            <strong>Introducción:</strong> Como explicó la jugadora y autora Annie Duke, el mundo real mezcla calidad de decisión con azar. Si apuestas todo tu ahorro a una sola acción volátil y por pura suerte sube, no fuiste un genio financiero: tuviste suerte con un mal proceso. Evaluar decisiones solo por su desenlace final (<strong>Resulting</strong>) distorsiona todo aprendizaje futuro.
          </p>
          <CodeBlock
            code={`// Matriz de Annie Duke: Proceso vs Resultado
const matrizProcesoResultado = {
  buenProceso_buenResultado: "Merecido (reforzar metodo)",
  buenProceso_malResultado: "Mala suerte / varianza normal (NO tirar un buen proceso por panico)",
  malProceso_buenResultado: "Peligro oculto: suerte tonta creando falsa confianza",
  malProceso_malResultado: "Leccion clara necesaria"
};
console.log(matrizProcesoResultado.malProceso_buenResultado);`}
            language="javascript"
            title="matriz_proceso_vs_resultado.js"
          />
          <CodeBlock
            code={`// Como auditar una decision sin sesgo retrospectivo
const auditoriaHonesta = "¿Que informacion real tenia disponible en aquel momento y que probabilidades contemplaba?";
console.log(auditoriaHonesta);`}
            language="javascript"
            title="evitar_resulting.js"
          />
          <MistakeCard
            title="Cambiar una estrategia sólida al primer mes negativo por confundir varianza con fallo estructural"
            language="bash"
            wrongCode={`# Abandonar diversificacion indexada o dieta saludable tras 2 semanas con resultado plano`}
            errorText="Reaccionar al ruido corto destruye estrategias buenas a largo plazo."
            fixedCode={`# Revisar si fallo la ejecucion o fue solo azar temporal dentro del rango esperado`}
            explanation="El buen proceso gana cuando se repite muchas veces, no necesariamente en un solo tiro."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Recuerda una buena decisión que salió mal hace meses y un descuido tuyo que salió bien por pura casualidad; sepáralos con honestidad hoy."
            ]}
            solutionCode={`// Reconocer donde tuviste pura suerte te vuelve muchisimo mas prudente cuando tomes la proxima apuesta.`}
            language="javascript"
            solutionExplanation="Humildad estadística mejora cada decisión futura."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-01" accentColor="indigo" objective="Separar calidad de tu proceso decisorio de la varianza del resultado final." />

          {/* CAP 02 */}
          <h2 id="reversibles-vs-irreversibles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 2. Puertas reversibles (Tipo 2) frente a decisiones irreversibles (Tipo 1)
          </h2>
          <p>
            <strong>Introducción:</strong> Tratar todas las decisiones con el mismo protocolo lento asfixia tu agenda. Muchas elecciones cotidianas son <strong>puertas de dos sentidos (Tipo 2)</strong>: si pruebas y no encaja, vuelves atrás en días con mínimo coste. Reservar el análisis lento y profundo exclusivamente para puertas de un solo sentido (Tipo 1) multiplica agilidad y seguridad.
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
          <CodeBlock
            code={`// Clasificador automatico de puerta Tipo 1 vs Tipo 2
function clasificarDecision(costoDeshacerAlto, tiempoRevertirMeses) {
  if (costoDeshacerAlto || tiempoRevertirMeses >= 6) {
    return "TIPO 1: Analisis lento, Pre-mortem y revision externa";
  }
  return "TIPO 2: Decidir rapido al 70% de informacion y revisar en 2 semanas";
}
console.log(clasificarDecision(false, 0.5));`}
            language="javascript"
            title="puertas_tipo_1_vs_2.js"
            output="TIPO 2: Decidir rapido al 70% de informacion y revisar en 2 semanas"
          />
          <CodeBlock
            code={`// Regla del 70 % de informacion en decisiones Tipo 2
const regla70 = "Si esperas tener el 95 % de certeza en una decision reversible, ya llegaste demasiado tarde.";
console.log(regla70);`}
            language="javascript"
            title="regla_70_por_ciento.js"
          />
          <MistakeCard
            title="Aplicar comités lentos de dos meses a una prueba de diseño reversible de cien euros"
            language="bash"
            wrongCode={`# Tres reuniones directivas para decidir el color de un boton o una suscripcion de 15 $/mes`}
            errorText="Desperdicia más dinero en salarios de reunión que el coste total de probar la opción en vivo."
            fixedCode={`# Delegar decisiones Tipo 2 con fecha de revision a las 3 semanas`}
            explanation="Reservar calma pesada para lo que de verdad cuesta deshacer."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Toma tres decisiones que tienes paradas esta semana y etiqueta cada una explícitamente como Tipo 1 o Tipo 2; resuelve hoy mismo las Tipo 2."
            ]}
            solutionCode={`// Destrabar hoy las puertas reversibles despeja mentalmente toda la semana para pensar tranquilo en la Tipo 1.`}
            language="javascript"
            solutionExplanation="Clasificar antes de analizar ahorra horas cada semana."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-02" accentColor="indigo" objective="Distinguir decisiones reversibles rápidas de compromisos críticos irreversibles." />

          {/* CAP 03 */}
          <h2 id="paralisis-por-analisis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 3. Superar la parálisis por análisis fijando presupuestos de tiempo
          </h2>
          <p>
            <strong>Introducción:</strong> Recopilar catorce pestañas de reseñas para comprar unos auriculares o mirar treinta pisos sin ofertar nunca oculta miedo a elegir bajo forma de "prudencia". Fijar de antemano un presupuesto máximo de tiempo y aplicar <strong>satisfacción suficiente (satisficing)</strong> en temas menores rompe la parálisis.
          </p>
          <CodeBlock
            code={`// Presupuesto maximo de tiempo de analisis segun impacto
function presupuestoTiempoAnalisis(impactoAnualEuros) {
  if (impactoAnualEuros < 200) return "Maximo 15 minutos -> elegir primera opcion decente";
  if (impactoAnualEuros < 2000) return "Maximo 2 horas + 1 noche de sueño";
  return "Plan completo: criterios ponderados + Pre-mortem + consulta";
}
console.log(presupuestoTiempoAnalisis(120));`}
            language="javascript"
            title="presupuesto_tiempo_decision.js"
            output="Maximo 15 minutos -> elegir primera opcion decente"
          />
          <CodeBlock
            code={`// Estrategia de parada optima: 37 % explorar -> elegir siguiente mejor (secretaria)
const paradaPractica = "En compras o alquileres: revisa las primeras 3-4 opciones para calibrar mercado y elige la primera siguiente que supere a todas.";
console.log(paradaPractica);`}
            language="javascript"
            title="calibrar_y_elegir.js"
          />
          <MistakeCard
            title="No decidir nunca asumiendo que esperar no es ya una decisión implícita"
            language="bash"
            wrongCode={`# Dejar pasar seis meses sin subir tarifas o sin pedir revision medica por "seguir pensandolo"`}
            errorText="No elegir es elegir activamente mantener la situación actual con todo su coste acumulado."
            fixedCode={`# Poner fecha limite inamovible de decision en calendario: "Si al viernes 12:00 no hay mejor dato, ejecuto opcion A"`}
            explanation="Toda demora tiene un precio oculto; hazlo explícito."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Elige una compra o decisión menor pendiente hace días, dale exactamente 15 minutos en temporizador y ciérrala hoy cuando cumpla tus tres requisitos mínimos."
            ]}
            solutionCode={`// Descubriras que el alivio de cerrar supera con creces la hipotetica diferencia del 2 % entre la opcion 1 y 2.`}
            language="javascript"
            solutionExplanation="Cuidar tiempo es cuidar el recurso más escaso."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-03" accentColor="indigo" objective="Acotar duración de análisis con criterios de suficiencia frente a perfeccionismo." />

          {/* CAP 04 */}
          <h2 id="encuadre-sin-dilemas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-indigo-600 shrink-0" /> 4. Encuadre del problema: escapar de falsos dilemas binarios (&apos;o A o B&apos;)
          </h2>
          <p>
            <strong>Introducción:</strong> Las investigaciones sobre decisiones ejecutivas de Paul Nutt muestran que los dilemas formulados como "¿hacemos A o hacemos B?" fallan más de la mitad de las veces porque ocultan una tercera o cuarta vía mucho mejor ("¿y cómo conseguimos X sin perder Y?").
          </p>
          <CodeBlock
            code={`// Test para escapar de falsos dilemas binarios (Chip y Dan Heath)
const testDesaparicion = {
  dilemaOriginal: "¿Acepto trabajo mal pagado O sigo en paro?",
  preguntaAbierta: "Si ambas opciones estuvieran prohibidas esta tarde, ¿que tercera y cuarta via crearia?",
  nuevasVias: ["Negociar jornada parcial mientras busco", "Ofrecer proyecto piloto freelance de 3 semanas"]
};
console.log(testDesaparicion.nuevasVias);`}
            language="javascript"
            title="test_desaparicion_opciones.js"
          />
          <CodeBlock
            code={`// Combinar 'Y' en lugar de 'O' cuando sea posible
const mentalidadY = "En lugar de elegir entre velocidad O calidad minima, ¿como acotamos alcance para entregar calidad a tiempo?";
console.log(mentalidadY);`}
            language="javascript"
            title="preguntas_integradoras.js"
          />
          <MistakeCard
            title="Aceptar la primera forma en que alguien te presenta una disyuntiva cerrada"
            language="bash"
            wrongCode={`# "¿Prefieres pagar horas extra caras O entregar tarde al cliente?"`}
            errorText="Acepta como inamovibles restricciones artificiales que quizás sí eran negociables."
            fixedCode={`# Cuestionar el marco: "¿Que parte es vital para el cliente el viernes y que modulo puede ir en fase 2 la semana que viene?"`}
            explanation="El mayor salto de calidad está casi siempre en reformular mejor la pregunta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Toma un dilema actual de tu vida ('o hago esto o hago lo otro') y oblígate a inventar al menos dos opciones intermedias o híbridas distintas."
            ]}
            solutionCode={`// Encontrar una tercera via suele disolver tensiones que parecian irresolubles en formato blanco o negro.`}
            language="javascript"
            solutionExplanation="Ampliar el menú de opciones antes de votar es clave."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-04" accentColor="indigo" objective="Romper falsos dilemas generando alternativas híbridas antes de elegir." />

          {/* CAP 05 */}
          <h2 id="criterios-antes-opciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 5. Definir tus criterios explícitos antes de enamorarte de una opción
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando miras primero pisos, coches o candidatos sin haber escrito qué tres requisitos son irrenunciables, el cerebro se deja seducir por un detalle llamativo (cocina bonita, carisma en entrevista) y reescribe las reglas a posteriori para justificar lo que ya desea emocionalmente.
          </p>
          <CodeBlock
            code={`// Fijar criterios y lineas rojas ANTES de mirar candidatos
const criteriosPrevios = {
  lineasRojas: ["Presupuesto mensual <= 900 EUR", "Distancia transporte <= 35 min"],
  criteriosPonderados: [
    { nombre: "Luz y silencio", peso: 0.4 },
    { nombre: "Estado cocina/baño", peso: 0.35 },
    { nombre: "Zona comercial", peso: 0.25 }
  ]
};
console.log("Lineas rojas:", criteriosPrevios.lineasRojas.length);`}
            language="javascript"
            title="criterios_antes_candidatos.js"
            output="Lineas rojas: 2"
          />
          <CodeBlock
            code={`// Regla del veto inmediato en lineas rojas
function cumpleMinimos(piso) {
  return piso.alquiler <= 900 && piso.minutosTransporte <= 35;
}
console.log("Piso caro muy bonito pasa filtro:", cumpleMinimos({ alquiler: 1150, minutosTransporte: 20 }));`}
            language="javascript"
            title="veto_lineas_rojas.js"
            output="Piso caro muy bonito pasa filtro: false"
          />
          <MistakeCard
            title="Ir subiendo tus límites ('solo son 200 euros más al mes') después de ver una opción vistosa"
            language="bash"
            wrongCode={`# Cambiar la regla de presupuesto despues de enamorarte de la vista del piso`}
            errorText="Anula por completo el propósito protector de fijar límites en frío."
            fixedCode={`# Si una opcion rompe una linea roja escrita antes en calma, queda descartada automaticamente`}
            explanation="Decidir reglas en frío protege a tu versión futura de caprichos en caliente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Antes de tu próxima decisión de compra importante, alquiler o cambio laboral, escribe exactamente 2 líneas rojas de veto y 3 criterios ordenados por peso."
            ]}
            solutionCode={`// Hacer esto en cinco minutos ahorra meses de arrepentimiento financiero o laboral.`}
            language="javascript"
            solutionExplanation="Los criterios escritos son tu ancla contra el marketing y el impulso."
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
            <strong>Introducción:</strong> Conocer sesgos cognitivos de memoria no evita caer en ellos —hasta premios Nobel de economía los padecen cuando deciden deprisa—. La única defensa útil son <strong>preguntas de verificación externa</strong> aplicadas justo antes de decidir.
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
                <tr><td className="p-3.5 font-bold">Coste Hundido</td><td className="p-3.5">Seguir en proyecto roto por lo ya gastado</td><td className="p-3.5">"Si hoy empezara de cero, ¿invertiría aquí?"</td></tr>
                <tr><td className="p-3.5 font-bold">Confirmación</td><td className="p-3.5">Buscar solo datos a favor de tu favorita</td><td className="p-3.5">"¿Qué dato demostraría que estoy equivocado?"</td></tr>
                <tr><td className="p-3.5 font-bold">Anclaje</td><td className="p-3.5">Quedar fijado a primer precio o cifra vista</td><td className="p-3.5">"¿Qué dice referencia externa de mercado?"</td></tr>
                <tr><td className="p-3.5 font-bold">Aversión a Pérdida</td><td className="p-3.5">Evitar un cambio bueno por miedo doble al fallo</td><td className="p-3.5">"¿Qué pierdo seguro si no cambio en 1 año?"</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Test limpio de Coste Hundido ("Pregunta del Sucesor")
function testCosteHundido(siEntrariaDeCeroHoy) {
  return siEntrariaDeCeroHoy ? "Continuar con inversion fresca" : "Cortar perdidas hoy: lo pasado ya no vuelve";
}
console.log(testCosteHundido(false));`}
            language="javascript"
            title="antidoto_coste_hundido.js"
            output="Cortar perdidas hoy: lo pasado ya no vuelve"
          />
          <CodeBlock
            code={`// Regla de desconfirmacion activa (Consider the Opposite)
const preguntaDesconfirmacion = "Antes de aprobar la opcion favorita, redacta 3 razones solidas por las que podria fracasar.";
console.log(preguntaDesconfirmacion);`}
            language="javascript"
            title="considerar_el_opuesto.js"
          />
          <MistakeCard
            title="Preguntar a un amigo que piensa igual que tú para validar una decisión arriesgada"
            language="bash"
            wrongCode={`# Pedir consejo formulado como "¿Verdad que tengo razon en hacer X?"`}
            errorText="Convierte a tus amigos en espejos de tu sesgo de confirmación."
            fixedCode={`# Preguntar en neutro: "Estoy dudando entre A y B; ¿que puntos ciegos ves en A?"`}
            explanation="Pedir objeciones concretas da diez veces más valor que pedir ánimos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Pasa tu proyecto o compromiso más dudoso actual por el Test de Coste Hundido del día cero y escribe honestamente tu respuesta."
            ]}
            solutionCode={`// "Si llegara alguien nuevo hoy a mi silla con presupuesto limpio, cancelaria esta iniciativa mañana" -> señal inequívoca para cerrar.`}
            language="javascript"
            solutionExplanation="Soltar proyectos zombis libera recursos para proyectos vivos."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-06" accentColor="indigo" objective="Detectar sesgos mediante preguntas antídoto estructuradas antes de elegir." />

          {/* CAP 07 */}
          <h2 id="segundo-tercer-orden" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-indigo-600 shrink-0" /> 7. Pensamiento de segundo y tercer orden: &apos;¿y qué pasa después de eso?&apos;
          </h2>
          <p>
            <strong>Introducción:</strong> Pensar en primer orden ve solo el efecto inmediato agradable ("si salto este paso entrego antes" / "si como tres pasteles me siento bien hoy"). El pensamiento de segundo orden pregunta siempre <strong>"¿y luego qué?"</strong> anticipando incentivos perversos y consecuencias de cadena.
          </p>
          <CodeBlock
            code={`// Cadena causal en tres ordenes (ej. recortar pruebas de calidad)
const cadenaConsecuencias = {
  orden1_inmediato: "Entregamos funcion 3 dias antes",
  orden2_semanas: "Suben errores en produccion y soporte se satura apagando fuegos",
  orden3_meses: "El equipo pierde confianza de clientes y las siguientes entregas tardan el doble"
};
console.log(cadenaConsecuencias.orden3_meses);`}
            language="javascript"
            title="pensamiento_segundo_orden.js"
          />
          <CodeBlock
            code={`// Aplicar regla a incentivos de equipo
const leyGoodhart = "Cuando mides unicamente 'tickets cerrados por hora', el equipo parte tickets grandes o responde rapido sin resolver el fallo real.";
console.log(leyGoodhart);`}
            language="javascript"
            title="incentivos_segundo_orden.js"
          />
          <MistakeCard
            title="Tomar atajos financieros u operativos que brillan este mes a costa de hipotecar los próximos doce"
            language="bash"
            wrongCode={`# Despedir soporte senior para ahorrar este trimestre mientras se hunde retencion anual`}
            errorText="Confunde ahorro contable inmediato con creación real de valor."
            fixedCode={`# Trazar siempre impacto a 1 semana, 6 meses y 2 años antes de aprobar recortes`}
            explanation="Muchas crisis actuales son decisiones de primer orden tomadas hace seis meses."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Ante tu próximo cambio de hábito, tarifa o norma, escribe qué ocurrirá en primer orden (esta semana) y en segundo orden (en 3 meses)."
            ]}
            solutionCode={`// Ejemplo: bajar tarifa 30 % atrae rapido volumen (orden 1) pero exige trabajar 60h/sem quemando calidad (orden 2).`}
            language="javascript"
            solutionExplanation="Ver la segunda ficha de dominó evita arrepentimientos evitables."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-07" accentColor="indigo" objective="Evaluar efectos encadenados a medio plazo antes de aprobar atajos atractivos." />

          {/* CAP 08 */}
          <h2 id="analisis-premortem" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 8. Análisis Pre-mortem (Gary Klein) para blindar proyectos antes de empezar
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un equipo termina de diseñar un plan brillante, el entusiasmo grupal silencia las dudas ("no seas aguafiestas"). El psicólogo Gary Klein inventó el <strong>Pre-mortem</strong> de 15 minutos: imagina que ya pasó un año y el proyecto fue un desastre total; ahora cada persona escribe en silencio por qué falló.
          </p>
          <CodeBlock
            code={`// Protocolo Pre-mortem paso a paso en 15 minutos
const protocoloPremortem = [
  "1. Declarar premisa: 'Estamos en diciembre proximo y este proyecto fracaso estrepitosamente'",
  "2. 5 min de escritura individual silenciosa listando causas probables",
  "3. Poner en comun las 5 causas mas plausibles y asignar dueño preventivo hoy a cada una"
];
console.log(protocoloPremortem.length);`}
            language="javascript"
            title="protocolo_premortem_15m.js"
            output="3"
          />
          <CodeBlock
            code={`// Ejemplo de mitigacion temprana tras Pre-mortem
const mitigacionEjemplo = { riesgoDetectado: "Un solo proveedor de envios colapsa en picos", accionHoy: "Dejar contrato secundario pre-aprobado antes de campaña" };
console.log(mitigacionEjemplo.accionHoy);`}
            language="javascript"
            title="mitigacion_premortem.js"
          />
          <MistakeCard
            title="Hacer el Pre-mortem únicamente cuando el proyecto ya está atascado a dos semanas de entregar"
            language="bash"
            wrongCode={`# Buscar causas de fallo en medio del incendio (post-mortem tardio)`}
            errorText="Ya se consumió presupuesto y margen de maniobra."
            fixedCode={`# Ejecutar 15 min de Pre-mortem justo antes de firmar presupuesto o arrancar ejecucion`}
            explanation="Cuesta 15 minutos al principio y ahorra semanas de crisis."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Aplica ahora un Pre-mortem de 5 minutos en solitario a tu proyecto más importante de este trimestre escribiendo tres motivos realistas de fallo."
            ]}
            solutionCode={`// Convertir esos tres motivos en controles semanales simples blinda tu ejecucion.`}
            language="javascript"
            solutionExplanation="Prevenir barato en papel vence siempre a apagar incendios."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-08" accentColor="indigo" objective="Detectar puntos críticos de fallo anticipadamente mediante ejercicio Pre-mortem." />

          {/* CAP 09 */}
          <h2 id="matriz-y-valor-esperado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 9. Matriz ponderada simple y noción clara de Valor Esperado (EV)
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando comparas opciones serias bajo incertidumbre, calcular aproximadamente el <strong>Valor Esperado (EV)</strong> —sumar cada escenario multiplicado por su probabilidad— y controlar el <strong>riesgo de ruina</strong> evita tanto la cobardía paralizante como las temeridades imprudentes.
          </p>
          <CodeBlock
            code={`// Calculo sencillo de Valor Esperado (Expected Value)
function valorEsperado(escenarios) {
  return escenarios.reduce((acc, e) => acc + e.probabilidad * e.valorNeto, 0);
}
const apuesta = [
  { probabilidad: 0.4, valorNeto: 8000 },
  { probabilidad: 0.6, valorNeto: -2000 }
];
console.log("Valor Esperado (EV):", valorEsperado(apuesta));`}
            language="javascript"
            title="calculo_valor_esperado.js"
            output="Valor Esperado (EV): 2000"
          />
          <CodeBlock
            code={`// Regla de oro sobre EV: comprobar primero Riesgo de Ruina
const filtroRuina = "Si el escenario malo (-2000 o peor) te quiebra o saca del juego, NO aceptes aunque el EV sea positivo.";
console.log(filtroRuina);`}
            language="javascript"
            title="regla_riesgo_de_ruina.js"
          />
          <MistakeCard
            title="Apreciar igual un escenario de pérdida catastrófica irreversible que un tropiezo menor recuperable"
            language="bash"
            wrongCode={`# Apostar ahorro de vivienda por una probabilidad del 80 % de ganar mucho`}
            errorText="Un 20 % de ruina total en una sola jugada vital es inaceptable matemáticamente porque no hay segunda ronda."
            fixedCode={`# Proteger suelo vital primero; asumir riesgos positivos solo en porciones donde puedas fallar y seguir`}
            explanation="Sobrevivir para seguir jugando precede a cualquier rentabilidad promedio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Valora una oportunidad laboral o de inversión usando 3 escenarios (optimista, base, pesimista) verificando primero que el peor caso sea plenamente sobrevivible."
            ]}
            solutionCode={`// Si el peor escenario es "perdi 500 € y 20 horas, sigo intacto" y el bueno abre puerta grande -> asimetria favorable.`}
            language="javascript"
            solutionExplanation="Buscar asimetrías con pérdida acotada y techo amplio."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-09" accentColor="indigo" objective="Evaluar riesgos ponderando escenarios y descartando todo riesgo de ruina." />

          {/* CAP 10 */}
          <h2 id="experimentos-reversibles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 10. Valor de la información y pequeños experimentos baratos antes de apostar fuerte
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de firmar un alquiler comercial de cinco años o dejar tu empleo sin red para probar una idea, pregúntate: "¿cómo puedo transformar esta decisión Tipo 1 gigante en un experimento reversible barato de 14 días?". Las encuestas de opinión valen poco; las pruebas reales pequeñas valen oro.
          </p>
          <CodeBlock
            code={`// Transformar apuesta gigante en experimento barato de 14 dias
const ejemploExperimento = {
  apuestaGigante: "Renunciar y gastar 20.000 EUR montando plataforma nueva 8 meses",
  experimentoTipo2: "Probar oferta manual con 5 clientes reales este mes con pagina sencilla y 150 EUR"
};
console.log(ejemploExperimento.experimentoTipo2);`}
            language="javascript"
            title="convertir_en_experimento_barato.js"
          />
          <CodeBlock
            code={`// Pregunta de calibracion de informacion nueva
const filtroInfo = "Si investigo 10 horas mas, ¿es probable que cambie de opcion? Si no, actua ya.";
console.log(filtroInfo);`}
            language="javascript"
            title="valor_real_informacion.js"
          />
          <MistakeCard
            title="Preguntar a amigos '¿tú comprarías mi producto?' y tomar sus cumplidos corteses como estudio de mercado"
            language="bash"
            wrongCode={`# "Si claro, que gran idea, yo seguro la usaria" (sin compromiso real)`}
            errorText="Por cortesía social nadie quiere desanimarte (The Mom Test); la única prueba fiable es si invierten tiempo, dato real o reserva."
            fixedCode={`# Probar interes real mediante pre-reserva pequeña, entrevista de hechos pasados o piloto real`}
            explanation="Conductas pasadas y compromisos reales valen más que promesas futuras."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Toma una meta grande que te asusta probar y diseña un experimento reversible de una semana que cueste menos de 50 € o 5 horas."
            ]}
            solutionCode={`// Probar en pequeño convierte miedo abstracto en datos reales en siete dias.`}
            language="javascript"
            solutionExplanation="Aprender barato y rápido es la esencia de decidir bien."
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
            <strong>Introducción:</strong> El miedo a incomodidades pequeñas inmediatas ("me da vergüenza tener esta charla") suele bloquear decisiones que cambiarían positivamente los próximos cinco años. La regla <strong>10-10-10</strong> de Suzy Welch aleja el zoom emocional examinando cómo valorarás tu elección dentro de 10 minutos, 10 meses y 10 años.
          </p>
          <CodeBlock
            code={`// Evaluacion en tres horizontes temporales (Suzy Welch)
function aplicar10_10_10(decisionValiente) {
  return {
    propuesta: decisionValiente,
    en10Minutos: "Incomodidad breve o alivio tras dar el paso",
    en10Meses: "Mucho mayor claridad y situacion encaminada",
    en10Anos: "Orgullo de no haberme quedado paralizado por miedo corto"
  };
}
console.log(aplicar10_10_10("Tener conversacion honesta sobre cambio de rol"));`}
            language="javascript"
            title="regla_10_10_10.js"
          />
          <MistakeCard
            title="Maximizar únicamente comodidad en los próximos 10 minutos sacrificando bienestar de los próximos años"
            language="bash"
            wrongCode={`# Evitar revisiones medicas, conversaciones de pareja o ahorros por incomodidad breve hoy`}
            errorText="Cambia dolor diminuto hoy por arrepentimientos gigantes en 10 años."
            fixedCode={`# Tolerar 10 minutos de incomodidad constructiva eligiendo por el horizonte de 10 meses / 10 años`}
            explanation="Tu versión de dentro de cinco años siempre agradece valentía serena hoy."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Pasa una conversación difícil que estás posponiendo por el filtro 10-10-10 en tres líneas."
            ]}
            solutionCode={`// Ver que en 10 meses agradeceras haber hablado claro disuelve la pereza de los primeros 10 minutos.`}
            language="javascript"
            solutionExplanation="El horizonte temporal largo alinea decisiones con tus valores profundos."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-11" accentColor="indigo" objective="Equilibrar incomodidad inmediata frente a beneficios duraderos con perspectiva temporal." />

          {/* CAP 12 */}
          <h2 id="decisiones-en-equipo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 12. Decidir en equipo evitando pensamiento de grupo (voto anónimo y disenso)
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un equipo empieza debatiendo en voz alta con el director hablando primero, los demás adaptan automáticamente sus opiniones para no contradecirle (<strong>pensamiento de grupo</strong>). Estructurar tres minutos de estimación independiente en silencio antes de hablar salva la inteligencia colectiva.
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
          <CodeBlock
            code={`// Principio 'Disagree and Commit' (disentir con respeto y comprometerse)
const acuerdoEquipo = {
  duranteDebate: "Exponer objeciones reales con datos sin autocensura",
  trasDecisionFinal: "Apoyar plenamente la ejecucion elegida sin sabotearla por 'ya lo dije yo'"
};
console.log(acuerdoEquipo.trasDecisionFinal);`}
            language="javascript"
            title="disenso_y_compromiso.js"
          />
          <MistakeCard
            title="Buscar consenso absoluto del 100 % en todo llevando al equipo al inmovilismo o a soluciones tibias"
            language="bash"
            wrongCode={`# Cambiar cuatro veces un plan para contentar cada preferencia menor de ocho personas`}
            errorText="Produce Frankenstein estratégicos lentos donde nadie tiene propiedad real."
            fixedCode={`# Escuchar todas las voces criticas -> que el responsable (DRI) decida claro y explicar por que`}
            explanation="La gente acepta mucho mejor no salirse con la suya si sabe que fue escuchada en serio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "En la próxima votación o estimación de tiempos del equipo, pide que cada uno escriba su número en privado en el chat y lo envíen todos a la cuenta de tres."
            ]}
            solutionCode={`// Evita que la primera cifra alta o baja ancle a todo el grupo restante.`}
            language="javascript"
            solutionExplanation="Un truco de 30 segundos que multiplica independencia de juicio."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-12" accentColor="indigo" objective="Recoger criterio independiente grupal evitando conformismo o parálisis por consenso." />

          {/* CAP 13 */}
          <h2 id="diario-de-decisiones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> 13. Diario de decisiones: cómo calibrar tu juicio seis meses después
          </h2>
          <p>
            <strong>Introducción:</strong> Nuestra memoria edita el pasado sin que lo notemos ("yo ya sabía que iba a pasar esto", cuando en su día dudábamos muchísimo). Llevar un breve <strong>Diario de Decisiones</strong> para las 5–10 elecciones más importantes del año permite auditar objetivamente dónde aciertas y dónde te engañas.
          </p>
          <CodeBlock
            code={`// Plantilla de 5 campos para decisiones importantes (toma 4 minutos)
const entradaDiarioDecision = {
  fechaYContexto: "2026-12-07 | Cansado pero sin prisa extrema",
  decisionTomada: "Rechazar cliente grande incompatible con margen y foco actual",
  alternativasConsideradas: ["Aceptar con tarifa actual", "Subcontratar todo"],
  probabilidadExitoEstimada: "75 % de mantener caja sana en 6 meses",
  revisionAgendada: "2027-06-07"
};
console.log(entradaDiarioDecision.revisionAgendada);`}
            language="javascript"
            title="plantilla_diario_decisiones.js"
          />
          <MistakeCard
            title="Registrar solo decisiones después de conocer si salieron bien o mal"
            language="bash"
            wrongCode={`# Escribir explicaciones a posteriori (sesgo retrospectivo: 'estaba cantado')`}
            errorText="Impide calibrar si tus estimaciones iniciales de probabilidad eran realistas."
            fixedCode={`# Escribir en el momento exacto de decidir antes de saber el desenlace + agendar revision a 6 meses`}
            explanation="Medir tus predicciones previas es el único gimnasio real del buen juicio."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Registra hoy tu decisión más importante de este mes usando los 5 campos anteriores y ponte un recordatorio en el calendario dentro de 6 meses."
            ]}
            solutionCode={`// Al leer tus propias palabras seis meses despues aprenderas un mundo sobre tus puntos fuertes y sesgos recurrentes.`}
            language="javascript"
            solutionExplanation="Sin retroalimentación escrita es muy difícil mejorar el criterio."
          />
          <ChapterCompleteButton guideSlug="arquitectura-decisiones" chapterId="dec-13" accentColor="indigo" objective="Calibrar precisión de juicio mediante registro fechado y revisión diferida." />

          {/* CAP 14 */}
          <h2 id="intuicion-vs-checklist" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600 shrink-0" /> 14. Cuándo confiar en intuición experta y cuándo exigir checklist analítico
          </h2>
          <p>
            <strong>Introducción:</strong> La batalla estéril entre "decidir con el corazón" vs "todo en hoja de cálculo" ignora lo que Daniel Kahneman y Gary Klein descubrieron trabajando juntos: la intuición brilla cuando tienes <strong>entorno predecible + años de práctica + feedback inmediato</strong>; fuera de ese dominio, un checklist simple de cinco puntos suele superar hasta a expertos confiados.
          </p>
          <CodeBlock
            code={`// Selector honesto entre intuicion y checklist
function confiarEnIntuicion(esEntornoPredecible, tienesExperienciaRealConFeedback) {
  return esEntornoPredecible && tienesExperienciaRealConFeedback
    ? "Intuicion experta fiable (contrastar rapido igualmente si es Tipo 1)"
    : "PELIGRO DE SESGO: aplicar criterios ponderados y checklist objetivo";
}
console.log(confiarEnIntuicion(false, true));`}
            language="javascript"
            title="intuicion_vs_checklist.js"
            output="PELIGRO DE SESGO: aplicar criterios ponderados y checklist objetivo"
          />
          <MistakeCard
            title="Confiar en 'corazonadas' al contratar gente, invertir dinero nuevo o elegir socios sin métricas"
            language="bash"
            wrongCode={`# "Me dio muy buena vibra en los primeros 3 minutos de entrevista, contratado sin pruebas"`}
            errorText="La primera impresión social predice carisma conversacional, no desempeño real tras seis meses."
            fixedCode={`# Usar rubrica estructurada con las mismas preguntas clave y prueba practica para todos`}
            explanation="Los checklists liberan espacio mental y eliminan olvidos absurdos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Crea un mini-checklist de 5 puntos irrenunciables para una decisión que repites varias veces al año (contratar proveedor, lanzar cambio técnico, revisar contrato)."
            ]}
            solutionCode={`// Igual que los pilotos de aviacion usan checklist antes de despegar aunque lleven 20 años volando, evita fallos tontos bajo cansancio.`}
            language="javascript"
            solutionExplanation="Humbleza operativa + checklist = consistencia alta."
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
            <strong>Introducción:</strong> Decidir bien no consiste en vivir paralizado analizando menús del mediodía; consiste en automatizar y acelerar el 90 % de decisiones triviales o reversibles para ahorrar toda tu energía lúcida para las cinco decisiones Tipo 1 que de verdad definen tu año.
          </p>
          <CodeBlock
            code={`// Sistema integral en 4 reglas memorizables todo el año
const sistemaDecisiones = {
  triviales: "Regla satisficing (< 3 min)",
  tipo2_reversibles: "Decidir rapido al 70% de datos y probar",
  tipo1_criticas: "Criterios previos -> >=3 opciones -> Pre-mortem -> 2do orden -> Diario",
  higienePersonal: "Nunca decidir temas Tipo 1 con sueño atrasado, ira o hambre extrema (HALT)"
};
console.log(sistemaDecisiones.higienePersonal);`}
            language="javascript"
            title="sistema_completo_decisiones.js"
          />
          <MistakeCard
            title="Tomar decisiones de vida o laborales importantes tarde por la noche agotado o recién enfadado"
            language="bash"
            wrongCode={`# Decidir a las 23:30 con estres alto mandar carta de renuncia o firmar compra impulsiva`}
            errorText="El agotamiento y la activación emocional desploman el pensamiento de segundo orden."
            fixedCode={`# Regla HALT: si tienes Hambre, Enfado (Anger), Soledad o Cansancio (Tired), posponer decisiones Tipo 1 hasta mañana descansado`}
            explanation="Dormir encima de una decisión seria casi siempre mejora el criterio al despertar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Adopta la regla de 'mañana por la mañana descansado' para toda decisión Tipo 1 antes de confirmarla y empieza hoy tu Diario de Decisiones."
            ]}
            solutionCode={`// Un proceso claro da serenidad incluso en años llenos de incertidumbre externa.`}
            language="javascript"
            solutionExplanation="Mejores decisiones repetidas construyen una trayectoria mucho más tranquila y sólida."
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
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 6 Modelos y Calculadoras de Toma de Decisiones
          </h2>
          <p className="text-slate-600 mb-8">
            Herramientas en JavaScript y JSON para clasificar puertas Tipo 1/2, puntuar matrices ponderadas, calcular valor esperado vigilando riesgo de ruina y mantener un diario calibrado.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Clasificador Tipo 1 vs Tipo 2 con presupuesto de tiempo</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function enrutarDecision(facilDeRevertirEn30Dias, perdidaMaxAsumible) {
  if (facilDeRevertirEn30Dias && perdidaMaxAsumible) {
    return { tipo: "Puerta Tipo 2", presupuesto: "Max 45 min", umbralDatos: "70 % y medir" };
  }
  return { tipo: "Puerta Tipo 1", presupuesto: "Varios dias", umbralDatos: "Criterios previos + Pre-mortem + segunda opinion" };
}
console.log(enrutarDecision(true, true));`}
              language="javascript"
              title="proyecto_1_enrutador_puertas.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de Diario de Decisiones (Calibración a 6 meses)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "fecha": "2026-12-07",
  "estadoHALT": "Descansado y sereno tras dormir 7.5h",
  "decision": "Cambiar tarifa de servicios y acotar entregas semanales",
  "alternativas": ["Mantener precios", "Subir 25 % manteniendo alcance", "Subir 15 % con bono anual"],
  "riesgoPrincipalPreMortem": "Baja temporal de leads en enero -> mitigado con colchon 4 meses",
  "fechaAuditoria": "2027-06-07"
}`}
              language="json"
              title="proyecto_2_diario_decisiones.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Calculadora ponderada multicriterio (con veto por línea roja)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function puntuarOpcion(cumpleLineasRojas, pesos, notas1a10) {
  if (!cumpleLineasRojas) return { aprobada: false, notaFinal: 0, motivo: "Vetada por linea roja" };
  const total = pesos.reduce((sum, w, i) => sum + w * notas1a10[i], 0);
  return { aprobada: true, notaFinal: Number(total.toFixed(2)) };
}
console.log(puntuarOpcion(true, [0.4, 0.35, 0.25], [8, 7, 9]));`}
              language="javascript"
              title="proyecto_3_matriz_ponderada.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Ficha JSON de Análisis Pre-mortem de 15 Minutos</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "proyecto": "Migracion tienda online en Q1",
  "hipotesisFracaso": "En junio perdimos pedidos y soporte colapso",
  "causasTop3": ["No probar pasarela de pago en movil", "Sin aviso previo a clientes habituales", "Sin rollback rapido"],
  "controlesHoy": ["Checklist de pago real previo", "Correo aviso 7 dias antes", "Plan rollback de 5 min"]
}`}
              language="json"
              title="proyecto_4_premortem_ficha.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Evaluador de Valor Esperado + filtro anti-ruina</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function evaluarApuesta(probExito, ganancia, perdida, patrimonioLiquido) {
  const superaLimiteRuina = perdida > patrimonioLiquido * 0.25;
  if (superaLimiteRuina) return "RECHAZAR: exceso de riesgo sobre tu colchon vital";
  const ev = Math.round(probExito * ganancia - (1 - probExito) * perdida);
  return { ev, recomendable: ev > 0 };
}
console.log(evaluarApuesta(0.55, 6000, 1500, 12000));`}
              language="javascript"
              title="proyecto_5_ev_y_ruina.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Guardián HALT previo a confirmar cualquier decisión Tipo 1</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function permisoConfirmar(hambre, enfadoAlto, agotado, duermoEncimaUnaNoche) {
  if (hambre || enfadoAlto || agotado || !duermoEncimaUnaNoche) {
    return "POSPONER hasta mañana tras descansar y comer tranquilo";
  }
  return "Luz verde para revisar criterios y firmar";
}
console.log(permisoConfirmar(false, true, false, false));`}
              language="javascript"
              title="proyecto_6_guardian_halt.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> Glosario de Arquitectura de Decisiones (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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
