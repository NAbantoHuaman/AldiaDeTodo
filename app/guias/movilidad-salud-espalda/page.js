import Link from 'next/link';
import Image from 'next/image';
import {
  Activity, ChevronLeft, BookOpen, Heart, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Rocket, ExternalLink, Clock, CheckCircle2, Sparkles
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
            <strong>Introducción:</strong> Pasar jornadas enteras en una silla encadena tres adaptaciones previsibles: flexores de cadera acortados, glúteos inhibidos por compresión continua y columna dorsal redondeada para acercar la vista al monitor. El resultado suele sentirse en forma de rigidez lumbar o carga cervical al final del día.
          </p>
          <CodeBlock
            code={`// Mapa causa-efecto habitual del sedentarismo de escritorio:
// 1. Caderas en flexión fija 90° -> Psoas tenso + Glúteo poco reclutado
// 2. Dorso encorvado frente pantalla -> Columna torácica rígida
// 3. Cabeza adelantada compensando vista -> Tensión suboccipital y cuello`}
            language="text"
            title="cadena_sedentaria.txt"
          />
          <CodeBlock
            code={`// Principio clave: solo estirar lumbares doloridas suele aliviar 20 minutos, pero no corrige el origen.
// Combina siempre: (A) movilidad en torácica + caderas y (B) activación en glúteo + faja media.`}
            language="text"
            title="ecuacion_equilibrio.txt"
          />
          <MistakeCard
            title="Estirar con fuerza tocando los pies cuando notas tensión lumbar tras estar sentado"
            language="text"
            wrongCode={`Forzar rebotes intentando tocar el suelo apenas sientes la zona baja cargada`}
            errorText="Muchas lumbalgias sienten tirantez por fatiga protectora; doblar de golpe irrita tejidos fatigados."
            fixedCode={`// Prefiere descargar tumbado boca arriba con pantorrillas sobre una silla y respirar profundo 3 min`}
            explanation="Descarga pasiva suave más activación de cadera alivia sin irritar discos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={["Anota qué tres partes de tu cuerpo sientes más rígidas a las 18:00 tras un día normal frente al ordenador."]}
            solutionCode={`// Patrón clásico reportado: nuca/trapecio superior, entre los omóplatos y zona lumbar baja al levantarse.`}
            language="text"
            solutionExplanation="Identificar tus focos personales guía qué bloques practicarás en tus pausas."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-01" accentColor="teal" objective="Entiendes por qué la rigidez nace de adaptaciones en cadena y no de un músculo aislado." />

          {/* CAP 2 */}
          <h2 id="flexibilidad-vs-movilidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 2. Flexibilidad pasiva frente a movilidad articular activa con control
          </h2>
          <p>
            <strong>Introducción:</strong> Poder abrir las piernas apoyado en el suelo es <em>flexibilidad pasiva</em>; poder levantar y controlar esa misma articulación con fuerza propia en todo su recorrido es <strong>movilidad activa</strong>, que es exactamente lo que protege tus articulaciones en la vida real.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Criterio</th>
                  <th className="px-4 py-3 font-bold">Flexibilidad Pasiva</th>
                  <th className="px-4 py-3 font-bold">Movilidad Articular Activa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cómo se logra</td>
                  <td className="px-4 py-3 text-slate-700">Gravedad, banda o empuje relajado</td>
                  <td className="px-4 py-3 text-slate-600">Contracción consciente en el límite seguro</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Transferencia diaria</td>
                  <td className="px-4 py-3 text-slate-700">Moderada si no va unida a fuerza</td>
                  <td className="px-4 py-3 text-slate-600">Alta: protege cargas y gestos imprevistos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Ejemplo práctico</td>
                  <td className="px-4 py-3 text-slate-700">Llevar rodilla al pecho jalando con manos</td>
                  <td className="px-4 py-3 text-slate-600">Elevar rodilla arriba sosteniendo 3s sin manos</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Regla de oro en rangos nuevos:
// Fuerza > Amplitud sin control. Trabaja rangos donde puedas respirar normal y contraer suave.`}
            language="text"
            title="principio_control_activo.txt"
          />
          <CodeBlock
            code={`// Secuencia de 2 minutos:
// 1) Estirar suave 30s sin dolor -> 2) Activar activamente el músculo opuesto 10s en ese extremo`}
            language="text"
            title="estirar_y_activar.txt"
          />
          <MistakeCard
            title="Buscar sensación de dolor intenso al estirar creyendo que 'si duele, estira más'"
            language="text"
            wrongCode={`Aguantar dolor punzante 9/10 conteniendo la respiración`}
            errorText="El sistema nervioso activa reflejo miotático protector y tensa todavía más el músculo al soltar."
            fixedCode={`// Mantén incomodidad moderada 4/10 mientras inhalas y exhalas lento por la nariz`}
            explanation="La relajación respiratoria envía señal de seguridad para ceder rango real."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={["Tumbado boca arriba, abraza una rodilla al pecho, suelta las manos e intenta sostener la rodilla exactamente ahí 5 segundos usando tu cadera."]}
            solutionCode={`// Notarás la brecha real entre tu rango pasivo (con manos) y tu movilidad activa (sin manos).`}
            language="text"
            solutionExplanation="Entrenar esa zona final fortalece tus articulaciones donde suelen aparecer lesiones."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-02" accentColor="teal" objective="Distingues movilidad activa útil frente a estiramientos pasivos sin control." />

          {/* CAP 3 */}
          <h2 id="mitos-postura" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-teal-600 shrink-0" /> 3. Mitos de la postura perfecta: tu mejor postura siempre es la siguiente
          </h2>
          <p>
            <strong>Introducción:</strong> Intentar sentarse tieso a 90 grados militares durante cuatro horas seguidas fatiga la musculatura erectora tanto como encorvarse por completo. La ergonomía actual coincide: el cuerpo necesita <strong>variabilidad postural</strong> y movimiento frecuente, no estatuas rígidas.
          </p>
          <CodeBlock
            code={`// Rotación saludable de posturas durante una mañana de oficina de 3 horas:
// 09:00-09:45 -> Sentado apoyando espalda completa en respaldo
// 09:45-09:50 -> Caminar 2 min + extensión suave de brazos arriba
// 09:50-10:25 -> De pie (si tienes atril) o sentado más erguido con pies planos`}
            language="text"
            title="variabilidad_horaria.txt"
          />
          <CodeBlock
            code={`// Cuidado con correctores pasivos rígidos de hombros usados todo el día:
// Pueden sustituir el trabajo natural de tu musculatura dorsal debilitándola más a medio plazo.`}
            language="text"
            title="fajas_vs_musculo.txt"
          />
          <MistakeCard
            title="Culpar a una ligera asimetría postural de todos tus dolores cotidianos"
            language="text"
            wrongCode={`Obsesionarse frente al espejo buscando hombros milimétricamente iguales`}
            errorText="La variabilidad anatómica normal rara vez causa dolor por sí sola; el sedentarismo, estrés y falta de descanso pesan mucho más."
            fixedCode={`// Enfócate en tolerancia de carga, pausas activas y sueño suficiente`}
            explanation="Construir capacidad muscular da mucha más libertad que perseguir simetrías estéticas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={["Pon hoy una alarma silenciosa cada 50 minutos simplemente para cambiar de posición o levantarte por agua."]}
            solutionCode={`// Meta: cero bloques continuos de más de 60 minutos clavado en la misma posición.`}
            language="text"
            solutionExplanation="Romper la continuidad estática es la intervención con mejor retorno preventivo."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-03" accentColor="teal" objective="Sustituyes la postura estática rígida por variabilidad frecuente." />

          {/* CAP 4 */}
          <h2 id="respiracion-core" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-teal-600 shrink-0" /> 4. Respiración diafragmática y presión intraabdominal para descomprimir lumbares
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando estás estresado o tecleando rápido sueles respirar corto con el pecho y los hombros elevados, sobrecargando cuello y trapecios. Reaprender la expansión lateral de las costillas bajas estabiliza la faja lumbar de forma natural.
          </p>
          <CodeBlock
            code={`// Protocolo respiración 360 grados (tumbado rodillas flexionadas, 2 minutos):
// 1. Pon manos en los costados de tus costillas inferiores
// 2. Inhala por nariz 4 segundos sintiendo empujar las manos hacia los lados y espalda contra el suelo
// 3. Exhala lento por boca o nariz 6 segundos bajando costillas sin tensar hombros`}
            language="text"
            title="respiracion_360.txt"
          />
          <CodeBlock
            code={`// Aplicación al levantar algo pesado (ej. garrafa o maleta):
// Inhala suave hacia el cinturón abdominal -> activa suavemente como si esperaras un toque -> levanta con piernas`}
            language="text"
            title="bracing_suave.txt"
          />
          <MistakeCard
            title="Elevar los hombros hacia las orejas en cada inhalación sentado"
            language="text"
            wrongCode={`Respiración clavicular superficial 20 veces por minuto`}
            errorText="Mantiene en contracción constante escalenos y trapecio superior generando dolor cervical tensional."
            fixedCode={`// Realiza 6 exhalaciones lentas antes de retomar reuniones o bloques profundos`}
            explanation="Alargar la exhalación calma tanto tono cervical como sistema nervioso simpático."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={["Pon una mano en el pecho y otra en los laterales del abdomen durante 5 respiraciones sentado. ¿Cuál se mueve primero?"]}
            solutionCode={`// Meta gradual: lograr expansión baja y lateral suave antes de que suba la parte superior del pecho.`}
            language="text"
            solutionExplanation="Recuperar el movimiento natural del diafragma alivia tensión lumbar y dorsal alta."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-04" accentColor="teal" objective="Estabilizas tu zona media con respiración 360 grados sin tensar cuello." />

          {/* CAP 5 */}
          <h2 id="autoevaluacion-rangos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-teal-600 shrink-0" /> 5. Autoevaluación sencilla de rangos en 5 minutos sin material
          </h2>
          <p>
            <strong>Introducción:</strong> Medir tres movimientos básicos hoy te da una foto clara de tus prioridades para las siguientes seis semanas y permite comprobar avances reales sin adivinar.
          </p>
          <CodeBlock
            code={`// Mini test casero (sin forzar dolor ni competir):
// Test A (Torácica/Hombro): pegado a pared (talones 10cm delante), subir brazos en V sin despegar lumbar
// Test B (Tobillo): rodilla toca pared manteniendo talón apoyado a 8-10 cm de distancia
// Test C (Resistencia lumbar): cuánto aguantas cómodamente en Bird-Dog limpio por lado (meta 30s)`}
            language="text"
            title="autoevaluacion_5min.txt"
          />
          <CodeBlock
            code={`// Registra fecha y resultado en una nota simple:
// Hoy: Pared V = arqueo medio | Tobillo = 6cm | Bird-Dog = tiembla a 15s -> Prioridad clara`}
            language="text"
            title="registro_inicial.txt"
          />
          <MistakeCard
            title="Forzar la zona lumbar despegándola de la pared para aparentar que tus brazos llegan arriba"
            language="text"
            wrongCode={`Arquear exageradamente las costillas para tocar la pared con las muñecas`}
            errorText="Esconde rigidez real de hombros y espalda dorsal engañándote en el progreso."
            fixedCode={`// Fija suavemente costillas y abdomen contra la pared; evalúa solo hasta dónde suben sin arquear`}
            explanation="Evaluar con honestidad evita entrenar compensaciones."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={["Ejecuta el Test A (deslizamiento de brazos en pared) hoy y observa si se arquea tu espalda baja al llegar a 120 grados."]}
            solutionCode={`// Si las costillas se disparan hacia delante, tu foco prioritario está en extensión torácica (Capítulo 6).`}
            language="text"
            solutionExplanation="Los test rápidos orientan exactamente qué capítulos repetir más días a la semana."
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
            <strong>Introducción:</strong> Cuando la zona media dorsal se queda bloqueada en cifosis de escritorio, cada vez que miras hacia arriba o levantas el brazo el esfuerzo extra recae sobre cervicales o lumbar. Devolverle extensión y rotación alivia dos zonas vecinas a la vez.
          </p>
          <CodeBlock
            code={`// Combo torácico de 3 minutos en casa:
// 1. Extensión apoyando codos en silla/banco (bajar pecho exhalando): 8 reps lentas con pausa 3s
// 2. Rotación en libro abierto tumbado de lado (rodilla superior pegada): 8 reps por lado`}
            language="text"
            title="bloque_toracico.txt"
          />
          <CodeBlock
            code={`// Variación sentado en pausa de oficina:
// Manos tras la nuca -> abre codos atrás inhalando suave sin sacar abdomen -> 5 repeticiones`}
            language="text"
            title="extension_silla.txt"
          />
          <MistakeCard
            title="Despegar la rodilla superior del suelo al hacer rotaciones en libro abierto"
            language="text"
            wrongCode={`Dejar girar las piernas acompañando el brazo para tocar el suelo atrás`}
            errorText="Convierte el ejercicio en giro lumbar barato en lugar de rotar la espalda media."
            fixedCode={`// Apoya la rodilla superior sobre un cojín o bloque fijo presionándola suavemente abajo`}
            explanation="Fijar la pelvis obliga a que la rotación ocurra exactamente en las vértebras torácicas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={["Realiza 6 rotaciones en libro abierto por cada lado exhalando al abrir el brazo hacia atrás."]}
            solutionCode={`// Notarás mejora inmediata al volver a girar el cuello y alzar brazos sin tirones en trapecio.`}
            language="text"
            solutionExplanation="Una dorsalgia o cuello cargado suele agradecer más trabajo torácico que masajes locales repetidos."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-06" accentColor="teal" objective="Recuperas rotación y extensión dorsal descargando cuello y lumbar." />

          {/* CAP 7 */}
          <h2 id="escapulas-cervical" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 7. Escápulas saludables y cuello anteriorizado (cuello de texto)
          </h2>
          <p>
            <strong>Introducción:</strong> Por cada par de centímetros que adelantas la cabeza respecto a los hombros mirando el portátil o teléfono, se multiplica el trabajo de los extensores cervicales. Activar la musculatura interescapular y practicar retracción cervical suave restaura el equilibrio.
          </p>
          <CodeBlock
            code={`// Chin Tuck (retracción cervical suave) + Wall Angels (ángeles en pared):
// Chin Tuck: sentado erguido, desliza horizontalmente barbilla hacia atrás (sin bajarla al pecho) 8 x 3s
// Y-T-W tumbado boca abajo en colchoneta: eleva brazos dibujando letras Y, T y W activando omóplatos`}
            language="text"
            title="cervical_escapulas.txt"
          />
          <CodeBlock
            code={`// Regla rápida de pantalla:
// Sube el portátil con soporte o libros + teclado externo para no inclinar el cuello hacia abajo horas`}
            language="text"
            title="altura_pantalla.txt"
          />
          <MistakeCard
            title="Hacer círculos rápidos forzados con el cuello echando la cabeza totalmente hacia atrás"
            language="text"
            wrongCode={`Rotaciones cervicales amplias con compresión rápida trasera`}
            errorText="Puede irritar facetas cervicales posteriores en personas ya tensas o con desgaste."
            fixedCode={`// Haz giros horizontales suaves (decir "no" lento) e inclinaciones controladas sin forzar atrás`}
            explanation="El cuello prefiere movimientos suaves, precisos y alineación sin tirones."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={["Mide con un colega o foto de perfil si tu oreja queda muy por delante de tu hombro al trabajar sentado."]}
            solutionCode={`// Eleva pantalla 10-15 cm y acerca silla a la mesa para apoyar antebrazos sin encorvarte.`}
            language="text"
            solutionExplanation="Corregir el entorno multiplica el efecto de 5 minutos diarios de ejercicios."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-07" accentColor="teal" objective="Alineas cabeza y omóplatos fortaleciendo la cadena dorsal alta." />

          {/* CAP 8 */}
          <h2 id="cadera-y-gluteos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 8. Flexores de cadera y glúteos dormidos: el origen oculto de mucha lumbalgia
          </h2>
          <p>
            <strong>Introducción:</strong> El psoas nace directamente de las vértebras lumbares. Cuando pasa horas acortado y los glúteos quedan apagados, tu zona baja sufre tensión continua al caminar o mantenerte de pie en una fila.
          </p>
          <CodeBlock
            code={`// Dúo restaurador tras la jornada de silla:
// 1. Zancada arrodillada (Couch Stretch suave): aprieta glúteo de la pierna trasera y bascula pelvis atrás (30s/lado)
// 2. Puente de glúteo a dos o una pierna: empuja talones sin arquear lumbar arriba (2 series de 12 x 2s pausa)`}
            language="text"
            title="psoas_y_gluteos.txt"
          />
          <CodeBlock
            code={`// Extra 90/90 para rotación interna y externa de cadera en el suelo:
// Pierna delantera a 90° y trasera a 90°; transiciona lento lado a lado 6 veces por lado`}
            language="text"
            title="cadera_90_90.txt"
          />
          <MistakeCard
            title="Arquear la zona lumbar hacia atrás al estirar el flexor de cadera en zancada"
            language="text"
            wrongCode={`Empujar cadera adelante doblando la espalda como banana para sentir más tirón`}
            errorText="Pinzas las vértebras lumbares sin estirar de verdad el origen del psoas."
            fixedCode={`// Mantén torso vertical, aprieta abdomen y glúteo trasero primero: bastarán 3 centímetros para sentirlo limpio`}
            explanation="Alinear la pelvis con retroversión suave multiplica la eficacia sin molestias bajas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={["Ejecuta 12 puentes de glúteo sintiendo dónde trabaja más: ¿glúteos, parte trasera del muslo o zona lumbar?"]}
            solutionCode={`// Si tira primero el muslo o la lumbar, acerca ligeramente talones al glúteo y empuja sin exagerar el arco arriba.`}
            language="text"
            solutionExplanation="Despertar el reclutamiento glúteo quita trabajo excesivo a la espalda baja."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-08" accentColor="teal" objective="Liberas caderas acortadas y reactivas glúteos tras la silla." />

          {/* CAP 9 */}
          <h2 id="tobillos-bisagra" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-teal-600 shrink-0" /> 9. Tobillos rígidos y bisagra de cadera segura al agacharse a diario
          </h2>
          <p>
            <strong>Introducción:</strong> Muchos tirones agudos no pasan entrenando cargas grandes en gimnasio, sino recogiendo un calcetín o sacando las compras del coche con espalda redondeada en frío. Aprender el gesto automático de <strong>bisagra de cadera</strong> protege tu columna todo el día.
          </p>
          <CodeBlock
            code={`// Práctica de Bisagra de Cadera con palo de escoba en casa (1 minuto):
// Palo pegado en 3 puntos detrás: cabeza + entre omóplatos + sacro
// Empuja caderas atrás doblando mínimo rodillas manteniendo esos 3 contactos pegados (10 reps)`}
            language="text"
            title="bisagra_con_palo.txt"
          />
          <CodeBlock
            code={`// Movilidad de tobillo en pared: pie a 8 cm de la pared -> toca con rodilla sin levantar talón -> 10 reps/lado`}
            language="text"
            title="dorsiflexion_tobillo.txt"
          />
          <MistakeCard
            title="Girar el tronco mientras levantas algo pesado del suelo o del maletero"
            language="text"
            wrongCode={`Flexión + rotación brusca combinada cargando bolsas del supermercado`}
            errorText="La combinación de flexión con torsión bajo carga concentra estrés en los anillos del disco."
            fixedCode={`// Acércate primero frontalmente a la carga, bloquea abdomen en bisagra y gira moviendo los pies`}
            explanation="Mover los pies para cambiar de dirección ahorra esfuerzos innecesarios a la columna."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={["Practica hoy recoger tu mochila o bolsa del suelo usando bisagra limpia y pegando el objeto cerca del centro de gravedad."]}
            solutionCode={`// Acercar la carga al cuerpo reduce drásticamente el brazo de palanca sobre la zona L4-L5.`}
            language="text"
            solutionExplanation="La física básica de palancas explica por qué pegar los paquetes protege la espalda."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-09" accentColor="teal" objective="Automatizas la bisagra de cadera segura en movimientos cotidianos." />

          {/* CAP 10 */}
          <h2 id="estabilidad-lumbar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 10. Estabilidad lumbar activa: los 3 ejercicios protectores (McGill Big 3)
          </h2>
          <p>
            <strong>Introducción:</strong> Construir un corsé muscular natural alrededor de la zona baja requiere más resistencia estable que fuerza explosiva. El protocolo <strong>McGill Big 3</strong> trabaja parte frontal, lateral y posterior sin someter la columna a movimientos irritantes.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Ejercicio Big 3</th>
                  <th className="px-4 py-3 font-bold">Zona estabilizada</th>
                  <th className="px-4 py-3 font-bold">Clave de ejecución limpia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Curl-up modificado</td>
                  <td className="px-4 py-3 text-slate-700">Pared abdominal anterior</td>
                  <td className="px-4 py-3 text-slate-600">Manos bajo arco lumbar sin aplastar ni tirar del cuello</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Plancha lateral</td>
                  <td className="px-4 py-3 text-slate-700">Oblicuos y cuadrado lumbar</td>
                  <td className="px-4 py-3 text-slate-600">Línea recta rodilla/tobillo-cadera-hombro sin hundirse</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Bird-Dog</td>
                  <td className="px-4 py-3 text-slate-700">Cadena posterior y glúteo</td>
                  <td className="px-4 py-3 text-slate-600">Patear atrás largo manteniendo pelvis totalmente nivelada</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Ejercicio</th>
                  <th className="px-4 py-3 font-bold">Plano que protege</th>
                  <th className="px-4 py-3 font-bold">Clave técnica principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Curl-up modificado</td>
                  <td className="px-4 py-3 text-slate-700">Estabilidad anterior (anti-extensión)</td>
                  <td className="px-4 py-3 text-slate-600">Manos bajo arco lumbar natural sin doblar cuello</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Plancha lateral</td>
                  <td className="px-4 py-3 text-slate-700">Estabilidad lateral y cuadrado lumbar</td>
                  <td className="px-4 py-3 text-slate-600">Alinear oreja, hombro, cadera y tobillo sin hundirse</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Bird-Dog controlado</td>
                  <td className="px-4 py-3 text-slate-700">Cadena posterior y anti-rotación</td>
                  <td className="px-4 py-3 text-slate-600">Extender lejos sin elevar de más pierna ni arquear lumbar</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Protocolo pirámide descendente (sostener cada repetición 8 segundos con respiración controlada):
// 1. Curl-up modificado (una pierna extendida, manos bajo arco lumbar): 6-4-2 reps
// 2. Plancha lateral (rodillas o pies completos, cuerpo alineado): 6-4-2 reps por lado
// 3. Bird-Dog (brazo y pierna opuestos extendidos sin arquear espalda): 6-4-2 reps por lado`}
            language="text"
            title="mcgill_big_three.txt"
          />
          <CodeBlock
            code={`// Clave técnica en Bird-Dog:
// Imagina equilibrar un vaso de agua sobre tu zona baja; patea hacia atrás largo sin subir la pierna muy alto.`}
            language="text"
            title="detalle_bird_dog.txt"
          />
          <MistakeCard
            title="Sostener planchas abdominales de 3 minutos con la zona lumbar hundida y temblando"
            language="text"
            wrongCode={`Aguantar hasta el colapso técnico persiguiendo récords de cronómetro`}
            errorText="Una vez pierdes alineación pélvica cargas pasivamente ligamentos lumbares."
            fixedCode={`// Haz series cortas perfectas de 8-12 segundos descansando 3s entre repeticiones`}
            explanation="Calidad técnica limpia supera en seguridad a mantener minutos en mala postura."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={["Ejecuta una ronda reducida de 4-2 repeticiones del Big 3 hoy verificando cero dolor lumbar."]}
            solutionCode={`// Tardarás menos de 5 minutos y sentirás activación firme alrededor de toda la cintura sin cargar el cuello.`}
            language="text"
            solutionExplanation="La progresión piramidal permite sumar volumen seguro sin fatigar la técnica."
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
            <strong>Introducción:</strong> Ajustar tu puesto en cinco minutos reduce la carga acumulada todo el año: pies apoyados, borde superior de pantalla a altura de ojos, codos cerca del cuerpo sin estirar brazos lejos y pausas de 90 segundos cada bloque de foco.
          </p>
          <CodeBlock
            code={`// Checklist escritorio en 4 ajustes sin gastar dinero innecesario:
// 1. Pantalla: borde superior al nivel de tus ojos (usa soporte/libros en laptop)
// 2. Codos: ~90°-100° pegados cerca del torso (teclado y ratón externos si usas portátil)
// 3. Caderas y pies: pies apoyados planos y rodillas ligeramente más bajas o igual que cadera
// 4. Descanso ocular + pausa física: regla 20-20-20 + ponerse de pie 90s cada 50 min`}
            language="text"
            title="ergonomia_escritorio.txt"
          />
          <MistakeCard
            title="Trabajar 4 horas seguidas con el portátil sobre el regazo o mirando hacia abajo en mesa baja"
            language="text"
            wrongCode={`Portátil directo en escritorio sin elevar pantalla durante jornadas enteras`}
            errorText="Mantiene cuello flexionado 30-45 grados multiplicando tensión cervical."
            fixedCode={`// Un elevador plegable y teclado básico transforman tu ergonomía por un coste mínimo`}
            explanation="El portátil nació para movilidad puntual, no como puesto fijo sin elevar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={["Comprueba hoy la distancia entre tu silla y la mesa y si puedes apoyar ambos antebrazos relajados sin encoger hombros."]}
            solutionCode={`// Ajusta altura de silla pensando primero en codos relajados; si tus pies quedan algo altos usa un reposapiés o caja firme.`}
            language="text"
            solutionExplanation="Alinear codos y ojos primero marca la altura real de trabajo."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-11" accentColor="teal" objective="Configuras tu estación de trabajo y activas micro-pausas sostenibles." />

          {/* CAP 12 */}
          <h2 id="caminar-descompresion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600 shrink-0" /> 12. Caminar como bálsamo vertebral y ritmo mínimo semanal de pasos
          </h2>
          <p>
            <strong>Introducción:</strong> Caminar a ritmo ligero pero firme durante 15-25 minutos después del trabajo —con brazos sueltos balanceándose de forma natural y sin mirar el teléfono todo el trayecto— realiza una suave irrigación hidráulica de los discos espinales sin sobrecargar articulaciones.
          </p>
          <CodeBlock
            code={`// Estrategia fácil para sumar +3,000 pasos diarios sin "sacar horas extra":
// - Llamadas de audio caminando por el pasillo o parque cercano (10-15 min)
// - Paseo corto de 15 minutos después de comer para digestión y descarga dorsal`}
            language="text"
            title="estrategia_caminar.txt"
          />
          <MistakeCard
            title="Caminar encorvado leyendo mensajes en el teléfono con los brazos rígidos adelante"
            language="text"
            wrongCode={`Paseo de 30 min mirando el móvil con cuello doblado y sin balanceo de brazos`}
            errorText="Pierdes exactamente la rotación dorsal natural y la relajación de hombros del paseo."
            fixedCode={`// Guarda el móvil en bolsillo o escucha pódcast con la mirada en el horizonte`}
            explanation="El braceo natural acompaña una rotación dorsal suave que alivia la espalda baja."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={["Elige 2 bloques fijos diarios de 10 minutos para caminar ligero sin pantallas."]}
            solutionCode={`// Ejemplo: 10 min tras el almuerzo + 15 min al cerrar el ordenador como ritual de transición laboral.`}
            language="text"
            solutionExplanation="Caminar funciona a la vez como desconexión mental y alivio vertebral."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-12" accentColor="teal" objective="Integras caminatas descompresivas en tu rutina diaria." />

          {/* CAP 13 */}
          <h2 id="banderas-rojas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 13. Cuándo progresar cargas vs señales rojas para detenerte e ir al médico
          </h2>
          <p>
            <strong>Introducción:</strong> Sentir trabajo muscular suave o leve estiramiento forma parte del progreso; experimentar dolor agudo punzante o síntomas nerviosos nunca lo es. Saber distinguir ambas sensaciones es tu mejor filtro de seguridad.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Tipo de señal</th>
                  <th className="px-4 py-3 font-bold">Cómo se percibe</th>
                  <th className="px-4 py-3 font-bold">Conducta recomendada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Normal / Adaptación</td>
                  <td className="px-4 py-3 text-slate-700">Tensión muscular simétrica leve, fatiga 3/10 al trabajar</td>
                  <td className="px-4 py-3 text-slate-600">Continuar controlado y progresar gradualmente</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Precaución articular</td>
                  <td className="px-4 py-3 text-slate-700">Pinzamiento localizado que aumenta en cada repetición</td>
                  <td className="px-4 py-3 text-slate-600">Acortar rango o cambiar de variante indolora</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Bandera Roja Clínica</td>
                  <td className="px-4 py-3 text-slate-700">Hormigueo a brazo/pierna, pérdida fuerza, dolor nocturno o tras trauma</td>
                  <td className="px-4 py-3 text-slate-600">Detener ejercicios y acudir a evaluación médica/fisioterapia</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Regla del semáforo durante ejercicios preventivos:
// Verde (0-3/10 molestia muscular suave que mejora al calentar): sigue normal
// Ámbar (4-5/10 localizado): reduce amplitud / carga
// Rojo (>= 6/10, punzante o irradiado): parar y consultar especialista`}
            language="text"
            title="regla_semaforo_dolor.txt"
          />
          <MistakeCard
            title="Intentar 'romper' una ciática o dolor irradiado con masajes fuertes o estiramientos agresivos"
            language="text"
            wrongCode={`Tirar fuerte del pie para estirar isquiotibiales cuando baja dolor eléctrico por la pierna`}
            errorText="Un nervio irritado empeora cuando se le aplica tensión mecánica brusca."
            fixedCode={`// Evita tensar nervios irritados; busca valoración profesional clínica individualizada`}
            explanation="Ante irritación radicular el manejo debe guiarlo un médico o fisioterapeuta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={["Memoriza los tres síntomas de Bandera Roja que siempre exigen parada preventiva."]}
            solutionCode={`// 1) Dolor irradiado / calambre a extremidad, 2) Hormigueo o pérdida de sensibilidad, 3) Debilidad muscular nueva o alteración esfínteres (urgencia médica).`}
            language="text"
            solutionExplanation="Tener claro cuándo consultar te permite entrenar el resto de días sin miedos infundados."
          />
          <ChapterCompleteButton guideSlug="movilidad-salud-espalda" chapterId="mov-13" accentColor="teal" objective="Distingues fatiga muscular normal de señales clínicas que requieren valoración." />

          {/* CAP 14 */}
          <h2 id="integracion-fuerza" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-teal-600 shrink-0" /> 14. Integración con entrenamiento de fuerza y descanso nocturno reparador
          </h2>
          <p>
            <strong>Introducción:</strong> La movilidad abre la puerta al rango de movimiento y el <strong>entrenamiento de fuerza básico</strong> fija esa mejora fortaleciendo tendones y erectores espinales. Acompáñalo con buena higiene de sueño para que los tejidos se reparen cada noche.
          </p>
          <CodeBlock
            code={`// Usar tu rutina de movilidad (6 min) como calentamiento RAMP previo a fuerza:
// Cat-Camel (6 reps) -> Libro abierto (6/lado) -> Puente glúteo (10) -> Bird-Dog (4/lado)`}
            language="text"
            title="calentamiento_previo_fuerza.txt"
          />
          <MistakeCard
            title="Dormir boca abajo con almohada gruesa girando el cuello 8 horas"
            language="text"
            wrongCode={`Posición boca abajo con cuello torcido en rotación máxima toda la noche`}
            errorText="Despiertas con rigidez suboccipital y dolor cervical recurrente sin relación con el colchón."
            fixedCode={`// Prioriza dormir de lado con almohada que llene hueco entre oreja y colchón (y cojín fino entre rodillas)`}
            explanation="Un cojín entre las rodillas al dormir de lado evita la torsión nocturna de la pelvis."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={["Prueba esta semana colocar una almohada fina entre tus rodillas si duermes de lado y observa cómo amanece tu zona lumbar."]}
            solutionCode={`// Reduce caída de la pierna superior e iguala alineación lumbo-pélvica durante 7-8 horas.`}
            language="text"
            solutionExplanation="Pequeños ajustes nocturnos suman miles de horas de descarga articular al año."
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
            <strong>Introducción:</strong> El secreto de una espalda agradecida no está en sesiones épicas aisladas cuando ya duele, sino en asociar 8-10 minutos automáticos a un disparador diario fijo —como justo después de prepararte el café o inmediatamente al apagar el ordenador por la tarde.
          </p>
          <CodeBlock
            code={`// Hábito anclado (Habit Stacking):
// "Después de cerrar la tapa del portátil a las 18:00, extiendo la esterilla 8 minutos antes de mirar el teléfono."`}
            language="text"
            title="anclaje_habito.txt"
          />
          <MistakeCard
            title="Abandonar por completo la movilidad las semanas de mucho trabajo porque 'no tengo 45 minutos'"
            language="text"
            wrongCode={`Todo o nada: 45 min completos o cero minutos`}
            errorText="Pasar 3 semanas de pico laboral sin moverte dispara otra vez las contracturas."
            fixedCode={`// Activa tu versión mínima de emergencia: 3 minutos (Cat-Camel + Zancada + Chin Tuck)`}
            explanation="Mantener vivo el hilo con 3 minutos en semanas caóticas evita volver a empezar de cero."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={["Elige ahora mismo la hora fija y el lugar exacto donde dejarás enrollada una esterilla visible esta semana."]}
            solutionCode={`// Dejar la esterilla a la vista cerca del escritorio reduce la fricción de inicio casi a cero.`}
            language="text"
            solutionExplanation="El diseño del entorno facilita la constancia mucho más que la motivación pasajera."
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
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-8 border-b-2 border-teal-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-teal-600 shrink-0" /> 6 Rutinas Guiadas Listas para Practicar
          </h2>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">1. Despertar vertebral suave matinal (6 minutos)</h3>
            <CodeBlock
              code={`1. Respiración 360° tumbado: 6 respiraciones lentas
2. Gato-Camello lento: 8 ciclos indoloros
3. Rotación libro abierto: 6 por lado
4. Puente de glúteo: 12 reps con pausa 2s`}
              language="text"
              title="proyecto_1_rutina_matinal.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">2. Micro-pausa express de pie en oficina (90 segundos)</h3>
            <CodeBlock
              code={`1. Chin Tuck suave: 6 repeticiones x 2s
2. Manos tras nuca abriendo pecho suavemente: 5 respiraciones
3. Sentadilla al aire controlada + elevación de talones: 8 repeticiones`}
              language="text"
              title="proyecto_2_micropausa_90s.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">3. Reseteo post-escritorio de 10 minutos</h3>
            <CodeBlock
              code={`1. Zancada arrodillada con activación de glúteo: 40s por lado
2. Cadera 90/90 transiciones suaves: 6 por lado
3. Extensión torácica apoyando codos en silla: 8 repeticiones
4. Bird-Dog con pausa de 6 segundos: 6 por lado`}
              language="text"
              title="proyecto_3_reseteo_10min.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">4. Bloque cuello y hombros sin carga lumbar</h3>
            <CodeBlock
              code={`1. Deslizamiento de antebrazos en pared (Wall Slides): 10 reps lentas
2. Y-T-W tumbado boca abajo sin pesas: 2 rondas de 6 letras cada una
3. Giros horizontales cervicales indoloros: 5 suaves a cada lado`}
              language="text"
              title="proyecto_4_cuello_escapulas.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">5. Estabilidad Central McGill Big 3</h3>
            <CodeBlock
              code={`Pirámide 6 - 4 - 2 repeticiones (8s cada pausa, 3s descanso entre series):
- Curl-up modificado (respetando arco neutro)
- Plancha lateral ambos lados
- Bird-Dog ambos lados`}
              language="text"
              title="proyecto_5_estabilidad_big3.txt"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">6. Protocolo mínimo de emergencia (3 minutos en días caóticos)</h3>
            <CodeBlock
              code={`1. Descarga tumbado con piernas sobre silla + 8 respiraciones 360°
2. 6 ciclos lentos Gato-Camello
3. 15 minutos caminata sin móvil al cerrar el día`}
              language="text"
              title="proyecto_6_emergencia_3min.txt"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> Glosario de Movilidad y Salud Postural (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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
