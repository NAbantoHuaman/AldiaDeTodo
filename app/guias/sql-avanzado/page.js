import Link from 'next/link';
import Image from 'next/image';
import {
  Database, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Terminal, Cpu, Zap,
  HelpCircle, ArrowRight, Shield, Layers, Lock, Activity, Search, Wrench
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "SQL Avanzado con PostgreSQL: Índices, MVCC, Window Functions y Optimización (2026)",
  description: "Guía práctica en 12 capítulos sobre PostgreSQL y SQL moderno: modelado, EXPLAIN ANALYZE, índices compuestos/parciales/GIN/BRIN, MVCC, Window Functions, CTEs recursivas, JSONB, pgvector, RLS, particionado y VACUUM.",
  openGraph: {
    title: "SQL Avanzado con PostgreSQL: Índices, MVCC, Window Functions y Optimización (2026)",
    description: "Aprende a diagnosticar consultas lentas, diseñar índices precisos, proteger datos con Row Level Security y escalar PostgreSQL sin supersticiones.",
    url: "https://aldiadetodo.com/guias/sql-avanzado",
    type: "article",
    images: [{ url: '/images/guias/sql.png' }]
  },
  alternates: { canonical: '/guias/sql-avanzado' },
};

export default function GuiaSQL() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'SQL Avanzado con PostgreSQL: Índices, MVCC, Window Functions y Optimización (2026)',
    description: 'Manual completo de PostgreSQL sobre modelado, Query Planner, tipos de índices, MVCC, Window Functions, CTEs recursivas, JSONB, pgvector, RLS, particionado y mantenimiento.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/sql-avanzado',
  };

  const chapters = [
    { id: "01", label: "Modelado y Claves Primarias", href: "#modeling" },
    { id: "02", label: "Query Planner y EXPLAIN", href: "#planner" },
    { id: "03", label: "Índices: B-Tree, GIN & BRIN", href: "#indexing" },
    { id: "04", label: "Transacciones y MVCC", href: "#mvcc" },
    { id: "05", label: "Window Functions Analíticas", href: "#window" },
    { id: "06", label: "CTEs Recursivas para Árboles", href: "#cte" },
    { id: "07", label: "JSONB e Híbrido Relacional", href: "#jsonb" },
    { id: "08", label: "pgvector y Búsqueda Semántica", href: "#vector" },
    { id: "09", label: "Seguridad y Row Level Security", href: "#security" },
    { id: "10", label: "Particionado y Escala", href: "#scaling" },
    { id: "11", label: "Triggers, Constraints vs Código", href: "#logic" },
    { id: "12", label: "VACUUM y Mantenimiento", href: "#maintenance" },
  ];

  const faqs = [
    {
      q: "¿Por qué PostgreSQL a veces ignora un índice que acabo de crear?",
      a: "El planificador calcula el costo estimado comparando secuencial frente a lectura aleatoria. Si la tabla tiene pocos cientos de filas, si la condición coincide con más del 15-20% de la tabla, o si envuelves la columna indexada en una función como LOWER(email) sin índice funcional, un Seq Scan resulta más barato."
    },
    {
      q: "¿Conviene usar UUID v4 aleatorio o UUID v7 ordenado por tiempo como Primary Key?",
      a: "Si expones identificadores públicos, UUID v7 (o ULID) evita la fragmentación severa del árbol B-Tree en inserciones masivas porque los registros nuevos se añaden al final de las páginas, manteniendo mejor localidad de caché que UUID v4 completamente aleatorio. Para tablas internas simples, BIGINT GENERATED ALWAYS AS IDENTITY sigue siendo la opción más compacta."
    },
    {
      q: "¿Cada columna de mi tabla debería llevar su propio índice?",
      a: "No. Cada índice adicional acelera lecturas específicas pero frena cada INSERT, UPDATE y DELETE porque PostgreSQL debe actualizar todos los árboles afectados e impide optimizaciones HOT (Heap-Only Tuples). Crea índices guiados por consultas reales medidas con EXPLAIN ANALYZE y pg_stat_statements."
    },
    {
      q: "¿Cuándo elegir JSONB en lugar de columnas normales?",
      a: "Usa columnas tipadas tradicionales para atributos clave de dominio consultados, filtrados y enlazados con llaves foráneas. Reserva JSONB para metadatos variables por categoría, configuraciones de usuario o cargas de webhooks externos donde las claves cambian con frecuencia."
    },
    {
      q: "¿Qué problema resuelve autovacuum en PostgreSQL?",
      a: "Debido al modelo MVCC, actualizar o borrar una fila no sobrescribe el registro anterior de inmediato: marca la versión vieja como muerta y crea una nueva. autovacuum recupera ese espacio reutilizable (evitando table bloat), actualiza estadísticas del planificador y previene el agotamiento de IDs de transacción (wraparound)."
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
            <div className="w-20 h-20 bg-blue-700 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-200 rotate-3 border-4 border-white">
              <Database className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            SQL <span className="text-blue-600">Avanzado</span> con PostgreSQL
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Cpu className="w-4 h-4 text-blue-500" /> Ingeniería de Datos (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-blue-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="SQL Moderno Maestro" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/sql.png" alt="SQL Avanzado con PostgreSQL" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-blue-500 pl-8 bg-blue-50 py-8 rounded-r-3xl pr-6">
            La mayoría de los problemas de rendimiento en backend no se resuelven añadiendo cachés complejos ni microservicios, sino entendiendo cómo planifica consultas SQL la base de datos y qué índices realmente las aceleran.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Los ORMs facilitan comenzar rápido, pero suelen ocultar consultas N+1, bloqueos largos bajo concurrencia y escaneos completos sobre millones de filas. Este manual de 12 capítulos utiliza PostgreSQL moderno para explicar con ejemplos SQL ejecutables cómo modelar datos, leer planes reales con <code>EXPLAIN (ANALYZE, BUFFERS)</code>, dominar Window Functions, aprovechar <code>JSONB</code> y <code>pgvector</code>, aplicar Row Level Security y mantener saludable la tabla con <code>VACUUM</code>.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-blue-400" /> Currículo de SQL Avanzado (12 Capítulos)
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

          <h2 id="modeling" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600" /> 1. Modelado Relacional, Tipos Exactos y Claves Primarias
          </h2>
          <p>
            Un buen esquema hace cumplir las reglas de negocio incluso si fallan validaciones en distintos clientes de aplicación. Usa <code>NUMERIC(12, 2)</code> o centavos enteros (<code>BIGINT</code>) para importes financieros en lugar de flotantes binarios (<code>DOUBLE PRECISION</code>) que acumulan errores de redondeo; usa <code>TIMESTAMPTZ</code> siempre con zona horaria para instantes de eventos; y apoya tus relaciones con restricciones explícitas (<code>NOT NULL</code>, <code>CHECK</code>, <code>FOREIGN KEY</code>).
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Claves naturales vs subrogadas:</strong> usa <code>BIGINT GENERATED ALWAYS AS IDENTITY</code> o <code>UUID v7</code> como clave primaria interna estable, manteniendo códigos de negocio (<code>sku</code>, <code>slug</code>) con restricción <code>UNIQUE</code> separada.</li>
            <li><strong>Migración segura de columnas:</strong> cambiar de <code>INTEGER</code> a <code>BIGINT</code> directamente en tablas grandes reescribe toda la tabla bajo bloqueo exclusivo; en producción conviene añadir columna nueva, poblar en lotes y renombrar.</li>
          </ul>

          <h2 id="planner" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-blue-600" /> 2. Leer al Planificador: EXPLAIN (ANALYZE, BUFFERS)
          </h2>
          <p>
            Nunca optimices una consulta a ciegas ni juzgues rendimiento con diez filas de prueba. En PostgreSQL, ejecutar <code>EXPLAIN (ANALYZE, BUFFERS)</code> corre la consulta realmente y muestra cuánto tiempo tomó cada nodo, cuántas filas estimó el planificador frente a las reales y cuántos bloques de 8 KB leyó desde memoria compartida (<code>shared hit</code>) o disco (<code>read</code>).
          </p>
          <pre><code>{`EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total, creado_en
FROM ordenes
WHERE cliente_id = 4820 AND estado = 'pagada'
ORDER BY creado_en DESC
LIMIT 20;`}</code></pre>
          <p>
            Señales de alerta inmediatas en el plan: <code>Seq Scan</code> sobre tablas grandes con alta selectividad, <code>Rows Removed by Filter</code> muy superior a las filas devueltas, o discrepancias de órdenes de magnitud entre <code>rows=</code> estimado y real (señal de que falta ejecutar <code>ANALYZE</code> o existe correlación entre columnas).
          </p>
          <p>
            Fíjate especialmente en la línea <code>Buffers: shared hit=... read=...</code>: un <code>hit</code> significa página leída directo de memoria compartida (<code>shared_buffers</code>), mientras un <code>read</code> implica acceso lento a disco. Si además aparece <code>Sort Method: external merge Disk</code>, aumentar temporalmente <code>work_mem</code> por sesión en reportes pesados elimina volcados temporales a disco.
          </p>

          <h2 id="indexing" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600" /> 3. Índices Avanzados: Compuestos, Parciales, GIN y BRIN
          </h2>
          <p>
            En un índice compuesto <code>(a, b)</code>, el orden importa: primero coloca columnas filtradas por igualdad (<code>=</code>) y después rangos (<code>&gt;</code>, <code>BETWEEN</code>) u ordenamiento (<code>ORDER BY</code>). Además, los <strong>índices parciales</strong> (<code>WHERE ...</code>) indexan únicamente el subconjunto caliente de filas (por ejemplo, órdenes pendientes o registros activos no borrados), reduciendo el índice a una fracción de su tamaño normal.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo de índice</th>
                  <th>Operadores y datos ideales</th>
                  <th>Caso de uso típico</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>B-Tree</code> (defecto)</td>
                  <td><code>=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>ORDER BY</code>, prefijos</td>
                  <td>IDs, fechas, claves foráneas, filtros generales</td>
                </tr>
                <tr>
                  <td><code>GIN</code></td>
                  <td><code>@&gt;</code>, <code>?</code>, <code>@@</code></td>
                  <td>Documentos <code>JSONB</code>, arrays y Full-Text Search</td>
                </tr>
                <tr>
                  <td><code>BRIN</code></td>
                  <td>Rangos secuenciales enormes</td>
                  <td>Tablas append-only de logs o series temporales por fecha</td>
                </tr>
                <tr>
                  <td><code>GiST</code> / <code>HNSW</code></td>
                  <td>Proximidad geométrica / coseno L2</td>
                  <td>Coordenadas geográficas (PostGIS) y embeddings (<code>pgvector</code>)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <pre><code>{`-- ❌ Mal: índice en función envolviendo la columna rompe el uso de un B-Tree simple
-- SELECT * FROM usuarios WHERE LOWER(email) = 'ana@ejemplo.com';

-- ✅ Bien: índice compuesto alineado al filtro + orden y creación sin bloquear escrituras
CREATE INDEX CONCURRENTLY idx_ordenes_cliente_pagadas
ON ordenes (cliente_id, creado_en DESC)
WHERE estado = 'pagada';`}</code></pre>

          <h2 id="mvcc" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-600" /> 4. Transacciones, MVCC y Niveles de Aislamiento
          </h2>
          <p>
            PostgreSQL utiliza <strong>MVCC (Multi-Version Concurrency Control)</strong>: los lectores nunca bloquean a los escritores ni los escritores bloquean a los lectores porque cada transacción observa una instantánea consistente (snapshot) de las tuplas visibles para su ID. Cuando necesitas descontar inventario o saldo evitando condiciones de carrera entre dos peticiones concurrentes, combina transacciones cortas con bloqueo explícito de fila (<code>SELECT ... FOR UPDATE</code>) o condiciones atómicas (<code>UPDATE ... WHERE stock &gt;= cantidad</code>).
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Nivel de aislamiento</th>
                  <th>Lectura sucia</th>
                  <th>Lectura no repetible</th>
                  <th>Uso recomendado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>READ COMMITTED</code> (defecto)</td>
                  <td>Imposible</td>
                  <td>Posible entre sentencias</td>
                  <td>Mayoría de operaciones OLTP con updates atómicos</td>
                </tr>
                <tr>
                  <td><code>REPEATABLE READ</code></td>
                  <td>Imposible</td>
                  <td>Imposible (snapshot fijo)</td>
                  <td>Reportes consistentes y cierres contables</td>
                </tr>
                <tr>
                  <td><code>SERIALIZABLE</code></td>
                  <td>Imposible</td>
                  <td>Imposible (reintenta en conflicto)</td>
                  <td>Invariantes complejas entre múltiples tablas concurrentes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="window" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600" /> 5. Window Functions: Analítica sin Colapsar Filas
          </h2>
          <p>
            A diferencia de <code>GROUP BY</code>, que colapsa muchas filas en una sola fila resumen, las <strong>Window Functions</strong> (<code>OVER (PARTITION BY ... ORDER BY ...)</code>) calculan rankings, acumulados móviles o valores del periodo previo conservando el detalle de cada registro. Esto evita subconsultas correlacionadas lentas y evita traer miles de filas al backend solo para numerar o comparar meses consecutivos.
          </p>
          <pre><code>{`SELECT
  categoria_id,
  producto,
  ventas_mes,
  ROW_NUMBER() OVER (PARTITION BY categoria_id ORDER BY ventas_mes DESC) AS puesto_en_categoria,
  SUM(ventas_mes) OVER (PARTITION BY categoria_id) AS total_categoria,
  ventas_mes - LAG(ventas_mes) OVER (PARTITION BY producto_id ORDER BY mes) AS delta_mensual
FROM metricas_mensuales;`}</code></pre>

          <h2 id="cte" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600" /> 6. CTEs Recursivas para Jerarquías y Organigramas
          </h2>
          <p>
            Modelar categorías anidadas, organigramas o hilos de comentarios mediante una referencia al padre (<code>parent_id</code>) es simple de mantener frente a esquemas complejos de intervalos anidados. Con una <strong>CTE Recursiva</strong> (<code>WITH RECURSIVE</code>) recorres todo el árbol en una sola consulta SQL, añadiendo siempre un límite de profundidad (<code>nivel &lt; 20</code>) o cláusula <code>CYCLE</code> para protegerte contra ciclos accidentales en los datos.
          </p>
          <pre><code>{`WITH RECURSIVE arbol_categorias AS (
  SELECT id, nombre, parent_id, 1 AS nivel
  FROM categorias
  WHERE parent_id IS NULL
  UNION ALL
  SELECT c.id, c.nombre, c.parent_id, a.nivel + 1
  FROM categorias c
  INNER JOIN arbol_categorias a ON c.parent_id = a.id
  WHERE a.nivel < 10
)
SELECT * FROM arbol_categorias ORDER BY nivel, nombre;`}</code></pre>

          <h2 id="jsonb" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Database className="w-8 h-8 text-blue-600" /> 7. JSONB e Hibridación Relacional-Documental
          </h2>
          <p>
            <code>JSONB</code> almacena documentos en formato binario descompuesto, evitando volver a parsear texto en cada lectura y habilitando índices <code>GIN</code> sobre rutas internas. Combinado con columnas relacionales sólidas para IDs y relaciones críticas, evita mantener dos motores separados cuando solo necesitas flexibilidad parcial en atributos de productos o configuraciones.
          </p>
          <pre><code>{`-- Índice GIN optimizado para contención exacta (@>) con menor tamaño en disco
CREATE INDEX idx_productos_atributos_gin
ON productos USING GIN (atributos jsonb_path_ops);

SELECT id, nombre
FROM productos
WHERE atributos @> '{"marca": "Logitech", "inalambrico": true}';`}</code></pre>

          <h2 id="vector" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600" /> 8. PostgreSQL y pgvector para Búsqueda Híbrida de IA
          </h2>
          <p>
            Con la extensión <code>pgvector</code>, PostgreSQL almacena embeddings junto a tus tablas de negocio, permitiéndote filtrar en la misma transacción por permisos del usuario (<code>tenant_id = $1</code>) y ordenar por similitud vectorial con índices HNSW. Para aplicaciones RAG pequeñas o medianas, evitar sincronizar una base vectorial externa reduce drásticamente errores de consistencia.
          </p>
          <pre><code>{`-- Búsqueda híbrida combinando filtro relacional exacto y similitud de vector (HNSW)
SELECT id, titulo, 1 - (embedding <=> $1::vector) AS similitud
FROM documentos
WHERE workspace_id = $2 AND publicado = true
ORDER BY embedding <=> $1::vector
LIMIT 5;`}</code></pre>

          <h2 id="security" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-blue-600" /> 9. Seguridad, Roles Mínimos y Row Level Security (RLS)
          </h2>
          <p>
            En arquitecturas multi-tenant (un SaaS donde cientos de empresas comparten tablas), olvidar un filtro <code>WHERE org_id = ?</code> en un endpoint expone datos ajenos. <strong>Row Level Security (RLS)</strong> traslada esa garantía al propio motor PostgreSQL evaluando políticas en cada lectura y escritura según el contexto de sesión, asegurando siempre que la aplicación no se conecte como superusuario (<code>postgres</code>) que omite RLS.
          </p>
          <p>
            Dos detalles operativos imprescindibles con RLS: crea siempre un rol dedicado sin el atributo <code>BYPASSRLS</code> para la aplicación web, e indexa la columna <code>org_id</code> en todas las tablas protegidas para que el filtro implícito de cada política siga usando índices B-Tree rápidos.
          </p>
          <pre><code>{`ALTER TABLE facturas ENABLE ROW LEVEL SECURITY;

CREATE POLICY aislamiento_por_organizacion ON facturas
USING (org_id = current_setting('app.current_org_id', true)::uuid)
WITH CHECK (org_id = current_setting('app.current_org_id', true)::uuid);`}</code></pre>

          <h2 id="scaling" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-blue-600" /> 10. Escala: Connection Pooling, Réplicas y Particionado
          </h2>
          <p>
            Cada conexión directa a PostgreSQL consume un proceso del sistema operativo y memoria dedicada; abrir cientos de conexiones desde funciones serverless satura la base rápidamente. Antes de fragmentar tablas, despliega un pooler de conexiones (PgBouncer o Supavisor en modo transacción), descarga reportes pesados hacia réplicas de lectura y usa <strong>particionado declarativo por rango de fechas</strong> cuando una tabla de auditoría o eventos supere decenas o cientos de millones de filas y necesites archivar meses antiguos con <code>DROP TABLE</code> instantáneo en vez de deletes masivos.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Dimensionamiento del pool:</strong> un servidor con 8 vCPUs rara vez necesita más de 20–40 conexiones activas simultáneas contra PostgreSQL; el resto debe esperar ordenadamente en la cola de PgBouncer.</li>
            <li><strong>Cuidado con prepared statements en modo transacción:</strong> verifica la compatibilidad de tu driver (Prisma, pg, psycopg) al usar pooling por transacción para evitar colisiones entre clientes reutilizados.</li>
          </ul>

          <h2 id="logic" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600" /> 11. Constraints, Triggers vs Lógica de Aplicación
          </h2>
          <p>
            Coloca siempre en la base de datos las invariantes de integridad que ningún bug de código debe romper: unicidad (<code>UNIQUE</code>), integridad referencial y rangos válidos (<code>CHECK (precio &gt;= 0)</code>). Mantén las reglas complejas de negocio, llamadas a pasarelas externas y notificaciones en la capa de aplicación, reservando triggers solo para auditoría ligera o actualización de marcas temporales (<code>updated_at</code>) para evitar efectos secundarios difíciles de rastrear y probar.
          </p>
          <p>
            En resumen operativo: <strong>Constraints</strong> en PostgreSQL protegen integridad estructural; <strong>Transacciones</strong> protegen atomicidad; y el <strong>Backend</strong> orquesta flujos externos, correos y permisos complejos con trazabilidad clara.
          </p>

          <h2 id="maintenance" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-blue-600" /> 12. VACUUM, Estadísticas y Observabilidad Continua
          </h2>
          <p>
            La salud operativa de PostgreSQL descansa en tres hábitos simples: monitorear las consultas más costosas acumuladas mediante la extensión <code>pg_stat_statements</code>, vigilar transacciones abiertas demasiado tiempo (<code>idle in transaction</code> bloquean el trabajo de <code>autovacuum</code> e inflan tablas) y revisar periódicamente ratios de acierto en caché y tablas con alto porcentaje de tuplas muertas.
          </p>
          <p>
            Configurar <code>idle_in_transaction_session_timeout = &apos;30s&apos;</code> en producción evita que una sesión olvidada de un cliente o depurador retenga bloqueos y mantenga versiones muertas acumulándose durante horas mientras crece el tráfico de escritura.
          </p>
          <pre><code>{`-- Top 5 consultas por tiempo acumulado total (requiere extensión pg_stat_statements)
SELECT calls, round(total_exec_time::numeric, 1) AS total_ms,
       round(mean_exec_time::numeric, 2) AS media_ms, left(query, 90) AS sql
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 5;`}</code></pre>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600" /> Preguntas Frecuentes sobre PostgreSQL y SQL Avanzado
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
              <li><a href="https://www.postgresql.org/docs/current/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">PostgreSQL Official Documentation</a></li>
              <li><a href="https://use-the-index-luke.com/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Use The Index, Luke – Guía de Indexación y Planes SQL</a></li>
              <li><a href="https://www.postgresql.org/docs/current/ddl-rowsecurity.html" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">PostgreSQL Docs – Row Security Policies (RLS)</a></li>
              <li><a href="https://github.com/pgvector/pgvector" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">pgvector – Open-source Vector Similarity Search for Postgres</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Inspecciona columnas JSONB y respuestas de consulta al instante:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="sql-avanzado" />

          <div className="bg-blue-700 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Compara cuándo seguir en SQL o sumar NoSQL
              </h2>
              <p className="text-blue-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Complementa PostgreSQL con nuestra guía de Arquitectura NoSQL o diseña servicios concurrentes en Go.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-blue-700 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-50 transition-all shadow-xl flex items-center gap-3">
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
