import Link from 'next/link';
import Image from 'next/image';
import {
  Anchor, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Shield, Zap,
  HelpCircle, ArrowRight, Layers, Activity, Search, Brain, Target
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Estoicismo Práctico: Dicotomía del Control, Virtudes y Serenidad Real (2026)",
  description: "Guía práctica en 12 capítulos sobre filosofía estoica aplicada hoy: dicotomía del control, cuatro virtudes cardinales, amor fati, ciudadela interior, memento mori, examen diario, premeditatio malorum, simpatía, incomodidad voluntaria, estoicismo vs nihilismo, diarios y liderazgo.",
  openGraph: {
    title: "Estoicismo Práctico: Dicotomía del Control, Virtudes y Serenidad Real (2026)",
    description: "Ejercicios filosóficos concretos de Epicteto, Séneca y Marco Aurelio para tomar mejores decisiones y gestionar la incertidumbre diaria.",
    url: "https://aldiadetodo.com/guias/estoicismo-practico",
    type: "article",
    images: [{ url: '/images/guias/estoicismo.png' }]
  },
  alternates: { canonical: '/guias/estoicismo-practico' },
};

export default function GuiaEstoicismo() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Estoicismo Práctico: Dicotomía del Control, Virtudes y Serenidad Real (2026)',
    description: 'Manual práctico de estoicismo moderno en 12 capítulos cubriendo control, virtudes, premeditatio malorum, examen diario, diarios filosóficos y liderazgo ético.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/estoicismo-practico',
  };

  const chapters = [
    { id: "01", label: "Dicotomía del Control", href: "#control" },
    { id: "02", label: "Las 4 Virtudes Cardinales", href: "#virtudes" },
    { id: "03", label: "Amor Fati sin Resignación", href: "#amorfati" },
    { id: "04", label: "La Ciudadela Interior", href: "#ciudadela" },
    { id: "05", label: "Memento Mori y Prioridad", href: "#memento" },
    { id: "06", label: "Examen de Conciencia Diario", href: "#examen" },
    { id: "07", label: "Premeditatio Malorum", href: "#premeditatio" },
    { id: "08", label: "Simpatía Universal (Oikeiosis)", href: "#simpatia" },
    { id: "09", label: "Incomodidad Voluntaria", href: "#incomodidad" },
    { id: "10", label: "Estoicismo vs Nihilismo", href: "#versus" },
    { id: "11", label: "Diarios y Epístolas", href: "#escritura" },
    { id: "12", label: "Liderazgo en Crisis", href: "#liderazgo" },
  ];

  const faqs = [
    {
      q: "¿Ser estoico significa reprimir emociones o no sentir tristeza?",
      a: "No. Es el mito más extendido sobre el estoicismo (derivado del adjetivo coloquial con minúscula). Los estoicos reconocían que el primer sobresalto emocional (propatheia) es humano e involuntario. Lo que trabajan es el segundo paso: no alimentar la furia o el pánico con juicios catastróficos, respondiendo con lucidez y ética."
    },
    {
      q: "¿El estoicismo fomenta pasividad frente a injusticias?",
      a: "Todo lo contrario. Epicteto, esclavo liberto, y Marco Aurelio, emperador en plena frontera militar, insistían en que la virtud de la justicia exige actuar activamente por el bien común. Aceptar la realidad del presente significa no perder energía maldiciendo hechos ya ocurridos para actuar mejor desde este segundo en adelante."
    },
    {
      q: "¿Cómo se relaciona la filosofía estoica con la terapia cognitivo-conductual moderna?",
      a: "Sus fundadores (Albert Ellis y Aaron Beck) citaron explícitamente a Epicteto y Marco Aurelio al formular su idea central: no nos perturban directamente los hechos externos, sino la interpretación y las creencias automáticas que añadimos sobre esos hechos."
    },
    {
      q: "¿Qué libros primarios conviene leer primero sin abrumarse?",
      a: "El Manual (Enquiridión) de Epicteto es breve y directo para empezar; las Cartas a Lucilio de Séneca ofrecen consejos prácticos cercanos sobre tiempo y amistad; y las Meditaciones de Marco Aurelio muestran notas íntimas de un gobernante recordándose paciencia y deber cada noche."
    },
    {
      q: "¿La premeditatio malorum no genera ansiedad innecesaria?",
      a: "Si se confunde con rumiación pesimista sin plan, sí perjudica. Bien practicada dura un par de minutos tranquilos: visualizas qué contratiempo realista puede surgir hoy (retraso de vuelo, falla técnica, crítica dura), defines de antemano tu respuesta serena y regresas tranquilo al presente."
    },
    {
      q: "¿Cuánto tiempo al día requiere practicar ejercicios estoicos?",
      a: "Con diez minutos diarios basta: cinco por la mañana preparando expectativas realistas ante posibles fricciones, y cinco antes de dormir revisando en tres preguntas qué hiciste bien, dónde actuaste por impulso y qué ajustar mañana."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-stone-100 to-white py-24 border-b border-stone-200/50">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-stone-700 hover:text-stone-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-stone-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-stone-800 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-stone-200 rotate-3 border-4 border-white">
              <Anchor className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Estoicismo <span className="text-stone-700">Práctico</span>: Claridad &amp; Carácter
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Brain className="w-4 h-4 text-stone-700" /> Filosofía Aplicada (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-stone-700" /> Edición 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Estoicismo Práctico" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/estoicismo.png" alt="Estoicismo Práctico" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-stone-600 pl-8 bg-stone-50 py-8 rounded-r-3xl pr-6">
            El estoicismo clásico no es una pose fría ni resignación frente al destino: es un conjunto de herramientas cotidianas para distinguir dónde termina tu responsabilidad, actuar con integridad y conservar paz mental cuando el entorno es incierto.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Hoy abundan citas breves descontextualizadas en redes sociales que convierten una filosofía ética profunda en simples eslóganes de productividad dura. Sin embargo, para Zenón, Séneca, Epicteto y Marco Aurelio, filosofar significaba entrenar el juicio práctico en medio de enfermedades, conflictos laborales, pérdidas y presiones sociales. En estos 12 capítulos rescatamos los ejercicios originales completos con aplicaciones concretas a la vida diaria.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-stone-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-stone-300" /> Currículo de Estoicismo Práctico (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-stone-500/30">
                    <span className="w-8 h-8 rounded-lg bg-stone-500/20 text-stone-300 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-stone-300 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="control" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Target className="w-8 h-8 text-stone-700" /> 1. La Dicotomía del Control en Decisiones Diarias
          </h2>
          <p>
            El Enquiridión de Epicteto abre con una distinción implacable: algunas cosas dependen por completo de nosotros (nuestras opiniones, valores, preparación, honestidad y decisiones presentes) y muchas otras no dependen plenamente de nosotros (la opinión ajena, las caídas de mercado, el tráfico o el pasado). Gran parte del agotamiento emocional proviene de gastar fuerza intentando forzar resultados que pertenecen al segundo grupo.
          </p>
          <p>
            En situaciones mixtas —como buscar empleo o lanzar un proyecto— William Irvine propone pensar en metas internas: no controles directamente si la empresa contrata mañana, sino cuántas postulaciones cuidadas envías, cómo preparas tu portafolio y con qué serenidad respondes a cada rechazo.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Ámbito</th>
                  <th>Fuera de tu control directo</th>
                  <th>Bajo tu control completo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Trabajo y carrera</td>
                  <td>Decisiones de ascenso, recortes de sector, humor de clientes</td>
                  <td>Calidad de tu trabajo, aprendizaje continuo, trato respetuoso</td>
                </tr>
                <tr>
                  <td>Salud y energía</td>
                  <td>Predisposición genética o imprevistos agudos</td>
                  <td>Horarios de sueño, alimentación, movimiento y chequeos médicos</td>
                </tr>
                <tr>
                  <td>Relaciones</td>
                  <td>Reacción de la otra persona o si agradece un favor</td>
                  <td>Claridad al comunicar límites, escucha sincera y coherencia</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="virtudes" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-stone-700" /> 2. Las Cuatro Virtudes Cardinales como Brújula
          </h2>
          <p>
            Para los estoicos, el bienestar profundo (<em>eudaimonía</em>) no depende de acumular posesiones ni comodidad externa, sino de cultivar carácter a través de cuatro virtudes prácticas interconectadas que orientan cada decisión difícil.
          </p>
          <p>
            Cuando dudas frente a un dilema laboral o personal complejo, pasar la situación brevemente por esas cuatro virtudes actúa como filtro inmediato: qué es sensato saber y verificar (sabiduría), qué exige no acobardarse por comodidad (coraje), qué respeta honestamente a los demás (justicia) y qué evita caer en impulsividad excesiva (templanza).
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Virtud</th>
                  <th>Definición práctica</th>
                  <th>Ejemplo cotidiano</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sabiduría práctica (<em>Phronesis</em>)</td>
                  <td>Distinguir hechos de interpretaciones apresuradas</td>
                  <td>Esperar veinte minutos antes de responder un correo molesto</td>
                </tr>
                <tr>
                  <td>Coraje (<em>Andreia</em>)</td>
                  <td>Hacer lo correcto pese a incomodidad o miedo</td>
                  <td>Admitir un error propio a tiempo ante el equipo</td>
                </tr>
                <tr>
                  <td>Justicia (<em>Dikaiosyne</em>)</td>
                  <td>Tratar con equidad y aportar al bien común</td>
                  <td>Dar crédito público a quien hizo el trabajo aunque no esté presente</td>
                </tr>
                <tr>
                  <td>Templanza (<em>Sophrosyne</em>)</td>
                  <td>Moderación frente a excesos e impulsos</td>
                  <td>Frenar compras impulsivas o una hora extra innecesaria de pantallas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="amorfati" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-stone-700" /> 3. Amor Fati: Usar el Obstáculo como Material de Trabajo
          </h2>
          <p>
            <em>Amor fati</em> (amar lo que sucede, término acuñado siglos después por Nietzsche en sintonía con Epicteto y Marco Aurelio) no implica fingir que una pérdida o enfermedad sea agradable. Significa aceptar el hecho real sin negación estéril y preguntarte qué virtud puedes entrenar ahora a partir de esa circunstancia. Como escribía Marco Aurelio: &quot;La mente convierte el obstáculo en su camino&quot;: un retraso obliga a practicar paciencia; un proyecto cancelado libera atención para algo más valioso.
          </p>
          <p>
            En lo cotidiano, sustituye la queja refleja (&quot;esto no debería haberme pasado justo hoy&quot;) por la pregunta operativa inmediata: &quot;Esto ya ocurrió; ¿qué acción serena y útil depende ahora mismo de mí?&quot;.
          </p>
          <p>
            Aceptar serenamente un contratiempo no significa conformismo pasivo ante injusticias evitables; significa dejar de gastar energía peleando mentalmente contra un hecho ya consumado para canalizar toda tu lucidez en corregir lo corregible desde este preciso instante. Cuanto antes aceptas el tablero real que tienes delante sin negarlo con excusas emocionales, antes encuentras margen práctico para mejorar el resultado siguiente con serenidad y firmeza ética, recordando siempre qué acciones honestas permanecen bajo tu responsabilidad directa aunque el entorno cambie de golpe.
          </p>

          <h2 id="ciudadela" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Anchor className="w-8 h-8 text-stone-700" /> 4. La Ciudadela Interior Frente al Ruido Externo
          </h2>
          <p>
            Cuando el ruido de notificaciones, crisis ajenas o discusiones estériles te desborda, Marco Aurelio recomendaba retirarse brevemente a esa &quot;ciudadela interior&quot;: no un viaje lejano ni semanas sin obligaciones, sino unos segundos conscientes de distancia mental para recordar que ningún comentario hostil puede obligarte a responder con bajeza salvo que tu propio juicio lo consienta.
          </p>
          <p>
            Un recurso breve muy útil consiste en observar los hechos desnudos sin adjetivos dramáticos: en vez de &quot;esta reunión es un desastre total&quot;, describir objetivamente &quot;hay un desacuerdo de plazos que requiere definir dos opciones por escrito&quot;.
          </p>
          <p>
            Practicar esa pausa física —respirar lento dos veces, relajar hombros y nombrar el hecho neutro en voz baja o en papel— interrumpe casi al instante la escalada emocional que suele transformar un malentendido menor en ruptura duradera.
          </p>

          <h2 id="memento" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-stone-700" /> 5. Memento Mori: Claridad Sobre la Finitud del Tiempo
          </h2>
          <p>
            Recordar nuestra mortalidad (<em>memento mori</em>) no busca melancolía mórbida, sino urgencia sana para dejar de posponer lo importante y dejar de malgastar tardes enteras en rencores triviales o vanidad vacía. Séneca señalaba en <em>Sobre la brevedad de la vida</em> que la vida no es tan corta: la acortamos nosotros entregándola sin darnos cuenta a personas indiferentes, quejas constantes y ocupaciones sin propósito claro.
          </p>
          <p>
            Al despertar cada mañana, pregúntate qué única conversación pendiente, abrazo o trabajo con sentido agradecerías haber hecho hoy si esta semana fuera especialmente breve.
          </p>
          <p>
            Apreciar hoy con atención despierta la risa de tus hijos, una caminata tranquila o el trabajo bien hecho transforma rutinas aparentemente corrientes en tiempo vivido con gratitud honda antes de que pasen los años en piloto automático.
          </p>

          <h2 id="examen" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-stone-700" /> 6. Examen de Conciencia Nocturno sin Culpa Estéril
          </h2>
          <p>
            Séneca practicaba cada noche antes de dormir un breve tribunal sereno consigo mismo, no para castigarse con culpa improductiva, sino como un entrenador revisando la partida. Dedica cinco minutos al cierre del día a responder por escrito:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li>¿En qué momento actué con precipitación, enfado innecesario o falta de honestidad?</li>
            <li>¿Qué manejé hoy con calma o coraje que antes me habría desbordado?</li>
            <li>¿Qué haré distinto si mañana surge una situación parecida?</li>
          </ul>

          <h2 id="premeditatio" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-stone-700" /> 7. Premeditatio Malorum: Ensayo Mental Preventivo
          </h2>
          <p>
            Mientras el optimismo ingenuo choca brutalmente con el primer imprevisto, la <em>premeditatio malorum</em> inmuniza contra la sorpresa paralizante. Antes de una negociación, viaje o lanzamiento complejo, dedica dos minutos a preguntar qué podría fallar (un proveedor no entrega a tiempo, un cliente rechaza la propuesta, se cae la conexión) y traza un plan B sobrio. El impacto emocional se reduce drásticamente cuando un tropiezo ya estaba contemplado en tus escenarios previos.
          </p>
          <p>
            El complemento equilibrado de este ejercicio es valorar conscientemente lo que hoy sí funciona bien —salud básica, techo, amigos leales, herramientas útiles— antes de que una pérdida pasajera nos lo recuerde demasiado tarde.
          </p>

          <h2 id="simpatia" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-stone-700" /> 8. Simpatía Universal y Vínculo Humano (Oikeiosis)
          </h2>
          <p>
            Un rasgo olvidado por el individualismo moderno es que el estoicismo es profundamente comunitario. Mediante el concepto de <em>oikeiosis</em> (círculos concéntricos de cuidado de Hierocles), el practicante entrena extender su consideración desde sí mismo y su familia hacia vecinos, colegas y desconocidos. Comprender que muchas personas actúan mal por ignorancia, miedo o cansancio permite corregir abusos o poner límites firmes sin llenarse de odio personal.
          </p>
          <p>
            Como resumía Marco Aurelio al recordar la cooperación humana: hemos nacido para colaborar igual que los pies, las manos y los párpados; guardar rencor crónico daña ante todo a quien lo carga en silencio.
          </p>

          <h2 id="incomodidad" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-stone-700" /> 9. Incomodidad Voluntaria para Perder Miedo a la Carencia
          </h2>
          <p>
            Séneca aconsejaba vivir deliberadamente unos días al mes con ropa sencilla y comida austera para comprobar de primera mano que el miedo a perder comodidades es mucho más grande que la experiencia real de vivir con menos. Practicar pequeños gestos voluntarios —caminar bajo clima fresco, ayunar brevemente si tu salud lo permite, dormir sin teléfono junto a la cama o iniciar una conversación incómoda pospuesta— recuerda que tu serenidad no depende de que todo esté perfecto.
          </p>

          <h2 id="versus" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-stone-700" /> 10. Estoicismo Frente a Nihilismo y Positividad Tóxica
          </h2>
          <p>
            El nihilismo concluye que, como nada garantiza permanencia, nada merece esfuerzo ético. La positividad tóxica exige sonreír negando problemas legítimos. El estoicismo se sitúa en un realismo luminoso: precisamente porque el tiempo es breve y los resultados externos son inciertos, vale la pena cuidar cada gesto cotidiano con excelencia moral, gratitud por lo presente y compromiso útil con la comunidad.
          </p>

          <h2 id="escritura" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-stone-700" /> 11. Diarios Filosóficos y Escritura Terapéutica
          </h2>
          <p>
            <em>Meditaciones</em> nunca nació como libro publicado: eran apuntes personales de Marco Aurelio escribiéndose en segunda persona para recordarse paciencia antes de volver al campamento militar. Sacar los miedos y enredos mentales de tu cabeza hacia un cuaderno físico reduce la rumiación circular, obliga a nombrar hechos objetivos con precisión y crea un historial honesto de tu propia maduración emocional con el paso de los meses.
          </p>
          <p>
            No necesitas escribir páginas literarias largas: tres frases claras cada mañana sobre tu intención del día y tres al acostarte bastan para notar cambios claros en claridad y paciencia en cuestión de semanas.
          </p>

          <h2 id="liderazgo" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Anchor className="w-8 h-8 text-stone-700" /> 12. Liderazgo Sereno en Tiempos de Crisis
          </h2>
          <p>
            El temperamento de quien coordina un equipo o familia se contagia en minutos durante una crisis. Un líder entrenado en serenidad estoica escucha todos los hechos antes de reaccionar, separa el error puntual de la dignidad de quien lo cometió, protege la calma del grupo asumiendo responsabilidad sin teatralidad y recuerda que las rachas difíciles pasan manteniendo coherencia con los principios propios.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Regla en desacuerdos graves:</strong> pregunta primero &quot;¿qué parte de este problema depende de nosotros ahora?&quot; antes de repartir culpas pasadas.</li>
          </ul>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-stone-700" /> Preguntas Frecuentes sobre Estoicismo Práctico
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-stone-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://plato.stanford.edu/entries/stoicism/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Stanford Encyclopedia of Philosophy – Stoicism</a></li>
              <li><a href="https://iep.utm.edu/stoicism/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Internet Encyclopedia of Philosophy – Ancient Stoicism</a></li>
              <li><a href="https://www.apa.org/ptsd-guideline/patients-and-families/cognitive-behavioral" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">American Psychological Association – Cognitive Behavioral Approaches</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Dedica diez minutos diarios de calma y enfoque intencional:</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Temporizador de Enfoque y Pausas
              </Link>
            </div>
          </section>

          <AuthorBox category="crecimiento" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="estoicismo-practico" />

          <div className="bg-stone-900 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Une filosofía práctica con inteligencia emocional y bienestar
              </h2>
              <p className="text-stone-200 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Continúa con nuestras guías de inteligencia emocional, bienestar mental y gestión serena del tiempo.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-stone-900 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-stone-100 transition-all shadow-xl flex items-center gap-3">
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
