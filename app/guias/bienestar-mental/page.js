import Link from 'next/link';
import Image from 'next/image';
import {
  Heart, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Brain, Zap,
  HelpCircle, ArrowRight, Layers, Shield, Activity, Search, Users, Moon
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Guía de Bienestar Mental: Estrés, Resiliencia, Hábitos y Salud Psicológica (2026)",
  description: "Manual educativo en 18 capítulos sobre bienestar psicológico basado en evidencia: amígdala y corteza prefrontal, psiconeuroinmunología, regulación vagal, marco ACT para ansiedad, resiliencia, partes internas, BDNF, apego, herramientas digitales, atención, sentido vital, descanso, psiquiatría clínica, meditación, autoconocimiento, límites, variabilidad cardíaca y cuidado continuo.",
  openGraph: {
    title: "Guía de Bienestar Mental: Estrés, Resiliencia, Hábitos y Salud Psicológica (2026)",
    description: "Herramientas psicológicas claras para regular el estrés cotidiano, reconocer señales de alerta clínica y construir hábitos protectores duraderos.",
    url: "https://aldiadetodo.com/guias/bienestar-mental",
    type: "article",
    images: [{ url: '/images/guias/bienestar.png' }]
  },
  alternates: { canonical: '/guias/bienestar-mental' },
};

export default function GuiaBienestar() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Guía de Bienestar Mental: Estrés, Resiliencia, Hábitos y Salud Psicológica (2026)',
    description: 'Guía divulgativa de 18 capítulos sobre manejo de estrés, neurobiología básica, ACT, apego, dopamina, sueño, límites saludables y criterios claros para buscar ayuda clínica.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/bienestar-mental',
  };

  const chapters = [
    { id: "01", label: "Neurobiología del Estrés", href: "#biology" },
    { id: "02", label: "Inflamación y Eje Psico-Físico", href: "#pni" },
    { id: "03", label: "Regulación Vagal y Calma", href: "#polyvagal" },
    { id: "04", label: "Ansiedad y Marco ACT", href: "#anxiety" },
    { id: "05", label: "Resiliencia Real", href: "#resilience" },
    { id: "06", label: "Diálogo Interno y Partes (IFS)", href: "#ifs" },
    { id: "07", label: "Neuroplasticidad y BDNF", href: "#longevity" },
    { id: "08", label: "Apego y Seguridad Relacional", href: "#attachment" },
    { id: "09", label: "IA y Higiene Cognitiva", href: "#ai" },
    { id: "10", label: "Dopamina y Atención Sana", href: "#dopamine" },
    { id: "11", label: "Sentido Vital (Logoterapia)", href: "#meaning" },
    { id: "12", label: "Sueño como Escudo Emocional", href: "#sleep" },
    { id: "13", label: "Psiquiatría Clínica y Ensayos", href: "#pharma" },
    { id: "14", label: "Atención Plena y Meditación", href: "#meditation" },
    { id: "15", label: "Autoconocimiento y Sombra", href: "#shadow" },
    { id: "16", label: "Relaciones Honestas y Límites", href: "#relationships" },
    { id: "17", label: "Biomarcadores Cotidianos (HRV)", href: "#biomarkers" },
    { id: "18", label: "Cuidado Continuo Sostenible", href: "#manifesto" },
  ];

  const faqs = [
    {
      q: "¿Cuál es la diferencia entre estrés puntual normal y un problema que requiere consulta médica?",
      a: "El estrés agudo sube ante un examen o entrega puntual y cede cuando descansas o termina el evento. Debes consultar con un médico o psicólogo clínico cuando el malestar, insomnio, ataques de pánico, apatía intensa o desesperanza persisten más de dos o tres semanas interfiriendo en trabajo, descanso o vínculos."
    },
    {
      q: "¿Puede un chatbot de IA sustituir a un psicólogo o terapeuta humano?",
      a: "No. Una herramienta conversacional puede servir puntualmente para ordenar ideas o estructurar un diario de gratitud, pero carece de juicio clínico, responsabilidad profesional, lectura corporal y contención ética ante crisis graves. Nunca sustituye atención terapéutica real."
    },
    {
      q: "¿Qué aporta la Terapia de Aceptación y Compromiso (ACT) frente a intentar 'pensar positivo'?",
      a: "Intentar suprimir pensamientos ansiosos a la fuerza suele provocar efecto rebote. ACT enseña defusión cognitiva —observar un pensamiento como una frase pasajera de la mente en lugar de una orden o verdad absoluta— mientras eliges acciones guiadas por tus valores."
    },
    {
      q: "¿Es peligroso experimentar por cuenta propia con sustancias psicoactivas basándose en noticias científicas?",
      a: "Sí. Aunque existen ensayos clínicos hospitalarios controlados sobre ciertas moléculas para trastornos resistentes bajo estricta supervisión médica, los resultados en laboratorio no justifican automedicarse con sustancias no reguladas que pueden desencadenar episodios psicóticos, interacciones graves o toxicidad cardíaca."
    },
    {
      q: "¿Cómo empiezo a meditar si cada vez que cierro los ojos mi cabeza no para de pensar?",
      a: "Que la mente divague es exactamente el funcionamiento normal del cerebro, no un fracaso al meditar. El ejercicio consiste simplemente en notar que te fuiste tras un pensamiento y volver suavemente a sentir la respiración durante cinco minutos al día, igual que hacer una repetición en el gimnasio."
    },
    {
      q: "¿Qué es el 'ayuno de dopamina' bien entendido sin exageraciones?",
      a: "No consiste en eliminar la dopamina biológica (imposible y peligroso), sino en reducir estímulos artificiales rápidos continuos —scroll infinito nocturno, notificaciones constantes— para recuperar disfrute tranquilo en lectura, conversación presencial o paseos."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-indigo-50 to-white py-24 border-b border-indigo-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-700 hover:text-indigo-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-indigo-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-indigo-200 rotate-3 border-4 border-white">
              <Heart className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Guía de <span className="text-indigo-600">Bienestar Mental</span>
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Brain className="w-4 h-4 text-indigo-500" /> Salud Psicológica (18 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-indigo-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Guía de Bienestar Mental" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/bienestar.png" alt="Guía de Bienestar Mental" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <strong>Aviso informativo importante:</strong> Esta guía ofrece herramientas educativas de bienestar emocional y prevención cotidiana. No sustituye evaluación ni tratamiento médico o psicoterapéutico. Si experimentas tristeza profunda persistente, crisis de ansiedad o pensamientos de autolesión, acude de inmediato a un profesional de la salud o a los servicios de atención y emergencia de tu país.
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-indigo-500 pl-8 bg-indigo-50 py-8 rounded-r-3xl pr-6">
            Cuidar la salud mental no consiste en blindarse contra todo dolor humano ni vivir en calma artificial constante, sino en construir bases físicas estables, regulación flexible del estrés y relaciones seguras donde pedir ayuda a tiempo.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Gran parte de la cultura actual oscila entre dos extremos dañinos: ignorar el agotamiento hasta colapsar o patologizar cada incomodidad normal buscando soluciones milagrosas en una semana. En estos 18 capítulos integramos psicología clínica moderna, hábitos fisiológicos básicos (sueño, movimiento, luz, descanso digital) y límites relacionales con un enfoque claro, honesto y respetuoso con la ciencia médica.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-indigo-400" /> Currículo de Bienestar Mental (18 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-indigo-500/30">
                    <span className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-indigo-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="biology" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600" /> 1. Neurobiología del Estrés: Amígdala y Regulación Top-Down
          </h2>
          <p>
            Cuando percibimos peligro o rechazo, la amígdala activa respuestas autonómicas rápidas de alerta antes de que la corteza prefrontal evalúe el contexto completo. Entender esta mecánica biológica quita culpa innecesaria: no eres débil por sentir taquicardia o bloqueo ante presión repentina; estás experimentando un sistema ancestral diseñado para reaccionar ante amenazas físicas. La recuperación comienza bajando la activación fisiológica mediante respiración lenta, movimiento suave o pausa temporal antes de tomar decisiones relevantes.
          </p>
          <p>
            Diferenciar activación corporal de peligro objetivo resulta clave para no tomar decisiones irreversibles en medio de un pico agudo de estrés: enviar una respuesta impulsiva por correo o abandonar un compromiso importante mientras el pulso sigue acelerado suele empeorar la situación. Esperar veinte minutos tras descargar tensión física devuelve capacidad reflexiva y perspectiva mucho más serena.
          </p>

          <h2 id="pni" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600" /> 2. Psiconeuroinmunología: Mente, Inflamación y Cuerpo
          </h2>
          <p>
            La mente no flota desconectada del cuerpo. La psiconeuroinmunología estudia cómo el estrés crónico no resuelto eleva de forma sostenida mediadores inflamatorios y cortisol, alterando calidad del sueño, digestión y energía percibida; y al revés, cómo infecciones, déficit nutricionales (como anemia o hipotiroidismo) o apnea del sueño producen síntomas indistinguibles de cansancio emocional o tristeza. Por eso una evaluación médica de cabecera es un primer paso inteligente ante fatiga anímica prolongada.
          </p>
          <p>
            Analíticas básicas solicitadas por medicina general —ferritina, vitamina B12, vitamina D, función tiroidea y perfil metabólico— permiten descartar causas orgánicas tratables en pocas semanas. Abordar simultáneamente lo físico y lo psicológico evita atribuir exclusivamente a falta de actitud problemas que en realidad responden a carencias fisiológicas concretas o trastornos del descanso no diagnosticados.
          </p>

          <h2 id="polyvagal" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-indigo-600" /> 3. Regulación Autonómica y Herramientas Somáticas Sencillas
          </h2>
          <p>
            Cuando el sistema nervioso permanece en hiperactivación (inquietud, irritabilidad) o en colapso por saturación (embotamiento, parálisis), persuadirse racionalmente suele quedarse corto porque la señal viene de abajo hacia arriba. Técnicas simples respaldadas fisiológicamente —como el suspiro cíclico (dos inhalaciones seguidas por la nariz y una exhalación larga por la boca durante 3–5 minutos), caminar quince minutos al aire libre o el contacto con agua fresca en el rostro— envían señales mecánicas directas de desaceleración cardíaca.
          </p>
          <p>
            Practicar estas micro-regulaciones en días tranquilos, antes de atravesar crisis fuertes, automatiza la respuesta cuando realmente la necesitas. Bastan tres minutos sentado con los pies firmes en el suelo orientando la atención a sensaciones físicas neutras (peso de la silla, temperatura ambiente, ritmo respiratorio) para interrumpir bucles de tensión antes de que escalen.
          </p>

          <h2 id="anxiety" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-indigo-600" /> 4. Ansiedad y Marco ACT: Defusión Cognitiva Práctica
          </h2>
          <p>
            La Terapia de Aceptación y Compromiso (ACT) ofrece un giro liberador frente a la lucha interna agotadora: el malestar se multiplica cuando tratas un pensamiento angustiante como si fuera un hecho confirmado o un defecto personal. Mediante <strong>defusión cognitiva</strong> cambias de <em>&quot;voy a fracasar y nadie me respetará&quot;</em> a <em>&quot;noto que mi mente está generando la historia catastrófica de que voy a fracasar&quot;</em>. Ese pequeño espacio mental permite elegir tu siguiente paso valioso aunque la incomodidad siga presente un rato.
          </p>
          <p>
            Junto a la defusión, clarificar dos o tres valores personales concretos (cuidado familiar, rigor profesional, honestidad, aprendizaje continuo) brinda brújula estable en jornadas grises. No necesitas esperar a sentir motivación plena para actuar de manera coherente con tus valores; dar un paso pequeño alineado con ellos suele mejorar el estado de ánimo como consecuencia secundaria.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Situación</th>
                  <th>Señal cotidiana manejable</th>
                  <th>Señal para buscar ayuda profesional</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Preocupación y tensión</td>
                  <td>Nervios puntuales antes de examen, cambio o entrega</td>
                  <td>Ataques de pánico, evitación persistente o bloqueo diario &gt;2–3 semanas</td>
                </tr>
                <tr>
                  <td>Estado de ánimo</td>
                  <td>Tristeza comprensible tras disgusto o cansancio puntual</td>
                  <td>Apatía generalizada, culpa paralizante o desesperanza persistente</td>
                </tr>
                <tr>
                  <td>Descanso y hábitos</td>
                  <td>Noche puntual de mal sueño compensada luego</td>
                  <td>Insomnio crónico, uso creciente de alcohol/fármacos para dormir</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="resilience" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600" /> 5. Resiliencia sin Romanticismo: Sostenerse en Crisis
          </h2>
          <p>
            Resiliencia no significa salir ileso ni agradecer las tragedias a la fuerza. Es la capacidad gradual de adaptarse tras golpes difíciles apoyándose en tres factores reales: red humana confiable con quien hablar sin máscaras, rutinas mínimas de cuidado físico durante la tormenta (comer a tus horas, ducharte, salir diez minutos al sol) y flexibilidad para reajustar metas vitales sin destruir tu dignidad personal.
          </p>
          <p>
            Aceptar ayuda práctica en momentos difíciles —pedir a un amigo que acompañe a hacer un trámite, delegar recados domésticos o rebajar temporalmente exigencias académicas y laborales— no demuestra fragilidad sino inteligencia adaptativa. Quien dosifica energía durante una crisis prolongada conserva fuerzas para reconstruir paso a paso cuando pasa la fase aguda.
          </p>

          <h2 id="ifs" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600" /> 6. Diálogo Interno y Comprensión de Partes (Enfoque IFS)
          </h2>
          <p>
            El modelo terapéutico de Sistemas de Familia Interna (IFS) propone observar nuestras reacciones contradictorias con curiosidad amable en lugar de guerra interior: dentro de una misma persona coexisten impulsos protectores perfeccionistas que exigen demasiado para evitar críticas, junto a impulsos evasivos que posponen tareas para proteger del miedo al fallo. Escuchar qué intenta proteger cada voz crítica interna permite dirigir tus actos con mayor calma y menos auto-sabotaje.
          </p>
          <p>
            Practicar esa mirada compasiva reduce notablemente la vergüenza crónica: en lugar de castigarte insultándote cuando fallas un objetivo personal, puedes preguntarte qué parte cansada o asustada intentó compensar en ese momento y ofrecerle límites claros junto a descanso suficiente para responder mejor mañana.
          </p>

          <h2 id="longevity" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600" /> 7. Neuroplasticidad, Movimiento y BDNF Cerebral
          </h2>
          <p>
            El ejercicio aeróbico moderado y el entrenamiento de fuerza regular elevan factores neurotróficos como el <strong>BDNF</strong>, que sostienen plasticidad sináptica en el hipocampo y actúan como amortiguador comprobado contra síntomas leves y moderados de estrés y ánimo bajo. Aprender habilidades nuevas reales (un idioma, instrumento musical o carpintería) también fortalece reservas cognitivas mucho más que pasatiempos pasivos frente a pantallas.
          </p>
          <p>
            Cuando el ánimo está por los suelos, plantear rutinas deportivas heroicas de una hora diaria suele conducir al abandono inmediato por puro agotamiento. Resulta mucho más efectivo comprometerse con un mínimo humilde —diez minutos caminando por el barrio o dos series breves de movilidad en casa— y permitir que la constancia diaria recupere impulso gradualmente.
          </p>

          <h2 id="attachment" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-indigo-600" /> 8. Estilos de Apego y Seguridad en Vínculos Adultos
          </h2>
          <p>
            Las estrategias que aprendimos en la infancia para sentirnos a salvo (apego ansioso que busca confirmación constante ante miedo al abandono, o apego evitativo que se cierra ante intimidad percibida como pérdida de autonomía) suelen reactivarse en parejas y amistades adultas. Reconocer tu patrón no es una sentencia fija: el llamado &quot;apego seguro ganado&quot; se cultiva eligiendo vínculos predecibles, expresando necesidades con honestidad directa y tolerando pausas normales sin catastrofizar.
          </p>
          <p>
            Cambiar de patrón relacional requiere observar con lucidez qué haces justo antes de discutir o alejarte: si exiges respuestas inmediatas por miedo o si desapareces días enteros para evitar conversaciones incómodas. Nombrar ese reflejo con calma ante personas de confianza abre espacio para acuerdos maduros y vínculos mucho menos desgastantes.
          </p>

          <h2 id="ai" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-indigo-600" /> 9. Herramientas Digitales, IA y Límites de la Compañía Virtual
          </h2>
          <p>
            Vivimos rodeados de aplicaciones de registro de ánimo, chats de IA disponibles 24 horas y contenido terapéutico breve en redes sociales. Pueden ayudar a psicoeducar o desahogar ideas en papel digital, pero conllevan riesgos claros si sustituyen la conexión humana real (donde existen desacuerdos sanos, reciprocidad y lenguaje no verbal) o si buscas autodiagnósticos clínicos a partir de videos virales de treinta segundos.
          </p>
          <p>
            Un criterio sano al emplear herramientas digitales de apoyo consiste en utilizarlas como diario estructurado entre sesiones presenciales o para organizar dudas concretas antes de acudir a consulta, evitando jamás confiar decisiones clínicas delicadas ni diagnósticos emocionales profundos a respuestas automatizadas diseñadas para sonar siempre complacientes.
          </p>

          <h2 id="dopamine" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600" /> 10. Higiene de Atención y Estímulos Rápidos
          </h2>
          <p>
            Pasar cada micro-pausa de ascensor, fila o baño deslizando videos cortos hiperestimulantes acostumbra al cerebro a recompensas instantáneas sin esfuerzo, haciendo que actividades valiosas de ritmo lento —leer diez páginas, estudiar o conversar sin mirar el reloj— parezcan pesadas al principio. Reservar la primera hora de la mañana y la última de la noche sin redes sociales devuelve pronto claridad mental y reduce la ansiedad comparativa.
          </p>
          <p>
            Recuperar tolerancia sana al aburrimiento cotidiano permite volver a escuchar tus propias ideas sin ruido ajeno constante. Dejar el teléfono en otra habitación durante comidas o caminatas de quince minutos devuelve atención al entorno inmediato y rebaja de forma perceptible la sensación de prisa mental permanente al final del día.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Herramienta cotidiana</th>
                  <th>Duración realista</th>
                  <th>Beneficio principal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Caminata diurna sin auriculares</td>
                  <td>15–25 minutos</td>
                  <td>Luz natural circadiana y descarga de tensión mental</td>
                </tr>
                <tr>
                  <td>Respiración lenta (exhalación larga)</td>
                  <td>3–5 minutos</td>
                  <td>Desaceleración cardíaca rápida en picos de estrés</td>
                </tr>
                <tr>
                  <td>Diario expresivo (en papel)</td>
                  <td>5–10 minutos</td>
                  <td>Ordenar preocupaciones difusas y reducir rumiación nocturna</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="meaning" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-indigo-600" /> 11. Logoterapia y Sentido Cotidiano Frente al Vacío
          </h2>
          <p>
            Como planteó Viktor Frankl tras experiencias extremas, la estabilidad emocional no nace únicamente de perseguir placer cómodo, sino de tener un <em>para qué</em> asumido con responsabilidad: cuidar a alguien querido, crear un oficio útil para otros o sostener dignidad ante dificultades inevitables. Contribuir fuera de uno mismo —voluntariado local, mentoría, cuidado familiar— alivia notablemente la rumiación centrada en preocupaciones propias.
          </p>
          <p>
            Incluso en semanas ordinarias sin grandes propósitos épicos, orientar una hora semanal a ayudar de manera tangible a un vecino, compartir conocimiento gratuito o cuidar un espacio comunitario devuelve perspectiva sobre los propios problemas y fortalece sentido de pertenencia fuera de pantallas y métricas laborales.
          </p>

          <h2 id="sleep" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Moon className="w-8 h-8 text-indigo-600" /> 12. Sueño Reparador como Base de Regulación Emocional
          </h2>
          <p>
            Tras una noche de privación severa de sueño, la amígdala reacciona con mucha mayor intensidad negativa ante estímulos neutros mientras cae la conexión moderadora de la corteza prefrontal. Antes de intentar resolver complejos dilemas emocionales, asegúrate de proteger 7–9 horas regulares de descanso, luz natural matutina y reducción de cafeína vespertina: dormir bien vuelve manejables problemas que agotado parecían imposibles.
          </p>
          <p>
            Si los pensamientos nocturnos interrumpen el descanso cuando te acuestas, deja una libreta pequeña junto a la mesilla para anotar en dos líneas cualquier pendiente o preocupación y posponer voluntariamente su análisis hasta la mañana siguiente. Separar el dormitorio del trabajo intelectual facilita asociar la cama exclusivamente con calma y recuperación.
          </p>

          <h2 id="pharma" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-indigo-600" /> 13. Tratamiento Psiquiátrico Clínico e Investigación Controlada
          </h2>
          <p>
            Existe un estigma injusto alrededor de la medicación psiquiátrica pautada por especialistas cuando alguien atraviesa depresión mayor, trastorno de ansiedad severo o trastorno bipolar: igual que nadie rechazaría gafas para miopía o insulina para diabetes, los tratamientos médicos indicados y supervisados por psiquiatría pueden devolver estabilidad suficiente para aprovechar la psicoterapia. Al mismo tiempo, mantén cautela extrema frente a titulares sensacionalistas sobre psicodélicos u otras terapias en fase experimental: solo tienen lugar en ensayos clínicos aprobados con cribado médico estricto, jamás como autoexploración recreativa.
          </p>

          <h2 id="meditation" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-indigo-600" /> 14. Meditación y Mindfulness sin Misticismo Rígido
          </h2>
          <p>
            Programas estandarizados como MBSR (Reducción de Estrés Basada en Mindfulness) muestran beneficios consistentes comparables a intervenciones conductuales ligeras para manejar estrés cotidiano y recaídas depresivas (en terapia MBCT). Practica cinco o diez minutos sentado observando sensaciones respiratorias y sonidos sin juzgarte cuando aparezcan distracciones; recuerda también que si ciertos traumas pasados generan malestar intenso al cerrar ojos en quietud, caminar atentamente o hacer yoga suave con guía clínica es una alternativa mucho más segura.
          </p>
          <p>
            El objetivo real de meditar nunca consiste en &quot;dejar la mente en blanco&quot; sino en entrenar el músculo de darte cuenta cuando tu pensamiento se fue a preocupaciones futuras o pasadas y traerlo con amabilidad al ancla presente. Cada regreso tranquilo cuenta como una repetición útil de atención consciente.
          </p>

          <h2 id="shadow" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-indigo-600" /> 15. Autoconocimiento Honesto: Reconocer Proyecciones
          </h2>
          <p>
            Lo que nos irrita desproporcionadamente de un compañero o familiar a menudo toca inseguridades propias no atendidas (agotamiento oculto, miedo a parecer débil o necesidad reprimida de reconocimiento). Hacerte preguntas francas periódicamente —&quot;¿qué parte de esta molestia viene de los hechos de hoy y qué parte toca heridas antiguas?&quot;— evita descargar frustraciones viejas sobre personas del presente.
          </p>
          <p>
            Cultivar esa honestidad contigo mismo transforma las fricciones diarias en información útil de crecimiento personal. Observar tus propias reacciones sin autoengaño ni dureza excesiva permite asumir responsabilidades reales, disculparte rápido cuando te equivocas y elegir conversaciones constructivas en lugar de quedar atrapado en resentimientos silenciosos.
          </p>

          <h2 id="relationships" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600" /> 16. Relaciones Honestamente Sostenibles y Límites Claros
          </h2>
          <p>
            Según el Estudio de Desarrollo Adulto de Harvard (seguimiento longitudinal durante más de ocho décadas), la calidad de los vínculos cercanos predice salud física y bienestar en la vejez mejor que ingresos, fama o genética aislada. Cultivar relaciones sanas exige tiempo presencial real, escucha sin pantallas sobre la mesa y valentía para conversar desacuerdos a tiempo poniendo límites claros frente a dinámicas irrespetuosas.
          </p>
          <p>
            No subestimes el valor acumulativo de los gestos cotidianos pequeños: enviar un mensaje genuino preguntando cómo salió una cita médica, organizar un café tranquilo entre semana o agradecer explícitamente el apoyo de alguien cercano sostiene redes afectivas vivas antes de que surjan emergencias personales.
          </p>

          <h2 id="biomarkers" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600" /> 17. Señales Corporales y Variabilidad Cardíaca (HRV)
          </h2>
          <p>
            Algunas personas utilizan la Variabilidad de la Frecuencia Cardíaca (HRV) medida en reposo como termómetro aproximado de carga autonómica: caídas marcadas durante varios días acompañadas de pulso basal elevado suelen reflejar falta de sueño, infección incipiente, alcohol reciente o sobrecarga laboral. Aun sin relojes ni métricas digitales, aprender a escuchar señales simples del cuerpo —apetito, tensión cervical, paciencia al volante— basta para bajar una marcha antes del agotamiento.
          </p>
          <p>
            Recuerda también evitar obsesionarte con mediciones diarias si el propio seguimiento biométrico te genera ansiedad adicional: cualquier reloj o gráfica sirve únicamente como referencia orientativa semanal y nunca debe sustituir cómo te sientes realmente al despertar, moverte o descansar junto a personas cercanas. Si notas que mirar números cada mañana empeora tu tranquilidad, quítate el sensor unos días y prioriza hábitos simples perceptibles sin pantallas de por medio, como caminar al aire libre y acostarte a una hora constante toda la semana recuperando descanso natural, presencia humana real y serenidad diaria.
          </p>

          <h2 id="manifesto" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-indigo-600" /> 18. Cuidado Diario Continuo Más Que Perfección Emocional
          </h2>
          <p>
            La salud mental no es una meta fija que se conquista una vez y queda resuelta para siempre; funciona como la higiene dental o física, sostenida mediante pequeños hábitos diarios, revisiones honestas cuando cambia tu etapa vital y apertura para apoyarte en amigos, familia y profesionales clínicos cuando las cargas superan tus recursos individuales.
          </p>
          <p>
            Pedir acompañamiento psicológico o médico a tiempo ahorra meses de desgaste innecesario y evita que problemas tratables se cronifiquen en silencio. Cuidar tu equilibrio interior con el mismo respeto práctico con que revisas tu salud cardiovascular constituye la base real sobre la que se sostienen proyectos, trabajo y vínculos duraderos.
          </p>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600" /> Preguntas Frecuentes sobre Bienestar Mental
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-indigo-300 rounded-full p-1 bg-white shadow-sm">
                    <ChevronLeft className="w-4 h-4 -rotate-90" />
                  </span>
                </summary>
                <p className="mt-5 text-slate-600 border-t border-slate-200 pt-5 leading-relaxed m-0 font-medium text-sm">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <section className="not-prose mt-14 rounded-3xl border border-slate-200 bg-slate-50 p-7 md:p-8">
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y lecturas recomendadas</h2>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5 mb-5">
              <li><a href="https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Organización Mundial de la Salud (OMS) – Salud Mental y Prevención</a></li>
              <li><a href="https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">National Institute of Mental Health (NIMH) – Caring for Your Mental Health</a></li>
              <li><a href="https://www.apa.org/topics/stress" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">American Psychological Association (APA) – Stress &amp; Coping Resources</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Programa pausas reales entre bloques de pantalla para cuidar tu atención:</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Temporizador de Enfoque y Descansos
              </Link>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="bienestar-mental" />

          <div className="bg-indigo-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Protege descanso nocturno, inteligencia emocional y límites
              </h2>
              <p className="text-indigo-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Complementa esta guía explorando arquitectura del sueño, inteligencia emocional y estoicismo práctico.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-indigo-600 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl flex items-center gap-3">
                  Explorar Catálogo <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
