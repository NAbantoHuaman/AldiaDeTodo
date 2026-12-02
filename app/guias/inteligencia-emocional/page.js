import Link from 'next/link';
import Image from 'next/image';
import {
  Brain, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Heart, Zap,
  HelpCircle, ArrowRight, Layers, Shield, Activity, Search, MessageSquare, Users
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Inteligencia Emocional Aplicada: Regulación, Empatía y Límites Sanos (2026)",
  description: "Guía práctica en 12 capítulos sobre inteligencia emocional: secuestro de la amígdala, granularidad emocional, los cinco pilares de Goleman, Comunicación No Violenta (CNV), empatía vs compasión, autorregulación, vulnerabilidad, liderazgo, modelos de Paul Gilbert, escucha, límites y autocompasión.",
  openGraph: {
    title: "Inteligencia Emocional Aplicada: Regulación, Empatía y Límites Sanos (2026)",
    description: "Herramientas psicológicas claras para nombrar lo que sientes, regular reacciones impulsivas y sostener conversaciones difíciles con respeto.",
    url: "https://aldiadetodo.com/guias/inteligencia-emocional",
    type: "article",
    images: [{ url: '/images/guias/inteligencia.png' }]
  },
  alternates: { canonical: '/guias/inteligencia-emocional' },
};

export default function GuiaInteligencia() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Inteligencia Emocional Aplicada: Regulación, Empatía y Límites Sanos (2026)',
    description: 'Manual práctico de inteligencia emocional en 12 capítulos sobre regulación fisiológica, vocabulario emocional, CNV, liderazgo, escucha y límites saludables.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/inteligencia-emocional',
  };

  const chapters = [
    { id: "01", label: "Secuestro de la Amígdala", href: "#amygdala" },
    { id: "02", label: "Granularidad Emocional", href: "#granularity" },
    { id: "03", label: "Los 5 Pilares de Goleman", href: "#pillars" },
    { id: "04", label: "Comunicación No Violenta", href: "#nvc" },
    { id: "05", label: "Empatía vs Compasión", href: "#empathy" },
    { id: "06", label: "Autorregulación Progresiva", href: "#regulation" },
    { id: "07", label: "Vulnerabilidad y Confianza", href: "#vulnerability" },
    { id: "08", label: "Liderazgo Resonante", href: "#leadership" },
    { id: "09", label: "Sistemas de Paul Gilbert", href: "#gilbert" },
    { id: "10", label: "Validación y Escucha Real", href: "#listening" },
    { id: "11", label: "Límites Sanos y Manipulación", href: "#boundaries" },
    { id: "12", label: "El Yo Compasivo y Firme", href: "#compassionate" },
  ];

  const faqs = [
    {
      q: "¿Tener alta inteligencia emocional significa estar siempre contento y ser complaciente?",
      a: "Para nada. Implica precisamente aceptar emociones incómodas —enfado justo, tristeza, decepción— como señales informativas útiles sin dejar que secuestren tus actos ni pisoteen tus límites. Decir 'no' con calma y firmeza es una de las mayores señales de madurez emocional."
    },
    {
      q: "¿Se puede entrenar la inteligencia emocional siendo adulto?",
      a: "Sí. A diferencia del cociente intelectual lógico que tiende a estabilizarse relativamente temprano, las habilidades emocionales y relacionales (pausa fisiológica, vocabulario emocional, escucha activa, asertividad) mejoran continuamente con práctica deliberada y retroalimentación."
    },
    {
      q: "¿Por qué ayuda tanto poner nombre exacto a una emoción en voz baja o por escrito?",
      a: "Los estudios sobre 'affect labeling' muestran que traducir una sensación difusa en una etiqueta específica ('siento frustración porque esperaba apoyo' en lugar de 'estoy fatal') activa corteza prefrontal y atenúa la reactividad automática de la amígdala."
    },
    {
      q: "¿En qué se diferencia empatía de compasión y por qué evita agotamiento?",
      a: "La empatía emocional pura siente el dolor ajeno como propio (si no se regula puede llevar a fatiga por compasión o parálisis en profesiones de cuidado). La compasión mantiene lucidez amorosa: percibe el sufrimiento ajeno con deseo real de aliviarlo sin hundirse emocionalmente."
    },
    {
      q: "¿La Comunicación No Violenta obliga a aceptar todo lo que quiere el otro?",
      a: "No. Expresar observaciones sin juicios ni ataques no implica ceder derechos propios; te permite formular peticiones concretas con mucha mayor probabilidad de ser escuchado y decidir consecuencias claras si la otra parte persiste en dañar acuerdos."
    },
    {
      q: "¿Cuándo conviene buscar terapia psicológica en lugar de depender solo de guías?",
      a: "Cuando notas patrones repetitivos que dañan tus relaciones o trabajo, episodios frecuentes de desregulación intensa, bloqueo tras duelos o traumas pasados, o ansiedad y tristeza persistentes durante semanas."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-amber-50 to-white py-24 border-b border-amber-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-amber-700 hover:text-amber-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-amber-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-amber-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-amber-200 rotate-3 border-4 border-white">
              <Brain className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Inteligencia <span className="text-amber-600">Emocional</span> Aplicada
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Heart className="w-4 h-4 text-amber-500" /> Psicología y Relaciones (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-amber-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Inteligencia Emocional" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/inteligencia.png" alt="Inteligencia Emocional" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-amber-500 pl-8 bg-amber-50 py-8 rounded-r-3xl pr-6">
            La inteligencia emocional no consiste en suprimir lo que sientes ni sonreír ante conflictos injustos: es la capacidad de leer tus señales fisiológicas y emocionales con precisión para responder conforme a tus valores en lugar de explotar por impulso.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Gran parte de los tropiezos profesionales y personales no ocurren por falta de capacidad técnica o conocimientos, sino por mala gestión del estrés, dificultad para escuchar sin defenderse y ausencia de límites oportunos. En estos 12 capítulos traducimos investigación psicológica de autores como Daniel Goleman, Lisa Feldman Barrett, Marshall Rosenberg y Paul Gilbert en herramientas concretas aplicables hoy mismo.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-amber-400" /> Currículo de Inteligencia Emocional (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-amber-500/30">
                    <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-amber-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="amygdala" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-amber-600" /> 1. El Secuestro de la Amígdala y la Pausa Fisiológica
          </h2>
          <p>
            Ante una crítica inesperada en público o un mensaje percibido como amenaza, el sistema nervioso dispara una respuesta rápida de lucha o huida antes de que la corteza prefrontal analice matices lógicos. Durante esos primeros segundos resulta casi imposible razonar con frialdad; exigirte &quot;calmarme ahora mismo&quot; solo añade tensión. La intervención efectiva empieza en el cuerpo: soltar los hombros, hacer dos exhalaciones más largas que la inhalación (suspiro fisiológico) y posponer la respuesta verbal o escrita unos minutos hasta recuperar acceso al criterio reflexivo.
          </p>
          <p>
            Acordar contigo mismo la regla de &quot;no enviar respuestas importantes en caliente&quot; salva años de relaciones laborales y familiares: escribir el borrador en una nota privada sin destinatario te permite descargar tensión y editar después con calma y claridad.
          </p>

          <h2 id="granularity" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-amber-600" /> 2. Granularidad Emocional: Nombrar con Precisión
          </h2>
          <p>
            Quienes describen su estado interno únicamente con tres palabras vagas (&quot;bien&quot;, &quot;mal&quot;, &quot;estresado&quot;) tienen menos opciones de acción que quienes distinguen entre sentirse abrumado por exceso de tareas, decepcionado por una expectativa incumplida o nervioso ante incertidumbre nueva. A mayor granularidad emocional, más específica es la respuesta útil.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Etiqueta vaga</th>
                  <th>Emoción granular específica</th>
                  <th>Acción práctica derivada</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>&quot;Estoy estresado&quot;</td>
                  <td>Sobrepasado (demasiadas cosas abiertas sin prioridad)</td>
                  <td>Elegir dos tareas clave y posponer explícitamente tres hoy</td>
                </tr>
                <tr>
                  <td>&quot;Estoy enfadado&quot;</td>
                  <td>Frustrado / herido por falta de reconocimiento</td>
                  <td>Comunicar expectativa concreta usando hechos observables</td>
                </tr>
                <tr>
                  <td>&quot;Estoy desmotivado&quot;</td>
                  <td>Fatigado físicamente o desconectado del propósito</td>
                  <td>Revisar descanso real y volver a conectar tarea con sentido</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="pillars" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600" /> 3. Los Cinco Pilares Clásicos de Daniel Goleman
          </h2>
          <p>
            El modelo popularizado por Daniel Goleman organiza la competencia emocional en cinco capacidades entrenables que progresan desde el mundo interno hacia el impacto social:
          </p>
          <p>
            Lo valioso de este mapa gradual es recordar el orden lógico de progreso: resulta muy difícil practicar empatía serena o liderar acuerdos complejos con otras personas si primero no entrenas autoconciencia para notar tu propia tensión interna y autorregulación básica antes de hablar. Trabajar las habilidades emocionales de dentro hacia fuera evita intentar soluciones cosméticas de cortesía superficial que se rompen en cuanto aparece verdadera presión laboral o cansancio acumulado, permitiéndote sostener serenidad práctica incluso durante conversaciones delicadas con clientes o familiares sin caer en impulsividad defensiva.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Autoconciencia:</strong> notar qué disparadores, valores y sesgos orientan tus estados de ánimo.</li>
            <li><strong>Autorregulación:</strong> gestionar impulsos y recuperarte tras reveses sin descargarte en terceros.</li>
            <li><strong>Motivación intrínseca:</strong> sostener constancia guiada por aprendizaje y valores propios más allá de premios inmediatos.</li>
            <li><strong>Empatía:</strong> comprender la perspectiva y estado emocional del interlocutor sin juzgar rápido.</li>
            <li><strong>Habilidades sociales:</strong> construir acuerdos, resolver desacuerdos difíciles y colaborar con respeto.</li>
          </ul>

          <h2 id="nvc" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-amber-600" /> 4. Comunicación No Violenta (CNV): Cuatro Pasos Claros
          </h2>
          <p>
            Cuando una conversación empieza con acusaciones generales (&quot;siempre llegas tarde y no te importa nada&quot;), la otra persona se cierra al instante para defenderse. La estructura de <strong>Comunicación No Violenta</strong> de Marshall Rosenberg reemplaza etiquetas acusatorias por cuatro elementos verificables que facilitan el diálogo sin renunciar a tu postura.
          </p>
          <p>
            Practicar esos cuatro pasos no exige hablar como un robot ni recitar plantillas mecánicas; basta comprender su intención esencial: describir sin etiquetar, hablar en primera persona de cómo impacta en ti y proponer un paso práctico comprobable hacia delante.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Paso de la CNV</th>
                  <th>Ejemplo conflictivo (evitar)</th>
                  <th>Formulación CNV clara</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1. Observación objetiva</td>
                  <td>&quot;Siempre me ignoras en las reuniones.&quot;</td>
                  <td>&quot;En las dos últimas reuniones interrumpiste mi explicación antes de terminar.&quot;</td>
                </tr>
                <tr>
                  <td>2. Sentimiento propio</td>
                  <td>&quot;Haces que me sienta inútil.&quot;</td>
                  <td>&quot;Me sentí frustrado e incómodo en ese momento.&quot;</td>
                </tr>
                <tr>
                  <td>3. Necesidad subyacente</td>
                  <td>(Silencio agresivo)</td>
                  <td>&quot;Necesito espacio para completar el análisis técnico antes de pasar a objeciones.&quot;</td>
                </tr>
                <tr>
                  <td>4. Petición concreta</td>
                  <td>&quot;¡Cambia tu actitud!&quot;</td>
                  <td>&quot;¿Podrías anotar tus dudas y plantearlas al terminar mi bloque de 3 minutos?&quot;</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="empathy" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-amber-600" /> 5. Empatía Cognitiva Frente a Compasión Sostenible
          </h2>
          <p>
            Distinguir empatía cognitiva (entender intelectualmente cómo ve el mundo la otra persona), empatía emocional (contagiarse de su angustia) y compasión activa (preocuparse y actuar de forma equilibrada para ayudar sin destruir tus propios límites) resulta decisivo en medicina, docencia, atención al cliente y liderazgo. Puedes comprender profundamente el enfado de un cliente sin permitir insultos ni asumir cargas que no te corresponden.
          </p>
          <p>
            Cuando acompañes a alguien que atraviesa un momento duro, evita absorber su desesperanza intentando cargar tú solo su problema; ofrecer presencia estable y ayuda acotada real sirve mucho más a largo plazo.
          </p>
          <p>
            Preguntar directamente <em>&quot;¿prefieres hoy que solo te escuche o quieres que pensemos opciones prácticas juntos?&quot;</em> respeta el ritmo de quien sufre y evita desgastar la relación repartiendo consejos apresurados cuando la persona solo necesitaba ser escuchada sin juicio.
          </p>

          <h2 id="regulation" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-amber-600" /> 6. Autorregulación Progresiva Antes, Durante y Después
          </h2>
          <p>
            Regular emociones no empieza cuando ya gritaste, sino mucho antes mediante prevención diaria: cuidar sueño básico, detectar tus señales tempranas de irritabilidad (mandíbula tensa, hablar demasiado rápido, impaciencia) y diseñar reglas anticipadas de higiene relacional, como acordar en pareja o equipo que nadie discute temas críticos pasado cierto nivel de cansancio nocturno o justo después de diez horas seguidas frente a pantallas.
          </p>
          <p>
            Construir ese acuerdo previo en momentos tranquilos otorga a ambas partes una señal respetuosa para pausar conversaciones tensas cuando uno detecta saturación, evitando palabras hirientes improvisadas que luego cuesta semanas reparar dentro del hogar o la oficina.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Termómetro físico rápido:</strong> revisa hambre, sueño acumulado y nivel de ruido antes de responder un desacuerdo; la mitad de discusiones agrias empeoran por puro desgaste biológico.</li>
          </ul>

          <h2 id="vulnerability" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-amber-600" /> 7. Vulnerabilidad Honesta y Seguridad Psicológica
          </h2>
          <p>
            Como documentó extensamente Brené Brown, confundir vulnerabilidad con debilidad genera culturas laborales defensivas donde nadie admite dudas por miedo a parecer incompetente, provocando fallos costosos silenciados hasta que explotan. Decir con serenidad &quot;no sé ese dato todavía, lo verifico hoy&quot; o &quot;esta entrega superó mi capacidad actual y necesito ayuda para priorizar&quot; exige mucho mayor coraje y construye confianza real dentro de cualquier equipo.
          </p>
          <p>
            Eso no significa contar intimidades personales sin filtro a todo el mundo: la vulnerabilidad sana selecciona personas de confianza probada y mantiene claridad profesional sobre responsabilidades asumidas.
          </p>

          <h2 id="leadership" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-amber-600" /> 8. Liderazgo Resonante Frente a Liderazgo Basado en Miedo
          </h2>
          <p>
            El miedo y la presión constante pueden arrancar obediencia rápida a corto plazo, pero apagan creatividad, matan la iniciativa y expulsan a quienes tienen mejores opciones en el mercado. El liderazgo resonante combina claridad exigente en objetivos con escucha cercana, reconocimiento justo en público y correcciones directas y respetuosas en privado, logrando alto desempeño sin clima tóxico.
          </p>
          <p>
            Cada vez que un colaborador señala un riesgo técnico a tiempo en vez de callarlo, la forma en que reacciona el líder ese día define si el equipo seguirá avisando o preferirá ocultar problemas en el futuro.
          </p>

          <h2 id="gilbert" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Brain className="w-8 h-8 text-amber-600" /> 9. Los Tres Sistemas de Regulación de Paul Gilbert
          </h2>
          <p>
            La Terapia Centrada en la Compasión de Paul Gilbert explica que el cerebro humano equilibra tres sistemas motivacionales: el <strong>Sistema de Amenaza</strong> (protegernos del peligro, muy ruidoso hoy ante alertas y comparaciones), el <strong>Sistema de Logro e Impulso</strong> (buscar metas, dopamina y estatus) y el <strong>Sistema de Calma y Afiliación</strong> (seguridad, descanso, vínculo seguro). Cuando una persona vive atascada entre Amenaza e Impulso sin activar nunca el Sistema de Calma, acaba agotada incluso alcanzando sus objetivos profesionales.
          </p>

          <h2 id="listening" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-amber-600" /> 10. Validación Emocional y Escucha sin Arreglar Rápido
          </h2>
          <p>
            Cuando alguien cercano cuenta un problema difícil, nuestro reflejo suele ser interrumpir dando consejos rápidos (&quot;deberías hacer esto&quot;) o minimizar (&quot;tampoco es para tanto&quot;). Validar emocionalmente no significa dar la razón en todo; consiste en reconocer la legitimidad de lo que el otro siente (&quot;entiendo que te sintieras solo al no recibir respuesta ayer&quot;) antes de proponer soluciones si te las piden.
          </p>
          <p>
            Una pregunta sencilla de alto valor antes de hablar es: &quot;¿Prefieres que solo te escuche un momento para desahogarte o quieres que pensemos opciones juntos?&quot;. Ahorra frustración a ambos lados al instante.
          </p>

          <h2 id="boundaries" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-amber-600" /> 11. Límites Saludables Frente a Presión y Manipulación
          </h2>
          <p>
            Un límite sano no busca controlar cómo piensa la otra persona ni darle lecciones morales; describe simplemente qué estás dispuesto a aceptar y qué harás tú si ese acuerdo se rompe. Ejemplos breves y claros (&quot;puedo revisar esto mañana a primera hora, hoy ya cerré jornada&quot; o &quot;quiero hablar de este tema, pero seguiré la conversación solo sin gritos&quot;) protegen relaciones honestas y neutralizan rápido dinámicas de culpa o manipulación.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Sostener con calma sin justificar de más:</strong> cuanto más largas y temerosas son tus explicaciones tras decir no, más margen cree tener quien intenta presionarte para seguir negociando.</li>
          </ul>

          <h2 id="compassionate" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-amber-600" /> 12. Autocompasión Firme en Lugar de Autocrítica Destructiva
          </h2>
          <p>
            Muchos creen erróneamente que tratarse con dureza implacable tras un error garantiza disciplina. La investigación psicológica muestra lo contrario: la vergüenza crónica paraliza y dispara conductas de escape o procrastinación, mientras hablarte con la misma honestidad exigente y trato amable que ofrecerías a un amigo querido —asumiendo errores sin insultarte— acelera la reparación y la constancia real a lo largo de los años.
          </p>
          <p>
            Pregúntate ante un tropiezo laboral o personal qué consejo concreto y respetuoso le darías a alguien a quien aprecias en esa misma situación, y aplícate exactamente ese mismo criterio reparador.
          </p>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-amber-600" /> Preguntas Frecuentes sobre Inteligencia Emocional
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-amber-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://www.ycei.org/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Yale Center for Emotional Intelligence (RULER Framework)</a></li>
              <li><a href="https://www.apa.org/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">American Psychological Association (APA) – Emotions &amp; Regulation</a></li>
              <li><a href="https://hbr.org/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Harvard Business Review – Emotional Intelligence Series</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Practica pausas conscientes entre bloques de trabajo:</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Temporizador de Enfoque y Pausas
              </Link>
            </div>
          </section>

          <AuthorBox category="crecimiento" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="inteligencia-emocional" />

          <div className="bg-amber-500 rounded-[40px] p-10 md:p-16 mt-20 text-slate-950 relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-slate-950 leading-tight">
                Fortalece tu equilibrio con comunicación efectiva y bienestar
              </h2>
              <p className="text-amber-950 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Continúa con nuestras guías de comunicación efectiva, bienestar mental y estoicismo práctico.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-slate-950 text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl flex items-center gap-3">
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
