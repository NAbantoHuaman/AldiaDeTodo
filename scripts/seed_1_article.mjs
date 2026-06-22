import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const article = {
  title: "Resumen del Mundial 2026: Sorpresas, tácticas y el estado de la competición hasta ahora",
  slug: "resumen-mundial-2026-sorpresas-tacticas-estado-competicion",
  date: "23 Jun 2026",
  time: "09:00",
  image: "/images/articulos/resumen_partidos_mundial.png",
  category: "Cultura",
  isNews: false,
  content: `
    <p class="lead-text text-xl text-slate-600 italic mb-8 border-l-4 border-rose-500 pl-4">Con la fase de grupos llegando a su punto de ebullición y el formato de 48 equipos demostrando ser un crisol de imprevisibilidad, el Mundial 2026 en Norteamérica está superando todas las expectativas. Analizamos los datos, las sorpresas tácticas y quiénes se perfilan como los verdaderos contendientes al título.</p>
    
    <p class="mb-6">El torneo más grande de la historia del fútbol prometía caos y espectáculo, y la primera mitad del campeonato ha entregado exactamente eso. Con estadios llenos desde Toronto hasta la Ciudad de México, y pasando por Los Ángeles y Nueva York, la logística tri-nacional ha funcionado como un reloj suizo, pero sobre el terreno de juego, los pronósticos han saltado por los aires.</p>
    
    <p class="mb-6">El formato expandido, que inicialmente generó escepticismo entre los puristas que temían una dilución en la calidad del juego, ha resultado ser una incubadora de narrativas épicas. Las naciones debutantes no solo han venido a defenderse; han implementado sistemas tácticos de alta presión que han desconcertado a más de una potencia tradicional.</p>
    
    <h3 class="text-2xl font-bold text-slate-900 mt-10 mb-6">El Fracaso del "Falso 9" y el Regreso del Delantero Centro</h3>
    
    <p class="mb-6">A nivel táctico, la gran historia de este Mundial es el ocaso del dominio del mediocampo de posesión extrema. Durante años, la tendencia global fue poblar el centro del campo con centrocampistas ligeros y prescindir del delantero de referencia (el famoso "falso 9"). Sin embargo, las altas temperaturas en ciertas sedes norteamericanas y el desgaste físico extremo han penalizado a los equipos que intentan dar 800 pases por partido.</p>
    
    <p class="mb-6">Las selecciones que están dominando la tabla de posiciones (notablemente las escuadras sudamericanas y algunas sorpresas africanas) han vuelto a un modelo más directo y vertical. Utilizan extremos puramente veloces y delanteros centro corpulentos capaces de jugar de espaldas y rematar centros laterales en menos de tres toques. La efectividad está masacrando a la estética en 2026.</p>
    
    <h3 class="text-2xl font-bold text-slate-900 mt-10 mb-6">Las Grandes Sorpresas de la Fase de Grupos</h3>
    
    <p class="mb-6">Nadie predijo la caída temprana de dos potencias europeas en sus primeros dos partidos. Ahogados por un calendario extenuante de clubes y un <em>jet lag</em> mal gestionado, estos equipos históricos cayeron ante rivales asiáticos y de Concacaf que exhibieron una disciplina biomecánica superior.</p>
    
    <p class="mb-6">Por otro lado, la selección anfitriona de Estados Unidos ha capitalizado enormemente la localía. Impulsados por una nueva generación de jugadores desarrollados íntegramente en academias europeas de élite, y respaldados por multitudes ensordecedoras de 80.000 personas en los estadios de la NFL, han logrado un juego asfixiante que los ha catapultado prematuramente a las rondas de eliminación directa como "caballos negros" del torneo.</p>
    
    <blockquote class="border-l-4 border-rose-600 pl-6 py-4 my-8 bg-slate-50 rounded-r-2xl italic text-slate-700">
      "Este no es un torneo que se gana con talento puro; se está ganando con rotación de banquillo inteligente y resiliencia climática. El equipo que levante la copa en julio será aquel cuyo cuerpo médico haya trabajado mejor, no necesariamente el que tenga más superestrellas." 
      <br><span class="font-bold text-slate-900 mt-2 block">— Analista Principal de Rendimiento Técnico.</span>
    </blockquote>
    
    <h3 class="text-2xl font-bold text-slate-900 mt-10 mb-6">La Experiencia del Fanático: VAR 2.0 y Fuera de Juego Automático</h3>
    
    <p class="mb-6">Más allá de la tabla de puntos, la experiencia del Mundial ha sido transformada por la tecnología de arbitraje. El sistema de fuera de juego semiautomático, mejorado con IA en tiempo real (VAR 2.0), ha reducido el tiempo de toma de decisiones de minutos a escasos segundos. A través de reconstrucciones holográficas transmitidas instantáneamente a las pantallas del estadio, las decisiones arbitrales, antes polémicas, son ahora aceptadas casi de inmediato por las gradas.</p>
    
    <p class="mb-6">Esta fluidez ha incrementado el tiempo de balón en juego, elevando el desgaste físico pero ofreciendo un producto de entretenimiento muy superior para los miles de millones de espectadores televisivos.</p>
    
    <h3 class="text-2xl font-bold text-slate-900 mt-10 mb-6">Camino a la Final: Lo que Nos Espera</h3>
    
    <p class="mb-6">A medida que entramos en la fase de dieciseisavos de final, el margen de error se reduce a cero. Las tarjetas amarillas acumuladas, las lesiones musculares y el peso psicológico de representar a una nación comenzarán a pasar factura. </p>
    
    <p class="mb-6">Si la primera mitad de este gigantesco Mundial de 48 naciones nos ha enseñado algo, es que la globalización del fútbol está completa. La brecha entre los "gigantes" y los "débiles" se ha cerrado de manera espectacular gracias a la democratización del acceso a la nutrición, el análisis de datos y la táctica avanzada. Prepárense, porque las próximas tres semanas prometen reescribir la historia deportiva moderna.</p>
  `
};

async function main() {
  console.log('Iniciando carga del resumen del mundial...');

  // Fetch all categories from DB to map name to ID
  const dbCategories = await prisma.category.findMany();
  const fallbackCatId = dbCategories.find(c => c.name === 'Cultura')?.id || dbCategories[0].id;

  try {
    const existing = await prisma.article.findUnique({
      where: { slug: article.slug },
    });

    if (!existing) {
      await prisma.article.create({
        data: {
          title: article.title,
          slug: article.slug,
          date: article.date,
          time: article.time,
          image: article.image,
          categoryId: fallbackCatId,
          isNews: article.isNews,
          content: article.content,
        },
      });
      console.log(`✅ Añadido: ${article.title}`);
    } else {
      console.log(`⚠️  Omitido (ya existe): ${article.title}`);
    }
  } catch (err) {
    console.error(`❌ Error insertando ${article.title}:`, err.message);
  }

  console.log(`\n¡Carga completada!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
