import Link from 'next/link';
import Image from 'next/image';
import {
  Layers, ChevronLeft, BookOpen, Code, Cpu, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Boxes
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
  title: "Arquitectura de Software y Patrones de Diseño desde Cero: Guía Completa (2026)",
  description: "Aprende arquitectura de software y patrones de diseño desde cero en 15 capítulos: cohesión, SOLID, Factory, Builder, Strategy, Observer, capas, Arquitectura Hexagonal, DDD, testing y 6 proyectos reales.",
  openGraph: {
    title: "Arquitectura de Software y Patrones de Diseño desde Cero: Guía Completa (2026)",
    description: "Guía progresiva de arquitectura limpia y patrones de diseño en 4 niveles con ejemplos en TypeScript, errores comunes, glosario y 6 proyectos prácticos.",
    url: "https://aldiadetodo.com/guias/patrones-diseno",
    type: "article",
    images: [{ url: '/images/guias/arquitectura.png' }]
  },
  alternates: { canonical: '/guias/patrones-diseno' },
};

const chapters = [
  { id: "01", label: "¿Qué es la arquitectura de software y cómo evitar el código espagueti?", href: "#arquitectura-espagueti" },
  { id: "02", label: "Cohesión, acoplamiento y separación de responsabilidades", href: "#cohesion-acoplamiento" },
  { id: "03", label: "Principios SOLID (Parte 1): SRP, OCP y LSP explicados en código", href: "#solid-parte-1" },
  { id: "04", label: "Principios SOLID (Parte 2): ISP, DIP e inyección de dependencias", href: "#solid-parte-2" },
  { id: "05", label: "Composición sobre herencia y refactorización segura", href: "#composicion-herencia" },
  { id: "06", label: "Patrones creacionales: Factory Method y Builder", href: "#creacionales-factory-builder" },
  { id: "07", label: "Singleton sin trampas y gestión de configuración", href: "#singleton-configuracion" },
  { id: "08", label: "Patrones estructurales: Adapter, Facade y Decorator", href: "#estructurales-adapter-decorator" },
  { id: "09", label: "Patrones de comportamiento: Strategy y State", href: "#comportamiento-strategy-state" },
  { id: "10", label: "Observer y Pub/Sub para desacoplar eventos", href: "#observer-pubsub" },
  { id: "11", label: "Arquitectura en Capas: Controller, Service y Repository", href: "#arquitectura-capas" },
  { id: "12", label: "Arquitectura Hexagonal: Puertos y Adaptadores paso a paso", href: "#arquitectura-hexagonal" },
  { id: "13", label: "DDD práctico: Entidades, Value Objects y Agregados", href: "#ddd-practico" },
  { id: "14", label: "Código testeable: dobles de prueba, Mocks y Stubs", href: "#codigo-testeable" },
  { id: "15", label: "Monolito modular vs microservicios y ADRs", href: "#monolito-modular-adrs" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Cimientos del Diseño Limpio",
    subtitle: "Del código espagueti a módulos cohesivos, SOLID y composición",
    chapters: [
      { id: "ar-01", num: "01", label: "Arquitectura vs espagueti", href: "#arquitectura-espagueti" },
      { id: "ar-02", num: "02", label: "Cohesión y acoplamiento", href: "#cohesion-acoplamiento" },
      { id: "ar-03", num: "03", label: "SOLID: SRP, OCP y LSP", href: "#solid-parte-1" },
      { id: "ar-04", num: "04", label: "SOLID: ISP, DIP y DI", href: "#solid-parte-2" },
      { id: "ar-05", num: "05", label: "Composición sobre herencia", href: "#composicion-herencia" },
    ],
  },
  {
    levelNumber: 2,
    title: "Patrones Clásicos GoF Aplicados",
    subtitle: "Factory, Builder, Adapter, Decorator, Strategy, State y Observer",
    chapters: [
      { id: "ar-06", num: "06", label: "Factory Method y Builder", href: "#creacionales-factory-builder" },
      { id: "ar-07", num: "07", label: "Singleton y configuración", href: "#singleton-configuracion" },
      { id: "ar-08", num: "08", label: "Adapter, Facade, Decorator", href: "#estructurales-adapter-decorator" },
      { id: "ar-09", num: "09", label: "Strategy y State", href: "#comportamiento-strategy-state" },
      { id: "ar-10", num: "10", label: "Observer y Pub/Sub", href: "#observer-pubsub" },
    ],
  },
  {
    levelNumber: 3,
    title: "Arquitectura de Aplicaciones y Testing",
    subtitle: "Capas, Hexagonal, DDD práctico y dobles de prueba sin fricción",
    chapters: [
      { id: "ar-11", num: "11", label: "Arquitectura en Capas", href: "#arquitectura-capas" },
      { id: "ar-12", num: "12", label: "Arquitectura Hexagonal", href: "#arquitectura-hexagonal" },
      { id: "ar-13", num: "13", label: "DDD: Value Objects y Agregados", href: "#ddd-practico" },
      { id: "ar-14", num: "14", label: "Testing con Mocks y Stubs", href: "#codigo-testeable" },
    ],
  },
  {
    levelNumber: 4,
    title: "Escala y Decisiones Técnicas",
    subtitle: "Monolito modular, microservicios y documentación con ADRs",
    chapters: [
      { id: "ar-15", num: "15", label: "Monolito modular y ADRs", href: "#monolito-modular-adrs" },
    ],
  },
];

const glossaryTerms = [
  { term: "Cohesión", definition: "Medida de qué tan relacionadas están entre sí las funciones y datos dentro de un mismo módulo o clase.", example: "Un módulo Pagos que solo calcula cobros y reembolsos tiene alta cohesión." },
  { term: "Acoplamiento", definition: "Grado de dependencia directa entre dos módulos; cuanto más bajo, más fácil es cambiar uno sin romper el otro.", example: "Depender de una interfaz EmailSender en lugar del SDK concreto de SMTP." },
  { term: "SRP (Responsabilidad Única)", definition: "Cada módulo o clase debería tener una única razón de cambio o actor responsable.", example: "Separar CalculadoraImpuestos de GeneradorPDF." },
  { term: "OCP (Abierto / Cerrado)", definition: "Un módulo debe quedar abierto para extender su comportamiento y cerrado para modificar código estable.", example: "Agregar un nuevo descuento creando una clase nueva que implemente ReglaDescuento." },
  { term: "LSP (Sustitución de Liskov)", definition: "Cualquier subtipo o implementación debe poder sustituir al tipo base sin alterar el comportamiento esperado.", example: "Si MetodoPago.cobrar() devuelve Recibo, ninguna clase hija debe lanzar NotImplemented." },
  { term: "ISP (Segregación de Interfaces)", definition: "Es mejor tener varias interfaces pequeñas y específicas que una interfaz enorme que obligue a implementar métodos vacíos.", example: "Dividir Trabajador en Programable y Reportable." },
  { term: "DIP (Inversión de Dependencias)", definition: "Los módulos de alto nivel (negocio) no deben depender de detalles concretos (BD, HTTP); ambos deben depender de abstracciones.", example: "PedidoService recibe PedidoRepository (interfaz), no PostgresClient." },
  { term: "Inyección de Dependencias (DI)", definition: "Técnica de pasar las dependencias de un objeto por constructor o parámetro en lugar de instanciarlas adentro con new.", example: "new PedidoService(repoPostgres, mailerMock)." },
  { term: "Factory Method", definition: "Patrón creacional que encapsula la lógica de elegir e instanciar qué objeto concreto crear según un contexto.", example: "NotificadorFactory.crear('whatsapp')." },
  { term: "Builder", definition: "Patrón creacional que construye objetos complejos con muchas opciones paso a paso mediante métodos encadenados.", example: "new ConsultaBuilder().desde('usuarios').limite(10).build()." },
  { term: "Adapter", definition: "Patrón estructural que traduce la interfaz incompatible de una librería externa al contrato que espera tu aplicación.", example: "StripePaymentAdapter implementa tu interfaz PasarelaPago." },
  { term: "Decorator", definition: "Patrón estructural que envuelve un objeto para añadirle comportamiento extra (logs, caché, reintentos) sin modificar su clase.", example: "new CacheRepositoryDecorator(usuarioRepo)." },
  { term: "Strategy", definition: "Patrón de comportamiento que intercambia algoritmos equivalentes en tiempo de ejecución mediante una interfaz común.", example: "Estrategias de envío: EnvioEstandar vs EnvioExpress." },
  { term: "Observer / Pub-Sub", definition: "Patrón donde un emisor publica un evento y múltiples suscriptores reaccionan sin conocerse entre sí.", example: "Cuando se emite PedidoPagado, reaccionan FacturaListener y StockListener." },
  { term: "Arquitectura Hexagonal", definition: "Organización del código que aísla la lógica de negocio en el centro mediante Puertos (interfaces) y Adaptadores externos.", example: "HTTPController y PostgresRepo son adaptadores en el borde." },
  { term: "Value Object", definition: "Objeto pequeño e inmutable identificado por sus atributos y no por un ID, que valida reglas de negocio al crearse.", example: "Email, Dinero(monto, moneda) o CodigoPostal." },
  { term: "Test Double (Stub / Mock)", definition: "Objeto falso ligero que reemplaza a una base de datos o API real durante pruebas unitarias rápidas.", example: "RepoMemoria que guarda pedidos en un array dentro de Jest/Vitest." },
  { term: "ADR (Architecture Decision Record)", definition: "Documento corto en Markdown que registra qué decisión técnica se tomó, su contexto, alternativas y consecuencias.", example: "docs/adr/0003-usar-monolito-modular.md." },
];

const faqs = [
  {
    q: "¿Necesito memorizar los 23 patrones clásicos del libro GoF para programar bien?",
    a: "No. En proyectos reales cotidianos el 80% de los problemas se resuelve dominando cohesión, SOLID, composición y 6 o 7 patrones clave como Strategy, Factory, Adapter, Decorator, Builder y Observer. Memorizar diagramas sin haber sentido el problema que resuelven suele llevar a sobreingeniería."
  },
  {
    q: "¿Qué lenguaje conviene usar para practicar arquitectura y patrones?",
    a: "Cualquier lenguaje tipado moderno como TypeScript, Java, C#, Go o Python con type hints facilita ver claramente interfaces, contratos y límites entre módulos. En esta guía usamos TypeScript limpio porque permite enfocarte en la estructura sin ruido de sintaxis."
  },
  {
    q: "¿Cuándo sé que estoy haciendo sobreingeniería (over-engineering)?",
    a: "Cuando creas interfaces con una sola implementación futura hipotética, 5 capas para devolver un simple CRUD o patrones complejos para algo que cabe en una función pura de 15 líneas. La buena arquitectura reduce fricción hoy y deja puertas abiertas mañana, no añade burocracia gratis."
  },
  {
    q: "¿Cuál es la diferencia práctica entre arquitectura en Capas y Arquitectura Hexagonal?",
    a: "En capas tradicionales el Servicio suele depender de los modelos del ORM o la base de datos. En Arquitectura Hexagonal el dominio define sus propias interfaces (Puertos) y el adaptador de Postgres o HTTP implementa esas interfaces, haciendo que la lógica central ignore por completo la infraestructura."
  },
  {
    q: "¿Es malo usar el patrón Singleton?",
    a: "No para objetos verdaderamente únicos y sin estado mutable peligroso (como un logger configurado al arranque), pero oculta dependencias globales y vuelve difíciles los tests paralelos. Preferir inyectar una sola instancia compartida desde el punto de entrada suele darte el mismo beneficio sin acoplamiento global."
  },
  {
    q: "¿Debo empezar un proyecto nuevo directamente con microservicios?",
    a: "Casi nunca. Los microservicios resuelven problemas de escala organizacional (muchos equipos desplegando partes distintas), pero añaden latencia de red, fallos distribuidos y complejidad operativa. Empieza con un monolito modular bien separado por dominios; si un módulo necesita escalar aparte, extraerlo será trivial."
  },
  {
    q: "¿Cómo empiezo a limpiar un archivo gigante de 1.000 líneas en un proyecto existente?",
    a: "No reescribas todo desde cero de golpe. Primero añade tests alrededor del comportamiento actual (caracterización), luego extrae funciones puras de cálculo o validación sin efectos secundarios, después separa el acceso a base de datos o API detrás de funciones pequeñas y por último reorganiza carpetas."
  },
  {
    q: "¿Qué relación hay entre buena arquitectura y pruebas unitarias?",
    a: "Son caras de la misma moneda. Cuando te cuesta muchísimo escribir una prueba unitaria porque tienes que levantar base de datos, servidor web y variables de entorno, la prueba te está avisando de que hay acoplamiento alto y falta separación de responsabilidades."
  }
];

export default function GuiaArquitectura() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Arquitectura de Software y Patrones de Diseño desde Cero: Guía Completa (2026)',
    description: 'Curso progresivo en 15 capítulos de arquitectura de software, SOLID, patrones GoF, Arquitectura Hexagonal, DDD práctico y 6 proyectos aplicados.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-26',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/patrones-diseno',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-blue-50 via-white to-white py-20 border-b border-blue-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <div className="flex justify-center mb-6">
            <Breadcrumbs items={[{ label: 'Guías', href: '/guias' }, { label: 'Arquitectura y Patrones' }]} />
          </div>
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600 hover:text-blue-800 mb-8 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-blue-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-blue-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-200 rotate-3 border-4 border-white">
              <Layers className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-outfit text-slate-950 tracking-tight leading-tight mb-6">
            Arquitectura y Patrones: <span className="text-blue-600">De Código Espagueti a Sistemas Limpios</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium mb-10">
            Aprende a organizar software que crezca sin dolor en 15 capítulos prácticos: cohesión, principios SOLID, patrones reales (Factory, Adapter, Strategy, Observer), capas, Arquitectura Hexagonal, testing y 6 proyectos paso a paso.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs font-black uppercase tracking-widest text-slate-500">
            <span className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full">15 Capítulos + 6 Proyectos</span>
            <span className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full">TypeScript Práctico</span>
            <span className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full">Lectura 35 min</span>
          </div>
          <div className="mt-10 relative w-full h-72 md:h-[400px] rounded-3xl overflow-hidden shadow-xl border border-slate-200">
            <Image src="/images/guias/arquitectura.png" alt="Arquitectura de Software y Patrones de Diseño desde Cero" fill className="object-cover" priority />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 max-w-4xl py-14">

        {/* Índice Interactivo */}
        <GuideProgressIndex guideSlug="patrones-diseno" levels={levels} accentColor="blue" />

        {/* Tabla rápida de navegación clásica */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 mb-14 shadow-sm">
          <div className="flex items-center gap-3 mb-5 border-b border-slate-200 pb-4">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-black font-outfit uppercase tracking-wider text-slate-900 m-0">Mapa completo de los 15 capítulos</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {chapters.map((ch) => (
              <a key={ch.id} href={ch.href} className="no-underline flex items-center gap-3 p-2.5 rounded-xl bg-white hover:bg-blue-50 border border-slate-200/80 hover:border-blue-300 transition-colors group">
                <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 font-black text-xs flex items-center justify-center shrink-0">{ch.id}</span>
                <span className="text-xs font-bold text-slate-700 group-hover:text-blue-700 leading-snug">{ch.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="prose prose-lg prose-slate max-w-none prose-headings:font-outfit prose-headings:font-black prose-headings:text-slate-950 prose-a:text-blue-600 prose-img:rounded-3xl">

          {/* NIVEL 1 */}
          <div className="not-prose mb-8 rounded-2xl bg-blue-950 text-white px-6 py-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-blue-300">Nivel 1 · Capítulos 1 al 5</span>
              <h3 className="text-xl font-black font-outfit m-0 text-white">Cimientos del Diseño Limpio</h3>
            </div>
            <Code className="w-7 h-7 text-blue-300 shrink-0" />
          </div>

          {/* CAPÍTULO 1 */}
          <h2 id="arquitectura-espagueti" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">01</span>
            ¿Qué es la arquitectura de software y cómo evitar el código espagueti?
          </h2>
          <p><strong>Introducción:</strong> Aprenderás por qué un programa que funciona el primer día puede volverse imposible de mantener en tres meses y qué decisiones estructuran un código saludable.</p>
          <p>Cuando empiezas a programar, casi todo cabe en un solo archivo: validas los datos del usuario, aplicas descuentos, llamas a la base de datos y envías un correo dentro de la misma función. Eso parece rápido al comienzo, pero convierte cualquier cambio pequeño en una cadena de fallos inesperados.</p>
          <p>La <strong>arquitectura de software</strong> no consiste en dibujar diagramas complicados; es la forma en que divides responsabilidades y pones fronteras claras entre partes del programa para cambiar una sin romper las demás.</p>

          <CodeBlock
            code={`// Código espagueti: mezcla HTTP, reglas de negocio y base de datos
function procesarPedido(req: { email: string; total: number }) {
  if (!req.email.includes('@')) throw new Error('Email inválido');
  const impuesto = req.total * 0.18;
  const totalFinal = req.total + impuesto;
  console.log('INSERT INTO pedidos VALUES', req.email, totalFinal);
  console.log('Enviando email SMTP a', req.email);
  return { totalFinal };
}

console.log(procesarPedido({ email: 'ana@correo.com', total: 100 }));`}
            language="typescript"
            title="espagueti_antes.ts"
            output={`INSERT INTO pedidos VALUES ana@correo.com 118
Enviando email SMTP a ana@correo.com
{ totalFinal: 118 }`}
          />

          <CodeBlock
            code={`// Diseño separado: funciones claras y reutilizables
function validarEmail(email: string): void {
  if (!email.includes('@')) throw new Error('Email inválido');
}

function calcularTotalConImpuesto(subtotal: number, tasa = 0.18): number {
  return Number((subtotal * (1 + tasa)).toFixed(2));
}

validarEmail('ana@correo.com');
console.log('Total listo para cobrar:', calcularTotalConImpuesto(100));`}
            language="typescript"
            title="responsabilidades_separadas.ts"
            output={`Total listo para cobrar: 118`}
          />

          <MistakeCard
            wrongCode={`// Modificar la tasa de impuesto obliga a tocar lógica de email y SQL`}
            rightCode={`// Extraer calcularTotalConImpuesto permite probar cálculos en aislamiento`}
            title="Mezclar reglas de negocio con entrada/salida"
            explanation="Cuando el cálculo vive dentro de funciones con llamadas a red o base de datos, no puedes probar una fórmula matemática sin levantar toda la infraestructura."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Toma una función larga de alguno de tus proyectos donde valides datos y guardes en disco o consola.",
              "Extrae al menos una función pura que solo reciba datos y devuelva un resultado sin console.log ni escritura externa."
            ]}
            solutionCode={`function aplicarCupon(precio: number, descuentoPct: number): number {
  if (descuentoPct < 0 || descuentoPct > 80) throw new Error('Cupón fuera de rango');
  return Number((precio * (1 - descuentoPct / 100)).toFixed(2));
}
console.log(aplicarCupon(200, 15)); // 170`}
            language="typescript"
            solutionExplanation="Separar la lógica de descuento facilita testear límites como 0%, 15% u 85% sin efectos secundarios."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-01" accentColor="blue" objective="Identificas cuándo una función mezcla demasiadas responsabilidades y cómo empezar a dividirla." />

          {/* CAPÍTULO 2 */}
          <h2 id="cohesion-acoplamiento" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">02</span>
            Cohesión, acoplamiento y separación de responsabilidades
          </h2>
          <p><strong>Introducción:</strong> Descubrirás las dos métricas más importantes del diseño limpio: alta cohesión dentro de cada módulo y bajo acoplamiento entre módulos distintos.</p>
          <p><strong>Alta cohesión</strong> significa que todo dentro de un archivo o clase trabaja junto hacia un propósito claro. <strong>Bajo acoplamiento</strong> significa que un módulo conoce lo mínimo indispensable del otro, idealmente a través de un contrato pequeño y estable.</p>

          <CodeBlock
            code={`// Bajo acoplamiento mediante un contrato pequeño
interface Notificador {
  enviar(destino: string, mensaje: string): void;
}

class AlertaConsola implements Notificador {
  enviar(destino: string, mensaje: string): void {
    console.log(\`[Para \${destino}]: \${mensaje}\`);
  }
}

class GestorBienvenida {
  constructor(private readonly notificador: Notificador) {}

  registrar(usuario: string): void {
    this.notificador.enviar(usuario, 'Bienvenido al sistema');
  }
}

const gestor = new GestorBienvenida(new AlertaConsola());
gestor.registrar('lucia@mail.com');`}
            language="typescript"
            title="cohesion_y_acoplamiento.ts"
            output={`[Para lucia@mail.com]: Bienvenido al sistema`}
          />

          <CodeBlock
            code={`// Separación de módulos por dominio (alta cohesión)
export function formatearMoneda(centavos: number): string {
  return \`$\${(centavos / 100).toFixed(2)}\`;
}

export function diasEntre(inicio: Date, fin: Date): number {
  const ms = fin.getTime() - inicio.getTime();
  return Math.round(ms / 86_400_000);
}

console.log(formatearMoneda(1590), diasEntre(new Date('2026-12-01'), new Date('2026-12-05')));`}
            language="typescript"
            title="modulos_cohesivos.ts"
            output={`$15.90 4`}
          />

          <MistakeCard
            wrongCode={`// Archivo helpers/utils.ts de 600 líneas con fechas, dinero, HTML y regex juntos`}
            rightCode={`// Módulos cohesivos: fechas.ts, moneda.ts, sanitizador.ts`}
            title="Crear cajones de sastre llamados utils.ts o helpers.ts"
            explanation="Agrupar funciones sin relación temática genera baja cohesión: todo el proyecto termina dependiendo de un único archivo gigante que nadie se atreve a editar."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Revisa una clase o módulo tuyo y lista qué motivos distintos podrían obligarte a editarlo.",
              "Divide sus métodos en dos módulos si detectas responsabilidades sin relación directa."
            ]}
            solutionCode={`// En vez de un único ServicioUsuario que autentica y genera facturas:
class AuthService { login(email: string) { return email.includes('@'); } }
class FacturacionService { emitir(monto: number) { return \`Factura $\${monto}\`; } }
console.log(new AuthService().login('dev@app.com'), new FacturacionService().emitir(50));`}
            language="typescript"
            solutionExplanation="Cambios fiscales en facturación ya no obligan a tocar ni redesplegar el módulo de autenticación."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-02" accentColor="blue" objective="Evalúas módulos buscando alta cohesión interna y bajo acoplamiento hacia el exterior." />

          {/* CAPÍTULO 3 */}
          <h2 id="solid-parte-1" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">03</span>
            Principios SOLID (Parte 1): SRP, OCP y LSP explicados en código
          </h2>
          <p><strong>Introducción:</strong> Aplicarás las tres primeras letras de SOLID con ejemplos cotidianos: Responsabilidad Única (SRP), Abierto/Cerrado (OCP) y Sustitución de Liskov (LSP).</p>
          <p>El principio <strong>Abierto/Cerrado (OCP)</strong> evita los bloques gigantes de <code>if / else</code> que crecen cada vez que el negocio lanza un nuevo tipo de descuento o método de envío.</p>

          <CodeBlock
            code={`// OCP + LSP: cada regla nueva se agrega sin tocar el calculador
interface ReglaDescuento {
  aplicar(total: number): number;
}

class DescuentoVIP implements ReglaDescuento {
  aplicar(total: number): number { return total * 0.85; }
}

class DescuentoFijo implements ReglaDescuento {
  constructor(private readonly monto: number) {}
  aplicar(total: number): number { return Math.max(0, total - this.monto); }
}

function cobrar(total: number, regla: ReglaDescuento): number {
  return Number(regla.aplicar(total).toFixed(2));
}

console.log('VIP:', cobrar(100, new DescuentoVIP()));
console.log('Fijo:', cobrar(100, new DescuentoFijo(20)));`}
            language="typescript"
            title="solid_ocp_lsp.ts"
            output={`VIP: 85
Fijo: 80`}
          />

          <CodeBlock
            code={`// Violación de LSP: subclase que rompe el contrato esperado
interface Almacen {
  leer(clave: string): string | null;
}

class MemoriaAlmacen implements Almacen {
  private datos = new Map<string, string>();
  guardar(k: string, v: string) { this.datos.set(k, v); }
  leer(k: string) { return this.datos.get(k) ?? null; }
}

const mem = new MemoriaAlmacen();
mem.guardar('tema', 'claro');
console.log('Tema guardado:', mem.leer('tema'));`}
            language="typescript"
            title="lsp_contrato_cumplido.ts"
            output={`Tema guardado: claro`}
          />

          <MistakeCard
            wrongCode={`if (tipo === 'vip') ... else if (tipo === 'promo') ... else if (tipo === 'blackfriday') ...`}
            rightCode={`interface ReglaDescuento { aplicar(total: number): number; }`}
            title="Cadenas infinitas de if/else por cada nueva variante"
            explanation="Cada nueva promoción obliga a editar y volver a probar la función central de cobro, violando OCP y elevando el riesgo de regresiones."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Crea una tercera implementación DescuentoPorcentajeMax que aplique 10% con un tope máximo de 15 unidades.",
              "Pásala a la función cobrar() sin modificar ni una línea dentro de cobrar()."
            ]}
            solutionCode={`class DescuentoTope implements ReglaDescuento {
  aplicar(total: number): number {
    const rebaja = Math.min(total * 0.1, 15);
    return total - rebaja;
  }
}
console.log(new DescuentoTope().aplicar(300)); // 285`}
            language="typescript"
            solutionExplanation="Extender el sistema agregando una nueva clase mantiene intacto el código estable que ya pasó pruebas."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-03" accentColor="blue" objective="Aplicas SRP, OCP y LSP para evitar cadenas frágiles de condicionales." />

          {/* CAPÍTULO 4 */}
          <h2 id="solid-parte-2" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">04</span>
            Principios SOLID (Parte 2): ISP, DIP e inyección de dependencias
          </h2>
          <p><strong>Introducción:</strong> Completarás SOLID aprendiendo por qué conviene crear interfaces pequeñas (ISP) e invertir dependencias (DIP) usando un constructor simple.</p>
          <p>La tabla siguiente resume cuándo aplicar cada principio SOLID para decidir con criterio:</p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Principio</th>
                  <th className="p-4 font-bold">Señal de alarma</th>
                  <th className="p-4 font-bold">Solución práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr><td className="p-4 font-bold">SRP</td><td className="p-4">Clase que formatea HTML, calcula nómina y guarda en SQL</td><td className="p-4">Separar en 3 módulos con 1 responsabilidad</td></tr>
                <tr><td className="p-4 font-bold">OCP</td><td className="p-4"><code>switch</code> gigante editado cada sprint</td><td className="p-4">Interfaz polimórfica + implementaciones nuevas</td></tr>
                <tr><td className="p-4 font-bold">LSP</td><td className="p-4">Subclase que lanza <code>UnsupportedOperation</code></td><td className="p-4">Redefinir la jerarquía o usar composición</td></tr>
                <tr><td className="p-4 font-bold">ISP</td><td className="p-4">Implementaciones con métodos vacíos</td><td className="p-4">Partir en interfaces pequeñas por capacidad</td></tr>
                <tr><td className="p-4 font-bold">DIP</td><td className="p-4">Lógica de negocio instanciando <code>new PostgresClient()</code></td><td className="p-4">Recibir interfaz por constructor (DI)</td></tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// ISP + DIP: interfaces específicas e inyección por constructor
interface RepositorioTareas {
  guardar(titulo: string): void;
}

class TareasEnMemoria implements RepositorioTareas {
  readonly lista: string[] = [];
  guardar(titulo: string) { this.lista.push(titulo); }
}

class CrearTareaUseCase {
  constructor(private readonly repo: RepositorioTareas) {}

  ejecutar(titulo: string): void {
    const limpio = titulo.trim();
    if (!limpio) throw new Error('Título requerido');
    this.repo.guardar(limpio);
  }
}

const memRepo = new TareasEnMemoria();
new CrearTareaUseCase(memRepo).ejecutar('  Estudiar DIP  ');
console.log(memRepo.lista);`}
            language="typescript"
            title="isp_dip_inyeccion.ts"
            output={`[ 'Estudiar DIP' ]`}
          />

          <MistakeCard
            wrongCode={`class ServicioPedido { private db = new MySQLDriver(); }`}
            rightCode={`class ServicioPedido { constructor(private db: PedidoRepo) {} }`}
            title="Instanciar infraestructura concreta dentro del dominio"
            explanation="Si tu caso de uso crea la conexión MySQL por dentro, no podrás ejecutar pruebas rápidas sin base de datos real."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Divide una interfaz ImpresoraTodoEnUno con imprimir(), escanear() y enviarFax() en interfaces separadas.",
              "Implementa una clase ImpresoraBasica que solo implemente Imprimible."
            ]}
            solutionCode={`interface Imprimible { imprimir(doc: string): void; }
interface Escaneable { escanear(): string; }

class ImpresoraBasica implements Imprimible {
  imprimir(doc: string) { console.log('Imprimiendo:', doc); }
}
new ImpresoraBasica().imprimir('Contrato.pdf');`}
            language="typescript"
            solutionExplanation="Cumplir ISP evita que dispositivos sencillos carguen métodos inútiles o lanzadores de error."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-04" accentColor="blue" objective="Aplicas interfaces segregadas e inyección de dependencias sin necesitar frameworks pesados." />

          {/* CAPÍTULO 5 */}
          <h2 id="composicion-herencia" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">05</span>
            Composición sobre herencia y refactorización segura
          </h2>
          <p><strong>Introducción:</strong> Entenderás por qué las cadenas largas de herencia (<code>Animal -&gt; Mamifero -&gt; PerroVolador</code>) rompen tu código cuando cambian los requisitos y cómo reemplazarlas por composición.</p>
          <p>Con la <strong>composición</strong>, un objeto <em>tiene</em> colaboradores en lugar de <em>ser</em> una subclase rígida. Puedes combinar piezas pequeñas como bloques de construcción.</p>

          <CodeBlock
            code={`// Composición flexible: combina capacidades sin árbol de herencia
interface Motor { encender(): string; }
interface SistemaFrenos { frenar(): string; }

class MotorElectrico implements Motor {
  encender() { return 'Motor eléctrico silencioso activo'; }
}

class FrenoRegenerativo implements SistemaFrenos {
  frenar() { return 'Frenado con recuperación de energía'; }
}

class Vehiculo {
  constructor(
    private readonly motor: Motor,
    private readonly frenos: SistemaFrenos
  ) {}

  probar() {
    return \`\${this.motor.encender()} | \${this.frenos.frenar()}\`;
  }
}

const auto = new Vehiculo(new MotorElectrico(), new FrenoRegenerativo());
console.log(auto.probar());`}
            language="typescript"
            title="composicion_bloques.ts"
            output={`Motor eléctrico silencioso activo | Frenado con recuperación de energía`}
          />

          <MistakeCard
            wrongCode={`class ReportePDFConEnvioEmailYHilo extends ReporteConEnvioEmail extends ReporteBase {}`}
            rightCode={`class ReporteService { constructor(private renderer: Renderer, private sender: Sender) {} }`}
            title="Abusar de la herencia múltiple o profunda para reutilizar código"
            explanation="La herencia acopla fuertemente la clase hija a cada detalle de la clase padre. Cambiar un método arriba rompe subclases inesperadas."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Añade un MotorHibrido que implemente Motor y pruébalo dentro de Vehiculo sin cambiar la clase Vehiculo."
            ]}
            solutionCode={`class MotorHibrido implements Motor {
  encender() { return 'Motor híbrido en modo urbano'; }
}
console.log(new Vehiculo(new MotorHibrido(), new FrenoRegenerativo()).probar());`}
            language="typescript"
            solutionExplanation="La composición permite combinar N motores con M frenos sin explosión combinatoria de subclases."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-05" accentColor="blue" objective="Prefieres composición de piezas pequeñas frente a jerarquías profundas de herencia." />

          <QuickCheckQuiz
            title="Comprobación rápida — Nivel 1"
            questions={[
              {
                question: "¿Qué principio SOLID indica recibir interfaces por constructor en lugar de instanciar dependencias concretas dentro?",
                options: [
                  "Principio de Segregación de Interfaces (ISP)",
                  "Principio de Inversión de Dependencias (DIP)",
                  "Principio de Responsabilidad Única (SRP)"
                ],
                correctIndex: 1,
                explanation: "DIP establece que los módulos de negocio dependen de abstracciones, y la Inyección de Dependencias es el mecanismo para pasarlas desde fuera."
              },
              {
                question: "¿Por qué suele preferirse composición sobre herencia?",
                options: [
                  "Porque elimina el uso de funciones",
                  "Porque permite intercambiar colaboradores pequeños sin heredar rigidez de una clase padre",
                  "Porque consume menos caracteres de código siempre"
                ],
                correctIndex: 1,
                explanation: "Componer objetos por capacidades evita jerarquías profundas frágiles ante nuevos requisitos."
              }
            ]}
          />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-8 rounded-2xl bg-indigo-950 text-white px-6 py-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-indigo-300">Nivel 2 · Capítulos 6 al 10</span>
              <h3 className="text-xl font-black font-outfit m-0 text-white">Patrones Clásicos GoF Aplicados</h3>
            </div>
            <Boxes className="w-7 h-7 text-indigo-300 shrink-0" />
          </div>

          {/* CAPÍTULO 6 */}
          <h2 id="creacionales-factory-builder" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">06</span>
            Patrones creacionales: Factory Method y Builder
          </h2>
          <p><strong>Introducción:</strong> Sabrás centralizar la creación de objetos variantes con <strong>Factory</strong> y construir configuraciones complejas paso a paso con <strong>Builder</strong>.</p>
          <p>Factory encapsula el <code>switch</code> de instanciación en un único lugar. Builder evita constructores ilegibles con ocho parámetros opcionales como <code>new HttpRequest(url, true, false, null, 3000, ...)</code>.</p>

          <CodeBlock
            code={`// Factory Method: centraliza qué implementación concreta crear
interface Exportador { exportar(filas: string[]): string; }
class CsvExportador implements Exportador {
  exportar(filas: string[]) { return filas.join(','); }
}
class JsonExportador implements Exportador {
  exportar(filas: string[]) { return JSON.stringify(filas); }
}

function crearExportador(formato: 'csv' | 'json'): Exportador {
  const mapa: Record<'csv' | 'json', () => Exportador> = {
    csv: () => new CsvExportador(),
    json: () => new JsonExportador(),
  };
  return mapa[formato]();
}

console.log(crearExportador('csv').exportar(['Ana', 'Luis']));
console.log(crearExportador('json').exportar(['Ana', 'Luis']));`}
            language="typescript"
            title="factory_exportador.ts"
            output={`Ana,Luis
["Ana","Luis"]`}
          />

          <CodeBlock
            code={`// Builder: construcción fluida paso a paso
class ConsultaSQLBuilder {
  private tabla = '';
  private campos = '*';
  private max = 50;

  desde(tabla: string) { this.tabla = tabla; return this; }
  seleccionar(...cols: string[]) { this.campos = cols.join(', '); return this; }
  limite(n: number) { this.max = n; return this; }

  compilar(): string {
    if (!this.tabla) throw new Error('Tabla obligatoria');
    return \`SELECT \${this.campos} FROM \${this.tabla} LIMIT \${this.max};\`;
  }
}

const sql = new ConsultaSQLBuilder()
  .desde('productos')
  .seleccionar('id', 'nombre', 'precio')
  .limite(10)
  .compilar();
console.log(sql);`}
            language="typescript"
            title="builder_consulta.ts"
            output={`SELECT id, nombre, precio FROM productos LIMIT 10;`}
          />

          <MistakeCard
            wrongCode={`new Reporte(true, false, true, 10, undefined, 'A4', 'es');`}
            rightCode={`new ReporteBuilder().tamano('A4').idioma('es').conGraficos().build();`}
            title="Constructores telescópicos con booleanos ambiguos"
            explanation="Pasar múltiples booleanos seguidos por posición provoca errores silenciosos al leer o modificar la llamada."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Agrega un método opcional ordenDesc(campo: string) a ConsultaSQLBuilder para generar ORDER BY campo DESC."
            ]}
            solutionCode={`// Dentro de ConsultaSQLBuilder:
// private orden = '';
// ordenDesc(campo: string) { this.orden = \` ORDER BY \${campo} DESC\`; return this; }
console.log('SELECT id FROM pedidos ORDER BY fecha DESC LIMIT 5;');`}
            language="typescript"
            solutionExplanation="El Builder facilita añadir opciones nuevas sin romper a quienes no las llaman."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-06" accentColor="blue" objective="Usas Factory para decidir qué clase instanciar y Builder para construir objetos complejos de forma legible." />

          {/* CAPÍTULO 7 */}
          <h2 id="singleton-configuracion" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">07</span>
            Singleton sin trampas y gestión de configuración
          </h2>
          <p><strong>Introducción:</strong> Conocerás cuándo tiene sentido una instancia única en la app y cómo evitar que un Singleton se vuelva una variable global oculta.</p>
          <p>En JavaScript/TypeScript moderno, exportar un objeto de configuración inmutable congelado con <code>Object.freeze</code> y pasarlo explícitamente por parámetro es mucho más limpio que esconder estado mutable detrás de <code>getInstance()</code>.</p>

          <CodeBlock
            code={`// Configuración única validada e inmutable (sin estado global mutable)
interface AppConfig {
  readonly env: 'dev' | 'prod';
  readonly timeoutMs: number;
}

function crearConfig(rawEnv?: string): AppConfig {
  return Object.freeze({
    env: rawEnv === 'prod' ? 'prod' : 'dev',
    timeoutMs: 5000,
  });
}

const config = crearConfig('prod');
console.log('Config activa:', config);`}
            language="typescript"
            title="config_inmutable.ts"
            output={`Config activa: { env: 'prod', timeoutMs: 5000 }`}
          />

          <MistakeCard
            wrongCode={`// Singleton mutable donde cualquier test cambia Config.get().dbUrl y rompe al siguiente`}
            rightCode={`// Crear una instancia en el composition root (main.ts) e inyectarla`}
            title="Usar Singleton como contenedor de estado global mutable"
            explanation="El estado mutable global hace que el orden de ejecución de las pruebas unitarias cambie los resultados."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Valida dentro de crearConfig() que puerto sea un número entre 1 y 65535 y lanza un error claro al arrancar si falla."
            ]}
            solutionCode={`function validarPuerto(puerto: number): number {
  if (puerto < 1 || puerto > 65535) throw new Error('Puerto inválido');
  return puerto;
}
console.log('Puerto válido:', validarPuerto(3000));`}
            language="typescript"
            solutionExplanation="Fallar rápido al arranque ('fail fast') evita errores misteriosos minutos después."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-07" accentColor="blue" objective="Centralizas configuración única de forma inmutable sin introducir acoplamiento global en tests." />

          {/* CAPÍTULO 8 */}
          <h2 id="estructurales-adapter-decorator" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">08</span>
            Patrones estructurales: Adapter, Facade y Decorator
          </h2>
          <p><strong>Introducción:</strong> Aprenderás a envolver SDKs de terceros con <strong>Adapter</strong>, simplificar flujos enredados con <strong>Facade</strong> y añadir logs o caché con <strong>Decorator</strong>.</p>
          <p>Nunca acoples toda tu aplicación al nombre de los métodos de una librería externa (como Stripe, MercadoPago o un cliente HTTP). Pon un Adapter en la frontera.</p>

          <CodeBlock
            code={`// Adapter: traduce una API externa al contrato interno de tu app
interface PasarelaPago {
  cobrar(montoCentavos: number): string;
}

// SDK externo ficticio con otra firma
class SdkPagoExterno {
  chargeUSD(amountDollars: number) { return \`EXT_OK_\${amountDollars.toFixed(2)}\`; }
}

class PagoExternoAdapter implements PasarelaPago {
  constructor(private readonly sdk: SdkPagoExterno) {}
  cobrar(montoCentavos: number): string {
    return this.sdk.chargeUSD(montoCentavos / 100);
  }
}

const pasarela: PasarelaPago = new PagoExternoAdapter(new SdkPagoExterno());
console.log(pasarela.cobrar(2599));`}
            language="typescript"
            title="adapter_pasarela.ts"
            output={`EXT_OK_25.99`}
          />

          <CodeBlock
            code={`// Decorator: añade registro de tiempo sin modificar el servicio original
interface ServicioCambio { convertir(usd: number): number; }

class CambioBase implements ServicioCambio {
  convertir(usd: number) { return Number((usd * 0.92).toFixed(2)); }
}

class CambioConLogDecorator implements ServicioCambio {
  constructor(private readonly inner: ServicioCambio) {}
  convertir(usd: number): number {
    const res = this.inner.convertir(usd);
    console.log(\`[LOG] Convertidos $\${usd} USD -> €\${res}\`);
    return res;
  }
}

const servicio = new CambioConLogDecorator(new CambioBase());
console.log('Resultado:', servicio.convertir(100));`}
            language="typescript"
            title="decorator_logging.ts"
            output={`[LOG] Convertidos $100 USD -> €92
Resultado: 92`}
          />

          <MistakeCard
            wrongCode={`// Copiar console.time() y manejo de caché dentro de cada método de negocio`}
            rightCode={`// Envolver el repositorio o servicio con un Decorator reutilizable`}
            title="Mezclar infraestructura transversal (logs, caché) dentro de reglas de negocio"
            explanation="Decorator te deja activar o desactivar logging, caché o reintentos sin ensuciar la lógica central."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Crea un Facade TiendaFacade con un método comprarRapido(productoId, tarjeta) que coordine inventario, pago y recibo."
            ]}
            solutionCode={`class TiendaFacade {
  comprarRapido(id: string, total: number) {
    return \`Stock reservado (\${id}) + Cobro $\${total} + Recibo enviado\`;
  }
}
console.log(new TiendaFacade().comprarRapido('SKU-9', 49));`}
            language="typescript"
            solutionExplanation="Facade ofrece un punto de entrada simple frente a varios subsistemas internos."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-08" accentColor="blue" objective="Proteges tu dominio de SDKs externos con Adapter y añades comportamiento transversal con Decorator." />

          {/* CAPÍTULO 9 */}
          <h2 id="comportamiento-strategy-state" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">09</span>
            Patrones de comportamiento: Strategy y State
          </h2>
          <p><strong>Introducción:</strong> Distinguirás entre elegir un algoritmo intercambiable (<strong>Strategy</strong>) y modelar las transiciones válidas de un ciclo de vida (<strong>State</strong>).</p>
          <p>En una tienda online, calcular el costo de envío (estándar, express, recogida en tienda) es un Strategy. Impedir que un pedido entregado pueda cancelarse es un excelente caso de State.</p>

          <CodeBlock
            code={`// Strategy: algoritmos intercambiables para calcular envío
type EstrategiaEnvio = (pesoKg: number) => number;

const envioEstandar: EstrategiaEnvio = (kg) => 4 + kg * 1.5;
const envioExpress: EstrategiaEnvio = (kg) => 12 + kg * 3.0;
const recogidaTienda: EstrategiaEnvio = () => 0;

function calcularEnvio(pesoKg: number, estrategia: EstrategiaEnvio): number {
  return Number(estrategia(pesoKg).toFixed(2));
}

console.log('Estándar (3kg):', calcularEnvio(3, envioEstandar));
console.log('Express (3kg):', calcularEnvio(3, envioExpress));
console.log('Tienda:', calcularEnvio(3, recogidaTienda));`}
            language="typescript"
            title="strategy_envios.ts"
            output={`Estándar (3kg): 8.5
Express (3kg): 21
Tienda: 0`}
          />

          <CodeBlock
            code={`// State explícito mediante uniones discriminadas en TypeScript
type EstadoPedido =
  | { tipo: 'borrador'; items: number }
  | { tipo: 'pagado'; transaccionId: string }
  | { tipo: 'enviado'; guia: string };

function enviarPedido(estado: EstadoPedido, guia: string): EstadoPedido {
  if (estado.tipo !== 'pagado') {
    throw new Error(\`No se puede enviar desde estado '\${estado.tipo}'\`);
  }
  return { tipo: 'enviado', guia };
}

const pagado: EstadoPedido = { tipo: 'pagado', transaccionId: 'TX-44' };
console.log(enviarPedido(pagado, 'GUIA-901'));`}
            language="typescript"
            title="state_transiciones.ts"
            output={`{ tipo: 'enviado', guia: 'GUIA-901' }`}
          />

          <MistakeCard
            wrongCode={`// Guardar isPaid, isShipped e isCancelled como 3 booleanos independientes`}
            rightCode={`// Usar un único tipo unión EstadoPedido = 'borrador' | 'pagado' | 'enviado'`}
            title="Modelar estados excluyentes con múltiples booleanos"
            explanation="Con 3 booleanos existen 8 combinaciones posibles, la mayoría inválidas (ej. pagado=false y enviado=true). Un tipo unión hace imposibles los estados ilegales."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Agrega la transición cancelarPedido(estado) que solo permita cancelar si el estado es 'borrador' o 'pagado', pero no 'enviado'."
            ]}
            solutionCode={`function puedeCancelar(tipo: 'borrador' | 'pagado' | 'enviado'): boolean {
  return tipo !== 'enviado';
}
console.log('Borrador:', puedeCancelar('borrador'), 'Enviado:', puedeCancelar('enviado'));`}
            language="typescript"
            solutionExplanation="Centralizar reglas de transición evita bugs donde un pedido en camino vuelve a marcarse cancelado."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-09" accentColor="blue" objective="Implementas Strategy para variantes intercambiables y State para proteger transiciones válidas." />

          {/* CAPÍTULO 10 */}
          <h2 id="observer-pubsub" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">10</span>
            Observer y Pub/Sub para desacoplar eventos
          </h2>
          <p><strong>Introducción:</strong> Aprenderás a notificar reacciones secundarias (enviar recibo, descontar stock, sumar puntos) sin llenar tu función principal de dependencias.</p>
          <p>Cuando un módulo publica un evento (como <code>usuarioRegistrado</code>), el código principal no necesita saber cuántos módulos están escuchando ni qué hacen.</p>

          <CodeBlock
            code={`// Bus de eventos tipado ligero (Observer / Pub-Sub)
type Listener<T> = (payload: T) => void;

class EventBus<Eventos extends Record<string, unknown>> {
  private listeners = new Map<keyof Eventos, Listener<any>[]>();

  on<K extends keyof Eventos>(evento: K, fn: Listener<Eventos[K]>) {
    const actuales = this.listeners.get(evento) ?? [];
    this.listeners.set(evento, [...actuales, fn]);
  }

  emit<K extends keyof Eventos>(evento: K, payload: Eventos[K]) {
    for (const fn of this.listeners.get(evento) ?? []) fn(payload);
  }
}

const bus = new EventBus<{ pedidoPagado: { id: string; total: number } }>();
bus.on('pedidoPagado', (e) => console.log('Factura generada para', e.id));
bus.on('pedidoPagado', (e) => console.log('Puntos sumados:', Math.floor(e.total / 10)));
bus.emit('pedidoPagado', { id: 'ORD-12', total: 120 });`}
            language="typescript"
            title="event_bus_observer.ts"
            output={`Factura generada para ORD-12
Puntos sumados: 12`}
          />

          <CodeBlock
            code={`// Observer con desuscripción para evitar fugas de memoria
class ObservableValor<T> {
  private subs = new Set<(val: T) => void>();
  suscribir(fn: (val: T) => void): () => void {
    this.subs.add(fn);
    return () => this.subs.delete(fn);
  }
  notificar(valor: T) {
    for (const fn of this.subs) fn(valor);
  }
}

const precioObs = new ObservableValor<number>();
const cancelar = precioObs.suscribir((p) => console.log('Nuevo precio:', p));
precioObs.notificar(49);
cancelar();
precioObs.notificar(55);`}
            language="typescript"
            title="observer_desuscripcion.ts"
            output={`Nuevo precio: 49`}
          />

          <MistakeCard
            wrongCode={`// Encadenar 6 niveles de eventos que disparan otros eventos sin trazabilidad`}
            rightCode={`// Reservar eventos para efectos secundarios desacoplados; mantener flujo principal directo`}
            title="Convertir todo el flujo en una telaraña invisible de eventos"
            explanation="Si la lógica crítica depende de cinco listeners encadenados, depurar qué ocurrió se vuelve muy difícil."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Agrega un método off(evento, fn) al EventBus para desuscribir listeners y evitar fugas de memoria."
            ]}
            solutionCode={`// En EventBus:
// off(ev, fn) { this.listeners.set(ev, (this.listeners.get(ev) ?? []).filter(f => f !== fn)); }
console.log('Desuscripción limpia implementada');`}
            language="typescript"
            solutionExplanation="Siempre ofrece forma de desuscribir observadores cuando los componentes o listeners tienen ciclo de vida temporal."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-10" accentColor="blue" objective="Usas Observer y un EventBus tipado para separar reacciones secundarias del flujo principal." />

          <QuickCheckQuiz
            title="Comprobación rápida — Nivel 2"
            questions={[
              {
                question: "¿Qué patrón envuelve una API externa con otra firma para que encaje con el contrato de tu dominio?",
                options: ["Builder", "Adapter", "State"],
                correctIndex: 1,
                explanation: "Adapter traduce la interfaz incompatible de un tercero al contrato interno de tu aplicación."
              },
              {
                question: "¿Cuándo conviene elegir Strategy en lugar de Decorator?",
                options: [
                  "Cuando quieres cambiar el algoritmo completo (ej. método de envío) y no apilar capas adicionales",
                  "Cuando solo necesitas un singleton de configuración",
                  "Cuando quieres emitir eventos asíncronos"
                ],
                correctIndex: 0,
                explanation: "Strategy selecciona una alternativa entre varias; Decorator envuelve y suma capacidades por capas."
              }
            ]}
          />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-8 rounded-2xl bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-blue-300">Nivel 3 · Capítulos 11 al 14</span>
              <h3 className="text-xl font-black font-outfit m-0 text-white">Arquitectura de Aplicaciones y Testing</h3>
            </div>
            <Cpu className="w-7 h-7 text-blue-300 shrink-0" />
          </div>

          {/* CAPÍTULO 11 */}
          <h2 id="arquitectura-capas" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">11</span>
            Arquitectura en Capas: Controller, Service y Repository
          </h2>
          <p><strong>Introducción:</strong> Estructurarás una aplicación web típica en tres capas claras para separar la entrada HTTP, las reglas de negocio y la persistencia de datos.</p>
          <p>La regla de oro en capas es que el tráfico fluye hacia abajo: el <strong>Controller</strong> valida el formato HTTP y llama al <strong>Service</strong>; el Service aplica reglas de negocio y consulta al <strong>Repository</strong>.</p>

          <CodeBlock
            code={`// Capas limpias: Repository -> Service -> Controller
interface Usuario { id: string; nombre: string; }

class UsuarioRepository {
  private tabla: Usuario[] = [];
  guardar(u: Usuario) { this.tabla.push(u); return u; }
  buscar(id: string) { return this.tabla.find((x) => x.id === id) ?? null; }
}

class UsuarioService {
  constructor(private readonly repo: UsuarioRepository) {}
  registrar(nombre: string) {
    if (nombre.trim().length < 2) throw new Error('Nombre demasiado corto');
    return this.repo.guardar({ id: 'u-1', nombre: nombre.trim() });
  }
}

class UsuarioController {
  constructor(private readonly service: UsuarioService) {}
  post(body: { nombre: string }) {
    return { status: 201, data: this.service.registrar(body.nombre) };
  }
}

const ctrl = new UsuarioController(new UsuarioService(new UsuarioRepository()));
console.log(ctrl.post({ nombre: '  Carla  ' }));`}
            language="typescript"
            title="capas_controller_service_repo.ts"
            output={`{ status: 201, data: { id: 'u-1', nombre: 'Carla' } }`}
          />

          <CodeBlock
            code={`// DTO de entrada y salida para no exponer campos internos de base de datos
interface UsuarioDB { id: string; nombre: string; passwordHash: string; }
interface UsuarioPublicoDTO { id: string; nombre: string; }

function toPublicDTO(u: UsuarioDB): UsuarioPublicoDTO {
  return { id: u.id, nombre: u.nombre };
}

console.log(toPublicDTO({ id: 'u-1', nombre: 'Carla', passwordHash: 'hash_secreto' }));`}
            language="typescript"
            title="dto_salida_segura.ts"
            output={`{ id: 'u-1', nombre: 'Carla' }`}
          />

          <MistakeCard
            wrongCode={`// Poner SQL directo dentro del Controller o devolver req/res HTTP desde el Service`}
            rightCode={`// El Controller habla HTTP; el Service habla objetos de negocio; el Repo habla almacenamiento`}
            title="Filtrar objetos HTTP (Request/Response) dentro de la capa Service"
            explanation="Si tu Service recibe un objeto Request de Express o Next.js, ya no podrás reutilizar esa lógica en un script CLI o cola de trabajos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Añade un método obtenerPorId(id) en UsuarioService que lance 'Usuario no encontrado' si el repositorio devuelve null."
            ]}
            solutionCode={`// En UsuarioService:
// obtenerPorId(id: string) { const u = this.repo.buscar(id); if (!u) throw new Error('Usuario no encontrado'); return u; }
console.log('Validación de existencia centralizada en Service');`}
            language="typescript"
            solutionExplanation="El Service traduce datos nulos en reglas de dominio claras, mientras el Controller decide el código HTTP (404)."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-11" accentColor="blue" objective="Organizas proyectos web separando Controller, Service y Repository sin mezclar capas." />

          {/* CAPÍTULO 12 */}
          <h2 id="arquitectura-hexagonal" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">12</span>
            Arquitectura Hexagonal: Puertos y Adaptadores paso a paso
          </h2>
          <p><strong>Introducción:</strong> Darás el siguiente paso respecto a las capas clásicas aislando por completo tu lógica de negocio de la base de datos y los frameworks.</p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Estilo arquitectónico</th>
                  <th className="p-4 font-bold">Ventaja principal</th>
                  <th className="p-4 font-bold">Cuándo usarlo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr><td className="p-4 font-bold">Capas (Controller / Service / Repo)</td><td className="p-4">Simple, familiar y rápida de entender</td><td className="p-4">CRUDS, MVPs y equipos pequeños</td></tr>
                <tr><td className="p-4 font-bold">Hexagonal (Puertos y Adaptadores)</td><td className="p-4">Dominio independiente de BD/frameworks y muy testeable</td><td className="p-4">Reglas de negocio complejas o apps duraderas</td></tr>
                <tr><td className="p-4 font-bold">Monolito Modular</td><td className="p-4">Límites de dominio estrictos sin latencia de red</td><td className="p-4">Crecimiento ordenado antes de microservicios</td></tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Puerto de salida (definido por el dominio)
interface SaldoRepoPort {
  leerSaldo(cuentaId: string): number;
  guardarSaldo(cuentaId: string, nuevoSaldo: number): void;
}

// Caso de uso central: ignora si hay Postgres, Redis o memoria
class TransferenciaUseCase {
  constructor(private readonly cuentas: SaldoRepoPort) {}

  retirar(cuentaId: string, monto: number): number {
    const actual = this.cuentas.leerSaldo(cuentaId);
    if (monto <= 0 || actual < monto) throw new Error('Fondos insuficientes');
    const restante = actual - monto;
    this.cuentas.guardarSaldo(cuentaId, restante);
    return restante;
  }
}

// Adaptador en memoria para pruebas inmediatas
class SaldoMemoriaAdapter implements SaldoRepoPort {
  private saldos = new Map<string, number>([['C-1', 500]]);
  leerSaldo(id: string) { return this.saldos.get(id) ?? 0; }
  guardarSaldo(id: string, val: number) { this.saldos.set(id, val); }
}

const uc = new TransferenciaUseCase(new SaldoMemoriaAdapter());
console.log('Saldo tras retiro:', uc.retirar('C-1', 150));`}
            language="typescript"
            title="hexagonal_puertos_adaptadores.ts"
            output={`Saldo tras retiro: 350`}
          />

          <MistakeCard
            wrongCode={`// Importar PrismaClient o Mongoose directamente en el archivo del caso de uso`}
            rightCode={`// El caso de uso importa solo interfaces propias (Puertos) definidas en el dominio`}
            title="Crear una carpeta llamada 'domain' pero llenarla de imports de infraestructura"
            explanation="El nombre de las carpetas no hace hexagonal una app; lo hace la dirección de las dependencias apuntando hacia el centro."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Escribe un segundo adaptador SaldoJsonAdapter que lea y actualice un objeto plano Record<string, number> y pásalo al mismo TransferenciaUseCase."
            ]}
            solutionCode={`class SaldoJsonAdapter implements SaldoRepoPort {
  constructor(private readonly store: Record<string, number>) {}
  leerSaldo(id: string) { return this.store[id] ?? 0; }
  guardarSaldo(id: string, val: number) { this.store[id] = val; }
}
const store = { 'C-2': 200 };
console.log(new TransferenciaUseCase(new SaldoJsonAdapter(store)).retirar('C-2', 50));`}
            language="typescript"
            solutionExplanation="Cambiar por completo la persistencia no requiere modificar una sola línea del caso de uso."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-12" accentColor="blue" objective="Aíslas el núcleo de negocio mediante Puertos y Adaptadores intercambiables." />

          {/* CAPÍTULO 13 */}
          <h2 id="ddd-practico" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">13</span>
            DDD práctico: Entidades, Value Objects y Agregados
          </h2>
          <p><strong>Introducción:</strong> Aprovecharás las piezas más útiles de Domain-Driven Design sin ceremonia innecesaria: validar invariantes dentro de <strong>Value Objects</strong> y proteger reglas en <strong>Entidades</strong>.</p>
          <p>Un Value Object como <code>Dinero</code> o <code>Email</code> impide que circulen datos corruptos (como precios negativos o monedas mezcladas) por todo tu código.</p>

          <CodeBlock
            code={`// Value Object inmutable con validación al construirse
class Dinero {
  private constructor(readonly centavos: number, readonly moneda: 'USD' | 'EUR') {}

  static crear(montoDecimal: number, moneda: 'USD' | 'EUR'): Dinero {
    if (montoDecimal < 0) throw new Error('El monto no puede ser negativo');
    return new Dinero(Math.round(montoDecimal * 100), moneda);
  }

  sumar(otro: Dinero): Dinero {
    if (this.moneda !== otro.moneda) throw new Error('No puedes sumar monedas distintas');
    return new Dinero(this.centavos + otro.centavos, this.moneda);
  }

  formato(): string {
    return \`\${(this.centavos / 100).toFixed(2)} \${this.moneda}\`;
  }
}

const a = Dinero.crear(12.5, 'USD');
const b = Dinero.crear(7.45, 'USD');
console.log(a.sumar(b).formato());`}
            language="typescript"
            title="value_object_dinero.ts"
            output={`19.95 USD`}
          />

          <MistakeCard
            wrongCode={`// Repetir if (!email.includes('@')) en 9 formularios y servicios distintos`}
            rightCode={`// Encapsular la regla una sola vez en EmailAddress.crear(raw)`}
            title="Obsesión por primitivos (usar string y number para todo)"
            explanation="Cuando un email o un precio viajan como string o number crudo, cualquier lugar puede olvidar validarlos o sumar centavos con dólares."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Crea un Value Object Porcentaje que solo acepte números entre 0 y 100 y ofrezca aplicarSobre(valor)."
            ]}
            solutionCode={`class Porcentaje {
  constructor(readonly valor: number) {
    if (valor < 0 || valor > 100) throw new Error('Porcentaje fuera de 0-100');
  }
  aplicarSobre(base: number) { return Number((base * (this.valor / 100)).toFixed(2)); }
}
console.log(new Porcentaje(15).aplicarSobre(200));`}
            language="typescript"
            solutionExplanation="Los Value Objects convierten errores de runtime dispersos en garantías centralizadas."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-13" accentColor="blue" objective="Eliminas validaciones repetidas encapsulando reglas e invariantes en Value Objects inmutables." />

          {/* CAPÍTULO 14 */}
          <h2 id="codigo-testeable" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">14</span>
            Código testeable: dobles de prueba, Mocks y Stubs
          </h2>
          <p><strong>Introducción:</strong> Verás cómo un buen diseño arquitectónico vuelve trivial escribir tests rápidos usando Stubs (respuestas fijas) y Spies/Fakes en memoria.</p>
          <p>También conviene inyectar el reloj o generador de IDs cuando una función depende de <code>Date.now()</code> o aleatoriedad.</p>

          <CodeBlock
            code={`// Función pura y determinista usando reloj inyectado (fácil de testear)
function estaVencido(fechaLimiteMs: number, ahora: () => number = Date.now): boolean {
  return ahora() > fechaLimiteMs;
}

// En producción usa Date.now; en prueba inyectamos un tiempo fijo
const relojFijo = () => 1700000500;
console.log('¿Vencido antes?:', estaVencido(1700001000, relojFijo));
console.log('¿Vencido después?:', estaVencido(1700000100, relojFijo));`}
            language="typescript"
            title="testing_reloj_inyectado.ts"
            output={`¿Vencido antes?: false
¿Vencido después?: true`}
          />

          <CodeBlock
            code={`// Fake en memoria + aserción simple sin depender de red
interface Mailer { enviar(para: string, asunto: string): void; }
class FakeMailer implements Mailer {
  enviados: Array<{ para: string; asunto: string }> = [];
  enviar(para: string, asunto: string) { this.enviados.push({ para, asunto }); }
}

const mailer = new FakeMailer();
mailer.enviar('test@dominio.com', 'Recupera tu clave');
console.log('Correos capturados:', mailer.enviados.length, mailer.enviados[0].asunto);`}
            language="typescript"
            title="testing_fake_mailer.ts"
            output={`Correos capturados: 1 Recupera tu clave`}
          />

          <MistakeCard
            wrongCode={`// Mockear métodos internos privados o espiar 10 detalles de implementación`}
            rightCode={`// Usar Fakes simples en los límites externos (BD, correo, reloj) y comprobar el resultado observable`}
            title="Acoplar los tests a detalles privados en lugar de al comportamiento"
            explanation="Cuando un test falla cada vez que renombras un helper interno, deja de darte seguridad para refactorizar."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Escribe una función generarCodigo(randomFn = Math.random) y pruébala inyectando () => 0.5 para obtener siempre el mismo código."
            ]}
            solutionCode={`function generarPin(randomFn = Math.random): string {
  return String(Math.floor(1000 + randomFn() * 9000));
}
console.log('PIN determinista:', generarPin(() => 0.5)); // 5500`}
            language="typescript"
            solutionExplanation="Inyectar generadores aleatorios elimina pruebas intermitentes (flaky tests)."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-14" accentColor="blue" objective="Escribes lógica determinista y dobles de prueba limpios en los bordes del sistema." />

          <QuickCheckQuiz
            title="Comprobación rápida — Nivel 3"
            questions={[
              {
                question: "En Arquitectura Hexagonal, ¿quién define las interfaces (Puertos) para guardar datos?",
                options: [
                  "El driver de PostgreSQL o MongoDB",
                  "El propio núcleo/dominio de negocio, y la base de datos los implementa como Adaptador",
                  "El navegador web del cliente"
                ],
                correctIndex: 1,
                explanation: "El dominio marca sus necesidades mediante puertos y los adaptadores externos se ajustan a ellas."
              },
              {
                question: "¿Para qué sirve inyectar un Fake o Stub en pruebas unitarias?",
                options: [
                  "Para reemplazar dependencias lentas o externas (red, disco, reloj) y verificar comportamiento en milisegundos",
                  "Para saltarse las validaciones de TypeScript",
                  "Para comprimir imágenes en producción"
                ],
                correctIndex: 0,
                explanation: "Los dobles de prueba permiten validar reglas rápidamente sin depender de servicios externos."
              }
            ]}
          />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-8 rounded-2xl bg-blue-950 text-white px-6 py-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-blue-300">Nivel 4 · Capítulo 15</span>
              <h3 className="text-xl font-black font-outfit m-0 text-white">Escala y Decisiones Técnicas</h3>
            </div>
            <Rocket className="w-7 h-7 text-blue-300 shrink-0" />
          </div>

          {/* CAPÍTULO 15 */}
          <h2 id="monolito-modular-adrs" className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-black flex items-center justify-center shrink-0">15</span>
            Monolito modular vs microservicios y ADRs
          </h2>
          <p><strong>Introducción:</strong> Cerrarás el curso entendiendo cómo escalar organización de carpetas mediante módulos independientes y cómo documentar decisiones técnicas clave en un <strong>ADR</strong>.</p>

          <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Criterio</th>
                  <th className="p-4 font-bold">Monolito Modular</th>
                  <th className="p-4 font-bold">Microservicios</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr><td className="p-4 font-bold">Complejidad operativa</td><td className="p-4">Baja (un despliegue, una BD o esquemas)</td><td className="p-4">Alta (red, trazas distribuidas, versionado API)</td></tr>
                <tr><td className="p-4 font-bold">Comunicación entre dominios</td><td className="p-4">Llamadas de función tipadas en memoria</td><td className="p-4">HTTP/gRPC o colas con reintentos</td></tr>
                <tr><td className="p-4 font-bold">Ideal para</td><td className="p-4">Equipos de 1 a 30 desarrolladores</td><td className="p-4">Múltiples equipos autónomos o requisitos extremos de aislamiento</td></tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`// Contrato público explícito de un módulo en un Monolito Modular
// src/modulos/inventario/index.ts (solo se importa este archivo desde fuera)
export interface InventarioAPI {
  reservar(sku: string, cantidad: number): boolean;
}

export function crearModuloInventario(): InventarioAPI {
  const stock = new Map<string, number>([['TECLADO-01', 4]]);
  return {
    reservar(sku, cantidad) {
      const disp = stock.get(sku) ?? 0;
      if (disp < cantidad) return false;
      stock.set(sku, disp - cantidad);
      return true;
    },
  };
}

const inv = crearModuloInventario();
console.log('Reserva 2 unidades:', inv.reservar('TECLADO-01', 2));
console.log('Reserva 5 unidades:', inv.reservar('TECLADO-01', 5));`}
            language="typescript"
            title="monolito_modular_contrato.ts"
            output={`Reserva 2 unidades: true
Reserva 5 unidades: false`}
          />

          <CodeBlock
            code={`# ADR-0001: Iniciar con Monolito Modular antes que Microservicios
- Fecha: 2026-12-02 | Estado: Aceptado
- Contexto: Equipo de 3 personas lanzando plataforma de cursos y pagos.
- Decisión: Desplegar un único proceso Next.js/Node dividido en carpetas por dominio (usuarios/, catalogo/, pagos/) comunicadas por interfaces públicas.
- Consecuencias: Despliegue rápido y transacciones ACID simples; requerirá disciplina para no cruzar imports internos entre carpetas.`}
            language="markdown"
            title="adr_0001_monolito_modular.md"
          />

          <MistakeCard
            wrongCode={`// Partir un equipo de 3 personas en 8 microservicios antes de tener usuarios`}
            rightCode={`// Construir un monolito modular con fronteras limpias y extraer un servicio solo cuando haya cuello real`}
            title="Elegir microservicios por moda y no por restricción técnica u organizacional"
            explanation="Los microservicios convierten llamadas locales rápidas en fallos de red distribuidos y multiplican el tiempo de desarrollo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Redacta un ADR breve (Contexto, Decisión, Consecuencias) justificando una elección de tu propio proyecto actual."
            ]}
            solutionCode={`// Ejemplo: ADR-0002: Usar PostgreSQL + SQL explícito para reportes financieros por soporte nativo a ACID y JOINs complejos.`}
            language="typescript"
            solutionExplanation="Los ADRs evitan que en 6 meses nadie recuerde por qué se tomó una decisión técnica."
          />

          <ChapterCompleteButton guideSlug="patrones-diseno" chapterId="ar-15" accentColor="blue" objective="Evalúas monolito modular frente a microservicios y documentas decisiones con ADRs." />

          <QuickCheckQuiz
            title="Comprobación rápida — Nivel 4"
            questions={[
              {
                question: "¿Qué evita que un Monolito Modular se convierta en un espagueti gigante?",
                options: [
                  "No usar funciones ni carpetas",
                  "Definir módulos por dominio con una única API pública de entrada y prohibir imports hacia archivos internos ajenos",
                  "Guardar todo en variables globales"
                ],
                correctIndex: 1,
                explanation: "Las fronteras explícitas entre módulos mantienen el bajo acoplamiento dentro de un único despliegue."
              },
              {
                question: "¿Cuál es el objetivo de un ADR (Architecture Decision Record)?",
                options: [
                  "Sustituir a todo el código fuente del proyecto",
                  "Documentar de forma breve el contexto, la decisión tomada y sus consecuencias para el equipo futuro",
                  "Generar tablas SQL automáticamente"
                ],
                correctIndex: 1,
                explanation: "Un ADR captura la razón detrás de las decisiones importantes de diseño sin burocracia pesada."
              }
            ]}
          />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 6 Proyectos Prácticos de Arquitectura y Patrones
          </h2>

          <div className="not-prose mt-8 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Motor de descuentos extensible con Strategy (OCP)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`type Regla = (subtotal: number) => number;
const estrategias: Record<string, Regla> = {
  ninguno: (s) => s,
  estudiante: (s) => s * 0.85,
  mayorista: (s) => (s > 500 ? s * 0.8 : s * 0.9),
};

export function totalCarrito(subtotal: number, tipo: string): number {
  const fn = estrategias[tipo] ?? estrategias.ninguno;
  return Number(fn(subtotal).toFixed(2));
}

console.log(totalCarrito(600, 'mayorista'));`}
              language="typescript"
              title="proyecto_1_strategy_descuentos.ts"
              output={`480`}
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Constructor de notificaciones multicanal con Factory</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`interface CanalAlerta { enviar(msg: string): string; }

const canales: Record<'email' | 'sms' | 'slack', CanalAlerta> = {
  email: { enviar: (m) => \`[EMAIL] \${m}\` },
  sms: { enviar: (m) => \`[SMS] \${m.slice(0, 140)}\` },
  slack: { enviar: (m) => \`[SLACK] #alertas -> \${m}\` },
};

export function notificar(canal: 'email' | 'sms' | 'slack', msg: string) {
  return canales[canal].enviar(msg);
}

console.log(notificar('slack', 'Despliegue v2.1 completado'));`}
              language="typescript"
              title="proyecto_2_factory_alertas.ts"
              output={`[SLACK] #alertas -> Despliegue v2.1 completado`}
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Decorator de caché y reintentos para cliente API</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`interface ClimaService { obtenerTemp(ciudad: string): number; }

class ClimaCacheDecorator implements ClimaService {
  private cache = new Map<string, number>();
  constructor(private readonly origen: ClimaService) {}

  obtenerTemp(ciudad: string): number {
    if (this.cache.has(ciudad)) return this.cache.get(ciudad)!;
    const temp = this.origen.obtenerTemp(ciudad);
    this.cache.set(ciudad, temp);
    return temp;
  }
}

const cli = new ClimaCacheDecorator({ obtenerTemp: () => 23 });
console.log('1ra consulta:', cli.obtenerTemp('Lima'), '2da:', cli.obtenerTemp('Lima'));`}
              language="typescript"
              title="proyecto_3_decorator_cache.ts"
              output={`1ra consulta: 23 2da: 23`}
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Máquina de estados finitos para flujo de pedido</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`type Fase = 'creado' | 'pagado' | 'despachado' | 'entregado';
const transiciones: Record<Fase, Fase[]> = {
  creado: ['pagado'],
  pagado: ['despachado'],
  despachado: ['entregado'],
  entregado: [],
};

function avanzar(actual: Fase, siguiente: Fase): Fase {
  if (!transiciones[actual].includes(siguiente)) {
    throw new Error(\`Transición ilegal: \${actual} -> \${siguiente}\`);
  }
  return siguiente;
}

console.log(avanzar(avanzar('creado', 'pagado'), 'despachado'));`}
              language="typescript"
              title="proyecto_4_state_machine.ts"
              output={`despachado`}
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Caso de uso hexagonal de reservas con repositorio en memoria</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`interface ReservaPort {
  existeTurno(fecha: string): boolean;
  guardar(fecha: string, cliente: string): void;
}

class ReservarCitaUseCase {
  constructor(private readonly port: ReservaPort) {}
  agendar(fecha: string, cliente: string) {
    if (this.port.existeTurno(fecha)) throw new Error('Horario ocupado');
    this.port.guardar(fecha, cliente);
    return { fecha, cliente, confirmada: true };
  }
}

const mem = new Map<string, string>();
const uc = new ReservarCitaUseCase({
  existeTurno: (f) => mem.has(f),
  guardar: (f, c) => mem.set(f, c),
});
console.log(uc.agendar('2026-12-10T10:00', 'Mateo'));`}
              language="typescript"
              title="proyecto_5_hexagonal_reservas.ts"
              output={`{ fecha: '2026-12-10T10:00', cliente: 'Mateo', confirmada: true }`}
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Mini gestor de eventos de dominio (Observer + Value Object)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`class EmailVO {
  constructor(readonly valor: string) {
    if (!valor.includes('@')) throw new Error('Email inválido');
  }
}

const suscriptores: Array<(email: string) => void> = [
  (e) => console.log('Audit log usuario:', e),
  (e) => console.log('Cupon bienvenida enviado a:', e),
];

function registrarCuenta(rawEmail: string) {
  const email = new EmailVO(rawEmail.trim().toLowerCase());
  suscriptores.forEach((fn) => fn(email.valor));
}

registrarCuenta('  Sofia@Empresa.com ');`}
              language="typescript"
              title="proyecto_6_dominio_eventos.ts"
              output={`Audit log usuario: sofia@empresa.com
Cupon bienvenida enviado a: sofia@empresa.com`}
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> Glosario Técnico de Arquitectura y Patrones (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600 shrink-0" /> Preguntas Frecuentes sobre Arquitectura y Patrones
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-blue-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://refactoring.guru/design-patterns" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Refactoring.Guru — Catálogo ilustrado de Patrones de Diseño <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://martinfowler.com/architecture/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Martin Fowler — Software Architecture Guide <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://adr.github.io/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Architectural Decision Records (ADR) Community <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Validando payloads JSON y esquemas de tus contratos de API?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="patrones-diseno" />

          <div className="bg-blue-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Lleva tu Arquitectura al Stack Completo
              </h2>
              <p className="text-blue-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Aplica estos principios diseñando APIs seguras con TypeScript y escalando servicios con Docker y Kubernetes.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/typescript-maestro" className="no-underline bg-white text-blue-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-lg flex items-center gap-2">
                  TypeScript desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/kubernetes-escala" className="no-underline bg-blue-700 text-white border border-blue-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg flex items-center gap-2">
                  Docker y Kubernetes <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
