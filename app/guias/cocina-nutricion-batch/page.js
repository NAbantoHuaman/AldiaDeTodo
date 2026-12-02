import Link from 'next/link';
import Image from 'next/image';
import {
  Utensils, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Activity, Zap,
  HelpCircle, ArrowRight, Layers, Shield, Clock, Search, Wrench
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Cocina y Nutrición Batch: Seguridad Alimentaria, Técnica y Menú Semanal (2026)",
  description: "Guía práctica en 18 capítulos sobre batch cooking eficiente y seguro: flujo de cocina ordenado, control térmico, seguridad HACCP doméstica (temperaturas seguras y conservación), cocción al vacío, inventario de despensa, congelado sin quemaduras, biodisponibilidad, fermentados, mise en place, salsas base, utensilios, método 5S, proteínas, vegetales, menú modular, materiales en contacto, ahorro sin desperdicio y constancia.",
  openGraph: {
    title: "Cocina y Nutrición Batch: Seguridad Alimentaria, Técnica y Menú Semanal (2026)",
    description: "Prepara bases saludables para toda la semana en pocas horas cuidando sabor, textura y seguridad microbiológica.",
    url: "https://aldiadetodo.com/guias/cocina-nutricion-batch",
    type: "article",
    images: [{ url: '/images/guias/cocina.png' }]
  },
  alternates: { canonical: '/guias/cocina-nutricion-batch' },
};

export default function GuiaCocina() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Cocina y Nutrición Batch: Seguridad Alimentaria, Técnica y Menú Semanal (2026)',
    description: 'Manual completo de 18 capítulos sobre preparación semanal de alimentos (batch cooking), higiene alimentaria, temperaturas seguras, técnica culinaria y organización de despensa.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/cocina-nutricion-batch',
  };

  const chapters = [
    { id: "01", label: "Cocina Ordenada (Flujo Lean)", href: "#lean" },
    { id: "02", label: "Control de Calor y Dorado", href: "#termodinamica" },
    { id: "03", label: "Seguridad Alimentaria (HACCP)", href: "#seguridad" },
    { id: "04", label: "Cocción de Precisión (Sous-Vide)", href: "#sousvide" },
    { id: "05", label: "Despensa Just-In-Time (FIFO)", href: "#logistica" },
    { id: "06", label: "Congelado sin Pérdida Textura", href: "#cristalografia" },
    { id: "07", label: "Biodisponibilidad y Remojo", href: "#biodisponibilidad" },
    { id: "08", label: "Fermentados Caseros Seguros", href: "#fermentacion" },
    { id: "09", label: "Mise en Place Antes de Encender", href: "#mep" },
    { id: "10", label: "Salsas y Aderezos Modulares", href: "#salsas" },
    { id: "11", label: "Herramientas que Sí Aceleran", href: "#herramientas" },
    { id: "12", label: "Orden 5S en Encimeras", href: "#5s" },
    { id: "13", label: "Proteínas Jugosas al Recalentar", href: "#proteinas" },
    { id: "14", label: "Vegetales Firmes Toda la Semana", href: "#vegetales" },
    { id: "15", label: "Menú Modular por Componentes", href: "#menu" },
    { id: "16", label: "Materiales Seguros y Envases", href: "#toxicologia" },
    { id: "17", label: "Cero Desperdicio Alimentario", href: "#sostenibilidad" },
    { id: "18", label: "Rutina Sostenible Semanal", href: "#manifesto" },
  ];

  const faqs = [
    {
      q: "¿Cuántos días dura realmente la comida ya cocinada en el refrigerador sin riesgo?",
      a: "Las guías del USDA y agencias europeas de seguridad alimentaria coinciden en 3 a 4 días máximo en refrigeración por debajo de 4 °C para platos cocinados y sobras (1 a 2 días en pescados y mariscos muy perecederos). Todo lo que vayas a comer entre el jueves y el domingo conviene congelarlo recién enfriado en porciones individuales."
    },
    {
      q: "¿Hay que esperar a que la olla entera se enfríe horas fuera de la nevera antes de guardarla?",
      a: "No. Dejar comida tibia más de 2 horas en la encimera (1 hora si hace más de 32 °C) la mantiene en la zona de peligro microbiológico (4 °C a 60 °C). El truco seguro para no calentar el refrigerador es repartir el guiso caliente en recipientes planos poco profundos o usar un baño de agua con hielo antes de refrigerar dentro de las dos primeras horas."
    },
    {
      q: "¿Cómo evitar comer exactamente el mismo plato aburrido cinco días seguidos?",
      a: "No cocines cinco tuppers idénticos ya mezclados. Prepara componentes modulares neutros por separado (una olla de arroz o legumbres, dos proteínas con sazón ligera, dos bandejas de verduras asadas y hoja verde lavada) y cambia solo salsa, especias o topping en dos minutos al servir."
    },
    {
      q: "¿Es seguro recalentar arroz cocido guardado varios días?",
      a: "Solo si se enfrió rápido tras cocinarse, permaneció bajo 4 °C menos de 3–4 días y se recalienta bien caliente (>74 °C). El arroz cocido dejado horas a temperatura ambiente puede permitir proliferación de Bacillus cereus, cuyas toxinas resisten recalentados leves."
    },
    {
      q: "¿Qué recipientes son más recomendables para conservar y recalentar comida?",
      a: "El vidrio borosilicato con tapa hermética es ideal: no absorbe olores ni manchas de tomate o cúrcuma, soporta congelador, refrigerador, microondas y horno (sin la tapa plástica puesta al calentar) y dura años intacto."
    },
    {
      q: "¿Cuánto tiempo real toma una sesión de batch cooking modular bien organizada?",
      a: "Con la compra ya hecha y siguiendo orden paralelo (horno + hornilla + picado mientras cuece el grano), en 2 a 2.5 horas preparas bases suficientes para las comidas y cenas principales de lunes a viernes."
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
              <Utensils className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Cocina <span className="text-amber-600">&amp; Nutrición Batch</span> Segura
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Activity className="w-4 h-4 text-amber-600" /> Higiene y Técnica (18 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-amber-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Cocina y Nutrición Batch" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/cocina.png" alt="Cocina y Nutrición Batch" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <strong>Aviso de seguridad alimentaria:</strong> Las indicaciones sobre conservación, temperaturas internas y tiempos máximos siguen guías generales de higiene doméstica (USDA / EFSA). Personas embarazadas, adultos mayores o inmunocomprometidos deben extremar precauciones sanitarias evitando pescados/huevos crudos, fermentados no controlados y sobras refrigeradas de más de 2–3 días.
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-amber-500 pl-8 bg-amber-50 py-8 rounded-r-3xl pr-6">
            Cocinar para la semana no significa resignarse a comer pollo seco y brócoli recalentado cinco días seguidos: consiste en preparar bases versátiles en paralelo respetando puntos de cocción, enfriamiento seguro y salsas modulares.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Cuando llegas cansado a casa a las ocho de la noche sin nada listo en la nevera, la comida rápida o los ultraprocesados ganan por puro agotamiento de decisión. Preparar bases saludables el domingo o miércoles cambia por completo tu semana alimentaria y tu presupuesto. En estos 18 capítulos combinamos técnica culinaria práctica, organización de encimera y normas estrictas de higiene térmica.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-amber-400" /> Currículo de Cocina &amp; Nutrición Batch (18 Capítulos)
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

          <h2 id="lean" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-amber-600" /> 1. Flujo de Trabajo Ordenado (Cocina en Paralelo)
          </h2>
          <p>
            El secreto por el que una sesión casera toma dos horas en vez de cinco es la ejecución en paralelo según tiempos muertos: enciende primero el horno para asar tubérculos o verduras mientras pones a cocer legumbres o cereales en una hornilla; aprovecha los cuarenta minutos en que ambos equipos trabajan solos para cortar bases frescas, batir aderezos y limpiar la encimera sobre la marcha. Cocina siempre agrupando tareas similares (pica todas las cebollas y ajos de golpe antes de ensuciar sartenes).
          </p>
          <p>
            Un truco operativo eficaz es dividir tu sesión en tres bloques de cuarenta minutos: el bloque de cocciones pasivas largas (horno, olla a presión o cereales), el bloque de corte y sellado rápido en sartén o plancha, y el bloque final de enfriamiento en bandejas planas y ensamblaje en envases etiquetados. Cuando respetas esa secuencia, nunca tienes dos tareas críticas compitiendo por tu atención ni dejas preparaciones esperando sin control de temperatura.
          </p>

          <h2 id="termodinamica" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-amber-600" /> 2. Termodinámica Sencilla: Dorado Maillard sin Hervir
          </h2>
          <p>
            Muchas verduras asadas o carnes en sartén quedan pálidas y gomosas porque se satura la bandeja o sartén acumulando vapor de agua por debajo de los 100 °C. Para activar el dorado aromático de la reacción de Maillard (140 °C–165 °C en superficie), seca bien la proteína con papel limpio antes de sellarla, deja espacio libre entre trozos en la bandeja del horno para que circule aire caliente y precalienta bien la sartén antes de añadir aceite.
          </p>
          <p>
            Recuerda también que la sal añadida demasiado pronto sobre vegetales acuosos como calabacín o champiñones extrae humedad antes de que empiece el dorado; salarlos al salir del horno o justo cuando la superficie ya selló conserva textura firme incluso tras cuatro días en nevera. Evitar sartenes saturadas y trabajar por tandas pequeñas mejora el sabor final mucho más que añadir condimentos costosos al recalentado.
          </p>

          <h2 id="seguridad" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-amber-600" /> 3. Seguridad Alimentaria Doméstica (Principios HACCP)
          </h2>
          <p>
            Cocinar gran volumen sin disciplina higiénica multiplica el riesgo de intoxicaciones alimentarias para toda la familia. Separa físicamente tablas y cuchillos para carnes/aves crudas frente a vegetales listos para consumir, mantén el refrigerador comprobado por debajo de <strong>4 °C</strong> (nunca en 7–8 °C), y vigila especialmente la zona térmica crítica entre <strong>4 °C y 60 °C</strong> donde las bacterias se duplican con rapidez.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Alimento / Preparación</th>
                  <th>Temperatura interna mínima segura</th>
                  <th>Máximo en nevera (≤ 4 °C)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aves (pollo, pavo) y sobras recalentadas</td>
                  <td>74 °C (165 °F)</td>
                  <td>3–4 días</td>
                </tr>
                <tr>
                  <td>Carnes picadas / hamburguesas caseras</td>
                  <td>71 °C (160 °F)</td>
                  <td>3–4 días</td>
                </tr>
                <tr>
                  <td>Pescados cocinados y mariscos</td>
                  <td>63 °C (145 °F)</td>
                  <td>2–3 días (mejor congelar pronto)</td>
                </tr>
                <tr>
                  <td>Legumbres, arroces y cereales cocidos</td>
                  <td>Ebullición completa y enfriado rápido</td>
                  <td>3–4 días (refrigerar dentro de &lt; 2 h)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="sousvide" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-amber-600" /> 4. Cocción Controlada de Precisión y Alternativas Simples
          </h2>
          <p>
            Equipos de baño térmico circulante (<em>sous-vide</em>) o un simple termómetro digital de sonda instantánea resuelven el eterno problema de las pechugas secas o pescados pasados: permiten llevar la proteína justo a su punto seguro y jugoso sin pasarse diez grados en el centro. Si no usas sous-vide, basta invertir en un termómetro digital de lectura rápida para retirar aves y carnes justo al alcanzar su umbral seguro y marcar con un dorado breve.
          </p>
          <p>
            En comidas pensadas para recalentarse días después, conviene cocinar ciertas piezas ligeramente por debajo del límite máximo que admiten al servirse al momento (siempre respetando el mínimo higiénico seguro) o elegir cortes con algo más de tejido conectivo y colágeno, como contramuslos deshuesados, carrilleras o guisos en salsa ligera, que toleran muchísimo mejor el paso por microondas o sartén al cuarto día sin resecarse.
          </p>

          <h2 id="logistica" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600" /> 5. Logística de Despensa y Rotación FIFO
          </h2>
          <p>
            Antes de salir al supermercado haz inventario de cinco minutos de congelador, cajón de verduras y despensa seca. Coloca siempre delante en estantes y nevera los envases más antiguos para consumirlos primero (regla <em>First In, First Out</em>) y mantén una base seca fija de legumbres, pasta, arroz, conservas de pescado, tomate triturado natural y especias para improvisar cenas nutritivas sin depender de entregas a domicilio.
          </p>
          <p>
            Organiza la lista de compra agrupada exactamente por pasillos o secciones (frescos, proteínas, refrigerados, despensa seca y congelados) e incluye una columna rápida de cantidades reales por ración. Ese simple filtro reduce compras impulsivas, evita repetir tarros ya abiertos en casa y permite completar la compra semanal completa en menos de veinticinco minutos con coste predecible por plato.
          </p>

          <h2 id="cristalografia" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-amber-600" /> 6. Congelación Correcta sin Quemaduras de Hielo ni Textura Aguada
          </h2>
          <p>
            Al congelar lento en bloques enormes llenos de aire, se forman cristales grandes que rompen paredes celulares dejando verduras blandas al descongelar. Enfría primero rápido los alimentos, congélalos en porciones planas delgadas (acelerando congelado y posterior descongelación en nevera de un día para otro), saca el máximo aire posible en envases ajustados y etiqueta siempre nombre y fecha con marcador permanente para evitar olvidarlos al fondo del cajón meses enteros.
          </p>
          <p>
            Para guisos, cremas de verduras o caldos, deja al menos dos centímetros de espacio libre en la parte superior del recipiente antes de cerrar, ya que el líquido se expande al congelarse y podría deformar tapas o rajar vidrio. Descongela siempre dentro de la parte baja de la nevera sobre un plato hondo y nunca a temperatura ambiente sobre la encimera, protegiendo textura y seguridad microbiológica.
          </p>

          <h2 id="biodisponibilidad" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-amber-600" /> 7. Biodisponibilidad: Almidón Resistente y Combinaciones Útiles
          </h2>
          <p>
            Técnicas culinarias cotidianas mejoran aprovechamiento nutricional sin gastar más dinero: cocer patata o arroz y refrigerarlos 12–24 horas forma almidón resistente tipo 3 que alimenta bacterias beneficiosas del colon; remojar legumbres 12 horas con agua nueva de cocción facilita digestión y reduce fitatos; acompañar hierro vegetal de lentejas o espinacas con vitamina C fresca (limón, pimiento crudo, tomate) mejora su absorción; y añadir un chorro de aceite de oliva a verduras ricas en carotenoides aumenta absorción de vitaminas liposolubles.
          </p>
          <p>
            Incluso el modo de cortar y esperar unos minutos con ingredientes clave aporta diferencias medibles: picar o machacar ajo fresco y dejarlo reposar diez minutos antes de llevarlo al fuego permite que se forme alicina estable frente al calor suave, y cocer al vapor corto en lugar de hervir en abundante agua desechable preserva mejor vitamina C y folatos en brócoli, coliflor y judías verdes.
          </p>
          <p>
            Cuando recalientes tus raciones preparadas en microondas, cubre suavemente el envase con una tapa apoyada sin sellar ni apretar herméticamente para retener vapor natural, añade una cucharada de agua o caldo si lleva arroz o pasta, y calienta a potencia media en dos intervalos breves removiendo en medio para distribuir temperatura de manera uniforme sin resecar bordes.
          </p>

          <h2 id="fermentacion" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-amber-600" /> 8. Fermentados Caseros con Higiene y Salmedición Exacta
          </h2>
          <p>
            Preparar chucrut sencillo o encurtidos rápidos aporta textura ácida vibrante que transforma cualquier bol semanal insípido. La regla de seguridad no negociable en lactofermentación casera es pesar el vegetal más el agua limpia y añadir un 2–2.5% de sal no yodada en peso exacto manteniendo todo sumergido bajo la salmuera limpia sin contacto con oxígeno; desecha sin dudar cualquier frasco con mohos peludos o mal olor putrefacto.
          </p>
          <p>
            Si prefieres comenzar sin esperar varios días de fermentación viva, los encurtidos rápidos en vinagre (cebolla morada laminada, pepinillos o zanahoria en juliana cubiertos con partes iguales de agua, vinagre de manzana y una pizca de sal) están listos en dos horas de nevera, duran dos semanas en frasco limpio y elevan inmediatamente el contraste ácido de cualquier táper tibio de arroz y proteína.
          </p>

          <h2 id="mep" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-amber-600" /> 9. Mise en Place Total Antes de Encender Fogones
          </h2>
          <p>
            Quien pica ajos mientras el aceite humea quema condimentos y acumula estrés. Aplica el método profesional de <em>mise en place</em>: despeja por completo la superficie, saca todas las ollas, bandejas y envases limpios que usarás, lava y corta todos los vegetales de la sesión y deja especias y líquidos medidos antes de encender fuego. Reduce accidentes, quemados y tiempo total de fregadero a la mitad.
          </p>
          <p>
            Agrupa ingredientes por momento exacto de entrada en boles pequeños o esquinas separadas de una bandeja grande: aromáticos iniciales por un lado, verduras firmes por otro y hierbas delicadas para el final. Cuando todo está preparado de antemano, cocinar cinco recetas base simultáneas deja de sentirse caótico y se convierte en una rutina fluida que puedes seguir incluso escuchando un pódcast tranquilo.
          </p>

          <h2 id="salsas" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-amber-600" /> 10. Salsas Base Modulares para Variar Sabor en Dos Minutos
          </h2>
          <p>
            Las mismas legumbres, arroz y verduras asadas saben a cocina mediterránea, mexicana o asiática cambiando únicamente la salsa fría añadida al servir: prepara dos frascos rápidos cada semana —por ejemplo una vinagreta cítrica de mostaza y aceite de oliva, una salsa de yogur natural con limón y hierbas, o un aliño de tahini/sésamo con ajo asado— sin recalentar salsas delicadas repetidamente.
          </p>
          <p>
            Acompaña esos dos aliños con un toque crujiente guardado aparte en frasco seco a temperatura ambiente, como pipas de calabaza tostadas, almendra picada o sésamo, para espolvorear justo antes de comer. Ese contraste entre base tibia, salsa fresca fría y elemento crujiente resuelve la principal causa de abandono en la cocina por lotes: aburrirse de masticar la misma textura blanda toda la semana.
          </p>
          <p>
            Un recurso práctico adicional consiste en tener siempre hierbas frescas lavadas y bien secas envueltas en papel de cocina dentro de una bolsa ventilada en la parte menos fría de la nevera —cilantro, perejil, cebollino o albahaca—; picar un puñado justo encima del plato caliente aporta aroma fresco en diez segundos sin apenas trabajo extra.
          </p>

          <h2 id="herramientas" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-amber-600" /> 11. Herramientas que Ahorran Horas Reales
          </h2>
          <p>
            No necesitas llenar cajones de aparatos de un solo uso como cortadores de aguacate. Cinco utensilios sobrios hacen el 95% del trabajo pesado en batch cooking: un cuchillo de chef afilado de 20 cm, una tabla amplia estable que no resbale, dos bandejas grandes de horno con papel sulfurizado, una olla express o multicocción programable para caldos y legumbres en minutos, y un termómetro digital de sonda instantánea.
          </p>
          <p>
            A ese equipamiento base añade únicamente dos docenas de envases modulares apilables del mismo sistema —preferiblemente vidrio borosilicato apto para horno, microondas, lavavajillas y congelador— con tapas compatibles entre tamaños. Compartir una sola medida de tapas elimina la pérdida diaria de tiempo buscando piezas sueltas y mantiene la nevera ordenada en filas visibles de un vistazo.
          </p>

          <h2 id="5s" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-amber-600" /> 12. Orden Espacial en Cocina y Fregadero Vacío
          </h2>
          <p>
            Empieza siempre la sesión con el lavavajillas o escurridor completamente vacío y un bol grande en la esquina para cáscaras y recortes vegetales (que después pasan a compost o caldo casero). A medida que desocupas cuchillos o sartenes durante pausas del horno, lávalos o mételos al lavavajillas de inmediato para no enfrentar una montaña desalentadora de platos al terminar de cocinar.
          </p>
          <p>
            Al cerrar la sesión, pasa un paño húmedo con unas gotas de detergente neutro sobre tabla, mandolina, encimera y tiradores de nevera antes de guardar los envases ya fríos. Terminar con la cocina despejada convierte el ritual dominical en una experiencia gratificante y protege la higiene alimentaria evitando contaminación cruzada en preparaciones posteriores durante la semana.
          </p>
          <p>
            Si notas que en tu primera semana sobró demasiada guarnición o faltaron raciones proteicas para cenas rápidas, ajusta la hoja de producción del domingo siguiente anotando exactamente qué envase quedó intacto el viernes. Tres semanas de pequeños ajustes calibran las cantidades reales de tu hogar evitando desperdicio y compras duplicadas.
          </p>

          <h2 id="proteinas" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-amber-600" /> 13. Proteínas que Mantienen Jugosidad al Recalentar
          </h2>
          <p>
            Las pechugas a la plancha pierden humedad muy rápido al microondas, mientras preparaciones estofadas o desmenuzadas en su propio jugo (muslos de pollo deshuesados al horno, ragú de pavo o ternera en salsa de tomate casera, huevos cocidos en cáscara sin pelar hasta comer, lentejas estofadas, garbanzos especiados o tofu marinado al horno) conservan textura agradable tres o cuatro días. Un truco práctico para recalentar arroz o carnes sin resecar es cubrir parcialmente el plato en microondas con una cucharada de agua o caldo.
          </p>

          <h2 id="vegetales" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-amber-600" /> 14. Vegetales Firmes y Hojas Verdes Crujientes Toda la Semana
          </h2>
          <p>
            Deja los vegetales ligeramente al dente durante la sesión batch (asados 5 minutos menos que para comer en el acto) para que al recalentar terminen tiernos sin volverse puré. Para lechugas, espinacas o rúcula lavadas en cantidad, sécalas por completo en centrifugadora manual y guárdalas en recipiente cerrado forrado con papel absorbente limpio para evitar que la humedad las marchite antes del jueves.
          </p>

          <h2 id="menu" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-amber-600" /> 15. Estructura Modular de Menú en 2.5 Horas
          </h2>
          <p>
            En lugar de buscar siete recetas nuevas complejas cada domingo, rota cuatro categorías modulares combinables que resuelven comidas y cenas variadas en minutos al llegar a casa.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Bloque de preparación</th>
                  <th>Ejemplos concretos</th>
                  <th>Uso durante la semana</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2 proteínas base</td>
                  <td>Muslos de pollo asados + lentejas estofadas con verduras</td>
                  <td>Alternar entre mediodía y noche en boles o tacos</td>
                </tr>
                <tr>
                  <td>2 carbohidratos complejos</td>
                  <td>Arroz integral/basmati + boniato o patata asada en cubos</td>
                  <td>Base energética combinable con huevos o pescado rápido</td>
                </tr>
                <tr>
                  <td>2–3 vegetales preparados</td>
                  <td>Bandeja de brócoli/calabacín asado + hojas lavadas secas</td>
                  <td>Llenar la mitad del plato en 60 segundos al servir</td>
                </tr>
                <tr>
                  <td>2 salsas / extras</td>
                  <td>Vinagreta limón-mostaza + hummus o salsa de yogur</td>
                  <td>Cambiar perfil completo de sabor sin cocinar extra</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="toxicologia" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-amber-600" /> 16. Materiales de Cocina, Sartenes y Envases Seguros
          </h2>
          <p>
            Almacenar salsas calientes de tomate o aceitosas dentro de táperes plásticos viejos rayados favorece degradación superficial del plástico y retención permanente de olores. Prioriza envases de vidrio o acero inoxidable para guardar y recalentar; en sartenes antiadherentes evita sobrecalentarlas vacías a fuego máximo y reemplázalas cuando el recubrimiento presente rayones profundos o desprendimiento visible, apoyándote en acero inoxidable o hierro fundido bien curado para sellados a alta temperatura.
          </p>

          <h2 id="sostenibilidad" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-amber-600" /> 17. Reducción de Desperdicio y Ahorro Real Mensual
          </h2>
          <p>
            Tirar media bolsa de ensalada marchita o restos olvidados cada semana equivale a tirar dinero directamente a la basura. Planificar las compras con lista cerrada tras revisar nevera, congelar panes rebanados o hierbas aromáticas sobrantes picadas en cubiteras de aceite/agua, y reservar recortes limpios de cebolla, zanahoria y apio en bolsa de congelador para caldo casero reducen notablemente la factura mensual del supermercado.
          </p>

          <h2 id="manifesto" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Utensils className="w-8 h-8 text-amber-600" /> 18. El Batch Cooking Realista que Sí Mantienes Todo el Año
          </h2>
          <p>
            No intentes cocinar las 21 comidas de toda la semana en una sola tarde agotadora si acabas odiando entrar a la cocina. Prepara cinco o seis bases versátiles en dos horas cómodas escuchando música o un pódcast, deja dos cenas rápidas de 10 minutos entre semana (tortilla francesa con verduras guardadas o pescado fresco a la plancha), y disfruta el proceso sabiendo que cada hora invertida hoy te regala tranquilidad, salud y ahorro los próximos cuatro días.
          </p>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-amber-600" /> Preguntas Frecuentes sobre Cocina Batch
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
              <li><a href="https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">USDA FSIS – Leftovers and Food Safety (Conservación y Recalentado)</a></li>
              <li><a href="https://nutritionsource.hsph.harvard.edu/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Harvard T.H. Chan – The Nutrition Source</a></li>
              <li><a href="https://www.efsa.europa.eu/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Autoridad Europea de Seguridad Alimentaria (EFSA)</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Controla tiempos exactos de horno y bloques de cocina sin despistes:</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Temporizador de Cocina y Bloques
              </Link>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="cocina-nutricion-batch" />

          <div className="bg-amber-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Une cocina práctica con nutrición y entrenamiento
              </h2>
              <p className="text-amber-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Continúa con nuestra guía de alimentación saludable, entrenamiento de fuerza y presupuesto mensual inteligente.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-amber-700 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-amber-50 transition-all shadow-xl flex items-center gap-3">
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
