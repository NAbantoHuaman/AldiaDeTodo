import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const articles = [
  {
    title: "El mito del balance vida-trabajo y la transición hacia la integración de vida",
    slug: "mito-balance-vida-trabajo-integracion",
    categoryId: 16, // Crecimiento Personal
    image: "/images/balance-vida-trabajo.png",
    content: `
      <p class="lead-text text-xl text-gray-600 italic mb-8 border-l-4 border-indigo-500 pl-4">Durante décadas hemos perseguido el esquivo "balance vida-trabajo", imaginando una balanza perfecta donde ocho horas de estrés profesional se compensan mágicamente con ocho horas de ocio familiar. Este modelo no solo es obsoleto en la era digital, sino que intentar alcanzarlo es una fuente constante de frustración y culpa.</p>
      
      <h2>La trampa de la balanza</h2>
      <p>La idea del "balance" implica fundamentalmente una oposición. El trabajo y la vida personal se presentan como enemigos mortales que compiten por los recursos finitos de nuestro tiempo y energía. Cuando el trabajo "gana" (haciendo horas extras), la vida "pierde" (cancelando una cena). Esta mentalidad de suma cero nos mantiene en un estado de estrés perpetuo, sintiéndonos constantemente culpables por desatender un lado de la balanza para enfocarnos en el otro.</p>
      <p>Además, el modelo asume una separación espacial y temporal estricta: de 9 a 5 estás en la oficina (trabajo), de 6 a 10 estás en casa (vida). Con el advenimiento del trabajo remoto, los teléfonos inteligentes y las comunicaciones asíncronas globales, ese muro de separación ha colapsado. El trabajo ha invadido el hogar, pero también la vida personal ha impregnado la jornada laboral.</p>

      <h2>El nuevo paradigma: La integración de vida</h2>
      <p>En lugar de intentar mantener dos esferas separadas y equilibradas, la "integración de vida" propone un enfoque holístico. Reconoce que somos una sola persona, y que las diferentes áreas de nuestra existencia (profesión, familia, salud, aficiones) están entrelazadas y deben sinergizar en lugar de competir.</p>
      <p>Bajo la lente de la integración, revisar un correo electrónico importante un domingo por la mañana no es un "fracaso" del balance, si eso te permite tener la tranquilidad necesaria para disfrutar el resto del día. Del mismo modo, ir al gimnasio o asistir a la obra de teatro escolar de tu hijo a las 2 de la tarde de un martes no es "robarle" tiempo al empleador, siempre y cuando se cumplan los objetivos y responsabilidades profesionales.</p>

      <h2>Flexibilidad sobre rigidez</h2>
      <p>La integración de vida prioriza la flexibilidad y los resultados sobre los horarios rígidos y la presencialidad. Requiere un alto nivel de autonomía, pero también una autodisciplina de hierro. Si no hay límites fijos impuestos por una oficina, debes ser capaz de establecer tus propios límites internos.</p>
      <p>La clave es la intencionalidad. No se trata de estar siempre trabajando y siempre descansando al mismo tiempo (lo cual conduce a un agotamiento total), sino de diseñar activamente tu semana para que las diferentes piezas encajen de manera que maximice tu energía y bienestar general, independientemente de cuándo o dónde ocurran exactamente.</p>

      <blockquote>
        "No busques el equilibrio. Busca la armonía. El equilibrio implica una tensión constante para no caer. La armonía implica que diferentes instrumentos tocan juntos para crear una melodía mayor."
      </blockquote>

      <h2>Estrategias para una integración exitosa</h2>
      <p>Hacer la transición del balance a la integración no es automático. Requiere reescribir las reglas de cómo operamos diariamente:</p>
      <ul>
        <li><strong>Enfócate en la gestión de la energía, no del tiempo:</strong> No todas las horas son iguales. Identifica tus picos de energía biológica (si eres una alondra matutina o un búho nocturno) y asigna tus tareas más críticas (profesionales o personales) a esos bloques.</li>
        <li><strong>Establece fronteras blandas pero claras:</strong> Si bien el muro rígido ha caído, todavía necesitas rituales de transición. Un breve paseo alrededor de la manzana al terminar el día laboral, incluso si trabajas desde casa, puede señalar a tu cerebro que es hora de cambiar de "modo ejecutivo" a "modo familiar".</li>
        <li><strong>Comunica sin remordimientos:</strong> La integración requiere transparencia con tu equipo y tu familia. Es perfectamente aceptable decir: "Estaré desconectado de 3 a 5 PM para un asunto personal, pero me pondré al día con los correos esta noche".</li>
      </ul>

      <h2>El mito de "tenerlo todo"</h2>
      <p>La integración de vida no es una fórmula mágica que te permite tener una carrera estelar, un cuerpo de atleta olímpico y ser el padre o madre del año simultáneamente, todo el tiempo. Habrá semanas donde un gran proyecto requerirá una atención desproporcionada. Habrá meses donde una crisis familiar dominará tu agenda.</p>
      <p>La diferencia es que la integración de vida acepta estos flujos y reflujos naturales sin juzgarlos como un fallo sistémico. Se trata de jugar a largo plazo. Al dejar de intentar balancear la balanza cada día, podemos buscar la armonía a lo largo de un trimestre, un año o una década.</p>
      
      <p>Abandonar el mito del balance vida-trabajo es un acto liberador. Permite dejar de lado la culpa y comenzar a diseñar una vida que, aunque asimétrica y a veces caótica, es auténtica, sostenible y profundamente satisfactoria en su totalidad.</p>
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
          time: "9 min de lectura",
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
