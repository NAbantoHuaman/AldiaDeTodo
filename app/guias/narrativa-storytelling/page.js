import Link from 'next/link';
import Image from 'next/image';
import {
  MessageCircle, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Compass, Target, Activity, Users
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
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Narrativa y Storytelling desde Cero: Estructura ABT, Presentaciones y Copywriting (2026)",
  description: "Guía práctica de storytelling aplicado en 15 capítulos: por qué recordamos historias, cliente como héroe, conflicto real, método ABT, apertura en 10 segundos, show don't tell, datos con historia, formatos digitales, copywriting honesto y 6 plantillas prácticas.",
  openGraph: {
    title: "Narrativa y Storytelling desde Cero: Estructura ABT, Presentaciones y Copywriting (2026)",
    description: "Estructura ideas, presentaciones, casos reales y textos comerciales con narrativa clara y sin clichés vacíos.",
    url: "https://aldiadetodo.com/guias/narrativa-storytelling",
    type: "article",
    images: [{ url: '/images/guias/storytelling.png' }]
  },
  alternates: { canonical: '/guias/narrativa-storytelling' },
};

const chapters = [
  { id: "01", label: "Por qué el cerebro recuerda historias mucho mejor que listas sueltas", href: "#cerebro-narrativo" },
  { id: "02", label: "Tu público o cliente como protagonista (y tu marca o idea como guía)", href: "#publico-como-heroe" },
  { id: "03", label: "Conflicto y fricción real: por qué sin problema no existe historia", href: "#conflicto-y-tension" },
  { id: "04", label: "El método ABT (Y, Pero, Por tanto) para ordenar cualquier argumento", href: "#metodo-abt" },
  { id: "05", label: "Gancho de los primeros 10 segundos sin clickbait ni promesas falsas", href: "#gancho-10-segundos" },
  { id: "06", label: "Mostrar en lugar de contar (Show, Don't Tell) en textos cotidianos", href: "#mostrar-no-contar" },
  { id: "07", label: "Detalles específicos frente a adjetivos vacíos y jerga corporativa", href: "#detalles-especificos" },
  { id: "08", label: "Storytelling con datos en presentaciones ejecutivas e informes", href: "#storytelling-con-datos" },
  { id: "09", label: "Narrativa en formatos digitales breves: hilos, newsletters y vídeo corto", href: "#formatos-digitales" },
  { id: "10", label: "Copywriting honesto: fórmulas PAS y Antes-Después-Puente sin humo", href: "#copywriting-honesto" },
  { id: "11", label: "Casos de estudio creíbles mostrando restricciones y errores reales", href: "#casos-de-estudio" },
  { id: "12", label: "Ritmo, cadencia y poda editorial: cortar palabras de relleno", href: "#ritmo-y-edicion" },
  { id: "13", label: "Vulnerabilidad útil frente a exhibicionismo personal en entornos profesionales", href: "#vulnerabilidad-util" },
  { id: "14", label: "Cómo construir un banco personal de historias cotidianas verificables", href: "#banco-historias" },
  { id: "15", label: "Sistema de 30 días para escribir y exponer ideas memorables", href: "#plan-30-dias-narrativa" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Cimientos de Estructura Narrativa",
    subtitle: "Memoria narrativa, rol de guía, conflicto auténtico, método ABT y apertura clara",
    chapters: [
      { id: "nar-01", num: "01", label: "Cerebro narrativo", href: "#cerebro-narrativo" },
      { id: "nar-02", num: "02", label: "Público protagonista", href: "#publico-como-heroe" },
      { id: "nar-03", num: "03", label: "Conflicto y fricción", href: "#conflicto-y-tension" },
      { id: "nar-04", num: "04", label: "Fórmula ABT", href: "#metodo-abt" },
      { id: "nar-05", num: "05", label: "Gancho en 10 seg", href: "#gancho-10-segundos" },
    ],
  },
  {
    levelNumber: 2,
    title: "Escenas, Datos y Copywriting",
    subtitle: "Show don't tell, precisión concreta, presentaciones con datos, formatos y PAS",
    chapters: [
      { id: "nar-06", num: "06", label: "Mostrar vs contar", href: "#mostrar-no-contar" },
      { id: "nar-07", num: "07", label: "Detalles concretos", href: "#detalles-especificos" },
      { id: "nar-08", num: "08", label: "Datos con historia", href: "#storytelling-con-datos" },
      { id: "nar-09", num: "09", label: "Formatos digitales", href: "#formatos-digitales" },
      { id: "nar-10", num: "10", label: "Copywriting honesto", href: "#copywriting-honesto" },
    ],
  },
  {
    levelNumber: 3,
    title: "Credibilidad, Edición y Repertorio",
    subtitle: "Casos con límites, poda rítmica, vulnerabilidad prudente y banco de relatos",
    chapters: [
      { id: "nar-11", num: "11", label: "Casos de estudio", href: "#casos-de-estudio" },
      { id: "nar-12", num: "12", label: "Ritmo y poda", href: "#ritmo-y-edicion" },
      { id: "nar-13", num: "13", label: "Vulnerabilidad útil", href: "#vulnerabilidad-util" },
      { id: "nar-14", num: "14", label: "Banco de historias", href: "#banco-historias" },
    ],
  },
  {
    levelNumber: 4,
    title: "Práctica Editorial en 30 Días",
    subtitle: "Hábito semanal para convertir proyectos cotidianos en relatos claros",
    chapters: [
      { id: "nar-15", num: "15", label: "Sistema 30 días", href: "#plan-30-dias-narrativa" },
    ],
  },
];

const glossaryTerms = [
  { term: "Método ABT", definition: "Estructura narrativa de Randy Olson en tres conectores: Contexto estable ('Y'), Quiebre o problema ('Pero') y Resolución ('Por tanto').", example: "Vendemos bien Y crecemos, PERO perdemos margen, POR TANTO..." },
  { term: "Protagonista vs Guía", definition: "Principio de diseño narrativo donde quien te escucha o compra es el héroe que busca superar un problema y tú eres quien aporta el mapa.", example: "Evita empezar cada página hablando de 'nosotros'" },
  { term: "Show, Don't Tell", definition: "Mostrar acciones concretas, escenas o cifras verificables en lugar de limitarse a declarar adjetivos abstractos.", example: "'Responde en 4 minutos' vs 'soporte excelente'" },
  { term: "Conflicto Narrativo", definition: "Tensión entre lo que el protagonista desea lograr y el obstáculo práctico o humano que se interpone.", example: "Presupuesto corto frente a plazo ajustado" },
  { term: "Fórmula PAS", definition: "Esquema clásico de copywriting: señalar Problema real, explicar su Agitación/coste práctico y presentar Solución concreta.", example: "Usado en landings y propuestas honestas" },
  { term: "Antes-Después-Puente (BAB)", definition: "Mostrar cómo es hoy la fricción (Antes), cómo mejora al resolverla (Después) y el camino exacto para llegar (Puente).", example: "Ideal para casos de uso de producto" },
  { term: "Gancho (Hook)", definition: "Primera frase o escena que despierta curiosidad legítima porque toca una pregunta o problema real de tu lector.", example: "'Este error nos costó tres semanas de envío'" },
  { term: "Clickbait", definition: "Titular exagerado o engañoso que promete algo espectacular que el cuerpo del texto no cumple.", example: "Gana un clic y pierde para siempre confianza" },
  { term: "Bucle Abierto", definition: "Pregunta o tensión planteada temprano que el oyente necesita ver resuelta, sosteniendo atención hasta el cierre.", example: "'Antes de arreglarlo probamos dos vías'" },
  { term: "Storytelling de Datos", definition: "Presentar un gráfico destacando qué cambió respecto a lo esperado, por qué importa y qué decisión pide hoy.", example: "Titular de gráfica con la conclusión, no el eje" },
  { term: "Poda Editorial", definition: "Revisión destinada a eliminar adverbios innecesarios, rodeos iniciales y frases repetidas para dar fuerza al texto.", example: "Recortar un borrador de 600 a 380 palabras" },
  { term: "Cadencia de Frase", definition: "Alternancia consciente entre frases largas explicativas y frases cortas de impacto para evitar monotonía.", example: "Frase breve de cierre tras explicación densa" },
  { term: "Prueba Social Verificable", definition: "Testimonios o cifras reales con contexto específico en lugar de frases genéricas anónimas.", example: "'Ahorramos 4 horas semanales en cierres'" },
  { term: "Jerga Vacía", definition: "Palabras infladas ('disruptivo', 'sinergia 360', 'revolucionario') que ocultan falta de hechos concretos.", example: "Sustituir por qué hace exactamente la herramienta" },
  { term: "Caso de Estudio Honesto", definition: "Relato estructurado de un proyecto que incluye situación inicial, obstáculos reales, solución aplicada y resultado medible.", example: "Menciona qué no funcionó al primer intento" },
  { term: "Vulnerabilidad Estratégica", definition: "Compartir un tropiezo ya procesado cuyo aprendizaje resulta útil al público, evitando desahogos sin cierre.", example: "Contar qué revisión evitó repetir un fallo" },
  { term: "Call to Action (CTA)", definition: "Paso siguiente único y claro al final de una historia para que el lector sepa exactamente qué hacer.", example: "'Descarga la plantilla de revisión'" },
  { term: "Banco de Anécdotas", definition: "Cuaderno o archivo donde guardas a diario pequeñas conversaciones, fallos curiosos y aprendizajes antes de olvidarlos.", example: "Tres frases semanales reales como materia prima" },
];

const faqs = [
  { q: "¿Sirve el storytelling si mi trabajo es técnico, B2B o financiero y no vendo novelas?", a: "Sí, precisamente ahí brilla más. Un informe financiero o técnico con estructura ABT ('Los ingresos subieron Y mantuvimos costes, PERO la morosidad subió 4 %, POR TANTO proponemos este ajuste') se entiende y aprueba tres veces más rápido que 20 tablas sin hilo." },
  { q: "¿Cuántas historias personales conviene contar en una presentación profesional?", a: "Una historia breve bien elegida (60–90 segundos) relacionada directamente con el problema de la audiencia funciona mejor que tres anécdotas sueltas sin conexión con la decisión de la reunión." },
  { q: "¿El storytelling consiste en inventarse dramas emocionales si no los hubo?", a: "Nunca. Inventar penurias o exagerar riesgos destruye credibilidad en cuanto alguien conoce el contexto real. Basta mostrar la fricción genuina del problema: dinero perdido, tiempo desperdiciado, frustración de usuarios o dudas reales de equipo." },
  { q: "¿Cómo empiezo una charla o correo sin caer en el aburrido 'Hoy vengo a hablarles de...'?", a: "Abre con una escena mínima concreta, una pregunta que tu audiencia se hace hoy o un dato que rompe una creencia común en menos de dos frases, y conecta enseguida con por qué les afecta." },
  { q: "¿Qué diferencia hay entre storytelling y copywriting manipulador?", a: "La honestidad de la promesa y las pruebas. El copywriting ético usa buena narrativa para ayudar a la persona adecuada a comprender el valor real; la manipulación inventa urgencias falsas y oculta límites." },
  { q: "¿Cómo logro que mis textos suenen menos rígidos y corporativos?", a: "Lee el borrador en voz alta tal como se lo explicarías tomando un café a un amigo inteligente. Allí donde te trabes o suenes artificial, simplifica verbos y corta sustantivos abstractos." },
  { q: "¿Cuánto debe durar una anécdota dentro de un correo o newsletter?", a: "Entre 80 y 150 palabras suele ser ideal: una mini-escena concreta, el giro del aprendizaje y el puente inmediato a la herramienta o idea principal." },
  { q: "¿Dónde encuentro buenas historias si siento que mi vida diaria es muy normal?", a: "Las mejores historias educativas nacen de errores comunes en reuniones, preguntas reales de clientes, reparaciones caseras o dudas de principiantes, no de escalar montañas extremas." },
];

export default function NarrativaStorytellingGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Narrativa y Storytelling desde Cero: Estructura ABT, Presentaciones y Copywriting (2026)",
    "description": "Guía práctica de storytelling aplicado en 15 capítulos: estructura ABT, mostrar vs contar, presentaciones con datos, formatos digitales y copywriting honesto.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-03-27",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/narrativa-storytelling"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Narrativa y Storytelling' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/30 text-rose-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" /> Comunicación Clara 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Estructura ABT • 6 Guiones</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Narrativa y Storytelling: <span className="text-rose-400">Ideas que Permanecen</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo convertir datos áridos, presentaciones técnicas y mensajes comerciales en relatos claros, honestos y memorables sin caer en exageraciones ni adjetivos vacíos.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Esqueleto</div>
              <div className="font-black text-rose-300 text-base">Método ABT & PAS</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Estilo</div>
              <div className="font-black text-white text-base">Mostrar vs Contar</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Guiones Copiables</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/guias/storytelling.png"
            alt="Guía de narrativa y storytelling práctico para presentaciones y escritura"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="narrativa-storytelling"
          levels={levels}
          accentColor="rose"
          title="Tu Ruta de Narrativa Práctica (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-rose-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-rose-700 transition font-medium group">
                <span className="font-mono text-xs font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded shrink-0 group-hover:bg-rose-600 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-rose-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Guiones y Plantillas</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-rose-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-rose-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-rose-700">

          {/* CAP 01 */}
          <h2 id="cerebro-narrativo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-rose-600 shrink-0" /> 1. Por qué el cerebro recuerda historias mucho mejor que listas sueltas
          </h2>
          <p>
            Cuando asistes a una presentación repleta de viñetas desconectadas o lees un informe lleno de cifras aisladas, tu mente solo activa áreas básicas de decodificación lingüística y olvida la mayor parte en cuestión de horas. Sin un hilo que conecte por qué importa un número respecto al siguiente, cada dato compite contra el anterior por un espacio mínimo en la memoria de trabajo.
          </p>
          <p>
            Cuando organizas exactamente esos mismos hechos en una secuencia de <strong>causa, obstáculo y resolución</strong>, el cerebro construye una simulación mental completa: conecta contexto, tensión práctica y consecuencia. Por eso la narrativa no consiste en adornar datos con literatura, sino en darles una columna vertebral lógica que permita recordarlos y explicarlos a terceros al salir de la sala. Incluso en informes financieros o revisiones de ingeniería, un relato causal limpio reduce el tiempo de debate y facilita alinear decisiones entre perfiles distintos.
          </p>
          <ProtocolCard
            title="Las 4 piezas mínimas para convertir cualquier informe en un hilo causal"
            subtitle="Transforma una lista plana de viñetas ('coste 12 %', 'retraso 4 días', 'nuevo software') en un relato claro"
            duration="5 minutos"
            intensity="Estructura base"
            accentColor="rose"
            steps={[
              {
                label: "Situación de partida normal",
                detail: "Sitúa al oyente en 1 frase sobre cómo operaba el proceso antes del cambio.",
                cue: "Ejemplo: 'Hasta mayo procesábamos 200 pedidos semanales con revisión manual en almacén'."
              },
              {
                label: "Quiebre o fricción medible",
                detail: "Señala qué se rompió, qué coste oculto apareció o qué límite impidió seguir igual.",
                cue: "Ejemplo: 'Un retraso medio de 4 días disparó un 12 % de sobrecoste en envíos urgentes'."
              },
              {
                label: "Decisión elegida bajo restricciones",
                detail: "Explica qué acción concreta se tomó (y por qué se descartó el atajo obvio)."
              },
              {
                label: "Resultado verificado y aprendizaje",
                detail: "Cierra con el antes y después medible: 'Al automatizar el chequeo bajamos el retraso a 18 horas y recuperamos ese 12 % en seis semanas'."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Pensar que poner 25 cifras en pantalla equivale a explicar una idea"
            myth="Proyectar una tabla de ocho columnas por doce filas llena de porcentajes sin titular ni conclusión marcada."
            consequence="La audiencia deja de escucharte mientras lee celdas al azar intentando adivinar qué número debe mirar."
            evidence="Destaca una sola anomalía significativa con su causa raíz y la decisión concreta que recomiendas hoy."
            explanation="Los datos validan la historia, pero es la historia la que da sentido y prioridad a los datos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Toma tres viñetas sueltas de un informe, correo o proyecto reciente tuyo.",
              "Únelas en una única oración causal con el patrón: situación inicial → quiebre detectado → cambio aplicado y resultado."
            ]}
            solutionText={`Viñetas originales: "Cierre de caja lento. Cuatro hojas distintas. Nueva plantilla."\n\nHilo causal: "Tardábamos 3 horas cada viernes en cerrar caja porque cada tienda usaba una hoja distinta; unificamos todo en una sola plantilla y el cierre bajó a 15 minutos."`}
            solutionExplanation="Conectar tres hechos mediante causa y efecto transforma una rutina gris en un logro fácil de recordar."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-01" accentColor="rose" objective="Organizar hechos sueltos bajo relaciones claras de causa y consecuencia." />

          {/* CAP 02 */}
          <h2 id="publico-como-heroe" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-rose-600 shrink-0" /> 2. Tu público o cliente como protagonista (y tu marca o idea como guía)
          </h2>
          <p>
            El error más costoso en páginas de inicio, presentaciones comerciales y perfiles profesionales es abrir hablando de uno mismo: "Somos una empresa fundada en 2018 con vocación innovadora y un equipo apasionado". Al lector que acaba de llegar no le interesa tu biografía todavía; en los primeros cinco segundos solo busca saber si entiendes su problema y cómo le ayudas a resolverlo hoy.
          </p>
          <p>
            En narrativa aplicada, <strong>tu cliente o audiencia es el protagonista</strong> que quiere cruzar un obstáculo, y tú ocupas el papel del <strong>guía competente</strong>. Un buen guía cumple exactamente tres funciones en este orden: demuestra empatía precisa hacia la fricción del lector, respalda su criterio con pruebas sobrias sin arrogancia y entrega un plan claro de 3 pasos para empezar sin miedo. Cuando cambias el centro de gravedad de tu ego hacia la transformación práctica de quien te escucha, tu mensaje deja de sonar a autobombo y empieza a funcionar como una brújula útil.
          </p>
          <DialogueCompareCard
            title="Invertir el foco en una portada o presentación comercial"
            context="Encabezado principal de una herramienta de facturación para autónomos y pequeñas empresas."
            beforeLabel="Copy egocéntrico (tú como héroe)"
            beforeText={`"Somos líderes en software financiero desde 2018. Nuestra plataforma integra 18 módulos propietarios avanzados diseñados con pasión por la excelencia."`}
            afterLabel="Foco en el lector (público protagonista, marca como guía)"
            afterText={`"Cierra tu facturación mensual en 15 minutos sin errores de hojas de cálculo.\nMás de 1.400 autónomos automatizan sus recibos en 3 pasos: sube tus gastos, revisa el borrador y exporta el trimestre listo para tu gestoría."`}
            whyItWorks="La segunda versión habla desde la primera palabra del resultado concreto que obtiene el lector, aporta prueba sobria (1.400 autónomos) y muestra un camino simple."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Competir por protagonismo contando lo brillante que eres antes de mencionar el problema del usuario"
            myth="Dedicar tres párrafos iniciales a tus premios, tu historia fundacional y tus valores antes de decir qué hace exactamente tu servicio."
            consequence="Cuando dos protagonistas compiten por atención, el público desconecta en segundos y cierra la pestaña."
            evidence="Habla primero de su obstáculo actual → presenta tu solución en lenguaje llano → aporta una prueba verificable de respaldo."
            explanation="Cuando haces brillar y entender al lector primero, te concede de forma natural la autoridad del guía."
            source="Donald Miller — Building a StoryBrand"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Revisa tu biografía profesional, currículum o portada web y cuenta cuántas veces aparece 'yo/nosotros/nuestro' frente a 'tú/tu equipo'.",
              "Reescribe el primer párrafo enfocándolo al 100 % en el problema que resuelves y el resultado concreto que obtiene quien te lee."
            ]}
            solutionText={`Antes: "Soy consultor con 10 años de experiencia apasionado por la eficiencia operativa y las metodologías ágiles."\n\nDespués: "Ayudo a equipos de 5 a 25 personas a reducir a la mitad sus reuniones semanales y entregar proyectos a tiempo mediante procesos escritos simples."`}
            solutionExplanation="Pasar de 'quién soy' a 'cómo mejora tu semana conmigo' multiplica el interés inmediato."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-02" accentColor="rose" objective="Colocar a la audiencia como protagonista y asumir el papel claro de guía." />

          {/* CAP 03 */}
          <h2 id="conflicto-y-tension" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600 shrink-0" /> 3. Conflicto y fricción real: por qué sin problema no existe historia
          </h2>
          <p>
            "Tuvimos una gran idea, lanzamos el proyecto y todo salió perfecto desde el primer día." Nadie recuerda un relato así porque carece de tensión y suena artificial. El interés humano se activa cuando vemos a alguien enfrentarse a una restricción tangible —presupuesto corto, plazo imposible, fallo técnico o duda honesta— y observamos qué decisión toma cuando algo relevante está en juego.
          </p>
          <p>
            El conflicto en comunicación profesional nunca exige inventar dramas falsos; basta iluminar las tres capas que ya existen en casi cualquier proyecto serio: el <strong>conflicto externo</strong> (el problema práctico medible), el <strong>conflicto interno</strong> (la incertidumbre o miedo humano al decidir) y el <strong>conflicto de criterio</strong> (elegir entre un atajo rápido dudoso o una solución honesta más trabajosa).
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Nivel del conflicto</th>
                  <th className="p-3.5">Ejemplo real</th>
                  <th className="p-3.5">Por qué engancha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Externo (práctico)</td><td className="p-3.5">Se cayó el servidor dos horas antes del lanzamiento</td><td className="p-3.5">Genera curiosidad inmediata: ¿cómo lo salvaron?</td></tr>
                <tr><td className="p-3.5 font-bold">Interno (duda humana)</td><td className="p-3.5">Miedo a subir tarifas y perder clientes de toda la vida</td><td className="p-3.5">Conecta emocionalmente por identificación real</td></tr>
                <tr><td className="p-3.5 font-bold">De criterio (valores)</td><td className="p-3.5">Atajo opaco a corto plazo frente a transparencia más lenta</td><td className="p-3.5">Muestra principios reales mediante hechos, no sermones</td></tr>
              </tbody>
            </table>
          </div>
          <ScenarioCompareCard
            title="Cómo cambia el interés según las capas de tensión incluidas"
            subtitle="Mismo proyecto real: lanzar una tienda local antes de campaña navideña con solo 300 €"
            accentColor="rose"
            scenarios={[
              {
                label: "Descripción plana",
                badge: "Sin tensión",
                tone: "slate",
                metrics: [
                  { label: "Relato", value: "Lanzamos la tienda y vendimos bien" },
                  { label: "Recuerdo a 24 h", value: "Muy bajo" }
                ],
                summary: "Al ocultar qué estuvo en juego, parece una nota de prensa genérica."
              },
              {
                label: "Solo fricción externa",
                badge: "Informativo",
                tone: "amber",
                metrics: [
                  { label: "Relato", value: "Solo había 300 € para campañas" },
                  { label: "Recuerdo a 24 h", value: "Medio" }
                ],
                summary: "Ya despierta curiosidad técnica sobre cómo resolvieron la falta de presupuesto."
              },
              {
                label: "Tensión completa",
                badge: "Memorable",
                tone: "emerald",
                metrics: [
                  { label: "Dilema", value: "Anuncios caros vs. 5 alianzas locales" },
                  { label: "Recuerdo a 24 h", value: "Muy alto" }
                ],
                summary: "Al sumar la duda real del dueño y la decisión arriesgada, el caso se vuelve creíble y compartible."
              }
            ]}
            takeaway="Prueba rápida de interés narrativo: si en tu borrador nada estuvo en riesgo ni hubo que elegir entre dos opciones difíciles, busca qué obstáculo real te saltaste."
          />
          <MythVsEvidenceCard
            title="Omitir dificultades reales por miedo a parecer poco profesional"
            myth={`"Triplicamos ventas en 30 días desde el primer intento sin ningún tropiezo."`}
            consequence="El lector moderno sospecha de inmediato de los relatos demasiado pulidos y asume que estás exagerando o escondiendo el coste real."
            evidence="Cuenta brevemente las dos hipótesis que fallaron durante las primeras semanas antes de dar con el ajuste correcto."
            explanation="Mostrar fricciones reales superadas con método multiplica por diez la credibilidad de tu resultado final."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Toma un caso de éxito o proyecto terminado tuyo y anota en 3 líneas: 1) el obstáculo externo real, 2) la duda interna principal y 3) el punto de inflexión que lo destrabó."
            ]}
            solutionText={`• Obstáculo externo: el 65 % de los usuarios abandonaba el registro en el paso 4.\n• Duda interna: temíamos que eliminar campos nos hiciera perder datos útiles para ventas.\n• Punto de inflexión: un cliente comentó en llamada que rellenar 11 campos en móvil le desesperaba → recortamos a 3 campos y el registro subió un 42 %.`}
            solutionExplanation="Ese punto de inflexión genuino es el corazón que hace memorable tu historia."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-03" accentColor="rose" objective="Identificar fricciones externas e internas genuinas que sostienen la atención." />

          {/* CAP 04 */}
          <h2 id="metodo-abt" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-rose-600 shrink-0" /> 4. El método ABT (Y, Pero, Por tanto) para ordenar cualquier argumento
          </h2>
          <p>
            Formulado por el biólogo y cineasta Randy Olson tras analizar miles de guiones y ponencias científicas, el <strong>método ABT</strong> (<em>And, But, Therefore</em> — <strong>Y, Pero, Por tanto</strong>) es el esqueleto narrativo más útil que existe para resúmenes ejecutivos, presentaciones técnicas, correos de propuesta y aperturas de artículos.
          </p>
          <p>
            Casi todos los informes aburridos caen en la trampa <strong>AAA</strong> ("tenemos esto, Y además aquello, Y también hicimos lo otro..."): acumulan información sin dirección. Introducir un único <strong>PERO</strong> nítido crea contraste instantáneo y despierta la atención del cerebro, que necesita inmediatamente escuchar el <strong>POR TANTO</strong> que propone la acción o resolución.
          </p>
          <DialogueCompareCard
            title="Estructura plana AAA frente a argumento ejecutivo ABT"
            context="Resumen inicial de una reunión trimestral de dirección sobre retención de clientes."
            beforeLabel="Patrón AAA (lista interminable sin tensión)"
            beforeText={`"Tenemos clientes fieles Y buen margen comercial Y lanzamos dos funciones nuevas en enero Y nuestro equipo de soporte creció a cuatro personas Y queremos mejorar los resultados del trimestre."`}
            afterLabel="Patrón ABT (Y / PERO / POR TANTO)"
            afterText={`"Tenemos clientes fieles Y un margen comercial sólido, PERO estamos perdiendo renovaciones en el cuarto mes porque cada agente tarda 12 minutos buscando datos en tres sistemas distintos; POR TANTO, proponemos unificar la ficha de cliente este trimestre y rediseñar el acompañamiento inicial."`}
            whyItWorks="En una sola frase el comité entiende el valor actual (Y), el problema exacto que cuesta dinero (PERO) y la decisión concreta que se solicita aprobar (POR TANTO)."
            accentColor="rose"
          />
          <EditorialTemplateCard
            title="Esqueleto ABT de una sola oración (para presentaciones y correos)"
            category="Estructura maestra"
            accentColor="rose"
            template={`[ACUERDO / CONTEXTO]: Queremos [objetivo compartido] Y actualmente contamos con [fortaleza o situación de partida],

PERO [obstáculo concreto, métrica rota o coste oculto que impide avanzar],

POR TANTO, proponemos [acción clara y verificable] para lograr [resultado esperado en plazo definido].`}
            usageTip="Si tu propuesta principal no cabe todavía en un ABT de 35–45 palabras, sigue afinando tu diagnóstico antes de abrir las diapositivas."
          />
          <MythVsEvidenceCard
            title="Encadenar presentaciones enteras con conectores 'Y además...' sin señalar la tensión central"
            myth="Diapositiva 1: contexto. Diapositiva 2: más antecedentes. Diapositiva 3: otro gráfico de actividad sin conectar con ningún problema."
            consequence="Al terminar la reunión nadie recuerda qué decisión estabas pidiendo ni por qué era urgente actuar hoy."
            evidence="Coloca tu oración ABT completa en la diapositiva 1 o en el primer párrafo del documento y usa el resto para demostrar cada pieza."
            explanation="La palabra 'PERO' es el interruptor neurológico de atención: marca exactamente dónde está el problema que justifica tu propuesta."
            source="Randy Olson — Houston, We Have a Narrative"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Resume tu proyecto laboral o personal prioritario de este trimestre en exactamente una oración siguiendo el patrón Y / PERO / POR TANTO.",
              "Recórtala hasta que quede por debajo de 45 palabras manteniendo cifras o hechos concretos."
            ]}
            solutionText={`Ejemplo de 38 palabras:\n"Publicamos artículos útiles cada semana Y recibimos 12.000 visitas mensuales, PERO el 80 % de los lectores se marcha sin guardar recursos ni suscribirse; POR TANTO, añadiremos una plantilla descargable específica al final de las diez guías más leídas."`}
            solutionExplanation="Comprimir una estrategia entera en un ABT nítido aclara tus propias prioridades al instante."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-04" accentColor="rose" objective="Comprimir cualquier argumento complejo usando el patrón Y / PERO / POR TANTO." />

          {/* CAP 05 */}
          <h2 id="gancho-10-segundos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 5. Gancho de los primeros 10 segundos sin clickbait ni promesas falsas
          </h2>
          <p>
            Ya sea frente a una sala, en el asunto de un correo o en las dos primeras líneas de un artículo, dispones de unos diez segundos para responder la pregunta silenciosa de tu audiencia: <em>"¿Por qué debería prestar atención a esto ahora mismo?"</em>. Desperdiciar ese pico máximo de atención con agradecimientos largos, excusas sobre el sonido o frases vacías ("hoy vengo a hablarles sobre la importancia de...") hunde el interés antes de empezar.
          </p>
          <p>
            Un <strong>gancho honesto</strong> despierta curiosidad legítima en una o dos frases y cumple rigurosamente su promesa dentro del cuerpo del texto. A diferencia del <strong>clickbait</strong> —que gana un clic engañoso a cambio de destruir tu reputación—, una apertura íntegra se apoya en una escena concreta, un dato contraintuitivo verificado, una pregunta que el lector ya se hace o un coste oculto medible.
          </p>
          <ProtocolCard
            title="Cuatro fórmulas de apertura honesta + filtro anti-clickbait"
            subtitle="Elige una de estas cuatro puertas de entrada y pásala siempre por el doble filtro final"
            duration="10 segundos de lectura"
            intensity="Apertura de impacto"
            accentColor="rose"
            steps={[
              {
                label: "Escena 'in media res' (entrar en mitad de la acción)",
                detail: "Arranca en el momento exacto del problema: 'Eran las 08:55 del lunes cuando desapareció la carpeta con todas las facturas del mes...'",
                cue: "Activa de inmediato el bucle abierto: el oyente quiere saber cómo se resolvió."
              },
              {
                label: "Dato contraintuitivo verificable",
                detail: "Rompe una suposición común con pruebas propias: 'Auditamos 40 webs lentas y en el 80 % el culpable era una sola imagen sin comprimir'."
              },
              {
                label: "Pregunta directa sobre una fricción cotidiana",
                detail: "Apunta a un dolor que tu lector reconoce al instante: '¿Cuántas horas perdiste este mes buscando un archivo que sabes que guardaste?'"
              },
              {
                label: "Coste oculto medible + filtro de integridad",
                detail: "Visibiliza una pérdida ignorada ('Cada reunión semanal de una hora con cinco personas cuesta en realidad cinco horas de equipo') y verifica siempre: 1) ¿El texto cumple al 100 % el titular? 2) ¿Aporto prueba real?"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Arrancar charlas disculpándose o agradeciendo durante tres minutos seguidos"
            myth={`"Bueno, muchas gracias a todos por estar aquí, perdonad porque dormí poco y las letras de la diapositiva salieron algo pequeñas..."`}
            consequence="Quemas el momento más alto de atención de toda tu presentación en excusas irrelevantes y proyectas inseguridad."
            evidence="Abre directamente con un gancho de 20 segundos (escena o dato concreto), haz una pausa breve y entonces saluda y presenta el mapa de la charla."
            explanation="Primero ganas el derecho a ser escuchado; después das el saludo y el contexto con total serenidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Abre tu último artículo, presentación o correo largo y revisa los dos primeros párrafos.",
              "Comprueba si el gancho real está enterrado en el párrafo 3; corta el calentamiento y reescribe la primera frase usando una de las 4 fórmulas."
            ]}
            solutionText={`Párrafo 1 original (calentamiento): "En la actualidad las empresas buscan constantemente formas de mejorar su productividad interna en un entorno cambiante."\n\nNueva apertura directa: "Cada reunión de actualización de 60 minutos con seis personas consume seis horas de trabajo real: aquí tienes la agenda de 3 bloques que nos permitió recortarlas a 25 minutos."`}
            solutionExplanation="Casi todo primer borrador gana fuerza inmediata al podar sus dos o tres frases iniciales de calentamiento."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Estructura y Gancho"
            question="¿Qué convierte un texto técnico o presentación en una narrativa mucho más clara y memorable desde el inicio?"
            options={[
              "Colocar al público como protagonista, abrir con un gancho honesto en los primeros segundos y articular el argumento con estructura ABT (Y / PERO / POR TANTO)",
              "Empezar con diez minutos de historia de tu empresa y sus premios antes de mencionar el problema",
              "Eliminar todo conflicto para transmitir optimismo perfecto",
              "Usar titulares sensacionalistas aunque el contenido no cumpla"
            ]}
            correctIndex={0}
            explanation="Exacto: foco en el lector, tensión genuina y estructura ABT clara."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-05" accentColor="rose" objective="Diseñar aperturas directas que respetan la inteligencia y el tiempo del lector." />

          {/* CAP 06 */}
          <h2 id="mostrar-no-contar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 6. Mostrar en lugar de contar (Show, Don&apos;t Tell) en textos cotidianos
          </h2>
          <p>
            Declarar "ofrecemos un soporte excelente", "nuestra aplicación es intuitiva" o "soy un profesional proactivo" es <strong>contar</strong>: afirmas una conclusión abstracta y le pides al lector que te crea por acto de fe. Como todo el mundo usa exactamente los mismos adjetivos, el cerebro los filtra como ruido publicitario en menos de un segundo.
          </p>
          <p>
            <strong>Mostrar</strong> (<em>Show, Don&apos;t Tell</em>) consiste en presentar la escena observable, la conducta o la cifra verificable para que sea el propio lector quien saque esa conclusión. Aplica la <strong>prueba de la cámara de cine</strong>: cada vez que escribas un adjetivo calificativo ("rápido", "cercano", "sencillo", "estresante"), pregúntate qué vería y oiría una cámara grabando esa situación real.
          </p>
          <DialogueCompareCard
            title="Contar con adjetivos vagos vs. Mostrar con hechos observables"
            context="Descripción de servicio al cliente y perfil profesional en una propuesta comercial."
            beforeLabel="Contar (adjetivos autoproclamados)"
            beforeText={`"Ofrecemos una atención personalizada excelente, rápida y cercana. Somos un equipo altamente resolutivo y apasionado por el detalle."`}
            afterLabel="Mostrar (escena y prueba verificable)"
            afterText={`"Hablas directamente por teléfono o correo con el técnico que lleva tu cuenta, sin centralitas ni respuestas automáticas. Cuando un pedido se retrasa más de 2 horas en tránsito, te avisamos antes de que preguntes y despachamos el reemplazo ese mismo día."`}
            whyItWorks="Ni una sola vez necesita usar las palabras 'excelente' o 'cercano', y sin embargo el lector visualiza exactamente cómo se siente trabajar con ese equipo."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Llenar currículums y webs de adjetivos autoproclamados ('proactivo', 'disruptivo', 'líder')"
            myth={`"Profesional altamente resolutivo, orientado a resultados y apasionado por la excelencia y las sinergias."`}
            consequence="Son fórmulas gastadas que aparecen idénticas en millones de perfiles y no prueban absolutamente nada."
            evidence={`"Reduje un 35 % las incidencias de soporte en cuatro meses escribiendo 12 guías con capturas que consultaron 400 clientes."`}
            explanation="Verbo de acción + resultado concreto + contexto convence mil veces más que diez adjetivos seguidos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Caza dos adjetivos genéricos en tu currículum, bio o propuesta comercial ('rápido', 'intuitivo', 'personalizado', 'sólido').",
              "Sustituye cada uno por una conducta observable o un dato verificable que supere la prueba de la cámara de cine."
            ]}
            solutionText={`• "App muy intuitiva" → "Un usuario nuevo completa su primer envío en 42 segundos sin leer manual ni ver tutoriales."\n• "Atención cercana" → "Respondemos consultas en menos de 4 horas laborables con nombre propio de quien revisa tu caso."`}
            solutionExplanation="Las conductas concretas crean imágenes mentales inmediatas y generan confianza sin alardear."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-06" accentColor="rose" objective="Sustituir adjetivos abstractos por escenas observables y pruebas reales." />

          {/* CAP 07 */}
          <h2 id="detalles-especificos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-rose-600 shrink-0" /> 7. Detalles específicos frente a adjetivos vacíos y jerga corporativa
          </h2>
          <p>
            Existe una paradoja bien conocida entre editores y guionistas: cuanto más concreto y específico es un detalle real, más universal resulta para quien te lee. Escribir "trabajé muchísimo por la noche" resbala sin dejar huella; escribir "una taza de café fría al lado del portátil a las 23:10 revisando la columna de impuestos" conecta de golpe con cualquiera que haya vivido un cierre apretado.
          </p>
          <p>
            En entornos de oficina suele ocurrir el vicio opuesto: esconder ideas claras bajo capas de <strong>jerga corporativa vacía</strong> ("solución integral 360", "hacer un <em>double click</em>", "optimizaciones sustanciales en diversos frentes") creyendo que así sonamos más formales. En la práctica, el exceso de abstracción suena burocrático o evasivo; la precisión sencilla transmite dominio auténtico del oficio.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Jerga inflada / frase vaga</th>
                  <th className="p-3.5">Traducción concreta y clara</th>
                  <th className="p-3.5">Qué gana el lector</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5">&quot;Solución integral 360 disruptiva&quot;</td><td className="p-3.5">Herramienta que unifica agenda y facturación</td><td className="p-3.5">Sabe en 3 segundos qué compra o usa</td></tr>
                <tr><td className="p-3.5">&quot;Hacer un double click en sinergias&quot;</td><td className="p-3.5">Revisar en detalle los dos gastos repetidos</td><td className="p-3.5">Cero ambigüedad sobre la acción</td></tr>
                <tr><td className="p-3.5">&quot;Optimizaciones sustanciales de rendimiento&quot;</td><td className="p-3.5">Bajamos la carga de 4,8 s a 0,9 s</td><td className="p-3.5">Prueba objetiva imposible de falsificar</td></tr>
                <tr><td className="p-3.5">&quot;Bajar a tierra el roadmap estratégico&quot;</td><td className="p-3.5">Definir las 3 entregas de este mes</td><td className="p-3.5">Responsabilidad y plazos visibles</td></tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Limpiar vaguedad burocrática en un informe de avances"
            context="Correo semanal de estado enviado al cliente o dirección tras corregir fallos técnicos."
            beforeLabel="Lenguaje nebuloso y evasivo"
            beforeText={`"Hemos implementado optimizaciones sustanciales en diversos frentes clave de la plataforma con gran esfuerzo para maximizar la experiencia global."`}
            afterLabel="Precisión con detalles verificables"
            afterText={`"Esta semana corregimos los tres errores de cobro con tarjeta reportados el lunes (tasa de fallo reducida del 3,4 % al 0,2 %) y bajamos el tiempo de carga de 4,8 s a 0,9 s retirando dos complementos que nadie usaba."`}
            whyItWorks="Demuestra rigor real sin inflar palabras: cualquiera puede comprobar qué cambió, por qué importaba y qué impacto medible tuvo."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Redondear todo a frases abstractas pensando que suena más serio"
            myth="Evitar cifras exactas, fechas o nombres de tareas porque 'suena demasiado simple'."
            consequence="Cuando un texto es tan genérico que cualquier competidor podría copiarlo sin cambiar una sola letra, no te diferencia ni genera confianza."
            evidence="Aporta magnitudes reales, horas concretas, herramientas específicas y causas verificables en español llano."
            explanation="Quien domina de verdad su materia siempre puede explicarla con sencillez y precisión."
            source="Plain Language Guidelines (plainlanguage.gov)"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Revisa un texto profesional tuyo reciente (propuesta, perfil o informe) y subraya cualquier frase que podría copiar un competidor sin cambiar ni una palabra.",
              "Reescribe esas frases añadiendo un número concreto, un plazo real o un detalle observable propio de tu trabajo."
            ]}
            solutionText={`Frase genérica: "Ofrecemos formación práctica adaptada a tus necesidades."\nVersión específica: "Cuatro sesiones de 90 minutos en directo trabajando sobre los informes y correos reales que tu equipo envía cada semana."`}
            solutionExplanation="Los detalles concretos te distinguen de inmediato sin necesidad de exagerar."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-07" accentColor="rose" objective="Aportar credibilidad inmediata sustituyendo vaguedades por cifras y detalles." />

          {/* CAP 08 */}
          <h2 id="storytelling-con-datos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600 shrink-0" /> 8. Storytelling con datos en presentaciones ejecutivas e informes
          </h2>
          <p>
            Mostrar una gráfica con un título puramente descriptivo ("Ventas Q1–Q4 2026") obliga al comité a descifrar por su cuenta qué pasó, si el dato es bueno o malo y qué se espera de ellos. Siguiendo el enfoque de Cole Nussbaumer Knaflic (<em>Storytelling with Data</em>), cada diapositiva con datos debe responder en menos de cinco segundos a tres preguntas: <strong>qué cambió</strong>, <strong>por qué ocurrió</strong> y <strong>qué decisión concreta propones hoy</strong>.
          </p>
          <p>
            La limpieza visual trabaja a favor de la historia. Retira efectos 3D, rejillas pesadas y leyendas lejanas; coloca todos los datos de contexto en <strong>gris neutro</strong> y reserva <strong>un único color de acento</strong> para la barra o línea que contiene el hallazgo principal. Etiqueta directamente el punto clave explicando la causa y cierra con la pregunta de decisión exacta.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Elemento visual</th>
                  <th className="p-3.5">Error común</th>
                  <th className="p-3.5">Enfoque narrativo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Título de diapositiva</td><td className="p-3.5">&quot;Ventas Q1–Q4 2026&quot;</td><td className="p-3.5">&quot;Las renovaciones cayeron 18 % en Q3 tras subir precios&quot;</td></tr>
                <tr><td className="p-3.5 font-bold">Uso del color</td><td className="p-3.5">8 colores arcoíris en barras</td><td className="p-3.5">Gris neutro de fondo + 1 solo color acento en el hallazgo</td></tr>
                <tr><td className="p-3.5 font-bold">Anotación directa</td><td className="p-3.5">Dejar al oyente adivinar el pico</td><td className="p-3.5">Etiqueta junto al punto explicando la causa exacta</td></tr>
              </tbody>
            </table>
          </div>
          <ScenarioCompareCard
            title="Diapositiva sobrecargada vs. Diapositiva narrativa con dato ancla"
            subtitle="Presentación de producto sobre bajas tempranas de usuarios nuevos"
            accentColor="rose"
            scenarios={[
              {
                label: "Gráfica sin tesis",
                badge: "Ruido visual",
                tone: "rose",
                metrics: [
                  { label: "Titular", value: "Métricas de retención 2026" },
                  { label: "Formato", value: "Tarta 3D con 9 porciones" },
                  { label: "Decisión", value: "Ninguna explícita" }
                ],
                summary: "El comité debate durante 20 minutos cómo interpretar los colores y sale sin acuerdo."
              },
              {
                label: "Slide narrativa limpia",
                badge: "Orientada a decisión",
                tone: "emerald",
                metrics: [
                  { label: "Titular", value: "72 % de bajas ocurre ≤ día 14" },
                  { label: "Formato", value: "Barras grises + 1 barra en rose" },
                  { label: "Cierre", value: "¿Reducimos formulario de 11 a 3 campos?" }
                ],
                summary: "El hallazgo se entiende en 3 segundos y la conversación se enfoca directo en aprobar el cambio."
              }
            ]}
            takeaway="Si eliminas bordes 3D, rejillas oscuras y colores redundantes, el dato clave salta a la vista sin esfuerzo."
          />
          <MythVsEvidenceCard
            title="Usar gráficos de tarta con nueve porciones de colores chillones"
            myth="Elegir tartas 3D inclinadas con categorías del 4 % al 15 % pensando que resultan más visuales."
            consequence="El ojo humano compara pésimamente áreas y ángulos inclinados; resulta imposible ordenar las categorías de un vistazo."
            evidence="Utiliza gráficos de barras horizontales ordenados de mayor a menor, con valores escritos junto a cada barra y gris neutro + un solo color de énfasis."
            explanation="Ordenar barras en una misma línea base permite captar diferencias exactas en menos de dos segundos."
            source="Cole Nussbaumer Knaflic — Storytelling with Data"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Abre el último informe o presentación con gráficas que hayas preparado.",
              "Cambia el título descriptivo de un gráfico por un titular de una frase que exprese la conclusión principal y añade una pregunta concreta de cierre."
            ]}
            solutionText={`Título descriptivo: "Tickets de soporte — Trimestre 3"\n\nTítulo narrativo: "Dos errores repetidos en el formulario de cobro causan el 60 % de las llamadas a soporte."\nPregunta de cierre: "¿Priorizamos corregir ambos campos en el sprint de esta semana?"`}
            solutionExplanation="Cuando el título resume la tesis, nadie pierde el rumbo aunque mire la diapositiva dos semanas después."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-08" accentColor="rose" objective="Comunicar hallazgos numéricos destacando conclusiones claras sin ruido gráfico." />

          {/* CAP 09 */}
          <h2 id="formatos-digitales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 9. Narrativa en formatos digitales breves: hilos, newsletters y vídeo corto
          </h2>
          <p>
            Adaptar una buena historia a una newsletter semanal, un hilo escrito o un vídeo de 60 segundos exige respetar las reglas físicas de lectura en pantalla pequeña. En el teléfono nadie tolera tres párrafos lentos de contexto antes de saber qué gana leyendo, ni muros compactos de 18 líneas seguidas sin respiro visual.
          </p>
          <p>
            El formato más versátil en comunicación digital actual es la <strong>micro-historia educativa de 120 a 150 palabras</strong>. En cuatro bloques breves —escena inicial, intento fallido, giro de aprendizaje y aplicación inmediata para el lector— entregas valor práctico real con párrafos de <strong>2–3 líneas</strong> que mantienen un ritmo ágil de principio a fin. Este mismo esqueleto se traslada sin fricción a un vídeo breve de un minuto: diez segundos de escena, veinte de obstáculo, veinte de solución concreta y diez de cierre aplicable.
          </p>
          <ProtocolCard
            title="Anatomía de una micro-historia digital de 150 palabras"
            subtitle="Estructura replicable para newsletters, artículos breves, publicaciones profesionales o guiones de 60 segundos"
            duration="120–150 palabras"
            intensity="Lectura móvil"
            accentColor="rose"
            steps={[
              {
                label: "Escena inicial concreta (2 frases)",
                detail: "Sitúa un problema real ocurrido esta semana con un detalle específico que atrape atención en la primera pantalla.",
                cue: "Sin saludos largos ni 'en el correo de hoy quería hablaros sobre...'."
              },
              {
                label: "Tensión y primer intento fallido (2–3 frases)",
                detail: "Cuenta qué probaste primero que no funcionó o qué duda bloqueaba el avance."
              },
              {
                label: "Giro y aprendizaje accionable (2–3 frases)",
                detail: "Muestra el cambio concreto que destrabó el resultado y por qué funcionó."
              },
              {
                label: "Aplicación directa para el lector (1–2 frases)",
                detail: "Cierra con una pregunta práctica, regla de bolsillo o paso único que quien te lee pueda probar hoy mismo.",
                cue: "Mantén párrafos de ≤ 3 líneas en móvil e interlineado limpio."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Escribir bloques densos de 18 líneas seguidas sin pausas visuales"
            myth="Publicar correos o artículos como muros compactos de 300 palabras sin puntos y aparte ni subtítulos."
            consequence="En pantalla móvil un bloque tan denso parece una pared impenetrable y provoca abandono inmediato antes de la cuarta línea."
            evidence="Alterna párrafos cortos de 2–3 frases, subtítulos descriptivos y ejemplos concretos para dar aire visual al ojo."
            explanation="El espacio en blanco no desperdicia pantalla: guía la mirada y reduce la fatiga de lectura."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Redacta una micro-historia educativa de entre 110 y 150 palabras sobre un aprendizaje práctico real de tu última semana usando los 4 bloques.",
              "Compruébala en la pantalla de tu móvil para verificar que ningún párrafo supera las 3–4 líneas."
            ]}
            solutionText={`Ejemplo (124 palabras):\nEl martes perdimos 40 minutos en una llamada de cinco personas intentando elegir proveedor de envíos.\n\nAl principio pedimos opiniones abiertas y cada uno defendía una opción con criterios distintos: precio, velocidad o atención.\n\nCortamos el debate cinco minutos, escribimos en pantalla tres criterios ponderados y puntuamos las tres ofertas sobre datos reales. En ocho minutos teníamos decisión unánime.\n\nCuando un grupo entra en bucle opinando, casi nunca falta información: falta acordar primero los criterios de decisión. Antes de tu próxima reunión importante, escribe los 3 criterios en el encabezado de la agenda.`}
            solutionExplanation="Limitar la extensión por debajo de 150 palabras te obliga a conservar solo la escena esencial y la lección útil."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-09" accentColor="rose" objective="Estructurar micro-relatos educativos claros adaptados a lectura digital." />

          {/* CAP 10 */}
          <h2 id="copywriting-honesto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-rose-600 shrink-0" /> 10. Copywriting honesto: fórmulas PAS y Antes-Después-Puente sin humo
          </h2>
          <p>
            El buen <strong>copywriting</strong> no consiste en convencer a nadie de comprar algo que no necesita mediante trucos psicológicos baratos, sino en explicar con tanta claridad qué problema resuelves que la persona adecuada entienda al instante el valor real —y quien no lo necesita se ahorre su dinero.
          </p>
          <p>
            Dos estructuras clásicas funcionan de maravilla con transparencia absoluta: <strong>PAS</strong> (<em>Problema → Agitación realista del coste → Solución clara</em>) y <strong>BAB</strong> (<em>Antes → Después → Puente</em>). Ambas ordenan el texto alrededor de la realidad verificable del cliente, muestran qué coste práctico ahorra y cierran con un único <strong>Call to Action (CTA)</strong> limpio sin contadores falsos ni urgencia inventada.
          </p>
          <DialogueCompareCard
            title="Copywriting manipulador con humo vs. Copywriting honesto (PAS)"
            context="Página de presentación de una herramienta sencilla para organizar facturas de autónomos."
            beforeLabel="Humo y urgencia falsa (despierta desconfianza)"
            beforeText={`"¡¡ÚLTIMAS 2 PLAZAS — LA OFERTA EXPIRA EN 04:59!! Descubre el secreto revolucionario definitivo para multiplicar tu libertad financiera sin esfuerzo. ¡No te quedes fuera!"`}
            afterLabel="Fórmula PAS transparente y verificable"
            afterText={`"Problema: Pierdes dos horas cada domingo pasando facturas de PDF a hojas de cálculo a mano.\nCoste real: Un solo error de dedo te obliga a rehacer el trimestre o asumir recargos evitables.\nSolución: Una plantilla guiada que extrae los campos clave y exporta tu resumen listo para revisar en 5 minutos. Pruébala gratis con tus próximas 10 facturas."`}
            whyItWorks="No promete milagros ni finge escasez falsa; describe un dolor real con precisión, explica su coste cotidiano y ofrece una prueba concreta sin riesgo."
            accentColor="rose"
          />
          <EditorialTemplateCard
            title="Plantilla combinada PAS y Antes–Después–Puente (BAB)"
            category="Redacción comercial honesta"
            accentColor="rose"
            template={`OPCIÓN A — FÓRMULA PAS (ideal para propuestas y páginas de servicio):
• Problema: [Describe la fricción cotidiana exacta en 1 frase]
• Agitación realista: [Señala el coste real en tiempo, dinero o errores si sigue igual]
• Solución + CTA: [Explica qué hace tu propuesta en lenguaje llano + paso único siguiente]

OPCIÓN B — FÓRMULA ANTES–DESPUÉS–PUENTE (ideal para casos de uso):
• Antes: "Reuniones semanales de 60 minutos sin conclusiones escritas."
• Después: "Llamadas de 25 minutos cerrando con responsables y fechas en 3 líneas."
• Puente: "Usa nuestra agenda de 3 bloques antes de enviar tu próxima invitación."`}
            usageTip="Lee el resultado en voz alta: si te daría vergüenza decírselo cara a cara a un cliente tomando un café, quítale exageraciones."
          />
          <MythVsEvidenceCard
            title="Usar contadores falsos de 'últimas 2 plazas que expiran en 04:59' cada día"
            myth="Insertar temporizadores perpetuos que se reinician cada vez que recargas la página para forzar compras impulsivas."
            consequence="Cualquier usuario detecta el engaño en segundos y asocia tu nombre para siempre con marketing de baja calidad."
            evidence="Indica plazos reales únicamente cuando existan límites genuinos de agenda o plazas, y mantén condiciones estables y claras el resto del año."
            explanation="La credibilidad acumulada a lo largo de los años vende mucho más y genera menos devoluciones que un pico artificial."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Describe un servicio, producto o proyecto interno que ofreces usando 3 frases limpias en formato Antes–Después–Puente.",
              "Asegúrate de incluir una única acción siguiente concreta (CTA) al final."
            ]}
            solutionText={`• Antes: Cada lunes el equipo de ventas revisaba cuatro hojas de cálculo distintas para preparar presupuestos.\n• Después: Generan propuestas coherentes y sin erratas en menos de 8 minutos desde una única plantilla.\n• Puente: Revisa el modelo editable de una página y pruébalo con tu próximo presupuesto esta semana.`}
            solutionExplanation="La claridad honesta atrae clientes bien informados y reduce objeciones desde el primer contacto."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Escenas, Datos y Copywriting"
            question="¿Qué mejora de inmediato tanto un currículum como una diapositiva con gráficas o una página de servicio?"
            options={[
              "Mostrar acciones y resultados concretos verificables en vez de adjetivos genéricos, poner la conclusión en el título del gráfico y evitar urgencia ficticia",
              "Añadir muchos adjetivos como 'disruptivo e integral' y usar tartas 3D de diez colores",
              "Escribir párrafos continuos de 20 líneas sin títulos",
              "Ocultar dificultades pasadas bajo cualquier circunstancia"
            ]}
            correctIndex={0}
            explanation="Exacto: pruebas específicas, jerarquía visual limpia y transparencia."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-10" accentColor="rose" objective="Redactar textos persuasivos transparentes apoyados en hechos y estructura clara." />

          {/* CAP 11 */}
          <h2 id="casos-de-estudio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-rose-600 shrink-0" /> 11. Casos de estudio creíbles mostrando restricciones y errores reales
          </h2>
          <p>
            Un caso de estudio convincente no es un cartel publicitario inflado; es la crónica breve y verificable de un problema real resuelto bajo restricciones reales. Cuando incluyes el punto de partida exacto, las limitaciones de tiempo o presupuesto con las que trabajaste, la decisión concreta que tomaste y el horizonte en que se midió el resultado, tu lector reconoce al instante que la historia ocurrió de verdad.
          </p>
          <p>
            Hay un cuarto elemento que casi nadie añade y que dispara la credibilidad profesional: indicar con claridad <strong>para quién NO aplica</strong> o qué requisito exigió para funcionar. Ese límite honesto filtra expectativas irreales y demuestra criterio técnico por encima de cualquier eslogan. Además, conviene enlazar cada resultado con el esfuerzo real que exigió (horas de implementación, cambios de hábito o formación interna) para que el lector confíe tanto en el proceso como en las cifras finales.
          </p>
          <ScenarioCompareCard
            title="Caso inflado sin contexto vs. Caso de estudio honesto y verificable"
            subtitle="Cómo presentar el resultado de una mejora real en una clínica local"
            accentColor="rose"
            scenarios={[
              {
                label: "Caso inflado",
                badge: "Genera sospecha",
                tone: "rose",
                metrics: [
                  { label: "Titular", value: "¡Multiplicamos x5 resultados!" },
                  { label: "Base y plazo", value: "Omitidos" },
                  { label: "Restricciones", value: "Ninguna mencionada" }
                ],
                summary: "Un porcentaje enorme sin punto de partida (ej. pasar de 1 a 5 en un año) despierta escepticismo inmediato."
              },
              {
                label: "Caso honesto (4 bloques)",
                badge: "Alta credibilidad",
                tone: "emerald",
                metrics: [
                  { label: "Partida", value: "38 % de citas olvidadas/mes" },
                  { label: "Acción", value: "SMS 24 h antes (sin app nueva)" },
                  { label: "Resultado", value: "Bajó al 11 % en 6 semanas" }
                ],
                summary: "Aclara el límite honesto: requiere teléfono móvil activo y actualizar la agenda el día anterior."
              }
            ]}
            takeaway="Dar magnitudes absolutas, horizonte temporal y condiciones de aplicabilidad atrae clientes mucho más maduros."
          />
          <MythVsEvidenceCard
            title="Publicar casos diciendo 'aumentamos un 500 %' sin explicar punto de partida ni plazo"
            myth="Destacar un porcentaje llamativo ocultando que se partía de una base diminuta o que requirió una inversión extraordinaria."
            consequence="Los clientes experimentados detectan la trampa estadística de inmediato y descartan el resto de tu portafolio."
            evidence="Muestra siempre el punto de partida absoluto, la restricción principal, la acción exacta, el resultado en plazo real y el límite de aplicabilidad."
            explanation="La honestidad métrica genera confianza instantánea y cierra objeciones antes incluso de la primera llamada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Documenta un proyecto real tuyo en 200 palabras cubriendo cuatro bloques: punto de partida medible, restricción real, acción elegida y resultado + para quién aplica."
            ]}
            solutionText={`• Punto de partida: despacho contable de 6 personas que tardaba 90 minutos por cierre buscando archivos sueltos.\n• Restricción: sin presupuesto para software nuevo ni tiempo para migraciones largas.\n• Acción: estructura compartida única + nomenclatura fecha-cliente.\n• Resultado y límite: búsqueda reducida a 12 minutos en 4 semanas (requirió 3 semanas de revisión estricta hasta consolidar el hábito).`}
            solutionExplanation="Un único caso bien documentado de 200 palabras vale más que veinte promesas abstractas."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-11" accentColor="rose" objective="Construir casos de estudio honestos con métricas, contexto y restricciones." />

          {/* CAP 12 */}
          <h2 id="ritmo-y-edicion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 12. Ritmo, cadencia y poda editorial: cortar palabras de relleno
          </h2>
          <p>
            Escribir con fuerza rara vez ocurre en el primer borrador; ocurre en la <strong>poda editorial</strong>. Cuando redactas en caliente, tu mente añade muletillas escritas ("cabe destacar que en la actualidad..."), verbos débiles acompañados de sustantivos pesados ("hacer una revisión" en vez de "revisar") y adverbios redundantes que restan velocidad y claridad al texto.
          </p>
          <p>
            El segundo secreto de un texto memorable es la <strong>cadencia</strong>: alternar frases explicativas de longitud media con frases cortas que rematan la idea. Un párrafo compuesto únicamente de oraciones largas asfixia al lector; uno compuesto solo de frases de tres palabras suena telegráfico. Leer tu borrador en voz alta te muestra al segundo dónde te quedas sin aire y dónde conviene cortar un 20 %.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Vicio de edición</th>
                  <th className="p-3.5">Borrador pesado</th>
                  <th className="p-3.5">Versión podada y clara</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Rodeo inicial</td><td className="p-3.5">&quot;Cabe destacar que en la actualidad el uso...&quot;</td><td className="p-3.5">&quot;Hoy el uso de...&quot;</td></tr>
                <tr><td className="p-3.5 font-bold">Voz pasiva larga</td><td className="p-3.5">&quot;La decisión fue tomada por el equipo&quot;</td><td className="p-3.5">&quot;El equipo decidió&quot;</td></tr>
                <tr><td className="p-3.5 font-bold">Verbo débil + sustantivo</td><td className="p-3.5">&quot;Realizar una evaluación detallada&quot;</td><td className="p-3.5">&quot;Evaluar a fondo&quot;</td></tr>
                <tr><td className="p-3.5 font-bold">Adverbios redundantes</td><td className="p-3.5">&quot;Subió muy drásticamente hacia arriba&quot;</td><td className="p-3.5">&quot;Se duplicó en tres meses&quot;</td></tr>
              </tbody>
            </table>
          </div>
          <InteractiveChecklistCard
            storageKey="narrativa-poda-editorial"
            title="Checklist de poda editorial en 3 pasadas antes de enviar o publicar"
            subtitle="Aplica estos cinco controles a cualquier texto clave para ganar claridad recortando un 20 % de relleno"
            accentColor="rose"
            items={[
              {
                id: "poda-calentamiento",
                label: "Revisar si el primer párrafo solo calienta motores y cortarlo",
                detail: "Muchos borradores arrancan con verdadero vigor recién en la tercera o cuarta frase.",
                tag: "Pasada 1"
              },
              {
                id: "poda-verbos",
                label: "Cambiar verbos débiles + sustantivo por verbos activos directos",
                detail: "Sustituye 'llevar a cabo una implementación' por 'implantar' y 'tomar una decisión' por 'decidir'.",
                tag: "Pasada 2"
              },
              {
                id: "poda-adverbios",
                label: "Eliminar adverbios inflados ('muy', 'realmente', 'drásticamente') y jerga",
                detail: "Cuando el verbo y el dato son exactos, el adverbio sobra.",
                tag: "Pasada 2"
              },
              {
                id: "poda-voz-alta",
                label: "Leer el texto completo en voz alta marcando dónde te quedas sin aire",
                detail: "Divide toda frase donde tropieces y alterna frases medias con una corta de remate.",
                tag: "Pasada 3"
              },
              {
                id: "poda-20pct",
                label: "Comprobar la meta de poda (recortar ~20 % sin perder información útil)",
                detail: "Ejemplo: bajar un borrador de 500 palabras a ~400 palabras más nítidas.",
                tag: "Pasada 3"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Enviar el primer borrador directo pensando que el lector apreciará toda tu corriente mental"
            myth="Mandar un documento de 900 palabras tal cual salió del teclado cuando la idea central cabe limpia en 420."
            consequence="Obligas al lector a hacer él mismo el trabajo de edición y provocas que abandone a mitad de lectura."
            evidence="Reserva siempre cinco minutos de poda para recortar al menos un 20 % antes de pulsar enviar."
            explanation="El respeto al tiempo del lector se nota sobre todo en todo el relleno que decidiste quitar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Elige un correo o texto tuyo reciente de unas 250–300 palabras y recórtalo un 20–25 % conservando el 100 % de los hechos útiles."
            ]}
            solutionText={`Ejemplo de poda:\nOriginal (26 palabras): "En el momento actual nos encontramos realizando una revisión exhaustiva con el objetivo principal de poder llevar a cabo una reducción significativa en los tiempos de espera."\nPodado (11 palabras): "Estamos revisando el proceso para reducir los tiempos de espera."`}
            solutionExplanation="Menos palabras de relleno significan más impacto, menos malentendidos y lectura mucho más ágil."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-12" accentColor="rose" objective="Editar textos propios podando rodeos, voz pasiva pesada y relleno." />

          {/* CAP 13 */}
          <h2 id="vulnerabilidad-util" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-rose-600 shrink-0" /> 13. Vulnerabilidad útil frente a exhibicionismo personal en entornos profesionales
          </h2>
          <p>
            Contar un tropiezo real o una duda humana genera una conexión genuina que ningún relato de éxito perfecto logra imitar. Pero en comunicación profesional existe una frontera muy clara: conviene compartir <strong>desde la cicatriz</strong> (una experiencia ya procesada de la que extrajiste un criterio útil para quien te escucha) y evitar volcar en público una <strong>herida abierta</strong> buscando consuelo emocional de una audiencia o de tus clientes.
          </p>
          <p>
            Antes de incluir una anécdota personal delicada en una charla o publicación, aplica dos filtros simples: ¿está emocionalmente procesada? y ¿aporta una herramienta práctica al lector? Usa la <strong>regla 30/70</strong>: dedica como máximo un 30 % del espacio al contexto del fallo y al menos un 70 % al criterio concreto que instauraste después para evitar repetirlo.
          </p>
          <DialogueCompareCard
            title="Falsa humildad / drama forzado vs. Vulnerabilidad útil desde la cicatriz"
            context="Publicación profesional o apertura de charla sobre gestión de proyectos y sobrecarga."
            beforeLabel="Falsa humildad o exhibicionismo calculado"
            beforeText={`"Confieso con lágrimas en los ojos que mi mayor defecto es ser demasiado perfeccionista y trabajar demasiado duro por mis clientes. A veces doy tanto que me olvido de mí..."`}
            afterLabel="Vulnerabilidad sobria orientada al aprendizaje (regla 30/70)"
            afterText={`"Hace dos años acepté tres proyectos a la vez sin dejar margen de imprevistos y entregué uno con cuatro días de retraso. Desde entonces aplico una regla simple: bloqueo un 20 % de colchón en cada calendario y solo confirmo fecha tras revisar la carga real del equipo. Así evitamos repetir el fallo."`}
            whyItWorks="La primera versión suena a maquillaje buscando aplausos; la segunda asume un fallo específico sin victimismo y regala una regla práctica inmediatamente útil para el lector."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Usar fórmulas de 'falsa humildad' o dramas forzados para pedir aplausos en redes"
            myth="Disfrazar virtudes de defectos ('trabajo demasiado', 'soy excesivamente exigente') o dramatizar un pequeño fallo para generar comentarios de apoyo."
            consequence="Las audiencias detectan al instante el artificio emocional y pierden respeto por tu criterio profesional."
            evidence="Cuenta un tropiezo concreto ya resuelto y centra la mayor parte del texto en la regla o salvaguarda práctica que puede ayudar a otros."
            explanation="La sinceridad sobria al servicio del lector construye autoridad duradera sin perder dignidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Redacta una breve anécdota profesional sobre un error real ya superado aplicando la proporción 30 % contexto del tropiezo → 70 % aprendizaje accionable."
            ]}
            solutionText={`30 % tropiezo: "En mi primera presentación ante dirección metí 35 diapositivas y me quedé sin tiempo justo antes de explicar el presupuesto."\n70 % aprendizaje: "Ahora diseño siempre el cierre primero: una diapositiva ABT con la decisión, tres bloques con un dato cada uno y cinco minutos reservados para preguntas. Si alguien interrumpe, la decisión clave ya quedó clara desde el minuto uno."`}
            solutionExplanation="Mantener el foco en la utilidad para el oyente distingue una lección memorable de un desahogo."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-13" accentColor="rose" objective="Compartir aprendizajes de errores pasados con enfoque útil y sobriedad." />

          {/* CAP 14 */}
          <h2 id="banco-historias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-rose-600 shrink-0" /> 14. Cómo construir un banco personal de historias cotidianas verificables
          </h2>
          <p>
            Cuando llega el lunes y tienes que preparar una charla, un boletín o una propuesta comercial, quedarte mirando la pantalla en blanco casi nunca significa que te falten ideas: significa que no capturaste las escenas reales cuando ocurrieron. La memoria borra en 48 horas los detalles específicos —la pregunta exacta de un cliente, el fallo curioso en una entrega, la frase que desbloqueó una reunión— y solo deja resúmenes grises.
          </p>
          <p>
            Las mejores historias profesionales no nacen de hazañas extremas, sino de observaciones cotidianas bien guardadas. Mantener un <strong>banco personal de historias</strong> (una nota fija en el móvil o un cuaderno) y apuntar dos o tres entradas breves cada viernes te dará más de cien ejemplos propios y verificables al cabo de un año, listos para ilustrar cualquier idea sin recurrir a citas gastadas de hace décadas.
          </p>
          <ProtocolCard
            title="Rutina semanal de 5 minutos para alimentar tu banco de relatos"
            subtitle="Cómo capturar materia prima narrativa real antes de que la memoria borre los detalles"
            duration="5 min cada viernes"
            intensity="Hábito ligero"
            accentColor="rose"
            steps={[
              {
                label: "Revisar los momentos de fricción o sorpresa de la semana",
                detail: "Repasa mentalmente tres preguntas: ¿qué pregunta inesperada me hizo un cliente o compañero?, ¿qué salió distinto a lo planeado?, ¿qué pequeño ajuste ahorró tiempo?",
                cue: "Si te hizo sonreír, frustrarte o cambiar de opinión, ahí hay una historia."
              },
              {
                label: "Anotar la ficha mínima de 3 líneas el mismo día",
                detail: "Guarda únicamente: Fecha y contexto + Escena exacta (con 1 detalle concreto) + Lección aplicable."
              },
              {
                label: "Etiquetar por tema para recuperar en 5 segundos",
                detail: "Usa 4–5 etiquetas simples (ej. Datos, Clientes, Errores, Límites, Edición) para encontrar ejemplos al instante antes de una presentación."
              }
            ]}
          />
          <EditorialTemplateCard
            title="Ficha de 3 líneas para tu banco personal de historias"
            category="Captura rápida"
            accentColor="rose"
            template={`FECHA Y CONTEXTO: [Ej. 2026-12-03 — llamada con cliente de tienda online]
ETIQUETA: [Ej. Fricción / Diseño / Ventas]

MOMENTO CLAVE (escena observable):
"El cliente preguntó por qué nuestra página de pago pedía 14 campos de dirección postal cuando vendía un curso 100 % digital."

LECCIÓN APLICABLE:
"Quitar fricción innecesaria eleva resultados mucho más que discutir colores de botones."

FORMATO DONDE ENCAJA:
[Apertura de charla / Newsletter semanal / Caso de estudio]`}
            usageTip="Dos entradas de este tamaño cada semana superan las 100 historias propias y auténticas en un solo año."
          />
          <MythVsEvidenceCard
            title="Confiar en que ya te acordarás de aquella conversación brillante dentro de dos meses"
            myth="No apuntar ninguna escena durante el mes y terminar copiando ejemplos ajenos de libros famosos al preparar tu presentación."
            consequence="Tus ejemplos suenan repetidos, pierden autenticidad propia y no conectan con la realidad concreta de tu audiencia."
            evidence="Dedica 30 segundos a guardar fecha, escena exacta y aprendizaje en una nota titulada 'Banco de Historias' en tu teléfono."
            explanation="Tus propios proyectos, fallos y conversaciones cotidianas son tu repertorio narrativo irrepetible."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Crea hoy mismo una nota llamada 'Banco de Historias' en tu aplicación habitual o cuaderno y registra dos situaciones reales de tu último mes usando la ficha de 3 líneas."
            ]}
            solutionText={`Entrada 1:\n• Contexto: Revisión trimestral del equipo.\n• Escena: Cambiamos una tabla de 12 columnas por un gráfico de 1 barra destacada y el ajuste se aprobó en 4 minutos.\n• Lección: La claridad visual ahorra debates largos.\n\nEntrada 2:\n• Contexto: Correo a proveedor.\n• Escena: Al poner la petición y fecha en la primera línea recibí respuesta en 15 minutos en vez de tres días.\n• Lección: Facilitar la lectura acelera las decisiones.`}
            solutionExplanation="Con este archivo vivo nunca volverás a empezar un correo clave o una presentación desde una hoja en blanco."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Casos, Poda y Repertorio"
            question="¿Qué convierte un caso de estudio o historia personal en un recurso profesional de máxima credibilidad?"
            options={[
              "Incluir contexto inicial real, restricciones superadas, resultados con horizonte claro, poda de palabras vacías y un aprendizaje útil ya procesado",
              "Mostrar solo un porcentaje gigante sin base numérica ni límites",
              "Contar crisis emocionales sin resolver buscando compasión",
              "Escribir textos sin editar para sonar más espontáneo"
            ]}
            correctIndex={0}
            explanation="Correcto: hechos contextualizados, edición cuidada y utilidad genuina para el lector."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-14" accentColor="rose" objective="Alimentar continuamente un archivo propio de anécdotas reales aplicables." />

          {/* CAP 15 */}
          <h2 id="plan-30-dias-narrativa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-rose-600 shrink-0" /> 15. Sistema de 30 días para escribir y exponer ideas memorables
          </h2>
          <p>
            La narrativa clara no se perfecciona esperando a escribir un libro o subir a un gran auditorio; se afila en las piezas pequeñas que ya produces cada semana: correos internos, resúmenes de reunión, presentaciones de cinco diapositivas y descripciones de proyecto. Cada mensaje cotidiano es un laboratorio real de estructura, ritmo y precisión.
          </p>
          <p>
            La prueba más fiable de que tu historia funcionó no es un halago educado al terminar, sino la <strong>prueba de recuerdo</strong>: preguntar a un compañero cinco minutos después qué recuerda sin mirar notas y cuál entiende que es el siguiente paso. Este sistema de cuatro semanas convierte esa disciplina en un hábito sencillo y acumulativo: cada viernes tendrás una pieza real publicada o presentada, un criterio más afilado para podar relleno y un banco creciente de ejemplos verificables propios.
          </p>
          <InteractiveChecklistCard
            storageKey="narrativa-plan-30-dias"
            title="Sistema de 30 días para escribir y presentar con claridad narrativa"
            subtitle="Marca cada semana al completar sus prácticas reales en tu trabajo o proyecto personal"
            accentColor="rose"
            items={[
              {
                id: "nar-sem1-abt-banco",
                label: "Semana 1 — Banco de historias y 3 resúmenes ABT reales",
                detail: "Captura 3 escenas cotidianas en tu nota y redacta 3 correos o aperturas de reunión usando Y / PERO / POR TANTO.",
                tag: "Semana 1"
              },
              {
                id: "nar-sem2-show-poda",
                label: "Semana 2 — Show, Don't Tell y poda editorial del 20 %",
                detail: "Cambia adjetivos vagos por pruebas concretas y recorta un 20 % en tus dos textos o informes más largos de la semana.",
                tag: "Semana 2"
              },
              {
                id: "nar-sem3-datos-gancho",
                label: "Semana 3 — Una gráfica narrativa y un gancho de 10 segundos",
                detail: "Rediseña una diapositiva con titular-conclusión, gris neutro + 1 color de acento, y abre tu siguiente charla sin rodeos.",
                tag: "Semana 3"
              },
              {
                id: "nar-sem4-caso-prueba",
                label: "Semana 4 — Caso de estudio honesto y prueba de recuerdo",
                detail: "Publica o expone un caso de 200 palabras con restricciones reales y pregunta a un colega qué recuerda exactamente tras leerlo.",
                tag: "Semana 4"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Esperar a escribir un libro o dar una gran conferencia para practicar storytelling"
            myth="Guardar toda esta teoría en una carpeta 'para cuando tenga una gran ponencia' mientras sigues enviando correos confusos cada lunes."
            consequence="Sin entrenamiento semanal en piezas cortas, el día que llegue la gran presentación volverás a tus viejos hábitos rígidos."
            evidence="Aplica hoy mismo el método ABT, la poda del 20 % y las pruebas específicas en tus correos, informes y reuniones de 10 minutos."
            explanation="Dominar lo pequeño cada semana te prepara con soltura para cualquier escenario grande."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Envía tu pieza práctica de la Semana 1 a un compañero de confianza y hazle únicamente esta pregunta tras leerla: '¿Qué idea principal recuerdas sin volver a mirar el texto y qué acción te pide?'"
            ]}
            solutionText={`Criterio de éxito:\nSi tu lector resume la tesis y el siguiente paso en 15 segundos con sus propias palabras, tu estructura ABT y tu poda editorial funcionaron. Si duda o pregunta "¿y qué hay que hacer?", sube la conclusión al principio y corta el segundo párrafo.`}
            solutionExplanation="Medir tus textos por el recuerdo real del lector vale más que cualquier felicitación superficial."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Sistema Editorial Continuo"
            question="¿Cuál es la mejor prueba práctica de que una presentación o texto narrativo cumplió su función?"
            options={[
              "Que quien lo escuchó o leyó recuerde sin notas la idea principal, entienda el problema y sepa cuál es el siguiente paso concreto",
              "Que el documento supere las diez páginas con vocabulario complejo",
              "Que incluya doce anécdotas no relacionadas con el tema",
              "Que nadie haga ninguna pregunta por confusión"
            ]}
            correctIndex={0}
            explanation="Correcto: claridad memorable orientada a comprensión y acción real."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-15" accentColor="rose" objective="Consolidar un sistema semanal de captura, edición y relato claro." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-rose-600 shrink-0" /> 6 Guiones y Plantillas de Narrativa Práctica
          </h2>
          <p className="text-slate-600 mb-8">
            Modelos editoriales listos para copiar y adaptar en tus presentaciones, propuestas comerciales, auditorías de textos, casos de estudio y banco personal de historias.
          </p>

          <EditorialTemplateCard
            title="1. Plantilla de pitch ejecutivo ABT (Y / Pero / Por tanto)"
            category="Nivel: Principiante"
            accentColor="rose"
            template={`ESTRUCTURA EN UNA ORACIÓN (meta ≤ 45 palabras):
[Situación de partida compartida] Y [fortaleza o dato positivo actual],
PERO [obstáculo concreto o métrica que frena el resultado],
POR TANTO, [acción clara que proponemos y plazo].

EJEMPLO COMPLETO:
"Publicamos guías gratuitas útiles Y superamos los 50 temas visitados cada día, PERO varios capítulos resultaban demasiado teóricos para aplicarlos rápido; POR TANTO, estamos rehaciendo cada guía con plantillas copiables y ejercicios reales este trimestre."

TEST DE COMPROBACIÓN:
¿Se entiende la tensión sin explicar nada más? [Sí / No]
¿Queda clara la acción siguiente? [Sí / No]`}
            usageTip="Pon tu oración ABT en la primera diapositiva o en las tres primeras líneas de cualquier propuesta escrita."
          />

          <EditorialTemplateCard
            title="2. Ficha de caso de estudio honesto en 5 bloques"
            category="Nivel: Principiante"
            accentColor="rose"
            template={`TÍTULO CON RESULTADO REAL: [Ej. Cómo un despacho de 6 personas redujo de 90 a 12 minutos la búsqueda de archivos en cierres]

1. CLIENTE Y CONTEXTO INICIAL:
   Despacho contable de 6 personas saturado al final de cada trimestre.

2. OBSTÁCULO Y RESTRICCIÓN REAL:
   Cada empleado guardaba archivos con nombres distintos en carpetas locales y no había presupuesto para software nuevo.

3. CAMBIO APLICADO:
   Estructura compartida única + nomenclatura fecha-cliente + revisión semanal de 10 minutos.

4. RESULTADO MEDIBLE (con horizonte):
   Tiempo de búsqueda por cierre reducido de 90 minutos a 12 minutos tras 4 semanas.

5. LÍMITE HONESTO (cuándo aplica y qué exige):
   Requirió 3 semanas de disciplina estricta revisando los nombres cada viernes; no funciona si el equipo mantiene carpetas privadas paralelas.`}
            usageTip="El bloque 5 ('Límite honesto') es el que convierte un testimonio normal en una prueba comercial de altísima confianza."
          />

          <EditorialTemplateCard
            title="3. Lista de auditoría de jerga vacía y adjetivos huecos"
            category="Nivel: Intermedio"
            accentColor="rose"
            template={`PALABRAS SOSPECHOSAS PARA CAZAR Y ELIMINAR DE TUS TEXTOS:
× Disruptivo / revolucionario / innovador → Sustituir por qué hace distinto en la práctica.
× Sinergias / integral 360 / holístico → Sustituir por las 2 o 3 piezas exactas que conecta.
× Líder indiscutible / máxima excelencia → Sustituir por una cifra, caso o garantía verificable.
× Proactivo / apasionado / resolutivo → Sustituir por un logro concreto con verbo de acción.
× Hacer un double click / bajar a tierra → Sustituir por "profundizar en" o "aplicar hoy en pasos".

REGLA DE ORO (PRUEBA DE LA CÁMARA):
Si una cámara de cine no puede grabar esa palabra ni una tabla puede medirla, cámbiala por una escena o un dato concreto.`}
            usageTip="Pasa esta lista por tu portada web, tu perfil profesional y tu próxima propuesta comercial antes de publicarlos."
          />

          <EditorialTemplateCard
            title="4. Ficha semanal para tu banco personal de historias"
            category="Nivel: Intermedio"
            accentColor="rose"
            template={`FECHA: [AAAA-MM-DD]
ETIQUETA TEMÁTICA: [Presentaciones / Clientes / Liderazgo / Errores / Productividad]

ESCENA CONCRETA (2–3 líneas con un detalle visual o frase real):
Ej.: "Mostramos una gráfica de una sola barra destacada frente a 12 celdas grises y dirección aprobó el ajuste en 4 minutos."

APRENDIZAJE CENTRAL (1 frase):
Ej.: "Reducir el ruido visual ahorra debates largos y acelera decisiones."

DÓNDE PUEDO USARLA:
[ ] Apertura de charla   [ ] Newsletter   [ ] Propuesta comercial   [ ] Caso de estudio`}
            usageTip="Guarda esta plantilla vacía en la parte superior de tu nota 'Banco de Historias' para duplicarla cada viernes en 2 minutos."
          />

          <EditorialTemplateCard
            title="5. Hoja de poda editorial del 20 % y control de lectura móvil"
            category="Nivel: Intermedio"
            accentColor="rose"
            template={`CONTROL NUMÉRICO DE PODA:
• Palabras del primer borrador: _____ palabras
• Meta tras poda del 20 % (multiplicar por 0,8): _____ palabras
• Palabras que voy a recortar: _____ palabras

CUATRO CORTES DE ALTO IMPACTO:
1. Recortar el párrafo de calentamiento inicial si la tesis real empieza más abajo.
2. Sustituir rodeos ('cabe destacar que', 'en el marco actual') por inicio directo.
3. Pasar voz pasiva ('fue aprobado por dirección') a voz activa ('dirección aprobó').
4. Partir cualquier párrafo que supere 3–4 líneas en pantalla móvil y leer en voz alta buscando cadencia natural.`}
            usageTip="Dejar reposar el borrador al menos 30 minutos antes de podarlo te permite ver repeticiones que en caliente resultan invisibles."
          />

          <EditorialTemplateCard
            title="6. Auditor de equilibrio foco-lector vs. egocentrismo en portadas"
            category="Nivel: Intermedio-Avanzado"
            accentColor="rose"
            template={`TEST EN 60 SEGUNDOS PARA TU PORTADA, BIO O CORREO DE PRESENTACIÓN:

1. CONTEO DE PRONOMBRES EN LOS PRIMEROS 2 PÁRRAFOS:
   • Veces que aparece "nosotros / nuestro / yo / somos / nuestra empresa": ___
   • Veces que aparece "tú / tus / tu equipo / tu negocio / ahorras / logras": ___
   • Regla de equilibrio: las menciones orientadas al lector deben ser ≥ a las menciones sobre ti.

2. CHECKLIST DE GUÍA COMPETENTE:
   [ ] ¿Nombro en las dos primeras líneas el problema concreto que vive el lector?
   [ ] ¿Aporto al menos 1 dato o ejemplo observable (Show, Don't Tell)?
   [ ] ¿Presento un plan claro de ≤ 3 pasos y un único botón o acción siguiente?`}
            usageTip="Cuando el contador de 'tú' supera al de 'nosotros', la tasa de lectura y respuesta mejora casi de inmediato."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> Glosario de Narrativa y Storytelling (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="rose" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-rose-600 shrink-0" /> Preguntas Frecuentes sobre Storytelling y Copywriting
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-rose-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Referencias clásicas de narrativa y comunicación</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.storytellingwithdata.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Storytelling with Data (Cole Nussbaumer Knaflic) — Principios de claridad visual <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://hbr.org/topic/subject/storytelling" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Harvard Business Review — Narrativa aplicada a estrategia y liderazgo <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.plainlanguage.gov/guidelines/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Plain Language Guidelines — Redacción clara y directa sin rodeos <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Mejora también tus conversaciones y presentaciones en vivo:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/comunicacion-efectiva" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-rose-600 hover:bg-rose-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Comunicación Efectiva
                </Link>
                <Link href="/guias/emprendimiento-digital" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-rose-700 bg-rose-100 hover:bg-rose-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Emprendimiento Digital
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-03-27" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="narrativa-storytelling" category="crecimiento" />
      </main>
    </div>
  );
}
