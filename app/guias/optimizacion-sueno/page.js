import Link from 'next/link';
import Image from 'next/image';
import {
  Moon, ChevronLeft, BookOpen, Calculator, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Sun, Clock, Activity, Thermometer
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import CodeBlock from '@/components/guias/CodeBlock';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import MistakeCard from '@/components/guias/MistakeCard';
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
    dateModified: '2026-12-06',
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
            <strong>Introducción:</strong> El sueño humano está gobernado por dos sistemas independientes que deben alinearse: el <strong>Proceso S</strong> (presión química de adenosina que sube cada hora que pasas despierto) y el <strong>Proceso C</strong> (tu reloj circadiano de 24 horas sincronizado por luz solar).
          </p>
          <CodeBlock
            code={`// Modelo de dos procesos del sueno (Borbely):
const horasDespierto = 16; // Acumulacion suficiente de adenosina (Proceso S)
const relojCircadiano = "Oscuridad + bajada termica nocturna (Proceso C)";
const suenoReparadorFacil = horasDespierto >= 15 && relojCircadiano.includes("Oscuridad");
console.log("Ventana optima de sueno abierta:", suenoReparadorFacil);`}
            language="javascript"
            title="modelo_dos_procesos.js"
            output="Ventana optima de sueno abierta: true"
          />
          <CodeBlock
            code={`// Por que te cuesta dormir aunque estes agotado tras una siesta larga tarde o cafe tarde:
// El reloj circadiano pide dormir, pero bajaste o bloqueaste artificialmente la presion de adenosina.`}
            language="javascript"
            title="desalineacion_sc_sueno.js"
          />
          <MistakeCard
            title="Quedarse despierto con luces brillantes hasta las 02:00 esperando 'caer rendido' mientras miras pantallas"
            language="javascript"
            wrongCode={`// Ignorar primera oleada natural de sueno a las 22:45 con luz blanca encendida`}
            errorText="Superada esa ventana, la señal circadiana entra en fase de alerta dificultando conciliar horas después."
            fixedCode={`// Preparar entorno oscuro/calido al detectar el primer bostezo tranquilo dentro de tu horario habitual`}
            explanation="Acostarte sincronizado con tu bajada nocturna acorta la latencia a menos de veinte minutos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Registra durante tres días a qué hora exacta aparece tu primera señal clara de somnolencia vespertina natural sin pantallas brillantes delante."
            ]}
            solutionCode={`// Acostarte 15 minutos antes de esa ventana natural mejora casi de inmediato la facilidad para dormir.`}
            language="javascript"
            solutionExplanation="Trabajar con tu biología en vez de contra ella ahorra horas de frustración en la cama."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-01" accentColor="slate" objective="Comprendes la interacción entre presión de adenosina y reloj circadiano." />

          {/* CAP 2 */}
          <h2 id="fases-nrem-rem" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-700 shrink-0" /> 2. Fases NREM profundo y sueño REM: qué repara exactamente cada fase
          </h2>
          <p>
            <strong>Introducción:</strong> Dormir no es un estado plano apagado: alternamos ciclos de ~90 minutos entre sueño ligero (N1/N2), sueño profundo de ondas lentas (N3, concentrado en la primera mitad de la noche) y sueño REM (predominante hacia el amanecer). Recortar dos horas por dormir tarde o madrugar de golpe amputa desproporcionadamente el REM matinal.
          </p>
          <CodeBlock
            code={`// Distribucion tipica a lo largo de 8 horas (ciclos ~90 min):
const noche8h = {
  primeras4Horas: "Predomina Sueño NREM Profundo (reparacion fisica, sistema glinfatico)",
  ultimas4Horas:  "Predomina Sueño REM (memoria compleja, regulacion emocional, creatividad)"
};
console.log("Si duermes 6h en vez de 8h pierdes ~25% tiempo total pero ~50-60% de tu Sueño REM final.");`}
            language="javascript"
            title="distribucion_nrem_rem.js"
          />
          <CodeBlock
            code={`// Despertar justo al final de un ciclo (~7.5h o ~9h) se siente mucho mas ligero que cortar a mitad de NREM profundo.`}
            language="javascript"
            title="ciclos_90_minutos.js"
          />
          <MistakeCard
            title="Creer que dormir de 02:00 a 08:00 (6 horas) da exactamente la misma calidad emocional que dormir 7.5–8 horas"
            language="bash"
            wrongCode={`# Recortar sistematicamente las dos ultimas horas de madrugada entre semana`}
            errorText="Aunque sobrevivas con café, el déficit acumulado de sueño REM dispara irritabilidad y menor regulación emocional."
            fixedCode={`# Proteger un bloque realista en cama de 7.5 a 8.5 horas segun necesidad personal`}
            explanation="La arquitectura nocturna completa requiere su último tercio de madrugada."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Cuenta hacia atrás 8 horas desde tu hora fija de despertador para definir exactamente a qué hora debes estar ya con la luz apagada."
            ]}
            solutionCode={`// Ejemplo: despertador 07:00 -> en cama listo 22:45 -> luz apagada 23:00 (incluyendo 15 min latencia normal).`}
            language="javascript"
            solutionExplanation="Hacer la resta hacia atrás suele revelar que nos acostamos 45 minutos más tarde de lo que creíamos."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-02" accentColor="slate" objective="Proteges ciclos completos evitando amputar sueño REM matinal." />

          {/* CAP 3 */}
          <h2 id="cafeina-y-alcohol" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Calculator className="w-8 h-8 text-slate-700 shrink-0" /> 3. Cafeína, vida media real y por qué el alcohol fragmenta el descanso
          </h2>
          <p>
            <strong>Introducción:</strong> La cafeína no crea energía mágica; aparca temporalmente en los receptores de adenosina impidiendo que notes el sueño acumulado, con una vida media de unas 5–7 horas. Y aunque digas "yo tomo café a las 18:00 y me duermo igual", estudios polisomnográficos muestran reducción medible de sueño profundo.
          </p>
          <CodeBlock
            code={`// Decaimiento exponencial aproximado de cafeina en sangre (vida media = 6 horas):
function cafeinaRestanteMg(mgInicial, horasTranscurridas, vidaMediaH = 6) {
  return Math.round(mgInicial * Math.pow(0.5, horasTranscurridas / vidaMediaH));
}
console.log("Cafe 16:00 (160mg) -> a las 22:00 quedan:", cafeinaRestanteMg(160, 6), "mg (~1 espresso activo)");`}
            language="javascript"
            title="vida_media_cafeina.js"
            output="Cafe 16:00 (160mg) -> a las 22:00 quedan: 80 mg (~1 espresso activo)"
          />
          <CodeBlock
            code={`// Regla practica de toque de queda para cafeina (cafe, te negro/verde, bebidas cola, chocolate negro alto):
// Fijar hora corte 8 a 10 horas antes de ir a dormir (ej. ultima taza <= 13:00-14:00).`}
            language="javascript"
            title="corte_cafeina_diario.js"
          />
          <MistakeCard
            title="Usar una copa nocturna de alcohol como 'relajante para dormir mejor'"
            language="bash"
            wrongCode={`# Tomar 2 copas de vino a las 22:00 para "caer rapido en la cama"`}
            errorText="Seda el inicio pero bloquea fase REM y despierta con sed, microdespertares y taquicardia hacia las 3–4 AM."
            fixedCode={`# Sustituir ritual nocturno por infusion sin teina (manzanilla, tila, roiboos) y dejar alcohol minimo 3-4h antes`}
            explanation="El descanso real sin alcohol deja una claridad matinal completamente distinta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Adelanta durante siete días tu última taza de café o té con teína a antes de las 13:30–14:00 y registra cómo cambia la calidad de tu despertar."
            ]}
            solutionCode={`// Si te apetece sabor a café por la tarde, cambia a descafeinado de buena calidad o infusión tibia.`}
            language="javascript"
            solutionExplanation="Mantener el ritual cálido sin estimulante conserva el hábito agradable sin pagar factura nocturna."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-03" accentColor="slate" objective="Gestionas vida media de cafeína y evitas fragmentación por alcohol." />

          {/* CAP 4 */}
          <h2 id="luz-matinal-nocturna" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sun className="w-8 h-8 text-slate-700 shrink-0" /> 4. Luz natural matinal frente a iluminación artificial intensa nocturna
          </h2>
          <p>
            <strong>Introducción:</strong> Nuestros ojos tienen células receptoras específicas (ipRGCs) conectadas directo al reloj maestro cerebral. Ver diez a veinte minutos de luz natural exterior por la mañana dispara la señal diurna y pone en marcha el temporizador interno para liberar melatonina catorce horas después; en cambio, focos LED blancos de techo a las 22:30 confunden al reloj creyendo que sigue siendo mediodía.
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
                  <td className="p-4 text-slate-700">Mucho más débil; conviene pausa exterior mediodía</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Noche (21:30–acostarse)</td>
                  <td className="p-4 text-rose-700 font-semibold">Focos LED altos blancos + pantalla a brillo 100 %</td>
                  <td className="p-4 text-slate-700">Retrasa salida de melatonina y conciliar sueño</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Rutina luminica 24h optima sin comprar gafas raras:
// 07:30-08:30 -> 15 min exterior (balcon, paseo perro o camino al bus, sin gafas oscuras ni mirar al sol directo).
// 21:30-23:00 -> Apagar luces blancas de techo; encender 1-2 lamparas bajas calidas (<2700K) + modo nocturno pantallas.`}
            language="javascript"
            title="higiene_luminica_24h.js"
          />
          <MistakeCard
            title="Trabajar encerrado en casa hasta las 18:00 con persianas bajadas y encender focos blancos potentes a las 22:00"
            language="bash"
            wrongCode={`# Pasar el dia en penumbra interior y la noche bajo luz fria intensa de techo y movil`}
            errorText="Inviertes exactamente la curva de contraste entre día y noche que el cerebro necesita para dormir."
            fixedCode={`# Maximo contraste sano: mucha luz natural de dia, penumbra calida tranquila de noche`}
            explanation="Aun en días muy nublados, la luz exterior supera por diez o veinte veces cualquier lámpara de oficina."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Prepara desde hoy una luz auxiliar cálida tenue en tu salón o dormitorio para encenderla tras cenar apagando por completo las luces frías de techo."
            ]}
            solutionCode={`// Una bombilla cálida de mesilla (2200K–2700K) indica biológicamente al cuerpo que llegó la noche.`}
            language="javascript"
            solutionExplanation="Cambiar altura e intensidad de la luz en casa se nota desde la primera noche."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-04" accentColor="slate" objective="Creas contraste lumínico claro entre mañana brillante y noche cálida tenue." />

          {/* CAP 5 */}
          <h2 id="termorregulacion-dormitorio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Thermometer className="w-8 h-8 text-slate-700 shrink-0" /> 5. Termorregulación corporal, frescor del dormitorio y ducha templada
          </h2>
          <p>
            <strong>Introducción:</strong> Para conciliar y mantener el sueño profundo, la temperatura central del cuerpo debe descender aproximadamente un grado Celsius. Dormir en habitaciones calurosas por encima de 23–24 °C fragmenta la noche; tomar una ducha tibia-caliente 60 minutos antes ayuda porque al salir dilatas vasos periféricos disipando calor interno más rápido.
          </p>
          <CodeBlock
            code={`// Parametros fisicos optimos del dormitorio:
const dormitorioIdeal = {
  temperaturaAmbienteC: "18 a 20 °C",
  oscuridad: "Persianas bajadas / antifaz comodo (evitar LEDs standby brillantes)",
  ruido: "Silencio o ruido blanco estable constante si hay trafico exterior",
  ropaCama: "Algodon o lino transpirable (evitar exceso de tejidos sinteticos que atrapan calor)"
};
console.log(dormitorioIdeal);`}
            language="javascript"
            title="entorno_dormitorio_optimo.js"
          />
          <CodeBlock
            code={`// Efecto paradojico de ducha tibia 45-60 min antes de dormir:
// Calienta manos/pies -> vasodilatacion periferica -> baja mas rapido la temperatura del nucleo al entrar a cama fresca.`}
            language="javascript"
            title="efecto_ducha_templada.js"
          />
          <MistakeCard
            title="Poner la calefacción alta en el dormitorio todo el invierno 'para estar bien calentito'"
            language="bash"
            wrongCode={`# Dormitorio a 24 °C con edredon grueso -> sudoracion y despertares a las 03:00`}
            errorText="Impide el descenso térmico fisiológico necesario para sostener fases profundas."
            fixedCode={`# Habitación fresca (~18-19 °C) con buen edredon respirable que permita sacar un pie si hace calor`}
            explanation="Es más sano aire fresco en la cara y manta cómoda en el cuerpo que calefacción reseca nocturna."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Ventila tu dormitorio diez minutos antes de dormir, tapa cualquier piloto LED molesto y ajusta calefacción o ventilación hacia los 18–20 °C."
            ]}
            solutionCode={`// Si tienes pies fríos que impiden conciliar, usa calcetines ligeros suaves para facilitar vasodilatación inicial.`}
            language="javascript"
            solutionExplanation="Manos y pies templados dentro de habitación fresca aceleran quedarse dormido."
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
            <strong>Introducción:</strong> No todo el mundo está diseñado genéticamente para levantarse a las 05:30 ni acostarse a las 21:30. Conocer si eres más bien alondra, intermedio o búho te permite elegir horarios realistas, mientras proteges la regla más poderosa de todas: mantener fija la hora de despertar dentro de ±45 minutos todos los días.
          </p>
          <CodeBlock
            code={`// Calculo del Jet Lag Social semanal (ideal <= 60 minutos de diferencia):
const despertarSemanaMin = 7 * 60;      // 07:00
const despertarFindeMin = 10 * 60 + 30; // 10:30
const jetLagSocialMin = despertarFindeMin - despertarSemanaMin;
console.log("Desfase circadiano semanal:", jetLagSocialMin, "min (equivale a viajar 3.5 husos horarios cada lunes)");`}
            language="javascript"
            title="jet_lag_social.js"
            output="Desfase circadiano semanal: 210 min (equivale a viajar 3.5 husos horarios cada lunes)"
          />
          <CodeBlock
            code={`// Si te acostaste tarde el sabado:
// Mejor levantarte max 45-60 min mas tarde el domingo, recibir luz solar y hacer siesta corta 20 min a mediodia que dormir hasta las 12:00.`}
            language="javascript"
            title="recuperacion_fin_semana.js"
          />
          <MistakeCard
            title="Intentar forzar madrugones extremos a las 05:00 siendo cronotipo tardío mientras te acuestas a medianoche"
            language="bash"
            wrongCode={`# Club de las 05:00 durmiendo 5 horas -> agotamiento cronico en 10 dias`}
            errorText="La productividad matinal sin horas de sueño es un préstamo caro con intereses diarios en salud y foco."
            fixedCode={`# Ajustar tus 7.5-8h dentro de la ventana mas compatible con tu biologia y jornada`}
            explanation="Importa mucho más dormir suficiente con regularidad que copiar la hora exacta de despertar de otra persona."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Define una hora ancla única de despertador para toda la semana permitiendo máximo 45 minutos de variación sábado y domingo."
            ]}
            solutionCode={`// Mantener el despertar estable durante 14 días corrige el insomnio de los domingos por la noche.`}
            language="javascript"
            solutionExplanation="El despertador constante ancla todo el sistema mejor que intentar forzarte a dormir antes."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-06" accentColor="slate" objective="Respetas tu cronotipo evitando desfases circadianos los fines de semana." />

          {/* CAP 7 */}
          <h2 id="cenas-ejercicio-horario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-slate-700 shrink-0" /> 7. Cenas, hidratación y momento óptimo del ejercicio físico
          </h2>
          <p>
            <strong>Introducción:</strong> El ejercicio regular mejora profundamente la calidad y continuidad del sueño, pero entrenar a máxima intensidad a las 22:00 mantiene adrenalina y temperatura altas demasiado cerca de acostarte. Lo mismo ocurre con cenas copiosas grasas o beber medio litro de agua justo antes de apagar la luz.
          </p>
          <CodeBlock
            code={`// Ventanas horarias recomendadas de deporte y cena respecto a hora de dormir (ej. 23:00):
const ventanaTarde = {
  deporteIntensoLimite: "19:30-20:00 (terminar >= 3h antes de dormir)",
  cenaLigeraLimite: "20:00-20:30 (2.5-3h antes de acostarse)",
  hidratacionNoche: "Beber fuerte de dia; sorbos ligeros la ultima hora para reducir idas al bano"
};
console.log(ventanaTarde);`}
            language="javascript"
            title="horarios_cena_y_deporte.js"
          />
          <CodeBlock
            code={`// Si solo puedes entrenar a las 20:30-21:00:
// Termina con ducha templada fresca, estiramiento suave de 5 min y cena ligera facil de digerir.`}
            language="javascript"
            title="adaptacion_entreno_tarde.js"
          />
          <MistakeCard
            title="Beber un litro de infusión o agua justo antes de dormir interrumpiendo el sueño dos veces por la noche"
            language="bash"
            wrongCode={`# Pasar el dia casi sin beber y tomar 2 tazas grandes a las 22:30`}
            errorText="La nicturia frecuente fragmenta tus ciclos profundos aunque vuelvas a dormir."
            fixedCode={`# Cubrir el 80% de hidratacion entre el despertar y media tarde`}
            explanation="Hidratarte bien temprano evita visitas nocturnas innecesarias al baño."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Revisa tus últimos tres días: ¿cenaste muy tarde o tomaste mucho líquido nocturno antes de acostarte?"
            ]}
            solutionCode={`// Adelanta la cena 45–60 minutos esta semana y deja un vaso pequeño de agua en la mesilla solo por si tienes sed.`}
            language="javascript"
            solutionExplanation="Digerir antes de acostarse baja pulsaciones nocturnas en reposo."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-07" accentColor="slate" objective="Coordinas horarios de comida, hidratación y deporte para no interferir con la noche." />

          {/* CAP 8 */}
          <h2 id="protocolo-3-2-1" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 8. Protocolo práctico 3-2-1 para aterrizar el cerebro cada noche
          </h2>
          <p>
            <strong>Introducción:</strong> No puedes pasar de responder mensajes estresantes a las 22:55 a dormir profundamente a las 23:00. La regla sencilla <strong>3-2-1</strong> crea una transición progresiva que señala al sistema nervioso que el día terminó con seguridad.
          </p>
          <CodeBlock
            code={`// Regla nocturna 3-2-1 aplicada a acostarse a las 23:00:
const protocolo321 = {
  menos3Horas_20_00: "Ultima comida principal (ligera) + fin de cafeina ya cumplido horas antes",
  menos2Horas_21_00: "Fin de trabajo, correos tensos, finanzas y descarga mental en libreta",
  menos1Hora_22_00:  "Pantallas fuera de dormitorio, luz calida baja, ducha tibia o lectura suave en papel"
};
console.log(protocolo321);`}
            language="javascript"
            title="protocolo_321_nocturno.js"
          />
          <CodeBlock
            code={`// Opcion anti-estres si necesitas pantalla hasta tarde puntual:
// Baja brillo minimo + activa filtro calido + consume contenido relajado (nunca noticias ni discusiones).`}
            language="javascript"
            title="reduccion_danos_pantalla.js"
          />
          <MistakeCard
            title="Abrir el correo laboral o redes sociales en la cama 'para echar un último vistazo'"
            language="bash"
            wrongCode={`# Leer un problema urgente del trabajo a las 22:50 bajo las sabanas`}
            errorText="Reactiva adrenalina y rumiación mental justo sobre el colchón, condicionando el cerebro a estar alerta en cama."
            fixedCode={`# Regla estricta: cero telefonos ni portatiles dentro de la cama`}
            explanation="El colchón debe ser territorio exclusivo de calma y descanso."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Deja hoy tu teléfono cargando fuera del dormitorio (en el salón o pasillo) usando un despertador simple de mesa."
            ]}
            solutionCode={`// Si temes urgencias reales de familiares, activa el modo 'No molestar' permitiendo únicamente llamadas de tus favoritos.`}
            language="javascript"
            solutionExplanation="Ese único cambio elimina el 90 % del tiempo perdido en pantalla nocturna."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-08" accentColor="slate" objective="Aplicas el protocolo 3-2-1 para aterrizar el sistema nervioso cada noche." />

          {/* CAP 9 */}
          <h2 id="siestas-estrategicas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> 9. Siestas estratégicas cortas frente a siestas largas contraproducentes
          </h2>
          <p>
            <strong>Introducción:</strong> Tras el almuerzo ocurre una bajada circadiana normal de alerta. Una siesta corta de 15–20 minutos recarga concentración sin entrar en sueño profundo; en cambio, dormir 90 minutos a las 17:30 vacía demasiada adenosina y retrasa el sueño nocturno hasta las dos de la madrugada.
          </p>
          <CodeBlock
            code={`// Reglas de la siesta util (Power Nap) vs cuando evitarla:
function evaluarSiesta(tieneInsomnioNocturno, horaActual, minutosPrevistos) {
  if (tieneInsomnioNocturno) return "Evitar siesta hoy para acumular presion de sueno nocturna";
  if (horaActual <= 15 && minutosPrevistos <= 25) return "Siesta optima sin inercia";
  return "Demasiado tarde o larga -> riesgo de dormir mal hoy";
}
console.log(evaluarSiesta(false, 14, 20));`}
            language="javascript"
            title="evaluador_siesta_segura.js"
            output="Siesta optima sin inercia"
          />
          <MistakeCard
            title="Echarte siestas de hora y media por la tarde cuando ya sufres dificultades para dormir por la noche"
            language="bash"
            wrongCode={`# Dormir de 17:00 a 18:30 y luego sorprenderte por estar despierto a la 01:00`}
            errorText="Perpetúas un círculo vicioso donde duermes mal de noche porque descargas presión de sueño de tarde."
            fixedCode={`# Si tuviste mala noche y necesitas descansar, limita a 20 min maximo antes de las 15:00 o practica descanso despierto NSDR 15 min`}
            explanation="El descanso profundo sin dormir (NSDR/relajación guiada de 15 min) recupera foco sin gastar adenosina."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Si haces siesta, pon alarma fija a 23 minutos (incluyendo ~5 min para conciliar) y nunca después de las 15:00."
            ]}
            solutionCode={`// Despertar antes de los 25 min evita la pesadez de inercia del sueño profundo.`}
            language="javascript"
            solutionExplanation="Una siesta breve deja mente despejada en minutos."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-09" accentColor="slate" objective="Usas siestas cortas estratégicas o las pausas cuando necesitas consolidar noche." />

          {/* CAP 10 */}
          <h2 id="despertar-3am-tcci" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Moon className="w-8 h-8 text-slate-700 shrink-0" /> 10. Qué hacer cuando despiertas a las 3 AM (control de estímulos TCC-I)
          </h2>
          <p>
            <strong>Introducción:</strong> Despertar brevemente una o dos veces entre ciclos es biológicamente normal; el problema aparece cuando miras el reloj ("solo quedan 3 horas, mañana seré un zombi") disparando ansiedad que te desvela por completo. El <strong>control de estímulos</strong> de la TCC-I resuelve ese bucle.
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
                  <td className="p-4 text-emerald-700 font-semibold">Girar reloj/móvil oculto y volver a relajarte</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Desvelado &gt; 20–25 min inquieto</td>
                  <td className="p-4 text-slate-700">Dar vueltas furioso en cama dos horas</td>
                  <td className="p-4 text-emerald-700 font-semibold">Salir a sillón con luz cálida tenue y leer suave sin pantallas</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Tras mala noche aislada</td>
                  <td className="p-4 text-slate-700">Dormir hasta tarde o beber café tarde</td>
                  <td className="p-4 text-emerald-700 font-semibold">Levantar a hora habitual y mantener rutina normal</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Regla de los 20 minutos aproximados (sin mirar reloj!):
// Si sientes que llevas ~20+ min despierto con mente activa: sal suavemente de cama -> luz muy tenue -> lee algo tranquilo -> vuelve solo al sentir sueno.`}
            language="javascript"
            title="control_estimulos_3am.js"
          />

          <CodeBlock
            code={`// Regla de tolerancia a errores de medicion
const tolerarMalScore = {
  siDormisteBienYAppMarcaMal: "confia en tu energia diurna",
  siAppMarcaMalYTeObsesionas: "quita la puntuacion 7 dias"
};
console.log(tolerarMalScore.siAppMarcaMalYTeObsesionas);`}
            language="javascript"
            title="antidoto_ortosomnia.js"
            output="quita la puntuacion 7 dias"
          />
          <MistakeCard
            title="Mirar la pantalla del teléfono a las 03:20 de la madrugada para ver la hora o revisar mensajes"
            language="bash"
            wrongCode={`# Encender brillo del movil directo a los ojos en mitad de la noche`}
            errorText="La luz azul-blanca corta de golpe la señal nocturna y leer notificaciones activa preocupación laboral."
            fixedCode={`# Mantener relojes ocultos fuera de vista directa y prohibir pantallas hasta la alarma matinal`}
            explanation="No mirar la hora cuando despiertas quita presión psicológica instantáneamente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Prepara junto a tu sillón del salón un libro en papel ligero y una lámpara tenue cálida por si alguna noche necesitas aplicar la salida tranquila de 15 minutos."
            ]}
            solutionCode={`// Elige un libro ameno pero nada estresante (evita suspenses adictivos o temas laborales).`}
            language="javascript"
            solutionExplanation="Tener todo preparado en calma evita improvisar o ceder a encender la televisión."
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
            <strong>Introducción:</strong> Si trabajas por turnos rotativos o viajas entre continentes, tus horarios biológicos sufren estrés extra. Proteger el sueño diurno con oscuridad total (cortinas opacas o antifaz, tapones cómodos), gafas oscuras al salir del turno de noche y ajustar luz/comidas al horario destino acelera la adaptación.
          </p>
          <CodeBlock
            code={`// Medidas practicas para turnos nocturnos:
const proteccionTurnos = [
  "Gafas de sol oscuras en el trayecto de vuelta a casa tras turno de noche para evitar pico de luz solar",
  "Dormitorio totalmente oscuro, fresco y silencioso para bloque continuo diurno",
  "Rotacion de turnos idealmente hacia adelante (manana -> tarde -> noche), mas facil para el cuerpo que atrasar"
];
console.log("Medidas turno:", proteccionTurnos.length);`}
            language="javascript"
            title="mitigacion_turnos_nocturnos.js"
            output="Medidas turno: 3"
          />
          <MistakeCard
            title="Viajar cruzando cinco husos horarios y quedarte encerrado en el hotel el primer día"
            language="bash"
            wrongCode={`# Tomar siesta de 4 horas nada mas aterrizar de dia en el pais destino`}
            errorText="Mantiene tu reloj biológico anclado al país de origen durante días enteros."
            fixedCode={`# Exponerte a luz solar del destino, hidratarte bien y aguantar hasta horario local nocturno razonable`}
            explanation="La luz solar y los horarios locales de comida sincronizan el jet lag el doble de rápido."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Si viajas o haces guardias ocasionales, arma un pequeño kit portátil de descanso (antifaz opaco ergonómico y tapones cómodos)."
            ]}
            solutionCode={`// Un antifaz 3D que no presiona párpados cuesta poco y salva el sueño en habitaciones luminosas de hotel.`}
            language="javascript"
            solutionExplanation="Controlar luz y ruido donde vayas protege la recuperación."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-11" accentColor="slate" objective="Mitigas desajustes en viajes largos o turnos laborales rotativos." />

          {/* CAP 12 */}
          <h2 id="suplementos-sueno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 12. Suplementos para dormir bajo lupa: melatonina, magnesio y límites reales
          </h2>
          <p>
            <strong>Introducción:</strong> Ningún suplemento compensa un dormitorio caluroso, café a las seis de la tarde o mirar pantallas hasta medianoche. La melatonina tiene uso real acotado para desfase horario o adelantar fase; otros compuestos como magnesio o glicina tienen evidencia modesta y deben consultarse con un profesional si tomas medicación.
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
                  <td className="p-4 text-slate-700">Es hormona; no usar dosis altas crónicas sin pauta</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Magnesio / Glicina</td>
                  <td className="p-4 text-slate-700">Apoyo ligero sobre todo si hay ingesta baja previa</td>
                  <td className="p-4 text-slate-700">Vigilar función renal e interacciones médicas</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-slate-900">Somníferos / Antihistamínicos OTC</td>
                  <td className="p-4 text-rose-700 font-semibold">Sedación artificial, no sueño fisiológico óptimo</td>
                  <td className="p-4 text-slate-700">Tolerancia, somnolencia diurna y dependencia</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Orden correcto antes de gastar en suplementos para dormir:
// 1. Horario despertar fijo -> 2. Luz manana + oscuridad noche -> 3. Corte cafeina -> 4. Frescor cama -> 5. Consulta medica si falla.`}
            language="javascript"
            title="orden_antes_suplementos.js"
          />

          <CodeBlock
            code={`// Criterio de seguridad farmacologica
const advertenciaSuplementos = {
  melatoninaCronica: "consultar medico si superas 2 semanas seguidas",
  interacciones: "verificar con antidepresivos o anticoagulantes"
};
console.log(advertenciaSuplementos.interacciones);`}
            language="javascript"
            title="criterio_seguridad_suplementos.js"
            output="verificar con antidepresivos o anticoagulantes"
          />
          <MistakeCard
            title="Automedicarse pastillas para dormir o dosis de 10 mg de melatonina durante meses sin abordar hábitos"
            language="bash"
            wrongCode={`# Subir cada mes dosis de somniferos sin supervision ni cambios de higiene nocturna`}
            errorText="Altera la arquitectura natural del sueño y puede causar insomnio de rebote al dejarlos."
            fixedCode={`# Priorizar TCC-I e higiene circadiana; cualquier farmaco o suplemento prolongado bajo guia medica`}
            explanation="La TCC-I supera a la medicación en mantenimiento a largo plazo del sueño."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Si utilizas alguna ayuda ocasional para dormir, revisa su etiqueta de dosificación real y coméntala en tu próxima revisión médica."
            ]}
            solutionCode={`// Muchos productos herbales mezclados contienen dosis variables o interactúan con fármacos habituales.`}
            language="javascript"
            solutionExplanation="Transparencia con tu médico previene interacciones evitables."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-12" accentColor="slate" objective="Evalúas suplementos con criterio crítico priorizando higiene y TCC-I." />

          {/* CAP 13 */}
          <h2 id="wearables-ortosomnia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-slate-700 shrink-0" /> 13. Anillos y relojes de sueño sin caer en ortosomnia ni ansiedad por datos
          </h2>
          <p>
            <strong>Introducción:</strong> Los dispositivos de muñeca y anillos son estupendos para mostrar si tu horario promedio cambió esta semana o cómo sube tu pulso en reposo tras cenar tarde o beber alcohol. Sin embargo, mirar la "nota del sueño" cada mañana a las 07:00 puede generar efecto nocebo ("saqué un 62, hoy rendiré fatal") aunque hayas dormido bien.
          </p>
          <CodeBlock
            code={`// Uso sano de tecnologia rastreadora sin ortosomnia:
// 1. Mira promedios de 7-14 dias (hora dormir, pulso reposo), NO juzgues tu dia por 1 cifra matinal.
// 2. Pregunta primero como te sientes al despertar antes de abrir la app.
// 3. Si medir te genera ansiedad al acostarte -> quitate el dispositivo durante 2 semanas.`}
            language="javascript"
            title="uso_sano_wearables.js"
          />

          <CodeBlock
            code={`// Metrica minima viable sin reloj
const diarioPapel = [
  "hora_cama",
  "minutos_despierto_aprox",
  "hora_despertar",
  "energia_al_mediodia_1_a_5"
];
console.log("Variables suficientes:", diarioPapel.length);`}
            language="javascript"
            title="diario_minimo_sin_wearable.js"
            output="Variables suficientes: 4"
          />
          <MistakeCard
            title="Observar el gráfico minuto a minuto cada mañana creyendo al 100 % su estimación de REM o profundo"
            language="bash"
            wrongCode={`# Angustiarte porque la app marco 20 min menos de sueno profundo que ayer`}
            errorText="Los sensores de pulso y movimiento estiman fases de forma indirecta con margen de imprecisión diaria."
            fixedCode={`# Usar solo la tendencia semanal de regularidad horaria y sensacion real diurna de energia`}
            explanation="La brújula real es cómo te sientes de energía, ánimo y foco durante el día."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Si usas reloj inteligente de sueño, prueba a no abrir su aplicación durante tres días seguidos evaluando primero tu energía subjetiva matinal."
            ]}
            solutionCode={`// Comprobarás que muchas mañanas con energía excelente reciben puntuaciones arbitrariamente mediocres en pantalla.`}
            language="javascript"
            solutionExplanation="Recuperar confianza en tus sensaciones internas quita estrés innecesario."
          />
          <ChapterCompleteButton guideSlug="optimizacion-sueno" chapterId="sue-13" accentColor="slate" objective="Aprovechas tendencias objetivas sin caer en ansiedad por métricas diarias." />

          {/* CAP 14 */}
          <h2 id="cuando-consulta-sueno" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-700 shrink-0" /> 14. Trastornos frecuentes que requieren consulta médica: apnea e insomnio
          </h2>
          <p>
            <strong>Introducción:</strong> A veces puedes tener dormitorio perfecto, cero cafeína y horario impecable y aun así despertar exhausto con dolor de cabeza o somnolencia diurna severa. Descartar trastornos médicos tratables como la apnea obstructiva del sueño o piernas inquietas con tu médico cambia literalmente la salud cardiovascular y vital.
          </p>
          <CodeBlock
            code={`// Banderas rojas claras para pedir cita medica (no posponer):
const banderasRojas = [
  "Ronquidos intensos con pausas respiratorias o jadeos observados por pareja",
  "Despertar con boca muy seca, cefalea matinal o somnolencia grave conduciendo",
  "Insomnio >= 3 noches/semana durante >= 3 meses pese a buena higiene",
  "Hormigueo o necesidad irresistible de mover piernas al descansar por la noche"
];
console.log("Banderas rojas clinicas:", banderasRojas.length);`}
            language="javascript"
            title="banderas_rojas_sueno.js"
            output="Banderas rojas clinicas: 4"
          />
          <MistakeCard
            title="Normalizar ronquidos muy fuertes con ahogos nocturnos o fatiga extrema durante años como 'cosas de la edad'"
            language="bash"
            wrongCode={`# Ignorar pausas respiratorias nocturnas avisadas por familiares`}
            errorText="La apnea obstructiva no tratada eleva significativamente hipertensión, riesgo cardiovascular y accidentes."
            fixedCode={`# Solicitar valoracion medica y polisomnografia / estudio domiciliario si existen sintomas`}
            explanation="Los tratamientos actuales de apnea mejoran radicalmente energía, ánimo y presión arterial."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Revisa las cuatro banderas rojas anteriores (y pregunta a quien convive contigo si nota ronquidos o pausas) para actuar con prevención médica si aplica."
            ]}
            solutionCode={`// Anota durante 7 días síntomas concretos (hora dormir, despertares, fatiga diurna) para llevar datos claros a consulta.`}
            language="javascript"
            solutionExplanation="Un diario breve de 7 días agiliza muchísimo el diagnóstico médico."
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
            <strong>Introducción:</strong> El sistema circadiano responde con rapidez notable en apenas dos semanas de consistencia. Aplica este plan progresivo de 14 días sin buscar perfección absoluta: con cumplirlo seis de cada siete días verás mejoras claras al despertar.
          </p>
          <CodeBlock
            code={`// Secuencia progresiva de 14 dias:
const plan14Dias = {
  dias_01_04: "Fijar alarma unica de despertar (+-30 min) + 15 min luz exterior manana + corte cafeina 14:00",
  dias_05_09: "Anadir dormitorio fresco (18-20 °C) + cero movil en cama + luces calidas tenues 21:30",
  dias_10_14: "Aplicar protocolo 3-2-1 completo + regla salida tranquila 20 min si hay desvelo nocturno"
};
console.log(plan14Dias);`}
            language="javascript"
            title="plan_reinicio_14_dias.js"
          />
          <MistakeCard
            title="Abandonar todo el plan tras una noche mala puntual de fiesta o viaje"
            language="bash"
            wrongCode={`# "Dormi fatal el jueves -> todo el plan fallo" -> dormir hasta las 12:00 el viernes`}
            errorText="Una sola noche corta aislada no arruina nada si mantienes el ancla circadiana al día siguiente."
            fixedCode={`# Volver simplemente a levantarte cerca de tu hora ancla y salir al sol por la manana`}
            explanation="La presión de adenosina extra acumulada ese día te ayudará a dormir profundo la noche siguiente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Arranca mañana mismo los tres pilares de los Días 1–4 (despertador fijo, luz matinal exterior y corte de cafeína temprano)."
            ]}
            solutionCode={`// Evalúa tu claridad mental y facilidad para conciliar el día 14 comparando contra tu semana previa.`}
            language="javascript"
            solutionExplanation="Los resultados rápidos en energía diurna refuerzan el hábito sin esfuerzo."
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
            <Wrench className="w-8 h-8 text-slate-700 shrink-0" /> 6 Planes y Calculadoras para Tu Descanso
          </h2>
          <p className="text-slate-600 mb-8">
            Herramientas en JavaScript y JSON para calcular hora de corte de cafeína, ventana 3-2-1, eficiencia del sueño y rutina nocturna.
          </p>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora de horario ideal de acostarse y protocolo 3-2-1</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function planNoche(horaDespertar, horasObjetivo = 8) {
  const apagarLuz = (horaDespertar - horasObjetivo + 24) % 24;
  return { apagarLuz, menos3hCena: (apagarLuz - 3 + 24) % 24, menos1hPantallas: (apagarLuz - 1 + 24) % 24 };
}
console.log("Para despertar a las 07:00:", planNoche(7, 8));`}
              language="javascript"
              title="proyecto_1_horario_321.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Simulador de vida media de cafeína hasta medianoche</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`function cafeinaALas23h(horaToma, mgDosis) {
  const horas = Math.max(0, 23 - horaToma);
  return Math.round(mgDosis * Math.pow(0.5, horas / 6)) + " mg activos a las 23:00";
}
console.log("Cafe 09:00:", cafeinaALas23h(9, 140), "| Cafe 17:00:", cafeinaALas23h(17, 140));`}
              language="javascript"
              title="proyecto_2_simulador_cafeina.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Checklist JSON de auditoría del dormitorio</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "temperatura18a20C": true,
  "oscuridadTotalOLedTapados": true,
  "movilCargandoFueraDeCama": true,
  "ropaCamaTranspirable": true,
  "relojOcultoDeVistaDirecta": true
}`}
              language="json"
              title="proyecto_3_auditoria_dormitorio.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Calculador de Eficiencia del Sueño semanal (métrica TCC-I)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function eficienciaSueno(horasDormidasReales, horasEnCama) {
  const pct = Math.round((horasDormidasReales / horasEnCama) * 100);
  return { eficienciaPct: pct + "%", saludableMayor85: pct >= 85 };
}
console.log(eficienciaSueno(7.2, 8.0));`}
              language="javascript"
              title="proyecto_4_eficiencia_sueno.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Tarjeta de protocolo ante despertar a las 3 AM</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "paso1": "NO mirar la hora ni encender pantalla de movil",
  "paso2": "Hacer 4 ciclos lentos de exhalacion larga (4-6 seg)",
  "paso3": "Si sigues inquieto >20-25 min, salir a luz tenue y leer papel tranquilo",
  "paso4": "Volver a la cama solo cuando regresen bostezos y sueno"
}`}
              language="json"
              title="proyecto_5_tarjeta_3am.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Registro diario sencillo de 14 días (Diario del Sueño)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`const diaEjemplo = {
  horaDespertar: "07:05",
  luzMananaMin: 15,
  ultimaCafeina: "12:30",
  apagarLuz: "23:00",
  energiaDiurna1a5: 4
};
console.log("Registro listo:", diaEjemplo);`}
              language="javascript"
              title="proyecto_6_diario_sueno_14d.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-700 shrink-0" /> Glosario de Arquitectura del Sueño (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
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
