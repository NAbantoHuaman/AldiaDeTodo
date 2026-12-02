import Link from 'next/link';
import Image from 'next/image';
import {
  Dumbbell, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Activity, Zap,
  HelpCircle, ArrowRight, Shield, Layers, Heart, Search, Wrench
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Entrenamiento de Fuerza: Fisiología, Hipertrofia, Técnica y Longevidad (2026)",
  description: "Guía práctica en 12 capítulos sobre entrenamiento de fuerza basado en evidencia: fisiología muscular, hipertrofia, sobrecarga progresiva, biomecánica, calentamiento RAMP, RPE/RIR, periodización, nutrición proteica, sarcopenia, recuperación, suplementación y salud articular.",
  openGraph: {
    title: "Entrenamiento de Fuerza: Fisiología, Hipertrofia, Técnica y Longevidad (2026)",
    description: "Manual claro y realista para ganar fuerza, masa muscular y salud articular con progresión sostenible a cualquier edad.",
    url: "https://aldiadetodo.com/guias/entrenamiento-fuerza",
    type: "article",
    images: [{ url: '/images/guias/fuerza.png' }]
  },
  alternates: { canonical: '/guias/entrenamiento-fuerza' },
};

export default function GuiaFuerza() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Entrenamiento de Fuerza: Fisiología, Hipertrofia, Técnica y Longevidad (2026)',
    description: 'Manual completo de entrenamiento de fuerza en 12 capítulos sobre fisiología, sobrecarga progresiva, biomecánica, periodización, nutrición, recuperación, evidencia en suplementos y tendones.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/entrenamiento-fuerza',
  };

  const chapters = [
    { id: "01", label: "Fisiología y Rol Endocrino", href: "#physiology" },
    { id: "02", label: "Hipertrofia y Tensión Mecánica", href: "#hypertrophy" },
    { id: "03", label: "Sobrecarga Progresiva Real", href: "#overload" },
    { id: "04", label: "Biomecánica y Rango Completo", href: "#biomechanics" },
    { id: "05", label: "Estructura de Sesión (RAMP)", href: "#session" },
    { id: "06", label: "Variables: RPE, RIR y Volumen", href: "#variables" },
    { id: "07", label: "Periodización Sostenible", href: "#periodization" },
    { id: "08", label: "Nutrición y Síntesis Proteica", href: "#nutrition" },
    { id: "09", label: "Fuerza Contra la Sarcopenia", href: "#longevity" },
    { id: "10", label: "Recuperación, Sueño y Descarga", href: "#recovery" },
    { id: "11", label: "Suplementos Según Evidencia", href: "#supps" },
    { id: "12", label: "Salud Articular y Tendones", href: "#joints" },
  ];

  const faqs = [
    {
      q: "¿Cuántos días a la semana necesita entrenar alguien para progresar en fuerza y salud?",
      a: "Las guías de la OMS y el ACSM recomiendan al menos 2 sesiones semanales de fortalecimiento muscular trabajando todos los grupos principales. Con 3 días semanales bien estructurados (rutina cuerpo completo) o 4 días (torso/pierna) la inmensa mayoría de personas no competidoras logra excelentes ganancias de fuerza y masa muscular."
    },
    {
      q: "¿Es obligatorio llegar al fallo muscular en todas las series?",
      a: "No. Terminar la mayoría de series dejando entre 1 y 3 repeticiones en recámara (RIR 1–3) produce un estímulo muy similar para hipertrofia y fuerza con mucha menor fatiga del sistema nervioso y menor desgaste articular. Reserva llegar al fallo ocasional para ejercicios aislados seguros al final de la sesión."
    },
    {
      q: "¿Las mujeres ganan demasiado volumen muscular rápidamente si entrenan pesado?",
      a: "No. Construir músculo requiere meses y años de estímulo progresivo, descanso y superávit o mantenimiento proteico adecuado. En mujeres, el entrenamiento de fuerza con cargas desafiantes mejora densidad mineral ósea, postura, sensibilidad a la insulina y firmeza muscular."
    },
    {
      q: "¿Sirve entrenar fuerza pasada los 50 o 60 años?",
      a: "Es precisamente cuando mayor impacto funcional aporta. El tejido muscular y los tendones responden a la tensión mecánica a cualquier edad si la progresión empieza con técnica controlada, rangos cómodos y aumentos graduales de carga."
    },
    {
      q: "¿Cuál es la diferencia práctica entre dolor muscular normal (agujetas) y lesión?",
      a: "Las agujetas (DOMS) aparecen de forma difusa y bilateral 24–48 horas después de un estímulo nuevo y ceden al calentar. Un dolor agudo, punzante, unilateral en un tendón o articulación que empeora durante las series es señal clara de parar ese movimiento y consultar si persiste."
    },
    {
      q: "¿Qué suplemento tiene realmente respaldo sólido para entrenamiento de fuerza?",
      a: "La creatina monohidrato es el suplemento ergogénico con mayor volumen de ensayos clínicos que avalan seguridad y ligera mejora en rendimiento repetido de alta intensidad y recuperación, seguida de proteína en polvo solo cuando no llegas a tu objetivo diario mediante alimentos convencionales."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-teal-50 to-white py-24 border-b border-teal-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-700 hover:text-teal-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-teal-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-teal-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-teal-200 rotate-3 border-4 border-white">
              <Dumbbell className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Entrenamiento de <span className="text-teal-600">Fuerza</span> Inteligente
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Activity className="w-4 h-4 text-teal-500" /> Salud y Rendimiento (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-teal-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Entrenamiento de Fuerza Metabólico" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/fuerza.png" alt="Entrenamiento de Fuerza" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <div className="not-prose mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <strong>Aviso informativo:</strong> Esta guía tiene fines educativos sobre fisiología y planificación deportiva. No sustituye la valoración de un médico, fisioterapeuta o profesional de la salud, especialmente si padeces lesiones previas, patologías cardiovasculares o condiciones metabólicas crónicas.
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-teal-500 pl-8 bg-teal-50 py-8 rounded-r-3xl pr-6">
            El entrenamiento de fuerza es una de las inversiones más rentables para la salud metabólica y la independencia física a largo plazo: mejora densidad ósea, sensibilidad a la insulina y estabilidad articular cuando se progresa con técnica y paciencia.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Durante décadas se asoció levantar pesas únicamente al culturismo competitivo o al levantamiento olímpico. Hoy la evidencia clínica sitúa el trabajo de fuerza como pilar transversal de salud preventiva recomendado por las principales organizaciones sanitarias. En esta guía de 12 capítulos traducimos fisiología, biomecánica y programación semanal en reglas prácticas aplicables tanto en gimnasio como en casa.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-teal-400" /> Currículo de Entrenamiento de Fuerza (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-teal-500/30">
                    <span className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-teal-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="physiology" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-teal-600" /> 1. Fisiología Muscular y Salud Metabólica
          </h2>
          <p>
            El músculo esquelético es mucho más que un tejido mecánico para mover cargas: representa el principal reservorio corporal para captar glucosa de la sangre tras las comidas (mediante transportadores GLUT4 activados por la contracción incluso con independencia parcial de la insulina) y actúa como órgano endocrino liberando mioquinas con efecto antiinflamatorio sistémico.
          </p>
          <p>
            Cada vez que sometes tus fibras a resistencia mecánica controlada, obligas al organismo a reforzar densidad mineral del hueso sometido a carga axial y a mejorar eficiencia neuromuscular. Por eso caminar a buen ritmo ayuda al sistema cardiovascular, pero no sustituye los estímulos específicos de empuje, tracción y bisagra de cadera.
          </p>

          <h2 id="hypertrophy" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600" /> 2. Hipertrofia: Tensión Mecánica Frente a Fatiga Vacía
          </h2>
          <p>
            La señal primaria que estimula el crecimiento muscular es la <strong>tensión mecánica</strong> experimentada por las fibras activadas cerca de sus últimas repeticiones esforzadas (cuando la velocidad de acortamiento cae pese a aplicar intención máxima). Muchos principiantes confunden congestión pasajera o terminar agotados haciendo saltos aleatorios con un estímulo efectivo de hipertrofia.
          </p>
          <p>
            Tanto series moderadas (6–12 repeticiones) como series más altas (12–20 repeticiones) construyen músculo de forma similar siempre que la serie se acerque a un esfuerzo real cercano al fallo técnico, aunque cargas medias de 6–15 repeticiones suelen ser más cómodas para articulaciones y tiempo total de sesión.
          </p>

          <h2 id="overload" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-teal-600" /> 3. Sobrecarga Progresiva Más Allá de Subir Kilos
          </h2>
          <p>
            El principio de sobrecarga progresiva establece que el cuerpo solo se adapta si el desafío aumenta gradualmente en el tiempo. No obstante, intentar añadir peso a la barra cada semana de forma lineal lleva pronto a estancamiento o pérdida de técnica. Existen cuatro vías válidas para progresar sin forzar la postura:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Sumar repeticiones en rango (doble progresión):</strong> trabaja primero de 8 a 12 repeticiones con el mismo peso y solo aumenta 2.5–5% la carga cuando completes 12 limpias en todas tus series.</li>
            <li><strong>Mejorar control excéntrico y rango:</strong> bajar durante 2–3 segundos sin rebote en sentadilla o press aporta mayor estímulo con menos peso total.</li>
            <li><strong>Aumentar densidad o series efectivas:</strong> pasar gradualmente de 8 a 10–12 series semanales por grupo muscular si te recuperas bien.</li>
          </ul>

          <h2 id="biomechanics" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600" /> 4. Biomecánica Básica y Patrones de Movimiento
          </h2>
          <p>
            Más útil que memorizar cien ejercicios aislados es construir tu rutina alrededor de seis patrones humanos fundamentales: <strong>dominante de rodilla</strong> (sentadilla o zancada), <strong>bisagra de cadera</strong> (peso muerto rumano o hip thrust), <strong>empuje horizontal</strong> (flexiones o press), <strong>tracción horizontal</strong> (remo), <strong>empuje vertical</strong> (press militar) y <strong>tracción vertical</strong> (jalón o dominadas). Ejecutar cada patrón con estabilidad del tronco y recorrido amplio y controlado protege hombros y zona lumbar mucho mejor que mover pesos egoístas a medio recorrido.
          </p>
          <p>
            Antes de añadir carga seria a un movimiento nuevo, grábate de lado con el teléfono en un par de series ligeras: observar si mantienes columna neutra, talones apoyados y control en el fondo de la repetición corrige en cinco minutos vicios que evitarán molestias meses después.
          </p>
          <p>
            No persigas únicamente pesos más altos sacrificando amplitud: bajar hasta un rango cómodo y seguro en sentadilla o controlar dos segundos la fase excéntrica en remos y empujes construye tejido muscular y tendinoso mucho más resistente que rebotar con inercia rápida para presumir discos en la barra.
          </p>

          <h2 id="session" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-teal-600" /> 5. Estructura Eficiente de Sesión: Calentamiento RAMP
          </h2>
          <p>
            Invertir diez minutos en el orden correcto prepara articulaciones sin agotar la sesión antes de empezar. El protocolo <strong>RAMP</strong> divide la entrada en cuatro pasos claros: <em>Raise</em> (elevar pulso suavemente 3–4 minutos), <em>Activate &amp; Mobilize</em> (movilidad dinámica de cadera, torácica y hombros) y <em>Potentiate</em> (dos o tres series de aproximación progresivas del primer ejercicio principal antes de pasar al peso efectivo).
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Descansos entre series:</strong> descansa 2–3 minutos en ejercicios multiarticulares pesados (sentadilla, remo, press) y 60–90 segundos en accesorios pequeños; acortar descansos en exceso reduce el peso manejable y el estímulo total.</li>
          </ul>

          <h2 id="variables" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600" /> 6. Variables Clave: RPE, RIR y Volumen Semanal
          </h2>
          <p>
            Autorregular la intensidad con <strong>RIR (Repeticiones en Recámara)</strong> o <strong>RPE (Esfuerzo Percibido del 1 al 10)</strong> evita forzar máximas en días en que dormiste mal y evita entrenar demasiado suave cuando tienes energía. Para volumen semanal, la mayoría de practicantes responde bien entre 10 y 16 series efectivas semanales por grupo muscular grande, repartidas en al menos dos sesiones para mantener alta la calidad de ejecución.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>RPE / RIR</th>
                  <th>Interpretación práctica</th>
                  <th>Uso recomendado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>RPE 7 (RIR 3)</td>
                  <td>Podrías hacer 3 repeticiones más con buena técnica</td>
                  <td>Series técnicas de ejercicios complejos o fase de descarga</td>
                </tr>
                <tr>
                  <td>RPE 8–9 (RIR 1–2)</td>
                  <td>Velocidad ralentizada clara; 1 o 2 en reserva</td>
                  <td>Zona óptima para el 80% de tus series de hipertrofia y fuerza</td>
                </tr>
                <tr>
                  <td>RPE 10 (RIR 0)</td>
                  <td>Fallo técnico concéntrico sin compensar postura</td>
                  <td>Ocasional en máquinas o ejercicios aislados de bajo riesgo</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="periodization" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600" /> 7. Periodización Sostenible sin Complicaciones
          </h2>
          <p>
            Un principiante progresa bien semana a semana manteniendo los mismos ejercicios básicos durante 8 a 12 semanas. A medida que mueves cargas mayores, alternar bloques (mesociclos) de 4 a 6 semanas subiendo gradualmente series o intensidad seguidos de una semana ligera de descarga consolida fuerza sin arrastrar tendinitis ni fatiga crónica. Evita cambiar toda la rutina cada lunes: la constancia sobre los mismos movimientos permite medir progreso real en tu cuaderno de entrenamiento.
          </p>
          <p>
            Anota siempre fecha, ejercicio, kilos y repeticiones reales en un cuaderno o nota simple del teléfono: mirar qué hiciste hace catorce días quita adivinanzas y te muestra objetivamente cuándo toca subir una repetición más.
          </p>

          <h2 id="nutrition" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-teal-600" /> 8. Nutrición para Fuerza: Proteína, Energía y Timing
          </h2>
          <p>
            Sin materia prima ni energía suficiente el estímulo del gimnasio se desaprovecha. Las recomendaciones consensuadas para adultos que entrenan fuerza se sitúan habitualmente entre <strong>1.6 y 2.2 gramos de proteína por kilogramo de peso corporal objetivo</strong> al día, repartidos en 3 o 4 ingestas regulares con fuentes completas ricas en leucina (huevo, lácteos, pescado, pollo, carnes magras, tofu o legumbres combinadas con cereales). La ventana anabólica inmediata tras entrenar no dura treinta minutos estrictos: importa mucho más cumplir el total diario proteico y calórico de forma constante.
          </p>

          <h2 id="longevity" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Heart className="w-8 h-8 text-teal-600" /> 9. Fuerza Contra la Sarcopenia y Envejecimiento Activo
          </h2>
          <p>
            A partir de la tercera y cuarta década de vida, el sedentarismo acelera la pérdida progresiva de masa muscular (sarcopenia), fuerza rápida de fibras tipo II (dinapenia) y densidad ósea (osteopenia). Preservar masa muscular y capacidad de levantarse del suelo, cargar bolsas o subir escaleras con soltura reduce drásticamente el riesgo de caídas en la madurez y mejora la reserva metabólica frente a enfermedades o cirugías.
          </p>
          <p>
            Integrar trabajo unilateral —zancadas asistidas, remos a una mano, planchas laterales— corrige además asimetrías entre pierna izquierda y derecha y entrena estabilidad de cadera vital para caminar seguro en terrenos irregulares.
          </p>

          <h2 id="recovery" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-teal-600" /> 10. Recuperación Real: Sueño, Estrés y Semanas de Descarga
          </h2>
          <p>
            El entrenamiento únicamente genera el estímulo y una fatiga temporal; la adaptación biológica ocurre mientras duermes y descansas entre sesiones. Dormir menos de seis horas de forma sostenida eleva cortisol, reduce síntesis proteica y deteriora coordinación motora. Programa cada 5–7 semanas de carga intensa una semana de descarga reduciendo el número de series a la mitad (manteniendo técnica ágil sin fallo) para disipar fatiga acumulada.
          </p>
          <p>
            Escucha también señales locales persistentes en tendones de rodilla, codo o hombro: una molestia puntual que desaparece al calentar merece vigilancia, pero dolor agudo progresivo exige bajar carga unos días o sustituir el ángulo temporalmente antes de convertir una sobrecarga menor en semanas forzadas fuera del gimnasio.
          </p>
          <p>
            Vigila señales simples de recuperación insuficiente: caída sostenida de fuerza en cargas que antes dominabas, irritabilidad, peor descanso nocturno y molestias persistentes al calentar.
          </p>

          <h2 id="supps" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-teal-600" /> 11. Suplementación Según Evidencia Científica Real
          </h2>
          <p>
            Ningún polvo ni cápsula compensa entrenar sin progresión, dormir mal o comer insuficientes alimentos integrales. Antes de gastar en mezclas comerciales costosas con etiquetas llamativas, evalúa únicamente los compuestos estudiados repetidamente en ensayos controlados en humanos.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Suplemento</th>
                  <th>Nivel de respaldo científico</th>
                  <th>Nota práctica y cautela</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Creatina monohidrato</td>
                  <td>Muy alto (consenso sólido)</td>
                  <td>Apoya fuerza repetida y volumen celular; consultar si existe patología renal previa</td>
                </tr>
                <tr>
                  <td>Proteína en polvo (suero / vegetal)</td>
                  <td>Alto (es un alimento conveniente)</td>
                  <td>Útil solo si no alcanzas tu meta proteica con comidas normales</td>
                </tr>
                <tr>
                  <td>Cafeína</td>
                  <td>Alto (ayuda ergogénica aguda)</td>
                  <td>Evitar después de primera hora de la tarde para no dañar el sueño profundo</td>
                </tr>
                <tr>
                  <td>&quot;Potenciadores naturales de testosterona&quot; / BCAAs aislados</td>
                  <td>Muy bajo o redundante</td>
                  <td>No sustituyen sueño ni proteína completa; evitar gastos innecesarios</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="joints" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-teal-600" /> 12. Salud Articular y Adaptación de Tendones
          </h2>
          <p>
            Los músculos mejoran irrigación y fuerza en pocas semanas, pero tendones y ligamentos tienen menor flujo sanguíneo y tardan meses en remodelar colágeno ante cargas nuevas. Por eso muchas molestias de codo, hombro o rodilla ocurren cuando un entusiasta sube pesos demasiado rápido al sentirse musculado. Controlar la fase de bajada (excéntrica), respetar descansos de 2–3 minutos entre series pesadas y detener cualquier ejercicio ante dolor agudo articular protege tu continuidad durante años.
          </p>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-teal-600" /> Preguntas Frecuentes sobre Entrenamiento de Fuerza
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-teal-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://www.who.int/news-room/fact-sheets/detail/physical-activity" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Organización Mundial de la Salud (OMS) – Actividad Física y Fuerza</a></li>
              <li><a href="https://www.acsm.org/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">American College of Sports Medicine (ACSM) – Guías de Ejercicio</a></li>
              <li><a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">CDC – Physical Activity Guidelines for Adults</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Cronometra descansos entre series o bloques de entrenamiento con intervalos:</span>
              <Link href="/herramientas/temporizador-pomodoro" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Temporizador de Enfoque e Intervalos
              </Link>
            </div>
          </section>

          <AuthorBox category="bienestar" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="entrenamiento-fuerza" />

          <div className="bg-teal-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Acompaña tu entrenamiento con descanso y alimentación real
              </h2>
              <p className="text-teal-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Continúa con nuestras guías prácticas de alimentación saludable, arquitectura del sueño y cocina batch semanal.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-teal-700 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-teal-50 transition-all shadow-xl flex items-center gap-3">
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
