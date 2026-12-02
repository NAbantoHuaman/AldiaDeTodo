import Link from 'next/link';
import Image from 'next/image';
import {
  Wallet, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Shield, Zap,
  HelpCircle, ArrowRight, Layers, Activity, Search, TrendingUp, Scale
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Psicología del Dinero: Sesgos Cognitivos, Margen de Seguridad y Libertad (2026)",
  description: "Guía práctica en 12 capítulos sobre finanzas conductuales: aversión a la pérdida, ingresos vs estatus, interés compuesto y paciencia, riqueza invisible, suficiencia, sesgo de recencia, razonable vs racional, estatus material, riesgo de cola, gobernanza personal, sesgo de supervivencia y libertad financiera realista.",
  openGraph: {
    title: "Psicología del Dinero: Sesgos Cognitivos, Margen de Seguridad y Libertad (2026)",
    description: "Por qué las decisiones financieras cotidianas dependen más del comportamiento humano y los sesgos cognitivos que de hojas de cálculo complejas.",
    url: "https://aldiadetodo.com/guias/psicologia-dinero",
    type: "article",
    images: [{ url: '/images/guias/psicologia_dinero.png' }]
  },
  alternates: { canonical: '/guias/psicologia-dinero' },
};

export default function GuiaPsicologiaDinero() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Psicología del Dinero: Sesgos Cognitivos, Margen de Seguridad y Libertad (2026)',
    description: 'Manual práctico de economía conductual en 12 capítulos sobre aversión a pérdida, estatus, interés compuesto, sesgos cognitivos, riesgo de cola, reglas automáticas y margen de seguridad.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/psicologia-dinero',
  };

  const chapters = [
    { id: "01", label: "Aversión a la Pérdida", href: "#loss-aversion" },
    { id: "02", label: "Ingresos vs Estatus Social", href: "#ego" },
    { id: "03", label: "Psicología del Interés Compuesto", href: "#compounding" },
    { id: "04", label: "Rich vs Wealthy: Lo Invisible", href: "#wealth" },
    { id: "05", label: "Definir Tu Propio 'Suficiente'", href: "#enough" },
    { id: "06", label: "Sesgo de Recencia", href: "#recency" },
    { id: "07", label: "Razonable Frente a Racional", href: "#survival" },
    { id: "08", label: "La Paradoja del Estatus", href: "#status" },
    { id: "09", label: "Riesgo de Cola y Margen", href: "#tail-risk" },
    { id: "10", label: "Reglas Frente a Impulsos", href: "#governance" },
    { id: "11", label: "Sesgo de Supervivencia", href: "#survivor" },
    { id: "12", label: "El Dividendo de la Tranquilidad", href: "#freedom" },
  ];

  const faqs = [
    {
      q: "¿Por qué cuesta tanto ahorrar incluso después de recibir un aumento salarial?",
      a: "Por la inflación del estilo de vida (lifestyle creep): al subir los ingresos, el cerebro reajusta enseguida qué considera 'necesidades básicas', sumando alquileres más caros, suscripciones o cuotas de vehículo que dejan el ahorro mensual igual o menor que antes. Automatizar el ahorro el mismo día de cobro rompe esa inercia."
    },
    {
      q: "¿Qué descubrieron Kahneman y Tversky sobre la aversión a las pérdidas?",
      a: "En promedio, perder una cantidad de dinero genera un malestar psicológico aproximadamente el doble de intenso que la satisfacción de ganar esa misma cantidad. Ese sesgo lleva a vender inversiones buenas en pánico durante caídas pasajeras o conservar posiciones malas años esperando 'al menos empatar'."
    },
    {
      q: "¿Qué es exactamente el sesgo de supervivencia cuando analizamos historias de éxito?",
      a: "Consiste en estudiar únicamente a las pocas empresas o personas que sobrevivieron y se hicieron visibles tras asumir riesgos extremos, ignorando a miles que aplicaron exactamente la misma apuesta imprudente y quebraron en silencio. Evaluar decisiones exige mirar probabilidades completas, no anécdotas de ganadores."
    },
    {
      q: "¿Cuál es la diferencia práctica entre plan financiero racional y razonable?",
      a: "Una hoja de cálculo estrictamente racional podría maximizar retorno esperando que nunca tengas miedo ni emergencias. Un plan razonable asume que eres humano, incluye un fondo de liquidez tranquila para dormir en paz y evita estrategias que te hagan abandonar el plan a mitad de una crisis."
    },
    {
      q: "¿Cómo evitar compras impulsivas en promociones o cuotas sin intereses?",
      a: "Aplica una regla de enfriamiento de 48 horas para cualquier compra no esencial superior a cierto umbral, evalúa siempre el precio total en horas reales de tu trabajo (no en cuotas pequeñas mensuales) y revisa tus extractos una vez al mes sin culpa pero con números reales."
    },
    {
      q: "¿Cuál es el objetivo práctico más valioso del ahorro más allá del lujo?",
      a: "Comprar margen de maniobra y tiempo propio: poder rechazar un empleo tóxico, cuidar a un familiar enfermo sin endeudarte, negociar sin pánico o atravesar un trimestre lento siendo independiente sin desesperación."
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
              <Wallet className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Psicología <span className="text-amber-600">del Dinero</span> y Decisiones
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><TrendingUp className="w-4 h-4 text-amber-500" /> Finanzas Conductuales (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-amber-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Psicología del Dinero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/psicologia_dinero.png" alt="Psicología del Dinero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <strong>Aviso informativo:</strong> Esta guía es exclusivamente educativa sobre finanzas conductuales y gestión personal. No constituye asesoramiento financiero, fiscal ni recomendación de compra o venta de activos específicos; evalúa siempre tus circunstancias con un asesor autorizado en tu país.
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-amber-500 pl-8 bg-amber-50 py-8 rounded-r-3xl pr-6">
            Manejar bien las finanzas personales tiene menos que ver con fórmulas matemáticas avanzadas y mucho más con temperamento: controlar impulsos de estatus, respetar el riesgo y diseñar reglas automáticas para cuando las emociones presionan.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Todos conocemos personas con ingresos modestos que construyen tranquilidad financiera sólida con constancia, frente a profesionales muy bien pagados que viven ahogados por cuotas y deudas de consumo. La diferencia rara vez está en conocimientos contables secretos, sino en sesgos psicológicos cotidianos estudiados por la economía conductual (Daniel Kahneman, Richard Thaler) y principios simples de margen de seguridad. Este manual desglosa esos 12 mecanismos.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-amber-400" /> Currículo de Psicología del Dinero (12 Capítulos)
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

          <h2 id="loss-aversion" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-amber-600" /> 1. Aversión a la Pérdida y Sesgos de Decisión
          </h2>
          <p>
            El cerebro humano evolucionó para sobrevivir a escasez física inmediata, no para interpretar carteras a veinte años vistas ni tarjetas de crédito sin fricción. Como demostró la Teoría Prospectiva de Kahneman y Tversky, el dolor emocional de una pérdida pesa aproximadamente el doble que la alegría de una ganancia equivalente. Eso explica por qué tantos ahorradores revisan precios diarios con angustia y venden en el peor momento o, en sentido contrario, se aferran al sesgo del costo hundido negándose a cancelar suscripciones o proyectos ruinosos solo porque &quot;ya invertí demasiado ahí&quot;.
          </p>

          <h2 id="ego" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-amber-600" /> 2. La Brecha del Ego: Ingresos Altos Frente a Patrimonio Real
          </h2>
          <p>
            El ahorro real no depende solo de cuánto ganas ni de rendimientos extraordinarios, sino del espacio que existe entre tu ego y tus ingresos. Cuando cada aumento salarial se traduce inmediatamente en una casa más costosa, cenas frecuentes o tecnología renovada por estatus, tu capacidad de maniobra sigue igual de frágil que cuando ganabas la mitad. Quien vive cómodamente por debajo de sus posibilidades acumula libertad en silencio mes a mes.
          </p>
          <p>
            Una regla práctica muy efectiva al recibir un aumento o ingreso extra es aplicar la división 50/50 de futuro: destinar la mitad del incremento mensual automáticamente a ahorro o amortización de deuda, y disfrutar la otra mitad en mejoras de vida sin culpa. Así percibes progreso hoy mientras aceleras tu tranquilidad futura.
          </p>

          <h2 id="compounding" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-amber-600" /> 3. Interés Compuesto: El Obstáculo Psicológico de la Paciencia
          </h2>
          <p>
            Matemáticamente todos entienden el crecimiento exponencial, pero emocionalmente resulta contraintuitivo: durante los primeros cinco a siete años de ahorro disciplinado, el progreso parece lento y tentadoramente pequeño frente a promesas virales de dinero rápido. Quienes interrumpen el proceso cambiando de estrategia cada año nunca llegan al tramo donde los rendimientos acumulados empiezan a aportar más que las aportaciones mensuales nuevas. En interés compuesto, evitar interrupciones y deudas tóxicas vale más que buscar atajos de alto riesgo.
          </p>
          <p>
            Además, conviene recordar la asimetría del interés compuesto en sentido inverso: en préstamos de consumo o tarjetas rotativas al 30–60% anual, la capitalización juega implacablemente en tu contra duplicando la deuda original si pagas solo cuotas mínimas. Priorizar la liquidación de deudas caras antes de asumir riesgos complejos es la decisión más rentable disponible.
          </p>

          <h2 id="wealth" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-amber-600" /> 4. Rich vs Wealthy: Lo Visible Frente a la Riqueza Invisible
          </h2>
          <p>
            Juzgar el éxito ajeno por relojes, coches o viajes publicados en redes es la trampa óptica más común de las finanzas modernas: lo único que demuestra gastar cien mil dólares es exactamente que tienes cien mil dólares menos en tu cuenta (o una cuota mensual alta pendiente con el banco). La riqueza real (<em>wealth</em>) es invisible por definición: son las opciones no gastadas, los ahorros invertidos con horizonte largo y la liquidez que te protege cuando llega un imprevisto médico o laboral.
          </p>

          <h2 id="enough" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-amber-600" /> 5. El Concepto de &quot;Suficiente&quot;: Poner Límite a la Escalera
          </h2>
          <p>
            Si tus metas financieras suben automáticamente un peldaño cada vez que alcanzas el anterior, jamás experimentarás paz independientemente de la cifra en tu cuenta. Peor aún: mover la portería constantemente empuja a personas ya resueltas a asumir riesgos legales, de reputación o de agotamiento innecesarios por conseguir dinero que no mejora su bienestar cotidiano. Definir qué nivel de vida tranquilo es realmente suficiente para ti protege tanto tu salud como tus logros previos.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Tres elementos que jamás conviene arriesgar por dinero extra:</strong> salud física y sueño, tranquilidad familiar y reputación profesional ganada durante años.</li>
          </ul>

          <h2 id="recency" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-amber-600" /> 6. Sesgo de Recencia y Amnesia Histórica del Mercado
          </h2>
          <p>
            El cerebro proyecta indefinidamente lo ocurrido en los últimos doce meses: tras dos años de subidas seguidas casi todo el mundo asume que los precios nunca volverán a corregir y acepta valoraciones absurdas; tras seis meses de caídas, muchos aseguran que nada volverá a recuperarse jamás. Recordar que los ciclos económicos incluyen recesiones periódicas te prepara para mantener tu plan equilibrado sin euforia en las cumbres ni pánico en los valles.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Sesgo cognitivo</th>
                  <th>Cómo se manifiesta</th>
                  <th>Regla práctica neutralizadora</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aversión a la pérdida</td>
                  <td>Pánico ante caídas temporales o apego al costo hundido</td>
                  <td>Separar dinero necesario en 1–3 años en liquidez segura</td>
                </tr>
                <tr>
                  <td>Sesgo de recencia</td>
                  <td>Creer que la tendencia del último año durará siempre</td>
                  <td>Revisar historial largo y rebalancear con calendario fijo</td>
                </tr>
                <tr>
                  <td>Contabilidad mental</td>
                  <td>Tratar un bono extra como &quot;dinero gratis&quot; para gastar sin freno</td>
                  <td>Aplicar el mismo reparto 50/30/20 o meta de deuda a ingresos extras</td>
                </tr>
                <tr>
                  <td>Sesgo de supervivencia</td>
                  <td>Imitar apuestas arriesgadas solo mirando al ganador famoso</td>
                  <td>Evaluar riesgos completos y tasa de fracaso del grupo</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="survival" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600" /> 7. Supervivencia: Ser Razonable Antes que Fríamente Racional
          </h2>
          <p>
            Un consejo financiero puramente teórico puede afirmar que conviene endeudarse al 100% si el interés esperado a treinta años supera al costo del préstamo. Sin embargo, el ser humano no es una hoja de cálculo: ante pérdida temporal de empleo o enfermedad familiar, la falta de margen destruye el sueño y obliga a liquidar activos en el peor momento. Preferir una estructura razonable con un colchón de efectivo sólido garantiza seguir en el juego pase lo que pase.
          </p>

          <h2 id="status" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-amber-600" /> 8. La Paradoja del Coche de Lujo y el Estatus
          </h2>
          <p>
            Cuando observas pasar a alguien en un automóvil llamativo, casi nunca piensas en admirar al conductor anónimo; te imaginas a ti mismo sentado al volante buscando la admiración de los demás. Esa paradoja demuestra por qué comprar objetos caros pensando en ganar respeto ajeno rara vez funciona como esperamos: la atención de desconocidos es fugaz y se dirige al objeto, mientras las personas que realmente te aprecian valoran carácter, trato y generosidad por encima de logotipos.
          </p>

          <h2 id="tail-risk" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-amber-600" /> 9. Riesgo de Cola y Margen de Seguridad (Margin of Safety)
          </h2>
          <p>
            Incluso si un escenario grave tiene solo un 2% de probabilidad al año, en cuarenta años de vida laboral es casi seguro atravesar al menos un evento inesperado serio (recesión sectorial, cambio tecnológico abrupto, emergencia médica o imprevisto familiar). Construir <strong>margen de seguridad</strong> significa asumir que lo imprevisible ocurrirá: evitar concentrar todo tu patrimonio y tu salario en la misma empresa o sector, contratar seguros básicos adecuados (salud, responsabilidad civil donde corresponda) y mantener liquidez de emergencia de 3 a 6 meses de gastos reales.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Capa financiera</th>
                  <th>Objetivo principal</th>
                  <th>Criterio conductual</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1. Fondo de emergencia líquido</td>
                  <td>Cubrir 3–6 meses de gastos básicos esenciales</td>
                  <td>Nunca arriesgarlo en activos volátiles aunque dé menos interés</td>
                </tr>
                <tr>
                  <td>2. Deudas de alto interés</td>
                  <td>Eliminar tarjetas rotativas y créditos de consumo</td>
                  <td>Retorno garantizado al evitar intereses de dos dígitos</td>
                </tr>
                <tr>
                  <td>3. Metas a mediano/largo plazo</td>
                  <td>Vivienda, educación, retiro o proyectos futuros</td>
                  <td>Automatizar aportes y evitar mirar variaciones cada hora</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="governance" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-amber-600" /> 10. Gobernanza Personal: Reglas Escritas Frente a Impulsos
          </h2>
          <p>
            Tomar decisiones importantes en medio de una caída bursátil o frente a una oferta relámpago de fin de semana garantiza decidir con la parte emocional del cerebro. Redacta por escrito una página breve de reglas personales en un día tranquilo: qué porcentaje de tu ingreso pasa automáticamente a ahorro nada más cobrar, cuántos meses cubre tu fondo de reserva, qué tope tiene tu ocio mensual sin culpa y cuánto tiempo esperas antes de cualquier gasto extraordinario.
          </p>
          <p>
            Eliminar puntos de fricción —como programar transferencia automática al día siguiente del cobro o desinstalar aplicaciones de compra rápida del móvil— logra mucha mayor constancia que depender de fuerza de voluntad cansada al final del mes.
          </p>

          <h2 id="survivor" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-amber-600" /> 11. El Sesgo de Supervivencia y las Promesas Fáciles
          </h2>
          <p>
            Cada ciclo económico produce ídolos mediáticos que atribuyen su fortuna a genialidad infalible cuando en muchos casos combinaron suerte puntual con apalancamiento extremo. Como solo entrevistamos al puñado que acertó la apuesta y nunca vemos a los miles que perdieron sus ahorros copiando la misma estrategia concentrada, el sesgo de supervivencia distorsiona nuestra percepción del riesgo. Desconfía siempre de capturas de ganancias rápidas en redes sociales y recuerda que resultados sostenibles a diez años pesan infinitamente más que un golpe de suerte trimestral.
          </p>

          <h2 id="freedom" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-amber-600" /> 12. Libertad Cotidiana: El Dividendo de Controlar Tu Tiempo
          </h2>
          <p>
            El mayor beneficio del dinero bien gestionado rara vez es acumular posesiones de exhibición: es recuperar control sereno sobre tu agenda, poder dormir tranquilo sabiendo que un gasto inesperado del coche o una reparación doméstica no desbarata el mes, y construir un presupuesto realista 50/30/20 donde el disfrute presente convive en paz con la seguridad de tu yo futuro.
          </p>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-amber-600" /> Preguntas Frecuentes sobre Psicología del Dinero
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
              <li><a href="https://www.apa.org/topics/money" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">American Psychological Association – Stress and Money</a></li>
              <li><a href="https://www.nobelprize.org/prizes/economic-sciences/2017/summary/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Nobel Prize in Economic Sciences 2017 – Behavioral Economics (Richard H. Thaler)</a></li>
              <li><a href="https://www.finanzasparatodos.es/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Finanzas para Todos – Plan de Educación Financiera</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Organiza hoy tus necesidades, ahorro y gustos con cifras concretas:</span>
              <Link href="/herramientas/calculadora-50-30-20" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Calculadora de Presupuesto 50/30/20
              </Link>
            </div>
          </section>

          <AuthorBox category="finanzas" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="psicologia-dinero" />

          <div className="bg-amber-500 rounded-[40px] p-10 md:p-16 mt-20 text-slate-950 relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-slate-950 leading-tight">
                Pasa de la mentalidad financiera a tu plan práctico
              </h2>
              <p className="text-amber-950 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Complementa esta guía con nuestras herramientas gratuitas para calcular tu fondo de emergencia e interés compuesto.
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
