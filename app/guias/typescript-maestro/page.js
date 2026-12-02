import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Code, Cpu, Zap,
  HelpCircle, ArrowRight, Terminal, Layers, Wrench, Activity, Search
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "TypeScript Avanzado: Sistema de Tipos, Contratos en Runtime y Monorepos (2026)",
  description: "Guía completa en 12 capítulos sobre TypeScript: Branded Types, inferencia y tipos condicionales, Template Literals, Mapped Types, satisfies, decoradores, Zod, tsconfig y monorepos.",
  openGraph: {
    title: "TypeScript Avanzado: Sistema de Tipos, Contratos en Runtime y Monorepos (2026)",
    description: "Diseña arquitecturas TypeScript robustas sin abusar de tipos complejos ni sacrificar velocidad de compilación.",
    url: "https://aldiadetodo.com/guias/typescript-maestro",
    type: "article",
    images: [{ url: '/images/guias/typescript.png' }]
  },
  alternates: { canonical: '/guias/typescript-maestro' },
};

export default function GuiaTypeScript() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'TypeScript Avanzado: Sistema de Tipos, Contratos en Runtime y Monorepos (2026)',
    description: 'Manual práctico de TypeScript sobre tipado estructural y nominal, inferencia con infer, Template Literal Types, Mapped Types, satisfies, Zod, tsconfig.json y monorepos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/typescript-maestro',
  };

  const chapters = [
    { id: "01", label: "Estructural vs Branded Types", href: "#structural-nominal" },
    { id: "02", label: "Condicionales e infer", href: "#generics" },
    { id: "03", label: "Template Literal Types", href: "#template-literals" },
    { id: "04", label: "Mapped Types & Utility", href: "#mapped-types" },
    { id: "05", label: "Programación a Nivel Tipo", href: "#type-level" },
    { id: "06", label: "satisfies y Narrowing", href: "#narrowing" },
    { id: "07", label: "Decoradores Estándar TC39", href: "#decorators" },
    { id: "08", label: "Contratos Runtime (Zod)", href: "#contract" },
    { id: "09", label: "tsconfig.json de Producción", href: "#tsconfig" },
    { id: "10", label: "Monorepos y Project Refs", href: "#monorepo" },
    { id: "11", label: "Rendimiento del Compilador", href: "#performance" },
    { id: "12", label: "Criterio del Arquitecto TS", href: "#manifesto" },
  ];

  const faqs = [
    {
      q: "¿Qué diferencia real hay entre any y unknown?",
      a: "any desactiva el chequeo de tipos por completo y contagia las variables derivadas. unknown también acepta cualquier valor al recibir datos externos, pero te obliga a comprobar y estrechar su tipo (narrowing o validación con Zod) antes de leer propiedades o llamar métodos."
    },
    {
      q: "¿Cuándo usar interface y cuándo type?",
      a: "Usa interface para contratos de objetos públicos y clases (especialmente si admiten extensión o declaration merging). Usa type para uniones discriminadas, tuplas, tipos condicionales, utilidades mapeadas o alias de primitivas con Branding."
    },
    {
      q: "¿Por qué conviene activar noUncheckedIndexedAccess en proyectos nuevos?",
      a: "Sin este flag, TypeScript asume que arr[0] o dict[clave] siempre devuelven el valor aunque el array esté vacío o la clave no exista, ocultando errores undefined en tiempo de ejecución. Activarlo fuerza T | undefined en lecturas indexadas."
    },
    {
      q: "¿TypeScript protege los datos en tiempo de ejecución al recibir respuestas de API?",
      a: "No. Todos los tipos de TypeScript se eliminan al compilar a JavaScript. Para validar respuestas HTTP, webhooks o formularios en tiempo de ejecución necesitas un validador de esquemas como Zod o Valibot."
    },
    {
      q: "¿Cuándo un tipo genérico complejo pasa de ayudar a perjudicar al equipo?",
      a: "Cuando los mensajes de error superan 30 líneas crípticas o el IDE tarda segundos en autocompletar. Los tipos avanzados pertenecen al núcleo de librerías o clientes de API compartidos; el código de negocio diario debe verse simple y legible."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-24 border-b border-blue-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-700 hover:text-blue-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-blue-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-blue-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-200 rotate-3 border-4 border-white">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            TypeScript <span className="text-blue-600">Avanzado</span>: Tipos &amp; Contratos
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Code className="w-4 h-4 text-blue-500" /> Arquitectura Tipada (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-blue-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="TypeScript Maestro" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/typescript.png" alt="TypeScript Avanzado" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-blue-500 pl-8 bg-blue-50 py-8 rounded-r-3xl pr-6">
            El valor real de TypeScript no está en anotar cada variable trivial, sino en modelar estados ilegales como imposibles en tiempo de compilación y verificar las fronteras externas en tiempo de ejecución.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Muchos equipos usan TypeScript apenas como &quot;JavaScript con interfaces simples&quot; y terminan llenando la base de código de aserciones inseguras (<code>as</code>) o de <code>any</code> silenciosos. En el extremo opuesto, otros sobrecomplican modelos de negocio con tipos recursivos ilegibles. Este manual de 12 capítulos explica las herramientas intermedias y avanzadas que realmente previenen bugs en producción, optimizan <code>tsconfig.json</code> y mantienen ágil el compilador.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-blue-400" /> Currículo de TypeScript Avanzado (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-blue-500/30">
                    <span className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-blue-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="structural-nominal" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600" /> 1. Tipado Estructural vs Branded Types Nominales
          </h2>
          <p>
            TypeScript usa tipado estructural (duck typing estático): si dos tipos tienen la misma forma, son compatibles aunque lleven nombres distintos. Esto resulta práctico, pero introduce un riesgo clásico cuando dos identificadores son cadenas: pasar un <code>OrderId</code> por accidente a una función que esperaba un <code>UserId</code> compila sin avisar. Los <strong>Branded Types</strong> simulan tipado nominal sin coste alguno en runtime añadiendo una marca fantasma en compilación.
          </p>
          <p>
            Esta técnica resulta igual de valiosa para distinguir unidades incompatibles (por ejemplo <code>Centavos</code> frente a <code>DolaresDecimal</code>, o <code>EmailNormalizado</code> tras pasar validación frente a cualquier <code>string</code> crudo proveniente de un formulario HTTP).
          </p>
          <pre><code>{`declare const brand: unique symbol;
type Brand<T, B extends string> = T & { readonly [brand]: B };

type UserId = Brand<string, 'UserId'>;
type OrderId = Brand<string, 'OrderId'>;

function buscarUsuario(id: UserId) { return id; }

const userId = 'usr_104' as UserId;
const orderId = 'ord_992' as OrderId;

buscarUsuario(userId);   // ✅ Correcto
// buscarUsuario(orderId); // ❌ Error de compilación: OrderId no es asignable a UserId`}</code></pre>

          <h2 id="generics" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600" /> 2. Tipos Condicionales e Inferencia Quirúrgica con infer
          </h2>
          <p>
            Los tipos condicionales (<code>{'T extends U ? X : Y'}</code>) combinados con la palabra clave <code>infer</code> permiten extraer piezas internas de otro tipo sin duplicar definiciones a mano. Así funcionan utilidades estándar como <code>{'ReturnType<F>'}</code>, <code>{'Parameters<F>'}</code> o <code>{'Awaited<T>'}</code>, y permiten derivar automáticamente el tipo de respuesta de tus clientes HTTP o acciones del servidor.
          </p>
          <p>
            Ten presente un detalle clave llamado <strong>distributividad</strong>: cuando aplicas un tipo condicional sobre un parámetro genérico desnudo <code>T</code> y le pasas una unión (<code>string | number</code>), TypeScript evalúa cada miembro por separado y vuelve a unir los resultados. Si quieres evitar esa distribución, envuelve ambos lados entre corchetes (<code>{'[T] extends [U] ? X : Y'}</code>).
          </p>
          <pre><code>{`// Extrae el tipo de carga útil de cualquier evento con forma { type: string; payload: P }
type PayloadDe<T> = T extends { payload: infer P } ? P : never;

type EventoPago = { type: 'PAGO_OK'; payload: { ordenId: string; total: number } };
type DatosPago = PayloadDe<EventoPago>; // { ordenId: string; total: number }`}</code></pre>

          <h2 id="template-literals" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600" /> 3. Template Literal Types para Rutas y Eventos
          </h2>
          <p>
            Cuando una aplicación maneja nombres de eventos compuestos, claves de diseño CSS o rutas con parámetros dinámicos, los Template Literal Types aplican interpolación en tiempo de compilación sobre uniones de cadenas. Esto da autocompletado exacto y detecta errores tipográficos en cadenas estructuradas como <code>usuario:creado</code> antes de ejecutar pruebas.
          </p>
          <pre><code>{`type Entidad = 'usuario' | 'factura';
type Accion = 'creado' | 'actualizado' | 'eliminado';
type NombreEvento = \`\${Entidad}:\${Accion}\`;

function emitir(evento: NombreEvento) { return evento; }
emitir('factura:creado');   // ✅ Válido
// emitir('factura:borrado'); // ❌ Error de compilación`}</code></pre>

          <h2 id="mapped-types" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600" /> 4. Mapped Types y Control de Mutabilidad
          </h2>
          <p>
            Los Mapped Types recorren las claves de un tipo existente para generar variantes sincronizadas automáticamente (por ejemplo, todos los campos opcionales para un <code>PATCH</code>, o transformarlos en funciones de validación). Acompáñalos de modificadores <code>readonly</code> o utilidades como <code>{'Readonly<T>'}</code>, <code>{'Pick<T, K>'}</code> y <code>{'Omit<T, K>'}</code> en lugar de copiar manualmente propiedades entre DTOs.
          </p>
          <p>
            Recuerda que si renombras o borras un campo en la entidad raíz, <code>Pick</code> y <code>Omit</code> propagan ese cambio automáticamente a todos los endpoints dependientes y muestran de inmediato qué pruebas o componentes quedaron desactualizados durante el refactor.
          </p>
          <pre><code>{`type EntidadBase = { id: string; nombre: string; precio: number };

// Genera automáticamente campos de errores tipados por cada propiedad de la entidad
type ErroresFormulario<T> = {
  readonly [K in keyof T]?: string;
};

const errores: ErroresFormulario<EntidadBase> = {
  precio: 'Debe ser mayor a cero',
};`}</code></pre>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Necesidad</th>
                  <th><code>interface</code></th>
                  <th><code>type</code></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Uniones discriminadas o tuplas</td>
                  <td>No soportado</td>
                  <td>Opción natural</td>
                </tr>
                <tr>
                  <td>Contrato de clase o API pública extensible</td>
                  <td>Muy legible y soporta <code>extends</code> directo</td>
                  <td>Posible vía intersección <code>&amp;</code></td>
                </tr>
                <tr>
                  <td>Mapped / Conditional Types</td>
                  <td>No soportado directamente</td>
                  <td>Obligatorio</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="type-level" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600" /> 5. Programación a Nivel de Tipo: Límites Prácticos
          </h2>
          <p>
            Es posible implementar parsers completos de cadenas o validación de rutas SQL a nivel del sistema de tipos de TypeScript mediante recursión de tipos condicionales. Sin embargo, abusar de estas técnicas en código de producto suele disparar el uso de RAM del servidor de lenguaje en el editor y ralentizar CI. Úsalo con moderación en librerías compartidas (por ejemplo routers tipados o clientes RPC) y prioriza claridad en la lógica diaria.
          </p>
          <p>
            Señal clara para simplificar un tipo: si un error de asignación genera cuatro pantallas de tipos expandidos que nadie en el equipo entiende en menos de cinco segundos, sustituye la magia genérica por una interfaz explícita más directa o una unión discriminada legible.
          </p>

          <h2 id="narrowing" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600" /> 6. Operador satisfies y Exhaustividad con never
          </h2>
          <p>
            El operador <code>satisfies</code> (introducido en TS 4.9) resuelve un dilema clásico: permite validar que un objeto literal cumple una interfaz general sin perder el tipo estrecho inferido de sus propiedades concretas. Combinado con <strong>Uniones Discriminadas</strong> y verificación exhaustiva sobre <code>never</code>, garantiza que añadir un nuevo estado de negocio marque en rojo cada <code>switch</code> que olvidaste actualizar.
          </p>
          <pre><code>{`type EstadoCarga =
  | { estado: 'cargando' }
  | { estado: 'exito'; items: string[] }
  | { estado: 'error'; mensaje: string };

function renderizarEstado(s: EstadoCarga): string {
  switch (s.estado) {
    case 'cargando':
      return 'Cargando datos...';
    case 'exito':
      return \`Total: \${s.items.length}\`;
    case 'error':
      return s.mensaje;
    default: {
      const exhaustivo: never = s;
      return exhaustivo;
    }
  }
}

const configuracion = {
  entorno: 'produccion',
  reintentos: 3,
} satisfies Record<string, string | number>; // Conserva 'produccion' y 3 literales`}</code></pre>

          <h2 id="decorators" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-blue-600" /> 7. Decoradores Estándar ECMAScript en TypeScript 5+
          </h2>
          <p>
            Desde TypeScript 5.0 coexisten dos modelos distintos: los antiguos <code>experimentalDecorators</code> (aún requeridos en frameworks clásicos con reflexión de parámetros como NestJS o TypeORM) y los <strong>decoradores estándar Stage 3</strong> activados por defecto sin flags experimentales. Al iniciar proyectos nuevos, evita acoplar lógica crítica a metadata experimental oculta cuando simples funciones de orden superior o esquemas explícitos cumplen el mismo rol con mayor portabilidad.
          </p>
          <p>
            Además, ten cuidado con la migración gradual: si tu proyecto mezcla decoradores Stage 3 con librerías antiguas que exigen <code>emitDecoratorMetadata</code>, ambas sintaxis son incompatibles en la misma configuración y conviene aislar módulos o reemplazar decoradores por composición explícita de middlewares.
          </p>

          <h2 id="contract" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-blue-600" /> 8. Contratos en Runtime: Zod y Valibot como Única Fuente de Verdad
          </h2>
          <p>
            Definir primero un esquema en <strong>Zod</strong> (o Valibot si priorizas tamaño mínimo de bundle en navegador) y derivar el tipo estático con <code>{'z.infer<typeof Esquema>'}</code> elimina la duplicación entre validadores runtime y tipos TypeScript. Así garantizas que los datos provenientes de <code>fetch</code>, formularios o variables de entorno pasen validación real antes de tocar tu dominio.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Variables de entorno al arrancar:</strong> valida <code>process.env</code> con Zod en un archivo central <code>env.ts</code> para fallar en el segundo 0 si falta <code>DATABASE_URL</code> o una clave secreta, en vez de descubrirlo horas después en un endpoint concreto.</li>
            <li><strong>Coerción controlada:</strong> usa <code>z.coerce.number()</code> para parámetros de URL o variables de entorno que siempre llegan como cadenas de texto.</li>
          </ul>
          <pre><code>{`import { z } from 'zod';

const EsquemaProducto = z.object({
  id: z.string().uuid(),
  nombre: z.string().min(2).max(100),
  precioCentavos: z.number().int().nonnegative(),
});

// El tipo siempre permanece sincronizado con las reglas de validación runtime
type Producto = z.infer<typeof EsquemaProducto>;

// Usar safeParse en fronteras externas (HTTP, process.env, formularios) para devolver errores claros
function parsearProducto(jsonDesconocido: unknown): { ok: true; data: Producto } | { ok: false; error: string } {
  const resultado = EsquemaProducto.safeParse(jsonDesconocido);
  if (!resultado.success) {
    return { ok: false, error: resultado.error.issues[0]?.message ?? 'Payload inválido' };
  }
  return { ok: true, data: resultado.data };
}`}</code></pre>

          <h2 id="tsconfig" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-blue-600" /> 9. Configuración tsconfig.json Segura para Producción
          </h2>
          <p>
            Muchos fallos atribuidos a limitaciones de TypeScript desaparecen al activar un conjunto moderno de opciones estrictas en <code>tsconfig.json</code>. Además de <code>&quot;strict&quot;: true</code>, flags como <code>noUncheckedIndexedAccess</code>, <code>exactOptionalPropertyTypes</code> y <code>verbatimModuleSyntax</code> cierran brechas sutiles al indexar arrays, pasar propiedades opcionales como <code>undefined</code> o mezclar importaciones de tipos que bundlers rápidos como Vite o esbuild necesitan eliminar sin ambigüedad.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Opción <code>tsconfig.json</code></th>
                  <th>Qué valida realmente</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>&quot;strict&quot;: true</code></td>
                  <td>Activa <code>strictNullChecks</code>, <code>noImplicitAny</code> y familia estricta base</td>
                </tr>
                <tr>
                  <td><code>&quot;noUncheckedIndexedAccess&quot;: true</code></td>
                  <td>Exige comprobar <code>undefined</code> al leer <code>array[i]</code> o diccionarios</td>
                </tr>
                <tr>
                  <td><code>&quot;verbatimModuleSyntax&quot;: true</code></td>
                  <td>Obliga a usar <code>import type</code> explícito para evitar imports fantasmas</td>
                </tr>
                <tr>
                  <td><code>&quot;noEmit&quot;: true</code></td>
                  <td>Cuando Next.js, Vite o esbuild emiten JS y <code>tsc</code> solo chequea tipos en CI</td>
                </tr>
              </tbody>
            </table>
          </div>

          <pre><code>{`{
  "compilerOptions": {
    "target": "ES2023",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true,
    "skipLibCheck": true,
    "noEmit": true
  }
}`}</code></pre>

          <h2 id="monorepo" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600" /> 10. Monorepos, Paquetes Compartidos y Project References
          </h2>
          <p>
            En arquitecturas con aplicaciones web, workers y paquetes internos compartidos dentro de un monorepo (pnpm workspaces + Turborepo o Nx), configurar <code>composite: true</code> y <code>references</code> en cada paquete permite que TypeScript realice compilaciones incrementales generando archivos <code>.tsbuildinfo</code>, evitando rechequear todo el repositorio cada vez que modificas una línea en un paquete de utilidades.
          </p>
          <p>
            En monorepos pequeños también funciona apuntar los <code>exports</code> internos a archivos fuente TypeScript directamente cuando un bundler moderno compila todo en bloque, pasando a Project References en cuanto el tamaño del código hace que <code>tsc --noEmit</code> supere diez segundos.
          </p>
          <pre><code>{`// packages/shared/tsconfig.json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "composite": true, "outDir": "dist", "rootDir": "src" },
  "include": ["src"]
}`}</code></pre>

          <h2 id="performance" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-600" /> 11. Rendimiento del Compilador y Diagnóstico de Cuellos de Botella
          </h2>
          <p>
            Cuando el autocompletado del IDE se vuelve lento o el comando <code>tsc --noEmit</code> supera decenas de segundos, no adivines: ejecuta <code>tsc --extendedDiagnostics</code> para observar memoria y tiempos de chequeo, o genera trazas con <code>--generateTrace</code> para abrirlas en Chrome DevTools y detectar qué unión gigante o esquema Zod recursivo está provocando explosión combinatoria. Escribir tipos de retorno explícitos en funciones públicas exportadas acelera drásticamente tanto el chequeo como las referencias del editor.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Limita <code>include</code> y excluye artefactos:</strong> asegura que <code>dist</code>, <code>.next</code> y carpetas de pruebas pesadas queden fuera cuando no correspondan al proyecto principal.</li>
            <li><strong>Prefiere uniones discriminadas sobre intersecciones grandes:</strong> unir cinco interfaces mediante <code>&amp;</code> cuesta mucho más de resolver que extender interfaces planas o discriminar por campo literal.</li>
          </ul>

          <h2 id="manifesto" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-blue-600" /> 12. Criterio del Arquitecto de Tipos
          </h2>
          <p>
            El objetivo de TypeScript en un equipo de ingeniería es aumentar la confianza al refactorizar sin frenar las entregas diarias. Cuando combinas tipos estrictos en las fronteras, uniones discriminadas para reglas de negocio, validación runtime con Zod y <code>tsc --noEmit</code> como puerta obligatoria en integración continua, gran parte de los bugs triviales dejan de llegar siquiera a revisión de pull requests.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Regla práctica en code reviews:</strong> prohíbe nuevos <code>any</code> y aserciones dobles <code>as unknown as T</code> salvo comentario explicativo justificado, y valida siempre datos externos en la frontera antes de confiar en sus tipos.</li>
          </ul>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600" /> Preguntas Frecuentes sobre TypeScript
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-blue-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://www.typescriptlang.org/docs/handbook/intro.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">The TypeScript Handbook (Documentación Oficial)</a></li>
              <li><a href="https://www.typescriptlang.org/tsconfig/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">TSConfig Reference – Todas las opciones de compilación</a></li>
              <li><a href="https://zod.dev/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Zod – TypeScript-first Schema Validation</a></li>
              <li><a href="https://github.com/microsoft/TypeScript/wiki/Performance" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">TypeScript Wiki – Optimizing Compiler Performance</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Valida contratos JSON antes de modelarlos en TypeScript o Zod:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="typescript-maestro" />

          <div className="bg-blue-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Aplica estos tipos en React 19 y servicios Backend
              </h2>
              <p className="text-blue-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Continúa con nuestra guía de React 19 &amp; Server Components o SQL avanzado para completar tu arquitectura full-stack.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-blue-600 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-50 transition-all shadow-xl flex items-center gap-3">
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
