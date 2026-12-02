import Link from 'next/link';
import Image from 'next/image';
import {
  Boxes, ChevronLeft, BookOpen, Code, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Database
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
  title: "Bases de Datos NoSQL desde Cero: MongoDB, Redis y Modelado Práctico (2026)",
  description: "Aprende bases de datos NoSQL desde cero en 15 capítulos: familias NoSQL, Docker y mongosh, CRUD en MongoDB, filtros, modelado embebido vs referencias, índices, Aggregation Pipeline, Redis, CAP, sharding y 6 proyectos reales.",
  openGraph: {
    title: "Bases de Datos NoSQL desde Cero: MongoDB, Redis y Modelado Práctico (2026)",
    description: "Curso progresivo en 4 niveles sobre MongoDB, Redis, diseño por patrones de acceso, rendimiento con índices, caché real y 6 proyectos prácticos.",
    url: "https://aldiadetodo.com/guias/arquitectura-nosql",
    type: "article",
    images: [{ url: '/images/guias/nosql.png' }]
  },
  alternates: { canonical: '/guias/arquitectura-nosql' },
};

const chapters = [
  { id: "01", label: "¿Qué es NoSQL y cuándo elegirlo frente a SQL?", href: "#que-es-nosql" },
  { id: "02", label: "Las 4 familias NoSQL: Documentos, Clave-Valor, Columnar y Grafos", href: "#familias-nosql" },
  { id: "03", label: "Entorno local rápido con Docker, MongoDB y mongosh", href: "#entorno-docker-mongo" },
  { id: "04", label: "Documentos JSON/BSON y CRUD básico en MongoDB", href: "#crud-mongodb" },
  { id: "05", label: "Filtros, operadores ($gt, $in, $regex) y proyecciones", href: "#filtros-proyecciones" },
  { id: "06", label: "Modelado de datos: documentos embebidos vs referencias", href: "#modelado-embebido-ref" },
  { id: "07", label: "Índices compuestos y diagnóstico real con explain()", href: "#indices-explain" },
  { id: "08", label: "Aggregation Pipeline: $match, $group, $project y $lookup", href: "#aggregation-pipeline" },
  { id: "09", label: "Validación $jsonSchema y transacciones multi-documento", href: "#validacion-transacciones" },
  { id: "10", label: "Redis desde cero: Strings, Hashes, Lists, Sets y TTL", href: "#redis-basico" },
  { id: "11", label: "Patrones de caché con Redis: Cache-Aside y Rate Limiting", href: "#patrones-redis" },
  { id: "12", label: "Teorema CAP y consistencia eventual explicados sin mitos", href: "#teorema-cap" },
  { id: "13", label: "Replicación (Replica Sets) y Sharding horizontal", href: "#replicacion-sharding" },
  { id: "14", label: "Seguridad, backups y migraciones sin caída", href: "#seguridad-migraciones" },
  { id: "15", label: "Ecosistema NoSQL: MongoDB Atlas, Redis, DynamoDB y Vector DBs", href: "#ecosistema-nosql" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos NoSQL y MongoDB",
    subtitle: "Elegir SQL vs NoSQL, familias principales y CRUD con mongosh",
    chapters: [
      { id: "ns-01", num: "01", label: "SQL vs NoSQL con criterio", href: "#que-es-nosql" },
      { id: "ns-02", num: "02", label: "4 familias NoSQL", href: "#familias-nosql" },
      { id: "ns-03", num: "03", label: "Docker y mongosh", href: "#entorno-docker-mongo" },
      { id: "ns-04", num: "04", label: "Documentos y CRUD", href: "#crud-mongodb" },
      { id: "ns-05", num: "05", label: "Filtros y proyecciones", href: "#filtros-proyecciones" },
    ],
  },
  {
    levelNumber: 2,
    title: "Modelado, Índices y Redis",
    subtitle: "Embebido vs referencia, Aggregation Pipeline, esquema y Redis",
    chapters: [
      { id: "ns-06", num: "06", label: "Embebido vs referencias", href: "#modelado-embebido-ref" },
      { id: "ns-07", num: "07", label: "Índices y explain()", href: "#indices-explain" },
      { id: "ns-08", num: "08", label: "Aggregation Pipeline", href: "#aggregation-pipeline" },
      { id: "ns-09", num: "09", label: "$jsonSchema y ACID", href: "#validacion-transacciones" },
      { id: "ns-10", num: "10", label: "Redis y sus estructuras", href: "#redis-basico" },
    ],
  },
  {
    levelNumber: 3,
    title: "Escala, Caché y Distribución",
    subtitle: "Cache-Aside, Rate Limit, CAP, Replica Sets y migraciones seguras",
    chapters: [
      { id: "ns-11", num: "11", label: "Caché y Rate Limiting", href: "#patrones-redis" },
      { id: "ns-12", num: "12", label: "CAP y consistencia eventual", href: "#teorema-cap" },
      { id: "ns-13", num: "13", label: "Replica Sets y Sharding", href: "#replicacion-sharding" },
      { id: "ns-14", num: "14", label: "Seguridad y migraciones", href: "#seguridad-migraciones" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema NoSQL en Producción",
    subtitle: "Cloud administrado, DynamoDB y bases de datos vectoriales para IA",
    chapters: [
      { id: "ns-15", num: "15", label: "Ecosistema NoSQL", href: "#ecosistema-nosql" },
    ],
  },
];

const glossaryTerms = [
  { term: "Documento (MongoDB)", definition: "Registro estructurado con pares clave-valor y objetos o arrays anidados, similar a JSON.", example: "{ nombre: 'Ana', tags: ['pro', 'mx'] }" },
  { term: "BSON", definition: "Formato binario de MongoDB que añade tipos ricos como ObjectId, Date y Decimal128 encima de JSON.", example: "ObjectId('66f1a2b3...')" },
  { term: "Colección", definition: "Agrupación lógica de documentos en MongoDB equivalente conceptual a una tabla relacional.", example: "db.pedidos.find({ estado: 'pagado' })" },
  { term: "Embebido (Embedding)", definition: "Guardar subdocumentos relacionados dentro del mismo documento padre para leer todo en una única consulta.", example: "{ cliente: 'Luis', direccion: { ciudad: 'Lima' } }" },
  { term: "Referencia (Linking)", definition: "Almacenar solo el ObjectId de otro documento para evitar duplicación masiva o documentos gigantes.", example: "{ autorId: ObjectId('...') }" },
  { term: "Índice (Index)", definition: "Estructura ordenada B-Tree que acelera búsquedas sin escanear toda la colección documento por documento.", example: "db.usuarios.createIndex({ email: 1 }, { unique: true })" },
  { term: "COLLSCAN", definition: "Escaneo completo de colección que ocurre cuando una consulta carece de índice adecuado.", example: "winningPlan.stage === 'COLLSCAN'" },
  { term: "Aggregation Pipeline", definition: "Tubería por etapas ($match, $group, $sort) que transforma y resume millones de documentos en el servidor.", example: "db.ventas.aggregate([{ $group: { _id: '$pais', total: { $sum: '$monto' } } }])" },
  { term: "$jsonSchema", definition: "Regla nativa de MongoDB para exigir tipos de datos y campos obligatorios al insertar o actualizar.", example: "{ required: ['email', 'total'] }" },
  { term: "Redis", definition: "Almacén en memoria RAM ultrarrápido orientado a estructuras clave-valor como strings, hashes, listas y sets.", example: "SET sesion:101 'activa' EX 3600" },
  { term: "TTL (Time To Live)", definition: "Tiempo automático de caducidad tras el cual Redis o MongoDB borran un registro obsoleto.", example: "EXPIRE carrito:99 1800" },
  { term: "Cache-Aside", definition: "Patrón donde la aplicación consulta Redis primero y, si no está (miss), lee de la BD y guarda copia en Redis.", example: "const cached = await redis.get(key);" },
  { term: "Sorted Set (ZSET)", definition: "Estructura de Redis que mantiene elementos únicos ordenados por puntuación numérica para rankings y límites.", example: "ZADD ranking 1500 'jugador_ana'" },
  { term: "Teorema CAP", definition: "Principio que explica que ante una partición de red un sistema distribuido elige entre consistencia estricta (CP) o disponibilidad (AP).", example: "CP: consistencia fuerte; AP: responder con copia local" },
  { term: "Replica Set", definition: "Grupo de servidores MongoDB donde un primario recibe escrituras y secundarios mantienen copias sincronizadas.", example: "rs.status()" },
  { term: "Sharding", definition: "Particionado horizontal que divide colecciones gigantes entre múltiples servidores según una Shard Key.", example: "sh.shardCollection('app.eventos', { tenantId: 1 })" },
  { term: "Hot Partition", definition: "Cuello de botella cuando casi todo el tráfico cae sobre una única clave o shard sobrecargado.", example: "Elegir fecha_hoy como Shard Key concentra todas las escrituras." },
  { term: "Base Vectorial", definition: "Motor optimizado para guardar embeddings numéricos y buscar similitud semántica (RAG e IA).", example: "$vectorSearch en Atlas o Qdrant" },
];

const faqs = [
  {
    q: "¿NoSQL significa que nunca hay que diseñar esquema?",
    a: "Falso. NoSQL significa esquema flexible, no ausencia de esquema. Si guardas fechas como string en unos documentos y como Date en otros, tu aplicación se llenará de errores. Usa $jsonSchema en MongoDB o validadores como Zod en tu backend."
  },
  {
    q: "¿Cuándo conviene elegir PostgreSQL en vez de MongoDB?",
    a: "Cuando tus datos tienen muchas relaciones muchos-a-muchos, necesitas integridad referencial estricta entre decenas de tablas (banca, contabilidad compleja) o haces reportes SQL analíticos variados que cambian cada semana."
  },
  {
    q: "¿Es seguro usar Redis como única base de datos principal sin copias?",
    a: "Por defecto Redis vive en RAM y busca velocidad extrema, no reemplazar a una base durable si no configuras persistencia AOF/RDB y réplicas. Lo más habitual es usarlo junto a PostgreSQL o MongoDB para caché, sesiones, colas y rate limiting."
  },
  {
    q: "¿Cuál es el límite de tamaño de un documento en MongoDB?",
    a: "Cada documento individual en BSON tiene un límite duro de 16 MB. Nunca embebas arrays que puedan crecer indefinidamente (como comentarios de un post viral o miles de logs diarios); ahí usa una colección separada con referencia."
  },
  {
    q: "¿Cuántos índices conviene crear en una colección?",
    a: "Crea los índices que tus consultas frecuentes realmente usen según explain(). Cada índice extra acelera lecturas pero consume RAM y ralentiza ligeramente cada inserción y actualización."
  },
  {
    q: "¿MongoDB soporta transacciones ACID como SQL?",
    a: "Sí, desde MongoDB 4.0 sobre Replica Sets existen transacciones multi-documento ACID. Sin embargo, si modelas bien embebiendo datos relacionados que cambian juntos, una operación sobre un único documento ya es atómica por naturaleza y mucho más rápida."
  },
  {
    q: "¿Para qué sirven los Sorted Sets (ZSET) de Redis además de videojuegos?",
    a: "Son ideales para construir contadores de Rate Limiting por ventana móvil, colas con prioridad por fecha programada y rankings en tiempo real."
  },
  {
    q: "¿Necesito configurar Sharding desde el primer día?",
    a: "Casi nunca. Un buen servidor con índices correctos maneja millones de documentos con un solo Replica Set. El sharding añade complejidad operativa y solo se activa cuando un servidor vertical ya no da abasto con la RAM o escrituras."
  }
];

export default function GuiaNoSQLCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Bases de Datos NoSQL desde Cero: MongoDB, Redis y Modelado Práctico (2026)',
    description: 'Curso práctico de 15 capítulos sobre MongoDB, Redis, diseño documental, índices, Aggregation Pipeline, caché, CAP, sharding y 6 proyectos aplicados.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/arquitectura-nosql',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-emerald-50 to-white py-20 md:py-24 border-b border-emerald-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-700 hover:text-emerald-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-emerald-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-emerald-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-emerald-200 rotate-3 border-4 border-white">
              <Boxes className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Bases de Datos NoSQL desde Cero: <span className="text-emerald-600">MongoDB y Redis</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Aprende a modelar datos por patrones de acceso reales: 15 capítulos prácticos desde tu primer contenedor MongoDB y consultas en mongosh hasta Aggregation Pipeline, caché con Redis y 6 proyectos aplicados.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Database className="w-4 h-4 text-emerald-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-emerald-600" /> MongoDB + Redis</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-emerald-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Bases de Datos NoSQL desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/nosql.png" alt="Guía completa de bases de datos NoSQL con MongoDB y Redis" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-emerald-500 pl-6 bg-emerald-50/70 py-6 rounded-r-3xl pr-6">
            En SQL modelas primero las entidades normalizadas y luego preguntas cómo consultarlas; en NoSQL inviertes el proceso: preguntas qué vistas leerá tu aplicación miles de veces por segundo y diseñas el documento o clave para entregarlo de golpe.
          </p>

          <GuideProgressIndex guideSlug="arquitectura-nosql" levels={levels} accentColor="emerald" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos NoSQL y MongoDB</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: elegir entre SQL y NoSQL, levantar entorno y CRUD real.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-nosql" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Database className="w-8 h-8 text-emerald-600 shrink-0" /> 1. ¿Qué es NoSQL y cuándo elegirlo frente a SQL?
          </h2>
          <p>
            <strong>Introducción:</strong> "NoSQL" significa <em>Not Only SQL</em>: motores no relacionales nacidos para guardar objetos complejos tal como los usa tu código, escalar horizontalmente entre varios servidores o responder en menos de 1 milisegundo desde memoria RAM.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Criterio</th>
                  <th className="px-4 py-3 font-bold">SQL (PostgreSQL / MySQL)</th>
                  <th className="px-4 py-3 font-bold">NoSQL (MongoDB / Redis)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Forma de datos</td>
                  <td className="px-4 py-3 text-slate-700">Tablas rígidas, filas y JOINs</td>
                  <td className="px-4 py-3 text-slate-700">Documentos JSON, claves, grafos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Esquema</td>
                  <td className="px-4 py-3 text-slate-700">Migración DDL previa obligatoria</td>
                  <td className="px-4 py-3 text-slate-700">Flexible (opcional con $jsonSchema)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Mejor uso</td>
                  <td className="px-4 py-3 text-slate-700">Contabilidad, ERPs, reportes cruzados</td>
                  <td className="px-4 py-3 text-slate-700">Catálogos variables, perfiles, caché, logs</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Un único documento de catálogo con atributos distintos por producto sin 5 tablas extra
{
  "_id": "prod_88",
  "nombre": "Monitor 27 Pulgadas",
  "precio": 299.90,
  "especificaciones": {
    "resolucion": "2560x1440",
    "hz": 144,
    "puertos": ["HDMI", "DisplayPort"]
  }
}`}
            language="json"
            title="documento_catalogo.json"
          />
          <MistakeCard
            title="Elegir NoSQL solo porque 'no quiero pensar en tablas'"
            language="javascript"
            wrongCode={`// Guardar un sistema bancario complejo con múltiples cruces en documentos sin diseño`}
            errorText="Acabarás escribiendo JOINs lentos a mano en JavaScript."
            fixedCode={`// Si tu modelo exige muchas relaciones cruzadas e integridad estricta, usa PostgreSQL; si predomina lectura jerárquica o caché, NoSQL`}
            explanation="SQL y NoSQL se complementan en sistemas reales (persistencia principal + Redis para caché)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Clasifica 2 casos de uso: (a) transferencias contables entre cuentas, (b) guardar borradores de formularios dinámicos hechos por usuarios."
            ]}
            solutionCode={`// (a) Transferencias -> SQL (ACID estricto y relaciones claras).
// (b) Formularios variables -> MongoDB (campos cambian en cada formulario).`}
            language="javascript"
            solutionExplanation="La forma en que escribes y lees cada dato dicta el motor más cómodo."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-01" accentColor="emerald" objective="Sabes decidir con criterio cuándo usar SQL vs NoSQL." />

          {/* CAP 2 */}
          <h2 id="familias-nosql" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Boxes className="w-8 h-8 text-emerald-600 shrink-0" /> 2. Las 4 familias NoSQL: Documentos, Clave-Valor, Columnar y Grafos
          </h2>
          <p>
            <strong>Introducción:</strong> No todo NoSQL funciona igual. Bajo ese paraguas existen cuatro modelos distintos pensados para cargas completamente diferentes.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Familia</th>
                  <th className="px-4 py-3 font-bold">Motores conocidos</th>
                  <th className="px-4 py-3 font-bold">Para qué brilla</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Documentos</td>
                  <td className="px-4 py-3 text-slate-700">MongoDB, Firestore</td>
                  <td className="px-4 py-3 text-slate-600">APIs web, catálogos, CMS, perfiles de usuario</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Clave-Valor</td>
                  <td className="px-4 py-3 text-slate-700">Redis, DynamoDB, Valkey</td>
                  <td className="px-4 py-3 text-slate-600">Caché sub-milisegundo, sesiones, colas, límites API</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Wide-Column</td>
                  <td className="px-4 py-3 text-slate-700">Cassandra, ScyllaDB</td>
                  <td className="px-4 py-3 text-slate-600">Ingesta masiva de telemetría IoT y series temporales</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Grafos</td>
                  <td className="px-4 py-3 text-slate-700">Neo4j</td>
                  <td className="px-4 py-3 text-slate-600">Detección de fraude, redes sociales y recomendaciones</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Comparación mental de consultas según familia:
// Documentos (MongoDB): db.pedidos.find({ clienteId: 'u_9' })
// Clave-Valor (Redis):  GET sesion:token_abc123
// Grafos (Neo4j):       MATCH (a:Persona)-[:SIGUE*1..2]->(b) RETURN b`}
            language="javascript"
            title="comparativa_familias.js"
          />
          <MistakeCard
            title="Usar un motor documental para recorrer grafos de 6 saltos de profundidad"
            language="javascript"
            wrongCode={`// Hacer 6 llamadas $lookup recursivas para buscar 'amigos de amigos de amigos'`}
            errorText="La latencia explota exponencialmente con la cantidad de nodos."
            fixedCode={`// Para relaciones profundas en red usa un motor de grafos dedicado (Neo4j)`}
            explanation="Cada familia optimiza una estructura en disco y RAM muy distinta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Asocia cada motor (MongoDB, Redis, Neo4j) con su caso estrella: caché de sesiones, catálogo e-commerce y detección de anillos de fraude."
            ]}
            solutionCode={`// Caché de sesiones -> Redis (Clave-Valor con TTL).
// Catálogo e-commerce -> MongoDB (Documentos flexibles).
// Anillos de fraude -> Neo4j (Grafos conectados).`}
            language="javascript"
            solutionExplanation="Elegir la familia correcta ahorra meses de parches técnicos."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-02" accentColor="emerald" objective="Identificas las 4 familias NoSQL y el caso ideal de cada una." />

          {/* CAP 3 */}
          <h2 id="entorno-docker-mongo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600 shrink-0" /> 3. Entorno local rápido con Docker, MongoDB y mongosh
          </h2>
          <p>
            <strong>Introducción:</strong> Puedes levantar MongoDB y Redis limpios en segundos usando Docker sin ensuciar tu sistema operativo, o usar Docker Desktop junto a la shell interactiva <code>mongosh</code>.
          </p>
          <CodeBlock
            code={`# Levanta MongoDB y Redis locales en contenedores aislados
docker run -d --name mongo-local -p 27017:27017 -v mongo_data:/data/db mongo:7
docker run -d --name redis-local -p 6379:6379 redis:7-alpine

# Abre la terminal interactiva de MongoDB
docker exec -it mongo-local mongosh`}
            language="bash"
            title="levantar_entorno.sh"
            output={`Current Mongosh Log ID: 674d...
Using MongoDB: 7.0.x`}
          />
          <CodeBlock
            code={`// Dentro de mongosh: cambiar o crear base de datos y ver colecciones
use tienda_practica
db.stats().db
show collections`}
            language="javascript"
            title="comandos_mongosh.js"
            output="tienda_practica"
          />
          <MistakeCard
            title="Olvidar el volumen (-v) en Docker y perder todos tus datos al reiniciar"
            language="bash"
            wrongCode={`docker run -d -p 27017:27017 mongo:7`}
            errorText="Si borras o recreas el contenedor pierdes la base entera."
            fixedCode={`docker run -d -p 27017:27017 -v mongo_data:/data/db mongo:7`}
            explanation="Montar un volumen persistente preserva tus documentos entre reinicios."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Arranca los contenedores o conéctate a MongoDB Compass/mongosh y verifica en qué base activa te encuentras ejecutando db.getName()."
            ]}
            solutionCode={`use mi_curso
db.getName() // 'mi_curso'`}
            language="javascript"
            solutionExplanation="En MongoDB tanto las bases como las colecciones nacen automáticamente al insertar tu primer documento."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-03" accentColor="emerald" objective="Tienes MongoDB y Redis listos para practicar localmente." />

          {/* CAP 4 */}
          <h2 id="crud-mongodb" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-emerald-600 shrink-0" /> 4. Documentos JSON/BSON y CRUD básico en MongoDB
          </h2>
          <p>
            <strong>Introducción:</strong> Las cuatro operaciones fundamentales (<strong>insert</strong>, <strong>find</strong>, <strong>update</strong> y <strong>delete</strong>) permiten crear, leer y modificar documentos completos o campos puntuales usando operadores atómicos como <code>$set</code> e <code>$inc</code>.
          </p>
          <CodeBlock
            code={`// Insertar uno o varios documentos
db.productos.insertOne({
  sku: 'TEC-01',
  nombre: 'Teclado Mecánico',
  precio: 85,
  stock: 12,
  creadoEn: new Date()
});

db.productos.insertMany([
  { sku: 'MOU-02', nombre: 'Mouse Óptico', precio: 25, stock: 30 },
  { sku: 'MON-03', nombre: 'Monitor 24', precio: 180, stock: 8 }
]);`}
            language="javascript"
            title="crud_insert.js"
            output="{ acknowledged: true, insertedId: ObjectId('...') }"
          />
          <CodeBlock
            code={`// Actualizar solo un campo con $set y restar inventario atómicamente con $inc
db.productos.updateOne(
  { sku: 'TEC-01' },
  { $set: { precio: 79 }, $inc: { stock: -1 } }
);

// Borrar de forma segura apuntando al filtro exacto
db.productos.deleteOne({ sku: 'MOU-02' });`}
            language="javascript"
            title="crud_update_delete.js"
            output="{ acknowledged: true, modifiedCount: 1 }"
          />
          <MistakeCard
            title="Pasar un objeto directo sin $set en updateOne o olvidar el filtro en deleteMany"
            language="javascript"
            wrongCode={`db.productos.replaceOne({ sku: 'TEC-01' }, { precio: 79 }); // ¡Borra nombre y stock!`}
            errorText="replaceOne sustituye el documento completo salvo el _id."
            fixedCode={`db.productos.updateOne({ sku: 'TEC-01' }, { $set: { precio: 79 } });`}
            explanation="Usa siempre $set o $inc para modificar únicamente los campos deseados."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Inserta un documento en db.clientes con nombre, ciudad y puntos: 100; luego súmale 50 puntos usando $inc."
            ]}
            solutionCode={`db.clientes.insertOne({ nombre: 'Sofía', ciudad: 'Bogotá', puntos: 100 });
db.clientes.updateOne({ nombre: 'Sofía' }, { $inc: { puntos: 50 } });`}
            language="javascript"
            solutionExplanation="$inc es atómico y evita condiciones de carrera si dos procesos suman puntos a la vez."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-04" accentColor="emerald" objective="Ejecutas CRUD completo en MongoDB preservando campos con $set y $inc." />

          {/* CAP 5 */}
          <h2 id="filtros-proyecciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-emerald-600 shrink-0" /> 5. Filtros, operadores ($gt, $in, $regex) y proyecciones
          </h2>
          <p>
            <strong>Introducción:</strong> Leer colecciones enteras satura la red. Con operadores de comparación (<code>$gt</code>, <code>$lt</code>, <code>$in</code>) y <strong>proyecciones</strong> pides al servidor únicamente los documentos que cumplen condiciones y solo las columnas necesarias.
          </p>
          <CodeBlock
            code={`// Productos con precio entre 50 y 200 ordenados de más barato a más caro
db.productos.find(
  { precio: { $gte: 50, $lte: 200 }, stock: { $gt: 0 } },
  { nombre: 1, precio: 1, _id: 0 }
).sort({ precio: 1 }).limit(10);`}
            language="javascript"
            title="filtros_y_proyeccion.js"
            output={`[
  { nombre: 'Teclado Mecánico', precio: 79 },
  { nombre: 'Monitor 24', precio: 180 }
]`}
          />
          <CodeBlock
            code={`// Filtrar coincidencias dentro de listas o arrays con $in
db.usuarios.find(
  { rol: { $in: ['editor', 'admin'] } },
  { email: 1, rol: 1 }
);`}
            language="javascript"
            title="operador_in.js"
          />
          <MistakeCard
            title="Traer todos los campos pesados (incluidos arrays grandes) cuando solo muestras un título"
            language="javascript"
            wrongCode={`db.articulos.find({ publicado: true }); // descarga 40KB de texto HTML por cada fila en una lista`}
            errorText="Desperdicia memoria en Node y ancho de banda."
            fixedCode={`db.articulos.find({ publicado: true }, { titulo: 1, slug: 1 });`}
            explanation="Proyectar solo los campos visibles acelera respuestas API de 10 a 50 veces."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Escribe una consulta find que obtenga los 5 productos con stock menor a 10 mostrando únicamente sku y stock."
            ]}
            solutionCode={`db.productos.find({ stock: { $lt: 10 } }, { sku: 1, stock: 1, _id: 0 }).limit(5);`}
            language="javascript"
            solutionExplanation="Las alertas de inventario bajo se resuelven en una única consulta ligera."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Fundamentos y CRUD"
            question="¿Qué operador de MongoDB modifica únicamente un campo puntual incrementando un contador sin sobrescribir todo el documento?"
            options={[
              "$inc dentro de updateOne()",
              "replaceOne() con el número nuevo",
              "$match en find()",
              "COLLSCAN"
            ]}
            correctIndex={0}
            explanation="Correcto: $inc dentro de updateOne() realiza una suma atómica segura en el servidor."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-05" accentColor="emerald" objective="Filtras con operadores MongoDB y ahorras red usando proyecciones y límites." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Modelado, Índices y Redis</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: diseño documental, índices reales, pipelines y Redis.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="modelado-embebido-ref" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Boxes className="w-8 h-8 text-emerald-600 shrink-0" /> 6. Modelado de datos: documentos embebidos vs referencias
          </h2>
          <p>
            <strong>Introducción:</strong> La regla de oro al modelar en MongoDB es: <strong>los datos que se consultan juntos se guardan juntos (embebidos)</strong>, salvo que crezcan sin límite o pertenezcan a muchas entidades distintas (donde usas <strong>referencias</strong>).
          </p>
          <CodeBlock
            code={`// EMBEBIDO (1 a pocos): las líneas de una factura nacen y se leen con la factura
{
  "_id": "FAC-2026-01",
  "cliente": { "id": "u_44", "nombre": "Carlos Ruiz" },
  "items": [
    { "sku": "TEC-01", "precioUnitarioAlComprar": 79, "qty": 1 }
  ],
  "total": 79
}`}
            language="json"
            title="modelo_embebido.json"
          />
          <CodeBlock
            code={`// REFERENCIA (1 a muchos ilimitado): comentarios en colección propia con postId indexado
{
  "_id": "com_901",
  "postId": "post_12",
  "autor": "Elena",
  "texto": "Excelente explicación paso a paso"
}`}
            language="json"
            title="modelo_referencia.json"
          />
          <MistakeCard
            title="Embeber arrays ilimitados dentro de un solo documento padre"
            language="json"
            wrongCode={`// Guardar 80,000 logs de actividad dentro del documento del usuario`}
            errorText="Alcanzará el límite máximo de 16 MB y volverá lentísima cada actualización."
            fixedCode={`// Crea una colección actividad_logs con { usuarioId, fecha, accion }`}
            explanation="Usa embedding para relaciones acotadas (direcciones, líneas de pedido) y referencias cuando la lista crece sin techo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Decide si embeber o referenciar: (1) 2 direcciones de envío de un cliente, (2) 50,000 lecturas por minuto de un sensor IoT."
            ]}
            solutionCode={`// (1) Direcciones del cliente -> Embebidas (máximo 2 o 5 elementos).
// (2) Lecturas de sensor -> Referenciadas en colección separada (crecimiento infinito).`}
            language="javascript"
            solutionExplanation="Acotar tamaño protege tus tiempos de lectura y respeta el límite BSON."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-06" accentColor="emerald" objective="Decides cuándo embeber subdocumentos y cuándo separar por referencia." />

          {/* CAP 7 */}
          <h2 id="indices-explain" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-emerald-600 shrink-0" /> 7. Índices compuestos y diagnóstico real con explain()
          </h2>
          <p>
            <strong>Introducción:</strong> Sin índice, MongoDB inspecciona todos los documentos de la colección (<code>COLLSCAN</code>). Al crear índices y comprobar con <code>explain("executionStats")</code> que usa <code>IXSCAN</code>, las consultas caen de segundos a unos pocos milisegundos.
          </p>
          <CodeBlock
            code={`// Índice compuesto siguiendo la regla ESR (Equality, Sort, Range)
db.pedidos.createIndex({ estado: 1, creadoEn: -1 });

// Verificar que MongoDB usó el índice (IXSCAN) y no escaneó toda la tabla (COLLSCAN)
db.pedidos.find({ estado: 'pagado' }).sort({ creadoEn: -1 }).explain('executionStats').executionStats.totalDocsExamined;`}
            language="javascript"
            title="indice_y_explain.js"
            output={`IXSCAN -> docsExamined: 12 (en lugar de 500,000)`}
          />
          <CodeBlock
            code={`// Índice TTL: borra tokens expirados automáticamente en segundo plano
db.tokens_reset.createIndex({ expiraEn: 1 }, { expireAfterSeconds: 0 });`}
            language="javascript"
            title="indice_ttl_mongo.js"
          />
          <MistakeCard
            title="Paginar con skip(100000) en listas gigantes"
            language="javascript"
            wrongCode={`db.eventos.find().sort({ _id: 1 }).skip(100000).limit(20);`}
            errorText="MongoDB aún recorre y descarta los 100,000 primeros documentos cada vez."
            fixedCode={`// Paginación por cursor usando el último _id visto:
db.eventos.find({ _id: { $gt: ultimoIdVisto } }).sort({ _id: 1 }).limit(20);`}
            explanation="Keyset / cursor pagination mantiene velocidad constante sin importar la página."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Diseña el orden de campos del índice para: db.logs.find({ app: 'web', nivel: 'error' }).sort({ ts: -1 })."
            ]}
            solutionCode={`db.logs.createIndex({ app: 1, nivel: 1, ts: -1 });`}
            language="javascript"
            solutionExplanation="Regla ESR: primero igualdades (app, nivel) y luego ordenamiento/rango (ts)."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-07" accentColor="emerald" objective="Creas índices óptimos con regla ESR y diagnosticas planes con explain()." />

          {/* CAP 8 */}
          <h2 id="aggregation-pipeline" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-emerald-600 shrink-0" /> 8. Aggregation Pipeline: $match, $group, $project y $lookup
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando necesitas métricas o reportes agrupados (ventas totales por categoría o los 5 productos más vendidos), el <strong>Aggregation Pipeline</strong> procesa etapas encadenadas dentro del motor sin descargar gigabytes a Node o Python.
          </p>
          <CodeBlock
            code={`// Sumar ventas pagadas del mes agrupadas por categoría
db.ventas.aggregate([
  { $match: { estado: 'pagado' } },
  { $group: { _id: '$categoria', ingresos: { $sum: '$total' }, ordenes: { $sum: 1 } } },
  { $sort: { ingresos: -1 } },
  { $limit: 5 }
]);`}
            language="javascript"
            title="aggregation_ventas.js"
            output={`[
  { _id: 'Electronica', ingresos: 14500, ordenes: 48 },
  { _id: 'Hogar', ingresos: 6200, ordenes: 31 }
]`}
          />
          <CodeBlock
            code={`// $lookup: equivalente controlado a LEFT JOIN cuando realmente hace falta cruzar colecciones
db.pedidos.aggregate([
  { $match: { _id: 'ORD-500' } },
  { $lookup: { from: 'clientes', localField: 'clienteId', foreignField: '_id', as: 'clienteInfo' } }
]);`}
            language="javascript"
            title="aggregation_lookup.js"
          />
          <MistakeCard
            title="Poner $group antes que $match en el pipeline"
            language="javascript"
            wrongCode={`db.ventas.aggregate([{ $group: ... }, { $match: { estado: 'pagado' } }]);`}
            errorText="Agrupa millones de filas inútiles antes de filtrar y pierde índices."
            fixedCode={`// Coloca siempre $match lo más arriba posible para reducir datos y usar índices`}
            explanation="$match inicial actúa igual que un WHERE apoyado por índices."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Adapta el pipeline anterior añadiendo una etapa $match para filtrar únicamente ventas con total mayor o igual a 100."
            ]}
            solutionCode={`{ $match: { estado: 'pagado', total: { $gte: 100 } } }`}
            language="javascript"
            solutionExplanation="Combinar criterios dentro del primer $match minimiza los documentos que pasan a $group."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-08" accentColor="emerald" objective="Construyes reportes eficientes dentro del servidor con Aggregation Pipeline." />

          {/* CAP 9 */}
          <h2 id="validacion-transacciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 9. Validación $jsonSchema y transacciones multi-documento
          </h2>
          <p>
            <strong>Introducción:</strong> Que una base permita flexibilidad no significa aceptar basura. MongoDB incluye validación nativa por colección mediante <code>$jsonSchema</code>, además de transacciones ACID cuando dos colecciones deben actualizarse todo-o-nada.
          </p>
          <CodeBlock
            code={`// Exigir estructura y tipos mínimos directamente en MongoDB
db.createCollection('cuentas', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['titular', 'saldo'],
      properties: {
        titular: { bsonType: 'string' },
        saldo: { bsonType: ['int', 'double'], minimum: 0 }
      }
    }
  }
});`}
            language="javascript"
            title="validacion_jsonschema.js"
          />
          <CodeBlock
            code={`// Transacción ACID en Node.js con sesión cuando tocas 2 documentos
const session = client.startSession();
await session.withTransaction(async () => {
  await cuentas.updateOne({ _id: 'A' }, { $inc: { saldo: -50 } }, { session });
  await cuentas.updateOne({ _id: 'B' }, { $inc: { saldo: 50 } }, { session });
});`}
            language="javascript"
            title="transaccion_acid.js"
          />
          <MistakeCard
            title="Permitir saldos negativos por actualizaciones separadas sin filtro condicional"
            language="javascript"
            wrongCode={`await cuentas.updateOne({ _id: 'A' }, { $inc: { saldo: -50 } }); // si tenía 20 queda en -30`}
            errorText="Race condition clásica de doble gasto."
            fixedCode={`await cuentas.updateOne({ _id: 'A', saldo: { $gte: 50 } }, { $inc: { saldo: -50 } });`}
            explanation="Incluir la precondición { saldo: { $gte: 50 } } hace atómica la verificación y el cobro."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Añade al $jsonSchema un campo 'moneda' obligatorio de tipo string cuyo valor solo pueda ser 'USD' o 'EUR' (enum)."
            ]}
            solutionCode={`moneda: { enum: ['USD', 'EUR'] }`}
            language="javascript"
            solutionExplanation="Con enum garantizas que ningún servicio guarde códigos inválidos."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-09" accentColor="emerald" objective="Proteges la calidad de tus documentos con $jsonSchema y operaciones atómicas." />

          {/* CAP 10 */}
          <h2 id="redis-basico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-emerald-600 shrink-0" /> 10. Redis desde cero: Strings, Hashes, Lists, Sets y TTL
          </h2>
          <p>
            <strong>Introducción:</strong> Redis guarda datos estructurados directamente en RAM respondiendo en microsegundos. Cada clave tiene nombre legible separado por dos puntos (<code>usuario:42:perfil</code>) y un tiempo de vida (<code>TTL</code>) para limpiar datos temporales automáticamente.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Estructura Redis</th>
                  <th className="px-4 py-3 font-bold">Comandos clave</th>
                  <th className="px-4 py-3 font-bold">Caso real ideal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">String</td>
                  <td className="px-4 py-3 text-slate-700">SET, GET, INCR</td>
                  <td className="px-4 py-3 text-slate-600">Caché JSON, tokens OTP, contadores</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Hash</td>
                  <td className="px-4 py-3 text-slate-700">HSET, HGETALL</td>
                  <td className="px-4 py-3 text-slate-600">Carritos de compra y sesiones</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Sorted Set (ZSET)</td>
                  <td className="px-4 py-3 text-slate-700">ZADD, ZREVRANGE</td>
                  <td className="px-4 py-3 text-slate-600">Rankings, colas y rate limiters</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# Strings con caducidad (EX 60 segundos) y contadores atómicos
SET codigo:login:ana "849201" EX 300
INCR visitas:portada

# Hashes: ideales para guardar pequeños objetos de sesión o carrito
HSET carrito:u_42 producto_1 2 producto_9 1
HGETALL carrito:u_42
TTL codigo:login:ana`}
            language="bash"
            title="comandos_redis.sh"
            output={`OK
(integer) 1
(integer) 2
1) "producto_1" 2) "2" 3) "producto_9" 4) "1"
(integer) 298`}
          />
          <CodeBlock
            code={`# Listas (colas FIFO) y Sets (elementos sin duplicados)
LPUSH cola:emails '{"para":"ana@mail.com","tipo":"bienvenida"}'
RPOP cola:emails
SADD etiquetas:post:10 "nosql" "redis" "backend"
SMEMBERS etiquetas:post:10`}
            language="bash"
            title="colas_y_sets_redis.sh"
            output={`1) "redis" 2) "backend" 3) "nosql"`}
          />
          <CodeBlock
            code={`# Listas como cola de trabajos y Sets para elementos únicos sin duplicados
LPUSH cola:emails "bienvenida_ana@correo.com"
RPOP cola:emails
SADD etiquetas:post_1 "nosql" "redis" "tutorial"`}
            language="bash"
            title="redis_lists_y_sets.sh"
            output="1"
          />
          <MistakeCard
            title="Usar KEYS * en Redis en producción para buscar claves"
            language="bash"
            wrongCode={`KEYS usuario:*`}
            errorText="Bloquea el único hilo principal de Redis mientras recorre millones de claves."
            fixedCode={`SCAN 0 MATCH usuario:* COUNT 100`}
            explanation="SCAN itera en lotes pequeños sin congelar la base de datos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Usa Sorted Set (ZADD / ZREVRANGE) en redis-cli para registrar 3 puntajes y obtener el top 2."
            ]}
            solutionCode={`ZADD tabla 120 "Ana" 350 "Luis" 210 "Marta"
ZREVRANGE tabla 0 1 WITHSCORES`}
            language="bash"
            solutionExplanation="Los ZSET mantienen los rankings ordenados automáticamente al insertar."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Modelado, Índices y Redis"
            question="¿Qué resultado en explain('executionStats') confirma que tu consulta en MongoDB evitó escanear toda la colección?"
            options={[
              "IXSCAN (uso de índice)",
              "COLLSCAN (escaneo completo)",
              "ZSET TTL",
              "$jsonSchema bypass"
            ]}
            correctIndex={0}
            explanation="Exacto: IXSCAN indica que MongoDB navegó directamente el índice B-Tree en vez de leer cada documento en COLLSCAN."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-10" accentColor="emerald" objective="Manejas las estructuras de datos nativas de Redis y su caducidad TTL." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Escala, Caché y Distribución</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: Cache-Aside, CAP, replicación, sharding y migraciones.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="patrones-redis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 11. Patrones de caché con Redis: Cache-Aside y Rate Limiting
          </h2>
          <p>
            <strong>Introducción:</strong> El uso estrella de Redis en backend es reducir la carga sobre tu base principal mediante <strong>Cache-Aside</strong> e impedir abusos en rutas de login o APIs usando un <strong>Rate Limiter</strong> por IP/usuario.
          </p>
          <CodeBlock
            code={`// Cache-Aside en JavaScript/Node
async function obtenerProducto(id, redis, mongo) {
  const clave = \`prod:\${id}\`;
  const enCache = await redis.get(clave);
  if (enCache) return JSON.parse(enCache);

  const doc = await mongo.collection('productos').findOne({ _id: id });
  if (doc) await redis.set(clave, JSON.stringify(doc), { EX: 300 });
  return doc;
}`}
            language="javascript"
            title="cache_aside.js"
          />
          <CodeBlock
            code={`// Rate Limiter simple de ventana fija (ej. máximo 10 peticiones por minuto)
async function permitirPeticion(ip, redis) {
  const key = \`rate:\${ip}\`;
  const cuenta = await redis.incr(key);
  if (cuenta === 1) await redis.expire(key, 60);
  return cuenta <= 10;
}`}
            language="javascript"
            title="rate_limiter_redis.js"
          />
          <MistakeCard
            title="Guardar caché sin fecha de caducidad (TTL) o sin invalidar al editar"
            language="javascript"
            wrongCode={`await redis.set(clave, JSON.stringify(doc)); // vive para siempre con precios viejos`}
            errorText="La memoria RAM se llena y los clientes ven precios desactualizados."
            fixedCode={`// Pon siempre EX segundos en cache y borra con redis.del(clave) cuando actualices ese producto`}
            explanation="Combinar TTL conservador con borrado explícito al editar evita datos obsoletos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "¿Qué línea añadirías justo después de actualizar el precio de un producto en MongoDB?"
            ]}
            solutionCode={`await redis.del(\`prod:\${id}\`);`}
            language="javascript"
            solutionExplanation="Invalidar la clave fuerza a la siguiente lectura a refrescar el nuevo precio desde MongoDB."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-11" accentColor="emerald" objective="Implementas Cache-Aside con invalidación y protección Rate Limit en Redis." />

          {/* CAP 12 */}
          <h2 id="teorema-cap" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 12. Teorema CAP y consistencia eventual explicados sin mitos
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando dos servidores pierden comunicación entre sí (<strong>Partición P</strong>), todo sistema distribuido debe elegir qué sacrificar mientras dura el corte: rechazar escrituras inseguras para no dar datos viejos (<strong>CP</strong>) o seguir aceptando tráfico y reconciliar después (<strong>AP</strong>).
          </p>
          <CodeBlock
            code={`// Control explícito por operación en MongoDB:
// Para cobros críticos -> exigir confirmación de mayoría de nodos (CP)
await db.pagos.insertOne(
  { orden: 'O-1', monto: 90 },
  { writeConcern: { w: 'majority', j: true } }
);`}
            language="javascript"
            title="write_concern_majority.js"
          />
          <CodeBlock
            code={`// Lecturas rápidas en secundarios cuando aceptas consistencia eventual (analíticas)
await db.metricas.find({ dia: '2026-12-01' }).readPref('secondaryPreferred').toArray();`}
            language="javascript"
            title="read_preference_replica.js"
          />
          <MistakeCard
            title="Confundir consistencia eventual con pérdida de datos"
            language="javascript"
            wrongCode={`// Creer que AP significa 'los datos se borran al azar'`}
            errorText="Malinterpreta sistemas como DynamoDB o contadores sociales."
            fixedCode={`// Consistencia eventual significa que, al cesar los cambios, todas las réplicas convergen al mismo valor en milisegundos`}
            explanation="Para likes o métricas de vistas basta consistencia eventual; para saldo bancario exige w: 'majority'."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Clasifica según prioridad CP vs AP: (a) carrito de compras que nunca debe caerse en Black Friday, (b) saldo disponible de cuenta bancaria."
            ]}
            solutionCode={`// (a) Carrito -> priorizar disponibilidad (AP) y resolver conflictos si ocurren.
// (b) Saldo -> consistencia estricta (CP / mayoría) para evitar doble gasto.`}
            language="javascript"
            solutionExplanation="Incluso dentro de la misma empresa distintas rutas eligen equilibrios distintos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Caché y Sistemas Distribuidos"
            question="¿En qué consiste el patrón Cache-Aside al consultar un dato?"
            options={[
              "Consultar Redis primero; si no existe, leer de la BD principal, guardar en Redis con TTL y devolverlo",
              "Escribir primero en Redis y borrar la base de datos",
              "Usar KEYS * antes de cada inserción",
              "Desactivar todos los índices secundarios"
            ]}
            correctIndex={0}
            explanation="Correcto: así solo pones en memoria caliente los datos que realmente están siendo solicitados."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-12" accentColor="emerald" objective="Comprendes CAP y ajustas el nivel de consistencia según cada operación." />

          {/* CAP 13 */}
          <h2 id="replicacion-sharding" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Boxes className="w-8 h-8 text-emerald-600 shrink-0" /> 13. Replicación (Replica Sets) y Sharding horizontal
          </h2>
          <p>
            <strong>Introducción:</strong> La <strong>replicación</strong> mantiene 3 copias idénticas en máquinas distintas para que, si cae el nodo primario, otro secundario tome su lugar en segundos (alta disponibilidad). El <strong>Sharding</strong> divide colecciones masivas entre varios servidores cuando un único disco o memoria ya no bastan.
          </p>
          <CodeBlock
            code={`// Buena Shard Key: alta cardinalidad y distribución uniforme entre clientes
sh.shardCollection('saas_analytics.eventos', { tenantId: 'hashed' });

// Mala Shard Key (ejemplo a evitar): { fechaCreacion: 1 } -> crea Hot Partition en el último shard`}
            language="javascript"
            title="shard_key_distribucion.js"
          />
          <CodeBlock
            code={`// Inicializar un Replica Set de 3 nodos desde mongosh
rs.initiate({
  _id: 'rs0',
  members: [
    { _id: 0, host: 'mongo1:27017' },
    { _id: 1, host: 'mongo2:27017' },
    { _id: 2, host: 'mongo3:27017' }
  ]
});`}
            language="javascript"
            title="replica_set_init.js"
          />
          <MistakeCard
            title="Correr MongoDB en producción con un solo nodo sin Replica Set"
            language="bash"
            wrongCode={`// Un único contenedor sin réplica en el mismo disco que la app`}
            errorText="Si reinicias por mantenimiento o falla el disco, la aplicación entera cae."
            fixedCode={`// Usa un Replica Set de al menos 3 nodos (Primario + 2 Secundarios) o un servicio gestionado como Atlas`}
            explanation="Además de darte failover automático, los Replica Sets desbloquean transacciones ACID y Change Streams."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Explica por qué una Shard Key booleana (ej. { activo: 1 }) fracasa al escalar a 8 shards."
            ]}
            solutionCode={`// Solo tiene 2 valores posibles (true/false): máximo ocuparía 2 shards dejando 6 vacíos.`}
            language="javascript"
            solutionExplanation="Una Shard Key necesita alta cardinalidad y distribución balanceada."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-13" accentColor="emerald" objective="Diferencias alta disponibilidad por Replica Sets del escalado horizontal por Sharding." />

          {/* CAP 14 */}
          <h2 id="seguridad-migraciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" /> 14. Seguridad, backups y migraciones sin caída
          </h2>
          <p>
            <strong>Introducción:</strong> Exponer el puerto <code>27017</code> o <code>6379</code> a internet sin autenticación y cifrado es el error más común en NoSQL. Además, cambiar campos en millones de documentos sin apagar la app se resuelve con la estrategia <strong>Expand-and-Contract</strong>.
          </p>
          <CodeBlock
            code={`// Migración Expand-and-Contract en 3 pasos sin apagar servidores:
// 1. Expandir: tu código lee 'nombreCompleto' o el antiguo 'nombre', y escribe ambos.
// 2. Backfill: script por lotes copia 'nombre' -> 'nombreCompleto' en docs antiguos.
// 3. Contraer: cuando todos tienen 'nombreCompleto', dejas de usar el campo viejo.

db.usuarios.updateMany(
  { nombreCompleto: { $exists: false } },
  [{ $set: { nombreCompleto: '$nombre' } }]
);`}
            language="javascript"
            title="migracion_expand_contract.js"
          />
          <MistakeCard
            title="Construir filtros MongoDB pasando req.body crudo desde el cliente"
            language="javascript"
            wrongCode={`db.usuarios.findOne({ email: req.body.email, password: req.body.password }); // { "$ne": null } inicia sesión sin clave`}
            errorText="Vulnerabilidad crítica conocida como NoSQL Injection."
            fixedCode={`// Valida siempre tipos primitivos exactos antes de consultar: String(req.body.email)`}
            explanation="Validar con Zod o forzar strings/ObjectIds impide que un atacante inyecte operadores como $ne o $gt."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Nombra 3 medidas básicas antes de desplegar MongoDB/Redis en producción."
            ]}
            solutionCode={`// 1. Autenticación activa + mínimo privilegio por base de datos.
// 2. Red privada / firewall cerrando 27017 y 6379 al tráfico público.
// 3. Backups automáticos probados y validación estricta contra NoSQL Injection.`}
            language="javascript"
            solutionExplanation="La mayoría de incidentes NoSQL ocurren por puertos abiertos sin red privada ni credenciales."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-14" accentColor="emerald" objective="Previenes NoSQL Injection y evolucionas esquemas sin tiempos de inactividad." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema NoSQL en Producción</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: servicios cloud, DynamoDB y búsqueda vectorial.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-nosql" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 15. Ecosistema NoSQL: MongoDB Atlas, Redis, DynamoDB y Vector DBs
          </h2>
          <p>
            <strong>Introducción:</strong> Hoy puedes combinar servicios administrados para centrarte en tu producto: <strong>MongoDB Atlas</strong> o DocumentDB para datos flexibles, <strong>Redis / Upstash</strong> para caché y colas serverless, <strong>DynamoDB</strong> para escala predecible en AWS y <strong>búsquedas vectoriales</strong> para sistemas de IA RAG.
          </p>
          <CodeBlock
            code={`// Pipeline vectorial simplificado para búsqueda semántica (RAG)
db.documentos.aggregate([
  {
    $vectorSearch: {
      index: 'vector_idx',
      path: 'embedding',
      queryVector: [0.021, -0.145, 0.312],
      numCandidates: 50,
      limit: 3
    }
  }
]);`}
            language="javascript"
            title="busqueda_vectorial.js"
          />
          <MistakeCard
            title="Operar clústeres propios manualmente sin equipo dedicado cuando existe opción gestionada"
            language="javascript"
            wrongCode={`// Instalar 3 servidores a mano sin monitorización ni backups automáticos`}
            errorText="Un fallo de disco nocturno te deja horas caído."
            fixedCode={`// Aprovecha planes administrados con backups diarios y replica set integrado para tu MVP y crecimiento`}
            explanation="Delega la administración repetitiva de hardware salvo que tengas requisitos estrictos de infraestructura."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige uno de los 6 proyectos prácticos siguientes y ejecútalo sobre tus contenedores locales de MongoDB o Redis."
            ]}
            solutionCode={`// Empieza por el Proyecto 1 (CRUD de tareas en mongosh) o Proyecto 4 (Rate Limiter Redis).`}
            language="javascript"
            solutionExplanation="Ver responder tus propias consultas e índices consolida todo el curso."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Qué vulnerabilidad abres si pasas req.body directamente dentro de db.usuarios.findOne(req.body) sin validar que sean strings?"
            options={[
              "NoSQL Injection mediante operadores como $ne o $gt",
              "Cross-Site CSS Leak",
              "Desbordamiento de heap de Redis",
              "Bloqueo de Shard Key"
            ]}
            correctIndex={0}
            explanation="Correcto: un atacante podría enviar { email: { $ne: null } } en JSON y burlar filtros si no validas tipos estrictos."
          />
          <ChapterCompleteButton guideSlug="arquitectura-nosql" chapterId="ns-15" accentColor="emerald" objective="Conoces el ecosistema NoSQL moderno desde caché Redis hasta búsqueda vectorial." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-emerald-600 shrink-0" /> 6 Proyectos Prácticos con MongoDB y Redis
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Gestor de inventario con stock atómico</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`// Descuenta stock solo si hay unidades disponibles (evita inventario negativo)
db.inventario.updateOne(
  { sku: 'LAP-15', disponible: { $gte: 1 } },
  { $inc: { disponible: -1 } }
);`}
              language="javascript"
              title="proyecto_1_inventario_atomico.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Catálogo polimórfico con atributos variables</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`db.catalogo.createIndex({ categoria: 1, precio: 1 });
db.catalogo.find({ categoria: 'Audio', 'specs.bluetooth': true }, { nombre: 1, precio: 1 });`}
              language="javascript"
              title="proyecto_2_catalogo_atributos.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Dashboard de ventas mensuales (Aggregation Pipeline)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`db.ordenes.aggregate([
  { $match: { pagada: true } },
  { $group: { _id: { mes: { $month: '$fecha' } }, facturado: { $sum: '$total' } } },
  { $sort: { '_id.mes': 1 } }
]);`}
              language="javascript"
              title="proyecto_3_dashboard_aggregation.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Carrito de compras temporal con Redis Hash y TTL</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`HSET cart:usr_204 "sku_teclado" 1 "sku_mouse" 2
EXPIRE cart:usr_204 86400
HGETALL cart:usr_204`}
              language="bash"
              title="proyecto_4_carrito_redis.sh"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Ranking en tiempo real con Redis Sorted Set</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`ZINCRBY leaderboard:octubre 50 "jugador_camila"
ZREVRANGE leaderboard:octubre 0 9 WITHSCORES`}
              language="bash"
              title="proyecto_5_leaderboard_zset.sh"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. API Node con Cache-Aside completo e invalidación</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`async function actualizarPerfil(id, cambios, mongo, redis) {
  await mongo.collection('perfiles').updateOne({ _id: id }, { $set: cambios });
  await redis.del(\`perfil:\${id}\`); // evita servir caché obsoleto
  return { ok: true };
}`}
              language="javascript"
              title="proyecto_6_cache_aside_api.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-emerald-600 shrink-0" /> Glosario Técnico de Bases NoSQL (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600 shrink-0" /> Preguntas Frecuentes sobre NoSQL
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-emerald-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://www.mongodb.com/docs/manual/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">MongoDB Official Manual — Modelado, Índices y Aggregation <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://redis.io/docs/latest/develop/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Redis Documentation — Estructuras y Patrones de Caché <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://university.mongodb.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">MongoDB University — Cursos gratuitos prácticos <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Validando documentos JSON y esquemas antes de insertarlos en MongoDB?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="arquitectura-nosql" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Domina También SQL y Contenedores
              </h2>
              <p className="text-emerald-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Combina bases documentales y caché Redis con consultas relacionales en SQL o despliega tu stack en Docker.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/sql-avanzado" className="no-underline bg-white text-emerald-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-lg flex items-center gap-2">
                  SQL desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/kubernetes-escala" className="no-underline bg-emerald-700 text-white border border-emerald-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-800 transition-all shadow-lg flex items-center gap-2">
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
