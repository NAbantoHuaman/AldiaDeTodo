import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const articles = [
  {
    title: "Desconexión estratégica: El impacto biológico del uso de pantallas en la fatiga mental",
    slug: "desconexion-estrategica-impacto-biologico-pantallas-fatiga-mental",
    categoryId: 10, // Salud
    image: "/images/desconexion-estrategica.png",
    content: `
      <p class="lead-text text-xl text-gray-600 italic mb-8 border-l-4 border-indigo-500 pl-4">No estás cansado porque trabajaste duro; estás exhausto porque tus ojos y tu cerebro han procesado millones de píxeles luminosos a alta velocidad durante diez horas seguidas. Entender la biología detrás de la "fatiga de pantalla" es el primer paso para combatirla.</p>
      
      <h2>El costo neurológico de la luz azul</h2>
      <p>Nuestra evolución biológica no nos preparó para mirar fuentes de luz intensa a treinta centímetros de nuestra cara durante la mayor parte del día. La luz azul de alta energía visible (HEV) emitida por pantallas de computadoras y teléfonos inteligentes penetra hasta la retina. Si bien la luz azul natural del sol regula nuestro ciclo circadiano, la exposición artificial prolongada engaña al cerebro haciéndole creer que es perpetuamente mediodía.</p>
      <p>Esto suprime de manera agresiva la producción de melatonina, la hormona clave para inducir el sueño reparador. Pero más allá del sueño, la exposición constante hiperestimula el córtex visual. Tu cerebro debe procesar constantemente el parpadeo imperceptible de la pantalla, el resplandor y el desplazamiento rápido de imágenes y texto, lo que consume enormes cantidades de glucosa, el combustible primario del cerebro.</p>
      <p>Esta es la base fisiológica de la "niebla mental" que experimentamos a las 4 de la tarde. No es falta de café, es el agotamiento de los recursos metabólicos del córtex prefrontal debido al estrés visual crónico.</p>

      <h2>La tiranía de la atención dividida</h2>
      <p>A este estrés visual se suma el estrés atencional. El diseño de las interfaces modernas está optimizado para capturar y fragmentar tu atención mediante notificaciones, colores de alerta (insignias rojas) y bucles de recompensa variable (deslizamiento infinito). Cada vez que tu atención cambia de escribir un informe a revisar un correo electrónico, ocurre lo que los neurocientíficos llaman "costo de cambio de tarea" (task-switch cost).</p>
      <p>El cerebro tiene que purgar la información de la primera tarea de la memoria de trabajo y cargar las reglas y el contexto de la nueva. Esto tarda milisegundos, pero cuando se hace cientos de veces al día, el costo neuroquímico es masivo. Aumenta la producción de cortisol (la hormona del estrés) y agota los niveles de dopamina, dejándonos ansiosos pero desmotivados.</p>

      <h2>¿Qué es la Desconexión Estratégica?</h2>
      <p>La solución no es retirarse a una cabaña en el bosque (lo cual es poco práctico para la mayoría), sino implementar la "Desconexión Estratégica": pausas estructuradas y deliberadas diseñadas específicamente para contrarrestar el impacto biológico de la tecnología.</p>
      <p>A diferencia de un descanso tradicional (que a menudo implica cambiar la pantalla de la computadora por la pantalla del teléfono para ver redes sociales), una desconexión estratégica requiere una privación sensorial específica o un cambio radical de estímulo.</p>

      <blockquote>
        "Descansar de mirar una hoja de cálculo brillante mirando un feed de Instagram brillante no es un descanso para tu cerebro; es solo cambiar la fuente de fatiga."
      </blockquote>

      <h2>Protocolos prácticos de recuperación</h2>
      <p>Para mitigar este desgaste, puedes implementar los siguientes protocolos basados en la fisiología ocular y cerebral:</p>
      <ul>
        <li><strong>La Regla 20-20-20:</strong> Cada 20 minutos, aparta la mirada de la pantalla y enfoca un objeto a 20 pies (aprox. 6 metros) de distancia durante 20 segundos. Esto relaja los músculos ciliares del ojo, que se contraen dolorosamente durante el enfoque a corta distancia.</li>
        <li><strong>El bloqueo de luz azul por diseño:</strong> Más allá de los filtros de software (como Night Shift o f.lux), utiliza gafas con bloqueo de luz azul real o invierte en monitores e-ink (tinta electrónica) para tareas intensivas de lectura.</li>
        <li><strong>El "Paseo Sin Podcast":</strong> La recuperación cognitiva requiere la red de modo por defecto del cerebro (DMN). Realizar una caminata de 15 minutos sin escuchar música, podcasts ni mirar el teléfono permite al cerebro procesar la información residual y limpiar los desechos metabólicos acumulados.</li>
        <li><strong>El santuario matutino:</strong> La primera hora de vigilia establece el tono neuroquímico del día. Exponer los ojos a la luz solar natural antes que a la luz de la pantalla ancla el ritmo circadiano y regula la producción de cortisol de manera saludable.</li>
      </ul>

      <h2>El retorno de la inversión de la desconexión</h2>
      <p>Implementar la desconexión estratégica puede parecer contraintuitivo cuando hay plazos ajustados y una montaña de trabajo. La falsa sensación de urgencia nos hace creer que no podemos permitirnos apartar la vista 15 minutos.</p>
      <p>Sin embargo, la investigación es clara: el tiempo invertido en recuperación neurobiológica se amortiza con creces en la calidad del enfoque posterior. Un cerebro descansado comete menos errores, toma decisiones más rápidas y encuentra soluciones creativas con mayor facilidad. Proteger tu biología no es una distracción del trabajo; es la base misma que permite un trabajo de alto nivel y una vida sin agotamiento crónico.</p>
    `
  },
  {
    title: "Economía de la atención: Técnicas avanzadas para recuperar el control de tu enfoque",
    slug: "economia-atencion-tecnicas-avanzadas-recuperar-control-enfoque",
    categoryId: 5, // Tecnología / Productividad
    image: "/images/economia-atencion.png",
    content: `
      <p class="lead-text text-xl text-gray-600 italic mb-8 border-l-4 border-indigo-500 pl-4">En el siglo XXI, el petróleo, los datos y el oro han pasado a un segundo plano frente a un recurso mucho más valioso y finito: la atención humana. Comprender cómo operan los ingenieros de Silicon Valley para secuestrar tu concentración es la única manera de desarrollar un sistema de defensa efectivo.</p>
      
      <h2>El mercado donde tú eres el producto</h2>
      <p>El término "Economía de la Atención" fue acuñado por el psicólogo y economista Herbert A. Simon, quien observó que "la riqueza de información crea una pobreza de atención". Hoy, las corporaciones tecnológicas más grandes del mundo no venden software o hardware como su producto principal; venden acceso a tus globos oculares a los anunciantes.</p>
      <p>Para maximizar sus ganancias, estas empresas emplean a cientos de expertos en psicología del comportamiento. Utilizan técnicas derivadas de las máquinas tragaperras (el "pull-to-refresh" o tirar para actualizar), insignias de color rojo (que biológicamente desencadenan urgencia) y algoritmos de recomendación hiper-optimizados para mantenerte haciendo scroll indefinidamente.</p>
      <p>El problema es que nuestra atención es un recurso de suma cero. Cada minuto invertido consumiendo contenido efímero es un minuto que no se invirtió en aprendizaje profundo, trabajo significativo, relaciones reales o descanso genuino.</p>

      <h2>El mito de la fuerza de voluntad</h2>
      <p>La respuesta común a este problema es "simplemente tener más disciplina" o "apagar el teléfono". Este enfoque es ingenuamente asimétrico. Estás enfrentando tu fuerza de voluntad humana, un recurso que se agota a lo largo del día, contra supercomputadoras que analizan petabytes de datos para encontrar exactamente qué contenido desencadenará un pico de dopamina en tu cerebro en este momento preciso.</p>
      <p>Es una batalla que la fuerza de voluntad pura está destinada a perder. En lugar de depender de la disciplina moral, necesitamos implementar arquitectura de opciones y diseño de entorno. Si el diseño del entorno nos empuja hacia la distracción, debemos rediseñarlo activamente para que la opción por defecto sea la concentración.</p>

      <h2>Técnicas defensivas avanzadas</h2>
      <p>Recuperar el control requiere pasar de la defensiva pasiva a la configuración activa de nuestros dispositivos y flujos de trabajo. Aquí hay técnicas que van más allá del consejo estándar de "poner el teléfono en silencio":</p>

      <h3>1. La escala de grises radical</h3>
      <p>El cerebro humano está evolutivamente cableado para prestar atención a los colores brillantes (frutas maduras, peligro, movimiento). Las interfaces de los teléfonos inteligentes explotan esto. Cambiar la pantalla de tu teléfono a blanco y negro (escala de grises) en los ajustes de accesibilidad reduce drásticamente las propiedades adictivas de la interfaz. Instagram o TikTok pierden su encanto hipnótico cuando se ven como un periódico antiguo.</p>

      <h3>2. Modos de concentración contextuales</h3>
      <p>Sistemas operativos modernos como iOS y Android permiten crear perfiles de "Modo Concentración" personalizados. En lugar de un simple "No molestar", puedes configurar un modo "Trabajo" que solo permite notificaciones de Slack y llamadas de tus compañeros, ocultando todas las demás aplicaciones de la pantalla de inicio. Un modo "Fin de semana" puede ocultar el correo del trabajo y solo permitir mensajes de familiares.</p>

      <h3>3. Fricción por diseño (Micro-fricciones)</h3>
      <p>Haz que sucumbir a un mal hábito sea molesto. En lugar de usar la aplicación nativa de redes sociales, elimínala y fuérzate a usar la versión web móvil a través del navegador. Yendo un paso más allá, no guardes tus contraseñas y cierra la sesión después de cada uso. Obligarte a escribir tu contraseña y autenticación de dos factores agrega 30 segundos de fricción, tiempo suficiente para que tu córtex prefrontal intervenga y te pregunte: "¿Realmente quiero hacer esto ahora?".</p>

      <blockquote>
        "No puedes confiar en tu yo presente, cansado y aburrido, para tomar buenas decisiones a largo plazo. Debes diseñar tu entorno cuando tienes claridad mental, para protegerte de ti mismo cuando no la tienes."
      </blockquote>

      <h3>4. Interrupción de bucles algorítmicos</h3>
      <p>Extensiones de navegador como 'News Feed Eradicator' permiten reemplazar el feed interminable de Facebook, Twitter o YouTube por una cita inspiradora, mientras mantienes acceso a los mensajes y grupos necesarios. Al eliminar el algoritmo de recomendación, rompes el bucle de retroalimentación infinita y transformas las redes sociales de una máquina tragaperras a una herramienta intencional.</p>

      <h2>La soberanía cognitiva como meta</h2>
      <p>Recuperar tu atención no se trata de convertirte en un ermitaño digital o rechazar la tecnología. Se trata de soberanía cognitiva: el derecho fundamental a decidir qué información entra en tu cerebro y en qué concentras tu energía vital.</p>
      <p>Al implementar fricciones estratégicas y reconfigurar tus entornos digitales, dejas de ser la materia prima en el modelo de negocio de la economía de la atención. Al proteger celosamente tu enfoque, te diferencias en una sociedad cada vez más distraída, cultivando la capacidad para el trabajo profundo y el pensamiento complejo que realmente genera valor y satisfacción duradera.</p>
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
