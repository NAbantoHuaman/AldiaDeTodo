import Link from 'next/link';
import Image from 'next/image';
import {
  MessageCircle, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Compass, Target, Activity, Users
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
              <div className="font-black text-white text-base">6 Plantillas JS/JSON</div>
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
            <a href="#proyectos" className="text-rose-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Guiones y Editores</a>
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
            <strong>Introducción:</strong> Cuando escuchas diapositivas llenas de viñetas desconectadas, tu mente solo procesa datos sueltos y olvida casi todo en una hora. Cuando ordenas esos mismos hechos en una secuencia de <strong>causa, obstáculo y resolución</strong>, activas atención emocional y memoria visual a la vez.
          </p>
          <CodeBlock
            code={`// Comparativa entre lista suelta y relato causal
const comunicacion = {
  listaOlvidable: ["Dato A: coste 12%", "Dato B: retraso 4 dias", "Dato C: nuevo software"],
  hiloNarrativo: "Pagabamos 12% extra por retrasos de 4 dias en envios, hasta que automatizamos el chequeo"
};
console.log(comunicacion.hiloNarrativo);`}
            language="javascript"
            title="datos_vs_hilo_causal.js"
          />
          <CodeBlock
            code={`// Elementos minimos para convertir cualquier informe en relato util
const piezasMinimas = ["Situacion normal", "Quiebre medible", "Accion elegida", "Resultado verificado"];
console.log("Piezas:", piezasMinimas.length);`}
            language="javascript"
            title="piezas_minimas_relato.js"
            output="Piezas: 4"
          />
          <MistakeCard
            title="Pensar que poner 25 cifras en pantalla equivale a explicar una idea"
            language="bash"
            wrongCode={`# Diapositiva con tabla de 8 columnas x 12 filas sin titular ni hilo`}
            errorText="La audiencia se pierde leyendo celdas al azar en lugar de escuchar tu recomendación."
            fixedCode={`# Destacar una sola anomalia significativa con su causa y decision recomendada`}
            explanation="Los datos validan la historia; la historia da sentido a los datos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Toma tres puntos sueltos de un informe reciente tuyo y únelos en una sola oración causal ('antes pasaba X, surgió Y, hicimos Z')."
            ]}
            solutionCode={`// Ejemplo: "Tardabamos 3h en cerrar caja cada viernes, detectamos 4 formatos distintos y unificamos en 1 plantilla de 15 min."`}
            language="javascript"
            solutionExplanation="Un hilo causal claro convierte rutina gris en logro memorable."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-01" accentColor="rose" objective="Organizar hechos sueltos bajo relaciones claras de causa y consecuencia." />

          {/* CAP 02 */}
          <h2 id="publico-como-heroe" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-rose-600 shrink-0" /> 2. Tu público o cliente como protagonista (y tu marca o idea como guía)
          </h2>
          <p>
            <strong>Introducción:</strong> El fallo más caro en páginas web y presentaciones comerciales es abrir diciendo "Somos líderes apasionados fundados en 2018 con visión innovadora". Al lector solo le interesa una cosa al inicio: qué problema suyo resuelves y cómo mejora su vida hoy. El protagonista es él; tú eres el guía con el plano claro.
          </p>
          <CodeBlock
            code={`// Inversion del foco en textos de portada o presentacion
const cambioFoco = {
  egocentrico: "Nuestra plataforma integra 18 modulos propietarios avanzados",
  centradoEnLector: "Cierra tu facturacion mensual en 15 minutos sin errores de hojas de calculo"
};
console.log(cambioFoco.centradoEnLector);`}
            language="javascript"
            title="cliente_como_heroe.js"
          />
          <CodeBlock
            code={`// Papel exacto del guia competente
const rolGuia = {
  1_empatia: "Entiende claramente la frustracion del usuario",
  2_autoridadDiscreta: "Muestra casos o pruebas reales sin arrogancia",
  3_planClaro: "Da 3 pasos simples para empezar sin miedo"
};
console.log(Object.keys(rolGuia).length);`}
            language="javascript"
            title="rol_del_guia_competente.js"
            output="3"
          />
          <MistakeCard
            title="Competir por atención contando lo brillante que eres mientras el usuario busca ayuda práctica"
            language="bash"
            wrongCode={`# Tres parrafos sobre premios de tu empresa antes de decir que producto ofreces`}
            errorText="Si dos héroes compiten por protagonismo, el público desconecta al instante."
            fixedCode={`# Hablar primero de su problema -> presentar tu herramienta -> dar prueba breve de respaldo`}
            explanation="Cuando haces brillar al usuario, confía mucho más en tu criterio como guía."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Revisa el perfil profesional o portada de tu proyecto y cuenta cuántas veces dices 'nosotros/yo' frente a 'tú/tu equipo'."
            ]}
            solutionCode={`// Reescribe el primer parrafo enfocandolo 100 % en el resultado concreto que obtiene quien te lee.`}
            language="javascript"
            solutionExplanation="Cambiar de 'quién soy' a 'cómo te ayudo' duplica interés en 5 segundos."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-02" accentColor="rose" objective="Colocar a la audiencia como protagonista y asumir el papel claro de guía." />

          {/* CAP 03 */}
          <h2 id="conflicto-y-tension" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600 shrink-0" /> 3. Conflicto y fricción real: por qué sin problema no existe historia
          </h2>
          <p>
            <strong>Introducción:</strong> "Todo salió perfecto desde el primer minuto" aburre enseguida porque no genera tensión ni credibilidad. Lo que engancha es ver cómo alguien enfrenta una restricción real (tiempo, dinero, duda, fallo técnico) y qué decisión tomó para superarla.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Nivel del Conflicto</th>
                  <th className="p-3.5">Ejemplo Real</th>
                  <th className="p-3.5">Por qué Engancha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Externo (Práctico)</td><td className="p-3.5">Se cayó el servidor dos horas antes del evento</td><td className="p-3.5">Genera pregunta inmediata: ¿cómo lo salvaron?</td></tr>
                <tr><td className="p-3.5 font-bold">Interno (Duda)</td><td className="p-3.5">Miedo a subir tarifas y perder clientes fijos</td><td className="p-3.5">Conecta emocionalmente por identificación humana</td></tr>
                <tr><td className="p-3.5 font-bold">Filosófico (Criterio)</td><td className="p-3.5">Atajo dudoso frente a transparencia lenta</td><td className="p-3.5">Muestra valores reales sin sermones</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Triangulo minimo de tension honesta
const tensionReal = {
  deseo: "Lanzar tienda local rentable antes de navidad",
  obstaculo: "Solo habia 300 € de presupuesto de anuncios",
  dilema: "Invertir en anuncios caros o crear alianzas con 5 comercios vecinos"
};
console.log(tensionReal.dilema);`}
            language="javascript"
            title="tres_capas_conflicto.js"
          />
          <CodeBlock
            code={`// Prueba acida de interes narrativo
function tieneTension(hayObstaculoClaro) {
  return hayObstaculoClaro ? "Historia con traccion natural" : "Solo descripcion plana: buscar que estuvo en juego";
}
console.log(tieneTension(true));`}
            language="javascript"
            title="prueba_tension_narrativa.js"
            output="Historia con traccion natural"
          />
          <MistakeCard
            title="Omitir dificultades reales por miedo a parecer poco profesional"
            language="bash"
            wrongCode={`# "Triplicamos ventas en 30 dias sin ningun tropiezo ni esfuerzo"`}
            errorText="El lector actual detecta al instante relatos demasiado pulidos y desconfía."
            fixedCode={`# Contar las dos hipotesis fallidas de las primeras semanas antes del acierto`}
            explanation="Mostrar fricciones superadas hace diez veces más creíble tu éxito final."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Toma un caso de éxito tuyo y anota qué obstáculo externo y qué duda interna estuvieron presentes antes de lograrlo."
            ]}
            solutionCode={`// "Estabamos a punto de cancelar el formato hasta que un usuario sugirio simplificarlo a 3 pasos."`}
            language="javascript"
            solutionExplanation="Ese punto de inflexión real es el corazón de tu historia."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-03" accentColor="rose" objective="Identificar fricciones externas e internas genuinas que sostienen la atención." />

          {/* CAP 04 */}
          <h2 id="metodo-abt" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-rose-600 shrink-0" /> 4. El método ABT (Y, Pero, Por tanto) para ordenar cualquier argumento
          </h2>
          <p>
            <strong>Introducción:</strong> Formulado por el científico y cineasta Randy Olson, el <strong>ABT (And, But, Therefore)</strong> es la herramienta más versátil para presentaciones, resúmenes ejecutivos y aperturas de artículos. Sustituye cadenas aburridas de "y además... y luego... y también..." por contraste claro y acción.
          </p>
          <CodeBlock
            code={`function redactarABT(acuerdoY, quiebrePero, solucionPorTanto) {
  return \`\${acuerdoY} Y \${acuerdoY ? "" : ""}PERO \${quiebrePero}, POR TANTO \${solucionPorTanto}.\`;
}
const pitch = "Queremos responder rapido a clientes Y tenemos 4 personas en soporte, PERO cada correo tarda 12 min buscando datos en 3 sistemas, POR TANTO proponemos unificar la ficha este trimestre.";
console.log(pitch);`}
            language="javascript"
            title="formula_abt_ejecutiva.js"
          />
          <CodeBlock
            code={`// Comparativa: AAA (aburrido) vs ABT (efectivo)
const estilo = {
  aaa: "Tenemos datos Y tenemos equipo Y tenemos clientes Y queremos crecer.",
  abt: "Tenemos clientes fieles Y buen margen, PERO perdemos renovaciones al mes 4, POR TANTO revisaremos el onboarding."
};
console.log(estilo.abt);`}
            language="javascript"
            title="aaa_vs_abt.js"
          />
          <MistakeCard
            title="Encadenar presentaciones enteras con conectores 'Y además...' sin nunca señalar la tensión central"
            language="bash"
            wrongCode={`# Diapositiva 1: contexto. Diapositiva 2: mas contexto. Diapositiva 3: otro grafico...`}
            errorText="Sin un 'PERO' nítido que marque qué está roto o en juego, nadie recuerda qué estás pidiendo."
            fixedCode={`# Poner el resumen ABT completo en la diapositiva 1 o primer parrafo`}
            explanation="El cerebro adora la palabra 'pero' porque despierta curiosidad inmediata."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Resume tu proyecto laboral o personal actual en exactamente una oración siguiendo la fórmula Y / PERO / POR TANTO."
            ]}
            solutionCode={`// Practicar tres versiones de 25 palabras afina muchisimo tu claridad estrategica.`}
            language="javascript"
            solutionExplanation="Si no cabe en un ABT claro, todavía no tienes claro tu argumento."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-04" accentColor="rose" objective="Comprimir cualquier argumento complejo usando el patrón Y / PERO / POR TANTO." />

          {/* CAP 05 */}
          <h2 id="gancho-10-segundos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 5. Gancho de los primeros 10 segundos sin clickbait ni promesas falsas
          </h2>
          <p>
            <strong>Introducción:</strong> Tienes pocos segundos para responder la pregunta silenciosa del lector o asistente: "¿por qué debería quedarme a escuchar esto ahora?". Un buen gancho plantea una pregunta relevante, rompe una idea asumida o mete al oyente directo en una escena concreta —y cumple exactamente lo que promete.
          </p>
          <CodeBlock
            code={`// Cuatro aperturas limpias sin exageracion artificial
const aperturasHonestas = {
  escenaMediaRes: "Eran las 08:55 del lunes cuando desaparecio toda la base de facturas del mes...",
  datoContraintuitivo: "Revisamos 40 webs lentas y el 80% del problema venia de una sola foto sin comprimir.",
  preguntaDirecta: "¿Cuantas horas perdiste este mes buscando archivos que sabes que guardaste?",
  costeOculto: "Cada reunion semanal de una hora sin agenda cuesta en realidad cinco horas de equipo."
};
console.log(Object.keys(aperturasHonestas).length);`}
            language="javascript"
            title="cuatro_ganchos_honestos.js"
            output="4"
          />
          <CodeBlock
            code={`// Test rapido anti-clickbait
function pasaFiltroHonestidad(textoCumpleTitular, aportaPruebaReal) {
  return textoCumpleTitular && aportaPruebaReal;
}
console.log("Titular integro:", pasaFiltroHonestidad(true, true));`}
            language="javascript"
            title="filtro_anti_clickbait.js"
            output="Titular integro: true"
          />
          <MistakeCard
            title="Arrancar charlas agradeciendo durante tres minutos o disculpándose por las diapositivas"
            language="bash"
            wrongCode={`# "Bueno gracias por venir, no pude dormir bien y las letras salieron pequeñas pero..."`}
            errorText="Desperdicia tu pico máximo de atención inicial en excusas irrelevantes."
            fixedCode={`# Abrir directo con gancho de 20 segundos -> luego saludo breve y mapa de la charla`}
            explanation="Captas primero el interés y después contextualizas con calma."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Toma tu último artículo, vídeo o correo clave y reescribe su primera frase usando una de las 4 fórmulas anteriores."
            ]}
            solutionCode={`// Cortar los primeros 2 parrafos de calentamiento suele dejar el verdadero gancho ya enterrado en el parrafo 3.`}
            language="javascript"
            solutionExplanation="Casi todo borrador mejora recortando sus tres primeras frases introductorias."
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
            <strong>Introducción:</strong> Decir "soy muy puntual" o "nuestra app es intuitiva" es <em>contar</em> (y nadie lo cree por decreto). Mostrar cómo llegaste 10 minutos antes bajo lluvia o cómo un usuario nuevo completó su primer envío en 42 segundos sin leer manual es <em>mostrar</em> —y resulta irresistiblemente creíble.
          </p>
          <CodeBlock
            code={`const mostrarVsContar = {
  contarDebil: "Somos rapidos y nos preocupamos mucho por los clientes.",
  mostrarFuerte: "Cuando un pedido se atrasa mas de 2h en aduana, avisamos proactivamente antes de que pregunten y enviamos reemplazo el mismo dia."
};
console.log(mostrarVsContar.mostrarFuerte);`}
            language="javascript"
            title="show_dont_tell_negocios.js"
          />
          <CodeBlock
            code={`// Regla de sustitucion de adjetivos calificativos por escenas o hechos
const reglaEscena = "Cada vez que escribas 'excelente', 'facil' o 'estresante', pregunta: ¿que veria una camara de cine ahi?";
console.log(reglaEscena);`}
            language="javascript"
            title="prueba_camara_cine.js"
          />
          <MistakeCard
            title="Llenar currículums y webs de adjetivos autoproclamados ('proactivo', 'disruptivo', 'líder')"
            language="bash"
            wrongCode={`# "Profesional altamente resolutivo, apasionado por la excelencia y sinergias"`}
            errorText="Son palabras gastadas que aparecen idénticas en millones de perfiles."
            fixedCode={`# "Reduje un 35% las incidencias de soporte escribiendo 12 guias con capturas que usaron 400 clientes"`}
            explanation="Verbo de acción + resultado concreto convence mil veces más que diez adjetivos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Caza dos adjetivos genéricos en tu bio o propuesta comercial y cámbialos hoy por hechos visibles o conductas comprobables."
            ]}
            solutionCode={`// Ejemplo: cambiar "atencion personalizada" por "hablas directo con el tecnico que lleva tu proyecto sin bots ni centralitas".`}
            language="javascript"
            solutionExplanation="Los hechos específicos crean imágenes mentales inmediatas."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-06" accentColor="rose" objective="Sustituir adjetivos abstractos por escenas observables y pruebas reales." />

          {/* CAP 07 */}
          <h2 id="detalles-especificos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-rose-600 shrink-0" /> 7. Detalles específicos frente a adjetivos vacíos y jerga corporativa
          </h2>
          <p>
            <strong>Introducción:</strong> La paradoja narrativa dice que cuanto más específico y concreto es un detalle real, más universal resulta emocionalmente. Hablar de "una taza de café fría al lado del portátil a las 23:10" conecta infinitamente más que decir "trabajé mucho por la noche".
          </p>
          <CodeBlock
            code={`// Transformacion de lenguaje nebuloso a especifico
const especificar = {
  vago: "Mejoramos mucho la velocidad con gran esfuerzo.",
  preciso: "Bajamos la carga de 4,8 s a 0,9 s quitando dos librerias pesadas que nadie usaba."
};
console.log(especificar.preciso);`}
            language="javascript"
            title="detalle_especifico.js"
          />
          <CodeBlock
            code={`// Diccionario para limpiar jerga inflada
const traductorJerga = {
  "hacer un double click": "profundizar en este punto",
  "bajar a tierra": "aplicar hoy en pasos",
  "solucion integral 360": "herramienta que hace A y B"
};
console.log(Object.keys(traductorJerga).length);`}
            language="javascript"
            title="limpiador_jerga.js"
            output="3"
          />
          <MistakeCard
            title="Redondear todo a frases vacías pensando que suena más formal"
            language="bash"
            wrongCode={`# "Hemos implementado optimizaciones sustanciales en diversos frentes"`}
            errorText="La vaguedad suena burocrática o evasiva, como si intentaras ocultar falta de avance real."
            fixedCode={`# "Corregimos los tres fallos de cobro reportados esta semana; la tasa de error bajo al 0,2 %"`}
            explanation="El lenguaje sencillo y exacto transmite dominio real del tema."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Elige un texto tuyo reciente y subraya cualquier frase que podría haber escrito un competidor sin cambiar ni una letra; hazla específica."
            ]}
            solutionCode={`// Si tu competidor puede copiar y pegar tu eslogan sin cambiar nada, todavia es demasiado generico.`}
            language="javascript"
            solutionExplanation="Los detalles concretos te diferencian sin exagerar."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-07" accentColor="rose" objective="Aportar credibilidad inmediata sustituyendo vaguedades por cifras y detalles." />

          {/* CAP 08 */}
          <h2 id="storytelling-con-datos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600 shrink-0" /> 8. Storytelling con datos en presentaciones ejecutivas e informes
          </h2>
          <p>
            <strong>Introducción:</strong> Una gráfica sin contexto pide demasiado trabajo mental al comité. En el enfoque de Cole Nussbaumer Knaflic (<em>Storytelling with Data</em>), cada gráfico responde: ¿qué cambió?, ¿por qué ocurrió? y ¿qué acción concreta propones ahora?
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Elemento Visual</th>
                  <th className="p-3.5">Error Común</th>
                  <th className="p-3.5">Enfoque Narrativo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Título de Diapositiva</td><td className="p-3.5">"Ventas Q1–Q4 2026"</td><td className="p-3.5">"Las renovaciones cayeron 18 % en Q3 tras subir precios"</td></tr>
                <tr><td className="p-3.5 font-bold">Color</td><td className="p-3.5">8 colores arcoíris en barras</td><td className="p-3.5">Gris neutro de fondo + 1 solo color acento en el hallazgo</td></tr>
                <tr><td className="p-3.5 font-bold">Anotación</td><td className="p-3.5">Dejar al oyente adivinar el pico</td><td className="p-3.5">Etiqueta directa junto al punto explicando la causa</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Titular de accion en una diapositiva con grafico
const slideEfectiva = {
  tituloConclusion: "El 72 % de bajas ocurre antes del dia 14: simplificar primer arranque",
  colorPrincipal: "destacar unicamente barra del dia 1-14 en rose; resto en gris suave",
  preguntaDeCierre: "¿Aprobamos acortar formulario de 11 campos a 3 esta semana?"
};
console.log(slideEfectiva.tituloConclusion);`}
            language="javascript"
            title="diapositiva_con_datos.js"
          />
          <CodeBlock
            code={`// Limpieza visual rapida antes de presentar
const podaGrafica = ["quitar bordes 3D", "quitar rejilla pesada", "etiquetar directo en barra"];
console.log(podaGrafica.length);`}
            language="javascript"
            title="limpiar_ruido_visual.js"
            output="3"
          />
          <MistakeCard
            title="Usar gráficos de tarta con nueve porciones de colores chillones"
            language="bash"
            wrongCode={`# Tarta 3D inclinada con 9 categorias del 4% al 15%`}
            errorText="El ojo humano compara pésimamente áreas y ángulos inclinados; imposible ordenarlas rápido."
            fixedCode={`# Usar grafico de barras horizontales ordenadas de mayor a menor con gris + 1 acento`}
            explanation="Ordenar barras permite captar la diferencia exacta en menos de dos segundos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Cambia el título descriptivo de un gráfico de tu último informe por un titular de una frase que exprese la conclusión principal."
            ]}
            solutionCode={`// Ejemplo: cambiar "Soporte Tickets 2026" por "Dos errores repetidos causan el 60 % de llamadas a soporte".`}
            language="javascript"
            solutionExplanation="Cuando el título resume la conclusión, nadie pierde el rumbo."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-08" accentColor="rose" objective="Comunicar hallazgos numéricos destacando conclusiones claras sin ruido gráfico." />

          {/* CAP 09 */}
          <h2 id="formatos-digitales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600 shrink-0" /> 9. Narrativa en formatos digitales breves: hilos, newsletters y vídeo corto
          </h2>
          <p>
            <strong>Introducción:</strong> Adaptar una historia a un correo semanal, hilo escrito o vídeo de 60 segundos exige ajustar el ritmo: en pantalla pequeña nadie espera tres minutos de introducción lenta antes de entender de qué trata la pieza.
          </p>
          <CodeBlock
            code={`// Anatomia de micro-historia educativa de 150 palabras (newsletter / post)
const microHistoria = {
  1_escenaInicial: "2 frases situando el problema real ocurrido esta semana",
  2_tensionYError: "Que intentamos primero que no funciono",
  3_giroAprendizaje: "El cambio concreto que destrabo el resultado",
  4_aplicacionLector: "Una pregunta o plantilla util para quien lee hoy"
};
console.log(Object.keys(microHistoria).length);`}
            language="javascript"
            title="microhistoria_digital.js"
            output="4"
          />
          <CodeBlock
            code={`// Regla de parrafos cortos para lectura movil
const formatoMovil = "Maximo 2-3 lineas por parrafo en pantalla movil + interlineado limpio";
console.log(formatoMovil);`}
            language="javascript"
            title="formato_lectura_movil.js"
          />
          <MistakeCard
            title="Escribir bloques densos de 18 líneas seguidas sin pausas visuales en artículos o correos"
            language="bash"
            wrongCode={`# Muro compacto de 300 palabras sin puntos y aparte ni respiro`}
            errorText="En móvil parece una pared impenetrable y provoca abandono inmediato."
            fixedCode={`# Alternar parrafos breves de 2-3 frases con subtítulos claros y ejemplos`}
            explanation="El aire visual guía el ojo y mantiene ritmo ágil."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Redacta un borrador de 120 palabras siguiendo los 4 bloques de micro-historia sobre algo práctico que aprendiste trabajando esta semana."
            ]}
            solutionCode={`// Cortar por debajo de 150 palabras obliga a ir directo a la idea central sin relleno.`}
            language="javascript"
            solutionExplanation="Escribir breve bien exige más claridad que escribir largo."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-09" accentColor="rose" objective="Estructurar micro-relatos educativos claros adaptados a lectura digital." />

          {/* CAP 10 */}
          <h2 id="copywriting-honesto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-rose-600 shrink-0" /> 10. Copywriting honesto: fórmulas PAS y Antes-Después-Puente sin humo
          </h2>
          <p>
            <strong>Introducción:</strong> Explicar bien qué problema resuelves ayuda a que quien sí necesita tu servicio te entienda y quien no lo necesita no pierda su dinero. Las estructuras <strong>PAS</strong> (Problema-Agitación-Solución) y <strong>BAB</strong> (Antes-Después-Puente) funcionan perfectamente con transparencia total, sin inventar escasez falsa ni promesas irreales.
          </p>
          <CodeBlock
            code={`// Estructura PAS transparente para pagina o propuesta
const ejemploPAS = {
  problema: "Pierdes cada domingo 2 horas pasando facturas de PDF a Excel a mano.",
  agitacionRealista: "Un error de dedo te cuesta recargos o rehacer el trimestre entero.",
  solucionTransparente: "Plantilla automatizada que lee campos clave y exporta CSV listo para revisar en 5 min."
};
console.log(ejemploPAS.solucionTransparente);`}
            language="javascript"
            title="copywriting_pas_honesto.js"
          />
          <CodeBlock
            code={`// Estructura Antes - Despues - Puente (BAB)
const ejemploBAB = {
  antes: "Reuniones semanales de 60 minutos sin conclusiones escritas.",
  despues: "Llamadas de 25 min cerrando con responsables y fechas en 3 lineas.",
  puente: "Usa nuestra agenda de 3 bloques antes de enviar la proxima invitacion."
};
console.log(ejemploBAB.despues);`}
            language="javascript"
            title="formula_bab_clara.js"
          />
          <MistakeCard
            title="Usar contadores falsos de 'últimas 2 plazas que expiran en 04:59' cada día"
            language="bash"
            wrongCode={`# Temporizador perpetuo que vuelve a empezar cada vez que recargas la pagina`}
            errorText="Hoy cualquiera comprueba el truco en segundos y queda asociado a estafa de baja calidad."
            fixedCode={`# Explicar plazos reales cuando existen de verdad o garantizar condiciones estables y honestas`}
            explanation="La credibilidad compuesta vale cien veces más que un pico forzado de ventas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Describe un servicio o proyecto que ofreces usando 3 frases limpias en formato Antes–Después–Puente."
            ]}
            solutionCode={`// Probar leerlo en voz alta asegura que no suene a anuncio exagerado, sino a conversacion util.`}
            language="javascript"
            solutionExplanation="Claridad transparente convierte mejor con menos arrepentimientos."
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
            <strong>Introducción:</strong> Un caso de éxito real tiene cuatro actos sencillos: contexto inicial difícil, qué probaste o elegiste bajo restricciones reales, qué resultado dio y para quién NO aplica esa solución. Ese último matiz dispara la confianza.
          </p>
          <CodeBlock
            code={`// Plantilla de caso de estudio en 4 bloques medibles
const casoEstudio = {
  puntoPartida: "Clinica local con 38 % de citas olvidadas al mes",
  restriccion: "Equipo de recepcion saturado sin presupuesto para app nueva",
  accion: "Recordatorio SMS automatico 24h antes con confirmacion en 1 palabra",
  resultadoYAplicabilidad: "Bajo inasistencia al 11 % en 6 semanas (requiere numero movil activo)"
};
console.log(casoEstudio.resultadoYAplicabilidad);`}
            language="javascript"
            title="caso_estudio_creible.js"
          />
          <MistakeCard
            title="Publicar casos diciendo 'aumentamos un 500 %' sin explicar punto de partida ni plazo"
            language="bash"
            wrongCode={`# "Cliente paso a multiplicar x5 su facturacion" (de 1 cliente a 5 en un año entero)`}
            errorText="Porcentajes enormes sin base numérica ni contexto despiertan escepticismo instantáneo."
            fixedCode={`# Dar magnitudes absolutas claras, periodo exacto y condicion de contexto`}
            explanation="La honestidad métrica atrae clientes maduros mucho mejores."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Documenta un proyecto real tuyo con los 4 campos de la plantilla incluyendo explícitamente una restricción o límite que encontraste."
            ]}
            solutionCode={`// Un caso bien documentado de 250 palabras vale mas que veinte promesas generales.`}
            language="javascript"
            solutionExplanation="Las historias verificables cierran objeciones antes de la llamada."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-11" accentColor="rose" objective="Construir casos de estudio honestos con métricas, contexto y restricciones." />

          {/* CAP 12 */}
          <h2 id="ritmo-y-edicion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> 12. Ritmo, cadencia y poda editorial: cortar palabras de relleno
          </h2>
          <p>
            <strong>Introducción:</strong> Escribir bien suele ser reescribir quitando grasa. Alternar frases de longitud media con frases cortas da musicalidad al texto, y leerlo en voz alta antes de enviarlo detecta al segundo pasajes enredados o aburridos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Vicio de Edición</th>
                  <th className="p-3.5">Borrador Pesado</th>
                  <th className="p-3.5">Versión Podada y Clara</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Rodeo Inicial</td><td className="p-3.5">"Cabe destacar que en la actualidad el uso..."</td><td className="p-3.5">"Hoy el uso de..."</td></tr>
                <tr><td className="p-3.5 font-bold">Voz Pasiva Larga</td><td className="p-3.5">"La decisión fue tomada por el equipo"</td><td className="p-3.5">"El equipo decidió"</td></tr>
                <tr><td className="p-3.5 font-bold">Adverbios Redundantes</td><td className="p-3.5">"Subió muy drásticamente hacia arriba"</td><td className="p-3.5">"Se duplicó en tres meses"</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Checklist de 3 pasadas rapidas de edicion
const podaTresPasadas = [
  "1. Cortar primer parrafo si solo sirve para calentar motores",
  "2. Cambiar verbos debiles + sustantivo ('hacer una revision') por verbo directo ('revisar')",
  "3. Leer en voz alta marcando donde te quedas sin aire para partir frases"
];
console.log(podaTresPasadas.length);`}
            language="javascript"
            title="poda_editorial_3_pasos.js"
            output="3"
          />
          <MistakeCard
            title="Enviar el primer borrador directo pensando que el lector apreciará leer toda tu corriente mental"
            language="bash"
            wrongCode={`# Texto de 900 palabras cuando la idea real cabe limpia en 420 palabras`}
            errorText="Dejar que el lector pode mentalmente tu texto hace que pierda interés a la mitad."
            fixedCode={`# Recortar un 20 % siempre que termines un borrador importante`}
            explanation="El respeto al lector se nota sobre todo en lo que decidiste quitar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Toma un correo o entrada de blog tuya de 300 palabras e intenta reducirla a 210 conservando exactamente toda la información útil."
            ]}
            solutionCode={`// Notaras de inmediato cuanto relleno automatico solemos arrastrar por costumbre.`}
            language="javascript"
            solutionExplanation="Concisión y precisión siempre van de la mano."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-12" accentColor="rose" objective="Editar textos propios podando rodeos, voz pasiva pesada y relleno." />

          {/* CAP 13 */}
          <h2 id="vulnerabilidad-util" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-rose-600 shrink-0" /> 13. Vulnerabilidad útil frente a exhibicionismo personal en entornos profesionales
          </h2>
          <p>
            <strong>Introducción:</strong> Compartir un error o duda humana conecta profundamente, pero existe una frontera clara: <strong>compartir desde la cicatriz ayuda al lector</strong>; volcar en público una herida aún abierta buscando consuelo confunde el rol profesional y suele incomodar a quien lee.
          </p>
          <CodeBlock
            code={`// Filtro antes de compartir una historia personal delicada
function esVulnerabilidadUtil(tieneAprendizajeClaroParaAudiencia, estaEmocionalmenteProcesado) {
  return tieneAprendizajeClaroParaAudiencia && estaEmocionalmenteProcesado;
}
console.log("Publicar historia personal:", esVulnerabilidadUtil(true, true));`}
            language="javascript"
            title="filtro_vulnerabilidad_util.js"
            output="Publicar historia personal: true"
          />
          <MistakeCard
            title="Usar fórmulas falsas de 'falsa humildad' o dramas forzados para pedir aplausos en redes"
            language="bash"
            wrongCode={`# "Confieso con lagrimas que soy demasiado perfeccionista y trabajo demasiado duro"`}
            errorText="Las audiencias detectan enseguida el maquillaje calculado."
            fixedCode={`# Contar un fallo concreto y la regla practica que instauraste despues para no repetirlo`}
            explanation="La sinceridad sobria orientada al aprendizaje ajeno nunca pasa de moda."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Si cuentas un tropiezo en charla o publicación, asegúrate de dedicar más espacio al criterio práctico aprendido que al lamento."
            ]}
            solutionCode={`// Regla 30/70: 30 % contexto del tropiezo -> 70 % aprendizaje accionable para el oyente.`}
            language="javascript"
            solutionExplanation="Mantiene siempre foco de servicio hacia quien te escucha."
          />
          <ChapterCompleteButton guideSlug="narrativa-storytelling" chapterId="nar-13" accentColor="rose" objective="Compartir aprendizajes de errores pasados con enfoque útil y sobriedad." />

          {/* CAP 14 */}
          <h2 id="banco-historias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-rose-600 shrink-0" /> 14. Cómo construir un banco personal de historias cotidianas verificables
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando te piden un ejemplo en directo o tienes que escribir un artículo el lunes, quedarte mirando la pantalla en blanco ocurre porque no capturaste anécdotas reales cuando pasaron. Anotar tres líneas cada viernes construye en meses una biblioteca invaluable.
          </p>
          <CodeBlock
            code={`// Ficha de 3 lineas para tu banco personal de relatos
const entradaBancoHistorias = {
  fechaYContexto: "2026-12-03 — llamada cliente tienda",
  momentoClave: "Pregunto por que la pagina de pago pedia 14 campos si enviaban digital",
  leccionAplicable: "Quitar friccion innecesaria sube conversion mas que cambiar colores de botones"
};
console.log(entradaBancoHistorias.leccionAplicable);`}
            language="javascript"
            title="ficha_banco_historias.js"
          />
          <MistakeCard
            title="Confiar en que ya te acordarás de aquella conversación brillante de hace dos meses"
            language="bash"
            wrongCode={`# No apuntar nada y terminar usando ejemplos inventados o de libros de hace 20 años`}
            errorText="Pierdes frescura y autenticidad propia."
            fixedCode={`# Nota rapida en el movil bajo etiqueta 'Historias reales': fecha + momento + idea`}
            explanation="Tus propios proyectos y conversaciones son tu mina narrativa irrepetible."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Abre una nota titulada 'Banco de Historias' y apunta hoy mismo dos pequeñas situaciones reales de tu último mes."
            ]}
            solutionCode={`// Con 2 entradas por semana tendras mas de 100 ejemplos propios autenticos al acabar el año.`}
            language="javascript"
            solutionExplanation="Nunca volverás a empezar una presentación desde cero."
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
            <strong>Introducción:</strong> La claridad narrativa se afila publicando o presentando piezas reales pequeñas, pidiendo feedback específico sobre dónde dudó la audiencia y mejorando el siguiente borrador.
          </p>
          <CodeBlock
            code={`const planNarrativa30Dias = {
  semana1: "Capturar 3 momentos cotidianos reales + escribir 3 resumenes ABT de trabajo",
  semana2: "Aplicar Show Don't Tell y poda -20% en tus dos correos mas largos",
  semana3: "Diseñar 1 grafico o slide con titular conclusion y color unico de acento",
  semana4: "Publicar o exponer un caso de estudio honesto de 200 palabras con prueba real"
};
console.log(planNarrativa30Dias.semana4);`}
            language="javascript"
            title="plan_narrativa_30_dias.js"
          />
          <MistakeCard
            title="Esperar a escribir un libro o dar una charla TED para empezar a practicar narrativa"
            language="bash"
            wrongCode={`# Guardar toda teoria sin aplicarla a un correo semanal ni a una reunion de 10 min`}
            errorText="Sin práctica en piezas cortas reales la teoría se oxida rápido."
            fixedCode={`# Practicar hoy en correos internos, resúmenes de proyecto y descripciones cortas`}
            explanation="Cada mensaje cotidiano es un campo perfecto para comunicar mejor."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige tu pieza real de la Semana 1 y pruébala con un compañero pidiéndole solo una cosa: '¿Qué recuerdas exactamente después de leerla?'"
            ]}
            solutionCode={`// Lo que tu lector recuerda espontaneamente tras cerrar la pestaña te indica si tu estructura ABT funciono.`}
            language="javascript"
            solutionExplanation="Medir por recuerdo real vale más que cualquier halago superficial."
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
            <Wrench className="w-8 h-8 text-rose-600 shrink-0" /> 6 Guiones y Editores de Narrativa Práctica
          </h2>
          <p className="text-slate-600 mb-8">
            Utilidades en JavaScript y JSON para construir argumentos ABT, auditar jerga vacía, estructurar casos de estudio honestos y alimentar tu banco personal de relatos.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Constructor rápido de pitch ABT (Y / Pero / Por tanto)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function generarPitchABT(situacion, contextoPositivoY, conflictoPero, solucionPorTanto) {
  return \`\${situacion} Y \${contextoPositivoY}. PERO \${conflictoPero}. POR TANTO, \${solucionPorTanto}.\`;
}
console.log(generarPitchABT("Publicamos guias gratis", "superamos 50 temas", "algunas eran muy teoricas", "las rehacemos con ejercicios reales"));`}
              language="javascript"
              title="proyecto_1_generador_abt.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de Caso de Estudio Honesto</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "clienteYContexto": "Despacho contable de 6 personas saturado en cierres trimestrales",
  "obstaculoReal": "Archivos nombrados distinto por cada empleado en carpetas locales",
  "cambioAplicado": "Estructura compartida PARA + nomenclatura fecha-cliente",
  "resultadoMedible": "De 90 minutos buscando archivos por cierre a 12 minutos",
  "limiteHonesto": "Requirio 3 semanas de revision estricta hasta fijar el habito"
}`}
              language="json"
              title="proyecto_2_caso_estudio.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Detector automático de adjetivos vacíos y jerga corporativa</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function auditarJerga(texto) {
  const palabrasSospechosas = ["disruptivo", "revolucionario", "sinergia", "integral 360", "lider indiscutible"];
  const halladas = palabrasSospechosas.filter(p => texto.toLowerCase().includes(p));
  return { limpiarJerga: halladas.length > 0, encontradas: halladas };
}
console.log(auditarJerga("Ofrecemos una solucion disruptivo e integral 360 para ti"));`}
              language="javascript"
              title="proyecto_3_detector_jerga.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Ficha JSON de Entrada para Banco Personal de Historias</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "fecha": "2026-12-05",
  "etiqueta": "Presentaciones / Datos",
  "escena": "Mostramos una grafica de 1 barra frente a 12 celdas y se aprobo el cambio en 4 min",
  "aprendizajeCentral": "La claridad visual ahorra debates largos",
  "formatoSugerido": "Apertura newsletter o charla"
}`}
              language="json"
              title="proyecto_4_banco_relatos.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Auditor de poda del 20 % y longitud media de párrafos</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function metaPoda(palabrasBorrador) {
  return {
    borradorActual: palabrasBorrador,
    metaTrasPoda20: Math.round(palabrasBorrador * 0.8),
    palabrasARecortar: Math.round(palabrasBorrador * 0.2)
  };
}
console.log(metaPoda(500));`}
              language="javascript"
              title="proyecto_5_calculadora_poda.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Verificador de equilibrio foco-lector vs egocentrismo en portada</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function auditarFocoLector(texto) {
  const palabrasNosotros = (texto.match(/\\b(nosotros|nuestro|nuestra|yo|somos)\\b/gi) || []).length;
  const palabrasTu = (texto.match(/\\b(tu|tus|ti|usted|equipo)\\b/gi) || []).length;
  return { palabrasNosotros, palabrasTu, centradoEnCliente: palabrasTu >= palabrasNosotros };
}
console.log(auditarFocoLector("Ahorra tiempo en tu equipo reduciendo tus entregas lentas."));`}
              language="javascript"
              title="proyecto_6_auditor_foco_lector.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-rose-600 shrink-0" /> Glosario de Narrativa y Storytelling (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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
