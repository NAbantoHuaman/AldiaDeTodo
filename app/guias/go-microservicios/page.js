import Link from 'next/link';
import Image from 'next/image';
import {
  Globe, ChevronLeft, BookOpen, Code, Layers, Cpu, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Server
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
  title: "Go (Golang) desde Cero: Guía Completa de Backend, Concurrencia y APIs (2026)",
  description: "Aprende Go desde cero paso a paso en 15 capítulos: go mod, variables :=, valores cero, slices, maps, punteros, structs, interfaces, goroutines, channels, net/http, SQL y 6 proyectos reales.",
  openGraph: {
    title: "Go (Golang) desde Cero: Guía Completa de Backend, Concurrencia y APIs (2026)",
    description: "Curso progresivo de Go en 4 niveles con ejercicios resueltos, errores comunes, glosario técnico y 6 proyectos listos para compilar.",
    url: "https://aldiadetodo.com/guias/go-microservicios",
    type: "article",
    images: [{ url: '/images/guias/go.png' }]
  },
  alternates: { canonical: '/guias/go-microservicios' },
};

const chapters = [
  { id: "01", label: "¿Qué es Go y por qué domina cloud y backend?", href: "#que-es-go" },
  { id: "02", label: "Instalación, go mod init y binario único", href: "#instalacion-gomod" },
  { id: "03", label: "Variables, :=, valores cero y tipos básicos", href: "#variables-tipos-go" },
  { id: "04", label: "Condicionales, switch limpio y el bucle for", href: "#control-bucles-go" },
  { id: "05", label: "Funciones, retorno múltiple (val, err) y defer", href: "#funciones-errores-go" },
  { id: "06", label: "Arrays, slices dinámicos y maps con ok", href: "#slices-maps" },
  { id: "07", label: "Punteros & y * explicados sin miedo", href: "#punteros-go" },
  { id: "08", label: "Structs, etiquetas JSON y métodos receptores", href: "#structs-metodos-go" },
  { id: "09", label: "Interfaces implícitas y composición limpia", href: "#interfaces-go" },
  { id: "10", label: "Paquetes, visibilidad Mayúscula y go test", href: "#paquetes-testing-go" },
  { id: "11", label: "Goroutines, channels, select y WaitGroup", href: "#goroutines-channels" },
  { id: "12", label: "Context y timeouts para servicios robustos", href: "#context-timeouts" },
  { id: "13", label: "Tu primer servidor web REST con net/http y JSON", href: "#http-json-go" },
  { id: "14", label: "Bases de datos con database/sql parametrizado", href: "#bases-datos-go" },
  { id: "15", label: "Ecosistema Go: APIs, gRPC, Cloud y CLIs", href: "#ecosistema-go" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos de Go",
    subtitle: "Simplicidad, go mod, variables :=, bucles y manejo explícito de errores",
    chapters: [
      { id: "go-01", num: "01", label: "¿Qué es Go y dónde brilla?", href: "#que-es-go" },
      { id: "go-02", num: "02", label: "Instalar Go y go mod", href: "#instalacion-gomod" },
      { id: "go-03", num: "03", label: "Variables := y valores cero", href: "#variables-tipos-go" },
      { id: "go-04", num: "04", label: "Condicionales y bucle for", href: "#control-bucles-go" },
      { id: "go-05", num: "05", label: "Funciones, error y defer", href: "#funciones-errores-go" },
    ],
  },
  {
    levelNumber: 2,
    title: "Estructuras, Punteros e Interfaces",
    subtitle: "Slices, maps, punteros, structs con JSON, interfaces y testing",
    chapters: [
      { id: "go-06", num: "06", label: "Slices y maps con ok", href: "#slices-maps" },
      { id: "go-07", num: "07", label: "Punteros (& y *)", href: "#punteros-go" },
      { id: "go-08", num: "08", label: "Structs y etiquetas JSON", href: "#structs-metodos-go" },
      { id: "go-09", num: "09", label: "Interfaces implícitas", href: "#interfaces-go" },
      { id: "go-10", num: "10", label: "Paquetes y go test", href: "#paquetes-testing-go" },
    ],
  },
  {
    levelNumber: 3,
    title: "Concurrencia y Servidores Reales",
    subtitle: "Goroutines, canales, Context, net/http y SQL seguro",
    chapters: [
      { id: "go-11", num: "11", label: "Goroutines y channels", href: "#goroutines-channels" },
      { id: "go-12", num: "12", label: "context.WithTimeout", href: "#context-timeouts" },
      { id: "go-13", num: "13", label: "Servidor HTTP + JSON", href: "#http-json-go" },
      { id: "go-14", num: "14", label: "SQL seguro con database/sql", href: "#bases-datos-go" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema Go",
    subtitle: "Microservicios, Docker/K8s, gRPC y herramientas CLI",
    chapters: [
      { id: "go-15", num: "15", label: "Ecosistema Go aplicado", href: "#ecosistema-go" },
    ],
  },
];

const glossaryTerms = [
  { term: "go mod", definition: "Sistema oficial de gestión de módulos y dependencias mediante go.mod y go.sum.", example: "go mod init github.com/user/app" },
  { term: "Declaración corta (:=)", definition: "Atajo dentro de funciones que declara e inicializa una variable deduciendo su tipo.", example: 'nombre := "Elena"' },
  { term: "Valor cero (Zero Value)", definition: "Valor inicial seguro automático si no asignas nada (0 para números, '' para string, false para bool, nil para punteros).", example: "var total int // vale 0, no basura" },
  { term: "Slice ([]T)", definition: "Vista dinámica y flexible sobre un array subyacente; es la lista cotidiana de Go.", example: "nums := []int{1, 2}; nums = append(nums, 3)" },
  { term: "Map (map[K]V)", definition: "Tabla hash clave-valor; devuelve (valor, ok) al leer para saber si la clave existe.", example: 'edad, ok := edades["Ana"]' },
  { term: "Puntero (*T y &)", definition: "Dirección de memoria de un valor: & obtiene la dirección y * accede o apunta al valor original.", example: "func inc(x *int) { *x++ }" },
  { term: "Struct", definition: "Estructura agrupada de campos tipados con soporte directo de etiquetas para JSON o SQL.", example: 'type User struct { Name string `json:"name"` }' },
  { term: "defer", definition: "Programa una llamada (como cerrar archivo o conexión) justo antes de que la función actual retorne.", example: "defer file.Close()" },
  { term: "error explícito", definition: "Go devuelve errores como segundo valor normal en lugar de lanzar excepciones ocultas.", example: "if err != nil { return err }" },
  { term: "Interface implícita", definition: "Cualquier struct que implemente los métodos de una interfaz la cumple automáticamente sin escribir implements.", example: "type Reader interface { Read([]byte) (int, error) }" },
  { term: "Visibilidad exportada", definition: "Si un identificador empieza en MAYÚSCULA es público fuera del paquete; en minúscula es privado.", example: "func CalcularTotal() {} // pública" },
  { term: "Goroutine (go)", definition: "Hilo ligero gestionado por el runtime de Go capaz de escalar a decenas de miles concurrentes.", example: "go procesarTarea()" },
  { term: "Channel (chan)", definition: "Tubería tipada y segura para enviar mensajes sincronizados entre goroutines.", example: "ch <- resultado" },
  { term: "select", definition: "Espera múltiple sobre varios canales o timeouts ejecutando el primero que responda.", example: "select { case msg := <-ch: ... case <-ctx.Done(): ... }" },
  { term: "sync.WaitGroup", definition: "Contador estándar para esperar ordenadamente a que terminen varias goroutines lanzadas.", example: "wg.Add(1); defer wg.Done(); wg.Wait()" },
  { term: "context.Context", definition: "Objeto que viaja entre llamadas HTTP y SQL propagando cancelación y plazos máximos (timeouts).", example: "ctx, cancel := context.WithTimeout(bg, 2*time.Second)" },
  { term: "net/http", definition: "Librería estándar completa de Go lista para montar servidores web y clientes HTTP en producción.", example: 'http.ListenAndServe(":8080", mux)' },
  { term: "gofmt y go test", definition: "Formateador único oficial de código y corredor de pruebas integrado sin configuraciones extra.", example: "go test ./..." }
];

const faqs = [
  {
    q: "¿Por qué Go solo tiene 25 palabras clave y parece tan sencillo?",
    a: "Fue diseñado en Google por Rob Pike, Ken Thompson y Robert Griesemer con el objetivo explícito de que un desarrollador nuevo pueda leer y entender el código de cualquier compañero en minutos, evitando sintaxis mágica oculta."
  },
  {
    q: "¿Tengo que escribir if err != nil todo el tiempo en Go?",
    a: "Sí, es una convención deliberada. Aunque al principio se siente repetitivo, hace imposible ignorar fallos ocultos de red o disco y deja perfectamente visible en el flujo dónde puede fallar una operación."
  },
  {
    q: "¿Cuál es la ventaja de Go frente a Node.js o Python para APIs backend?",
    a: "Compila en segundos a un único archivo binario sin dependencias ni intérpretes, consume muchísima menos memoria RAM y su modelo nativo de goroutines aprovecha todos los núcleos de CPU sin complicaciones."
  },
  {
    q: "¿Necesito frameworks enormes como NestJS o Django cuando programo en Go?",
    a: "Muchos equipos en producción usan exclusivamente la librería estándar net/http (mejorada desde Go 1.22 con enrutado por método HTTP y parámetros /{id}) o routers ligeros como Chi o Gin."
  },
  {
    q: "¿Para qué sirven las mayúsculas iniciales en nombres de campos y funciones?",
    a: "En Go no existen palabras clave public ni private: todo lo que empieza con Mayúscula (ej. Nombre, Sumar) se exporta fuera del paquete (y también es necesario para que encoding/json lo serialice)."
  },
  {
    q: "¿Cuándo debo usar punteros *Struct en métodos receptores?",
    a: "Usa receptor de puntero (u *Usuario) siempre que el método modifique campos del struct o cuando el struct sea grande y no quieras copiarlo en cada llamada."
  },
  {
    q: "¿Las goroutines son lo mismo que threads del sistema operativo?",
    a: "Son muchísimo más ligeras (~2 KB de pila inicial frente a megabytes de un hilo OS); el runtime de Go reparte automáticamente miles de goroutines sobre los núcleos reales disponibles."
  },
  {
    q: "¿Es obligatorio usar Docker con Go?",
    a: "No es obligatorio para aprender ni para correr programas, pero Go genera binarios estáticos perfectos para contenedores Docker minúsculos (de apenas 10–20 MB) y microservicios."
  }
];

export default function GuiaGoCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Go (Golang) desde Cero: Guía Completa de Backend, Concurrencia y APIs (2026)',
    description: 'Guía progresiva de Go en 15 capítulos y 4 niveles: sintaxis limpia, slices, maps, structs, interfaces, goroutines, HTTP JSON y 6 proyectos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/go-microservicios',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-teal-50 to-white py-20 md:py-24 border-b border-teal-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-700 hover:text-teal-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-teal-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-teal-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-teal-200 rotate-3 border-4 border-white">
              <Globe className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Go (Golang) desde Cero: <span className="text-teal-600">Simplicidad, Concurrencia y APIs</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Aprende el lenguaje favorito de servidores modernos, cloud y Docker paso a paso: 15 capítulos progresivos desde variables := y slices hasta structs, interfaces, goroutines, net/http y 6 proyectos reales.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-teal-600" /> 15 capítulos progresivos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-teal-600" /> Librería estándar potente</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-teal-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-teal-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Go (Golang) desde Cero: Guía Completa" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/go.png" alt="Guía completa de Go Golang desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-teal-500 pl-6 bg-teal-50/70 py-6 rounded-r-3xl pr-6">
            Go es casi igual de fácil de leer que Python, compila a un ejecutable único en un parpadeo y trae servidores web, JSON, pruebas y concurrencia nativa incluidos de fábrica sin depender de cien paquetes externos.
          </p>

          <GuideProgressIndex guideSlug="go-microservicios" levels={levels} accentColor="teal" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-teal-50 border border-teal-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-teal-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de Go</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: filosofía, go mod, variables :=, bucles for y errores explícitos.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Globe className="w-8 h-8 text-teal-600 shrink-0" /> 1. ¿Qué es Go y por qué domina cloud y backend?
          </h2>
          <p>
            <strong>Introducción:</strong> Docker, Kubernetes, Terraform y gran parte de la infraestructura backend moderna están escritos en Go gracias a su velocidad de compilación, bajo consumo de RAM y diseño minimalista.
          </p>
          <CodeBlock
            code={`package main

import "fmt"

func main() {
    fmt.Println("Hola desde Go: directo, rápido y compilado.")
}`}
            language="go"
            title="main.go"
            output="Hola desde Go: directo, rápido y compilado."
          />
          <CodeBlock
            code={`// Go incluye formato de código oficial único (gofmt): nadie discute por llaves o espacios`}
            language="bash"
            title="Formateo oficial"
          />

          <MistakeCard
            title="Dejar un import o una variable sin usar en el archivo"
            language="go"
            wrongCode={`import "math"
func main() {
    x := 10
    fmt.Println("Hola")  // Ni math ni x se usaron -> Go bloquea la compilación
}`}
            errorText="imported and not used: 'math' / declared and not used: x"
            fixedCode={`func main() {
    fmt.Println("Hola")
}`}
            explanation="Go considera errores de compilación las importaciones o variables sin usar para mantener archivos siempre limpios."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Observa las 3 partes de todo binario Go: package main, import 'fmt' y func main()."
            ]}
            solutionCode={`package main
import "fmt"
func main() {
    fmt.Println("Listo para aprender Go desde cero")
}`}
            language="go"
            solutionOutput="Listo para aprender Go desde cero"
            solutionExplanation="package main marca un programa ejecutable independiente."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-01" accentColor="teal" objective="Entiendes la filosofía minimalista de Go y la estructura básica de package main." />

          {/* CAP 2 */}
          <h2 id="instalacion-gomod" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600 shrink-0" /> 2. Instalación, go mod init y binario único
          </h2>
          <p>
            <strong>Introducción:</strong> Descarga el instalador desde <em>go.dev/dl</em>, añade la extensión oficial de Go en VS Code e inicializa cualquier carpeta como módulo limpio con <code>go mod init</code>.
          </p>
          <CodeBlock
            code={`mkdir curso-go && cd curso-go
go mod init ejemplo/curso-go
go run main.go`}
            language="bash"
            title="Iniciar módulo y correr"
            output="Hola desde Go: directo, rápido y compilado."
          />
          <CodeBlock
            code={`# Compilar un único archivo binario listo para copiar y ejecutar en cualquier servidor Linux/Windows:
go build -o miapp main.go`}
            language="bash"
            title="Compilar binario estático"
          />

          <MistakeCard
            title="Olvidar go mod init antes de ejecutar go run / go test en carpetas nuevas"
            language="bash"
            wrongCode={`go test ./...  // Falla si falta el archivo go.mod`}
            errorText="go: go.mod file not found in current directory or any parent directory"
            fixedCode={`go mod init mi-proyecto && go test ./...`}
            explanation="Todo proyecto moderno en Go vive dentro de un módulo declarado con go.mod."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Comprueba go version en terminal, crea una carpeta hola-go, ejecuta go mod init hola-go y corre tu primer main.go con go run ."
            ]}
            solutionCode={`go version
mkdir hola-go && cd hola-go && go mod init hola-go && go run .`}
            language="bash"
            solutionExplanation="go run . ejecuta directamente el paquete main del directorio actual."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-02" accentColor="teal" objective="Sabes inicializar módulos go.mod, ejecutar con go run y compilar binarios únicos." />

          {/* CAP 3 */}
          <h2 id="variables-tipos-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-teal-600 shrink-0" /> 3. Variables, :=, valores cero y tipos básicos
          </h2>
          <p>
            <strong>Introducción:</strong> Go no tiene valores aleatorios en variables recién declaradas: toda variable sin valor inicial arranca en su <strong>valor cero seguro</strong>. Dentro de funciones usarás el operador corto <code>:=</code> el 90 % de las veces.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Valor cero automático</th>
                  <th>Ejemplo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>int</code> / <code>float64</code></td>
                  <td><code>0</code> / <code>0.0</code></td>
                  <td><code>edad := 28</code></td>
                </tr>
                <tr>
                  <td><code>string</code></td>
                  <td><code>&quot;&quot;</code> (cadena vacía)</td>
                  <td><code>ciudad := &quot;Quito&quot;</code></td>
                </tr>
                <tr>
                  <td><code>bool</code></td>
                  <td><code>false</code></td>
                  <td><code>var activo bool</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`package main
import "fmt"

func main() {
    nombre := "Carlos"         // Inferido string con :=
    var visitas int            // Arranca en 0 garantizado
    precio := 19.90            // float64
    const tasaIVA = 0.21

    fmt.Printf("%s | Visitas: %d | Total: %.2f\n", nombre, visitas, precio*(1+tasaIVA))
}`}
            language="go"
            title="variables_cero.go"
            output="Carlos | Visitas: 0 | Total: 24.08"
          />
          <CodeBlock
            code={`// Conversión explícita necesaria entre int y float64 en Go:
entero := 5
decimal := float64(entero) + 2.5
fmt.Println("Suma convertida:", decimal)`}
            language="go"
            title="conversion_numerica.go"
            output="Suma convertida: 7.5"
          />

          <MistakeCard
            title="Intentar usar ':=' fuera de funciones o cuando ya declaraste la variable"
            language="go"
            wrongCode={`edad := 20
edad := 21   // Error: ya existe en el mismo bloque`}
            errorText="no new variables on left side of :="
            fixedCode={`edad := 20
edad = 21    // Usa '=' simple para reasignar`}
            explanation="':=' declara e inicializa a la vez; '=' reasigna una variable ya existente."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Declara con ':=' un producto (string) y su stock (int), e imprime ambos con fmt.Printf."
            ]}
            solutionCode={`package main
import "fmt"
func main() {
    producto := "Monitor"
    stock := 12
    fmt.Printf("Producto: %s (%d u.)\n", producto, stock)
}`}
            language="go"
            solutionOutput="Producto: Monitor (12 u.)"
            solutionExplanation="%s imprime strings y %d enteros en fmt.Printf."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-03" accentColor="teal" objective="Usas :=, var con valores cero seguros y conversiones explícitas entre tipos." />

          {/* CAP 4 */}
          <h2 id="control-bucles-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-teal-600 shrink-0" /> 4. Condicionales, switch limpio y el único bucle for
          </h2>
          <p>
            <strong>Introducción:</strong> Go no tiene <code>while</code> ni <code>do-while</code>: todo ciclo repetitivo usa exclusivamente <code>for</code>, logrando menos palabras clave y sintaxis sin paréntesis obligatorios alrededor de condiciones.
          </p>
          <CodeBlock
            code={`package main
import "fmt"

func main() {
    // 1. for estilo clásico
    for i := 1; i <= 3; i++ {
        fmt.Println("Paso:", i)
    }

    // 2. for funcionando como 'while'
    n := 2
    for n > 0 {
        fmt.Println("Cuenta:", n)
        n--
    }
}`}
            language="go"
            title="bucles_for.go"
            output={`Paso: 1
Paso: 2
Paso: 3
Cuenta: 2
Cuenta: 1`}
          />
          <CodeBlock
            code={`// switch en Go NO requiere 'break' al final de cada case (sale solo al coincidir):
dia := "lunes"
switch dia {
case "sabado", "domingo":
    fmt.Println("Fin de semana")
default:
    fmt.Println("Día laboral")
}`}
            language="go"
            title="switch_sin_break.go"
            output="Día laboral"
          />

          <MistakeCard
            title="Poner la llave de apertura '{' de if o for en la línea siguiente"
            language="go"
            wrongCode={`if x > 5
{                // En Go la llave '{' DEBE abrir en la misma línea
    fmt.Println("Mayor")
}`}
            errorText="syntax error: unexpected newline, expecting { after if clause"
            fixedCode={`if x > 5 {
    fmt.Println("Mayor")
}`}
            explanation="El compilador inserta puntos y coma automáticos tras saltos de línea; abrir { en la misma línea es obligatorio."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Usa el bucle for para sumar los números del 1 al 5 e imprimir el resultado.",
              "Escribe un switch sin condición (switch { case nota >= 90: ... }) para clasificar una nota."
            ]}
            solutionCode={`package main
import "fmt"
func main() {
    suma := 0
    for i := 1; i <= 5; i++ { suma += i }
    nota := 85
    switch {
    case nota >= 90: fmt.Println("Excelente")
    case nota >= 70: fmt.Println("Aprobado, suma =", suma)
    default: fmt.Println("Repasar")
    }
}`}
            language="go"
            solutionOutput="Aprobado, suma = 15"
            solutionExplanation="switch sin expresión reemplaza limpiamente cadenas largas de if / else if."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-04" accentColor="teal" objective="Controlas el flujo mediante if, switch sin break y las tres variantes de for." />

          {/* CAP 5 */}
          <h2 id="funciones-errores-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 5. Funciones, retorno múltiple (val, err) y defer
          </h2>
          <p>
            <strong>Introducción:</strong> Las funciones en Go pueden devolver múltiples valores a la vez —convención universal para devolver <code>(resultado, error)</code>— y usar <code>defer</code> para asegurar limpieza al final.
          </p>
          <CodeBlock
            code={`package main
import (
    "errors"
    "fmt"
)

func dividir(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("divisor no puede ser cero")
    }
    return a / b, nil
}

func main() {
    defer fmt.Println("Cerrando programa ordenado.")
    res, err := dividir(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Println("División:", res)
}`}
            language="go"
            title="retorno_multiple_error.go"
            output={`División: 5
Cerrando programa ordenado.`}
          />
          <CodeBlock
            code={`// Varios defer en una misma función se ejecutan en orden inverso (LIFO):
func ejemploDefer() {
    defer fmt.Println("1° en salir")
    defer fmt.Println("2° en salir")
    fmt.Println("Cuerpo normal")
}`}
            language="go"
            title="orden_defer.go"
            output={`Cuerpo normal
2° en salir
1° en salir`}
          />

          <QuickCheckQuiz
            question="¿En qué orden exacto se ejecuta una línea marcada con defer?"
            options={[
              "Inmediatamente al principio de la función",
              "Justo antes de que la función actual retorne (al finalizar normalmente o por error)",
              "Solo cuando ocurre un error",
              "En otra goroutine separada"
            ]}
            correctIndex={1}
            explanation="defer es ideal para defer file.Close() o defer mutex.Unlock() justo tras abrir un recurso."
          />

          <MistakeCard
            title="Ignorar el error devuelto usando '_' por pereza"
            language="go"
            wrongCode={`res, _ := strconv.Atoi(entrada)  // Si entrada es "abc", res vale 0 sin enterarte del fallo`}
            errorText="Bugs silenciosos difíciles de detectar con datos corruptos."
            fixedCode={`res, err := strconv.Atoi(entrada)
if err != nil {
    return fmt.Errorf("número inválido: %w", err)
}`}
            explanation="Comprobar siempre err != nil hace tus programas Go predecibles en producción."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Crea una función raizPositiva(n float64) (float64, error) que retorne error si n < 0 o math.Sqrt(n) en caso contrario."
            ]}
            solutionCode={`package main
import ("errors"; "fmt"; "math")

func raizPositiva(n float64) (float64, error) {
    if n < 0 { return 0, errors.New("no admite negativos") }
    return math.Sqrt(n), nil
}
func main() { fmt.Println(raizPositiva(25)) }`}
            language="go"
            solutionOutput="5 <nil>"
            solutionExplanation="nil en el segundo valor indica ausencia total de error."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-05" accentColor="teal" objective="Devuelves pares (valor, error) idiomáticos y garantizas limpiezas con defer." />

          {/* NIVEL 2 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Estructuras, Punteros e Interfaces</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: slices, maps, punteros, structs con JSON, interfaces y testing.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="slices-maps" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 6. Arrays, slices dinámicos y maps con verificación ok
          </h2>
          <p>
            <strong>Introducción:</strong> En Go usarás casi siempre <strong>slices</strong> (<code>[]T</code>) en lugar de arrays fijos, y <strong>maps</strong> (<code>map[K]V</code>) para búsquedas por clave instantáneas.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Colección</th>
                  <th>Declaración común</th>
                  <th>Detalle clave</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Slice (<code>[]T</code>)</td>
                  <td><code>lista := []string&#123;&quot;a&quot;&#125;</code></td>
                  <td>Crece con <code>lista = append(lista, &quot;b&quot;)</code></td>
                </tr>
                <tr>
                  <td>Map (<code>map[K]V</code>)</td>
                  <td><code>m := make(map[string]int)</code></td>
                  <td>Siempre inicializa con <code>make</code> o literal antes de escribir</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`package main
import "fmt"

func main() {
    tareas := []string{"Instalar Go", "Practicar Slices"}
    tareas = append(tareas, "Crear API")

    for i, t := range tareas {
        fmt.Printf("%d: %s\n", i+1, t)
    }

    precios := map[string]float64{"Café": 2.5, "Té": 2.0}
    if val, ok := precios["Jugo"]; ok {
        fmt.Println("Jugo:", val)
    } else {
        fmt.Println("Jugo no disponible")
    }
}`}
            language="go"
            title="slices_y_maps.go"
            output={`1: Instalar Go
2: Practicar Slices
3: Crear API
Jugo no disponible`}
          />

          <QuickCheckQuiz
            question="¿Para qué sirve el patrón valor, ok := miMap[clave] en Go?"
            options={[
              "Borra la clave si no existe",
              "Distingue si la clave no existe (ok=false) o si existe con valor cero (ej. 0)",
              "Ordena el mapa alfabéticamente",
              "Convierte el mapa en slice"
            ]}
            correctIndex={1}
            explanation="Al leer una clave ausente Go devuelve 0; la variable booleana ok confirma si esa clave realmente existía en el mapa."
          />

          <MistakeCard
            title="Escribir en un map nil declarado sin make()"
            language="go"
            wrongCode={`var stock map[string]int
stock["Teclado"] = 5  // ¡PANIC en runtime: assignment to entry in nil map!`}
            errorText="panic: assignment to entry in nil map"
            fixedCode={`stock := make(map[string]int)
stock["Teclado"] = 5`}
            explanation="Leer un map nil devuelve 0 sin fallar, pero escribir en él exige inicializarlo antes con make() o map[...]{}."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Crea un slice de enteros, agrega 3 elementos con append y recórrelo sumándolos con range."
            ]}
            solutionCode={`package main
import "fmt"
func main() {
    var nums []int
    nums = append(nums, 10, 20, 30)
    total := 0
    for _, n := range nums { total += n }
    fmt.Println("Suma:", total)
}`}
            language="go"
            solutionOutput="Suma: 60"
            solutionExplanation="Un slice nil admite append directamente sin requerir make previo."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-06" accentColor="teal" objective="Trabajas con slices dinámicos via append/range y mapas seguros con verificación ok." />

          {/* CAP 7 */}
          <h2 id="punteros-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-teal-600 shrink-0" /> 7. Punteros &amp; y * explicados sin miedo
          </h2>
          <p>
            <strong>Introducción:</strong> Go pasa argumentos <em>por copia</em> de forma predeterminada. Si pasas un entero o struct a una función y quieres modificar el original en lugar de su copia, pasas su dirección de memoria usando <code>&amp;variable</code> y la recibes como <code>*Tipo</code>.
          </p>
          <CodeBlock
            code={`package main
import "fmt"

func aplicarBono(puntos *int, extra int) {
    *puntos += extra
}

func main() {
    total := 100
    aplicarBono(&total, 25)
    fmt.Println("Puntos actualizados:", total)
}`}
            language="go"
            title="punteros_claros.go"
            output="Puntos actualizados: 125"
          />
          <CodeBlock
            code={`// Comprobación segura antes de leer un puntero opcional que puede ser nil:
var nombreOpt *string
if nombreOpt != nil {
    fmt.Println(*nombreOpt)
} else {
    fmt.Println("Campo opcional ausente")
}`}
            language="go"
            title="puntero_nil_seguro.go"
            output="Campo opcional ausente"
          />

          <MistakeCard
            title="Desreferenciar un puntero nil sin comprobar '!= nil'"
            language="go"
            wrongCode={`var p *int
fmt.Println(*p)  // ¡Nil pointer dereference!`}
            errorText="panic: runtime error: invalid memory address or nil pointer dereference"
            fixedCode={`if p != nil { fmt.Println(*p) }`}
            explanation="Comprueba siempre p != nil antes de leer *p cuando recibas punteros opcionales."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Escribe func reiniciarContador(c *int) que ponga en 0 la variable original recibida."
            ]}
            solutionCode={`package main
import "fmt"
func reiniciarContador(c *int) {
    if c != nil { *c = 0 }
}
func main() {
    intentos := 4
    reiniciarContador(&intentos)
    fmt.Println("Ahora vale:", intentos)
}`}
            language="go"
            solutionOutput="Ahora vale: 0"
            solutionExplanation="& pasa la dirección y * escribe directamente en ella."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-07" accentColor="teal" objective="Entiendes paso por valor vs punteros &/* comprobando nil de forma segura." />

          {/* CAP 8 */}
          <h2 id="structs-metodos-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-teal-600 shrink-0" /> 8. Structs, etiquetas JSON y métodos receptores
          </h2>
          <p>
            <strong>Introducción:</strong> Los <code>struct</code> definen tus modelos de negocio. Añadiendo etiquetas entre backticks (como <code>`json:&quot;nombre&quot;`</code>) indicas exactamente cómo se verán al convertirlos a JSON para APIs.
          </p>
          <CodeBlock
            code={`package main
import ("encoding/json"; "fmt")

type Producto struct {
    ID     int     \`json:"id"\`
    Nombre string  \`json:"nombre"\`
    Precio float64 \`json:"precio"\`
}

func (p *Producto) AplicarDescuento(pct float64) {
    p.Precio = p.Precio * (1 - pct/100)
}

func main() {
    item := Producto{ID: 1, Nombre: "Teclado", Precio: 50}
    item.AplicarDescuento(10)
    raw, _ := json.Marshal(item)
    fmt.Println(string(raw))
}`}
            language="go"
            title="structs_y_json.go"
            output='{"id":1,"nombre":"Teclado","precio":45}'
          />
          <CodeBlock
            code={`// Decodificar JSON entrante directo hacia un struct con json.Unmarshal:
var p Producto
_ = json.Unmarshal([]byte(\`{"id":2,"nombre":"Mouse","precio":25}\`), &p)
fmt.Println("Leído:", p.Nombre, p.Precio)`}
            language="go"
            title="json_unmarshal.go"
            output="Leído: Mouse 25"
          />

          <MistakeCard
            title="Poner campos de struct en minúscula esperando que json.Marshal los exporte"
            language="go"
            wrongCode={`type User struct {
    nombre string \`json:"nombre"\`  // minúscula -> invisible para encoding/json
}`}
            errorText="json.Marshal devuelve '{}' vacío."
            fixedCode={`type User struct {
    Nombre string \`json:"nombre"\`  // Campo Exportado (Mayúscula) + tag JSON en minúscula
}`}
            explanation="El paquete encoding/json solo puede leer campos que empiecen por mayúscula."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Define un struct Cuenta con Titular (string) y Saldo (float64) y un método Depositar(monto float64) con receptor puntero."
            ]}
            solutionCode={`package main
import "fmt"
type Cuenta struct { Titular string; Saldo float64 }
func (c *Cuenta) Depositar(m float64) { if m > 0 { c.Saldo += m } }
func main() {
    cta := Cuenta{Titular: "Ana", Saldo: 100}
    cta.Depositar(45)
    fmt.Println(cta.Saldo)
}`}
            language="go"
            solutionOutput="145"
            solutionExplanation="Sin el receptor puntero *Cuenta, Depositar habría modificado una copia temporal desechada al terminar."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-08" accentColor="teal" objective="Modelas entidades con struct, etiquetas JSON y métodos con receptor puntero." />

          {/* CAP 9 */}
          <h2 id="interfaces-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600 shrink-0" /> 9. Interfaces implícitas y composición limpia
          </h2>
          <p>
            <strong>Introducción:</strong> En Go las interfaces se satisfacen <strong>automáticamente</strong> si un struct tiene los métodos requeridos, facilitando pruebas unitarias falsificando repositorios o clientes HTTP en segundos.
          </p>
          <CodeBlock
            code={`package main
import "fmt"

type Notificador interface {
    Enviar(mensaje string)
}

type Email struct{ Direccion string }
func (e Email) Enviar(m string) { fmt.Println("Email a", e.Direccion, ":", m) }

func avisar(n Notificador) {
    n.Enviar("Tu pedido fue enviado")
}

func main() {
    avisar(Email{Direccion: "ana@mail.com"})
}`}
            language="go"
            title="interfaces_implicitas.go"
            output="Email a ana@mail.com : Tu pedido fue enviado"
          />
          <CodeBlock
            code={`// Composición en Go (embedding) reemplaza la herencia tradicional:
type Auditable struct{ CreadoPor string }
type Pedido struct {
    Auditable
    Total float64
}`}
            language="go"
            title="composicion_embedding.go"
          />

          <QuickCheckQuiz
            question="¿Qué palabra clave se escribe en Go cuando un struct implementa una interface?"
            options={[
              "implements",
              "Ninguna: si el struct tiene exactamente las firmas de métodos de la interfaz, la cumple implícitamente",
              "extends",
              "derive"
            ]}
            correctIndex={1}
            explanation="Las interfaces implícitas desacoplan paquetes: puedes definir interfaces pequeñas justo donde las consumes."
          />

          <MistakeCard
            title="Crear interfaces gigantes de 12 métodos antes de necesitarlas"
            language="go"
            wrongCode={`type MegaServicio interface { /* 12 métodos mezclados */ }`}
            errorText="Dificulta crear pruebas unitarias limpias."
            fixedCode={`// Interfaces pequeñas de 1 o 2 métodos donde realmente se consumen (ej. io.Reader)`}
            explanation="En Go dicta un proverbio clásico: cuanto más grande la interfaz, más débil la abstracción."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Crea una interfaz Saludador con Saludar() string e impleméntala en un struct Persona."
            ]}
            solutionCode={`package main
import "fmt"
type Saludador interface { Saludar() string }
type Persona struct{ Nombre string }
func (p Persona) Saludar() string { return "Hola, soy " + p.Nombre }
func main() {
    var s Saludador = Persona{Nombre: "Lucas"}
    fmt.Println(s.Saludar())
}`}
            language="go"
            solutionOutput="Hola, soy Lucas"
            solutionExplanation="Cualquier tipo con el método Saludar() string encaja sin declarar nada extra."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-09" accentColor="teal" objective="Aprovechas interfaces pequeñas implícitas para desacoplar lógica y facilitar pruebas." />

          {/* CAP 10 */}
          <h2 id="paquetes-testing-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> 10. Paquetes, visibilidad y go test integrado
          </h2>
          <p>
            <strong>Introducción:</strong> Cualquier archivo terminado en <code>_test.go</code> con funciones <code>TestNombre(t *testing.T)</code> se ejecuta directamente con <code>go test ./...</code> sin instalar frameworks externos.
          </p>
          <CodeBlock
            code={`// matematica.go
package main
func Sumar(a, b int) int { return a + b }

// matematica_test.go
package main
import "testing"

func TestSumar(t *testing.T) {
    if got := Sumar(2, 3); got != 5 {
        t.Fatalf("esperaba 5, obtuvo %d", got)
    }
}`}
            language="go"
            title="testing_nativo_test.go"
            output="ok      ejemplo/curso-go   0.18s"
          />

          <MistakeCard
            title="Nombrar el archivo sin '_test.go' o la función sin 'Test' mayúscula"
            language="bash"
            wrongCode={`// test_suma.go con func sumaTest(t *testing.T) -> go test la ignora`}
            errorText="[no test files]"
            fixedCode={`// suma_test.go con func TestSuma(t *testing.T)`}
            explanation="El corredor de Go requiere exactamente el sufijo _test.go y prefijo Test."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Crea un archivo calculadora_test.go usando pruebas guiadas por tabla (table-driven tests) con 2 casos."
            ]}
            solutionCode={`package main
import "testing"
func TestDoble(t *testing.T) {
    casos := []struct{ in, want int }{{2, 4}, {5, 10}}
    for _, c := range casos {
        if got := c.in * 2; got != c.want {
            t.Errorf("para %d esperaba %d, fue %d", c.in, c.want, got)
        }
    }
}`}
            language="go"
            solutionExplanation="Los table-driven tests son el estándar en toda librería profesional de Go."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-10" accentColor="teal" objective="Organizas paquetes exportados y verificas funciones mediante table-driven tests con go test." />

          {/* NIVEL 3 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Concurrencia y Servidores Reales</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: goroutines, channels, Context, net/http y SQL seguro.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="goroutines-channels" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-teal-600 shrink-0" /> 11. Goroutines, channels, select y WaitGroup
          </h2>
          <p>
            <strong>Introducción:</strong> Ejecutar tareas concurrentes en Go es tan simple como anteponer <code>go</code> a una función, coordinando resultados con canales (<code>chan</code>) o esperando múltiples trabajadores con <code>sync.WaitGroup</code>.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Primitiva Go</th>
                  <th>Para qué sirve</th>
                  <th>Cuidado clave</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>go fn()</code></td>
                  <td>Ejecuta una función de forma concurrente (~2 KB)</td>
                  <td>Coordina su finalización con <code>WaitGroup</code> o canal</td>
                </tr>
                <tr>
                  <td><code>chan T</code></td>
                  <td>Comunica datos seguros entre goroutines</td>
                  <td>Solo el emisor debe llamar <code>close(ch)</code></td>
                </tr>
                <tr>
                  <td><code>sync.WaitGroup</code></td>
                  <td>Espera a que terminen N goroutines</td>
                  <td>Llama <code>wg.Add(1)</code> antes de lanzar <code>go</code></td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`package main
import ("fmt"; "sync")

func main() {
    var wg sync.WaitGroup
    ch := make(chan string, 2)

    for _, tarea := range []string{"A", "B"} {
        wg.Add(1)
        go func(nombre string) {
            defer wg.Done()
            ch <- "Lista " + nombre
        }(tarea)
    }

    wg.Wait()
    close(ch)
    for msg := range ch {
        fmt.Println(msg)
    }
}`}
            language="go"
            title="goroutines_waitgroup.go"
            output={`Lista A
Lista B`}
          />

          <QuickCheckQuiz
            question="¿Qué sucede si main() termina antes de que acaben las goroutines lanzadas con go fn() sin WaitGroup ni canales?"
            options={[
              "El programa espera automáticamente hasta que terminen todas",
              "El programa entero se cierra inmediatamente cortando las goroutines a medias",
              "Se convierten en hilos del navegador",
              "Lanzan una excepción"
            ]}
            correctIndex={1}
            explanation="Cuando la función main() acaba, el proceso entero termina aunque queden goroutines activas; usa WaitGroup o canales para sincronizar."
          />

          <MistakeCard
            title="Enviar a un canal sin receptor ni buffer causando deadlock"
            language="go"
            wrongCode={`ch := make(chan int)
ch <- 42   // Se bloquea para siempre en el mismo hilo esperando alguien que lea`}
            errorText="fatal error: all goroutines are asleep - deadlock!"
            fixedCode={`ch := make(chan int, 1) // Buffer de 1 o enviar desde otra goroutine
ch <- 42
fmt.Println(<-ch)`}
            explanation="Un canal sin buffer requiere un lector concurrente listo al instante; con buffer (make(chan T, n)) admite n elementos sin bloquear."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Lanza 3 goroutines con sync.WaitGroup imprimiendo cada una un número distinto."
            ]}
            solutionCode={`package main
import ("fmt"; "sync")
func main() {
    var wg sync.WaitGroup
    for i := 1; i <= 3; i++ {
        wg.Add(1)
        go func(id int) {
            defer wg.Done()
            fmt.Println("Worker:", id)
        }(i)
    }
    wg.Wait()
}`}
            language="go"
            solutionExplanation="wg.Wait() garantiza imprimir todos los workers antes de cerrar main()."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-11" accentColor="teal" objective="Coordinas tareas paralelas limpias mediante goroutines, canales y sync.WaitGroup." />

          {/* CAP 12 */}
          <h2 id="context-timeouts" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-600 shrink-0" /> 12. Context y timeouts para servicios robustos
          </h2>
          <p>
            <strong>Introducción:</strong> Ningún servidor en producción puede quedarse esperando indefinidamente una API externa caída. Con <code>context.WithTimeout</code> propagas un tiempo límite exacto y liberas recursos al instante si vence.
          </p>
          <CodeBlock
            code={`package main
import ("context"; "fmt"; "time")

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 50*time.Millisecond)
    defer cancel()

    select {
    case <-time.After(200 * time.Millisecond):
        fmt.Println("Operación lenta completada")
    case <-ctx.Done():
        fmt.Println("Cancelado por timeout:", ctx.Err())
    }
}`}
            language="go"
            title="context_timeout.go"
            output="Cancelado por timeout: context deadline exceeded"
          />

          <MistakeCard
            title="Olvidar llamar a 'defer cancel()' tras crear context.WithTimeout"
            language="go"
            wrongCode={`ctx, _ := context.WithTimeout(bg, 2*time.Second)  // El temporizador interno sigue vivo hasta vencer`}
            errorText="Fuga temporal de memoria / timers acumulados bajo alto tráfico."
            fixedCode={`ctx, cancel := context.WithTimeout(bg, 2*time.Second)
defer cancel()`}
            explanation="Llamar siempre defer cancel() libera el temporizador en cuanto la función responde antes del límite."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Usa context.WithTimeout en una petición http.NewRequestWithContext(ctx, 'GET', url, nil)."
            ]}
            solutionCode={`// Ejemplo limpio:
// ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
// defer cancel()
// req, _ := http.NewRequestWithContext(ctx, http.MethodGet, "https://api.github.com", nil)`}
            language="go"
            solutionExplanation="Pasar ctx en peticiones HTTP protege tu backend de colapsar cuando terceros tardan."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-12" accentColor="teal" objective="Controlas plazos límite y cancelaciones limpias con context.WithTimeout." />

          {/* CAP 13 */}
          <h2 id="http-json-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Server className="w-8 h-8 text-teal-600 shrink-0" /> 13. Tu primer servidor web REST con net/http y JSON
          </h2>
          <p>
            <strong>Introducción:</strong> Sin instalar un solo paquete de terceros, la librería estándar <code>net/http</code> levanta servidores concurrentes completos con enrutado por método (<code>GET /saludo</code>) y respuestas JSON.
          </p>
          <CodeBlock
            code={`package main
import ("encoding/json"; "net/http")

func main() {
    mux := http.NewServeMux()
    mux.HandleFunc("GET /salud", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(map[string]string{"estado": "ok"})
    })
    http.ListenAndServe(":8080", mux)
}`}
            language="go"
            title="servidor_http_nativo.go"
            output='GET http://localhost:8080/salud -> {"estado":"ok"}'
          />
          <CodeBlock
            code={`// Establecer siempre WriteHeader / Header ANTES de escribir el cuerpo JSON de respuesta:
// w.Header().Set("Content-Type", "application/json")
// w.WriteHeader(http.StatusCreated)`}
            language="go"
            title="cabeceras_http.go"
          />

          <MistakeCard
            title="Llamar w.Header().Set(...) DESPUÉS de haber escrito el cuerpo de respuesta"
            language="go"
            wrongCode={`json.NewEncoder(w).Encode(data)
w.Header().Set("Content-Type", "application/json")  // Demasiado tarde`}
            errorText="La cabecera Content-Type no se envía al cliente."
            fixedCode={`w.Header().Set("Content-Type", "application/json")
json.NewEncoder(w).Encode(data)`}
            explanation="En HTTP las cabeceras deben configurarse siempre antes de escribir el primer byte del cuerpo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Agrega una ruta 'GET /saludo/{nombre}' usando r.PathValue('nombre') (nativo desde Go 1.22+) para responder con JSON personalizado."
            ]}
            solutionCode={`mux.HandleFunc("GET /saludo/{nombre}", func(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(map[string]string{"hola": r.PathValue("nombre")})
})`}
            language="go"
            solutionExplanation="Desde Go 1.22 ServeMux soporta método HTTP y parámetros dinámicos de ruta de forma nativa."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-13" accentColor="teal" objective="Construyes servidores REST JSON usando únicamente net/http y encoding/json estándar." />

          {/* CAP 14 */}
          <h2 id="bases-datos-go" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-teal-600 shrink-0" /> 14. Bases de datos con database/sql parametrizado
          </h2>
          <p>
            <strong>Introducción:</strong> Go unifica PostgreSQL, MySQL y SQLite bajo el paquete estándar <code>database/sql</code> con pool de conexiones automático y consultas parametrizadas seguras contra inyección SQL.
          </p>
          <CodeBlock
            code={`// Lectura segura parametrizada pasando r.Context() y marcadores $1 / ?:
// var nombre string
// err := db.QueryRowContext(r.Context(), "SELECT nombre FROM clientes WHERE id = $1", id).Scan(&nombre)`}
            language="go"
            title="database_sql_seguro.go"
          />

          <MistakeCard
            title="Olvidar cerrar filas con defer rows.Close() tras db.Query()"
            language="go"
            wrongCode={`rows, err := db.Query("SELECT id FROM usuarios")
// Sin defer rows.Close(), las conexiones del pool se agotan y la API se congela`}
            errorText="Agotamiento del pool de conexiones en carga."
            fixedCode={`rows, err := db.QueryContext(ctx, "SELECT id FROM usuarios")
if err != nil { return err }
defer rows.Close()`}
            explanation="Comprueba siempre el error primero y programa defer rows.Close() inmediatamente debajo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Escribe la consulta parametrizada para insertar (nombre, email) usando db.ExecContext(ctx, ...)."
            ]}
            solutionCode={`// _, err := db.ExecContext(ctx, "INSERT INTO clientes (nombre, email) VALUES ($1, $2)", nombre, email)`}
            language="go"
            solutionExplanation="ExecContext sirve para INSERT, UPDATE y DELETE devolviendo filas afectadas sin abrir cursor."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-14" accentColor="teal" objective="Conectas bases de datos relacionales usando QueryRowContext, defer rows.Close() y parámetros seguros." />

          {/* NIVEL 4 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema Go Aplicado</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 proyectos en Go: microservicios, Cloud, gRPC y CLIs.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-go" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-teal-600 shrink-0" /> 15. Ecosistema Go: APIs, gRPC, Cloud y CLIs
          </h2>
          <p>
            <strong>Introducción:</strong> Descubre las librerías ligeras más valoradas en producción cuando decides ampliar la librería estándar:
          </p>

          <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Web y APIs REST</h3>
              <p className="text-sm text-slate-700 mb-3">Enrutamiento con middlewares limpios de logging y autenticación.</p>
              <div className="flex flex-wrap gap-1.5">
                {["net/http", "Chi", "Gin", "Echo"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-teal-200 text-xs font-bold text-teal-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Bases de Datos</h3>
              <p className="text-sm text-slate-700 mb-3">Drivers rápidos y generación de código tipado directo desde SQL puro.</p>
              <div className="flex flex-wrap gap-1.5">
                {["pgx", "sqlc", "GORM"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Microservicios</h3>
              <p className="text-sm text-slate-700 mb-3">Comunicación interna ultrarrápida entre servicios distribuidos.</p>
              <div className="flex flex-wrap gap-1.5">
                {["gRPC", "Protobuf", "OpenTelemetry"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-blue-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Cloud y CLIs</h3>
              <p className="text-sm text-slate-700 mb-3">Herramientas de terminal distribuidas como un único archivo ejecutable.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Cobra", "Docker SDK", "slog"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <MistakeCard
            title="Introducir herencia compleja o abstracciones Java en proyectos pequeños de Go"
            language="go"
            wrongCode={`// 6 capas de carpetas Factory/Impl/Manager para guardar una nota en SQLite`}
            errorText="Código burocrático lento de leer."
            fixedCode={`// Estructura directa por dominio: cmd/app/main.go + internal/notas/`}
            explanation="Go brilla con código plano, explícito y dependencias pequeñas."
          />
          <CodeBlock
            code={`// Logging estructurado nativo incluido en la librería estándar desde Go 1.21 (log/slog):
import "log/slog"
// slog.Info("servidor iniciado", "puerto", 8080, "entorno", "produccion")`}
            language="go"
            title="logs_slog.go"
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Explora sqlc o Chi para tu primera API conectada a PostgreSQL tras completar los 6 proyectos de abajo."
            ]}
            solutionCode={`// Instalar paquete externo en Go:
// go get github.com/go-chi/chi/v5`}
            language="bash"
            solutionExplanation="go get descarga el paquete y fija su hash exacto en go.sum."
          />

          <ChapterCompleteButton guideSlug="go-microservicios" chapterId="go-15" accentColor="teal" objective="Conoces las herramientas clave del ecosistema backend, SQL y cloud en Go." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-teal-600 shrink-0" /> 6 Proyectos Prácticos en Go
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Calculadora CLI con flags y retorno de errores</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`package main
import ("flag"; "fmt")
func main() {
    a := flag.Float64("a", 0, "Primer número")
    b := flag.Float64("b", 0, "Segundo número")
    flag.Parse()
    fmt.Printf("Suma: %.2f\n", *a + *b)
}`}
              language="go"
              title="proyecto_1_calc_cli.go"
              output="go run . -a=12 -b=8.5 -> Suma: 20.50"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Contador de frecuencias de texto con map</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`package main
import ("fmt"; "strings")
func main() {
    texto := "go es simple y go es veloz"
    freq := make(map[string]int)
    for _, p := range strings.Fields(texto) {
        freq[p]++
    }
    fmt.Println(freq)
}`}
              language="go"
              title="proyecto_2_frecuencias.go"
              output="map[es:2 go:2 simple:1 veloz:1 y:1]"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Verificador concurrente de URLs (Goroutines + WaitGroup)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`package main
import ("fmt"; "net/http"; "sync"; "time")
func main() {
    urls := []string{"https://aldiadetodo.com", "https://go.dev"}
    cli := &http.Client{Timeout: 5 * time.Second}
    var wg sync.WaitGroup
    for _, u := range urls {
        wg.Add(1)
        go func(url string) {
            defer wg.Done()
            res, err := cli.Get(url)
            if err != nil { fmt.Println(url, "ERR"); return }
            res.Body.Close()
            fmt.Println(url, res.StatusCode)
        }(u)
    }
    wg.Wait()
}`}
              language="go"
              title="proyecto_3_ping_concurrente.go"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. API REST de notas en memoria con JSON</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`package main
import ("encoding/json"; "net/http")
type Nota struct { ID int \`json:"id"\`; Texto string \`json:"texto"\` }
func main() {
    notas := []Nota{{ID: 1, Texto: "Aprender net/http"}}
    http.HandleFunc("GET /notas", func(w http.ResponseWriter, r *http.Request) {
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(notas)
    })
    http.ListenAndServe(":8080", nil)
}`}
              language="go"
              title="proyecto_4_api_notas.go"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Almacén seguro concurrente con sync.RWMutex</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`package main
import ("fmt"; "sync")
type Cache struct { mu sync.RWMutex; m map[string]string }
func (c *Cache) Set(k, v string) { c.mu.Lock(); defer c.mu.Unlock(); c.m[k] = v }
func (c *Cache) Get(k string) string { c.mu.RLock(); defer c.mu.RUnlock(); return c.m[k] }
func main() {
    c := Cache{m: make(map[string]string)}
    c.Set("idioma", "es")
    fmt.Println(c.Get("idioma"))
}`}
              language="go"
              title="proyecto_5_cache_mutex.go"
              output="es"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Worker Pool concurrente con canales</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`package main
import ("fmt"; "sync")
func main() {
    jobs := make(chan int, 4)
    var wg sync.WaitGroup
    for w := 1; w <= 2; w++ {
        wg.Add(1)
        go func(id int) {
            defer wg.Done()
            for j := range jobs { fmt.Printf("Worker %d procesó %d\n", id, j) }
        }(w)
    }
    for j := 1; j <= 4; j++ { jobs <- j }
    close(jobs)
    wg.Wait()
}`}
              language="go"
              title="proyecto_6_worker_pool.go"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-teal-600 shrink-0" /> Glosario Técnico de Go (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-teal-600 shrink-0" /> Preguntas Frecuentes sobre Go
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-teal-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://go.dev/tour/welcome/1" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">A Tour of Go (Tutorial oficial interactivo) <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://gobyexample.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Go by Example <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://go.dev/doc/effective_go" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Effective Go <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Probando respuestas JSON de tu API en Go?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="go-microservicios" />

          <div className="bg-teal-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Conecta tus APIs en Go con SQL y Apps Móviles
              </h2>
              <p className="text-teal-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Complementa tu backend en Go diseñando bases relacionales en nuestra guía de SQL o creando clientes móviles con Flutter y Dart.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/sql-avanzado" className="no-underline bg-white text-teal-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-50 transition-all shadow-lg flex items-center gap-2">
                  SQL desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/flutter-pro" className="no-underline bg-teal-700 text-white border border-teal-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-teal-800 transition-all shadow-lg flex items-center gap-2">
                  Flutter desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
