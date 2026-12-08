import Link from 'next/link';
import Image from 'next/image';
import {
  Smartphone, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Clock, Target, Compass, Brain
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
              <div className="font-black text-white text-base">6 Protocolos + Reglas</div>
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
            <a href="#proyectos" className="text-slate-800 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Protocolos Copiables</a>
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
            El minimalismo digital no propone renunciar a internet, vivir desconectado ni volver al teléfono fijo por nostalgia. Su propuesta es mucho más práctica: invertir el criterio por defecto con el que aceptas nuevas aplicaciones en tu vida. En lugar de instalar o conservar cada servicio gratuito solo porque ofrece alguna pequeña ventaja ocasional, te preguntas si esa herramienta concreta es realmente la mejor forma de apoyar algo que valoras —como tu trabajo, tu salud o tus amistades— y si su beneficio supera con claridad lo que te cuesta en tiempo y calma.
          </p>
          <p>
            Para aplicar ese filtro conviene distinguir entre una <strong>herramienta limpia</strong> y un <strong>entorno captador</strong>. Cuando abres los mapas GPS, la cámara, la banca móvil o la calculadora, cumples tu propósito en treinta segundos y cierras la pantalla sin esfuerzo. En cambio, las plataformas basadas en muros infinitos están construidas para que entres a consultar un dato puntual y salgas treinta y cinco minutos después sin recordar siquiera qué buscabas al principio. Conservar las utilidades reales y recortar los entornos captadores te devuelve el control sin complicar tu día.
          </p>
          <ScenarioCompareCard
            title="Herramienta útil vs. entorno captador de atención"
            subtitle="El criterio minimalista no se opone a la tecnología: separa lo que te sirve de lo que te retiene."
            accentColor="slate"
            scenarios={[
              {
                label: "Enfoque maximalista (por defecto)",
                badge: "Ruido acumulado",
                tone: "rose",
                metrics: [
                  { label: "Regla de entrada", value: "¿Sirve a ratos? Sí" },
                  { label: "Diseño dominante", value: "Feeds y alertas 24/7" },
                  { label: "Cierre de sesión", value: "35 min después" }
                ],
                summary: "Acumulas decenas de apps gratuitas que compiten por cada pausa de tu jornada con avisos y recomendaciones."
              },
              {
                label: "Enfoque minimalista (intencional)",
                badge: "Uso consciente",
                tone: "emerald",
                metrics: [
                  { label: "Regla de entrada", value: "¿Apoya un valor clave?" },
                  { label: "Diseño dominante", value: "Utilidades limpias" },
                  { label: "Cierre de sesión", value: "Al cumplir la tarea" }
                ],
                summary: "Conservas mapas, banca, cámara, mensajería directa y notas; apartas los feeds pasivos a ventanas controladas."
              }
            ]}
            takeaway="La meta no es usar menos pantallas por orgullo moral, sino que cada herramienta digital trabaje para tu vida y no para las métricas de retención de un tercero."
          />
          <MythVsEvidenceCard
            title="Aislamiento tecnológico vs. selección intencional"
            myth="Ser minimalista digital significa borrar hasta los mapas, la banca móvil y los mensajes básicos para vivir de forma analógica."
            consequence="Añade fricción innecesaria en trámites reales y hace que abandones el enfoque entero a las dos semanas."
            evidence="Mantener al 100 % las herramientas prácticas que ahorran tiempo (GPS, cámara, notas, pagos, llamadas) y recortar únicamente feeds infinitos, autoplay y alertas automáticas."
            explanation="Cuando conservas lo verdaderamente útil, el cambio se siente como un alivio inmediato en lugar de un castigo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Anota en una columna tres aplicaciones del móvil que mejoraron de verdad tu vida práctica el último mes.",
              "Anota en la columna contigua tres aplicaciones que abres casi siempre por aburrimiento o reflejo nervioso."
            ]}
            solutionText={"Columna de herramientas limpias: Mapas, Notas, Cámara, Banca, Podcast descargado para entrenar.\nColumna de entornos captadores: feeds de vídeos cortos, muros sociales infinitos, portales de noticias en directo.\n\nSeparar ambas listas por escrito aclara en dos minutos dónde está el problema real y qué conviene conservar."}
            solutionExplanation="El objetivo nunca es pelearte con tu calendario ni con el GPS, sino con los canales que secuestran tus ratos libres."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-01" accentColor="slate" objective="Adoptar criterio de uso intencional conservando herramientas útiles sin ruido." />

          {/* CAP 02 */}
          <h2 id="economia-de-la-atencion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-slate-700 shrink-0" /> 2. Economía de la atención: scroll infinito y recompensas variables en tu móvil
          </h2>
          <p>
            Cuando miras el reloj a medianoche y te reprochas "no tener fuerza de voluntad" tras encadenar una hora de vídeos cortos, estás haciendo un diagnóstico equivocado. Un servicio digital gratuito se financia vendiendo tu tiempo frente a pantalla y los datos de tu comportamiento; detrás de cada botón, color y animación trabajan miles de ingenieros ejecutando miles de pruebas en paralelo para descubrir qué retiene a un cerebro humano cinco minutos más. No estás compitiendo de igual a igual contra un cuaderno de papel, sino contra interfaces optimizadas como máquinas tragaperras de bolsillo.
          </p>
          <p>
            Tres mecanismos explican casi todo el enganche cotidiano: la <strong>recompensa variable</strong> (deslizar hacia abajo sin saber si aparecerá algo fascinante o aburrido), la <strong>eliminación de puntos de parada</strong> (scroll infinito y reproducción automática del siguiente vídeo) y las <strong>insignias rojas de urgencia social</strong>. Entender este diseño cambia la estrategia: en lugar de exigirte disciplina heroica dentro de una aplicación diseñada para vencerte, desactivas esos mecanismos técnicos y colocas fricción física en el acceso.
          </p>
          <ProtocolCard
            title="Desarmar los 3 anzuelos técnicos en 5 minutos"
            subtitle="Cambia la arquitectura de tus aplicaciones en lugar de pelear cada noche con tu fuerza de voluntad."
            duration="5 min"
            intensity="Inmediato"
            accentColor="slate"
            steps={[
              { label: "1. Cortar el autoplay y las sugerencias de inicio", detail: "Entra en los ajustes de tu plataforma de vídeo o red social y desactiva la reproducción automática y el historial de recomendaciones.", cue: "Devuelve una pausa natural para cerrar al terminar un vídeo." },
              { label: "2. Neutralizar la recompensa variable en el bolsillo", detail: "Saca de la pantalla principal toda aplicación que se refresque deslizando hacia abajo; accede desde navegador cuando tengas un propósito concreto.", cue: "Sin icono visible baja drásticamente el impulso reflejo." },
              { label: "3. Apagar insignias rojas y alertas de validación", detail: "Desactiva todos los avisos de 'me gusta', comentarios, seguidores nuevos y resúmenes algorítmicos.", cue: "Las cifras sociales no requieren atención en tiempo real." }
            ]}
            note="Cuando desactivas la trampa técnica en ajustes, dejas de necesitar autocontrol constante cada tarde."
          />
          <MythVsEvidenceCard
            title="Culpa moral vs. defensa estructural del entorno"
            myth="Reprenderte cada noche pensando 'soy un vago sin autocontrol, hoy volví a perder una hora mirando clips cortos'."
            consequence="La culpa empeora tu estado de ánimo y al día siguiente buscas alivio rápido de estrés en los mismos vídeos cortos, cerrando un círculo vicioso."
            evidence="Tratar el problema como un asunto de diseño de entorno: desactivar reproducción automática, quitar feeds recomendados en inicio y sacar la aplicación del móvil."
            explanation="El autocontrol es un recurso limitado que se agota al final del día; los ajustes técnicos y la fricción física funcionan las veinticuatro horas sin cansarse."
            source="Center for Humane Technology; B. J. Fogg y estudios sobre refuerzo intermitente de Skinner aplicados a interfaces."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Abre ahora los ajustes de tu plataforma principal de vídeo y desactiva explícitamente 'Reproducción automática'.",
              "Si usas ordenador para consultar vídeos o redes, instala una extensión limpia que oculte el muro de inicio y deje solo la barra de búsqueda."
            ]}
            solutionText={"Una sola casilla desactivada en ajustes devuelve el punto natural de cierre que tenían los libros, los periódicos o los discos de música.\n\nAl desaparecer el vídeo siguiente automático, tu cerebro tiene un segundo de silencio suficiente para preguntar: '¿Sigo mirando o cierro ya?'."}
            solutionExplanation="Rediseñar el entorno ahorra horas cada mes sin exigir ni una gota extra de fuerza de voluntad."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-02" accentColor="slate" objective="Entender mecanismos de captura atencional para neutralizarlos técnicamente." />

          {/* CAP 03 */}
          <h2 id="auditoria-de-pantalla" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 3. Auditoría honesta de pantalla: medir horas reales y disparadores emocionales
          </h2>
          <p>
            Antes de borrar ninguna aplicación conviene mirar los datos reales sin maquillajes. Los estudios de uso móvil muestran de forma repetida que las personas calculamos a ojo menos de la mitad de las horas y desbloqueos reales que acumulamos cada día. Abrir el panel de Tiempo de Uso o Bienestar Digital de los últimos siete días revela con frialdad cuánto tiempo se está evaporando: dedicar dos horas y media diarias a feeds pasivos suma más de <strong>910 horas al año</strong>, el equivalente a <strong>38 días completos de 24 horas</strong> o más de cinco meses de jornadas laborales.
          </p>
          <p>
            Las horas totales, sin embargo, solo cuentan la mitad de la historia. Durante tres días anota en una libreta qué emoción o situación precedió a tus aperturas impulsivas: casi siempre aparecen los mismos tres disparadores —una espera de dos minutos en una fila o ascensor, el instante incómodo de arrancar una tarea difícil o el cansancio solitario a las 22:30. Identificar el disparador exacto es lo que te permite sustituir el reflejo por una respuesta sana en vez de quedarte mirando el techo con ansiedad.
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
          <ScenarioCompareCard
            title="El coste anual real de dos horas y media en feeds pasivos"
            subtitle="Multiplicar el uso diario por 365 días muestra exactamente cuánta vida puedes recuperar este año."
            accentColor="slate"
            scenarios={[
              {
                label: "Uso automático habitual",
                badge: "2 h 30 min / día",
                tone: "rose",
                metrics: [
                  { label: "Horas al año en feeds", value: "913 horas" },
                  { label: "Días completos (24 h)", value: "38 días/año" },
                  { label: "Jornadas laborales (8 h)", value: "114 jornadas" }
                ],
                summary: "Más de un mes entero cada año mirando contenido efímero que apenas recordarás la semana siguiente."
              },
              {
                label: "Uso intencional acotado",
                badge: "≤ 45 min / día",
                tone: "emerald",
                metrics: [
                  { label: "Horas al año en pantalla", value: "274 horas" },
                  { label: "Tiempo neto recuperado", value: "+639 horas/año" },
                  { label: "Equivalente libre", value: "80 jornadas de 8 h" }
                ],
                summary: "Suficiente tiempo anual para leer veinte libros, entrenar cuatro días por semana y aprender un idioma o oficio."
              }
            ]}
            takeaway="No hace falta vivir sin pantallas para ganar meses de vida: pasar de 2,5 horas automáticas a 45 minutos conscientes libera más de 600 horas cada año."
          />
          <MythVsEvidenceCard
            title="Mirar estadísticas con culpa vs. mapear disparadores de tres días"
            myth="Abrir el resumen semanal del domingo, asustarte al ver '4 h 12 min diarios' y borrar una app por impulso sin entender cuándo la abres."
            consequence="El martes por la tarde vuelve el mismo estrés o aburrimiento y reinstalas la aplicación o cambias a otra igual de adictiva."
            evidence="Registrar durante 72 horas qué hora era y qué sentías (espera, cansancio, procrastinación, soledad) justo antes de abrir tu app más consumida."
            explanation="Cuando conoces el disparador real puedes diseñar un sustituto preciso para esa franja horaria."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Abre ahora Ajustes → Tiempo de Uso / Bienestar Digital y anota las horas semanales de tus 3 aplicaciones líderes y tus desbloqueos diarios medios.",
              "Multiplica las horas semanales de tu app más pasiva por 52 semanas y anota a qué proyecto personal podrías dedicar la mitad de ese tiempo."
            ]}
            solutionText={"Cálculo rápido:\n- 10 horas/semana × 52 = 520 horas al año (65 días laborales completos).\n- Recuperar incluso la mitad (260 horas) equivale a 5 horas limpias cada semana para ejercicio, descanso o formación.\n\nLos números propios convencen mucho más que cualquier consejo externo."}
            solutionExplanation="Medir tus propios datos crea convicción serena y te muestra dónde está el mayor margen de mejora."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-03" accentColor="slate" objective="Medir consumo real y detectar disparadores diarios del uso automático." />

          {/* CAP 04 */}
          <h2 id="coste-beneficio-apps" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-slate-700 shrink-0" /> 4. Principio de coste-beneficio: exigir un retorno claro a cada aplicación
          </h2>
          <p>
            Cuando evaluamos una herramienta digital, solemos caer en la trampa del beneficio minúsculo: defendemos conservar una aplicación entera en el bolsillo porque una vez al mes nos sirve para descubrir un restaurante, enterarnos de un concierto o ver una foto de un primo lejano. A cambio de esos cinco minutos de utilidad mensual, pagamos quince horas de distracción, comparación social e interrupciones en nuestro trabajo. En ninguna otra área de nuestra vida aceptaríamos pagar un precio tan desproporcionado por un retorno tan pequeño.
          </p>
          <p>
            El principio de <strong>coste-beneficio</strong> exige puntuar cada aplicación opcional del 1 al 5 en dos ejes: utilidad práctica real y coste en tiempo o desgaste mental. Si el aporte práctico es bajo (≤ 2), se desinstala sin dudar. Si aporta algo útil pero su coste en distracción es alto (≥ 4), se elimina del teléfono y se traslada al navegador del ordenador con horario acotado. Y para casi cualquier pequeño beneficio real existen alternativas limpias sin algoritmos: calendarios culturales locales, boletines directos o un mensaje a un amigo.
          </p>
          <DialogueCompareCard
            title="La excusa del pequeño beneficio vs. alternativa limpia de bajo coste"
            context="Cómo detectar argumentos habituales que mantienen aplicaciones muy costosas en tu bolsillo."
            beforeLabel="Justificación habitual (alto coste oculto)"
            beforeText={"«No puedo borrar esta red social del móvil porque a veces encuentro restaurantes nuevos, me entero de conciertos de mi ciudad y veo qué hacen mis antiguos compañeros.»"}
            afterLabel="Sustitución por criterio coste-beneficio"
            afterText={"«Para restaurantes uso mis listas guardadas en Mapas; para eventos sigo el boletín cultural municipal del jueves; y para saber de amigos cercanos les escribo directo o reviso la red 20 min el viernes desde el ordenador.»"}
            whyItWorks="Conservas el 100 % de los beneficios reales pagando una fracción mínima del tiempo y eliminando por completo las aperturas automáticas en el bolsillo."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Todo o nada con las redes vs. cambiar el dispositivo de acceso"
            myth="Creer que las únicas opciones son llevar todas las redes sociales en el bolsillo todo el día o cerrar tus cuentas para siempre."
            consequence="El miedo a perder contactos o visibilidad profesional paraliza cualquier mejora y dejas el teléfono igual que antes."
            evidence="Mantener las cuentas que realmente necesitas, pero borrar las aplicaciones del smartphone y consultarlas únicamente desde el navegador del ordenador en ventanas fijas."
            explanation="Cambiar el dispositivo de acceso corta cerca del 80 % de las aperturas compulsivas sin desconectarte del mundo ni cerrar perfiles."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Toma las cinco aplicaciones opcionales que lideran tu Tiempo de Uso y puntúa cada una del 1 al 5 en utilidad real y del 1 al 5 en horas perdidas o estrés.",
              "Elige hoy dos aplicaciones con alto coste en atención que tengan versión web y desinstálalas del móvil manteniendo tu cuenta intacta."
            ]}
            solutionText={"Regla de decisión rápida:\n- Utilidad ≤ 2 → Desinstalar directamente.\n- Coste de distracción ≥ 4 con versión web → Borrar del móvil y usar solo en ordenador.\n- Utilidad alta y coste bajo → Conservar en carpeta de utilidades con avisos apagados.\n\nNo pierdes cuentas ni mensajes; simplemente dejas de llevar una sala de distracciones en el bolsillo."}
            solutionExplanation="Separar la utilidad real del soporte móvil elimina casi todo el consumo reflejo."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-04" accentColor="slate" objective="Evaluar cada servicio digital por su balance neto de utilidad frente a distracción." />

          {/* CAP 05 */}
          <h2 id="poda-notificaciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 5. Poda radical de notificaciones: silencio salvo llamadas humanas directas
          </h2>
          <p>
            Cada vez que instalas una aplicación nueva, el sistema te pregunta amablemente si permites notificaciones. Al pulsar "Permitir" por inercia entregas las llaves de tu atención a decenas de servidores automáticos: tiendas recordándote descuentos, aplicaciones de reparto enviando cupones, portales de noticias disparando alertas y redes sociales avisando de que un conocido subió una foto. En un teléfono normal, más del 90 % de los avisos que interrumpen tus conversaciones o tu trabajo proceden de máquinas, no de personas que te necesiten ahora mismo.
          </p>
          <p>
            La solución definitiva es aplicar una <strong>política de lista blanca</strong>: todo nace silenciado salvo las llamadas telefónicas, las alarmas reales del calendario y los mensajes directos de tus contactos clave. Igual de importante es desactivar los <strong>globos rojos numerados (badges)</strong> en los iconos y las vistas previas en la pantalla de bloqueo: esos puntos rojos generan una sensación artificial de deuda urgente cada vez que miras la hora. Cuando tú decides revisar mensajes, los abres; mientras tanto, el teléfono permanece quieto y silencioso.
          </p>
          <InteractiveChecklistCard
            storageKey="minimalismo-poda-notificaciones"
            title="Auditoría y poda de notificaciones (5 minutos)"
            subtitle="Aplica esta lista blanca en los ajustes de tu teléfono para silenciar el 95 % del ruido automático."
            accentColor="slate"
            items={[
              { id: "solo-llamadas-vip", label: "Permitir sonido solo a llamadas y citas críticas", detail: "Deja activos timbre de llamadas, alarmas de reloj, calendario y alertas bancarias de seguridad.", tag: "Lista blanca" },
              { id: "apagar-redes-tiendas", label: "Bloquear el 100 % de alertas de redes, tiendas, juegos y noticias", detail: "Ninguna oferta comercial, 'me gusta' o titular de última hora merece interrumpir tu jornada.", tag: "Cero ruido" },
              { id: "silenciar-grupos", label: "Silenciar grupos grandes de chat y correo no urgente", detail: "Mantén silenciados grupos escolares, vecinales o sociales; los revisas en bloque cuando tú elijas.", tag: "Lotes" },
              { id: "quitar-globos-rojos", label: "Desactivar los globos rojos numerados (Badges) en iconos", detail: "Elimina la sensación de deuda pendiente en correo, mensajería y redes cada vez que desbloqueas.", tag: "Visual" },
              { id: "pantalla-bloqueo-limpia", label: "Apagar vistas previas y encendido de pantalla de bloqueo", detail: "Evita que el teléfono se ilumine encima de la mesa cada cinco minutos rompiendo tu concentración.", tag: "Foco" },
              { id: "modo-descanso-auto", label: "Programar modo No Molestar automático nocturno", detail: "Activa silencio diario (ej. 21:30–08:00) permitiendo excepción solo para llamadas repetidas de familia cercana.", tag: "Sueño" }
            ]}
          />
          <MythVsEvidenceCard
            title="Poner el móvil en vibración vs. apagar pantalla de bloqueo y badges"
            myth="Quitar el sonido y dejar el teléfono en silencio o vibración basta para que las notificaciones no te molesten."
            consequence="El destello de la pantalla de bloqueo y los globos rojos con números pendientes secuestran tu vista periférica y rompen la memoria operativa igual que un timbre."
            evidence="Desactivar avisos en pantalla de bloqueo, ocultar badges rojos y usar resúmenes programados o consulta manual para todo lo que no sea una persona llamándote en directo."
            explanation="Tú decides cuándo mirar el teléfono; ningún algoritmo decide cuándo interrumpir tu conversación o tu trabajo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Abre Ajustes → Notificaciones en tu móvil ahora mismo y completa los seis puntos del checklist interactivo superior.",
              "Comprueba al final del día cuántas veces menos se iluminó la pantalla sobre tu mesa."
            ]}
            solutionText={"Este único ajuste de cinco minutos suele producir el cambio más inmediato de toda la guía: desde la primera tarde notarás un silencio mental muy distinto al dejar de recibir micro-sobresaltos cada diez minutos.\n\nNo perderás ningún aviso importante porque las llamadas directas siguen sonando con normalidad."}
            solutionExplanation="La paz digital empieza cuando el dispositivo espera a que tú lo consultes en lugar de llamarte a gritos."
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
            Intentar recortar cinco minutos diarios de redes sociales mediante pura fuerza de voluntad fracasa casi siempre porque los circuitos del hábito siguen intactos y la primera tarde aburrida te devuelve al punto de partida. Por eso Cal Newport propuso el <strong>reinicio digital de 30 días (Digital Declutter)</strong>: en vez de negociar rebajas mínimas cada noche, apartas durante un mes completo todas las tecnologías opcionales que no son imprescindibles para tu trabajo ni tu familia, dejando únicamente las herramientas esenciales y las excepciones profesionales claramente delimitadas.
          </p>
          <p>
            Lo decisivo del proceso ocurre en dos frentes. Primero, aceptar la curva realista de la primera semana: entre los días 1 y 5 sentirás inquietud en colas y esperas porque tu cerebro echa en falta su chupete de estímulos rápidos; a partir del día 8 aparece una calma sorprendente y vuelve la capacidad de leer capítulos enteros sin distraerte. Segundo, llenar activamente las horas ganadas con aficiones y encuentros reales antes de llegar al día 31, cuando reintroduces solo las herramientas que pasaron tu filtro coste-beneficio bajo reglas explícitas de uso.
          </p>
          <ProtocolCard
            title="Protocolo del Reinicio Digital en 3 fases"
            subtitle="Si 30 días te parecen demasiado de golpe, ejecuta esta misma secuencia en versión piloto de 14 días."
            duration="30 días (o piloto 14 d)"
            intensity="Transformador"
            accentColor="slate"
            steps={[
              { label: "Fase 1 — Definir las reglas antes del Día 1", detail: "Escribe qué es obligatorio laboral o familiar (se queda) y qué es tecnología opcional de ocio (pausa 30 días). Avisa a 3–4 amigos cercanos por mensaje directo.", cue: "Evita reglas ambiguas que obliguen a improvisar cada tarde." },
              { label: "Fase 2 — Retirar opcionales y llenar las tardes (Días 1–30)", detail: "Desinstala las apps opcionales del móvil y activa tu plan de sustitución: dos libros en papel, deporte, cocina, talleres o llamadas con amigos.", cue: "Días 1–5 hay inquietud leve → Días 8–30 llega claridad mental." },
              { label: "Fase 3 — Reintroducir desde cero con normas (Día 31)", detail: "Vuelve a admitir solo cada herramienta que aporte valor real, definiendo dónde (ej. solo ordenador) y cuándo (ej. martes y viernes 20 min).", cue: "Lo que no echaste de menos en un mes no vuelve." }
            ]}
          />
          <EditorialTemplateCard
            title="Hoja de Plan de Reinicio Digital de 30 Días"
            category="Plan personal"
            accentColor="slate"
            template={"MI REINICIO DIGITAL — DEL [DD/MM] AL [DD/MM]\n\n1. TECNOLOGÍAS OPCIONALES EN PAUSA (FUERA DEL MÓVIL 30 DÍAS):\n• Redes sociales y feeds de vídeo corto: [Listar]\n• Portales de noticias en directo y apps de compras: [Listar]\n• Juegos móviles o plataformas de consumo pasivo: [Listar]\n\n2. HERRAMIENTAS ESENCIALES QUE SE MANTIENEN:\n• Llamadas, SMS y mensajería directa solo para coordinar vida real\n• Mapas, banca, cámara, notas y correo laboral exclusivamente en horario de trabajo\n\n3. PLAN DE OCIO SUSTITUTO PARA LAS HORAS GANADAS:\n• Lectura en papel: [Título de 2 libros preparados en la mesita]\n• Cuerpo y calle: [3 paseos o sesiones deportivas semanales]\n• Proyecto manual / social: [Cocina, instrumento, bricolaje o cafés presenciales]\n\n4. MENSAJE CORTO PARA 3 AMIGOS CERCANOS:\n«Voy a estar un mes sin redes en el móvil para leer y descansar mejor; si quedamos o necesitas algo, escríbeme directo o llámame.»"}
            usageTip="Prepara el punto 3 antes de empezar el día 1: sin un sustituto apetecible a mano, el aburrimiento de la primera semana te devolverá al feed."
          />
          <MythVsEvidenceCard
            title="Vaciar sin llenar vs. preparar actividades sustitutas antes del día 1"
            myth="Desinstalar todas tus redes sociales un lunes por impulso sin haber planeado nada concreto que hacer a las 20:00."
            consequence="El aburrimiento sin salida te hace sentir privado de ocio y al cuarto día reinstalas todo con efecto rebote."
            evidence="Dejar preparados antes de empezar dos libros atractivos, una rutina física ligera, recetas o quedadas con amigos para disfrutar las horas liberadas."
            explanation="El reinicio no consiste en vivir aburrido en blanco, sino en sustituir un entretenimiento de baja calidad por descanso y ocio mucho más satisfactorios."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Copia la hoja del Plan de Reinicio Digital y fija fecha de inicio para los próximos 30 días (o una prueba piloto de 14 días).",
              "Envía hoy el mensaje breve a tres personas cercanas para evitar malentendidos y asegurar contacto directo."
            ]}
            solutionText={"Superar aunque sea una sola vez una pausa limpia de 14 a 30 días cambia para siempre tu referencia interna de tranquilidad.\n\nDespués de comprobar que el mundo sigue girando igual sin refrescar feeds veinte veces al día, el FOMO pierde casi toda su fuerza."}
            solutionExplanation="Una experiencia directa de calma convence más que cien artículos teóricos."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-06" accentColor="slate" objective="Ejecutar un reinicio acotado de 30 días para reevaluar hábitos digitales desde cero." />

          {/* CAP 07 */}
          <h2 id="telefono-sobrio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Smartphone className="w-8 h-8 text-slate-700 shrink-0" /> 7. Rediseñar tu teléfono como herramienta sobria: grises, carpetas y navegador
          </h2>
          <p>
            Lo primero que ven tus ojos al desbloquear el móvil decide lo que haces en el siguiente segundo. Si la pantalla de inicio parece un panel luminoso lleno de colores saturados, widgets de noticias y accesos directos a redes o tiendas, tu pulgar pulsa por memoria muscular incluso cuando solo habías cogido el dispositivo para mirar la hora o poner un temporizador. Transformar ese escaparate en un <strong>teléfono sobrio</strong> en diez minutos reduce de golpe las sesiones accidentales sin renunciar a ninguna función moderna.
          </p>
          <p>
            Dos ajustes técnicos multiplican el efecto con mínima fricción: primero, dejar en la pantalla inicial únicamente seis utilidades neutras (teléfono, mensajes directos, mapas, cámara, notas y reloj) y obligarte a escribir el nombre en el buscador para abrir cualquier otra app; segundo, activar el filtro de <strong>escala de grises</strong> en ajustes de accesibilidad, ya sea todo el día o programado a partir de las 20:30. Al desaparecer el brillo cromático de iconos y carruseles, el móvil pierde al instante su magnetismo visual y vuelve a comportarse como una herramienta fría y práctica.
          </p>
          <InteractiveChecklistCard
            storageKey="minimalismo-movil-sobrio"
            title="Configuración de Móvil Sobrio (10 minutos)"
            subtitle="Convierte la pantalla de tu smartphone en una herramienta limpia que usas y sueltas al instante."
            accentColor="slate"
            items={[
              { id: "solo-6-utilidades", label: "Dejar máximo 6 utilidades puras en la pantalla de inicio", detail: "Teléfono, Mensajes directos, Mapas, Cámara, Notas y Reloj/Calendario. Quita widgets de noticias.", tag: "Inicio" },
              { id: "fondo-liso", label: "Cambiar a fondo de pantalla liso oscuro o neutro", detail: "Reduce la sobrecarga visual cada vez que enciendes el teléfono y evita estímulos innecesarios.", tag: "Estética" },
              { id: "buscar-por-nombre", label: "Mover apps secundarias a la biblioteca oculta", detail: "Obligarte a escribir el nombre en el buscador añade 3 segundos de conciencia que frenan el tic reflejo.", tag: "Fricción" },
              { id: "escala-de-grises", label: "Activar filtro de Escala de Grises (o atajo vespertino)", detail: "En Accesibilidad → Pantalla/Color. Prueba 48 horas seguidas o prográmalo desde las 20:30.", tag: "Dopamina" },
              { id: "navegador-limpio", label: "Cerrar todas las pestañas del navegador móvil cada noche", detail: "Evita que Safari o Chrome actúen como puerta trasera hacia redes, tiendas o prensa infinita.", tag: "Puerta trasera" },
              { id: "limite-pin", label: "Poner límite de 15 min con PIN guardado por confianza", detail: "En aplicaciones inevitables, delega el PIN en pareja o amigo para no saltarte el tope con un toque.", tag: "Límite" }
            ]}
          />
          <MythVsEvidenceCard
            title="Mantener 45 pestañas en el navegador móvil vs. cerrar sesión y limpiar"
            myth="Borrar la aplicación social del móvil pero dejar la sesión iniciada en una pestaña fija del navegador 'por si acaso'."
            consequence="Al abrir el navegador para consultar una receta o un horario de tren, acabas cayendo exactamente en el mismo muro infinito por la puerta trasera."
            evidence="Cerrar las pestañas del navegador móvil al final del día y cerrar sesión tras cada consulta puntual en ordenador."
            explanation="Añadir quince segundos de inicio de sesión es una barrera minúscula cuando tienes un motivo real, pero suficiente para frenar casi todos los clics por aburrimiento."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Reordena hoy tu pantalla principal dejando únicamente seis utilidades neutras y ocultando el resto en la biblioteca de aplicaciones.",
              "Activa la escala de grises durante las próximas 48 horas como experimento y observa cuánto bajan tus desbloqueos."
            ]}
            solutionText={"La mayoría de personas se sorprenden en las primeras dos horas de escala de grises: las fotografías y vídeos pierden su brillo hipnótico, pero leer notas, usar mapas o contestar un mensaje útil sigue funcionando con total comodidad.\n\nSi necesitas ver una foto en color, un triple clic en el botón lateral activa o desactiva el filtro en un segundo."}
            solutionExplanation="Hacer visualmente sobrio lo adictivo protege tu tiempo sin depender del esfuerzo mental."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-07" accentColor="slate" objective="Transformar visual y funcionalmente el teléfono en herramienta sobria." />

          {/* CAP 08 */}
          <h2 id="redes-en-escritorio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 8. Redes sociales en ordenador y ventanas acotadas sin arrastrar en el bolsillo
          </h2>
          <p>
            La gran transformación del consumo social ocurrió cuando las redes saltaron del escritorio al bolsillo. Sentarte frente a un ordenador durante veinte minutos los martes y los viernes para ver qué publicaron tus contactos, contestar mensajes o compartir un proyecto es una actividad acotada con principio y fin claros. Llevar esa misma plataforma en la mano mientras caminas, esperas un semáforo, vas al baño o te metes en la cama convierte cualquier pausa de diez segundos en una sesión de consumo fragmentado que fácilmente supera las catorce horas semanales.
          </p>
          <p>
            Junto al cambio de dispositivo conviene hacer una <strong>curación limpia de cuentas seguidas</strong>. Muchas listas arrastran años de perfiles polémicos, noticias alarmistas y cuentas de exhibición que dejas de disfrutar pero sigues conservando por inercia o compromiso social. Aplica una regla directa: si después de leer a una cuenta sales sintiendo rabia, envidia o insuficiencia, silénciala o deja de seguirla hoy mismo. Entrar en una lista pequeña y seleccionada durante cincuenta minutos a la semana cambia por completo el tono emocional de tu experiencia online.
          </p>
          <ScenarioCompareCard
            title="Redes en el bolsillo 24/7 vs. sesiones acotadas en ordenador"
            subtitle="Misma cuenta y mismos contactos reales, con una diferencia abismal en tiempo y calma."
            accentColor="slate"
            scenarios={[
              {
                label: "En el bolsillo todo el día",
                badge: "~14 h / semana",
                tone: "rose",
                metrics: [
                  { label: "Momento de uso", value: "Cada espera o pausa" },
                  { label: "Duración semanal", value: "12–16 horas" },
                  { label: "Efecto emocional", value: "Comparación y fatiga" }
                ],
                summary: "Se cuela en la cama, el trabajo y las comidas; casi siempre acabas mirando contenido de desconocidos."
              },
              {
                label: "Solo en ordenador con cita",
                badge: "~50 min / semana",
                tone: "emerald",
                metrics: [
                  { label: "Momento de uso", value: "2 ventanas de 25 min" },
                  { label: "Duración semanal", value: "≤ 1 hora" },
                  { label: "Efecto emocional", value: "Trato útil y sereno" }
                ],
                summary: "Entras con una pequeña lista de personas a quienes escribir o publicar, cumples tu objetivo y cierras pestaña."
              }
            ]}
            takeaway="No necesitas abandonar tus redes profesionales o personales: basta devolverlas al escritorio con dos citas fijas semanales."
          />
          <MythVsEvidenceCard
            title="Seguir cuentas por compromiso vs. curar tu entorno informativo"
            myth="Mantener decenas de cuentas polémicas, agresivas o de ostentación constante para 'no perderte lo que dice todo el mundo'."
            consequence="Arrancas muchas mañanas contaminado por discusiones ajenas que no aportan información útil pero deterioran tu humor durante horas."
            evidence="Silenciar o dejar de seguir sin dramatismos a todo perfil que genere indignación gratuita o malestar, conservando solo personas cercanas y fuentes serenas."
            explanation="Elegir qué voces entran en tu mente cada mañana es una forma básica de higiene emocional."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Fija dos ventanas semanales de 20–25 minutos en tu calendario (por ejemplo, martes y viernes a las 18:00) para revisar redes solo desde ordenador.",
              "Dedica hoy cinco minutos a dejar de seguir o silenciar 15 cuentas que no te aportan aprendizaje ni afecto real."
            ]}
            solutionText={"Cuando limpias tu lista de seguidos y entras desde un ordenador sentado, el feed se agota en diez minutos y te deja tiempo real para escribir un mensaje pensado a alguien que te importa.\n\nEn menos de una semana desaparece la sensación de estar perdiéndote algo esencial."}
            solutionExplanation="Menos estímulos vacíos eleva de inmediato la calidad de tus conversaciones reales."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-08" accentColor="slate" objective="Confinar consumo social a sesiones acotadas en escritorio con listas depuradas." />

          {/* CAP 09 */}
          <h2 id="dieta-informativa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 9. Dieta informativa consciente frente a ansiedad por noticias continuas
          </h2>
          <p>
            Estar bien informado sobre el mundo es una responsabilidad ciudadana valiosa, pero confundir información con alertas de "ÚLTIMA HORA" cada veinte minutos produce el efecto contrario. El ciclo de noticias en tiempo real compite por clics priorizando la alarma, el conflicto y la especulación prematura: gran parte de los escándalos que monopolizan el lunes quedan matizados o desmentidos el miércoles. Consumir titulares en cadena antes de dormir (<em>doomscrolling</em>) dispara el cortisol nocturno sin ofrecer contexto profundo ni ninguna acción constructiva a tu alcance.
          </p>
          <p>
            Una <strong>dieta informativa de ciclo largo</strong> resuelve esta paradoja: seleccionas dos medios escritos rigurosos o un buen resumen semanal de fin de semana, los consultas durante quince minutos al mediodía (nunca en la cama ni al despertar) y aplicas un filtro sencillo ante cada noticia: "¿Puedo aprender algo útil o actuar de forma concreta sobre esto, o solo me amarga la tarde?". Así comprendes mejor los procesos de fondo con una décima parte del ruido mental.
          </p>
          <DialogueCompareCard
            title="Alertas en tiempo real vs. dieta informativa de ciclo largo"
            context="Cómo mantenerte bien informado de la actualidad sin sacrificar serenidad ni calidad de sueño."
            beforeLabel="Consumo reactivo (doomscrolling)"
            beforeText={"Desayunar y cenar mirando titulares alarmistas, hilos en caliente y notificaciones de última hora a las 22:45 antes de apagar la luz."}
            afterLabel="Consulta consciente de ciclo largo"
            afterText={"Apagar todas las alertas push de prensa. Leer 15 minutos a las 13:30 en dos medios escritos fiables o dedicar 30 minutos el sábado a análisis en profundidad, y canalizar energía en una causa local real."}
            whyItWorks="Los artículos de análisis semanal filtran rumores efímeros, aportan contexto contrastado y te dejan claridad para actuar donde realmente tienes influencia."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Noticias minuto a minuto vs. comprensión con perspectiva"
            myth="Si no recibes alertas de última hora y revisas titulares varias veces al día, vivirás desinformado o te perderás algo grave."
            consequence="Sufres estrés crónico por acontecimientos lejanos sobre los que no puedes intervenir mientras te falta tiempo para entender sus causas reales."
            evidence="Consultar prensa escrita seleccionada una vez al mediodía o mediante ediciones semanales; para emergencias civiles reales existen alertas oficiales y llamadas familiares."
            explanation="Estar hiperconectado a rumores en vivo reduce la comprensión; leer menos pero con mayor profundidad te informa mucho mejor."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Desactiva hoy todas las notificaciones push de periódicos, radios y portales informativos en tu móvil.",
              "Elige tus dos fuentes escritas de confianza y prueba durante siete días consultarlas únicamente en una ventana de 15 minutos al mediodía."
            ]}
            solutionText={"Al terminar la semana comprobarás dos cosas: sigues perfectamente al tanto de todo lo relevante que ha ocurrido y tu nivel basal de irritación diurna habrá bajado de forma notable.\n\nAdemás recuperarás las noches para descansar sin sobresaltos."}
            solutionExplanation="Menos volumen de última hora produce más criterio y menos ansiedad."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-09" accentColor="slate" objective="Cambiar noticias minuto a minuto por lectura informativa profunda acotada." />

          {/* CAP 10 */}
          <h2 id="limpieza-digital" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 10. Limpieza de correo, boletines y pestañas abiertas que agotan memoria
          </h2>
          <p>
            El ruido digital no vive únicamente en el teléfono móvil; también se acumula en silencio dentro de tu navegador y tu bandeja de correo. Cuarenta y cinco pestañas diminutas abiertas desde hace semanas, cientos de boletines comerciales que borras sin abrir y una pantalla llena de aplicaciones que no tocas desde el año pasado actúan como pequeños recordatorios de tareas incompletas. Cada mañana, antes incluso de empezar tu trabajo real, tu cerebro ya absorbe esa fricción visual y tu equipo consume memoria RAM innecesaria.
          </p>
          <p>
            Recuperar ligereza no exige un fin de semana entero de orden obsesivo, sino una limpieza guiada de quince minutos combinada con dos reglas de mantenimiento muy simples: la <strong>regla de máximo cinco pestañas simultáneas</strong> (si abres una sexta, cierras o guardas primero una antigua) y una nota única titulada "Leer luego" donde vuelcas enlaces pendientes, borrando sin remordimiento todo enlace que lleve más de noventa días sin abrirse. Si en tres meses no encontraste diez minutos para leerlo, ya no es una prioridad real.
          </p>
          <RoutineTimerCard
            title="Limpieza digital exprés (15 minutos)"
            subtitle="Recorre estos cuatro bloques con cronómetro para aligerar correo, navegador y móvil en una sola sesión."
            accentColor="slate"
            items={[
              { name: "Darte de baja de 10 boletines", durationSeconds: 240, cue: "Busca 'cancelar suscripción' o 'unsubscribe' en tu correo y elimina 10 envíos que nunca lees." },
              { name: "Vaciar pestañas abiertas a lista única", durationSeconds: 240, cue: "Pasa solo los 3–5 enlaces valiosos a tu nota 'Leer luego' y cierra todas las demás pestañas." },
              { name: "Borrar apps sin uso en 60 días", durationSeconds: 240, cue: "Revisa tu móvil y elimina aplicaciones olvidadas, juegos antiguos y tiendas duplicadas." },
              { name: "Despejar carpeta de Descargas y Escritorio", durationSeconds: 180, cue: "Borra instaladores viejos y guarda los archivos útiles en su carpeta PARA correspondiente." }
            ]}
          />
          <MythVsEvidenceCard
            title="45 pestañas 'para leer luego' vs. techo de 5 pestañas activas"
            myth="Dejar abiertas decenas de pestañas durante meses en el navegador para no olvidar aquel artículo interesante que viste en octubre."
            consequence="Las pestañas se vuelven ilegibles, ralentizan el ordenador y te reciben cada mañana con una sensación constante de tareas pendientes."
            evidence="Imponer un techo práctico de ≤ 5 pestañas abiertas y guardar enlaces interesantes en una nota única con limpieza trimestral de lo no leído en 90 días."
            explanation="Un navegador despejado refleja una mente despejada y te devuelve velocidad al pensar y trabajar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Ejecuta hoy mismo el temporizador de limpieza digital exprés de 15 minutos en tu ordenador y móvil.",
              "Anota la regla 'máximo 5 pestañas simultáneas' y pruébala durante los próximos cinco días laborales."
            ]}
            solutionText={"Cerrar de golpe treinta pestañas arrastradas produce un alivio visual inmediato la siguiente vez que abres el navegador.\n\nCasi nadie echa de menos más de uno o dos de aquellos enlaces, y esos quedan perfectamente localizables en tu nota única."}
            solutionExplanation="La ligereza digital facilita empezar cada mañana sin fricción."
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
            Por primera vez en la historia, es perfectamente posible pasar dieciséis horas despierto sin estar ni cinco minutos a solas con tus propios pensamientos. Si no estamos mirando una pantalla, llevamos unos auriculares reproduciendo música, notas de voz o podcasts educativos a doble velocidad mientras nos duchamos, paseamos al perro o esperamos en la cola del supermercado. Aunque el contenido sea excelente, eliminar cada hueco silencioso impide que la mente procese emociones recientes, consolide aprendizajes y encuentre salidas creativas a problemas complejos.
          </p>
          <p>
            A ese espacio libre de estímulos ajenos se le llama <strong>soledad mental (<em>solitude</em>)</strong> y no tiene nada que ver con sentirse aislado de la gente. Al contrario: estar bien a solas contigo quince minutos al día reduce la reactividad emocional y te hace llegar más sereno a tus conversaciones con los demás. Basta incorporar dos gestos modestos cada semana: caminatas breves de quince a veinticinco minutos dejando el teléfono en casa o en modo avión sin auriculares, y aceptar las pequeñas esperas cotidianas mirando alrededor sin sacar la pantalla.
          </p>
          <ProtocolCard
            title="Dos dosis sencillas de soledad mental diaria"
            subtitle="Devuelve oxígeno cognitivo a tu mente sin necesidad de retiros largos."
            duration="15–25 min"
            intensity="Muy suave"
            accentColor="slate"
            steps={[
              { label: "Práctica 1 — Paseo limpio sin audio ni móvil en mano", detail: "Camina 15 a 25 minutos tres veces por semana dejando el teléfono en casa o en modo avión dentro del bolsillo, sin auriculares.", cue: "Lleva si quieres una libreta de bolsillo por si surge una buena idea." },
              { label: "Práctica 2 — Esperas presentes de 3 minutos", detail: "En el ascensor, la caja del supermercado, el semáforo o la sala de espera, resiste el impulso de desbloquear el móvil y observa el entorno.", cue: "Los primeros días se siente raro; a la semana resulta liberador." },
              { label: "Práctica 3 — Un trayecto en silencio", detail: "Haz un desplazamiento habitual en coche, metro o a pie sin encender radio ni podcasts para digerir tu jornada antes de llegar a casa.", cue: "Llegas con la cabeza ordenada en vez de saturada." }
            ]}
          />
          <MythVsEvidenceCard
            title="Silencio mental vs. aislamiento social"
            myth="Evitar quedarte en silencio diez minutos por miedo a aburrirte y llenar cualquier hueco con podcasts, música o redes sociales."
            consequence="El cerebro pasa todo el día ingiriendo voces e ideas de otros sin digerir las propias, aumentando fatiga creativa y ansiedad difusa."
            evidence="Combinar 15 minutos diarios de silencio atencional sin entradas externas con encuentros presenciales y conversaciones ricas con amigos."
            explanation="La paz a solas y la cercanía humana auténtica no compiten; se refuerzan mutuamente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Programa tres caminatas de 15 minutos esta semana completamente sin auriculares ni teléfono en mano.",
              "Anota al volver de la primera caminata si surgió con naturalidad alguna idea o solución a un asunto que tenías atascado."
            ]}
            solutionText={"A partir del minuto diez de caminar sin estímulos externos suele activarse la red neuronal por defecto del cerebro, responsable de conectar ideas dispersas y ordenar preocupaciones.\n\nMuchas decisiones bloqueadas frente a la pantalla se aclaran solas dando una vuelta a la manzana."}
            solutionExplanation="El silencio breve no es tiempo perdido: es el momento en que tu mente procesa todo lo que has vivido y leído."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-11" accentColor="slate" objective="Recuperar minutos diarios de silencio atencional sin audio ni pantalla." />

          {/* CAP 12 */}
          <h2 id="ocio-analogico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-slate-700 shrink-0" /> 12. Llenar el vacío antes de vaciar: ocio analógico de calidad en casa
          </h2>
          <p>
            Uno de los principios más sólidos de Cal Newport señala que dedicar una hora a una actividad analógica exigente —cocinar desde cero, reparar un objeto, practicar un instrumento, dibujar, entrenar en grupo o leer una buena novela en papel— descansa y satisface mucho más que pasar tres horas pasivas en el sofá mirando pantallas. El cerebro humano disfruta profundamente construir, tocar materiales reales, mejorar una habilidad manual y compartir espacio físico con otras personas, sensaciones que ningún feed logra sustituir.
          </p>
          <p>
            El obstáculo práctico llega a las nueve de la noche: cuando vuelves cansado del trabajo, eliges casi siempre la actividad que presenta menor fricción física. Si la guitarra está metida en una funda dentro del armario y el móvil descansa cargado junto al sofá, el móvil gana nueve de cada diez noches. La solución es diseñar el salón al revés: dejar el libro abierto, el cuaderno con bolígrafo o tu herramienta lista a la vista antes de salir por la mañana, y guardar el teléfono cargando lejos del sofá.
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
          <MythVsEvidenceCard
            title="Esperar energía sobrante a las 21:00 vs. reducir la fricción de tus aficiones"
            myth="Posponer tus hobbies analógicos pensando 'cuando llegue el fin de semana con más energía sacaré las cosas del armario'."
            consequence="El cansancio nocturno te empuja cada tarde hacia la opción más cómoda sobre la mesa y tus aficiones llevan meses acumulando polvo."
            evidence="Preparar físicamente el libro, cuaderno, instrumento o ropa de paseo a la vista y poner fricción al acceso a las pantallas."
            explanation="Cuando tu afición está lista en cinco segundos y el móvil está en otra habitación, empezar cuesta menos que encender una pantalla."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Elige una afición manual, lectora o social que disfrutabas hace tiempo y deja hoy sus materiales visibles y listos sobre una mesa.",
              "Reserva una ventana real de 45 minutos esta semana para practicarla sin prisas ni teléfono al lado."
            ]}
            solutionText={"Tener un pequeño proyecto físico o una lectura atrapante esperándote cada tarde desactiva de raíz el aburrimiento que alimenta el scroll infinito.\n\nNo quitas pantallas por sacrificio: las desplazas porque tienes algo mejor que hacer."}
            solutionExplanation="Construir y disfrutar con las manos devuelve una sensación de descanso que ninguna red ofrece."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-12" accentColor="slate" objective="Sustituir ocio pasivo de pantalla por actividades tangibles y satisfactorias." />

          {/* CAP 13 */}
          <h2 id="acuerdos-sociales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 13. Acuerdos digitales con pareja, hijos y amigos sin teléfonos sobre la mesa
          </h2>
          <p>
            Pocas señales deterioran tanto una conversación presencial como dejar el teléfono bocabajo o boca arriba junto al plato durante una cena. Incluso cuando nadie lo toca, los estudios sobre <em>phubbing</em> muestran que la simple presencia visible del smartphone sobre la mesa reduce la empatía percibida y la profundidad de la charla, porque transmite el mensaje silencioso de que cualquier notificación entrante puede interrumpir a la persona que tienes delante. Pactar dos acuerdos amables en casa y con amigos mejora al instante la calidad de los encuentros.
          </p>
          <p>
            También ayuda revisar cómo cuidas tus vínculos a distancia siguiendo una pirámide de interacción: en la base están los "me gusta" o reacciones rápidas en redes (consumen tiempo y construyen casi cero cercanía real); en el centro, los mensajes directos atentos; y en la cima, las llamadas de voz y los encuentros en persona. Sustituir veinte corazones automáticos en un muro por una llamada de ocho minutos o un café real multiplica la solidez de tus amistades con menos tiempo de pantalla.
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
          <DialogueCompareCard
            title="Sermonear en la mesa vs. proponer acuerdos cálidos con ejemplo"
            context="Cómo cuidar la presencia compartida con pareja, hijos o amigos sin generar rechazo defensivo."
            beforeLabel="Crítica moral (genera defensa)"
            beforeText={"«Ya estás otra vez pegado al móvil, parece que no sabes comer sin mirar tonterías. Todo el mundo está enganchado hoy en día.»"}
            afterLabel="Ejemplo propio + propuesta amable"
            afterText={"«Yo voy a dejar mi teléfono en la cesta del pasillo para desconectar de verdad esta cena y disfrutar contigo. ¿Los guardamos los dos hasta el café?»"}
            whyItWorks="Evita atacar a la otra persona, predica con tu propia conducta y convierte guardar el dispositivo en un gesto de cuidado hacia el encuentro."
            accentColor="slate"
          />
          <MythVsEvidenceCard
            title="Dar sermones tecnológicos vs. predicar con presencia real"
            myth="Dar charlas insistentes sobre adicción a las pantallas durante comidas familiares esperando que los demás cambien sus hábitos."
            consequence="Provoca incomodidad y actitud defensiva, haciendo que rechacen incluso ideas razonables."
            evidence="Guardar tu propio teléfono fuera de la vista, proponer zonas comunes libres de pantallas de forma cordial y sustituir reacciones en redes por llamadas o quedadas reales."
            explanation="La atención plena que ofreces a quien te habla es el argumento más persuasivo para que el otro también guarde el móvil."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Elige esta semana tres personas a las que aprecias y, en lugar de reaccionar a sus publicaciones en redes, llámalas 8 minutos o propón un café.",
              "Acuerda una cesta o estante en casa donde dejar los teléfonos fuera de la mesa durante las cenas."
            ]}
            solutionText={"Cinco minutos de conversación directa con voz real construyen más vínculo que un año entero de reacciones rápidas en pantallas.\n\nAl sacar los teléfonos de la mesa, las sobremesas se alargan con naturalidad y mejora el clima familiar."}
            solutionExplanation="Priorizar comunicación rica reduce la necesidad de vigilar vidas ajenas en redes sociales."
          />
          <ChapterCompleteButton guideSlug="minimalismo-digital" chapterId="mdi-13" accentColor="slate" objective="Proteger encuentros presenciales guardando dispositivos fuera de la vista." />

          {/* CAP 14 */}
          <h2 id="higiene-nocturna" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 14. Higiene digital nocturna y despertar lento sin revisar el móvil en cama
          </h2>
          <p>
            El cargador colocado sobre la mesita de noche es probablemente el enemigo más silencioso del sueño profundo y de las mañanas tranquilas. Cuando el teléfono duerme a treinta centímetros de tu almohada ocurren dos pérdidas simultáneas: por la noche te cuesta soltarlo porque siempre hay un último vídeo, correo o noticia que activa tu sistema de alerta justo antes de apagar la luz; por la mañana, antes incluso de apoyar los pies en el suelo, ya has metido en tu cama las prisas laborales, las discusiones ajenas y la ansiedad informativa del día.
          </p>
          <p>
            El remedio más rentable cuesta alrededor de diez euros: comprar un despertador analógico o digital sencillo y crear una <strong>estación de carga fija</strong> en el pasillo o el salón donde el móvil se enchufa cuarenta y cinco minutos antes de dormir. Proteger los dos bordes del día —los últimos 45 minutos de la noche con lectura en papel o conversación tranquila, y los primeros 30 minutos de la mañana con luz natural, agua y desayuno sin pantallas— transforma tu descanso y tu claridad durante las siguientes dieciséis horas.
          </p>
          <RoutineTimerCard
            title="Ritual nocturno de desconexión digital (10 minutos)"
            subtitle="Ejecútalo 45 minutos antes de acostarte para dejar las pantallas fuera del dormitorio y conciliar sueño rápido."
            accentColor="slate"
            items={[
              { name: "Revisar agenda y alarma de mañana", durationSeconds: 120, cue: "Confirma la hora de tu primera cita de mañana y deja puesto el despertador simple en la mesita." },
              { name: "Activar No Molestar y enchufar móvil fuera", durationSeconds: 120, cue: "Lleva el teléfono a su estación de carga en salón o pasillo (con excepción de emergencias familiares)." },
              { name: "Apagar ordenador y bajar luz ambiental", durationSeconds: 120, cue: "Cierra pantallas de trabajo y deja solo una lámpara cálida suave en el cuarto." },
              { name: "Transición analógica a la cama", durationSeconds: 240, cue: "Bebe un sorbo de agua, estira cuello y abre tu libro en papel durante los minutos previos a dormir." }
            ]}
          />
          <MythVsEvidenceCard
            title="'Es mi despertador' vs. estación de carga externa"
            myth="Dormir con el smartphone pegado a la almohada todos los días usando como excusa que es tu único despertador."
            consequence="Terminas mirando pantallas 30 a 45 minutos en la cama por la noche y otros 20 minutos al abrir los ojos, robándote sueño profundo y serenidad matinal."
            evidence="Invertir en un despertador básico de 8–10 € y dejar el teléfono cargando fuera del dormitorio 45 minutos antes de acostarte."
            explanation="Separar físicamente el teléfono de la cama elimina la tentación nocturna y matinal de raíz, sin requerir disciplina cuando estás medio dormido."
            source="Sleep Foundation, Technology in the Bedroom; evidencia clínica sobre activación cognitiva pre-sueño."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Prepara hoy tu estación de carga fuera del dormitorio (o al menos al otro extremo de la habitación fuera del alcance del brazo desde la cama).",
              "Disfruta esta noche 20 minutos de lectura en papel o calma y pasa mañana los primeros 30 minutos tras despertar sin mirar redes ni correo."
            ]}
            solutionText={"Solo dos noches consecutivas sacando el móvil de la cama bastan para notar que concilias el sueño más rápido y que tus mañanas empiezan con mucha menos prisa mental.\n\nUn despertador sencillo es una de las inversiones más baratas y rentables en bienestar cotidiano."}
            solutionExplanation="Cuidar los bordes de entrada y salida de cada día protege tu energía entera."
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
            Aunque hoy dejes tu teléfono impecable, la entropía tecnológica nunca se detiene: cada actualización del sistema vuelve a activar alertas nuevas, cada amigo recomienda una plataforma distinta y una semana de estrés laboral puede empujarte a reinstalar viejos hábitos sin darte cuenta. Por eso el cierre práctico del minimalismo digital consiste en redactar tu <strong>Constitución Digital Personal</strong>: cinco acuerdos claros, breves y realistas que describen cómo y cuándo decides usar tus dispositivos, revisados una vez en cada cambio de estación.
          </p>
          <p>
            Tener esas reglas escritas elimina las pequeñas negociaciones diarias ("¿abro cinco minutos esto ahora?") y te vacuna contra el perfeccionismo destructivo. Si un domingo cansado te descubres viendo vídeos durante una hora, no significa que hayas fracasado ni que debas reinstalar todo el lunes: simplemente observas qué disparador te llevó allí, reajustas la fricción y retomas tus acuerdos al día siguiente con total serenidad. La relación sana con la tecnología es una práctica continua, no un examen de perfección.
          </p>
          <EditorialTemplateCard
            title="Tu Constitución Digital Personal (5 reglas base)"
            category="Acuerdo personal"
            accentColor="slate"
            template={"MI CONSTITUCIÓN DIGITAL PERSONAL (REVISIÓN TRIMESTRAL)\n\n1. PANTALLA LIMPIA: Ninguna app social, tienda ni portal de noticias vive en mi pantalla de inicio ni lleva globos rojos numerados.\n2. NOCHES Y MAÑANAS PROTEGIDAS: El móvil duerme cargando fuera del dormitorio; uso despertador simple y paso los primeros 30 min del día sin pantallas.\n3. CONSUMO EN ESCRITORIO: Consulto redes y prensa escrita únicamente desde ordenador en ventanas acotadas (≤ 45 min/día en total).\n4. PRESENCIA HUMANA: Las comidas compartidas y conversaciones importantes se hacen con teléfonos guardados fuera de la vista.\n5. PODA ESTACIONAL: Cada cambio de estación (marzo, junio, septiembre, diciembre) cancelo boletines, borro apps ociosas y reviso mi Tiempo de Uso."}
            usageTip="Adapta las cinco frases a tu oficio y vida familiar; imprímela o fíjala como primera nota de tu gestor para consultarla cuatro veces al año."
          />
          <MythVsEvidenceCard
            title="Perfeccionismo rígido vs. reajuste sereno tras un tropiezo"
            myth="Sentir derrota total y reinstalar todas las aplicaciones si un domingo lluvioso terminaste mirando vídeos una hora seguida."
            consequence="El pensamiento de todo o nada convierte un desliz puntual en meses de recaída completa."
            evidence="Identificar con curiosidad qué disparó ese momento (cansancio, aburrimiento, estrés), ajustar un poco la fricción y retomar tu constitución al día siguiente."
            explanation="Los hábitos duraderos se consolidan volviendo rápido al rumbo, nunca exigiendo cero fallos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Personaliza las cinco reglas de tu Constitución Digital y guárdalas en un lugar visible.",
              "Crea un recordatorio recurrente en tu calendario cada tres meses titulado 'Poda digital trimestral (15 min)'."
            ]}
            solutionText={"Escribir tus propias reglas corta las dudas cotidianas porque la decisión ya fue tomada en frío y con claridad.\n\nCon cuatro podas trimestrales de 15 minutos al año mantendrás tu ecosistema digital ligero durante años."}
            solutionExplanation="Menos ruido en pantallas abre un espacio enorme para descansar, crear y disfrutar tu vida presencial."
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
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 6 Protocolos y Hojas de Auditoría de Minimalismo Digital
          </h2>
          <p className="text-slate-600 mb-8">
            Seis plantillas editoriales copiables para cuantificar el tiempo recuperado al año, configurar tu móvil sobrio, pasar tus apps por el filtro coste-beneficio, guiar tu reinicio de 30 días y realizar tu chequeo trimestral.
          </p>

          <EditorialTemplateCard
            title="1. Hoja de cálculo de tiempo libre recuperado al año"
            category="Nivel: Principiante"
            accentColor="slate"
            template={"AUDITORÍA DE TIEMPO RECUPERADO — FECHA: [DD/MM/AAAA]\n\n• Minutos diarios actuales en feeds/ocio pasivo móvil: [ej. 190 min = 3 h 10 min]\n• Minutos diarios objetivo consciente: [ej. 45 min]\n• Minutos ganados cada día: [190 − 45 = 145 min/día]\n\nPROYECCIÓN ANUAL:\n• Horas ganadas al año = (Minutos ganados × 365) ÷ 60 → [882 horas/año]\n• Equivalente en jornadas laborales de 8 h → [110 jornadas completas]\n\nDESTINO ELEGIDO PARA ESE TIEMPO:\n1. [Ej. 30 min de lectura diaria en papel]\n2. [Ej. 3 sesiones semanales de ejercicio o paseo sin auriculares]\n3. [Ej. 1 proyecto personal o más horas de sueño reparador]"}
            usageTip="Actualiza esta ficha tras completar tu primera semana de poda para ver en números tangibles lo que ya estás ganando."
          />

          <EditorialTemplateCard
            title="2. Ficha de configuración de Móvil Sobrio (10 minutos)"
            category="Nivel: Principiante"
            accentColor="slate"
            template={"CONFIGURACIÓN ESTÁNDAR DE MÓVIL SOBRIO\n\n• Pantalla de inicio (máx. 6 iconos): Teléfono, Mensajes directos, Mapas, Cámara, Notas, Reloj/Calendario\n• Pantalla de bloqueo: Cero vistas previas de redes, noticias, correo ni tiendas\n• Globos rojos (Badges): Desactivados en todas las aplicaciones\n• Estética visual: Fondo oscuro liso + Escala de grises (todo el día o programada 20:30–08:00)\n• Navegador móvil: Cerrar pestañas cada noche y no guardar sesiones sociales\n• Estación de carga nocturna: Enchufe en pasillo o salón + despertador físico simple en mesita"}
            usageTip="Revisa esta ficha cada vez que estrenes teléfono o actualices el sistema operativo para que no regresen ajustes invasivos."
          />

          <EditorialTemplateCard
            title="3. Matriz coste-beneficio para auditar apps instaladas"
            category="Nivel: Intermedio"
            accentColor="slate"
            template={"EVALUADOR DE APLICACIONES OPCIONALES\n\nPara cada app anota: [Nombre] | Utilidad real (1–5) | Distracción o estrés (1–5) | ¿Tiene web PC?\n\nREGLA DE DECISIÓN:\n• Utilidad ≤ 2 → DESINSTALAR HOY MISMO\n• Distracción ≥ 4 y tiene versión web → BORRAR DEL MÓVIL → SOLO NAVEGADOR EN ORDENADOR\n• Utilidad ≥ 3 y distracción ≤ 3 → CONSERVAR EN UTILIDADES CON NOTIFICACIONES APAGADAS\n\nEJEMPLO RESUELTO:\n1. [Red social A] | Utilidad: 3 | Distracción: 5 | Web PC: Sí → Solo ordenador 2 veces/sem\n2. [App compras B] | Utilidad: 2 | Distracción: 4 | Web PC: Sí → Desinstalar\n3. [Mapas / Banco] | Utilidad: 5 | Distracción: 1 | Web PC: Sí → Conservar limpia"}
            usageTip="Haz una pasada por todas las pantallas de tu móvil en diez minutos: la mayoría de teléfonos pasan de 70 apps instaladas a menos de 25 útiles."
          />

          <EditorialTemplateCard
            title="4. Plan maestro de Reinicio Digital de 30 Días + Ocio sustituto"
            category="Nivel: Intermedio"
            accentColor="slate"
            template={"PROTOCOLO 30 DÍAS DE REINICIO DIGITAL\n\n• APPS EN PAUSA 30 DÍAS: Feeds sociales en móvil, vídeos cortos, prensa en tiempo real, apps de compras y juegos compulsivos.\n• CANALES ACTIVOS PERMITIDOS: Llamadas, mensajería directa para coordinar planes, correo laboral exclusivamente en horario de trabajo, GPS, banca y música descargada.\n• MENÚ DE OCIO ANALÓGICO LISTO ANTES DEL DÍA 1:\n  - 2 libros en papel en la mesita\n  - 3 caminatas de 20 min sin auriculares cada semana\n  - 1 actividad manual o social en fin de semana (cocina, deporte, taller, amigos)\n• CRITERIO DÍA 31: Solo reincorporo lo que pasó el filtro coste-beneficio y con regla fija de horario y dispositivo."}
            usageTip="Marca los días completados en un calendario de papel colgado en la pared para visualizar tu racha sin abrir el teléfono."
          />

          <EditorialTemplateCard
            title="5. Ficha de Dieta Informativa serena y descanso ocular"
            category="Nivel: Intermedio"
            accentColor="slate"
            template={"MI DIETA INFORMATIVA SEMANAL\n\n• Fuentes escritas seleccionadas (máximo 2–3): [Medio 1], [Medio 2], [Resumen semanal]\n• Horario único de consulta diaria: [ej. 13:30 – 13:45] (≤ 20 min)\n• Reglas de protección:\n  - Cero alertas push de noticias en móvil\n  - Cero consulta informativa en cama al despertar ni antes de dormir\n  - Filtro antes de compartir o indignarme: «¿Puedo actuar de forma útil sobre esto?»\n• Descanso ocular asociado: Pausa 20-20-20 y luz cálida al caer la tarde"}
            usageTip="Si durante una semana notas irritación o estrés informativo, cambia temporalmente de lectura diaria a una sola edición de fin de semana."
          />

          <EditorialTemplateCard
            title="6. Chequeo trimestral de tu Constitución Digital Personal"
            category="Nivel: Intermedio-Avanzado"
            accentColor="slate"
            template={"REVISIÓN TRIMESTRAL (MARZO / JUNIO / SEPTIEMBRE / DICIEMBRE)\n\n[ ] 1. ¿Mi ocio pasivo en móvil sigue ≤ 45–60 min diarios de media?\n[ ] 2. ¿El teléfono continúa durmiendo fuera del dormitorio casi todas las noches?\n[ ] 3. ¿Las comidas y charlas importantes siguen libres de pantallas sobre la mesa?\n[ ] 4. ¿He cancelado boletines nuevos y borrado apps que no abrí en 60 días?\n[ ] 5. ¿Qué única afición analógica o plan presencial quiero priorizar el próximo trimestre?\n\nDIAGNÓSTICO:\n• 4–5 SÍ → Ecosistema digital alineado con tus valores.\n• ≤ 3 SÍ → Aplicar limpieza exprés de 15 min y volver a tus 5 reglas hoy mismo."}
            usageTip="Dedica quince minutos con un café el primer domingo de cada estación; mantener el orden cuesta cinco veces menos que empezar de cero."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> Glosario de Minimalismo Digital (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="slate" />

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
