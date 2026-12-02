import Link from 'next/link';
import Image from 'next/image';
import {
  Settings, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Terminal, Cpu, Search,
  HelpCircle, ArrowRight, Shield, Zap, Layers, Wrench, Lock, Activity, Code
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Rust para Sistemas: Seguridad de Memoria, Concurrencia y Rendimiento (2026)",
  description: "Manual completo de Rust en 12 capítulos: Ownership, Borrowing, Lifetimes, manejo de errores, concurrencia segura, WebAssembly, Axum/Tokio y Rust embebido.",
  openGraph: {
    title: "Rust para Sistemas: Seguridad de Memoria, Concurrencia y Rendimiento (2026)",
    description: "Domina el modelo de memoria sin recolector de basura, los patrones de concurrencia sin carreras de datos y el ecosistema moderno de Rust.",
    url: "https://aldiadetodo.com/guias/rust-seguridad",
    type: "article",
    images: [{ url: '/images/guias/rust.png' }]
  },
  alternates: { canonical: '/guias/rust-seguridad' },
};

export default function GuiaRust() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Rust para Sistemas: Seguridad de Memoria, Concurrencia y Rendimiento (2026)',
    description: 'Manual completo de Rust sobre Ownership, Borrowing, Lifetimes, unsafe auditable, concurrencia, errores, Cargo, WebAssembly, criptografía, Tokio/Axum y no_std.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-26',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/rust-seguridad',
  };

  const chapters = [
    { id: "01", label: "Ownership: Memoria sin GC", href: "#ownership" },
    { id: "02", label: "Borrowing: Referencias & Reglas", href: "#borrowing" },
    { id: "03", label: "Lifetimes: Ciclo de Vida", href: "#lifetimes" },
    { id: "04", label: "Safe vs Unsafe Auditable", href: "#security" },
    { id: "05", label: "Concurrencia Segura: Send/Sync", href: "#concurrency" },
    { id: "06", label: "Errores: Result & Option", href: "#errors" },
    { id: "07", label: "Cargo, Crates & Workspaces", href: "#ecosystem" },
    { id: "08", label: "WebAssembly & WASI", href: "#wasm" },
    { id: "09", label: "Criptografía Defensiva", href: "#crypto" },
    { id: "10", label: "Cloud Native: Tokio & Axum", href: "#cloud" },
    { id: "11", label: "Embedded: Rust no_std", href: "#embedded" },
    { id: "12", label: "Criterio: Rust vs C++ vs Go", href: "#memory-safety" },
  ];

  const faqs = [
    {
      q: "¿Por qué la curva de aprendizaje de Rust se siente empinada al principio?",
      a: "Porque otros lenguajes permiten postergar decisiones sobre quién posee un dato en memoria, si puede ser nulo o si dos hilos lo mutan a la vez. Rust exige resolver esas invariantes antes de compilar. Tras las primeras semanas, gran parte de los fallos que antes requerían horas de depuración en producción desaparecen en fase de diseño."
    },
    {
      q: "¿Cuándo está justificado usar un bloque unsafe?",
      a: "Únicamente cuando interactúas con interfaces externas (FFI de C), drivers de hardware, primitivas de concurrencia de bajo nivel o estructuras auto-referenciadas donde puedes demostrar manualmente la invariante de seguridad. Debe encapsularse en módulos pequeños detrás de una API segura con comentarios // SAFETY documentando cada supuesto."
    },
    {
      q: "¿Rust reemplaza por completo a C y C++?",
      a: "No a corto plazo, porque existen miles de millones de líneas heredadas en C y C++ en kernels, motores gráficos y sistemas embebidos. Sin embargo, para módulos nuevos en infraestructura crítica (componentes de Linux, Windows, parsers, proxies y criptografía), Rust se consolida como la opción recomendada para reducir vulnerabilidades de memoria."
    },
    {
      q: "¿Qué papel cumplen Cargo y Cargo.lock en equipos de producción?",
      a: "Cargo unifica gestión de dependencias, compilación, pruebas, benchmarks y generación de documentación. En binarios y servicios, versionar Cargo.lock garantiza compilaciones reproducibles con las versiones exactas probadas en CI."
    },
    {
      q: "¿Cuándo conviene elegir Vec, Box, Rc o Arc?",
      a: "Usa propiedad directa y referencias (&T) por defecto. Usa Box<T> para tamaño dinámico conocido en tiempo de compilación o tipos recursivos; Rc<T> para múltiples dueños en un único hilo; y Arc<T> cuando varios hilos necesitan lectura compartida (combinado con Mutex o RwLock si hace falta mutar)."
    },
    {
      q: "¿Qué framework web es más recomendable en Rust hoy?",
      a: "Axum, mantenido dentro del ecosistema Tokio, destaca por su ergonomía basada en extractores tipados, ausencia de macros complejas y compatibilidad directa con middleware Tower. Actix-web sigue siendo una alternativa madura y muy rápida."
    },
    {
      q: "¿Cómo evitar pelearse con lifetimes explícitos en todo el código?",
      a: "En muchas funciones de aplicación conviene aceptar datos propios (String, Vec<T>) o usar referencias simples donde aplica la elisión automática del compilador. Reserva las anotaciones de lifetime explícitas ('a) para structs y analizadores de alto rendimiento que necesitan trabajar sin copiar buffers."
    },
    {
      q: "¿Vale la pena usar Rust para servicios CRUD convencionales?",
      a: "Depende del equipo. Si ya dominan Go, TypeScript o Python y la latencia no es el cuello de botella, la velocidad de iteración suele pesar más. Rust brilla cuando necesitas latencias P99 estables sin pausas de Garbage Collector, bajo consumo de RAM o procesamiento intensivo de red y datos."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-orange-50 to-white py-24 border-b border-orange-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-700 hover:text-orange-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-orange-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-orange-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-orange-200 rotate-6 border-4 border-white">
              <Settings className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Rust <span className="text-orange-600">para Sistemas</span> &amp; Seguridad
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Cpu className="w-4 h-4 text-orange-500" /> Guía de Sistemas (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-orange-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Rust para Sistemas" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/rust.png" alt="Rust para Sistemas" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-orange-500 pl-8 bg-orange-50 py-8 rounded-r-3xl pr-6">
            En Rust, el compilador funciona como un verificador de contratos de memoria: rechaza en tiempo de compilación las referencias colgantes, los dobles frees y las carreras de datos antes de que el binario llegue a producción.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Durante décadas, construir software de alto rendimiento obligó a elegir entre dos extremos: control manual de memoria en C/C++ (asumiendo vulnerabilidades críticas ante el menor descuido) o lenguajes con recolector de basura (asumiendo mayor consumo de memoria y pausas variables de latencia). Rust ofrece un tercer camino basado en reglas estáticas de propiedad y préstamo. En este manual recorremos los 12 pilares que necesita un ingeniero para pasar de la sintaxis básica a diseñar servicios, módulos WebAssembly y componentes embebidos robustos.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-orange-400" /> Currículo Completo de Rust (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-orange-500/30">
                    <span className="w-8 h-8 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-orange-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="ownership" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-orange-600" /> 1. Ownership: Gestión de Memoria sin Recolector de Basura
          </h2>
          <p>
            Todo valor alojado en el heap (como un <code>String</code> o un <code>{'Vec<u8>'}</code>) tiene exactamente un propietario único. Cuando esa variable sale de su ámbito (scope), Rust inserta automáticamente la llamada a <code>drop</code> para liberar esa memoria de manera determinista, siguiendo el principio RAII sin necesidad de un Garbage Collector corriendo en segundo plano.
          </p>
          <p>
            El error más común al iniciar es confundir copia superficial con transferencia de propiedad (<strong>move</strong>). Si asignas una variable que posee memoria en el heap a otra variable, el primer identificador queda invalidado en tiempo de compilación para impedir que ambos intenten liberar el mismo bloque de memoria al terminar la función. Cuando realmente necesitas pasar datos sin ceder propiedad, lo idiomatico es prestar una referencia o clonar solo cuando el coste esté justificado.
          </p>
          <pre><code>{`// ❌ Mal: transferir propiedad sin querer e intentar reutilizar la variable original
fn imprimir_mal() {
    let reporte = String::from("Auditoría Q4");
    archivar(reporte);
    // println!("{}", reporte); // Error de compilación: value borrowed here after move
}

// ✅ Bien: prestar una referencia inmutable (&str) sin copiar memoria del heap
fn archivar_ref(texto: &str) {
    println!("Archivando: {}", texto);
}

fn imprimir_bien() {
    let reporte = String::from("Auditoría Q4");
    archivar_ref(&reporte);
    println!("Todavía disponible: {}", reporte); // Sigue siendo válida
}`}</code></pre>

          <h2 id="borrowing" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-orange-600" /> 2. Borrowing: Reglas de Referencias Mutables e Inmutables
          </h2>
          <p>
            Prestar valores mediante referencias evita copias costosas, pero requiere disciplina para que nadie modifique una estructura mientras otra parte del programa la está leyendo (por ejemplo, invalidando iteradores al redimensionar un vector). El <strong>Borrow Checker</strong> aplica la regla exclusiva de lector-escritor en tiempo de compilación:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Múltiples lectores simultáneos:</strong> puedes crear tantas referencias inmutables (<code>&amp;T</code>) como necesites al mismo tiempo.</li>
            <li><strong>Un único escritor exclusivo:</strong> solo puede existir una referencia mutable (<code>&amp;mut T</code>) activa en un instante dado, sin ningún lector coexistiendo con ella.</li>
            <li><strong>Non-Lexical Lifetimes (NLL):</strong> el préstamo termina en el último uso real de la referencia, no necesariamente al cerrar las llaves del bloque, lo que hace el código moderno mucho más ergonómico.</li>
          </ul>
          <pre><code>{`fn ajustar_precios(precios: &mut [f64], factor: f64) {
    for p in precios.iter_mut() {
        *p = (*p * factor * 100.0).round() / 100.0;
    }
}

fn main() {
    let mut carrito = vec![19.90, 45.00, 12.50];
    let resumen_inicial = &carrito[0];
    println!("Primer ítem antes: {}", resumen_inicial);
    // Aquí termina el último uso de resumen_inicial; el compilador libera el préstamo

    ajustar_precios(&mut carrito, 1.18);
    println!("Totales con impuesto: {:?}", carrito);
}`}</code></pre>

          <h2 id="lifetimes" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-orange-600" /> 3. Lifetimes: Ciclo de Vida Explícito y Elisión
          </h2>
          <p>
            Un lifetime no cambia cuánto vive un valor; describe la relación entre la duración de las referencias de entrada y la referencia devuelta por una función o guardada dentro de una estructura. En la mayoría de funciones sencillas no necesitas escribirlos porque Rust aplica reglas de <strong>elisión de lifetimes</strong>.
          </p>
          <p>
            Sin embargo, cuando una función recibe dos referencias (<code>&amp;str</code>) y devuelve otra referencia, el compilador no adivina de cuál de las dos entradas depende el resultado. Ahí anotas un parámetro genérico como <code>{'\'a'}</code> para garantizar que el slice devuelto nunca sobreviva a los buffers originales.
          </p>
          <pre><code>{`// La referencia devuelta vivirá al menos mientras vivan ambos slices de entrada
fn clave_mas_larga<'a>(primera: &'a str, segunda: &'a str) -> &'a str {
    if primera.len() >= segunda.len() { primera } else { segunda }
}

// Struct que toma prestados segmentos de un log sin clonar strings
struct LineaLog<'a> {
    nivel: &'a str,
    mensaje: &'a str,
}

fn parsear_linea(raw: &str) -> Option<LineaLog<'_>> {
    let (nivel, mensaje) = raw.split_once(':')?;
    Some(LineaLog { nivel: nivel.trim(), mensaje: mensaje.trim() })
}`}</code></pre>

          <h2 id="security" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-orange-600" /> 4. Safe vs Unsafe: Fronteras Auditables e Invariantes
          </h2>
          <p>
            La existencia de la palabra clave <code>unsafe</code> no invalida las garantías de Rust; al contrario, acota exactamente dónde un auditor debe concentrar su atención. Dentro de un bloque <code>unsafe</code> solo se habilitan cinco capacidades concretas: desreferenciar punteros crudos, llamar funciones <code>unsafe</code> (como FFI de C), acceder a variables estáticas mutables, implementar traits <code>unsafe</code> y leer campos de <code>union</code>. Todo lo demás —incluidas las reglas del Borrow Checker— sigue activo.
          </p>
          <p>
            La regla de arquitectura profesional es clara: nunca expongas un bloque <code>unsafe</code> directamente al resto de la aplicación. Envuélvelo en una función segura que verifique primero rangos, alineamiento y nulidad, y documenta la justificación con comentarios <code>// SAFETY:</code> antes de cada llamada crítica.
          </p>

          <h2 id="concurrency" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-orange-600" /> 5. Concurrencia Segura: Send, Sync, Arc y Canales
          </h2>
          <p>
            Las condiciones de carrera ocurren cuando dos hilos acceden simultáneamente a la misma dirección de memoria y al menos uno escribe sin sincronización. Rust convierte ese problema de ejecución en un error de compilación usando dos marker traits automáticos: <code>Send</code> (un tipo puede moverse entre hilos) y <code>Sync</code> (una referencia inmutable <code>&amp;T</code> puede compartirse entre hilos).
          </p>
          <p>
            Por ejemplo, intentar pasar un <code>{'Rc<T>'}</code> a otro hilo falla al compilar porque su contador de referencias no es atómico. Para estado compartido multihilo se utiliza <code>{'Arc<Mutex<T>>'}</code>, o mejor aún, paso de mensajes mediante canales <code>mpsc</code> donde cada trabajador procesa eventos sin compartir memoria mutable.
          </p>
          <pre><code>{`use std::sync::{Arc, Mutex};
use std::thread;

fn contar_tareas_en_paralelo() -> usize {
    let contador = Arc::new(Mutex::new(0usize));
    let mut handles = Vec::new();

    for _ in 0..4 {
        let ref_compartida = Arc::clone(&contador);
        handles.push(thread::spawn(move || {
            let mut valor = ref_compartida.lock().expect("mutex envenenado");
            *valor += 1;
        }));
    }

    for h in handles {
        h.join().expect("falló hilo trabajador");
    }

    *contador.lock().unwrap()
}`}</code></pre>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Dueños</th>
                  <th>Multihilo</th>
                  <th>Mutabilidad interior</th>
                  <th>Uso recomendado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>{'Box<T>'}</code></td>
                  <td>Único</td>
                  <td>Sí (si T es Send)</td>
                  <td>No (requiere &amp;mut)</td>
                  <td>Alojar en heap o tipos recursivos</td>
                </tr>
                <tr>
                  <td><code>{'Rc<T>'}</code></td>
                  <td>Múltiples</td>
                  <td>No</td>
                  <td>Con <code>{'RefCell<T>'}</code></td>
                  <td>Grafos o árboles en un solo hilo</td>
                </tr>
                <tr>
                  <td><code>{'Arc<T>'}</code></td>
                  <td>Múltiples</td>
                  <td>Sí (atómico)</td>
                  <td>Con <code>{'Mutex<T>'}</code> o <code>{'RwLock<T>'}</code></td>
                  <td>Configuración o cachés compartidas entre hilos</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="errors" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-orange-600" /> 6. Manejo de Errores: Option, Result, thiserror y anyhow
          </h2>
          <p>
            Rust prescinde de excepciones implícitas y referencias <code>null</code>. La ausencia de valor se modela con <code>{'Option<T>'}</code> y los fallos recuperables con <code>{'Result<T, E>'}</code>. El operador <code>?</code> propaga el error hacia el llamador realizando conversiones automáticas mediante el trait <code>From</code>, lo que mantiene el flujo principal limpio sin ocultar rutas de fallo.
          </p>
          <p>
            En producción conviene separar dos niveles: cuando escribes una librería reutilizable, define enums tipados con <code>thiserror</code> para que quien la consuma pueda reaccionar a cada error específico; cuando escribes un binario o CLI, <code>anyhow</code> facilita agregar contexto humano (<code>.context(...)</code>) a la cadena causal.
          </p>
          <pre><code>{`use std::fs;
use std::io;

#[derive(Debug)]
enum ErrorConfig {
    Lectura(io::Error),
    PuertoInvalido(String),
}

impl From<io::Error> for ErrorConfig {
    fn from(err: io::Error) -> Self { Self::Lectura(err) }
}

// ❌ Mal en producción: .unwrap() detiene el servidor entero si falta el archivo
// let raw = fs::read_to_string("puerto.txt").unwrap();

// ✅ Bien: propagar errores tipados con ? y match en el borde de la aplicación
fn leer_puerto(ruta: &str) -> Result<u16, ErrorConfig> {
    let raw = fs::read_to_string(ruta)?;
    let limpio = raw.trim();
    limpio.parse::<u16>().map_err(|_| ErrorConfig::PuertoInvalido(limpio.to_string()))
}`}</code></pre>

          <h2 id="ecosystem" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600" /> 7. Cargo, Crates, Workspaces y Herramientas de Calidad
          </h2>
          <p>
            Cargo integra en un único CLI la gestión de dependencias (<code>crates.io</code>), perfiles de compilación (<code>dev</code> vs <code>release</code>), ejecución de tests unitarios y de integración, y generación de documentación ejecutable. En proyectos medianos o grandes, estructurar el código mediante <strong>Workspaces</strong> permite compartir un único <code>Cargo.lock</code> y dividir dominio, infraestructura y binarios en crates separados para acelerar compilaciones incrementales.
          </p>
          <p>
            Acompaña siempre el flujo con <code>cargo clippy -- -D warnings</code> en integración continua (para detectar anti-patrones de rendimiento o asignaciones evitables), <code>cargo fmt --check</code> y <code>cargo audit</code> para revisar vulnerabilidades conocidas en dependencias transitivas.
          </p>

          <h2 id="wasm" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-orange-600" /> 8. WebAssembly (Wasm) y WASI en Navegador y Servidor
          </h2>
          <p>
            Gracias a que Rust no arrastra un runtime pesado ni un recolector de basura, los binarios compilados hacia <code>wasm32-unknown-unknown</code> suelen ocupar decenas o pocos cientos de kilobytes tras optimización con <code>wasm-opt</code>. Esto lo hace especialmente útil en tareas intensivas del navegador como procesamiento de audio/imagen, validación criptográfica local, editores vectoriales o motores de simulación.
          </p>
          <p>
            Fuera del navegador, la especificación <strong>WASI</strong> (WebAssembly System Interface) permite ejecutar módulos Rust aislados en sandboxes con capacidades explícitas de red y disco dentro de runtimes ligeros en edge computing y plugins extensibles sin exponer el sistema operativo anfitrión.
          </p>

          <h2 id="crypto" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-orange-600" /> 9. Criptografía Defensiva y Tiempo Constante
          </h2>
          <p>
            El rendimiento determinista y la ausencia de mutaciones implícitas vuelven a Rust una alternativa sólida frente a C para librerías criptográficas y TLS (como <code>rustls</code> o la colección RustCrypto). Sin embargo, escribir seguridad criptográfica va más allá de evitar desbordamientos de búfer: las comparaciones simples de slices (<code>a == b</code>) suelen cortocircuitar en el primer byte diferente, filtrando información mediante <strong>ataques de temporización</strong>.
          </p>
          <p>
            Al verificar tokens HMAC, firmas o hashes en servidor, utiliza crates auditados como <code>subtle</code> (comparación en tiempo constante) y borra secretos sensibles al salir de ámbito con <code>zeroize</code> para evitar que permanezcan en páginas de memoria reutilizadas o volcados de núcleo.
          </p>

          <h2 id="cloud" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-orange-600" /> 10. Backend Cloud Native con Tokio y Axum
          </h2>
          <p>
            Para I/O de red concurrente (APIs HTTP, proxies inversos, WebSockets o colas de eventos), el estándar de facto en Rust es la asincronía cooperativa impulsada por <strong>Tokio</strong> junto al framework web <strong>Axum</strong>. A diferencia de modelos donde cada promesa reserva memoria en el heap inmediatamente, los <code>Future</code> de Rust son perezosos: no hacen trabajo hasta que el ejecutor los consulta, compilándose en máquinas de estados eficientes.
          </p>
          <p>
            Una regla crítica al trabajar con Tokio es no ejecutar operaciones bloqueantes de CPU larga o lecturas de disco síncronas directamente sobre los hilos del runtime asíncrono; para eso existen <code>tokio::task::spawn_blocking</code> o colas dedicadas, preservando la latencia de respuesta del servidor bajo carga alta.
          </p>
          <pre><code>{`use axum::{extract::State, routing::get, Json, Router};
use serde::Serialize;
use std::sync::Arc;

#[derive(Clone)]
struct AppState {
    version: Arc<String>,
}

#[derive(Serialize)]
struct EstadoSalud {
    status: &'static str,
    version: String,
}

async fn health(State(state): State<AppState>) -> Json<EstadoSalud> {
    Json(EstadoSalud {
        status: "ok",
        version: state.version.as_ref().clone(),
    })
}

pub fn construir_router() -> Router {
    let estado = AppState { version: Arc::new("1.4.0".to_string()) };
    Router::new().route("/health", get(health)).with_state(estado)
}`}</code></pre>

          <h2 id="embedded" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-orange-600" /> 11. Rust Embebido (no_std) en Hardware Crítico
          </h2>
          <p>
            Microcontroladores ARM Cortex-M o RISC-V carecen a menudo de sistema operativo y de asignador dinámico de memoria. Mediante el atributo <code>#![no_std]</code>, Rust desactiva la librería estándar dependiente del sistema operativo y trabaja solo con <code>core</code>, permitiendo tipar registros de periféricos en tiempo de compilación.
          </p>
          <p>
            Gracias al ecosistema <strong>embedded-hal</strong> y frameworks como <strong>Embassy</strong> (asincronía bare-metal sin heap), el sistema de tipos impide errores hardware clásicos como intentar usar un pin GPIO configurado como entrada para emitir una señal PWM, validando la configuración eléctrica lógica en el compilador.
          </p>

          <h2 id="memory-safety" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-orange-600" /> 12. Seguridad de Memoria en Producción: Cuándo Elegir Rust
          </h2>
          <p>
            La ingeniería madura no adopta un lenguaje por moda, sino por adecuación al problema. Rust exige inversión inicial en diseño de tipos, modelado de propiedad y tiempos de compilación más largos que los de un lenguaje dinámico. A cambio, reduce drásticamente el coste de operación, los fallos silenciosos en producción y la superficie de vulnerabilidades de memoria.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Criterio</th>
                  <th>Rust</th>
                  <th>C / C++</th>
                  <th>Go</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Seguridad de memoria</td>
                  <td>Garantizada en compilación (salvo <code>unsafe</code>)</td>
                  <td>Manual; depende de disciplina y sanitizers</td>
                  <td>Segura mediante Garbage Collector</td>
                </tr>
                <tr>
                  <td>Latencia P99</td>
                  <td>Predecible sin pausas de GC</td>
                  <td>Predecible sin GC</td>
                  <td>Muy baja, con pausas breves de GC</td>
                </tr>
                <tr>
                  <td>Curva y velocidad inicial</td>
                  <td>Moderada-alta al inicio; refactors seguros</td>
                  <td>Alta complejidad en tooling y UB</td>
                  <td>Muy rápida adopción en equipos grandes</td>
                </tr>
                <tr>
                  <td>Casos ideales</td>
                  <td>Motores, parsers, CLI críticos, Wasm, red/seguridad</td>
                  <td>Legado existente, kernels, DSP/motores gráficos</td>
                  <td>Microservicios cloud, proxies, APIs y DevOps</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-orange-600" /> Preguntas Frecuentes sobre Ingeniería en Rust
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-orange-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://doc.rust-lang.org/book/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">The Rust Programming Language (Documentación oficial)</a></li>
              <li><a href="https://doc.rust-lang.org/nomicon/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">The Rustonomicon – Invariantes de Unsafe y Memoria</a></li>
              <li><a href="https://tokio.rs/tokio/tutorial" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Tokio Tutorial – Programación Asíncrona en Rust</a></li>
              <li><a href="https://docs.rust-embedded.org/book/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">The Embedded Rust Book (no_std)</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Valida payloads de tus APIs construidas en Axum o Serde:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="rust-seguridad" />

          <div className="bg-orange-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Construye sistemas confiables desde el compilador
              </h2>
              <p className="text-orange-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Complementa este recorrido revisando nuestras guías de microservicios en Go, SQL avanzado y seguridad para desarrolladores.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-orange-600 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-50 transition-all shadow-xl flex items-center gap-3">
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
