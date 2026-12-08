import Link from 'next/link';
import Image from 'next/image';
import {
  Moon, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Sun, Clock, Activity, Thermometer
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ProtocolCard from '@/components/guias/ProtocolCard';
import FormulaCard from '@/components/guias/FormulaCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Arquitectura del Sueño desde Cero: Ritmos Circadianos e Higiene Nocturna (2026)",
  description: "Guía práctica de fisiología y hábitos del sueño en 15 capítulos: adenosina y reloj circadiano, fases NREM y REM, cafeína, luz matinal, frescor nocturno, protocolo 3-2-1, insomnio a las 3 AM y 6 planes accionables.",
  openGraph: {
    title: "Arquitectura del Sueño desde Cero: Ritmos Circadianos e Higiene Nocturna (2026)",
    description: "Comprende cómo funciona realmente el descanso humano y mejora tu energía diurna con hábitos basados en ciencia del sueño.",
    url: "https://aldiadetodo.com/guias/optimizacion-sueno",
    type: "article",
    images: [{ url: '/images/guias/sueno.png' }]
  },
  alternates: { canonical: '/guias/optimizacion-sueno' },
};

const chapters = [
  { id: "01", label: "Dos motores del sueño: presión de adenosina y reloj circadiano SCN", href: "#dos-motores-sueno" },
  { id: "02", label: "Fases NREM profundo y sueño REM: qué repara exactamente cada fase", href: "#fases-nrem-rem" },
  { id: "03", label: "Cafeína, vida media real y por qué el alcohol fragmenta el descanso", href: "#cafeina-y-alcohol" },
  { id: "04", label: "Luz natural matinal frente a iluminación artificial intensa nocturna", href: "#luz-matinal-nocturna" },
  { id: "05", label: "Termorregulación corporal, frescor del dormitorio y ducha templada", href: "#termorregulacion-dormitorio" },
  { id: "06", label: "Cronotipos personales y regularidad al despertar sin jet lag social", href: "#cronotipos-regularidad" },
  { id: "07", label: "Cenas, hidratación y momento óptimo del ejercicio físico", href: "#cenas-ejercicio-horario" },
  { id: "08", label: "Protocolo práctico 3-2-1 para aterrizar el cerebro cada noche", href: "#protocolo-3-2-1" },
  { id: "09", label: "Siestas estratégicas cortas frente a siestas largas contraproducentes", href: "#siestas-estrategicas" },
  { id: "10", label: "Qué hacer cuando despiertas a las 3 AM (control de estímulos TCC-I)", href: "#despertar-3am-tcci" },
  { id: "11", label: "Trabajo a turnos, viajes largos y mitigación práctica de jet lag", href: "#turnos-y-jet-lag" },
  { id: "12", label: "Suplementos para dormir bajo lupa: melatonina, magnesio y límites reales", href: "#suplementos-sueno" },
  { id: "13", label: "Anillos y relojes de sueño sin caer en ortosomnia ni ansiedad por datos", href: "#wearables-ortosomnia" },
  { id: "14", label: "Trastornos frecuentes que requieren consulta médica: apnea e insomnio", href: "#cuando-consulta-sueno" },
  { id: "15", label: "Plan de reinicio de sueño en 14 días paso a paso", href: "#plan-reinicio-14-dias" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Biología del Descanso y Entorno",
    subtitle: "Adenosina, reloj circadiano, NREM/REM, cafeína/alcohol, luz y temperatura",
    chapters: [
      { id: "sue-01", num: "01", label: "Dos motores del sueño", href: "#dos-motores-sueno" },
      { id: "sue-02", num: "02", label: "Fases NREM y REM", href: "#fases-nrem-rem" },
      { id: "sue-03", num: "03", label: "Cafeína y alcohol", href: "#cafeina-y-alcohol" },
      { id: "sue-04", num: "04", label: "Luz día y noche", href: "#luz-matinal-nocturna" },
      { id: "sue-05", num: "05", label: "Temperatura y ducha", href: "#termorregulacion-dormitorio" },
    ],
  },
  {
    levelNumber: 2,
    title: "Horarios, Desconexión y Despertares",
    subtitle: "Cronotipos, jet lag social, cenas/deporte, protocolo 3-2-1, siestas y 3 AM",
    chapters: [
      { id: "sue-06", num: "06", label: "Cronotipos y horario fijo", href: "#cronotipos-regularidad" },
      { id: "sue-07", num: "07", label: "Cenas y deporte", href: "#cenas-ejercicio-horario" },
      { id: "sue-08", num: "08", label: "Protocolo 3-2-1", href: "#protocolo-3-2-1" },
      { id: "sue-09", num: "09", label: "Siestas estratégicas", href: "#siestas-estrategicas" },
      { id: "sue-10", num: "10", label: "Despertar 3 AM (TCC-I)", href: "#despertar-3am-tcci" },
    ],
  },
  {
    levelNumber: 3,
    title: "Turnos, Tecnología y Clínica",
    subtitle: "Turnos/viajes, suplementación con cautela, wearables y señales médicas",
    chapters: [
      { id: "sue-11", num: "11", label: "Turnos y viajes largos", href: "#turnos-y-jet-lag" },
      { id: "sue-12", num: "12", label: "Melatonina y suplementos", href: "#suplementos-sueno" },
      { id: "sue-13", num: "13", label: "Evitar ortosomnia", href: "#wearables-ortosomnia" },
      { id: "sue-14", num: "14", label: "Apnea y consulta médica", href: "#cuando-consulta-sueno" },
    ],
  },
  {
    levelNumber: 4,
    title: "Reinicio Práctico en 14 Días",
    subtitle: "Secuencia estructurada para consolidar sueño profundo constante",
    chapters: [
      { id: "sue-15", num: "15", label: "Plan reinicio 14 días", href: "#plan-reinicio-14-dias" },
    ],
  },
];

const glossaryTerms = [
  { term: "Ritmo Circadiano (Proceso C)", definition: "Reloj biológico interno de aproximadamente 24 horas sincronizado por el núcleo supraquiasmático mediante señales de luz, comida y temperatura.", example: "Luz solar matinal adelanta y estabiliza el reloj" },
  { term: "Presión de Sueño / Adenosina (Proceso S)", definition: "Acumulación gradual de adenosina en el cerebro desde que despiertas hasta generar somnolencia natural por la noche.", example: "Dormir 7–8 horas despeja la adenosina acumulada" },
  { term: "Sueño NREM Profundo (Ondas Lentas)", definition: "Fase predominante en la primera mitad de la noche clave para restauración tisular, secreción hormonal nocturna y sistema glinfático.", example: "Sensible a horarios tardíos y alcohol" },
  { term: "Sueño REM (Movimiento Rápido Ocular)", definition: "Fase más larga en el último tercio de la madrugada dedicada a consolidación emocional, aprendizaje complejo y plasticidad neuronal.", example: "Cortar las últimas 2h reduce drásticamente el REM" },
  { term: "Sistema Glinfático", definition: "Mecanismo de lavado de fluido intersticial cerebral que aumenta notablemente durante sueño profundo para retirar metabolitos de vigilia.", example: "Favorecido por descanso suficiente de calidad" },
  { term: "Vida Media de la Cafeína", definition: "Tiempo que tarda el organismo en eliminar la mitad de la cafeína ingerida (habitualmente 5–7 horas en adultos sanos); bloquea receptores de adenosina.", example: "Un café a las 16:00 deja media taza activa a las 22:00" },
  { term: "Melatonina Endógena", definition: "Hormona señalizadora de oscuridad secretada por la glándula pineal horas después de anochecer; no 'noquea' como somnífero sino que abre la puerta al sueño.", example: "La luz brillante nocturna suprime su salida" },
  { term: "Cronotipo", definition: "Predisposición biológica individual hacia horarios más tempranos (alondra), intermedios o más tardíos (búho), variable también con la edad.", example: "Respetar ventana realista compatible con tu cronotipo" },
  { term: "Jet Lag Social", definition: "Desfase horario de más de 1.5–2 horas entre el despertar laboral de lunes a viernes y el del fin de semana.", example: "Despertar 06:30 L–V y 11:00 S–D" },
  { term: "TCC-I (Terapia Cognitivo-Conductual para Insomnio)", definition: "Tratamiento clínico de primera línea basado en evidencia para el insomnio crónico, por encima de pastillas a largo plazo.", example: "Control de estímulos y restricción guiada de tiempo en cama" },
  { term: "Control de Estímulos", definition: "Principio conductual que asocia la cama exclusivamente con dormir (e intimidad), saliendo suavemente tras ~20–25 min desvelado en lugar de dar vueltas horas.", example: "Leer libro tenue en sillón hasta volver somnolencia" },
  { term: "Latencia del Sueño", definition: "Tiempo transcurrido desde que apagas la luz con intención de dormir hasta iniciar el sueño ligero (normal saludable: 10–25 minutos).", example: "Dormirse en 30 segundos suele indicar privación previa" },
  { term: "Eficiencia del Sueño", definition: "Porcentaje del tiempo que pasas en la cama estando realmente dormido; el objetivo saludable suele situarse alrededor del 85 % o más.", example: "7.2h dormidas / 8.0h en cama = 90 %" },
  { term: "Ortosomnia", definition: "Preocupación excesiva o ansiedad por alcanzar puntuaciones perfectas en relojes o anillos rastreadores del sueño, empeorando el descanso real.", example: "Medir menos y guiarte por energía diurna" },
  { term: "Power Nap (Siesta Breve)", definition: "Siesta corta de 15–25 minutos antes de media tarde para recuperar alerta sin caer en sueño profundo ni arruinar la presión nocturna de adenosina.", example: "Entre 13:30 y 15:00 máx. 20 min" },
  { term: "Inercia del Sueño", definition: "Sensación temporal de pesadez y torpeza mental al despertar bruscamente en medio de fase profunda, común tras siestas largas de 45–60 min.", example: "Desaparece en 20–30 min o evitando siestas largas" },
  { term: "Apnea Obstructiva del Sueño", definition: "Trastorno médico caracterizado por pausas repetidas de respiración al dormir (ronquidos fuertes, jadeos, fatiga diurna); requiere estudio clínico.", example: "Consultar con médico / unidad del sueño" },
  { term: "Protocolo 3-2-1 Nocturno", definition: "Regla simple de transición: 3h antes última comida pesada, 2h antes cierre laboral/pantallas exigentes, 1h antes luces cálidas y calma.", example: "Prepara mente y temperatura para conciliar rápido" },
];

const faqs = [
  {
    q: "¿Cuántas horas reales necesita dormir un adulto sano cada noche?",
    a: "Las sociedades médicas del sueño (AASM / NSF) establecen un rango saludable de 7 a 9 horas por noche para la gran mayoría de adultos. Dormir sistemáticamente menos de 6 horas se asocia con deterioro progresivo de atención, regulación emocional y salud metabólica, aunque algunas personas crean haberse acostumbrado."
  },
  {
    q: "¿Por qué si tomo una copa de vino duermo más rápido pero me despierto a las 3 AM cansado?",
    a: "El alcohol es un sedante cortical que acorta ligeramente la entrada inicial, pero cuando el cuerpo lo metaboliza varias horas después genera un efecto rebote activador, fragmenta el sueño con microdespertares, relaja musculatura respiratoria (empeorando ronquidos/apnea) y suprime significativamente el sueño REM."
  },
  {
    q: "¿Si despierto en mitad de la noche debo quedarme en la cama esforzándome por dormir?",
    a: "Si notas que llevas unos 20–25 minutos muy despierto dando vueltas con frustración, la TCC-I recomienda levantarte con calma, ir a otra habitación con luz cálida muy tenue y hacer algo tranquilo y aburrido (leer un libro en papel suave) hasta notar pesadez de párpados nuevamente. Así evitas asociar la cama con ansiedad."
  },
  {
    q: "¿Son confiables los relojes y anillos que marcan exactamente cuánto REM o sueño profundo tuve?",
    a: "Están mejorando mucho en detectar cuándo duermes y cuándo estás despierto, pero estiman fases profundas/REM de forma indirecta con margen de error considerable frente a una polisomnografía clínica. Úsalos para ver tendencias semanales de regularidad, nunca para obsesionarte ni estresarte cada mañana."
  },
  {
    q: "¿La melatonina se puede tomar todas las noches indefinidamente como si fuera una vitamina?",
    a: "La melatonina es una hormona cronobiótica útil sobre todo en dosis bajas para ajustar desfase horario (jet lag) o alteraciones circadianas puntuales bajo consejo médico. Usar dosis altas comerciales cada noche rara vez soluciona un insomnio conductual y puede variar mucho en pureza según fabricante."
  },
  {
    q: "¿Las siestas son malas o recomendables?",
    a: "Si duermes bien de noche, una siesta corta de 15–20 minutos temprano por la tarde (antes de las 15:00) mejora alerta y rendimiento sin interferir. En cambio, si sufres insomnio nocturno por la noche, conviene evitar las siestas temporalmente para acumular suficiente presión de adenosina al acostarte."
  },
  {
    q: "¿Qué temperatura suele funcionar mejor en la habitación para conciliar sueño profundo?",
    a: "El cuerpo necesita bajar ligeramente su temperatura central para iniciar y mantener sueño profundo. Una habitación fresca bien ventilada alrededor de 18–20 °C con ropa de cama cómoda facilita mucho ese descenso térmico natural."
  },
  {
    q: "¿Cuándo debo acudir al médico en lugar de seguir probando consejos de higiene del sueño?",
    a: "Si los problemas para conciliar o mantener el sueño ocurren tres o más noches por semana durante más de tres meses (insomnio crónico), o si alguien nota que roncas fuerte con pausas de respiración, te ahogas al dormir o sufres somnolencia extrema conduciendo."
  },
];

export default function GuiaOptimizacionSueno() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Arquitectura del Sueño desde Cero: Ritmos Circadianos e Higiene Nocturna (2026)',
    description: 'Manual práctico basado en ciencia del sueño en 15 capítulos sobre adenosina, ritmo circadiano, fases NREM/REM, higiene lumínica/térmica y protocolo 3-2-1.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/optimizacion-sueno',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-slate-100 to-white py-20 md:py-24 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-700 hover:text-slate-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-slate-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-slate-800 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-slate-300 rotate-3 border-4 border-white">
              <Moon className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Arquitectura del Sueño <span className="text-slate-700">desde Cero</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Recupera descanso profundo sin depender de pastillas ni trucos vacíos: 15 capítulos sobre ritmos circadianos, cafeína, luz matinal, frescor nocturno, control a las 3 AM y 6 planes prácticos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Moon className="w-4 h-4 text-slate-700" /> 15 capítulos claros</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Sun className="w-4 h-4 text-slate-700" /> Luz + Circadiano</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Clock className="w-4 h-4 text-slate-700" /> 6 planes + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-slate-700" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Arquitectura del Sueño desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/sueno.png" alt="Guía científica sobre arquitectura del sueño, ritmos circadianos y descanso reparador" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y clínico (YMYL):</strong> Esta guía divulga higiene del sueño y fisiología circadiana basada en evidencia; no sustituye evaluación médica ni tratamiento de trastornos del sueño. Ante insomnio crónico (&gt; 3 meses), ronquidos fuertes con pausas respiratorias o somnolencia diurna severa, consulta a tu médico o unidad especializada del sueño.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-slate-500 pl-6 bg-slate-50 py-6 rounded-r-3xl pr-6">
            Dormir bien por la noche empieza quince minutos después de despertar por la mañana: luz natural, hora de levantarse estable, corte inteligente de cafeína y una pista tranquila de aterrizaje antes de acostarte hacen muchísimo más que cualquier truco puntual a medianoche.
          </p>

          <GuideProgressIndex guideSlug="optimizacion-sueno" levels={levels} accentColor="slate" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Biología del Descanso y Entorno</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: adenosina, reloj circadiano, fases NREM/REM, cafeína, luz y temperatura.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="dos-motores-sueno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 1. Dos motores del sueño: presión de adenosina y reloj circadiano SCN
          </h2>
          <p>
            El descanso humano no depende de un botón único que se enciende al meterse bajo las sábanas, sino de la sincronización precisa entre dos mecanismos biológicos independientes descritos en el modelo clásico de Borbély. El primero es el <strong>Proceso S</strong> o presión homeostática del sueño: desde el primer minuto en que abres los ojos por la mañana, las neuronas queman energía y liberan gradualmente <strong>adenosina</strong> como subproducto metabólico. Cuantas más horas seguidas pasas despierto (habitualmente entre 15 y 17 horas), mayor cantidad de adenosina se acumula en sus receptores cerebrales, generando esa sensación física pesada e inconfundible de somnolencia.
          </p>
          <p>
            El segundo motor es el <strong>Proceso C</strong>, dirigido por el núcleo supraquiasmático (SCN) del hipotálamo, un reloj maestro de aproximadamente 24 horas que opera incluso si no hubieras dormido nada la noche anterior. Este reloj coordina la curva diaria de cortisol matinal, la temperatura corporal central y la liberación nocturna de melatonina endógena. Cuando ambos procesos convergen —alta presión de adenosina acumulada y fase nocturna de descenso térmico y oscuridad—, la puerta del sueño se abre de manera natural y la latencia para conciliar suele situarse entre 10 y 20 minutos.
          </p>
          <p>
            Comprender esta doble mecánica explica por qué tantas personas se sienten exhaustas a las once de la noche pero incapaces de dormir al acostarse. Si durante la tarde vaciaste parte de la adenosina con una siesta larga de noventa minutos, o si bloqueaste sus receptores con un café tardío, tu reloj circadiano anuncia la noche pero la presión química resulta insuficiente. Al contrario, si luchas contra el primer bostezo bajo luces blancas intensas hasta la una de la madrugada, atraviesas una ventana paradójica de alerta que vuelve a dificultar la conciliación.
          </p>

          <ProtocolCard
            title="Cómo alinear los dos motores (Proceso S + Proceso C)"
            subtitle="Cuatro condiciones diarias para abrir la ventana natural de sueño sin forzarte"
            duration="Ciclo 24 h"
            intensity="Base fisiológica"
            accentColor="slate"
            interactive={true}
            steps={[
              {
                label: "Acumular vigilia continua suficiente (15–16 horas)",
                detail: "Evita fragmentar la presión de adenosina con cabezadas largas de tarde o quedarte en la cama horas extra tras despertar.",
                cue: "La adenosina se limpia durante la noche y se acumula de forma lineal mientras estás activo."
              },
              {
                label: "Anclar el reloj maestro con luz exterior temprano",
                detail: "Recibir luz natural al aire libre en la primera hora tras levantarte pone en marcha la cuenta regresiva hormonal de ~14–16 horas hacia la melatonina nocturna."
              },
              {
                label: "Respetar la primera oleada vespertina de somnolencia",
                detail: "Cuando aparezcan párpados pesados, bostezos tranquilos y leve sensación de frescor en manos o pies dentro de tu horario habitual, inicia el paso a la cama.",
                cue: "Ignorar esa ventana frente a pantallas brillantes suele reactivar un segundo impulso de vigilia."
              },
              {
                label: "Sostener oscuridad y calma en el tramo final",
                detail: "Bajar la intensidad lumínica 60–90 minutos antes de apagar la luz permite que el núcleo supraquiasmático confirme que llegó el descanso."
              }
            ]}
            note="Dormir bien no se consigue haciendo esfuerzo voluntario en la cama; se construye eliminando obstáculos para que la adenosina y el reloj circadiano coincidan."
          />

          <MythVsEvidenceCard
            title="Forzar la vigilia bajo luces brillantes esperando caer rendido"
            mythLabel="Error habitual"
            myth="Quedarse mirando series, redes o trabajo con luces blancas encendidas hasta las 02:00 pensando que el agotamiento extremo hará que te duermas en dos segundos."
            consequence="Al pasar de largo la ventana natural de las 22:30–23:30 bajo luz intensa, se suprime la señal de melatonina y aparece una falsa sensación de despeje que retrasa aún más el inicio del sueño."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Preparar un entorno cálido y tenue una hora antes de tu horario objetivo y acudir a la cama al detectar las primeras señales serenas de somnolencia."
            explanation="Cuando el Proceso S y el Proceso C actúan en sintonía, el cuerpo transita al sueño ligero sin lucha mental y con menor probabilidad de microdespertares."
            source="Modelo de Dos Procesos de Regulación del Sueño (Borbély et al.) y guías educativas de la American Academy of Sleep Medicine (AASM)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Registra durante tres noches consecutivas a qué hora exacta aparece tu primera señal física clara de somnolencia vespertina (bostezos, pesadez ocular, descenso de atención) cuando no tienes una pantalla brillante a treinta centímetros del rostro."
            ]}
            solutionText={`Anota la hora durante tres días seguidos (por ejemplo: 22:40, 22:50 y 22:35) y fija tu objetivo de estar ya en la cama con la luz apagada unos 10–15 minutos antes de esa franja.`}
            solutionExplanation="Identificar tu ventana biológica real evita dos errores opuestos: acostarte demasiado pronto sin sueño acumulado o dejar pasar la oleada natural hasta desvelarte."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-01" accentColor="slate" objective="Comprendes la interacción entre presión de adenosina y reloj circadiano." />

          {/* CAP 2 */}
          <h2 id="fases-nrem-rem" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 2. Fases NREM profundo y sueño REM: qué repara exactamente cada fase
          </h2>
          <p>
            Durante décadas se pensó que dormir era simplemente apagar la conciencia unas horas, como quien desconecta un aparato. La polisomnografía clínica demostró lo contrario: el cerebro atraviesa cada noche entre cuatro y seis ciclos estructurados de unos 90 minutos que alternan <strong>sueño ligero (N1 y N2)</strong>, <strong>sueño profundo de ondas lentas (N3)</strong> y <strong>sueño REM</strong> (movimiento rápido ocular). Cada etapa cumple tareas biológicas insustituibles que no pueden intercambiarse entre sí.
          </p>
          <p>
            Lo más relevante para tu agenda diaria es que la proporción de fases cambia drásticamente a lo largo de la noche. En las primeras tres o cuatro horas predomina el <strong>sueño NREM profundo (N3)</strong>, momento en que se libera la mayor parte de la hormona de crecimiento nocturna, se reparan tejidos musculares, se consolida la memoria declarativa y se intensifica la actividad del <strong>sistema glinfático</strong> que retira metabolitos acumulados durante la vigilia. En cambio, durante las últimas dos o tres horas de la madrugada los bloques de <strong>sueño REM</strong> se alargan de forma notable, afinando la regulación emocional, la creatividad asociativa y el aprendizaje procedimental complejo.
          </p>
          <p>
            Esta asimetría temporal explica por qué recortar el descanso de ocho horas a seis no equivale simplemente a perder un 25 % de sueño uniforme. Al cortar el último cuarto de la noche por madrugar de golpe tras acostarte tarde, puedes perder entre el 40 % y el 60 % de tu sueño REM total. Por eso las personas con restricción crónica de sueño suelen notar antes irritabilidad, menor tolerancia a la frustración, olvidos tontos y peores decisiones emocionales que una fatiga muscular evidente.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Fase nocturna</th>
                  <th className="p-4 font-bold">Momento dominante</th>
                  <th className="p-4 font-bold">Función biológica principal</th>
                  <th className="p-4 font-bold">Qué la perjudica más</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">NREM ligero (N1–N2)</td>
                  <td className="p-4 text-slate-700">Distribuido toda la noche (~50 %)</td>
                  <td className="p-4 text-slate-700">Transición, husos de sueño y consolidación motora</td>
                  <td className="p-4 text-slate-700">Ruido intermitente, notificaciones y calor excesivo</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">NREM profundo (N3)</td>
                  <td className="p-4 text-slate-700">Primera mitad de la noche (~15–20 %)</td>
                  <td className="p-4 text-slate-700">Reparación tisular, inmunidad y limpieza glinfática</td>
                  <td className="p-4 text-slate-700">Cafeína tardía, cenas copiosas y horarios muy tardíos</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Sueño REM</td>
                  <td className="p-4 text-slate-700">Último tercio de madrugada (~20–25 %)</td>
                  <td className="p-4 text-slate-700">Regulación emocional, memoria compleja y plasticidad</td>
                  <td className="p-4 text-slate-700">Dormir ≤ 6 horas, alcohol nocturno y despertares precoces</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Creer que seis horas de sueño rinden igual que siete horas y media"
            mythLabel="Mito extendido"
            myth="Acostarse a las 02:00 y levantarse a las 08:00 entre semana convencido de que con café fuerte tu rendimiento emocional y cognitivo se mantiene intacto."
            consequence="El recorte recae de manera desproporcionada sobre los ciclos finales ricos en sueño REM, disparando reactividad emocional, peor juicio bajo presión y acumulación silenciosa de deuda de sueño."
            evidenceLabel="Evidencia clínica"
            evidence="Proteger una oportunidad real de descanso de 7.5 a 8.5 horas en cama (ajustada a tu necesidad biológica entre 7 y 9 horas de sueño efectivo)."
            explanation="El cerebro necesita completar tanto los bloques tempranos de ondas lentas como los bloques largos de sueño REM del amanecer; la sensación subjetiva de acostumbrarse a dormir poco suele ocultar un deterioro objetivo en pruebas de vigilancia."
            source="Consenso conjunto de la American Academy of Sleep Medicine (AASM) y Sleep Research Society sobre duración recomendada del sueño en adultos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Calcula hacia atrás 8 horas y 15 minutos desde tu hora habitual de despertador para definir exactamente a qué hora debes estar ya con la luz apagada (contemplando 15 minutos normales de latencia)."
            ]}
            solutionText={`Ejemplo práctico:\n• Hora fija de despertador: 07:00\n• Bloque de sueño objetivo: 7 h 45 min – 8 h\n• Margen natural de latencia: 15 minutos\n• Hora límite para apagar la luz: 22:45 (en cama tranquilo a las 22:35)`}
            solutionExplanation="Hacer la cuenta atrás en papel suele destapar un desfase de 45 a 60 minutos entre las horas que creemos dormir y las horas reales que concedemos a nuestro cerebro."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-02" accentColor="slate" objective="Proteges ciclos completos evitando amputar sueño REM matinal." />

          {/* CAP 3 */}
          <h2 id="cafeina-y-alcohol" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-slate-700 shrink-0" /> 3. Cafeína, vida media real y por qué el alcohol fragmenta el descanso
          </h2>
          <p>
            Pocas parejas de sustancias alteran tanto la arquitectura nocturna cotidiana como la cafeína de media tarde y la copa nocturna de alcohol. La cafeína no fabrica energía nueva: actúa como antagonista competitivo ocupando los receptores de adenosina en el cerebro para que no percibas el cansancio acumulado. Mientras la cafeína sigue circulando, la adenosina continúa acumulándose en segundo plano y, cuando el estimulante se despeja, llega el clásico bajón brusco. Su <strong>vida media promedio en adultos sanos ronda entre 5 y 7 horas</strong>, aunque varía según genética hepática (enzima CYP1A2), embarazo o anticonceptivos hormonales.
          </p>
          <p>
            Muchas personas aseguran sin dudar que un espresso a las cinco o seis de la tarde no les afecta porque logran quedarse dormidas igualmente. Sin embargo, los estudios controlados con polisomnografía muestran una realidad distinta: incluso cuando la persona consigue conciliar por fatiga acumulada, la cafeína residual reduce de forma medible la profundidad de las ondas lentas (N3) y aumenta los microdespertares superficiales. El resultado es levantarse con sensación de sueño poco reparador y buscar más café a la mañana siguiente, cerrando un círculo perfecto de dependencia.
          </p>
          <p>
            El alcohol produce una trampa opuesta igual de engañosa. Al actuar como depresor del sistema nervioso central, puede acelerar la pérdida inicial de conciencia y dar la falsa impresión de que ayuda a relajarse. Pero conforme el hígado lo metaboliza durante la segunda mitad de la noche aparece un efecto rebote simpático: sube la frecuencia cardíaca en reposo, aumenta la fragmentación con despertares a las 3 o 4 de la madrugada, se relaja en exceso la musculatura faríngea (agravando ronquidos y apneas) y se suprime de forma marcada el sueño REM.
          </p>

          <FormulaCard
            title="Cafeína residual activa a la hora de acostarte"
            formula="Cafeína activa (mg) = Dosis inicial × 0.5 ^ (Horas transcurridas / Vida media)"
            accentColor="slate"
            variables={[
              { symbol: "Dosis inicial", label: "Miligramos ingeridos (espresso ~75–90 mg, café filtrado ~120–160 mg, bebida energética ~80–160 mg)" },
              { symbol: "Horas", label: "Tiempo transcurrido desde la última toma hasta apagar la luz" },
              { symbol: "Vida media", label: "Promedio habitual de 5 a 7 horas (usamos 6 h como referencia conservadora)" },
              { symbol: "Toque de queda", label: "Corte práctico 8 a 10 horas antes de acostarte (ej. última taza ≤ 13:00–14:00)" }
            ]}
            example={{
              title: "Comparativa de un café filtrado de 160 mg tomando a las 16:00 vs. a las 10:00 (acostarse 22:00)",
              inputs: ["Dosis = 160 mg", "Vida media = 6 horas", "Hora de dormir = 22:00"],
              calculation: "Café a las 16:00 (6 h transcurridas): 160 × 0.5^(6/6) = 80 mg activos al acostarte (equivalente a un espresso recién tomado).\nCafé a las 10:00 (12 h transcurridas): 160 × 0.5^(12/6) = 40 mg residuales (reducción del 75 %).",
              result: "Adelantar tu última toma a ≤ 13:30–14:00 protege el sueño profundo NREM."
            }}
            takeaway="Recuerda contar también fuentes ocultas de cafeína por la tarde: té negro, té verde, matcha, mate, refrescos de cola y tabletas de chocolate negro de alto porcentaje de cacao."
          />

          <MythVsEvidenceCard
            title="Usar una copa nocturna de vino o licor como relajante para dormir mejor"
            mythLabel="Mito frecuente"
            myth="Tomar una o dos copas de vino después de cenar para desconectar del estrés diario y caer dormido más rápido."
            consequence="Aunque acorta unos minutos la sedación inicial, fragmenta la segunda mitad de la noche con despertares, deshidratación, pulsaciones elevadas y supresión directa del sueño REM."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Sustituir el ritual de sobremesa nocturna por una infusión tibia sin teína (manzanilla, tila, melisa o rooibos) y, si consumes alcohol ocasionalmente, finalizarlo al menos 3–4 horas antes de acostarte acompañado de agua."
            explanation="La sedación farmacológica no equivale a sueño fisiológico restaurador; eliminar el alcohol nocturno durante una sola semana suele reflejarse de inmediato en un pulso en reposo más bajo y mayor claridad matinal."
            source="Revisiones clínicas sobre alcohol y arquitectura del sueño (Ebrahim et al., Alcoholism: Clinical and Experimental Research; NIH/NHLBI)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Adelanta durante siete días consecutivos tu última taza de café, té con teína o mate a antes de las 13:30–14:00 y registra cada mañana en una escala del 1 al 5 cuán despejado despiertas."
            ]}
            solutionText={`Si echas de menos el gesto reconfortante de una bebida caliente a media tarde, mantén el ritual exacto cambiando únicamente el contenido: un café descafeinado de proceso al agua, achicoria o una infusión aromática sin teína.`}
            solutionExplanation="Conservar la señal agradable de pausa vespertina sin introducir estimulante evita sensación de privación y permite evaluar con objetividad cuánto mejora tu descanso profundo."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-03" accentColor="slate" objective="Gestionas vida media de cafeína y evitas fragmentación por alcohol." />

          {/* CAP 4 */}
          <h2 id="luz-matinal-nocturna" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sun className="w-8 h-8 text-slate-700 shrink-0" /> 4. Luz natural matinal frente a iluminación artificial intensa nocturna
          </h2>
          <p>
            La luz es el sincronizador externo (<em>zeitgeber</em>) más potente de toda la biología humana. En la retina no solo existen conos y bastones para formar imágenes: también alberga células ganglionares intrínsecamente fotosensibles (ipRGCs) conectadas por una vía neural directa con el núcleo supraquiasmático. Estas células responden sobre todo a la intensidad global de luz y a las longitudes de onda de espectro azul-cian, enviando una señal inequívoca de día o de noche que ajusta el reloj interno.
          </p>
          <p>
            En entornos modernos solemos invertir exactamente la curva lumínica para la que evolucionó nuestro sistema nervioso. Pasamos las mañanas en interiores iluminados a apenas 300–500 lux —una penumbra biológica comparada con los 10,000 a 50,000 lux de una calle a cielo abierto, incluso en días nublados— y, al anochecer, encendemos focos LED blancos de techo justo encima de la cabeza mientras miramos pantallas a brillo máximo a pocos centímetros de los ojos.
          </p>
          <p>
            Corregir este contraste no requiere dispositivos costosos ni gafas exóticas. Salir entre diez y veinte minutos al exterior durante la primera hora tras despertar (sin mirar jamás al sol directo y sin gafas oscuras si es seguro hacerlo) eleva la alerta matinal de forma saludable y programa el inicio de la secreción de melatonina unas 14 a 16 horas más tarde. Por la noche, bajar la luz a lámparas cálidas de mesa situadas por debajo de la línea de los ojos (≤ 2700 K) devuelve al cerebro una señal limpia de oscuridad progresiva.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Momento del día</th>
                  <th className="p-4 font-bold">Iluminación típica</th>
                  <th className="p-4 font-bold">Efecto circadiano</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Mañana (al despertar)</td>
                  <td className="p-4 text-emerald-700 font-semibold">Exterior natural (5,000–50,000+ lux incluso nublado)</td>
                  <td className="p-4 text-slate-700">Ancla reloj maestro + alerta diurna natural</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Oficina interior día</td>
                  <td className="p-4 text-slate-700">Ventana + iluminación interior (300–500 lux)</td>
                  <td className="p-4 text-slate-700">Mucho más débil; conviene pausa exterior al mediodía</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Noche (21:30–acostarse)</td>
                  <td className="p-4 text-rose-700 font-semibold">Focos LED altos blancos + pantalla a brillo 100 %</td>
                  <td className="p-4 text-slate-700">Retrasa salida de melatonina y conciliación del sueño</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Línea temporal de higiene lumínica 24 horas"
            subtitle="Máximo contraste saludable entre claridad diurna y penumbra cálida nocturna"
            duration="Todo el día"
            intensity="Esfuerzo bajo"
            accentColor="slate"
            interactive={true}
            steps={[
              {
                label: "Primera hora al despertar → 10–20 min de luz exterior",
                detail: "Sal a caminar, asómate al balcón o desayuna junto a una ventana abierta. En días cubiertos alarga el bloque a 20–25 minutos porque la nube filtra parte de la intensidad.",
                cue: "Los cristales de casa o del coche filtran parte del espectro útil; el exterior directo siempre rinde más."
              },
              {
                label: "Mediodía → Pausa breve al aire libre (5–10 min)",
                detail: "Refuerza la amplitud de la señal diurna y amortigua la sensibilidad ocular a la luz artificial inevitable de la tarde-noche."
              },
              {
                label: "2 horas antes de acostarte → Apaga focos blancos de techo",
                detail: "Sustituye la iluminación cenital fría por una o dos lámparas bajas con bombillas cálidas (2200 K–2700 K) y activa el filtro nocturno automático en pantallas."
              },
              {
                label: "Al acostarte → Oscuridad real en el dormitorio",
                detail: "Baja persianas, usa cortinas opacas o antifaz cómodo y tapa pilotos LED de cargadores o televisores que fragmentan el sueño ligero."
              }
            ]}
            note="La luz vista en las horas de la tarde-noche retrasa el reloj biológico; la luz recibida al comienzo de la mañana lo adelanta y estabiliza."
          />

          <MythVsEvidenceCard
            title="Trabajar todo el día en penumbra y encender luz blanca intensa de noche"
            mythLabel="Error frecuente"
            myth="Pasar ocho horas en casa con persianas semicerradas para evitar reflejos en el monitor y, tras cenar, iluminar toda la vivienda con plafones LED fríos hasta medianoche."
            consequence="Aplanas la diferencia entre el día y la noche: el cerebro recibe señales débiles para activarse por la mañana y señales engañosas de vigilia justo cuando quieres dormir."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Aumentar la exposición a luz natural al despertar y al mediodía, y transformar el hogar en un espacio cálido y tenue después de cenar."
            explanation="El reloj circadiano responde al contraste relativo entre luz diurna y oscuridad nocturna; incluso en días muy nublados, la claridad exterior supera en diez o veinte veces cualquier lámpara doméstica."
            source="Investigación cronobiológica sobre células ipRGCs y fotorecepción circadiana (NIH/NIGMS; Consensus Recommendations for Daytime, Evening, and Nighttime Indoor Light Exposure, PLOS Biology)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Prepara hoy una única fuente de luz auxiliar cálida (2200 K–2700 K) en tu salón o dormitorio y pruébala esta noche apagando por completo las luces blancas de techo noventa minutos antes de acostarte."
            ]}
            solutionText={`Coloca una lámpara de sobremesa o pie por debajo de la altura de tus ojos con bombilla cálida de baja potencia. Programa además el modo cálido automático del móvil y el portátil para que se active cada día al atardecer.`}
            solutionExplanation="Modificar la altura, el color y la intensidad de la luz en casa es uno de los gestos de menor esfuerzo y mayor impacto inmediato en la somnolencia natural nocturna."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-04" accentColor="slate" objective="Creas contraste lumínico claro entre mañana brillante y noche cálida tenue." />

          {/* CAP 5 */}
          <h2 id="termorregulacion-dormitorio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Thermometer className="w-8 h-8 text-slate-700 shrink-0" /> 5. Termorregulación corporal, frescor del dormitorio y ducha templada
          </h2>
          <p>
            Junto con la luz, la temperatura corporal central es la gran palanca física que controla la entrada y continuidad del sueño. Para iniciar las fases profundas de ondas lentas, el núcleo del cuerpo necesita descender aproximadamente entre 0.8 °C y 1 °C respecto a su pico vespertino. Este descenso no ocurre por arte de magia: el organismo redirige sangre hacia manos, pies y rostro (vasodilatación periférica) para irradiar calor hacia el ambiente.
          </p>
          <p>
            Cuando el dormitorio supera los 23–24 °C o cuando el colchón y la ropa de cama sintética atrapan el calor corporal, ese mecanismo de disipación queda bloqueado. El resultado habitual son vueltas constantes, sudoración ligera y despertares en torno a las dos o tres de la madrugada, justo cuando el sueño profundo debería consolidarse. Un entorno fresco y bien ventilado situado entre <strong>18 °C y 20 °C</strong> permite que el cuerpo ceda calor con facilidad mientras una manta transpirable mantiene el confort.
          </p>
          <p>
            Aquí aparece el llamado efecto paradójico del agua templada: tomar una ducha o baño tibio-caliente entre 45 y 90 minutos antes de acostarte no calienta el núcleo al meterte en la cama, sino lo contrario. El agua templada dilata los vasos sanguíneos de la piel y las extremidades; al salir hacia una habitación más fresca, el calor interno se evacúa con mayor rapidez, acelerando la caída térmica que dispara la somnolencia. Algo similar sucede con unos calcetines ligeros si sueles acostarte con los pies helados, porque el frío extremo contrae los vasos y frena esa disipación.
          </p>

          <ProtocolCard
            title="Auditoría física del dormitorio y descenso térmico"
            subtitle="Cinco ajustes ambientales de alto impacto para sostener sueño continuo"
            duration="10 min de preparación"
            intensity="Aplicación diaria"
            accentColor="slate"
            interactive={true}
            steps={[
              {
                label: "Ventilar y enfriar la habitación hacia 18–20 °C",
                detail: "Abre la ventana diez minutos antes de dormir para renovar el aire y bajar la carga térmica acumulada del día."
              },
              {
                label: "Ducha templada 60 minutos antes de apagar la luz",
                detail: "Un baño o ducha tibia de 5–10 minutos favorece la vasodilatación periférica y acelera el descenso de temperatura central al entrar en la cama.",
                cue: "Evita agua excesivamente ardiente justo 5 minutos antes de acostarte si notas que te activa el pulso."
              },
              {
                label: "Elegir textiles transpirables por capas",
                detail: "Prioriza sábanas de algodón, percal o lino frente a rellenos plásticos poco respirables; poder sacar un pie o retirar una capa regula el microclima sin despertarte."
              },
              {
                label: "Controlar ruido impredecible",
                detail: "Si vives en una calle con tráfico irregular o vecinos ruidosos, un ventilador suave o sonido blanco/rosa constante enmascara picos súbitos que provocan microdespertares."
              },
              {
                label: "Oscuridad limpia y cero estímulos visuales",
                detail: "Retira relojes luminosos de tu línea de visión directa y cubre indicadores LED brillantes."
              }
            ]}
            note="Un metaanálisis publicado en Sleep Medicine Reviews halló que un baño o ducha templada 1–2 horas antes de acostarse reduce significativamente la latencia del sueño y mejora su eficiencia."
          />

          <MythVsEvidenceCard
            title="Dormir con calefacción alta todo el invierno para entrar en calor"
            mythLabel="Error habitual"
            myth="Mantener el radiador encendido a 23–24 °C durante toda la noche junto con un edredón muy grueso para sentirse abrigado."
            consequence="El sobrecalentamiento impide la bajada de temperatura central, reseca las vías respiratorias, dispara la sudoración nocturna y fragmenta los ciclos profundos."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Mantener el aire de la habitación fresco (18–20 °C), usar un edredón transpirable de algodón y, si los pies están fríos, calentarlos brevemente con ducha tibia o calcetines finos."
            explanation="El cerebro descansa mucho mejor respirando aire fresco mientras el cuerpo permanece confortablemente templado bajo ropa de cama respirable."
            source="Haghayegh et al. (Sleep Medicine Reviews, 2019) sobre calentamiento pasivo corporal antes del sueño y recomendaciones ambientales de la National Sleep Foundation."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Esta noche ventila tu dormitorio diez minutos antes de acostarte, revisa qué pilotos LED o fuentes de luz parásita quedan visibles con la luz apagada y ajusta la temperatura o ropa de cama hacia un entorno más fresco."
            ]}
            solutionText={`Si compartes cama y cada persona tiene preferencia térmica diferente, usar dos edredones individuales o capas separadas evita despertares mutuos por calor o frío.`}
            solutionExplanation="Pequeñas mejoras físicas en el dormitorio trabajan a tu favor cada noche de forma automática sin consumir fuerza de voluntad."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Biología y Entorno"
            question="¿Por qué se recomienda cortar la cafeína 8–10 horas antes de acostarse aunque sientas que logras quedarte dormido tras un café de tarde?"
            options={[
              "Porque la cafeína tiene vida media de 5–7 horas y sigue bloqueando receptores de adenosina durante la noche, reduciendo la proporción de sueño profundo NREM",
              "Porque la cafeína aumenta únicamente la fase REM",
              "Porque el alcohol neutraliza completamente la cafeína",
              "Porque la luz matinal depende del café"
            ]}
            correctIndex={0}
            explanation="Correcto: aunque concilies por cansancio, la cafeína residual reduce arquitectura de sueño profundo reparador."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-05" accentColor="slate" objective="Optimizas oscuridad, silencio y frescor térmico del dormitorio." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Horarios, Desconexión y Despertares</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: cronotipos, regularidad, cenas/deporte, 3-2-1, siestas y despertares nocturnos.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="cronotipos-regularidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-slate-700 shrink-0" /> 6. Cronotipos personales y regularidad al despertar sin jet lag social
          </h2>
          <p>
            No todas las personas tienen el mismo horario biológico de fábrica. La cronobiología clasifica el <strong>cronotipo</strong> en un espectro continuo que va desde perfiles claramente matutinos (alondras), pasando por la gran mayoría de perfiles intermedios, hasta perfiles vespertinos (búhos). Esta tendencia posee un componente genético real y además evoluciona con la edad: durante la adolescencia el reloj biológico se retrasa de manera natural entre una y dos horas, mientras que a partir de los cincuenta años suele adelantarse ligeramente.
          </p>
          <p>
            Más importante aún que la hora exacta en el reloj es la <strong>regularidad del despertar</strong>. Cuando de lunes a viernes suenas la alarma a las 06:30 pero sábado y domingo duermes hasta las 10:30, provocas un fenómeno conocido como <strong>jet lag social</strong>. Para tu hipotálamo equivale fisiológicamente a volar cada viernes por la noche tres o cuatro husos horarios hacia el oeste y volar de regreso cada domingo por la noche, razón por la cual millones de personas sufren insomnio precisamente el domingo y arrastran pesadez hasta el miércoles.
          </p>
          <p>
            ¿Qué hacer si el sábado te acostaste tarde en una cena o celebración? En lugar de dormir hasta mediodía desconfigurando toda la semana, funciona mucho mejor levantarte como máximo entre 45 y 60 minutos después de tu hora ancla, exponerte pronto a la luz solar y, si sientes cansancio al mediodía, incluir una siesta breve de 20 minutos antes de las 15:00. Así recuperas energía sin romper el anclaje circadiano.
          </p>

          <FormulaCard
            title="Cálculo práctico de tu Jet Lag Social semanal"
            formula="Jet Lag Social (min) = | Punto medio de sueño en fin de semana − Punto medio laboral |"
            accentColor="slate"
            variables={[
              { symbol: "Punto medio", label: "Hora exacta a mitad de camino entre dormirte y despertar (ej. 23:00 a 07:00 → 03:00)" },
              { symbol: "Zona saludable", label: "Desfase ≤ 45–60 minutos entre días laborables y días libres" },
              { symbol: "Zona de riesgo", label: "Desfase ≥ 120 minutos: fatiga de lunes, insomnio de domingo y peor regulación metabólica" },
              { symbol: "Ancla clave", label: "Hora fija de despertar (±30–45 min los 7 días de la semana)" }
            ]}
            example={{
              title: "Ejemplo típico de desfase de fin de semana",
              inputs: ["L–V: 23:30 → 06:30 (punto medio 03:00)", "S–D: 02:00 → 10:30 (punto medio 06:15)"],
              calculation: "Diferencia entre 06:15 y 03:00 = 3 horas y 15 minutos (195 minutos de desfase semanal).\nEquivale a cruzar tres zonas horarias cada viernes y regresar cada lunes.",
              result: "Desfase de 195 min → Ajustar despertar de fin de semana a ≤ 07:30."
            }}
            takeaway="No puedes obligar directamente a tu cerebro a quedarse dormido a una hora fija, pero sí puedes controlar cuándo te levantas y ves luz: esa decisión arrastra todo el ciclo."
          />

          <MythVsEvidenceCard
            title="Forzar madrugones extremos a las 05:00 siendo cronotipo tardío"
            mythLabel="Mito de productividad"
            myth="Copiar rutinas ajenas levantándote a las 05:00 mientras por obligaciones familiares o biología sigues acostándote a medianoche."
            consequence="Dormir cinco horas diarias genera un déficit cognitivo acumulativo que destruye justo la concentración y disciplina que buscabas ganar."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Elegir una franja realista de 7.5 a 8 horas de descanso compatible con tu cronotipo y tu jornada, manteniendo constante la hora de despertar los siete días."
            explanation="La ciencia del sueño demuestra de forma consistente que la regularidad y la suficiencia horaria predicen mejor salud y rendimiento que la hora concreta en que sale el sol."
            source="Roenneberg et al. (Current Biology / Chronobiology International) sobre cronotipos y jet lag social."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Define hoy una hora ancla única de despertador para toda la semana permitiendo una variación máxima de 45 minutos entre días laborables y fin de semana."
            ]}
            solutionText={`Ejemplo realista:\n• Lunes a viernes: despertador 07:00\n• Sábado y domingo: despertar máximo 07:45 + luz natural matinal\n• Si el sábado te acuestas muy tarde: mantén la salida a la luz y añade una siesta de 20 min a las 14:00.`}
            solutionExplanation="Estabilizar el despertar durante dos semanas suele corregir el insomnio clásico del domingo por la noche sin necesidad de pastillas."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-06" accentColor="slate" objective="Respetas tu cronotipo evitando desfases circadianos los fines de semana." />

          {/* CAP 7 */}
          <h2 id="cenas-ejercicio-horario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-slate-700 shrink-0" /> 7. Cenas, hidratación y momento óptimo del ejercicio físico
          </h2>
          <p>
            El reloj maestro cerebral no trabaja aislado: el hígado, el páncreas y el sistema digestivo cuentan con relojes periféricos sensibles al horario de las comidas. Acostarse inmediatamente después de una cena muy copiosa, rica en grasas pesadas o picante eleva la termogénesis digestiva, mantiene alta la frecuencia cardíaca nocturna y favorece el reflujo gastroesofágico al adoptar posición horizontal. Dejar una separación habitual de <strong>2.5 a 3 horas entre la última comida principal y el momento de apagar la luz</strong> facilita el descenso térmico y mejora la continuidad del descanso.
          </p>
          <p>
            Al mismo tiempo, acostarse con hambre aguda tampoco ayuda porque el aumento de cortisol y grelina mantiene el cerebro en estado de búsqueda y vigilancia. Si por horarios de trabajo cenas muy temprano y notas vacío real antes de dormir, un bocado pequeño, ligero y fácil de digerir (como un yogur natural o medio plátano) evita la incomodidad sin sobrecargar el estómago. Con la hidratación sucede algo parecido: conviene concentrar alrededor del 80 % de los líquidos entre el despertar y media tarde, reservando solo sorbos pequeños en la última hora para reducir las visitas nocturnas al baño (nicturia).
          </p>
          <p>
            Respecto al ejercicio físico, la evidencia es rotunda: entrenar de forma regular aumenta la proporción de sueño profundo, reduce el estrés basal y acorta la latencia para conciliar. El único matiz práctico está en el horario de las sesiones muy intensas (series al límite, partidos nocturnos o levantamientos pesados). Terminar un entrenamiento extenuante menos de dos o tres horas antes de dormir mantiene elevadas la adrenalina y la temperatura central; si tu agenda solo permite entrenar a última hora, cerrar con cinco minutos de respiración lenta, estiramientos suaves y ducha templada ayuda a bajar revoluciones con rapidez.
          </p>

          <ProtocolCard
            title="Ventanas vespertinas de deporte, cena e hidratación"
            subtitle="Referencia práctica para una hora objetivo de acostarse a las 23:00 (adapta a tu horario)"
            duration="Últimas 4 horas del día"
            intensity="Ajuste de horarios"
            accentColor="slate"
            interactive={true}
            steps={[
              {
                label: "≥ 3 horas antes (≤ 19:30–20:00) → Cerrar ejercicio intenso",
                detail: "Da margen para que el pulso basal, el cortisol agudo y la temperatura muscular vuelvan a niveles de reposo.",
                cue: "Caminar suave, yoga restaurativo o movilidad ligera sí encajan bien incluso 60 minutos antes de dormir."
              },
              {
                label: "2.5–3 horas antes (≤ 20:00–20:30) → Cena completa pero ligera",
                detail: "Prioriza proteína magra, verduras cocinadas suaves y carbohidratos complejos moderados, evitando frituras pesadas o exceso de picante."
              },
              {
                label: "Durante el día → 80 % de la hidratación diaria",
                detail: "Bebe bien en mañana y tarde; en los últimos 60–90 minutos limita los líquidos a sorbos ligeros para no interrumpir los ciclos profundos."
              },
              {
                label: "Plan B si entrenas tarde puntualmente",
                detail: "Baja el volumen de los últimos 10 minutos, toma una ducha templada al llegar a casa y opta por una cena rápida de digestión sencilla."
              }
            ]}
            note="La regularidad del horario de comidas también actúa como señal circadiana para los relojes periféricos digestivos."
          />

          <MythVsEvidenceCard
            title="Compensar la falta de agua del día bebiendo grandes infusiones a las 22:30"
            mythLabel="Error habitual"
            myth="Pasar la jornada laboral casi sin beber agua y tomarse dos tazas grandes de infusión o medio litro de agua justo antes de meterse en la cama."
            consequence="La nicturia nocturna fragmenta la arquitectura del sueño con una o dos idas al baño y, si enciendes luces blancas del pasillo al levantarte, dificulta retomar el descanso."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Hidratarse de forma constante desde la mañana hasta media tarde y dejar un vaso pequeño en la mesilla únicamente para humedecer la garganta si aparece sed."
            explanation="Reducir la carga de volumen vesical en los últimos 90 minutos protege la continuidad de los ciclos NREM profundos y REM."
            source="Recomendaciones de higiene del sueño de la American Academy of Sleep Medicine (AASM) y guías clínicas sobre nicturia conductual."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Revisa tus últimos tres días: anota a qué hora terminaste de cenar, si entrenaste muy tarde y cuántas veces te levantaste al baño por la noche."
            ]}
            solutionText={`Prueba durante esta semana un único ajuste medible: adelanta la cena 45 minutos y deja tu última taza completa de bebida al menos 90 minutos antes de apagar la luz.`}
            solutionExplanation="Observar la diferencia en tu pulso matinal y en la ausencia de interrupciones confirma en pocos días cuánto pesa la digestión tardía."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-07" accentColor="slate" objective="Coordinas horarios de comida, hidratación y deporte para no interferir con la noche." />

          {/* CAP 8 */}
          <h2 id="protocolo-3-2-1" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 8. Protocolo práctico 3-2-1 para aterrizar el cerebro cada noche
          </h2>
          <p>
            El sistema nervioso humano no funciona como un interruptor instantáneo: es más parecido a un avión que necesita descender progresivamente antes de tocar pista. Resulta biológicamente irreal pretender responder correos tensos, discutir finanzas o consumir vídeos acelerados hasta las 22:55 y esperar que a las 23:00 el cerebro entre de golpe en sueño reparador. El <strong>protocolo nocturno 3-2-1</strong> traduce la higiene del sueño en una secuencia sencilla de recordar sin rigidez excesiva.
          </p>
          <p>
            El bloque de <strong>3 horas antes</strong> marca el cierre de las comidas pesadas y el alcohol, con la cafeína ya cortada desde primera hora de la tarde. El bloque de <strong>2 horas antes</strong> cierra el trabajo intelectual exigente, las tareas pendientes y las conversaciones tensas: dedicar cinco minutos a escribir en papel los asuntos de mañana libera la memoria de trabajo y evita que la mente los repase en bucle al apagar la luz. Finalmente, la <strong>última hora antes de dormir</strong> se reserva para luz cálida baja, actividades analógicas tranquilas y ausencia total de pantallas en el dormitorio.
          </p>
          <p>
            Esta pista de aterrizaje no necesita ser perfecta los 365 días del año para producir cambios notables. Cuando repites señales estables de cierre cinco o seis noches por semana —la misma lámpara cálida, el teléfono cargando fuera de la habitación, unos minutos de lectura ligera o respiración calmada—, el cerebro aprende por asociación condicionada a iniciar el descenso fisiológico mucho antes de apoyar la cabeza en la almohada.
          </p>

          <ProtocolCard
            title="Protocolo nocturno 3-2-1 paso a paso"
            subtitle="Transición progresiva de alerta diurna a calma parasimpática (ejemplo para dormir a las 23:00)"
            duration="3 horas previas"
            intensity="Hábito ancla"
            accentColor="slate"
            interactive={true}
            steps={[
              {
                label: "−3 horas (20:00) → Fin de comidas copiosas y alcohol",
                detail: "Termina la cena principal ligera y reduce la ingesta abundante de líquidos para llegar a la cama con digestión avanzada."
              },
              {
                label: "−2 horas (21:00) → Cierre laboral y descarga en papel",
                detail: "Apaga el correo de trabajo, cierra cuentas o tareas exigentes y anota en una libreta las 3 prioridades concretas de mañana.",
                cue: "Cerrar la libreta envía la señal cognitiva de que lo importante ya está guardado hasta mañana."
              },
              {
                label: "−1 hora (22:00) → Luz cálida baja y desconexión de pantallas",
                detail: "Deja el teléfono cargando fuera del dormitorio, apaga focos blancos de techo y dedica 30–45 minutos a ducha templada, estiramiento suave o lectura en papel."
              },
              {
                label: "Hora objetivo (23:00) → Cama exclusivamente para descansar",
                detail: "Acuéstate cuando aparezca somnolencia serena, sin llevar debates ni notificaciones al colchón."
              }
            ]}
            note="Si una noche puntual necesitas usar pantalla tarde, reduce daños bajando el brillo al mínimo, activando filtro cálido y evitando noticias o redes sociales."
          />

          <RoutineTimerCard
            title="Ritual guiado de aterrizaje nocturno (12 minutos)"
            subtitle="Úsalo justo antes de entrar a la cama para cerrar el día y activar el freno parasimpático"
            accentColor="slate"
            items={[
              {
                name: "Cierre de pantallas y luz cálida",
                durationSeconds: 120,
                cue: "Deja el móvil cargando fuera del dormitorio, activa tu despertador simple y deja solo una lámpara cálida tenue."
              },
              {
                name: "Descarga breve en libreta",
                durationSeconds: 180,
                cue: "Escribe en tres líneas lo único que requiere tu atención mañana y cierra físicamente la libreta."
              },
              {
                name: "Descompresión de hombros y cuello",
                durationSeconds: 180,
                cue: "Suelta la mandíbula, baja los hombros y realiza movilidad lenta de cuello y espalda sin forzar."
              },
              {
                name: "Respiración nasal lenta 4–6",
                durationSeconds: 240,
                cue: "Inhala suave por la nariz en 4 segundos y exhala largo y silencioso en 6 segundos para reducir la frecuencia cardíaca."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Echar un último vistazo al correo o redes bajo las sábanas"
            mythLabel="Error frecuente"
            myth="Revisar mensajes de trabajo, noticias de última hora o vídeos cortos en la cama diez minutos antes de intentar dormir."
            consequence="El estímulo emocional (alertas, comparaciones o urgencias laborales) pesa incluso más que la luz azul: dispara cortisol y condiciona al cerebro a asociar el colchón con vigilancia."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Establecer la regla física de cargar el teléfono fuera del dormitorio y usar un despertador tradicional económico en la mesilla."
            explanation="Eliminar la fricción de la tentación nocturna protege la cama como territorio exclusivo de calma y recorta el tiempo perdido en pantalla sin esfuerzo diario."
            source="Guías de higiene conductual del sueño (NIH/NHLBI y SleepEducation / AASM)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Deja hoy tu teléfono cargando en otra habitación (salón o pasillo) y prepara un despertador de mesa sencillo para mañana."
            ]}
            solutionText={`Si necesitas estar localizable ante emergencias reales de familiares cercanos, activa el modo «No molestar» dejando únicamente las llamadas repetidas de dos o tres contactos favoritos y deja el volumen audible desde el pasillo.`}
            solutionExplanation="Separar físicamente el teléfono de la almohada suele devolver entre 30 y 50 minutos extra de sueño real desde la primera semana."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-08" accentColor="slate" objective="Aplicas el protocolo 3-2-1 para aterrizar el sistema nervioso cada noche." />

          {/* CAP 9 */}
          <h2 id="siestas-estrategicas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 9. Siestas estratégicas cortas frente a siestas largas contraproducentes
          </h2>
          <p>
            Alrededor de siete u ocho horas después de despertar ocurre una caída circadiana fisiológica de la alerta conocida como bajón posprandial. Muchas personas atribuyen esa somnolencia únicamente al almuerzo, pero aparece incluso cuando se come muy ligero o en ayunas porque forma parte del ritmo biológico humano. Gestionar bien esa franja determina si la tarde resulta productiva o si terminas boicoteando el sueño de esa misma noche.
          </p>
          <p>
            Una <strong>siesta estratégica breve (power nap)</strong> de 15 a 25 minutos antes de las 15:00 mantiene al cerebro en sueño ligero (N1–N2), despeja parcialmente el cansancio atencional y mejora la memoria de trabajo sin provocar la pesadez mental llamada <strong>inercia del sueño</strong>. Por el contrario, dormir entre 45 y 90 minutos a las cinco de la tarde te sumerge en ondas lentas profundas, provoca torpeza cognitiva al despertar y vacía gran parte de la presión de adenosina que necesitarías para dormirte a las once.
          </p>
          <p>
            Existe una regla de oro clínica muy clara: si actualmente sufres dificultades para conciliar el sueño o despertares prolongados de madrugada, conviene <strong>pausar por completo las siestas durante dos o tres semanas</strong>. En esas etapas, proteger la acumulación intacta de adenosina durante el día es tu mejor aliado para consolidar la noche; si necesitas un respiro a mediodía, diez o quince minutos de descanso profundo sin dormir (relajación guiada sentado o respiración tranquila con ojos cerrados) recuperan foco sin restar sueño nocturno.
          </p>

          <MythVsEvidenceCard
            title="Compensar una mala noche con siestas de hora y media por la tarde"
            mythLabel="Trampa habitual"
            myth="Dormir de 17:00 a 18:30 tras haber descansado poco la noche anterior y sorprenderse después por estar completamente desvelado a la una de la madrugada."
            consequence="Se instala un círculo vicioso persistente: duermes mal por la noche porque descargas la presión homeostática de sueño a media tarde, y al día siguiente vuelves a necesitar siesta larga."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Si duermes bien de noche, limita la siesta a ≤ 20–25 minutos antes de las 15:00. Si estás atravesando insomnio nocturno, evita la siesta y utiliza 15 minutos de pausa tranquila despierto o un paseo breve al sol."
            explanation="Respetar la presión de adenosina permite que el cuerpo corrija por sí mismo una noche corta durmiendo de manera más profunda y compacta la noche siguiente."
            source="Principios conductuales de restricción diurna en TCC-I (Perlis et al.) y literatura sobre inercia del sueño (NASA / AASM)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Si acostumbras a echar siesta y duermes bien por la noche, pon una alarma fija a 23 minutos (dando ~5 minutos de margen para conciliar) y nunca después de las 15:00; si tienes insomnio nocturno, pruébalo sin siesta durante siete días."
            ]}
            solutionText={`Regla rápida de decisión diaria:\n• ¿Tienes insomnio nocturno actual? → Evita la siesta y opta por 15 min de relajación despierto.\n• ¿Duermes bien y son ≤ 15:00? → Siesta breve de 15–20 min en sillón o sofá con alarma.\n• ¿Son > 15:30? → Mejor un paseo corto de 10 minutos con luz natural y agua fresca.`}
            solutionExplanation="Despertar antes de cruzar hacia fase N3 evita la desorientación y conserva intacta tu facilidad para dormir por la noche."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-09" accentColor="slate" objective="Usas siestas cortas estratégicas o las pausas cuando necesitas consolidar noche." />

          {/* CAP 10 */}
          <h2 id="despertar-3am-tcci" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Moon className="w-8 h-8 text-slate-700 shrink-0" /> 10. Qué hacer cuando despiertas a las 3 AM (control de estímulos TCC-I)
          </h2>
          <p>
            Uno de los mayores alivios al estudiar medicina del sueño es descubrir que <strong>despertar brevemente una o dos veces entre ciclos de 90 minutos es completamente normal</strong>. Nuestros antepasados y los adultos sanos actuales presentan microdespertares breves al cambiar de postura o cerrar un ciclo REM; la mayoría ni siquiera se recuerda a la mañana siguiente si no se enciende una respuesta emocional de alarma.
          </p>
          <p>
            El insomnio de mantenimiento se dispara cuando al abrir los ojos miras el reloj luminoso, calculas cuántas horas faltan para la alarma y empiezas a anticipar un día desastroso. Esa evaluación catastrófica libera adrenalina y activa la corteza prefrontal, transformando un despertar inocuo de dos minutos en dos horas de vueltas bajo las sábanas. Si esto se repite durante semanas, el cerebro aprende un reflejo condicionado perjudicial: asocia la cama con frustración, cálculos mentales y vigilia forzada.
          </p>
          <p>
            La <strong>Terapia Cognitivo-Conductual para el Insomnio (TCC-I)</strong> —tratamiento clínico de primera línea recomendado por las principales sociedades médicas internacionales por encima de los hipnóticos a largo plazo— corta ese reflejo mediante el <strong>control de estímulos</strong>. Si percibes subjetivamente (sin mirar el reloj) que llevas más de 20–25 minutos muy despierto e inquieto, sales de la cama sin enfado, te sientas en otra estancia con luz cálida mínima a leer algo tranquilo en papel y regresas únicamente cuando reaparece la somnolencia real.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Situación a las 3 AM</th>
                  <th className="p-4 font-bold">Qué empeora el insomnio</th>
                  <th className="p-4 font-bold">Protocolo TCC-I correcto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Despertar breve tranquilo</td>
                  <td className="p-4 text-slate-700">Mirar la hora exacta y calcular cuánto falta</td>
                  <td className="p-4 text-emerald-700 font-semibold">Mantener reloj oculto, exhalar despacio y descansar</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Desvelado &gt; 20–25 min inquieto</td>
                  <td className="p-4 text-slate-700">Dar vueltas furioso en cama dos horas</td>
                  <td className="p-4 text-emerald-700 font-semibold">Salir a sillón con luz cálida tenue y leer papel suave</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Tras mala noche aislada</td>
                  <td className="p-4 text-slate-700">Dormir hasta tarde o beber café a media tarde</td>
                  <td className="p-4 text-emerald-700 font-semibold">Levantar a hora habitual y sostener rutina normal</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ProtocolCard
            title="Protocolo TCC-I ante insomnio de madrugada (3 AM)"
            subtitle="Secuencia calmada para romper la asociación entre cama y frustración"
            duration="15–25 min si es necesario"
            intensity="Suave y sin prisa"
            accentColor="slate"
            interactive={true}
            steps={[
              {
                label: "Paso 1: Prohibición absoluta de mirar el reloj",
                detail: "Saber si son las 02:47 o las 04:12 no te ayuda en absoluto y dispara cálculos ansiosos sobre el día siguiente."
              },
              {
                label: "Paso 2: Tres minutos de respiración con exhalación larga",
                detail: "Si estás sereno, mantén ojos cerrados, suelta mandíbula y realiza exhalaciones lentas sin obligarte a dormir.",
                cue: "Descansar tranquilo en calma sigue ofreciendo reposo físico aunque tardes unos minutos en retomar el sueño."
              },
              {
                label: "Paso 3: Salida tranquila si supera ~20–25 minutos de inquietud",
                detail: "Si aparece frustración o mente acelerada, levántate sin encender luces blancas ni pantallas, abrígate ligero y siéntate en un sillón con luz cálida mínima."
              },
              {
                label: "Paso 4: Lectura suave en papel y regreso solo con somnolencia",
                detail: "Lee un libro ameno y nada tenso hasta notar pesadez de párpados; solo entonces vuelve a la cama. Si vuelve a ocurrir, repite con naturalidad."
              }
            ]}
            note="El objetivo de levantarte no es castigarte ni forzarte a caer dormido en cinco minutos, sino reeducar a tu cerebro para que la cama sea siempre señal automática de calma."
          />

          <RoutineTimerCard
            title="Respiración reguladora para conciliar o retomar el sueño"
            subtitle="Práctica breve de 4 minutos para desacelerar el pulso y soltar tensión física"
            accentColor="slate"
            items={[
              {
                name: "Escaneo y descarga muscular",
                durationSeconds: 60,
                cue: "Relaja conscientemente frente, párpados, mandíbula, hombros y manos apoyadas sobre el colchón."
              },
              {
                name: "Respiración 4–6 (ciclo base)",
                durationSeconds: 120,
                cue: "Inhala suave por la nariz contando 4 segundos y deja salir el aire despacio durante 6 segundos sin pausas forzadas."
              },
              {
                name: "Atención pasiva en el apoyo corporal",
                durationSeconds: 60,
                cue: "Observa el peso del cuerpo sobre la almohada y las sábanas; si cruza un pensamiento, déjalo pasar sin debatirlo."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Mirar el teléfono a las 03:20 para ver la hora o distraerte"
            mythLabel="Error frecuente"
            myth="Desbloquear el móvil en mitad de la noche para comprobar cuántos minutos faltan para la alarma o leer mensajes mientras vuelve el sueño."
            consequence="El destello luminoso directo a la retina frena la señal nocturna y cualquier noticia o correo pendiente reactiva la rumiación laboral."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Mantener los relojes fuera del campo visual directo, prohibir pantallas hasta la alarma matinal y usar lectura tenue en papel si necesitas levantarte."
            explanation="Quitar el contador de tiempo de la madrugada reduce de golpe la presión psicológica por dormir, paradójicamente facilitando que el sueño regrese antes."
            source="Guía de práctica clínica de la AASM y el American College of Physicians (ACP) sobre TCC-I como primera línea para el insomnio crónico."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Prepara hoy mismo un pequeño rincón tranquilo fuera de la cama (sillón, manta ligera, lámpara cálida de baja intensidad y un libro en papel ameno) por si alguna madrugada necesitas aplicar el control de estímulos."
            ]}
            solutionText={`Elige un libro interesante pero sereno —biografía tranquila, ensayo ligero o ficción pausada— evitando thrillers adictivos, informes laborales o cualquier pantalla iluminada.`}
            solutionExplanation="Dejar el espacio listo a plena luz del día evita tomar malas decisiones a las tres de la madrugada cuando la fuerza de voluntad está al mínimo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Horarios y Despertares"
            question="¿Qué indica la Terapia Cognitivo-Conductual para el Insomnio (TCC-I) si llevas más de 20–25 minutos desvelado e inquieto en la cama?"
            options={[
              "Salir suavemente de la cama hacia otro espacio con luz cálida muy tenue y hacer algo tranquilo (sin pantallas) hasta que regrese la somnolencia",
              "Encender el móvil con brillo alto para calcular cuántas horas faltan",
              "Forzarte a permanecer tenso en la cama mirando el techo durante tres horas",
              "Tomar café caliente para pasar el rato"
            ]}
            correctIndex={0}
            explanation="Correcto: el control de estímulos reeduca al cerebro para asociar la cama exclusivamente con dormir tranquilo."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-10" accentColor="slate" objective="Manejas despertares nocturnos sin generar insomnio condicionado." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Turnos, Tecnología y Clínica</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: turnos/viajes, suplementos bajo lupa, ortosomnia y señales médicas.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="turnos-y-jet-lag" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sun className="w-8 h-8 text-slate-700 shrink-0" /> 11. Trabajo a turnos, viajes largos y mitigación práctica de jet lag
          </h2>
          <p>
            No todo el mundo puede disfrutar un horario estable de nueve a seis. Quienes trabajan en turnos nocturnos, sanidad, logística, seguridad o viajan con frecuencia cruzando husos horarios enfrentan un desajuste directo entre su reloj biológico interno y el calendario social. Aunque es imposible eliminar por completo esa fricción, las estrategias cronobiológicas bien aplicadas reducen drásticamente el desgaste acumulado y protegen la salud metabólica y cardiovascular.
          </p>
          <p>
            En el trabajo a turnos nocturnos, el mayor saboteador ocurre justo al terminar la guardia: conducir o caminar de vuelta a casa a las 07:30 bajo plena luz solar envía al hipotálamo la señal de despertar minutos antes de meterte en la cama. Usar gafas de sol oscuras envolventes en ese trayecto, llegar a un dormitorio completamente a oscuras, fresco y silencioso, y concentrar el sueño diurno en un bloque protegido continuo mejora de forma tangible la recuperación. Cuando existe margen para organizar rotaciones, girar los turnos hacia adelante (mañana → tarde → noche) resulta más tolerable para el reloj humano que retrocederlos.
          </p>
          <p>
            En viajes intercontinentales que cruzan tres o más husos horarios, el cuerpo reajusta el reloj interno a un ritmo aproximado de una hora por día (algo más rápido viajando hacia el oeste que hacia el este). La forma más eficaz de acelerar la adaptación consiste en sincronizar de inmediato tres señales al horario local de destino: exposición estratégica a luz solar, horarios de comidas y una rutina nocturna estable, evitando siestas largas el primer día que mantengan el cuerpo anclado al país de origen.
          </p>

          <ProtocolCard
            title="Protocolo de protección para turnos nocturnos y viajes largos"
            subtitle="Medidas prácticas para reducir el desajuste circadiano cuando el horario cambia"
            duration="Durante guardias o viajes"
            intensity="Reducción de desgaste"
            accentColor="slate"
            interactive={true}
            steps={[
              {
                label: "Al salir del turno de noche → Gafas oscuras en el regreso",
                detail: "Filtra la luz solar matinal en el trayecto a casa para no suprimir la ventana de sueño diurno inmediatamente antes de acostarte."
              },
              {
                label: "Blindar el dormitorio diurno (oscuridad + silencio + frescor)",
                detail: "Combina cortinas opacas o antifaz 3D ergonómico, tapones cómodos o ruido blanco constante y aviso claro a convivientes.",
                cue: "Silencia notificaciones y deja la habitación en torno a 18–20 °C aunque fuera haga sol."
              },
              {
                label: "Gestionar cafeína solo en la primera mitad del turno",
                detail: "Corta estimulantes 5–6 horas antes de la hora prevista para dormir al terminar la guardia."
              },
              {
                label: "En viajes largos → Sincroniza luz y comidas al horario destino",
                detail: "Ajusta tu reloj al embarcar, hidrátate bien en vuelo, evita alcohol en cabina y busca luz natural local el primer día aguantando hasta una hora nocturna razonable."
              }
            ]}
            note="Ante turnos nocturnos crónicos con fatiga persistente o riesgo conduciendo al regreso, consulta con medicina laboral o un especialista en trastornos del sueño por trabajo a turnos."
          />

          <MythVsEvidenceCard
            title="Encerrarse a dormir cuatro horas nada más aterrizar en un país lejano"
            mythLabel="Error habitual en viajes"
            myth="Llegar a mediodía tras un vuelo de larga distancia y tumbarse en la habitación del hotel con las cortinas cerradas hasta las seis de la tarde."
            consequence="El reloj biológico se queda anclado al huso horario de origen y el jet lag se prolonga durante casi toda la semana del viaje."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Salir a caminar al aire libre bajo la luz solar del destino, comer ligero en horario local y, si el agotamiento es extremo, limitar el descanso diurno a ≤ 20–30 minutos."
            explanation="La combinación de luz natural exterior y horarios locales de ingesta reajusta tanto el reloj central como los relojes digestivos periféricos mucho más rápido."
            source="Guías clínicas de la AASM sobre trastornos circadianos por desfase horario y trabajo a turnos (Shift Work Disorder)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Si haces guardias o viajas varios días al año, arma un kit portátil fijo de descanso dentro de tu mochila habitual (antifaz opaco cómodo que no presione párpados y tapones suaves reutilizables)."
            ]}
            solutionText={`Añade una pequeña cinta opaca negra para tapar pilotos LED molestos en habitaciones de hotel y revisa previamente hacia qué lado viajas para planificar tus horas de exposición solar.`}
            solutionExplanation="Tener tu entorno mínimo controlado en cualquier lugar quita fricción y protege tu descanso en los días de mayor exigencia logística."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-11" accentColor="slate" objective="Mitigas desajustes en viajes largos o turnos laborales rotativos." />

          {/* CAP 12 */}
          <h2 id="suplementos-sueno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 12. Suplementos para dormir bajo lupa: melatonina, magnesio y límites reales
          </h2>
          <p>
            El mercado de suplementos para el descanso mueve miles de millones cada año prometiendo noches perfectas en una cápsula. Conviene mirar esa oferta con rigor y serenidad: <strong>ningún compuesto sustituye la higiene circadiana ni corrige un dormitorio caluroso, cafeína tardía o insomnio condicionado</strong>. Usar ayudas externas sin revisar primero los fundamentos suele producir un alivio breve seguido de frustración y gasto continuo.
          </p>
          <p>
            La <strong>melatonina</strong> es el ejemplo más malinterpretado. No es una vitamina ni un somnífero potente que noquea al cerebro, sino una hormona cronobiótica que señala oscuridad. Tiene utilidad respaldada en dosis bajas (0.5 a 3 mg según indicación profesional) para ajustar desfase horario en viajes largos o trastornos específicos de retraso de fase. En cambio, tomar dosis comerciales elevadas de 5 a 10 mg cada noche durante meses rara vez resuelve el insomnio crónico y, además, análisis independientes han encontrado variaciones considerables entre la dosis declarada en etiqueta y el contenido real en varios productos sin control farmacéutico estricto.
          </p>
          <p>
            Otros compuestos populares como el <strong>magnesio</strong> (en formas bien toleradas como bisglicinato o citrato) o la <strong>glicina</strong> cuentan con evidencia modesta como apoyo ligero, sobre todo cuando existe ingesta dietética baja previa, pero sus efectos son sutiles y requieren cautela ante insuficiencia renal o medicación concomitante. Por su parte, los antihistamínicos de venta libre o los somníferos sin supervisión generan sedación artificial, tolerancia rápida, resaca diurna e insomnio de rebote al retirarlos.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 font-bold">Compuesto popular</th>
                  <th className="p-4 font-bold">Evidencia real en humanos</th>
                  <th className="p-4 font-bold">Cautela importante</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="p-4 font-bold text-slate-900">Melatonina (dosis bajas)</td>
                  <td className="p-4 text-slate-700">Útil en jet lag o desfase horario puntual</td>
                  <td className="p-4 text-slate-700">Es hormona; consultar médico si superas 2 semanas seguidas</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Magnesio / Glicina</td>
                  <td className="p-4 text-slate-700">Apoyo ligero, sobre todo ante ingesta dietética baja</td>
                  <td className="p-4 text-slate-700">Vigilar función renal e interacciones médicas</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Somníferos / Antihistamínicos OTC</td>
                  <td className="p-4 text-rose-700 font-semibold">Sedación artificial, no sueño fisiológico óptimo</td>
                  <td className="p-4 text-slate-700">Tolerancia, somnolencia diurna, riesgo de caídas y rebote</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Automedicarse pastillas o dosis altas de melatonina durante meses"
            mythLabel="Error de riesgo"
            myth="Subir progresivamente la dosis de gominolas de melatonina (5–10 mg) o antihistamínicos sedantes cada noche sin cambiar hábitos ni consultar al médico."
            consequence="Altera la arquitectura natural del sueño, puede interactuar con antidepresivos o anticoagulantes, genera somnolencia residual al conducir y empeora el insomnio al intentar dejarlos."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Seguir el orden correcto: 1) despertar fijo y luz matinal, 2) corte de cafeína y dormitorio fresco, 3) protocolo 3-2-1 y TCC-I, y 4) valoración médica antes de usar suplementos o fármacos de forma prolongada."
            explanation="Los ensayos clínicos comparativos confirman que la TCC-I iguala a corto plazo y supera claramente a la medicación hipnótica en resultados sostenidos a seis y doce meses."
            source="Guía clínica de la AASM para el tratamiento farmacológico y conductual del insomnio crónico; estudio de variabilidad en suplementos de melatonina (JAMA / Journal of Clinical Sleep Medicine)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Si utilizas actualmente algún suplemento o producto herbal para dormir, lee la etiqueta completa de ingredientes y dosis real y anótalo para revisarlo en tu próxima consulta médica."
            ]}
            solutionText={`Verifica dos puntos clave en cualquier etiqueta: si mezcla varios compuestos sedantes a la vez y si existe posible interacción con tu medicación habitual (especialmente antidepresivos, ansiolíticos, anticoagulantes o fármacos para la presión).`}
            solutionExplanation="La transparencia con tu médico de cabecera o farmacéutico previene interacciones evitables y ahorra meses de pruebas a ciegas."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-12" accentColor="slate" objective="Evalúas suplementos con criterio crítico priorizando higiene y TCC-I." />

          {/* CAP 13 */}
          <h2 id="wearables-ortosomnia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-slate-700 shrink-0" /> 13. Anillos y relojes de sueño sin caer en ortosomnia ni ansiedad por datos
          </h2>
          <p>
            Los relojes inteligentes, pulseras y anillos biométricos han democratizado la observación de nuestros hábitos nocturnos. Bien utilizados, aportan información valiosa sobre tendencias amplias de 7 a 14 días: muestran si tu horario de acostarte se está deslizando hacia la madrugada, cómo se eleva tu frecuencia cardíaca nocturna tras cenar muy tarde o beber alcohol, o cuánto mejora tu regularidad cuando estabilizas el despertador.
          </p>
          <p>
            El problema aparece cuando los datos pasan de ser una brújula orientativa a convertirse en un examen diario. En 2017 la literatura clínica acuñó el término <strong>ortosomnia</strong> para describir la obsesión perfeccionista por conseguir puntuaciones ideales en aplicaciones de sueño. Como los sensores de muñeca o dedo estiman las fases NREM profundo y REM indirectamente a partir de movimiento y pulso —sin medir ondas cerebrales mediante electroencefalograma—, su precisión noche a noche frente a una polisomnografía tiene un margen notable de error.
          </p>
          <p>
            Mirar a las 07:05 de la mañana una puntuación de «62/100» puede disparar un potente efecto nocebo: incluso habiendo dormido razonablemente bien, te convences de que el día será terrible, aumenta tu tensión anticipatoria y esa misma noche te cuesta más conciliar por miedo a volver a sacar mala nota. Cuando quieras una métrica sobria y clínicamente útil sin ruido tecnológico, basta un diario breve en papel calculando tu <strong>Eficiencia del Sueño</strong> semanal y observando tu energía real al mediodía.
          </p>

          <FormulaCard
            title="Eficiencia del Sueño real (métrica clínica TCC-I)"
            formula="Eficiencia del Sueño (%) = (Horas dormidas estimadas ÷ Horas totales en cama) × 100"
            accentColor="slate"
            variables={[
              { symbol: "Horas dormidas", label: "Tiempo real estimado de sueño (descontando latencia inicial y despertares largos)" },
              { symbol: "Horas en cama", label: "Tiempo total desde que apagas la luz hasta que te levantas definitivamente" },
              { symbol: "Objetivo sano", label: "Generalmente ≥ 85 % de media semanal (pasar demasiado tiempo despierto en cama la reduce)" },
              { symbol: "Brújula real", label: "Combina este porcentaje con tu energía, ánimo y concentración diurna sin obsesionarte" }
            ]}
            example={{
              title: "Comparativa entre pasar 8 h vs. 9.5 h en cama durmiendo 7.2 h reales",
              inputs: ["Sueño real estimado = 7.2 horas", "Escenario A: 8.0 h en cama", "Escenario B: 9.5 h en cama"],
              calculation: "Escenario A: (7.2 ÷ 8.0) × 100 = 90 % de eficiencia (sueño compacto y consolidado).\nEscenario B: (7.2 ÷ 9.5) × 100 = 76 % de eficiencia (demasiado tiempo dando vueltas despierto en cama).",
              result: "90 % vs. 76 % → Ajustar el tiempo en cama consolida el descanso."
            }}
            takeaway="Si tu aplicación o reloj te genera estrés al despertar o miedo al acostarte, quítatelo durante 7 a 14 días y evalúa tu descanso únicamente por cómo te sientes durante el día."
          />

          <MythVsEvidenceCard
            title="Confiar ciegamente en la nota matinal de fases de un reloj inteligente"
            mythLabel="Error frecuente (Ortosomnia)"
            myth="Abrir la aplicación del sueño cada mañana antes siquiera de levantarte y angustiarte porque marcó 25 minutos menos de sueño profundo que ayer."
            consequence="El efecto nocebo empeora tu energía subjetiva durante el día y genera ansiedad de desempeño al acostarte la noche siguiente, deteriorando precisamente el sueño que querías mejorar."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Preguntarte primero cómo te sientes de energía y ánimo antes de mirar cualquier dato, revisar solo tendencias semanales de regularidad y descansar del rastreador si notas preocupación."
            explanation="Ningún algoritmo de consumo reemplaza la evaluación clínica ni tu propia vitalidad diurna como indicador principal de recuperación."
            source="Baron et al. (Journal of Clinical Sleep Medicine, 2017), definición clínica de ortosomnia y estudios de validación de dispositivos portátiles."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Si utilizas reloj o anillo de sueño, realiza una prueba de tres días sin abrir la aplicación por la mañana: anota primero tu energía subjetiva al mediodía (1 a 5) y consulta el promedio semanal solo el domingo."
            ]}
            solutionText={`Cuatro variables mínimas en papel que bastan sin tecnología:\n1. Hora de apagar la luz.\n2. Minutos aproximados despierto en cama (sin mirar el reloj).\n3. Hora real de levantarte.\n4. Energía diurna al mediodía (escala 1–5).`}
            solutionExplanation="Comprobarás con rapidez que muchas mañanas con excelente claridad mental reciben puntuaciones arbitrariamente mediocres en una pantalla."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-13" accentColor="slate" objective="Aprovechas tendencias objetivas sin caer en ansiedad por métricas diarias." />

          {/* CAP 14 */}
          <h2 id="cuando-consulta-sueno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 14. Trastornos frecuentes que requieren consulta médica: apnea e insomnio
          </h2>
          <p>
            La higiene del sueño es extraordinariamente útil para hábitos desordenados, pero tiene un límite clínico claro que conviene respetar. Puedes tener un dormitorio a 19 °C, cero cafeína después de mediodía, luces cálidas y horarios milimétricos y, aun así, despertar cada mañana con cefalea, sequedad bucal intensa o una somnolencia que te vence al volante. Cuando eso sucede, insistir solo en infusiones o cambios de almohada retrasa el diagnóstico de un problema médico tratable.
          </p>
          <p>
            Uno de los trastornos más infradiagnosticados es la <strong>apnea obstructiva del sueño (AOS)</strong>, en la que la vía aérea superior se colapsa de forma repetida durante la noche provocando microdespertares constantes y bajadas intermitentes de oxígeno. Aunque suele asociarse a ronquidos fuertes con pausas respiratorias o jadeos observados por la pareja, también afecta a personas sin sobrepeso y a muchas mujeres, manifestándose a veces como fatiga crónica, despertares frecuentes o hipertensión resistente al tratamiento.
          </p>
          <p>
            Otros cuadros que merecen valoración profesional directa son el <strong>insomnio crónico</strong> (dificultad para conciliar o mantener el sueño ≥ 3 noches por semana durante ≥ 3 meses con repercusión diurna), el <strong>síndrome de piernas inquietas</strong> (necesidad irresistible de mover las piernas acompañada de hormigueo al reposar por la noche, a menudo vinculado a ferritina baja) y las parasomnias con conductas físicas bruscas durante el sueño. Un diario sencillo de siete días llevado a consulta agiliza muchísimo la evaluación médica.
          </p>

          <ProtocolCard
            title="Banderas rojas clínicas para pedir cita médica sin demora"
            subtitle="Señales objetivas que justifican valoración en atención primaria o unidad del sueño"
            duration="Revisión preventiva"
            intensity="Prioridad clínica"
            accentColor="slate"
            interactive={true}
            steps={[
              {
                label: "Ronquidos intensos con pausas respiratorias o jadeos",
                detail: "Especialmente si alguien que convive contigo observa silencios seguidos de resoplidos o sensación de ahogo nocturno."
              },
              {
                label: "Somnolencia diurna severa o microsueños peligrosos",
                detail: "Quedarte dormido involuntariamente conduciendo, en reuniones o leyendo a media mañana pese a pasar 7–8 horas en cama.",
                cue: "Acompañada a menudo de boca muy seca, cefalea matinal o hipertensión arterial difícil de controlar."
              },
              {
                label: "Insomnio persistente ≥ 3 noches/semana durante ≥ 3 meses",
                detail: "Requiere descartar causas médicas o anímicas asociadas y acceder a TCC-I estructurada con profesional acreditado."
              },
              {
                label: "Inquietud u hormigueo en piernas al anochecer",
                detail: "Necesidad imperiosa de mover las extremidades en reposo que alivia momentáneamente al caminar; el médico suele evaluar ferritina sérica y otros factores."
              }
            ]}
            note="Los estudios diagnósticos actuales (incluida la poligrafía respiratoria domiciliaria o polisomnografía) son indoloros y abren la puerta a tratamientos altamente eficaces."
          />

          <MythVsEvidenceCard
            title="Normalizar ronquidos con pausas respiratorias como simples cosas de la edad"
            mythLabel="Error de riesgo"
            myth="Reírse de ronquidos muy fuertes con ahogos nocturnos o asumir durante años que despertar exhausto y con dolor de cabeza es inevitable."
            consequence="La apnea obstructiva del sueño no tratada multiplica el riesgo de hipertensión, arritmias, resistencia a la insulina, accidentes de tráfico y deterioro cognitivo."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Solicitar valoración médica ante cualquiera de las banderas rojas anteriores para realizar un estudio del sueño y valorar terapias específicas (como CPAP, dispositivos de avance mandibular o abordaje médico integral)."
            explanation="Tratar adecuadamente una apnea moderada o severa suele producir una mejora espectacular en la energía diurna, el estado de ánimo y los parámetros cardiovasculares."
            source="NIH National Heart, Lung, and Blood Institute (NHLBI) y guías clínicas de la AASM sobre apnea obstructiva del sueño."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Revisa las cuatro banderas rojas de este capítulo y, si convives con alguien, pregúntale hoy con naturalidad si ha notado ronquidos fuertes, pausas de respiración o movimientos bruscos mientras duermes."
            ]}
            solutionText={`Si identificas alguna señal clínica, registra durante 7 días cuatro datos básicos (hora de acostarte, despertares aproximados, hora de levantarte y síntomas diurnos como fatiga o cefalea) y lleva esa hoja a tu médico de cabecera.`}
            solutionExplanation="Acudir a consulta con una semana de observaciones concretas acelera la derivación y permite distinguir rápidamente entre higiene del sueño y trastorno médico."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Tecnología y Clínica"
            question="¿Qué síntoma nocturno merece consulta médica prioritaria en lugar de seguir probando únicamente tés o cambios de almohada?"
            options={[
              "Ronquidos intensos con pausas respiratorias o jadeos al dormir acompañados de fatiga diurna severa o somnolencia al conducir",
              "Tardar doce minutos tranquilos en quedarse dormido",
              "Preferir dormitorio fresco a 19 °C",
              "Hacer una siesta ocasional de 15 minutos antes de las 15:00"
            ]}
            correctIndex={0}
            explanation="Correcto: son signos compatibles con apnea del sueño tratable que requiere valoración médica."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-14" accentColor="slate" objective="Identificas señales clínicas que requieren estudio médico profesional." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-800 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Reinicio Práctico en 14 Días</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: secuencia de dos semanas para estabilizar descanso sólido.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="plan-reinicio-14-dias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Moon className="w-8 h-8 text-slate-700 shrink-0" /> 15. Plan de reinicio de sueño en 14 días paso a paso
          </h2>
          <p>
            Intentar cambiar quince hábitos el mismo lunes suele fracasar el jueves por saturación. La buena noticia de la cronobiología es que el reloj circadiano responde con rapidez notable cuando aplicas unos pocos pilares en orden escalonado durante dos semanas. Este plan de 14 días está diseñado para integrarse en una vida real con trabajo, familia e imprevistos: no persigue la perfección absoluta, sino cumplir la estructura al menos seis de cada siete días.
          </p>
          <p>
            Durante los <strong>días 1 al 4</strong> nos centramos exclusivamente en los tres anclajes diurnos de mayor retorno biológico: fijar una hora única de despertador (±30–45 minutos), exponerte a 15 minutos de luz exterior temprana y adelantar el corte de cafeína a antes de las 13:30–14:00. En los <strong>días 5 al 9</strong> optimizamos el entorno nocturno: dormitorio fresco a 18–20 °C, iluminación cálida tras la cena y teléfono cargando fuera de la cama.
          </p>
          <p>
            Por último, en los <strong>días 10 al 14</strong> consolidas el protocolo completo 3-2-1, incorporas la descarga mental breve en libreta y aplicas con tranquilidad la regla de los 20 minutos de control de estímulos si aparece algún despertar de madrugada. Al concluir la segunda semana, compara tu claridad mental, tu paciencia emocional y tu facilidad para conciliar frente a tu punto de partida: esos beneficios palpables son el mejor incentivo para mantener el sistema todo el año.
          </p>

          <ProtocolCard
            title="Hoja de ruta de reinicio circadiano en 14 días"
            subtitle="Construye tu nueva arquitectura de descanso en tres bloques progresivos"
            duration="14 días"
            intensity="Progresivo y sostenible"
            accentColor="slate"
            interactive={true}
            steps={[
              {
                label: "Días 1–4: Anclaje diurno (despertar + luz + cafeína)",
                detail: "Fija una hora constante de alarma toda la semana, sal 15 minutos al exterior en la primera hora y corta cafeína 8–10 horas antes de acostarte.",
                cue: "No intentes todavía perfeccionar toda la noche; asienta primero estos tres pilares de día."
              },
              {
                label: "Días 5–9: Entorno físico y limpieza lumínica nocturna",
                detail: "Ajusta el dormitorio hacia 18–20 °C, cambia a lámparas cálidas bajas a partir de las 21:30 y saca el teléfono móvil de la mesilla de noche."
              },
              {
                label: "Días 10–14: Protocolo 3-2-1 completo y control de estímulos",
                detail: "Integra cena ligera ≥ 2.5–3 h antes, descarga breve en papel a las −2 h y salida tranquila a lectura tenue si algún desvelo supera 20–25 minutos."
              },
              {
                label: "Día 14: Revisión y ajuste realista a largo plazo",
                detail: "Evalúa tu energía diurna semanal (1–5) y conserva los tres hábitos que mayor mejora concreta te hayan aportado."
              }
            ]}
            note="Si una noche aislada de celebración, viaje o imprevisto familiar sale mal, simplemente retoma tu hora de despertar y la luz matinal al día siguiente sin compensar con siestas largas."
          />

          <MythVsEvidenceCard
            title="Abandonar todo el plan tras una mala noche puntual"
            mythLabel="Trampa de todo o nada"
            myth="Pensar «dormí fatal el jueves, este plan no funciona conmigo», cancelar la rutina y quedarse en la cama hasta mediodía el fin de semana."
            consequence="Una sola noche corta aislada apenas altera tu biología, pero la reacción compensatoria posterior (dormir hasta tarde y tomar café a las seis) sí desajusta toda la semana siguiente."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Aceptar con calma la noche imperfecta, levantarte cerca de tu hora ancla habitual, recibir luz solar matinal y confiar en la presión extra de adenosina para dormir profundo la noche siguiente."
            explanation="El sueño es un sistema autorregulador resiliente: cuando no interfieres intentando compensarlo a la fuerza, el cuerpo recupera automáticamente mayor profundidad en la siguiente noche."
            source="Principios conductuales de consolidación del sueño (AASM / TCC-I)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Comprométete mañana mismo con los tres primeros pasos de los Días 1–4 (hora de despertar estable, 15 minutos de luz natural exterior y corte temprano de cafeína) y anota tu nivel basal de energía hoy para compararlo el día 14."
            ]}
            solutionText={`Escribe en tu calendario o libreta la fecha exacta de hoy (Día 1) y la fecha dentro de dos semanas (Día 14) con tu puntuación inicial de energía diurna (1–5) y latencia aproximada.`}
            solutionExplanation="Tener una fotografía honesta del punto de partida te permite percibir avances graduales que de otro modo pasarían desapercibidos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 4 — Plan de 14 Días"
            question="¿Cuál es la medida de anclaje más determinante para consolidar tus horarios biológicos durante un reinicio de 14 días?"
            options={[
              "Mantener constante la hora de despertar todos los días (incluyendo fines de semana) recibiendo luz natural exterior poco después",
              "Acostarse a horas aleatorias y compensar con 3 horas de siesta tarde",
              "Tomar melatonina a mediodía",
              "Comprobar el reloj cada 15 minutos durante la madrugada"
            ]}
            correctIndex={0}
            explanation="Correcto: despertador fijo más exposición temprana a luz natural sincroniza todo el ciclo de 24 horas."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-15" accentColor="slate" objective="Ejecutas un reinicio práctico de 14 días sostenible todo el año." />

          {/* PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 6 Planes y Plantillas Prácticas para Tu Descanso
          </h2>
          <p className="text-slate-600 mb-8">
            Plantillas editoriales listas para copiar en tu libreta, notas o calendario y aplicar desde esta noche: cálculo de horario 3-2-1, ventana de cafeína, auditoría del dormitorio, eficiencia semanal, tarjeta de madrugada y diario de 14 días.
          </p>

          <EditorialTemplateCard
            title="1. Planilla de horario nocturno y protocolo 3-2-1"
            category="Planificación diaria"
            accentColor="slate"
            template={`HORARIO PERSONAL DE DESCANSO (Protocolo 3-2-1)
--------------------------------------------------
• Hora fija de despertar (7 días, ±30–45 min): ____:____
• Bloque de sueño objetivo (7.5 – 8.5 h): ____ horas
• Hora objetivo para apagar la luz: ____:____

CUENTA ATRÁS NOCTURNA
• −9 h (corte de cafeína y té con teína): ____:____
• −3 h (fin de cena principal y alcohol): ____:____
• −2 h (cierre laboral + descarga en libreta): ____:____
• −1 h (móvil fuera del dormitorio + luz cálida ≤ 2700 K): ____:____

SEÑAL DE ANCLAJE MATINAL
• 15 minutos de luz exterior antes de las: ____:____`}
            usageTip="Rellena primero tu hora fija de despertar y calcula el resto hacia atrás; pega esta nota en tu escritorio o calendario durante las primeras dos semanas."
          />

          <EditorialTemplateCard
            title="2. Registro de corte de cafeína y respuesta nocturna (7 días)"
            category="Experimento de 1 semana"
            accentColor="slate"
            template={`AUDITORÍA DE CAFEÍNA — 7 DÍAS
--------------------------------------------------
Meta semanal: última toma con cafeína ≤ 13:30–14:00 (8–10 h antes de dormir)
Alternativa vespertina elegida: [Descafeinado / Rooibos / Manzanilla / Agua tibia]

Día 1 | Última cafeína: __:__ | Latencia aprox.: ___ min | Despertar (1–5): ___
Día 2 | Última cafeína: __:__ | Latencia aprox.: ___ min | Despertar (1–5): ___
Día 3 | Última cafeína: __:__ | Latencia aprox.: ___ min | Despertar (1–5): ___
Día 4 | Última cafeína: __:__ | Latencia aprox.: ___ min | Despertar (1–5): ___
Día 5 | Última cafeína: __:__ | Latencia aprox.: ___ min | Despertar (1–5): ___
Día 6 | Última cafeína: __:__ | Latencia aprox.: ___ min | Despertar (1–5): ___
Día 7 | Última cafeína: __:__ | Latencia aprox.: ___ min | Despertar (1–5): ___

Conclusión del día 7: ¿Qué cambió en tu facilidad para conciliar y en tu claridad matinal?`}
            usageTip="Incluye en el registro también té negro, té verde, matcha, mate, refrescos de cola y chocolate negro por la tarde para no pasar por alto estimulantes ocultos."
          />

          <EditorialTemplateCard
            title="3. Lista de auditoría física del dormitorio"
            category="Entorno de descanso"
            accentColor="slate"
            template={`CHECKLIST DEL DORMITORIO REPARADOR
--------------------------------------------------
[ ] Temperatura fresca y ventilada (objetivo 18–20 °C)
[ ] Oscuridad real (persianas, cortinas opacas o antifaz cómodo)
[ ] Pilotos LED de cargadores, regletas o pantallas tapados
[ ] Teléfono móvil cargando fuera del dormitorio + despertador simple
[ ] Relojes luminosos ocultos fuera de la línea de visión directa
[ ] Ropa de cama transpirable por capas (algodón o lino)
[ ] Control de ruido estable si hay tráfico exterior (tapones o sonido neutro)
[ ] Lámpara cálida de mesilla (≤ 2700 K) para la última hora del día

Un ajuste físico concreto que aplicaré hoy mismo:
→ __________________________________________________`}
            usageTip="Revisa esta lista una vez al comienzo de cada cambio de estación (invierno y verano), cuando la temperatura y las horas de amanecer varían más."
          />

          <EditorialTemplateCard
            title="4. Hoja de cálculo manual de Eficiencia del Sueño semanal (TCC-I)"
            category="Seguimiento objetivo"
            accentColor="slate"
            template={`CÁLCULO SEMANAL DE EFICIENCIA DEL SUEÑO
--------------------------------------------------
Fórmula: Eficiencia (%) = (Horas dormidas estimadas ÷ Horas totales en cama) × 100
Referencia saludable habitual: ≥ 85 %

Semana del ___/___ al ___/___:
• Promedio de horas en cama (luz apagada → levantarse): ____ h
• Promedio estimado de sueño real: ____ h
• Eficiencia semanal resultante: ____ %
• Energía media al mediodía (escala 1–5): ____ / 5

Interpretación práctica:
• ≥ 85 % y buena energía diurna → Mantén tu horario actual estable.
• < 85 % (mucho tiempo despierto en cama) → Retrasa 15–20 min la entrada a cama y aplica control de estímulos.`}
            usageTip="Calcula siempre el promedio de 7 días completos y nunca juzgues tu descanso por una única noche aislada."
          />

          <EditorialTemplateCard
            title="5. Tarjeta de protocolo sereno ante despertar a las 3 AM"
            category="Control de estímulos TCC-I"
            accentColor="slate"
            template={`TARJETA DE CALMA PARA MADRUGADAS (3 AM)
--------------------------------------------------
1. NO mirar la hora ni encender la pantalla del teléfono.
2. Recordar: «Despertar brevemente entre ciclos es biológicamente normal».
3. Soltar mandíbula y hombros; realizar 6–8 respiraciones suaves (inhalo 4 s → exhalo 6 s).
4. Si notas inquietud durante más de ~20–25 minutos:
   • Levántate con calma hacia otra habitación.
   • Enciende solo una luz cálida muy tenue.
   • Lee unas páginas de un libro tranquilo en papel (cero pantallas, cero trabajo).
5. Vuelve a la cama únicamente cuando reaparezcan los bostezos y la pesadez de párpados.
6. Al día siguiente: levántate cerca de tu hora ancla y recibe luz natural matinal.`}
            usageTip="Copia o imprime esta tarjeta y déjala junto al libro de tu sillón para seguir el protocolo en piloto automático sin tener que pensar a las tres de la madrugada."
          />

          <EditorialTemplateCard
            title="6. Diario del Sueño estructurado de 14 días"
            category="Plan de reinicio"
            accentColor="slate"
            template={`DIARIO DEL SUEÑO — REINICIO 14 DÍAS
--------------------------------------------------
Fecha: ___/___/2026 | Día del plan (1–14): ___

MAÑANA
• Hora real de despertar: ____:____
• Minutos de luz natural exterior en la primera hora: ____ min
• Sensación al despertar (1 agotado → 5 despejado): ___ / 5

TARDE Y NOCHE
• Hora de última cafeína: ____:____
• Siesta (No / Sí, duración y hora): ___________________
• Hora de última cena principal: ____:____
• ¿Móvil fuera del dormitorio y luz cálida 1 h antes? [ Sí / No ]
• Hora aproximada al apagar la luz: ____:____

BALANCE DEL DÍA
• Energía y claridad al mediodía (1–5): ___ / 5
• Nota breve (estrés, deporte tardío, alcohol o despertar nocturno):
  _____________________________________________________`}
            usageTip="Dedica solo 60 segundos por la mañana y 60 segundos antes de apagar la luz; si necesitas consultar con un médico del sueño, llevar dos semanas completas de este diario ahorra tiempo diagnóstico."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> Glosario de Arquitectura del Sueño (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="slate" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-slate-700 shrink-0" /> Preguntas Frecuentes sobre el Sueño Reparador
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-slate-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes científicas de medicina del sueño</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.nhlbi.nih.gov/health/sleep" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">NIH NHLBI — Ciencia del sueño y trastornos frecuentes <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://sleepeducation.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">American Academy of Sleep Medicine (SleepEducation) — Higiene y guías clínicas <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Conecta tu descanso con mente y fuerza física:</span>
              <div className="flex flex-wrap gap-2">
                <Link href="/guias/bienestar-mental" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-slate-800 hover:bg-slate-900 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Bienestar Mental
                </Link>
                <Link href="/guias/biohacking-longevidad" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-slate-800 bg-slate-200 hover:bg-slate-300 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                  Longevidad Funcional
                </Link>
              </div>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="optimizacion-sueno" />

          <div className="bg-slate-900 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Potencia Tu Recuperación con Fuerza y Calma Diaria
              </h2>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                El descanso profundo multiplica tu recuperación muscular al entrenar fuerza y refuerza tu equilibrio emocional ante días intensos.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/entrenamiento-fuerza" className="no-underline bg-white text-slate-900 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all shadow-lg flex items-center gap-2">
                  Entrenamiento de Fuerza <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/mindfulness-practico" className="no-underline bg-slate-800 text-white border border-slate-600 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-700 transition-all shadow-lg flex items-center gap-2">
                  Mindfulness Práctico <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
