import Link from 'next/link';
import Image from 'next/image';
import {
  MessageCircle, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Cpu, Zap,
  HelpCircle, ArrowRight, Layers, Shield, Activity, Search, MessageSquare, Target
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Narrativa y Storytelling: Estructura, Claridad y Copywriting Práctico (2026)",
  description: "Guía completa en 12 capítulos sobre storytelling aplicado: cerebro narrativo, viaje del héroe adaptado, arquetipos, método ABT, presentaciones de negocio, neurociencia de atención, mostrar vs contar, formatos digitales, copywriting ético, vulnerabilidad, credibilidad y ritmo.",
  openGraph: {
    title: "Narrativa y Storytelling: Estructura, Claridad y Copywriting Práctico (2026)",
    description: "Aprende a estructurar ideas, presentaciones, artículos y páginas de producto con narrativa clara sin caer en manipulación vacía.",
    url: "https://aldiadetodo.com/guias/narrativa-storytelling",
    type: "article",
    images: [{ url: '/images/guias/storytelling.png' }]
  },
  alternates: { canonical: '/guias/narrativa-storytelling' },
};

export default function GuiaStorytelling() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Narrativa y Storytelling: Estructura, Claridad y Copywriting Práctico (2026)',
    description: 'Manual completo de storytelling en 12 capítulos cubriendo estructura ABT, arquetipos, presentaciones de negocio, show dont tell, copywriting honesto, credibilidad y ritmo.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/narrativa-storytelling',
  };

  const chapters = [
    { id: "01", label: "Por Qué Recordamos Historias", href: "#anthropology" },
    { id: "02", label: "El Viaje del Cliente como Héroe", href: "#hero" },
    { id: "03", label: "Arquetipos y Tensiones", href: "#archetypes" },
    { id: "04", label: "El Método ABT (Y, Pero, Por Tanto)", href: "#abt" },
    { id: "05", label: "Storytelling en Negocios y Pitch", href: "#business" },
    { id: "06", label: "Atención, Dopamina y Emoción", href: "#neuroscience" },
    { id: "07", label: "Show, Don't Tell (Mostrar)", href: "#visual" },
    { id: "08", label: "Formatos Digitales Breves", href: "#digital" },
    { id: "09", label: "Copywriting Claro sin Humo", href: "#copywriting" },
    { id: "10", label: "Vulnerabilidad y Fracasos Reales", href: "#failure" },
    { id: "11", label: "Credibilidad y Coherencia", href: "#psychology" },
    { id: "12", label: "Ritmo, Pausa y Gancho Inicial", href: "#rhythm" },
  ];

  const faqs = [
    {
      q: "¿Contar historias sirve en sectores técnicos, B2B o finanzas aburridas?",
      a: "Sí, precisamente porque los datos sueltos en una hoja de cálculo rara vez mueven decisiones humanas sin un contexto causal. En B2B, storytelling no significa inventar cuentos épicos, sino explicar qué fallaba antes (conflicto), qué obstáculo bloqueaba al cliente y qué cambió de forma medible después."
    },
    {
      q: "¿Qué hace tan efectivo al marco ABT (And, But, Therefore) para resumir cualquier tema?",
      a: "Porque condensa cualquier historia en tres piezas universales: situación base compartida (Y), quiebre o contradicción que despierta curiosidad (PERO) y consecuencia o resolución práctica (POR LO TANTO). Evita el típico monólogo aburrido de 'pasó esto y luego esto y luego esto'."
    },
    {
      q: "¿Cuál es el error más frecuente de las marcas al usar el Viaje del Héroe?",
      a: "Colocar a la empresa o al producto como el protagonista salvador. El protagonista siempre debe ser el lector o cliente enfrentando un problema real; tu herramienta, artículo o servicio cumple el rol de mentor o mapa práctico que le ayuda a superarlo."
    },
    {
      q: "¿Cómo diferencio copywriting persuasivo de exageración manipuladora?",
      a: "La persuasión honesta ilumina problemas reales, explica beneficios concretos con pruebas verificables y aclara también para quién NO sirve la propuesta. La manipulación inventa urgencias falsas (contadores falsos de última oferta), esconde límites y exagera promesas improbables."
    },
    {
      q: "¿Por qué funciona mejor contar un error real que solo exhibir éxitos?",
      a: "Un relato lleno de victorias perfectas activa escepticismo automático. Explicar un tropiezo concreto, qué suposición equivocada lo causó y qué regla nueva nació de allí transmite experiencia vivida y hace creíbles los resultados posteriores."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-rose-50 to-white py-24 border-b border-rose-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-rose-700 hover:text-rose-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-rose-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-rose-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-rose-200 rotate-3 border-4 border-white">
              <MessageCircle className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Narrativa <span className="text-rose-600">&amp; Storytelling</span> Aplicado
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><MessageSquare className="w-4 h-4 text-rose-500" /> Comunicación y Contenido (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-rose-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Narrativa & Storytelling" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/storytelling.png" alt="Narrativa y Storytelling" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-rose-500 pl-8 bg-rose-50 py-8 rounded-r-3xl pr-6">
            Contar bien una idea no consiste en adornar frases con adjetivos grandilocuentes, sino en ordenar causa, obstáculo y resolución para que quien te escucha entienda en segundos por qué ese tema importa y qué puede hacer con ello.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Todos hemos visto presentaciones cargadas de cuarenta diapositivas de datos que nadie recuerda al salir de la sala, frente a un único ejemplo concreto bien contado que cambia la decisión de todo un comité. La diferencia no radica en el carisma innato de quien expone, sino en dominar estructuras narrativas probadas. En estos 12 capítulos exploramos las herramientas prácticas para aplicar storytelling en ensayos, charlas, páginas web y comunicación profesional.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-rose-400" /> Currículo de Narrativa &amp; Storytelling (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-rose-500/30">
                    <span className="w-8 h-8 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-rose-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="anthropology" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-rose-600" /> 1. Antropología de la Atención: Por Qué Pensamos en Relatos
          </h2>
          <p>
            Antes de que existiera la escritura, las comunidades humanas transmitieron leyes de supervivencia, ciclos agrícolas y advertencias sobre riesgos mediante relatos memorables. A diferencia de una lista abstracta de especificaciones, una historia conecta intención humana, conflicto y consecuencia física en una cadena causal fácil de simular mentalmente.
          </p>
          <p>
            Incluso hoy, frente a métricas complejas o informes financieros, el cerebro busca primero una narrativa coherente que responda tres preguntas inmediatas: ¿a quién le afecta esto?, ¿qué está en juego si no cambia nada? y ¿qué decisión concreta desbloquea el problema?
          </p>

          <h2 id="hero" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-rose-600" /> 2. El Viaje del Héroe Adaptado: Tu Lector como Protagonista
          </h2>
          <p>
            El monomito clásico popularizado por Joseph Campbell explica cómo un protagonista abandona una situación conocida tras un problema inesperado, encuentra guía, supera pruebas concretas y regresa transformado. En comunicación profesional, presentaciones y escritura digital, la regla clave para no sonar egocéntrico es invertir el foco: nunca eres el héroe de la charla; el lector, cliente o equipo que intenta superar el obstáculo es el protagonista, y tu papel es ofrecer claridad, mapa y herramientas prácticas.
          </p>
          <p>
            Pregúntate siempre antes de redactar un guion o artículo: ¿qué problema concreto teme o desea resolver quien me lee hoy? Cuando respondes primero a esa pregunta, cada detalle posterior encuentra su lugar natural sin sonar a autopromoción.
          </p>

          <h2 id="archetypes" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600" /> 3. Arquetipos y Tensiones Narrativas que Sostienen Interés
          </h2>
          <p>
            Sin conflicto ni tensión no existe historia, solo crónica descriptiva. En textos divulgativos, productos o ensayos de opinión, los arquetipos útiles representan fuerzas en juego: el <strong>obstáculo estructural</strong> (la inercia, la complejidad burocrática o un hábito perjudicial), el <strong>mentor metódico</strong> (quien organiza el caos con criterio claro) y el <strong>aprendiz honesto</strong> que prueba, duda y ajusta hasta dominar el oficio. Nombrar explícitamente la fricción inicial hace que el lector se reconozca antes de leer la solución.
          </p>

          <h2 id="abt" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-rose-600" /> 4. El Método ABT: And, But, Therefore (Y, Pero, Por Lo Tanto)
          </h2>
          <p>
            Popularizado por el biólogo y guionista Randy Olson para ayudar a científicos a explicar investigaciones complejas en menos de sesenta segundos, el esquema <strong>ABT</strong> reemplaza introducciones planas llenas de &quot;y además... y también...&quot; por una curva lógica de tres pasos:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>AND (Contexto compartido):</strong> &quot;Publicas contenido técnico cada semana y dedicas horas a investigar...&quot;</li>
            <li><strong>BUT (Conflicto o quiebre):</strong> &quot;...PERO tus artículos se quedan en 300 palabras genéricas y Google no indexa tus páginas.&quot;</li>
            <li><strong>THEREFORE (Resolución accionable):</strong> &quot;...POR LO TANTO, reorganizas cada guía en capítulos completos con ejemplos reales y enlaces limpios.&quot;</li>
          </ul>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Estructura narrativa</th>
                  <th>Esquema en 3–4 pasos</th>
                  <th>Mejor uso práctico</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>ABT (Y, Pero, Por tanto)</td>
                  <td>Hecho A + Fricción B → Acción C</td>
                  <td>Introducciones, correos ejecutivos, pitches de 30 segundos</td>
                </tr>
                <tr>
                  <td>PAS (Problema–Agitación–Solución)</td>
                  <td>Dolor claro → Costo real de ignorarlo → Salida concreta</td>
                  <td>Páginas explicativas, propuestas comerciales honestas</td>
                </tr>
                <tr>
                  <td>Caso Real Documentado</td>
                  <td>Situación previa → Cambio aplicado → Resultado y aprendizaje</td>
                  <td>Artículos técnicos, postmortems e informes trimestrales</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="business" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-rose-600" /> 5. Storytelling en Negocios, Presentaciones y Pitch
          </h2>
          <p>
            Al presentar un proyecto a directivos o inversores, empezar explicando durante cinco minutos cada botón de tu interfaz o cada tabla de tu arquitectura apaga la sala. Abre situando el costo tangible del problema actual con una escena cotidiana reconocible (&quot;cada cierre mensual tres analistas pierden dos días cruzando facturas en hojas distintas&quot;), muestra el antes y después de forma visual, y respalda entonces la historia con los números financieros que validan viabilidad.
          </p>
          <p>
            Cuando el comité directivo comprende primero quién sufre la fricción actual y cuánto tiempo o dinero cuesta mensualmente ignorarla, cada gráfica posterior sobre costes de implementación se interpreta como respuesta lógica a un problema real ya compartido por toda la mesa.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Regla de diez minutos:</strong> reserva las diapositivas de detalle técnico profundo como anexo por si alguien pregunta al final, manteniendo la historia central ágil y comprensible para perfiles no técnicos.</li>
          </ul>

          <h2 id="neuroscience" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-rose-600" /> 6. Neurociencia Cotidiana de la Atención: Preguntas Abiertas
          </h2>
          <p>
            La atención humana decae rápido cuando un texto responde preguntas que el lector aún no se ha formulado o enumera características sin vínculo con su experiencia. Abrir un capítulo planteando una paradoja o pregunta concreta crea un vacío cognitivo (<em>curiosity gap</em>) que sostiene la lectura hasta cerrarlo con una respuesta clara y útil. Eso sí: cumple siempre la promesa del inicio en el texto; abusar de titulares sensacionalistas que luego entregan vaguedades destruye confianza de inmediato.
          </p>
          <p>
            Otro recurso sólido es alternar lo abstracto con lo sensorial concreto: cada vez que expliques un concepto general, aterriza la frase siguiente en un ejemplo tangible que cualquiera pueda visualizar en su mesa de trabajo o vida cotidiana.
          </p>
          <p>
            Esa alternancia natural entre teoría comprensible y detalle vivo mantiene descansada la atención del lector: incluso textos largos sobre finanzas o programación se vuelven amenos cuando cada idea difícil aterriza en un caso real reconocible sin rodeos innecesarios.
          </p>

          <h2 id="visual" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-rose-600" /> 7. Show, Don&apos;t Tell: Evidencia Concreta Frente a Etiquetas Vacías
          </h2>
          <p>
            Escribir &quot;somos el equipo más rápido, seguro y eficiente&quot; es <em>contar (tell)</em> con adjetivos que nadie cree por defecto. <em>Mostrar (show)</em> consiste en describir hechos concretos observables: &quot;procesamos cada solicitud en menos de dos segundos sin almacenar tarjetas en disco&quot;. Cuanto más abstracta es tu afirmación, menos imagen mental forma en el lector; sustituye adverbios grandilocuentes por verbos precisos, cifras reales o ejemplos concretos paso a paso.
          </p>
          <p>
            Haz una pasada rápida por tus borradores buscando palabras como &quot;increíble&quot;, &quot;muy fácil&quot; o &quot;excelente&quot;: cada una suele esconder una oportunidad de mostrar evidencia concreta en su lugar.
          </p>
          <p>
            Leer en voz alta el borrador completo antes de publicar revela de inmediato frases demasiado largas donde falta aire, repeticiones mecánicas de conectores y transiciones bruscas entre secciones que aún necesitan un puente claro para guiar al lector sin tropiezos. Si al leer en voz alta notas que una frase te obliga a volver atrás para entender quién realiza la acción principal, divídela en dos oraciones directas con sujeto claro y verbo activo cercano; ganarás fluidez inmediata sin sacrificar rigor explicativo ni claridad para quien lee desde pantalla móvil.
          </p>

          <h2 id="digital" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-rose-600" /> 8. Narrativa Digital: Lectura Escaneable en Pantalla
          </h2>
          <p>
            Quien lee desde un teléfono o portátil primero escanea títulos, subtítulos, listas y tablas durante cinco segundos antes de decidir si lee cada párrafo completo. Diseñar narrativa web significa combinar fondo profundo con forma limpia: párrafos de tres a cinco líneas centrados en una sola idea, subtítulos que anticipen el argumento principal de cada sección y ejemplos tabulados donde comparar opciones de un vistazo.
          </p>
          <p>
            Cuando publiques en múltiples formatos —artículo largo, newsletter o guion breve en video— adapta el ritmo sin perder coherencia: conserva la misma idea eje y ejemplos verificados en lugar de repetir frases de relleno en cada plataforma.
          </p>

          <h2 id="copywriting" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageCircle className="w-8 h-8 text-rose-600" /> 9. Copywriting Claro y Honesto sin Fórmulas Artificiales
          </h2>
          <p>
            El mejor texto persuasivo suena a una persona experta explicando con respeto por qué una solución resuelve un problema específico y qué requiere del usuario. Evita clichés desgastados y adjetivos inflados que hoy cualquier lector identifica al instante como texto genérico automático.
          </p>
          <p>
            Explicar abiertamente también quién no debería contratar un servicio o qué requisitos previos exige aprovechar una herramienta genera una confianza extraordinaria frente a textos promocionales que prometen resultados maravillosos para todo el mundo sin esfuerzo alguno.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Frase genérica (evitar)</th>
                  <th>Alternativa concreta (aplicar)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>&quot;Revoluciona tu productividad al máximo nivel en tiempo récord.&quot;</td>
                  <td>&quot;Organiza tus bloques de trabajo de 25 o 50 minutos con registro de pausas.&quot;</td>
                </tr>
                <tr>
                  <td>&quot;Herramienta de última generación insuperable para tu negocio.&quot;</td>
                  <td>&quot;Calcula cuánto debes cobrar por hora sumando impuestos, días libres y gastos fijos.&quot;</td>
                </tr>
                <tr>
                  <td>&quot;Solución integral diseñada para resultados extraordinarios.&quot;</td>
                  <td>&quot;Valida y formatea archivos JSON en tu navegador sin enviar datos a ningún servidor.&quot;</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="failure" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-rose-600" /> 10. Vulnerabilidad Estratégica y Fracasos Educativos
          </h2>
          <p>
            Mostrar que algo falló no debilita autoridad cuando explicas con lucidez técnica qué pasó y cómo se corrigió. Compartir aprendizajes reales sobre errores de cálculo, lanzamientos sin demanda o decisiones apresuradas humaniza proyectos técnicos fríos y ofrece lecciones mucho más recordables que una galería artificial de éxitos impecables. El límite sano está claro: comparte lecciones digeridas con utilidad para quien lee, no desahogos confusos centrados solo en ti.
          </p>

          <h2 id="psychology" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-rose-600" /> 11. Credibilidad, Detalles Específicos y Coherencia
          </h2>
          <p>
            En ficción se llama <em>suspensión de la incredulidad</em>; en comunicación real se llama <strong>confianza editorial</strong>. Basta un dato descuidado, una contradicción interna de fechas o un ejemplo obviamente inventado para que el lector desconecte y dude de todo el artículo. Verifica nombres, citas y cifras antes de publicar, enlaza fuentes primarias y sé transparente sobre limitaciones o escenarios donde una recomendación no aplica.
          </p>

          <h2 id="rhythm" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-rose-600" /> 12. Ritmo, Variación de Longitud y Gancho Inicial
          </h2>
          <p>
            La prosa monótona donde todas las frases tienen veinte palabras y el mismo ritmo adormece incluso sobre temas apasionantes. Alterna explicaciones desarrolladas con frases cortas concluyentes que fijen la idea clave; elimina los dos primeros párrafos de &quot;calentamiento obvio&quot; en tus borradores para entrar directo en la tensión central desde la primera línea, y lee en voz alta tus textos importantes antes de publicarlos para detectar tropiezos y repeticiones.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Prueba final antes de publicar:</strong> si quitas la última frase y la penúltima funciona todavía mejor como cierre contundente, recorta sin piedad.</li>
          </ul>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-rose-600" /> Preguntas Frecuentes sobre Narrativa y Storytelling
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-rose-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://www.gsb.stanford.edu/insights" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Stanford Graduate School of Business – Leadership &amp; Storytelling Insights</a></li>
              <li><a href="https://hbr.org/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Harvard Business Review – Persuasion &amp; Business Communication</a></li>
              <li><a href="https://niemanstoryboard.org/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Nieman Storyboard – Craft of Narrative Nonfiction</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Dedica bloques sin distracciones a escribir y editar tus textos:</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Temporizador Pomodoro y Enfoque
              </Link>
            </div>
          </section>

          <AuthorBox category="crecimiento" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="narrativa-storytelling" />

          <div className="bg-rose-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Conecta tu narrativa con comunicación efectiva y emprendimiento
              </h2>
              <p className="text-rose-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Complementa estas técnicas con escucha activa, negociación y validación honesta de proyectos digitales.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-rose-600 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-rose-50 transition-all shadow-xl flex items-center gap-3">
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
