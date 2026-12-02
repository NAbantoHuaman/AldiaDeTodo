import Link from 'next/link';
import Image from 'next/image';
import {
  Rocket, ChevronLeft, BookOpen, CheckCircle, AlertTriangle, Code, Cpu, Zap,
  HelpCircle, ArrowRight, Layers, Lock, Activity, Search, Wrench
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';

export const metadata = {
  title: "Flutter Multiplataforma: Impeller, Dart 3, Arquitectura Limpia y CI/CD (2026)",
  description: "Guía práctica en 12 capítulos sobre Flutter moderno: motor gráfico Impeller, los tres árboles, manejo de estado, Dart 3.x (records y pattern matching), animaciones, Clean Architecture, WebAssembly, golden tests, seguridad y CI/CD.",
  openGraph: {
    title: "Flutter Multiplataforma: Impeller, Dart 3, Arquitectura Limpia y CI/CD (2026)",
    description: "Diseña aplicaciones iOS, Android, escritorio y web con rendimiento fluido, arquitectura modular y entregas automatizadas.",
    url: "https://aldiadetodo.com/guias/flutter-pro",
    type: "article",
    images: [{ url: '/images/guias/flutter.png' }]
  },
  alternates: { canonical: '/guias/flutter-pro' },
};

export default function GuiaFlutter() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Flutter Multiplataforma: Impeller, Dart 3, Arquitectura Limpia y CI/CD (2026)',
    description: 'Manual práctico de Flutter en 12 capítulos cubriendo Impeller, Widget/Element/RenderObject, Riverpod y Bloc, Dart 3.x, animaciones, Clean Architecture, Flutter Web Wasm, testing, seguridad móvil, CI/CD e interoperabilidad nativa.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/flutter-pro',
  };

  const chapters = [
    { id: "01", label: "Motor Impeller sin Shader Jank", href: "#impeller" },
    { id: "02", label: "Los Tres Árboles de Flutter", href: "#trees" },
    { id: "03", label: "State Management Práctico", href: "#state" },
    { id: "04", label: "Dart 3.x: Records & Patterns", href: "#dart4" },
    { id: "05", label: "Animaciones a 60–120 FPS", href: "#animations" },
    { id: "06", label: "Clean Architecture por Features", href: "#architecture" },
    { id: "07", label: "Flutter Web y WasmGC", href: "#web-wasm" },
    { id: "08", label: "Widget Tests & Golden Tests", href: "#testing" },
    { id: "09", label: "Seguridad Móvil y Binarios", href: "#security" },
    { id: "10", label: "CI/CD: Build y Firma Automática", href: "#cicd" },
    { id: "11", label: "FFI e Interop Nativo", href: "#interop" },
    { id: "12", label: "Criterio de Ingeniería Mobile", href: "#manifesto" },
  ];

  const faqs = [
    {
      q: "¿Qué problema resolvió realmente Impeller frente a Skia?",
      a: "En Skia, ciertos shaders complejos se compilaban en tiempo de ejecución la primera vez que aparecía una sombra o animación, causando micro-tirones (shader compilation jank) en el primer uso. Impeller precompila un conjunto acotado de shaders durante el build usando Metal (iOS) y Vulkan (Android), ofreciendo frame times consistentes desde la primera apertura."
    },
    {
      q: "¿Qué pasó con los macros experimentales de Dart y qué usamos hoy?",
      a: "El equipo de Dart decidió suspender el proyecto experimental de macros del lenguaje por su impacto en tiempos de compilación e IDE, priorizando mejorar las capacidades estables de Dart 3.x (records, sealed classes, pattern matching) y acelerar herramientas basadas en build_runner o generación explícita de código cuando hace falta."
    },
    {
      q: "¿Cuándo elegir Riverpod frente a Bloc o ValueNotifier?",
      a: "Para pantallas sencillas o formularios locales, ValueNotifier y StatefulWidget bastan sin añadir librerías. Riverpod destaca por inyección de dependencias reactiva limpia en equipos medianos; Bloc resulta muy cómodo cuando varias personas prefieren separación rígida de Eventos -> Estados trazables y pruebas unitarias estrictas."
    },
    {
      q: "¿Cuándo conviene usar Flutter Web frente a Next.js o React?",
      a: "Flutter Web (especialmente compilado a WasmGC) es excelente para paneles internos complejos, editores gráficos o herramientas tipo SaaS tras login donde ya compartes código con la app móvil. Para portales editoriales, landing pages o comercio electrónico que dependen de SEO clásico e indexación de texto HTML rápido, un framework web tradicional basado en DOM sigue siendo superior."
    },
    {
      q: "¿Por qué es buena práctica marcar widgets con const siempre que sea posible?",
      a: "Un widget const se instancia en tiempo de compilación y Flutter reutiliza la referencia idéntica cuando el padre se reconstruye, deteniendo cascadas de rebuild innecesarias en subárboles estáticos de la pantalla."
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
              <Rocket className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tight leading-[1.05] font-outfit mb-8">
            Flutter <span className="text-blue-600">Multiplataforma</span>: Impeller &amp; Dart 3
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Cpu className="w-4 h-4 text-blue-500" /> Desarrollo Móvil (12 capítulos)</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-100 px-4 py-2 rounded-xl text-slate-900"><Zap className="w-4 h-4 text-blue-500" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-16">
        <Breadcrumbs title="Flutter Multiplataforma" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/flutter.png" alt="Flutter Multiplataforma" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-600 leading-relaxed mb-10 font-medium italic border-l-4 border-blue-500 pl-8 bg-blue-50 py-8 rounded-r-3xl pr-6">
            Construir una app móvil profesional con Flutter implica mucho más que anidar Columns y Rows: exige comprender cómo pinta Impeller cada frame, aislar el estado por funcionalidades y automatizar pruebas y firmas de tienda desde el primer día.
          </p>

          <p className="mb-12 font-medium text-slate-700">
            Flutter permite entregar experiencias nativas en iOS, Android, escritorio y aplicaciones web tipo SaaS desde un único código base compilado directamente a código máquina ARM. Sin embargo, los proyectos crecen rápido y se vuelven difíciles de mantener si mezclan llamadas HTTP dentro de widgets o carecen de pipeline de despliegue. Esta guía recorre 12 capítulos prácticos orientados a aplicaciones mantenibles en producción.
          </p>

          <div className="not-prose bg-slate-950 rounded-[40px] p-10 mb-20 border border-slate-800 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -mr-40 -mt-40"></div>
            <h2 className="text-2xl font-black !text-white mb-8 flex items-center gap-3 mt-0 relative z-10">
              <BookOpen className="w-6 h-6 text-blue-400" /> Currículo Completo de Flutter Pro (12 Capítulos)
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

          <h2 id="impeller" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600" /> 1. Motor Impeller: Gráficos Fluidos sin Compilación en Vivo
          </h2>
          <p>
            Durante años el principal punto débil visual de Flutter fueron los pequeños tirones al abrir por primera vez animaciones con desenfoques o gradientes complejos bajo Skia. El motor <strong>Impeller</strong> —activo por defecto en iOS y dispositivos Android modernos sobre Vulkan/Metal— precompila todos los shaders necesarios al generar el binario, eliminando pausas imprevistas durante el scroll a 60 o 120 FPS y reduciendo errores de frame budget (16.6 ms a 60 Hz, 8.3 ms a 120 Hz).
          </p>
          <p>
            Para diagnosticar caídas reales de cuadros nunca midas rendimiento en modo Debug (corre con aserciones y JIT sin optimizar); utiliza siempre el perfil <strong>Profile Mode</strong> sobre un teléfono físico conectado a Flutter DevTools, inspeccionando la línea temporal del hilo UI y el hilo Raster para distinguir entre reconstrucciones excesivas en Dart o efectos costosos como múltiples <code>BackdropFilter</code> apilados y recortes con <code>saveLayer</code>.
          </p>

          <h2 id="trees" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600" /> 2. Los Tres Árboles: Widget, Element y RenderObject
          </h2>
          <p>
            Cada vez que llamas <code>setState</code> o cambia un estado observado, Flutter reconstruye <strong>Widgets</strong> (configuraciones inmutables baratas de crear), pero compara y reutiliza los <strong>Elements</strong> (quienes mantienen estado y contexto de ciclo de vida) y solo vuelve a medir o repintar los <strong>RenderObjects</strong> cuyas propiedades visuales cambiaron realmente.
          </p>
          <pre><code>{`// ❌ Mal: reconstruir toda una vista compleja cuando solo cambia un contador pequeño
// setState(() => contador++); en la raíz de toda la pantalla sin const ni subárboles aislados

// ✅ Bien: usar const en hijos estáticos y aislar animaciones/cambios frecuentes
class TarjetaMetrica extends StatelessWidget {
  const TarjetaMetrica({super.key, required this.totalNotifier});
  final ValueNotifier<int> totalNotifier;

  @override
  Widget build(BuildContext context) {
    return RepaintBoundary(
      child: Column(
        children: [
          const Text('Operaciones hoy'), // No se recrea ni invalida al cambiar el contador
          ValueListenableBuilder<int>(
            valueListenable: totalNotifier,
            builder: (_, total, __) => Text('\$total', style: Theme.of(context).textTheme.headlineMedium),
          ),
        ],
      ),
    );
  }
}`}</code></pre>

          <h2 id="state" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Activity className="w-8 h-8 text-blue-600" /> 3. State Management Práctico: Estado Efímero vs Compartido
          </h2>
          <p>
            No existe una única librería obligatoria para gestionar estado en Flutter; el error habitual consiste en meter dentro de Bloc o Riverpod un simple índice de pestaña o controlador de formulario local que pertenece al widget, o al revés, propagar estado global de sesión pasando callbacks por seis capas de widgets.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Enfoque</th>
                  <th>Curva</th>
                  <th>Mejor escenario</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>StatefulWidget</code> / <code>ValueNotifier</code></td>
                  <td>Muy baja (nativo)</td>
                  <td>Estado local de formulario, tabs, toggles o animaciones aisladas</td>
                </tr>
                <tr>
                  <td>Riverpod (Notifier / AsyncNotifier)</td>
                  <td>Media</td>
                  <td>Caché asíncrona reactiva, inyección modular y pruebas limpias</td>
                </tr>
                <tr>
                  <td>Bloc / Cubit</td>
                  <td>Media</td>
                  <td>Equipos grandes que requieren flujo estricto Evento -&gt; Estado</td>
                </tr>
              </tbody>
            </table>
          </div>

          <pre><code>{`// Ejemplo conciso de estado desacoplado sin dependencias externas pesadas
class CarritoController extends ChangeNotifier {
  final List<String> _items = [];
  List<String> get items => List.unmodifiable(_items);

  void agregar(String sku) {
    _items.add(sku);
    notifyListeners();
  }
}`}</code></pre>

          <h2 id="dart4" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600" /> 4. Dart 3.x Moderno: Sealed Classes, Records y Pattern Matching
          </h2>
          <p>
            Las capacidades introducidas desde Dart 3 (<code>sealed class</code>, <code>records</code> anónimos tipados y <code>switch</code> exhaustivo con pattern matching) transformaron la ergonomía diaria de Flutter sin esperar macros experimentales que el equipo de Dart decidió pausar en favor de estabilidad y tiempos cortos de compilación. Modelar los estados de red con clases selladas elimina pantallas rotas por olvidar comprobar casos de carga o error.
          </p>
          <pre><code>{`sealed class EstadoPerfil {}
final class Cargando extends EstadoPerfil {}
final class ErrorCarga extends EstadoPerfil {
  ErrorCarga(this.mensaje);
  final String mensaje;
}
final class PerfilListo extends EstadoPerfil {
  PerfilListo(this.nombre, this.verificado);
  final String nombre;
  final bool verificado;
}

Widget construirVista(EstadoPerfil estado) {
  return switch (estado) {
    Cargando() => const CircularProgressIndicator(),
    ErrorCarga(:final mensaje) => Text('Ocurrió un fallo: \$mensaje'),
    PerfilListo(:final nombre, verificado: true) => Text('Bienvenido, \$nombre (verificado)'),
    PerfilListo(:final nombre, verificado: false) => Text('Completa tu verificación, \$nombre'),
  };
}`}</code></pre>

          <h2 id="animations" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600" /> 5. Animaciones de Calidad sin Bloquear el Hilo UI
          </h2>
          <p>
            Comienza siempre por <strong>animaciones implícitas</strong> (<code>AnimatedContainer</code>, <code>AnimatedOpacity</code>, <code>AnimatedSwitcher</code>) que interpolan cambios visuales en una línea sin gestionar controladores manualmente. Cuando necesites coreografías sincronizadas o físicas personalizadas con <code>AnimationController</code>, pasa el contenido estático a través del parámetro <code>child</code> de <code>AnimatedBuilder</code> para animar solo la transformación o el color sin reconstruir textos e íconos en cada frame.
          </p>
          <p>
            En controladores explícitos añade <code>SingleTickerProviderStateMixin</code> (o <code>TickerProviderStateMixin</code> si manejas varios relojes de animación en el mismo estado) y recuerda llamar siempre <code>controller.dispose()</code> antes de <code>super.dispose()</code> para liberar recursos de ticker al cerrar la pantalla.
          </p>

          <h2 id="architecture" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600" /> 6. Clean Architecture Pragmática por Features
          </h2>
          <p>
            Organizar carpetas por capas globales gigantes (<code>/models</code>, <code>/controllers</code>, <code>/views</code>) obliga a saltar entre cinco directorios para tocar una pantalla. Agrupar primero por funcionalidad (<strong>feature-first</strong>: <code>features/pagos/</code>, <code>features/catalogo/</code>) y mantener dentro una separación simple entre UI, aplicación/estado y repositorios de datos te permite borrar o refactorizar un módulo completo sin efectos colaterales.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Regla de dependencias hacia adentro:</strong> las pantallas nunca importan detalles crudos de SQLite ni clientes HTTP; consumen métodos claros de un repositorio con DTOs ya mapeados a entidades limpias.</li>
            <li><strong>Enrutamiento centralizado:</strong> define rutas tipadas, redirecciones por sesión y manejo de deep links en un módulo único (<code>go_router</code>) separado de la UI individual.</li>
          </ul>
          <pre><code>{`lib/
├── core/               # Router (go_router), cliente HTTP, tema y errores base
├── features/
│   ├── auth/
│   │   ├── data/       # Fuentes remotas y repositorio concreto
│   │   ├── domain/     # Entidades puras e interfaz AuthRepository
│   │   └── presentation/ # Pantallas, widgets y controlador/cubit
│   └── finanzas/
└── main.dart`}</code></pre>

          <h2 id="web-wasm" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600" /> 7. Flutter Web y WasmGC: Fortalezas y Límites SEO
          </h2>
          <p>
            El compilador de Flutter Web hacia <strong>WebAssembly con Garbage Collection (WasmGC)</strong> mejora notablemente fluidez de gráficos y tiempos de arranque en navegadores modernos. Sin embargo, ser honestos en arquitectura evita errores costosos: al dibujar sobre canvas en lugar de HTML semántico tradicional, Flutter Web no es la herramienta adecuada para blogs, medios de noticias o ecommerce público que necesitan indexación SEO profunda, carga ultraligera en móviles lentos y lectura instantánea de HTML.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Criterio</th>
                  <th>Flutter Móvil (iOS / Android)</th>
                  <th>Flutter Web (CanvasKit / WasmGC)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Rendimiento gráfico</td>
                  <td>Nativo ARM + Impeller (60–120 FPS)</td>
                  <td>Muy fluido en Wasm para dashboards/apps ricas</td>
                </tr>
                <tr>
                  <td>SEO e indexación de contenido</td>
                  <td>No aplica (tiendas App Store / Play)</td>
                  <td>Limitado frente a HTML SSR (Next.js / Astro)</td>
                </tr>
                <tr>
                  <td>Caso ideal</td>
                  <td>Apps de consumidor, banca, logística, retail</td>
                  <td>Apps internas SaaS y editores compartidos tras login</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="testing" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-blue-600" /> 8. Testing Piramidal: Unit, Widget y Golden Tests
          </h2>
          <p>
            Una estrategia equilibrada en Flutter ejecuta decenas de pruebas rápidas en milisegundos sin emulador: unit tests para lógica pura de repositorios y controladores, <strong>Widget Tests</strong> para verificar flujos de usuario simulando toques y estados de error, y <strong>Golden Tests</strong> (comparación píxel a píxel de componentes críticos) en un entorno CI consistente para evitar regresiones visuales inesperadas al actualizar dependencias.
          </p>
          <pre><code>{`import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('El botón muestra texto de guardado y responde al toque', (tester) async {
    var pulsado = false;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ElevatedButton(
            onPressed: () => pulsado = true,
            child: const Text('Guardar'),
          ),
        ),
      ),
    );

    await tester.tap(find.text('Guardar'));
    await tester.pump();
    expect(pulsado, isTrue);
  });
}`}</code></pre>

          <h2 id="security" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-blue-600" /> 9. Seguridad Móvil: Almacenamiento, Ofuscación y Secretos
          </h2>
          <p>
            Regla innegociable en desarrollo móvil: <strong>cualquier clave API embebida en el binario de la app (aunque uses <code>--dart-define</code> o <code>.env</code>) puede extraerse mediante ingeniería inversa</strong>. Nunca guardes secretos administrativos ni API keys de pago en Flutter; enruta llamadas sensibles a través de tu backend propio. Para tokens de sesión del usuario utiliza almacenamiento cifrado del sistema operativo (<code>flutter_secure_storage</code> sobre Keychain/EncryptedSharedPreferences) y compila releases con <code>--obfuscate --split-debug-info</code> conservando los mapas de símbolos para descifrar stack traces de crashes.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Proxy backend:</strong> si integras servicios externos de pago o IA, autentica al usuario contra tu servidor y firma allí las peticiones privilegiadas.</li>
            <li><strong>Endurecimiento de red:</strong> aplica TLS estricto (evita tráfico HTTP claro en producción) y evalúa certificate pinning en aplicaciones financieras o de alta sensibilidad, previendo rotación de certificados.</li>
            <li><strong>Protección local:</strong> combina bloqueos biométricos del dispositivo mediante <code>local_auth</code> con tiempos de expiración cortos en tokens de refresco.</li>
          </ul>

          <h2 id="cicd" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-blue-600" /> 10. CI/CD Automático: Análisis, Pruebas y Firma de Tiendas
          </h2>
          <p>
            Subir compilaciones generadas manualmente desde la laptop de un desarrollador tarde o temprano rompe credenciales, versiones o entornos. Configura GitHub Actions o Codemagic para correr <code>dart analyze</code>, <code>flutter test</code> en cada pull request y automatizar mediante Fastlane la firma de Android App Bundles (<code>.aab</code> con keystore almacenado en secretos cifrados) y archivos iOS (<code>.ipa</code> con certificados gestionados con Match o App Store Connect API) hacia Play Internal Testing y TestFlight.
          </p>
          <pre><code>{`# .github/workflows/flutter-ci.yml
name: Flutter CI
on: [push, pull_request]
jobs:
  verificar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: subosito/flutter-action@v2
        with:
          channel: stable
          cache: true
      - run: flutter pub get
      - run: dart analyze --fatal-infos
      - run: flutter test
      - run: flutter build apk --release --obfuscate --split-debug-info=build/symbols`}</code></pre>

          <h2 id="interop" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600" /> 11. Interoperabilidad Nativa: Pigeon, JNIgen y Dart FFI
          </h2>
          <p>
            Cuando una funcionalidad exige acceder a SDKs nativos de cámara, biometría avanzada o librerías C/Rust locales, evita escribir canales de texto frágiles a mano (<code>MethodChannel</code> propenso a errores de nombres). Para APIs de Kotlin/Swift utiliza <strong>Pigeon</strong> (genera puentes tipados entre Dart y código nativo); para motores de cómputo compartido escritos en Rust o C++, emplea <strong>dart:ffi</strong> o <code>flutter_rust_bridge</code> ejecutándolo fuera del hilo principal en un Isolate separado.
          </p>
          <p>
            Con <code>Isolate.run(() =&gt; procesarImagenNativa(bytes))</code> en Dart moderno trasladas operaciones FFI pesadas a un hilo secundario sin gestionar puertos manualmente, manteniendo fluida la interfaz durante compresiones, firmas criptográficas o análisis locales.
          </p>

          <h2 id="manifesto" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-blue-600" /> 12. Criterio de Ingeniería Mobile: Simplicidad que Escala
          </h2>
          <p>
            Las apps móviles mejor valoradas no destacan por tener diez capas de abstracción ni paquetes innecesarios, sino por responder de inmediato al toque, manejar con elegancia la falta de conexión temporal, respetar tipografías y accesibilidad del sistema operativo y entregar actualizaciones frecuentes sin regresiones gracias a pruebas automatizadas y CI/CD confiable.
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700">
            <li><strong>Checklist antes de enviar a App Store / Google Play:</strong> verifica modo Profile en dispositivos gama media reales, revisa tamaños finales del bundle (<code>flutter build appbundle --analyze-size</code>), valida etiquetas <code>Semantics</code> para lectores de pantalla y prueba restauración de sesión tras matar el proceso.</li>
          </ul>

          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600" /> Preguntas Frecuentes sobre Flutter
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
              <li><a href="https://docs.flutter.dev/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Flutter Official Documentation</a></li>
              <li><a href="https://docs.flutter.dev/perf/impeller" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Flutter Impeller Rendering Engine Overview</a></li>
              <li><a href="https://dart.dev/language/patterns" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Dart 3 Language – Patterns, Records &amp; Sealed Classes</a></li>
              <li><a href="https://docs.flutter.dev/deployment/cd" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline font-medium">Continuous Delivery with Flutter (CI/CD Official Guide)</a></li>
            </ul>
            <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-600">Valida respuestas JSON consumidas por tus apps Flutter:</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition">
                Formateador y Validador JSON Online
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="flutter-pro" />

          <div className="bg-blue-600 rounded-[40px] p-10 md:p-16 mt-20 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-5xl font-black font-outfit mt-0 mb-6 !text-white leading-tight">
                Completa tu perfil con backend, Rust o React 19
              </h2>
              <p className="text-blue-50 text-lg leading-relaxed mb-10 font-medium max-w-2xl">
                Explora nuestras guías de Go para microservicios, Rust FFI o React 19 para tus aplicaciones web enfocadas en SEO.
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
