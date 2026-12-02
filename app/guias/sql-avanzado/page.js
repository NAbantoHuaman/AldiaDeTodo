import Link from 'next/link';
import Image from 'next/image';
import {
  Database, ChevronLeft, BookOpen, Code, Layers, Cpu, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Lock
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
  title: "SQL desde Cero: Guía Completa de Bases de Datos y Consultas Paso a Paso (2026)",
  description: "Aprende SQL desde cero paso a paso en 15 capítulos: diseño de tablas, SELECT, WHERE, UPDATE seguro, GROUP BY, JOINs, CTEs, Window Functions, índices, transacciones y 6 proyectos prácticos.",
  openGraph: {
    title: "SQL desde Cero: Guía Completa de Bases de Datos y Consultas Paso a Paso (2026)",
    description: "Guía progresiva de SQL en 4 niveles con ejercicios resueltos, errores comunes, glosario y 6 proyectos de bases de datos reales.",
    url: "https://aldiadetodo.com/guias/sql-avanzado",
    type: "article",
    images: [{ url: '/images/guias/sql.png' }]
  },
  alternates: { canonical: '/guias/sql-avanzado' },
};

const chapters = [
  { id: "01", label: "¿Qué es SQL y una base de datos relacional?", href: "#que-es-sql" },
  { id: "02", label: "Entorno gratis: SQLite, PostgreSQL y DBeaver", href: "#entorno-sql" },
  { id: "03", label: "Crear tablas (CREATE TABLE), tipos y PRIMARY KEY", href: "#tablas-tipos-sql" },
  { id: "04", label: "Insertar (INSERT) y consultar (SELECT / DISTINCT)", href: "#insertar-consultar" },
  { id: "05", label: "Filtrar y ordenar: WHERE, LIKE, ORDER BY y LIMIT", href: "#filtrar-ordenar" },
  { id: "06", label: "Actualizar (UPDATE) y borrar (DELETE) sin accidentes", href: "#actualizar-eliminar" },
  { id: "07", label: "Agregaciones: COUNT, SUM, AVG, GROUP BY y HAVING", href: "#agregaciones" },
  { id: "08", label: "Claves foráneas (FOREIGN KEY) y relaciones 1:N / N:M", href: "#relaciones-fk" },
  { id: "09", label: "Unir tablas: INNER JOIN, LEFT JOIN y RIGHT JOIN", href: "#joins" },
  { id: "10", label: "Valores nulos (IS NULL, COALESCE) y CASE WHEN", href: "#valores-nulos-case" },
  { id: "11", label: "Subconsultas y CTEs legibles con WITH", href: "#subconsultas-cte" },
  { id: "12", label: "Funciones de ventana: ROW_NUMBER, RANK y OVER", href: "#funciones-ventana" },
  { id: "13", label: "Vistas, índices B-Tree y lectura de EXPLAIN", href: "#vistas-indices" },
  { id: "14", label: "Transacciones (BEGIN/COMMIT) y seguridad SQL", href: "#transacciones-seguridad" },
  { id: "15", label: "Ecosistema SQL: PostgreSQL, BI, ORMs y Cloud", href: "#ecosistema-sql" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos de SQL",
    subtitle: "Modelo relacional, tablas, inserción y primeras consultas",
    chapters: [
      { id: "sql-01", num: "01", label: "¿Qué es SQL y BD relacional?", href: "#que-es-sql" },
      { id: "sql-02", num: "02", label: "Entorno SQLite / PostgreSQL", href: "#entorno-sql" },
      { id: "sql-03", num: "03", label: "CREATE TABLE y tipos", href: "#tablas-tipos-sql" },
      { id: "sql-04", num: "04", label: "INSERT INTO y SELECT", href: "#insertar-consultar" },
      { id: "sql-05", num: "05", label: "WHERE, ORDER BY y LIMIT", href: "#filtrar-ordenar" },
    ],
  },
  {
    levelNumber: 2,
    title: "Modificación, Resúmenes y Relaciones",
    subtitle: "Edición segura, agrupaciones, claves foráneas y JOINs",
    chapters: [
      { id: "sql-06", num: "06", label: "UPDATE y DELETE seguros", href: "#actualizar-eliminar" },
      { id: "sql-07", num: "07", label: "GROUP BY y HAVING", href: "#agregaciones" },
      { id: "sql-08", num: "08", label: "FOREIGN KEY y 1:N / N:M", href: "#relaciones-fk" },
      { id: "sql-09", num: "09", label: "INNER, LEFT y RIGHT JOIN", href: "#joins" },
      { id: "sql-10", num: "10", label: "NULL, COALESCE y CASE", href: "#valores-nulos-case" },
    ],
  },
  {
    levelNumber: 3,
    title: "Consultas Intermedias y Rendimiento",
    subtitle: "CTEs, Window Functions, índices y transacciones seguras",
    chapters: [
      { id: "sql-11", num: "11", label: "Subconsultas y CTEs (WITH)", href: "#subconsultas-cte" },
      { id: "sql-12", num: "12", label: "Window Functions (OVER)", href: "#funciones-ventana" },
      { id: "sql-13", num: "13", label: "Vistas, índices y EXPLAIN", href: "#vistas-indices" },
      { id: "sql-14", num: "14", label: "Transacciones y SQL Injection", href: "#transacciones-seguridad" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema SQL",
    subtitle: "Motores reales, analítica BI y ORMs modernos",
    chapters: [
      { id: "sql-15", num: "15", label: "Ecosistema SQL aplicado", href: "#ecosistema-sql" },
    ],
  },
];

const glossaryTerms = [
  { term: "Tabla, Fila y Columna", definition: "Una tabla representa una entidad (clientes); cada columna es un atributo (nombre) y cada fila un registro único.", example: "CREATE TABLE clientes (id INT, nombre VARCHAR(80));" },
  { term: "PRIMARY KEY", definition: "Columna o combinación única e irrepetible que identifica inequívocamente cada fila de una tabla.", example: "id INT PRIMARY KEY" },
  { term: "FOREIGN KEY", definition: "Columna que apunta a la PRIMARY KEY de otra tabla para garantizar integridad referencial entre entidades.", example: "cliente_id INT REFERENCES clientes(id)" },
  { term: "SELECT", definition: "Sentencia para leer y proyectar columnas o expresiones calculadas desde una o varias tablas.", example: "SELECT nombre, precio FROM productos;" },
  { term: "WHERE", definition: "Cláusula que filtra fila por fila antes de devolver resultados o ejecutar UPDATE/DELETE.", example: "WHERE precio > 50 AND activo = TRUE" },
  { term: "GROUP BY", definition: "Agrupa filas que comparten un mismo valor para calcular totales, promedios o conteos por grupo.", example: "SELECT categoria, COUNT(*) FROM ventas GROUP BY categoria;" },
  { term: "HAVING", definition: "Filtra grupos ya calculados después de GROUP BY (a diferencia de WHERE, que filtra filas individuales).", example: "HAVING SUM(total) > 1000" },
  { term: "INNER JOIN", definition: "Combina filas de dos tablas devolviendo únicamente aquellas que tienen coincidencia en ambos lados.", example: "FROM pedidos p INNER JOIN clientes c ON p.cliente_id = c.id" },
  { term: "LEFT JOIN", definition: "Conserva todas las filas de la tabla izquierda aunque no tengan registros relacionados en la derecha (rellena con NULL).", example: "FROM clientes c LEFT JOIN pedidos p ON c.id = p.cliente_id" },
  { term: "NULL y COALESCE", definition: "NULL significa dato ausente o desconocido (no equivale a 0 ni ''). COALESCE devuelve el primer valor no nulo.", example: "SELECT COALESCE(telefono, 'Sin registro');" },
  { term: "CASE WHEN", definition: "Expresión condicional equivalente a if/elif dentro de una consulta SQL para etiquetar o categorizar valores.", example: "CASE WHEN stock = 0 THEN 'Agotado' ELSE 'Disponible' END" },
  { term: "CTE (WITH)", definition: "Common Table Expression: tabla temporal nombrada al inicio de una consulta compleja para leerla paso a paso.", example: "WITH resumen AS (SELECT ...) SELECT * FROM resumen;" },
  { term: "Window Function (OVER)", definition: "Función analítica (ROW_NUMBER, RANK, SUM) que calcula métricas sobre filas vecinas sin colapsar los registros.", example: "ROW_NUMBER() OVER (ORDER BY ventas DESC)" },
  { term: "Índice (CREATE INDEX)", definition: "Estructura ordenada auxiliar (B-Tree) que acelera búsquedas en millones de filas sin escanear toda la tabla.", example: "CREATE INDEX idx_pedidos_fecha ON pedidos(fecha);" },
  { term: "EXPLAIN", definition: "Comando de diagnóstico que muestra cómo ejecutará el motor tu consulta y si está usando índices o lectura secuencial.", example: "EXPLAIN ANALYZE SELECT * FROM pedidos WHERE id = 42;" },
  { term: "Vista (CREATE VIEW)", definition: "Consulta SELECT guardada con nombre reutilizable que actúa como tabla virtual limpia.", example: "CREATE VIEW ventas_activas AS SELECT ...;" },
  { term: "Transacción (ACID)", definition: "Bloque todo-o-nada (BEGIN ... COMMIT / ROLLBACK) para operaciones críticas como transferencias o pagos.", example: "BEGIN; UPDATE cuentas ...; COMMIT;" },
  { term: "SQL Injection", definition: "Vulnerabilidad crítica al concatenar texto del usuario directo en consultas SQL en vez de usar parámetros preparados.", example: "WHERE email = $1  -- Consulta parametrizada segura" }
];

const faqs = [
  {
    q: "¿SQL es lo mismo que MySQL o PostgreSQL?",
    a: "SQL es el idioma estándar; MySQL, PostgreSQL, SQLite y SQL Server son los programas (motores de bases de datos) que entienden ese idioma. El 90 % de lo que aprendas aquí funciona casi idéntico en todos ellos."
  },
  {
    q: "¿Con qué motor me conviene practicar hoy desde cero sin complicarme?",
    a: "SQLite es el más sencillo porque viene integrado en Python y funciona con un único archivo local sin instalar servidores. Si quieres el estándar más popular para backend profesional e IA actual, instala PostgreSQL (o usa Supabase gratuito en la nube) junto a DBeaver."
  },
  {
    q: "¿Por qué nunca debo escribir UPDATE o DELETE sin probar antes el WHERE?",
    a: "Porque SQL ejecuta la orden sobre TODAS las filas si olvidas la cláusula WHERE. Un consejo de oro: escribe primero un SELECT * FROM tabla WHERE ... para ver exactamente qué filas coinciden antes de convertirlo en UPDATE o DELETE."
  },
  {
    q: "¿Qué diferencia hay entre WHERE y HAVING?",
    a: "WHERE filtra filas individuales antes de agrupar; HAVING filtra grupos ya resumidos tras usar GROUP BY y funciones como SUM() o COUNT()."
  },
  {
    q: "¿Cuándo necesito usar JOIN en vez de guardar todo en una sola tabla enorme?",
    a: "Cuando un dato se repite cientos de veces (por ejemplo el correo y dirección de un mismo cliente en mil pedidos distintos). Separar clientes y pedidos en dos tablas conectadas con FOREIGN KEY evita duplicados e inconsistencias al actualizar un teléfono."
  },
  {
    q: "¿Para qué sirve el tipo DECIMAL en lugar de FLOAT para precios?",
    a: "FLOAT usa binario aproximado y puede producir decimales extraños como 0.1 + 0.2 = 0.30000000000000004. Para dinero, facturas y contabilidad usa siempre DECIMAL(10, 2) o NUMERIC(10, 2)."
  },
  {
    q: "¿Los índices mejoran absolutamente todas las consultas?",
    a: "Aceleran muchísimo las lecturas y filtros (SELECT/WHERE/JOIN), pero ocupan espacio y hacen un poco más lentas las escrituras masivas (INSERT/UPDATE) porque el índice también debe actualizarse. Indexa claves foráneas y columnas usadas con frecuencia en WHERE."
  },
  {
    q: "¿Sirve aprender SQL si trabajo con Python, React o Next.js?",
    a: "Sí, muchísimo. Aunque uses ORMs como Prisma o SQLAlchemy, entender JOINs, índices y transacciones te da criterio real para diagnosticar cuellos de botella y diseñar bases de datos limpias desde el inicio."
  }
];

export default function GuiaSqlCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'SQL desde Cero: Guía Completa de Bases de Datos y Consultas Paso a Paso (2026)',
    description: 'Curso y guía práctica de SQL en 15 capítulos y 4 niveles con ejercicios resueltos, JOINs, agregaciones, CTEs, transacciones y 6 proyectos reales.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/sql-avanzado',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-20 md:py-24 border-b border-blue-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-700 hover:text-blue-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-blue-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-blue-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-200 rotate-3 border-4 border-white">
              <Database className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            SQL desde Cero: <span className="text-blue-600">Bases de Datos, Consultas y Modelado Real</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Domina el lenguaje universal de los datos paso a paso: 15 capítulos progresivos desde tu primer CREATE TABLE y SELECT hasta JOINs, CTEs, transacciones seguras y 6 proyectos completos.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-blue-600" /> 15 capítulos progresivos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-blue-600" /> PostgreSQL &amp; SQLite</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-blue-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-blue-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="SQL desde Cero: Bases de Datos y Consultas" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/sql.png" alt="Guía completa de SQL desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-blue-500 pl-6 bg-blue-50/70 py-6 rounded-r-3xl pr-6">
            Casi cualquier aplicación web, tienda online o análisis empresarial guarda sus datos en una base de datos relacional. Aprender SQL una sola vez te sirve por décadas sin importar si trabajas con Python, JavaScript, Java o analítica de negocio.
          </p>

          <GuideProgressIndex guideSlug="sql-avanzado" levels={levels} accentColor="blue" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de SQL</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: qué es una tabla, entorno práctico, tipos, INSERT, SELECT y filtros WHERE.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-sql" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Database className="w-8 h-8 text-blue-600 shrink-0" /> 1. ¿Qué es SQL y una base de datos relacional?
          </h2>
          <p>
            <strong>Introducción:</strong> Imagina hojas de Excel conectadas entre sí, pero capaces de guardar millones de registros sin colgarse, impedir datos inválidos y permitir que cientos de usuarios consulten a la vez sin sobrescribir cambios. Eso es una <strong>base de datos relacional</strong>, y <strong>SQL</strong> (<em>Structured Query Language</em>) es el lenguaje con el que le hablas.
          </p>
          <CodeBlock
            code={`-- Un primer vistazo real a lo legible que es SQL:
SELECT nombre, email
FROM clientes
WHERE pais = 'México'
ORDER BY nombre ASC;`}
            language="sql"
            title="primera_consulta.sql"
            output={`nombre       | email
-------------+-------------------
Ana Torres   | ana@correo.com
Luis Vega    | luis@correo.com`}
          />
          <CodeBlock
            code={`-- Contar rápidamente cuántos registros existen en una tabla
SELECT COUNT(*) AS total_clientes
FROM clientes;`}
            language="sql"
            title="contar_filas.sql"
            output="total_clientes: 1240"
          />

          <MistakeCard
            title="Guardar listas separadas por comas dentro de una sola celda"
            language="sql"
            wrongCode={`-- Mala práctica: "pedidos" = "101, 104, 109" en una columna de texto`}
            errorText="Imposible sumar totales, filtrar rápido o evitar errores al borrar un pedido."
            fixedCode={`-- Crea una tabla relacionada 'pedidos' con una fila por cada pedido y cliente_id`}
            explanation="El poder relacional nace de mantener un dato atómico por celda y relacionar tablas mediante identificadores."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Piensa en una tienda escolar o cafetería: enumera 3 tablas que necesitarías (ej. productos, clientes, ventas).",
              "Anota qué 3 columnas tendría tu tabla productos."
            ]}
            solutionCode={`-- Ejemplo de diseño inicial claro:
-- Tabla productos: id, nombre, precio, categoria, stock
-- Tabla ventas: id, producto_id, cantidad, fecha`}
            language="sql"
            solutionExplanation="Separar entidades reales (productos vs ventas) ordena el modelo desde el primer minuto."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-01" accentColor="blue" objective="Entiendes qué es una base de datos relacional, filas, columnas y cómo funciona SQL." />

          {/* CAP 2 */}
          <h2 id="entorno-sql" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 2. Entorno gratis: SQLite, PostgreSQL y DBeaver
          </h2>
          <p>
            <strong>Introducción:</strong> Puedes practicar SQL hoy mismo en segundos sin configuraciones complejas: con <strong>SQLite</strong> (archivo único integrado incluso dentro de Python), instalando <strong>PostgreSQL</strong> en tu equipo o usando el gestor visual gratuito <strong>DBeaver</strong> para ver tablas como si fueran hojas limpias.
          </p>
          <CodeBlock
            code={`# En cualquier computadora con Python puedes abrir un entorno SQLite al instante:
import sqlite3

conexion = sqlite3.connect("practica.db")
conexion.execute("CREATE TABLE IF NOT EXISTS notas (id INTEGER PRIMARY KEY, texto TEXT)")
conexion.execute("INSERT INTO notas (texto) VALUES ('Mi primera fila en SQLite')")
conexion.commit()

print(conexion.execute("SELECT * FROM notas").fetchall())`}
            language="python"
            title="probar_sql_con_python.py"
            output="[(1, 'Mi primera fila en SQLite')]"
          />
          <CodeBlock
            code={`# En terminal con PostgreSQL instalado (psql):
psql -U postgres -d mi_base_datos`}
            language="bash"
            title="Conectar a PostgreSQL por consola"
          />

          <MistakeCard
            title="Olvidar el punto y coma (;) al final de sentencias múltiples"
            language="sql"
            wrongCode={`SELECT * FROM productos
SELECT * FROM clientes   -- Sin ; entre sentencias el motor no sabe dónde termina la primera`}
            errorText="ERROR: syntax error at or near 'SELECT'"
            fixedCode={`SELECT * FROM productos;
SELECT * FROM clientes;`}
            explanation="Terminar siempre cada instrucción con ; delimita limpiamente varias consultas dentro de un mismo script."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Elige cómo vas a practicar: ejecutando SQLite desde Python, instalando DBeaver + SQLite o PostgreSQL.",
              "Crea una base de datos vacía llamada practica.db para usar en los capítulos siguientes."
            ]}
            solutionCode={`-- Verifica en SQLite o PostgreSQL la versión del motor:
SELECT sqlite_version();  -- En SQLite
-- SELECT version();      -- En PostgreSQL`}
            language="sql"
            solutionOutput="3.46.0"
            solutionExplanation="Confirmar conexión y versión comprueba que tu entorno acepta consultas al instante."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-02" accentColor="blue" objective="Tienes un entorno funcional (SQLite/PostgreSQL o DBeaver) listo para crear tablas y consultar datos." />

          {/* CAP 3 */}
          <h2 id="tablas-tipos-sql" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 3. Crear tablas (CREATE TABLE), tipos y PRIMARY KEY
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de guardar filas defines la estructura de la tabla con tipos estrictos y restricciones como <code>NOT NULL</code>, <code>UNIQUE</code> y <code>PRIMARY KEY</code>.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo estándar</th>
                  <th>Qué guarda</th>
                  <th>Ejemplo de uso</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>INT</code> / <code>SERIAL</code></td>
                  <td>Números enteros / ID autoincremental</td>
                  <td><code>id INT PRIMARY KEY</code>, <code>stock INT</code></td>
                </tr>
                <tr>
                  <td><code>VARCHAR(n)</code> / <code>TEXT</code></td>
                  <td>Cadenas cortas acotadas o textos largos</td>
                  <td><code>email VARCHAR(150) UNIQUE</code></td>
                </tr>
                <tr>
                  <td><code>DECIMAL(10, 2)</code></td>
                  <td>Decimales exactos para moneda sin redondeos binarios</td>
                  <td><code>precio DECIMAL(10, 2) NOT NULL</code></td>
                </tr>
                <tr>
                  <td><code>BOOLEAN</code> / <code>DATE</code> / <code>TIMESTAMP</code></td>
                  <td>Lógicos y fechas con o sin hora</td>
                  <td><code>activo BOOLEAN DEFAULT TRUE</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`CREATE TABLE productos (
  id INT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  precio DECIMAL(10, 2) NOT NULL CHECK (precio >= 0),
  stock INT NOT NULL DEFAULT 0,
  creado_en DATE DEFAULT CURRENT_DATE
);`}
            language="sql"
            title="crear_tabla_productos.sql"
          />
          <CodeBlock
            code={`-- En PostgreSQL usa GENERATED ALWAYS AS IDENTITY para IDs automáticos:
CREATE TABLE clientes (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL
);`}
            language="sql"
            title="id_autoincremental.sql"
          />

          <MistakeCard
            title="Usar FLOAT para precios o dinero"
            language="sql"
            wrongCode={`CREATE TABLE facturas (total FLOAT);  -- Errores de coma flotante (0.1 + 0.2 != 0.3)`}
            errorText="Descuadres de céntimos al sumar miles de facturas."
            fixedCode={`CREATE TABLE facturas (total DECIMAL(12, 2) NOT NULL);`}
            explanation="DECIMAL / NUMERIC almacena decimales exactos en base 10, obligatorio en precios, saldos e impuestos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Escribe la sentencia CREATE TABLE libros con id PRIMARY KEY, titulo NOT NULL, autor NOT NULL, anio INT y disponible BOOLEAN DEFAULT TRUE.",
              "Añade una restricción CHECK para que anio sea mayor que 1400."
            ]}
            solutionCode={`CREATE TABLE libros (
  id INT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  autor VARCHAR(100) NOT NULL,
  anio INT CHECK (anio > 1400),
  disponible BOOLEAN DEFAULT TRUE
);`}
            language="sql"
            solutionExplanation="Las restricciones CHECK y NOT NULL protegen tus datos en la propia base sin depender solo del frontend."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-03" accentColor="blue" objective="Creas tablas limpias con tipos exactos (DECIMAL, VARCHAR, BOOLEAN) y restricciones PRIMARY KEY/NOT NULL/CHECK." />

          {/* CAP 4 */}
          <h2 id="insertar-consultar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 4. Insertar (INSERT) y consultar (SELECT / DISTINCT)
          </h2>
          <p>
            <strong>Introducción:</strong> Con la tabla creada, aprendes a insertar múltiples filas de golpe y leer exactamente las columnas que necesitas.
          </p>
          <CodeBlock
            code={`INSERT INTO productos (id, nombre, categoria, precio, stock)
VALUES
  (1, 'Teclado Mecánico', 'Hardware', 59.90, 12),
  (2, 'Monitor 24"', 'Hardware', 179.00, 5),
  (3, 'Curso SQL Práctico', 'Libros', 24.50, 30);`}
            language="sql"
            title="insertar_filas.sql"
          />
          <CodeBlock
            code={`-- Leer columnas concretas y evitar duplicados con DISTINCT
SELECT nombre, precio FROM productos;
SELECT DISTINCT categoria FROM productos;`}
            language="sql"
            title="select_y_distinct.sql"
            output={`categoria
---------
Hardware
Libros`}
          />

          <MistakeCard
            title="Omitir la lista de columnas en INSERT INTO tabla VALUES (...)"
            language="sql"
            wrongCode={`INSERT INTO productos VALUES (4, 'Mouse');  -- Falla si la tabla tiene 6 columnas`}
            errorText="ERROR: INSERT has more target columns than expressions"
            fixedCode={`INSERT INTO productos (id, nombre, categoria, precio)
VALUES (4, 'Mouse', 'Hardware', 19.90);`}
            explanation="Nombrar siempre explícitamente las columnas entre paréntesis hace tu código inmune a futuras columnas añadidas con DEFAULT."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Inserta 3 filas en tu tabla libros creada en el Capítulo 3.",
              "Consulta únicamente titulo y autor de todos los libros, y luego obtén la lista sin repetir de autores con DISTINCT."
            ]}
            solutionCode={`INSERT INTO libros (id, titulo, autor, anio)
VALUES
  (1, 'Clean Code', 'Robert Martin', 2008),
  (2, 'El Programador Pragmático', 'Andrew Hunt', 1999),
  (3, 'Clean Architecture', 'Robert Martin', 2017);

SELECT titulo, autor FROM libros;
SELECT DISTINCT autor FROM libros;`}
            language="sql"
            solutionOutput={`autor
-------------
Robert Martin
Andrew Hunt`}
            solutionExplanation="DISTINCT elimina nombres repetidos en la salida devolviendo cada autor una sola vez."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-04" accentColor="blue" objective="Insertas registros nombrando columnas explícitas y consultas proyecciones limpias con SELECT y DISTINCT." />

          {/* CAP 5 */}
          <h2 id="filtrar-ordenar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600 shrink-0" /> 5. Filtrar y ordenar: WHERE, LIKE, ORDER BY y LIMIT
          </h2>
          <p>
            <strong>Introducción:</strong> De poco sirve traer un millón de filas si solo quieres los 5 productos más baratos de una categoría. Aprende a filtrar y paginar con precisión.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Operador</th>
                  <th>Significado</th>
                  <th>Ejemplo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>BETWEEN a AND b</code></td>
                  <td>Rango inclusivo entre dos valores</td>
                  <td><code>WHERE precio BETWEEN 20 AND 100</code></td>
                </tr>
                <tr>
                  <td><code>IN (...)</code></td>
                  <td>Coincidencia con cualquiera de la lista</td>
                  <td><code>WHERE categoria IN (&#39;Hardware&#39;, &#39;Redes&#39;)</code></td>
                </tr>
                <tr>
                  <td><code>LIKE &#39;%texto%&#39;</code></td>
                  <td>Búsqueda parcial por patrón (% = cualquier texto)</td>
                  <td><code>WHERE nombre LIKE &#39;%Monitor%&#39;</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`SELECT nombre, precio
FROM productos
WHERE categoria = 'Hardware'
  AND precio BETWEEN 20 AND 200
ORDER BY precio DESC
LIMIT 5;`}
            language="sql"
            title="filtrar_y_ordenar.sql"
            output={`nombre           | precio
-----------------+-------
Monitor 24"      | 179.00
Teclado Mecánico |  59.90`}
          />
          <CodeBlock
            code={`-- Buscar palabras parciales ignorando mayúsculas en PostgreSQL (ILIKE) o con LOWER en estándar SQL
SELECT nombre FROM productos
WHERE LOWER(nombre) LIKE '%teclado%';`}
            language="sql"
            title="busqueda_insensible_mayus.sql"
            output="Teclado Mecánico"
          />

          <QuickCheckQuiz
            question="¿En qué orden lógico correcto van estas cláusulas dentro de una consulta SQL?"
            options={[
              "SELECT -> ORDER BY -> WHERE -> FROM",
              "SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT",
              "FROM -> SELECT -> LIMIT -> WHERE",
              "SELECT -> WHERE -> FROM -> LIMIT"
            ]}
            correctIndex={1}
            explanation="En SQL siempre escribes: SELECT columnas -> FROM tabla -> WHERE filtro -> ORDER BY orden -> LIMIT cantidad."
          />

          <MistakeCard
            title="Usar '=' en vez de LIKE al buscar textos parciales con %"
            language="sql"
            wrongCode={`SELECT * FROM productos WHERE nombre = '%Monitor%';  -- Busca literalmente el símbolo %`}
            errorText="Devuelve 0 filas aunque existan muchos monitores."
            fixedCode={`SELECT * FROM productos WHERE nombre LIKE '%Monitor%';`}
            explanation="El comodín % solo funciona acompañado del operador LIKE (o ILIKE en PostgreSQL)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Obtén los productos cuyo stock sea mayor que 0 y precio menor a 100, ordenados de más caro a más barato.",
              "Trae únicamente los 2 primeros libros cuyo título contenga la palabra 'Clean'."
            ]}
            solutionCode={`SELECT nombre, precio, stock
FROM productos
WHERE stock > 0 AND precio < 100
ORDER BY precio DESC;

SELECT titulo FROM libros
WHERE titulo LIKE '%Clean%'
LIMIT 2;`}
            language="sql"
            solutionExplanation="Combinar WHERE, ORDER BY DESC y LIMIT permite construir rankings y buscadores en cuatro líneas."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-05" accentColor="blue" objective="Filtras filas exactamente con WHERE, BETWEEN, IN, LIKE y ordenas/limitas con ORDER BY y LIMIT." />

          {/* NIVEL 2 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Modificación, Resúmenes y Relaciones</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: editar seguro, resumir con GROUP BY, claves foráneas, JOINs y NULL/CASE.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="actualizar-eliminar" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 6. Actualizar (UPDATE) y borrar (DELETE) sin accidentes
          </h2>
          <p>
            <strong>Introducción:</strong> Modificar o eliminar datos en producción exige disciplina: una sola línea sin <code>WHERE</code> borra o sobrescribe toda la tabla en milisegundos.
          </p>
          <CodeBlock
            code={`-- PASO 1 (hábito profesional): comprueba primero con SELECT qué vas a tocar
SELECT id, nombre, precio FROM productos WHERE id = 1;

-- PASO 2: ejecuta UPDATE o DELETE usando exactamente el mismo WHERE probado
UPDATE productos
SET precio = 54.90, stock = stock - 1
WHERE id = 1;`}
            language="sql"
            title="update_seguro.sql"
          />
          <CodeBlock
            code={`-- Eliminación controlada de un único registro por su clave primaria
DELETE FROM productos
WHERE id = 99 AND stock = 0;`}
            language="sql"
            title="delete_controlado.sql"
          />

          <MistakeCard
            title="Ejecutar UPDATE o DELETE olvidando el WHERE"
            language="sql"
            wrongCode={`UPDATE productos SET precio = 10;   -- ¡Todos los productos del catálogo pasan a costar 10!`}
            errorText="Destrucción silenciosa de todos los precios de la tabla."
            fixedCode={`UPDATE productos SET precio = 10 WHERE id = 3;`}
            explanation="Prueba siempre tu condición dentro de un SELECT antes de correr UPDATE o DELETE."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Escribe una consulta SELECT para localizar el producto con id = 2 y luego escribe el UPDATE que reduzca su stock en 1 unidad.",
              "Aumenta un 10 % el precio únicamente de los productos de categoría 'Libros'."
            ]}
            solutionCode={`SELECT id, precio FROM productos WHERE id = 2;
UPDATE productos SET stock = stock - 1 WHERE id = 2;

UPDATE productos
SET precio = ROUND(precio * 1.10, 2)
WHERE categoria = 'Libros';`}
            language="sql"
            solutionExplanation="ROUND(..., 2) mantiene limpios los céntimos tras aplicar aumentos porcentuales."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-06" accentColor="blue" objective="Modificas y eliminas filas usando WHERE verificados previamente con SELECT." />

          {/* CAP 7 */}
          <h2 id="agregaciones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 7. Agregaciones: COUNT, SUM, AVG, GROUP BY y HAVING
          </h2>
          <p>
            <strong>Introducción:</strong> En lugar de traer mil filas a tu código para sumarlas a mano, SQL calcula resúmenes totales por categoría, mes o cliente en milisegundos.
          </p>
          <CodeBlock
            code={`SELECT
  categoria,
  COUNT(*) AS total_productos,
  SUM(stock) AS unidades_totales,
  ROUND(AVG(precio), 2) AS precio_promedio
FROM productos
GROUP BY categoria
HAVING COUNT(*) >= 1
ORDER BY unidades_totales DESC;`}
            language="sql"
            title="resumen_group_by.sql"
            output={`categoria | total_productos | unidades_totales | precio_promedio
----------+-----------------+------------------+----------------
Libros    |               1 |               30 |           24.50
Hardware  |               2 |               17 |          119.45`}
          />
          <CodeBlock
            code={`-- MIN y MAX devuelven los extremos numéricos o de fechas de toda la tabla
SELECT MIN(precio) AS mas_barato, MAX(precio) AS mas_caro
FROM productos;`}
            language="sql"
            title="min_y_max.sql"
            output="mas_barato: 24.50 | mas_caro: 179.00"
          />

          <QuickCheckQuiz
            question="¿Cuál cláusula filtra categorías cuyo total de ventas supera $5,000 después de agrupar con GROUP BY?"
            options={[
              "WHERE SUM(ventas) > 5000",
              "HAVING SUM(ventas) > 5000",
              "ORDER BY SUM(ventas) > 5000",
              "DISTINCT SUM(ventas) > 5000"
            ]}
            correctIndex={1}
            explanation="WHERE no permite funciones de agregación porque corre antes de agrupar; HAVING existe justo para filtrar sobre grupos ya calculados."
          />

          <MistakeCard
            title="Incluir columnas sueltas en SELECT sin ponerlas en GROUP BY"
            language="sql"
            wrongCode={`SELECT categoria, nombre, COUNT(*)
FROM productos
GROUP BY categoria;  -- nombre varía dentro de cada categoría`}
            errorText="ERROR: column 'productos.nombre' must appear in the GROUP BY clause"
            fixedCode={`SELECT categoria, COUNT(*) AS cantidad
FROM productos
GROUP BY categoria;`}
            explanation="Toda columna listada en SELECT junto a COUNT/SUM/AVG debe aparecer en GROUP BY o estar envuelta en otra función de agregación."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Agrupa la tabla productos por categoria y muestra cuántas unidades en stock tiene cada una.",
              "Filtra con HAVING para mostrar solo categorías cuyo precio promedio supere 50."
            ]}
            solutionCode={`SELECT categoria, SUM(stock) AS stock_total, AVG(precio) AS promedio
FROM productos
GROUP BY categoria
HAVING AVG(precio) > 50;`}
            language="sql"
            solutionOutput="Hardware | stock_total: 17 | promedio: 119.45"
            solutionExplanation="GROUP BY resume cada categoría y HAVING descarta grupos que no superen el umbral."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-07" accentColor="blue" objective="Resumes grandes conjuntos de filas con COUNT, SUM, AVG, GROUP BY y HAVING." />

          {/* CAP 8 */}
          <h2 id="relaciones-fk" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> 8. Claves foráneas (FOREIGN KEY) y relaciones 1:N / N:M
          </h2>
          <p>
            <strong>Introducción:</strong> El secreto de un buen diseño relacional está en conectar tablas mediante claves foráneas: un cliente puede tener muchos pedidos (relación <strong>1:N</strong>), y un pedido puede incluir muchos productos mientras un producto aparece en muchos pedidos (relación <strong>N:M</strong> mediante tabla intermedia).
          </p>
          <CodeBlock
            code={`-- Relación 1:N -> Un cliente tiene muchos pedidos
CREATE TABLE pedidos (
  id INT PRIMARY KEY,
  cliente_id INT NOT NULL REFERENCES clientes(id) ON DELETE RESTRICT,
  total DECIMAL(10, 2) NOT NULL,
  fecha DATE NOT NULL
);

-- Relación N:M -> Tabla intermedia detalle_pedidos conecta pedidos y productos
CREATE TABLE detalle_pedidos (
  pedido_id INT REFERENCES pedidos(id) ON DELETE CASCADE,
  producto_id INT REFERENCES productos(id),
  cantidad INT NOT NULL CHECK (cantidad > 0),
  PRIMARY KEY (pedido_id, producto_id)
);`}
            language="sql"
            title="claves_foraneas_1n_nm.sql"
          />

          <MistakeCard
            title="Insertar un pedido apuntando a un cliente_id que no existe"
            language="sql"
            wrongCode={`INSERT INTO pedidos (id, cliente_id, total, fecha)
VALUES (100, 99999, 50.00, '2026-12-01');  -- El cliente 99999 no existe`}
            errorText="ERROR: insert or update on table 'pedidos' violates foreign key constraint"
            fixedCode={`-- Crea o consulta primero el cliente válido (ej. cliente_id = 1)
INSERT INTO pedidos (id, cliente_id, total, fecha)
VALUES (100, 1, 50.00, '2026-12-01');`}
            explanation="La clave foránea impide registros huérfanos en tu base de datos garantizando que todo pedido pertenezca a un cliente real."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Diseña dos tablas relacionadas 1:N: autores (id, nombre) y articulos (id, autor_id, titulo).",
              "Añade ON DELETE RESTRICT en autor_id para impedir borrar un autor si aún tiene artículos publicados."
            ]}
            solutionCode={`CREATE TABLE autores (
  id INT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);
CREATE TABLE articulos (
  id INT PRIMARY KEY,
  autor_id INT NOT NULL REFERENCES autores(id) ON DELETE RESTRICT,
  titulo VARCHAR(160) NOT NULL
);`}
            language="sql"
            solutionExplanation="ON DELETE RESTRICT protege historial publicado frente a borrados accidentales."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-08" accentColor="blue" objective="Modelas relaciones 1:N y N:M limpias protegidas con FOREIGN KEY." />

          {/* CAP 9 */}
          <h2 id="joins" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 9. Unir tablas: INNER JOIN, LEFT JOIN y RIGHT JOIN
          </h2>
          <p>
            <strong>Introducción:</strong> Ya separaste tus datos limpiamente en tablas distintas; ahora aprende a cruzarlos al consultar con <code>JOIN</code>.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo de JOIN</th>
                  <th>Qué incluye en el resultado</th>
                  <th>Cuándo usarlo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>INNER JOIN</code></td>
                  <td>Solo filas que coinciden en ambas tablas</td>
                  <td>Listar pedidos junto al nombre del cliente que compró</td>
                </tr>
                <tr>
                  <td><code>LEFT JOIN</code></td>
                  <td>Todas las filas de la izquierda + coincidencias de derecha (o <code>NULL</code>)</td>
                  <td>Listar todos los clientes, incluso quienes aún tienen 0 pedidos</td>
                </tr>
                <tr>
                  <td><code>RIGHT JOIN</code></td>
                  <td>Simétrico al <code>LEFT JOIN</code> priorizando tabla derecha</td>
                  <td>Poco común (suele reescribirse como <code>LEFT JOIN</code> por claridad)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`-- INNER JOIN: muestra pedidos junto al nombre de su cliente
SELECT p.id AS pedido_id, c.nombre AS cliente, p.total
FROM pedidos p
INNER JOIN clientes c ON p.cliente_id = c.id;`}
            language="sql"
            title="inner_join.sql"
            output={`pedido_id | cliente    | total
----------+------------+-------
100       | Ana Torres | 120.00`}
          />
          <CodeBlock
            code={`-- LEFT JOIN: detectar clientes registrados que TODAVÍA NO compraron nada
SELECT c.id, c.nombre
FROM clientes c
LEFT JOIN pedidos p ON c.id = p.cliente_id
WHERE p.id IS NULL;`}
            language="sql"
            title="left_join_sin_pedidos.sql"
            output={`id | nombre
---+----------
2  | Luis Vega`}
          />

          <QuickCheckQuiz
            question="¿Qué JOIN devuelve TODOS los clientes registrados junto al número de pedidos que hizo cada uno (mostrando 0 para clientes sin compras)?"
            options={[
              "INNER JOIN",
              "LEFT JOIN empezando FROM clientes",
              "CROSS JOIN",
              "WHERE clientes.id != pedidos.cliente_id"
            ]}
            correctIndex={1}
            explanation="Con FROM clientes LEFT JOIN pedidos y COUNT(p.id), un cliente sin compras sigue apareciendo con conteo 0 (mientras INNER JOIN lo ocultaría)."
          />

          <MistakeCard
            title="Olvidar la cláusula ON y generar un producto cartesiano gigante"
            language="sql"
            wrongCode={`SELECT c.nombre, p.total
FROM clientes c, pedidos p;  -- Multiplica 1,000 clientes x 5,000 pedidos = 5 millones`}
            errorText="Combina todos contra todos sin relación real."
            fixedCode={`SELECT c.nombre, p.total
FROM clientes c
INNER JOIN pedidos p ON c.id = p.cliente_id;`}
            explanation="Usa siempre sintaxis explícita INNER JOIN / LEFT JOIN con su condición ON para evitar cruces erróneos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Escribe un INNER JOIN entre articulos (a) y autores (au) mostrando titulo y nombre del autor.",
              "Escribe un LEFT JOIN para contar cuántos artículos publicó cada autor (incluyendo autores con 0 artículos)."
            ]}
            solutionCode={`SELECT a.titulo, au.nombre AS autor
FROM articulos a
INNER JOIN autores au ON a.autor_id = au.id;

SELECT au.nombre, COUNT(a.id) AS total_articulos
FROM autores au
LEFT JOIN articulos a ON au.id = a.autor_id
GROUP BY au.id, au.nombre;`}
            language="sql"
            solutionExplanation="Nota importante: COUNT(a.id) cuenta 0 cuando no hay coincidencia, mientras COUNT(*) contaría 1 fila nula."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-09" accentColor="blue" objective="Cruzas múltiples tablas limpiamente usando INNER JOIN, LEFT JOIN y alias legibles." />

          {/* CAP 10 */}
          <h2 id="valores-nulos-case" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 10. Valores nulos (IS NULL, COALESCE) y CASE WHEN
          </h2>
          <p>
            <strong>Introducción:</strong> En SQL, <code>NULL</code> representa ausencia desconocida de dato: compararlo con <code>= NULL</code> siempre falla. Aprende a manejar nulos y crear etiquetas dinámicas con <code>CASE WHEN</code>.
          </p>
          <CodeBlock
            code={`SELECT
  nombre,
  COALESCE(telefono, 'Sin teléfono') AS contacto,
  CASE
    WHEN stock = 0 THEN 'Agotado'
    WHEN stock < 5 THEN 'Últimas unidades'
    ELSE 'Disponible'
  END AS estado_inventario
FROM productos;`}
            language="sql"
            title="coalesce_y_case.sql"
            output={`nombre           | contacto     | estado_inventario
-----------------+--------------+------------------
Monitor 24"      | Sin teléfono | Disponible`}
          />
          <CodeBlock
            code={`-- Buscar correctamente filas sin fecha de entrega registrada
SELECT id FROM pedidos WHERE fecha_entrega IS NULL;`}
            language="sql"
            title="filtrar_nulos.sql"
          />

          <MistakeCard
            title="Escribir WHERE columna = NULL en lugar de IS NULL"
            language="sql"
            wrongCode={`SELECT * FROM clientes WHERE telefono = NULL;  -- En SQL, NULL = NULL da UNKNOWN`}
            errorText="Siempre devuelve 0 filas aunque existan muchos nulos."
            fixedCode={`SELECT * FROM clientes WHERE telefono IS NULL;`}
            explanation="Usa siempre IS NULL o IS NOT NULL porque NULL significa desconocido, nunca un valor igualable con =."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Clasifica los productos usando CASE WHEN: Económico (< 30), Medio (30–100) o Premium (> 100).",
              "Reemplaza cualquier campo descripcion nulo por 'Pendiente de redactar' mediante COALESCE."
            ]}
            solutionCode={`SELECT
  nombre,
  COALESCE(descripcion, 'Pendiente de redactar') AS resumen,
  CASE
    WHEN precio < 30 THEN 'Económico'
    WHEN precio <= 100 THEN 'Medio'
    ELSE 'Premium'
  END AS segmento
FROM productos;`}
            language="sql"
            solutionExplanation="CASE WHEN traslada clasificaciones de negocio directo a la consulta SQL sin código extra."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-10" accentColor="blue" objective="Evalúas nulos correctamente con IS NULL/COALESCE y clasificas filas con CASE WHEN." />

          {/* NIVEL 3 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Consultas Intermedias y Rendimiento</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: CTEs legibles, Window Functions, índices y transacciones seguras.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="subconsultas-cte" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 11. Subconsultas y CTEs legibles con WITH
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando necesitas calcular primero un promedio o resumen por cliente y luego filtrar sobre ese resultado, anidar tres subconsultas dentro de paréntesis se vuelve ilegible. Una <strong>CTE (<code>WITH ... AS</code>)</strong> ordena cada paso arriba hacia abajo como bloques claros.
          </p>
          <CodeBlock
            code={`WITH gastos_por_cliente AS (
  SELECT cliente_id, SUM(total) AS total_gastado
  FROM pedidos
  GROUP BY cliente_id
)
SELECT c.nombre, g.total_gastado
FROM gastos_por_cliente g
INNER JOIN clientes c ON g.cliente_id = c.id
WHERE g.total_gastado > 200
ORDER BY g.total_gastado DESC;`}
            language="sql"
            title="cte_legible.sql"
          />
          <CodeBlock
            code={`-- Subconsulta directa cuando comparas contra un valor escalar único:
SELECT nombre, precio
FROM productos
WHERE precio > (SELECT AVG(precio) FROM productos);`}
            language="sql"
            title="subconsulta_escalar.sql"
          />

          <MistakeCard
            title="Devolver varias columnas dentro de una subconsulta escalar tras '>'"
            language="sql"
            wrongCode={`WHERE precio > (SELECT nombre, AVG(precio) FROM productos);  -- Devuelve 2 columnas`}
            errorText="ERROR: subquery must return only one column"
            fixedCode={`WHERE precio > (SELECT AVG(precio) FROM productos);`}
            explanation="Tras operadores como > o = la subconsulta debe devolver exactamente una única columna y una única fila."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Escribe una CTE llamada resumen_categorias que calcule el precio promedio de cada categoría y consúltala debajo ordenando de mayor a menor."
            ]}
            solutionCode={`WITH resumen_categorias AS (
  SELECT categoria, ROUND(AVG(precio), 2) AS promedio
  FROM productos
  GROUP BY categoria
)
SELECT * FROM resumen_categorias ORDER BY promedio DESC;`}
            language="sql"
            solutionExplanation="Las CTEs dividen problemas complejos en pasos nombrados fáciles de mantener y auditar."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-11" accentColor="blue" objective="Estructuras consultas complejas paso a paso usando CTEs con WITH y subconsultas escalares." />

          {/* CAP 12 */}
          <h2 id="funciones-ventana" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600 shrink-0" /> 12. Funciones de ventana: ROW_NUMBER, RANK y OVER
          </h2>
          <p>
            <strong>Introducción:</strong> A diferencia de <code>GROUP BY</code> (que colapsa filas en una sola por grupo), las <strong>Window Functions (<code>OVER(...)</code>)</strong> calculan rankings o totales acumulados conservando cada fila individual visible.
          </p>
          <CodeBlock
            code={`-- Ranking del producto más caro dentro de CADA categoría sin perder filas:
SELECT
  categoria,
  nombre,
  precio,
  ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY precio DESC) AS puesto_en_categoria
FROM productos;`}
            language="sql"
            title="window_row_number.sql"
            output={`categoria | nombre           | precio | puesto_en_categoria
----------+------------------+--------+--------------------
Hardware  | Monitor 24"      | 179.00 | 1
Hardware  | Teclado Mecánico |  59.90 | 2`}
          />
          <CodeBlock
            code={`-- Total acumulado día a día en reportes financieros:
SELECT
  fecha,
  total,
  SUM(total) OVER (ORDER BY fecha) AS acumulado_historico
FROM pedidos;`}
            language="sql"
            title="acumulado_over.sql"
          />

          <MistakeCard
            title="Intentar filtrar ROW_NUMBER() directo dentro del WHERE"
            language="sql"
            wrongCode={`SELECT nombre, ROW_NUMBER() OVER (ORDER BY precio DESC) AS rn
FROM productos
WHERE rn = 1;  -- WHERE corre antes que las Window Functions`}
            errorText="ERROR: window functions are not allowed in WHERE"
            fixedCode={`WITH ranking AS (
  SELECT nombre, ROW_NUMBER() OVER (ORDER BY precio DESC) AS rn FROM productos
)
SELECT * FROM ranking WHERE rn = 1;`}
            explanation="Envuelve la función de ventana en una CTE y filtra arriba en la consulta exterior."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Usa una CTE + ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY precio DESC) para obtener únicamente el producto #1 más caro de cada categoría."
            ]}
            solutionCode={`WITH top_por_cat AS (
  SELECT
    categoria, nombre, precio,
    ROW_NUMBER() OVER (PARTITION BY categoria ORDER BY precio DESC) AS pos
  FROM productos
)
SELECT categoria, nombre, precio FROM top_por_cat WHERE pos = 1;`}
            language="sql"
            solutionExplanation="Es uno de los patrones analíticos más preguntados en entrevistas y reportes reales de negocio."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-12" accentColor="blue" objective="Calculas rankings por grupo con ROW_NUMBER() y totales acumulados mediante OVER(PARTITION BY ...)." />

          {/* CAP 13 */}
          <h2 id="vistas-indices" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600 shrink-0" /> 13. Vistas, índices B-Tree y lectura de EXPLAIN
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando tus tablas pasan de cientos a millones de filas, buscar sin índice obliga al motor a leer toda la tabla fila por fila (<em>Sequential Scan</em>). Un índice B-Tree actúa como el índice alfabético de una enciclopedia para ir directo al registro en milisegundos.
          </p>
          <CodeBlock
            code={`-- Crear un índice en columnas filtradas frecuentemente o claves foráneas:
CREATE INDEX idx_pedidos_cliente ON pedidos (cliente_id);

-- Verificar con EXPLAIN cómo busca el motor tu consulta:
EXPLAIN SELECT * FROM pedidos WHERE cliente_id = 1;`}
            language="sql"
            title="indices_y_explain.sql"
          />
          <CodeBlock
            code={`-- Guardar una consulta compleja frecuente como Vista reutilizable:
CREATE VIEW resumen_clientes AS
SELECT c.id, c.nombre, COUNT(p.id) AS num_pedidos
FROM clientes c
LEFT JOIN pedidos p ON c.id = p.cliente_id
GROUP BY c.id, c.nombre;`}
            language="sql"
            title="vista_reutilizable.sql"
          />

          <QuickCheckQuiz
            question="Si tu tabla usuarios tiene 2 millones de filas y consultas constantemente WHERE email = '...', ¿qué mejora drásticamente esa búsqueda?"
            options={[
              "Cambiar VARCHAR por TEXT",
              "Crear un índice (o restricción UNIQUE) sobre la columna email",
              "Ordenar al final con ORDER BY email",
              "Duplicar la tabla cada semana"
            ]}
            correctIndex={1}
            explanation="El índice B-Tree reduce la búsqueda de recorrer 2 millones de filas a apenas unas pocas comparaciones logarítmicas."
          />

          <MistakeCard
            title="Aplicar funciones a la columna indexada dentro del WHERE"
            language="sql"
            wrongCode={`-- Envolver fecha en YEAR() o EXTRACT() suele impedir usar un índice normal sobre fecha
WHERE EXTRACT(YEAR FROM fecha) = 2026`}
            errorText="El planificador cae en lectura secuencial lenta de toda la tabla."
            fixedCode={`WHERE fecha >= '2026-01-01' AND fecha < '2027-01-01'`}
            explanation="Mantener la columna limpia a la izquierda de >= y < permite aprovechar el índice B-Tree de fechas al máximo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Crea un índice idx_productos_categoria sobre la columna categoria de productos.",
              "Escribe una consulta de rango limpio para obtener todos los pedidos del mes de diciembre de 2026."
            ]}
            solutionCode={`CREATE INDEX idx_productos_categoria ON productos (categoria);

SELECT * FROM pedidos
WHERE fecha >= '2026-12-01' AND fecha < '2027-01-01';`}
            language="sql"
            solutionExplanation="Los rangos semicerrados [inicio, fin) funcionan bien incluso si la columna incluye horas (TIMESTAMP)."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-13" accentColor="blue" objective="Optimizas búsquedas con índices B-Tree, consultas sargables, vistas y EXPLAIN." />

          {/* CAP 14 */}
          <h2 id="transacciones-seguridad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-blue-600 shrink-0" /> 14. Transacciones (BEGIN/COMMIT) y seguridad SQL Injection
          </h2>
          <p>
            <strong>Introducción:</strong> Dos reglas críticas en backend real: envolver operaciones financieras en transacciones atómicas y nunca concatenar entrada del usuario dentro de strings SQL.
          </p>
          <CodeBlock
            code={`-- Transacción atómica todo-o-nada para transferir fondos o descontar stock al cobrar:
BEGIN;
  UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1;
  UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;
COMMIT;
-- Si cualquiera de los dos pasos falla, ejecuta ROLLBACK; y nada queda a medias.`}
            language="sql"
            title="transaccion_atomica.sql"
          />
          <CodeBlock
            code={`# En Python/Node usa SIEMPRE consultas parametrizadas (?, $1) contra SQL Injection:
cursor.execute("SELECT * FROM usuarios WHERE email = ?", (correo_usuario,))`}
            language="python"
            title="consulta_parametrizada_segura.py"
          />

          <MistakeCard
            title="Concatenar entrada de usuario con f-strings dentro de una query SQL"
            language="python"
            wrongCode={`# VULNERABLE A SQL INJECTION: si email es "' OR '1'='1", expone toda la tabla
cursor.execute(f"SELECT * FROM usuarios WHERE email = '{correo}'")`}
            errorText="Brecha crítica de seguridad: permite robar o borrar datos."
            fixedCode={`cursor.execute("SELECT * FROM usuarios WHERE email = ?", (correo,))`}
            explanation="Las consultas parametrizadas envían la estructura SQL y los valores por canales separados haciendo imposible inyectar comandos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Escribe una transacción SQL con BEGIN y COMMIT que inserte un pedido y descuente 1 unidad del stock del producto.",
              "Reescribe la consulta peligrosa f'DELETE FROM tareas WHERE id = {tid}' usando marcadores parametrizados."
            ]}
            solutionCode={`BEGIN;
  INSERT INTO pedidos (id, cliente_id, total, fecha) VALUES (105, 1, 59.90, '2026-12-01');
  UPDATE productos SET stock = stock - 1 WHERE id = 1;
COMMIT;`}
            language="sql"
            solutionExplanation="Y en Python parametrizado: cursor.execute('DELETE FROM tareas WHERE id = ?', (tid,))."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-14" accentColor="blue" objective="Proteges integridad financiera con transacciones BEGIN/COMMIT y neutralizas SQL Injection parametrizando consultas." />

          {/* NIVEL 4 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema SQL Aplicado</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 proyectos SQL completos: motores, analítica BI y ORMs modernos.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-sql" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 15. Ecosistema SQL: PostgreSQL, BI, ORMs y Cloud
          </h2>
          <p>
            <strong>Introducción:</strong> Con estas bases ya dominas el lenguaje que conecta aplicaciones web, analítica empresarial y ciencia de datos. Así encajan las principales herramientas actuales:
          </p>

          <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Motores Relacionales</h3>
              <p className="text-sm text-slate-700 mb-3">Servidores de producción y bases locales embebidas.</p>
              <div className="flex flex-wrap gap-1.5">
                {["PostgreSQL", "SQLite", "MySQL", "SQL Server"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-blue-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Business Intelligence (BI)</h3>
              <p className="text-sm text-slate-700 mb-3">Tableros de ventas y métricas alimentados directo por vistas SQL.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Power BI", "Metabase", "Looker Studio"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Backend &amp; ORMs</h3>
              <p className="text-sm text-slate-700 mb-3">Migraciones versionadas y consultas seguras desde Python o TypeScript.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Prisma", "Drizzle ORM", "SQLAlchemy"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Analítica a Gran Escala</h3>
              <p className="text-sm text-slate-700 mb-3">Motores columnares capaces de consultar terabytes en segundos.</p>
              <div className="flex flex-wrap gap-1.5">
                {["DuckDB", "BigQuery", "Snowflake"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <CodeBlock
            code={`-- Ejemplo de vista analítica lista para conectar a Power BI o Metabase:
SELECT DATE_TRUNC('month', fecha) AS mes, COUNT(*) AS pedidos, SUM(total) AS ingresos
FROM pedidos
GROUP BY DATE_TRUNC('month', fecha)
ORDER BY mes;`}
            language="sql"
            title="reporte_mensual_bi.sql"
          />

          <MistakeCard
            title="Usar un ORM sin mirar nunca qué consultas SQL genera detrás"
            language="sql"
            wrongCode={`-- Hacer 1 SELECT clientes + 500 SELECT pedidos dentro de un bucle (problema N+1)`}
            errorText="Páginas lentas con cientos de viajes innecesarios a la base de datos."
            fixedCode={`-- Usar JOIN o include en bloque trayendo todo en 1 o 2 consultas eficientes`}
            explanation="Saber SQL puro te permite detectar y corregir al instante el clásico problema de consultas N+1."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige un gestor visual (DBeaver) o Supabase/PostgreSQL y carga los esquemas de uno de los 6 proyectos siguientes para probar tus propias consultas."
            ]}
            solutionCode={`-- Comprobación rápida de tablas existentes en PostgreSQL / SQLite:
-- PostgreSQL: SELECT tablename FROM pg_tables WHERE schemaname = 'public';
-- SQLite: SELECT name FROM sqlite_master WHERE type = 'table';`}
            language="sql"
            solutionExplanation="Explorar metadatos del esquema te ayuda a orientarte rápido en cualquier base de datos desconocida."
          />

          <ChapterCompleteButton guideSlug="sql-avanzado" chapterId="sql-15" accentColor="blue" objective="Ubicas el ecosistema completo de PostgreSQL, SQLite, BI, DuckDB y ORMs." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 6 Proyectos Prácticos en SQL
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Tienda online: esquema y reporte de ingresos</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`SELECT p.nombre, SUM(d.cantidad) AS vendidos, SUM(d.cantidad * p.precio) AS ingreso
FROM detalle_pedidos d
INNER JOIN productos p ON d.producto_id = p.id
GROUP BY p.id, p.nombre
ORDER BY ingreso DESC;`}
              language="sql"
              title="proyecto_1_tienda.sql"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Sistema de biblioteca con préstamos vencidos</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`CREATE TABLE prestamos (
  id INT PRIMARY KEY,
  libro_id INT NOT NULL REFERENCES libros(id),
  socio VARCHAR(100) NOT NULL,
  fecha_limite DATE NOT NULL,
  devuelto_en DATE
);
SELECT socio, libro_id, fecha_limite
FROM prestamos
WHERE devuelto_en IS NULL AND fecha_limite < CURRENT_DATE;`}
              language="sql"
              title="proyecto_2_biblioteca.sql"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Clasificación de clientes RFM con CASE WHEN</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`WITH resumen AS (
  SELECT c.id, c.nombre, COALESCE(SUM(p.total), 0) AS gasto_total
  FROM clientes c LEFT JOIN pedidos p ON c.id = p.cliente_id
  GROUP BY c.id, c.nombre
)
SELECT nombre, gasto_total,
  CASE WHEN gasto_total >= 500 THEN 'Frecuente'
       WHEN gasto_total > 0 THEN 'Activo'
       ELSE 'Sin compras' END AS segmento
FROM resumen;`}
              language="sql"
              title="proyecto_3_segmentos.sql"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Top 3 productos por categoría con Window Function</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`WITH clasificados AS (
  SELECT categoria, nombre, precio,
         RANK() OVER (PARTITION BY categoria ORDER BY precio DESC) AS rango
  FROM productos
)
SELECT * FROM clasificados WHERE rango <= 3;`}
              language="sql"
              title="proyecto_4_ranking.sql"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Control de stock con validación y transacción</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`BEGIN;
  -- Descuenta stock solo si hay unidades suficientes evitando stock negativo:
  UPDATE productos SET stock = stock - 2 WHERE id = 1 AND stock >= 2;
  INSERT INTO detalle_pedidos (pedido_id, producto_id, cantidad) VALUES (105, 1, 2);
COMMIT;`}
              language="sql"
              title="proyecto_5_stock_atomico.sql"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Esquema de red social básica con seguidores N:M</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`CREATE TABLE seguidores (
  seguidor_id INT REFERENCES clientes(id) ON DELETE CASCADE,
  seguido_id INT REFERENCES clientes(id) ON DELETE CASCADE,
  PRIMARY KEY (seguidor_id, seguido_id),
  CHECK (seguidor_id <> seguido_id)
);
SELECT seguido_id, COUNT(*) AS seguidores FROM seguidores GROUP BY seguido_id;`}
              language="sql"
              title="proyecto_6_red_social.sql"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> Glosario Técnico de SQL (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600 shrink-0" /> Preguntas Frecuentes sobre SQL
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
              <li><a href="https://www.postgresql.org/docs/current/tutorial.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">PostgreSQL Official Tutorial <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.sqlite.org/docs.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">SQLite Official Documentation <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://dbeaver.io/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">DBeaver — Cliente SQL visual gratuito <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Exportando resultados SQL en JSON para tu API?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="sql-avanzado" />

          <div className="bg-blue-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Conecta tu Base de Datos con Python o React
              </h2>
              <p className="text-blue-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Usa SQL desde scripts en Python con sqlite3 o construye interfaces modernas conectadas a APIs en nuestra guía de React desde cero.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/python-moderno" className="no-underline bg-white text-blue-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-lg flex items-center gap-2">
                  Python desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/react-19-rsc" className="no-underline bg-blue-700 text-white border border-blue-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg flex items-center gap-2">
                  React desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
