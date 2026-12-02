import Link from 'next/link';
import Image from 'next/image';
import {
  Globe, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Terminal, Cpu, Zap,
  HelpCircle, ArrowRight, Shield, Layers, Activity, Search, Wrench
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Microservicios con Go: Concurrencia, Context, gRPC, Testing y Despliegue (2026)",
  description: "Guía práctica en 12 capítulos sobre Go para backend y nube: goroutines y scheduler GMP, context.Context, interfaces pequeñas, gRPC/Protobuf, estructura de proyecto, errores %w, testing y distroless.",
  openGraph: {
    title: "Microservicios con Go: Concurrencia, Context, gRPC, Testing y Despliegue (2026)",
    description: "Construye servicios backend claros, concurrentes y fáciles de operar en producción con Go idiomático.",
    url: "https://aldiadetodo.com/guias/go-microservicios",
    type: "article",
    images: [{ url: '/images/guias/go.png' }]
  },
  alternates: { canonical: '/guias/go-microservicios' },
};

export default function GuiaGo() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Microservicios con Go: Concurrencia, Context, gRPC, Testing y Despliegue (2026)',
    description: 'Manual de arquitectura backend en Go cubriendo goroutines, context, interfaces, gRPC, layout de proyecto, errores explícitos, GC, table-driven tests, pprof, eventos y contenedores distroless.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/go-microservicios',
  };

  const chapters = [
    { id: "01", label: "Filosofía: Simplicidad y Legibilidad", href: "#philosophy" },
    { id: "02", label: "Goroutines y Scheduler GMP", href: "#concurrency" },
    { id: "03", label: "Context: Timeouts y Cancelación", href: "#context" },
    { id: "04", label: "Interfaces en el Consumidor", href: "#interfaces" },
    { id: "05", label: "gRPC y Protocol Buffers", href: "#grpc" },
    { id: "06", label: "Estructura de Proyecto (cmd/)", href: "#architecture" },
    { id: "07", label: "Errores Explícitos (%w, Is/As)", href: "#errors" },
    { id: "08", label: "Memoria, Escape Analysis y GC", href: "#performance" },
    { id: "09", label: "Testing: Table-Driven y Fuzzing", href: "#testing" },
    { id: "10", label: "Observabilidad y pprof en Vivo", href: "#observability" },
    { id: "11", label: "Mensajería Asíncrona (NATS/Kafka)", href: "#async" },
    { id: "12", label: "Contenedores Distroless", href: "#deployment" },
  ];

  const faqs = [
    {
      q: "¿Cuándo conviene elegir Go frente a Rust o Node.js/TypeScript?",
      a: "Go ofrece un equilibrio excelente para servicios de red, proxies, CLIs DevOps y microservicios: compila en segundos a un único binario estático, tiene concurrencia ergonómica y su curva de aprendizaje permite incorporar ingenieros en pocos días. Rust brilla más si necesitas cero pausas de GC o seguridad extrema en bajo nivel; Node/TS si compartes validación directa con un frontend React."
    },
    {
      q: "¿Cuál es el error más común al llegar a Go desde Java o C#?",
      a: "Intentar replicar jerarquías complejas de herencia, paquetes gigantes acoplados e interfaces gigantes definidas junto a la implementación. En Go se prefiere composición mediante embedding, paquetes pequeños por dominio e interfaces de uno o dos métodos definidas donde se consumen."
    },
    {
      q: "¿Cómo evitar fugas de goroutines (goroutine leaks) en producción?",
      a: "Nunca lances una goroutine sin saber cuándo y cómo terminará. Pasa siempre un context.Context cancelable, usa canales con buffer o select sobre <-ctx.Done() al enviar/recibir resultados, y cierra HTTP response bodies con defer resp.Body.Close()."
    },
    {
      q: "¿Por qué Go sigue usando if err != nil en lugar de try/catch?",
      a: "Obliga a tratar el fallo exactamente en la línea donde ocurre: añadir contexto con fmt.Errorf, decidir reintentar o devolver un código HTTP claro, evitando que una excepción no documentada atraviese cinco capas sin limpieza de recursos."
    },
    {
      q: "¿Necesito un framework web pesado como Gin o Fiber en Go?",
      a: "Desde Go 1.22, la librería estándar net/http soporta parámetros de ruta ({id}) y métodos HTTP directamente en ServeMux. Muchos equipos construyen APIs limpias únicamente con la stdlib más chi para middlewares y OpenTelemetry para trazas."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-teal-50 to-white py-24 border-b border-teal-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-teal-700 hover:text-teal-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-teal-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-teal-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-teal-200 rotate-3 border-4 border-white">
              <Globe className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Microservicios con <span className="text-teal-600">Go</span>: Backend Práctico
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Cpu className="w-4 h-4 text-teal-500" /> Arquitectura Cloud (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-teal-500" /> Edición 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Microservicios con Go" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/go.png" alt="Microservicios con Go" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-teal-500 pl-8 bg-teal-50 py-8 rounded-r-3xl pr-6">
            Go sacrifica a propósito azúcar sintáctico para priorizar compilaciones rápidas, concurrencia comprensible, diagnósticos integrados de memoria y CPU, y binarios autónomos fáciles de desplegar en la nube.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            No sorprende que pilares de la infraestructura moderna como Docker, Kubernetes, Prometheus, Terraform y NATS estén escritos en Go. Pero escribir Go efectivo requiere desaprender vicios de otros lenguajes: controlar el ciclo de vida de cada goroutine, propagar timeouts con <code>context.Context</code>, diseñar contratos HTTP/gRPC claros y empaquetar imágenes mínimas reproducibles. Esta guía cubre esos 12 bloques con código Go real.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-teal-400" /> Currículo de Microservicios en Go (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-teal-500/30">
                    <span className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-teal-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="philosophy" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-teal-600" /> 1. Filosofía del Lenguaje: Menos Magia, Mayor Claridad
          </h2>
          <p>
            En equipos grandes, el mayor costo no es escribir un servicio nuevo sino leer y depurar código escrito hace dieciocho meses por otra persona durante un incidente. Go resiste la tentación de macros ocultas y operadores sobrecargados: al leer una función sabes exactamente qué código llama, qué memoria reserva y dónde puede retornar un error. Además, <code>gofmt</code> unifica el estilo de formato en todo el ecosistema para eliminar debates improductivos en revisiones de código.
          </p>
          <p>
            Combina desde el primer día <code>go vet</code> y <code>golangci-lint</code> en CI: capturan errores sutiles como copiar mutexes por valor, variables de bucle capturadas indebidamente en versiones antiguas o llamadas que ignoran retornos críticos como <code>resp.Body.Close()</code>.
          </p>

          <h2 id="concurrency" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-teal-600" /> 2. Goroutines, Canales y Scheduler GMP
          </h2>
          <p>
            Una goroutine arranca con unos pocos kilobytes de stack (que crece dinámicamente) y es multiplexada por el runtime de Go sobre hilos del sistema operativo mediante el planificador M:N (<strong>G</strong>oroutine, <strong>M</strong>achine/hilo SO, <strong>P</strong>rocessor/contexto lógico). Cuando una goroutine espera red, el runtime la estaciona y asigna otro trabajo al núcleo sin bloquear el hilo del sistema operativo.
          </p>
          <p>
            Lanzar goroutines sin límite ante picos de tráfico puede agotar descriptores de archivos o saturar la base de datos. Utiliza un <strong>worker pool acotado</strong> o semáforos con canales para limitar concurrencia máxima, cerrando limpiamente con <code>sync.WaitGroup</code>.
          </p>
          <pre><code>{`package workers

import (
    "context"
    "sync"
)

func ProcesarLote(ctx context.Context, jobs []string, maxWorkers int, fn func(context.Context, string) error) {
    ch := make(chan string)
    var wg sync.WaitGroup

    for i := 0; i < maxWorkers; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            for {
                select {
                case <-ctx.Done():
                    return
                case job, ok := <-ch:
                    if !ok {
                        return
                    }
                    _ = fn(ctx, job)
                }
            }
        }()
    }

    for _, j := range jobs {
        select {
        case <-ctx.Done():
            break
        case ch <- j:
        }
    }
    close(ch)
    wg.Wait()
}`}</code></pre>

          <h2 id="context" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600" /> 3. Context: Propagación de Timeouts y Cancelaciones
          </h2>
          <p>
            Si el cliente HTTP cerró la conexión o venció el presupuesto de tiempo de la petición, continuar consultando PostgreSQL o llamando servicios internos desperdicia recursos y provoca cascadas de lentitud. Por convención estricta, toda función I/O en Go recibe <code>ctx context.Context</code> como primer parámetro y respeta su cancelación inmediata.
          </p>
          <pre><code>{`// ❌ Mal: usar http.Get sin timeout deja conexiones colgadas indefinidamente si un tercero falla
// resp, err := http.Get(url)

// ✅ Bien: propagar context con deadline explícito hacia el cliente HTTP y SQL
func consultarInventario(parentCtx context.Context, cliente *http.Client, url string) error {
    ctx, cancel := context.WithTimeout(parentCtx, 800*time.Millisecond)
    defer cancel()

    req, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)
    if err != nil {
        return fmt.Errorf("creando request: %w", err)
    }
    resp, err := cliente.Do(req)
    if err != nil {
        return fmt.Errorf("consultando inventario: %w", err)
    }
    defer resp.Body.Close()
    return nil
}`}</code></pre>

          <h2 id="interfaces" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600" /> 4. Interfaces Implícitas Definidas en el Consumidor
          </h2>
          <p>
            En Go un tipo implementa una interfaz automáticamente si posee los métodos requeridos, sin palabra clave <code>implements</code>. Eso permite aplicar la frase célebre del lenguaje: <em>&quot;accept interfaces, return structs&quot;</em>. El paquete consumidor define una interfaz pequeña con los 1 o 2 métodos que realmente necesita —por ejemplo un lector de cuentas— facilitando probar lógica de negocio con stubs locales sin importar drivers pesados.
          </p>
          <pre><code>{`// Definida en el paquete del caso de uso (consumidor), no junto al driver SQL
type BuscadorCliente interface {
    ObtenerSaldo(ctx context.Context, id string) (int64, error)
}

func PuedeComprar(ctx context.Context, store BuscadorCliente, id string, costo int64) (bool, error) {
    saldo, err := store.ObtenerSaldo(ctx, id)
    if err != nil {
        return false, err
    }
    return saldo >= costo, nil
}`}</code></pre>

          <h2 id="grpc" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Globe className="w-8 h-8 text-teal-600" /> 5. Comunicación Interna: gRPC, Protobuf o HTTP/JSON
          </h2>
          <p>
            Para endpoints públicos hacia navegadores y terceros, HTTP/JSON (con <code>net/http</code> o <code>chi</code>) sigue siendo más simple de inspeccionar y cachear. Cuando múltiples microservicios internos intercambian alto volumen de mensajes tipados entre equipos distintos, <strong>gRPC con Protocol Buffers</strong> ofrece contratos binarios versionados y streaming bidireccional sobre HTTP/2 con menor costo de serialización.
          </p>
          <p>
            Una regla importante al evolucionar contratos <code>.proto</code> en producción: nunca reutilices el número de etiqueta (field tag) de un campo eliminado ni cambies tipos incompatibles; marca campos obsoletos como <code>reserved</code> para mantener compatibilidad hacia atrás mientras coexisten versiones antiguas y nuevas de clientes.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Canal</th>
                  <th>Acoplamiento</th>
                  <th>Caso ideal en Go</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>HTTP/JSON (<code>net/http</code>)</td>
                  <td>Bajo; legible y universal</td>
                  <td>APIs públicas, BFF web/móvil y webhooks</td>
                </tr>
                <tr>
                  <td>gRPC / Protobuf</td>
                  <td>Contrato estricto <code>.proto</code></td>
                  <td>Comunicación síncrona interna de baja latencia</td>
                </tr>
                <tr>
                  <td>Colas / Eventos (NATS, Kafka)</td>
                  <td>Desacoplado en el tiempo</td>
                  <td>Facturación asíncrona, correos y auditoría</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="architecture" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-teal-600" /> 6. Estructura Limpia del Proyecto: cmd/ e internal/
          </h2>
          <p>
            Evita importar patrones complejos con decenas de subcarpetas vacías. Una estructura pragmática separa el punto de entrada en <code>cmd/api/main.go</code> (lectura de configuración, conexión a Postgres, encendido del servidor y apagado elegante con señales SIGTERM) de los paquetes internos privados en <code>internal/</code> (que el compilador de Go protege impidiendo que módulos externos los importen).
          </p>
          <p>
            Para apagar contenedores sin cortar peticiones en curso (<strong>graceful shutdown</strong>), escucha señales con <code>signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)</code> y llama <code>srv.Shutdown(shutdownCtx)</code> con un timeout máximo de 10 segundos antes de cerrar pools de base de datos.
          </p>
          <p>
            Este patrón simple evita errores HTTP 502 en balanceadores durante despliegues diarios (rolling updates), garantizando que las transacciones abiertas en curso terminen su commit antes de cerrar el socket del servidor y la conexión con PostgreSQL.
          </p>

          <h2 id="errors" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-teal-600" /> 7. Manejo Robusto de Errores: Envolver con %w, Is y As
          </h2>
          <p>
            Cuando una función inferior falla, devolver <code>err</code> desnudo dificulta saber dónde ocurrió el problema en los logs. Envuelve el error aportando contexto con <code>fmt.Errorf(&quot;guardando factura %s: %w&quot;, id, err)</code> para preservar la cadena causal e inspeccionar errores centinela mediante <code>errors.Is(err, ErrNoEncontrado)</code> o extraer tipos personalizados con <code>errors.As</code> en el handler HTTP.
          </p>
          <p>
            Distingue siempre entre <strong>errores de dominio esperados</strong> (saldo insuficiente, entidad inexistente -&gt; 404/422 sin alertar de guardia) y <strong>fallos técnicos inesperados</strong> (caída de red, timeout SQL -&gt; 500/503 con log de error y traza).
          </p>
          <p>
            Nunca expongas detalles crudos de errores SQL, rutas de archivos o stack traces internos en la respuesta JSON al cliente final: registra el error completo envuelto en tus logs estructurados del servidor y devuelve un mensaje seguro y accionable acompañado de un código de correlación (<code>request_id</code>).
          </p>
          <pre><code>{`var ErrSinSaldo = errors.New("saldo insuficiente")

func debitarCuenta(saldoActual, monto int64) (int64, error) {
    if monto > saldoActual {
        return 0, fmt.Errorf("monto %d supera disponible %d: %w", monto, saldoActual, ErrSinSaldo)
    }
    return saldoActual - monto, nil
}`}</code></pre>

          <h2 id="performance" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-teal-600" /> 8. Memoria, Escape Analysis y Presión al Garbage Collector
          </h2>
          <p>
            Go decide automáticamente mediante <strong>Escape Analysis</strong> si una variable vive brevemente en el stack o debe asignarse en el heap (lo que implica trabajo futuro del Garbage Collector). Preasignar capacidad conocida en slices (<code>make([]Item, 0, len(entrada))</code>), evitar convertir repetidamente <code>string</code> a <code>[]byte</code> dentro de rutas calientes y reutilizar buffers grandes mediante <code>sync.Pool</code> mantienen estable el uso de memoria bajo picos de tráfico.
          </p>
          <p>
            Puedes verificar qué asignaciones escapan al heap ejecutando <code>go build -gcflags=&quot;-m&quot; ./...</code> en rutas calientes críticas, y usar la variable <code>GOGC</code> o el límite blando <code>GOMEMLIMIT</code> en contenedores Kubernetes para evitar picos OOM sin desaprovechar memoria asignada.
          </p>

          <h2 id="testing" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-teal-600" /> 9. Testing Idiomático: Table-Driven Tests, -race y Fuzzing
          </h2>
          <p>
            La librería estándar <code>testing</code> cubre unit tests, benchmarks y fuzzing nativo sin depender de frameworks pesados. El patrón <strong>Table-Driven Tests</strong> agrupa decenas de escenarios de borde en un slice legible de casos con <code>t.Run</code>, y ejecutar <code>go test -race ./...</code> en CI detecta carreras de datos antes de producción.
          </p>
          <p>
            Además, desde Go 1.18 puedes añadir pruebas de <strong>fuzzing</strong> directamente junto a tus tests unitarios (<code>func FuzzParser(f *testing.F)</code>) para que el runtime mute entradas aleatorias guiado por cobertura buscando panics o desbordamientos ocultos en validadores y parsers.
          </p>
          <pre><code>{`func TestDebitarCuenta(t *testing.T) {
    casos := []struct {
        nombre   string
        saldo    int64
        monto    int64
        esperado int64
        errEsp   error
    }{
        {"debito valido", 500, 200, 300, nil},
        {"saldo insuficiente", 100, 200, 0, ErrSinSaldo},
    }

    for _, tc := range casos {
        t.Run(tc.nombre, func(t *testing.T) {
            got, err := debitarCuenta(tc.saldo, tc.monto)
            if !errors.Is(err, tc.errEsp) {
                t.Fatalf("error = %v; esperado %v", err, tc.errEsp)
            }
            if got != tc.esperado {
                t.Fatalf("saldo = %d; esperado %d", got, tc.esperado)
            }
        })
    }
}`}</code></pre>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Criterio</th>
                  <th>Go</th>
                  <th>Rust</th>
                  <th>Node.js / TypeScript</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Velocidad de desarrollo en backend</td>
                  <td>Alta y muy consistente en equipo</td>
                  <td>Moderada al inicio; muy robusta luego</td>
                  <td>Muy alta si el stack ya es TypeScript</td>
                </tr>
                <tr>
                  <td>Consumo base de RAM</td>
                  <td>Bajo (decenas de MB en reposo)</td>
                  <td>Mínimo (sin GC)</td>
                  <td>Medio (runtime V8)</td>
                </tr>
                <tr>
                  <td>Concurrencia nativa</td>
                  <td>Goroutines + Channels + Context</td>
                  <td>Tokio Async + Send/Sync</td>
                  <td>Event loop + Worker Threads</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="observability" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-teal-600" /> 10. Observabilidad, slog y Profiling con pprof
          </h2>
          <p>
            Desde Go 1.21, el paquete estándar <code>log/slog</code> emite logs estructurados en JSON listos para agregadores sin dependencias externas, propagando <code>trace_id</code> y duración por petición. Cuando un servicio consume demasiada CPU o RAM en producción, exponer <code>net/http/pprof</code> exclusivamente en un puerto interno permite capturar perfiles reales (<code>go tool pprof</code>) de CPU, asignaciones y goroutines bloqueadas en segundos.
          </p>
          <p>
            Nunca expongas las rutas de <code>pprof</code> en el router público de internet: átalas a un servidor secundario escuchando únicamente en <code>127.0.0.1:6060</code> accesible vía túnel seguro o port-forward, protegiendo estadísticas internas de asignación y trazas activas del proceso frente a terceros.
          </p>
          <pre><code>{`logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))
logger.Info("orden procesada",
    slog.String("orden_id", ordenID),
    slog.Int64("duracion_ms", elapsed.Milliseconds()),
)`}</code></pre>

          <h2 id="async" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-teal-600" /> 11. Comunicación Asíncrona con NATS JetStream o Kafka
          </h2>
          <p>
            No todo flujo entre microservicios requiere respuesta síncrona HTTP o gRPC. Delegar tareas tolerantes a latencia (generar PDFs, enviar correos transaccionales, actualizar índices de búsqueda) hacia colas persistentes como NATS JetStream o Kafka protege la disponibilidad: si el consumidor secundario cae cinco minutos, los mensajes esperan en cola y se procesan al recuperarse, siempre diseñando consumidores <strong>idempotentes</strong> ante entregas duplicadas.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Confirmación manual (Ack):</strong> confirma el mensaje únicamente después de persistir en base de datos, nunca antes.</li>
            <li><strong>Dead-Letter Queue (DLQ):</strong> tras N reintentos con backoff exponencial, aparta mensajes corruptos a una cola de revisión para no bloquear el resto del stream.</li>
          </ul>

          <h2 id="deployment" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Terminal className="w-8 h-8 text-teal-600" /> 12. Despliegue Seguro con Multi-Stage Builds y Distroless
          </h2>
          <p>
            Compilar con <code>CGO_ENABLED=0</code> produce un único binario estático sin dependencias de sistema operativo. Usando builds multi-etapa hacia una imagen mínima sin shell (<code>gcr.io/distroless/static-debian12:nonroot</code>), pasas de imágenes de 800 MB con herramientas innecesarias a contenedores de ~15–20 MB que arrancan casi al instante y reducen drásticamente la superficie de ataque.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Sondas separadas (Health vs Readiness):</strong> expón <code>/livez</code> para confirmar que el proceso HTTP responde sin verificar terceros, y <code>/readyz</code> validando conexión rápida a PostgreSQL/NATS antes de recibir tráfico del balanceador.</li>
            <li><strong>Limpieza al salir:</strong> respeta el grace period de Kubernetes (<code>terminationGracePeriodSeconds</code>) drenando peticiones activas con <code>http.Server.Shutdown</code>.</li>
          </ul>
          <pre><code>{`# Etapa 1: compilación estática reproducible
FROM golang:1.23-alpine AS builder
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/api ./cmd/api

# Etapa 2: imagen final mínima sin shell ni gestor de paquetes
FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=builder /out/api /api
EXPOSE 8080
ENTRYPOINT ["/api"]`}</code></pre>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-teal-600" /> Preguntas Frecuentes sobre Microservicios en Go
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-teal-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://go.dev/doc/effective_go" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Effective Go – Guía Oficial de Estilo e Idioms</a></li>
              <li><a href="https://go.dev/doc/modules/layout" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Organizing a Go Module – Estructura Oficial de Proyectos</a></li>
              <li><a href="https://pkg.go.dev/context" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Go Standard Library – Paquete context</a></li>
              <li><a href="https://grpc.io/docs/languages/go/quickstart/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">gRPC Go Quickstart Documentation</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Valida contratos JSON de tus handlers HTTP y pruebas:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="go-microservicios" />

          <div className="bg-teal-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Conecta tus servicios Go con datos escalables
              </h2>
              <p className="text-teal-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Revisa nuestra guía de SQL Avanzado con PostgreSQL o compara estrategias distribuidas en Arquitectura NoSQL.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-teal-700 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-teal-50 transition-all shadow-xl flex items-center gap-3">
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
