import Link from 'next/link';
import Image from 'next/image';
import {
  MessageSquare, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Users, Target, Activity, Compass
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
    "dateModified": "2026-12-07",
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
              <div className="font-black text-white text-base">6 Guiones Copiables</div>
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
            <a href="#proyectos" className="text-indigo-700 hover:underline flex items-center gap-1"><Wrench className="w-3.5 h-3.5" /> 6 Guiones y Plantillas</a>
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
            Antes de evaluar la calidad de tus argumentos, tu interlocutor responde a una pregunta silenciosa en menos de un segundo: ¿esta conversación busca resolver un problema compartido o señalarme como culpable? Cuando el tono suena acusatorio, irónico o apresurado, el cerebro de la otra persona entra en modo defensivo → deja de procesar tus datos y dedica toda su memoria a buscar excusas o contraataques.
          </p>
          <p>
            Construir <strong>seguridad psicológica</strong> no significa suavizar verdades incómodas ni evitar hablar de errores, sino separar con claridad el problema de la identidad de quien tienes delante. Una apertura eficaz declara primero el objetivo común, describe hechos acotados en lugar de etiquetas de carácter y mantiene un ritmo vocal estable. Cuando la otra persona percibe respeto hacia su dignidad y claridad en el propósito, baja las defensas y colabora para encontrar una salida realista.
          </p>
          <DialogueCompareCard
            title="Encuadre de apertura en una conversación delicada"
            context="Un compañero ha entregado tarde dos informes seguidos y necesitáis reajustar la coordinación antes del cierre del viernes."
            beforeLabel="Apertura amenazante (activa defensas)"
            beforeText={`"Oye, tenemos que hablar. Es que tú nunca contestas a tiempo y siempre nos dejas colgados a última hora. Así es imposible trabajar con seriedad."`}
            afterLabel="Encuadre de propósito común (crea seguridad)"
            afterText={`"Quiero que ambos salgamos tranquilos esta semana y lleguemos al viernes sin prisas. En las dos últimas entregas el archivo llegó después del cierre; revisemos dónde se atascó el proceso para evitarlo."`}
            whyItWorks="Declarar primero el objetivo compartido ('llegar al viernes sin prisas') elimina la sensación de emboscada. Sustituir 'nunca/siempre' por 'las dos últimas entregas' mantiene el foco en un hecho verificable y corregible."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Abrir una conversación difícil con reproches globales ('siempre' / 'nunca')"
            myth={`"Si exagero un poco diciendo 'tú siempre te olvidas de todo', entenderá la gravedad del problema más rápido."`}
            consequence="Los absolutos ('siempre', 'nunca', 'jamás') desvían el diálogo de inmediato: tu interlocutor buscará una sola excepción para desmontarte en lugar de hablar del fallo real."
            evidence="Acotar la observación a fecha, frecuencia exacta y resultado concreto ('en los dos envíos de esta semana el anexo faltaba') mantiene la conversación en terreno verificable."
            explanation="El cerebro procesa las etiquetas globales como un ataque personal, pero puede aceptar hechos acotados sin sentir amenazada su autoestima."
            source="Amy Edmondson — The Fearless Organization (seguridad psicológica en equipos)"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Escribe un reproche que hayas pensado esta semana en casa o en el trabajo y elimínale cualquier absoluto ('siempre', 'nunca', 'todo').",
              "Redacta una frase de apertura de 2 líneas que combine propósito compartido + hecho concreto reciente."
            ]}
            solutionText={`Reproche original: "Nunca me avisas cuando cambias la prioridad y siempre me arruinas la tarde."\n\nApertura con seguridad psicológica: "Quiero que saquemos adelante las dos entregas sin quedarnos hasta tarde. Ayer el cambio de prioridad llegó a las 17:30 y me dejó sin margen; acordemos una hora límite para reordenar el día."`}
            solutionExplanation="Cambiar un ataque personal por una propuesta de coordinación práctica reduce la fricción desde la primera frase."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-01" accentColor="indigo" objective="Establecer un marco de seguridad antes de tratar asuntos delicados." />

          {/* CAP 02 */}
          <h2 id="escucha-activa-niveles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600 shrink-0" /> 2. Escucha activa real: los cinco niveles de atención en una charla
          </h2>
          <p>
            La mayoría de las personas sobreestima su capacidad de escucha porque confunde estar callado con comprender de verdad. En la práctica cotidiana operamos casi siempre en Nivel 2 o Nivel 3: asentimos con la cabeza mientras miramos notificaciones de reojo o redactamos mentalmente nuestra réplica antes de que el otro acabe su frase. Esa escucha superficial alarga las reuniones, multiplica los malentendidos y obliga a repetir la misma conversación tres veces.
          </p>
          <p>
            Alcanzar el <strong>Nivel 5 (escucha empática)</strong> exige una decisión física y cognitiva muy concreta: retirar distracciones visuales, tolerar un segundo entero de silencio al final del turno ajeno y confirmar mediante <strong>parafraseo de verificación</strong> antes de opinar. Cuando alguien comprueba que has entendido tanto sus hechos como la preocupación que hay debajo, se muestra mucho más abierto a escuchar tu perspectiva a continuación.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Nivel</th>
                  <th className="p-3.5">Nombre</th>
                  <th className="p-3.5">Qué ocurre en la práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">1–2</td><td className="p-3.5">Ignorar o fingir</td><td className="p-3.5">Asientes mirando el móvil o repasando tu lista mental de tareas pendientes</td></tr>
                <tr><td className="p-3.5 font-bold">3</td><td className="p-3.5">Escucha selectiva</td><td className="p-3.5">Cazas únicamente palabras sueltas para preparar tu contraargumento</td></tr>
                <tr><td className="p-3.5 font-bold">4</td><td className="p-3.5">Escucha atenta</td><td className="p-3.5">Comprendes el contenido literal de las palabras, aunque sin leer el contexto emocional</td></tr>
                <tr><td className="p-3.5 font-bold">5</td><td className="p-3.5">Escucha empática</td><td className="p-3.5">Captas hechos + preocupación subyacente y verificas con paráfrasis antes de responder</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Protocolo de Escucha Nivel 5 en reuniones y charlas clave"
            subtitle="Tres hábitos breves que eliminan la interrupción ansiosa y confirman alineación real"
            duration="Durante cada turno"
            intensity="Atención plena"
            accentColor="indigo"
            steps={[
              {
                label: "Despejar el campo visual antes de empezar",
                detail: "Gira la pantalla del portátil o deja el teléfono boca abajo fuera de alcance para que tu atención no se fragmente con avisos.",
                cue: "Si te surge una idea mientras el otro habla, anota 2 palabras en papel en vez de interrumpir."
              },
              {
                label: "Aplicar la pausa de 1 segundo al cierre del otro",
                detail: "Espera un segundo completo después de que la otra persona termine su frase antes de responder.",
                cue: "Muchos datos esenciales salen justo cuando el interlocutor nota que no le cortas."
              },
              {
                label: "Confirmar con parafraseo de verificación",
                detail: "Resume en una sola oración lo esencial que entendiste y pregunta si captaste bien su prioridad.",
                cue: "Usa: 'Si te sigo bien, tu prioridad principal aquí es X y te preocupa Y, ¿correcto?'"
              }
            ]}
            note="Aplicar la regla del 70/30 en entrevistas o conflictos (escuchar ~70 % del tiempo y hablar ~30 %) te da información que nunca obtendrías hablando primero."
          />
          <MythVsEvidenceCard
            title="Robar el protagonismo con una anécdota más grande ('A mí me pasó lo mismo pero peor')"
            myth={`Amigo: "Tuve un día horrible en urgencias con mi padre."\nRespuesta habitual: "Uy, espera que te cuente lo que pasé yo el mes pasado..."`}
            consequence="Aunque busques empatizar mostrando que viviste algo parecido, desvías el foco hacia ti justo cuando la otra persona todavía estaba desahogándose."
            evidence={`Acompaña primero en su terreno: "Qué duro debió ser, ¿cómo está tu padre ahora y cómo te encuentras tú?"`}
            explanation="Dejar que la otra persona cierre su relato antes de aportar tu experiencia valida mucho más que igualar o superar su historia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "En tu próxima reunión o conversación importante, ten papel a mano para anotar palabras clave en lugar de interrumpir.",
              "Antes de proponer tu solución, utiliza un parafraseo de verificación literal y espera la confirmación del otro."
            ]}
            solutionText={`Ejemplo en entorno laboral:\n"Antes de proponer un ajuste, quiero confirmar si entendí bien: te preocupa que cambiar de proveedor duplique el tiempo de soporte durante el primer mes, ¿verdad?"`}
            solutionExplanation="Confirmar el entendimiento en 10 segundos ahorra días enteros de trabajo en la dirección equivocada."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-02" accentColor="indigo" objective="Practicar escucha atenta y confirmación por paráfrasis antes de rebatir." />

          {/* CAP 03 */}
          <h2 id="piramide-invertida" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 3. Claridad del mensaje: empezar por la conclusión (pirámide invertida)
          </h2>
          <p>
            El error más común al informar un problema laboral es contar la historia en orden cronológico: cómo empezó el lunes, con quién hablaste el martes y qué archivo abriste el miércoles, dejando la petición final para el minuto cinco. Mientras narras esos antecedentes, quien te escucha no sabe para qué debe prestar atención y su memoria de trabajo se satura mucho antes de llegar a la conclusión.
          </p>
          <p>
            La <strong>pirámide invertida</strong> —también conocida como método <strong>BLUF</strong> (<em>Bottom Line Up Front</em>) o Principio de la Pirámide de Barbara Minto— invierte el orden: colocas primero la decisión, recomendación o petición exacta, y después la respaldas con <strong>≤ 3 argumentos clave</strong> y el siguiente paso concreto. Cuando tu interlocutor conoce primero el destino, procesa el contexto con el doble de atención y decide en una fracción del tiempo.
          </p>
          <DialogueCompareCard
            title="Explicar un retraso técnico a dirección o a un cliente"
            context="Una incidencia con la pasarela de pagos impide entregar hoy y necesitas mover la fecha 48 horas."
            beforeLabel="Relato cronológico (entierra la petición)"
            beforeText={`"Bueno, el lunes empezamos integrando las pruebas del módulo, pero el martes el proveedor cambió la documentación y estuvimos revisando logs toda la tarde. Hoy por la mañana seguimos viendo errores en la firma digital, así que no sé cómo lo ves, pero igual tendríamos que mirar la fecha..."`}
            afterLabel="Pirámide invertida / BLUF (conclusión primero)"
            afterText={`"Necesitamos ampliar 48 horas la entrega del módulo de pagos (nueva fecha propuesta: jueves a las 14:00).\n\nMotivo principal: la pasarela devolvió hoy errores de firma tras su actualización y estamos validando el parche con su soporte.\n\nSiguiente paso: con tu visto bueno, confirmo hoy mismo al cliente el nuevo horario sin afectar el resto del calendario."`}
            whyItWorks="La primera oración aclara qué necesitas y para cuándo. Las dos frases siguientes dan causa y plan de acción sin hacer adivinar al receptor si estás informando, pidiendo permiso o escalando una crisis."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Ocultar tu petición en el último párrafo esperando que el otro la deduzca"
            myth="Cuatro párrafos de antecedentes históricos para 'preparar el terreno' antes de mencionar si necesitas aprobación, presupuesto o solo estás avisando."
            consequence="Quien lee desde el móvil abandona en el segundo párrafo o responde a un detalle secundario pasando por alto tu solicitud principal."
            evidence={`Primera frase directa: "¿Puedes aprobar este presupuesto de 400 € hoy antes de las 17:00?" seguida de un máximo de 3 viñetas con comparativa y riesgo.`}
            explanation="Limitar el respaldo a 3 argumentos fuertes respeta la capacidad de memoria a corto plazo y transmite dominio del asunto."
            source="Barbara Minto — The Pyramid Principle"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Elige un correo largo o informe que hayas enviado la semana pasada.",
              "Reescribe sus dos primeras líneas en formato pirámide invertida: petición o conclusión principal + causa clave + siguiente paso."
            ]}
            solutionText={`Versión reescrita:\n"Recomendamos migrar al plan anual del proveedor X esta semana para ahorrar un 22 % (1.440 €/año) manteniendo el mismo nivel de soporte.\nAdjunto la comparativa de las 3 alternativas; si no hay objeciones antes del miércoles a las 13:00, tramito el cambio."`}
            solutionExplanation="Respetar el tiempo de quien lee eleva tu credibilidad profesional más rápido que cualquier presentación recargada."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-03" accentColor="indigo" objective="Estructurar mensajes de arriba abajo colocando la conclusión al principio." />

          {/* CAP 04 */}
          <h2 id="no-verbal-y-voz" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600 shrink-0" /> 4. Lenguaje no verbal, postura abierta, tono de voz y pausas estratégicas
          </h2>
          <p>
            No hace falta memorizar manuales teatrales de microexpresiones para comunicar con presencia. Tu credibilidad al hablar depende sobre todo de la coherencia entre lo que dices y tres variables sencillas de calibrar: postura erguida sin rigidez, manos visibles que acompañan ideas con naturalidad y un ritmo vocal controlado. Cuando el nerviosismo acelera tus palabras, el oyente percibe inseguridad aunque tus datos sean impecables.
          </p>
          <p>
            El ajuste con mayor retorno inmediato es dominar la <strong>pausa estratégica</strong> y el cierre de frase. Muchas personas elevan la entonación al final de cada afirmación como si estuvieran haciendo una pregunta, lo que resta firmeza a sus propuestas; además, rellenan cada hueco con muletillas ("eh", "este", "o sea"). Bajar un 10 % la velocidad al presentar cifras, cerrar las afirmaciones con entonación descendente y sostener un segundo real de silencio convierte un discurso apresurado en una intervención serena y fácil de seguir.
          </p>
          <ProtocolCard
            title="Calibración de voz, pausas y presencia física"
            subtitle="Cuatro ajustes discretos aplicables en videollamadas, reuniones y conversaciones uno a uno"
            duration="2 min de preparación"
            intensity="Práctica en voz alta"
            accentColor="indigo"
            steps={[
              {
                label: "Reducir un 10 % la velocidad en datos clave",
                detail: "Habla a ritmo conversacional normal en el contexto y frena ligeramente justo antes de enunciar cifras, fechas o decisiones.",
                cue: "Una ligera bajada de velocidad indica al oyente que preste atención especial."
              },
              {
                label: "Cerrar las afirmaciones hacia abajo",
                detail: "Evita terminar frases afirmativas con curva ascendente (como pregunta); apoya el punto final con tono firme y tranquilo.",
                cue: "Prueba decir 'El presupuesto cierra el jueves.' bajando ligeramente el tono en 'jueves'."
              },
              {
                label: "Sustituir muletillas por 1 segundo de silencio",
                detail: "Cuando busques la siguiente palabra, cierra la boca un segundo y toma aire por la nariz en lugar de alargar un 'ehhh'.",
                cue: "Para ti parece largo; para quien escucha suena reflexivo y seguro."
              },
              {
                label: "Contacto visual natural (60–70 % del tiempo)",
                detail: "Mira de forma relajada a tu interlocutor —o directamente a la lente de la cámara al resumir tu punto central— sin fijar la vista de forma tensa.",
                cue: "Acompaña con postura abierta, hombros sueltos y manos visibles sobre la mesa."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Leer gestos aislados ('cruzó los brazos = está mintiendo o enfadado')"
            myth="Interpretar un único gesto corporal como prueba definitiva de rechazo, deshonestidad o enfado oculto durante una reunión."
            consequence="Reaccionas a la defensiva ante señales falsas —como alguien que simplemente tiene frío o está cómodo en esa postura— y estropeas el clima."
            evidence="Observa la coherencia global entre contexto, palabras y tono; si percibes incomodidad, verifica verbalmente con naturalidad ('¿ves algún punto flojo en este planteamiento?')."
            explanation="La investigación en comunicación no verbal confirma que ningún gesto aislado detecta mentiras de forma fiable; el contexto y la verificación directa siempre prevalecen."
            source="Albert Mehrabian (contexto real del estudio) y psicología experimental del comportamiento no verbal"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Graba una nota de voz de 45 segundos explicando tu trabajo o un proyecto actual.",
              "Escúchala marcando cuántas muletillas dijiste y repite la grabación reemplazando cada relleno por 1 segundo completo de silencio."
            ]}
            solutionText={`Comprobación al escuchar la segunda toma:\nNotarás que el silencio de 1 segundo entre frases no resulta incómodo en absoluto; al contrario, hace que tu voz suene más grave, clara y fácil de entender.`}
            solutionExplanation="La pausa breve da aire al oyente para digerir cada idea y elimina la sensación de prisa."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-04" accentColor="indigo" objective="Proyectar calma y claridad usando pausas limpias y entonación firme." />

          {/* CAP 05 */}
          <h2 id="preguntas-abiertas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600 shrink-0" /> 5. Preguntas abiertas frente a preguntas defensivas que cierran el diálogo
          </h2>
          <p>
            La calidad de la información que obtienes en una conversación depende casi por completo de cómo formulas tus preguntas. Cuando arrancas con un "¿Por qué no hiciste...?" o "¿Por qué tardaste tanto?", aunque tu intención sea entender qué pasó, el tono suena a interrogatorio fiscal → la otra persona se concentra en justificar su pasado en lugar de resolver el futuro.
          </p>
          <p>
            Cambiar el pronombre inicial hacia <strong>"¿Qué?"</strong> y <strong>"¿Cómo?"</strong> redirige la atención hacia el problema operativo y abre colaboración real. Preguntas como "¿Qué parte del proceso nos bloqueó esta semana?" o "¿Cuál sería el escenario mínimo aceptable para el martes?" revelan restricciones ocultas que jamás habrían salido en un interrogatorio cerrado de sí o no.
          </p>
          <DialogueCompareCard
            title="Reencuadrar un interrogatorio defensivo en una exploración útil"
            context="Un entregable clave se retrasó y necesitas averiguar la causa raíz para que no vuelva a suceder."
            beforeLabel="Pregunta defensiva / trampa"
            beforeText={`"¿Por qué entregaste esto tan tarde otra vez? ¿No crees que habría sido mucho mejor avisar ayer y usar mi plantilla?"`}
            afterLabel="Pregunta abierta exploratoria"
            afterText={`"¿Qué parte del proceso nos bloqueó esta semana y qué información nos faltaría para dejar la siguiente entrega resuelta antes del martes?"`}
            whyItWorks="La primera versión juzga y empuja una respuesta obligada ('sí, tienes razón'). La segunda invita a diagnosticar el cuello de botella real y corresponsabiliza la solución."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Lanzar preguntas encadenadas o 'preguntas trampa' disfrazadas de consejo"
            myth={`"¿No te parece que sería más lógico usar mi esquema, recortar la introducción y enviarlo hoy mismo?"`}
            consequence="Tu interlocutor nota que no estás preguntando con curiosidad genuina, sino imponiendo tu opinión bajo un signo de interrogación, lo que genera recelo."
            evidence={`Formula una pregunta honesta con opciones reales: "¿Prefieres adaptar esta plantilla o partir de la tuya para llegar al jueves?"`}
            explanation="Cuando preguntas una sola cosa a la vez y escuchas la respuesta sin empujar, descubres riesgos y alternativas mejores que no habías contemplado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Prepara 3 preguntas abiertas iniciadas con '¿Qué?' o '¿Cómo?' para tu próxima reunión con un cliente, compañero o familiar.",
              "Asegúrate de formular una sola pregunta por turno y sostener el silencio mientras la otra persona piensa."
            ]}
            solutionText={`Banco de 4 inicios útiles para llevar a cualquier charla:\n1. "¿Qué te parece más riesgoso de esta propuesta?"\n2. "¿Cómo ves avanzar si dividimos la entrega en dos fases?"\n3. "¿Qué información te falta ahora mismo para poder decidir?"\n4. "¿Cuál sería el resultado mínimo aceptable antes de fin de mes?"`}
            solutionExplanation="Descubrir prioridades y objeciones reales desde el minuto uno evita trabajar sobre suposiciones."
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
            La <strong>Comunicación No Violenta (CNV)</strong> desarrollada por Marshall Rosenberg suele malinterpretarse como un estilo blando o artificial para evitar conflictos. En realidad es todo lo contrario: un método riguroso para expresar molestias legítimas con claridad total, separando los hechos objetivos de las interpretaciones morales sobre la otra persona.
          </p>
          <p>
            Su estructura <strong>OFNR</strong> consta de cuatro piezas en lenguaje completamente cotidiano: <strong>Observación</strong> (lo que captaría una cámara sin adjetivos), <strong>Sentimiento</strong> (tu estado interno real, no un diagnóstico del otro), <strong>Necesidad</strong> (qué valor o condición práctica está en juego) y <strong>Petición</strong> (una acción concreta, realizable ahora y expresada en afirmativo —qué sí hacer, no solo qué dejar de hacer). Una petición auténtica admite negociación; cuando no toleras un "no", deja de ser petición y se convierte en exigencia.
          </p>
          <DialogueCompareCard
            title="Transformar un reproche en una petición CNV natural"
            context="Las reuniones con un socio suelen empezar 20 minutos tarde sin previo aviso y eso te descoloca la mañana."
            beforeLabel="Acusación con juicio disfrazado"
            beforeText={`"Siento que no te importa mi tiempo y eres súper desconsiderado. Siempre haces lo mismo y me pones de los nervios."`}
            afterLabel="CNV natural (OFNR en tono cotidiano)"
            afterText={`"Cuando quedamos a las 10:00 y la llamada arranca a las 10:20 sin aviso, me agobio porque se me solapa con la cita siguiente y necesito previsibilidad para organizar la mañana. ¿Podrías avisarme por mensaje 15 minutos antes si ves que te retrasas?"`}
            whyItWorks="Describe el horario exacto sin insultar al otro, explica el impacto real en tu agenda y cierra con una petición afirmativa fácil de cumplir o renegociar."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Disfrazar un juicio como sentimiento ('Siento que eres egoísta')"
            myth={`"Me haces sentir que no te importo nada y siento que pasas de todo."`}
            consequence="Cuando después de 'siento que...' viene un diagnóstico o acusación, la otra persona oye un ataque encubierto y responde defendiéndose."
            evidence={`Nombra una emoción auténtica vinculada a un hecho verificable: "Cuando pasan tres días sin respuesta me preocupo porque necesito coordinar el envío con el proveedor."`}
            explanation="Sentimientos reales (preocupado, frustrado, saturado, tranquilo) describen tu estado sin atribuir malas intenciones al interlocutor."
            source="Marshall Rosenberg — Comunicación No Violenta: un lenguaje de vida"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Elige una fricción doméstica o laboral que lleves semanas arrastrando.",
              "Redáctala en 3 frases naturales siguiendo OFNR: Hecho observable + cómo te afecta + petición concreta en afirmativo."
            ]}
            solutionText={`Ejemplo aplicado en casa:\n"Cuando se quedan mensajes de la comunidad sin responder hasta el domingo por la noche (Observación), me siento saturado porque necesito cerrar trámites antes del lunes (Sentimiento + Necesidad). ¿Podemos revisarlos juntos el viernes a las 19:00 durante 15 minutos? (Petición)"`}
            solutionExplanation="Una petición específica con hora y acción tiene el triple de probabilidades de convertirse en acuerdo real."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-06" accentColor="indigo" objective="Expresar desacuerdos con hechos observables y peticiones accionables (CNV)." />

          {/* CAP 07 */}
          <h2 id="feedback-sbi" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600 shrink-0" /> 7. Feedback efectivo con el modelo SBI (Situación, Comportamiento, Impacto)
          </h2>
          <p>
            Dar retroalimentación vaga ("tienes que esforzarte más", "no estuviste profesional") hiere el orgullo sin ofrecer ninguna pista práctica sobre qué cambiar mañana. El <strong>modelo SBI</strong> del Center for Creative Leadership resuelve este problema anclando la conversación en tres hechos claros: la <strong>Situación</strong> exacta (cuándo y dónde ocurrió), el <strong>Comportamiento</strong> observable (qué dijo o hizo la persona, sin adivinar intenciones) y el <strong>Impacto</strong> real que produjo en el equipo, el proyecto o el cliente.
          </p>
          <p>
            El SBI funciona igual de bien para corregir que para reconocer. Como regla de higiene relacional, entrega el <strong>reconocimiento en público</strong> (específico, no un genérico "buen trabajo") y la <strong>corrección en privado</strong> dentro de las <strong>≤ 48 horas</strong> siguientes al episodio, mientras los hechos siguen frescos y aún es sencillo ajustar el rumbo sin acumular resentimiento hasta una evaluación anual.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Elemento SBI</th>
                  <th className="p-3.5">Ejemplo poco útil</th>
                  <th className="p-3.5">Ejemplo SBI bien aplicado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Situación</td><td className="p-3.5">&quot;Últimamente en el trabajo...&quot;</td><td className="p-3.5">&quot;En la demo de hoy a las 11:00 con el cliente...&quot;</td></tr>
                <tr><td className="p-3.5 font-bold">Comportamiento</td><td className="p-3.5">&quot;...fuiste poco profesional&quot;</td><td className="p-3.5">&quot;...interrumpiste dos veces mientras explicaba costes&quot;</td></tr>
                <tr><td className="p-3.5 font-bold">Impacto</td><td className="p-3.5">&quot;...y todo salió mal&quot;</td><td className="p-3.5">&quot;...y el cliente perdió el hilo de la cifra final; acordemos señal para turnarnos&quot;</td></tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Dar feedback correctivo sin destruir la confianza"
            context="Un miembro de tu equipo interrumpió dos veces durante una presentación importante con un cliente."
            beforeLabel="Técnica del 'sándwich falso' + ataque vago"
            beforeText={`"Oye, eres un crack y todo lo haces genial, pero hoy en la reunión estuviste fatal y muy poco profesional cortándome todo el rato. En fin, ¡sigue así campeón!"`}
            afterLabel="Feedback SBI directo, privado y orientado a acuerdo"
            afterText={`"En la demo de hoy a las 11:00 (Situación), entraste dos veces mientras presentaba el desglose de costes (Comportamiento). El impacto fue que el cliente se confundió con el precio final y tuvimos que repetir la explicación (Impacto). ¿Cómo acordamos una señal rápida para la próxima llamada y turnarnos con fluidez?"`}
            whyItWorks="Elimina elogios falsos que generan cinismo, apunta a una conducta concreta modificable y cierra invitando a la otra persona a codiseñar el ajuste."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Usar el 'sándwich de feedback' (elogio vacío + crítica + elogio forzado)"
            myth="Envolver cada corrección entre dos cumplidos automáticos para suavizar el golpe."
            consequence="El receptor detecta el truco a la segunda vez, desconfía incluso de tus elogios sinceros y espera el 'pero' con tensión cada vez que le felicitas."
            evidence="Separa los momentos: da reconocimiento genuino y específico con SBI positivo cuando corresponda, y entrega feedback correctivo en privado, directo y respetuoso."
            explanation="La franqueza amable sin rodeos artificiales demuestra respeto por la madurez de tu interlocutor."
            source="Center for Creative Leadership — Situation-Behavior-Impact (SBI) Feedback Model"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Envía hoy mismo un feedback positivo en formato SBI a un compañero o colaborador detallando exactamente qué conducta suya ayudó al resultado."
            ]}
            solutionText={`Ejemplo de SBI positivo:\n"En el cierre del martes (Situación), dejaste documentados los tres casos borde en la tarjeta antes de salir (Comportamiento). Eso me ahorró dos horas de pruebas hoy por la mañana y pudimos publicar a tiempo (Impacto). Muchas gracias."`}
            solutionExplanation="El reconocimiento específico indica con precisión qué comportamientos conviene repetir."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-07" accentColor="indigo" objective="Dar feedback constructivo o positivo usando hechos concretos e impacto (SBI)." />

          {/* CAP 08 */}
          <h2 id="limites-asertivos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 8. Asertividad práctica: decir no y fijar límites sin agresividad ni culpa
          </h2>
          <p>
            Decir que sí a todo por evitar una incomodidad de diez segundos acaba produciendo sobrecarga crónica, incumplimientos silenciosos y resentimiento acumulado. La <strong>asertividad</strong> protege tanto tu energía como la fiabilidad real de tu palabra: cuando la gente sabe que solo aceptas compromisos que puedes cumplir, cada "sí" tuyo gana un peso enorme.
          </p>
          <p>
            Fijar un límite sano no exige levantar la voz ni dar un informe detallado de tu vida privada. Las mejores negativas caben en una o dos frases claras: o muestran el coste de oportunidad ("puedo tomar esto hoy si aplazamos la tarea B al jueves"), o acotan el alcance ("puedo revisar el resumen 20 minutos mañana, aunque no redactar el informe completo"), o expresan capacidad real sin excusas. Si la otra persona insiste, aplica la técnica del <strong>disco rayado calmado</strong>: valida su urgencia y repite tu límite con la misma serenidad.
          </p>
          <ScenarioCompareCard
            title="Tres respuestas ante una petición urgente fuera de alcance"
            subtitle="Misma situación: a las 17:30 del martes te piden añadir un informe extra para mañana a primera hora"
            accentColor="indigo"
            scenarios={[
              {
                label: "Respuesta pasiva",
                badge: "Cede por culpa",
                tone: "amber",
                metrics: [
                  { label: "Frase típica", value: "Vale, veo cómo saco hueco..." },
                  { label: "Coste oculto", value: "Horas extra + rencor" },
                  { label: "Calidad entrega", value: "Baja por fatiga" }
                ],
                summary: "Evita la tensión de 10 segundos pero educa al entorno a creer que tu tiempo siempre es elástico."
              },
              {
                label: "Respuesta agresiva",
                badge: "Rompe vínculo",
                tone: "rose",
                metrics: [
                  { label: "Frase típica", value: "¡Siempre igual, búscate otro!" },
                  { label: "Coste oculto", value: "Conflicto + mala fama" },
                  { label: "Colaboración", value: "Bloqueada" }
                ],
                summary: "Protege el calendario a costa de dañar la confianza y desviar la atención hacia tus formas."
              },
              {
                label: "Respuesta asertiva",
                badge: "Recomendada",
                tone: "emerald",
                metrics: [
                  { label: "Frase típica", value: "Si entra hoy, B pasa al jueves" },
                  { label: "Claridad", value: "Alta y serena" },
                  { label: "Relación", value: "Respeto mutuo" }
                ],
                summary: "Hace visible el coste real de oportunidad y traslada la decisión de prioridad sin hostilidad."
              }
            ]}
            takeaway="Ser asertivo no te vuelve menos colaborativo; te convierte en alguien predecible y confiable."
          />
          <EditorialTemplateCard
            title="Banco de 3 fórmulas breves de 'No' asertivo + disco rayado"
            category="Guiones de bolsillo"
            accentColor="indigo"
            template={`1. NO POR PRIORIDAD (ideal para jefes o clientes):
"Puedo asumir [nueva petición] hoy si movemos [entregable B] al [día/hora]. Dime cuál prefieres que priorice."

2. NO CON ALTERNATIVA ACOTADA (ideal para compañeros):
"No llego a preparar el documento completo para el jueves, pero puedo dedicarte 25 minutos mañana a las 11:00 para revisar tu esquema."

3. LÍMITE SIMPLE SIN EXCUSAS (ideal para compromisos opcionales):
"Agradezco mucho que cuentes conmigo, pero esta semana tengo la agenda completa y no puedo sumarlo."

4. DISCO RAYADO CALMADO (si la otra persona insiste):
"Entiendo que para ti es urgente y, como te comentaba, hoy no puedo hacerlo; podemos revisarlo mañana a las 10:00."`}
            usageTip="Evita rellenar el silencio después de decir tu límite: cuanto más justificas, más puntos de debate ofreces."
          />
          <MythVsEvidenceCard
            title="Inventar excusas largas o justificaciones detalladas al poner un límite"
            myth={`"Es que justo viene mi primo, tengo dentista, el tráfico está fatal y además el lunes..."`}
            consequence="Cada excusa es un hilo del que la otra persona puede tirar para ofrecerte un parche ('te recojo yo', 'hazlo después del dentista') y presionarte de nuevo."
            evidence="Entrega una respuesta breve, cordial y cerrada basada en tu capacidad real sin sobreexplicar tu vida privada."
            explanation="Un 'no puedo asumirlo esta semana' dicho con amabilidad es una respuesta completa por sí sola."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Recuerda una petición reciente que aceptaste a regañadientes sabiendo que no tenías margen.",
              "Redacta cómo la responderías hoy usando una de las 3 fórmulas asertivas del banco anterior."
            ]}
            solutionText={`Ejemplo práctico:\n"Me encantaría echarte una mano, pero esta semana tengo dos cierres comprometidos y no puedo redactar la propuesta entera. Sí puedo revisar tu borrador el jueves a las 12:00 durante 20 minutos si te sirve."`}
            solutionExplanation="Ofrecer ayuda delimitada cuida la relación sin hipotecar tu descanso ni tus compromisos previos."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-08" accentColor="indigo" objective="Poner límites realistas de tiempo y alcance con serenidad y sin excusas." />

          {/* CAP 09 */}
          <h2 id="negociacion-harvard" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600 shrink-0" /> 9. Negociación basada en intereses (Método Harvard) y concepto BATNA
          </h2>
          <p>
            Mucha gente aborda una negociación como un pulso de suma cero donde cada euro o cada hora que gana uno la pierde el otro. El modelo clásico del <strong>Programa de Negociación de Harvard</strong> (Roger Fisher y William Ury) demuestra que casi todas las negociaciones laborales y cotidianas mejoran cuando separas a la persona del problema y miras más allá de las posiciones declaradas para descubrir los <strong>intereses reales</strong> de ambas partes.
          </p>
          <p>
            Antes de sentarte a negociar un salario, un alquiler, una tarifa o un plazo, necesitas dos anclas claras: <strong>criterios objetivos</strong> (tarifas de mercado, presupuestos comparables, métricas verificables) y tu <strong>BATNA</strong> (Mejor Alternativa a un Acuerdo Negociado), es decir, qué harás en la práctica si no hay trato. Tu serenidad en la sala no viene de fingir dureza, sino de conocer exactamente tu punto ideal, tu límite mínimo aceptable y tu alternativa externa.
          </p>
          <ScenarioCompareCard
            title="Regateo por posiciones rígidas vs. Negociación basada en intereses"
            subtitle="Ejemplo: un cliente solicita un 25 % de descuento sobre tu presupuesto de proyecto"
            accentColor="indigo"
            scenarios={[
              {
                label: "Regateo por posiciones",
                badge: "Suma cero",
                tone: "rose",
                metrics: [
                  { label: "Dinámica", value: "Tira y afloja en precio" },
                  { label: "Riesgo principal", value: "Ceder margen sin contrapartida" },
                  { label: "Clima final", value: "Desgaste y desconfianza" }
                ],
                summary: "Si bajas el precio sin tocar el alcance, transmites que tu tarifa original estaba inflada."
              },
              {
                label: "Método Harvard (intereses)",
                badge: "Amplía opciones",
                tone: "emerald",
                metrics: [
                  { label: "Pregunta clave", value: "¿Restricción de caja o de alcance?" },
                  { label: "Intercambio", value: "Menos alcance o pago anticipado" },
                  { label: "Respaldo", value: "BATNA + tarifas de referencia" }
                ],
                summary: "Proteges tu valor por hora mientras ayudas al cliente a encajar el proyecto en su presupuesto real."
              }
            ]}
            takeaway="Nunca concedas una rebaja unilateral; toda concesión de precio debe ir acompañada de un ajuste en alcance, plazo o forma de pago."
          />
          <EditorialTemplateCard
            title="Ficha rápida de preparación antes de negociar (Método Harvard)"
            category="Preparación previa"
            accentColor="indigo"
            template={`1. MI INTERÉS REAL (qué necesito lograr de fondo):
   Ej.: Estabilidad de ingresos o flexibilidad horaria los viernes.

2. INTERÉS PROBABLE DE LA OTRA PARTE (qué le preocupa):
   Ej.: Previsibilidad en fechas de entrega y no superar su techo presupuestario.

3. CRITERIOS OBJETIVOS (datos externos verificables):
   Ej.: Bandas salariales públicas del sector, costes reales de proveedor, histórico de resultados.

4. RANGO Y BATNA:
   - Objetivo ideal: [cifra o condición óptima]
   - Punto mínimo aceptable (línea roja): [límite por debajo del cual no compensa]
   - Mi BATNA real si no cerramos acuerdo: [otra oferta, otro cliente o plan B concreto]

5. PREGUNTA PARA DESBLOQUEAR POSICIONES:
   "Si pudiéramos cumplir tu objetivo principal sin usar exactamente esa condición, ¿cómo sería?"`}
            usageTip="Dedica 10 minutos a completar estos 5 bloques por escrito antes de cualquier conversación de precio, salario o condiciones."
          />
          <MythVsEvidenceCard
            title="Sentarse a negociar precio, sueldo o plazos sin tener calculado tu BATNA"
            myth="Improvisar en la reunión 'viendo cómo va la charla' sin definir de antemano tu línea roja ni tu plan alternativo."
            consequence="Cuando aparece presión o silencio incómodo, acabas cediendo por miedo y aceptando condiciones inviables de las que te arrepientes semanas después."
            evidence="Lleva anotados tu objetivo ideal, tu mínimo aceptable, tus concesiones intercambiables y tu alternativa real si no hay acuerdo."
            explanation="Conocer tu BATNA elimina la desesperación y te permite decir no con calma si la oferta cae por debajo de lo razonable."
            source="Roger Fisher & William Ury — Getting to Yes (Harvard Negotiation Project)"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Elige tu próxima negociación real (renovación de alquiler, tarifa con cliente, reparto de turnos o subida salarial).",
              "Rellena los 5 puntos de la ficha Harvard identificando al menos dos concesiones que para ti cuestan poco pero aportan mucho valor al otro."
            ]}
            solutionText={`Ejemplo de intercambio de valor:\nSi el cliente pide pagar un 15 % menos, en vez de regalar el descuento puedes proponer: mantener la tarifa reduciendo una ronda de revisiones, o aplicar un 8 % de ajuste a cambio de pago 100 % por adelantado y contrato trimestral.`}
            solutionExplanation="Intercambiar variables asimétricas (plazo, volumen, rapidez, alcance) crea acuerdos donde ambas partes ganan."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-09" accentColor="indigo" objective="Preparar negociaciones identificando intereses mutuos, criterios objetivos y BATNA." />

          {/* CAP 10 */}
          <h2 id="conversaciones-dificiles" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-indigo-600 shrink-0" /> 10. Conversaciones difíciles y desescalada cuando suben las defensas
          </h2>
          <p>
            Cuando en medio de una llamada o reunión alguien sube el volumen, suelta un comentario sarcástico o lanza un reproche directo, el reflejo biológico es responder al mismo nivel en menos de dos segundos. Esa simetría emocional dispara una espiral donde cada turno se vuelve más duro que el anterior y a los cinco minutos nadie recuerda ya cuál era el problema original.
          </p>
          <p>
            <strong>Desescalar</strong> consiste en enfriar la temperatura emocional sin ceder tu postura ni tolerar faltas de respeto. Bajar deliberadamente un punto el volumen de tu voz, reconocer la emoción visible del otro sin darle la razón en un ataque y pactar foco o pausa breve recupera el control de la sala. Y ante el sarcasmo, la respuesta más eficaz es devolver la frase al plano literal y técnico con absoluta calma, quitándole el combustible al juego irónico.
          </p>
          <ProtocolCard
            title="Protocolo de desescalada en 3 pasos en directo"
            subtitle="Cómo frenar una discusión acalorada y devolverla al terreno de las soluciones"
            duration="60–90 segundos"
            intensity="Alta tensión"
            accentColor="indigo"
            steps={[
              {
                label: "Romper la simetría vocal bajando volumen y ritmo",
                detail: "En lugar de igualar el volumen alto, baja ligeramente el tono, respira hondo y habla un poco más despacio que tu interlocutor.",
                cue: "Por reflejo de co-regulación, bajar tu ritmo obliga al otro a bajar el suyo para escucharte."
              },
              {
                label: "Reconocer la emoción sin validar el abuso",
                detail: "Nombra lo que ves con serenidad: 'Veo que este retraso te frustra mucho y entiendo que el plazo te preocupa'.",
                cue: "Validar la emoción del otro no significa aceptar gritos ni asumir culpas que no son tuyas."
              },
              {
                label: "Pactar foco técnico o pausa acotada",
                detail: "Si el tono se estabiliza, reconduce: 'Veamos qué ajustamos hoy'. Si continúa el ataque, frena: 'Prefiero parar 20 minutos y retomarlo centrados en el proyecto'."
              }
            ]}
          />
          <EditorialTemplateCard
            title="Frases de rescate ante sarcasmo, interrupciones o correos en caliente"
            category="Desescalada"
            accentColor="indigo"
            template={`ANTE SARCASMO O IRONÍA EN REUNIÓN:
"No termino de captar el punto técnico detrás de ese comentario; ¿te refieres al plazo de entrega o al alcance del informe?"

PARA FRENAR ATAQUES PERSONALES EN DIRECTO:
"Hagamos una pausa de 5 minutos y retomamos centrados en opciones concretas para sacar esto adelante."

PARA DESACTIVAR UN CORREO LARGO LLENO DE REPROCHES:
"Gracias por escribir tu punto de vista. Como hay varios matices importantes, prefiero verlo 10 minutos mañana por voz a las 10:00 para alinearnos bien."`}
            usageTip="El texto escrito carece de tono vocal y amplifica la hostilidad percibida: pasa siempre a voz o reunión breve cuando un hilo supere dos intercambios tensos."
          />
          <MythVsEvidenceCard
            title="Contestar correos largos cargados de reproches intentando ganar punto por punto en caliente"
            myth="Escribir una respuesta de ocho párrafos a las 22:30 rebatiendo cada frase con citas y copias ocultas a superiores."
            consequence="El texto escrito deja huella permanente, dispara la escalada y convierte un desacuerdo resoluble en un conflicto político."
            evidence="Deja enfriar el impulso, responde en dos líneas reconociendo la recepción y propón una llamada breve de 10 minutos al día siguiente."
            explanation="La voz humana y el ritmo calmado resuelven en diez minutos lo que un hilo de correos empeora durante semanas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Elige y memoriza una única frase de freno elegante para usar la próxima vez que una conversación derive hacia ataques personales o sarcasmo.",
              "Ensáyala dos veces en voz alta con tono pausado para que salga con naturalidad bajo presión."
            ]}
            solutionText={`Frase de freno recomendada:\n"Valoro que resolvamos esto bien; si te parece, bajamos un momento el ritmo para revisar los hechos concretos, o hacemos una pausa de 15 minutos y lo retomamos con calma."`}
            solutionExplanation="Tener la frase preparada en frío evita quedar bloqueado o responder con agresividad en caliente."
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
            En equipos híbridos y remotos, buena parte de la fatiga diaria no proviene del trabajo en sí, sino de mensajes incompletos que disparan cinco rondas de aclaraciones ("¿qué archivo es el definitivo?", "¿para cuándo lo necesitas?", "¿tengo que aprobarlo yo o solo informas?"). Dominar la <strong>comunicación asíncrona</strong> significa asumir la responsabilidad de entregar en un solo bloque todo lo que el receptor necesita para decidir o actuar sin interrupciones.
          </p>
          <p>
            Un correo o mensaje de chat autosuficiente incluye cuatro elementos limpios: asunto o apertura etiquetada (<code>[ACCIÓN]</code>, <code>[DECISIÓN]</code> o <code>[INFO]</code>), petición principal con fecha y hora exacta en la primera línea, contexto resumido en <strong>≤ 3 viñetas</strong> con el enlace directo al documento y una <strong>regla por defecto</strong> ("si no recibo ajustes antes del jueves a las 12:00, avanzo con la opción B") que impide que los proyectos queden congelados por silencio.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Canal</th>
                  <th className="p-3.5">Cuándo elegirlo</th>
                  <th className="p-3.5">Regla de higiene</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Chat (Slack / Teams)</td><td className="p-3.5">Consultas breves, coordinación del día o bloqueos rápidos</td><td className="p-3.5">Saludo + petición + contexto + plazo en un único mensaje</td></tr>
                <tr><td className="p-3.5 font-bold">Correo electrónico</td><td className="p-3.5">Decisiones formales, acuerdos externos o resúmenes con anexos</td><td className="p-3.5">Asunto con etiqueta, conclusión arriba y ≤ 3 viñetas</td></tr>
                <tr><td className="p-3.5 font-bold">Llamada / Voz (10 min)</td><td className="p-3.5">Malentendidos, temas delicados o debates con ≥ 3 idas y vueltas</td><td className="p-3.5">Cerrar siempre resumiendo el acuerdo por escrito en 3 líneas</td></tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Principio 'No Hello': respeto por el foco en chats de trabajo"
            context="Necesitas que Laura revise y apruebe un texto antes de las 16:00 de hoy."
            beforeLabel="Mensaje fragmentado (interrumpe 3 veces)"
            beforeText={`10:02 — "Hola Laura"\n(silencio 15 minutos mientras Laura para lo que hacía)\n10:18 — "¿Tienes un minuto?"\n10:25 — "Es para ver si me puedes aprobar un texto que tenemos que mandar hoy"`}
            afterLabel="Mensaje asíncrono completo en un solo bloque"
            afterText={`"¡Hola Laura! ¿Puedes confirmarme hoy antes de las 16:00 si aprobamos el texto de la campaña (enlace adjunto) para programarlo?\n• Cambiamos el titular y añadimos la fecha límite.\n• Si no ves ajustes antes de las 16:00, lo dejo listo para envío."`}
            whyItWorks="Es igual de cordial que el saludo suelto, pero permite a Laura priorizar, revisar el enlace cuando le venga bien y responder en una sola interacción."
            accentColor="indigo"
          />
          <MythVsEvidenceCard
            title="Enviar en chat solo 'Hola' y esperar respuesta antes de explicar el motivo"
            myth="Creer que escribir el saludo y la pregunta en el mismo mensaje resulta seco o maleducado."
            consequence="Obligas a tu compañera a interrumpir su concentración varias veces sin darle información para saber si es urgente o puede esperar dos horas."
            evidence="Combina un saludo cálido con la petición exacta, el enlace y el plazo dentro del mismo bloque."
            explanation="En trabajo digital, ahorrar tiempo y contexto al otro es la forma más práctica de cortesía."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Aplica el formato [ACCIÓN / DECISIÓN] + primera línea con plazo + máximo 3 viñetas + cierre por defecto en los próximos tres correos que envíes hoy."
            ]}
            solutionText={`Asunto: [DECISIÓN] Aprobar proveedor de impresión — antes de jueves 13:00\n\nHola equipo:\nPropongo aprobar al proveedor B (1.200 €) para cerrar la tirada antes del lunes.\n• Proveedor A: 1.900 €, entrega en 7 días.\n• Proveedor B: 1.200 €, prueba de color incluida, entrega en 4 días.\n• Enlace a presupuestos comparados: [enlace].\n\nSi no recibo cambios antes del jueves a las 13:00, confirmo con el proveedor B.`}
            solutionExplanation="Las listas cortas con cierre por defecto se leen tres veces más rápido en móvil y duplican la tasa de respuesta a tiempo."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-11" accentColor="indigo" objective="Redactar mensajes asíncronos autosuficientes que eviten rondas innecesarias." />

          {/* CAP 12 */}
          <h2 id="reuniones-con-acuerdos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600 shrink-0" /> 12. Reuniones breves con propósito: agenda mínima y registro de acuerdos
          </h2>
          <p>
            Gran parte de las reuniones fracasan antes de empezar porque se convocan para leer en voz alta actualizaciones de estado que cabrían en cinco líneas escritas. Una reunión síncrona es un recurso caro —juntar a cinco personas una hora consume cinco horas de trabajo— y solo se justifica para tomar decisiones complejas, destrabar conflictos o alinear un proyecto nuevo.
          </p>
          <p>
            La diferencia entre una llamada dispersa y una reunión productiva está en los dos extremos: enviar una <strong>agenda mínima de ≤ 3 puntos</strong> antes de la cita y reservar los <strong>últimos 5 minutos</strong> para leer en voz alta cada <strong>acuerdo accionable</strong> con nombre propio y fecha exacta. Quien se encarga de resumir esos tres acuerdos al final suele convertirse en referencia de claridad dentro de cualquier equipo.
          </p>
          <InteractiveChecklistCard
            storageKey="comunicacion-reunion-acuerdos"
            title="Auditoría rápida de reunión útil (antes, durante y cierre)"
            subtitle="Marca cada punto antes de convocar o cerrar tu próxima llamada de equipo"
            accentColor="indigo"
            items={[
              {
                id: "filtro-asincrono",
                label: "Comprobar si puede resolverse con un mensaje escrito o audio de 2 minutos",
                detail: "Si solo es para informar avances sin debate, cancela la llamada y envía un resumen asíncrono.",
                tag: "Antes"
              },
              {
                id: "agenda-3-puntos",
                label: "Definir agenda escrita con máximo 3 puntos de decisión",
                detail: "Envía el objetivo y cualquier documento previo con al menos 2 horas de antelación.",
                tag: "Antes"
              },
              {
                id: "invitados-minimos",
                label: "Invitar solo a quienes deciden o aportan información clave",
                detail: "El resto puede recibir el acta breve al terminar sin perder 45 minutos de foco.",
                tag: "Antes"
              },
              {
                id: "estacionamiento-temas",
                label: "Aparcar temas fuera de agenda para proteger el horario",
                detail: "Anota desvíos interesantes en un bloque aparte en lugar de alargar la llamada.",
                tag: "Durante"
              },
              {
                id: "cierre-dueno-fecha",
                label: "Reservar los últimos 5 minutos para Quién / Qué / Cuándo",
                detail: "Lee los acuerdos en voz alta y publícalos en el chat compartido al colgar.",
                tag: "Cierre"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Terminar una hora de llamada diciendo 'bueno, entonces vamos viendo'"
            myth={`"Genial equipo, muy buena charla, quedamos todos en revisarlo esta semana."`}
            consequence="Cuando el responsable es 'todos', en la práctica no es nadie: la semana siguiente el problema sigue intacto y hay que convocar otra reunión igual."
            evidence={`Cierra con nombres y fechas verificables: "Carlos sube costes el miércoles a las 11:00; Marta revisa el jueves a las 13:00. ¿Todos conformes?"`}
            explanation="Tres minutos de cierre explícito salvan el valor completo de toda la reunión."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "En tu próxima reunión de equipo o con un cliente, ofrécete a escribir en el chat durante los últimos 3 minutos el resumen de acuerdos.",
              "Utiliza exactamente tres columnas o campos: Acción concreta / Responsable único / Fecha y hora límite."
            ]}
            solutionText={`Acta mínima pegada en el chat al cerrar:\n• Actualizar tabla de tarifas → Carlos → Miércoles 11:00\n• Validar borrador legal → Marta → Jueves 13:00\n• Enviar propuesta final al cliente → Lucía → Viernes 10:00`}
            solutionExplanation="Hacer visibles los acuerdos al momento elimina trabajo duplicado y malentendidos posteriores."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-12" accentColor="indigo" objective="Convertir reuniones dispersas en decisiones claras con responsable y fecha." />

          {/* CAP 13 */}
          <h2 id="oratoria-sin-panico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-indigo-600 shrink-0" /> 13. Hablar en público y presentaciones sin bloqueo ni lectura robótica
          </h2>
          <p>
            Sentir adrenalina antes de hablar frente a un grupo es una respuesta fisiológica normal que experimentan incluso ponentes con décadas de escenario. El bloqueo no suele aparecer por falta de conocimiento, sino por intentar memorizar un guion palabra por palabra: en cuanto olvidas un conector, toda la cadena se cae y te quedas en blanco.
          </p>
          <p>
            La alternativa sólida es estructurar tu intervención en <strong>tres bloques lógicos</strong>: una apertura de 45 segundos que plantee un problema real o dato relevante, un centro con <strong>≤ 3 ideas pilar</strong> apoyadas en un ejemplo concreto cada una, y un cierre de 30 segundos que repita la tesis y marque el paso siguiente. Diseña cada diapositiva como apoyo visual —un titular claro y una cifra o esquema limpio— para que el público te escuche a ti en lugar de pelearse con párrafos diminutos en pantalla.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-800 font-bold">
                <tr>
                  <th className="p-3.5">Tramo de la charla</th>
                  <th className="p-3.5">Objetivo</th>
                  <th className="p-3.5">Regla práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-3.5 font-bold">Apertura (45 s)</td><td className="p-3.5">Captar relevancia real</td><td className="p-3.5">Empezar con problema concreto, pregunta directa o dato verificable</td></tr>
                <tr><td className="p-3.5 font-bold">Centro (3 pilares)</td><td className="p-3.5">Entregar argumentos claros</td><td className="p-3.5">Máximo 3 bloques con 1 ejemplo cotidiano cada uno</td></tr>
                <tr><td className="p-3.5 font-bold">Cierre (30 s)</td><td className="p-3.5">Acción memorable</td><td className="p-3.5">Repetir la idea principal + petición o siguiente paso concreto</td></tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Protocolo de rescate si te quedas en blanco en directo"
            subtitle="Tres movimientos naturales que te devuelven el hilo sin perder aplomo frente a la sala"
            duration="5–8 segundos"
            intensity="En vivo"
            accentColor="indigo"
            steps={[
              {
                label: "No pedir disculpas nerviosas; hacer una pausa física natural",
                detail: "Bebe un sorbo de agua o respira despacio mirando al público. Eso te regala 3 segundos completos que la audiencia percibe como calma.",
                cue: "Decir 'ay, perdón, me he bloqueado' llama la atención sobre algo que nadie había notado."
              },
              {
                label: "Recapitular la última idea dicha",
                detail: "Usa una frase puente: 'Recapitulando este punto...' o 'Lo esencial de lo que acabamos de ver es...'.",
                cue: "Repetir el final del bloque anterior suele reactivar automáticamente la transición al siguiente."
              },
              {
                label: "Mirar tu tarjeta de 4 palabras clave y continuar",
                detail: "Consulta brevemente tu esquema de pilares (nunca un texto entero) y avanza con tranquilidad hacia el siguiente ejemplo."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Llenar diapositivas con 90 palabras y leerlas de espaldas al público"
            myth="Escribir todo tu discurso en las diapositivas 'por si me olvido de algo' y leerlo en voz alta mirando la proyección."
            consequence="El público lee el doble de rápido de lo que hablas; a los cinco segundos ya terminó la diapositiva y dejó de escucharte."
            evidence="Coloca 1 titular con la conclusión y 1 gráfico o dato limpio por diapositiva; deja las notas de respaldo en tu tarjeta de ponente."
            explanation="La pantalla refuerza visualmente tus puntos; nunca debe competir contra tu voz."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Prepara una tarjeta de guion para una charla de 3 minutos anotando únicamente: primera frase literal + 3 palabras clave de pilares + frase final.",
              "Ensáyala de pie en voz alta dos veces cronometrando el tiempo sin leer párrafos completos."
            ]}
            solutionText={`Ejemplo de tarjeta de 3 minutos:\n• Apertura literal: "El año pasado perdimos 14 horas al mes en reuniones sin cierre escrito."\n• Pilares: 1) Filtro asíncrono — 2) Agenda de 3 puntos — 3) Acta de 5 min.\n• Cierre literal: "Esta semana probad el acta de 3 líneas en vuestra próxima llamada y medid cuánto tiempo ahorráis."`}
            solutionExplanation="Ensayar en voz alta de pie detecta al instante frases largas donde te quedas sin aire."
          />
          <ChapterCompleteButton guideSlug="comunicacion-efectiva" chapterId="com-13" accentColor="indigo" objective="Estructurar presentaciones memorables por pilares con control ante bloqueos." />

          {/* CAP 14 */}
          <h2 id="persuasion-etica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-indigo-600 shrink-0" /> 14. Persuasión ética frente a manipulación y presión social sutil
          </h2>
          <p>
            Persuadir honestamente permite que buenas ideas consigan recursos, que un equipo adopte una mejora útil o que un cliente comprenda el valor real de tu servicio. Manipular, en cambio, explota prisa inventada, culpa o información sesgada para arrancar un sí del que la otra persona se arrepentirá mañana. Conocer las palancas clásicas descritas por Robert Cialdini —reciprocidad, prueba social, coherencia, autoridad verificable y escasez real— cumple una doble función: comunicar con más claridad y detectar enseguida cuando alguien intenta presionarte.
          </p>
          <p>
            Una de las herramientas más respetadas en persuasión madura es el <strong>Steelmanning</strong> combinado con transparencia sobre riesgos. En lugar de caricaturizar las dudas de tu interlocutor o fingir que tu propuesta carece de desventajas, expones con fidelidad la objeción más fuerte que podría tener y muestras cómo planeas mitigar los costes reales. Esa honestidad proactiva desarma resistencias y construye una confianza difícil de romper.
          </p>
          <ScenarioCompareCard
            title="Persuasión ética transparente vs. Manipulación por presión"
            subtitle="Cómo evaluar una propuesta propia o defenderte de una oferta comercial agresiva"
            accentColor="indigo"
            scenarios={[
              {
                label: "Presión manipuladora",
                badge: "Señal de alerta",
                tone: "rose",
                metrics: [
                  { label: "Plazo", value: "Exige firmar 'ahora mismo'" },
                  { label: "Riesgos", value: "Ocultados o minimizados" },
                  { label: "Condiciones", value: "Solo de palabra, sin escrito" }
                ],
                summary: "Regla de escudo: si te impiden consultar 24 horas o leer las condiciones por escrito, la respuesta segura es no."
              },
              {
                label: "Persuasión ética",
                badge: "Confianza duradera",
                tone: "emerald",
                metrics: [
                  { label: "Plazo", value: "Real y verificable" },
                  { label: "Riesgos", value: "Expuestos + plan de mitigación" },
                  { label: "Pruebas", value: "Casos concretos + Steelmanning" }
                ],
                summary: "Ayuda a la otra persona a tomar una decisión informada que seguirá considerando buena seis meses después."
              }
            ]}
            takeaway="La persuasión legítima resiste el paso de 24 horas de reflexión; la manipulación depende de que no pienses con calma."
          />
          <MythVsEvidenceCard
            title="Prometer resultados garantizados o esconder desventajas conocidas al defender una propuesta"
            myth={`"Este cambio no tiene ningún riesgo, ningún coste de adaptación ni ningún fallo posible; confía en mí."`}
            consequence="Al aparecer el primer tropiezo lógico de implantación, pierdes toda tu credibilidad porque prometiste perfección irreal."
            evidence="Incluye un apartado breve de 'Riesgos conocidos y cómo los mitigamos' junto a tus pruebas reales."
            explanation="Reconocer limitaciones con transparencia transmite rigor ejecutivo y te diferencia inmediatamente de vendedores poco serios."
            source="Robert Cialdini — Influence: The Psychology of Persuasion"
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "En tu próxima recomendación laboral o propuesta comercial, añade explícitamente un bloque de 3 líneas titulado 'Limitaciones conocidas y plan de mitigación'."
            ]}
            solutionText={`Ejemplo práctico:\n"Limitación conocida: migrar la herramienta implicará 2 días de curva de aprendizaje para el equipo de soporte.\nMitigación: realizaremos el cambio un martes fuera de pico de ventas, con guía rápida en vídeo de 4 minutos y soporte dedicado durante 48 horas."`}
            solutionExplanation="Adelantarte con honestidad a las objeciones más probables genera confianza inmediata y acelera la aprobación."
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
            Comunicar mejor no se aprende leyendo teoría una sola noche, sino instalando una micro-habilidad por semana dentro de tus conversaciones reales. Intentar vigilar simultáneamente postura, pausas, preguntas abiertas, SBI y BATNA durante la misma llamada provoca sobrecarga mental y te hace sonar rígido.
          </p>
          <p>
            El plan siguiente divide el entrenamiento en cuatro bloques progresivos de siete días. Cada semana enfocas tu atención en un único hábito observable y dedicas cinco minutos el domingo a revisar qué conversación salió más fluida gracias a ese ajuste. Al final del mes, las mejoras se habrán integrado sin necesidad de mirar notas.
          </p>
          <InteractiveChecklistCard
            storageKey="comunicacion-plan-30-dias"
            title="Plan práctico de 30 días en conversaciones reales"
            subtitle="Avanza semana a semana marcando cada hábito cuando lo hayas ensayado en situaciones cotidianas"
            accentColor="indigo"
            items={[
              {
                id: "sem1-escucha",
                label: "Semana 1 — Escucha Nivel 5 sin interrumpir",
                detail: "Retira pantallas en tus charlas clave, espera 1 segundo tras cada turno y aplica al menos 1 parafraseo de verificación al día.",
                tag: "Semana 1"
              },
              {
                id: "sem2-bluf",
                label: "Semana 2 — Pirámide invertida y mensajes asíncronos completos",
                detail: "Reescribe la primera frase de tus correos importantes colocando petición + plazo + máximo 3 viñetas (cero 'Hola' sueltos).",
                tag: "Semana 2"
              },
              {
                id: "sem3-sbi-limites",
                label: "Semana 3 — Feedback SBI y límites asertivos sin excusas",
                detail: "Entrega 2 reconocimientos específicos con SBI y practica al menos 1 límite claro usando prioridad o alternativa acotada.",
                tag: "Semana 3"
              },
              {
                id: "sem4-desescalada-actas",
                label: "Semana 4 — Reuniones con cierre y desescalada serena",
                detail: "Cierra cada reunión que conduzcas con Quién / Qué / Cuándo y aplica preguntas con '¿Qué?' o '¿Cómo?' ante cualquier desacuerdo.",
                tag: "Semana 4"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Intentar vigilar postura, pausas, preguntas, SBI y BATNA todos a la vez desde mañana"
            myth="Llevar diez reglas mentales activas durante una misma reunión para 'comunicar perfecto desde el día uno'."
            consequence="Al observarte demasiado a ti mismo, pierdes presencia real y dejas de escuchar lo que te está diciendo la otra persona."
            evidence="Elige un único foco semanal hasta volverlo automático y pasa al siguiente solo cuando ya te salga con naturalidad."
            explanation="Una habilidad entrenada deliberadamente por semana construye fluidez auténtica y sostenible."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Elige hoy tu foco de la Semana 1 y anota en tu calendario un recordatorio de 5 minutos para el domingo donde evalúes una conversación concreta."
            ]}
            solutionText={`Nota de revisión del domingo:\n• Conversación elegida: revisión semanal del miércoles.\n• Qué funcionó: parafrasear la objeción antes de responder redujo la tensión en 2 minutos.\n• Qué ajustar la próxima semana: aplicar pirámide invertida al correo de seguimiento.`}
            solutionExplanation="Pequeñas revisiones semanales consolidan el progreso sin esfuerzo teatral."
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
            <Wrench className="w-8 h-8 text-indigo-600 shrink-0" /> 6 Guiones y Plantillas de Comunicación Efectiva
          </h2>
          <p className="text-slate-600 mb-8">
            Hojas de trabajo y guiones listos para copiar y adaptar en tus conversaciones difíciles, correos asíncronos, sesiones de feedback, negociaciones y reuniones semanales.
          </p>

          <EditorialTemplateCard
            title="1. Guion CNV (OFNR) para conversaciones incómodas"
            category="Nivel: Principiante"
            accentColor="indigo"
            template={`PROPÓSITO COMÚN (opcional para abrir con seguridad):
"Quiero que encontremos una forma cómoda de trabajar en [proyecto/tema] sin roces innecesarios."

OBSERVACIÓN (hecho concreto, sin 'siempre/nunca'):
"Cuando [describe el hecho observable con fecha u horario exacto]..."

SENTIMIENTO + NECESIDAD:
"...me siento [preocupado / saturado / frustrado] porque necesito [previsibilidad / claridad / margen de revisión]."

PETICIÓN CONCRETA (afirmativa y negociable):
"¿Podrías [acción específica y realizable] a partir de [cuándo]? ¿Cómo lo ves tú?"`}
            usageTip="Léele el borrador en voz alta antes de hablar para comprobar que suena natural y cercano a tu forma habitual de expresarte."
          />

          <EditorialTemplateCard
            title="2. Plantilla de correo asíncrono autosuficiente"
            category="Nivel: Principiante"
            accentColor="indigo"
            template={`ASUNTO: [DECISIÓN / ACCIÓN] [Tema claro] — antes del [día y hora]

Hola [Nombre]:

[CONCLUSIÓN O PETICIÓN EN LA PRIMERA LÍNEA]
Propongo [acción concreta / aprobar opción B por X €] para [objetivo principal].

CONTEXTO CLAVE (máximo 3 viñetas):
• Opción A: [coste, plazo o ventaja principal].
• Opción B (recomendada): [coste, plazo y motivo clave].
• Documento de respaldo: [enlace directo].

CIERRE POR DEFECTO:
Si no recibo ajustes antes del [día a las HH:MM], avanzo con la opción B para mantener el calendario.

Un saludo,
[Tu nombre]`}
            usageTip="El cierre por defecto evita bloqueos innecesarios cuando alguien olvida confirmar una decisión menor."
          />

          <EditorialTemplateCard
            title="3. Hoja de feedback SBI (positivo y correctivo sin juicios)"
            category="Nivel: Intermedio"
            accentColor="indigo"
            template={`CHEQUEO PREVIO (eliminar palabras prohibidas):
¿Hay algún 'siempre', 'nunca', 'vago', 'desastre' o juicio de personalidad? → Si aparece, sustituir por hecho observable.

ESTRUCTURA SBI:
• Situación (cuándo y dónde): "En [reunión / entrega / llamada] del [día y hora]..."
• Comportamiento (qué hizo o dijo): "...noté que [conducta concreta observable]."
• Impacto (efecto real en proyecto/equipo/cliente): "El impacto fue que [consecuencia verificable]."

CIERRE SEGÚN TIPO:
• Si es reconocimiento: "Gracias por hacerlo así; marcó una diferencia real en el resultado."
• Si es corrección (en privado y ≤ 48 h): "¿Cómo lo viste tú y qué podemos ajustar para la próxima vez?"`}
            usageTip="Equilibra tu cultura de equipo dando al menos tres reconocimientos SBI específicos por cada corrección."
          />

          <EditorialTemplateCard
            title="4. Ficha de preparación para negociación Harvard"
            category="Nivel: Intermedio"
            accentColor="indigo"
            template={`TEMA A NEGOCIAR: [Salario / Tarifa / Alquiler / Plazo]

1. INTERESES EN JUEGO
• Lo que más importa para mí: [ej. margen estable, horario flexible, continuidad]
• Lo que más importa para la otra parte: [ej. reducir riesgo, cumplir presupuesto, rapidez]

2. REFERENCIAS OBJETIVAS
• Datos de mercado / tarifas comparables / métricas logradas: [listar 2–3 pruebas]

3. RANGOS Y BATNA
• Objetivo ideal: [propuesta inicial ambiciosa pero defendible]
• Punto mínimo aceptable: [límite inferior]
• Mi BATNA (qué haré si no hay acuerdo): [alternativa real concreta]

4. CONCESIONES INTERCAMBIABLES (dar solo si recibo algo a cambio)
• Puedo ofrecer: [ej. entrega en 48 h, informe quincenal, compromiso trimestral]
• A cambio pediría: [ej. pago anticipado, recorte de alcance, tarifa íntegra]`}
            usageTip="Revisa tu BATNA justo antes de entrar a la sala: reduce los nervios y evita concesiones impulsivas."
          />

          <EditorialTemplateCard
            title="5. Filtro previo de reuniones y acta mínima de cierre"
            category="Nivel: Intermedio"
            accentColor="indigo"
            template={`FILTRO ANTES DE CONVOCAR:
1. ¿Requiere debate complejo o decisión entre varias personas?
   → No: cancelar reunión y enviar resumen escrito de 4 líneas.
2. ¿Tiene agenda escrita de ≤ 3 puntos y duración ≤ 45 minutos?
   → No: definir agenda antes de enviar la invitación.

ACTA MÍNIMA DE CIERRE (copiar en el chat en los últimos 3 minutos):
Reunión: [Nombre] — [Fecha]
Decisiones cerradas:
1. [Decisión tomada]
2. [Decisión tomada]

Próximos pasos (Quién / Qué / Cuándo):
• [Responsable 1] → [Acción exacta] → [Fecha y hora]
• [Responsable 2] → [Acción exacta] → [Fecha y hora]`}
            usageTip="Si una reunión recurrente lleva dos semanas sin decisiones nuevas, pásala a formato escrito quincenal."
          />

          <EditorialTemplateCard
            title="6. Matriz de límites asertivos ante peticiones urgentes"
            category="Nivel: Intermedio-Avanzado"
            accentColor="indigo"
            template={`CASO A — ES TU PRIORIDAD, PERO TU AGENDA ESTÁ SATURADA:
"Puedo tomar esto hoy si aplazamos [tarea B] al [jueves por la mañana]. ¿Confirmamos ese intercambio?"

CASO B — NO ES TU PRIORIDAD Y ESTÁS AL LÍMITE DE CAPACIDAD:
"Esta semana tengo la capacidad cubierta con [entregable comprometido]. Podría revisarlo a partir del próximo lunes o ayudarte 15 minutos mañana a orientarlo."

CASO C — PETICIÓN FUERA DE HORARIO NO CRÍTICA:
"Recibido. Lo anoto como primer punto para mañana a las 09:00 y te confirmo avance antes del mediodía."

CASO D — INSISTENCIA REPETIDA (DISCO RAYADO):
"Comprendo que necesitas sacarlo pronto y, como te comentaba, hoy no puedo asumirlo; mañana a las 10:00 sí tengo hueco."`}
            usageTip="Guarda estas cuatro respuestas en tus notas rápidas para no ceder por inercia cuando lleguen urgencias al final del día."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-indigo-600 shrink-0" /> Glosario de Comunicación Efectiva (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="indigo" />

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

        <AuthorBox datePublished="2026-03-26" dateReviewed="2026-12-07" />
        <RelatedGuides currentSlug="comunicacion-efectiva" category="crecimiento" />
      </main>
    </div>
  );
}
