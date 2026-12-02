import Link from 'next/link';
import Image from 'next/image';
import {
  Terminal, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Code, Zap, Layers,
  Cpu, ShieldCheck, HelpCircle, ArrowRight, Activity, Boxes, Binary, Bot, Search, Scale
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Python Moderno (3.13+): Tipado Estático, Asyncio, Pydantic v2 y uv (2026)",
  description: "Guía práctica en 12 capítulos sobre Python moderno: JIT, free-threading (PEP 703), Protocolos y genéricos, TaskGroup, Pydantic v2, uv, PyO3, agentes de IA, __slots__ y pytest.",
  openGraph: {
    title: "Python Moderno (3.13+): Tipado Estático, Asyncio, Pydantic v2 y uv (2026)",
    description: "Domina Python en producción con tipado estático estricto, concurrencia estructurada, validación con Pydantic v2 y empaquetado reproducible con uv.",
    url: "https://aldiadetodo.com/guias/python-moderno",
    type: "article",
    images: [{ url: '/images/guias/python.png' }]
  },
  alternates: { canonical: '/guias/python-moderno' },
};

export default function GuiaPythonModerno() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Python Moderno (3.13+): Tipado Estático, Asyncio, Pydantic v2 y uv (2026)',
    description: 'Manual práctico de Python 3.13+ cubriendo compilador JIT, free-threading opcional, tipado estático, asyncio TaskGroup, Pydantic v2, uv, PyO3, memoria y pytest.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/python-moderno',
  };

  const chapters = [
    { id: "01", label: "El JIT en CPython: Estado Real", href: "#jit" },
    { id: "02", label: "Free-threading (PEP 703) sin GIL", href: "#freethreading" },
    { id: "03", label: "Tipado Estático y Protocolos", href: "#typing" },
    { id: "04", label: "Asyncio y TaskGroup", href: "#async" },
    { id: "05", label: "Decoradores y Metaprogramación", href: "#meta" },
    { id: "06", label: "Pydantic v2: Validación Rápida", href: "#pydantic" },
    { id: "07", label: "Empaquetado Moderno con uv", href: "#packaging" },
    { id: "08", label: "Python y Rust con PyO3", href: "#rust-interop" },
    { id: "09", label: "Orquestación de Agentes de IA", href: "#ai-agents" },
    { id: "10", label: "Gestión de Memoria y __slots__", href: "#memory" },
    { id: "11", label: "Testing Robusto con Pytest", href: "#testing" },
    { id: "12", label: "Criterio de Ingeniería Python", href: "#manifesto" },
  ];

  const faqs = [
    {
      q: "¿Sigue valiendo la pena especializarse en Python con los asistentes de código?",
      a: "Sí. Python es el lenguaje principal en ciencia de datos, machine learning, automatización de backend y orquestación de modelos de lenguaje. Precisamente cuando el código se escribe rápido, entender tipado estático, pruebas reproducibles y límites de concurrencia marca la diferencia al mantener sistemas reales."
    },
    {
      q: "¿Qué ofrece exactamente el modo free-threaded (PEP 703) de Python 3.13+?",
      a: "Permite compilar e iniciar CPython sin el Global Interpreter Lock (GIL), habilitando ejecución paralela real de hilos Python sobre varios núcleos de CPU. Es opcional mientras el ecosistema C/C++ termina de adaptar extensiones y conviene validarlo con benchmarks propios antes de adoptarlo en producción."
    },
    {
      q: "¿FastAPI ha reemplazado por completo a Django?",
      a: "No; resuelven necesidades distintas. FastAPI brilla en APIs y microservicios orientados a validación JSON, OpenAPI automático y operaciones asíncronas I/O. Django sigue siendo difícil de superar cuando necesitas ORM maduro, migraciones, autenticación y panel administrativo listos desde el primer día."
    },
    {
      q: "¿Cuál es la diferencia práctica entre threading, multiprocessing y asyncio?",
      a: "asyncio es ideal para cientos o miles de operaciones I/O simultáneas (HTTP, base de datos) en un único hilo; threading sirve para I/O con librerías síncronas o cargas paralelas en builds free-threaded; y multiprocessing aísla trabajo pesado de CPU en procesos separados a costa de mayor RAM."
    },
    {
      q: "¿Qué ventaja real aporta uv frente a pip + venv o Poetry?",
      a: "uv unifica en un único binario escrito en Rust la instalación de versiones de Python, creación de entornos virtuales, resolución ultrarrápida de dependencias y lockfiles reproducibles (uv.lock) mediante pyproject.toml."
    },
    {
      q: "¿Cuándo conviene bajar a Rust con PyO3 en vez de optimizar Python puro?",
      a: "Solo después de medir con un profiler (cProfile, py-spy) y comprobar que un bucle numérico, parser o algoritmo intensivo domina el tiempo de CPU y no existe ya una librería compilada (como NumPy, Polars o Pydantic) que resuelva el problema."
    }
  ];

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-green-50 to-white py-24 border-b border-green-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-green-700 hover:text-green-900 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-green-100">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-10">
            <div className="w-20 h-20 bg-green-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-green-200 rotate-3 border-4 border-white">
              <Terminal className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Python <span className="text-green-600">Moderno</span>: Ingeniería 3.13+
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Code className="w-4 h-4 text-green-500" /> Guía de Desarrollo (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-green-500" /> Edición 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Python 2026: Guía Moderna" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/python.png" alt="Python Moderno 2026" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-green-500 pl-8 bg-green-50 py-8 rounded-r-3xl pr-6">
            Escribir Python profesional hoy significa combinar su legibilidad expresiva con verificación estática de tipos, validación de esquemas en Rust, entornos reproducibles con uv y una comprensión realista de sus modelos de concurrencia.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Python ha dejado atrás la etapa en la que gestionar entornos virtuales era frágil o el tipado era opcional en equipos grandes. Desde la serie 3.11–3.14 de CPython, el lenguaje combina mejoras sostenidas en el intérprete, avances experimentales hacia la compilación JIT y ejecución sin GIL, junto a herramientas modernas como <code>uv</code>, <code>Pydantic v2</code> y <code>ruff</code>. Este manual recorre 12 capítulos prácticos con ejemplos reales listos para producción.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-green-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-green-400" /> Currículo Completo de Python Moderno (12 Capítulos)
            </h2>
            <nav className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {chapters.map((item) => (
                  <a key={item.id} href={item.href} className="flex items-center gap-3 p-4 rounded-2xl hover:bg-white/5 transition-all group no-underline border border-transparent hover:border-green-500/30">
                    <span className="w-8 h-8 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-xs font-black">{item.id}</span>
                    <span className="text-slate-200 font-bold group-hover:text-green-400 transition-colors uppercase tracking-tight text-[10px]">{item.label}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          <h2 id="jit" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-green-600" /> 1. El JIT en CPython: Qué Cambia Realmente en Rendimiento
          </h2>
          <p>
            El esfuerzo continuo de Faster CPython desde Python 3.11 introdujo el intérprete adaptativo especializado y abrió la puerta en Python 3.13/3.14 a un compilador JIT basado en plantillas copy-and-patch. A diferencia de promesas exageradas, este JIT evoluciona de forma gradual: todavía no convierte a Python en C++, y las cargas intensivas en bucles numéricos siguen beneficiándose mucho más de librerías vectorizadas en C/Rust o NumPy.
          </p>
          <p>
            Lo relevante para tu arquitectura es el principio práctico: antes de cambiar de lenguaje por miedo al rendimiento, mide dónde se gasta el tiempo. En aplicaciones web y pipelines de datos, el 80% del tiempo suele irse en red, base de datos o serialización JSON, no en el bytecode de Python.
          </p>

          <h2 id="freethreading" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-green-600" /> 2. Free-threading (PEP 703): Concurrencia sin GIL
          </h2>
          <p>
            Históricamente el Global Interpreter Lock (GIL) impedía que dos hilos ejecutaran bytecode Python al mismo tiempo dentro de un mismo proceso, protegiendo los contadores de referencia de CPython. Con el PEP 703, Python 3.13 incorporó soporte experimental —y en maduración en 3.14+— para compilaciones free-threaded donde el GIL puede desactivarse.
          </p>
          <p>
            Esto abre la puerta a paralelizar cálculo en CPU compartiendo estructuras en memoria sin replicar gigabytes por proceso, aunque exige comprobar que todas tus extensiones nativas declaren compatibilidad con threads sin bloqueo global para no reactivar el GIL silenciosamente al importarlas.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Modelo</th>
                  <th>Ideal para</th>
                  <th>Sobrecarga RAM</th>
                  <th>Riesgo principal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>asyncio</code></td>
                  <td>Miles de peticiones I/O HTTP/BD</td>
                  <td>Muy baja (1 proceso, 1 hilo)</td>
                  <td>Bloquear el event loop con llamadas síncronas</td>
                </tr>
                <tr>
                  <td><code>threading</code> (con GIL)</td>
                  <td>Drivers I/O síncronos en paralelo</td>
                  <td>Baja</td>
                  <td>Sin ganancia en CPU puro Python</td>
                </tr>
                <tr>
                  <td><code>threading</code> (free-threaded)</td>
                  <td>CPU multi-core en memoria compartida</td>
                  <td>Baja-media</td>
                  <td>Race conditions y extensiones C incompatibles</td>
                </tr>
                <tr>
                  <td><code>multiprocessing</code></td>
                  <td>Aislamiento duro de CPU puro</td>
                  <td>Alta (duplica intérprete)</td>
                  <td>Costo de serialización IPC (pickle)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="typing" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-green-600" /> 3. Tipado Estático Moderno: Protocolos y Genéricos PEP 695
          </h2>
          <p>
            El tipado en Python moderno ya no depende de verbosidad antigua con <code>TypeVar</code> manual. Con la sintaxis PEP 695 introducida en Python 3.12+ puedes declarar parámetros genéricos concisos directamente en funciones y clases, y combinarlos con <code>Protocol</code> (tipado estructural) para definir contratos por comportamiento en vez de herencias rígidas.
          </p>
          <pre><code>{`from typing import Protocol

class RepositorioLectura(Protocol):
    def obtener_por_id(self, item_id: int) -> dict[str, object] | None: ...

# Sintaxis moderna PEP 695 para genéricos sin boilerplate de TypeVar
def primero_o_defecto[T](elementos: list[T], defecto: T) -> T:
    return elementos[0] if elementos else defecto

def cargar_titulo(repo: RepositorioLectura, item_id: int) -> str:
    registro = repo.obtener_por_id(item_id)
    if registro is None:
        return "Sin título"
    return str(registro.get("titulo", "Sin título"))`}</code></pre>

          <h2 id="async" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-green-600" /> 4. Concurrencia Estructurada: Asyncio y TaskGroup
          </h2>
          <p>
            Durante años, lanzar tareas en segundo plano con <code>asyncio.gather</code> dejaba corrutinas huérfanas si una fallaba antes que las demás o si se olvidaba esperar su cancelación. <code>asyncio.TaskGroup</code> (Python 3.11+) implementa concurrencia estructurada: cuando sales del bloque <code>async with</code>, todas las tareas han terminado o, si una lanza excepción, las restantes se cancelan limpiamente y los fallos se agrupan en un <code>ExceptionGroup</code>.
          </p>
          <pre><code>{`import asyncio

async def consultar_servicio(nombre: str, demora: float) -> str:
    await asyncio.sleep(demora)
    return f"{nombre}: ok"

async def recolectar_panel() -> list[str]:
    async with asyncio.TaskGroup() as tg:
        t1 = tg.create_task(consultar_servicio("perfil", 0.1))
        t2 = tg.create_task(consultar_servicio("saldo", 0.15))
    # Aquí ya es seguro leer .result() sin bloqueos ni tareas zombis
    return [t1.result(), t2.result()]`}</code></pre>

          <h2 id="meta" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-green-600" /> 5. Decoradores y Metaprogramación sin Abusos
          </h2>
          <p>
            Decoradores, descriptores y clases base permiten reducir código repetitivo en logging, reintentos, autorización o registro de endpoints. La regla de mantenibilidad es conservar intactos los metadatos y la firma de la función decorada usando <code>functools.wraps</code> y tipado con <code>ParamSpec</code> para no cegar al analizador estático ni al IDE. Evita metaclases personalizadas siempre que un decorador de clase o <code>__init_subclass__</code> resuelva el mismo diseño con menor magia implícita.
          </p>
          <pre><code>{`from functools import wraps
from typing import Callable

def registrar_llamada[**P, R](fn: Callable[P, R]) -> Callable[P, R]:
    @wraps(fn)  # Conserva __name__, docstring y firma para mypy/pyright
    def wrapper(*args: P.args, **kwargs: P.kwargs) -> R:
        return fn(*args, **kwargs)
    return wrapper`}</code></pre>

          <h2 id="pydantic" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" /> 6. Pydantic v2: Validación de Contratos con Núcleo en Rust
          </h2>
          <p>
            En los bordes del sistema (cuerpos HTTP, variables de entorno o respuestas de LLMs), las anotaciones de Python por sí solas no validan datos en tiempo de ejecución. <strong>Pydantic v2</strong> ejecuta su motor de validación en Rust (<code>pydantic-core</code>), validando y serializando payloads JSON complejos con restricciones declarativas claras.
          </p>
          <pre><code>{`from pydantic import BaseModel, Field, field_validator

# ❌ Mal: recibir dict sin validar y acceder con llaves propensas a KeyError o tipos rotos
# total = float(payload["monto"])

# ✅ Bien: validar contrato estricto en el borde de entrada con Pydantic v2
class OrdenPago(BaseModel):
    cliente_id: int = Field(gt=0)
    monto: float = Field(gt=0, le=50000)
    moneda: str = Field(pattern="^(USD|EUR|PEN|MXN)$")

    @field_validator("moneda")
    @classmethod
    def normalizar_moneda(cls, v: str) -> str:
        return v.upper()`}</code></pre>

          <h2 id="packaging" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Boxes className="w-8 h-8 text-green-600" /> 7. Gestión de Proyectos y Entornos con uv y pyproject.toml
          </h2>
          <p>
            El ecosistema se estandarizó alrededor de <code>pyproject.toml</code> (PEP 621), dejando atrás configuraciones dispersas entre <code>setup.py</code>, <code>requirements.txt</code> sin hashes y gestores incompatibles. Herramientas como <strong>uv</strong> (de Astral) resuelven el árbol de dependencias en milisegundos, generan un <code>uv.lock</code> determinista multiplataforma y permiten ejecutar herramientas aisladas sin contaminar el sistema global.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Flujo / Herramienta</th>
                  <th>Lockfile estándar</th>
                  <th>Velocidad de resolución</th>
                  <th>Gestión de versiones Python</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>pip</code> + <code>venv</code></td>
                  <td>No nativo (<code>pip freeze</code> básico)</td>
                  <td>Moderada</td>
                  <td>No integrada</td>
                </tr>
                <tr>
                  <td>Poetry</td>
                  <td>Sí (<code>poetry.lock</code>)</td>
                  <td>Media</td>
                  <td>Externa (<code>pyenv</code>)</td>
                </tr>
                <tr>
                  <td><code>uv</code></td>
                  <td>Sí (<code>uv.lock</code>)</td>
                  <td>Muy rápida (Rust + caché global)</td>
                  <td>Integrada (<code>uv python install</code>)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <pre><code>{`# Flujo reproducible moderno con uv en un proyecto nuevo
uv init servicio-pagos --python 3.13
cd servicio-pagos
uv add fastapi pydantic httpx
uv add --dev pytest pytest-asyncio ruff mypy
uv run pytest`}</code></pre>

          <h2 id="rust-interop" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Binary className="w-8 h-8 text-green-600" /> 8. Interoperabilidad Python y Rust mediante PyO3 y Maturin
          </h2>
          <p>
            Muchos pilares actuales de datos e IA —como Polars, Pydantic v2, Ruff y tokenizers— combinan ergonomía en Python con motores escritos en Rust usando <strong>PyO3</strong> y empaquetados con <strong>maturin</strong>. En lugar de reescribir un backend entero cuando una función crítica consume CPU, basta aislar el cálculo puro (parseo masivo, distancias vectoriales, compresión) en una función Rust compilada como rueda binaria importable desde Python.
          </p>
          <p>
            El flujo local recomendado sigue un orden estricto: primero mide un proceso en ejecución con <code>py-spy</code> o <code>cProfile</code> para confirmar el cuello de botella real; después crea un subproyecto con <code>maturin develop --release</code> exponiendo una única función pura tipada (<code>#[pyfunction]</code>) y compara con benchmarks reales antes de mantener dos lenguajes en el repositorio.
          </p>

          <h2 id="ai-agents" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Bot className="w-8 h-8 text-green-600" /> 9. Orquestación de Agentes y Flujos de IA en Producción
          </h2>
          <p>
            Al construir workflows agénticos o pipelines RAG en Python, la robustez no viene de encadenar prompts más largos, sino de controlar timeouts, cuotas de tokens, reintentos con backoff exponencial y esquemas estrictos entre cada paso. Tratar cada llamada al modelo como un paso de máquina de estados con límite explícito de iteraciones impide bucles infinitos costosos en producción.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Presupuesto acotado:</strong> fija siempre un máximo de pasos (<code>max_steps</code>), timeout por llamada HTTP y tope de tokens acumulados por ejecución.</li>
            <li><strong>Contratos Pydantic en herramientas:</strong> valida cada argumento que el modelo decide enviar a una herramienta antes de tocar archivos, APIs o bases de datos.</li>
            <li><strong>Trazabilidad estructurada:</strong> registra entradas, latencia, modelo exacto y costos por paso para depurar fallos sin repetir llamadas costosas.</li>
          </ul>

          <h2 id="memory" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Scale className="w-8 h-8 text-green-600" /> 10. Gestión de Memoria, Generadores y __slots__
          </h2>
          <p>
            Cada instancia normal de clase en Python crea por defecto un diccionario interno <code>__dict__</code> para almacenar atributos arbitrarios. Si instancias cientos de miles de objetos pequeños de dominio (eventos, coordenadas, registros), declarar <code>__slots__</code> o usar <code>@dataclass(slots=True)</code> evita ese diccionario por instancia y reduce drásticamente la huella de RAM. Combínalo con generadores (<code>yield</code>) para procesar archivos grandes en streaming en lugar de cargar listas enteras en memoria.
          </p>
          <p>
            Recuerda también cómo funciona la recolección en CPython: el conteo de referencias libera objetos al instante en cuanto quedan sin apuntadores, mientras un recolector cíclico secundario limpia referencias circulares (dos nodos apuntándose mutuamente). En cachés o registros de callbacks de larga duración, usa <code>weakref</code> para evitar retener objetos pesados después de que el flujo principal ya terminó con ellos.
          </p>
          <pre><code>{`from dataclasses import dataclass

@dataclass(slots=True, frozen=True)
class EventoMetrica:
    servicio: str
    latencia_ms: float
    codigo_http: int`}</code></pre>

          <h2 id="testing" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-green-600" /> 11. Testing Confiable con Pytest y Parametrización
          </h2>
          <p>
            Un conjunto útil de pruebas en Python evita duplicar boilerplate usando <code>@pytest.mark.parametrize</code> para cubrir casos válidos y límite en un solo test legible, además de <code>pytest-asyncio</code> para verificar corrutinas reales y <code>monkeypatch</code> o repositorios en memoria para aislar dependencias externas. Complementa las pruebas unitarias verificando tipos estáticos con <code>mypy</code> o <code>pyright</code> dentro del mismo pipeline de CI.
          </p>
          <pre><code>{`import pytest
from pydantic import ValidationError

@pytest.mark.parametrize("moneda,valida", [("USD", True), ("PEN", True), ("XYZ", False)])
def test_validacion_moneda(moneda: str, valida: bool) -> None:
    if valida:
        orden = OrdenPago(cliente_id=10, monto=25.0, moneda=moneda)
        assert orden.moneda == moneda
    else:
        with pytest.raises(ValidationError):
            OrdenPago(cliente_id=10, monto=25.0, moneda=moneda)`}</code></pre>

          <h2 id="manifesto" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-green-600" /> 12. Criterio de Ingeniería: Código Claro, Medible y Mantenible
          </h2>
          <p>
            La madurez en Python no consiste en usar la característica más exótica del lenguaje ni metaclases difíciles de leer, sino en entregar código predecible para todo el equipo: contratos explícitos con anotaciones de tipos, validación en la frontera con Pydantic, dependencias fijadas en <code>uv.lock</code> y pruebas rápidas que acompañen cada refactorización.
          </p>
          <p>
            Escenario realista de arquitectura: cuando un servicio FastAPI empieza a degradarse procesando exportaciones CSV pesadas, el paso correcto no es reescribir toda la API de cero; primero se mide con profiler, se sustituye la carga completa en memoria por streaming con generadores y consulta SQL optimizada, y solo si el parseo CPU sigue dominando el perfilado se mueve esa función concreta a Polars o PyO3.
          </p>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-green-600" /> Preguntas Frecuentes sobre Python Moderno
          </h2>
          <div className="space-y-6 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-7 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-green-300 rounded-full p-1 bg-white shadow-sm">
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
              <li><a href="https://docs.python.org/3/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Python 3 Official Documentation</a></li>
              <li><a href="https://peps.python.org/pep-0703/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">PEP 703 – Making the Global Interpreter Lock Optional</a></li>
              <li><a href="https://docs.astral.sh/uv/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">uv Documentation – Gestión de proyectos y lockfiles (Astral)</a></li>
              <li><a href="https://docs.pydantic.dev/latest/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Pydantic v2 Official Documentation</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Valida los payloads JSON de tus modelos Pydantic v2:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="python-moderno" />

          <div className="bg-green-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Lleva estos patrones a producción y bases de datos
              </h2>
              <p className="text-green-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Complementa Python con SQL avanzado en PostgreSQL o ingeniería de prompts estructurados para aplicaciones de IA.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Link href="/guias" className="no-underline bg-white text-green-600 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-green-50 transition-all shadow-xl flex items-center gap-3">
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
