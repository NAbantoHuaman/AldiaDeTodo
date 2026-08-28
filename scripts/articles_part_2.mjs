import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const articles = [
  {
    title: "Finanzas conductuales: Cómo tus sesgos cognitivos están saboteando tus ahorros",
    slug: "finanzas-conductuales-sesgos-cognitivos-ahorro",
    categoryId: 3, // Finanzas
    image: "/images/finanzas-conductuales.png",
    content: `
      <p class="lead-text text-xl text-gray-600 italic mb-8 border-l-4 border-indigo-500 pl-4">Si las finanzas fueran solo matemáticas, todos seríamos ricos. El problema no radica en no saber sumar o restar, sino en la compleja maquinaria psicológica que dicta nuestras decisiones monetarias. Bienvenido al mundo de las finanzas conductuales.</p>
      
      <h2>La ilusión del inversor racional</h2>
      <p>La teoría económica clásica asume que los seres humanos somos actores perfectamente racionales (el famoso "Homo economicus") que siempre tomamos decisiones para maximizar nuestra utilidad. Cualquier persona que haya comprado algo impulsivamente en una rebaja sabe que esto es falso. Nuestras decisiones financieras están profundamente influenciadas por emociones, atajos mentales e influencias sociales.</p>
      <p>Las finanzas conductuales estudian precisamente esta brecha entre cómo *deberíamos* actuar con nuestro dinero y cómo actuamos *realmente*. Entender los sesgos que gobiernan nuestra mente es el primer paso, y el más crucial, para tomar el control de nuestra salud financiera.</p>
      
      <h2>El Sesgo del Presente: ¿Por qué preferimos 100€ hoy que 150€ mañana?</h2>
      <p>Nuestro cerebro evolucionó en un entorno de escasez donde la gratificación inmediata (comer la fruta ahora antes de que se pudra o alguien la robe) era una cuestión de supervivencia. Este "sesgo del presente" nos hace valorar desproporcionadamente las recompensas inmediatas frente a las futuras.</p>
      <p>Es la razón exacta por la que fallamos al ahorrar para la jubilación. Ahorrar significa experimentar el "dolor" de privarse de algo hoy, por un "placer" abstracto que un 'yo' futuro (al que nuestro cerebro percibe casi como a un extraño) disfrutará en 30 años. Superar esto requiere sistemas automatizados: transferir una parte de tu sueldo a una cuenta de ahorro el mismo día que lo cobras, antes de que tengas la tentación de gastarlo.</p>

      <h2>Aversión a la Pérdida: El miedo que nos empobrece</h2>
      <p>Daniel Kahneman y Amos Tversky demostraron que el dolor psicológico de perder 100€ es aproximadamente el doble de intenso que la alegría de ganar 100€. Esta asimetría emocional se conoce como aversión a la pérdida.</p>
      <p>En el mundo de las inversiones, esto se traduce en comportamientos destructivos. Los inversores tienden a mantener acciones perdedoras durante demasiado tiempo (con la esperanza de "recuperar" lo perdido y evitar admitir el fracaso) y a vender las acciones ganadoras demasiado pronto (para asegurar las ganancias y sentir el placer del éxito). Reconocer este sesgo te permite establecer reglas estrictas de entrada y salida antes de invertir, eliminando la emoción de la ecuación.</p>

      <h2>El Efecto Anclaje en tus finanzas diarias</h2>
      <p>El "anclaje" ocurre cuando nos aferramos a la primera información que recibimos (el ancla) al tomar una decisión. Los minoristas son maestros en explotar esto. Un bolso marcado inicialmente en 500€ que se rebaja a 250€ parece una ganga irresistible. Si el mismo bolso costara 250€ desde el principio, podrías pensar que es caro.</p>
      <p>Tu cerebro se "ancló" en el precio de 500€, utilizando esa cifra arbitraria como punto de referencia para evaluar el valor. Para protegerte del efecto anclaje, debes investigar el valor intrínseco de las cosas antes de mirar el precio, y establecer presupuestos rígidos para diferentes categorías de gasto.</p>

      <h2>La Contabilidad Mental: Todo el dinero es igual, excepto en tu cabeza</h2>
      <p>Richard Thaler, Premio Nobel de Economía, acuñó el término "contabilidad mental" para describir cómo categorizamos y tratamos el dinero de forma diferente según su procedencia o su propósito previsto. Racionalmente, 1000€ son 1000€, ya provengan de tu salario, de un premio de lotería o de un reembolso de impuestos.</p>
      <p>Sin embargo, somos mucho más propensos a gastar de forma frívola un bono inesperado (dinero "encontrado") que a sacar la misma cantidad de nuestra cuenta de ahorros. Tratamos el dinero del bono como si tuviera menos valor o menos consecuencias. Romper esta ilusión es vital: consolida mentalmente tus finanzas y aplica las mismas reglas estrictas a cada euro que ingresa, independientemente de su fuente.</p>

      <h2>El Efecto Manada (Fear Of Missing Out)</h2>
      <p>Somos criaturas sociales. Si vemos que todos nuestros amigos compran criptomonedas o invierten en inmuebles, sentimos un fuerte impulso de hacer lo mismo, impulsados por el miedo a quedarnos atrás (FOMO). El problema es que cuando el "rebaño" se dirige hacia una inversión, a menudo ya está sobrevalorada.</p>
      <p>Las burbujas financieras se alimentan del efecto manada. Invertir con éxito requiere a menudo ir contra la corriente, comprando cuando hay pánico y vendiendo cuando hay euforia. Como dijo Warren Buffett: "Sé temeroso cuando otros son codiciosos, y sé codicioso solo cuando otros son temerosos".</p>

      <h2>Hackeando tu propia mente</h2>
      <p>No podemos eliminar nuestros sesgos cognitivos; están grabados en nuestro ADN. Sin embargo, podemos diseñar sistemas que mitiguen su impacto. La clave de las finanzas personales modernas no es tener más fuerza de voluntad, sino depender menos de ella.</p>
      <ul>
        <li><strong>Automatización:</strong> Que el ahorro y la inversión ocurran sin tu intervención.</li>
        <li><strong>Fricción:</strong> Haz que gastar sea más difícil. Elimina los datos de tu tarjeta de crédito de las tiendas online.</li>
        <li><strong>Reglas preestablecidas:</strong> Decide cómo actuarás ante una caída del mercado <em>antes</em> de que ocurra, no durante el pánico.</li>
      </ul>
      <p>Reconocer tu propia falibilidad es paradójicamente el paso más firme hacia el éxito financiero.</p>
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
          time: "11 min de lectura",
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
