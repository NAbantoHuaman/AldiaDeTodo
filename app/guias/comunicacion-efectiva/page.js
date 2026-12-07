import Link from 'next/link';
import Image from 'next/image';
import {
  MessageSquare, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Users, Target, Activity, Compass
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
  title: "Comunicación Efectiva desde Cero: Escucha Activa, Feedback y Asertividad (2026)",
  description: "Guía práctica de comunicación humana y profesional en 15 capítulos: seguridad psicológica, escucha activa niveles 1-5, pirámide invertida, lenguaje no verbal, voz y pausas, CNV, feedback SBI, asertividad, negociación Harvard, conflictos, escritura asíncrona, oratoria, persuasión ética y 6 herramientas.",
  openGraph: {
    title: "Comunicación Efectiva desde Cero: Escucha Activa, Feedback y Asertividad (2026)",
    description: "Escucha mejor, da feedback útil sin herir, pon límites claros y comunica ideas complejas con precisión.",
    url: "https://aldiadetodo.com/guias/comunicacion-efectiva",
    type: "article",
    images: [{ url: '/images/guias/comunicacion.png' }]
  },
  alternates: { canonical: '/guias/comunicacion-efectiva' },
};

const chapters = [
  { id: "01", label: "Seguridad psicológica: por qué nadie escucha si se siente atacado", href: "#seguridad-psicologica" },
  { id: "02", label: "Escucha activa real: los cinco niveles de atención en una charla", href: "#escucha-activa-niveles" },
  { id: "03", label: "Claridad del mensaje: empezar por la conclusión (pirámide invertida)", href: "#piramide-invertida" },
  { id: "04", label: "Lenguaje no verbal, postura abierta, tono de voz y pausas estratégicas", href: "#no-verbal-y-voz" },
  { id: "05", label: "Preguntas abiertas frente a preguntas defensivas que cierran el diálogo", href: "#preguntas-abiertas" },
  { id: "06", label: "Comunicación No Violenta (CNV): Observación, Sentimiento, Necesidad, Petición", href: "#cnv-practica" },
  { id: "07", label: "Feedback efectivo con el modelo SBI (Situación, Comportamiento, Impacto)", href: "#feedback-sbi" },
  { id: "08", label: "Asertividad práctica: decir no y fijar límites sin agresividad ni culpa", href: "#limites-asertivos" },
  { id: "09", label: "Negociación basada en intereses (Método Harvard) y concepto BATNA", href: "#negociacion-harvard" },
  { id: "10", label: "Conversaciones difíciles y desescalada cuando suben las defensas", href: "#conversaciones-dificiles" },
  { id: "11", label: "Comunicación escrita asíncrona: correos y chats que se entienden a la primera", href: "#escritura-asincrona" },
  { id: "12", label: "Reuniones breves con propósito: agenda mínima y registro de acuerdos", href: "#reuniones-con-acuerdos" },
  { id: "13", label: "Hablar en público y presentaciones sin bloqueo ni lectura robótica", href: "#oratoria-sin-panico" },
  { id: "14", label: "Persuasión ética frente a manipulación y presión social sutil", href: "#persuasion-etica" },
  { id: "15", label: "Plan práctico de 30 días para comunicar con serenidad y precisión", href: "#plan-30-dias-comunicacion" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Escucha, Claridad y Presencia",
    subtitle: "Seguridad conversacional, escucha niveles 1–5, pirámide invertida, voz y preguntas",
    chapters: [
      { id: "com-01", num: "01", label: "Seguridad psicológica", href: "#seguridad-psicologica" },
      { id: "com-02", num: "02", label: "Escucha niveles 1–5", href: "#escucha-activa-niveles" },
      { id: "com-03", num: "03", label: "Pirámide invertida", href: "#piramide-invertida" },
      { id: "com-04", num: "04", label: "Voz y lenguaje corporal", href: "#no-verbal-y-voz" },
      { id: "com-05", num: "05", label: "Preguntas abiertas", href: "#preguntas-abiertas" },
    ],
  },
  {
    levelNumber: 2,
    title: "Feedback, Asertividad y Negociación",
    subtitle: "CNV en 4 pasos, feedback SBI, límites firmes, método Harvard y conflictos",
    chapters: [
      { id: "com-06", num: "06", label: "Comunicación No Violenta", href: "#cnv-practica" },
      { id: "com-07", num: "07", label: "Feedback modelo SBI", href: "#feedback-sbi" },
      { id: "com-08", num: "08", label: "Límites asertivos", href: "#limites-asertivos" },
      { id: "com-09", num: "09", label: "Negociación Harvard", href: "#negociacion-harvard" },
      { id: "com-10", num: "10", label: "Desescalar conflictos", href: "#conversaciones-dificiles" },
    ],
  },
  {
    levelNumber: 3,
    title: "Escritura, Reuniones y Escenario",
    subtitle: "Correos asíncronos claros, reuniones con dueño, presentaciones y persuasión ética",
    chapters: [
      { id: "com-11", num: "11", label: "Escritura asíncrona", href: "#escritura-asincrona" },
      { id: "com-12", num: "12", label: "Reuniones efectivas", href: "#reuniones-con-acuerdos" },
      { id: "com-13", num: "13", label: "Hablar en público", href: "#oratoria-sin-panico" },
      { id: "com-14", num: "14", label: "Persuasión ética", href: "#persuasion-etica" },
    ],
  },
  {
    levelNumber: 4,
    title: "Práctica Medible en 30 Días",
    subtitle: "Rutina realista para mejorar conversaciones reales cada semana",
    chapters: [
      { id: "com-15", num: "15", label: "Plan 30 días", href: "#plan-30-dias-comunicacion" },
    ],
  },
];

const glossaryTerms = [
  { term: "Seguridad Psicológica", definition: "Clima en el que una persona percibe que puede expresar dudas, errores o desacuerdos sin sufrir burla ni represalia.", example: "Decir 'no entendí este requisito' en equipo" },
  { term: "Escucha Nivel 5 (Empática)", definition: "Atención indivisa orientada a comprender hechos, intención y emoción del otro antes de responder.", example: "Parafrasear lo esencial sin mirar el móvil" },
  { term: "Pirámide Invertida", definition: "Estructura comunicativa que coloca primero la conclusión o petición principal y después el contexto breve.", example: "'Propongo mover entrega al viernes por X'" },
  { term: "Comunicación No Violenta (CNV)", definition: "Modelo de Marshall Rosenberg basado en cuatro pasos: Observación objetiva, Sentimiento, Necesidad y Petición concreta.", example: "Sustituir 'siempre llegas tarde' por horario exacto" },
  { term: "Modelo SBI", definition: "Marco para dar feedback objetivo centrado en Situación concreta, Comportamiento observable e Impacto real.", example: "Evita juzgar la personalidad del compañero" },
  { term: "Asertividad", definition: "Capacidad de expresar deseos, opiniones y límites con firmeza y respeto sin caer en pasividad ni agresividad.", example: "'No puedo asumir este extra hoy sin retrasar A'" },
  { term: "BATNA (MAAN)", definition: "Mejor Alternativa a un Acuerdo Negociado: tu opción real si la negociación actual no se cierra.", example: "Tener otra oferta o plan alternativo firme" },
  { term: "Posición vs Interés", definition: "La posición es la demanda rígida declarada; el interés es la necesidad real que hay debajo y abre soluciones.", example: "Posición: 'viernes'; interés: 'llegar al cliente'" },
  { term: "Parafraseo de Verificación", definition: "Resumir brevemente con tus propias palabras lo que entendiste para confirmar alineación real.", example: "'Si te sigo bien, priorizas costo sobre plazo, ¿cierto?'" },
  { term: "Comunicación Asíncrona", definition: "Intercambio escrito donde el emisor entrega contexto completo para que el receptor responda cuando pueda sin interrupciones.", example: "Mensaje con resumen + acción + fecha límite" },
  { term: "Mensajes en 'Yo'", definition: "Forma de señalar un problema desde tu percepción e impacto directo en vez de lanzar acusaciones en 'tú'.", example: "'Me preocupa el retraso' vs 'Tú eres irresponsable'" },
  { term: "Pausa Estratégica", definition: "Silencio breve de 2 segundos antes o después de una idea clave para mejorar comprensión y serenidad.", example: "Frenar tras recibir una objeción tensa" },
  { term: "Efecto Ancla", definition: "Sesgo por el cual la primera cifra o propuesta planteada condiciona la referencia mental posterior.", example: "Llevar rango objetivo documentado antes de hablar" },
  { term: "Persuasión Ética", definition: "Influencia transparente apoyada en reciprocidad honesta, pruebas reales y beneficio mutuo sin engaño.", example: "Mostrar casos verificables y limitaciones claras" },
  { term: "Muletilla Verbal", definition: "Palabra o sonido de relleno automático ('eh', 'este', 'o sea') usada para cubrir silencios breves al hablar.", example: "Se reduce sustituyéndola por silencio de 1s" },
  { term: "Acuerdo Accionable", definition: "Cierre explícito de reunión indicando qué se hará, quién es responsable y en qué fecha exacta.", example: "'Ana envía borrador el jueves a las 12:00'" },
  { term: "Steelmanning", definition: "Reconstruir el argumento del interlocutor en su versión más sólida y honesta antes de rebatirlo.", example: "Genera confianza inmediata en debates difíciles" },
  { term: "Regla del 70/30", definition: "Proporción orientativa en entrevistas o negociaciones difíciles: escuchar ~70 % del tiempo y hablar ~30 %.", example: "Dejar que el otro exponga restricciones primero" },
];

const faqs = [
  { q: "¿Ser asertivo significa ser frío o duro con los demás?", a: "No. Ser asertivo combina claridad firme con respeto genuino. Lo opuesto a la asertividad no es la amabilidad, sino la pasividad (callar por miedo y acumular resentimiento) o la agresividad (imponer faltando al respeto)." },
  { q: "¿Cómo empiezo a mejorar si hablo demasiado rápido cuando me pongo nervioso?", a: "Graba un audio de 60 segundos explicando tu trabajo y cuenta cuántas palabras dices. Practica terminar cada frase bajando ligeramente la entonación y haciendo una pausa física real tomando aire por la nariz antes de la siguiente oración." },
  { q: "¿Qué hago si doy feedback con el modelo SBI y la otra persona igualmente se pone a la defensiva?", a: "No entres al choque. Valida primero que escuchaste su punto ('entiendo por qué tomaste esa decisión con tan poco tiempo'), vuelve al objetivo compartido y pregunta cómo ve ella prevenir el impacto la próxima vez." },
  { q: "¿En chats de trabajo es maleducado ir directo al grano sin 'hola, ¿cómo estás?'?", a: "Lo incómodo en comunicación asíncrona es enviar 'Hola' en un mensaje suelto y esperar 10 minutos a escribir la pregunta. Basta saludar amablemente y en el mismo mensaje incluir la petición completa y el plazo." },
  { q: "¿La regla de porcentajes 7-38-55 de Mehrabian significa que mis palabras casi no importan?", a: "No. Ese estudio se malinterpreta muchísimo: aplicaba únicamente a expresiones breves de sentimientos incoherentes con el tono. En explicaciones técnicas, contratos o propuestas reales, el contenido lógico del mensaje importa enormemente." },
  { q: "¿Cómo pongo límites a un jefe o cliente que pide urgencias continuas fuera de horario?", a: "Usa límites basados en capacidad y prioridades: 'Puedo sacar esto hoy por la tarde si movemos el entregable B al miércoles por la mañana; dime cuál priorizamos'. Así no dices 'no' seco sino que muestras el coste real de oportunidad." },
  { q: "¿Cómo evito quedarme en blanco al hablar en público?", a: "No memorices un texto palabra por palabra (si olvidas una palabra se cae todo). Memoriza únicamente tus 3 ideas pilar y la primera frase de apertura; lleva tarjetas con 4 palabras clave por punto." },
  { q: "¿Cuánto tiempo toma notar mejora real en las relaciones cotidianas?", a: "Aplicar escucha sin interrumpir y mensajes asíncronos claros suele reducir fricciones visibles desde la primera semana. Consolidar negociación y manejo fluido de conflictos toma unas 4–8 semanas de práctica deliberada." },
];

export default function ComunicacionEfectivaGuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Comunicación Efectiva desde Cero: Escucha Activa, Feedback y Asertividad (2026)",
    "description": "Guía práctica de 15 capítulos sobre escucha activa, feedback SBI, CNV, asertividad, negociación Harvard, escritura asíncrona y oratoria.",
    "author": { "@type": "Organization", "name": "AldiaDeTodo" },
    "publisher": { "@type": "Organization", "name": "AldiaDeTodo", "logo": { "@type": "ImageObject", "url": "https://aldiadetodo.com/favicon.ico" } },
    "datePublished": "2026-03-26",
    "dateModified": "2026-12-06",
    "mainEntityOfPage": "https://aldiadetodo.com/guias/comunicacion-efectiva"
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
            { label: 'Comunicación Efectiva' }
          ]} />
          <div className="mt-6 flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5" /> Habilidades Humanas 2026
            </span>
            <span className="text-slate-400 text-xs font-bold">15 Capítulos • Escucha & Asertividad • 6 Guiones</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black font-outfit tracking-tight leading-[1.08] mb-6">
            Comunicación Efectiva: <span className="text-indigo-400">Escucha, Claridad y Límites</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-medium max-w-3xl mb-8">
            Cómo hacerte entender a la primera, escuchar de verdad sin estar preparando tu réplica, dar feedback difícil sin destruir relaciones y negociar acuerdos justos.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Capítulos</div>
              <div className="font-black text-white text-base">15 Lecciones</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Marcos</div>
              <div className="font-black text-indigo-300 text-base">CNV, SBI & Harvard</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-3">
              <div className="text-slate-400">Formato</div>
              <div className="font-black text-white text-base">Oral + Escrito</div>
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
            src="/images/guias/comunicacion.png"
            alt="Guía práctica de comunicación efectiva, escucha activa y asertividad"
            width={1200}
            height={630}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <GuideProgressIndex
          guideSlug="comunicacion-efectiva"
          levels={levels}
          accentColor="indigo"
          title="Tu Ruta de Comunicación Efectiva (15 Capítulos)"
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
            <a href="#proyectos" className="text-indigo-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Guiones y Validadores</a>
            <span className="text-slate-300">•</span>
            <a href="#glosario" className="text-indigo-700 hover:underline flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Glosario (18 términos)</a>
            <span className="text-slate-300">•</span>
            <a href="#faq" className="text-indigo-700 hover:underline flex items-center gap-1"><HelpCircle className="w-3.5 h-3.5" /> Preguntas Frecuentes</a>
          </div>
        </div>

        <article className="prose prose-slate prose-lg max-w-none prose-headings:font-outfit prose-headings:font-black prose-a:text-indigo-700">

          {/* CAP 01 */}
          <h2 id="seguridad-psicologica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 1. Seguridad psicológica: por qué nadie escucha si se siente atacado
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de elegir palabras brillantes o argumentos lógicos, el interlocutor evalúa inconscientemente si la conversación es segura o hostil. Cuando alguien percibe tono acusatorio o sarcasmo, cierra la escucha y prepara su defensa en menos de medio segundo.
          </p>
          <CodeBlock
            code={`// Regla de oro antes de conversaciones importantes
const climaConversacion = {
  siHayAmenaza: "el otro escucha para defenderse, no para entender",
  siHaySeguridad: "baja la guardia y acepta explorar soluciones reales",
  comoCrearSeguridad: ["dejar claro el proposito comun", "evitar juicios de caracter", "tono calmado"]
};
console.log(climaConversacion.comoCrearSeguridad.length);`}
            language="javascript"
            title="seguridad_psicologica.js"
            output="3"
          />
          <CodeBlock
            code={`// Frase de encuadre mutuo para bajar tension al inicio
const encuadrePositivo = "Quiero que ambos salgamos tranquilos de este tema y cumplamos el plazo sin sorpresas.";
console.log(encuadrePositivo);`}
            language="javascript"
            title="encuadre_proposito_comun.js"
          />
          <MistakeCard
            title="Abrir una conversación delicada con reproches globales ('Tú siempre...' / 'Nunca haces...')"
            language="bash"
            wrongCode={`# "Es que tu nunca contestas a tiempo y siempre nos dejas colgados"`}
            errorText="Las palabras absolutas ('siempre', 'nunca') activan defensividad instantánea y desvían el debate a probar excepciones."
            fixedCode={`# "En las ultimas dos entregas recibimos el archivo despues del cierre; veamos como ajustarlo"`}
            explanation="Hablar de hechos acotados y recientes mantiene la conversación en terreno constructivo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Reescribe un reproche común que hayas pensado esta semana eliminando 'siempre' y 'nunca' y abriendo con un propósito compartido."
            ]}
            solutionCode={`// Ejemplo: "Para no quedarnos sin margen el viernes, necesitamos acordar hoy a las 16:00 quien revisa el borrador."`}
            language="javascript"
            solutionExplanation="Cambia ataque personal por coordinación práctica."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-01" accentColor="indigo" objective="Establecer un marco de seguridad antes de tratar asuntos delicados." />

          {/* CAP 02 */}
          <h2 id="escucha-activa-niveles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600 shrink-0" /> 2. Escucha activa real: los cinco niveles de atención en una charla
          </h2>
          <p>
            <strong>Introducción:</strong> Casi todos creemos escuchar bien, pero normalmente operamos en Nivel 2 o 3: oímos palabras sueltas mientras pensamos qué historia propia contaremos a continuación. Escuchar de verdad transforma conversaciones tensas en acuerdos rápidos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Nivel</th>
                  <th className="p-3.5">Nombre</th>
                  <th className="p-3.5">Qué Ocurre en la Práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">1–2</td><td className="p-3.5">Ignorar o Fingir</td><td className="p-3.5">Asientes mirando el móvil o pensando en tu lista mental</td></tr>
                <tr><td className="p-3.5 font-bold">3</td><td className="p-3.5">Escucha Selectiva</td><td className="p-3.5">Solo cazas datos para preparar tu contraargumento</td></tr>
                <tr><td className="p-3.5 font-bold">4</td><td className="p-3.5">Escucha Atenta</td><td className="p-3.5">Comprendes el contenido literal de las palabras</td></tr>
                <tr><td className="p-3.5 font-bold">5</td><td className="p-3.5">Escucha Empática</td><td className="p-3.5">Captas hechos + preocupación subyacente y verificas con paráfrasis</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Regla de tres pasos para llegar a Nivel 5 en reuniones
const checklistEscuchaNivel5 = [
  "1. Retirar distracciones visuales (pantalla girada o telefono guardado)",
  "2. Dejar terminar y esperar 1 segundo completo antes de hablar",
  "3. Parafrasear: 'Entonces tu prioridad principal aqui es X, ¿correcto?'"
];
console.log(checklistEscuchaNivel5[2]);`}
            language="javascript"
            title="escucha_nivel_5.js"
          />
          <CodeBlock
            code={`// Antidoto contra la interrupcion ansiosa
const trucoLibreta = "Si se te ocurre una respuesta brillante mientras el otro habla, anota 2 palabras en papel y sigue escuchando";
console.log("Truco aplicado:", trucoLibreta.slice(0, 20));`}
            language="javascript"
            title="antidoto_interrumpir.js"
          />
          <MistakeCard
            title="Robar el protagonismo contando una anécdota más grande ('A mí me pasó lo mismo pero peor')"
            language="bash"
            wrongCode={`# Amigo: "Tuve un dia horrible en el hospital" -> Tu: "Uy, espera que te cuente lo mio de hace un mes..."`}
            errorText="Aunque busques empatizar mostrando que viviste algo parecido, desvía el foco hacia ti cuando la persona aún estaba desahogándose."
            fixedCode={`# "Que duro debio ser, ¿como te encuentras ahora?" (dejar al otro cerrar antes de opinar)`}
            explanation="Acompañar primero en el tema del otro valida mucho más que igualar anécdotas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "En tu próxima reunión o conversación importante, usa un parafraseo de verificación literal antes de proponer tu solución."
            ]}
            solutionCode={`// "Antes de avanzar, quiero confirmar si entendi bien: te preocupa el coste de mantenimiento, ¿verdad?"`}
            language="javascript"
            solutionExplanation="Confirmar entendimiento ahorra malentendidos costosos días después."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-02" accentColor="indigo" objective="Practicar escucha atenta y confirmación por paráfrasis antes de rebatir." />

          {/* CAP 03 */}
          <h2 id="piramide-invertida" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 3. Claridad del mensaje: empezar por la conclusión (pirámide invertida)
          </h2>
          <p>
            <strong>Introducción:</strong> El error clásico al explicar un problema laboral es narrar cronológicamente todo desde el lunes pasado hasta llegar al punto final cinco minutos después. Para entonces, tu interlocutor ya desconectó. La <strong>pirámide invertida</strong> (método BLUF / Minto) da primero la decisión o petición y después los motivos clave.
          </p>
          <CodeBlock
            code={`// Estructura BLUF (Bottom Line Up Front) en 3 bloques
const mensajeClaro = {
  1_conclusionOPeticion: "Necesitamos ampliar 48h la entrega del modulo de pagos.",
  2_razonPrincipal: "La API del proveedor devolvio errores de firma en pruebas de hoy.",
  3_siguientePaso: "Con tu OK confirmo al cliente nueva fecha: jueves 14:00."
};
console.log(mensajeClaro["1_conclusionOPeticion"]);`}
            language="javascript"
            title="piramide_invertida_bluf.js"
          />
          <CodeBlock
            code={`// Regla de sintesis de 3 puntos maximo
function comprobarClaridad(numArgumentos) {
  return numArgumentos <= 3 ? "Memoria limpia: se recuerda facil" : "Recortar a los 3 argumentos mas fuertes";
}
console.log(comprobarClaridad(3));`}
            language="javascript"
            title="regla_tres_argumentos.js"
            output="Memoria limpia: se recuerda facil"
          />
          <MistakeCard
            title="Ocultar tu petición en el último párrafo esperando que el otro la adivine"
            language="bash"
            wrongCode={`# Cuatro parrafos de antecedentes historicos sin decir hasta el final si pides aprobacion, informacion o solo avisas`}
            errorText="Satura la memoria de trabajo de quien escucha o lee."
            fixedCode={`# Primera frase: "¿Puedes aprobar este presupuesto de 400 € hoy antes de las 17:00?" + 3 viñetas de respaldo`}
            explanation="Cuando dices qué necesitas al principio, la gente entiende el contexto con mucho mayor interés."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Toma un informe o correo largo de tu semana pasada y reescribe las dos primeras líneas usando pirámide invertida (petición + por qué)."
            ]}
            solutionCode={`// "Resumen: recomendamos migrar plan X (ahorro 22 % anual) tras comparar las 3 alternativas adjuntas."`}
            language="javascript"
            solutionExplanation="Respetar el tiempo ajeno multiplica tu influencia profesional."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-03" accentColor="indigo" objective="Estructurar mensajes de arriba abajo colocando la conclusión al principio." />

          {/* CAP 04 */}
          <h2 id="no-verbal-y-voz" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600 shrink-0" /> 4. Lenguaje no verbal, postura abierta, tono de voz y pausas estratégicas
          </h2>
          <p>
            <strong>Introducción:</strong> No necesitas estudiar microexpresiones teatrales para comunicar bien. Tres ajustes sencillos proyectan serenidad real: postura erguida no rígida, manos visibles en gestos naturales y velocidad de habla moderada con pausas limpias al cerrar ideas.
          </p>
          <CodeBlock
            code={`const ajustesVocalesReales = {
  velocidad: "bajar un 10% el ritmo al explicar cifras o decisiones clave",
  entonacionFinal: "cerrar afirmaciones bajando ligeramente el tono (evita sonar como duda continua)",
  pausas: "1 segundo de silencio tras punto clave sustituye el 'ehhh'"
};
console.log(ajustesVocalesReales.pausas);`}
            language="javascript"
            title="control_voz_y_pausas.js"
          />
          <CodeBlock
            code={`// Contacto visual comodo en videollamadas y presencial
const reglaMirada = "Mirar ~60-70% del tiempo al interlocutor (en camara al exponer punto clave), sin fijar mirada intimidante";
console.log(reglaMirada);`}
            language="javascript"
            title="regla_contacto_visual.js"
          />
          <MistakeCard
            title="Leer gestos aislados ('cruzó los brazos = está mintiendo o enfadado')"
            language="bash"
            wrongCode={`# Ver brazos cruzados en sala fria -> asumir rechazo oculto`}
            errorText="El mito popular de detectar mentiras por un solo gesto carece de rigor; mucha gente cruza los brazos por comodidad o frío."
            fixedCode={`# Observar coherencia global entre tono, contexto y palabras, y preguntar si hay dudas`}
            explanation="Ante duda en lo no verbal, siempre verifica verbalmente con amabilidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Graba 45 segundos explicando un proyecto tuyo reemplazando cualquier muletilla por un segundo real de silencio entre frases."
            ]}
            solutionCode={`// Al escucharte comprobaras que una pausa de 1 segundo suena segura y clara, nunca incomoda.`}
            language="javascript"
            solutionExplanation="El silencio breve da peso a tus palabras y aire a quien escucha."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-04" accentColor="indigo" objective="Proyectar calma y claridad usando pausas limpias y entonación firme." />

          {/* CAP 05 */}
          <h2 id="preguntas-abiertas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600 shrink-0" /> 5. Preguntas abiertas frente a preguntas defensivas que cierran el diálogo
          </h2>
          <p>
            <strong>Introducción:</strong> La calidad de las respuestas que recibes depende casi enteramente de cómo formulas la pregunta. Las preguntas con "¿Por qué no...?" suelen sonar a interrogatorio fiscal y generan excusas; las preguntas con "¿Qué?" y "¿Cómo?" invitan a pensar soluciones.
          </p>
          <CodeBlock
            code={`// Transformacion practica de preguntas defensivas a constructivas
const reencuadrePreguntas = {
  cerradaODefensiva: "¿Por que entregaste tan tarde otra vez?",
  abiertaConstructiva: "¿Que parte del proceso nos bloqueo esta semana y como la desatascamos antes del proximo martes?"
};
console.log(reencuadrePreguntas.abiertaConstructiva);`}
            language="javascript"
            title="reencuadre_preguntas_abiertas.js"
          />
          <CodeBlock
            code={`// Cuatro inicios de pregunta que abren colaboracion
const iniciosUtiles = [
  "¿Que te parece mas riesgoso de...",
  "¿Como ves avanzar si hacemos...",
  "¿Que informacion te falta para...",
  "¿Cual seria el escenario minimo aceptable?"
];
console.log(iniciosUtiles.length);`}
            language="javascript"
            title="cuatro_preguntas_clave.js"
            output="4"
          />
          <MistakeCard
            title="Lanzar preguntas múltiples encadenadas o 'preguntas trampa' disfrazadas de consejo"
            language="bash"
            wrongCode={`# "¿No crees que seria mucho mejor usar mi plantilla y de paso acabar hoy?"`}
            errorText="No pregunta realmente; impone una respuesta obligada y genera recelo."
            fixedCode={`# "¿Prefieres adaptar esta plantilla o partir de la tuya para llegar al jueves?"`}
            explanation="Preguntar con honestidad abre alternativas mejores que quizás no habías visto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Prepara 3 preguntas abiertas con '¿Qué?' o '¿Cómo?' para tu próxima conversación con un cliente, familiar o compañero."
            ]}
            solutionCode={`// Ejemplo: "¿Que es lo mas importante para ti que quede cerrado antes de fin de mes?"`}
            language="javascript"
            solutionExplanation="Descubres prioridades reales en lugar de adivinarlas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Escucha y Claridad"
            question="¿Qué combinación es más eficaz para abrir una reunión importante donde debes pedir un ajuste de plazos?"
            options={[
              "Crear seguridad destacando el objetivo común, presentar primero la petición y causa principal (pirámide invertida) y escuchar en Nivel 5 las dudas del otro",
              "Contar primero toda la historia cronológica de 15 minutos antes de decir qué necesitas",
              "Abrir señalando que el equipo siempre se equivoca en las estimaciones",
              "Interrumpir al interlocutor en cuanto detectes una objeción"
            ]}
            correctIndex={0}
            explanation="Exacto: propósito compartido, conclusión al principio y escucha empática verificada."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-05" accentColor="indigo" objective="Formular preguntas exploratorias con qué y cómo que desbloquean acuerdos." />

          {/* CAP 06 */}
          <h2 id="cnv-practica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-indigo-600 shrink-0" /> 6. Comunicación No Violenta (CNV): Observación, Sentimiento, Necesidad, Petición
          </h2>
          <p>
            <strong>Introducción:</strong> La CNV de Marshall Rosenberg no consiste en hablar cursi ni evitar conflictos, sino en expresar molestias reales sin mezclar hechos objetivos con etiquetas morales hacia la otra persona.
          </p>
          <CodeBlock
            code={`// Formula OFNR en lenguaje cotidiano normal
const ejemploCnv = {
  observacion: "Cuando quedamos a las 10:00 y la llamada empieza a las 10:20 sin aviso,",
  sentimiento: "me siento agobiado porque se me solapa con la cita siguiente;",
  necesidad: "necesito previsibilidad para organizar la mañana.",
  peticion: "¿Podrias avisarme por mensaje 15 min antes si ves que te vas a retrasar?"
};
console.log(Object.values(ejemploCnv).join(" "));`}
            language="javascript"
            title="cnv_ofnr_natural.js"
          />
          <CodeBlock
            code={`// Regla para que una peticion sea real y no exigencia
const peticionVsExigencia = "Peticion concreta, realizable ahora y en afirmativo (decir QUE si hacer, no solo QUE dejar de hacer)";
console.log(peticionVsExigencia);`}
            language="javascript"
            title="peticion_concreta.js"
          />
          <MistakeCard
            title="Disfrazar un juicio como sentimiento ('Siento que eres un egoísta')"
            language="bash"
            wrongCode={`# "Me haces sentir que no te importo nada y eres descuidado"`}
            errorText="Usar 'siento que...' seguido de un insulto o diagnóstico es acusación encubierta, no sentimiento."
            fixedCode={`# "Cuando no recibi respuesta en 3 dias me senti preocupado porque necesito coordinar el envio"`}
            explanation="Sentimientos reales (preocupado, frustrado, tranquilo) describen tu estado sin etiquetar el carácter del otro."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Redacta una situación doméstica o laboral incómoda siguiendo los 4 pasos de OFNR en un tono completamente natural."
            ]}
            solutionCode={`// Practicar version breve: Hecho concreto + como te afecta + que peticion concreta propones.`}
            language="javascript"
            solutionExplanation="Una petición específica tiene el triple de probabilidades de cumplirse."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-06" accentColor="indigo" objective="Expresar desacuerdos con hechos observables y peticiones accionables (CNV)." />

          {/* CAP 07 */}
          <h2 id="feedback-sbi" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 7. Feedback efectivo con el modelo SBI (Situación, Comportamiento, Impacto)
          </h2>
          <p>
            <strong>Introducción:</strong> Dar feedback vago ("hazlo mejor", "tienes mala actitud") ofende sin enseñar nada útil. El modelo <strong>SBI</strong> del Center for Creative Leadership describe cuándo pasó, qué conducta concreta se vio y qué impacto tuvo.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Elemento SBI</th>
                  <th className="p-3.5">Ejemplo Poco Útil</th>
                  <th className="p-3.5">Ejemplo SBI Bien Aplicado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Situación</td><td className="p-3.5">"Últimamente en el trabajo..."</td><td className="p-3.5">"En la demo de hoy a las 11:00 con el cliente..."</td></tr>
                <tr><td className="p-3.5 font-bold">Comportamiento</td><td className="p-3.5">"...fuiste poco profesional"</td><td className="p-3.5">"...interrumpiste dos veces mientras explicaba costes"</td></tr>
                <tr><td className="p-3.5 font-bold">Impacto</td><td className="p-3.5">"...y todo salió mal"</td><td className="p-3.5">"...y perdimos el hilo de la cifra final; acordemos señal para turnarnos"</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`function construirFeedbackSBI(situacion, comportamiento, impacto) {
  return \`En \${situacion}, note que \${comportamiento}. El impacto fue que \${impacto}.\`;
}
console.log(construirFeedbackSBI("la reunion de producto", "resumiste las 3 opciones en una tabla clara", "decidimos en 10 minutos sin dudas"));`}
            language="javascript"
            title="constructor_feedback_sbi.js"
          />
          <CodeBlock
            code={`// Momento correcto para corregir vs felicitar
const privacidadFeedback = {
  reconocimiento: "en publico (especifico, usando SBI positivo)",
  correccion: "en privado y en menos de 48h desde el hecho"
};
console.log(privacidadFeedback.correccion);`}
            language="javascript"
            title="regla_privacidad_feedback.js"
          />
          <MistakeCard
            title="Usar la técnica del 'sándwich falso' (elogio vacío + crítica + elogio falso)"
            language="bash"
            wrongCode={`# "Eres genial, todo maravilloso, aunque esto es un desastre, sigue asi campeon"`}
            errorText="La gente detecta al instante el truco y desconfía tanto del elogio como de la crítica."
            fixedCode={`# Dar reconocimiento sincero aparte cuando toca, y feedback correctivo directo pero respetuoso con SBI`}
            explanation="La claridad directa y amable respeta la inteligencia del destinatario."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Envía hoy un feedback positivo con formato SBI a un compañero detallando exactamente qué acción suya ayudó al proyecto."
            ]}
            solutionCode={`// "En el cierre del martes, documentaste los bordes de error en el ticket y me ahorraste 2 horas de pruebas."`}
            language="javascript"
            solutionExplanation="El reconocimiento específico multiplica exactamente las conductas que quieres volver a ver."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-07" accentColor="indigo" objective="Dar feedback constructivo o positivo usando hechos concretos e impacto (SBI)." />

          {/* CAP 08 */}
          <h2 id="limites-asertivos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 8. Asertividad práctica: decir no y fijar límites sin agresividad ni culpa
          </h2>
          <p>
            <strong>Introducción:</strong> Decir que sí a todo por quedar bien te lleva al agotamiento y al incumplimiento silencioso. Decir no de forma asertiva protege tanto tu energía como la fiabilidad real de tus compromisos.
          </p>
          <CodeBlock
            code={`// Banco de 3 fórmulas breves de 'No' asertivo
const formulasDeNo = {
  conAlternativa: "No llego a tenerlo el jueves, pero puedo entregartelo el lunes a mediodia.",
  porPrioridad: "Para asumir esto esta semana necesitariamos posponer la tarea Y; ¿cual priorizamos?",
  limiteSimple: "Agradezco que cuentes conmigo, pero ahora mismo tengo el calendario completo y no puedo sumarlo."
};
console.log(formulasDeNo.porPrioridad);`}
            language="javascript"
            title="formulas_no_asertivo.js"
          />
          <CodeBlock
            code={`// Tecnica del disco rayado calmado ante insistencia
const discoRayado = "Entiendo que sea urgente para ti, y como te comentaba, hoy no puedo hacerlo; podemos revisarlo mañana a las 10:00.";
console.log(discoRayado.length);`}
            language="javascript"
            title="tecnica_disco_rayado.js"
          />
          <MistakeCard
            title="Inventar excusas largas o justificaciones detalladas al poner un límite sano"
            language="bash"
            wrongCode={`# "Es que justo mi primo viene y tengo dentista y el trafico y..."`}
            errorText="Cuantas más excusas inventas, más puntos de debate ofreces para que te rebatas y presionen."
            fixedCode={`# Respuesta breve, amable y firme sin sobreexplicar tu vida privada`}
            explanation="Un 'no puedo asumirlo esta semana' cortés es completo por sí solo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Elige una petición reciente que aceptaste a regañadientes y redacta cómo la responderías hoy con una de las 3 fórmulas."
            ]}
            solutionCode={`// "Puedo apoyarte con 30 minutos de revision mañana a las 12:00, aunque no puedo redactar el documento completo."`}
            language="javascript"
            solutionExplanation="Ofrecer ayuda acotada mantiene buena relación sin quemarte."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-08" accentColor="indigo" objective="Poner límites realistas de tiempo y alcance con serenidad y sin excusas." />

          {/* CAP 09 */}
          <h2 id="negociacion-harvard" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 9. Negociación basada en intereses (Método Harvard) y concepto BATNA
          </h2>
          <p>
            <strong>Introducción:</strong> Negociar no es un combate donde si uno gana el otro pierde. El modelo clásico de Harvard (Fisher y Ury) separa a la persona del problema y explora los intereses reales detrás de las posturas rígidas para ampliar el pastel antes de repartirlo.
          </p>
          <CodeBlock
            code={`// Preparacion minima de 4 puntos antes de cualquier negociacion
const fichaNegociacion = {
  miInteresReal: "estabilidad de ingresos o flexibilidad de horario",
  interesDelOtro: "previsibilidad de entregas y margen limpio",
  batnaPropia: "mi mejor opcion realista si no cerramos hoy este acuerdo",
  criterioObjetivo: "tarifas publicas del sector o costes verificables"
};
console.log(Object.keys(fichaNegociacion).length);`}
            language="javascript"
            title="ficha_negociacion_harvard.js"
            output="4"
          />
          <CodeBlock
            code={`// Pregunta clave para pasar de posicion rigida a interes real
const preguntaOro = "Si pudieramos cumplir tu objetivo principal sin usar exactamente esa condicion, ¿como seria?";
console.log(preguntaOro);`}
            language="javascript"
            title="desbloquear_posiciones.js"
          />
          <MistakeCard
            title="Sentarse a negociar precio, sueldo o plazos sin tener calculado tu BATNA"
            language="bash"
            wrongCode={`# Improvisar sin saber cual es tu limite inferior real ni que haras si dicen no`}
            errorText="Sin alternativa definida acabas cediendo por miedo en la sala o aceptando condiciones inviables."
            fixedCode={`# Anotar antes: punto ideal, punto aceptable y linea roja + alternativa externa`}
            explanation="Tu tranquilidad al negociar nace de saber exactamente qué harás si no hay trato."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Antes de tu próxima negociación (alquiler, proveedor, tarifa o turno), rellena las 4 claves de la ficha en una nota."
            ]}
            solutionCode={`// Ejemplo: Si cliente pide rebaja 25 %, explorar recorte de alcance o plazo de pago mas corto a cambio.`}
            language="javascript"
            solutionExplanation="Nunca concedas precio unilateralmente sin pedir ajuste de alcance, volumen o plazo a cambio."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-09" accentColor="indigo" objective="Preparar negociaciones identificando intereses mutuos, criterios objetivos y BATNA." />

          {/* CAP 10 */}
          <h2 id="conversaciones-dificiles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-indigo-600 shrink-0" /> 10. Conversaciones difíciles y desescalada cuando suben las defensas
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando aparece un tono elevado o reproche directo, responder rápido a la misma intensidad dispara una espiral donde nadie recuerda ya el tema inicial. Desescalar significa enfriar el clima sin renunciar a tu criterio.
          </p>
          <CodeBlock
            code={`// Secuencia de 3 pasos para desescalar una tension en directo
const desescalada = [
  "1. Bajar un punto el volumen y hablar mas lento que el otro",
  "2. Reconocer la emocion valida sin ceder en el abuso: 'Veo que esto te frustra mucho'",
  "3. Pactar foco o pausa: 'Si bajamos un momento el tono lo revisamos, o paramos 20 min'"
];
console.log(desescalada[0]);`}
            language="javascript"
            title="desescalada_tres_pasos.js"
          />
          <CodeBlock
            code={`// Respuesta ante comentario sarcastico o ataque personal
const anteSarcasmo = "No termino de captar el punto tecnico; ¿te refieres al plazo o al diseño del informe?";
console.log(anteSarcasmo);`}
            language="javascript"
            title="neutralizar_sarcasmo.js"
          />
          <MistakeCard
            title="Contestar correos largos cargados de reproches intentando ganar punto por punto en caliente"
            language="bash"
            wrongCode={`# Responder 8 parrafos rebatiendo cada frase a las 22:30`}
            errorText="El texto escrito sin tono vocal amplifica la hostilidad y deja huella permanente."
            fixedCode={`# Pasar a llamada breve tras esperar a enfriarse: "Prefiero verlo 10 min mañana por voz para alinearnos"`}
            explanation="Los conflictos de fondo se resuelven muchísimo mejor hablando tranquilo que en hilos eternos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Memoriza tu frase de freno elegante para cortar una reunión donde la conversación empieza a girar hacia ataques personales."
            ]}
            solutionCode={`// Ejemplo: "Hagamos una pausa de 5 minutos y retomamos centrados en soluciones para el proyecto."`}
            language="javascript"
            solutionExplanation="Frenar a tiempo evita daños difíciles de reparar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Feedback, Límites y Conflicto"
            question="¿Cuál es la forma más profesional de dar retroalimentación correctiva a alguien de tu equipo tras un fallo en presentación?"
            options={[
              "En privado y pronto, usando el modelo SBI (Situación concreta, Comportamiento observable e Impacto real) seguido de pregunta abierta de mejora",
              "En el grupo de chat general para que sirva de ejemplo al resto",
              "Con la técnica del sándwich falso diciendo que todo estuvo perfecto",
              "Esperando seis meses a la evaluación anual para acumular todas las quejas"
            ]}
            correctIndex={0}
            explanation="Correcto: privacidad, rapidez, hechos observables e impacto sin atacar la personalidad."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-10" accentColor="indigo" objective="Desescalar discusiones tensas manteniendo respeto y foco resolutivo." />

          {/* CAP 11 */}
          <h2 id="escritura-asincrona" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> 11. Comunicación escrita asíncrona: correos y chats que se entienden a la primera
          </h2>
          <p>
            <strong>Introducción:</strong> En equipos remotos o híbridos, gran parte del estrés laboral viene de mensajes ambiguos que generan cinco rondas de preguntas ("¿para cuándo era esto?", "¿qué archivo es el bueno?"). Un mensaje asíncrono completo ahorra horas a todos.
          </p>
          <CodeBlock
            code={`// Estructura completa de mensaje asincrono sin idas y vueltas
const plantillaCorreo = {
  asunto: "[ACCION] Revision propuesta cliente ACME — antes del jueves 12:00",
  linea1: "Objetivo claro + fecha limite exacta",
  cuerpo: "3 viñetas con contexto clave + enlace directo al documento",
  cierre: "Que ocurre si no hay cambios antes de la hora limite"
};
console.log(plantillaCorreo.asunto);`}
            language="javascript"
            title="correo_asincrono_perfecto.js"
          />
          <MistakeCard
            title="Enviar en chat corporativo solo 'Hola' y esperar a que te contesten para contar el motivo"
            language="bash"
            wrongCode={`# Mensaje 10:02: "Hola Laura" ... (silencio 15 min) ... Mensaje 10:18: "¿Tienes un minuto?"`}
            errorText="Interrumpe dos o tres veces a tu compañera sin darle contexto alguno para priorizar."
            fixedCode={`# "¡Hola Laura! ¿Puedes confirmarme hoy antes de las 16:00 si aprobamos el texto adjunto para enviarlo?"`}
            explanation="Un solo bloque cortés y completo respeta el foco ajeno (principio 'No Hello')."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Aplica formato `[ACCIÓN] + fecha límite + viñetas` en los tres próximos correos de trabajo que envíes hoy."
            ]}
            solutionCode={`// Las listas con viñetas se leen tres veces mas rapido en movil que muros de 12 lineas seguidas.`}
            language="javascript"
            solutionExplanation="Facilitar la lectura aumenta drásticamente tu tasa de respuesta."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-11" accentColor="indigo" objective="Redactar mensajes asíncronos autosuficientes que eviten rondas innecesarias." />

          {/* CAP 12 */}
          <h2 id="reuniones-con-acuerdos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600 shrink-0" /> 12. Reuniones breves con propósito: agenda mínima y registro de acuerdos
          </h2>
          <p>
            <strong>Introducción:</strong> Muchas reuniones fracasan antes de empezar porque son solo "charlas de actualización" que cabrían en cuatro líneas escritas. Una buena reunión solo se convoca para decidir, destrabar o alinear, y termina cinco minutos antes resumiendo dueño y fecha.
          </p>
          <CodeBlock
            code={`// Filtro previo y cierre de 3 minutos en toda reunion
const checklistReunion = {
  antes: "¿Se puede resolver con mensaje o audio de 2 min? Si si, cancelar llamada.",
  durante: "Agenda de maximo 3 puntos + decision por cada uno",
  ultimos3Min: "Leer en voz alta: Quien hace Que y Para Cuando"
};
console.log(checklistReunion.ultimos3Min);`}
            language="javascript"
            title="checklist_reunion_util.js"
          />
          <MistakeCard
            title="Terminar una hora de llamada diciendo 'bueno, entonces vamos viendo' sin asignar responsables"
            language="bash"
            wrongCode={`# "Genial equipo, quedamos todos en revisarlo esta semana"`}
            errorText="'Todos' significa 'nadie'; la semana siguiente el problema sigue exactamente igual."
            fixedCode={`# "Carlos sube costes el miercoles 11:00; Marta revisa el jueves 13:00. ¿Todos de acuerdo?"`}
            explanation="Cinco minutos de cierre explícito salvan el valor de toda la hora."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "En tu próxima reunión, ofrece cerrar escribiendo tú en el chat tres líneas con: Acuerdos / Responsable / Fecha."
            ]}
            solutionCode={`// Quien resume acuerdos claros al final suele ganar liderazgo natural en cualquier equipo.`}
            language="javascript"
            solutionExplanation="Aclarar el cierre evita trabajo duplicado."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-12" accentColor="indigo" objective="Convertir reuniones dispersas en decisiones claras con responsable y fecha." />

          {/* CAP 13 */}
          <h2 id="oratoria-sin-panico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-indigo-600 shrink-0" /> 13. Hablar en público y presentaciones sin bloqueo ni lectura robótica
          </h2>
          <p>
            <strong>Introducción:</strong> Tener un poco de adrenalina antes de exponer es normal hasta en ponentes experimentados. La diferencia está en prepararte por bloques lógicos en lugar de recitar párrafos memorizados, y diseñar diapositivas con una idea visual por pantalla, no párrafos diminutos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Tramo de la Charla</th>
                  <th className="p-3.5">Objetivo</th>
                  <th className="p-3.5">Regla Práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Apertura (45 s)</td><td className="p-3.5">Captar relevancia real</td><td className="p-3.5">Empezar con problema concreto o dato sorprendente</td></tr>
                <tr><td className="p-3.5 font-bold">Centro (3 Pilares)</td><td className="p-3.5">Entregar argumentos claros</td><td className="p-3.5">Máximo 3 bloques con 1 ejemplo cotidiano cada uno</td></tr>
                <tr><td className="p-3.5 font-bold">Cierre (30 s)</td><td className="p-3.5">Acción memorable</td><td className="p-3.5">Repetir la idea principal + petición o paso final</td></tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Antidoto al bloqueo en directo
const siMeQuedoEnBlanco = [
  "1. No pedir perdon nervioso; beber un sorbo de agua (da 3 segundos naturales)",
  "2. Resumir lo ultimo dicho: 'Recapitulando este primer punto...'",
  "3. Mirar palabra clave de tarjeta y seguir con tranquilidad"
];
console.log(siMeQuedoEnBlanco[0]);`}
            language="javascript"
            title="rescate_en_presentacion.js"
          />
          <MistakeCard
            title="Llenar diapositivas con 90 palabras y leerlas de espaldas al público"
            language="bash"
            wrongCode={`# Diapositiva muro de texto leida palabra por palabra mientras das la espalda`}
            errorText="El público lee más rápido de lo que hablas; si pones texto completo, dejan de escucharte a los 5 segundos."
            fixedCode={`# 1 titular claro + 1 grafico o cifra grande por diapositiva; tu voz aporta la explicacion`}
            explanation="La pantalla apoya visualmente; nunca compite contra lo que estás explicando."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Prepara el guion de tarjeta de una charla de 3 minutos anotando únicamente apertura literal + 3 palabras clave + frase final."
            ]}
            solutionCode={`// Ensayar en voz alta de pie dos veces fija transiciones mucho mejor que releer en silencio diez veces.`}
            language="javascript"
            solutionExplanation="El ensayo en voz alta detecta frases trabadas al instante."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-13" accentColor="indigo" objective="Estructurar presentaciones memorables por pilares con control ante bloqueos." />

          {/* CAP 14 */}
          <h2 id="persuasion-etica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 14. Persuasión ética frente a manipulación y presión social sutil
          </h2>
          <p>
            <strong>Introducción:</strong> Convencer honestamente ayuda a que buenas ideas salgan adelante; manipular explota prisa artificial, culpa o miedo para extraer un sí forzado. Conocer las palancas de persuasión (Cialdini: reciprocidad, prueba social, coherencia, autoridad real, escasez) sirve tanto para comunicar mejor como para protegerte de presiones comerciales.
          </p>
          <CodeBlock
            code={`// Escudo critico ante urgencia manipulada
function evaluarPresionExterna(exigeDecisionInmediata, ocultaCondicionesPorEscrito) {
  if (exigeDecisionInmediata || ocultaCondicionesPorEscrito) {
    return "ALERTA: pedir 24h por escrito antes de aceptar nada";
  }
  return "Propuesta transparente: evaluar con datos objetivos";
}
console.log(evaluarPresionExterna(true, false));`}
            language="javascript"
            title="escudo_antimanipulacion.js"
            output="ALERTA: pedir 24h por escrito antes de aceptar nada"
          />
          <MistakeCard
            title="Prometer resultados garantizados o esconder desventajas conocidas al defender una propuesta"
            language="bash"
            wrongCode={`# "Este cambio no tiene ningun riesgo ni coste oculto, confia en mi"`}
            errorText="Ocultar riesgos evidentes destruye toda tu credibilidad en cuanto aparece el primer tropiezo."
            fixedCode={`# Mencionar proactivamente el limite principal + como planeas mitigarlo (tecnica Steelmanning)`}
            explanation="Reconocer limitaciones reales con transparencia genera altísima confianza ejecutiva."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "En tu próxima recomendación profesional, añade explícitamente un breve apartado de 'Riesgos conocidos y cómo los mitigamos'."
            ]}
            solutionCode={`// Ejemplo: "El cambio toma 2 dias de curva inicial, pero lo haremos fuera de pico de ventas el martes."`}
            language="javascript"
            solutionExplanation="Adelantarse a las objeciones reales desarma resistencias de forma ética."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Escritura, Reuniones y Persuasión"
            question="¿Qué práctica distingue a la comunicación escrita y de reuniones verdaderamente productiva en un equipo moderno?"
            options={[
              "Enviar mensajes asíncronos completos (petición, contexto y fecha límite en un bloque), convocar llamadas solo para decidir y cerrar con responsable y plazo",
              "Escribir mensajes sueltos de 'Hola' esperando respuesta y terminar llamadas con 'vamos viendo'",
              "Leer diapositivas de 100 palabras durante reuniones de una hora sin agenda",
              "Usar urgencia artificial para que el equipo apruebe propuestas sin leer riesgos"
            ]}
            correctIndex={0}
            explanation="Exacto: comunicación asíncrona completa y reuniones orientadas a decisiones claras ahorran horas semanales."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-14" accentColor="indigo" objective="Distinguir persuasión ética transparente de presión manipuladora." />

          {/* CAP 15 */}
          <h2 id="plan-30-dias-comunicacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-indigo-600 shrink-0" /> 15. Plan práctico de 30 días para comunicar con serenidad y precisión
          </h2>
          <p>
            <strong>Introducción:</strong> Comunicar mejor no se aprende leyendo teoría una noche; se consolida practicando una sola micro-habilidad por semana en conversaciones reales del día a día.
          </p>
          <CodeBlock
            code={`// Plan escalonado de 4 semanas en conversaciones reales
const planComunicacion30Dias = {
  semana1: "Escucha Nivel 5: cero interrupciones + 1 parafraseo de confirmacion al dia",
  semana2: "Claridad escrita y oral: aplicar piramide invertida en correos clave",
  semana3: "Feedback y limites: 2 reconocimientos SBI + 1 limite asertivo sin excusas",
  semana4: "Desescalada y acuerdos: cerrar toda reunion con Quien / Que / Cuando"
};
console.log(planComunicacion30Dias.semana1);`}
            language="javascript"
            title="plan_comunicacion_30_dias.js"
          />
          <MistakeCard
            title="Intentar vigilar postura, pausas, preguntas, SBI y BATNA todos a la vez desde mañana"
            language="bash"
            wrongCode={`# Sobrecarga cognitiva intentando seguir diez checklists mientras alguien te habla`}
            errorText="Si te observas demasiado a ti mismo durante la charla, dejas de escuchar de verdad al otro."
            fixedCode={`# Elegir UN unico foco semanal hasta volverlo automatico`}
            explanation="Una habilidad entrenada por semana construye fluidez auténtica."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige cuál de los cuatro focos semanales vas a aplicar primero durante los próximos 7 días."
            ]}
            solutionCode={`// Empezar por escucha sin interrumpir y mensajes escritos claros produce mejoras visibles en menos de una semana.`}
            language="javascript"
            solutionExplanation="Menos fricción diaria significa más energía y mejores relaciones."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Integración en 30 Días"
            question="¿Cuál es la forma más efectiva de entrenar las herramientas de esta guía sin parecer robótico ni sobrepensar cada conversación?"
            options={[
              "Elegir una sola micro-habilidad por semana (ej. escucha sin interrumpir esta semana, pirámide invertida la siguiente) y practicarla en charlas reales",
              "Intentar aplicar las 15 técnicas simultáneamente desde la primera llamada de mañana",
              "Evitar cualquier conversación difícil para no equivocarse",
              "Memorizar discursos rígidos palabra por palabra"
            ]}
            correctIndex={0}
            explanation="Correcto: progresión de una habilidad semanal hasta integrarla con naturalidad."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-15" accentColor="indigo" objective="Implementar un plan progresivo de 4 semanas en conversaciones cotidianas." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 6 Guiones y Validadores de Comunicación Efectiva
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas reutilizables en JavaScript y JSON para redactar feedback SBI, preparar negociaciones, auditar correos asíncronos y cerrar reuniones con precisión.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Generador rápido de mensajes CNV (OFNR)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function redactarCnv(hechoObjetivo, comoMeSiento, necesidadMia, peticionConcreta) {
  return \`Cuando \${hechoObjetivo}, me siento \${comoMeSiento} porque necesito \${necesidadMia}. ¿Podrias \${peticionConcreta}?\`;
}
console.log(redactarCnv("cambia el alcance el viernes a las 17:00", "agobiado", "previsibilidad", "avisarme el miercoles por la tarde"));`}
              language="javascript"
              title="proyecto_1_generador_cnv.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plantilla JSON de correo asíncrono autosuficiente</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "asunto": "[DECISION] Aprobar presupuesto campaña — antes de jueves 13:00",
  "conclusionInicial": "Propongo aprobar opcion B (1.200 €) por menor coste por lead.",
  "contexto3Puntos": ["Opcion A: 1.900 €", "Opcion B: 1.200 € con pruebas incluidas", "Riesgo: requiere firma mañana"],
  "cierrePorDefecto": "Si no recibo ajustes antes del jueves 13:00, confirmo opcion B."
}`}
              language="json"
              title="proyecto_2_correo_asincrono.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Validador de feedback SBI sin juicios personales</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function auditarFeedback(texto) {
  const tieneEtiquetasGlobales = /\\b(siempre|nunca|inutil|vago|egoista)\\b/i.test(texto);
  return { listoParaDecir: !tieneEtiquetasGlobales, alerta: tieneEtiquetasGlobales ? "Cambiar por hecho concreto" : "Tono objetivo OK" };
}
console.log(auditarFeedback("En la demo de hoy omitiste la cifra de margen y el cliente quedo con dudas"));`}
              language="javascript"
              title="proyecto_3_validador_sbi.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Ficha JSON de preparación para negociación Harvard</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "objetivoIdeal": "Renovacion anual con tarifa +15 %",
  "puntoMinimoAceptable": "Tarifa +8 % o tarifa igual con 20 % menos alcance mensual",
  "batna": "Dos clientes en pipeline para cubrir esa franja horaria",
  "concesionesIntercambiables": ["Entrega prioritaria 48h", "Reporte quincenal"]
}`}
              language="json"
              title="proyecto_4_ficha_negociacion.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Filtro previo: ¿hace falta convocar esta reunión?</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function evaluarReunion(requiereDebateComplejo, tieneAgendaEscrita, duracionMin) {
  if (!requiereDebateComplejo) return "CANCELAR: enviar resumen asincrono de 4 lineas";
  if (!tieneAgendaEscrita) return "POSPONER hasta definir 1-3 puntos de decision";
  return \`CONVOCAR (\${Math.min(45, duracionMin)} min) reservando 5 min finales para responsables\`;
}
console.log(evaluarReunion(false, true, 60));`}
              language="javascript"
              title="proyecto_5_filtro_reunion.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Selector de límite asertivo según tipo de petición</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`function responderPeticionUrgente(esTuPrioridad, cargaActualSaturada) {
  if (esTuPrioridad && cargaActualSaturada) {
    return "Puedo tomarlo hoy si aplazamos la tarea B al jueves; ¿confirmamos el cambio?";
  }
  if (!esTuPrioridad && cargaActualSaturada) {
    return "Esta semana tengo cubierta mi capacidad; podria revisarlo el proximo lunes.";
  }
  return "Lo agendo con fecha y hora clara de entrega.";
}
console.log(responderPeticionUrgente(true, true));`}
              language="javascript"
              title="proyecto_6_limites_asertivos.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> Glosario de Comunicación Efectiva (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600 shrink-0" /> Preguntas Frecuentes sobre Comunicación y Asertividad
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Referencias clásicas y guías recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.pon.harvard.edu/tag/getting-to-yes/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Harvard Program on Negotiation — Principios de negociación basada en intereses <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.ccl.org/articles/leading-effectively-articles/closing-the-gap-between-intent-and-impact-sbii/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Center for Creative Leadership — Modelo SBI de feedback efectivo <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.cnvc.org/learn/what-is-nvc" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Center for Nonviolent Communication — Fundamentos de CNV <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Sigue desarrollando habilidades interpersonales:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/inteligencia-emocional" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Inteligencia Emocional
                </Link>
                <Link href="/guias/negociacion-salarial" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-indigo-700 bg-indigo-100 hover:bg-indigo-200 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Negociación Salarial
                </Link>
              </div>
            </div>
          </section>
        </article>

        <AuthorBox datePublished="2026-03-26" dateReviewed="2026-12-06" />
        <RelatedGuides currentSlug="comunicacion-efectiva" category="crecimiento" />
      </main>
    </div>
  );
}
