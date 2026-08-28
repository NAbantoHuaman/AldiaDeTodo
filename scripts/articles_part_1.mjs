import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const articles = [
  {
    title: "La paradoja de la ultra-productividad: Por qué hacer menos es el nuevo estándar del éxito",
    slug: "paradoja-ultra-productividad-hacer-menos-exito",
    categoryId: 11, // Productividad
    image: "/images/paradoja-ultra-productividad.png",
    content: `
      <p class="lead-text text-xl text-gray-600 italic mb-8 border-l-4 border-indigo-500 pl-4">El culto a estar constantemente ocupado ha llegado a un punto de quiebre. Cada vez más ejecutivos y creativos descubren que la verdadera eficiencia no reside en llenar cada minuto del día, sino en dominar el arte de la renuncia estratégica.</p>
      
      <h2>La epidemia del agotamiento productivo</h2>
      <p>Vivimos obsesionados con optimizar cada segundo. Aplicaciones para medir el tiempo, técnicas Pomodoro extremas y madrugones a las 4:00 AM se han vendido como el santo grial del éxito. Sin embargo, los datos científicos muestran una realidad muy diferente: la mente humana no está diseñada para mantener una concentración intensa durante más de cuatro o cinco horas al día.</p>
      <p>Cuando superamos ese límite, entramos en la zona de rendimientos decrecientes. Trabajar 12 horas al día no significa producir el doble que alguien que trabaja 6; a menudo significa producir trabajo de menor calidad que requerirá correcciones más adelante. La fatiga cognitiva se acumula, la toma de decisiones se deteriora y la creatividad se marchita.</p>
      
      <h2>La diferencia entre eficiencia y eficacia</h2>
      <p>Peter Drucker, el legendario consultor de gestión, dijo una vez: "No hay nada más inútil que hacer de manera muy eficiente aquello que no debería hacerse en absoluto". Esta es la trampa en la que cae la mayoría de la gente hoy en día. Responder a 200 correos electrónicos en una hora es eficiente. Pero si esos correos no impulsan tus objetivos principales, no es eficaz.</p>
      <p>La ultra-productividad moderna exige un cambio de paradigma. En lugar de preguntar "¿Cómo puedo hacer más cosas hoy?", la pregunta correcta es "¿Cuáles son las 2 o 3 cosas que, de hacerse, harían que todo lo demás fuera más fácil o irrelevante?". Esto requiere una brutal honestidad intelectual y la capacidad de decir "no" a buenas oportunidades para poder decir "sí" a las excepcionales.</p>

      <blockquote>
        "La simplicidad es la máxima sofisticación. Eliminar lo trivial no es pereza, es la más alta forma de inteligencia ejecutiva."
      </blockquote>

      <h2>El Principio de Pareto llevado al extremo</h2>
      <p>Ya conocemos el Principio de Pareto: el 80% de los resultados provienen del 20% de los esfuerzos. Pero los ultra-productivos de hoy aplican lo que podríamos llamar la "Regla del 1%". Buscan ese 1% de acciones que generan el 99% del valor. Esto a menudo significa automatizar, delegar o simplemente eliminar tareas que la mayoría de la gente considera "esenciales".</p>
      <p>Por ejemplo, las reuniones de estado. Muchas empresas pierden miles de horas al año en reuniones donde la gente simplemente informa de lo que ha hecho. Sustituir esto por un breve informe escrito asíncrono libera bloques masivos de tiempo para el "trabajo profundo" (Deep Work, como lo denomina Cal Newport).</p>

      <h2>El poder del aburrimiento y la mente errante</h2>
      <p>Nuestros cerebros necesitan tiempo de inactividad para consolidar la memoria y conectar ideas dispares. El "modo de red neuronal por defecto" se activa cuando dejamos de enfocar nuestra atención en tareas externas. Es en estos momentos (en la ducha, caminando por el parque sin auriculares) cuando surgen las grandes epifanías.</p>
      <p>Llenar cada momento de "micro-productividad" (como responder correos mientras haces cola en el supermercado) priva a tu cerebro de este tiempo esencial de recuperación y conexión. Hacer menos, literalmente hacer *nada* de forma deliberada, es un requisito previo para la creatividad sostenida.</p>

      <h2>Implementando la "Renuncia Estratégica"</h2>
      <p>¿Cómo se ve esto en la práctica? Aquí hay tres estrategias clave:</p>
      <ul>
        <li><strong>La lista de tareas evitables:</strong> Igual de importante que tu lista de cosas por hacer es tu lista de cosas por NO hacer. Identifica las actividades que drenan tu energía y no aportan valor real, y prohíbete realizarlas.</li>
        <li><strong>Bloqueo de tiempo innegociable:</strong> Reserva al menos 2-3 horas diarias para trabajo profundo sin interrupciones. Apaga el teléfono, cierra el correo. Este es tu tiempo sagrado para el 20% que genera el 80% de los resultados.</li>
        <li><strong>Sistemas antes que fuerza de voluntad:</strong> La fuerza de voluntad se agota a lo largo del día. Diseña tu entorno para que hacer lo correcto sea la opción por defecto. Si quieres revisar menos el correo, desinstala la aplicación de tu teléfono.</li>
      </ul>

      <h2>El nuevo estándar del éxito</h2>
      <p>El éxito ya no se mide por la falta de sueño o por lo ocupado que pareces. Se mide por la calidad de tus resultados, la profundidad de tus relaciones y tu capacidad para mantener un bienestar óptimo a largo plazo. La ultra-productividad moderna no es sobre correr más rápido en la rueda de hámster; es sobre bajarse de la rueda y construir un vehículo más eficiente.</p>
      <p>Al abrazar la idea de que "menos es más", te das a ti mismo el espacio necesario para pensar con claridad, actuar con intención y, finalmente, crear un impacto mucho mayor. La verdadera maestría de tu tiempo comienza con la valiente decisión de hacer menos.</p>
    `
  }
];

async function main() {
  const dateOptions = { day: 'numeric', month: 'long', year: 'numeric' };
  const dateStr = new Date().toLocaleDateString('es-ES', dateOptions);

  for (const art of articles) {
    const existing = await prisma.article.findUnique({ where: { slug: art.slug } });
    if (!existing) {
      await prisma.article.create({
        data: {
          title: art.title,
          slug: art.slug,
          categoryId: art.categoryId,
          image: art.image,
          content: art.content,
          date: dateStr,
          time: "10 min de lectura",
          isNews: false
        }
      });
      console.log(`Created: ${art.title}`);
    } else {
      console.log(`Skipped existing: ${art.title}`);
    }
  }
}

main().finally(() => prisma.$disconnect());
