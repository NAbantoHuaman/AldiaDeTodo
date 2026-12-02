import Link from 'next/link';
import Image from 'next/image';
import {
  Users, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Clock, Zap,
  HelpCircle, ArrowRight, Layers, Shield, Activity, Search, MessageSquare, Target
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Liderazgo en Entornos Remotos: Asincronía, Documentación y Equipos Distribuidos (2026)",
  description: "Guía práctica en 12 capítulos sobre gestión remota: confianza basada en resultados, comunicación asíncrona, cultura de documentación (Handbook-First), OKRs, rituales de cohesión, prevención de burnout, zonas horarias, herramientas, contratación y facilitación.",
  openGraph: {
    title: "Liderazgo en Entornos Remotos: Asincronía, Documentación y Equipos Distribuidos (2026)",
    description: "Organiza equipos distribuidos con claridad operativa, menos reuniones innecesarias y métricas basadas en entregas reales.",
    url: "https://aldiadetodo.com/guias/liderazgo-remoto",
    type: "article",
    images: [{ url: '/images/guias/liderazgo.png' }]
  },
  alternates: { canonical: '/guias/liderazgo-remoto' },
};

export default function GuiaLiderazgoRemoto() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Liderazgo en Entornos Remotos: Asincronía, Documentación y Equipos Distribuidos (2026)',
    description: 'Manual práctico de liderazgo remoto en 12 capítulos cubriendo asincronía, documentación handbook-first, OKRs, cultura, prevención de agotamiento, zonas horarias, selección y facilitación.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/liderazgo-remoto',
  };

  const chapters = [
    { id: "01", label: "Confianza y Resultados", href: "#trust" },
    { id: "02", label: "Comunicación Asíncrona", href: "#async" },
    { id: "03", label: "Cultura Handbook-First", href: "#docs" },
    { id: "04", label: "OKRs vs Micromanagement", href: "#okrs" },
    { id: "05", label: "Rituales de Cohesión", href: "#culture" },
    { id: "06", label: "Burnout y Disponibilidad", href: "#wellbeing" },
    { id: "07", label: "Gestión de Zonas Horarias", href: "#timezones" },
    { id: "08", label: "Stack Operativo Limpio", href: "#stack" },
    { id: "09", label: "Contratación Distribuida", href: "#hiring" },
    { id: "10", label: "Inclusión Multicultural", href: "#diversity" },
    { id: "11", label: "Facilitación de Reuniones", href: "#facilitation" },
    { id: "12", label: "Colaboración Híbrida Real", href: "#future" },
  ];

  const faqs = [
    {
      q: "¿Por qué fracasan muchas empresas al trasladar la oficina presencial directamente a Zoom?",
      a: "Porque replican las interrupciones constantes y la cultura de presencia física pero en versión digital: videollamadas continuas todo el día, mensajes en Slack exigiendo respuesta en dos minutos y reuniones de estado sin agenda previa. El trabajo remoto funciona solo cuando pasas de gestionar horas visibles a gestionar documentación escrita y entregables claros."
    },
    {
      q: "¿Cómo evaluar el desempeño sin instalar software invasivo de vigilancia de pantalla?",
      a: "El seguimiento por capturas de pantalla o movimiento de ratón mide teatro laboral, no impacto. Define objetivos claros por ciclo (OKRs o metas de producto semanales), revisa la calidad y puntualidad de pull requests o entregables, y detecta bloqueos tempranos en reuniones uno a uno."
    },
    {
      q: "¿Cuándo sí es mejor una llamada rápida frente a un hilo largo por escrito?",
      a: "Cuando un hilo escrito supera tres rondas de malentendidos emocionales, cuando necesitas resolver una crisis de producción en vivo o durante sesiones creativas breves de desbloqueo. La regla sana es debatir por texto primero y reservar la llamada con agenda para alinear y documentar la decisión final."
    },
    {
      q: "¿Cómo evitar que los empleados remotos nuevos se sientan aislados las primeras semanas?",
      a: "Prepara un onboarding estructurado antes de su primer día: manual escrito claro, compañero guía asignado (buddy), videollamadas cortas de bienvenida sin carga operativa y metas pequeñas alcanzables durante la primera semana para generar confianza temprana."
    },
    {
      q: "¿Cuál es la diferencia máxima de zonas horarias manejable en un equipo ágil?",
      a: "Equipos con 2 a 4 horas de solapamiento compartido colaboran con mucha fluidez si combinan documentos asíncronos con una ventana breve para revisiones síncronas. Con diferencias de 8–12 horas conviene dividir responsabilidades por módulos autónomos para evitar que alguien trabaje siempre de madrugada."
    },
    {
      q: "¿Qué hace realmente productiva una reunión 1-a-1 remota?",
      a: "No convertirla en un reporte de estado de tareas (eso vive en Linear, Jira o Notion). Úsala para escuchar bloqueos del colaborador, revisar carga emocional o de trabajo, alinear expectativas de crecimiento profesional y dar retroalimentación oportuna en privado."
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
              <Users className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Liderazgo en <span className="text-indigo-600">Entornos Remotos</span>
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><MessageSquare className="w-4 h-4 text-indigo-500" /> Gestión Distribuida (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-indigo-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Liderazgo en Entornos Remotos" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/liderazgo.png" alt="Liderazgo en Entornos Remotos" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-indigo-500 pl-8 bg-indigo-50 py-8 rounded-r-3xl pr-6">
            Dirigir equipos distribuidos no consiste en vigilar si un punto verde aparece activo en el chat, sino en construir sistemas claros donde cada persona sabe qué problema resuelve, dónde consultar las decisiones y cómo coordinarse sin vivir atrapada en videollamadas.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Muchos conflictos atribuidos al teletrabajo nacen en realidad de hábitos presenciales mal adaptados: ausencia de contexto escrito, metas vagas y expectativa implícita de respuesta instantánea fuera de horario. Cuando las organizaciones adoptan una arquitectura remota intencional ganan acceso a talento sin barreras geográficas y protegen bloques reales de trabajo profundo. Esta guía recorre 12 capítulos prácticos sobre asincronía, documentación y liderazgo humano en remoto.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-indigo-400" /> Currículo de Liderazgo Remoto (12 Capítulos)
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

          <h2 id="trust" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-indigo-600" /> 1. Confianza por Diseño y Gestión Basada en Resultados
          </h2>
          <p>
            En una oficina física, la gerencia suele confundir presencia visual con productividad. Al desaparecer los escritorios compartidos, los líderes inseguros compensan pidiendo reportes continuos o monitoreo de actividad, destruyendo motivación y reteniendo solo a quienes aprenden a parecer ocupados. Un modelo sano se apoya en <strong>confianza por defecto</strong> respaldada por entregables verificables y acuerdos claros de tiempo de respuesta.
          </p>
          <p>
            La confianza en remoto exige dos caras: autonomía sobre cuándo y desde dónde trabaja el colaborador dentro de sus bloques pactados, y transparencia radical sobre qué avances o obstáculos existen frente al objetivo del ciclo.
          </p>

          <h2 id="async" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-indigo-600" /> 2. Comunicación Asíncrona: Menos Interrupciones, Más Contexto
          </h2>
          <p>
            Trabajar de forma asíncrona no significa trabajar lento ni desaparecer días enteros; implica redactar mensajes completos que permitan a quien los lee cuatro horas después avanzar sin preguntar cinco aclaraciones previas. En lugar de escribir &quot;Hola, ¿tienes un minuto?&quot; (espera innecesaria que rompe el flujo), entrega desde el primer mensaje el contexto, la pregunta exacta, el enlace al documento y la fecha límite esperada.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Canal</th>
                  <th>Tipo de contenido adecuado</th>
                  <th>Expectativa sana de respuesta</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Documento vivo / Ticket (Notion, Linear)</td>
                  <td>Especificaciones, propuestas de diseño, decisiones permanentes</td>
                  <td>24–48 horas hábiles con lectura reflexiva</td>
                </tr>
                <tr>
                  <td>Video corto grabado (Loom)</td>
                  <td>Revisiones visuales de UI, explicaciones complejas, feedback amable</td>
                  <td>Mismo día laboral sin bloquear agendas</td>
                </tr>
                <tr>
                  <td>Chat instantáneo (Slack / Teams)</td>
                  <td>Coordinación rápida, enlaces, alertas operativas urgentes</td>
                  <td>Pocas horas (salvo incidente crítico etiquetado)</td>
                </tr>
                <tr>
                  <td>Videollamada en vivo</td>
                  <td>Uno a uno, resolución de conflictos, lluvias de ideas puntuales</td>
                  <td>Siempre con agenda previa y resumen escrito posterior</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="docs" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600" /> 3. Mentalidad Handbook-First: Fuente Única de Verdad
          </h2>
          <p>
            Cuando el conocimiento clave de una empresa vive repartido en hilos efímeros de chat o en la cabeza de dos empleados veteranos, cada persona nueva depende de interrumpir constantemente a sus compañeros. Una cultura <strong>Handbook-First</strong> mantiene un manual interno vivo, buscable y versionado donde figuran políticas de vacaciones, flujos de despliegue, criterios editoriales y organigrama de responsabilidades. Regla de oro: si contestaste la misma duda por chat dos veces, actualiza el manual antes de responder por tercera vez y comparte el enlace.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Dueño claro por sección:</strong> cada capítulo del manual indica fecha de última revisión y persona responsable de mantenerlo vigente cada trimestre.</li>
            <li><strong>Registro breve de decisiones (ADRs):</strong> anotar en diez líneas qué se decidió y qué alternativas se descartaron ahorra repetir el mismo debate cada seis meses.</li>
          </ul>

          <h2 id="okrs" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-indigo-600" /> 4. OKRs y Autonomía Frente al Micromanagement
          </h2>
          <p>
            Alinear equipos remotos exige claridad sobre el destino sin dictar cada pulsación de tecla. Definir trimestralmente pocos objetivos claros acompañados de resultados clave medibles (<strong>OKRs</strong>) permite a cada equipo tomar decisiones diarias de priorización sin esperar permiso constante por chat. Para evitar rigidez, distingue objetivos comprometidos (deben cumplirse) de metas aspiracionales, y revisa progreso quincenalmente observando obstáculos reales antes de buscar culpables.
          </p>
          <p>
            Evita confundir actividad de tareas cerradas con impacto real: entregar veinte cambios cosméticos en un trimestre que no mueven ni retención ni calidad de servicio revela falta de criterio estratégico compartido.
          </p>
          <p>
            Cada objetivo trimestral debe tener detrás a una persona concreta responsable del seguimiento —no para cargar culpa en solitario, sino para evitar que objetivos compartidos por cinco departamentos se diluyan sin nadie que avise cuando una métrica clave se estanca en la tercera semana.
          </p>

          <h2 id="culture" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600" /> 5. Cultura y Cohesión sin Reuniones Sociales Forzadas
          </h2>
          <p>
            Intentar construir camaradería obligando a jugar trivia por videollamada los viernes a las 18:00 suele generar más fatiga que pertenencia. La cohesión auténtica en entornos remotos nace de interacciones pequeñas cotidianas: celebrar logros concretos compartiendo crédito específico en canales públicos, reservar los primeros cinco minutos de las reuniones semanales para conversar de forma humana, rotar parejas de café virtual opcional (15–20 min en horario laboral) y organizar uno o dos encuentros presenciales anuales centrados en conexión humana y estrategia compartida.
          </p>
          <p>
            También ayuda mucho crear un canal opcional distendido de intereses comunes —libros, cocina, fotografía, mascotas— sin obligaciones ni métricas de participación, donde quienes trabajan desde distintas ciudades puedan compartir momentos cotidianos reales fuera del flujo estricto de incidencias técnicas. Cuidar esa calidez informal voluntaria fortalece el compañerismo diario sin invadir horas personales de descanso ni obligar a nadie a conectarse fuera de horario laboral.
          </p>

          <h2 id="wellbeing" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-indigo-600" /> 6. Burnout Invisible y Límite al Modo Siempre Conectado
          </h2>
          <p>
            Cuando el trabajo vive dentro del hogar desaparecen las fronteras físicas naturales de salida. Paradójicamente, los empleados más responsables en remoto suelen trabajar más horas, comer frente a la pantalla y responder mensajes nocturnos por culpa o deseo de demostrar compromiso. Un buen líder protege la sostenibilidad modelando límites visibles.
          </p>
          <p>
            Cuando un líder toma sus días de descanso completos sin revisar el chat corporativo salvo emergencia crítica genuina y respeta públicamente las vacaciones ajenas sin enviar correos que pidan respuesta urgente el domingo, envía a todo el equipo el permiso real más poderoso para descansar bien y rendir de forma sostenible todo el año.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Señal de alerta temprana</th>
                  <th>Medida preventiva del líder</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mensajes frecuentes tarde en la noche o fines de semana</td>
                  <td>Usar envío programado en Slack/email y pedir explícitamente desconexión real</td>
                </tr>
                <tr>
                  <td>Respuestas cortantes y baja participación en revisiones</td>
                  <td>Explorar carga actual en 1-a-1 privada y reasignar prioridades no urgentes</td>
                </tr>
                <tr>
                  <td>Calendario bloqueado al 90% por reuniones seguidas</td>
                  <td>Instaurar bloques o días enteros libres de reuniones para trabajo concentrado</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="timezones" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-indigo-600" /> 7. Zonas Horarias: Solapamiento Sano y Rotación Justa
          </h2>
          <p>
            En equipos repartidos entre América y Europa o varios husos horarios, establece una ventana explícita de solapamiento común (por ejemplo 3 horas compartidas al día) para emergencias o alineaciones puntuales, protegiendo las horas restantes para trabajo individual sin llamadas. Cuando una reunión global sí requiera asistencia de regiones distantes, rota la franja horaria periódicamente en lugar de obligar siempre al mismo país a conectarse fuera de horario.
          </p>
          <p>
            Publicar siempre los calendarios del equipo con zona horaria visible y respetar los bloques de almuerzo o fin de jornada locales evita malentendidos molestos sin necesidad de vigilancia constante.
          </p>

          <h2 id="stack" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600" /> 8. Stack de Herramientas con Reglas Claras de Uso
          </h2>
          <p>
            El caos no proviene de falta de software, sino de tener cinco herramientas solapadas sin acuerdo sobre dónde vive cada información (mensajes duplicados entre WhatsApp, Slack, correo y comentarios de Google Docs). Simplifica a tres piezas bien definidas: gestor de proyectos/tickets para seguimiento de tareas, base documental centralizada para manuales y decisiones permanentes, y chat rápido solo para coordinación del día a día con notificaciones silenciables por defecto.
          </p>
          <p>
            Recuerda revisar cada seis meses qué suscripciones de software nadie utiliza ya y unificar accesos mediante autenticación centralizada segura cuando crece el equipo.
          </p>

          <h2 id="hiring" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-indigo-600" /> 9. Contratación Remota: Evaluar Claridad Escrita y Autonomía
          </h2>
          <p>
            Entrevistar para remoto exige evaluar competencias específicas que no importan tanto en oficina: capacidad de redactar con claridad y empatía sin depender de tono presencial, iniciativa para desbloquearse buscando documentación antes de preguntar y experiencia gestionando su propio ritmo. Sustituye entrevistas interminables de pizarra abstracta por una prueba práctica remunerada corta o revisión colaborativa realista sobre un problema cercano al día a día del puesto.
          </p>
          <p>
            Acompaña las primeras dos semanas de incorporación con una lista clara de accesos, contexto del negocio y objetivos pequeños de aterrizaje para que la persona nueva gane autonomía sin miedo a molestar.
          </p>

          <h2 id="diversity" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-indigo-600" /> 10. Liderazgo Multicultural e Inclusión Real
          </h2>
          <p>
            Al trabajar entre países conviven estilos culturales muy distintos sobre el desacuerdo directo: en algunas culturas decir &quot;eso no funcionará&quot; resulta normal y constructivo, mientras en otras se evita contradecir en público al responsable por respeto jerárquico. Fomenta seguridad psicológica pidiendo opiniones por escrito antes de votar en voz alta (así los perfiles reflexivos o no nativos en el idioma principal contribuyen en igualdad de condiciones) y evita modismos locales ambiguos en documentos oficiales.
          </p>

          <h2 id="facilitation" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-indigo-600" /> 11. Facilitación de Reuniones que Sí Justifican el Tiempo
          </h2>
          <p>
            Toda reunión en remoto tiene un costo alto porque interrumpe a múltiples personas simultáneamente. Aplica tres filtros simples para transformar reuniones pesadas en sesiones ágiles: <strong>1) Documento previo de lectura silenciosa</strong> los primeros 5–10 minutos (evita perder media hora presentando diapositivas obvias), <strong>2) Lista cerrada de personas indispensables</strong> (el resto lee el resumen después), y <strong>3) Cierre escrito obligatorio</strong> con dueño y fecha límite para cada acción acordada.
          </p>

          <h2 id="future" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600" /> 12. Colaboración Híbrida Sostenible a Largo Plazo
          </h2>
          <p>
            Ya sea en equipos totalmente distribuidos o modelos híbridos, el éxito a largo plazo no depende de herramientas futuristas sino de disciplina humana constante: documentar decisiones para que nadie quede fuera de contexto, tratar las horas de concentración profunda como un recurso valioso y construir relaciones laborales basadas en respeto mutuo y claridad de expectativas.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Auditoría trimestral simple:</strong> pregunta al equipo qué reunión semanal podría convertirse en actualización escrita asíncrona y recupera esas horas compartidas para ejecución tranquila.</li>
          </ul>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600" /> Preguntas Frecuentes sobre Liderazgo Remoto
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
              <li><a href="https://handbook.gitlab.com/handbook/company/culture/all-remote/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">GitLab All-Remote Handbook – Guía de Referencia sobre Trabajo Asíncrono</a></li>
              <li><a href="https://hbr.org/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Harvard Business Review – Remote &amp; Hybrid Leadership</a></li>
              <li><a href="https://sloanreview.mit.edu/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">MIT Sloan Management Review – Distributed Teams</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Protege tus bloques diarios de trabajo concentrado sin interrupciones:</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Temporizador Pomodoro y Enfoque
              </Link>
            </div>
          </section>

          <AuthorBox category="crecimiento" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="liderazgo-remoto" />

          <div className="bg-indigo-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Mejora comunicación escrita y gestión de tiempo en tu equipo
              </h2>
              <p className="text-indigo-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Continúa con nuestras guías prácticas de comunicación efectiva, inteligencia emocional y gestión avanzada de tiempo.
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
