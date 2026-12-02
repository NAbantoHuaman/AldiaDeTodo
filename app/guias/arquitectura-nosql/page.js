import Link from 'next/link';
import Image from 'next/image';
import {
  Boxes, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Terminal, Cpu, Zap,
  HelpCircle, ArrowRight, Shield, Layers, Lock, Activity, Search, Wrench, Database
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Arquitectura NoSQL: CAP, PACELC, Modelado Distribuido y Migraciones (2026)",
  description: "Guía completa en 18 capítulos sobre bases de datos NoSQL y distribuidas: CAP, PACELC, BASE, documentos, clave-valor, Wide-Column, grafos, vectores, sharding, Raft, CRDTs, LSM-Trees, seguridad y migraciones zero-downtime.",
  openGraph: {
    title: "Arquitectura NoSQL: CAP, PACELC, Modelado Distribuido y Migraciones (2026)",
    description: "Aprende cuándo conviene NoSQL frente a SQL, cómo modelar por patrones de acceso y cómo evitar hot partitions, splits de red y migraciones con caída.",
    url: "https://aldiadetodo.com/guias/arquitectura-nosql",
    type: "article",
    images: [{ url: '/images/guias/nosql.png' }]
  },
  alternates: { canonical: '/guias/arquitectura-nosql' },
};

export default function GuiaNoSQL() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Arquitectura NoSQL: CAP, PACELC, Modelado Distribuido y Migraciones (2026)',
    description: 'Manual de 18 capítulos sobre fundamentos distribuidos (CAP, PACELC, Raft, CRDTs), familias NoSQL, motores B+ Tree vs LSM-Tree, seguridad y migraciones Expand-and-Contract.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/arquitectura-nosql',
  };

  const chapters = [
    { id: "01", label: "Límites de Un Solo Nodo", href: "#crisis" },
    { id: "02", label: "Teorema CAP en la Práctica", href: "#cap" },
    { id: "03", label: "PACELC: Latencia vs Consistencia", href: "#pacelc" },
    { id: "04", label: "BASE y Consistencia Eventual", href: "#base" },
    { id: "05", label: "Documentos y Clave-Valor", href: "#kv-doc" },
    { id: "06", label: "Wide-Column y Cassandra/CQL", href: "#column" },
    { id: "07", label: "Bases de Datos de Grafos", href: "#graphs" },
    { id: "08", label: "Vector DBs e Índices ANN", href: "#vector" },
    { id: "09", label: "Sharding y Hot Partitions", href: "#sharding" },
    { id: "10", label: "Consenso: Raft y Quórums", href: "#raft" },
    { id: "11", label: "Conflictos: CRDTs y Relojes", href: "#conflicts" },
    { id: "12", label: "Motores: B+ Trees vs LSM", href: "#engines" },
    { id: "13", label: "Observabilidad y Latencia P99", href: "#observability" },
    { id: "14", label: "Persistencia Políglota", href: "#polyglot" },
    { id: "15", label: "NewSQL e Hibridación", href: "#newsql" },
    { id: "16", label: "Seguridad en DBs Distribuidas", href: "#security" },
    { id: "17", label: "Migraciones Zero-Downtime", href: "#migrations" },
    { id: "18", label: "Criterio del Arquitecto", href: "#manifesto" },
  ];

  const faqs = [
    {
      q: "¿NoSQL significa automáticamente perder transacciones ACID?",
      a: "No siempre. Motores documentales modernos como MongoDB soportan transacciones ACID multi-documento dentro de replica sets y shards (aunque con coste de latencia mayor al de actualizar un único documento atómico), y motores NewSQL como CockroachDB o Spanner ofrecen transacciones distribuidas completas."
    },
    {
      q: "¿Qué aporta PACELC frente al clásico Teorema CAP?",
      a: "CAP solo analiza qué pasa cuando ocurre una partición de red (elegir entre Consistencia o Disponibilidad). PACELC recuerda que, incluso cuando la red funciona normalmente sin cortes (Else), todo sistema replicado debe equilibrar Latencia frente a Consistencia antes de responder al cliente."
    },
    {
      q: "¿Cuándo elegir Redis en lugar de usar directamente PostgreSQL?",
      a: "Redis brilla como caché efímera sub-milisegundo, limitador de peticiones (rate limiting), colas ligeras de sesión y contadores en tiempo real. Para almacenamiento principal duradero de registros financieros o relacionales complejos, PostgreSQL sigue siendo la base más segura."
    },
    {
      q: "¿Qué es un Split-Brain en un clúster distribuido?",
      a: "Es el fallo crítico en que dos mitades de un clúster pierden comunicación entre sí y ambas se creen el nodo líder primario al mismo tiempo, aceptando escrituras contradictorias que divergen. Los algoritmos de quórum y consenso (Raft, Paxos) impiden que una minoría aislada acepte escrituras."
    },
    {
      q: "¿Cuándo conviene elegir SQL relacional antes que NoSQL?",
      a: "Casi siempre al comenzar un producto nuevo, cuando hay múltiples relaciones muchos-a-muchos, consultas ad-hoc imprevistas, reportes financieros complejos o cuando el volumen cabe cómodamente en un servidor relacional vertical bien indexado."
    },
    {
      q: "¿Qué es una Hot Partition y por qué puede tumbar un clúster entero?",
      a: "Ocurre cuando el diseño de la clave de partición concentra la mayoría del tráfico en un único nodo mientras los demás permanecen casi ociosos (por ejemplo particionar eventos por fecha YYYY-MM-DD en vez de añadir un hash o identificador de cliente). Aunque escales a 20 nodos, ese único nodo saturado colapsa las peticiones."
    },
    {
      q: "¿Por qué suele decirse que NoSQL es schemaless si en realidad tiene esquema?",
      a: "El almacenamiento no exige un esquema rígido DDL previo antes de insertar, pero el esquema sigue existiendo implícitamente en tu código de aplicación (schema-on-read). Si guardas documentos incompatibles sin versionarlos con schemaVersion, la aplicación lanzará excepciones al leer registros antiguos."
    },
    {
      q: "¿Qué es un Bloom Filter y para qué lo usan Cassandra o RocksDB?",
      a: "Es una estructura probabilística muy compacta en memoria que responde en tiempo O(1) si una clave definitivamente NO existe dentro de un archivo SSTable en disco, o si posiblemente sí está. Evita lecturas innecesarias a disco cuando una consulta pide claves inexistentes."
    },
    {
      q: "¿En qué se diferencia una base Wide-Column (como Cassandra) de una base columnar analítica?",
      a: "Una Wide-Column orientada a operaciones distribuidas (Cassandra, ScyllaDB, DynamoDB) agrupa filas particionadas por clave para escrituras masivas y lecturas rápidas por clave en tiempo real (OLTP). Una base columnar analítica (ClickHouse, DuckDB, Parquet) almacena cada columna junta en disco para comprimir y sumar millones de filas en reportes OLAP."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-emerald-50 to-white py-24 border-b border-emerald-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-emerald-700 hover:text-emerald-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-emerald-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-emerald-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-emerald-200 rotate-3 border-4 border-white">
              <Boxes className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Arquitectura <span className="text-emerald-600">NoSQL</span> &amp; Sistemas Distribuidos
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Cpu className="w-4 h-4 text-emerald-500" /> Ingeniería Distribuida (18 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-emerald-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Bases de Datos NoSQL" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/nosql.png" alt="Arquitectura NoSQL y Bases Distribuidas" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-emerald-500 pl-8 bg-emerald-50 py-8 rounded-r-3xl pr-6">
            Elegir una base de datos NoSQL no significa abandonar el modelado ni la disciplina de datos; al contrario, exige diseñar primero alrededor de los patrones reales de consulta y comprender las leyes físicas de replicación en red.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            El error más costoso con NoSQL es adoptarlo por moda pensando que &quot;no requiere esquema&quot;, para descubrir meses después consultas imposibles sin joins, nodos saturados por claves mal repartidas o documentos inconsistentes tras cambios de producto. Este manual completo de 18 capítulos explica cuándo conviene cada familia NoSQL, la física distribuida detrás de CAP/PACELC y Raft, cómo operan sus motores de almacenamiento en disco y cómo proteger y migrar esquemas sin caídas.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-emerald-400" /> Currículo de Arquitectura NoSQL (18 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-emerald-500/30">
                    <span className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-emerald-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="crisis" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Database className="w-8 h-8 text-emerald-600" /> 1. Cuándo un Solo Nodo Relacional Deja de Bastar
          </h2>
          <p>
            Antes de saltar a un clúster distribuido conviene asumir un hecho empírico: un servidor moderno con discos NVMe, suficiente memoria RAM e índices bien diseñados en PostgreSQL atiende miles de transacciones por segundo con total simplicidad. La necesidad real de familias NoSQL o arquitecturas particionadas aparece ante tres presiones concretas: volúmenes masivos de escritura continua (telemetría IoT, chats, logs), latencias obligatorias de microsegundos/un dígito de milisegundo mediante estructuras en memoria, o necesidad de alta disponibilidad repartida entre múltiples regiones geográficas.
          </p>

          <h2 id="cap" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600" /> 2. Teorema CAP en la Práctica Real
          </h2>
          <p>
            En cualquier sistema distribuido conectado por red, los enlaces pueden cortarse o degradarse (<strong>P — Partition Tolerance</strong>) tarde o temprano; por tanto P no es opcional. Cuando ocurre una partición entre nodos que contienen réplicas de los mismos datos, el diseño debe optar entre dos garantías: <strong>CP</strong> (rechazar escrituras en el lado aislado para no devolver lecturas obsoletas ni divergir, priorizando consistencia) o <strong>AP</strong> (seguir aceptando peticiones en ambos lados a riesgo de servir temporalmente una copia desactualizada y reconciliar después).
          </p>
          <p>
            En la práctica, sistemas bancarios o de inventario estricto eligen <strong>CP</strong> (es preferible devolver error temporal antes que autorizar doble gasto de saldo), mientras contadores de visitas, carritos o catálogos públicos suelen preferir <strong>AP</strong> para seguir respondiendo aunque una zona de disponibilidad pierda enlace momentáneamente.
          </p>

          <h2 id="pacelc" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-emerald-600" /> 3. PACELC: El Compromiso Diario entre Latencia y Consistencia
          </h2>
          <p>
            El modelo <strong>PACELC</strong> completa a CAP formulando la pregunta que importa el 99.9% del tiempo cuando la red está sana (<em>Else</em>): si esperas a que todas o la mayoría de réplicas confirmen una escritura antes de responder al cliente (<strong>EC</strong>), garantizas lectura fresca pero sumas latencia de ida y vuelta entre zonas o continentes; si confirmas al instante desde el líder o nodo local y replicas en segundo plano (<strong>EL</strong>), obtienes respuesta inmediata arriesgando perder los últimos milisegundos de escrituras si el nodo primario cae bruscamente.
          </p>
          <p>
            Bajo esta taxonomía resulta más claro ubicar motores reales: DynamoDB y Cassandra suelen configurarse como <strong>PA/EL</strong> (disponibles y rápidos, con opción de subir consistencia por petición mediante lecturas fuertes o quórum), mientras sistemas como MongoDB con <code>writeConcern: &quot;majority&quot;</code> o bases NewSQL se comportan como <strong>PC/EC</strong> priorizando no perder datos confirmados.
          </p>

          <h2 id="base" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600" /> 4. BASE y Consistencia Eventual Explicada sin Mitos
          </h2>
          <p>
            Frente al estricto ACID de una transacción aislada, muchos motores distribuidos operan bajo el principio <strong>BASE</strong> (<em>Basically Available, Soft state, Eventually consistent</em>). Consistencia eventual no significa datos corruptos para siempre: significa que si dejan de llegar nuevas escrituras sobre una clave, todas las réplicas convergen al mismo valor tras propagarse los mensajes (habitualmente en decenas o cientos de milisegundos). Para que el usuario no perciba regresiones tras editar su perfil (<em>read-your-own-writes</em>), conviene leer temporalmente desde el líder o usar tokens de sesión consistentes justo después de escribir.
          </p>
          <p>
            En diseños de interfaz, diferencia claramente qué operaciones sí admiten consistencia eventual (contadores sociales, feeds, métricas agregadas) y cuáles exigen consistencia lineal inmediata (autenticación tras cambiar contraseña, reserva de stock único o débito de saldo).
          </p>

          <h2 id="kv-doc" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Boxes className="w-8 h-8 text-emerald-600" /> 5. Clave-Valor (Redis/Valkey) y Documentos (MongoDB/DynamoDB)
          </h2>
          <p>
            Las tiendas <strong>Clave-Valor</strong> como Redis o Valkey almacenan estructuras ricas en RAM (strings, hashes, conjuntos ordenados) ideales para caché con patrón <em>cache-aside</em>, sesiones y rate limiting. Las bases de <strong>Documentos</strong> (MongoDB, Firestore, DynamoDB) agrupan agregados completos en JSON/BSON: la decisión arquitectónica clave es saber cuándo embeber subdocumentos dentro del padre (lectura en un viaje cuando el subarreglo es acotado, como las líneas de una factura) frente a referenciar otra colección (cuando crece sin límite, como comentarios de un post viral).
          </p>
          <pre><code>{`// Patrón Cache-Aside en servidor con Redis/Valkey y TTL explícito
async function obtenerPerfilCacheado(redis, db, userId) {
  const key = \`perfil:\${userId}\`;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);

  const perfil = await db.obtenerPerfil(userId);
  if (perfil) {
    // Expiración (TTL) obligatoria para evitar caché obsoleta indefinida
    await redis.set(key, JSON.stringify(perfil), 'EX', 300);
  }
  return perfil;
}`}</code></pre>
          <pre><code>{`// Modelado documental en MongoDB: embeber agregados pequeños vs referenciar colecciones infinitas
{
  "_id": "ord_2026_8841",
  "schemaVersion": 2,
  "clienteId": "usr_412",
  "items": [
    { "sku": "TEC-01", "nombre": "Teclado Mecánico", "cantidad": 1, "precioCentavos": 8900 }
  ],
  "totalCentavos": 8900,
  "estado": "pagada"
}`}</code></pre>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Familia NoSQL</th>
                  <th>Motores reales</th>
                  <th>Fortaleza principal</th>
                  <th>Anti-patrón clásico</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Clave-Valor</td>
                  <td>Redis, Valkey, Memcached</td>
                  <td>Lectura/escritura sub-milisegundo en RAM</td>
                  <td>Usarlo sin persistencia ni backups como única fuente financiera</td>
                </tr>
                <tr>
                  <td>Documentos</td>
                  <td>MongoDB, DynamoDB, Firestore</td>
                  <td>Agregados completos en 1 consulta por ruta</td>
                  <td>Documentos que crecen sin límite (&gt;16 MB) o joins masivos</td>
                </tr>
                <tr>
                  <td>Wide-Column</td>
                  <td>Apache Cassandra, ScyllaDB</td>
                  <td>Altísima tasa de escritura y escala lineal</td>
                  <td>Consultas <code>ALLOW FILTERING</code> sin clave de partición</td>
                </tr>
                <tr>
                  <td>Grafos</td>
                  <td>Neo4j, Amazon Neptune</td>
                  <td>Recorridos profundos de saltos múltiples</td>
                  <td>Almacenar catálogos planos sin relaciones complejas</td>
                </tr>
                <tr>
                  <td>Vectorial</td>
                  <td>pgvector, Qdrant, Milvus</td>
                  <td>Similitud semántica ANN para RAG/IA</td>
                  <td>Desincronizar borrados de permisos frente a SQL principal</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="column" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-emerald-600" /> 6. Wide-Column: Cassandra, ScyllaDB y Modelado por Consulta
          </h2>
          <p>
            A diferencia de SQL donde modelas entidades normalizadas y luego escribes consultas nuevas, en motores Wide-Column como Apache Cassandra o ScyllaDB <strong>diseñas una tabla por cada patrón de consulta</strong>. La clave primaria combina una <strong>Partition Key</strong> (determina en qué nodo del anillo viven los datos) y <strong>Clustering Keys</strong> (determinan el orden físico ordenado en disco dentro de esa partición para rangos ultrarrápidos).
          </p>
          <p>
            Cuida dos límites físicos desde el diseño inicial: evita particiones sin acotar que crezcan años enteros hasta superar decenas o cientos de megabytes (para eso agrupamos por <code>(sensor_id, mes)</code> en lugar de <code>sensor_id</code> solo), y evita usar el motor como cola de trabajo con borrados masivos frecuentes que llenen particiones de tombstones.
          </p>
          <pre><code>{`-- CQL (Cassandra / ScyllaDB): particionar por sensor y ordenar eventos recientes primero
CREATE TABLE telemetria_sensor (
  sensor_id uuid,
  mes text,
  registrado_en timestamp,
  temperatura decimal,
  PRIMARY KEY ((sensor_id, mes), registrado_en)
) WITH CLUSTERING ORDER BY (registrado_en DESC);`}</code></pre>

          <h2 id="graphs" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600" /> 7. Bases de Datos de Grafos: Relaciones en Varios Saltos
          </h2>
          <p>
            Cuando una consulta necesita explorar 4, 5 o 6 niveles de distancia —detección de anillos de fraude compartiendo cuentas y dispositivos, motores de permisos RBAC jerárquicos o redes de dependencias— las tablas de unión en SQL multiplican joins costosos. En motores de grafos nativos como Neo4j (con adyacencia libre de índices), cada nodo guarda punteros directos a sus aristas vecinas, manteniendo la travesía proporcional al subgrafo visitado.
          </p>
          <pre><code>{`// Cypher (Neo4j): detectar dispositivos compartidos entre cuentas sospechosas a 2 saltos
MATCH (u1:Usuario {id: $userId})-[:USO_DISPOSITIVO]->(d:Dispositivo)<-[:USO_DISPOSITIVO]-(u2:Usuario)
WHERE u1 <> u2
RETURN u2.id AS usuario_relacionado, COUNT(d) AS dispositivos_en_comun
ORDER BY dispositivos_en_comun DESC
LIMIT 10;`}</code></pre>

          <h2 id="vector" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-emerald-600" /> 8. Vector Databases e Índices ANN (HNSW) para IA
          </h2>
          <p>
            Buscar similitud entre millones de vectores de 1,536 o 3,072 dimensiones mediante fuerza bruta es demasiado lento. Los índices de vecinos más cercanos aproximados (<strong>ANN</strong>), especialmente grafos jerárquicos <strong>HNSW</strong>, logran búsquedas en milisegundos intercambiando un mínimo porcentaje de recall exacto por velocidad y consumo de RAM. Antes de contratar una base vectorial separada, evalúa si filtros de negocio estrictos se resuelven mejor con <code>pgvector</code> o motores especializados con pre-filtrado eficiente (como Qdrant).
          </p>
          <p>
            Un fallo clásico ocurre con el <strong>post-filtering</strong>: si pides los 10 vecinos más cercanos globalmente y después aplicas <code>WHERE cliente_id = 42</code>, puede que solo queden 0 o 1 resultado válido. Asegúrate de que el motor soporte índices filtrados o pre-filtrado integrado (iterative scan en <code>pgvector</code> / filtros de payload indexados en Qdrant) y calcula la memoria RAM necesaria antes de subir millones de vectores sin cuantizar.
          </p>

          <h2 id="sharding" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-emerald-600" /> 9. Sharding, Hashing Consistente y Hot Partitions
          </h2>
          <p>
            Cuando un conjunto de datos supera la capacidad de un único servidor, se divide horizontalmente (<strong>Sharding</strong>). Particionar por rangos (A–M en nodo 1, N–Z en nodo 2) facilita consultas de rango pero corre riesgo de desequilibrio de carga; el <strong>Hashing Consistente</strong> reparte las claves uniformemente en un anillo lógico de forma que al añadir o retirar nodos solo migra una pequeña fracción (<code>1/N</code>) de las llaves, evitando rebalanceos globales destructivos.
          </p>
          <p>
            Cuando un único identificador (como una cuenta corporativa gigante en un sistema multi-tenant) concentra miles de escrituras por segundo sobre la misma clave de partición, aplica <strong>write salting</strong> añadiendo un sufijo pseudoaleatorio acotado (por ejemplo <code>empresa_99#0</code> a <code>empresa_99#7</code>) para distribuir escrituras entre ocho nodos distintos, asumiendo que las lecturas combinarán esos ocho cubos al consultar.
          </p>

          <h2 id="raft" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-emerald-600" /> 10. Consenso Distribuido: Quórums y Algoritmo Raft
          </h2>
          <p>
            En arquitecturas basadas en quórum sin líder único (estilo Dynamo/Cassandra), leer y escribir con <code>R + W &gt; N</code> (por ejemplo <code>N=3</code> réplicas, escribir en 2 y leer de 2) garantiza intersección con al menos una réplica actualizada. Sistemas de metadatos críticos (etcd, Consul, CockroachDB, TiKV) emplean consenso fuerte como <strong>Raft</strong>: eligen un líder por periodo (<em>term</em>) y solo confirman una escritura cuando la mayoría (<code>(N/2)+1</code>) la ha grabado en su log persistente, explicando por qué los clústeres de consenso se despliegan en número impar (3 o 5 nodos).
          </p>
          <p>
            Desplegar 4 nodos en consenso Raft no mejora la tolerancia a fallos frente a 3 nodos (en ambos casos toleras únicamente 1 nodo caído para mantener mayoría de 3 sobre 4 frente a 2 sobre 3), por lo que en producción se escalan estos conjuntos siempre en números impares como 3 o 5 miembros.
          </p>

          <h2 id="conflicts" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-emerald-600" /> 11. Resolución de Conflictos: LWW, Vector Clocks y CRDTs
          </h2>
          <p>
            En escrituras concurrentes multi-región sin bloqueo mutuo, confiar ingenuamente en la hora local del servidor (<em>Last-Write-Wins</em>) puede descartar ediciones válidas por desfase de relojes NTP. Las alternativas seguras son ordenar causalidad lógica con Vector Clocks o emplear <strong>CRDTs</strong> (<em>Conflict-free Replicated Data Types</em>): estructuras matemáticas como contadores crecientes, conjuntos de adición/remoción observada o secuencias colaborativas donde dos réplicas desconectadas convergen al mismo estado al sincronizarse sin perder cambios de ningún usuario.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Por qué falla LWW en concurrencia alta:</strong> dos servidores físicos pueden tener varios milisegundos de deriva en sus relojes de pared, provocando que una escritura anterior sobrescriba silenciosamente otra posterior.</li>
            <li><strong>Ejemplo práctico de CRDT:</strong> en un contador distribuido de vistas o likes (<code>PN-Counter</code>), cada región incrementa su propio registro parcial y el total es la suma global, eliminando conflictos al fusionar.</li>
          </ul>

          <h2 id="engines" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Database className="w-8 h-8 text-emerald-600" /> 12. Motores Internos: B+ Trees frente a LSM-Trees
          </h2>
          <p>
            El motor de almacenamiento determina el perfil de rendimiento en disco tanto o más que el lenguaje de consulta. En motores <strong>LSM-Tree</strong> la velocidad inicial de escritura secuencial tiene un precio posterior llamado <strong>compactación en segundo plano</strong>: fusionar SSTables periódicamente consume I/O de disco y CPU, generando amplificación de escritura. También presta atención a las operaciones <code>DELETE</code>: borrar filas no libera espacio al instante sino que inserta marcas llamadas <em>tombstones</em>, y acumular millones de tombstones antes de compactar puede volver muy lentas las consultas de rango.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Aspecto interno</th>
                  <th>B+ Trees (PostgreSQL, InnoDB)</th>
                  <th>LSM-Trees (RocksDB, Cassandra, Pebble)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Modelo de escritura</td>
                  <td>Actualiza páginas fijas in-place (+ WAL)</td>
                  <td>Escribe secuencial en MemTable en RAM y vacía a SSTables inmutables</td>
                </tr>
                <tr>
                  <td>Amplificación</td>
                  <td>Mayor amplificación de escritura aleatoria</td>
                  <td>Muy rápida escritura secuencial; compactación periódica en fondo</td>
                </tr>
                <tr>
                  <td>Lecturas puntuales y rangos</td>
                  <td>Muy predecibles y estables</td>
                  <td>Usa Bloom Filters; rangos pueden consultar múltiples SSTables</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="observability" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-emerald-600" /> 13. Observabilidad Distribuida y Control de Latencia P99
          </h2>
          <p>
            Medir promedios oculta incidentes reales: si 99 peticiones tardan 5 ms y 1 petición hace cola durante 2 segundos mientras ocurre una compactación agresiva en disco o un GC pause, el percentil <strong>P99</strong> se dispara. En sistemas distribuidos con fan-out (una vista que consulta 10 shards), la latencia de la pantalla queda gobernada por el shard más lento de los 10 (<em>tail latency amplification</em>). Vigila colas de compactación, saturación de CPU de red, tamaños de partición máximos y aplica timeouts y circuit breakers estrictos.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Métricas esenciales en todo clúster:</strong> latencia P50/P95/P99 por tipo de operación, tamaño máximo de partición, retraso de replicación (replication lag) y tasa de errores de quórum/timeout.</li>
          </ul>

          <h2 id="polyglot" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-emerald-600" /> 14. Persistencia Políglota sin Complejidad Gratuita
          </h2>
          <p>
            Persistencia políglota no significa usar cuatro bases distintas desde el día uno; implica añadir un motor especializado solo cuando la carga demuestra que tu base principal no es el formato natural. Un stack sobrio muy común en producción combina PostgreSQL como fuente transaccional principal + Redis para caché/colas rápidas + almacenamiento de objetos (S3/R2) para archivos pesados, evitando mantener sincronizaciones complejas entre tres motores documentales o de grafos innecesarios.
          </p>
          <p>
            Cada base de datos adicional suma un impuesto operativo permanente: copias de seguridad separadas, parches de seguridad, monitoreo, permisos de red y sincronización eventual entre dos sistemas (patrón Transactional Outbox / CDC con Debezium) si ambos necesitan reflejar los mismos eventos sin perder consistencia.
          </p>

          <h2 id="newsql" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-emerald-600" /> 15. NewSQL: SQL Distribuido con Sharding y Consenso Automático
          </h2>
          <p>
            Sistemas como CockroachDB, TiDB, YugabyteDB y Google Spanner nacieron para unir ambos mundos: hablan SQL relacional con transacciones ACID estrictas pero particionan y replican rangos automáticamente mediante Raft o Paxos entre múltiples zonas de disponibilidad. Su contrapartida es física pura: confirmar transacciones entre regiones distantes añade la latencia de red del consenso, por lo que una instancia única bien dimensionada sigue siendo más rápida si no necesitas despliegue activo-activo multirregión.
          </p>
          <p>
            El escenario donde NewSQL sí compensa su coste operativo y de latencia aparece en plataformas financieras globales o sistemas multi-región sujetos a requisitos estrictos de continuidad ante caída completa de una región entera sin perder un solo commit confirmado (RPO = 0).
          </p>

          <h2 id="security" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-emerald-600" /> 16. Seguridad en Bases Distribuidas y Defensa ante NoSQL Injection
          </h2>
          <p>
            Gran parte de las brechas históricas en NoSQL ocurrieron por tres fallos evitables: puertos abiertos a internet sin autenticación, tráfico interno entre nodos del clúster sin cifrado <strong>mTLS</strong> y paso directo de objetos JSON recibidos del usuario dentro de operadores de consulta (<code>$ne</code>, <code>$gt</code>, <code>$regex</code> en MongoDB). Aisla los nodos en redes privadas con RBAC estricto y valida siempre los tipos primitivos con Zod o Pydantic antes de construir filtros.
          </p>
          <pre><code>{`// ❌ Mal: pasar req.body.email sin verificar permite inyectar { "$ne": null } y saltar autenticación
// const user = await db.collection('users').findOne({ email: req.body.email, pin: req.body.pin });

// ✅ Bien: forzar tipo string explícito y longitud válida antes de consultar
function buscarPorEmailSeguro(collection, emailInput) {
  if (typeof emailInput !== 'string' || emailInput.length > 254) {
    throw new Error('Formato de correo inválido');
  }
  return collection.findOne({ email: emailInput.trim().toLowerCase() });
}`}</code></pre>

          <h2 id="migrations" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-emerald-600" /> 17. Migraciones Zero-Downtime: Patrón Expand-and-Contract
          </h2>
          <p>
            Aunque NoSQL no requiera <code>ALTER TABLE</code> bloqueante, renombrar un campo o partir un atributo en varios millones de documentos mientras conviven dos versiones de tu servidor en despliegue rolling provoca errores si lo haces de golpe. El patrón estándar <strong>Expand-and-Contract</strong> resuelve el cambio en cuatro pasos sin downtime: <strong>1) Expand</strong> (el código nuevo escribe ambos campos y lee el nuevo con respaldo al antiguo), <strong>2) Backfill</strong> en lotes controlados con tasa acotada para registros históricos con <code>schemaVersion</code> menor, <strong>3) Verificación</strong> de paridad, y <strong>4) Contract</strong> (retirar lecturas y campos obsoletos).
          </p>
          <pre><code>{`// Lectura compatible hacia atrás (Expand) durante migración gradual de esquema
function normalizarOrden(doc) {
  if ((doc.schemaVersion ?? 1) < 2) {
    return {
      ...doc,
      schemaVersion: 2,
      totalCentavos: Math.round((doc.totalDecimal ?? 0) * 100),
    };
  }
  return doc;
}`}</code></pre>

          <h2 id="manifesto" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-emerald-600" /> 18. Criterio del Arquitecto de Datos
          </h2>
          <p>
            Un arquitecto maduro no mide el éxito por la cantidad de motores en su diagrama, sino por su simplicidad operativa ante incidentes reales: copias de seguridad probadas mediante restauraciones periódicas, claves de partición analizadas con distribución real, monitoreo de percentiles P99 y documentación clara de qué consistencia garantiza exactamente cada flujo del producto.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Simulacros reales de fallo:</strong> verifica periódicamente restauraciones de snapshot, pérdida planificada de un nodo secundario y comportamiento de timeouts de tu aplicación bajo latencia simulada antes de descubrirlos en una caída real.</li>
            <li><strong>Runbooks claros:</strong> documenta pasos exactos de diagnóstico para hot partitions, disco lleno por compactación o caída de réplica.</li>
          </ul>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-emerald-600" /> Preguntas Frecuentes sobre Arquitectura NoSQL
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-emerald-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://redis.io/docs/latest/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Redis Official Documentation – Data Structures &amp; Patterns</a></li>
              <li><a href="https://www.mongodb.com/docs/manual/data-modeling/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">MongoDB Data Modeling &amp; Schema Design Patterns</a></li>
              <li><a href="https://cassandra.apache.org/doc/latest/cassandra/data_modeling/index.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Apache Cassandra – Data Modeling Principles</a></li>
              <li><a href="https://raft.github.io/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">The Raft Consensus Algorithm – Documentación y Visualización</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Valida y formatea documentos JSON antes de guardarlos en NoSQL:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="arquitectura-nosql" />

          <div className="bg-emerald-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Compara estrategias con SQL Avanzado y Microservicios
              </h2>
              <p className="text-emerald-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Revisa cómo PostgreSQL resuelve JSONB, índices GIN y vectores en nuestra guía de SQL Avanzado o explora Go y Rust para tus servicios de red.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-emerald-700 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-xl flex items-center gap-3">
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
