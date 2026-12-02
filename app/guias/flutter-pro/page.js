import Link from 'next/link';
import Image from 'next/image';
import {
  Rocket, ChevronLeft, BookOpen, Code, Layers, Cpu, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, ExternalLink, Zap, Smartphone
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
  title: "Flutter y Dart desde Cero: Guía Completa para Crear Apps Móviles (2026)",
  description: "Aprende Flutter y Dart desde cero paso a paso en 15 capítulos: SDK, null-safety, widgets, Column/Row/Expanded, StatefulWidget, ListView, formularios, navegación, APIs REST y 6 apps reales.",
  openGraph: {
    title: "Flutter y Dart desde Cero: Guía Completa para Crear Apps Móviles (2026)",
    description: "Curso progresivo de Flutter y Dart en 4 niveles con ejercicios resueltos, errores comunes, glosario y 6 proyectos prácticos.",
    url: "https://aldiadetodo.com/guias/flutter-pro",
    type: "article",
    images: [{ url: '/images/guias/flutter.png' }]
  },
  alternates: { canonical: '/guias/flutter-pro' },
};

const chapters = [
  { id: "01", label: "¿Qué es Flutter y cómo compila Android, iOS y Web?", href: "#que-es-flutter" },
  { id: "02", label: "Instalación, flutter doctor, emulador y VS Code", href: "#instalacion-flutter" },
  { id: "03", label: "Dart básico: var, final, const y null-safety (?/??)", href: "#dart-basico" },
  { id: "04", label: "Colecciones, clases con required y async/await en Dart", href: "#dart-colecciones-clases" },
  { id: "05", label: "Todo es un Widget: MaterialApp, Scaffold y Hot Reload", href: "#primer-widget" },
  { id: "06", label: "Layouts cotidianos: Column, Row, Padding y Expanded", href: "#layouts-flutter" },
  { id: "07", label: "StatelessWidget vs StatefulWidget y setState()", href: "#stateless-stateful" },
  { id: "08", label: "Listas eficientes con ListView.builder, Card y ListTile", href: "#listas-tarjetas" },
  { id: "09", label: "Formularios, TextEditingController y validadores", href: "#formularios-flutter" },
  { id: "10", label: "Navegación entre pantallas: Navigator y GoRouter", href: "#navegacion-rutas" },
  { id: "11", label: "Consumir APIs REST con http, jsonDecode y FutureBuilder", href: "#apis-futurebuilder" },
  { id: "12", label: "Persistencia local con shared_preferences y SQLite", href: "#persistencia-local" },
  { id: "13", label: "Escalar estado: ValueNotifier, Provider y Riverpod", href: "#estado-avanzado" },
  { id: "14", label: "Temas Material 3, modo oscuro y compilar APK/Bundle", href: "#temas-publicacion" },
  { id: "15", label: "Ecosistema Flutter: Riverpod, Dio, Firebase y Play Store", href: "#ecosistema-flutter" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Primeros Pasos con Flutter y Dart",
    subtitle: "Configuración, fundamentos del lenguaje Dart y primeros widgets",
    chapters: [
      { id: "fl-01", num: "01", label: "¿Qué es Flutter?", href: "#que-es-flutter" },
      { id: "fl-02", num: "02", label: "Instalar y flutter doctor", href: "#instalacion-flutter" },
      { id: "fl-03", num: "03", label: "Dart básico y null-safety", href: "#dart-basico" },
      { id: "fl-04", num: "04", label: "Colecciones, clases y async", href: "#dart-colecciones-clases" },
      { id: "fl-05", num: "05", label: "Primer Widget y Hot Reload", href: "#primer-widget" },
    ],
  },
  {
    levelNumber: 2,
    title: "Diseño Visual y Estado",
    subtitle: "Layouts flexibles, setState, listas largas, formularios y pantallas",
    chapters: [
      { id: "fl-06", num: "06", label: "Column, Row y Expanded", href: "#layouts-flutter" },
      { id: "fl-07", num: "07", label: "Stateless vs Stateful", href: "#stateless-stateful" },
      { id: "fl-08", num: "08", label: "ListView.builder y Cards", href: "#listas-tarjetas" },
      { id: "fl-09", num: "09", label: "Formularios y validación", href: "#formularios-flutter" },
      { id: "fl-10", num: "10", label: "Navegación entre pantallas", href: "#navegacion-rutas" },
    ],
  },
  {
    levelNumber: 3,
    title: "Apps Conectadas y Producción",
    subtitle: "APIs HTTP, guardado local, estado reactivo y compilación móvil",
    chapters: [
      { id: "fl-11", num: "11", label: "APIs REST y FutureBuilder", href: "#apis-futurebuilder" },
      { id: "fl-12", num: "12", label: "Persistencia local", href: "#persistencia-local" },
      { id: "fl-13", num: "13", label: "ValueNotifier y Riverpod", href: "#estado-avanzado" },
      { id: "fl-14", num: "14", label: "Material 3 y compilar APK", href: "#temas-publicacion" },
    ],
  },
  {
    levelNumber: 4,
    title: "Ecosistema Flutter",
    subtitle: "Herramientas profesionales y lanzamiento en tiendas",
    chapters: [
      { id: "fl-15", num: "15", label: "Ecosistema Flutter", href: "#ecosistema-flutter" },
    ],
  },
];

const glossaryTerms = [
  { term: "Widget", definition: "Bloque visual o estructural fundamental en Flutter: botones, textos, márgenes y pantallas enteras son widgets.", example: "Text('Hola Flutter')" },
  { term: "Widget Tree", definition: "Jerarquía anidada de widgets padre e hijo que describe la interfaz actual de tu pantalla.", example: "Scaffold -> Column -> [Text, Button]" },
  { term: "Hot Reload", definition: "Recarga visual en menos de 1 segundo que inyecta cambios de código manteniendo el estado actual de la app.", example: "Guardar en VS Code (Ctrl + S)" },
  { term: "Null Safety (?, ??)", definition: "Sistema de tipos de Dart que impide valores null accidentales salvo que los permitas explícitamente con ?.", example: "String? apodo; print(apodo ?? 'Invitado');" },
  { term: "final vs const en Dart", definition: "final se asigna una única vez al ejecutarse; const es fijo desde compilación (acelera widgets estáticos).", example: "const SizedBox(height: 16)" },
  { term: "MaterialApp y Scaffold", definition: "MaterialApp envuelve toda la app con tema y rutas; Scaffold dibuja barra superior, cuerpo y botón flotante.", example: "Scaffold(appBar: AppBar(...), body: ...)" },
  { term: "Column y Row", definition: "Widgets contenedores que apilan hijos verticalmente (Column) u horizontalmente (Row).", example: "Column(children: [Text('A'), Text('B')])" },
  { term: "Expanded", definition: "Envuelve un hijo dentro de Row o Column para que ocupe el espacio restante sin desbordar la pantalla.", example: "Expanded(child: Text('Título largo...'))" },
  { term: "StatelessWidget", definition: "Widget sin memoria mutable propia: solo depende de los parámetros recibidos al construirse.", example: "class Etiqueta extends StatelessWidget" },
  { term: "StatefulWidget y setState", definition: "Widget con objeto State mutable; llamar a setState(...) avisa a Flutter para redibujar cambios.", example: "setState(() => contador++);" },
  { term: "ListView.builder", definition: "Lista con desplazamiento perezoso (lazy) que únicamente construye los elementos visibles en pantalla.", example: "ListView.builder(itemCount: n, itemBuilder: ...)" },
  { term: "TextEditingController", definition: "Controlador para leer, modificar o limpiar el texto de un TextField (recuerda hacer .dispose() al cerrar).", example: "final _ctrl = TextEditingController();" },
  { term: "Navigator / GoRouter", definition: "Sistemas para navegar entre pantallas apiladas (push/pop) y manejar URLs profundas.", example: "Navigator.push(context, ...)" },
  { term: "Future y FutureBuilder", definition: "Future representa una operación asíncrona futura; FutureBuilder pinta UI según loading, error o data.", example: "Future<List<User>> cargarUsuarios() async" },
  { term: "shared_preferences", definition: "Paquete oficial sencillo para guardar ajustes ligeros en el dispositivo (tema oscuro, idioma).", example: "prefs.setBool('dark', true);" },
  { term: "ValueNotifier", definition: "Notificador reactivo nativo sin librerías externas perfecto para escuchar cambios pequeños con ValueListenableBuilder.", example: "final count = ValueNotifier<int>(0);" },
  { term: "ThemeData Material 3", definition: "Configuración global de colores (ColorScheme.fromSeed), tipografías y estilos de botones.", example: "ThemeData(useMaterial3: true)" },
  { term: "AppBundle (.aab) / IPA", definition: "Formatos empaquetados de lanzamiento requeridos por Google Play Store y Apple App Store.", example: "flutter build appbundle" }
];

const faqs = [
  {
    q: "¿Necesito aprender primero Java/Kotlin o Swift antes de empezar Flutter?",
    a: "No. Con aprender fundamentos de Dart (Capítulos 3 y 4) puedes construir aplicaciones completas para Android y iOS desde una sola base de código. Solo necesitarás tocar algo nativo en casos muy avanzados de SDKs específicos."
  },
  {
    q: "¿Puedo compilar apps para iPhone (iOS) desde Windows?",
    a: "Puedes desarrollar y probar toda tu lógica e interfaz en Windows usando el emulador Android o Chrome, pero Apple exige obligatoriamente macOS con Xcode para compilar y publicar el archivo final de iOS (localmente en Mac o mediante CI en la nube como Codemagic)."
  },
  {
    q: "¿Por qué Flutter usa Dart en vez de JavaScript?",
    a: "Dart compila rápido tanto a JIT (permitiendo Hot Reload instantáneo en desarrollo) como a código máquina nativo ARM en producción sin puente JavaScript lento entre código y gráficos."
  },
  {
    q: "¿Qué es esa franja amarilla y negra con texto 'OVERFLOWED BY X PIXELS'?",
    a: "Es el aviso más famoso al empezar layouts en Flutter: significa que pusiste una Row o Column que no cabe en el ancho o alto de la pantalla. Se resuelve envolviendo el hijo largo en Expanded, Flexible o poniendo un SingleChildScrollView."
  },
  {
    q: "¿Debo empezar usando Riverpod o BLoC desde mi primera app?",
    a: "No. Empieza aprendiendo bien StatefulWidget + setState, levantando estado por callbacks y probando ValueNotifier. Cuando tu app tenga más de 5 pantallas compartiendo sesión o carrito complejo, dar el salto a Riverpod será natural."
  },
  {
    q: "¿Cuál es la diferencia práctica entre Hot Reload y Hot Restart?",
    a: "Hot Reload inyecta cambios visuales conservando variables y pantalla actual; Hot Restart reinicia la aplicación desde main() reiniciando todos los estados."
  },
  {
    q: "¿Flutter sirve también para web y escritorio Windows/Mac?",
    a: "Sí. Permite compilar el mismo proyecto para Web, Windows, macOS y Linux. Donde más destaca sigue siendo aplicaciones móviles Android/iOS y herramientas ricas tipo tablero o TPV."
  },
  {
    q: "¿Por qué conviene añadir 'const' delante de SizedBox(height: 16) o Icon(...)?",
    a: "Porque le indicas a Flutter que ese widget jamás cambia y puede reutilizar la misma instancia en memoria sin reconstruirlo durante animaciones o setState."
  }
];

export default function GuiaFlutterCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Flutter y Dart desde Cero: Guía Completa para Crear Apps Móviles (2026)',
    description: 'Guía progresiva de Flutter y Dart en 15 capítulos y 4 niveles: instalación, null-safety, widgets, layouts, estado, navegación, APIs y 6 apps.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-27',
    dateModified: '2026-12-01',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/flutter-pro',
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
              <Smartphone className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Flutter y Dart desde Cero: <span className="text-blue-600">Apps Android e iOS Reales</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Construye aplicaciones móviles fluidas desde una sola base de código: 15 capítulos paso a paso cubriendo Dart esencial, layouts, estado, listas, formularios, APIs REST y 6 apps completas.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-blue-600" /> 15 capítulos progresivos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-blue-600" /> Dart 3 + Material 3</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-blue-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Zap className="w-4 h-4 text-blue-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Flutter y Dart desde Cero: Apps Móviles" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/flutter.png" alt="Guía completa de Flutter y Dart desde cero" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-blue-500 pl-6 bg-blue-50/70 py-6 rounded-r-3xl pr-6">
            Con Flutter dibujas interfaces nítidas a 60–120 FPS directamente sobre pantalla usando piezas combinables llamadas widgets, viendo tus cambios en vivo en menos de un segundo con Hot Reload.
          </p>

          <GuideProgressIndex guideSlug="flutter-pro" levels={levels} accentColor="blue" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-blue-50 border border-blue-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Primeros Pasos con Flutter y Dart</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: arquitectura, flutter doctor, Dart esencial y primer Scaffold.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="que-es-flutter" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Smartphone className="w-8 h-8 text-blue-600 shrink-0" /> 1. ¿Qué es Flutter y cómo compila Android, iOS y Web?
          </h2>
          <p>
            <strong>Introducción:</strong> Flutter es el SDK creado por Google para desarrollar aplicaciones nativas multiplataforma desde un único proyecto escrito en Dart. A diferencia de herramientas antiguas que traducen botones HTML, Flutter dibuja cada píxel con su propio motor gráfico garantizando un diseño consistente y fluido.
          </p>
          <CodeBlock
            code={`import 'package:flutter/material.dart';

void main() {
  runApp(
    const MaterialApp(
      home: Scaffold(
        body: Center(child: Text('¡Hola Flutter desde cero!')),
      ),
    ),
  );
}`}
            language="dart"
            title="lib/main.dart"
            output="Pantalla blanca limpia con texto centrado: ¡Hola Flutter desde cero!"
          />
          <CodeBlock
            code={`// Archivo pubspec.yaml: aquí declaras dependencias e imágenes (assets) del proyecto
// dependencies:
//   flutter:
//     sdk: flutter
//   http: ^1.2.2`}
            language="text"
            title="pubspec.yaml (ejemplo)"
          />

          <MistakeCard
            title="Confundir el SDK de Flutter con el lenguaje Dart"
            language="dart"
            wrongCode={`// Pensar que "Flutter" es el lenguaje y buscar sintaxis Flutter fuera de widgets`}
            errorText="Confusión inicial al leer mensajes de tipos o async."
            fixedCode={`// Dart es el lenguaje de programación (variables, clases, async/await)
// Flutter es el conjunto de widgets visuales construidos sobre Dart`}
            explanation="Dedicar una tarde a entender las bases de Dart (Capítulos 3 y 4) vuelve todo el resto de Flutter clarísimo."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Identifica en el main.dart superior los tres widgets principales anidados: MaterialApp, Scaffold y Center."
            ]}
            solutionCode={`// 1. MaterialApp: configura estilos, idiomas y navegación raíz.
// 2. Scaffold: estructura típica de pantalla móvil (barra, cuerpo, botón).
// 3. Center -> Text: alinea el texto exactamente al centro.`}
            language="dart"
            solutionExplanation="En Flutter todo se construye anidando widgets pequeños dentro de otros."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-01" accentColor="blue" objective="Entiendes qué diferencia a Flutter y su relación con Dart y el árbol de widgets." />

          {/* CAP 2 */}
          <h2 id="instalacion-flutter" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-blue-600 shrink-0" /> 2. Instalación, flutter doctor, emulador y VS Code
          </h2>
          <p>
            <strong>Introducción:</strong> El propio comando <code>flutter doctor</code> revisa tu computadora paso a paso y te avisa exactamente qué falta (Android Studio/SDK, licencias o extensión de VS Code).
          </p>
          <CodeBlock
            code={`flutter doctor
flutter create mi_primera_app
cd mi_primera_app
flutter run`}
            language="bash"
            title="Comprobar entorno y crear proyecto"
            output={`[✓] Flutter (Channel stable)
[✓] Android toolchain
[✓] VS Code
No issues found!`}
          />
          <CodeBlock
            code={`# Para añadir librerías oficiales desde pub.dev usas siempre pub add:
flutter pub add http`}
            language="bash"
            title="Instalar paquete desde pub.dev"
          />

          <MistakeCard
            title="Olvidar aceptar licencias de Android SDK tras instalar Android Studio"
            language="bash"
            wrongCode={`[!] Android toolchain -> Android licenses not accepted`}
            errorText="flutter run falla al compilar APK en el emulador Android."
            fixedCode={`flutter doctor --android-licenses`}
            explanation="Responde 'y' a todas las licencias aceptadas una sola vez y queda listo para siempre."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Ejecuta flutter doctor en terminal y resuelve cualquier marca [!] pendiente.",
              "Crea un proyecto con flutter create hola_app y ábrelo en emulador o Chrome (flutter run -d chrome)."
            ]}
            solutionCode={`flutter create hola_app
cd hola_app
flutter run -d chrome`}
            language="bash"
            solutionExplanation="Si aún no configuras emulador móvil, Chrome sirve de banco de pruebas rápido mientras aprendes Dart y layouts."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-02" accentColor="blue" objective="Tienes Flutter instalado sin avisos de flutter doctor y sabes crear proyectos y añadir paquetes pub." />

          {/* CAP 3 */}
          <h2 id="dart-basico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 3. Dart básico: var, final, const y null-safety (?/??)
          </h2>
          <p>
            <strong>Introducción:</strong> Si vienes de JavaScript, Java o Python, dominarás Dart en diez minutos. Presta atención a su <strong>Null Safety estricto</strong>: una variable <code>String</code> jamás puede valer <code>null</code> salvo que añadas el interrogante <code>String?</code>.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Palabra clave</th>
                  <th>¿Puede reasignarse?</th>
                  <th>Ejemplo típico</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>var</code> / tipo</td>
                  <td>Sí cambia después</td>
                  <td><code>var intentos = 0;</code></td>
                </tr>
                <tr>
                  <td><code>final</code></td>
                  <td>No cambia tras asignarse en ejecución</td>
                  <td><code>final ahora = DateTime.now();</code></td>
                </tr>
                <tr>
                  <td><code>const</code></td>
                  <td>Fijo ya antes de ejecutar la app</td>
                  <td><code>const double pi = 3.1416;</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`void main() {
  final String nombre = 'Lucía';
  int edad = 26;
  String? apodo; // Nullable explícito con ?

  final etiqueta = apodo ?? 'Sin apodo';
  print('Hola $nombre ($edad años) - \${etiqueta.toUpperCase()}');
}`}
            language="dart"
            title="dart_null_safety.dart"
            output="Hola Lucía (26 años) - SIN APODO"
          />
          <CodeBlock
            code={`// Funciones en Dart: parámetros nombrados con llaves {} y required
double calcularIVA({required double monto, double tasa = 0.21}) {
  return monto * (1 + tasa);
}
void main() => print(calcularIVA(monto: 100));`}
            language="dart"
            title="parametros_nombrados.dart"
            output="121.0"
          />

          <MistakeCard
            title="Olvidar el punto y coma ';' al final de sentencias en Dart"
            language="dart"
            wrongCode={`final titulo = 'Hola'   // A diferencia de Python o JS opcional, Dart EXIGE ';'
print(titulo)`}
            errorText="Error: Expected ';' after this."
            fixedCode={`final titulo = 'Hola';
print(titulo);`}
            explanation="En código Dart fuera de árboles de widgets usa ';' al final; dentro de argumentos de widgets usa comas ',' para que el autoformateador indentado luzca limpio."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Declara String? ciudad = null y usa ?? para asignar 'Remoto' en caso nulo.",
              "Escribe una función saludar({required String nombre}) que imprima un saludo con $nombre."
            ]}
            solutionCode={`void saludar({required String nombre, String? ciudad}) {
  final origen = ciudad ?? 'Remoto';
  print('Hola $nombre desde $origen');
}
void main() => saludar(nombre: 'Carlos');`}
            language="dart"
            solutionOutput="Hola Carlos desde Remoto"
            solutionExplanation="Los parámetros nombrados {required ...} son la razón por la que los widgets Flutter lucen tan ordenados."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-03" accentColor="blue" objective="Usas final/const, interpolación $var/\${}, parámetros nombrados y null-safety (?/??)." />

          {/* CAP 4 */}
          <h2 id="dart-colecciones-clases" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 4. Colecciones, clases y async/await en Dart
          </h2>
          <p>
            <strong>Introducción:</strong> Las listas (<code>List&lt;T&gt;</code>), mapas (<code>Map&lt;K, V&gt;</code>), clases modelo con constructores <code>const</code> y operaciones asíncronas <code>Future</code>/<code>async</code> forman la columna vertebral de cada pantalla conectada a datos reales.
          </p>
          <CodeBlock
            code={`class Producto {
  final String id;
  final String nombre;
  final double precio;

  const Producto({required this.id, required this.nombre, required this.precio});
}

Future<void> cargarDemo() async {
  await Future.delayed(const Duration(milliseconds: 200));
  final lista = [const Producto(id: '1', nombre: 'Café', precio: 3.5)];
  print(lista.first.nombre);
}`}
            language="dart"
            title="modelos_y_future.dart"
            output="Café"
          />
          <CodeBlock
            code={`// Convertir un Map JSON de API directamente a instancia de clase con factory fromJson:
final jsonMapa = {'id': '2', 'nombre': 'Té verde', 'precio': 2.5};
final p = Producto(
  id: jsonMapa['id'] as String,
  nombre: jsonMapa['nombre'] as String,
  precio: (jsonMapa['precio'] as num).toDouble(),
);`}
            language="dart"
            title="map_a_clase.dart"
          />

          <QuickCheckQuiz
            question="¿Qué tipo retorna una función declarada como Future<int> contarItems() async?"
            options={[
              "Devuelve un int síncrono inmediato",
              "Devuelve una promesa Future<int> cuyo entero se obtiene esperando con await",
              "Devuelve una lista",
              "Solo funciona en Android"
            ]}
            correctIndex={1}
            explanation="En Dart, Future<T> cumple el mismo papel que Promise<T> en JavaScript/TypeScript."
          />

          <MistakeCard
            title="Usar una lista dinámica sin tipar cuando sabes exactamente qué contiene"
            language="dart"
            wrongCode={`var items = [];  // Se infiere List<dynamic> sin autocompletado`}
            errorText="Pierdes comprobaciones en editor."
            fixedCode={`final List<String> items = ['Pan', 'Leche'];`}
            explanation="Anotar el tipo genérico <String> o <Producto> activa todas las ayudas de Dart en el editor."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Crea una clase Tarea con título (String) y hecha (bool, defecto false) con constructor const."
            ]}
            solutionCode={`class Tarea {
  final String titulo;
  final bool hecha;
  const Tarea({required this.titulo, this.hecha = false});
}
void main() {
  const t = Tarea(titulo: 'Practicar Dart');
  print('\${t.titulo}: \${t.hecha}');
}`}
            language="dart"
            solutionOutput="Practicar Dart: false"
            solutionExplanation="Usar campos final + constructor const vuelve tus modelos ligeros e inmutables."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-04" accentColor="blue" objective="Defines modelos de datos inmutables en Dart y trabajas con List, Map y Future async/await." />

          {/* CAP 5 */}
          <h2 id="primer-widget" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600 shrink-0" /> 5. Todo es un Widget: MaterialApp, Scaffold y Hot Reload
          </h2>
          <p>
            <strong>Introducción:</strong> Con tu propio widget raíz reutilizable activas <strong>Hot Reload</strong> al instante: cada vez que guardas el archivo, Flutter repinta tu pantalla móvil conservando variables intactas. Añade siempre una <strong>coma final</strong> tras el último argumento para que el formateador ordene cada nivel con claridad.
          </p>
          <CodeBlock
            code={`import 'package:flutter/material.dart';

class MiApp extends StatelessWidget {
  const MiApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Scaffold(
        appBar: AppBar(title: const Text('Inicio')),
        body: const Center(child: Text('Contenido principal')),
        floatingActionButton: FloatingActionButton(
          onPressed: () {},
          child: const Icon(Icons.add),
        ),
      ),
    );
  }
}`}
            language="dart"
            title="primer_scaffold.dart"
          />

          <MistakeCard
            title="Omitir la coma al final de parámetros anidados haciendo ilegible el formato"
            language="dart"
            wrongCode={`Scaffold(appBar: AppBar(title: Text('Inicio')), body: Center(child: Text('A'))) // Todo en 1 línea`}
            errorText="Código difícil de leer cuando anidas 4 widgets."
            fixedCode={`// Pon una coma ',' después de cada parámetro padre para que VS Code lo indente bonito en árbol`}
            explanation="El formateador oficial de Dart (Shift+Alt+F) solo divide en líneas ordenadas donde pones comas finales."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Cambia el título del AppBar a 'Mi Portafolio' y añade un IconButton en actions del AppBar."
            ]}
            solutionCode={`AppBar(
  title: const Text('Mi Portafolio'),
  actions: [
    IconButton(icon: const Icon(Icons.info_outline), onPressed: () {}),
  ],
)`}
            language="dart"
            solutionExplanation="AppBar incluye soporte listo para título, botones de acción a la derecha y flecha atrás automática."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-05" accentColor="blue" objective="Construyes pantallas completas con MaterialApp, Scaffold, AppBar e iconos con Hot Reload." />

          {/* NIVEL 2 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Diseño Visual y Estado</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: layouts Column/Row/Expanded, setState, ListView, formularios y navegación.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="layouts-flutter" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 6. Layouts cotidianos: Column, Row, Padding y Expanded
          </h2>
          <p>
            <strong>Introducción:</strong> El 90 % de pantallas de cualquier app se construyen combinando filas horizontales (<code>Row</code>), columnas verticales (<code>Column</code>), espaciados (<code>Padding</code>, <code>SizedBox</code>) y relleno flexible (<code>Expanded</code>).
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Widget Layout</th>
                  <th>Eje principal (<code>mainAxisAlignment</code>)</th>
                  <th>Para qué se usa</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>Column</code></td>
                  <td>Vertical (arriba -&gt; abajo)</td>
                  <td>Apilar encabezados, formularios o secciones</td>
                </tr>
                <tr>
                  <td><code>Row</code></td>
                  <td>Horizontal (izquierda -&gt; derecha)</td>
                  <td>Icono + texto + botón en una misma fila</td>
                </tr>
                <tr>
                  <td><code>Expanded</code></td>
                  <td>Toma el espacio sobrante</td>
                  <td>Evitar textos largos que desbordan una <code>Row</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`Padding(
  padding: const EdgeInsets.all(16),
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      const Text('Resumen', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
      const SizedBox(height: 12),
      Row(
        children: const [
          Icon(Icons.check_circle, color: Colors.green),
          SizedBox(width: 8),
          Expanded(child: Text('Tarea completada correctamente sin desbordar pantalla.')),
        ],
      ),
    ],
  ),
)`}
            language="dart"
            title="layouts_esenciales.dart"
          />
          <CodeBlock
            code={`// Container con fondo redondeado y borde sutil estilo tarjeta:
Container(
  padding: const EdgeInsets.all(14),
  decoration: BoxDecoration(
    color: Colors.blue.shade50,
    borderRadius: BorderRadius.circular(12),
  ),
  child: const Text('Caja estilizada con BoxDecoration'),
)`}
            language="dart"
            title="container_decorado.dart"
          />

          <MistakeCard
            title="Meter un texto largo dentro de Row sin envolverlo en Expanded"
            language="dart"
            wrongCode={`Row(children: [Icon(Icons.star), Text('Texto larguísimo que excede el ancho móvil...')])`}
            errorText="Franja amarilla/negra: A RenderFlex overflowed by 142 pixels on the right."
            fixedCode={`Row(children: [Icon(Icons.star), Expanded(child: Text('Texto largo ajustado...'))])`}
            explanation="Row permite anchura infinita horizontal a sus hijos salvo que limites el texto con Expanded."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Crea una tarjeta horizontal Row con un icono a la izquierda, un texto expandido en el centro y un precio a la derecha."
            ]}
            solutionCode={`Row(
  children: const [
    Icon(Icons.shopping_bag),
    SizedBox(width: 12),
    Expanded(child: Text('Auriculares Inalámbricos')),
    Text('\$49.00', style: TextStyle(fontWeight: FontWeight.bold)),
  ],
)`}
            language="dart"
            solutionExplanation="Expanded empuja el precio limpiamente hacia el borde derecho evitando solapes."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-06" accentColor="blue" objective="Construyes diseños responsivos en pantalla con Column, Row, Padding, SizedBox y Expanded." />

          {/* CAP 7 */}
          <h2 id="stateless-stateful" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600 shrink-0" /> 7. StatelessWidget vs StatefulWidget y setState()
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un widget solo muestra datos recibidos usa <code>StatelessWidget</code>. Cuando guarda estado interno cambiante al pulsar botones (como un contador o interruptor favorito), usa <code>StatefulWidget</code> actualizando los cambios dentro de <code>setState(() =&gt; ...)</code>.
          </p>

          <div className="overflow-x-auto my-8">
            <table>
              <thead>
                <tr>
                  <th>Tipo</th>
                  <th>Cuándo elegirlo</th>
                  <th>Ejemplo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>StatelessWidget</code></td>
                  <td>Tarjetas, títulos y botones sin memoria interna propia</td>
                  <td>Ficha de producto solo lectura</td>
                </tr>
                <tr>
                  <td><code>StatefulWidget</code></td>
                  <td>Formularios, pestañas, interruptores o contadores interactivos</td>
                  <td>Botón de Me gusta, selector de cantidad</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CodeBlock
            code={`class BotonFavorito extends StatefulWidget {
  const BotonFavorito({super.key});
  @override
  State<BotonFavorito> createState() => _BotonFavoritoState();
}

class _BotonFavoritoState extends State<BotonFavorito> {
  bool favorito = false;

  @override
  Widget build(BuildContext context) {
    return IconButton(
      icon: Icon(favorito ? Icons.favorite : Icons.favorite_border, color: Colors.red),
      onPressed: () => setState(() => favorito = !favorito),
    );
  }
}`}
            language="dart"
            title="stateful_favorito.dart"
          />

          <QuickCheckQuiz
            question="¿Qué ocurre si cambias 'favorito = !favorito;' dentro de onPressed SIN llamar setState()?"
            options={[
              "Flutter repinta igual automáticamente",
              "La variable cambia en memoria pero la pantalla NO se redibuja hasta que ocurra otro build",
              "La app se cierra",
              "Se borra el estado"
            ]}
            correctIndex={1}
            explanation="setState(() { ... }) es el aviso explícito que marca al widget como sucio para volver a ejecutar build()."
          />

          <MistakeCard
            title="Declarar variables mutables fuera de la clase State (dentro del StatefulWidget)"
            language="dart"
            wrongCode={`class MiWidget extends StatefulWidget {
  int contador = 0;  // ¡Los Widgets son inmutables y se recrean constantemente!
}`}
            errorText="Advertencia del analizador y pérdida de estado al reconstruir padres."
            fixedCode={`// Pon tus variables mutables SIEMPRE dentro de class _MiWidgetState extends State<MiWidget>`}
            explanation="El objeto State sobrevive entre reconstrucciones; el Widget es solo su configuración inmutable."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Crea un StatefulWidget que muestre un número desde 1 y tenga botones + y - (sin permitir bajar de 1)."
            ]}
            solutionCode={`// Dentro de _CantidadState:
int cantidad = 1;
void restar() {
  if (cantidad > 1) setState(() => cantidad--);
}`}
            language="dart"
            solutionExplanation="Proteger reglas de negocio antes de setState evita estados inválidos en pantalla."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-07" accentColor="blue" objective="Distingues StatelessWidget de StatefulWidget y redibujas interfaces interactivas con setState()." />

          {/* CAP 8 */}
          <h2 id="listas-tarjetas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> 8. Listas eficientes con ListView.builder, Card y ListTile
          </h2>
          <p>
            <strong>Introducción:</strong> Si metes 500 tarjetas dentro de una <code>Column</code>, la app se congelará al crear 500 widgets de golpe y desbordará la altura. Para listas largas usa siempre <code>ListView.builder</code>, que solo construye las filas visibles en ese instante.
          </p>
          <CodeBlock
            code={`ListView.builder(
  itemCount: tareas.length,
  itemBuilder: (context, index) {
    final tarea = tareas[index];
    return Card(
      margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      child: ListTile(
        leading: const Icon(Icons.task_alt),
        title: Text(tarea.titulo),
        subtitle: Text(tarea.hecha ? 'Completada' : 'Pendiente'),
      ),
    );
  },
)`}
            language="dart"
            title="listview_builder.dart"
          />
          <CodeBlock
            code={`// Si pones un ListView dentro de una Column, envuelve el ListView en Expanded:
Column(
  children: [
    const Padding(padding: EdgeInsets.all(12), child: Text('Mis Pendientes')),
    Expanded(child: ListView.builder(itemCount: 10, itemBuilder: (_, i) => Text('Item $i'))),
  ],
)`}
            language="dart"
            title="listview_en_column.dart"
          />

          <MistakeCard
            title="Meter ListView directo como hijo suelto de una Column"
            language="dart"
            wrongCode={`Column(children: [Text('Título'), ListView.builder(...)])  // Altura infinita dentro de Column`}
            errorText="Vertical viewport was given unbounded height."
            fixedCode={`Column(children: [Text('Título'), Expanded(child: ListView.builder(...))])`}
            explanation="Expanded da al ListView una altura máxima acotada al espacio restante en pantalla."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Renderiza una lista de 5 ciudades en ListView.builder usando ListTile con icono Icons.location_on."
            ]}
            solutionCode={`final ciudades = ['Madrid', 'Lima', 'Bogotá', 'CDMX', 'Buenos Aires'];
ListView.builder(
  itemCount: ciudades.length,
  itemBuilder: (context, i) => ListTile(
    leading: const Icon(Icons.location_on),
    title: Text(ciudades[i]),
  ),
)`}
            language="dart"
            solutionExplanation="ListTile trae espaciado Material 3 optimizado para listas con icono, título y subtítulo."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-08" accentColor="blue" objective="Construyes listas desplazables de alto rendimiento con ListView.builder, Card y ListTile." />

          {/* CAP 9 */}
          <h2 id="formularios-flutter" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600 shrink-0" /> 9. Formularios, TextEditingController y validadores
          </h2>
          <p>
            <strong>Introducción:</strong> Con <code>GlobalKey&lt;FormState&gt;</code> y <code>TextFormField</code> validas varios campos de golpe al pulsar un botón mostrando mensajes rojos claros justo debajo del input.
          </p>
          <CodeBlock
            code={`final _formKey = GlobalKey<FormState>();
final _emailCtrl = TextEditingController();

// Dentro de build():
Form(
  key: _formKey,
  child: Column(
    children: [
      TextFormField(
        controller: _emailCtrl,
        decoration: const InputDecoration(labelText: 'Correo electrónico'),
        validator: (val) => (val == null || !val.contains('@')) ? 'Correo inválido' : null,
      ),
      ElevatedButton(
        onPressed: () {
          if (_formKey.currentState!.validate()) {
            print('Válido: \${_emailCtrl.text}');
          }
        },
        child: const Text('Enviar'),
      ),
    ],
  ),
)`}
            language="dart"
            title="formulario_validado.dart"
          />
          <CodeBlock
            code={`// Limpiar texto del controlador al instante tras enviar un formulario:
_emailCtrl.clear();`}
            language="dart"
            title="limpiar_controlador.dart"
          />

          <MistakeCard
            title="Olvidar liberar el TextEditingController dentro de dispose()"
            language="dart"
            wrongCode={`// Crear TextEditingController sin override dispose() deja listeners en RAM`}
            errorText="Fuga menor de memoria al abrir y cerrar la pantalla muchas veces."
            fixedCode={`@override
void dispose() {
  _emailCtrl.dispose();
  super.dispose();
}`}
            explanation="Todo Controller creado dentro de un State debe cerrarse siempre en dispose()."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Agrega un segundo TextFormField para contraseña (obscureText: true) validando al menos 6 caracteres."
            ]}
            solutionCode={`TextFormField(
  obscureText: true,
  decoration: const InputDecoration(labelText: 'Contraseña'),
  validator: (v) => (v == null || v.length < 6) ? 'Mínimo 6 caracteres' : null,
)`}
            language="dart"
            solutionExplanation="obscureText: true oculta caracteres de contraseña de forma nativa."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-09" accentColor="blue" objective="Implementas formularios validados con Form, TextFormField, validator y dispose()." />

          {/* CAP 10 */}
          <h2 id="navegacion-rutas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-blue-600 shrink-0" /> 10. Navegación entre pantallas: Navigator y GoRouter
          </h2>
          <p>
            <strong>Introducción:</strong> Moverse de una lista de productos hacia la pantalla de detalle usa una pila de pantallas: <code>Navigator.push</code> empuja una ruta encima y <code>Navigator.pop</code> regresa cerrándola. Para apps grandes o soporte web usa el paquete oficial <code>go_router</code>.
          </p>
          <CodeBlock
            code={`// Ir a otra pantalla pasando datos en el constructor del destino:
ElevatedButton(
  onPressed: () {
    Navigator.push(
      context,
      MaterialPageRoute(builder: (_) => const PantallaDetalle(titulo: 'Curso Flutter')),
    );
  },
  child: const Text('Ver detalle'),
)`}
            language="dart"
            title="navigator_push.dart"
          />
          <CodeBlock
            code={`// Volver a la pantalla anterior devolviendo opcionalmente un resultado:
Navigator.pop(context, 'Guardado OK');`}
            language="dart"
            title="navigator_pop.dart"
          />

          <QuickCheckQuiz
            question="¿Qué aparece automáticamente en el AppBar de la segunda pantalla cuando abres ruta con Navigator.push + MaterialPageRoute?"
            options={[
              "Nada",
              "El botón nativo de flecha Atrás que ejecuta Navigator.pop(context) automáticamente",
              "Un buscador",
              "Se cierra la primera pantalla de memoria"
            ]}
            correctIndex={1}
            explanation="Scaffold + AppBar detectan automáticamente que existe una ruta debajo en la pila y pintan la flecha Atrás según Android o iOS."
          />

          <MistakeCard
            title="Usar Navigator.push en un formulario de login permitiendo volver atrás al login tras entrar"
            language="dart"
            wrongCode={`Navigator.push(context, ...Home());  // Pulsar Atrás regresa al formulario de Login`}
            errorText="Experiencia confusa tras iniciar sesión."
            fixedCode={`Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const HomePage()));`}
            explanation="pushReplacement sustituye la pantalla actual de Login por Home en lugar de apilarla."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Crea dos pantallas simples (Inicio y Acerca) donde Inicio navegue a Acerca con Navigator.push y Acerca tenga un botón 'Volver' con Navigator.pop."
            ]}
            solutionCode={`ElevatedButton(
  onPressed: () => Navigator.pop(context),
  child: const Text('Volver'),
)`}
            language="dart"
            solutionExplanation="Passar datos por constructor es limpio, tipado y muy fácil de mantener."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-10" accentColor="blue" objective="Navegas entre pantallas con Navigator.push/pop, pushReplacement y paso de datos." />

          {/* NIVEL 3 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Apps Conectadas y Producción</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: consumo HTTP, persistencia local, estado avanzado y compilación móvil.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="apis-futurebuilder" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Cpu className="w-8 h-8 text-blue-600 shrink-0" /> 11. Consumir APIs REST con http, jsonDecode y FutureBuilder
          </h2>
          <p>
            <strong>Introducción:</strong> Conecta tu app con servidores backend usando el paquete oficial <code>http</code> y pinta indicadores de carga o error limpiamente con <code>FutureBuilder</code>.
          </p>
          <CodeBlock
            code={`import 'dart:convert';
import 'package:http/http.dart' as http;

Future<List<dynamic>> cargarPosts() async {
  final res = await http
      .get(Uri.parse('https://jsonplaceholder.typicode.com/posts'))
      .timeout(const Duration(seconds: 10));
  if (res.statusCode != 200) throw Exception('Error HTTP \${res.statusCode}');
  return jsonDecode(res.body) as List<dynamic>;
}`}
            language="dart"
            title="api_http_service.dart"
          />
          <CodeBlock
            code={`// En el State guarda el Future UNA VEZ en initState() para no re-llamarlo en cada build:
FutureBuilder<List<dynamic>>(
  future: _postsFuture,
  builder: (context, snapshot) {
    if (snapshot.connectionState == ConnectionState.waiting) {
      return const Center(child: CircularProgressIndicator());
    }
    if (snapshot.hasError) return Text('Error: \${snapshot.error}');
    final posts = snapshot.data ?? [];
    return Text('Cargados: \${posts.length} artículos');
  },
)`}
            language="dart"
            title="future_builder_seguro.dart"
          />

          <MistakeCard
            title="Llamar cargarPosts() directo en future: cargarPosts() dentro de build()"
            language="dart"
            wrongCode={`FutureBuilder(future: cargarPosts(), ...)  // ¡Vuelve a hacer GET HTTP en cada setState!`}
            errorText="Decenas de peticiones repetidas e interfaz parpadeando en rueda de carga."
            fixedCode={`late final Future<List<dynamic>> _postsFuture;
@override
void initState() {
  super.initState();
  _postsFuture = cargarPosts();
}`}
            explanation="Guarda el Future en initState() para disparar la descarga una sola vez."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Agrega un botón 'Recargar' que vuelva a asignar _postsFuture = cargarPosts() dentro de setState."
            ]}
            solutionCode={`void recargar() {
  setState(() {
    _postsFuture = cargarPosts();
  });
}`}
            language="dart"
            solutionExplanation="Reasignar el Future dentro de setState actualiza el FutureBuilder limpiamente."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-11" accentColor="blue" objective="Consumes APIs JSON con http + timeout y manejas carga/error mediante FutureBuilder." />

          {/* CAP 12 */}
          <h2 id="persistencia-local" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0" /> 12. Persistencia local con shared_preferences y SQLite
          </h2>
          <p>
            <strong>Introducción:</strong> Para recordar ajustes pequeños (tema oscuro, idioma) usa <code>shared_preferences</code>. Para cientos de registros offline estructurados o búsquedas usa SQLite mediante <code>sqflite</code> o <code>drift</code>.
          </p>
          <CodeBlock
            code={`// flutter pub add shared_preferences
import 'package:shared_preferences/shared_preferences.dart';

Future<void> guardarModoOscuro(bool activo) async {
  final prefs = await SharedPreferences.getInstance();
  await prefs.setBool('modo_oscuro', activo);
}`}
            language="dart"
            title="shared_prefs.dart"
          />
          <CodeBlock
            code={`// Leer ese ajuste guardado al arrancar la app:
Future<bool> obtenerModoOscuro() async {
  final prefs = await SharedPreferences.getInstance();
  return prefs.getBool('modo_oscuro') ?? false;
}`}
            language="dart"
            title="leer_shared_prefs.dart"
          />

          <MistakeCard
            title="Guardar contraseñas o tokens secretos sensibles en shared_preferences plano"
            language="dart"
            wrongCode={`prefs.setString('jwt_secreto', token);  // Sin cifrar en XML/plist`}
            errorText="Almacenamiento inseguro frente a backups sin cifrar."
            fixedCode={`// Usa flutter_secure_storage (Keychain en iOS / EncryptedSharedPreferences en Android) para tokens`}
            explanation="shared_preferences es solo para preferencias no sensibles; usa almacenamiento seguro cifrado para sesiones."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Escribe la función leerModoOscuro() async que devuelva false por defecto si aún no se guardó."
            ]}
            solutionCode={`Future<bool> leerModoOscuro() async {
  final prefs = await SharedPreferences.getInstance();
  return prefs.getBool('modo_oscuro') ?? false;
}`}
            language="dart"
            solutionExplanation="El operador ?? garantiza un booleano limpio en la primera apertura de la app."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-12" accentColor="blue" objective="Persistes preferencias con shared_preferences y sabes elegir almacenamiento cifrado o SQLite." />

          {/* CAP 13 */}
          <h2 id="estado-avanzado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-blue-600 shrink-0" /> 13. Escalar estado: ValueNotifier, Provider y Riverpod
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando un carrito o sesión de usuario se lee en cinco pantallas distintas, evita pasar callbacks por diez constructores. Flutter incluye <code>ValueNotifier</code> gratis de serie, y si la app crece mucho puedes pasar a <code>Provider</code> o <code>Riverpod</code>.
          </p>
          <CodeBlock
            code={`final carritoCount = ValueNotifier<int>(0);

// En cualquier parte del árbol que deba actualizarse solo:
ValueListenableBuilder<int>(
  valueListenable: carritoCount,
  builder: (_, count, __) => Text('En carrito: $count'),
)`}
            language="dart"
            title="value_notifier.dart"
          />

          <QuickCheckQuiz
            question="¿Qué ventaja clave aporta ValueListenableBuilder frente a setState en la pantalla raíz?"
            options={[
              "Reconstruye únicamente el pequeño widget que escucha ese ValueNotifier, no toda la página",
              "Necesita 3 paquetes externos",
              "Solo sirve para textos estáticos",
              "Desactiva Material 3"
            ]}
            correctIndex={0}
            explanation="Aislar la reconstrucción al widget pequeño que realmente cambia mejora el rendimiento en animaciones y listas."
          />

          <MistakeCard
            title="Instalar una librería compleja de estado sin haber probado antes las opciones simples nativas"
            language="dart"
            wrongCode={`// Escribir 150 líneas de eventos/estados BLoC para un interruptor de tema`}
            errorText="Complejidad innecesaria para problemas simples."
            fixedCode={`// Escala gradualmente: setState -> ValueNotifier -> Provider / Riverpod`}
            explanation="Usa la herramienta más simple que resuelva limpiamente la necesidad actual de tu app."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Usa un botón ElevatedButton que incremente carritoCount.value++ observando cómo se actualiza el ValueListenableBuilder."
            ]}
            solutionCode={`ElevatedButton(
  onPressed: () => carritoCount.value++,
  child: const Text('Añadir al carrito'),
)`}
            language="dart"
            solutionExplanation="Modificar .value en ValueNotifier notifica automáticamente a todos los oyentes suscritos."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-13" accentColor="blue" objective="Escalas estado compartido limpiamente con ValueNotifier antes de necesitar gestores avanzados." />

          {/* CAP 14 */}
          <h2 id="temas-publicacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-600 shrink-0" /> 14. Temas Material 3, modo oscuro y compilar APK/Bundle
          </h2>
          <p>
            <strong>Introducción:</strong> Centralizar colores en <code>ThemeData</code> con Material 3 da coherencia visual profesional a toda tu aplicación y habilita soporte automático para modo claro y oscuro.
          </p>
          <CodeBlock
            code={`MaterialApp(
  theme: ThemeData(
    useMaterial3: true,
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
  ),
  darkTheme: ThemeData(
    useMaterial3: true,
    colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue, brightness: Brightness.dark),
  ),
  themeMode: ThemeMode.system,
)`}
            language="dart"
            title="tema_material3.dart"
          />
          <CodeBlock
            code={`# Compilar APK para pruebas en Android físico:
flutter build apk --release

# Compilar AppBundle (.aab) exigido para subir a Google Play Store:
flutter build appbundle`}
            language="bash"
            title="Compilación móvil de lanzamiento"
          />

          <MistakeCard
            title="Poner colores fijos (Colors.black / Colors.white) en textos rompiendo el modo oscuro"
            language="dart"
            wrongCode={`Text('Hola', style: TextStyle(color: Colors.black))  // Invisible sobre fondo oscuro`}
            errorText="Texto ilegible al activar modo oscuro del teléfono."
            fixedCode={`Text('Hola', style: TextStyle(color: Theme.of(context).colorScheme.onSurface))`}
            explanation="Leer colores desde Theme.of(context).colorScheme adapta automáticamente toda la interfaz al modo claro/oscuro."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Configura ColorScheme.fromSeed en tu MaterialApp y prueba alternar ThemeMode.light / ThemeMode.dark."
            ]}
            solutionCode={`// Basta probar cambiar themeMode: ThemeMode.dark y guardar con Hot Reload.`}
            language="dart"
            solutionExplanation="Material 3 genera automáticamente toda una paleta accesible armónica desde un único color semilla."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-14" accentColor="blue" objective="Estilizas apps con Material 3, colores dinámicos de tema y generas builds APK/AppBundle." />

          {/* NIVEL 4 */}
          <div className="not-prose my-14 flex items-center gap-3 rounded-2xl bg-sky-50 border border-sky-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-sky-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ecosistema Flutter</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 apps prácticas: Riverpod, Dio, Firebase/Supabase y tiendas.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-flutter" className="text-3xl font-black text-slate-950 font-outfit mt-12 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 15. Ecosistema Flutter: Riverpod, Dio, Firebase y Play Store
          </h2>
          <p>
            <strong>Introducción:</strong> Con estas bases ya puedes construir aplicaciones completas. Estas son las piezas estándar que completan el ecosistema móvil profesional:
          </p>

          <div className="not-prose my-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Gestión de Estado</h3>
              <p className="text-sm text-slate-700 mb-3">Arquitectura escalable cuando tu app crece a decenas de pantallas.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Riverpod", "BLoC", "Provider"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-blue-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Navegación y Red</h3>
              <p className="text-sm text-slate-700 mb-3">Deep linking, interceptores JWT y descargas robustas.</p>
              <div className="flex flex-wrap gap-1.5">
                {["GoRouter", "Dio", "http"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-indigo-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Backend y Datos</h3>
              <p className="text-sm text-slate-700 mb-3">Autenticación, almacenamiento en la nube y bases locales rápidas.</p>
              <div className="flex flex-wrap gap-1.5">
                {["Firebase", "Supabase", "Drift / sqflite"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-emerald-800">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6">
              <h3 className="text-lg font-black text-slate-900 font-outfit mb-2">Calidad y Publicación</h3>
              <p className="text-sm text-slate-700 mb-3">Pruebas de widgets y lanzamiento sin fallos en Google Play y App Store.</p>
              <div className="flex flex-wrap gap-1.5">
                {["flutter_test", "flutter_launcher_icons", "Shorebird"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-xs font-bold text-amber-800">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <MistakeCard
            title="Publicar una app sin icono propio, splash screen ni nombre de paquete único"
            language="bash"
            wrongCode={`com.example.mi_app  // Google Play rechaza cualquier paquete con com.example`}
            errorText="Rechazo al subir el .aab a Google Play Console."
            fixedCode={`// Configura tu propio applicationId (ej. com.tuempresa.miapp) antes de compilar release`}
            explanation="Revisa nombre visible, package ID e iconos con antelación antes de generar firmas de producción."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige cuál de los 6 proyectos siguientes construirás hoy para consolidar tu aprendizaje en Flutter."
            ]}
            solutionCode={`// Ejecuta pruebas automáticas incluidas en todo proyecto Flutter con:
// flutter test`}
            language="bash"
            solutionExplanation="flutter test verifica tus widgets en milisegundos sin abrir el emulador."
          />

          <ChapterCompleteButton guideSlug="flutter-pro" chapterId="fl-15" accentColor="blue" objective="Ubicas el ecosistema completo de Flutter para llevar apps desde prototipo hasta las tiendas." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-blue-600 shrink-0" /> 6 Proyectos Prácticos en Flutter y Dart
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Contador Material 3 con reinicio</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`class ContadorPage extends StatefulWidget {
  const ContadorPage({super.key});
  @override
  State<ContadorPage> createState() => _ContadorPageState();
}
class _ContadorPageState extends State<ContadorPage> {
  int n = 0;
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Contador')),
      body: Center(child: Text('$n', style: Theme.of(context).textTheme.displayLarge)),
      floatingActionButton: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          FloatingActionButton(onPressed: () => setState(() => n = 0), child: const Icon(Icons.refresh)),
          const SizedBox(width: 12),
          FloatingActionButton(onPressed: () => setState(() => n++), child: const Icon(Icons.add)),
        ],
      ),
    );
  }
}`}
              language="dart"
              title="proyecto_1_contador.dart"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Calculadora de IMC con formulario validado</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`double calcularIMC(double pesoKg, double alturaCm) {
  final m = alturaCm / 100;
  return double.parse((pesoKg / (m * m)).toStringAsFixed(1));
}
// Úsalo desde onPressed de ElevatedButton tras validar peso > 0 y altura > 0`}
              language="dart"
              title="proyecto_2_imc.dart"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Lista de tareas con CheckboxListTile</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`ListView.builder(
  itemCount: tareas.length,
  itemBuilder: (_, i) => CheckboxListTile(
    title: Text(tareas[i].titulo),
    value: tareas[i].hecha,
    onChanged: (val) => setState(() => tareas[i] = Tarea(titulo: tareas[i].titulo, hecha: val ?? false)),
  ),
)`}
              language="dart"
              title="proyecto_3_checklist.dart"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Catálogo maestro-detalle en 2 pantallas</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`ListTile(
  title: Text(producto.nombre),
  trailing: Text('\$\${producto.precio}'),
  onTap: () => Navigator.push(
    context,
    MaterialPageRoute(builder: (_) => DetalleProducto(producto: producto)),
  ),
)`}
              language="dart"
              title="proyecto_4_catalogo.dart"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Visor de usuarios conectado a API REST</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`Future<List<dynamic>> fetchUsers() async {
  final r = await http.get(Uri.parse('https://jsonplaceholder.typicode.com/users'));
  if (r.statusCode != 200) throw Exception('Error de red');
  return jsonDecode(r.body) as List<dynamic>;
}`}
              language="dart"
              title="proyecto_5_api_usuarios.dart"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Selector de tema claro/oscuro con ValueNotifier</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`final themeModeNotifier = ValueNotifier<ThemeMode>(ThemeMode.light);

// En App raíz:
ValueListenableBuilder<ThemeMode>(
  valueListenable: themeModeNotifier,
  builder: (_, mode, __) => MaterialApp(
    themeMode: mode,
    theme: ThemeData.light(useMaterial3: true),
    darkTheme: ThemeData.dark(useMaterial3: true),
    home: const HomePage(),
  ),
)`}
              language="dart"
              title="proyecto_6_tema_dinamico.dart"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600 shrink-0" /> Glosario Técnico de Flutter y Dart (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-blue-600 shrink-0" /> Preguntas Frecuentes sobre Flutter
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
              <li><a href="https://docs.flutter.dev/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Flutter Official Documentation <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://dart.dev/language" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Dart Language Tour <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://pub.dev/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">pub.dev — Paquetes oficiales de Dart y Flutter <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Inspeccionando JSON de tus respuestas http antes de crear modelos Dart?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="flutter-pro" />

          <div className="bg-blue-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Construye el Backend para Tu App Móvil
              </h2>
              <p className="text-blue-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Aprende a crear tus propias APIs REST rápidas en Go o Python y diseñar tu base relacional con SQL.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/go-microservicios" className="no-underline bg-white text-blue-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all shadow-lg flex items-center gap-2">
                  Go desde Cero <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/python-moderno" className="no-underline bg-blue-700 text-white border border-blue-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-800 transition-all shadow-lg flex items-center gap-2">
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
