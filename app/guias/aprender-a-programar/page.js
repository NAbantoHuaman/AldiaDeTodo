import Link from 'next/link';
import Image from 'next/image';
import {
  Code, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Terminal, Cpu, Zap,
  HelpCircle, ArrowRight, Shield, Layers, Lock, Activity, Search, Wrench, Globe, GitBranch
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Aprender a Programar desde Cero: Fundamentos, Algoritmos y Arquitectura (2026)",
  description: "Manual completo en 18 capítulos para aprender programación con bases reales: lógica algorítmica, memoria, estructuras de datos, backend, APIs REST/GraphQL/gRPC, Docker/CI/CD, seguridad OWASP y debugging.",
  openGraph: {
    title: "Aprender a Programar desde Cero: Fundamentos, Algoritmos y Arquitectura (2026)",
    description: "De tu primer algoritmo a diseñar APIs, pruebas, contenedores y sistemas mantenibles con criterio de ingeniería.",
    url: "https://aldiadetodo.com/guias/aprender-a-programar",
    type: "article",
    images: [{ url: '/images/guias/programar.png' }]
  },
  alternates: { canonical: '/guias/aprender-a-programar' },
};

export default function GuiaProgramar() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Aprender a Programar desde Cero: Fundamentos, Algoritmos y Arquitectura (2026)',
    description: 'Guía enciclopédica en 18 capítulos sobre fundamentos de computación, estructuras de datos, paradigmas, concurrencia, web, diseño de APIs, DevOps y ética del software.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-26',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/aprender-a-programar',
  };

  const chapters = [
    { id: "01", label: "De Turing al Código Moderno", href: "#philosophy" },
    { id: "02", label: "Lógica Algorítmica y Recursión", href: "#logic" },
    { id: "03", label: "Memoria: Stack vs Heap", href: "#memory" },
    { id: "04", label: "Garbage Collection: V8 y JVM", href: "#gc" },
    { id: "05", label: "Paradigmas: OOP y Funcional", href: "#paradigms" },
    { id: "06", label: "Concurrencia vs Paralelismo", href: "#concurrency" },
    { id: "07", label: "Frontend: DOM, SSR e Hidratación", href: "#frontend" },
    { id: "08", label: "Backend y Sistemas Distribuidos", href: "#backend" },
    { id: "09", label: "Estructuras de Datos y Big O", href: "#dsa" },
    { id: "10", label: "System Design: Escalabilidad", href: "#system-design" },
    { id: "11", label: "Seguridad: OWASP y Validación", href: "#security" },
    { id: "12", label: "Git Flow y Trabajo en Equipo", href: "#git" },
    { id: "13", label: "Programar Asistido por IA", href: "#ai" },
    { id: "14", label: "Clean Code y Principios SOLID", href: "#clean" },
    { id: "15", label: "Debugging Metódico", href: "#debug" },
    { id: "16", label: "APIs: REST, GraphQL y gRPC", href: "#api" },
    { id: "17", label: "DevOps: Docker y CI/CD", href: "#devops" },
    { id: "18", label: "Ética y Criterio Profesional", href: "#ethics" },
  ];

  const faqs = [
    {
      q: "¿Con qué primer lenguaje conviene empezar hoy si nunca he programado?",
      a: "Python y JavaScript (junto a TypeScript) siguen siendo los mejores puntos de entrada por su retroalimentación inmediata y documentación abundante. Si tu interés va hacia análisis de datos, automatización o inteligencia artificial, comienza por Python; si quieres construir aplicaciones web visuales desde el primer mes, elige HTML/CSS y JavaScript."
    },
    {
      q: "¿Es obligatorio estudiar una carrera universitaria o basta ser autodidacta?",
      a: "No existe un único camino válido. Una carrera de ciencias de la computación da bases sólidas en sistemas operativos, redes y matemáticas discretas con menos esfuerzo de orden. Un camino autodidacta estructurado o un programa intensivo pueden llevarte al mismo nivel práctico si construyes proyectos reales, lees código ajeno y estudias los fundamentos que no se ven en tutoriales rápidos."
    },
    {
      q: "¿La inteligencia artificial vuelve inútil aprender a programar desde cero?",
      a: "Al contrario: hace más importante entender los fundamentos. Generar funciones sueltas ya toma segundos, pero diagnosticar un cuello de botella en base de datos, detectar una falla de seguridad en autenticación o saber qué arquitectura conviene mantener a dos años vista sigue exigiendo criterio humano."
    },
    {
      q: "¿Qué es exactamente la Deuda Técnica y cuándo es razonable asumirla?",
      a: "Es el costo futuro de mantenimiento que aceptas al elegir una solución rápida hoy en lugar de una arquitectura más limpia. Tomar deuda técnica consciente para validar un producto tiene sentido si se documenta y se programa tiempo para pagarla; acumular código duplicado y sin pruebas por descuido termina paralizando al equipo."
    },
    {
      q: "¿Cómo paso de desarrollador Senior a Arquitecto de Software o Staff Engineer?",
      a: "El cambio no consiste en memorizar más frameworks, sino en ampliar tu radio de impacto: pasar de resolver tickets individuales a definir estándares de pruebas, desbloquear a otros equipos, negociar compensaciones de costo frente a fiabilidad con producto y documentar decisiones técnicas (ADRs)."
    },
    {
      q: "¿Es mala idea empezar directamente con un framework como React o Django?",
      a: "Usar un framework muy pronto sin entender bucles, funciones, HTTP y asincronía provoca frustración porque no distingues qué parte viene del lenguaje y qué parte hace la librería. Dedica las primeras cuatro semanas al lenguaje puro antes de dar el salto."
    },
    {
      q: "¿Qué diferencia práctica hay entre REST, GraphQL y gRPC?",
      a: "REST organiza recursos sobre HTTP estándar y es ideal para APIs públicas y caché web; GraphQL permite al cliente pedir exactamente los campos necesarios evitando múltiples viajes en pantallas complejas; gRPC usa Protobuf binario sobre HTTP/2 para comunicación tipada de baja latencia entre microservicios internos."
    },
    {
      q: "¿Qué es un Memory Leak en términos sencillos?",
      a: "Ocurre cuando un programa reserva memoria para datos temporales pero olvida soltar la referencia cuando dejan de usarse (por ejemplo, escuchadores de eventos o cachés sin límite de tamaño). Con las horas, el proceso agota la RAM disponible y se reinicia bruscamente."
    },
    {
      q: "¿Qué es una API RESTful bien diseñada?",
      a: "Es una interfaz sobre HTTP donde las rutas representan recursos coherentes (/ordenes, /usuarios), los métodos expresan la intención (GET lee sin modificar, POST crea, PATCH actualiza, DELETE borra) y los códigos de estado reflejan con precisión lo sucedido (200, 201, 400, 401, 404, 422)."
    },
    {
      q: "¿Para qué sirve Docker si mi código ya corre en mi laptop?",
      a: "Empaqueta tu aplicación junto a la versión exacta del lenguaje, librerías de sistema y configuración dentro de una imagen reproducible. Elimina el clásico fallo de \"en mi máquina funcionaba\" al desplegar en servidores de Linux o al incorporar nuevos compañeros al equipo."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-violet-50 to-white py-24 border-b border-violet-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-violet-700 hover:text-violet-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-violet-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-violet-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-violet-200 rotate-3 border-4 border-white">
              <Code className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Aprender a <span className="text-violet-600">Programar</span> desde Cero
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Cpu className="w-4 h-4 text-violet-500" /> Fundamentos Completos (18 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-violet-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Aprender a Programar desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/programar.png" alt="Aprender a Programar desde Cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-violet-500 pl-8 bg-violet-50 py-8 rounded-r-3xl pr-6">
            Programar no consiste en memorizar la sintaxis de moda, sino en descomponer problemas ambiguos en pasos verificables, comprender cómo se mueven los datos en memoria y red, y diseñar piezas fáciles de corregir mañana.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Quien aprende a programar copiando comandos sin entender qué pasa debajo sufre cada vez que aparece un error inesperado o cambia una librería. Esta guía completa de 18 capítulos construye tu mapa mental en orden lógico: desde cómo una computadora ejecuta instrucciones y organiza la memoria hasta estructuras de datos, seguridad web, control de versiones con Git, diseño de APIs, contenedores Docker y colaboración responsable con inteligencia artificial.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-violet-400" /> Currículo Completo de Programación (18 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-violet-500/30">
                    <span className="w-8 h-8 rounded-lg bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-violet-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="philosophy" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-violet-600" /> 1. Del Modelo de Turing al Software Moderno
          </h2>
          <p>
            Todo programa, desde una hoja de cálculo hasta un servicio web en la nube, reduce su trabajo a tres operaciones elementales: recibir datos (entrada), transformarlos siguiendo reglas deterministas (proceso en CPU y memoria) y emitir resultados (salida en pantalla, archivo o red). Lo que cambia entre lenguajes como Python, JavaScript, Go o Rust no es la capacidad matemática subyacente, sino cuánta cercanía al hardware exponen y cuántas comprobaciones realizan antes de ejecutar el código.
          </p>
          <p>
            Entender esta base quita el miedo a cambiar de herramienta: cuando dominas variables, condicionales, ciclos, funciones y manejo de errores en un lenguaje, aprender el segundo toma semanas y no años.
          </p>

          <h2 id="logic" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-violet-600" /> 2. Lógica Algorítmica, Iteración y Recursión
          </h2>
          <p>
            Antes de tocar el teclado conviene resolver el problema en lenguaje claro identificando entradas, salidas y casos límite (lista vacía, cero, entradas negativas). Gran parte de la lógica diaria se expresa con bucles iterativos claros; la <strong>recursión</strong> —una función que se llama a sí misma reduciendo el problema hacia un caso base— resulta natural al recorrer árboles de carpetas, menús anidados o estructuras JSON arbitrariamente profundas.
          </p>
          <p>
            Como regla práctica al practicar algoritmos básicos: comprueba primero tus casos borde a mano sobre tres ejemplos pequeños antes de ejecutar el código, evitando bucles infinitos o divisiones entre cero cuando llegan entradas vacías de un formulario real.
          </p>
          <pre><code>{`// Ejemplo en JavaScript: comparar iteración segura frente a recursión con caso base claro
function factorialIterativo(n) {
  if (n < 0) throw new Error('No definido para negativos');
  let resultado = 1;
  for (let i = 2; i <= n; i++) {
    resultado *= i;
  }
  return resultado;
}

function sumarArbolCategorias(nodo) {
  let total = nodo.conteo || 0;
  for (const hija of nodo.subcategorias || []) {
    total += sumarArbolCategorias(hija); // Cada llamada avanza hacia nodos hoja sin hijas
  }
  return total;
}`}</code></pre>

          <h2 id="memory" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600" /> 3. Memoria en Ejecución: Stack vs Heap
          </h2>
          <p>
            Al ejecutar un programa, la memoria suele dividirse en dos regiones principales. El <strong>Stack (Pila)</strong> guarda llamadas activas de funciones, variables locales de tamaño fijo y direcciones de retorno: funciona como una pila de platos muy rápida donde cada función limpia su marco al terminar. El <strong>Heap (Montón)</strong> almacena objetos dinámicos cuyo tamaño crece o vive más allá de una única función (listas de usuarios, cadenas largas, cachés).
          </p>
          <p>
            Esta distinción explica dos errores célebres: el <em>Stack Overflow</em> (recursión infinita sin caso base que agota la pila de llamadas) y las fugas en el Heap (retener referencias a objetos grandes que ya no sirven).
          </p>
          <p>
            También explica por qué pasar un objeto gigante entre funciones en Python, JavaScript o Go no copia megabytes completos: lo que se pasa por valor en la pila es la pequeña <strong>referencia o puntero</strong> hacia la dirección del Heap donde vive el objeto real, razón por la que mutar una propiedad dentro de una función afecta al objeto original si no trabajas de forma inmutable.
          </p>

          <h2 id="gc" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600" /> 4. Recolección de Basura (Garbage Collection) en V8 y JVM
          </h2>
          <p>
            Lenguajes como Python, JavaScript, Java o Go liberan automáticamente objetos inalcanzables del Heap mediante un <strong>Garbage Collector (GC)</strong>. Motores como V8 (Node.js/Chrome) y la JVM emplean estrategias generacionales: la mayoría de objetos mueren jóvenes tras una petición HTTP y se recogen en pausas breves, mientras los objetos longevos pasan a generaciones antiguas inspeccionadas con menor frecuencia.
          </p>
          <p>
            Para no presionar innecesariamente al GC, evita crear arrays gigantes temporales dentro de bucles muy frecuentes y limpia referencias en cachés o listeners cuando una operación termina.
          </p>
          <p>
            Si sospechas que un servidor web sube constantemente de RAM con el paso de las horas y nunca baja tras pausar el tráfico, toma dos instantáneas de memoria (<em>heap snapshots</em>) separadas por diez minutos bajo carga idéntica y compara qué tipo de objetos o closures creció entre ambas tomas.
          </p>

          <h2 id="paradigms" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-violet-600" /> 5. Paradigmas: Programación Orientada a Objetos y Funcional
          </h2>
          <p>
            La Programación Orientada a Objetos (OOP) modela entidades que encapsulan estado y comportamiento con reglas claras de acceso, mientras la Programación Funcional prioriza funciones puras (sin efectos colaterales ocultos) y datos inmutables. En proyectos reales ambos enfoques conviven: funciones puras para reglas de cálculo y validación de negocio, y objetos o módulos con interfaces limpias para encapsular acceso a base de datos o pasarelas de pago.
          </p>
          <pre><code>{`// ❌ Mal: función con efecto secundario oculto que muta el carrito recibido
function agregarImpuestoMal(carrito) {
  carrito.total = carrito.total * 1.18;
  return carrito;
}

// ✅ Bien: transformación funcional pura que devuelve un objeto nuevo predecible
function calcularTotalConImpuesto(carrito, tasa) {
  const impuesto = Math.round(carrito.subtotal * tasa * 100) / 100;
  return { ...carrito, impuesto, total: carrito.subtotal + impuesto };
}`}</code></pre>

          <h2 id="concurrency" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-violet-600" /> 6. Concurrencia vs Paralelismo en Tareas Reales
          </h2>
          <p>
            <strong>Concurrencia</strong> significa estructurar un programa para gestionar múltiples tareas en progreso intercalando esperas (por ejemplo, esperar respuesta de dos APIs y la base de datos en un servidor web). <strong>Paralelismo</strong> significa ejecutar múltiples cómputos simultáneamente en distintos núcleos físicos de CPU (por ejemplo, comprimir vídeo o entrenar un modelo). Distinguir ambos evita el error común de abrir cientos de hilos para tareas de red donde basta I/O asíncrono no bloqueante.
          </p>
          <p>
            Además, al compartir recursos mutables entre varias tareas simultáneas (como descontar saldo o escribir un contador en caché), recuerda usar primitivas atómicas, bloqueos acotados o colas de paso de mensajes para impedir condiciones de carrera donde dos procesos pisan mutuamente sus cambios.
          </p>

          <h2 id="frontend" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Globe className="w-8 h-8 text-violet-600" /> 7. Desarrollo Frontend: DOM, SSR e Hidratación
          </h2>
          <p>
            En el navegador todo acaba convertido en HTML, CSS y DOM. Las páginas tradicionales renderizadas únicamente en cliente (SPA) envían un archivo vacío y descargan JavaScript antes de mostrar contenido, perjudicando tiempos iniciales y posicionamiento en buscadores cuando no se gestiona bien. Los frameworks actuales combinan <strong>Server-Side Rendering (SSR)</strong> o generación estática (para entregar contenido inmediato y legible al instante) con hidratación selectiva solo donde el usuario necesita interactividad dinámica.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>LCP (Largest Contentful Paint):</strong> mide cuánto tarda en mostrarse el contenido principal en pantalla.</li>
            <li><strong>INP (Interaction to Next Paint):</strong> mide qué tan rápido responde la página al hacer clic o escribir sin bloqueos de JavaScript pesado.</li>
            <li><strong>CLS (Cumulative Layout Shift):</strong> verifica que imágenes y botones no salten de posición mientras cargan.</li>
          </ul>

          <h2 id="backend" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-violet-600" /> 8. Backend, Persistencia y Principios Distribuidos
          </h2>
          <p>
            El backend garantiza lo que el navegador jamás puede asegurar por sí solo: autenticación fiable, autorización por roles, integridad transaccional en base de datos, protección de secretos y cumplimiento de reglas de negocio. Al pasar de un script local a un servidor, todo componente externo puede fallar o tardar: aplica siempre timeouts explícitos, reintentos con idempotencia en cobros y registros estructurados (logs) para rastrear peticiones fallidas.
          </p>
          <p>
            La <strong>idempotencia</strong> en endpoints críticos (como crear un pago o emitir una factura) consiste en aceptar una clave única de operación (<code>Idempotency-Key</code>) para que, si la red móvil falla y el usuario pulsa dos veces, el servidor devuelva el resultado guardado en lugar de cobrar duplicado.
          </p>

          <h2 id="dsa" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-violet-600" /> 9. Estructuras de Datos Clave y Notación Big O
          </h2>
          <p>
            Elegir la estructura adecuada cambia el tiempo de respuesta de minutos a milisegundos conforme crecen los usuarios. Buscar un elemento dentro de un arreglo desordenado requiere recorrerlo entero en el peor caso (<code>O(n)</code>), mientras que indexarlo previamente en una tabla hash (<code>Map</code>, <code>Set</code> o diccionario de Python) reduce cada consulta posterior a tiempo constante amortizado (<code>O(1)</code>).
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Complejidad</th>
                  <th>Nombre</th>
                  <th>Ejemplo típico</th>
                  <th>Comportamiento al crecer 100x los datos</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>O(1)</code></td>
                  <td>Constante</td>
                  <td>Leer clave en <code>Map</code> o índice de array</td>
                  <td>Tarda prácticamente lo mismo</td>
                </tr>
                <tr>
                  <td><code>O(log n)</code></td>
                  <td>Logarítmica</td>
                  <td>Búsqueda binaria o índice B-Tree SQL</td>
                  <td>Apenas suma unos pocos pasos extra</td>
                </tr>
                <tr>
                  <td><code>O(n)</code></td>
                  <td>Lineal</td>
                  <td>Recorrer una lista elemento a elemento</td>
                  <td>Crece exactamente 100 veces</td>
                </tr>
                <tr>
                  <td><code>O(n²)</code></td>
                  <td>Cuadrática</td>
                  <td>Bucles anidados comparando todo contra todo</td>
                  <td>Crece 10,000 veces (cuello de botella severo)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <pre><code>{`// ❌ Mal: búsqueda O(n²) al cruzar pedidos con usuarios usando Array.find dentro de loop
// pedidos.map(p => ({ ...p, usuario: usuarios.find(u => u.id === p.userId) }));

// ✅ Bien: indexar primero en Map O(n) + búsqueda O(1) por pedido = O(n) total
function cruzarPedidosConUsuarios(pedidos, usuarios) {
  const usuariosPorId = new Map(usuarios.map((u) => [u.id, u]));
  return pedidos.map((p) => ({
    ...p,
    usuario: usuariosPorId.get(p.userId) ?? null,
  }));
}`}</code></pre>

          <h2 id="system-design" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600" /> 10. System Design: Cómo Escalar sin Sobreingeniería
          </h2>
          <p>
            Todo proyecto saludable empieza con un monolito modular bien organizado y una única base de datos relacional respaldada con copias diarias. Antes de dividir en microservicios distribuidos, exprime las palancas de mayor retorno: índices adecuados en SQL, paginación real en listados, caché HTTP/CDN para contenido estable, compresión de respuestas y colas en segundo plano para envíos de correo o reportes pesados.
          </p>
          <p>
            Una regla útil de arquitectura consiste en <strong>escalar verticalmente primero</strong> (optimizar consultas, subir CPU/RAM o separar una réplica de lectura) antes de asumir el costo operativo de coordinar múltiples servicios en red, trazas distribuidas y despliegues independientes.
          </p>

          <h2 id="security" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-violet-600" /> 11. Seguridad Aplicada: OWASP Top 10 y Consultas Seguras
          </h2>
          <p>
            Incluso aplicaciones pequeñas sufren escaneos automatizados desde el primer día en línea. Protege tus entradas validando tipos y longitudes en el servidor, cifra contraseñas únicamente con algoritmos lentos adaptativos (<code>Argon2id</code> o <code>bcrypt</code>, nunca MD5 o SHA-256 sin salt), mantén secretos fuera de Git usando variables de entorno y parametriza siempre tus consultas SQL para cerrar de raíz la inyección SQL.
          </p>
          <pre><code>{`// ❌ Mal: concatenar entradas de usuario dentro del texto SQL permite SQL Injection
// const sql = "SELECT * FROM usuarios WHERE email = '" + email + "'";

// ✅ Bien: consulta parametrizada donde el motor separa código SQL de datos del usuario
const usuario = await db.query(
  'SELECT id, nombre, rol FROM usuarios WHERE email = $1 LIMIT 1',
  [emailNormalizado]
);`}</code></pre>

          <h2 id="git" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <GitBranch className="w-8 h-8 text-violet-600" /> 12. Git y Colaboración en Equipo
          </h2>
          <p>
            El control de versiones es tu red de seguridad profesional. Crea ramas cortas enfocadas en un único cambio (por ejemplo <code>feat/validador-cupones</code> o <code>fix/redireccion-login</code>), escribe commits descriptivos que expliquen el porqué del cambio y realiza pull requests pequeños fáciles de revisar. Configura un archivo <code>.gitignore</code> estricto desde el primer commit para impedir subir <code>.env</code>, claves privadas o carpetas generadas como <code>node_modules</code>.
          </p>
          <pre><code>{`git checkout -b fix/validacion-fechas
git add src/utils/fechas.js tests/fechas.test.js
git commit -m "fix: evita error de zona horaria al validar fin de mes"
git push -u origin fix/validacion-fechas`}</code></pre>

          <h2 id="ai" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-violet-600" /> 13. Programar Asistido por IA con Criterio Crítico
          </h2>
          <p>
            Los asistentes de IA aceleran tareas mecánicas como escribir boilerplate repetitivo, redactar casos de prueba iniciales o explicar errores de compilación desconocidos. Sin embargo, pueden inventar métodos inexistentes de librerías, introducir condiciones de carrera o proponer patrones inseguros heredados de ejemplos antiguos. Lee cada línea generada como si revisaras código de un compañero junior, verifica las pruebas y nunca pegues credenciales reales de clientes en chats externos sin políticas de privacidad adecuadas.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Checklist antes de aceptar código sugerido:</strong> ¿compila sin warnings?, ¿maneja casos nulos o errores de red?, ¿evita instalar paquetes innecesarios?, ¿puedes explicarlo tú mismo en una revisión de equipo?</li>
          </ul>

          <h2 id="clean" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600" /> 14. Clean Code Práctico y Principios SOLID
          </h2>
          <p>
            El código se lee diez veces más de lo que se escribe. Nombres claros de variables (<code>diasHastaVencimiento</code> en lugar de <code>d</code>), funciones cortas con una sola responsabilidad y retornos tempranos (guard clauses) reducen errores sin necesidad de comentarios redundantes. De los principios SOLID, dos aportan valor inmediato desde tu primer proyecto: <strong>Responsabilidad Única</strong> (separar cálculo de reglas del envío HTTP o SQL) e <strong>Inversión de Dependencias</strong> (recibir clientes externos como parámetros para poder probar la lógica con mocks sencillos).
          </p>
          <p>
            Respecto a los comentarios, documenta <em>por qué</em> existe una restricción de negocio o un cálculo atípico (por ejemplo un ajuste fiscal o un workaround de un proveedor externo) en lugar de traducir lo que ya dice literalmente la línea de código.
          </p>
          <pre><code>{`// ✅ Guard clauses: evitar pirámides profundas de if/else anidados
function calcularDescuento(usuario, totalCompra) {
  if (!usuario || !usuario.activo) return 0;
  if (totalCompra <= 0) return 0;
  if (usuario.esSuscriptorAnual) return totalCompra * 0.15;
  return totalCompra >= 100 ? totalCompra * 0.05 : 0;
}`}</code></pre>

          <h2 id="debug" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-violet-600" /> 15. Debugging Metódico: Hipótesis y Reproducción
          </h2>
          <p>
            Cambiar líneas al azar esperando que un error desaparezca desperdicia horas. Aplica método científico al depurar: primero lee el mensaje de error completo y la línea exacta del stack trace; segundo, reproduce el fallo con un caso mínimo y constante; tercero, formula una hipótesis concreta e inspecciónala con breakpoints del depurador o logs estructurados; cuarto, añade una prueba automatizada que falle antes del arreglo y pase después para que el bug nunca regrese.
          </p>
          <ol className="list-decimal pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Lee el mensaje literal y la línea exacta:</strong> identifica qué variable vino <code>null</code> o qué parámetro falló.</li>
            <li><strong>Aísla entradas mínimas:</strong> reproduce el fallo fuera de la interfaz completa si es posible.</li>
            <li><strong>Inspecciona estado real, no suposiciones:</strong> confirma en runtime el valor recibido con debugger o log.</li>
            <li><strong>Corrige la causa raíz:</strong> evita parches superficiales que solo ocultan el síntoma.</li>
            <li><strong>Escribe un test de regresión:</strong> asegura en CI que ese mismo error no vuelva a ocurrir.</li>
          </ol>

          <h2 id="api" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Globe className="w-8 h-8 text-violet-600" /> 16. Diseño de APIs: REST, GraphQL y gRPC
          </h2>
          <p>
            Las aplicaciones modernas raramente viven aisladas; intercambian contratos a través de la red mediante APIs. Un buen contrato define con claridad métodos, códigos de estado, paginación y formato uniforme de errores para que tanto web como móvil o servicios terceros trabajen sin ambigüedad.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Estilo de API</th>
                  <th>Formato y transporte</th>
                  <th>Ventaja principal</th>
                  <th>Cuándo elegirlo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>REST (HTTP/JSON)</td>
                  <td>JSON sobre HTTP estándar</td>
                  <td>Simplicidad, caché HTTP nativa y herramientas universales</td>
                  <td>APIs públicas, SaaS web y CRUD de recursos claros</td>
                </tr>
                <tr>
                  <td>GraphQL</td>
                  <td>Consulta tipada sobre POST HTTP</td>
                  <td>El cliente solicita exactamente los campos que necesita</td>
                  <td>Clientes móviles/web con vistas muy complejas y variadas</td>
                </tr>
                <tr>
                  <td>gRPC</td>
                  <td>Protobuf binario sobre HTTP/2</td>
                  <td>Contratos estrictos generados y muy baja latencia</td>
                  <td>Comunicación interna entre microservicios backend</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="devops" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-violet-600" /> 17. DevOps Práctico: Variables de Entorno, Docker y CI/CD
          </h2>
          <p>
            Escribir software termina cuando corre de forma repetible fuera de tu computadora. Las prácticas base de DevOps accesibles desde el principio son tres: externalizar configuración por entorno mediante variables (desarrollo vs producción), empaquetar dependencias con un <code>Dockerfile</code> reproducible y configurar un pipeline mínimo de <strong>CI/CD</strong> (por ejemplo GitHub Actions) que ejecute linter, tests y build en cada pull request antes de fusionar a <code>main</code>.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Separación estricta de entornos:</strong> mantén bases de datos y credenciales independientes para desarrollo local, pruebas previas (<em>staging</em>) y producción real, evitando probar migraciones destructivas sobre datos reales de clientes.</li>
          </ul>
          <pre><code>{`# Dockerfile mínimo reproducible para una aplicación Node.js de producción
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
USER node
EXPOSE 3000
CMD ["node", "server.js"]`}</code></pre>

          <h2 id="ethics" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-violet-600" /> 18. Ética, Privacidad y Ruta Recomendada Según Tu Objetivo
          </h2>
          <p>
            Cada decisión técnica impacta en personas reales: recoger solo los datos personales indispensables, diseñar interfaces accesibles para lectores de pantalla y teclado, y explicar honestamente límites o riesgos de seguridad forma parte del oficio profesional tanto como saber escribir algoritmos eficientes.
          </p>
          <p>
            Antes de publicar cualquier herramienta web, comprueba tres mínimos éticos y de accesibilidad: navegación completa con teclado (<code>Tab</code> y <code>Enter</code>), contraste legible en textos y formularios, y un canal claro donde los usuarios puedan reportar errores o solicitar eliminación de su información personal.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Objetivo profesional</th>
                  <th>Base recomendada</th>
                  <th>Primer proyecto útil</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Desarrollo Web Full-Stack</td>
                  <td>HTML/CSS, JavaScript, TypeScript, React + SQL</td>
                  <td>Gestor de tareas o finanzas personales con login y API propia</td>
                </tr>
                <tr>
                  <td>Datos, Automatización e IA</td>
                  <td>Python 3.13+, SQL, APIs REST y Pydantic</td>
                  <td>Extractor automatizado de reportes CSV/JSON con alertas</td>
                </tr>
                <tr>
                  <td>Backend y Nube</td>
                  <td>Go, Rust o Node.js + PostgreSQL + Docker</td>
                  <td>API REST documentada con tests, caché y despliegue en contenedor</td>
                </tr>
                <tr>
                  <td>Aplicaciones Móviles</td>
                  <td>Flutter/Dart o React Native</td>
                  <td>App offline-first sincronizada con almacenamiento local</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-violet-600" /> Preguntas Frecuentes para Empezar a Programar
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-violet-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://developer.mozilla.org/es/docs/Learn_web_development" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">MDN Web Docs – Aprende desarrollo web desde cero</a></li>
              <li><a href="https://docs.python.org/es/3/tutorial/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Tutorial Oficial de Python en Español</a></li>
              <li><a href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">OWASP Top 10 – Estándar de Seguridad en Aplicaciones Web</a></li>
              <li><a href="https://git-scm.com/book/es/v2" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Pro Git Book – Control de Versiones (Español)</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Practica validando estructuras JSON de tus primeras APIs:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="aprender-a-programar" />

          <div className="bg-violet-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Elige tu siguiente especialización técnica
              </h2>
              <p className="text-violet-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Una vez domines estas bases, profundiza en nuestras guías prácticas de Python Moderno, JavaScript, SQL Avanzado o React 19.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-violet-600 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-violet-50 transition-all shadow-xl flex items-center gap-3">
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
