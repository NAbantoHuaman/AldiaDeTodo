import Link from 'next/link';
import Image from 'next/image';
import {
  Activity, ChevronLeft, BookOpen, Heart, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Rocket, ExternalLink, Clock, CheckCircle2, Sparkles
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import ProtocolCard from '@/components/guias/ProtocolCard';
import RoutineTimerCard from '@/components/guias/RoutineTimerCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import ExerciseBox from '@/components/guias/ExerciseBox';
import QuickCheckQuiz from '@/components/guias/QuickCheckQuiz';
import GlossarySection from '@/components/guias/GlossarySection';

export const metadata = {
  title: "Movilidad Articular y Salud de Espalda desde Cero: Postura y Prevención (2026)",
  description: "Guía práctica en 15 capítulos para revertir el sedentarismo de oficina: diferencia entre flexibilidad y movilidad, columna torácica, flexores de cadera, estabilidad de core Big Three, higiene de escritorio y 6 rutinas guiadas.",
  openGraph: {
    title: "Movilidad Articular y Salud de Espalda desde Cero: Postura y Prevención (2026)",
    description: "Plan estructurado en 4 niveles para recuperar rangos articulares seguros, descargar cervicales y lumbares tras horas sentado y prevenir molestias crónicas.",
    url: "https://aldiadetodo.com/guias/movilidad-salud-espalda",
    type: "article",
    images: [{ url: '/images/guias/movilidad.png' }]
  },
  alternates: { canonical: '/guias/movilidad-salud-espalda' },
};

const chapters = [
  { id: "01", label: "Qué ocurre en tu espalda tras 8 horas sentado y por qué estirar solo no basta", href: "#fisiologia-sedentarismo" },
  { id: "02", label: "Flexibilidad pasiva frente a movilidad articular activa con control", href: "#flexibilidad-vs-movilidad" },
  { id: "03", label: "Mitos de la postura perfecta: tu mejor postura siempre es la siguiente", href: "#mitos-postura" },
  { id: "04", label: "Respiración diafragmática y presión intraabdominal para descomprimir lumbares", href: "#respiracion-core" },
  { id: "05", label: "Autoevaluación sencilla de rangos en 5 minutos sin material", href: "#autoevaluacion-rangos" },
  { id: "06", label: "Columna torácica: extensiones y rotaciones para liberar cuello y hombros", href: "#movilidad-toracica" },
  { id: "07", label: "Escápulas saludables y cuello anteriorizado (cuello de texto)", href: "#escapulas-cervical" },
  { id: "08", label: "Flexores de cadera y glúteos dormidos: el origen oculto de mucha lumbalgia", href: "#cadera-y-gluteos" },
  { id: "09", label: "Tobillos rígidos y bisagra de cadera segura al agacharse a diario", href: "#tobillos-bisagra" },
  { id: "10", label: "Estabilidad lumbar activa: los 3 ejercicios protectores (McGill Big 3)", href: "#estabilidad-lumbar" },
  { id: "11", label: "Micro-pausas cada 50 minutos y configuración ergonómica práctica", href: "#ergonomia-pausas" },
  { id: "12", label: "Caminar como bálsamo vertebral y ritmo mínimo semanal de pasos", href: "#caminar-descompresion" },
  { id: "13", label: "Cuándo progresar cargas vs señales rojas para detenerte y ir al médico", href: "#banderas-rojas" },
  { id: "14", label: "Integración con entrenamiento de fuerza y descanso nocturno reparador", href: "#integracion-fuerza" },
  { id: "15", label: "Adherencia realista: diseñar tu rutina mínima invencible de 10 minutos", href: "#rutina-invencible" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Diagnóstico Postural y Fundamentos",
    subtitle: "Efecto de la silla, movilidad activa vs pasiva, respiración y test casero",
    chapters: [
      { id: "mov-01", num: "01", label: "Fisiología de 8h sentado", href: "#fisiologia-sedentarismo" },
      { id: "mov-02", num: "02", label: "Movilidad vs flexibilidad", href: "#flexibilidad-vs-movilidad" },
      { id: "mov-03", num: "03", label: "Variabilidad postural", href: "#mitos-postura" },
      { id: "mov-04", num: "04", label: "Respiración 360 grados", href: "#respiracion-core" },
      { id: "mov-05", num: "05", label: "Test inicial 5 minutos", href: "#autoevaluacion-rangos" },
    ],
  },
  {
    levelNumber: 2,
    title: "Cadena Completa: Torácica, Cadera y Lumbar",
    subtitle: "Desbloqueo torácico, cuello, psoas, bisagra segura y estabilidad central",
    chapters: [
      { id: "mov-06", num: "06", label: "Extensión torácica", href: "#movilidad-toracica" },
      { id: "mov-07", num: "07", label: "Escápulas y cervical", href: "#escapulas-cervical" },
      { id: "mov-08", num: "08", label: "Caderas y glúteo medio", href: "#cadera-y-gluteos" },
      { id: "mov-09", num: "09", label: "Tobillos y bisagra cadera", href: "#tobillos-bisagra" },
      { id: "mov-10", num: "10", label: "Estabilidad Big 3", href: "#estabilidad-lumbar" },
    ],
  },
  {
    levelNumber: 3,
    title: "Hábitos de Oficina y Señales Clínicas",
    subtitle: "Ergonomía realista, caminar, banderas rojas clínicas y sueño/fuerza",
    chapters: [
      { id: "mov-11", num: "11", label: "Ergonomía y micro-pausas", href: "#ergonomia-pausas" },
      { id: "mov-12", num: "12", label: "Caminar para la columna", href: "#caminar-descompresion" },
      { id: "mov-13", num: "13", label: "Banderas rojas médicas", href: "#banderas-rojas" },
      { id: "mov-14", num: "14", label: "Sinergia con fuerza", href: "#integracion-fuerza" },
    ],
  },
  {
    levelNumber: 4,
    title: "Rutina Sostenible",
    subtitle: "Hábito mínimo de 10 minutos y 6 protocolos guiados paso a paso",
    chapters: [
      { id: "mov-15", num: "15", label: "Plan mínimo diario", href: "#rutina-invencible" },
    ],
  },
];

const glossaryTerms = [
  { term: "Movilidad Articular", definition: "Capacidad de mover una articulación activamente en todo su rango con control muscular y fuerza.", example: "CARs lentos de hombro sin compensar torso" },
  { term: "Flexibilidad Pasiva", definition: "Amplitud alcanzada por un músculo con ayuda externa (suelo, banda) sin control activo propio en el extremo.", example: "Tocar puntas de pies jalando con manos" },
  { term: "Columna Torácica", definition: "Segmento medio dorsal de la espalda diseñado para rotar y extenderse; cuando se vuelve rígida sobrecarga cuello y lumbar.", example: "12 vértebras dorsales (T1-T12)" },
  { term: "Presión Intraabdominal", definition: "Estabilidad 360 grados generada en la faja media al respirar hacia costillas bajas y abdomen antes de cargar peso.", example: "Respiración en cilindro antes de levantar caja" },
  { term: "Flexores de Cadera (Psoas-Ilíaco)", definition: "Músculos profundos acortados por pasar sentado muchas horas que tiran de la zona lumbar al ponerse de pie.", example: "Estiramiento en zancada arrodillada con retroversión" },
  { term: "Amnesia Glútea", definition: "Infraactivación funcional de los glúteos por compresión prolongada en silla, obligando a isquios y lumbares a compensar.", example: "Puente de glúteo con pausa arriba 3s" },
  { term: "Bisagra de Cadera", definition: "Patrón fundamental de agacharse llevando la cadera atrás con espalda neutra en lugar de doblar la zona lumbar.", example: "Recoger mochila del suelo sin redondear" },
  { term: "McGill Big 3", definition: "Trío de ejercicios de baja carga lumbar creado por Stuart McGill: Curl-up modificado, Plancha lateral y Bird-Dog.", example: "6-4-2 repeticiones con pausa isométrica 8s" },
  { term: "Retracción Escapular", definition: "Acercar y deslizar suavemente los omóplatos hacia atrás y abajo contrarrestando hombros caídos frente al teclado.", example: "Band pull-apart o Y-T-W" },
  { term: "Retracción Cervical (Chin Tuck)", definition: "Llevar suavemente la barbilla atrás como cerrando un cajón para realinear cabeza sobre hombros.", example: "5 repeticiones sentado cada hora" },
  { term: "Gato-Camello", definition: "Ciclo rítmico lento en cuadrupedia alternando flexión y extensión vertebral sin dolor para lubricar facetas.", example: "6 ciclos suaves por la mañana" },
  { term: "Dorsiflexión de Tobillo", definition: "Capacidad de adelantar la rodilla sobre el pie sin despegar talón; clave para sentadillas y subir escaleras cómodamente.", example: "Test de rodilla a pared a 10 cm" },
  { term: "CARs", definition: "Controlled Articular Rotations: círculos lentos con tensión controlada en los bordes seguros del rango articular.", example: "3 giros lentos de cadera por lado" },
  { term: "Variabilidad Postural", definition: "Principio ergonómico moderno que prioriza cambiar con frecuencia entre sentado, de pie y en movimiento.", example: "Alternar 45 min sentado / 15 min de pie" },
  { term: "Nutrición Discal", definition: "Intercambio de nutrientes en los discos intervertebrales mediante ciclos suaves de compresión y descarga al caminar.", example: "Caminata ligera 25 minutos post-jornada" },
  { term: "Rotación en Libro Abierto", definition: "Ejercicio tumbado de lado que abre el pecho y rota la columna dorsal fijando las rodillas al suelo.", example: "8 rotaciones lentas exhalando al abrir" },
  { term: "Bandera Roja (Red Flag)", definition: "Síntoma neurológico o sistémico que requiere valoración médica prioritaria antes de hacer ejercicios por cuenta propia.", example: "Dolor irradiado con hormigueo o pérdida de fuerza" },
  { term: "Dosis Mínima Efectiva", definition: "Volumen breve y sostenible que produce mejoras medibles sin provocar rechazo ni abandono en semanas ocupadas.", example: "10 minutos al despertar + micro-pausas" },
];

const faqs = [
  {
    q: "¿Cuánto tiempo al día necesito realmente para mejorar la rigidez de espalda?",
    a: "Mucho menos de lo que parece: una rutina constante de 8 a 12 minutos diarios combinada con 2 o 3 micro-pausas de 90 segundos durante la jornada laboral supera por goleada a una única clase intensa de una hora el sábado mientras pasas 50 horas rígido entre semana."
  },
  {
    q: "¿Por qué tengo dolor en la zona lumbar aunque paso todo el día 'sin hacer esfuerzos'?",
    a: "Estar sentado 8-9 horas somete la zona baja a flexión estática sostenida, reduce la activación de los glúteos y vuelve rígida la parte torácica media. Al levantarte y caminar o cargar una bolsa, la lumbar compensa movimientos que correspondían a caderas y dorsales."
  },
  {
    q: "¿Es obligatorio comprar un escritorio elevable caro (standing desk) para cuidar la espalda?",
    a: "No. Un standing desk ayuda a alternar posturas, pero pasar 6 horas de pie inmóvil tampoco es ideal. Levántate 2 minutos cada 45-55 minutos a caminar, ajusta la altura del monitor a la línea visual superior y cambia de postura con frecuencia en una silla normal."
  },
  {
    q: "¿Debo hacer abdominales clásicos (crunches repetidos) para fortalecer la espalda?",
    a: "Los encogimientos repetidos con flexión forzada del cuello suelen irritar más discos sensibles si ya hay rigidez de escritorio. Los ejercicios isométricos antirotación y antiextensión como plancha lateral y Bird-Dog construyen resistencia espinal más segura."
  },
  {
    q: "¿Hacer tronar o crujir la espalda baja al girar en la silla alivia de verdad?",
    a: "Produce un alivio reflejo pasajero de minutos, pero abusar de autotorceduras forzadas en la lumbar busca movilidad donde precisamente necesitas estabilidad. Trabaja la rotación controlada en tu espalda media (torácica) y caderas en lugar de forzar crujidos lumbares."
  },
  {
    q: "¿En qué momento puedo empezar ejercicios si tengo dolor agudo hoy mismo?",
    a: "Si el dolor apareció de golpe tras un esfuerzo, irradia hacia pierna o brazo, produce hormigueo, adormecimiento o pérdida de fuerza muscular, detén cualquier rutina y acude primero a valoración médica o de fisioterapia. Para rigidez muscular leve habitual sin irradiación, empieza solo dentro de rangos indoloros."
  },
  {
    q: "¿Caminar rápido cuenta como cuidado activo de la columna vertebral?",
    a: "Sí y mucho. Caminar a paso vivo con braceo natural genera micro-oscilaciones saludables que nutren los discos intervertebrales, reactivan glúteos tras la silla y descomprimen la musculatura lumbar."
  },
  {
    q: "¿Qué relación existe entre entrenar fuerza y tener buena movilidad?",
    a: "La movilidad verdadera es fuerza controlada en todo el rango de movimiento. Entrenar ejercicios básicos de fuerza (sentadilla controlada, peso muerto rumano ligero, remos) consolidará a largo plazo la amplitud que ganas con tus bloques de movilidad."
  }
];

export default function GuiaMovilidadSaludEspalda() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Movilidad Articular y Salud de Espalda desde Cero: Postura y Prevención (2026)',
    description: 'Manual práctico de 15 capítulos para revertir la rigidez por trabajo de escritorio con movilidad torácica, de cadera, estabilidad lumbar y ergonomía realista.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/movilidad-salud-espalda',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-teal-50 to-white py-20 md:py-24 border-b border-teal-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-700 hover:text-teal-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-teal-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-teal-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-teal-200 rotate-6 border-4 border-white">
              <Activity className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Movilidad y Salud de Espalda desde Cero: <span className="text-teal-600">Postura y Prevención</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Libera cuello, zona dorsal y caderas tras jornadas frente al ordenador con 15 capítulos prácticos sobre respiración, estabilidad lumbar, ergonomía realista y 6 rutinas guiadas.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Heart className="w-4 h-4 text-teal-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Clock className="w-4 h-4 text-teal-600" /> Rutinas de 5-12 min</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Sparkles className="w-4 h-4 text-teal-600" /> 6 protocolos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-teal-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Movilidad Articular y Salud de Espalda desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-8 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/movilidad.png" alt="Espacio limpio de movilidad física y cuidado postural sobre suelo de madera con luz matinal" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-8 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs md:text-sm text-amber-950 font-medium">
            <strong>Aviso educativo y de salud (YMYL):</strong> Esta guía ofrece orientación preventiva general para adultos sin patología aguda. No sustituye diagnóstico ni tratamiento médico o fisioterapéutico. Ante dolor agudo, dolor irradiado a extremidades, hormigueo, pérdida de fuerza o lesión previa de columna, consulta siempre a un profesional sanitario antes de realizar cualquier ejercicio.
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-teal-500 pl-6 bg-teal-50/70 py-6 rounded-r-3xl pr-6">
            Tu columna no es frágil como cristal: está diseñada para moverse, rotar y soportar cargas moderadas. El enemigo verdadero en oficinas modernas no es agacharse, sino acumular inmovilidad durante cuarenta horas semanales hasta que otras articulaciones compensan de más.
          </p>

          <GuideProgressIndex guideSlug="movilidad-salud-espalda" levels={levels} accentColor="teal" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Diagnóstico Postural y Fundamentos</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: qué hace la silla al cuerpo, movilidad real, respiración y autoevaluación.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="fisiologia-sedentarismo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 1. Qué ocurre en tu espalda tras 8 horas sentado y por qué estirar solo no basta
          </h2>
          <p>
            Cuando pasas ocho horas seguidas sentado frente a una pantalla, tu cuerpo no permanece «descansando en neutro»; se adapta exactamente a la forma de la silla. Las caderas quedan fijas en flexión de 90 grados, lo que vuelve rígidos a los flexores de cadera (psoas-ilíaco) mientras los glúteos reciben compresión continua y reducen su tono activo. Al mismo tiempo, la espalda media se redondea gradualmente para acercar las manos al teclado y la cabeza avanza unos centímetros hacia el monitor.
          </p>
          <p>
            El resultado rara vez duele en el lugar donde nació el problema. Cuando te levantas a las 18:00 y caminas o recoges una bolsa del suelo, la rigidez acumulada en tus caderas y en tu columna torácica obliga a la zona lumbar y al cuello a asumir rotaciones y extensiones que no les corresponden. Por eso muchas personas sienten tirantez baja o nudos en el trapecio sin haber levantado un solo objeto pesado en todo el día.
          </p>
          <p>
            Aquí aparece la razón por la que estirar únicamente la espalda baja suele ofrecer apenas veinte minutos de alivio pasajero: la lumbar ya está fatigada por trabajar en exceso. Una estrategia eficaz combina siempre dos frentes complementarios: devolver <strong>movilidad libre a columna torácica y caderas</strong> mientras recuperas <strong>estabilidad y activación en glúteos y faja abdominal</strong>.
          </p>

          <ProtocolCard
            title="Mapa causa-efecto de la jornada de escritorio y cómo romperlo"
            subtitle="Entiende la cadena de compensaciones para atacar el origen y no solo el síntoma"
            duration="Lectura + 3 min de descarga"
            intensity="Suave preventiva"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Caderas fijas a 90° → Psoas rígido y glúteos apagados",
                detail: "Al levantarte, el acortamiento delantero tira de la pelvis y obliga a la espalda baja a trabajar extra en cada paso.",
                cue: "Contrarresta combinando zancadas suaves con puentes de glúteo."
              },
              {
                label: "Dorso encorvado frente al monitor → Columna torácica bloqueada",
                detail: "Si las vértebras dorsales pierden extensión, levantar los brazos o girar la cabeza recae sobre hombros y cervicales."
              },
              {
                label: "Cabeza adelantada → Sobrecarga suboccipital y trapecios",
                detail: "Cada centímetro que avanza tu barbilla multiplica el esfuerzo continuo de los extensores del cuello."
              },
              {
                label: "Descarga inmediata de 3 minutos al cerrar el ordenador",
                detail: "Túmbate boca arriba con las pantorrillas apoyadas sobre una silla (caderas y rodillas a 90°) y realiza respiraciones nasales profundas."
              }
            ]}
            note="La fórmula que funciona a largo plazo es doble: movilidad donde falta rango (torácica y cadera) + estabilidad donde hace falta soporte (lumbar y escápulas)."
          />

          <MythVsEvidenceCard
            title="Estirar tocando los pies con rebotes cuando notas tensión lumbar"
            mythLabel="Error frecuente"
            myth="Doblar la espalda con fuerza intentando alcanzar el suelo con las manos apenas sientes la zona lumbar cargada después de estar sentado."
            consequence="Muchas molestias lumbares por sedentarismo reflejan fatiga protectora de tejidos que ya pasaron horas en flexión; añadir rebotes agresivos irrita aún más los discos."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Comenzar con una descarga pasiva neutra (tumbado boca arriba con piernas sobre una silla durante 2–3 minutos) seguida de movilidad suave de cadera y extensión torácica."
            explanation="Descargar primero la presión estática calma la señal de alerta muscular y permite trabajar caderas y espalda media sin irritar la zona baja."
            source="Principios de mecánica espinal preventiva (Dr. Stuart McGill / OMS)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Hoy a las 18:00, antes de cambiar de actividad, haz un escaneo rápido de 30 segundos y anota qué tres zonas exactas sientes más rígidas o cargadas.",
              "Prueba 2 minutos tumbado boca arriba con las pantorrillas apoyadas en una silla o sofá y observa cómo cambia la tensión lumbar al levantarte."
            ]}
            solutionText={`Patrón más frecuente tras 8 horas de escritorio:\n1. Base del cuello y trapecio superior (por pantalla baja o cabeza adelantada).\n2. Zona media entre los omóplatos (por falta de extensión dorsal).\n3. Zona lumbar baja al incorporarte de la silla (por psoas acortado y glúteos inactivos).\nTus tres puntos personales marcarán qué bloques repetir más días.`}
            solutionExplanation="Localizar tus focos reales evita perder tiempo en estiramientos genéricos y te permite medir mejoras objetivas en dos semanas."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-01" accentColor="teal" objective="Entiendes por qué la rigidez nace de adaptaciones en cadena y no de un músculo aislado." />

          {/* CAP 2 */}
          <h2 id="flexibilidad-vs-movilidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 2. Flexibilidad pasiva frente a movilidad articular activa con control
          </h2>
          <p>
            En el lenguaje cotidiano solemos usar flexibilidad y movilidad como sinónimos, pero en salud articular representan capacidades muy distintas. Poder acercar tu rodilla al pecho tirando con ambas manos es <strong>flexibilidad pasiva</strong>: dependes de una fuerza externa —tus brazos, el suelo o una banda— para alcanzar ese ángulo. En cambio, soltar las manos y sostener esa misma pierna arriba usando exclusivamente tu propia musculatura es <strong>movilidad articular activa</strong>.
          </p>
          <p>
            Esta diferencia importa muchísimo para prevenir lesiones. Cuando existe una brecha grande entre lo que tu articulación se deja doblar pasivamente y lo que eres capaz de controlar con fuerza propia, ese margen desprotegido se convierte en terreno vulnerable ante gestos cotidianos imprevistos: resbalar en un bordillo, girar rápido para coger un objeto o levantarte del suelo cargado.
          </p>
          <p>
            Por eso una rutina moderna de espalda no consiste solo en aguantar posturas pasivas sufriendo. La secuencia más eficaz combina un <strong>estiramiento cómodo de 20–30 segundos</strong> sin dolor (incomodidad leve 4/10 respirando tranquilo) seguido de <strong>8–10 segundos de activación consciente</strong> en ese rango ganado, enseñándole a tu sistema nervioso que ese ángulo es seguro y usable.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Criterio</th>
                  <th className="px-4 py-3.5 font-bold">Flexibilidad Pasiva</th>
                  <th className="px-4 py-3.5 font-bold">Movilidad Articular Activa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">Cómo se logra</td>
                  <td className="px-4 py-3.5 text-slate-700">Gravedad, banda o empuje relajado con manos</td>
                  <td className="px-4 py-3.5 text-teal-800 font-semibold">Contracción consciente en el límite seguro</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">Transferencia diaria</td>
                  <td className="px-4 py-3.5 text-slate-700">Moderada si no se consolida con fuerza</td>
                  <td className="px-4 py-3.5 text-teal-800 font-semibold">Alta: protege cargas, giros y gestos imprevistos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">Ejemplo práctico</td>
                  <td className="px-4 py-3.5 text-slate-700">Llevar rodilla al pecho jalando con las manos</td>
                  <td className="px-4 py-3.5 text-teal-800 font-semibold">Elevar rodilla arriba sosteniendo 5 s sin manos</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Buscar dolor intenso al estirar creyendo que 'si duele, estira más'"
            mythLabel="Mito extendido"
            myth="Aguantar un tirón punzante de 9/10 conteniendo la respiración para forzar al músculo a alargarse más rápido."
            consequence="El sistema nervioso interpreta peligro, activa el reflejo miotático protector y tensa todavía más el músculo en cuanto sueltas la postura."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Trabajar en una sensación de estiramiento suave a moderado (4/10) manteniendo inhalaciones y exhalaciones lentas por la nariz, seguido de una contracción controlada en ese ángulo."
            explanation="La respiración calmada envía una señal directa de seguridad al sistema nervioso central, permitiendo que el tejido ceda rango de forma duradera."
            source="Fisiología del reflejo miotático y entrenamiento de movilidad activa (CARs / PAILs-RAILs)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Tumbado boca arriba con una pierna estirada en el suelo, abraza la otra rodilla suavemente hacia tu pecho.",
              "Suelta las manos despacio e intenta mantener la rodilla exactamente en esa altura durante 5 segundos completos usando solo la musculatura de tu cadera."
            ]}
            solutionText={`Cómo interpretar lo que acabas de sentir:\n• La distancia que cayó tu rodilla al soltar las manos es la brecha exacta entre tu flexibilidad pasiva y tu movilidad activa real.\n• Repetir 5 elevaciones activas lentas por lado durante dos semanas cierra esa brecha y vuelve tu cadera mucho más estable.`}
            solutionExplanation="Entrenar el control en el extremo final de cada articulación protege exactamente la zona donde suelen aparecer tirones y sobrecargas."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-02" accentColor="teal" objective="Distingues movilidad activa útil frente a estiramientos pasivos sin control." />

          {/* CAP 3 */}
          <h2 id="mitos-postura" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-teal-600 shrink-0" /> 3. Mitos de la postura perfecta: tu mejor postura siempre es la siguiente
          </h2>
          <p>
            Durante años se nos repitió la imagen de la «postura perfecta»: sentado inmóvil formando ángulos rectos de 90 grados rígidos en tobillos, rodillas y caderas durante toda la jornada. Sin embargo, si intentas mantener esa postura de estatua durante tres horas sin moverte, tus músculos erectores espinales se fatigan y acaban doliendo casi tanto como si trabajaras completamente encorvado.
          </p>
          <p>
            La fisioterapia y la ergonomía contemporáneas resumen el cambio de paradigma en una frase memorable: <strong>tu mejor postura siempre es la siguiente</strong>. Los tejidos articulares, los discos intervertebrales y los músculos no están diseñados para una única geometría inmutable, sino para la <strong>variabilidad postural</strong>: alternar apoyos en el respaldo, cambiar el ángulo de las piernas, trabajar un rato de pie y levantarse brevemente cada 45–55 minutos.
          </p>
          <p>
            Este enfoque también aclara qué pensar de los correctores pasivos rígidos de hombros que se anuncian como solución mágica. Usarlos durante horas hace el trabajo por tu musculatura dorsal, debilitándola todavía más a medio plazo. En lugar de atarte a una correa externa, construir espalda alta resistente y rotar posturas cada hora te da comodidad real sin dependencias.
          </p>

          <ProtocolCard
            title="Rotación saludable de posturas en una mañana de trabajo (3 horas)"
            subtitle="Sustituye la rigidez estática por cambios suaves programados sin interrumpir tu concentración"
            duration="Ciclo continuo de 50 min"
            intensity="Muy suave"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Bloque 09:00–09:45 — Sentado con apoyo completo",
                detail: "Apoya toda la espalda en el respaldo con pies firmes en el suelo o reposapiés y antebrazos descansando sin encoger hombros."
              },
              {
                label: "Pausa 09:45–09:48 — Micro-cambio activo",
                detail: "Levántate por agua, camina por la habitación 90 segundos y haz 5 aperturas suaves de pecho llevando brazos arriba.",
                cue: "Romper bloques mayores a 60 minutos quieto es la intervención preventiva más efectiva."
              },
              {
                label: "Bloque 09:50–10:30 — Cambio de ángulo o estación de pie",
                detail: "Si tienes atril o mesa alta, trabaja 20–30 minutos de pie; si sigues sentado, varía ligeramente la inclinación del respaldo y posición de pies."
              },
              {
                label: "Llamadas de voz en movimiento",
                detail: "Asocia cualquier llamada sin pantalla compartida a levantarte y caminar despacio por el pasillo o despacho."
              }
            ]}
            note="No te obsesiones buscando una postura impecable todo el día; enfócate en no quedarte congelado en ninguna."
          />

          <MythVsEvidenceCard
            title="Culpar a pequeñas asimetrías estéticas de todos tus dolores cotidianos"
            mythLabel="Mito extendido"
            myth="Mirarse al espejo preocupado porque un hombro está medio centímetro más alto o porque la pelvis no es perfectamente simétrica, asumiendo que eso condena tu espalda al dolor."
            consequence="Genera miedo al movimiento (kinesiofobia) y ansiedad postural que aumenta todavía más la tensión muscular involuntaria."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Aceptar que las ligeras asimetrías anatómicas son completamente normales y enfocar tu energía en los factores que sí pesan: variabilidad de postura, fuerza básica, descanso nocturno y manejo del estrés."
            explanation="Estudios de imagen muestran que personas sin dolor presentan asimetrías posturales constantes; la capacidad de carga y el movimiento frecuente protegen mucho más que la simetría estética."
            source="Slater et al. (JOSPT) — 'Sit Up Straight': Time to Re-evaluate."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Configura hoy un recordatorio discreto (en reloj, móvil o temporizador de escritorio) cada 50 minutos con la etiqueta «Cambia de postura 90 s».",
              "Anota al final del día cuántas veces lograste evitar bloques continuos de más de una hora clavado en la misma posición."
            ]}
            solutionText={`Trucos sin fricción para recordar cambiar de postura:\n• Usa una botella o vaso de agua pequeño: al vaciarse te obliga a levantarte de forma natural.\n• Haz de pie las primeras dos llamadas de cada mañana.\n• Cada vez que envíes un correo importante o cierres una reunión, levántate y estira brazos al techo durante 20 segundos.`}
            solutionExplanation="Los disparadores ligados a tareas reales de tu jornada funcionan mucho mejor que depender de tu fuerza de voluntad en mitad de una mañana intensa."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-03" accentColor="teal" objective="Sustituyes la postura estática rígida por variabilidad frecuente." />

          {/* CAP 4 */}
          <h2 id="respiracion-core" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-teal-600 shrink-0" /> 4. Respiración diafragmática y presión intraabdominal para descomprimir lumbares
          </h2>
          <p>
            Aunque casi nunca la asociamos con la salud de la espalda, la forma en que respiras veinte mil veces al día influye directamente en tu cuello y en tu estabilidad lumbar. Bajo estrés laboral o prisa frente al ordenador, la respiración suele volverse rápida y superficial, elevando el pecho y los hombros en cada inhalación. Eso mantiene contraídos durante horas a músculos accesorios del cuello como escalenos y trapecio superior, disparando dolores tensionales cervicales.
          </p>
          <p>
            El diafragma, además de ser tu principal músculo respiratorio, actúa como el techo de un cilindro de estabilidad alrededor de tu columna lumbar. Cuando practicas la <strong>respiración 360 grados</strong> —expandiendo suavemente las costillas inferiores hacia delante, hacia los costados y hacia la espalda baja— generas una <strong>presión intraabdominal</strong> equilibrada que protege tus vértebras sin rigidez cervical.
          </p>
          <p>
            Este mecanismo tiene una doble aplicación inmediata: por un lado, seis exhalaciones lentas (inhalar 4 segundos, exhalar 6 segundos) relajan el tono muscular defensivo y descargan cuello y hombros entre reuniones; por otro, inhalar hacia ese cinturón abdominal y activar suavemente el abdomen (<em>bracing</em> ligero) antes de levantar una maleta o una caja pesada convierte tu tronco en una columna firme y protegida.
          </p>

          <ProtocolCard
            title="Protocolo de Respiración 360° y Bracing suave (2 minutos)"
            subtitle="Reentrena el diafragma para estabilizar la lumbar y relajar cuello y hombros"
            duration="2–3 minutos"
            intensity="Relajante / Control motor"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Posición inicial cómoda",
                detail: "Túmbate boca arriba con las rodillas flexionadas y pies apoyados en el suelo (o siéntate erguido con espalda apoyada)."
              },
              {
                label: "Coloca tus manos en los costados bajos",
                detail: "Rodea las últimas costillas con tus manos (pulgares hacia atrás, dedos al frente) relajando completamente hombros y mandíbula."
              },
              {
                label: "Inhala lento por la nariz en 4 segundos",
                detail: "Siente cómo las costillas empujan suavemente tus manos hacia los lados y tu espalda baja se ensancha contra el suelo sin levantar los hombros.",
                cue: "Busca expansión lateral y trasera, no hinchar únicamente la barriga hacia arriba."
              },
              {
                label: "Exhala despacio en 6 segundos",
                detail: "Deja bajar las costillas de forma natural vaciando el aire sin encorvarte; repite 6 a 8 ciclos completos."
              },
              {
                label: "Aplicación al levantar peso cotidiano (Bracing)",
                detail: "Antes de alzar una garrafa o maleta, toma un 50 % de aire hacia el cinturón abdominal, tensa suave como esperando un toque amistoso y levanta usando piernas."
              }
            ]}
            note="Alargar la exhalación respecto a la inhalación activa la respuesta parasimpática, bajando tanto la tensión cervical como el estrés mental."
          />

          <MythVsEvidenceCard
            title="Elevar los hombros hacia las orejas en cada inhalación sentado"
            mythLabel="Error frecuente"
            myth="Mantener respiración clavicular corta y rápida (18–22 respiraciones por minuto) mientras tecleas o respondes mensajes tensos."
            consequence="Sobrecarga sin pausa los músculos accesorios del cuello y trapecios, perpetuando cefaleas tensionales y sensación de rigidez cervical crónica."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Insertar 6 ciclos de respiración nasal lenta 4–6 con expansión costal baja antes de reuniones exigentes o al notar los hombros encogidos."
            explanation="Devolver protagonismo al diafragma libera la musculatura cervical auxiliar y estabiliza de forma refleja la musculatura profunda lumbar."
            source="Fisiología respiratoria y estabilidad lumbo-pélvica (Kolar / DNS)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Coloca ahora mismo una mano sobre tu pecho superior y la otra sobre los laterales de tus costillas bajas durante cinco respiraciones normales.",
              "Observa qué mano se mueve primero y practica cinco ciclos nuevos dirigiendo suavemente el aire primero hacia tus costillas bajas."
            ]}
            solutionText={`Referencia clara durante tus 5 respiraciones:\n• Si sube primero la mano del pecho y los hombros se elevan, llevas horas en respiración superficial de alerta.\n• Con solo 2 minutos diarios de práctica tumbado, en menos de una semana recuperarás expansión baja natural incluso trabajando sentado.`}
            solutionExplanation="Hacer consciente el patrón respiratorio es el botón más rápido y gratuito para bajar el tono tenso de cuello y espalda baja en cualquier momento del día."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-04" accentColor="teal" objective="Estabilizas tu zona media con respiración 360 grados sin tensar cuello." />

          {/* CAP 5 */}
          <h2 id="autoevaluacion-rangos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-teal-600 shrink-0" /> 5. Autoevaluación sencilla de rangos en 5 minutos sin material
          </h2>
          <p>
            Antes de empezar cualquier rutina conviene tomar una fotografía honesta de tu punto de partida. Sin esta referencia inicial es fácil repartir el tiempo al azar y abandonar al mes pensando que «no notas nada». Con tres pruebas caseras indolorosas —que no requieren ningún aparato y se completan en cinco minutos— identificarás exactamente qué eslabón de tu cadena pide atención prioritaria.
          </p>
          <p>
            El primer test evalúa la combinación de <strong>extensión torácica y hombros</strong> apoyado contra una pared; el segundo comprueba la <strong>dorsiflexión de tobillo</strong>, pieza silenciosa que condiciona cómo te agachas y caminas; y el tercero mide tu <strong>resistencia de estabilidad lumbar</strong> en posición de Bird-Dog. Ninguno es una competición: si aparece cualquier pinchazo detienes la prueba y anotas el límite cómodo.
          </p>
          <p>
            Anota fecha y sensaciones en una nota sencilla hoy mismo y repite exactamente las mismas tres mediciones dentro de seis semanas. Ver cómo tus muñecas se acercan a la pared sin arquear la lumbar o cómo tu tobillo gana dos centímetros convierte tu constancia en progreso tangible.
          </p>

          <ProtocolCard
            title="Autoevaluación postural de 5 minutos sin material"
            subtitle="Tres pruebas sencillas e indolorosas para definir tus prioridades durante 6 semanas"
            duration="5 minutos"
            intensity="Evaluación suave"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Test A — Deslizamiento de brazos en pared (Torácica y Hombros)",
                detail: "Apoya glúteos, espalda media y nuca contra una pared con talones 10 cm adelantados. Sube ambos brazos en «V» sin despegar las costillas ni arquear la lumbar.",
                cue: "Si tus costillas se disparan hacia delante antes de subir del todo, prioriza el Capítulo 6."
              },
              {
                label: "Test B — Rodilla a la pared (Dorsiflexión de Tobillo)",
                detail: "Descalzo frente a una pared, coloca la punta del pie a 8–10 cm e intenta tocar la pared con tu rodilla sin despegar el talón del suelo.",
                cue: "Evalúa ambos lados por separado; una diferencia notable entre tobillos explica muchas compensaciones."
              },
              {
                label: "Test C — Control en Bird-Dog (Estabilidad Lumbar)",
                detail: "En cuadrupedia con espalda neutra, extiende brazo derecho y pierna izquierda largos hacia atrás sin girar la pelvis. Comprueba si sostienes 20–30 s limpio.",
                cue: "Si la cadera rota o tiembla antes de 15 s, prioriza el Capítulo 10 (Big 3)."
              }
            ]}
            note="Repite estos mismos tres tests a las 6 semanas para comprobar tus avances con objetividad."
          />

          <MythVsEvidenceCard
            title="Arquear la zona lumbar contra la pared para aparentar mayor movilidad de hombros"
            mythLabel="Error frecuente"
            myth="Despegar exageradamente la espalda baja y sacar costillas hacia delante durante el test en pared para conseguir que las muñecas toquen atrás."
            consequence="Esconde la rigidez real de tu espalda dorsal y tus hombros, engañándote sobre tu punto de partida y entrenando una compensación lumbar."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Fijar suavemente las costillas y la zona media hacia la pared mientras exhalas, y medir con honestidad hasta qué ángulo suben tus brazos manteniendo el tronco estable."
            explanation="Evaluar sin trampas te ahorra semanas de trabajo desenfocado y muestra progresos reales cuando tu columna dorsal empieza a liberarse."
            source="Evaluación funcional de movilidad segmentaria sin compensación lumbar."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Ejecuta los tres tests (Pared en V, Rodilla a pared y Bird-Dog) hoy mismo en un pasillo o habitación tranquila.",
              "Guarda una línea de registro con fecha actual para compararla dentro de seis semanas."
            ]}
            solutionText={`Ejemplo de registro inicial limpio:\n• Fecha: Hoy\n• Test A (Pared V): costillas se despegan a ~130° → prioridad alta (Cap. 6).\n• Test B (Tobillo): izq 8 cm / der 6 cm → trabajar tobillo derecho (Cap. 9).\n• Test C (Bird-Dog): estable 15 s por lado → practicar Big 3 tres veces por semana (Cap. 10).`}
            solutionExplanation="Tener tu línea base por escrito te permite personalizar el resto de la guía en lugar de aplicar ejercicios a ciegas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Postura y Fundamentos"
            question="¿Por qué permanecer rígido 'en ángulo recto perfecto' durante 4 horas seguidas también genera fatiga en espalda?"
            options={[
              "Porque ninguna postura fija es óptima indefinidamente; los tejidos necesitan variación postural y movimiento frecuente",
              "Porque sentarse a 90 grados duplica la gravedad terrestre",
              "Porque los músculos solo funcionan si se mantienen totalmente quietos",
              "Porque impide respirar por la nariz"
            ]}
            correctIndex={0}
            explanation="La clave ergonómica contemporánea es cambiar de posición con regularidad y añadir breves interrupciones activas."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-05" accentColor="teal" objective="Evaluaste tus prioridades reales de torso, cadera y estabilidad." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Cadena Completa: Torácica, Cadera y Lumbar</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: espalda dorsal, cuello, caderas, bisagra segura y estabilidad central.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="movilidad-toracica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 6. Columna torácica: extensiones y rotaciones para liberar cuello y hombros
          </h2>
          <p>
            La <strong>columna torácica</strong> —las doce vértebras de la espalda media donde se anclan las costillas— está diseñada anatómica y mecánicamente para rotar y extenderse con soltura. Sin embargo, el trabajo frente a pantallas y el uso del teléfono la bloquean en flexión encorvada día tras día. Cuando ese segmento central se vuelve rígido como una tabla, cada vez que giras el tronco o subes el brazo para alcanzar un estante alto, el movimiento faltante se lo robas al cuello o a la espalda baja.
          </p>
          <p>
            La buena noticia es que la columna torácica responde con mucha rapidez a estímulos breves y bien dirigidos. Dos movimientos sencillos —la <strong>extensión torácica apoyando codos sobre una silla</strong> y la <strong>rotación en libro abierto tumbado de lado</strong>— devuelven en apenas tres minutos una sensación inmediata de apertura en pecho, hombros y zona cervical.
          </p>
          <p>
            El secreto técnico en ambos ejercicios es aislar el segmento dorsal evitando que la zona lumbar haga trampa. Mantener una exhalación lenta al abrir el brazo o descender el pecho relaja la musculatura pectoral y permite que las vértebras medias se muevan milímetro a milímetro sin forzar tirones.
          </p>

          <ProtocolCard
            title="Combo de desbloqueo torácico (3 minutos en casa o en silla)"
            subtitle="Recupera extensión y rotación dorsal para descargar hombros, cuello y espalda baja"
            duration="3 minutos"
            intensity="Suave controlada"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Extensión torácica con codos en silla o banco",
                detail: "Arrodillado frente a una silla firme, apoya codos separados al ancho de hombros, lleva glúteos atrás y deja caer suavemente el pecho hacia el suelo al exhalar.",
                cue: "8 repeticiones lentas con pausa de 3 s abajo sin arquear de golpe la zona lumbar."
              },
              {
                label: "Rotación en libro abierto tumbado de lado",
                detail: "De costado con rodillas dobladas a 90° apoyando la rodilla superior sobre un cojín fijo, abre el brazo superior dibujando un arco lento mientras sigues la mano con la mirada.",
                cue: "6 a 8 repeticiones por lado exhalando despacio al abrir el pecho."
              },
              {
                label: "Variante rápida en la oficina (sentado)",
                detail: "Entrelaza manos suavemente detrás de la nuca, fija el abdomen y abre codos hacia atrás mirando ligeramente arriba durante 5 respiraciones tranquilas."
              }
            ]}
            note="Muchas personas con cuello cargado obtienen más alivio trabajando 3 minutos de espalda media que con masajes repetidos solo en el trapecio."
          />

          <MythVsEvidenceCard
            title="Despegar la rodilla superior del suelo al hacer rotaciones en libro abierto"
            mythLabel="Error frecuente"
            myth="Dejar que la pelvis y las piernas giren hacia atrás acompañando al brazo para conseguir tocar el suelo con el hombro a toda costa."
            consequence="Convierte el ejercicio en una torsión lumbar innecesaria en lugar de movilizar las vértebras dorsales que realmente están rígidas."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Apoyar la rodilla superior sobre un cojín o bloque y presionarla suavemente hacia abajo durante todo el giro, deteniendo el brazo donde llegue limpiamente."
            explanation="Anclar la pelvis bloquea las vértebras lumbares y garantiza que cada grado de rotación ocurra exactamente en la columna torácica."
            source="Biomecánica segmentaria de rotación torácica frente a estabilidad lumbar."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Realiza hoy 6 rotaciones en libro abierto por cada lado con un cojín bajo la rodilla superior, exhalando despacio en la apertura.",
              "Al ponerte de pie, comprueba si sientes más libertad al girar la cabeza a ambos lados y al elevar los brazos por encima de la cabeza."
            ]}
            solutionText={`Indicador de buena ejecución:\n• Notarás un estiramiento agradable cruzando el pecho y entre los omóplatos, nunca un pinchazo en la espalda baja.\n• Si un lado gira notablemente menos que el otro, realiza 2–3 repeticiones extra suaves en el lado más rígido.`}
            solutionExplanation="Ganar rotación torácica limpia protege automáticamente tanto tu cuello como tus hombros cuando entrenes empujes o trabajes muchas horas."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-06" accentColor="teal" objective="Recuperas rotación y extensión dorsal descargando cuello y lumbar." />

          {/* CAP 7 */}
          <h2 id="escapulas-cervical" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 7. Escápulas saludables y cuello anteriorizado (cuello de texto)
          </h2>
          <p>
            La cabeza adulta pesa alrededor de 4.5 a 5 kilos. Cuando descansa equilibrada sobre los hombros, los músculos cervicales apenas gastan energía para sostenerla. Sin embargo, al inclinarla hacia delante mirando un portátil bajo o el teléfono durante horas —el llamado «cuello de texto»—, el brazo de palanca multiplica la carga que soportan los extensores cervicales y la zona entre los omóplatos.
          </p>
          <p>
            Solucionar esta sobrecarga exige actuar sobre dos frentes inseparables: despertar la musculatura profunda del cuello y la <strong>musculatura interescapular</strong> (romboides y trapecio medio e inferior) y, al mismo tiempo, corregir la altura de tu pantalla para no deshacer en siete horas lo que cuidaste en cinco minutos.
          </p>
          <p>
            Ejercicios precisos como la <strong>retracción cervical suave (Chin Tuck)</strong>, los deslizamientos de antebrazos en pared (<em>Wall Slides</em>) y la secuencia <strong>Y–T–W</strong> boca abajo sin peso enseñan a tus omóplatos a deslizarse atrás y abajo con suavidad, devolviendo descanso a los trapecios superiores sobrecargados.
          </p>

          <ProtocolCard
            title="Secuencia cervical y escapular sin material (4 minutos)"
            subtitle="Realigna cabeza sobre hombros y fortalece la musculatura entre los omóplatos"
            duration="4 minutos"
            intensity="Control preciso"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Retracción cervical suave (Chin Tuck)",
                detail: "Sentado o de pie erguido con mirada horizontal, desliza suavemente la barbilla hacia atrás (como cerrando un cajón, sin mirar al suelo) manteniendo 3 segundos.",
                cue: "6 a 8 repeticiones suaves sin apretar la mandíbula ni tensar el cuello."
              },
              {
                label: "Deslizamientos en pared (Wall Slides)",
                detail: "Espalda y antebrazos apoyados en la pared en forma de «W»; desliza brazos despacio hacia arriba en «Y» manteniendo hombros lejos de las orejas.",
                cue: "10 repeticiones lentas controlando que las costillas no se despeguen."
              },
              {
                label: "Secuencia Y–T–W boca abajo en colchoneta",
                detail: "Con frente apoyada en toalla doblada, eleva suavemente los brazos dibujando letras Y, T y W juntando omóplatos atrás sin encoger el cuello.",
                cue: "2 rondas de 5 repeticiones de cada letra con pausa de 2 s arriba."
              },
              {
                label: "Ajuste instantáneo del entorno",
                detail: "Eleva tu portátil con un soporte o libros firmes + teclado y ratón externos para llevar el borde superior de la pantalla a la altura de tus ojos."
              }
            ]}
            note="Dos minutos de Chin Tuck más elevar tu pantalla 12 cm suelen transformar dolores cervicales de años en pocas semanas."
          />

          <MythVsEvidenceCard
            title="Hacer círculos rápidos forzados con el cuello echando la cabeza atrás"
            mythLabel="Error frecuente"
            myth="Girar el cuello en círculos amplios y rápidos comprimiendo la nuca hacia atrás para «soltar tensiones» al levantarte de la silla."
            consequence="Puede irritar las articulaciones facetarias cervicales posteriores y provocar mareos o pinzamientos en cuellos ya sensibles."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Practicar giros horizontales lentos (como decir «no» despacio dentro de un rango indoloro), inclinaciones laterales suaves y retracciones cervicales (Chin Tuck)."
            explanation="La columna cervical agradece movimientos precisos, lentos y bien alineados, no compresiones bruscas en extensión máxima."
            source="Recomendaciones clínicas de fisioterapia cervical preventiva (NHS / JOSPT)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Pide a alguien (o usa el temporizador de tu cámara) una foto de perfil natural mientras trabajas en tu mesa habitual.",
              "Observa si tu oreja cae muy adelantada respecto a tu hombro y realiza hoy el ajuste de altura de tu monitor o portátil."
            ]}
            solutionText={`Ajuste rápido en menos de 3 minutos:\n• Sube el monitor o portátil 10–15 cm hasta que el tercio superior quede a nivel de tus ojos.\n• Acerca tu silla a la mesa para apoyar antebrazos cómodamente sin estirarte hacia delante.\n• Practica 5 Chin Tucks suaves al iniciar y terminar cada bloque de trabajo.`}
            solutionExplanation="Mejorar tu entorno de trabajo reduce horas diarias de tensión pasiva, multiplicando el resultado de tus ejercicios breves."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-07" accentColor="teal" objective="Alineas cabeza y omóplatos fortaleciendo la cadena dorsal alta." />

          {/* CAP 8 */}
          <h2 id="cadera-y-gluteos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 8. Flexores de cadera y glúteos dormidos: el origen oculto de mucha lumbalgia
          </h2>
          <p>
            Muchos episodios recurrentes de espalda baja cansada tienen su origen anatómico justo debajo de la cintura. El músculo <strong>psoas-ilíaco</strong> nace directamente en las vértebras lumbares y cruza por delante de la cadera hasta el fémur. Tras meses de silla prolongada, estos flexores pierden tolerancia a extenderse mientras los glúteos —aplastados contra el asiento durante ocho horas— pierden activación refleja, fenómeno conocido popularmente como <strong>amnesia glútea</strong>.
          </p>
          <p>
            Cuando te levantas para caminar o estar de pie en una fila, la falta de extensión limpia de cadera y el bajo reclutamiento del glúteo mayor transfieren el trabajo a los erectores lumbares y a los isquiotibiales. Por eso el alivio duradero no llega solo estirando: necesitas <strong>abrir la parte delantera de la cadera con la pelvis controlada</strong> y, justo después, <strong>despertar el glúteo con puentes limpios</strong>.
          </p>
          <p>
            Completar ese dúo con unas transiciones suaves en posición <strong>90/90 en el suelo</strong> nutre la rotación interna y externa de la articulación coxofemoral, quitándole estrés rotacional tanto a tus rodillas como a las vértebras L4–L5.
          </p>

          <ProtocolCard
            title="Dúo restaurador de caderas y glúteos tras la silla (5 minutos)"
            subtitle="Combina apertura controlada del flexor con activación real del glúteo mayor"
            duration="5 minutos"
            intensity="Moderada segura"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Zancada arrodillada con retroversión pélvica",
                detail: "Rodilla trasera sobre un cojín, torso vertical. Antes de avanzar, aprieta suavemente el glúteo de la pierna trasera y bascula la pelvis ligeramente atrás (metiendo sacro).",
                cue: "30–40 segundos por lado respirando lento; bastan pocos centímetros de avance para sentir el estiramiento limpio en la ingle."
              },
              {
                label: "Puente de glúteo con pausa controlada",
                detail: "Tumbado boca arriba con rodillas dobladas y talones cerca de los glúteos, empuja el suelo subiendo la cadera hasta alinear rodilla-cadera-hombro sin arquear la lumbar.",
                cue: "2 series de 12 repeticiones sosteniendo 2–3 segundos arriba sintiendo trabajar los glúteos."
              },
              {
                label: "Transiciones de cadera 90/90 en el suelo",
                detail: "Sentado con pierna delantera y trasera formando ángulos de 90°, gira suavemente las rodillas hacia el lado contrario ayudándote con las manos atrás si hace falta.",
                cue: "6 transiciones lentas por lado dentro de un rango completamente cómodo."
              }
            ]}
            note="Practicar primero la apertura del flexor e inmediatamente después el puente de glúteo fija el nuevo rango con fuerza activa."
          />

          <MythVsEvidenceCard
            title="Arquear la espalda baja hacia atrás al estirar el flexor de cadera en zancada"
            mythLabel="Error frecuente"
            myth="Empujar la cadera muy hacia delante doblando la zona lumbar como un plátano para intentar notar un tirón más intenso."
            consequence="Comprimes las facetas lumbares posteriores sin llegar a estirar realmente la inserción superior del psoas."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Mantener el torso erguido, activar suavemente el abdomen y apretar el glúteo de la pierna trasera antes de deslizar la cadera apenas unos centímetros."
            explanation="Estabilizar la pelvis en retroversión suave aísla exactamente el flexor de cadera y protege por completo las vértebras lumbares."
            source="Biomecánica pélvica aplicada al estiramiento del complejo psoas-ilíaco."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Ejecuta hoy 12 puentes de glúteo lentos con pausa de 2 segundos arriba y presta atención honesta a qué zona trabaja primero: ¿glúteos, parte trasera del muslo o zona lumbar?",
              "Si notas primero isquiotibiales o lumbar, acerca 5 cm los talones a tus glúteos, exhala al subir y detén la subida justo cuando el torso quede recto sin hiperextender."
            ]}
            solutionText={`Ajuste instantáneo para sentir el glúteo limpio:\n• Acerca ligeramente los talones hacia ti y presiona el suelo con toda la planta.\n• Piensa en empujar las rodillas suavemente hacia delante mientras aprietas los glúteos arriba.\n• Nunca subas el pecho ni arquees las costillas: la línea hombro-cadera-rodilla debe quedar recta.`}
            solutionExplanation="Despertar de nuevo la conexión neuromuscular con tus glúteos descarga automáticamente horas de fatiga de la espalda baja."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-08" accentColor="teal" objective="Liberas caderas acortadas y reactivas glúteos tras la silla." />

          {/* CAP 9 */}
          <h2 id="tobillos-bisagra" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-teal-600 shrink-0" /> 9. Tobillos rígidos y bisagra de cadera segura al agacharse a diario
          </h2>
          <p>
            Muchos episodios agudos de lumbalgia no ocurren entrenando en un gimnasio, sino en gestos cotidianos triviales: agacharte en frío a recoger un calcetín, sacar bolsas pesadas del maletero del coche o levantar a un niño con la espalda redondeada y girada a la vez. Automatizar un patrón limpio de <strong>bisagra de cadera</strong> protege tu columna docenas de veces cada día sin pensar.
          </p>
          <p>
            La bisagra consiste en doblar el cuerpo desde las caderas —llevando los glúteos atrás como si quisieras cerrar una puerta con ellos— mientras tu columna mantiene su alineación natural neutra y las piernas hacen el trabajo principal. Acercar siempre el objeto al centro de gravedad de tu cuerpo reduce drásticamente el brazo de palanca que soportan tus vértebras bajas.
          </p>
          <p>
            En esta misma cadena entra un gran olvidado: la <strong>movilidad de tobillo (dorsiflexión)</strong>. Cuando tus tobillos están rígidos por calzado rígido o sedentarismo, las rodillas no pueden avanzar suavemente al agacharte o bajar escaleras, obligando a tu tronco a inclinarse de golpe hacia delante y sobrecargando la espalda baja. Dos minutos de trabajo en pared devuelven fluidez a toda la cadena inferior.
          </p>

          <ProtocolCard
            title="Reeducación de Bisagra de Cadera con palo + Movilidad de Tobillo"
            subtitle="Automatiza el gesto seguro para recoger objetos del suelo sin redondear la lumbar"
            duration="3 minutos"
            intensity="Técnica / Control"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Bisagra de cadera con palo de escoba (3 puntos de contacto)",
                detail: "Sujeta un palo detrás de tu espalda tocando simultáneamente tres puntos: parte trasera de la cabeza, entre los omóplatos y el sacro (pelvis).",
                cue: "Empuja caderas hacia atrás con rodillas levemente desbloqueadas sin perder ninguno de los tres contactos (10 reps)."
              },
              {
                label: "Regla de carga pegada al cuerpo",
                detail: "Al levantar bolsas, cajas o maletas, colócate de frente, acerca el objeto pegado a tus espinillas y gira siempre moviendo los pies, nunca torciendo la cintura."
              },
              {
                label: "Dorsiflexión de tobillo en pared",
                detail: "Pie a 8–10 cm de una pared: lleva la rodilla hacia delante rozando la pared sin que el talón se levante del suelo ni el pie colapse hacia dentro.",
                cue: "10 repeticiones suaves con pausa de 2 s por cada lado."
              }
            ]}
            note="Si al hacer la bisagra el palo se despega del sacro, significa que estás doblando la lumbar en lugar de articular desde la cadera."
          />

          <MythVsEvidenceCard
            title="Girar el tronco mientras levantas bolsas pesadas del maletero o del suelo"
            mythLabel="Error frecuente"
            myth="Inclinarte con la espalda redondeada y, al mismo tiempo, girar la cintura para sacar compras o una caja pesada del coche."
            consequence="La combinación de flexión espinal y torsión bajo carga concentra estrés mecánico elevado sobre los discos intervertebrales."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Acercarte frontalmente a la carga, aplicar bracing suave en bisagra de cadera, pegar el paquete a tu tronco y cambiar de dirección dando un paso con los pies."
            explanation="Mover los pies en lugar de retorcer la cintura y mantener el objeto cerca del cuerpo reduce la carga compresiva lumbar a una fracción."
            source="Principios de higiene postural en manejo manual de cargas (NIOSH / McGill)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Coge un palo de escoba durante 60 segundos y practica 10 bisagras lentas verificando que cabeza, espalda alta y sacro permanecen en contacto con la madera.",
              "Aplica el gesto hoy mismo al recoger tu mochila o bolsa del suelo pegándola cerca de tus piernas."
            ]}
            solutionText={`Cómo notar que la bisagra salió bien:\n• Sentirás tensión elástica en la parte trasera de los muslos (isquiotibiales) y firmeza en glúteos.\n• Tu espalda baja permanecerá completamente tranquila y sin redondearse.\n• Este mismo patrón es la base técnica del peso muerto rumano en fuerza.`}
            solutionExplanation="Aprender la bisagra en casa con un palo de escoba transfiere seguridad tanto a tu vida cotidiana como a cualquier rutina de gimnasio."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-09" accentColor="teal" objective="Automatizas la bisagra de cadera segura en movimientos cotidianos." />

          {/* CAP 10 */}
          <h2 id="estabilidad-lumbar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 10. Estabilidad lumbar activa: los 3 ejercicios protectores (McGill Big 3)
          </h2>
          <p>
            Proteger la zona lumbar a largo plazo no depende de hacer cientos de abdominales rápidos ni de buscar agujetas extremas en el abdomen. La investigación biomecánica del Dr. Stuart McGill demostró que la espalda sana depende sobre todo de la <strong>resistencia muscular isométrica equilibrada</strong> alrededor de toda la cintura —parte delantera, costados y espalda posterior— actuando como un corsé natural que impide micro-movimientos irritantes.
          </p>
          <p>
            El protocolo <strong>McGill Big 3</strong> reúne tres ejercicios de muy baja compresión espinal que cubren los tres planos de estabilidad: el <strong>Curl-up modificado</strong> (pared abdominal anterior sin doblar cuello ni aplastar el arco lumbar), la <strong>Plancha lateral</strong> (oblicuos y cuadrado lumbar) y el <strong>Bird-Dog controlado</strong> (cadena posterior, glúteos y control anti-rotación).
          </p>
          <p>
            Su formato de ejecución también es distinto al habitual: en lugar de aguantar planchas eternas hasta temblar y hundir la cadera, se realizan <strong>pausas breves impecables de 8 a 10 segundos</strong> siguiendo una pirámide descendente (por ejemplo 6–4–2 repeticiones por lado, o 4–2 al comenzar), descansando brevemente entre bloques para mantener una alineación perfecta de principio a fin.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Ejercicio Big 3</th>
                  <th className="px-4 py-3.5 font-bold">Plano que protege</th>
                  <th className="px-4 py-3.5 font-bold">Clave técnica principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">1. Curl-up modificado</td>
                  <td className="px-4 py-3.5 text-slate-700">Pared abdominal anterior (anti-extensión)</td>
                  <td className="px-4 py-3.5 text-slate-600">Una pierna doblada, manos bajo el arco lumbar natural; eleva ligeramente cabeza y hombros en bloque sin doblar el cuello</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">2. Plancha lateral</td>
                  <td className="px-4 py-3.5 text-slate-700">Estabilidad lateral (oblicuos y cuadrado lumbar)</td>
                  <td className="px-4 py-3.5 text-slate-600">Desde rodillas o pies completos, alinea oreja, hombro, cadera y tobillo sin hundir la cintura</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">3. Bird-Dog controlado</td>
                  <td className="px-4 py-3.5 text-slate-700">Cadena posterior y anti-rotación</td>
                  <td className="px-4 py-3.5 text-slate-600">Patea largo hacia atrás sin subir demasiado la pierna; imagina equilibrar un vaso de agua sobre tu espalda baja</td>
                </tr>
              </tbody>
            </table>
          </div>

          <RoutineTimerCard
            title="Temporizador guiado McGill Big 3 (1 ronda completa de técnica limpia)"
            subtitle="Pausas isométricas limpias con respiración nasal fluida — repite 2 a 3 rondas en pirámide 6–4–2"
            accentColor="teal"
            items={[
              {
                name: "Curl-up modificado — Pausa isométrica",
                durationSeconds: 10,
                cue: "Manos bajo el arco lumbar sin aplastarlo; despega ligeramente hombros mirando al techo y respira corto sin tensar cuello."
              },
              {
                name: "Cambio suave a Plancha lateral derecha",
                durationSeconds: 10,
                cue: "Apoya antebrazo justo bajo el hombro derecho; elige rodillas (inicial) o pies completos."
              },
              {
                name: "Plancha lateral derecha — Sostener firme",
                durationSeconds: 10,
                cue: "Empuja cadera arriba formando línea recta lateral sin girar el pecho hacia el suelo."
              },
              {
                name: "Plancha lateral izquierda — Sostener firme",
                durationSeconds: 10,
                cue: "Alinea hombro, cadera y rodilla/tobillo respirando controlado sin encoger el hombro de apoyo."
              },
              {
                name: "Bird-Dog derecho (brazo izq + pierna der)",
                durationSeconds: 10,
                cue: "Extiende el talón lejos atrás con puño suave al frente y pelvis nivelada sin arquear."
              },
              {
                name: "Bird-Dog izquierdo (brazo der + pierna izq)",
                durationSeconds: 10,
                cue: "Mantén la misma calma y estabilidad; evita subir el pie por encima de la línea del glúteo."
              },
              {
                name: "Pausa respiratoria entre series",
                durationSeconds: 20,
                cue: "Descansa relajado antes de la siguiente repetición o siguiente escalón de la pirámide."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Sostener planchas de 3 minutos con la espalda lumbar hundida y temblando"
            mythLabel="Error frecuente"
            myth="Perseguir récords de cronómetro en plancha frontal aguantando hasta el colapso técnico con la pelvis caída y los hombros encogidos."
            consequence="En cuanto la musculatura abdominal se fatiga y pierdes alineación, cargas pasivamente los ligamentos y discos lumbares."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Ejecutar series breves impecables de 8 a 12 segundos en pirámide descendente (6–4–2 o 4–2), priorizando máxima tensión controlada y columna neutra."
            explanation="La resistencia espinal protectora se construye sumando tiempo de calidad técnica limpia, nunca acumulando minutos en postura colapsada."
            source="Dr. Stuart McGill — Low Back Disorders & Back Mechanic."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Completa hoy una pirámide suave de 4–2 repeticiones del McGill Big 3 (sosteniendo 8–10 segundos cada repetición) verificando cero dolor lumbar.",
              "En el Bird-Dog, apoya una botella pequeña o un cojín ligero sobre tu zona baja para comprobar si tu pelvis permanece estable."
            ]}
            solutionText={`Progresión segura para 4 semanas:\n• Semana 1: 4–2 repeticiones de 8 s (plancha lateral sobre rodillas).\n• Semana 2–3: 6–4–2 repeticiones de 8–10 s.\n• Semana 4: 6–4–2 pasando a plancha lateral sobre pies completos cuando las rodillas se sientan muy estables.`}
            solutionExplanation="Esta progresión gradual construye un corsé natural sólido en menos de seis minutos sin irritar la espalda ni el cuello."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Biomecánica de Columna"
            question="¿Qué dos zonas suelen volverse rígidas por estar sentado 8 horas, obligando a tu zona lumbar y cuello a sobrecargarse en compensación?"
            options={[
              "Columna torácica (espalda media) y articulaciones de la cadera",
              "Muñecas y falanges exclusivamente",
              "Rótulas y clavículas únicamente",
              "Solo los músculos abdominales"
            ]}
            correctIndex={0}
            explanation="Cuando cadera y dorso pierden su movilidad natural, la zona lumbar y las cervicales absorben movimiento que no les corresponde."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-10" accentColor="teal" objective="Fortaleces la estabilidad lumbar con los tres patrones protectores." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Hábitos de Oficina y Señales Clínicas</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: ergonomía, caminar, banderas rojas y combinación con fuerza.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="ergonomia-pausas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Clock className="w-8 h-8 text-teal-600 shrink-0" /> 11. Micro-pausas cada 50 minutos y configuración ergonómica práctica
          </h2>
          <p>
            No hace falta gastar mil euros en mobiliario sofisticado para que tu escritorio deje de pasarte factura. Cuatro ajustes sencillos que se completan en cinco minutos —altura de pantalla, cercanía de codos, apoyo firme de pies y posición de teclado— eliminan la inmensa mayoría de las tensiones acumuladas durante una jornada de ocho horas.
          </p>
          <p>
            El segundo ingrediente igual de poderoso son las <strong>micro-pausas activas de 90 segundos cada 50 minutos</strong>. Interrumpir brevemente la quietud restablece la circulación local en músculos posturales, lubrica las articulaciones y descansa la vista (aplicando la regla 20–20–20: mirar a 6 metros durante 20 segundos) sin sacar tu mente del flujo de trabajo.
          </p>
          <p>
            Si trabajas principalmente con ordenador portátil, recuerda que su diseño integrado une pantalla y teclado en una geometría pensada para viajes puntuales, no para ocho horas diarias. Añadir un elevador plegable económico (o una pila firme de libros) junto a un teclado y ratón externos es probablemente la inversión ergonómica más rentable que existe.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Elemento del puesto</th>
                  <th className="px-4 py-3.5 font-bold">Configuración que sobrecarga</th>
                  <th className="px-4 py-3.5 font-bold">Ajuste práctico sin gastar de más</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">Pantalla / Monitor</td>
                  <td className="px-4 py-3.5 text-slate-700">Portátil plano sobre mesa obligando a mirar abajo</td>
                  <td className="px-4 py-3.5 text-teal-800 font-semibold">Borde superior a la altura de tus ojos a ~50–70 cm</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">Codos y hombros</td>
                  <td className="px-4 py-3.5 text-slate-700">Mesa muy alta encogiendo hombros o brazos estirados lejos</td>
                  <td className="px-4 py-3.5 text-teal-800 font-semibold">Codos relajados cerca del torso (~90°–100°) con antebrazos apoyados</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">Caderas y pies</td>
                  <td className="px-4 py-3.5 text-slate-700">Pies colgando o cruzados en tensión horas seguidas</td>
                  <td className="px-4 py-3.5 text-teal-800 font-semibold">Pies apoyados planos (usa caja o reposapiés si subiste la silla)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-slate-900">Pausas de movimiento</td>
                  <td className="px-4 py-3.5 text-slate-700">Bloques de 3 horas continuas sin levantarse</td>
                  <td className="px-4 py-3.5 text-teal-800 font-semibold">90 segundos de pie y movilidad ligera cada 50 minutos</td>
                </tr>
              </tbody>
            </table>
          </div>

          <RoutineTimerCard
            title="Micro-pausa express de oficina (90 segundos de pie)"
            subtitle="Activa circulación, descarga cuello y abre el pecho cada 50 minutos sin sudar ni cambiarte de ropa"
            accentColor="teal"
            items={[
              {
                name: "Retracción cervical (Chin Tuck suave)",
                durationSeconds: 25,
                cue: "De pie mirando al horizonte, desliza la barbilla atrás 6 veces sosteniendo 2 s cada una."
              },
              {
                name: "Apertura torácica con manos tras la nuca",
                durationSeconds: 30,
                cue: "Abre suavemente los codos inhalando hacia el pecho y exhala largo bajando hombros (5 ciclos)."
              },
              {
                name: "Sentadillas lentas + elevación de talones",
                durationSeconds: 35,
                cue: "Haz 8 sentadillas suaves al ritmo cómodo y termina subiendo de puntillas para activar gemelos y circulación."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Trabajar 4 horas seguidas con el portátil sobre la mesa baja o el regazo"
            mythLabel="Error frecuente"
            myth="Usar el portátil directamente sobre el escritorio o en el sofá durante toda la semana sin elevar la pantalla ni conectar teclado externo."
            consequence="Mantiene las vértebras cervicales flexionadas 30–45 grados durante miles de horas al año, multiplicando la fatiga de nuca y hombros."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Elevar el portátil a la línea visual con un soporte plegable o libros estables y teclear con teclado y ratón externos manteniendo codos cerca del cuerpo."
            explanation="Corregir el ángulo de mirada reduce inmediatamente la carga mecánica cervical sin exigir esfuerzo consciente continuo."
            source="Guías ergonómicas de estaciones de trabajo con pantallas (OSHA / INSST)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Ajusta primero la altura de tu silla pensando en que tus codos queden relajados al nivel del teclado, y usa una caja firme bajo los pies si quedan ligeramente altos.",
              "Prueba ahora mismo el temporizador de micro-pausa de 90 segundos al terminar de leer este capítulo."
            ]}
            solutionText={`Orden correcto de ajuste en 2 minutos:\n1. Altura de silla → codos relajados a 90–100° sin encoger hombros.\n2. Apoyo de pies → planos en suelo o reposapiés.\n3. Altura de monitor → borde superior al nivel de tus ojos.\n4. Teclado y ratón → cerca del borde para no estirar los brazos hacia delante.`}
            solutionExplanation="Alinear primero codos y mirada evita el fallo común de ajustar la silla solo por el suelo y acabar con los hombros encogidos todo el día."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-11" accentColor="teal" objective="Configuras tu estación de trabajo y activas micro-pausas sostenibles." />

          {/* CAP 12 */}
          <h2 id="caminar-descompresion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 12. Caminar como bálsamo vertebral y ritmo mínimo semanal de pasos
          </h2>
          <p>
            Si hubiera que elegir una única herramienta gratuita y respaldada para calmar espaldas cargadas por oficina, sería <strong>caminar a paso vivo con braceo natural</strong>. Los discos intervertebrales carecen de vasos sanguíneos directos en la edad adulta; se nutren e hidratan por difusión mediante ciclos suaves de compresión y descarga rítmica, exactamente el bombeo hidráulico que genera caminar con soltura durante 15 a 25 minutos.
          </p>
          <p>
            Al caminar a un ritmo ligero y firme —algo más ágil que pasear mirando escaparates—, tus glúteos vuelven a activarse en cada zancada y el balanceo natural de los brazos induce una micro-rotación opuesta entre pelvis y caja torácica que descomprime los tejidos lumbares sin sobrecargarlos. Incluso varios ensayos clínicos recientes muestran que caminar de forma regular reduce de manera significativa las recaídas de lumbalgia inespecífica.
          </p>
          <p>
            No hace falta buscar dos horas libres imposibles: dividir la caminata en dos o tres bloques sencillos —diez minutos después de comer y quince minutos al cerrar el ordenador como ritual de transición laboral— suma fácilmente entre 2,500 y 3,500 pasos diarios extra que agradecen a la vez tu columna, tu digestión y tu descanso nocturno.
          </p>

          <ProtocolCard
            title="Cómo sumar +3,000 pasos descompresivos sin robar horas al día"
            subtitle="Pequeños bloques de marcha ágil integrados en tu rutina habitual"
            duration="2 bloques de 10–15 min"
            intensity="Paso vivo natural"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Ritual post-almuerzo (10–12 minutos)",
                detail: "Sal a dar una vuelta a paso ligero tras comer: corta la tarde sedentaria, ayuda a la glucosa postprandial y reactiva glúteos."
              },
              {
                label: "Llamadas de audio en movimiento",
                detail: "Cualquier llamada de 10–15 minutos sin necesidad de pantalla se convierte en un bloque natural de descarga vertebral."
              },
              {
                label: "Paseo de cierre de jornada (15 minutos sin móvil)",
                detail: "Guarda el teléfono en el bolsillo, mira al horizonte y deja que ambos brazos se balanceen con soltura desde los hombros.",
                cue: "Evita caminar lento mirando mensajes: perderías el braceo que libera tu espalda dorsal."
              }
            ]}
            note="Apuntar a 7,000–8,500 pasos diarios sostenidos en la semana ya aporta gran parte del beneficio preventivo vertebral y cardiovascular."
          />

          <MythVsEvidenceCard
            title="Caminar 30 minutos encorvado leyendo mensajes en el teléfono"
            mythLabel="Error frecuente"
            myth="Salir a pasear sujetando el móvil delante del pecho con ambos brazos bloqueados y el cuello flexionado hacia abajo todo el recorrido."
            consequence="Anulas la rotación torácica natural y el braceo libre mientras mantienes exactamente la misma tensión cervical que tenías frente al ordenador."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Guardar el teléfono en el bolsillo (o escuchar audio con auriculares), mantener la mirada lejos en el horizonte y caminar a paso vivo con brazos sueltos."
            explanation="El balanceo libre de los brazos coordina una contrarrotación suave del tronco que nutre discos lumbares y relaja hombros."
            source="Ensayo WalkBack (The Lancet, 2024) sobre caminata regular y prevención de recurrencia de lumbalgia."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Elige dos momentos fijos de tu día laboral para insertar 10–15 minutos de caminata ligera sin mirar pantallas.",
              "En tu próximo paseo, acelera ligeramente el ritmo durante cinco minutos y nota cómo aumenta naturalmente el balanceo de tus brazos."
            ]}
            solutionText={`Combinación muy fácil de sostener:\n• 10 minutos justo después de comer.\n• 15 minutos al cerrar el portátil por la tarde (marca el final real de la jornada).\nTotal: ~2,500 pasos extra diarios y 25 minutos de descarga espinal sin apuntarte a nada.`}
            solutionExplanation="Usar la caminata como frontera entre trabajo y vida personal cuida tanto la espalda como la desconexión mental."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-12" accentColor="teal" objective="Integras caminatas descompresivas en tu rutina diaria." />

          {/* CAP 13 */}
          <h2 id="banderas-rojas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 13. Cuándo progresar cargas vs señales rojas para detenerte e ir al médico
          </h2>
          <p>
            Uno de los miedos más frecuentes al empezar a moverse tras meses de rigidez es no saber qué sensaciones son seguras y cuáles exigen frenar. Sentir trabajo muscular suave, calor local o una tirantez moderada (≤ 3/10) que mejora a medida que entras en calor forma parte normal de la adaptación física. En cambio, un pinchazo articular agudo que empeora en cada repetición te indica que debes acortar el rango o cambiar a una variante más amable.
          </p>
          <p>
            Por encima de esas molestias mecánicas leves existen las <strong>Banderas Rojas Clínicas (Red Flags)</strong>: síntomas que indican posible afectación neurológica, radicular o sistémica y que <strong>siempre</strong> requieren detener los ejercicios por cuenta propia y acudir a evaluación médica o de fisioterapia. Entre ellas figuran el dolor eléctrico irradiado hacia pierna o brazo, hormigueo o pérdida de sensibilidad, debilidad muscular nueva (como dificultad para levantar la punta del pie), dolor nocturno constante que no cede al descansar, aparición tras un golpe o caída, fiebre asociada o alteración de esfínteres (urgencia médica inmediata).
          </p>
          <p>
            Conocer esta frontera clara aporta tranquilidad en ambos sentidos: te protege evitando agravar un problema clínico y, cuando tus síntomas son solo rigidez muscular habitual sin banderas rojas, te da confianza para moverte con suavidad en lugar de quedarte inmovilizado en cama.
          </p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm text-left border-collapse">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Nivel del semáforo</th>
                  <th className="px-4 py-3.5 font-bold">Cómo se percibe</th>
                  <th className="px-4 py-3.5 font-bold">Conducta recomendada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3.5 font-bold text-emerald-700">Verde — Normal / Adaptación (0–3/10)</td>
                  <td className="px-4 py-3.5 text-slate-700">Tensión muscular simétrica suave, fatiga controlada que cede al terminar</td>
                  <td className="px-4 py-3.5 text-slate-600">Continuar controlado y progresar gradualmente</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-amber-700">Ámbar — Precaución articular (4–5/10)</td>
                  <td className="px-4 py-3.5 text-slate-700">Pinzamiento localizado que aumenta al repetir el mismo ángulo</td>
                  <td className="px-4 py-3.5 text-slate-600">Acortar amplitud, bajar carga o sustituir por variante indolora</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-bold text-rose-700">Rojo — Bandera Roja Clínica (≥ 6/10 o neurológico)</td>
                  <td className="px-4 py-3.5 text-slate-700">Dolor eléctrico irradiado a extremidad, hormigueo, pérdida de fuerza, trauma o dolor nocturno persistente</td>
                  <td className="px-4 py-3.5 text-slate-600">Detener ejercicios de inmediato y acudir a evaluación médica o de fisioterapia</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Intentar 'soltar' una ciática o dolor irradiado con estiramientos agresivos"
            mythLabel="Error frecuente"
            myth="Tirar fuerte del pie para estirar isquiotibiales o aplicarse masajes muy profundos cuando baja un calambre o dolor eléctrico por la pierna."
            consequence="Un nervio irritado responde peor cuando se le aplica tracción mecánica brusca, prolongando la inflamación radicular durante semanas."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Evitar tensar un nervio irritado, mantener únicamente posturas o caminatas muy suaves que no disparen la irradiación y acudir a valoración médica o fisioterapéutica individualizada."
            explanation="Ante irritación nerviosa el objetivo inicial es calmar el tejido sensibilizado bajo guía profesional, no forzar amplitudes."
            source="Guías clínicas NICE y OMS para el manejo de lumbalgia y radiculopatía."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Repasa y memoriza las tres categorías principales de Bandera Roja que exigen detener el autoentrenamiento.",
              "Aplica la regla del semáforo (Verde 0–3 / Ámbar 4–5 / Rojo ≥ 6 o irradiado) en tu próxima rutina para regular amplitudes sin miedo ni excesos."
            ]}
            solutionText={`Resumen rápido de Banderas Rojas que nunca se ignoran:\n1. Dolor irradiado o eléctrico hacia pierna o brazo.\n2. Hormigueo, acorchamiento o pérdida de sensibilidad.\n3. Debilidad muscular nueva, traumatismo reciente o alteración de esfínteres (acudir a urgencias).\nAnte cualquiera de estas señales, la valoración clínica siempre va primero.`}
            solutionExplanation="Saber distinguir claramente qué es seguro y qué requiere médico te da criterio responsable para cuidar tu espalda toda la vida."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-13" accentColor="teal" objective="Distingues fatiga muscular normal de señales clínicas que requieren valoración." />

          {/* CAP 14 */}
          <h2 id="integracion-fuerza" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-teal-600 shrink-0" /> 14. Integración con entrenamiento de fuerza y descanso nocturno reparador
          </h2>
          <p>
            La movilidad y el entrenamiento de fuerza no son mundos separados: son dos caras de la misma moneda. La movilidad abre la puerta a un rango articular cómodo y libre de rigidez, mientras que el <strong>entrenamiento de fuerza progresivo</strong> (remos, sentadillas controladas, peso muerto rumano, paseos cargados) fortalece músculos, tendones y huesos dentro de ese recorrido para que el cambio sea permanente.
          </p>
          <p>
            En la práctica, una manera excelente de unir ambos mundos sin duplicar el tiempo semanal es usar un bloque compacto de seis minutos de esta guía —Gato-Camello, Libro abierto, Puente de glúteo y Bird-Dog— como tu <strong>calentamiento articular previo a tus sesiones de fuerza</strong>. Entras a levantar con caderas despiertas, columna torácica libre y faja media activada.
          </p>
          <p>
            El tercer pilar silencioso ocurre mientras duermes: durante siete a ocho horas nocturnas tus discos intervertebrales se rehidratan y tus tejidos musculares se reparan. Cuidar la alineación en la cama —evitando dormir boca abajo con el cuello torcido en rotación máxima y usando una almohada acorde a tu postura— suma miles de horas al año de descarga real sin ningún esfuerzo extra.
          </p>

          <ProtocolCard
            title="Puente entre movilidad, fuerza y descanso nocturno alineado"
            subtitle="Integra 6 minutos de movilidad como calentamiento previo y ajusta tu postura de sueño"
            duration="6 min pre-entreno + higiene nocturna"
            intensity="Activación suave"
            accentColor="teal"
            interactive={true}
            steps={[
              {
                label: "Calentamiento articular de 6 minutos antes de fuerza",
                detail: "Gato-Camello (6 ciclos lentos) → Libro abierto (6/lado) → Puente de glúteo (12 reps) → Bird-Dog (4/lado con pausa 6 s).",
                cue: "Prepara exactamente las zonas más rígidas tras la silla antes de tocar mancuernas o barra."
              },
              {
                label: "Consolida rangos con fuerza básica 2–3 veces/semana",
                detail: "Prioriza remos, sentadillas controladas, peso muerto rumano ligero y paseos del granjero con bajadas de 2–3 segundos."
              },
              {
                label: "Alineación al dormir de lado",
                detail: "Usa una almohada que rellene el hueco exacto entre hombro y oreja (cuello horizontal) y prueba colocar un cojín fino entre las rodillas para evitar torsión pélvica."
              },
              {
                label: "Alineación al dormir boca arriba",
                detail: "Almohada de altura moderada que no empuje la barbilla al pecho; si sientes tensión lumbar al acostarte, un cojín bajo las rodillas relaja el psoas."
              }
            ]}
            note="Dormir 7–8 horas bien alineado multiplica la recuperación tanto de tus sesiones de movilidad como de tu entrenamiento de fuerza."
          />

          <MythVsEvidenceCard
            title="Dormir boca abajo con almohada gruesa manteniendo el cuello torcido 8 horas"
            mythLabel="Error frecuente"
            myth="Acostarse boca abajo cada noche con la cabeza girada al límite hacia un lado sobre una almohada alta."
            consequence="Somete a las vértebras cervicales y a la zona lumbar a una rotación y extensión mantenidas durante horas, provocando despertares con rigidez de nuca."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Transicionar gradualmente a dormir de lado con almohada de grosor adecuado (y cojín fino entre rodillas) o boca arriba con soporte cervical neutro."
            explanation="Mantener cabeza, cuello y pelvis alineados durante el sueño elimina micro-tensiones nocturnas acumuladas y permite despertar más descansado."
            source="Higiene postural del descanso y alineación cervico-lumbar."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Si sueles dormir de lado, prueba durante cinco noches colocar una almohada delgada o cojín entre tus rodillas y observa cómo amanece tu espalda baja.",
              "Utiliza la secuencia de 6 minutos (Gato-Camello + Libro abierto + Puente + Bird-Dog) como inicio de tu próximo entrenamiento de fuerza."
            ]}
            solutionText={`Por qué funciona el cojín entre rodillas:\n• Al dormir de lado sin apoyo, la pierna superior cae hacia delante arrastrando la cadera y torciendo suavemente la zona lumbar durante horas.\n• El cojín nivela ambas caderas y mantiene neutra la columna lumbo-pélvica toda la noche.`}
            solutionExplanation="Pequeños ajustes sostenidos siete horas cada noche generan un alivio acumulativo enorme a lo largo del año."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Hábitos y Prevención"
            question="¿Qué señal te indica que debes DETENER los ejercicios caseros y consultar a un médico o fisioterapeuta antes de seguir?"
            options={[
              "Dolor eléctrico irradiado hacia brazo o pierna, hormigueo o pérdida de fuerza muscular",
              "Sentir ligero esfuerzo en los glúteos durante un puente de cadera",
              "Sudar tras caminar 25 minutos a paso ligero",
              "Escuchar un leve chasquido indoloro al girar los hombros"
            ]}
            correctIndex={0}
            explanation="Cualquier síntoma neurológico irradiado o pérdida de fuerza es bandera roja que exige diagnóstico profesional."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-14" accentColor="teal" objective="Unes movilidad, fuerza progresiva y descanso alineado." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Rutina Sostenible</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 rutinas completas listas para mañana, oficina y suelo.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="rutina-invencible" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-teal-600 shrink-0" /> 15. Adherencia realista: diseñar tu rutina mínima invencible de 10 minutos
          </h2>
          <p>
            El secreto de una espalda cómoda y resistente no reside en hacer sesiones épicas de una hora el fin de semana cuando ya llevas días con contracturas, sino en construir una <strong>dosis mínima diaria de 8 a 10 minutos</strong> que puedas sostener casi en piloto automático. La fisiología articular premia mucho más la frecuencia suave repetida cinco o seis días por semana que los esfuerzos intensos esporádicos.
          </p>
          <p>
            La técnica más fiable para consolidar este hábito es el <strong>anclaje de hábitos (habit stacking)</strong>: une tu rutina a una acción que ya realizas todos los días sin falta. Por ejemplo: «Inmediatamente después de cerrar la tapa del portátil a las 18:00, extiendo la esterilla durante 10 minutos antes de mirar el teléfono» o «Justo mientras se enfría el café de la mañana, hago mis 6 minutos de despertar vertebral».
          </p>
          <p>
            Y para las semanas inevitables de viajes, entregas urgentes o cansancio extremo, define de antemano tu <strong>versión mínima de emergencia de 3 minutos</strong> (descarga con piernas en silla, 6 ciclos de Gato-Camello y 5 Chin Tucks). Mantener vivo el hábito con tres minutos impide romper la cadena y hace facilísimo retomar los diez minutos completos en cuanto pase la tormenta.
          </p>

          <RoutineTimerCard
            title="Reseteo completo post-escritorio guiado (10 minutos exactos)"
            subtitle="Tu rutina diaria todo-terreno al terminar la jornada laboral para liberar cuello, dorso, caderas y lumbar"
            accentColor="teal"
            items={[
              {
                name: "1. Respiración 360° de descarga",
                durationSeconds: 90,
                cue: "Tumbado boca arriba con piernas sobre silla o rodillas dobladas: inhala 4 s hacia costillas bajas, exhala lento 6 s."
              },
              {
                name: "2. Gato-Camello suave en cuadrupedia",
                durationSeconds: 60,
                cue: "6–8 ciclos muy lentos redondeando y extendiendo suavemente la espalda dentro de un rango indoloro."
              },
              {
                name: "3. Rotación en libro abierto (60 s por lado)",
                durationSeconds: 120,
                cue: "Rodilla superior fija sobre un cojín; abre el pecho exhalando despacio y cambia de lado al minuto."
              },
              {
                name: "4. Zancada arrodillada de cadera (50 s por lado)",
                durationSeconds: 100,
                cue: "Torso vertical, aprieta glúteo trasero y bascula pelvis suave sin arquear la espalda baja."
              },
              {
                name: "5. Puente de glúteo con pausa arriba",
                durationSeconds: 90,
                cue: "15 repeticiones lentas pausando 2 s arriba con costillas abajo y glúteos firmes."
              },
              {
                name: "6. Extensión torácica apoyando codos en silla",
                durationSeconds: 80,
                cue: "8 repeticiones lentas bajando el pecho al exhalar para liberar zona dorsal y hombros."
              },
              {
                name: "7. Bird-Dog estable alterno",
                durationSeconds: 60,
                cue: "3 repeticiones de 8–10 s por lado pateando largo atrás con pelvis completamente nivelada."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Abandonar por completo la movilidad en semanas ocupadas porque 'no tengo 45 minutos'"
            mythLabel="Error frecuente"
            myth="Caer en la mentalidad de todo o nada: si no hay tiempo para una clase completa de 45 minutos, pasar tres semanas seguidas sin hacer nada."
            consequence="Tres semanas de picos laborales con cero movimiento reactivan rigideces, contracturas y dolor, obligándote a empezar de cero una y otra vez."
            evidenceLabel="Práctica basada en evidencia"
            evidence="Activar automáticamente tu protocolo mínimo de emergencia de 3 minutos en días caóticos y retomar los 10 minutos habituales en cuanto el horario respire."
            explanation="Proteger la continuidad del hábito con una dosis breve mantiene lubricadas las articulaciones y consolida tu identidad activa."
            source="Ciencia de formación de hábitos y dosis mínima efectiva en prevención musculoesquelética."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Completa esta frase hoy mismo: «Justo después de ____________, haré mi rutina de 10 minutos en ____________».",
              "Deja tu esterilla visible y a mano junto a ese lugar durante esta primera semana para reducir la fricción de inicio casi a cero."
            ]}
            solutionText={`Ejemplo de diseño ambiental efectivo:\n• Disparador fijo: cerrar el ordenador al terminar la jornada laboral.\n• Lugar exacto: alfombra o esterilla enrollada a la vista en el salón.\n• Plan B de emergencia (3 min): 6 ciclos de Gato-Camello + 5 Chin Tucks + 10 min de caminata sin móvil.`}
            solutionExplanation="Hacer visible el recordatorio y acortar el arranque hace que la constancia dependa de tu entorno, no de tener ganas cada tarde."
          />

          <QuickCheckQuiz
            title="Comprobación Final — Movilidad Sostenible"
            question="Para proteger la salud de espalda en un trabajo de oficina a largo plazo, ¿qué enfoque resulta más efectivo?"
            options={[
              "Rutina diaria breve (8-10 minutos) combinada con micro-pausas activas cada ~50 minutos y caminatas regulares",
              "Una única sesión extrema de 90 minutos el domingo permaneciendo rígido toda la semana",
              "Comprar un corrector postural rígido sin fortalecer musculatura ni levantarse",
              "Evitar cualquier ejercicio físico de fuerza para siempre"
            ]}
            correctIndex={0}
            explanation="La frecuencia y variedad suave cotidiana vence siempre a los esfuerzos aislados esporádicos."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-15" accentColor="teal" objective="Consolidas una rutina realista, adaptable y duradera para tu espalda." />

          {/* SECCIÓN 6 RUTINAS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-teal-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-teal-600 shrink-0" /> 6 Rutinas Guiadas Listas para Practicar y Copiar
          </h2>
          <p className="text-slate-600 mb-8">
            Copia estas seis rutinas limpias en tu aplicación de notas o recordatorios para tener siempre a mano la secuencia exacta según el momento del día.
          </p>

          <EditorialTemplateCard
            title="1. Despertar vertebral suave matinal (6 minutos)"
            category="Mañana • Sin material"
            accentColor="teal"
            template={`CUÁNDO: Al levantarte (espera 10–15 min antes de flexiones profundas si amaneces rígido)

1. Respiración 360° tumbado boca arriba: 6 respiraciones nasales lentas (4 s inhalar / 6 s exhalar)
2. Gato-Camello lento en cuadrupedia: 8 ciclos suaves sin forzar extremos
3. Rotación en libro abierto tumbado de lado: 6 repeticiones por lado fijando rodilla superior
4. Puente de glúteo controlado: 12 repeticiones con pausa de 2 segundos arriba`}
            usageTip="Perfecta para quitar la rigidez matinal sin cansarte; hazla a ritmo pausado acompañando cada movimiento con tu exhalación."
          />

          <EditorialTemplateCard
            title="2. Micro-pausa express de pie en oficina (90 segundos)"
            category="Oficina • Cada 50 min"
            accentColor="teal"
            template={`CUÁNDO: Al finalizar cada bloque de 50 minutos de trabajo concentrado

1. Retracción cervical suave (Chin Tuck): 6 repeticiones × 2 segundos mirando al horizonte
2. Manos tras la nuca abriendo el pecho: 5 respiraciones profundas sin arquear la lumbar
3. Sentadilla suave al aire + elevación de talones: 8 repeticiones fluidas
4. Regla visual 20-20-20: mira por la ventana a un punto lejano durante 20 segundos`}
            usageTip="Puedes realizarla con ropa de oficina normal; enlázala al momento de levantarte a rellenar tu vaso de agua."
          />

          <EditorialTemplateCard
            title="3. Reseteo post-escritorio completo (10 minutos)"
            category="Tarde • Esterilla + Silla"
            accentColor="teal"
            template={`CUÁNDO: Nada más cerrar el ordenador al terminar la jornada laboral

1. Respiración 360° con piernas apoyadas sobre una silla: 8 ciclos lentos (90 s)
2. Zancada arrodillada con activación de glúteo y retroversión pélvica: 40 segundos por lado
3. Cadera 90/90 transiciones suaves en el suelo: 6 por lado
4. Extensión torácica apoyando codos en silla: 8 repeticiones lentas exhalando al bajar
5. Bird-Dog con pausa controlada de 6–8 segundos: 6 repeticiones por lado`}
            usageTip="También puedes seguir esta misma secuencia con el temporizador guiado de 10 minutos incluido en el Capítulo 15."
          />

          <EditorialTemplateCard
            title="4. Bloque cuello y hombros sin carga lumbar (5 minutos)"
            category="Cervical y Escápulas"
            accentColor="teal"
            template={`CUÁNDO: Días de muchas reuniones en pantalla o sensación de trapecios cargados

1. Deslizamiento de antebrazos en pared (Wall Slides): 10 repeticiones lentas manteniendo costillas abajo
2. Secuencia Y–T–W tumbado boca abajo sin pesas: 2 rondas de 6 repeticiones de cada letra (pausa 2 s)
3. Giros horizontales cervicales indoloros («decir no» lento): 5 suaves hacia cada lado
4. Cierre: 4 exhalaciones largas dejando caer hombros lejos de las orejas`}
            usageTip="Si sientes que el trapecio superior se tensa al subir los brazos en la pared, acorta ligeramente el recorrido hasta ganar control."
          />

          <EditorialTemplateCard
            title="5. Estabilidad Central McGill Big 3 (6 minutos)"
            category="Resistencia Lumbar • 3–5 días/sem"
            accentColor="teal"
            template={`FORMATO: Pirámide descendente 6 – 4 – 2 repeticiones (8–10 s cada pausa | 20 s descanso entre bloques)
PRINCIPIANTES: Comenzar con pirámide 4 – 2 y plancha lateral sobre rodillas

• Ejercicio 1 — Curl-up modificado: manos bajo arco lumbar natural, una pierna extendida y otra doblada
• Ejercicio 2 — Plancha lateral (ambos lados): cuerpo en línea recta sin hundir la cadera
• Ejercicio 3 — Bird-Dog controlado (ambos lados): patear largo atrás con pelvis completamente nivelada`}
            usageTip="Nunca busques fatiga extrema ni temblores; detén cada repetición antes de perder la alineación neutra de tu columna."
          />

          <EditorialTemplateCard
            title="6. Protocolo mínimo de emergencia (3 minutos en días caóticos)"
            category="Continuidad • Días de poco tiempo"
            accentColor="teal"
            template={`CUÁNDO: Viajes, entregas urgentes o días donde sientes que no tienes tiempo para nada

1. Descarga tumbado boca arriba con piernas sobre una silla + 8 respiraciones 360° (90 s)
2. Gato-Camello muy lento en cuadrupedia: 6 ciclos indoloros (60 s)
3. Retracción cervical (Chin Tuck) de pie: 5 repeticiones suaves (30 s)
+ Bonus cuando puedas: 15 minutos de caminata ligera sin mirar el móvil al cerrar el día`}
            usageTip="Esta micro-rutina evita abandonar en semanas difíciles y protege la continuidad de tu hábito todo el año."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> Glosario de Movilidad y Salud Postural (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="teal" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-teal-600 shrink-0" /> Preguntas Frecuentes sobre Movilidad y Espalda
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-teal-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y lecturas recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.who.int/es/news-room/fact-sheets/detail/physical-activity" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-teal-700 hover:underline font-medium">Organización Mundial de la Salud (OMS) — Directrices sobre actividad física y comportamiento sedentario <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.backfitpro.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-teal-700 hover:underline font-medium">BackFitPro (Dr. Stuart McGill) — Investigación sobre estabilidad lumbar preventiva <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.nhs.uk/live-well/exercise/back-pain-exercises/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-teal-700 hover:underline font-medium">NHS Live Well — Ejercicios suaves orientados al cuidado de espalda <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Quieres programar bloques de 50 minutos con micro-pausas activas en tu escritorio?</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-teal-600 hover:bg-teal-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Temporizador Pomodoro
              </Link>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026-12-07" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="movilidad-salud-espalda" />

          <div className="bg-teal-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Consolida tu Movilidad con Fuerza Progresiva
              </h2>
              <p className="text-teal-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Complementa estos hábitos posturales entrenando fuerza básica protectora o profundizando en nuestro artículo sobre cómo revertir 8 horas sentado en 10 minutos al día.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/entrenamiento-fuerza" className="no-underline bg-white text-teal-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-50 transition-all shadow-lg flex items-center gap-2">
                  Entrenamiento de Fuerza <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/articulos/sedentarismo-escritorio-espalda-como-revertirlo-10-minutos" className="no-underline bg-teal-700 text-white border border-teal-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-800 transition-all shadow-lg flex items-center gap-2">
                  Artículo: Revertir Sedentarismo <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
