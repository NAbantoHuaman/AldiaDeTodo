import Link from 'next/link';
import Image from 'next/image';
import {
  Moon, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Activity, Zap,
  HelpCircle, ArrowRight, Layers, Shield, Heart, Search, Clock, Sun
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Arquitectura del Sueño: Ritmos Circadianos, Higiene Nocturna y Evidencia (2026)",
  description: "Guía práctica en 12 capítulos sobre fisiología del sueño: núcleo supraquiasmático, fases NREM y REM, adenosina y cafeína, sistema glinfático, luz, temperatura, crononutrición, protocolo 3-2-1, suplementos con cautela, siestas, sueños lúcidos y wearables sin ortosomnia.",
  openGraph: {
    title: "Arquitectura del Sueño: Ritmos Circadianos, Higiene Nocturna y Evidencia (2026)",
    description: "Comprende los dos procesos que regulan el descanso humano y mejora tu energía diurna con hábitos basados en ciencia del sueño.",
    url: "https://aldiadetodo.com/guias/optimizacion-sueno",
    type: "article",
    images: [{ url: '/images/guias/sueno.png' }]
  },
  alternates: { canonical: '/guias/optimizacion-sueno' },
};

export default function GuiaSueno() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Arquitectura del Sueño: Ritmos Circadianos, Higiene Nocturna y Evidencia (2026)',
    description: 'Manual práctico sobre ritmos circadianos, fases NREM/REM, adenosina, sistema glinfático, higiene lumínica y térmica, siestas y límites de tecnología wearable.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/optimizacion-sueno',
  };

  const chapters = [
    { id: "01", label: "El Reloj Circadiano (SCN)", href: "#clock" },
    { id: "02", label: "Arquitectura NREM y REM", href: "#architecture" },
    { id: "03", label: "Adenosina y Cafeína", href: "#adenosine" },
    { id: "04", label: "Sistema Glinfático Cerebral", href: "#glymphatic" },
    { id: "05", label: "Luz Matutina y Nocturna", href: "#light" },
    { id: "06", label: "Termorregulación Nocturna", href: "#temperature" },
    { id: "07", label: "Crononutrición y Cenas", href: "#nutrition" },
    { id: "08", label: "Protocolo Práctico 3-2-1", href: "#protocol" },
    { id: "09", label: "Suplementación y Cautela", href: "#supps" },
    { id: "10", label: "Siestas Breves (Power Naps)", href: "#naps" },
    { id: "11", label: "Sueños Lúcidos y Memoria", href: "#lucid" },
    { id: "12", label: "Wearables sin Ortosomnia", href: "#tech" },
  ];

  const faqs = [
    {
      q: "¿Cuántas horas de sueño necesita realmente un adulto sano?",
      a: "Las principales sociedades de medicina del sueño y los CDC coinciden en recomendar entre 7 y 9 horas por noche para adultos. Existen poquísimas personas con variantes genéticas reales de sueño corto; en la mayoría de quienes creen dormir bien cinco horas solo existe adaptación subjetiva a fatiga crónica."
    },
    {
      q: "¿Se puede recuperar el sábado todo el sueño perdido de lunes a viernes?",
      a: "Dormir un poco más el fin de semana alivia parte de la somnolencia aguda, pero atrasar tres horas la hora de despertar genera 'jet lag social', desajustando el reloj biológico del domingo por la noche. Mantener horarios constantes entre semana y fin de semana (variación menor a 60 minutos) estabiliza mucho mejor la energía."
    },
    {
      q: "¿Por qué tomar alcohol me ayuda a quedarme dormido pero me despierto cansado?",
      a: "El alcohol actúa como sedante inicial, no como inductor fisiológico de descanso reparador: fragmenta la segunda mitad de la noche con microdespertares, relaja la musculatura faríngea (empeorando ronquidos y apneas) y suprime significativamente el sueño REM encargado de la regulación emocional."
    },
    {
      q: "¿Qué es el insomnio crónico y por qué la terapia CBT-I es primera línea clínica?",
      a: "Cuando cuesta conciliar o mantener el sueño al menos tres noches por semana durante más de tres meses afectando el día siguiente, hablamos de insomnio crónico. La Terapia Cognitivo-Conductual para el Insomnio (CBT-I) guiada por profesionales especializados es el tratamiento de primera línea recomendado antes que sedantes a largo plazo."
    },
    {
      q: "¿Cuándo sospechar apnea del sueño y pedir evaluación médica?",
      a: "Ronquidos fuertes frecuentes, pausas respiratorias observadas por la pareja, despertarse jadeando o con boca seca, dolor de cabeza matutino y somnolencia excesiva diurna pese a pasar ocho horas en la cama requieren consulta médica y posible estudio del sueño."
    },
    {
      q: "¿Los anillos o relojes inteligentes miden con exactitud mi sueño profundo y REM?",
      a: "Estiman con buena precisión la hora aproximada de dormir y despertar, pero la clasificación entre sueño ligero, profundo y REM sin electroencefalografía clínica tiene margen de error notable. Úsalos como tendencia semanal general, nunca como motivo de ansiedad nocturna."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-slate-100 to-white py-24 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-700 hover:text-slate-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-slate-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-slate-900 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-slate-200 rotate-3 border-4 border-white">
              <Moon className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            La <span className="text-indigo-600">Arquitectura</span> del Sueño
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Activity className="w-4 h-4 text-indigo-600" /> Salud del Descanso (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-indigo-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="La Arquitectura del Sueño" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/sueno.png" alt="La Arquitectura del Sueño" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <strong>Aviso informativo:</strong> Este contenido es divulgativo sobre hábitos saludables y biología circadiana. No sustituye diagnóstico ni tratamiento médico. Ante insomnio persistente, ronquidos intensos con pausas respiratorias o fatiga diurna invalidante, consulta con un médico o unidad clínica del sueño.
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-indigo-500 pl-8 bg-slate-50 py-8 rounded-r-3xl pr-6">
            Dormir bien no es tiempo improductivo robado al día: es el proceso biológico activo mediante el cual consolidamos aprendizaje, calibramos emociones, regulamos apetito e insulina y reparamos tejidos tras la vigilia.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Muchas personas intentan arreglar años de agotamiento matutino comprando almohadas caras o infusiones mientras mantienen pantallas brillantes hasta medianoche, toman café a media tarde y desordenan horarios cada fin de semana. La ciencia del sueño muestra un modelo claro basado en dos procesos —ritmo circadiano y presión homeostática— que podemos alinear con hábitos cotidianos simples. Aquí recorremos los 12 capítulos esenciales.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-indigo-400" /> Currículo de Arquitectura del Sueño (12 Capítulos)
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

          <h2 id="clock" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sun className="w-8 h-8 text-indigo-600" /> 1. El Reloj Maestro Supraquiasmático (SCN)
          </h2>
          <p>
            En el hipotálamo reside un pequeño grupo de neuronas llamado <strong>núcleo supraquiasmático (SCN)</strong> que coordina relojes periféricos presentes en hígado, intestino, corazón y músculos. Su ciclo natural ronda ligeramente las 24 horas y se sincroniza cada mañana mediante la llegada de luz natural a células ganglionares especializadas de la retina. Sin señales claras de día y noche, el reloj interno deriva poco a poco y fragmenta tanto el alerta diurno como la continuidad nocturna.
          </p>
          <p>
            Además de la luz, dos anclas secundarias refuerzan este reloj maestro: el horario regular de la primera comida y la hora habitual de levantarse (incluso los fines de semana, intentando no desviarte más de una hora respecto a los días laborables).
          </p>

          <h2 id="architecture" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-indigo-600" /> 2. Arquitectura Nocturna: Ciclos NREM y Sueño REM
          </h2>
          <p>
            Dormir no es un estado uniforme; atravesamos de cuatro a seis ciclos de ~90 minutos alternando sueño sin movimientos oculares rápidos (NREM fases N1, N2 y N3 profundo) con sueño REM. Durante la primera mitad de la noche predomina el sueño profundo N3, crucial para reparación tisular y liberación de hormona de crecimiento; hacia el amanecer aumenta el porcentaje de sueño REM, esencial para procesar experiencias emocionales e integrar memorias complejas. Por eso recortar las últimas dos horas de sueño reduce desproporcionadamente tu sueño REM.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Fase del sueño</th>
                  <th>Predominio nocturno</th>
                  <th>Función fisiológica principal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>N1 / N2 (Sueño ligero)</td>
                  <td>Transición y centro de ciclos</td>
                  <td>Desconexión sensorial gradual y husos del sueño motores/cognitivos</td>
                </tr>
                <tr>
                  <td>N3 (Sueño profundo / ondas lentas)</td>
                  <td>Primer tercio de la noche</td>
                  <td>Restauración física, inmunológica y consolidación declarativa</td>
                </tr>
                <tr>
                  <td>REM (Movimientos oculares rápidos)</td>
                  <td>Último tercio antes de despertar</td>
                  <td>Regulación emocional, síntesis creativa y memoria procedimental</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="adenosine" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-indigo-600" /> 3. Presión de Sueño: Adenosina y Vida Media de la Cafeína
          </h2>
          <p>
            Mientras estás despierto las neuronas acumulan un subproducto energético llamado <strong>adenosina</strong>: cuanta más horas llevas activo, mayor presión de sueño sientes. La cafeína no genera energía nueva; bloquea temporalmente los receptores cerebrales de adenosina para enmascarar el cansancio. Debido a que su vida media suele oscilar entre 5 y 7 horas (más en algunas personas), un café a las 16:00 deja todavía cafeína activa circulando a las 22:00 reduciendo la profundidad de fase N3 incluso si logras conciliar el sueño.
          </p>
          <p>
            Si disfrutas el ritual caliente de media tarde, cambiar a infusión descafeinada de hierbas, café descafeinado de proceso limpio o caldo tibio pasado el mediodía mantiene el hábito reconfortante sin arrastrar estimulación residual hacia la primera parte del descanso nocturno.
          </p>

          <h2 id="glymphatic" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-indigo-600" /> 4. Sistema Glinfático y Limpieza Metabólica Cerebral
          </h2>
          <p>
            A diferencia de otros órganos que drenan desechos mediante el sistema linfático clásico, el cerebro utiliza canales perivasculares regulados por células gliales —el <strong>sistema glinfático</strong>—, cuya actividad aumenta notablemente durante el sueño de ondas lentas NREM para depurar metabolitos acumulados durante la vigilia diurna. Respetar noches completas continuas favorece esta homeostasis neurológica natural a lo largo de las décadas.
          </p>
          <p>
            Esta limpieza ocurre principalmente en sueño profundo continuo no fragmentado: acostarte tarde todos los días o interrumpir la noche repetidamente con alertas del móvil reduce la eficiencia natural de esa fase reparadora.
          </p>

          <h2 id="light" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sun className="w-8 h-8 text-indigo-600" /> 5. Higiene Lumínica: Luz Intensa Temprano y Penumbra Nocturna
          </h2>
          <p>
            Incluso un día nublado en exteriores aporta mucha más intensidad lumínica (varios miles de lux) que una lámpara de escritorio interior (300–500 lux). Salir al exterior durante 10–20 minutos en la primera hora tras despertar fija el ancla diurna y programa el inicio de la liberación nocturna de melatonina unas 14–16 horas después. Por la noche invierte el contraste: atenúa luces de techo y reduce pantallas brillantes cercanas al rostro en la última hora antes de acostarte.
          </p>
          <p>
            Si trabajas en una habitación oscura o te despiertas antes del amanecer, enciende iluminación ambiental cálida indirecta al anochecer usando lámparas de pie en lugar de focos blancos fríos superiores que simulan sol de mediodía frente al ojo.
          </p>

          <h2 id="temperature" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-indigo-600" /> 6. Termorregulación: El Descenso Térmico para Iniciar el Sueño
          </h2>
          <p>
            Para iniciar y mantener el sueño profundo, la temperatura central del cuerpo necesita descender alrededor de 1 °C. Una habitación demasiado calurosa o edredones pesados que atrapan calor provocan microdespertares repetidos durante la madrugada. Mantener el dormitorio fresco (habitualmente entre 17 °C y 19 °C según preferencia y ropa de cama) o tomar una ducha tibia 60–90 minutos antes de dormir ayuda a dilatar vasos sanguíneos en manos y pies para disipar calor corporal al salir del baño.
          </p>
          <p>
            Optar por sábanas transpirables de algodón o lino natural en lugar de tejidos sintéticos que retienen humedad evita sudoración nocturna innecesaria, especialmente en meses cálidos o dormitorios poco ventilados.
          </p>

          <h2 id="nutrition" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-indigo-600" /> 7. Crononutrición: Horario de Cenas y Digestión Nocturna
          </h2>
          <p>
            Cenar comidas copiosas, muy grasas o picantes media hora antes de acostarte obliga al aparato digestivo a trabajar intensamente cuando el cuerpo intenta bajar pulsaciones y temperatura central, incrementando además el riesgo de reflujo gastroesofágico al quedar horizontal. Dejar entre dos y tres horas entre la última comida principal y acostarse mejora continuidad del sueño; si sientes hambre real por la noche, opta por una porción pequeña y fácil de digerir.
          </p>
          <p>
            También conviene evitar beber grandes vasos de líquido en los últimos 45 minutos antes de acostarte si notas que despertarte a mitad de madrugada para ir al baño rompe tu descanso profundo de la segunda parte de la noche.
          </p>
          <p>
            Mantener hidratación constante durante la mañana y primera mitad de la tarde cubre tus necesidades diarias sin obligar a compensar con medio litro de agua justo antes de apagar la lámpara.
          </p>

          <h2 id="protocol" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-indigo-600" /> 8. El Protocolo Práctico 3-2-1 y Estímulo de Cama
          </h2>
          <p>
            Traducir teoría circadiana a una rutina realista cabe en reglas sencillas fáciles de probar durante dos semanas consecutivas sin obsesión rígida.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Ventana horaria</th>
                  <th>Hábito concreto</th>
                  <th>Por qué ayuda</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Al despertar (primeros 30–60 min)</td>
                  <td>Luz natural exterior + hora fija de levantarse</td>
                  <td>Sincroniza SCN y suprime inercia matutina</td>
                </tr>
                <tr>
                  <td>8–10 horas antes de dormir</td>
                  <td>Corte de cafeína (café, té negro/verde fuerte, colas)</td>
                  <td>Evita bloquear receptores de adenosina por la noche</td>
                </tr>
                <tr>
                  <td>3 horas antes de dormir</td>
                  <td>Fin de cena principal y alcohol</td>
                  <td>Evita picos térmicos digestivos y fragmentación REM</td>
                </tr>
                <tr>
                  <td>2 horas antes / 1 hora antes</td>
                  <td>Cerrar trabajo exigente / bajar luces y pantallas</td>
                  <td>Permite transición cognitiva y subida de melatonina</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Complementa lo anterior con <strong>control de estímulos</strong>: usa la cama únicamente para dormir e intimidad; si llevas más de 20–25 minutos dando vueltas despierto y frustrado, levántate a leer un libro en papel con luz tenue hasta que vuelva la somnolencia real, evitando asociar el colchón con estrés y vigilia.
          </p>

          <h2 id="supps" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-indigo-600" /> 9. Suplementación para Dormir: Evidencia y Límites Claros
          </h2>
          <p>
            La industria comercializa infinidad de pastillas para dormir como solución mágica cuando la causa real son horarios caóticos, ansiedad laboral sin resolver o exceso de pantallas nocturnas. La <strong>melatonina</strong> exógena no es un somnífero general sino un cronobiótico útil sobre todo en jet lag o turnos cambiantes en dosis fisiológicas bajas supervisadas, y suplementos como glicinato de magnesio o L-teanina tienen evidencia modesta como complemento menor nunca sustitutivo. Si tomas medicación o tienes condiciones médicas, consulta siempre a tu médico antes de combinar suplementos.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Cuidado con dosis comerciales excesivas:</strong> muchos gomitas o comprimidos de venta libre superan con creces la dosis fisiológica necesaria, provocando somnolencia residual o sueños vívidos molestos al día siguiente.</li>
          </ul>

          <h2 id="naps" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-indigo-600" /> 10. Siestas Breves (Power Naps) sin Dañar la Noche
          </h2>
          <p>
            Si necesitas descansar tras comer en días de mucha exigencia, limita la siesta a <strong>15–25 minutos</strong> antes de las 15:00 para despertar con frescura antes de entrar en sueño profundo N3 (lo que evita aturdimiento por inercia del sueño) y no consumir demasiada adenosina necesaria para quedarte dormido por la noche. Si padeces insomnio nocturno, conviene suspender las siestas temporalmente para acumular presión natural hacia la hora de acostarte.
          </p>

          <h2 id="lucid" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Moon className="w-8 h-8 text-indigo-600" /> 11. Sueños, Sueños Lúcidos y Consolidación Cognitiva
          </h2>
          <p>
            Durante el sueño REM el cerebro desconecta la actividad muscular voluntaria mientras combina recuerdos recientes con esquemas antiguos, procesando emociones difíciles y resolviendo asociaciones creativas. Aunque los sueños lúcidos despiertan curiosidad científica e investigaciones clínicas contra pesadillas recurrentes, forzar técnicas nocturnas agresivas con alarmas en mitad de la madrugada fragmenta ciclos normales y suele empeorar la fatiga diaria si tu base de descanso aún es frágil.
          </p>

          <h2 id="tech" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-indigo-600" /> 12. Wearables y Tecnología: Medir Tendencias sin Ortosomnia
          </h2>
          <p>
            Los médicos del sueño han acuñado el término <strong>ortosomnia</strong> para describir el perfeccionismo ansioso de quienes se despiertan sintiéndose bien, miran una puntuación regular de 68 en su reloj inteligente y pasan todo el día convencidos de estar agotados. Usa los dispositivos únicamente para detectar tendencias mensuales útiles (por ejemplo ver cómo bajó tu frecuencia cardíaca en reposo al cenar más temprano), recordando que cómo te sientes de alerta durante el día pesa más que cualquier algoritmo comercial de muñeca.
          </p>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-indigo-600" /> Preguntas Frecuentes sobre el Sueño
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
              <li><a href="https://www.cdc.gov/sleep/about/index.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">CDC – Sleep and Sleep Disorders</a></li>
              <li><a href="https://www.nhlbi.nih.gov/health/sleep" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">National Heart, Lung, and Blood Institute (NHLBI) – Healthy Sleep</a></li>
              <li><a href="https://sleep.hms.harvard.edu/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Harvard Medical School – Division of Sleep Medicine</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Organiza tus horarios de trabajo para cerrar la jornada a tiempo:</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Temporizador de Enfoque y Cierre
              </Link>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="optimizacion-sueno" />

          <div className="bg-slate-900 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Completa tu rutina con fuerza, alimentación y bienestar mental
              </h2>
              <p className="text-slate-200 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Descubre nuestras guías de entrenamiento de fuerza, alimentación saludable y manejo sereno del estrés diario.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-100 transition-all shadow-xl flex items-center gap-3">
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
