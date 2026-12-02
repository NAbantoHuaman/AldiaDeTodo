import Link from 'next/link';
import Image from 'next/image';
import {
  Settings, ChevronLeft, BookOpen, Code, Layers, Cpu, ShieldCheck, HelpCircle,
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
  title: "Rust desde Cero: Guía Completa de Fundamentos, Ownership y Sistemas (2026)",
  description: "Aprende Rust desde cero paso a paso en 15 capítulos: rustup y Cargo, let mut, Ownership, Borrowing, String vs &str, Structs, Enums, Result/Option, iteradores, traits y 6 proyectos reales.",
  openGraph: {
    title: "Rust desde Cero: Guía Completa de Fundamentos, Ownership y Sistemas (2026)",
    description: "Guía progresiva de Rust en 4 niveles con ejercicios resueltos, errores comunes del compilador explicados, glosario y 6 proyectos prácticos.",
    url: "https://aldiadetodo.com/guias/rust-seguridad",
    type: "article",
    images: [{ url: '/images/guias/rust.png' }]
  },
  alternates: { canonical: '/guias/rust-seguridad' },
};

const chapters = [
  { id: "01", label: "¿Qué es Rust y por qué evita fallos sin GC?", href: "#que-es-rust" },
  { id: "02", label: "Instalación con rustup, Cargo y rust-analyzer", href: "#instalacion-cargo" },
  { id: "03", label: "Variables, inmutabilidad, let mut y shadowing", href: "#variables-mutabilidad" },
  { id: "04", label: "Tipos básicos, tuplas y arrays en Rust", href: "#tipos-rust" },
  { id: "05", label: "Expresiones, funciones con -> y bucles", href: "#funciones-control" },
  { id: "06", label: "Ownership sin miedo: 3 reglas, move y clone", href: "#ownership" },
  { id: "07", label: "Borrowing: préstamos &T y &mut T seguros", href: "#borrowing-referencias" },
  { id: "08", label: "String vs &str y slices sin copias extra", href: "#slices-strings" },
  { id: "09", label: "Structs, bloques impl y métodos con &self", href: "#structs-metodos" },
  { id: "10", label: "Enums, match exhaustivo y Option<T> (sin null)", href: "#enums-match" },
  { id: "11", label: "Manejo de errores real: Result<T, E> y ?", href: "#errores-result" },
  { id: "12", label: "Vec<T>, HashMap e iteradores .map/.filter", href: "#colecciones-iteradores" },
  { id: "13", label: "Traits básicos y genéricos <T>", href: "#traits-genericos" },
  { id: "14", label: "Módulos, crates, testing #[test] e hilos", href: "#modulos-testing-concurrencia" },
  { id: "15", label: "Ecosistema Rust: CLI, Web Axum, Wasm y PyO3", href: "#ecosistema-rust" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Primeros Pasos en Rust",
    subtitle: "Cargo, variables inmutables, tipos estrictos y control de flujo",
    chapters: [
      { id: "rs-01", num: "01", label: "¿Qué es Rust y seguridad?", href: "#que-es-rust" },
      { id: "rs-02", num: "02", label: "Instalar rustup y Cargo", href: "#instalacion-cargo" },
      { id: "rs-03", num: "03", label: "Inmutabilidad y shadowing", href: "#variables-mutabilidad" },
      { id: "rs-04", num: "04", label: "Tipos primitivos y tuplas", href: "#tipos-rust" },
      { id: "rs-05", num: "05", label: "Funciones y bucles", href: "#funciones-control" },
    ],
  },
  {
    levelNumber: 2,
    title: "El Corazón de Rust: Memoria Segura",
    subtitle: "Ownership, préstamos, String vs &str, Structs y Enums",
    chapters: [
      { id: "rs-06", num: "06", label: "Ownership (move y clone)", href: "#ownership" },
      { id: "rs-07", num: "07", label: "Borrowing (&T y &mut T)", href: "#borrowing-referencias" },
      { id: "rs-08", num: "08", label: "String vs &str y slices", href: "#slices-strings" },
      { id: "rs-09", num: "09", label: "Structs e impl", href: "#structs-metodos" },
      { id: "rs-10", num: "10", label: "Enums, match y Option<T>", href: "#enums-match" },
    ],
  },
  {
    levelNumber: 3,
    title: "Código Robusto y Concurrencia",
    subtitle: "Result<T, E>, colecciones, traits y pruebas automáticas",
    chapters: [
      { id: "rs-11", num: "11", label: "Errores Result<T, E> y ?", href: "#errores-result" },
      { id: "rs-12", num: "12", label: "Vec, HashMap e iteradores", href: "#colecciones-iteradores" },
      { id: "rs-13", num: "13", label: "Traits y genéricos <T>", href: "#traits-genericos" },
      { id: "rs-14", num: "14", label: "Módulos, tests y threads", href: "#modulos-testing-concurrencia" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema Rust",
    subtitle: "CLIs, backend Axum/Tokio, WebAssembly y PyO3",
    chapters: [
      { id: "rs-15", num: "15", label: "Ecosistema Rust aplicado", href: "#ecosistema-rust" },
    ],
  },
];

const glossaryTerms = [
  { term: "Cargo", definition: "Herramienta oficial de Rust que crea proyectos, descarga dependencias, compila y ejecuta tests.", example: "cargo new mi_app && cargo run" },
  { term: "Crate", definition: "Unidad de compilación en Rust; puede ser un binario ejecutable o una librería reutilizable en crates.io.", example: 'serde = "1.0" en Cargo.toml' },
  { term: "mut (Mutabilidad)", definition: "En Rust las variables son inmutables por defecto; debes añadir mut para poder reasignarlas o modificarlas.", example: "let mut contador = 0;" },
  { term: "Shadowing", definition: "Reutilizar el mismo nombre declarando un nuevo let, útil para convertir texto a número.", example: 'let edad: u32 = edad.trim().parse().unwrap();' },
  { term: "Ownership (Propiedad)", definition: "Sistema de reglas en compilación: cada valor tiene un único dueño y se libera automáticamente al salir de ámbito.", example: "let s2 = s1; // s1 transfiere propiedad (move)" },
  { term: "Move vs Copy", definition: "Tipos pequeños en stack (i32, bool) se copian barato; tipos en heap (String, Vec) transfieren dueño.", example: "let copia = s1.clone();" },
  { term: "Borrowing (&T / &mut T)", definition: "Prestar una referencia temporal sin transferir la propiedad: múltiples lecturas o una sola escritura mutable.", example: "fn medir(s: &String) -> usize { s.len() }" },
  { term: "Borrow Checker", definition: "Componente del compilador rustc que verifica referencias antes de compilar evitando data races y punteros colgantes.", example: "Evita errores de memoria en runtime" },
  { term: "String vs &str", definition: "String es dueño de texto modificable en heap; &str es una vista prestada inmutable de texto.", example: 'let vista: &str = "Hola";' },
  { term: "Slice (&[T])", definition: "Referencia prestada a un fragmento continuo de un array o Vec sin duplicar memoria.", example: "let parte = &nums[0..2];" },
  { term: "struct e impl", definition: "Estructura de datos nombrada y bloque impl donde se agrupan sus métodos asociados.", example: "impl Usuario { fn nuevo(...) -> Self { ... } }" },
  { term: "enum y match", definition: "Tipo que representa variantes exactas; match obliga a cubrir absolutamente todas las posibilidades.", example: "match estado { Ok(v) => ..., Err(e) => ... }" },
  { term: "Option<T>", definition: "Enum estándar Some(T) o None que reemplaza a null obligando a comprobar si hay valor.", example: "let primero: Option<&i32> = lista.first();" },
  { term: "Result<T, E> y ?", definition: "Enum Ok(T) o Err(E) para operaciones falibles; ? propaga el error hacia arriba limpiamente.", example: "let contenido = fs::read_to_string(ruta)?;" },
  { term: "Trait", definition: "Contrato de comportamiento compartido que define métodos que distintos tipos pueden implementar.", example: "#[derive(Debug, Clone)]" },
  { term: "Genérico (<T>)", definition: "Parámetro abstracto de tipo verificado en compilación sin pérdida de velocidad (monomorfización).", example: "fn mayor<T: PartialOrd>(a: T, b: T) -> T" },
  { term: "Lifetime ('a)", definition: "Etiqueta usada ocasionalmente para indicar al compilador cuánto vive una referencia prestada dentro de un struct.", example: "struct Vista<'a> { texto: &'a str }" },
  { term: "Unsafe", definition: "Bloque explícito acotado donde el programador asume la responsabilidad manual de operaciones de bajo nivel.", example: "// Casi nunca necesario en apps cotidianas" }
];

const faqs = [
  {
    q: "¿Rust es un buen primer lenguaje si nunca he programado nada en mi vida?",
    a: "Se puede aprender, pero tiene una curva inicial más exigente que Python o JavaScript porque el compilador te enseña disciplina de memoria desde la primera semana. Si ya hiciste al menos un curso básico previo de lógica, Python o C, disfrutarás Rust el doble."
  },
  {
    q: "¿Es verdad que el compilador de Rust 'pelea contigo' al principio?",
    a: "Los primeros días aparece el Borrow Checker marcando errores cuando intentas reutilizar un String movido. La clave está en leer sus sugerencias completas (son de las mejores de la industria), usar referencias & y no abusar de .clone() sin entender por qué."
  },
  {
    q: "¿Por qué Rust no tiene Garbage Collector como Java, Go o Python?",
    a: "Porque libera la memoria automáticamente en el punto exacto en que cada dueño (variable) sale de su bloque de llaves {}, logrando rendimiento predecible sin pausas de recolección de basura."
  },
  {
    q: "¿Necesito memorizar lifetimes complejos ('a) desde el primer mes?",
    a: "No. El 90 % del código cotidiano en Rust infiere los lifetimes automáticamente (lifetime elision). Solo necesitas escribir 'a explícitamente si guardas referencias prestadas dentro de un struct."
  },
  {
    q: "¿Cuándo conviene usar .unwrap() y cuándo usar ? o match?",
    a: "Usa .unwrap() únicamente en ejemplos rápidos o tests unitarios donde quieres fallar ruidoso. En código real de producción usa el operador ? junto a Result<T, E> o match para no tumbar el programa."
  },
  {
    q: "¿Cuál es la diferencia práctica entre cargo check, cargo build y cargo run?",
    a: "cargo check revisa errores en segundos sin generar el ejecutable final (perfecto mientras editas); cargo build compila el binario; cargo run compila si hubo cambios y lo ejecuta enseguida."
  },
  {
    q: "¿Para qué sirve hoy Rust fuera de sistemas operativos?",
    a: "Muchísimas herramientas modernas veloces de JavaScript y Python (como ruff, uv, turbopack, swc o partes de polars y pydantic-core), además de microservicios backend rápidos con Axum, CLIs y WebAssembly."
  },
  {
    q: "¿Cómo empiezo con librerías externas en Rust?",
    a: "Buscas el crate en crates.io, ejecutas cargo add nombre_paquete (por ejemplo cargo add serde --features derive) y Cargo lo descarga y compila limpio."
  }
];

export default function GuiaRustCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Rust desde Cero: Guía Completa de Fundamentos, Ownership y Sistemas (2026)',
    description: 'Manual práctico de Rust en 15 capítulos y 4 niveles con Cargo, Ownership, Borrowing, Result/Option, Traits y 6 proyectos reales.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/rust-seguridad',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-orange-50 to-white py-20 md:py-24 border-b border-orange-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-700 hover:text-orange-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-orange-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-orange-200 rotate-3 border-4 border-white">
              <Settings className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Rust desde Cero: <span className="text-orange-600">Rendimiento, Seguridad y Práctica Real</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Domina Rust paso a paso sin atascarte en teoría oscura: 15 capítulos en 4 niveles desde Cargo y variables hasta Ownership, Borrowing, Enums, Result, Traits y 6 proyectos CLI funcionales.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-orange-600" /> 15 capítulos progresivos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-orange-600" /> Ownership explicado fácil</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-orange-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-orange-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Rust desde Cero: Guía Completa" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/rust.png" alt="Guía completa de Rust desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-orange-500 pl-6 bg-orange-50/70 py-6 rounded-r-3xl pr-6">
            Rust combina la velocidad nativa de C y C++ con garantías de seguridad verificadas por el compilador antes de ejecutar una sola línea, y además aporta herramientas modernas increíblemente cómodas como Cargo.
          </p>

          <GuideProgressIndex guideSlug="rust-seguridad" levels={levels} accentColor="orange" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-orange-50 border border-orange-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-orange-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Primeros Pasos en Rust</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: qué aporta Rust, Cargo, inmutabilidad, tipos y funciones.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-rust" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 1. ¿Qué es Rust y por qué evita fallos sin Garbage Collector?
          </h2>
          <p>
            <strong>Introducción:</strong> Históricamente tenías que elegir entre lenguajes rápidos pero peligrosos para la memoria (C/C++) o lenguajes seguros pero con recolector de basura en ejecución (Python, Java). Rust rompió esa dicotomía validando la vida de cada variable durante la compilación.
          </p>
          <CodeBlock
            code={`fn main() {
    let lenguaje = "Rust";
    println!("Hola desde {}, compilado a código máquina nativo!", lenguaje);
}`}
            language="rust"
            title="src/main.rs"
            output="Hola desde Rust, compilado a código máquina nativo!"
          />
          <CodeBlock
            code={`// Iteración segura sin posibilidad de salirte de límites de memoria silenciosamente:
fn main() {
    let puntos = [10, 20, 30];
    let total: i32 = puntos.iter().sum();
    println!("Suma segura: {}", total);
}`}
            language="rust"
            title="seguridad_nativa.rs"
            output="Suma segura: 60"
          />

          <MistakeCard
            title="Olvidar el signo ! al llamar println!"
            language="rust"
            wrongCode={`println("Hola");   // Sin ! intenta buscar una función llamada println`}
            errorText="error[E0423]: expected function, found macro 'println'"
            fixedCode={`println!("Hola");  // Con ! llamas a la macro oficial de impresión`}
            explanation="En Rust todo nombre terminado en ! (println!, vec!, format!) es una macro que genera código verificado en compilación."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Lee las 4 líneas de main.rs e identifica dónde va fn main() y dónde el punto y coma ; obligatorio al cierre de println!."
            ]}
            solutionCode={`fn main() {
    println!("Primer ejercicio en Rust listo.");
}`}
            language="rust"
            solutionOutput="Primer ejercicio en Rust listo."
            solutionExplanation="Todo binario ejecutable de Rust comienza ejecutando la función fn main()."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-01" accentColor="orange" objective="Comprendes por qué Rust garantiza seguridad de memoria en compilación sin pausas de Garbage Collector." />

          {/* CAP 2 */}
          <h2 id="instalacion-cargo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600 shrink-0" /> 2. Instalación con rustup, Cargo y rust-analyzer
          </h2>
          <p>
            <strong>Introducción:</strong> Instala Rust mediante <strong>rustup.rs</strong> (en Windows solicita las C++ Build Tools gratuitas de Visual Studio si no las tienes) e instala la extensión <strong>rust-analyzer</strong> en VS Code para ver los tipos inferidos en gris directo sobre tu editor.
          </p>
          <CodeBlock
            code={`cargo new hola_rust
cd hola_rust
cargo run`}
            language="bash"
            title="Crear y correr proyecto con Cargo"
            output={`   Compiling hola_rust v0.1.0
    Finished dev [unoptimized + debuginfo] target(s)
     Running 'target/debug/hola_rust'
Hello, world!`}
          />
          <CodeBlock
            code={`# Verifica rápidamente errores mientras escribes sin perder tiempo compilando ejecutable:
cargo check
# Compila versión final rápida optimizada en target/release/:
cargo build --release`}
            language="bash"
            title="Comandos clave de Cargo"
          />

          <MistakeCard
            title="Compilar archivos sueltos con rustc directo olvidando usar Cargo"
            language="bash"
            wrongCode={`rustc src/main.rs   # Te deja sin gestión de dependencias ni Cargo.toml`}
            errorText="Dificultad al intentar agregar librerías o dividir en módulos."
            fixedCode={`cargo new mi_proyecto && cargo run`}
            explanation="Usa siempre cargo new para cualquier práctica: te crea la estructura estándar con Cargo.toml y carpeta src/."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Ejecuta cargo --version para comprobar tu instalación.",
              "Crea un proyecto con cargo new practica_rust y lánzalo con cargo run."
            ]}
            solutionCode={`cargo --version
cargo new practica_rust && cd practica_rust && cargo run`}
            language="bash"
            solutionOutput="Hello, world!"
            solutionExplanation="Cargo administra dependencias, tests, formateo (cargo fmt) y análisis de calidad (cargo clippy)."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-02" accentColor="orange" objective="Creas, verificas y ejecutas proyectos Rust profesionales con rustup y Cargo." />

          {/* CAP 3 */}
          <h2 id="variables-mutabilidad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 3. Variables, inmutabilidad, let mut y shadowing
          </h2>
          <p>
            <strong>Introducción:</strong> A diferencia de otros lenguajes, en Rust <code>let x = 5;</code> es <strong>inmutable por defecto</strong>: si algo debe cambiar más adelante, debes pedir permiso explícito con <code>let mut</code>.
          </p>
          <CodeBlock
            code={`fn main() {
    let fijo = 10;          // Inmutable
    let mut contador = 0;   // Mutable explícitamente
    contador += 1;

    // Shadowing: redeclarar con 'let' permite incluso cambiar el tipo limpiamente
    let entrada = "42";
    let entrada: i32 = entrada.parse().expect("Número válido");

    println!("Fijo: {}, Contador: {}, Entrada: {}", fijo, contador, entrada);
}`}
            language="rust"
            title="mutabilidad_y_shadowing.rs"
            output="Fijo: 10, Contador: 1, Entrada: 42"
          />
          <CodeBlock
            code={`// Constantes globales evaluadas en compilación llevan tipo obligatorio:
const MAX_USUARIOS: u32 = 10_000;
fn main() {
    println!("Tope configurado: {}", MAX_USUARIOS);
}`}
            language="rust"
            title="constantes.rs"
            output="Tope configurado: 10000"
          />

          <MistakeCard
            title="Intentar reasignar una variable declarada sin mut"
            language="rust"
            wrongCode={`let vidas = 3;
vidas = 2;   // Error en compilación`}
            errorText="error[E0384]: cannot assign twice to immutable variable 'vidas'"
            fixedCode={`let mut vidas = 3;
vidas = 2;`}
            explanation="El compilador protege por defecto qué valores no deberían mutar por accidente en medio de una función larga."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Declara let mut saldo = 100, réstale 25 y muestra el nuevo saldo.",
              "Usa shadowing para convertir let texto = '  18 ' en un entero i32 usando texto.trim().parse()."
            ]}
            solutionCode={`fn main() {
    let mut saldo = 100;
    saldo -= 25;

    let texto = "  18 ";
    let texto: i32 = texto.trim().parse().expect("Número inválido");
    println!("Saldo: {}, Número: {}", saldo, texto);
}`}
            language="rust"
            solutionOutput="Saldo: 75, Número: 18"
            solutionExplanation="El shadowing evita nombres incómodos como texto_str y texto_num."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-03" accentColor="orange" objective="Dominas inmutabilidad por defecto, let mut, const y shadowing." />

          {/* CAP 4 */}
          <h2 id="tipos-rust" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-orange-600 shrink-0" /> 4. Tipos básicos, tuplas y arrays en Rust
          </h2>
          <p>
            <strong>Introducción:</strong> Rust es de tipado estático estricto y distingue exactamente enteros con signo (<code>i32</code>), sin signo (<code>u32</code>, <code>usize</code> para índices) y flotantes (<code>f64</code>).
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Descripción</th>
                  <th>Ejemplo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>i32</code> / <code>i64</code></td>
                  <td>Enteros con signo (negativos y positivos)</td>
                  <td><code>let temp: i32 = -5;</code></td>
                </tr>
                <tr>
                  <td><code>u32</code> / <code>usize</code></td>
                  <td>Solo no negativos (<code>usize</code> para longitudes e índices)</td>
                  <td><code>let idx: usize = 0;</code></td>
                </tr>
                <tr>
                  <td><code>f64</code> / <code>bool</code> / <code>char</code></td>
                  <td>Decimales, booleanos y carácter Unicode de 4 bytes</td>
                  <td><code>let ok = true; let emoji = &apos;🦀&apos;;</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`fn main() {
    let par: (&str, i32) = ("Edad", 30);      // Tupla
    let (etiqueta, numero) = par;             // Desestructuración
    let dias = ["Lun", "Mar", "Mié"];         // Array tamaño fijo [&str; 3]

    println!("{}: {} | Primer día: {}", etiqueta, numero, dias[0]);
}`}
            language="rust"
            title="tipos_compuestos.rs"
            output="Edad: 30 | Primer día: Lun"
          />
          <CodeBlock
            code={`// Los caracteres char en Rust ocupan 4 bytes (Unicode completo) y los enteros admiten _ legibles:
fn main() {
    let poblacion: u64 = 1_500_000;
    let icono: char = '✓';
    println!("{} Población: {}", icono, poblacion);
}`}
            language="rust"
            title="enteros_y_char.rs"
            output="✓ Población: 1500000"
          />

          <MistakeCard
            title="Sumar un i32 con un f64 directamente sin conversión explícita 'as'"
            language="rust"
            wrongCode={`let a: i32 = 5;
let b: f64 = 2.5;
let res = a + b;  // Rust prohíbe conversiones implícitas silenciosas`}
            errorText="error[E0308]: mismatched types"
            fixedCode={`let res = (a as f64) + b;  // 7.5`}
            explanation="Rust nunca convierte tipos numéricos silenciosamente para evitar pérdida oculta de precisión."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Declara una tupla producto = ('Libro', 19.95, true) y desestructúrala en tres variables para imprimirlas."
            ]}
            solutionCode={`fn main() {
    let producto = ("Libro", 19.95, true);
    let (nombre, precio, disponible) = producto;
    println!("{} - \${} (disp: {})", nombre, precio, disponible);
}`}
            language="rust"
            solutionOutput="Libro - $19.95 (disp: true)"
            solutionExplanation="Las tuplas permiten agrupar tipos distintos cómodamente en tamaño fijo."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-04" accentColor="orange" objective="Trabajas con enteros, flotantes, booleanos, char, tuplas y arrays de tamaño fijo." />

          {/* CAP 5 */}
          <h2 id="funciones-control" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-orange-600 shrink-0" /> 5. Expresiones, funciones con -&gt; y bucles
          </h2>
          <p>
            <strong>Introducción:</strong> Detalle clave en Rust: la última línea de un bloque o función <strong>sin punto y coma (<code>;</code>)</strong> es automáticamente su valor de retorno (<em>expresión</em>). Añadir <code>;</code> la convierte en sentencia que devuelve vacío <code>()</code>.
          </p>
          <CodeBlock
            code={`fn sumar(a: i32, b: i32) -> i32 {
    a + b   // Sin punto y coma = retorna el resultado directamente
}

fn main() {
    let estado = if sumar(4, 6) >= 10 { "Alto" } else { "Bajo" };
    for n in 1..=3 {
        println!("Vuelta {} -> {}", n, estado);
    }
}`}
            language="rust"
            title="expresiones_y_bucles.rs"
            output={`Vuelta 1 -> Alto
Vuelta 2 -> Alto
Vuelta 3 -> Alto`}
          />
          <CodeBlock
            code={`// loop infinito explícito que puede incluso devolver un valor con break:
fn main() {
    let mut i = 0;
    let hallado = loop {
        i += 1;
        if i == 5 { break i * 10; }
    };
    println!("Hallado con loop: {}", hallado);
}`}
            language="rust"
            title="loop_con_break.rs"
            output="Hallado con loop: 50"
          />

          <MistakeCard
            title="Poner punto y coma en la última línea de retorno implícito"
            language="rust"
            wrongCode={`fn doble(x: i32) -> i32 {
    x * 2;  // ¡Este ; rompe el retorno!
}`}
            errorText="error[E0308]: mismatched types: expected 'i32', found '()'"
            fixedCode={`fn doble(x: i32) -> i32 {
    x * 2
}`}
            explanation="Quita el ; final cuando quieras que esa expresión sea el valor devuelto por la función o bloque."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Escribe una función es_mayor(edad: u8) -> bool sin usar la palabra return (solo expresión sin ;).",
              "Recorre 1..=5 con for sumando los números."
            ]}
            solutionCode={`fn es_mayor(edad: u8) -> bool {
    edad >= 18
}
fn main() {
    let mut suma = 0;
    for n in 1..=5 { suma += n; }
    println!("¿Mayor 20?: {}, Suma 1..=5: {}", es_mayor(20), suma);
}`}
            language="rust"
            solutionOutput="¿Mayor 20?: true, Suma 1..=5: 15"
            solutionExplanation="1..=5 incluye el 5, mientras 1..5 excluye el límite superior."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-05" accentColor="orange" objective="Distingues expresiones de sentencias (;), escribes funciones con -> y bucles for/while/loop." />

          {/* NIVEL 2 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">El Corazón de Rust: Memoria Segura</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: Ownership, Borrowing, String vs &amp;str, Structs y Enums/Option.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="ownership" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-orange-600 shrink-0" /> 6. Ownership sin miedo: 3 reglas, move y clone
          </h2>
          <p>
            <strong>Introducción:</strong> Las tres reglas del Ownership explican toda la magia de Rust: <strong>1)</strong> Cada valor tiene un único dueño; <strong>2)</strong> Solo puede existir un dueño a la vez; <strong>3)</strong> Cuando el dueño sale del bloque <code>&#123;&#125;</code>, la memoria se libera automáticamente.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Comportamiento</th>
                  <th>Tipos afectados</th>
                  <th>Qué pasa al hacer <code>let b = a;</code></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>Copy</code> (copia barata)</td>
                  <td><code>i32</code>, <code>f64</code>, <code>bool</code>, <code>char</code></td>
                  <td><code>a</code> y <code>b</code> siguen válidos e independientes</td>
                </tr>
                <tr>
                  <td><code>Move</code> (traslado de dueño)</td>
                  <td><code>String</code>, <code>Vec&lt;T&gt;</code></td>
                  <td><code>b</code> pasa a ser dueño y <code>a</code> queda invalidado (evita doble liberación)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`fn main() {
    let s1 = String::from("Hola Rust");
    let s2 = s1.clone();   // Copia explícita cuando de verdad necesitas dos dueños

    println!("s1: {} | s2: {}", s1, s2);
}`}
            language="rust"
            title="ownership_y_clone.rs"
            output="s1: Hola Rust | s2: Hola Rust"
          />

          <QuickCheckQuiz
            question="¿Qué sucede al intentar imprimir s1 después de let s2 = s1; siendo s1 un String?"
            options={[
              "Imprime dos copias iguales",
              "El compilador lo rechaza (use of moved value: s1) porque la propiedad se movió a s2",
              "Imprime texto vacío",
              "Falla solo en Windows"
            ]}
            correctIndex={1}
            explanation="Mover la propiedad (move) impide que dos variables intenten liberar la misma zona de memoria heap al cerrar llaves."
          />

          <MistakeCard
            title="Pasar un String por valor a una función y querer volver a usarlo después"
            language="rust"
            wrongCode={`fn imprimir(t: String) { println!("{}", t); }
let s = String::from("Dato");
imprimir(s);          // 'imprimir' se quedó con la propiedad y la destruyó al terminar
println!("{}", s);    // ¡Error! s ya fue movido`}
            errorText="error[E0382]: borrow of moved value: 's'"
            fixedCode={`fn imprimir(t: &String) { println!("{}", t); }
let s = String::from("Dato");
imprimir(&s);         // Prestamos lectura temporal (&s) sin perder propiedad
println!("{}", s);`}
            explanation="Cuando una función solo necesita leer el dato sin adueñárselo, recibe siempre una referencia (&)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Prueba crear s1 = String::from('Rust') y s2 = s1.clone(), modificando s2.push('!') para verificar que s1 permanece intacto."
            ]}
            solutionCode={`fn main() {
    let s1 = String::from("Rust");
    let mut s2 = s1.clone();
    s2.push('!');
    println!("Original: {} | Clonado: {}", s1, s2);
}`}
            language="rust"
            solutionOutput="Original: Rust | Clonado: Rust!"
            solutionExplanation=".clone() duplica explícitamente los bytes en el heap dando propiedad independiente a s2."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-06" accentColor="orange" objective="Comprendes Ownership, Move vs Copy y cuándo usar préstamos & en lugar de .clone()." />

          {/* CAP 7 */}
          <h2 id="borrowing-referencias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 7. Borrowing: préstamos &amp;T y &amp;mut T seguros
          </h2>
          <p>
            <strong>Introducción:</strong> El <strong>Borrowing (préstamo)</strong> permite prestar acceso a una variable sin regalarla. Regla de oro anti-conflictos: puedes tener <strong>muchos lectores simultáneos (<code>&amp;T</code>)</strong> O <strong>un único escritor exclusivo (<code>&amp;mut T</code>)</strong>, nunca ambos solapados mientras se usa el escritor.
          </p>
          <CodeBlock
            code={`fn agregar_sufijo(texto: &mut String) {
    texto.push_str(" es rápido");
}

fn main() {
    let mut frase = String::from("Rust");
    agregar_sufijo(&mut frase);  // Préstamo mutable explícito
    println!("{}", frase);
}`}
            language="rust"
            title="borrowing_mutable.rs"
            output="Rust es rápido"
          />
          <CodeBlock
            code={`// Múltiples préstamos inmutables de lectura a la vez son 100% válidos:
fn main() {
    let titulo = String::from("Guía");
    let r1 = &titulo;
    let r2 = &titulo;
    println!("{} - {}", r1, r2);
}`}
            language="rust"
            title="multiples_lectores.rs"
            output="Guía - Guía"
          />

          <QuickCheckQuiz
            question="¿Por qué prohíbe Rust tener un préstamo inmutable &x activo a la vez que un préstamo mutable &mut x usado después?"
            options={[
              "Para obligar a usar más RAM",
              "Para impedir que alguien modifique o reasigne la memoria mientras otro lector está leyendo ese mismo dato (data race)",
              "Porque Rust no permite referencias mutables",
              "Solo aplica a números"
            ]}
            correctIndex={1}
            explanation="Impedir escritura simultánea con lectores activos elimina de raíz carreras de datos y punteros inválidos en tiempo de compilación."
          />

          <MistakeCard
            title="Crear dos referencias mutables activas (&mut) a la vez"
            language="rust"
            wrongCode={`let mut s = String::from("Hola");
let a = &mut s;
let b = &mut s;   // ¡Dos escritores simultáneos prohibidos!
println!("{} {}", a, b);`}
            errorText="error[E0499]: cannot borrow 's' as mutable more than once at a time"
            fixedCode={`let mut s = String::from("Hola");
let a = &mut s;
a.push('!');
println!("{}", a); // 'a' ya terminó de usarse aquí; ahora puedes crear otra referencia`}
            explanation="El compilador inteligente libera el préstamo tan pronto termina su última línea de uso (Non-Lexical Lifetimes)."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Escribe una función duplicar(n: &mut i32) que multiplique por 2 el valor recibido usando *n *= 2;."
            ]}
            solutionCode={`fn duplicar(n: &mut i32) {
    *n *= 2;
}
fn main() {
    let mut valor = 7;
    duplicar(&mut valor);
    println!("Duplicado: {}", valor);
}`}
            language="rust"
            solutionOutput="Duplicado: 14"
            solutionExplanation="El asterisco *n desreferencia la dirección prestada para escribir el nuevo entero."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-07" accentColor="orange" objective="Aplicas referencias inmutables &T y mutables &mut T respetando la regla lector único/múltiples lectores." />

          {/* CAP 8 */}
          <h2 id="slices-strings" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 8. String vs &amp;str y slices sin copias extra
          </h2>
          <p>
            <strong>Introducción:</strong> Entender la diferencia entre <code>String</code> (texto propio ampliable) y <code>&amp;str</code> (vista prestada rápida) resuelve uno de los mayores dolores de cabeza iniciales en Rust. En parámetros de función de solo lectura acepta casi siempre <code>&amp;str</code>: ¡sirve tanto para literales <code>&quot;hola&quot;</code> como para <code>&amp;mi_string</code>!
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Dónde vive / Propiedad</th>
                  <th>Cuándo usarlo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>String</code></td>
                  <td>Heap, propietario único y editable</td>
                  <td>Campos de <code>struct</code> o textos construidos dinámicamente</td>
                </tr>
                <tr>
                  <td><code>&amp;str</code></td>
                  <td>Vista prestada inmutable (slice)</td>
                  <td>Parámetros de función de solo lectura y literales</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`fn saludar(nombre: &str) {
    println!("Hola, {}!", nombre);
}

fn main() {
    let literal: &str = "Lucía";
    let propio: String = String::from("Marcos");
    saludar(literal);
    saludar(&propio); // &String se convierte automáticamente a &str (Deref coercion)
}`}
            language="rust"
            title="string_vs_str.rs"
            output={`Hola, Lucía!
Hola, Marcos!`}
          />
          <CodeBlock
            code={`// Slices numéricos: ver una porción de un array sin copiar memoria
fn main() {
    let notas = [7, 8, 9, 10];
    let ultimas: &[i32] = &notas[2..4];
    println!("Últimas notas: {:?}", ultimas);
}`}
            language="rust"
            title="slices_arrays.rs"
            output="Últimas notas: [9, 10]"
          />

          <MistakeCard
            title="Poner nombre: &String como parámetro cuando nombre: &str es mucho más flexible"
            language="rust"
            wrongCode={`fn contar(t: &String) -> usize { t.len() }
// contar("hola"); -> ¡FALLA! "hola" es &str, no &String`}
            errorText="error[E0308]: expected '&String', found '&str'"
            fixedCode={`fn contar(t: &str) -> usize { t.len() }
// Acepta tanto "hola" como &mi_string`}
            explanation="Acepta &str en funciones de lectura porque abarca tanto textos literales como Strings propios."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Escribe una función es_largo(texto: &str) -> bool que devuelva true si tiene más de 5 bytes."
            ]}
            solutionCode={`fn es_largo(texto: &str) -> bool {
    texto.len() > 5
}
fn main() {
    println!("{} {}", es_largo("Sol"), es_largo(&String::from("Programar")));
}`}
            language="rust"
            solutionOutput="false true"
            solutionExplanation="&str unifica literales y Strings prestados en una sola firma limpia."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-08" accentColor="orange" objective="Distingues cuándo poseer un String frente a prestar un &str o slice &[T]." />

          {/* CAP 9 */}
          <h2 id="structs-metodos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 9. Structs, bloques impl y métodos con &amp;self
          </h2>
          <p>
            <strong>Introducción:</strong> Rust no tiene herencia clásica de clases; agrupa datos en un <code>struct</code> y adjunta su constructor y métodos dentro de bloques <code>impl</code>.
          </p>
          <CodeBlock
            code={`#[derive(Debug)]
struct Rectangulo {
    ancho: u32,
    alto: u32,
}

impl Rectangulo {
    fn nuevo(ancho: u32, alto: u32) -> Self {
        Self { ancho, alto }
    }
    fn area(&self) -> u32 {
        self.ancho * self.alto
    }
}

fn main() {
    let r = Rectangulo::nuevo(10, 4);
    println!("{:?} -> Área: {}", r, r.area());
}`}
            language="rust"
            title="structs_impl.rs"
            output="Rectangulo { ancho: 10, alto: 4 } -> Área: 40"
          />

          <MistakeCard
            title="Imprimir un struct con {} sin implementar Debug ({:?})"
            language="rust"
            wrongCode={`struct Punto { x: i32, y: i32 }
println!("{}", Punto { x: 1, y: 2 });  // Error`}
            errorText="error[E0277]: 'Punto' doesn't implement 'std::fmt::Display'"
            fixedCode={`#[derive(Debug)]
struct Punto { x: i32, y: i32 }
println!("{:?}", Punto { x: 1, y: 2 });`}
            explanation="Añadir #[derive(Debug)] arriba del struct permite depurarlo rápido con {:?}."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Define struct Usuario con nombre: String y activo: bool, más un método desactivar(&mut self)."
            ]}
            solutionCode={`#[derive(Debug)]
struct Usuario { nombre: String, activo: bool }
impl Usuario {
    fn desactivar(&mut self) { self.activo = false; }
}
fn main() {
    let mut u = Usuario { nombre: String::from("Ana"), activo: true };
    u.desactivar();
    println!("{:?}", u);
}`}
            language="rust"
            solutionOutput='Usuario { nombre: "Ana", activo: false }'
            solutionExplanation="&mut self permite que el método modifique campos de la instancia."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-09" accentColor="orange" objective="Estructuras datos propios con struct, constructores Self e impl con &self / &mut self." />

          {/* CAP 10 */}
          <h2 id="enums-match" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> 10. Enums, match exhaustivo y Option&lt;T&gt; (sin null)
          </h2>
          <p>
            <strong>Introducción:</strong> Rust no tiene el clásico <code>null</code> que causa caídas en producción. Cuando algo puede existir o estar vacío, usa el enum estándar <code>Option&lt;T&gt;</code> (<code>Some(valor)</code> o <code>None</code>), obligándote con <code>match</code> a manejar el caso vacío explícitamente.
          </p>
          <CodeBlock
            code={`enum Accion {
    Pausar,
    Mover { x: i32, y: i32 },
}

fn ejecutar(a: Accion) {
    match a {
        Accion::Pausar => println!("Juego en pausa"),
        Accion::Mover { x, y } => println!("Moviendo a ({}, {})", x, y),
    }
}

fn main() {
    ejecutar(Accion::Mover { x: 4, y: -2 });
    let posible: Option<i32> = Some(15);
    println!("Valor o cero: {}", posible.unwrap_or(0));
}`}
            language="rust"
            title="enums_y_option.rs"
            output={`Moviendo a (4, -2)
Valor o cero: 15`}
          />
          <CodeBlock
            code={`// Atajo 'if let' cuando solo te interesa un caso concreto de Option:
fn main() {
    let usuario_activo = Some("Sofía");
    if let Some(nombre) = usuario_activo {
        println!("Conectada: {}", nombre);
    }
}`}
            language="rust"
            title="if_let_conciso.rs"
            output="Conectada: Sofía"
          />

          <QuickCheckQuiz
            question="¿Qué garantiza el compilador cuando usas match sobre un enum en Rust?"
            options={[
              "Ignora los casos que no escribiste",
              "Exige exhaustividad: debes cubrir absolutamente todas las variantes (o usar _) o no compila",
              "Solo sirve para enteros",
              "Convierte None en null"
            ]}
            correctIndex={1}
            explanation="La exhaustividad de match asegura que si mañana añades una variante nueva al enum, el compilador te avisa en cada lugar donde falte gestionarla."
          />

          <MistakeCard
            title="Usar .unwrap() en un Option cuando puede venir None"
            language="rust"
            wrongCode={`let vacio: Option<i32> = None;
let x = vacio.unwrap();  // Provoca panic! y cierra el programa`}
            errorText="thread 'main' panicked at called Option::unwrap() on a None value"
            fixedCode={`let vacio: Option<i32> = None;
let x = vacio.unwrap_or(0);  // Alternativa segura con valor por defecto`}
            explanation="Prefiere match, if let Some(x), .unwrap_or() o map() frente a unwrap()."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Escribe una función buscar_primero(lista: &[i32]) -> Option<i32> o usa lista.first().copied() y muestra un mensaje con match."
            ]}
            solutionCode={`fn main() {
    let nums: [i32; 0] = [];
    match nums.first() {
        Some(n) => println!("Primero: {}", n),
        None => println!("La lista está vacía"),
    }
}`}
            language="rust"
            solutionOutput="La lista está vacía"
            solutionExplanation="Option<T> hace imposible olvidar comprobar si una lista o búsqueda vino vacía."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-10" accentColor="orange" objective="Modelas variantes con datos usando enum + match exhaustivo y manejas ausencia segura con Option<T>." />

          {/* NIVEL 3 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Código Robusto y Concurrencia</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: Result&lt;T, E&gt;, colecciones, traits, módulos y threads.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="errores-result" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-orange-600 shrink-0" /> 11. Manejo de errores real: Result&lt;T, E&gt; y ?
          </h2>
          <p>
            <strong>Introducción:</strong> Abrir un archivo o convertir texto puede fallar por razones recuperables. Rust devuelve <code>Result&lt;T, E&gt;</code> (<code>Ok(dato)</code> o <code>Err(error)</code>), y el operador <code>?</code> propaga el fallo al instante hacia quien llamó a tu función.
          </p>
          <CodeBlock
            code={`use std::fs;

fn leer_config(ruta: &str) -> Result<String, std::io::Error> {
    let contenido = fs::read_to_string(ruta)?;  // Si falla, retorna Err(...) aquí mismo
    Ok(contenido)
}

fn main() {
    match leer_config("no_existe.txt") {
        Ok(txt) => println!("Contenido: {}", txt),
        Err(e) => println!("Aviso controlado al leer: {}", e),
    }
}`}
            language="rust"
            title="result_y_propagacion.rs"
          />
          <CodeBlock
            code={`// Convertir texto a número devolviendo Result en vez de usar unwrap():
fn main() {
    match "45a".parse::<i32>() {
        Ok(n) => println!("Válido: {}", n),
        Err(_) => println!("Texto no numérico ignorado con seguridad"),
    }
}`}
            language="rust"
            title="parse_seguro.rs"
            output="Texto no numérico ignorado con seguridad"
          />

          <MistakeCard
            title="Usar '?' dentro de fn main() sin declarar -> Result<..., ...>"
            language="rust"
            wrongCode={`fn main() {
    let s = std::fs::read_to_string("a.txt")?;  // main retorna (), no Result!
}`}
            errorText="error[E0277]: the '?' operator can only be used in a function that returns 'Result' or 'Option'"
            fixedCode={`fn main() -> Result<(), Box<dyn std::error::Error>> {
    let _s = std::fs::read_to_string("a.txt")?;
    Ok(())
}`}
            explanation="El operador ? solo puede usarse en funciones cuyo retorno sea Result o Option compatible."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Escribe dividir(a: f64, b: f64) -> Result<f64, String> que devuelva Err si b == 0.0."
            ]}
            solutionCode={`fn dividir(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        return Err(String::from("No se puede dividir entre cero"));
    }
    Ok(a / b)
}
fn main() {
    println!("{:?}", dividir(10.0, 0.0));
}`}
            language="rust"
            solutionOutput='Err("No se puede dividir entre cero")'
            solutionExplanation="Result explícito documenta en la propia firma de la función que puede fallar."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-11" accentColor="orange" objective="Manejas fallos recuperables limpiamente con Result<T, E>, match y operador ?." />

          {/* CAP 12 */}
          <h2 id="colecciones-iteradores" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600 shrink-0" /> 12. Vec&lt;T&gt;, HashMap e iteradores .map/.filter
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando necesitas listas que crecen en tiempo real usas <code>Vec&lt;T&gt;</code>, y para pares clave-valor usas <code>HashMap&lt;K, V&gt;</code> junto a iteradores rápidos de costo cero.
          </p>
          <CodeBlock
            code={`use std::collections::HashMap;

fn main() {
    let nums = vec![1, 2, 3, 4, 5];
    let pares_dobles: Vec<i32> = nums.iter()
        .filter(|&&n| n % 2 == 0)
        .map(|&n| n * 2)
        .collect();

    let mut stock = HashMap::new();
    stock.insert("Teclado", 8);
    println!("Pares dobles: {:?} | Teclados: {}", pares_dobles, stock["Teclado"]);
}`}
            language="rust"
            title="vec_hashmap_iteradores.rs"
            output="Pares dobles: [4, 8] | Teclados: 8"
          />
          <CodeBlock
            code={`// Contar frecuencias de palabras con entry().or_insert(0):
use std::collections::HashMap;
fn main() {
    let mut conteo = HashMap::new();
    for palabra in "rust es rapido y rust es seguro".split_whitespace() {
        *conteo.entry(palabra).or_insert(0) += 1;
    }
    println!("{:?}", conteo);
}`}
            language="rust"
            title="contador_entry.rs"
          />

          <MistakeCard
            title="Acceder directo con vec[99] cuando la longitud no está garantizada"
            language="rust"
            wrongCode={`let v = vec![10, 20];
println!("{}", v[5]);  // ¡Cierra el programa con panic!`}
            errorText="index out of bounds: the len is 2 but the index is 5"
            fixedCode={`println!("{:?}", v.get(5));  // Devuelve None seguro sin crashear`}
            explanation="Usa .get(i) siempre que el índice venga de entrada externa."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Crea un vector con [5, 12, 8, 20], filtra los >= 10 con .iter().filter() y súmalos con .sum::<i32>()."
            ]}
            solutionCode={`fn main() {
    let datos = vec![5, 12, 8, 20];
    let total: i32 = datos.iter().filter(|&&x| x >= 10).sum();
    println!("Total >= 10: {}", total);
}`}
            language="rust"
            solutionOutput="Total >= 10: 32"
            solutionExplanation="Los iteradores de Rust compilan tan rápido como un bucle escrito a mano."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-12" accentColor="orange" objective="Manipulas listas dinámicas Vec, diccionarios HashMap e iteradores .filter/.map/.collect." />

          {/* CAP 13 */}
          <h2 id="traits-genericos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-orange-600 shrink-0" /> 13. Traits básicos y genéricos &lt;T&gt;
          </h2>
          <p>
            <strong>Introducción:</strong> Los <strong>Traits</strong> equivalen a interfaces: definen capacidades que cualquier struct puede adoptar (como <code>Debug</code>, <code>Clone</code> o tu propio trait <code>Resumible</code>), y permiten escribir funciones genéricas limpias.
          </p>
          <CodeBlock
            code={`trait Resumible {
    fn resumen(&self) -> String;
}

struct Nota { titulo: String }
impl Resumible for Nota {
    fn resumen(&self) -> String {
        format!("Nota: {}", self.titulo)
    }
}

fn imprimir_resumen<T: Resumible>(item: &T) {
    println!("{}", item.resumen());
}

fn main() {
    let n = Nota { titulo: String::from("Aprender Traits") };
    imprimir_resumen(&n);
}`}
            language="rust"
            title="traits_y_genericos.rs"
            output="Nota: Aprender Traits"
          />

          <QuickCheckQuiz
            question="¿Qué significa la restricción <T: PartialOrd> en una función genérica de Rust?"
            options={[
              "T puede ser cualquier cosa aunque no pueda compararse",
              "Acepta únicamente tipos T que implementen el trait PartialOrd (comparables con > y <)",
              "Solo acepta enteros i32",
              "Convierte T a String"
            ]}
            correctIndex={1}
            explanation="Los trait bounds exigen solo la capacidad concreta necesaria para la función manteniendo verificación estática completa."
          />

          <MistakeCard
            title="Intentar comparar o imprimir un tipo genérico T sin exigir el trait necesario"
            language="rust"
            wrongCode={`fn mostrar<T>(x: T) {
    println!("{:?}", x);  // Falta : std::fmt::Debug
}`}
            errorText="error[E0277]: 'T' doesn't implement 'Debug'"
            fixedCode={`fn mostrar<T: std::fmt::Debug>(x: T) {
    println!("{:?}", x);
}`}
            explanation="En Rust cada función genérica declara explícitamente qué capacidades exige al tipo T."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Implementa #[derive(Debug, Clone, PartialEq)] en un struct Config { puerto: u16 } y compara dos copias."
            ]}
            solutionCode={`#[derive(Debug, Clone, PartialEq)]
struct Config { puerto: u16 }

fn main() {
    let a = Config { puerto: 8080 };
    let b = a.clone();
    println!("¿Iguales?: {}", a == b);
}`}
            language="rust"
            solutionOutput="¿Iguales?: true"
            solutionExplanation="derive genera automáticamente las implementaciones estándar ahorrando código repetitivo."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-13" accentColor="orange" objective="Defines contratos compartidos mediante Traits y funciones genéricas con trait bounds." />

          {/* CAP 14 */}
          <h2 id="modulos-testing-concurrencia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600 shrink-0" /> 14. Módulos, crates, testing #[test] e hilos
          </h2>
          <p>
            <strong>Introducción:</strong> Rust incluye pruebas unitarias integradas en el propio lenguaje (<code>cargo test</code>), privacidad explícita con <code>pub</code> en módulos e hilos concurrentes verificados en compilación (<em>Fearless Concurrency</em>).
          </p>
          <CodeBlock
            code={`mod finanzas {
    pub fn con_iva(monto: f64) -> f64 { monto * 1.21 }
}

fn main() {
    println!("Total: {}", finanzas::con_iva(100.0));
}

#[cfg(test)]
mod tests {
    use super::finanzas;
    #[test]
    fn prueba_iva() {
        assert_eq!(finanzas::con_iva(100.0), 121.0);
    }
}`}
            language="rust"
            title="modulos_y_test.rs"
            output="test tests::prueba_iva ... ok"
          />
          <CodeBlock
            code={`// Hilo paralelo sencillo comunicándose por canal (sin memoria compartida peligrosa):
use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    thread::spawn(move || {
        tx.send("Trabajo completado en hilo").unwrap();
    });
    println!("{}", rx.recv().unwrap());
}`}
            language="rust"
            title="hilos_con_canal.rs"
            output="Trabajo completado en hilo"
          />

          <MistakeCard
            title="Olvidar 'pub' en una función dentro de un módulo mod"
            language="rust"
            wrongCode={`mod util { fn saludar() {} }
fn main() { util::saludar(); }  // Privado por defecto`}
            errorText="error[E0603]: function 'saludar' is private"
            fixedCode={`mod util { pub fn saludar() {} }`}
            explanation="En Rust todo ítem dentro de un módulo es privado por defecto; marca pub lo que deba ser público."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Agrega un bloque #[test] a uno de tus programas Cargo y ejecútalo con cargo test en terminal."
            ]}
            solutionCode={`#[test]
fn suma_basica() {
    assert_eq!(2 + 3, 5);
}`}
            language="rust"
            solutionExplanation="cargo test compila y corre automáticamente todas las funciones anotadas con #[test]."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-14" accentColor="orange" objective="Organizas código en módulos pub, escribes pruebas #[test] y lanzas hilos seguros." />

          {/* NIVEL 4 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema Rust</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 proyectos Rust funcionales: CLIs, servidores Axum, WebAssembly y PyO3.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-rust" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-orange-600 shrink-0" /> 15. Ecosistema Rust: CLI, Web Axum, Wasm y PyO3
          </h2>
          <p>
            <strong>Introducción:</strong> Con estas bases ya entiendes el núcleo de Rust. Descubre los cuatro sectores donde hoy brilla con fuerza:
          </p>

          <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-orange-200 bg-orange-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Herramientas CLI</h3>
              <p className="text-sm text-slate-700 mb-3">Binarios únicos rapidísimos para terminal sin instalar runtimes.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Clap", "Serde", "Anyhow"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-orange-200 text-xs font-bold text-orange-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Backend Web Asíncrono</h3>
              <p className="text-sm text-slate-700 mb-3">APIs con consumo mínimo de memoria y altísima concurrencia.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Tokio", "Axum", "SQLx"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Acelerador Python / JS</h3>
              <p className="text-sm text-slate-700 mb-3">Módulos críticos en Rust usados directo desde Python o Node.js.</p>
              <div className="flex flex-wrap gap-1.5">
                {["PyO3", "NAPI-RS", "WebAssembly"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Sistemas y Embedded</h3>
              <p className="text-sm text-slate-700 mb-3">Microcontroladores, controladores y apps de escritorio seguras.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Tauri", "Embassy", "No-std"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-blue-800">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <MistakeCard
            title="Empezar directo con async Tokio o traits complejos antes de dominar Ownership básico"
            language="rust"
            wrongCode={`// Saltar a Tokio multi-hilo + lifetimes antes de manejar Result, &str y Structs`}
            errorText="Bloqueo rápido con errores del compilador sobre Send + 'static."
            fixedCode={`// Construye primero 3 herramientas de terminal (Capítulos 1–14 + Proyectos)`}
            explanation="Cuando dominas &str, Result y Borrowing en programas síncronos, Tokio y Axum encajan solos."
          />
          <CodeBlock
            code={`// Así de limpio luce un endpoint mínimo con Axum (crate web líder en Rust):
// async fn saludar() -> &'static str { "API Rust activa" }`}
            language="rust"
            title="axum_vista_rapida.rs"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Revisa tus proyectos futuros en Rust: ¿prefieres construir primero una CLI con Clap o un servidor JSON con Axum?"
            ]}
            solutionCode={`// Ejemplo de Cargo.toml para añadir dependencias reales rápido:
// cargo add serde --features derive
// cargo add clap --features derive`}
            language="bash"
            solutionExplanation="cargo add modifica automáticamente Cargo.toml por ti."
          />

          <ChapterCompleteButton guideSlug="rust-seguridad" chapterId="rs-15" accentColor="orange" objective="Conoces las áreas de aplicación del ecosistema Rust actual." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-orange-600 shrink-0" /> 6 Proyectos Prácticos en Rust
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Conversor de temperaturas CLI</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`fn c_a_f(c: f64) -> f64 { (c * 9.0 / 5.0) + 32.0 }
fn main() {
    let celsius = 24.0;
    println!("{}°C = {:.1}°F", celsius, c_a_f(celsius));
}`}
              language="rust"
              title="proyecto_1_conversor.rs"
              output="24°C = 75.2°F"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Contador de palabras y líneas en archivo</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`use std::fs;
fn analizar_texto(ruta: &str) -> Result<(), std::io::Error> {
    let contenido = fs::read_to_string(ruta)?;
    let palabras = contenido.split_whitespace().count();
    let lineas = contenido.lines().count();
    println!("Líneas: {}, Palabras: {}", lineas, palabras);
    Ok(())
}
fn main() { let _ = analizar_texto("README.md"); }`}
              language="rust"
              title="proyecto_2_contador_wc.rs"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Gestor de tareas en memoria con Struct + Vec</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`struct Tarea { titulo: String, hecha: bool }
fn main() {
    let mut tareas = vec![
        Tarea { titulo: String::from("Instalar Cargo"), hecha: true },
        Tarea { titulo: String::from("Practicar Borrowing"), hecha: false },
    ];
    for t in &tareas {
        println!("[{}] {}", if t.hecha { "x" } else { " " }, t.titulo);
    }
    tareas[1].hecha = true;
}`}
              language="rust"
              title="proyecto_3_tareas.rs"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Calculadora de expresiones con Enum + Match</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`enum Operacion { Sumar(f64, f64), Dividir(f64, f64) }
fn calcular(op: Operacion) -> Result<f64, &'static str> {
    match op {
        Operacion::Sumar(a, b) => Ok(a + b),
        Operacion::Dividir(_, b) if b == 0.0 => Err("División por cero"),
        Operacion::Dividir(a, b) => Ok(a / b),
    }
}
fn main() { println!("{:?}", calcular(Operacion::Sumar(4.0, 5.5))); }`}
              language="rust"
              title="proyecto_4_calculadora_enum.rs"
              output="Ok(9.5)"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Buscador estilo mini-grep con Slices</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`fn buscar_lineas<'a>(patron: &str, contenido: &'a str) -> Vec<&'a str> {
    contenido.lines().filter(|l| l.contains(patron)).collect()
}
fn main() {
    let doc = "Rust es veloz\nPython es claro\nRust es seguro";
    println!("Coincidencias: {:?}", buscar_lineas("Rust", doc));
}`}
              language="rust"
              title="proyecto_5_minigrep.rs"
              output='Coincidencias: ["Rust es veloz", "Rust es seguro"]'
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Analizador simple de logs con HashMap</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`use std::collections::HashMap;
fn main() {
    let logs = ["INFO ok", "ERROR db", "INFO hit", "ERROR timeout"];
    let mut resumen = HashMap::new();
    for linea in logs {
        let nivel = linea.split_whitespace().next().unwrap_or("UNKNOWN");
        *resumen.entry(nivel).or_insert(0) += 1;
    }
    println!("{:?}", resumen);
}`}
              language="rust"
              title="proyecto_6_analizador_logs.rs"
              output='{"INFO": 2, "ERROR": 2}'
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-orange-600 shrink-0" /> Glosario Técnico de Rust (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-orange-600 shrink-0" /> Preguntas Frecuentes sobre Rust
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-orange-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://doc.rust-lang.org/book/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">The Rust Programming Language (El Libro Oficial) <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://doc.rust-lang.org/rust-by-example/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Rust by Example <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://play.rust-lang.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Rust Playground Online <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Serializando structs de Rust a JSON con Serde?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="rust-seguridad" />

          <div className="bg-orange-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Compara Rust con Go y Python para Elegir la Mejor Herramienta
              </h2>
              <p className="text-orange-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Explora nuestra guía de Go (Golang) para microservicios en la nube o Python para acelerar herramientas con PyO3.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/go-microservicios" className="no-underline bg-white text-orange-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-50 transition-all shadow-lg flex items-center gap-2">
                  Go desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/python-moderno" className="no-underline bg-orange-700 text-white border border-orange-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-orange-800 transition-all shadow-lg flex items-center gap-2">
                  Python desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
