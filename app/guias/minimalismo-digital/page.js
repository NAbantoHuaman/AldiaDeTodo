import Link from 'next/link';
import Image from 'next/image';
import {
  Smartphone, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Clock, Target, Compass, Brain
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
  title: "Minimalismo Digital desde Cero: Atención, Límites Tecnológicos y Calma (2026)",
  description: "Guía práctica de minimalismo digital en 15 capítulos: filosofía de uso intencional, economía de la atención, auditoría de horas de pantalla, regla coste-beneficio, apagar notificaciones, reinicio digital de 30 días, móvil sobrio, dieta informativa, soledad mental, ocio analógico y 6 protocolos prácticos.",
  openGraph: {
    title: "Minimalismo Digital desde Cero: Atención, Límites Tecnológicos y Calma (2026)",
    description: "Recupera horas cada semana y ordena tu relación con el teléfono, redes y notificaciones sin aislarte del mundo moderno.",
    url: "https://aldiadetodo.com/guias/minimalismo-digital",
    type: "article",
    images: [{ url: '/images/guias/minimalismo.png' }]
  },
  alternates: { canonical: '/guias/minimalismo-digital' },
};

const chapters = [
  { id: "01", label: "Qué es minimalismo digital: intención consciente, no odio a la tecnología", href: "#que-es-minimalismo-digital" },
  { id: "02", label: "Economía de la atención: scroll infinito y recompensas variables en tu móvil", href: "#economia-de-la-atencion" },
  { id: "03", label: "Auditoría honesta de pantalla: medir horas reales y disparadores emocionales", href: "#auditoria-de-pantalla" },
  { id: "04", label: "Principio de coste-beneficio: exigir un retorno claro a cada aplicación", href: "#coste-beneficio-apps" },
  { id: "05", label: "Poda radical de notificaciones: silencio salvo llamadas humanas directas", href: "#poda-notificaciones" },
  { id: "06", label: "El reinicio digital de 30 días (Cal Newport) paso a paso sin dramatismos", href: "#reinicio-30-dias" },
  { id: "07", label: "Rediseñar tu teléfono como herramienta sobria: grises, carpetas y navegador", href: "#telefono-sobrio" },
  { id: "08", label: "Redes sociales en ordenador y ventanas acotadas sin arrastrar en el bolsillo", href: "#redes-en-escritorio" },
  { id: "09", label: "Dieta informativa consciente frente a ansiedad por noticias continuas", href: "#dieta-informativa" },
  { id: "10", label: "Limpieza de correo, boletines y pestañas abiertas que agotan memoria", href: "#limpieza-digital" },
  { id: "11", label: "Recuperar la soledad mental: caminar y esperar sin pantalla ni audio continuo", href: "#recuperar-soledad-mental" },
  { id: "12", label: "Llenar el vacío antes de vaciar: ocio analógico de calidad en casa", href: "#ocio-analogico" },
  { id: "13", label: "Acuerdos digitales con pareja, hijos y amigos sin teléfonos sobre la mesa", href: "#acuerdos-sociales" },
  { id: "14", label: "Higiene digital nocturna y despertar lento sin revisar el móvil en cama", href: "#higiene-nocturna" },
  { id: "15", label: "Tu constitución digital personal para sostener calma todo el año", href: "#constitucion-digital" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Diagnóstico y Freno de Ruido",
    subtitle: "Filosofía intencional, economía atencional, auditoría real, filtro de apps y silencio",
    chapters: [
      { id: "mdi-01", num: "01", label: "Uso intencional", href: "#que-es-minimalismo-digital" },
      { id: "mdi-02", num: "02", label: "Economía atencional", href: "#economia-de-la-atencion" },
      { id: "mdi-03", num: "03", label: "Auditoría de horas", href: "#auditoria-de-pantalla" },
      { id: "mdi-04", num: "04", label: "Filtro coste-beneficio", href: "#coste-beneficio-apps" },
      { id: "mdi-05", num: "05", label: "Apagar alertas", href: "#poda-notificaciones" },
    ],
  },
  {
    levelNumber: 2,
    title: "Reinicio de 30 Días y Móvil Sobrio",
    subtitle: "Protocolo de 30 días, móvil limpio, redes en escritorio, noticias y bandeja limpia",
    chapters: [
      { id: "mdi-06", num: "06", label: "Reinicio 30 días", href: "#reinicio-30-dias" },
      { id: "mdi-07", num: "07", label: "Móvil herramienta", href: "#telefono-sobrio" },
      { id: "mdi-08", num: "08", label: "Redes en ordenador", href: "#redes-en-escritorio" },
      { id: "mdi-09", num: "09", label: "Dieta informativa", href: "#dieta-informativa" },
      { id: "mdi-10", num: "10", label: "Limpieza digital", href: "#limpieza-digital" },
    ],
  },
  {
    levelNumber: 3,
    title: "Atención Humana, Ocio y Sueño",
    subtitle: "Caminar sin auriculares, aficiones manuales, sobremesas reales e higiene nocturna",
    chapters: [
      { id: "mdi-11", num: "11", label: "Soledad mental", href: "#recuperar-soledad-mental" },
      { id: "mdi-12", num: "12", label: "Ocio analógico", href: "#ocio-analogico" },
      { id: "mdi-13", num: "13", label: "Acuerdos en mesa", href: "#acuerdos-sociales" },
      { id: "mdi-14", num: "14", label: "Higiene nocturna", href: "#higiene-nocturna" },
    ],
  },
  {
    levelNumber: 4,
    title: "Constitución Digital Duradera",
    subtitle: "Reglas propias claras para que la tecnología trabaje a tu favor",
    chapters: [
      { id: "mdi-15", num: "15", label: "Reglas personales", href: "#constitucion-digital" },
    ],
  },
];

const glossaryTerms = [
  { term: "Minimalismo Digital", definition: "Filosofía de uso tecnológico propuesta por Cal Newport que consiste en concentrar tu tiempo online en pocas herramientas cuidadosamente elegidas que apoyan tus valores.", example: "Elegir qué sí sirve y apartar todo el resto" },
  { term: "Economía de la Atención", definition: "Modelo de negocio en que plataformas gratuitas compiten maximizando minutos frente a pantalla y recolecciones de datos.", example: "Autoplay y listas infinitas sin punto final" },
  { term: "Recompensa Variable", definition: "Mecanismo psicológico donde nunca sabes si al deslizar habrá algo emocionante o aburrido, disparando comprobación compulsiva.", example: "Tirar hacia abajo para refrescar el muro" },
  { term: "Scroll Infinito", definition: "Diseño de interfaz que carga contenido nuevo sin fin impidiendo pausas naturales para decidir parar.", example: "A diferencia de terminar la página de un diario" },
  { term: "Reinicio Digital (Declutter)", definition: "Periodo acotado de 30 días retirando tecnologías opcionales no esenciales para reevaluar desde cero qué reincorporar y bajo qué reglas.", example: "Borrar apps sociales del móvil un mes" },
  { term: "Móvil Sobrio", definition: "Configuración deliberada de tu smartphone sin iconos llamativos en inicio, en escala de grises y con solo utilidades reales.", example: "Mapas, llamadas, cámara, banco y notas" },
  { term: "FOMO (Fear Of Missing Out)", definition: "Miedo ansioso a perderte noticias, eventos o conversaciones si no miras el teléfono cada pocos minutos.", example: "Se reduce tras 10 días de pausa digital" },
  { term: "Phubbing", definition: "Hábito de ignorar parcialmente a quien tienes delante físicamente por mirar notificaciones del móvil.", example: "Deteriora calidad percibida de amistad y pareja" },
  { term: "Soledad Mental (Solitude)", definition: "Estado de estar a solas con tus propios pensamientos libres de estímulos y opiniones ajenas continuas.", example: "Caminar 15 minutos sin podcasts ni chat" },
  { term: "Ocio de Alta Calidad", definition: "Actividades activas, sociales en persona o creativas que dejan sensación genuina de descanso frente al consumo pasivo.", example: "Cocinar, bricolaje, deporte, juego de mesa" },
  { term: "Doomscrolling", definition: "Consumo prolongado y compulsivo de malas noticias en cadena que eleva ansiedad sin aportar ninguna acción útil.", example: "Leer titulares alarmantes a medianoche" },
  { term: "Notificación Crítica vs Ruido", definition: "Separar alertas reales humanas (llamada o SMS directo de personas cercanas) de avisos automatizados algorítmicos.", example: "Permitir llamadas; apagar insignias rojas" },
  { term: "Modo Escala de Grises", definition: "Filtro visual accesible en ajustes del teléfono que quita colores brillantes de iconos reduciendo atractivo impulsivo.", example: "Vuelve mucho menos apetecible abrir juegos o feeds" },
  { term: "Estación de Carga Externa", definition: "Enchufe fijo en pasillo o salón donde duerme el teléfono por la noche fuera del dormitorio.", example: "Usa despertador físico barato de 8 €" },
  { term: "Dieta Informativa", definition: "Selección consciente de 2–3 fuentes serias consultadas en horario fijo en lugar de alertas continuas minuto a minuto.", example: "Leer resumen semanal o prensa matinal 15 min" },
  { term: "Higiene Digital Nocturna", definition: "Apagar pantallas estimulantes 45–60 minutos antes de dormir para facilitar conciliación y calma mental.", example: "Cambiar móvil en cama por libro o radio suave" },
  { term: "Fricción de Salida", definition: "Pequeños obstáculos intencionales añadidos a plataformas adictivas (cerrar sesión, clave larga, navegador en PC).", example: "Evita clics reflejos por aburrimiento" },
  { term: "Constitución Digital", definition: "Lista personal breve de 4–6 acuerdos explícitos sobre cómo y cuándo usas dispositivos, correo y redes.", example: "Revisada cada cambio de estación" },
];

const faqs = [
  { q: "¿Minimalismo digital significa volver a un teléfono sin internet o vivir desconectado?", a: "No. Puedes aprovechar videollamadas con familia lejos, mapas GPS, banca móvil y podcast educativos al entrenar, pero bajo tus reglas conscientes en vez de abrir treinta veces al día aplicaciones diseñadas para secuestrar tu tiempo libre." },
  { q: "¿Qué pasa si mi trabajo exige usar redes sociales o responder mensajes laborales?", a: "Separa radicalmente el uso profesional del bolsillo personal: entra desde el navegador del ordenador en bloques horarios concretos, usa cuentas exclusivamente laborales y cierra sesión al acabar tu turno." },
  { q: "¿Por qué suele fracasar el propósito vago de 'usar menos el móvil' sin el reinicio de 30 días?", a: "Porque si quitas un hábito automático dejando huecos de aburrimiento vacíos, vuelves al feed al tercer día. El reinicio de 30 días te obliga a llenar ese tiempo recuperado con actividades analógicas y relaciones reales antes de reintroducir solo lo valioso." },
  { q: "¿Poner el teléfono en blanco y negro (escala de grises) realmente ayuda?", a: "Sí. Quitar el rojo brillante de globos de notificación y los colores saturados de carruseles reduce el estímulo visual dopaminérgico y hace mucho más fácil dejar el teléfono sobre la mesa tras hacer una consulta útil." },
  { q: "¿No es peligroso dejar de leer noticias cada hora por si ocurre algo grave?", a: "Para emergencias civiles reales existen avisos oficiales y familiares que te llamarán por teléfono; la inmensa mayoría de noticias minuto a minuto no requieren ninguna acción tuya y solo elevan estrés crónico." },
  { q: "¿Cómo manejo el miedo a perder contacto con amigos si borro aplicaciones del móvil?", a: "Avisa a tus tres o cuatro amigos cercanos: 'He quitado la app del móvil un mes; si quedamos o necesitas algo escríbeme directo o llámame'. Casi siempre mejora la frecuencia de quedadas reales en persona o llamadas auténticas." },
  { q: "¿Por qué recomiendan caminar de vez en cuando sin auriculares ni podcasts?", a: "Aunque los podcasts son educativos, llenar cada minuto de espera y paseo con voces ajenas impide que tu mente digiera ideas propias, resuelva problemas emocionales o descanse de la entrada continua de información." },
  { q: "¿Cuánto ahorro semanal real se consigue con una auditoría seria?", a: "Quien pasa de 4 horas diarias de ocio pasivo en móvil a 45 minutos conscientes recupera más de 22 horas libres cada semana: casi tres jornadas laborales completas de vida recuperada." },
];

export default function MinimalismoDigitalGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Minimalismo Digital desde Cero: Atención, Límites Tecnológicos y Calma (2026)",
    "description": "Guía práctica de minimalismo digital en 15 capítulos: economía de la atención, reinicio 30 días, móvil sobrio, ocio analógico e higiene digital.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-05-18",
    "dateModified": "2026-12-07",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/minimalismo-digital"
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-600/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Breadcrumbs items={[
            { label: 'Guías', href: '/guias' },
            { label: 'Crecimiento', href: '/guias?cat=crecimiento' },
            { label: 'Minimalismo Digital' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-slate-500/20 border border-slate-400/30 text-slate-200 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5" /> Atención Intencional 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Reinicio 30 Días • 6 Protocolos</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Minimalismo Digital: <span className="text-sky-400">Recupera tu Atención</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo pasar de mirar la pantalla por reflejo nervioso a usar únicamente las herramientas digitales que multiplican tu vida real, protegiendo sueño, lectura y relaciones presenciales.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Protocolo</div>
              <div className="font-black text-sky-300 text-base">Reinicio 30 Días</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Dispositivo</div>
              <div className="font-black text-white text-base">Móvil Sobrio</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Práctica</div>
              <div className="font-black text-white text-base">6 Scripts + Reglas</div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white mb-10 bg-slate-100">
          <Image
            src="/images/guias/minimalismo.png"
            alt="Minimalismo digital para recuperar atención y tiempo libre consciente"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="minimalismo-digital"
          levels={levels}
          accentColor="slate"
          title="Tu Ruta de Minimalismo Digital (15 Capítulos)"
        />

        <div className="not-prose bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 mb-12">
          <div className="text-xs font-black uppercase tracking-widest text-slate-700 mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4" /> Índice Rápido de Contenidos
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {chapters.map((c) => (
              <a key={c.id} href={c.href} className="flex items-start gap-2.5 py-1.5 text-slate-700 hover:text-slate-950 transition font-medium group">
                <span className="font-mono text-xs font-black text-slate-700 bg-slate-200 px-2 py-0.5 rounded shrink-0 group-hover:bg-slate-800 group-hover:text-white transition">{c.id}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap gap-3 text-xs font-bold">
            <a href="#proyectos" className="text-slate-800 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Protocolos y Auditorías</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-slate-800 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-slate-800 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-slate-800">

          {/* CAP 01 */}
          <h2 id="que-es-minimalismo-digital" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-slate-700 shrink-0" /> 1. Qué es minimalismo digital: intención consciente, no odio a la tecnología
          </h2>
          <p>
            <strong>Introducción:</strong> El minimalismo digital no propone mudarse a una cabaña sin electricidad ni rechazar el correo electrónico. Consiste en invertir el criterio por defecto: no instalas ni mantienes ninguna app o canal simplemente porque sea gratis o entretenido a ratos, sino solo si aporta valor claro superior a su coste en atención.
          </p>
          <CodeBlock
            code={`// Principio rector del minimalismo digital
const criterioMinimalista = {
  enfoqueViejo: "¿Ofrece esto alguna pequeña ventaja? Pues lo instalo.",
  enfoqueNuevo: "¿Es esta la MEJOR forma de apoyar algo que valoro profundamente?"
};
console.log(criterioMinimalista.enfoqueNuevo);`}
            language="javascript"
            title="principio_minimalismo_digital.js"
          />
          <CodeBlock
            code={`// Herramienta vs entorno adictivo
const diferenciaDiseno = {
  herramienta: "Mapas, camara, calculadora: entras, cumples objetivo y cierras sin quedarte",
  entornoCaptador: "Feeds infinitos diseñados para que entres por 30 seg y salgas a los 35 min"
};
console.log(diferenciaDiseno.herramienta);`}
            language="javascript"
            title="herramienta_vs_entorno_captador.js"
          />
          <MistakeCard
            title="Pensar que ser minimalista digital significa renunciar a la tecnología útil por romanticismo"
            language="bash"
            wrongCode={`# Borrar hasta mapas, banca movil y mensajeria basica complicando gestiones reales`}
            errorText="Genera fricción absurda y provoca abandonar el enfoque entero."
            fixedCode={`# Conservar al 100 % herramientas practicas limpias; recortar solo feeds pasivos y alertas innecesarias`}
            explanation="La tecnología te sirve a ti, no tú a sus métricas de retención."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Enumera tres aplicaciones de tu teléfono que realmente mejoraron tu vida práctica el último mes y otras tres que solo abres por aburrimiento."
            ]}
            solutionCode={`// Separar herramientas utiles de pasatiempos impulsivos aclara el mapa en dos minutos.`}
            language="javascript"
            solutionExplanation="Ver la diferencia por escrito quita dudas sobre qué sobra."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-01" accentColor="slate" objective="Adoptar criterio de uso intencional conservando herramientas útiles sin ruido." />

          {/* CAP 02 */}
          <h2 id="economia-de-la-atencion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-slate-700 shrink-0" /> 2. Economía de la atención: scroll infinito y recompensas variables en tu móvil
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando sientes que "no tienes fuerza de voluntad" con el móvil, estás compitiendo a solas contra miles de ingenieros y experimentos A/B optimizados específicamente para explotar las recompensas variables del cerebro humano (como máquinas tragaperras de bolsillo). El problema no es tu carácter, sino el diseño del entorno.
          </p>
          <CodeBlock
            code={`// Tres anzuelos psicologicos del diseño adictivo actual
const anzuelos = [
  "1. Recompensa variable: tirar abajo para ver si hay algo nuevo o un 'me gusta'",
  "2. Autoplay y scroll infinito: eliminan el punto natural de cierre ('siguiente capitulo ya')",
  "3. Insignias rojas y urgencia social: activan miedo a quedar fuera"
];
console.log(anzuelos.length);`}
            language="javascript"
            title="tres_anzuelos_atencionales.js"
            output="3"
          />
          <CodeBlock
            code={`// Por que la fuerza de voluntad sola pierde contra feeds infinitos
const defensaEstructural = "No compitas en autocontrol dentro de una app infinita; cambia configuracion y acceso fisico.";
console.log(defensaEstructural);`}
            language="javascript"
            title="defensa_estructural_diseno.js"
          />
          <MistakeCard
            title="Culparte moralmente cada noche después de caer en autoplay de vídeos cortos"
            language="bash"
            wrongCode={`# "Soy un vago sin control, hoy volvi a perder una hora viendo clips"`}
            errorText="La culpa te deja de mal humor y al día siguiente buscas alivio rápido en los mismos clips."
            fixedCode={`# Desactivar reproduccion automatica, quitar recomendados en inicio y sacar la app del bolsillo`}
            explanation="Cuando desactivas la trampa técnica, ya no necesitas pelear contra ella."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Entra hoy en tu plataforma principal de vídeo o redes y desactiva explícitamente 'Reproducción automática' y 'Sugerencias en página principal'."
            ]}
            solutionCode={`// Cortar el autoplay recupera al instante pausas naturales para cerrar la pantalla a tiempo.`}
            language="javascript"
            solutionExplanation="Una sola casilla en ajustes ahorra horas al mes."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-02" accentColor="slate" objective="Entender mecanismos de captura atencional para neutralizarlos técnicamente." />

          {/* CAP 03 */}
          <h2 id="auditoria-de-pantalla" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 3. Auditoría honesta de pantalla: medir horas reales y disparadores emocionales
          </h2>
          <p>
            <strong>Introducción:</strong> Casi todo el mundo subestima a la mitad cuántas veces desbloquea el móvil al día. Antes de recortar nada, mira tus cifras reales de Tiempo de Uso / Bienestar Digital de los últimos 7 días y anota en qué emoción estabas cuando abriste cada app pasiva.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Métrica Real (7 días)</th>
                  <th className="p-3.5">Qué Revela</th>
                  <th className="p-3.5">Objetivo Saludable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Horas en Feeds / Clips</td><td className="p-3.5">Consumo pasivo frente a lectura o trato real</td><td className="p-3.5">Bajar a ≤ 30–45 min conscientes/día</td></tr>
                <tr><td className="p-3.5 font-bold">Desbloqueos Diarios</td><td className="p-3.5">Nivel de tics automáticos de aburrimiento</td><td className="p-3.5">Reducir por debajo de 35–40/día</td></tr>
                <tr><td className="p-3.5 font-bold">Primera App del Día</td><td className="p-3.5">Si tu mañana empieza reactiva o tranquila</td><td className="p-3.5">Evitar redes y noticias los primeros 30 min</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Calculo anual del coste de tiempo en pantalla pasiva
function horasAnualesEnFeed(horasDiariasEnRedes) {
  const totalHoras = Math.round(horasDiariasEnRedes * 365);
  const diasCompletos24h = Number((totalHoras / 24).toFixed(1));
  return { totalHoras, equivalenteEnDiasCompletos: diasCompletos24h };
}
console.log("Con 2.5h/dia pierdes al año:", horasAnualesEnFeed(2.5));`}
            language="javascript"
            title="coste_anual_pantalla.js"
          />
          <CodeBlock
            code={`// Registro breve de 3 dias de disparadores
const disparadoresTipicos = ["espera en fila/ascensor", "tarea laboral incomoda (procrastinar)", "soledad o cansancio a las 22:30"];
console.log(disparadoresTipicos);`}
            language="javascript"
            title="mapear_disparadores_movil.js"
          />
          <MistakeCard
            title="Mirar las estadísticas de Tiempo de Uso con culpa pero sin registrar en qué momentos del día ocurren"
            language="bash"
            wrongCode={`# Ver "4h 12m diarias" el domingo y solo borrar una app que reinstalas el martes`}
            errorText="Si no sabes qué emoción disparaba el tic (ej. estrés de las 17:00), el impulso busca otro escape."
            fixedCode={`# Anotar 3 dias exactamente cuando y por que tocaste el movil (aburrimiento, pausa, miedo)`}
            explanation="Conocer el disparador real te permite elegir una pausa sana en su lugar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Abre ahora Ajustes > Tiempo de Uso / Bienestar Digital de tu teléfono y anota las horas de las 3 apps que lideran tu semana."
            ]}
            solutionCode={`// Multiplicar esas horas por 52 semanas muestra exactamente cuantos meses libres puedes recuperar este año.`}
            language="javascript"
            solutionExplanation="Los datos concretos crean convicción inmediata sin sermones."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-03" accentColor="slate" objective="Medir consumo real y detectar disparadores diarios del uso automático." />

          {/* CAP 04 */}
          <h2 id="coste-beneficio-apps" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-slate-700 shrink-0" /> 4. Principio de coste-beneficio: exigir un retorno claro a cada aplicación
          </h2>
          <p>
            <strong>Introducción:</strong> Muchas personas mantienen aplicaciones que les dan 5 minutos de utilidad al mes a cambio de 20 horas de distracción e irritación. Exigir un retorno claro significa conservar lo que realmente sirve en su formato de menor coste (por ejemplo, abrir esa web una vez al viernes desde el ordenador).
          </p>
          <CodeBlock
            code={`// Evaluacion coste-beneficio por cada aplicacion opcional
function evaluarApp(beneficioReal1a5, horasPerdidasOEstres1a5) {
  if (beneficioReal1a5 <= 2) return "DESINSTALAR: aporte irrelevante";
  if (horasPerdidasOEstres1a5 >= 4) return "MOVER A ORDENADOR con horario acotado";
  return "CONSERVAR con avisos apagados";
}
console.log(evaluarApp(3, 5));`}
            language="javascript"
            title="filtro_coste_beneficio_apps.js"
            output="MOVER A ORDENADOR con horario acotado"
          />
          <CodeBlock
            code={`// Principio de alternativa de alta calidad vs justificar vicio por 1 utilidad menor
const trampaExcusa = "Mantener Instagram en el bolsillo por si alguien me pasa un restaurante una vez al mes es pagar con 15 horas por un mapa.";
console.log(trampaExcusa);`}
            language="javascript"
            title="trampa_pequeno_beneficio.js"
          />
          <MistakeCard
            title="Justificar aplicaciones muy destructivas para tu foco por un beneficio minúsculo que tiene alternativas limpias"
            language="bash"
            wrongCode={`# "Es que necesito X red social para enterarme de eventos de mi ciudad"`}
            errorText="Existen calendarios municipales, newsletters locales o mensajes directos con amigos sin tragar horas de algoritmo."
            fixedCode={`# Sustituir la excusa por una fuente directa limpia y ahorrar horas semanales`}
            explanation="Casi todo beneficio pequeño tiene un reemplazo sin trampas algorítmicas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Pasa tus cinco apps más usadas por el filtro coste-beneficio y decide hoy qué dos salen del bolsillo hacia uso puntual en navegador."
            ]}
            solutionCode={`// No pierdes cuentas ni contactos; simplemente dejas de llevar el casino en la mano todo el dia.`}
            language="javascript"
            solutionExplanation="Cambiar de dispositivo de acceso corta el 80 % de aperturas automáticas."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-04" accentColor="slate" objective="Evaluar cada servicio digital por su balance neto de utilidad frente a distracción." />

          {/* CAP 05 */}
          <h2 id="poda-notificaciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 5. Poda radical de notificaciones: silencio salvo llamadas humanas directas
          </h2>
          <p>
            <strong>Introducción:</strong> Tu teléfono solo debería vibrar o sonar cuando una persona concreta te busca en directo o por una alarma real (calendario, banco crítico). Que una tienda, juego o red social decida cuándo debes interrumpir lo que haces es ceder tu agenda a desconocidos.
          </p>
          <CodeBlock
            code={`// Politica blanca de notificaciones permitidas
const politicaNotificaciones = {
  permitidasConSonido: ["Llamadas telefonicas", "Alarmas de reloj / citas criticas", "Mensajes directos VIP"],
  silenciadasEnBanner: ["Grupos grandes de chat", "Correo promocional y personal no urgente"],
  bloqueadasTotalmente: ["Redes sociales", "Tiendas/Delivery", "Noticias ultimo minuto", "Juegos"]
};
console.log("Permitidas:", politicaNotificaciones.permitidasConSonido.length);`}
            language="javascript"
            title="politica_blanca_notificaciones.js"
            output="Permitidas: 3"
          />
          <CodeBlock
            code={`// Quitar circulos rojos numerados (Badges) en los iconos
const efectoSinBadges = "Apagar los globos rojos numerados elimina la sensacion falsa de 'deuda pendiente' cada vez que desbloqueas.";
console.log(efectoSinBadges);`}
            language="javascript"
            title="apagar_globos_rojos.js"
          />
          <MistakeCard
            title="Apagar solo el sonido pero dejar alertas emergentes encendiendo la pantalla de bloqueo cada 5 minutos"
            language="bash"
            wrongCode={`# Pantalla iluminandose continuamente encima del escritorio con vistas previas de chat`}
            errorText="El destello visual en pantalla de bloqueo rompe tu atención igual que un pitido."
            fixedCode={`# Desactivar avisos en pantalla de bloqueo y resumen agrupado diario para todo lo no urgente`}
            explanation="Cuando decidas revisar mensajes, los abres tú; mientras trabajas o descansas, la pantalla queda quieta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Dedica 4 minutos ahora en Ajustes > Notificaciones a apagar todas las alertas de redes, compras, noticias y correo, y desactiva los globos rojos numerados."
            ]}
            solutionCode={`// Solo este cambio devuelve sensacion de silencio mental desde el primer dia.`}
            language="javascript"
            solutionExplanation="Tú eliges cuándo mirar el teléfono, no los servidores externos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Control del Ruido Digital"
            question="¿Cuál es la combinación técnica inicial más efectiva para cortar aperturas compulsivas del teléfono sin perder utilidades reales?"
            options={[
              "Auditar horas y disparadores reales, pasar feeds pasivos al ordenador por principio coste-beneficio y permitir avisos solo de personas/citas críticas apagando globos rojos",
              "Apagar únicamente el sonido dejando alertas en pantalla de bloqueo y autoplay activo",
              "Desinstalar mapas y banca esperando usar solo el teléfono fijo",
              "Prometerte mentalmente no abrir las apps manteniendo los iconos en primera fila"
            ]}
            correctIndex={0}
            explanation="Exacto: diagnóstico claro + filtro coste-beneficio + lista blanca estricta de notificaciones."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-05" accentColor="slate" objective="Silenciar el 95 % de notificaciones automatizadas conservando contacto humano directo." />

          {/* CAP 06 */}
          <h2 id="reinicio-30-dias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-slate-700 shrink-0" /> 6. El reinicio digital de 30 días (Cal Newport) paso a paso sin dramatismos
          </h2>
          <p>
            <strong>Introducción:</strong> Recortar cinco minutos al día suele fracasar porque la costumbre automática regresa enseguida. El método más probado consiste en hacer un reinicio limpio de 30 días apartando toda tecnología opcional (redes, vídeos cortos, videojuegos, noticias infinitas), usar ese mes para llenar tu vida con actividades analógicas reales y solo al día 31 decidir qué reintroduces bajo reglas estrictas.
          </p>
          <CodeBlock
            code={`// Tres pasos exactos del Reinicio Digital de 30 Dias
const reinicio30Dias = {
  paso1_definirReglas: "Listar que es obligatorio laboral/familiar (queda) y que es ocio digital opcional (pausa 30 dias)",
  paso2_ejecutarYLlenar: "Desinstalar opcionales del movil 30 dias y activar aficiones reales en tardes/finde",
  paso3_reintroducirConCriterio: "Al dia 31, solo vuelve lo que paso el filtro coste-beneficio con horario definido"
};
console.log(reinicio30Dias.paso2_ejecutarYLlenar);`}
            language="javascript"
            title="reinicio_digital_30_dias.js"
          />
          <CodeBlock
            code={`// Expectativa realista de la primera semana de pausa
const curvaAdaptacion = "Dias 1-5: inquietud y aburrimiento al esperar -> Dias 8-30: calma sorprendente y lectura fluida.";
console.log(curvaAdaptacion);`}
            language="javascript"
            title="curva_primera_semana.js"
          />
          <MistakeCard
            title="Empezar un mes de pausa digital sin haber elegido nada interesante que hacer en tus tardes libres"
            language="bash"
            wrongCode={`# Dejar redes el lunes y quedarse aburrido mirando el techo a las 20:00`}
            errorText="El aburrimiento sin plan empuja a reinstalar todo al cuarto día."
            fixedCode={`# Preparar antes 2 libros, una rutina fisica, recetas o salidas con amigos para las horas ganadas`}
            explanation="No se trata de vivir aburrido en blanco, sino de recuperar vida de mejor calidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Escribe tu lista corta de tecnologías opcionales que pausarás 30 días (o 14 días si prefieres versión piloto inicial) junto a dos actividades reales para esas tardes."
            ]}
            solutionCode={`// Avisar brevemente a 3 amigos cercanos evita malentendidos durante tu pausa.`}
            language="javascript"
            solutionExplanation="Pasar una vez por la pausa cambia permanentemente tu estándar de tranquilidad."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-06" accentColor="slate" objective="Ejecutar un reinicio acotado de 30 días para reevaluar hábitos digitales desde cero." />

          {/* CAP 07 */}
          <h2 id="telefono-sobrio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Smartphone className="w-8 h-8 text-slate-700 shrink-0" /> 7. Rediseñar tu teléfono como herramienta sobria: grises, carpetas y navegador
          </h2>
          <p>
            <strong>Introducción:</strong> La pantalla inicial del teléfono decide qué haces el primer segundo tras desbloquearlo por reflejo. Convertirla en un tablero minimalista y frío reduce de inmediato las sesiones accidentales de veinte minutos.
          </p>
          <CodeBlock
            code={`// Configuracion practica del telefono herramienta (10 minutos)
const ajustesMovilSobrio = [
  "1. Pantalla inicio: solo utilidades neutras (Camara, Mapas, Notas, Reloj, Telefono)",
  "2. Fondo oscuro o liso sin widgets de noticias ni fotos brillantes",
  "3. Escala de grises activada (o por atajo de accesibilidad al caer la tarde)",
  "4. Limite temporal PIN (15 min) guardado por pareja/amigo en apps inevitables"
];
console.log(ajustesMovilSobrio.length);`}
            language="javascript"
            title="configurar_movil_sobrio.js"
            output="4"
          />
          <CodeBlock
            code={`// Truco del buscador limpio en smartphone
const reglaIconos = "Obligarte a buscar por nombre cualquier app secundaria en vez de dejar su icono llamativo en la primera pantalla.";
console.log(reglaIconos);`}
            language="javascript"
            title="ocultar_iconos_de_inicio.js"
          />
          <MistakeCard
            title="Mantener navegador del móvil lleno de 45 pestañas con noticias, tiendas y redes abiertas"
            language="bash"
            wrongCode={`# Abrir Safari/Chrome para buscar una receta y terminar leyendo noticias deportivas`}
            errorText="El navegador se convierte en la puerta trasera para el mismo consumo compulsivo."
            fixedCode={`# Cerrar pestañas cada noche y desloguear cuentas sociales tras consultarlas en PC`}
            explanation="Añadir 15 segundos de inicio de sesión corta casi todos los impulsos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Reordena tu pantalla de inicio hoy dejando máximo 6 utilidades puras a la vista y activa escala de grises de prueba durante 48 horas."
            ]}
            solutionCode={`// Al probar escala de grises 2 dias seguidos, el telefono pierde su encanto hipnotico al instante.`}
            language="javascript"
            solutionExplanation="Hacer feo lo adictivo protege tu tiempo sin esfuerzo."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-07" accentColor="slate" objective="Transformar visual y funcionalmente el teléfono en herramienta sobria." />

          {/* CAP 08 */}
          <h2 id="redes-en-escritorio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 8. Redes sociales en ordenador y ventanas acotadas sin arrastrar en el bolsillo
          </h2>
          <p>
            <strong>Introducción:</strong> Usar plataformas sociales únicamente sentado en un escritorio con ordenador —en dos o tres ventanas fijas a la semana, por ejemplo martes y viernes 20 minutos— conserva los beneficios de mantener contactos o publicar proyectos mientras elimina por completo el hábito de mirar feeds en baños, camas y semáforos.
          </p>
          <CodeBlock
            code={`// Comparativa bolsillo vs escritorio en redes sociales
const accesoRedes = {
  enBolsilloMovil: "acceso 24/7 en cada segundo de espera -> ~14h/semana perdidas",
  soloEnOrdenador: "2 sesiones semanales de 25 min con lista de a quien escribir -> ~50 min/semana"
};
console.log(accesoRedes.soloEnOrdenador);`}
            language="javascript"
            title="redes_solo_escritorio.js"
          />
          <CodeBlock
            code={`// Curar la lista de seguidos (dejar solo cuentas que aportan calma o valor real)
const limpiezaCuentas = "Si tras ver una cuenta sales sintiendo envidia, rabia o insuficiencia -> dejar de seguir hoy.";
console.log(limpiezaCuentas);`}
            language="javascript"
            title="auditoria_cuentas_seguidas.js"
          />
          <MistakeCard
            title="Seguir por compromiso a decenas de cuentas polémicas o exhibicionistas que te dejan de mal humor"
            language="bash"
            wrongCode={`# Empezar cada mañana leyendo peleas de desconocidos y vidas editadas irreales`}
            errorText="Contamina tu estado emocional antes incluso de empezar a trabajar."
            fixedCode={`# Silenciar o dejar de seguir sin ruido a todo perfil que genera indignacion gratuita`}
            explanation="Curar tu entorno visual es autocuidado emocional básico."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Borra del móvil las apps sociales que puedas usar por ordenador y limpia hoy 15 cuentas que no te aportan nada positivo."
            ]}
            solutionCode={`// Notaras en menos de una semana mucho mayor paz mental y cero sensacion de estar perdiendote nada importante.`}
            language="javascript"
            solutionExplanation="Calidad de conexiones humanas supera cantidad de estímulos vacíos."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-08" accentColor="slate" objective="Confinar consumo social a sesiones acotadas en escritorio con listas depuradas." />

          {/* CAP 09 */}
          <h2 id="dieta-informativa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 9. Dieta informativa consciente frente a ansiedad por noticias continuas
          </h2>
          <p>
            <strong>Introducción:</strong> El periodismo de tiempo real en internet compite por clics exagerando alertas de "ÚLTIMA HORA" cada veinte minutos. Seguir noticias en tiempo real no te vuelve más informado; solo dispara estrés sin ofrecer perspectiva. Leer análisis semanales o un diario serio en 15 minutos al mediodía informa mucho mejor con una décima parte de ansiedad.
          </p>
          <CodeBlock
            code={`// Dieta informativa sana frente a doomscrolling continuo
const dietaInformativa = {
  frecuencia: "1 vez al dia (ej. 13:30) o resumen semanal de fin de semana",
  formato: "2 medios rigurosos de formato escrito largo en vez de alertas de clips o hilos calientes",
  filtroAccion: "¿Puedo actuar utilmente sobre esta noticia hoy o solo me amarga el dia?"
};
console.log(dietaInformativa.formato);`}
            language="javascript"
            title="dieta_informativa_serena.js"
          />
          <CodeBlock
            code={`// Principio de informacion de ciclo largo
const ventajaSemanal = "Muchos escandalos del lunes quedan desmentidos el miercoles; leer analisis del sabado ahorra caer en rumores.";
console.log(ventajaSemanal);`}
            language="javascript"
            title="ciclo_largo_informativo.js"
          />
          <MistakeCard
            title="Desayunar y cenar viendo noticieros alarmistas o redes políticas mientras intentas descansar"
            language="bash"
            wrongCode={`# Ver tragedias lejanas sin solucion individual justo a las 22:45 antes de dormir`}
            errorText="Sube cortisol nocturno y fragmenta descanso sin ayudar a nadie afectado por la noticia."
            fixedCode={`# Informarse con criterio al mediodia + elegir una causa local concreta donde si puedas aportar algo`}
            explanation="Acción local serena frente a indignación pasiva frente a pantallas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Sustituye durante una semana las alertas de noticias en vivo por una única consulta consciente de 15 minutos al mediodía en medios escritos fiables."
            ]}
            solutionCode={`// Comprobaras que sigues igual de enterado de todo lo relevante con mucha mayor serenidad diurna.`}
            language="javascript"
            solutionExplanation="Menos ruido de última hora equivale a mejor comprensión del mundo."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-09" accentColor="slate" objective="Cambiar noticias minuto a minuto por lectura informativa profunda acotada." />

          {/* CAP 10 */}
          <h2 id="limpieza-digital" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 10. Limpieza de correo, boletines y pestañas abiertas que agotan memoria
          </h2>
          <p>
            <strong>Introducción:</strong> El desorden digital también pesa cognitivamente: cien boletines que nunca abres, miles de fotos duplicadas sin copia y sesenta pestañas abiertas en el navegador consumen tanto atención visual como memoria RAM.
          </p>
          <CodeBlock
            code={`// Limpieza de 20 minutos para recuperar ligereza digital
const limpiezaRapida = [
  "1. Darse de baja (Unsubscribe) de 10 newsletters segun entran durante 1 semana",
  "2. Guardar enlaces sueltos de 30 pestañas en 1 sola nota 'Leer luego' y cerrar todas",
  "3. Borrar apps olvidadas no abiertas en los ultimos 60 dias"
];
console.log(limpiezaRapida.length);`}
            language="javascript"
            title="limpieza_digital_20_min.js"
            output="3"
          />
          <CodeBlock
            code={`// Regla de maximo 5 pestañas abiertas simultaneas
const techoPestanas = "Si pasas de 5 pestañas en el navegador, cierra o archiva las viejas antes de abrir otra.";
console.log(techoPestanas);`}
            language="javascript"
            title="regla_5_pestanas.js"
          />
          <MistakeCard
            title="Dejar 45 pestañas abiertas durante meses 'para no olvidar leer aquel artículo algún día'"
            language="bash"
            wrongCode={`# Acumular pestañas diminutas ilegibles en la barra superior todo el trimestre`}
            errorText="Satura equipo y te recuerda cada mañana 45 tareas incompletas."
            fixedCode={`# Pasar enlaces valiosos a lista de lectura unica (y borrar los que lleven 90 dias sin abrir)`}
            explanation="Si no lo leíste en tres meses, ya no es prioridad actual."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Haz ahora mismo la limpieza de tus pestañas abiertas y date de baja de los últimos cinco correos promocionales que recibiste hoy."
            ]}
            solutionCode={`// Cerrar todas las pestañas pendientes da un alivio visual instantaneo al volver al ordenador.`}
            language="javascript"
            solutionExplanation="Mantener ligero tu entorno digital agiliza pensar y trabajar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Reinicio y Entorno Digital"
            question="¿Qué combinación consolida cambios permanentes tras el reinicio digital de 30 días?"
            options={[
              "Configurar un móvil sobrio (sin feeds ni globos rojos, en grises), pasar redes sociales solo a ventanas fijas en ordenador y mantener bandeja/navegador limpios",
              "Reinstalar las mismas apps al día 31 sin cambiar alertas ni lugar en pantalla",
              "Seguir alertas minuto a minuto de noticias antes de dormir",
              "Mantener 50 pestañas abiertas y 20 boletines sin cancelar"
            ]}
            correctIndex={0}
            explanation="Exacto: cambiar el diseño del acceso y los horarios impide recaer en automatismos viejos."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-10" accentColor="slate" objective="Mantener correo, navegador y móvil ligeros libres de acumulación pasiva." />

          {/* CAP 11 */}
          <h2 id="recuperar-soledad-mental" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-slate-700 shrink-0" /> 11. Recuperar la soledad mental: caminar y esperar sin pantalla ni audio continuo
          </h2>
          <p>
            <strong>Introducción:</strong> Muchas personas pasan dieciséis horas despiertas sin estar ni cinco minutos a solas con su propia mente: siempre hay música, vídeo de fondo, podcast o chat rellenando cualquier hueco silencioso. Sin breves espacios de <strong>soledad mental</strong> aumenta la fatiga creativa y la reactividad emocional.
          </p>
          <CodeBlock
            code={`// Dos practicas semanales de soledad mental limpia
const dosisSoledad = {
  paseoSinMovil: "Caminar 15-25 min dejando telefono en casa o en modo avion en bolsillo",
  esperaPresente: "Aceptar colas de 3 minutos en caja o transporte observando alrededor sin sacar pantalla"
};
console.log(dosisSoledad.paseoSinMovil);`}
            language="javascript"
            title="soledad_mental_diaria.js"
          />
          <MistakeCard
            title="Confundir soledad mental saludable con sentirse aislado socialmente"
            language="bash"
            wrongCode={`# Evitar quedarse en silencio 10 minutos por miedo a aburrirse y reemplazar charlas por feeds`}
            errorText="El consumo de redes no quita la soledad; de hecho suele incrementarla, mientras quita espacio a tus propias ideas."
            fixedCode={`# Disfrutar 15 min diarios de silencio mental propio + conversaciones presenciales ricas con amigos`}
            explanation="Paz a solas y cercanía humana real se potencian mutuamente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Haz esta semana al menos tres caminatas breves de 15 minutos completamente sin auriculares ni teléfono en mano."
            ]}
            solutionCode={`// Notaras como surgen soluciones claras a problemas de trabajo o vida personal casi solas al minuto diez.`}
            language="javascript"
            solutionExplanation="El silencio da tiempo al cerebro para ordenar lo vivido."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-11" accentColor="slate" objective="Recuperar minutos diarios de silencio atencional sin audio ni pantalla." />

          {/* CAP 12 */}
          <h2 id="ocio-analogico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-slate-700 shrink-0" /> 12. Llenar el vacío antes de vaciar: ocio analógico de calidad en casa
          </h2>
          <p>
            <strong>Introducción:</strong> El minimalismo digital falla cuando quitas el móvil pero no tienes nada apetecible esperándote en la mesa del salón. Cultivar una o dos aficiones activas analógicas (tocar algo, reparar objetos, cocinar, dibujar, deporte en grupo, jardinería, lectura en papel) te devuelve satisfacción genuina de construir cosas tangibles.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Tipo de Ocio</th>
                  <th className="p-3.5">Ejemplos Reales</th>
                  <th className="p-3.5">Sensación al Terminar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Pasivo Digital</td><td className="p-3.5">Scroll de feeds y clips aleatorios 2 horas</td><td className="p-3.5">Ojos cansados, sensación de tiempo evaporado</td></tr>
                <tr><td className="p-3.5 font-bold">Manual / Creativo</td><td className="p-3.5">Cocinar, carpintería, instrumento, dibujo</td><td className="p-3.5">Logro tangible y mente descansada</td></tr>
                <tr><td className="p-3.5 font-bold">Social / Físico</td><td className="p-3.5">Paseo con amigo, deporte, juego de mesa</td><td className="p-3.5">Conexión real y sueño profundo</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Ley de Cal Newport sobre ocio exigente
const leyOcio = "Pasar 1 hora reparando, cocinando o practicando algo manual te recarga mas que 3 horas de sofa con scroll pasivo.";
console.log(leyOcio);`}
            language="javascript"
            title="ocio_analogico_activo.js"
          />
          <MistakeCard
            title="Posponer aficiones analógicas porque 'a las 21:00 llego cansado y solo me da para mirar vídeos'"
            language="bash"
            wrongCode={`# Dejar guitarra guardada en funda dentro de un armario por pereza de sacarla`}
            errorText="La baja energía nocturna siempre elige el camino de menor fricción si no dejaste la afición lista a mano."
            fixedCode={`# Dejar libro abierto, cuaderno o herramienta lista sobre la mesa antes de salir a trabajar`}
            explanation="Baja la fricción de tu afición buena para que gane al sofá."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Elige una afición manual o social que dejaste olvidada hace años y reserva hoy mismo una ventana real de 45 minutos esta semana para retomarla sin prisa."
            ]}
            solutionCode={`// Tener un plan fisico concreto cada tarde desactiva la atraccion del aburrimiento digital.`}
            language="javascript"
            solutionExplanation="Disfrutar con las manos devuelve calma y presencia física."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-12" accentColor="slate" objective="Sustituir ocio pasivo de pantalla por actividades tangibles y satisfactorias." />

          {/* CAP 13 */}
          <h2 id="acuerdos-sociales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 13. Acuerdos digitales con pareja, hijos y amigos sin teléfonos sobre la mesa
          </h2>
          <p>
            <strong>Introducción:</strong> Tener el teléfono boca arriba sobre la mesa durante una cena transmite inconscientemente a quien tienes enfrente que una notificación aleatoria importa más que su compañía (<strong>phubbing</strong>). Pactar dos reglas amables en casa y con amigos multiplica calidad afectiva al instante.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Espacio Compartido</th>
                  <th className="p-3.5">Acuerdo Sencillo Propuesto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Mesa de Comidas</td><td className="p-3.5">Teléfonos en bolso, pasillo o cesta fuera del alcance visual</td></tr>
                <tr><td className="p-3.5 font-bold">Conversaciones Importantes</td><td className="p-3.5">Dejar pantalla cerrada y reloj en no molestar</td></tr>
                <tr><td className="p-3.5 font-bold">Salidas con Amigos</td><td className="p-3.5">Disfrutar el encuentro; mandar fotos grupales al final</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Preferir comunicacion rica frente a me gusta vacios
const piramideInteraccion = {
  nivelAlto: "Llamada de voz o encuentro en persona (construye vinculo real)",
  nivelMedio: "Mensaje directo atento con texto o audio breve",
  nivelBajo: "Dar 'me gusta' o reaccion rapida en redes (casi cero valor afectivo)"
};
console.log(piramideInteraccion.nivelAlto);`}
            language="javascript"
            title="prioridad_vinculos_reales.js"
          />
          <MistakeCard
            title="Sermonear con superioridad moral a amigos o familia por usar el móvil delante tuyo"
            language="bash"
            wrongCode={`# Dar charlas agresivas sobre adiccion tecnologica durante una comida familiar`}
            errorText="Genera rechazo defensivo hacia tus ideas."
            fixedCode={`# Predicar guardando tu propio telefono lejos y proponer juegos amables como cesta comun en cenas`}
            explanation="El ejemplo sereno y cálido contagia muchísimo más que el sermón."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Esta semana, en vez de mandar reacciones rápidas a tres personas que aprecias, llama 8 minutos o concreta un café real."
            ]}
            solutionCode={`// Cinco minutos de voz autentica valen por todo un año de corazones en publicaciones.`}
            language="javascript"
            solutionExplanation="Cambia mantenimiento superficial por cercanía real."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-13" accentColor="slate" objective="Proteger encuentros presenciales guardando dispositivos fuera de la vista." />

          {/* CAP 14 */}
          <h2 id="higiene-nocturna" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 14. Higiene digital nocturna y despertar lento sin revisar el móvil en cama
          </h2>
          <p>
            <strong>Introducción:</strong> El cargador de mesita de noche es el mayor enemigo silencioso tanto del sueño reparador como del inicio sereno de tus mañanas. Despertar mirando noticias, correo laboral y discusiones ajenas dispara alerta matinal antes incluso de levantarte de las sábanas.
          </p>
          <CodeBlock
            code={`// Regla simple del cargador fuera del dormitorio
const protocoloDormitorio = {
  horaCorte: "45 min antes de dormir: telefono enchufado en salon o pasillo",
  reemplazoAlarma: "Despertador analogico o digital simple de 10 € en mesita",
  mananaLimpa: "Primeros 30 min sin pantallas: luz natural, agua, estiramiento o cafe tranquilo"
};
console.log(protocoloDormitorio.horaCorte);`}
            language="javascript"
            title="cargador_fuera_dormitorio.js"
          />
          <MistakeCard
            title="Usar 'es mi único despertador' como excusa para dormir con todo internet junto a la almohada"
            language="bash"
            wrongCode={`# Mirar pantalla 40 min en la cama antes de dormir y 25 min al abrir los ojos`}
            errorText="Roba sueño profundo y condiciona toda la mañana a prisas ajenas."
            fixedCode={`# Comprar despertador basico y dejar el movil cargando en otra habitacion`}
            explanation="Es probablemente la inversión de diez euros con mayor retorno de bienestar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Pon tu teléfono a cargar hoy fuera de la habitación (o al otro extremo del cuarto lejos de la cama) y disfruta 20 minutos de lectura antes de dormir."
            ]}
            solutionCode={`// Solo dos noches asi ya mejoran notablemente la rapidez con que te duermes.`}
            language="javascript"
            solutionExplanation="Proteger los bordes del día protege toda tu energía."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Presencia, Ocio y Sueño"
            question="¿Qué tríada cotidiana consolida los beneficios psicológicos del minimalismo digital tras limpiar las apps?"
            options={[
              "Caminar a ratos sin auriculares (soledad mental), cultivar una afición analógica tangible y dejar el teléfono cargando fuera del dormitorio por la noche",
              "Rellenar cada caminata con dos podcasts a velocidad 2x y dormir con el móvil bajo la almohada",
              "Sermonear en cada cena a quienes miran mensajes",
              "Cambiar redes sociales por noticias en directo antes de acostarte"
            ]}
            correctIndex={0}
            explanation="Correcto: silencio mental, ocio tangible y bordes nocturno/matinal protegidos."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-14" accentColor="slate" objective="Blindar noches y despertares sacando el teléfono del dormitorio." />

          {/* CAP 15 */}
          <h2 id="constitucion-digital" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-slate-700 shrink-0" /> 15. Tu constitución digital personal para sostener calma todo el año
          </h2>
          <p>
            <strong>Introducción:</strong> Sin reglas propias escritas, cada actualización nueva de aplicación vuelve a colarte avisos y feeds sin permiso. Una <strong>constitución digital</strong> de cinco líneas revisada una vez por trimestre te mantiene al mando tranquilo durante años.
          </p>
          <CodeBlock
            code={`const miConstitucionDigital = [
  "1. Ninguna app social ni de noticias en la pantalla de inicio ni con globos rojos",
  "2. El movil duerme cargando fuera del dormitorio (uso despertador simple)",
  "3. Reviso redes e informacion escrita en bloques fijos desde ordenador",
  "4. Comidas familiares y charlas presenciales con dispositivos guardados",
  "5. Trimestralmente podo suscripciones, canales y aplicaciones ociosas"
];
console.log("Reglas personales:", miConstitucionDigital.length);`}
            language="javascript"
            title="constitucion_digital_personal.js"
            output="Reglas personales: 5"
          />
          <MistakeCard
            title="Esperar perfección absoluta sintiendo derrota total si un domingo miraste vídeos una hora"
            language="bash"
            wrongCode={`# "Rompi mi regla ayer, ya reinstalo todo de nuevo"`}
            errorText="Las recaídas puntuales son normales al cambiar rutinas de años."
            fixedCode={`# Revisar que disparo la recaida, ajustar friccion y volver tranquilamente al dia siguiente`}
            explanation="El control sereno sobre tu atención es práctica continua, no examen único."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Redacta tus 4 o 5 reglas personales de Constitución Digital hoy y pégalas en tu nota personal o escritorio."
            ]}
            solutionCode={`// Tener reglas explicitas corta dudas diarias sobre cuando si y cuando no abrir una aplicacion.`}
            language="javascript"
            solutionExplanation="Menos distracciones digitales abre espacio a una vida mucho más presente."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Relación Tecnológica Sostenible"
            question="¿Cuál es la meta real de adoptar el minimalismo digital en tu vida cotidiana?"
            options={[
              "Usar intencionadamente herramientas que aportan valor claro bajo tus propias reglas mientras recuperas horas para salud, descanso, lectura y vínculos reales",
              "Deshacerte de internet y ordenadores para siempre",
              "Bloquear incluso mensajes laborales en horario pactado sin avisar",
              "Sentir culpa cada vez que ves una película en casa"
            ]}
            correctIndex={0}
            explanation="Correcto: intención consciente, límites claros y vida real priorizada."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-15" accentColor="slate" objective="Redactar y revisar periódicamente tu constitución digital personal." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 6 Protocolos y Auditorías de Minimalismo Digital
          </h2>
          <p className="text-slate-600 mb-8">
            Scripts y plantillas prácticas en JavaScript y JSON para cuantificar tiempo recuperado, filtrar apps por coste-beneficio, configurar alertas blancas y redactar tu constitución digital.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora de tiempo libre recuperado al año</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function tiempoRecuperadoAno(minutosAntesDia, minutosObjetivoDia) {
  const minutosGanadosDia = Math.max(0, minutosAntesDia - minutosObjetivoDia);
  const horasAno = Math.round((minutosGanadosDia * 365) / 60);
  return { horasGanadasAno: horasAno, jornadas8hEquivalentes: Math.round(horasAno / 8) };
}
console.log(tiempoRecuperadoAno(190, 45));`}
              language="javascript"
              title="proyecto_1_tiempo_recuperado.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de Configuración Móvil Sobrio</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "pantallaInicio": ["Telefono", "MensajesDirectos", "Mapas", "Camara", "Notas", "Reloj"],
  "pantallaBloqueo": "Cero vistas previas de redes, noticias ni promociones",
  "estetica": "Fondo liso oscuro + escala de grises programada 20:30-08:00",
  "cargaNocturna": "Enchufe en pasillo con despertador simple en dormitorio"
}`}
              language="json"
              title="proyecto_2_movil_sobrio.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Evaluador coste-beneficio para auditar apps instaladas</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function clasificarAplicacion(valorPractica1a5, friccionOSecuestro1a5, tieneVersionWebPC) {
  if (valorPractica1a5 <= 2) return "DESINSTALAR";
  if (friccionOSecuestro1a5 >= 4 && tieneVersionWebPC) return "QUITAR DE MOVIL -> SOLO NAVEGADOR PC";
  return "CONSERVAR EN UTILIDADES SIN NOTIFICACIONES";
}
console.log(clasificarAplicacion(3, 5, true));`}
              language="javascript"
              title="proyecto_3_auditor_apps.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Plan JSON de Reinicio Digital de 30 Días + Ocio Sustituto</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "appsEnPausa30Dias": ["Feeds sociales en movil", "Noticias tiempo real", "Apps de compras"],
  "canalesActivos": ["Llamadas", "Mensajes directos para quedar", "Correo laboral en jornada"],
  "ocioAnalogico": ["2 libros en papel", "3 caminatas sin audio/semana", "Cocinar o reparar en finde"]
}`}
              language="json"
              title="proyecto_4_plan_reinicio_30d.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Auditor de dieta informativa y descanso ocular</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function evaluarDietaInformativa(consultaEnCama, alertasPushActivas, minutosDiarios) {
  if (consultaEnCama || alertasPushActivas || minutosDiarios > 45) {
    return "AJUSTAR: apagar alertas noticias y mover consulta a ventana fija diurna <= 20m";
  }
  return "Dieta informativa sana y serena";
}
console.log(evaluarDietaInformativa(false, true, 30));`}
              language="javascript"
              title="proyecto_5_dieta_informativa.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Chequeo trimestral de tu Constitución Digital Personal</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function revisarConstitucion(horasOcioPasivoMovil, duermeFueraCuarto, comidasSinPantalla) {
  const saludable = horasOcioPasivoMovil <= 1 && duermeFueraCuarto && comidasSinPantalla;
  return saludable ? "Ecosistema digital alineado con tus valores" : "Aplicar poda trimestral de avisos e iconos";
}
console.log(revisarConstitucion(0.7, true, true));`}
              language="javascript"
              title="proyecto_6_chequeo_trimestral.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> Glosario de Minimalismo Digital (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-slate-700 shrink-0" /> Preguntas Frecuentes sobre Atención y Tecnología
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-slate-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Lecturas y guías recomendadas sobre atención</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://calnewport.com/writing/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Cal Newport — Minimalismo Digital y uso intencional tecnológico <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.humanetech.com/take-control" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Center for Humane Technology — Take Control: ajustes prácticos en móvil <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.sleepfoundation.org/bedroom-environment/technology-in-the-bedroom" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Sleep Foundation — Impacto de pantallas y alertas en el dormitorio <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Completa tu higiene digital con seguridad y descanso:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/gestion-tiempo-avanzada" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-slate-900 hover:bg-slate-800 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Gestión de Tiempo
                </Link>
                <Link href="/guias/privacidad-redes-sociales" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800 bg-slate-200 hover:bg-slate-300 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Privacidad en Redes
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-05-18" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="minimalismo-digital" category="crecimiento" />
      </main>
    </div>
  );
}
