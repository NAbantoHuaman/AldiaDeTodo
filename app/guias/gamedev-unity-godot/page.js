import Link from 'next/link';
import Image from 'next/image';
import {
  Gamepad2, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Zap, Sparkles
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
  title: "Desarrollo de Videojuegos desde Cero: Godot 4 (GDScript) y Unity (C#) (2026)",
  description: "Aprende programación de videojuegos desde cero en 15 capítulos: Game Loop y delta time, Godot 4 vs Unity, nodos y componentes, vectores 2D, física/colisiones, Signals/Eventos, máquina de estados FSM, Tilemaps, HUD, audio, guardado JSON, optimización y 6 prototipos jugables.",
  openGraph: {
    title: "Desarrollo de Videojuegos desde Cero: Godot 4 (GDScript) y Unity (C#) (2026)",
    description: "Curso práctico en 4 niveles para pasar de cero a tu primer prototipo 2D/3D jugable publicado en itch.io o web.",
    url: "https://aldiadetodo.com/guias/gamedev-unity-godot",
    type: "article",
    images: [{ url: '/images/guias/gamedev.png' }]
  },
  alternates: { canonical: '/guias/gamedev-unity-godot' },
};

const chapters = [
  { id: "01", label: "Cómo funciona un videojuego: Game Loop y delta time", href: "#game-loop-delta" },
  { id: "02", label: "Godot 4 (GDScript) vs Unity (C#): elegir motor sin parálisis", href: "#godot-vs-unity" },
  { id: "03", label: "Escenas y Nodos en Godot vs GameObjects y Componentes en Unity", href: "#nodos-componentes" },
  { id: "04", label: "Coordenadas, vectores 2D y normalización diagonal", href: "#vectores-movimiento" },
  { id: "05", label: "Input Mapping (teclado y mando) y movimiento suave", href: "#input-mapping" },
  { id: "06", label: "Física 2D: gravedad, saltos con coyote time y colisiones", href: "#fisica-colisiones" },
  { id: "07", label: "Comunicación desacoplada: Signals en Godot y Events en C#", href: "#signals-eventos" },
  { id: "08", label: "Máquina de Estados Finitos (FSM): Idle, Run, Jump y Daño", href: "#maquina-estados-fsm" },
  { id: "09", label: "Tilemaps, capas, cámara suave y diseño básico de niveles", href: "#tilemaps-camara" },
  { id: "10", label: "Interfaz HUD (vida, puntuación, pausa) y menús responsivos", href: "#hud-menus" },
  { id: "11", label: "Audio SFX, partículas, hitstop y 'Game Feel'", href: "#audio-game-feel" },
  { id: "12", label: "Guardado de progreso en JSON y cambio seguro de escenas", href: "#guardado-escenas" },
  { id: "13", label: "Rendimiento práctico: Object Pooling y evitar GC spikes", href: "#object-pooling" },
  { id: "14", label: "Exportar a Web HTML5 / PC y publicar en itch.io o Steam", href: "#exportar-publicar" },
  { id: "15", label: "Alcance realista (Game Jams), assets libres y terminar tu juego", href: "#alcance-game-jam" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Fundamentos de Motor y Movimiento",
    subtitle: "Game Loop, delta time, Godot vs Unity, escenas, vectores e inputs",
    chapters: [
      { id: "gd-01", num: "01", label: "Game Loop y delta", href: "#game-loop-delta" },
      { id: "gd-02", num: "02", label: "Godot 4 vs Unity", href: "#godot-vs-unity" },
      { id: "gd-03", num: "03", label: "Nodos vs Componentes", href: "#nodos-componentes" },
      { id: "gd-04", num: "04", label: "Vectores 2D normalizados", href: "#vectores-movimiento" },
      { id: "gd-05", num: "05", label: "Input Mapping limpio", href: "#input-mapping" },
    ],
  },
  {
    levelNumber: 2,
    title: "Jugabilidad, Física y UI",
    subtitle: "Colisiones, Signals/Eventos, máquina de estados FSM, Tilemaps y HUD",
    chapters: [
      { id: "gd-06", num: "06", label: "Física 2D y saltos", href: "#fisica-colisiones" },
      { id: "gd-07", num: "07", label: "Signals y Eventos C#", href: "#signals-eventos" },
      { id: "gd-08", num: "08", label: "Estados Finitos (FSM)", href: "#maquina-estados-fsm" },
      { id: "gd-09", num: "09", label: "Tilemaps y cámara", href: "#tilemaps-camara" },
      { id: "gd-10", num: "10", label: "HUD y menú de pausa", href: "#hud-menus" },
    ],
  },
  {
    levelNumber: 3,
    title: "Pulido, Rendimiento y Publicación",
    subtitle: "Game Feel, guardado JSON, Object Pooling y exportación multiplataforma",
    chapters: [
      { id: "gd-11", num: "11", label: "Audio y Game Feel", href: "#audio-game-feel" },
      { id: "gd-12", num: "12", label: "Guardado JSON y escenas", href: "#guardado-escenas" },
      { id: "gd-13", num: "13", label: "Object Pooling y FPS", href: "#object-pooling" },
      { id: "gd-14", num: "14", label: "Exportar Web / itch.io", href: "#exportar-publicar" },
    ],
  },
  {
    levelNumber: 4,
    title: "Mentalidad de Lanzamiento",
    subtitle: "Alcance pequeño, Game Jams y cómo terminar proyectos reales",
    chapters: [
      { id: "gd-15", num: "15", label: "Alcance y Game Jams", href: "#alcance-game-jam" },
    ],
  },
];

const glossaryTerms = [
  { term: "Game Loop", definition: "Ciclo continuo (60+ veces por segundo) que lee entradas, actualiza física/lógica y dibuja el siguiente cuadro.", example: "func _physics_process(delta):" },
  { term: "Delta Time (delta)", definition: "Tiempo transcurrido desde el cuadro anterior en segundos; multiplicarlo por velocidades hace el juego igual a 60 o 144 FPS.", example: "position.x += speed * delta" },
  { term: "GDScript", definition: "Lenguaje propio de Godot inspirado en sintaxis Python, tipado opcional y con integración nativa de nodos y señales.", example: "extends CharacterBody2D" },
  { term: "Node (Godot) / Component (Unity)", definition: "Bloques reutilizables (Sprite, Collider, AudioPlayer) que se combinan en árbol o GameObject para construir entidades.", example: "Jugador -> Sprite2D + CollisionShape2D" },
  { term: "Prefab / Scene (.tscn)", definition: "Plantilla guardada de un enemigo, moneda o proyectil lista para instanciar decenas de veces.", example: "bala_scene.instantiate()" },
  { term: "Vector2 Normalizado", definition: "Vector reducido a longitud exacta 1 para que caminar en diagonal no sea 41 % más rápido que caminar recto.", example: "dir = Input.get_vector(...).normalized()" },
  { term: "Hitbox vs Hurtbox", definition: "Hitbox es el área que inflige golpe (espada/bala) y Hurtbox es el área vulnerable del personaje que recibe daño.", example: "Capas CollisionLayer separadas" },
  { term: "Coyote Time", definition: "Ventana generosa de ~0.1s tras salir de una plataforma donde el jugador aún puede saltar sintiendo controles responsivos.", example: "coyote_timer > 0" },
  { term: "Signal / C# Event", definition: "Mensaje emitido por un nodo ('vida_cambio') al que el HUD se suscribe sin acoplar lógica con UI.", example: "signal health_changed(new_hp)" },
  { term: "FSM (Máquina de Estados Finitos)", definition: "Patrón que garantiza que el jugador esté en un único estado limpio a la vez (IDLE, RUN, JUMP, HURT).", example: "match current_state:" },
  { term: "Tilemap", definition: "Cuadrícula optimizada que pinta suelos y paredes desde un único Atlas de imágenes con colisiones integradas.", example: "TileMapLayer en Godot 4" },
  { term: "Lerp (Interpolación Lineal)", definition: "Suavizar transiciones de cámara, barra de vida o rotación acercando poco a poco el valor actual al destino.", example: "lerp(cam_pos, target_pos, 0.1)" },
  { term: "Game Feel (Juice)", definition: "Pequeños detalles sensoriales (sonido al aterrizar, ligera sacudida de cámara, destello blanco al golpear) que hacen divertido un juego.", example: "shake_camera(0.15, 4.0)" },
  { term: "Object Pooling", definition: "Reutilizar balas o partículas ya creadas en lugar de destruirlas e instanciarlas miles de veces reduciendo tirones.", example: "activar bala inactiva del pool" },
  { term: "Draw Call", definition: "Orden enviada de la CPU a la tarjeta gráfica para dibujar un grupo de geometría o sprites.", example: "Agrupar sprites en Atlas" },
  { term: "Garbage Collector (GC) Spike", definition: "Micro-pausa perceptible en Unity C# cuando se crean y descartan demasiados objetos temporales cada segundo.", example: "Evitar new Vector3/List dentro de Update" },
  { term: "Vertical Slice", definition: "Fragmento pequeño pero terminado y pulido de 2-5 minutos que prueba todas las mecánicas reales del juego.", example: "1 nivel completo antes de crear 20" },
  { term: "Game Jam", definition: "Evento de 48-72 horas (ej. GMTK, Ludum Dare) ideal para practicar cerrar un juego pequeño de principio a fin.", example: "Publicar prototipo web en itch.io" },
];

const faqs = [
  {
    q: "¿Empiezo con Godot 4 o con Unity si nunca programé un videojuego?",
    a: "Si quieres empezar hoy ligero (descarga de ~120 MB sin cuenta obligatoria), hacer 2D de primer nivel y aprender rápido sintaxis clara, Godot 4 es ideal. Si apuntas directamente a estudios comerciales medianos/grandes o realidad virtual/3D móvil con C#, Unity tiene enorme demanda laboral."
  },
  {
    q: "¿Por qué mi personaje corre el doble de rápido en un monitor de 144 Hz que en uno de 60 Hz?",
    a: "Porque olvidaste multiplicar tu movimiento por delta en _process(delta) o Update() (Time.deltaTime en Unity). Usar delta convierte velocidades de píxeles-por-cuadro a píxeles-por-segundo constantes en cualquier pantalla."
  },
  {
    q: "¿Cuál es la diferencia entre _process y _physics_process (Update vs FixedUpdate en Unity)?",
    a: "_process / Update corre en cada cuadro visual (ideal para UI, cámara o inputs rápidos). _physics_process / FixedUpdate corre a frecuencia fija estable (ej. 60 Hz), donde debes mover cuerpos rígidos y comprobar colisiones para evitar atravesar paredes."
  },
  {
    q: "¿Por qué conviene tanto usar Signals / Events en vez de get_parent().get_parent().get_node('HUD')?",
    a: "Las rutas rígidas de nodos rompen el juego apenas reorganizas una carpeta o mueves un botón en el menú. Con Signals el jugador simplemente emite 'moneda_recogida' sin importarle quién escucha."
  },
  {
    q: "¿Qué es el problema típico del primer proyecto y cómo evitarlo?",
    a: "Querer crear un RPG mundo abierto con multijugador como primer juego y abandonarlo a la semana 3. Empieza clonando mecánicas pequeñas en 1 fin de semana (Pong, plataformas de 1 pantalla, shooter arcade de 1 ola) hasta completar inicio, victoria y pausa."
  },
  {
    q: "¿Dónde consigo gráficos y efectos de sonido legales gratis para practicar?",
    a: "Kenney.nl (miles de sprites, 3D y audio CC0 dominio público sin restricciones), OpenGameArt y Freesound (filtrando licencia CC0) te dejan prototipar sin perder semanas dibujando."
  },
  {
    q: "¿Cómo guardo la puntuación máxima y partidas sin base de datos externa?",
    a: "Guarda un JSON limpio en la ruta persistente segura del usuario (user://save.json en Godot o Application.persistentDataPath en Unity), nunca dentro de la carpeta de instalación del ejecutable."
  },
  {
    q: "¿Dónde publico gratis mi primer juego para que amigos lo prueben en navegador?",
    a: "Exporta a Web (HTML5/WebGL) y súbelo en 2 minutos gratis a itch.io; cualquiera podrá jugarlo con un enlace sin descargar instaladores."
  }
];

export default function GuiaGameDevCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Desarrollo de Videojuegos desde Cero: Godot 4 (GDScript) y Unity (C#) (2026)',
    description: 'Curso progresivo en 15 capítulos de programación de videojuegos: Game Loop, delta time, vectores, física 2D, Signals/Eventos, FSM, HUD, JSON saves y 6 prototipos jugables.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-04-28',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/gamedev-unity-godot',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-violet-50 to-white py-20 md:py-24 border-b border-violet-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-violet-700 hover:text-violet-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-violet-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-violet-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-violet-200 rotate-6 border-4 border-white">
              <Gamepad2 className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Desarrollo de Videojuegos desde Cero: <span className="text-violet-600">Godot y Unity</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Aprende los fundamentos reales detrás de cualquier videojuego en 15 capítulos claros: del Game Loop y vectores 2D hasta colisiones, señales, máquina de estados FSM, audio, guardado JSON y 6 prototipos jugables.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Gamepad2 className="w-4 h-4 text-violet-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-violet-600" /> GDScript + Unity C#</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-violet-600" /> 6 prototipos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Sparkles className="w-4 h-4 text-violet-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Desarrollo de Videojuegos con Godot y Unity" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/gamedev.png" alt="Guía completa de desarrollo de videojuegos con Godot 4 y Unity" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-violet-500 pl-6 bg-violet-50/70 py-6 rounded-r-3xl pr-6">
            Todos los videojuegos —desde un arcade 2D hasta mundos 3D masivos— giran sobre el mismo bucle: leer jugador, mover con vectores multiplicados por delta, resolver colisiones, cambiar estados y reproducir retroalimentación clara en pantalla y sonido.
          </p>

          <GuideProgressIndex guideSlug="gamedev-unity-godot" levels={levels} accentColor="violet" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Fundamentos de Motor y Movimiento</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: Game Loop, delta time, Godot vs Unity, nodos y vectores 2D.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="game-loop-delta" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-violet-600 shrink-0" /> 1. Cómo funciona un videojuego: Game Loop y delta time
          </h2>
          <p>
            <strong>Introducción:</strong> Una app normal espera clics; un videojuego ejecuta un bucle infinito decenas de veces por segundo (60 FPS = 1 cuadro cada 16.6 ms). Multiplicar velocidades por <code>delta</code> asegura la misma rapidez en un PC de 60 Hz y en un monitor gamer de 144 Hz.
          </p>
          <CodeBlock
            code={`# Godot 4 (GDScript): multiplicar siempre desplazamiento por delta
var velocidad: float = 200.0  # píxeles por segundo

func _process(delta: float) -> void:
    position.x += velocidad * delta`}
            language="gdscript"
            title="game_loop_godot.gd"
          />
          <CodeBlock
            code={`// Unity (C#): mismo principio usando Time.deltaTime
public float velocidad = 5.0f;

void Update() {
    transform.Translate(Vector3.right * velocidad * Time.deltaTime);
}`}
            language="csharp"
            title="GameLoopUnity.cs"
          />
          <MistakeCard
            title="Mover personajes sumando un número fijo por frame sin multiplicar por delta"
            language="gdscript"
            wrongCode={`func _process(_delta): position.x += 4`}
            errorText="A 120 FPS tu jugador corre al doble de velocidad que a 60 FPS."
            fixedCode={`func _process(delta): position.x += 240.0 * delta`}
            explanation="Piensa siempre tus velocidades en unidades por segundo, nunca por frame."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Si velocidad = 300 px/s y delta en un cuadro vale 0.0166 s, ¿cuántos píxeles avanza ese cuadro?"
            ]}
            solutionCode={`// 300 * 0.0166 ≈ 5 píxeles ese frame; en 60 frames suma 300 píxeles exactos en 1 segundo.`}
            language="javascript"
            solutionExplanation="Así cualquier tasa de FPS recorre exactamente 300 px por segundo."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-01" accentColor="violet" objective="Comprendes el Game Loop y mantienes física independiente del FPS." />

          {/* CAP 2 */}
          <h2 id="godot-vs-unity" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Gamepad2 className="w-8 h-8 text-violet-600 shrink-0" /> 2. Godot 4 (GDScript) vs Unity (C#): elegir motor sin parálisis
          </h2>
          <p>
            <strong>Introducción:</strong> Pasar tres meses discutiendo qué motor instalar produce cero juegos. Tanto Godot 4 como Unity comparten los mismos conceptos base (escenas, vectores, física, estados); elegir uno hoy te permite aprender en paralelo todo lo transferible al otro.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Aspecto</th>
                  <th className="px-4 py-3 font-bold">Godot 4</th>
                  <th className="px-4 py-3 font-bold">Unity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Lenguaje principal</td>
                  <td className="px-4 py-3 text-slate-700">GDScript (muy parecido a Python) + C#</td>
                  <td className="px-4 py-3 text-slate-700">C# (.NET)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Peso y arranque</td>
                  <td className="px-4 py-3 text-slate-700">~120 MB, abre en 2 segundos, MIT sin regalías</td>
                  <td className="px-4 py-3 text-slate-700">Varios GB con Hub, ecosistema gigante de assets</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Punto fuerte</td>
                  <td className="px-4 py-3 text-slate-700">2D nativo limpio, indies, prototipado rápido</td>
                  <td className="px-4 py-3 text-slate-700">3D móvil/consolas, VR/AR y mercado laboral</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`# En esta guía verás ambos equivalentes lado a lado cuando difieran:
# Godot 4 -> @export var vida: int = 3
# Unity   -> public int vida = 3;`}
            language="gdscript"
            title="sintaxis_equivalente.gd"
          />
          <MistakeCard
            title="Cambiar de motor cada dos semanas cada vez que aparece el primer bug difícil"
            language="bash"
            wrongCode={`# Probar Godot -> pasar a Unity -> saltar a Unreal -> no terminar ningún juego`}
            errorText="Reinicias la curva básica de editor una y otra vez sin aprender a resolver mecánicas reales."
            fixedCode={`# Quédate con un solo motor al menos para completar 2 prototipos enteros de inicio a pantalla final`}
            explanation="Las bases matemáticas y de diseño son 90 % idénticas entre motores."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Elige uno de los dos motores para tus próximos 30 días según tu objetivo actual (indie 2D ligero vs industria/3D C#)."
            ]}
            solutionCode={`// Decisión tomada: instalar 1 motor hoy, abrir plantilla 2D vacía y no mirar otro hasta publicar un prototipo en itch.io.`}
            language="javascript"
            solutionExplanation="Comprometerse con un entorno desbloquea progreso diario constante."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-02" accentColor="violet" objective="Eliges motor con criterio práctico evitando saltar entre editores." />

          {/* CAP 3 */}
          <h2 id="nodos-componentes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 3. Escenas y Nodos en Godot vs GameObjects y Componentes en Unity
          </h2>
          <p>
            <strong>Introducción:</strong> Ambos motores usan <strong>composición</strong>: un personaje no es una clase gigante monolítica, sino la suma de piezas pequeñas —un cuerpo físico, un Sprite visual, un colisionador y un reproductor de sonido— empaquetadas como Escena reutilizable (o <em>Prefab</em>).
          </p>
          <CodeBlock
            code={`# Godot: instanciar una escena/prefab guardada (.tscn) desde código
const BALA_SCENE = preload("res://escenas/bala.tscn")

func disparar() -> void:
    var bala = BALA_SCENE.instantiate()
    bala.global_position = global_position
    get_tree().current_scene.add_child(bala)`}
            language="gdscript"
            title="instanciar_escena_godot.gd"
          />
          <CodeBlock
            code={`// Unity: instanciar un Prefab en posición y rotación actuales
public GameObject balaPrefab;

void Disparar() {
    Instantiate(balaPrefab, transform.position, Quaternion.identity);
}`}
            language="csharp"
            title="InstanciarPrefabUnity.cs"
          />
          <MistakeCard
            title="Usar preload/Instantiate buscando rutas con strings frágiles repartidos por 20 scripts"
            language="gdscript"
            wrongCode={`get_node("/root/Nivel1/CarpetaTemporal/Jugador")`}
            errorText="Apenas mueves el nodo de carpeta o pasas al Nivel 2 el juego explota con null."
            fixedCode={`@export var jugador: Node2D # o @onready var sprite: Sprite2D = $Sprite2D dentro del propio prefab`}
            explanation="Mantén las referencias relativas hacia hijos dentro de cada escena/prefab."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Enumera los 3 nodos/componentes mínimos que componen una 'Moneda coleccionable' reutilizable."
            ]}
            solutionCode={`// 1. Area2D / Collider Trigger (detectar toque), 2. Sprite2D / Renderer (imagen), 3. AudioStreamPlayer (sonido al recoger).`}
            language="javascript"
            solutionExplanation="Empaquetarla como Escena/Prefab permite colocar 50 monedas y editar todas modificando 1 archivo."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-03" accentColor="violet" objective="Organizas entidades modulares reutilizables mediante Escenas y Prefabs." />

          {/* CAP 4 */}
          <h2 id="vectores-movimiento" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-violet-600 shrink-0" /> 4. Coordenadas, vectores 2D y normalización diagonal
          </h2>
          <p>
            <strong>Introducción:</strong> Recuerda que en 2D el eje <code>Y</code> crece hacia <strong>abajo</strong> en Godot/pantalla (y hacia <strong>arriba</strong> en Unity estándar). Además, si sumas mover 1 en X y 1 en Y al pulsar W+D, la diagonal mide <code>√2 ≈ 1.41</code>: normalizar el vector deja la longitud exactamente en <code>1.0</code>.
          </p>
          <CodeBlock
            code={`# Godot 4: Input.get_vector ya normaliza automáticamente las 4 direcciones
var direccion: Vector2 = Input.get_vector("izquierda", "derecha", "arriba", "abajo")
velocity = direccion * 220.0
move_and_slide()`}
            language="gdscript"
            title="vector_normalizado_godot.gd"
          />
          <CodeBlock
            code={`// Unity: normalizar vector 2D antes de multiplicar por velocidad
Vector2 dir = new Vector2(Input.GetAxisRaw("Horizontal"), Input.GetAxisRaw("Vertical"));
if (dir.sqrMagnitude > 1f) dir.Normalize();`}
            language="csharp"
            title="VectorNormalizadoUnity.cs"
          />
          <MistakeCard
            title="Olvidar normalizar movimiento top-down dejando que ir en diagonal sea 41 % más rápido"
            language="gdscript"
            wrongCode={`velocity = Vector2(1, 1) * speed # magnitud real = 1.414 * speed`}
            errorText="Los jugadores descubren al minuto que caminar en diagonal esquiva todos los enemigos."
            fixedCode={`velocity = Vector2(1, 1).normalized() * speed`}
            explanation="Normalizar mantiene velocidad constante en 360 grados."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Si el enemigo está en (500, 300) y el jugador en (200, 300), ¿cuál es el vector unitario de dirección desde el enemigo hacia el jugador?"
            ]}
            solutionCode={`// (jugador - enemigo).normalized() = (-300, 0).normalized() = (-1, 0) (apunta directo a la izquierda).`}
            language="javascript"
            solutionExplanation="Restar destino menos origen y normalizar te da la dirección hacia cualquier objetivo."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-04" accentColor="violet" objective="Aplicas vectores 2D normalizados para movimiento y apuntado precisos." />

          {/* CAP 5 */}
          <h2 id="input-mapping" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 5. Input Mapping (teclado y mando) y movimiento suave
          </h2>
          <p>
            <strong>Introducción:</strong> Nunca escribas teclas físicas fijas como <code>KEY_SPACE</code> en diez scripts distintos. Define acciones abstractas (<code>"saltar"</code>, <code>"atacar"</code>) en el Input Map del motor para soportar teclado WASD, flechas y mando Xbox/PlayStation a la vez.
          </p>
          <CodeBlock
            code={`# Preguntar por acción nombrada ("saltar"), nunca por código físico de tecla
if Input.is_action_just_pressed("saltar") and is_on_floor():
    velocity.y = -420.0`}
            language="gdscript"
            title="input_map_acciones.gd"
          />
          <CodeBlock
            code={`# Aceleración y frenado suave usando move_toward (evita movimiento robótico instantáneo)
velocity.x = move_toward(velocity.x, direccion.x * MAX_SPEED, ACELERACION * delta)`}
            language="gdscript"
            title="aceleracion_suave.gd"
          />
          <MistakeCard
            title="Usar is_action_pressed (mientras se mantiene pulsado) para un salto o disparo único"
            language="gdscript"
            wrongCode={`if Input.is_action_pressed("saltar"): Disparar()`}
            errorText="Dispara 60 balas por segundo mientras presionas un toque normal."
            fixedCode={`if Input.is_action_just_pressed("disparar"): disparar() # o is_action_just_released / cooldown`}
            explanation="Distingue claramente entre mantener pulsado (caminar) y pulsación única (saltar/disparar)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "¿Qué 4 acciones mínimas crearías en el Input Map para un juego de plataformas 2D?"
            ]}
            solutionCode={`// mover_izq, mover_der, saltar, pausa (todas mapeables a teclado + gamepad).`}
            language="javascript"
            solutionExplanation="Desacoplar acciones facilita añadir reconfiguración de teclas en menú luego."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Fundamentos del Motor"
            question="¿Qué falla si un jugador top-down camina usando `Vector2(inputX, inputY) * velocidad` sin normalizar?"
            options={[
              "Al pulsar dos teclas en diagonal se mueve ~41 % más rápido (√2) que en línea recta",
              "El personaje desaparece de la pantalla",
              "El AudioStreamPlayer no reproduce sonidos",
              "Las señales dejan de emitirse"
            ]}
            correctIndex={0}
            explanation="Correcto: normalizar el vector mantiene la magnitud exacta en 1 en cualquier ángulo."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-05" accentColor="violet" objective="Configuras Input Mapping limpio y aceleración suave." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Jugabilidad, Física y UI</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: física 2D, Signals/Eventos, FSM, Tilemaps y HUD.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="fisica-colisiones" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Zap className="w-8 h-8 text-violet-600 shrink-0" /> 6. Física 2D: gravedad, saltos con coyote time y colisiones
          </h2>
          <p>
            <strong>Introducción:</strong> Un salto se siente rígido cuando cae igual que sube y frustrante si fallas por 1 píxel en el borde. Aplicar algo más de gravedad al caer, <strong>salto variable</strong> (soltar botón corta ascenso) y <strong>Coyote Time</strong> (0.1s de gracia tras dejar el borde) transforma por completo cómo se siente jugar.
          </p>
          <CodeBlock
            code={`# Godot 4: gravedad en _physics_process + coyote_timer
func _physics_process(delta: float) -> void:
    if is_on_floor():
        coyote_timer = 0.1
    else:
        coyote_timer -= delta
        velocity.y += GRAVEDAD * delta
    if Input.is_action_just_pressed("saltar") and coyote_timer > 0.0:
        velocity.y = JUMP_VELOCITY
        coyote_timer = 0.0
    move_and_slide()`}
            language="gdscript"
            title="salto_coyote_time.gd"
          />
          <CodeBlock
            code={`# Capas de colisión (Layers vs Masks):
# Capa 1: Suelo | Capa 2: Jugador | Capa 3: Monedas
# Si Moneda vive en Capa 3 y su Mask mira solo Capa 2 -> los enemigos no activan monedas`}
            language="gdscript"
            title="capas_colision.gd"
          />
          <MistakeCard
            title="Poner cuerpos físicos y move_and_slide() dentro de _process en lugar de _physics_process"
            language="gdscript"
            wrongCode={`func _process(delta): move_and_slide() # framerate variable rompe colisiones`}
            errorText="A bajos FPS el personaje atraviesa suelos delgados (tunneling)."
            fixedCode={`func _physics_process(delta): move_and_slide() # paso fijo de física`}
            explanation="Toda lógica de cuerpos físicos pertenece a _physics_process / FixedUpdate."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "¿Cómo implementas salto variable en 2 líneas cuando el jugador suelta el botón de salto a mitad de subida?"
            ]}
            solutionCode={`if Input.is_action_just_released("saltar") and velocity.y < 0:
    velocity.y *= 0.5`}
            language="gdscript"
            solutionExplanation="Recortar la velocidad ascendente al soltar da control milimétrico en plataformas."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-06" accentColor="violet" objective="Programas saltos responsivos y colisiones ordenadas por capas." />

          {/* CAP 7 */}
          <h2 id="signals-eventos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-violet-600 shrink-0" /> 7. Comunicación desacoplada: Signals en Godot y Events en C#
          </h2>
          <p>
            <strong>Introducción:</strong> La regla arquitectónica más sana en motores de juegos es: <strong>llama hacia abajo (padres a hijos), señala hacia arriba (Signals/Events)</strong>. El jugador nunca busca la barra de vida; emite un evento cuando cambia su salud y el HUD se suscribe.
          </p>
          <CodeBlock
            code={`# Jugador.gd — emite señal limpia sin conocer nada de la UI
signal vida_cambiada(nueva_vida: int)

func recibir_dano(cantidad: int) -> void:
    vida = max(0, vida - cantidad)
    vida_cambiada.emit(vida)`}
            language="gdscript"
            title="signals_godot.gd"
          />
          <CodeBlock
            code={`// Unity C#: evento tipado desacoplado en Jugador.cs
public event Action<int> OnVidaCambiada;

public void RecibirDano(int cantidad) {
    vida = Mathf.Max(0, vida - cantidad);
    OnVidaCambiada?.Invoke(vida);
}`}
            language="csharp"
            title="EventosUnity.cs"
          />
          <MistakeCard
            title="Olvidar desuscribirse de eventos estáticos en C# al destruir/cambiar de escena"
            language="csharp"
            wrongCode={`void OnEnable() { GameEvents.OnScore += Sumar; } // sin OnDisable`}
            errorText="Al recargar escena el evento intenta llamar a un objeto destruido (MissingReferenceException / memory leak)."
            fixedCode={`void OnDisable() { GameEvents.OnScore -= Sumar; }`}
            explanation="En Unity C#, cada += en OnEnable lleva su -= exacto en OnDisable."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Diseña la señal que emitiría un cofre al abrirse para avisar simultáneamente al inventario y a un logro."
            ]}
            solutionCode={`signal cofre_abierto(item_id: String, cantidad: int)`}
            language="gdscript"
            solutionExplanation="Cualquier cantidad de sistemas puede conectarse a la misma señal sin editar el script del cofre."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-07" accentColor="violet" objective="Desacoplas jugabilidad de UI y logros usando Signals y Events." />

          {/* CAP 8 */}
          <h2 id="maquina-estados-fsm" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 8. Máquina de Estados Finitos (FSM): Idle, Run, Jump y Daño
          </h2>
          <p>
            <strong>Introducción:</strong> Llenar un personaje de booleanos (<code>estaSaltando</code>, <code>estaAtacando</code>, <code>estaMuerto</code>, <code>estaAgachado</code>) acaba en combinaciones absurdas ("atacando agachado mientras muere en el aire"). Una <strong>FSM</strong> asegura un único estado activo a la vez con transiciones explícitas.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Estado FSM</th>
                  <th className="px-4 py-3 font-bold">Transición de salida</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">IDLE</td>
                  <td className="px-4 py-3 text-slate-700">Si hay movimiento horizontal → RUN; si salta → JUMP</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">RUN</td>
                  <td className="px-4 py-3 text-slate-700">Si velocidad X == 0 → IDLE; si cae → JUMP</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">HURT</td>
                  <td className="px-4 py-3 text-slate-700">Tras temporizador de retroceso → IDLE</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`enum Estado { IDLE, RUN, JUMP, HURT }
var estado_actual: Estado = Estado.IDLE

func _physics_process(delta: float) -> void:
    match estado_actual:
        Estado.IDLE:
            if Input.get_axis("izq", "der") != 0: estado_actual = Estado.RUN
        Estado.RUN:
            if not is_on_floor(): estado_actual = Estado.JUMP
        Estado.JUMP:
            if is_on_floor(): estado_actual = Estado.IDLE`}
            language="gdscript"
            title="fsm_personaje.gd"
          />
          <CodeBlock
            code={`// Unity C#: misma máquina limpia con enum + switch
public enum Estado { Idle, Run, Jump }
Estado estadoActual = Estado.Idle;`}
            language="csharp"
            title="FsmUnity.cs"
          />
          <MistakeCard
            title="Acumular 8 booleanos en el script del jugador en vez de un enum de Estado"
            language="gdscript"
            wrongCode={`if not muerto and not escalando and (en_suelo or dash) and not herido:`}
            errorText="Cada nueva habilidad multiplica bugs imposibles de depurar."
            fixedCode={`# Modela los comportamientos excluyentes con enum + match / clases de estado`}
            explanation="Con FSM sabes en todo momento qué código exactamente corre en el cuadro actual."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "¿Qué 4 estados básicos tendría la IA simple de un enemigo patrulla?"
            ]}
            solutionCode={`// PATRULLA -> PERSEGUIR (si ve jugador) -> ATACAR (si está cerca) -> ATURDIDO/MUERTO.`}
            language="javascript"
            solutionExplanation="La misma FSM funciona tanto para jugador como para enemigos y jefes."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-08" accentColor="violet" objective="Controlas personajes y enemigos limpiamente con Máquinas de Estado." />

          {/* CAP 9 */}
          <h2 id="tilemaps-camara" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 9. Tilemaps, capas, cámara suave y diseño básico de niveles
          </h2>
          <p>
            <strong>Introducción:</strong> Armar niveles pegando 400 bloques sueltos mata el rendimiento y es imposible de editar. Los <strong>Tilemaps</strong> pintan niveles enteros sobre una rejilla optimizada, mientras una cámara suavizada con <code>Position Smoothing</code> (o Cinemachine en Unity) sigue al jugador sin marear.
          </p>
          <CodeBlock
            code={`# Cámara con seguimiento suave (lerp) + límites del mapa
func _process(delta: float) -> void:
    global_position = global_position.lerp(objetivo.global_position, 8.0 * delta)`}
            language="gdscript"
            title="camara_suave_lerp.gd"
          />
          <CodeBlock
            code={`# Límites de cámara 2D configurables al entrar en cada habitación/escena
camara.limit_left = 0
camara.limit_right = 1920
camara.limit_bottom = 1080`}
            language="gdscript"
            title="limites_camara_godot.gd"
          />
          <MistakeCard
            title="Atar la cámara rígida pixel a pixel sin suavizado ni límites de bordes de nivel"
            language="gdscript"
            wrongCode={`# Cámara hija directa sin smoothing -> vibra al saltar micro-pasos y muestra el vacío fuera del mapa`}
            errorText="Hace ver el juego amateur y marea al hacer saltos cortos."
            fixedCode={`# Activa Position Smoothing y configura limit_left / limit_right / limit_bottom de la cámara`}
            explanation="Fijar límites de cámara mantiene al jugador encuadrado dentro del nivel."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "¿Por qué conviene crear primero niveles de 'cajas grises' (Greyboxing) antes de dibujar arte detallado?"
            ]}
            solutionCode={`// Validas longitudes de salto, ritmo y diversión del nivel en 15 minutos antes de invertir horas en sprites.`}
            language="javascript"
            solutionExplanation="Nunca pulas el arte de un nivel cuya jugabilidad aún no probaste."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-09" accentColor="violet" objective="Construyes niveles modulares con Tilemaps y cámaras suaves." />

          {/* CAP 10 */}
          <h2 id="hud-menus" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 10. Interfaz HUD (vida, puntuación, pausa) y menús responsivos
          </h2>
          <p>
            <strong>Introducción:</strong> Tu interfaz debe escalar bien tanto en pantallas de portátil 1366×768 como en monitores 4K usando anclas (Anchors/CanvasLayer en Godot o Canvas Scaler en Unity). Y no olvides un menú de <strong>Pausa</strong> donde solo escuche la UI mientras el mundo queda congelado.
          </p>
          <CodeBlock
            code={`# Pausar el árbol del mundo sin congelar el menú de pausa (ProcessMode = WHEN_PAUSED en el menú)
func alternar_pausa() -> void:
    get_tree().paused = not get_tree().paused
    menu_pausa.visible = get_tree().paused`}
            language="gdscript"
            title="sistema_pausa_godot.gd"
          />
          <CodeBlock
            code={`# Actualizar barra de vida en UI al recibir la señal desde el jugador
func _on_jugador_vida_cambiada(nueva_vida: int) -> void:
    barra_vida.value = nueva_vida
    etiqueta_hp.text = "HP: %d" % nueva_vida`}
            language="gdscript"
            title="actualizar_hud_signal.gd"
          />
          <MistakeCard
            title="Olvidar configurar ProcessMode / UnscaledTime en el menú de pausa"
            language="gdscript"
            wrongCode={`get_tree().paused = true # congela también el botón "Reanudar" y no puedes despausar`}
            errorText="El jugador queda atrapado para siempre en la pantalla de pausa."
            fixedCode={`# Pon process_mode = PROCESS_MODE_WHEN_PAUSED (o Always) en tu nodo de Menú de Pausa`}
            explanation="En Unity equivale a usar Time.unscaledDeltaTime para animaciones de menús."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "¿Dónde conviene colocar los nodos visuales del HUD dentro de Godot para que no se muevan al moverse la Camera2D?"
            ]}
            solutionCode={`// Dentro de un nodo CanvasLayer separado de las coordenadas del mundo.`}
            language="gdscript"
            solutionExplanation="CanvasLayer fija el HUD a la pantalla aunque la cámara viaje kilómetros."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Jugabilidad y UI"
            question="¿Qué ventaja clave aporta usar Signals (Godot) o Events (Unity C#) para actualizar la barra de vida en el HUD?"
            options={[
              "El script del jugador no se rompe si mueves o rediseñas la interfaz, reduciendo acoplamiento",
              "Multiplica automáticamente los FPS x4",
              "Genera Tilemaps automáticamente",
              "Reemplaza la necesidad de CollisionShape2D"
            ]}
            correctIndex={0}
            explanation="Correcto: emitir eventos mantiene tus entidades jugables independientes de la UI."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-10" accentColor="violet" objective="Creas interfaces HUD ancladas con sistemas de pausa funcionales." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Pulido, Rendimiento y Publicación</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: Game Feel, guardado JSON, Object Pooling y exportación.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="audio-game-feel" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-violet-600 shrink-0" /> 11. Audio SFX, partículas, hitstop y 'Game Feel'
          </h2>
          <p>
            <strong>Introducción:</strong> Un juego sin retroalimentación suena vacío aunque las colisiones funcionen. Añadir un leve cambio aleatorio de tono (<code>pitch_scale</code> entre 0.92 y 1.08) a pasos o disparos evita que el sonido canse tras treinta segundos, y un destello breve al impactar da peso físico inmediato.
          </p>
          <CodeBlock
            code={`# Variar ligeramente el pitch al reproducir efectos repetitivos (pasos, golpes, disparos)
func reproducir_sfx_variado(player: AudioStreamPlayer) -> void:
    player.pitch_scale = randf_range(0.92, 1.08)
    player.play()`}
            language="gdscript"
            title="audio_pitch_variado.gd"
          />
          <CodeBlock
            code={`# Hit-flash breve (0.08s) con Tween en Godot 4 al golpear a un enemigo
func destello_impacto(sprite: Sprite2D) -> void:
    var tw = create_tween()
    sprite.modulate = Color(2, 2, 2)
    tw.tween_property(sprite, "modulate", Color.WHITE, 0.08)`}
            language="gdscript"
            title="destello_tween_godot.gd"
          />
          <MistakeCard
            title="Dejar volumen maestro al 100 % sin Audio Buses (Música vs SFX) ni límite de voces"
            language="gdscript"
            wrongCode={`# 15 monedas recogidas a la vez disparando 15 sonidos idénticos sumando decibelios`}
            errorText="Satura los altavoces y molesta al jugador."
            fixedCode={`# Separa buses Master / Música / SFX para ajustes en menú y limita instancias simultáneas`}
            explanation="Los controles de volumen separados son imprescindibles en cualquier juego publicado."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Nombra 3 micro-detalles baratos de implementar que mejoran al instante el 'Game Feel' de un impacto."
            ]}
            solutionCode={`// 1. Destello blanco de 0.08s en el sprite golpeado; 2. Partículas pequeñas al aterrizar/golpear; 3. SFX con pitch aleatorio.`}
            language="javascript"
            solutionExplanation="Cuestan menos de 30 líneas y hacen sentir vivo el juego."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-11" accentColor="violet" objective="Añades peso, audio dinámico y feedback sensorial a las mecánicas." />

          {/* CAP 12 */}
          <h2 id="guardado-escenas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-violet-600 shrink-0" /> 12. Guardado de progreso en JSON y cambio seguro de escenas
          </h2>
          <p>
            <strong>Introducción:</strong> Guardar récords y ajustes en JSON dentro de la carpeta segura de usuario (<code>user://</code> en Godot) funciona en Windows, Linux, macOS y navegador sin configurar servidores. Al cambiar de nivel usa <code>change_scene_to_file</code> al final del frame físico.
          </p>
          <CodeBlock
            code={`# Guardar y cargar progreso simple en JSON dentro de user:// (Godot 4)
const RUTA_SAVE = "user://progreso.json"

func guardar_progreso(record: int, nivel: int) -> void:
    var f = FileAccess.open(RUTA_SAVE, FileAccess.WRITE)
    f.store_string(JSON.stringify({ "record": record, "nivel": nivel }))`}
            language="gdscript"
            title="guardado_json_godot.gd"
          />
          <CodeBlock
            code={`# Cargar con respaldo por defecto si el archivo aún no existe en la primera partida
func cargar_progreso() -> Dictionary:
    if not FileAccess.file_exists(RUTA_SAVE):
        return { "record": 0, "nivel": 1 }
    var texto = FileAccess.get_file_as_string(RUTA_SAVE)
    var parsed = JSON.parse_string(texto)
    return parsed if typeof(parsed) == TYPE_DICTIONARY else { "record": 0, "nivel": 1 }`}
            language="gdscript"
            title="cargar_json_seguro.gd"
          />
          <MistakeCard
            title="Intentar guardar partidas dentro de res:// (carpeta de recursos del proyecto)"
            language="gdscript"
            wrongCode={`FileAccess.open("res://save.json", FileAccess.WRITE)`}
            errorText="Funciona en el editor pero falla en el juego exportado porque res:// es de solo lectura."
            fixedCode={`FileAccess.open("user://save.json", FileAccess.WRITE)`}
            explanation="Usa siempre user:// (Godot) o Application.persistentDataPath (Unity)."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "¿Qué ocurre la primera vez que alguien abre tu juego si no compruebas FileAccess.file_exists antes de leer?"
            ]}
            solutionCode={`// Devolverá error null al intentar abrir un archivo que aún no existe; inicializa siempre valores por defecto limpios.`}
            language="gdscript"
            solutionExplanation="Manejar la ausencia inicial de save.json es obligatorio."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-12" accentColor="violet" objective="Persistes partidas en JSON en rutas portables y cambias escenas limpio." />

          {/* CAP 13 */}
          <h2 id="object-pooling" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 13. Rendimiento práctico: Object Pooling y evitar GC spikes
          </h2>
          <p>
            <strong>Introducción:</strong> No optimices antes de medir con el <strong>Profiler</strong> del motor. Donde sí conviene diseñar bien desde el inicio es cuando disparas cientos de proyectiles o monedas por minuto: en vez de crear y destruir memoria constantemente, recicla objetos inactivos desde un <strong>Object Pool</strong>.
          </p>
          <CodeBlock
            code={`// Patrón conceptual simple de Object Pool reutilizable (C# o GDScript):
// 1. Pre-crear 30 proyectiles desactivados al cargar la escena
// 2. Al disparar -> tomar el primer proyectil inactivo, ubicarlo y activarlo
// 3. Al salir de pantalla -> solo ocultarlo y desactivar colisión (no destruir)`}
            language="javascript"
            title="patron_object_pooling.js"
          />
          <MistakeCard
            title="Poner búsquedas pesadas o cargas de disco dentro de Update / _process cada frame"
            language="csharp"
            wrongCode={`void Update() { var jugador = GameObject.FindWithTag("Player"); } // busca toda la escena 60x/seg`}
            errorText="Consume CPU innecesaria cada cuadro y genera micro-tirones."
            fixedCode={`// Cachea referencias una sola vez en Start() / _ready() y reutilízalas`}
            explanation="Start/_ready inicializa; Update/_process únicamente opera sobre referencias cacheadas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "¿Qué herramienta integrada de tu motor debes abrir antes de ponerte a 'optimizar' código a ciegas?"
            ]}
            solutionCode={`// El Profiler de Godot o Unity Profiler para ver exactamente qué script o Draw Call consume milisegundos reales.`}
            language="javascript"
            solutionExplanation="Medir primero evita perder días optimizando algo que tardaba 0.02 ms."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Guardado y Rendimiento"
            question="¿Por qué falla guardar partidas en `res://save.json` cuando exportas tu juego de Godot fuera del editor?"
            options={[
              "Porque res:// queda empaquetado como solo lectura; debes usar user:// (o persistentDataPath en Unity)",
              "Porque JSON no soporta números enteros",
              "Porque user:// solo funciona con Docker",
              "Porque Object Pooling borra archivos"
            ]}
            correctIndex={0}
            explanation="Correcto: únicamente las rutas de datos de usuario tienen permisos de escritura tras exportar."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-13" accentColor="violet" objective="Mides cuellos reales con Profiler y reciclas objetos frecuentes." />

          {/* CAP 14 */}
          <h2 id="exportar-publicar" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 14. Exportar a Web HTML5 / PC y publicar en itch.io o Steam
          </h2>
          <p>
            <strong>Introducción:</strong> Tu primer hito real como desarrollador es publicar una build jugable que otra persona abra sin tu ayuda. Exportar a Web para <strong>itch.io</strong> (o ZIP para Windows/Linux) valida tamaños, pantallas de carga y que ningún archivo se haya quedado en rutas locales rotas.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Canal</th>
                  <th className="px-4 py-3 font-bold">Costo / Barrera</th>
                  <th className="px-4 py-3 font-bold">Ideal para</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">itch.io (Web HTML5 / ZIP)</td>
                  <td className="px-4 py-3 text-slate-700">Gratis, publicación inmediata</td>
                  <td className="px-4 py-3 text-slate-600">Prototipos, Game Jams, demos y comunidad indie</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Steam</td>
                  <td className="px-4 py-3 text-slate-700">USD 100 por juego + revisión</td>
                  <td className="px-4 py-3 text-slate-600">Lanzamientos comerciales PC pulidos con wishlist</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Checklist antes de comprimir tu build de exportación para itch.io Web:
// 1. Archivo principal renombrado exactamente a index.html dentro del .zip
// 2. Probar que todas las escenas carguen igual (respetando mayúsculas/minúsculas en nombres de archivos)
// 3. Probar sonido e inicio con clic inicial (los navegadores bloquean autoplay sin clic previo)`}
            language="javascript"
            title="checklist_export_web_itch.js"
          />
          <MistakeCard
            title="Ignorar mayúsculas y minúsculas en rutas de archivos al desarrollar en Windows"
            language="gdscript"
            wrongCode={`preload("res://Sprites/Heroe.png") # en disco el archivo se llama 'heroe.png'`}
            errorText="Windows no distingue mayúsculas pero Web, Linux y macOS SÍ -> falla al exportar."
            fixedCode={`# Usa siempre minúsculas con guiones bajos (snake_case) en todos los nombres de archivos y scripts`}
            explanation="Una convención estricta de nombres previene errores al exportar a otras plataformas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "¿Por qué los navegadores a veces dejan mudo el menú inicial de un juego WebGL/HTML5 hasta pulsar un botón?"
            ]}
            solutionCode={`// Políticas autoplay de navegadores: bloquean WebAudio hasta la primera interacción física (clic o tecla) del usuario.`}
            language="javascript"
            solutionExplanation="Una pantalla de título con botón 'Jugar' activa el audio limpiamente."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-14" accentColor="violet" objective="Empaquetas builds limpias multiplataforma listas para itch.io." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Mentalidad de Lanzamiento</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: alcance pequeño, Game Jams y terminar tus prototipos.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="alcance-game-jam" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 15. Alcance realista (Game Jams), assets libres y terminar tu juego
          </h2>
          <p>
            <strong>Introducción:</strong> Terminar un juego de 3 minutos enseña diez veces más que empezar cinco juegos ambiciosos inconclusos. Participar en una <strong>Game Jam</strong> de fin de semana usando sprites CC0 de Kenney.nl te obliga a practicar todo el ciclo completo: menú, mecánica núcleo, sonido, fin y publicación.
          </p>
          <CodeBlock
            code={`// Regla de oro para tu primer proyecto terminado:
// 1 mecánica principal divertida + 1 condición clara de victoria/derrota + 3 minutos de juego.
// Todo lo demás ("tienda, 12 jefes, crafting") va al cuaderno para el proyecto #2.`}
            language="javascript"
            title="alcance_vertical_slice.js"
          />
          <MistakeCard
            title="Pasar los primeros 6 meses diseñando el sistema de inventario de un MMO sin probar si caminar y saltar divierte"
            language="javascript"
            wrongCode={`// Escribir historia de 50 páginas antes de hacer jugable el primer nivel`}
            errorText="Cuando finalmente pruebas el núcleo, descubres que el control no es divertido."
            fixedCode={`// Construye en 48 horas el bucle jugable mínimo con cuadrados de colores y pruébalo con amigos`}
            explanation="Si el juego es divertido con rectángulos grises, será excelente con arte final."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige uno de los 6 prototipos jugables siguientes y constrúyelo esta semana en Godot o Unity."
            ]}
            solutionCode={`// Empieza por el Prototipo 1 (Controlador top-down normalizado) o el Prototipo 3 (Sistema completo de vidas + Signal hacia HUD).`}
            language="gdscript"
            solutionExplanation="Ver tu código moverse en pantalla es la mejor chispa para seguir aprendiendo."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Cuál es la mejor estrategia para tu primer videojuego real publicado?"
            options={[
              "Construir primero un prototipo pequeño de 1 mecánica jugable completa y publicarlo en Web/itch.io",
              "Diseñar un mundo abierto multijugador de 40 horas desde el día 1",
              "Usar rutas de archivo con mezcla de mayúsculas en Windows",
              "Guardar progreso dentro de res:// en modo solo lectura"
            ]}
            correctIndex={0}
            explanation="Correcto: terminar y publicar proyectos pequeños consolida toda la cadena técnica real."
          />
          <ChapterCompleteButton guideSlug="gamedev-unity-godot" chapterId="gd-15" accentColor="violet" objective="Acotas proyectos alcanzables listos para terminar y publicar." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 6 Prototipos Prácticos de Videojuegos
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Movimiento top-down 8 direcciones con aceleración suave</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`extends CharacterBody2D
const SPEED = 240.0
func _physics_process(delta: float) -> void:
    var dir = Input.get_vector("ui_left", "ui_right", "ui_up", "ui_down")
    velocity = velocity.move_toward(dir * SPEED, 1200.0 * delta)
    move_and_slide()`}
              language="gdscript"
              title="proyecto_1_topdown_mover.gd"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Plataformas 2D con gravedad, salto variable y Coyote Time</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`var coyote := 0.0
func _physics_process(delta: float) -> void:
    coyote = 0.1 if is_on_floor() else coyote - delta
    if not is_on_floor(): velocity.y += 980.0 * delta
    if Input.is_action_just_pressed("ui_accept") and coyote > 0.0:
        velocity.y = -420.0; coyote = 0.0
    move_and_slide()`}
              language="gdscript"
              title="proyecto_2_plataformas_coyote.gd"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Sistema de salud y HUD desacoplado con Signals</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`signal salud_actualizada(hp: int, max_hp: int)
signal jugador_derrotado
var hp := 100
func danar(dmg: int) -> void:
    hp = max(0, hp - dmg)
    salud_actualizada.emit(hp, 100)
    if hp == 0: jugador_derrotado.emit()`}
              language="gdscript"
              title="proyecto_3_salud_signals.gd"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Enemigo con Máquina de Estados (Patrulla / Persecución)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`enum IA { PATRULLA, PERSEGUIR }
var estado := IA.PATRULLA
func actualizar(dist_al_jugador: float) -> void:
    estado = IA.PERSEGUIR if dist_al_jugador < 250.0 else IA.PATRULLA`}
              language="gdscript"
              title="proyecto_4_ia_fsm.gd"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Efecto Camera Shake + Audio con tono aleatorio al golpear</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`func aplicar_shake(cam: Camera2D, fuerza: float) -> void:
    cam.offset = Vector2(randf_range(-fuerza, fuerza), randf_range(-fuerza, fuerza))`}
              language="gdscript"
              title="proyecto_5_camera_shake.gd"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Gestor de récords persistente en JSON + Menú Pausa</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`func guardar_si_supera_record(puntos: int, record_actual: int) -> int:
    if puntos <= record_actual: return record_actual
    var f = FileAccess.open("user://record.json", FileAccess.WRITE)
    f.store_string(JSON.stringify({ "record": puntos }))
    return puntos`}
              language="gdscript"
              title="proyecto_6_record_json.gd"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario Técnico de Desarrollo de Videojuegos (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-violet-600 shrink-0" /> Preguntas Frecuentes sobre GameDev
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-violet-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y recursos recomendados</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://docs.godotengine.org/en/stable/getting_started/introduction/index.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Godot 4 Official Docs — Tu primer juego 2D y 3D paso a paso <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://learn.unity.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Unity Learn — Rutas guiadas oficiales en C# <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://kenney.nl/assets" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Kenney Assets — Miles de gráficos y SFX CC0 libres para prototipos <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Editando archivos JSON de diálogos, niveles o partidas guardadas?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="gamedev-unity-godot" />

          <div className="bg-violet-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Refuerza Tu Base en Arquitectura y Programación
              </h2>
              <p className="text-violet-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Aprende patrones de estado, eventos y código desacoplado o domina la lógica desde cero con nuestra ruta interactiva.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/patrones-diseno" className="no-underline bg-white text-violet-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-violet-50 transition-all shadow-lg flex items-center gap-2">
                  Arquitectura y Patrones <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/aprender-a-programar" className="no-underline bg-violet-700 text-white border border-violet-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-violet-800 transition-all shadow-lg flex items-center gap-2">
                  Aprender a Programar <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
