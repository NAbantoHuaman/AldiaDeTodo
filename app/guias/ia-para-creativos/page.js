import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Palette, Wand2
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
  title: "IA para Creativos y Diseñadores desde Cero: Flujos Visuales y Producción (2026)",
  description: "Aprende a usar IA generativa en diseño desde cero en 15 capítulos: dirección de arte, prompts visuales, relación de aspecto, consistencia de estilo, inpainting, tokens CSS, UX writing, Blender/Figma, licencias y 6 proyectos prácticos.",
  openGraph: {
    title: "IA para Creativos y Diseñadores desde Cero: Flujos Visuales y Producción (2026)",
    description: "Curso práctico en 4 niveles para integrar herramientas generativas en diseño gráfico, UI, branding y multimedia conservando autoría y calidad.",
    url: "https://aldiadetodo.com/guias/ia-para-creativos",
    type: "article",
    images: [{ url: '/images/guias/ia-creativa.png' }]
  },
  alternates: { canonical: '/guias/ia-para-creativos' },
};

const chapters = [
  { id: "01", label: "Cómo encaja la IA en el proceso creativo sin borrar tu estilo", href: "#ia-en-creatividad" },
  { id: "02", label: "Estructura de un prompt visual: sujeto, luz, óptica y composición", href: "#prompt-visual" },
  { id: "03", label: "Relación de aspecto, encuadres y planos cinematográficos", href: "#aspecto-encuadres" },
  { id: "04", label: "Referencias de estilo, paletas cromáticas y dirección de arte", href: "#estilo-paletas" },
  { id: "05", label: "Moodboards rápidos y exploración antes de abrir Figma", href: "#moodboards-concepto" },
  { id: "06", label: "Consistencia de personajes, productos y escenas en campañas", href: "#consistencia-visual" },
  { id: "07", label: "Edición dirigida: Inpainting, Outpainting, Upscaling y limpieza", href: "#edicion-dirigida" },
  { id: "08", label: "Tipografía, sistemas de diseño y tokens CSS/JSON asistidos", href: "#tipografia-tokens" },
  { id: "09", label: "Copywriting, UX Writing y microcopy manteniendo voz de marca", href: "#copywriting-ux" },
  { id: "10", label: "Guiones, storyboards y piezas audiovisuales para redes", href: "#guiones-video-audio" },
  { id: "11", label: "Integración real en Figma, Photoshop, Blender y desarrollo web", href: "#flujos-figma-blender" },
  { id: "12", label: "Automatización creativa por lotes: variantes de banners y assets", href: "#automatizacion-lotes" },
  { id: "13", label: "Derechos de autor, licencias comerciales y transparencia", href: "#licencias-etica" },
  { id: "14", label: "Control de calidad visual: artefactos, texto, contraste y peso", href: "#qa-visual" },
  { id: "15", label: "Portafolio híbrido y caja de herramientas creativa 2026", href: "#portafolio-creativo" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Dirección Visual y Prompts de Imagen",
    subtitle: "Control de luz, composición, formatos, paletas y moodboards",
    chapters: [
      { id: "cr-01", num: "01", label: "Criterio antes que herramienta", href: "#ia-en-creatividad" },
      { id: "cr-02", num: "02", label: "Anatomía de prompt visual", href: "#prompt-visual" },
      { id: "cr-03", num: "03", label: "Aspect Ratio y planos", href: "#aspecto-encuadres" },
      { id: "cr-04", num: "04", label: "Paletas y estilo", href: "#estilo-paletas" },
      { id: "cr-05", num: "05", label: "Moodboards rápidos", href: "#moodboards-concepto" },
    ],
  },
  {
    levelNumber: 2,
    title: "Edición, UI Tokens y Narrativa",
    subtitle: "Consistencia, inpainting, Design Tokens, UX Writing y guiones",
    chapters: [
      { id: "cr-06", num: "06", label: "Consistencia de marca", href: "#consistencia-visual" },
      { id: "cr-07", num: "07", label: "Inpainting y Upscaling", href: "#edicion-dirigida" },
      { id: "cr-08", num: "08", label: "Design Tokens CSS/JSON", href: "#tipografia-tokens" },
      { id: "cr-09", num: "09", label: "UX Writing y voz", href: "#copywriting-ux" },
      { id: "cr-10", num: "10", label: "Storyboards y video", href: "#guiones-video-audio" },
    ],
  },
  {
    levelNumber: 3,
    title: "Producción, Automatización y Criterio Legal",
    subtitle: "Figma/Blender, lotes automáticos, licencias y control de calidad",
    chapters: [
      { id: "cr-11", num: "11", label: "Figma, Photoshop y Blender", href: "#flujos-figma-blender" },
      { id: "cr-12", num: "12", label: "Variantes por lotes", href: "#automatizacion-lotes" },
      { id: "cr-13", num: "13", label: "Licencias y transparencia", href: "#licencias-etica" },
      { id: "cr-14", num: "14", label: "QA visual y contraste", href: "#qa-visual" },
    ],
  },
  {
    levelNumber: 4,
    title: "Portafolio y Herramientas",
    subtitle: "Curación de piezas reales y stack creativo sostenible",
    chapters: [
      { id: "cr-15", num: "15", label: "Portafolio y stack", href: "#portafolio-creativo" },
    ],
  },
];

const glossaryTerms = [
  { term: "Dirección de Arte", definition: "Conjunto de decisiones conscientes sobre paleta, iluminación, encuadre y tono antes de generar piezas.", example: "Paleta cálida editorial + luz lateral suave" },
  { term: "Aspect Ratio (Relación de Aspecto)", definition: "Proporción ancho:alto del lienzo según el canal destino.", example: "16:9 web hero, 9:16 Reels, 1:1 feed" },
  { term: "Seed (Semilla)", definition: "Número inicial de ruido aleatorio que permite reproducir o iterar variaciones sobre una misma composición.", example: "--seed 482910" },
  { term: "Style Reference (sref)", definition: "Imagen o parámetro guía que transfiere textura, color y lenguaje visual a nuevas generaciones.", example: "Usar 2 ilustraciones base del sistema" },
  { term: "Negative Prompt", definition: "Lista concisa de elementos visuales que deseas excluir explícitamente de la escena.", example: "Sin marcas de agua, sin texto legible" },
  { term: "Inpainting", definition: "Regeneración selectiva únicamente dentro de una máscara dibujada conservando intacto el resto de la imagen.", example: "Cambiar color de chaqueta sin mover el rostro" },
  { term: "Outpainting", definition: "Extender los bordes de una fotografía existente para adaptarla de formato vertical a banner horizontal.", example: "Ampliar fondo para hero 16:9" },
  { term: "Upscaling", definition: "Aumentar resolución y nitidez de un borrador generado antes de enviarlo a web retina o impresión.", example: "Escalar 2x/4x preservando textura" },
  { term: "ControlNet / Depth Map", definition: "Guía estructural (pose, contorno o mapa de profundidad) para que la IA respete una composición dibujada exacta.", example: "Boceto de silla -> render fotorrealista" },
  { term: "Design Tokens", definition: "Variables reutilizables de color, tipografía y espaciado exportables entre Figma y CSS/JSON.", example: "--color-brand-primary: #2563eb;" },
  { term: "Microcopy (UX Writing)", definition: "Textos breves de interfaz (botones, estados vacíos, mensajes de error) orientados a claridad y acción.", example: "'Guardar borrador' en vez de 'Enviar'" },
  { term: "Contraste WCAG", definition: "Relación mínima de luminancia entre texto y fondo (4.5:1 en texto normal) para legibilidad real.", example: "Evitar gris claro sobre fondo pastel" },
  { term: "Storyboard", definition: "Secuencia cuadro a cuadro con plano visual y texto para planificar un video antes de generarlo o grabarlo.", example: "Escena 1 (3s): plano detalle producto" },
  { term: "LoRA (Low-Rank Adaptation)", definition: "Adaptador ligero entrenado con pocas imágenes para replicar consistentemente un estilo o producto.", example: "Estilo iconografía 3D de marca" },
  { term: "SVG Vectorial", definition: "Gráfico matemático escalable sin pixelación ideal para logos e iconos tras limpiar o vectorizar bocetos.", example: "exportar iconos como <svg> limpio" },
  { term: "Indemnización Comercial", definition: "Cobertura de licencia ofrecida por ciertas plataformas (ej. Adobe Firefly) sobre modelos entrenados con stock licenciado.", example: "Verificar términos del plan comercial" },
  { term: "Artefacto Visual", definition: "Imperfección generativa como dedos extra, simetrías rotas, texto ilegible o reflejos imposibles.", example: "Revisión al 100 % de zoom antes de entregar" },
  { term: "WebP / AVIF", definition: "Formatos modernos de imagen web con compresión muy superior a PNG/JPEG sin pérdida visible.", example: "Convertir hero de 3 MB a 140 KB WebP" },
];

const faqs = [
  {
    q: "¿Usar IA generativa quita valor o autoría a mi trabajo como diseñador?",
    a: "Solo si entregas el primer resultado crudo sin criterio. Cuando tú defines el concepto, la composición, la paleta de marca, editas manualmente los detalles en Photoshop/Figma y cuidas la tipografía, la IA funciona como asistente rápido de bocetado y variación, no como autora."
  },
  {
    q: "¿Debo generar textos o logos finales directamente dentro de una imagen rasterizada?",
    a: "Casi nunca. Aunque los modelos modernos escriben mejor texto, los logos, botones y titulares reales deben vivir en vectores (SVG) o tipografía HTML/Figma nítida, editable y con contraste accesible."
  },
  {
    q: "¿Qué herramienta conviene más si necesito seguridad comercial clara para clientes corporativos?",
    a: "Modelos entrenados con conjuntos licenciados o dominio público como Adobe Firefly ofrecen mayor claridad contractual para campañas grandes, mientras que herramientas open-weight locales (Flux / SDXL en ComfyUI) dan control total de privacidad dentro de tu estudio."
  },
  {
    q: "¿Cómo consigo que dos imágenes de una misma campaña parezcan hechas por el mismo artista?",
    a: "Bloquea una misma ficha de estilo en cada prompt (paleta hex aproximada, óptica, iluminación y textura), reutiliza una imagen base como Style Reference y ajusta tonos finales juntos en Lightroom o Photoshop con un LUT común."
  },
  {
    q: "¿Por qué conviene generar primero en relación de aspecto correcta y no recortar después?",
    a: "Un modelo compone distinto para vertical 9:16 que para horizontal 16:9. Si generas cuadrado y recortas para banner, cortarás cabezas o aire necesario alrededor del sujeto."
  },
  {
    q: "¿La IA puede generar sistemas de diseño completos en Figma?",
    a: "Puede acelerar la propuesta inicial de escalas cromáticas con buen contraste, nombres semánticos de tokens y variantes de copy para estados vacíos, pero revisar accesibilidad WCAG y reglas de espaciado sigue siendo tarea humana."
  },
  {
    q: "¿Conviene decirle a un cliente si se usó IA en fases de boceto o fondos?",
    a: "Sí, ser transparente sobre en qué etapa se usó y qué entregables finales son editables vectoriales o fotocomposición propia genera confianza y evita problemas contractuales."
  },
  {
    q: "¿Qué formato debo exportar para llevar imágenes generadas a una página web?",
    a: "Nunca subas un PNG generado de 4 MB directo a producción. Redimensiona al ancho real necesario y convierte a WebP o AVIF manteniendo peso bajo 150-250 KB."
  }
];

export default function GuiaIAParaCreativosCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'IA para Creativos y Diseñadores desde Cero: Flujos Visuales y Producción (2026)',
    description: 'Guía práctica de 15 capítulos sobre dirección de arte con IA, prompts visuales, consistencia, inpainting, design tokens CSS/JSON, UX writing, Figma, licencias y 6 proyectos aplicados.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-18',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/ia-para-creativos',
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
            <div className="w-20 h-20 bg-violet-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-violet-200 -rotate-3 border-4 border-white">
              <Palette className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            IA para Creativos y Diseñadores desde Cero: <span className="text-violet-600">Flujos Visuales</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Convierte la IA en tu estudio de bocetado y producción sin perder tu identidad visual: 15 capítulos prácticos de dirección de arte, consistencia de marca, edición dirigida, Design Tokens, copy y 6 proyectos aplicados.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Wand2 className="w-4 h-4 text-violet-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-violet-600" /> Prompts + Tokens CSS</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-violet-600" /> 6 proyectos + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-violet-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="IA para Creativos y Diseñadores desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/ia-creativa.png" alt="Guía práctica de IA para Creativos y Diseñadores" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-violet-500 pl-6 bg-violet-50/70 py-6 rounded-r-3xl pr-6">
            La diferencia entre una pieza genérica con estética plástica de IA y un diseño profesional no está en la herramienta, sino en la dirección de arte previa: encuadre intencional, paleta coherente, tipografía limpia y edición humana final.
          </p>

          <GuideProgressIndex guideSlug="ia-para-creativos" levels={levels} accentColor="violet" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Dirección Visual y Prompts de Imagen</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: criterio de diseño, estructura visual, encuadres, paletas y moodboards.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="ia-en-creatividad" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-violet-600 shrink-0" /> 1. Cómo encaja la IA en el proceso creativo sin borrar tu estilo
          </h2>
          <p>
            <strong>Introducción:</strong> El mejor momento para abrir un generador de imágenes o texto no es antes de pensar, sino justo después de definir el <em>brief</em>: qué problema resuelve la pieza, dónde va a publicarse y qué emoción comunica.
          </p>
          <CodeBlock
            code={`// Mini Brief previo antes de escribir cualquier prompt creativo
{
  "objetivo": "Portada de artículo técnico sobre energía solar",
  "canal": "Web hero horizontal 16:9",
  "espacioParaTitulo": "Tercio izquierdo limpio y oscuro",
  "estilo": "Fotografía editorial arquitectónica minimalista"
}`}
            language="json"
            title="brief_creativo_previo.json"
          />
          <MistakeCard
            title="Pedir 'un diseño moderno bonito' sin definir canal ni espacio negativo para texto"
            language="bash"
            wrongCode={`"Un fondo tecnológico increíble futurista 8k trending"`}
            errorText="Produce imágenes saturadas donde ningún titular web se lee con contraste."
            fixedCode={`"Fotografía minimalista cenital de escritorio claro con amplio espacio vacío izquierdo"`}
            explanation="El espacio negativo pensado para tipografía vale oro en diseño comercial."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Redacta un JSON de 4 campos (objetivo, canal, paleta, espacio_negativo) para un banner de curso online."
            ]}
            solutionCode={`{ "objetivo": "Banner curso CSS", "canal": "1200x630", "paleta": "Azul marino y crema", "espacio_negativo": "Mitad izquierda lisa" }`}
            language="json"
            solutionExplanation="Un brief de 30 segundos ahorra 20 iteraciones aleatorias."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-01" accentColor="violet" objective="Empiezas cada pieza definiendo brief, canal y espacio compositivo." />

          {/* CAP 2 */}
          <h2 id="prompt-visual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Palette className="w-8 h-8 text-violet-600 shrink-0" /> 2. Estructura de un prompt visual: sujeto, luz, óptica y composición
          </h2>
          <p>
            <strong>Introducción:</strong> Adjetivos vacíos como <em>"ultra realista masterpiece 8k"</em> aportan casi nada frente a vocabulario real de fotografía e ilustración: describir <strong>sujeto + entorno + luz + encuadre/lente + estilo material</strong>.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Capa visual</th>
                  <th className="px-4 py-3 font-bold">Vocabulario útil</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1. Sujeto y acción</td>
                  <td className="px-4 py-3 text-slate-700">Botella de cerámica mate sobre mesa de roble</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">2. Iluminación</td>
                  <td className="px-4 py-3 text-slate-700">Luz lateral de ventana matinal, sombras suaves</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">3. Óptica y plano</td>
                  <td className="px-4 py-3 text-slate-700">Plano medio, lente 50mm, fondo desenfocado f/2.8</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">4. Estilo / medio</td>
                  <td className="px-4 py-3 text-slate-700">Fotografía editorial de producto o ilustración gouache plana</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Ficha estructurada para construir prompts visuales reproducibles
Sujeto: Taza artesanal de cerámica color arena con café recién servido.
Entorno: Barra minimalista de madera clara con hojas de eucalipto desenfocadas.
Iluminación: Luz natural suave desde la izquierda, reflejos cálidos.
Composición: Plano tres cuartos a nivel de mesa, espacio libre a la derecha.
Estilo: Fotografía editorial limpia, grano sutil de película.`}
            language="bash"
            title="formula_prompt_visual.txt"
          />
          <CodeBlock
            code={`// Helper JS para ensamblar prompts visuales desde un objeto consistente
function armarPromptVisual({ sujeto, luz, plano, estilo }) {
  return \`\${sujeto}. \${luz}. \${plano}. Estilo: \${estilo}. Sin texto ni marcas de agua.\`;
}`}
            language="javascript"
            title="constructor_prompt_visual.js"
          />
          <MistakeCard
            title="Apilar 25 palabras de relleno ('4k, 8k, hyperdetailed, octane render') que compiten entre sí"
            language="bash"
            wrongCode={`"café 8k ultrarealistic masterpiece unreal engine cinema4d bokeh epic"`}
            errorText="Mezcla estilos 3D plásticos con fotografía editorial."
            fixedCode={`"Fotografía editorial con lente 50mm y luz natural lateral suave"`}
            explanation="El lenguaje fotográfico preciso produce resultados limpios sin estética sintética."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Traduce un estilo de icono app (isométrico, colores pastel, sombra suave) a las 4 capas de la tabla."
            ]}
            solutionCode={`"Sujeto: carpeta de archivos geométrica minimalista; Entorno: fondo crema liso; Luz: iluminación difusa de estudio; Estilo: render 3D mate suave con bordes redondeados."`}
            language="bash"
            solutionExplanation="Separar soporte, luz y material permite mantener coherencia en toda una familia de iconos."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-02" accentColor="violet" objective="Describes escenas visuales usando lenguaje real de luz, lente y estilo." />

          {/* CAP 3 */}
          <h2 id="aspecto-encuadres" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 3. Relación de aspecto, encuadres y planos cinematográficos
          </h2>
          <p>
            <strong>Introducción:</strong> Generar primero con la proporción final de salida evita recortes incómodos. Igual de clave es pedir explícitamente el plano (cenital <em>flat lay</em>, primer plano macro o plano general abierto) para controlar jerarquía.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Formato / Ratio</th>
                  <th className="px-4 py-3 font-bold">Uso habitual</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">16:9 / 1.91:1</td>
                  <td className="px-4 py-3 text-slate-700">Hero de landing page, OpenGraph social, YouTube</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">4:5 / 1:1</td>
                  <td className="px-4 py-3 text-slate-700">Posts e-commerce y tarjetas cuadradas</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">9:16</td>
                  <td className="px-4 py-3 text-slate-700">Stories, Reels, Shorts y portadas móviles</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Especificación de formatos para un mismo lanzamiento sin recortes rotos
const salidasCampana = [
  { canal: 'web_hero', ratio: '16:9', plano: 'Plano general con sujeto a la derecha' },
  { canal: 'ig_feed', ratio: '4:5', plano: 'Plano medio centrado' },
  { canal: 'stories', ratio: '9:16', plano: 'Espacio libre arriba para titular' }
];`}
            language="javascript"
            title="formatos_por_canal.js"
          />
          <CodeBlock
            code={`/* Regla CSS segura para mostrar imágenes generadas en cards sin deformar */
.media-card {
  aspect-ratio: 16 / 9;
  width: 100%;
  object-fit: cover;
}`}
            language="css"
            title="aspect_ratio_web.css"
          />
          <MistakeCard
            title="Generar 1:1 cuadrado y estirarlo luego para un hero panorámico 16:9"
            language="css"
            wrongCode={`img { width: 100%; height: 420px; } /* sin object-fit ni ratio correcto aplasta la foto */`}
            errorText="Deforma rostros o amputa los detalles principales del encuadre."
            fixedCode={`/* Genera nativo en 16:9 (o usa Outpainting horizontal) y aplica object-fit: cover */`}
            explanation="Composición pensada para el lienzo destino desde el primer boceto."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "¿Dónde conviene dejar zona limpia en un diseño 9:16 pensado para Stories o Reels?"
            ]}
            solutionCode={`// En el 20 % superior e inferior, donde las apps superponen avatares, botones de like y descripciones.`}
            language="javascript"
            solutionExplanation="Diseñar contemplando safe areas evita que la UI tape el sujeto."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-03" accentColor="violet" objective="Planificas aspect ratios y zonas seguras según cada canal de entrega." />

          {/* CAP 4 */}
          <h2 id="estilo-paletas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wand2 className="w-8 h-8 text-violet-600 shrink-0" /> 4. Referencias de estilo, paletas cromáticas y dirección de arte
          </h2>
          <p>
            <strong>Introducción:</strong> Para evitar que cada gráfico parezca de un mundo distinto, define una <strong>hoja de estilo</strong> breve: tres colores concretos, nivel de saturación, tipo de textura (papel rugoso, vidrio satinado, vector plano) y reutiliza referencias visuales o semillas.
          </p>
          <CodeBlock
            code={`{
  "marca": "AldiaEditorial",
  "colores": ["azul pizarra oscuro", "verde salvia", "crema cálido"],
  "textura": "Ilustración editorial de trazo limpio con grano suave de papel",
  "evitar": ["neón morado genérico", "brillos plásticos 3D"]
}`}
            language="json"
            title="guia_estilo_visual.json"
          />
          <CodeBlock
            code={`/* Misma paleta traducida directamente a variables CSS del sitio web */
:root {
  --editorial-bg: #faf8f5;
  --editorial-ink: #1e293b;
  --editorial-accent: #4d7c6f;
}`}
            language="css"
            title="paleta_editorial.css"
          />
          <MistakeCard
            title="Escribir nombres de artistas vivos concretos para imitar su obra en proyectos comerciales"
            language="bash"
            wrongCode={`"ilustración al estilo exacto de <artista contemporáneo>"`}
            errorText="Además de problemas éticos y reputacionales, ata tu marca al trabajo ajeno."
            fixedCode={`"ilustración geométrica editorial en tres tintas planas, inspiración risografía años 70"`}
            explanation="Describir técnica, paleta y período artístico da resultados originales y defendibles."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Define una mini hoja de estilo en 3 líneas (paleta + técnica + qué evitar) para una fintech minimalista."
            ]}
            solutionCode={`// Paleta: blanco hueso, verde bosque y grafito. Técnica: iconografía lineal y foto documental cálida. Evitar: gráficos neón futuristas con candados brillantes.`}
            language="javascript"
            solutionExplanation="Saber qué evitar aporta tanta coherencia visual como lo que pides."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-04" accentColor="violet" objective="Construyes guías de estilo replicables alineadas con tu marca." />

          {/* CAP 5 */}
          <h2 id="moodboards-concepto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 5. Moodboards rápidos y exploración antes de abrir Figma
          </h2>
          <p>
            <strong>Introducción:</strong> Explorar 3 direcciones conceptuales distintas con clientes solía llevar días de búsqueda en bancos de stock. Generando 6 bocetos comparativos de concepto en 15 minutos validas la dirección elegida antes de invertir horas diseñando pantallas detalladas.
          </p>
          <CodeBlock
            code={`// Comparativa de 3 rutas conceptuales rápidas para presentar al cliente
const rutasMoodboard = [
  { ruta: 'A — Editorial cálida', foco: 'Fotografía natural + tipografía serif ligera' },
  { ruta: 'B — Geométrica suiza', foco: 'Bloques limpios alto contraste + sans geométrica' },
  { ruta: 'C — 3D táctil mate', foco: 'Objetos suaves de arcilla pastel sobre fondo neutro' }
];`}
            language="javascript"
            title="rutas_moodboard.js"
          />
          <CodeBlock
            code={`// Prompt ágil para validar metáfora visual antes de diseñar vectores
"Tres iconos conceptuales de prueba en estilo plano sobre fondo blanco:
1) ahorro automático, 2) meta cumplida, 3) alerta temprana. Sin texto."`}
            language="bash"
            title="bocetos_metafora.txt"
          />
          <MistakeCard
            title="Enamorarse de la primera generación bonita aunque no comunique el concepto del cliente"
            language="bash"
            wrongCode={`// Presentar 1 imagen espectacular que no explica qué vende el servicio`}
            errorText="El cliente aprueba por estética y luego hay que rehacer todo al armar la web."
            fixedCode={`// Evalúa cada boceto sobre una captura real del wireframe o tarjeta de texto`}
            explanation="Probar el boceto junto al título real valida si funcionan juntos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Propón 2 direcciones visuales opuestas (A y B) para el lanzamiento de una app de meditación."
            ]}
            solutionCode={`// Ruta A: Fotografía amanecer minimalista en tonos piedra y niebla.
// Ruta B: Ilustración orgánica en acuarela suave de tonos lavanda y salvia.`}
            language="javascript"
            solutionExplanation="Presentar rutas contrastantes acelera decisiones concretas del cliente."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Dirección Visual"
            question="¿Cuál es la forma más efectiva de lograr fotografías limpias y editoriales sin estética plástica genérica?"
            options={[
              "Describir sujeto, entorno, luz real, óptica (ej. 50mm f/2.8) y medio en lugar de apilar palabras como '8k masterpiece'",
              "Escribir 20 adjetivos como 'hyperdetailed trending epic'",
              "Generar siempre en formato cuadrado 1:1 sin espacio negativo",
              "Colocar el título del banner directamente dentro de la imagen generada"
            ]}
            correctIndex={0}
            explanation="Correcto: el vocabulario real de iluminación y óptica sustituye con ventaja al ruido de adjetivos vacíos."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-05" accentColor="violet" objective="Aceleras exploración y moodboards validando ideas antes de producir." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Edición, UI Tokens y Narrativa</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: consistencia, inpainting, Design Tokens, UX Writing y video.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="consistencia-visual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 6. Consistencia de personajes, productos y escenas en campañas
          </h2>
          <p>
            <strong>Introducción:</strong> El mayor dolor de cabeza en series de imágenes es que el personaje o envase cambie en cada toma. Combinar <strong>descripción física fija + Style/Character Reference + edición por zonas (Inpainting)</strong> mantiene identidad estable entre escenas.
          </p>
          <CodeBlock
            code={`// Ficha invariante reutilizada en todas las escenas de una historia o campaña
const descriptorPersonaje =
  'Mujer joven de cabello corto oscuro ondulado, gafas redondas finas y suéter verde oliva';

const escena1 = \`\${descriptorPersonaje}, trabajando en cafetería luminosa, plano medio\`;
const escena2 = \`\${descriptorPersonaje}, caminando por parque al atardecer, plano general\`;`}
            language="javascript"
            title="consistencia_descriptor.js"
          />
          <CodeBlock
            code={`// Para productos físicos reales: conserva siempre la foto real del producto
// y genera ÚNICAMENTE el escenario o fondo alrededor mediante máscara / composite`}
            language="javascript"
            title="regla_producto_real.js"
          />
          <MistakeCard
            title="Generar la etiqueta o logotipo físico de un producto con IA en lugar de usar la foto real del envase"
            language="bash"
            wrongCode={`"Genera una foto de nuestro frasco diciendo 'Crema Pura 50ml'"`}
            errorText="Deforma letras pequeñas del logo o altera la tipografía exacta de tu marca."
            fixedCode={`// Recorta la fotografía real del producto y usa IA solo para iluminación de fondo o staging en Photoshop`}
            explanation="Los productos comerciales reales nunca deben alucinarse cuando ya tienes su foto o render 3D."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Crea un descriptor constante de 2 líneas para mantener la misma mascota o personaje en 3 pantallas de onboarding."
            ]}
            solutionCode={`// "Zorro minimalista geométrico en tonos terracota y crema con bufanda azul marino, vector plano limpio." + acción distinta en cada pantalla.`}
            language="javascript"
            solutionExplanation="Fijar colores, vestimenta y técnica en una constante compartida evita derivas."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-06" accentColor="violet" objective="Mantienes consistencia visual entre escenas y respetas fotos reales." />

          {/* CAP 7 */}
          <h2 id="edicion-dirigida" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 7. Edición dirigida: Inpainting, Outpainting, Upscaling y limpieza
          </h2>
          <p>
            <strong>Introducción:</strong> Si el 90 % de una imagen quedó perfecta pero un objeto del fondo distrae, no regeneres todo desde cero: usa <strong>Inpainting</strong> enmascarando únicamente ese rincón, <strong>Outpainting</strong> para ampliar encuadres y <strong>Upscaling</strong> antes de exportar.
          </p>
          <CodeBlock
            code={`// Flujo de edición por capas en lugar de re-tirar dados 30 veces:
// 1. Generar composición base correcta (1024px)
// 2. Inpainting puntual sobre zona defectuosa o elemento que sobra
// 3. Outpainting lateral si hace falta aire para texto web
// 4. Upscaling 2x + ajuste final de color/contraste`}
            language="javascript"
            title="flujo_edicion_dirigida.js"
          />
          <CodeBlock
            code={`// Redimensionar y comprimir automáticamente assets generados antes de subir a web (Sharp/Node o CLI)
npx @squoosh/cli --webp '{"quality":82}' hero_upscaled.png`}
            language="bash"
            title="optimizar_imagen_web.sh"
          />
          <MistakeCard
            title="Subir archivos PNG crudos de 3500px (6 MB) generados por un upscaler directo al HTML"
            language="bash"
            wrongCode={`<img src="/hero-4k-sin-comprimir.png" />`}
            errorText="Dispara tiempos de carga LCP y penaliza SEO móvil."
            fixedCode={`# Escala al ancho máximo real (ej. 1600px para hero) y exporta en WebP/AVIF (< 200 KB)`}
            explanation="El rendimiento web forma parte de la calidad del diseño."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "¿Qué técnica usarías para convertir un retrato vertical 4:5 en un banner horizontal 16:9 manteniendo el rostro íntegro a la derecha?"
            ]}
            solutionCode={`// Outpainting: expandir el lienzo hacia la izquierda generando continuación natural del fondo desenfocado.`}
            language="javascript"
            solutionExplanation="Ganas espacio limpio para el titular sin recortar el retrato."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-07" accentColor="violet" objective="Editas zonas concretas con Inpainting/Outpainting y optimizas pesos finales." />

          {/* CAP 8 */}
          <h2 id="tipografia-tokens" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-violet-600 shrink-0" /> 8. Tipografía, sistemas de diseño y tokens CSS/JSON asistidos
          </h2>
          <p>
            <strong>Introducción:</strong> En diseño UI, la IA brilla proponiendo combinaciones tipográficas contrastadas y generando tablas estructuradas de <strong>Design Tokens</strong> (colores primarios, grises neutros, radios y escalas) listas para pegar tanto en Figma Variables como en CSS.
          </p>
          <CodeBlock
            code={`/* Design Tokens semánticos listos para tema claro */
:root {
  --surface-canvas: #ffffff;
  --surface-subtle: #f8fafc;
  --text-primary: #0f172a;
  --text-muted: #475569;
  --accent-primary: #6d28d9;
  --radius-card: 1.25rem;
}`}
            language="css"
            title="design_tokens.css"
          />
          <CodeBlock
            code={`// Prompt para generar escalas cromáticas con verificación WCAG >= 4.5:1
"Genera una paleta JSON con { bg, surface, textPrimary, accent } en tonos arena y azul noche,
asegurando contraste mínimo WCAG AA (4.5:1) entre bg y textPrimary."`}
            language="bash"
            title="prompt_tokens_wcag.txt"
          />
          <MistakeCard
            title="Copiar combinaciones de colores generadas sin comprobar el ratio real de contraste WCAG"
            language="css"
            wrongCode={`color: #a78bfa; background: #ffffff; /* ratio ~2.7:1 -> ilegible en pantallas con sol */`}
            errorText="Falla estándares de accesibilidad y cansa la lectura."
            fixedCode={`color: #5b21b6; background: #ffffff; /* ratio > 7:1 legible */`}
            explanation="Verifica siempre texto/fondo en un comprobador de contraste antes de cerrar la paleta."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Propón nombres semánticos (por función, no por color) para 3 tokens CSS de estado en formularios."
            ]}
            solutionCode={`--status-success-fg: #15803d;
--status-warning-fg: #b45309;
--status-error-fg: #b91c1c;`}
            language="css"
            solutionExplanation="Los nombres semánticos permiten cambiar de paleta o activar modo oscuro sin tocar componentes."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-08" accentColor="violet" objective="Creas sistemas de Design Tokens accesibles listos para Figma y CSS." />

          {/* CAP 9 */}
          <h2 id="copywriting-ux" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 9. Copywriting, UX Writing y microcopy manteniendo voz de marca
          </h2>
          <p>
            <strong>Introducción:</strong> Rellenar diseños con <em>Lorem ipsum</em> esconde problemas reales de ancho en botones y títulos. Usar IA con ejemplos de voz de marca genera al instante microcopy realista: estados vacíos claros, mensajes de error útiles y CTAs específicos.
          </p>
          <CodeBlock
            code={`// Comparativa de microcopy claro vs genérico en UI
const ejemplosUX = {
  errorVago: 'Error 403',
  errorUtil: 'No tienes permiso para editar este proyecto. Pide acceso al administrador.',
  botonVago: 'Enviar',
  botonClaro: 'Guardar cambios'
};`}
            language="javascript"
            title="ux_writing_ejemplos.js"
          />
          <CodeBlock
            code={`// Prompt Few-Shot para generar estados vacíos con tono cercano y acción clara
"Redacta 3 textos de estado vacío (< 14 palabras + texto de botón).
Tono: amable, práctico, sin signos de exclamación dobles ni jerga técnica."`}
            language="bash"
            title="prompt_ux_microcopy.txt"
          />
          <MistakeCard
            title="Dejar el tono por defecto entusiasta y recargado ('¡Descubre el increíble futuro revolucionario!')"
            language="bash"
            wrongCode={`"¡Potencia tu flujo al máximo con esta mágica solución innovadora!"`}
            errorText="Suena inmediatamente a plantilla automatizada y genera desconfianza."
            fixedCode={`"Organiza tus entregas semanales en un solo tablero sin hojas de cálculo."`}
            explanation="La claridad específica sobre qué gana el usuario supera siempre a los adjetivos exagerados."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Reescribe este mensaje vacío aburrido ('No hay elementos') en un microcopy útil para una lista de proyectos."
            ]}
            solutionCode={`// "Aún no creaste ningún proyecto. Empieza con una plantilla o crea uno en blanco." + Botón: "Crear primer proyecto"`}
            language="javascript"
            solutionExplanation="Un buen estado vacío explica qué falta y ofrece el botón siguiente."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-09" accentColor="violet" objective="Sustituyes Lorem ipsum por UX Writing realista y alineado a marca." />

          {/* CAP 10 */}
          <h2 id="guiones-video-audio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 10. Guiones, storyboards y piezas audiovisuales para redes
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de generar clips con video IA o editar un Reel, estructurar un <strong>storyboard por segundos</strong> (gancho de 3s, problema, demostración visual, cierre) multiplica la retención y evita gastar créditos generando tomas desconectadas.
          </p>
          <CodeBlock
            code={`const storyboardReel = [
  { seg: '0-3s', visual: 'Plano detalle pantalla con error CSS', audio: '¿Tus tarjetas se rompen en móvil?' },
  { seg: '3-10s', visual: 'Añado aspect-ratio: 16/9 en vivo', audio: 'Con dos líneas CSS mantienen proporción.' },
  { seg: '10-15s', visual: 'Resultado limpio lado a lado', audio: 'Guarda este snippet para tu próximo layout.' }
];`}
            language="javascript"
            title="storyboard_15_segundos.js"
          />
          <CodeBlock
            code={`// Prompt de toma específica para clip B-roll coherente (movimiento suave acotado)
"Movimiento lento de cámara horizontal sobre escritorio minimalista de madera con portátil abierto,
luz cálida de tarde, sin deformaciones ni cortes rápidos, duración 4 segundos."`}
            language="bash"
            title="prompt_broll_video.txt"
          />
          <MistakeCard
            title="Pedir demasiadas acciones distintas dentro de un clip de video generativo de 5 segundos"
            language="bash"
            wrongCode={`"Persona entra corriendo, abre portátil, sale a la calle, toma café y sube al tren en 4s"`}
            errorText="Genera metamorfosis visuales caóticas e inutilizables."
            fixedCode={`// Una única acción simple y movimiento suave de cámara por cada toma generada`}
            explanation="Edita luego varias tomas cortas coherentes en Premiere, CapCut o DaVinci."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Divide un tutorial corto de 20 segundos en 3 escenas indicando Qué se ve vs Qué se dice."
            ]}
            solutionCode={`// Escena 1 (0-4s): Gancho visual antes/después; Escena 2 (4-15s): Demo paso concreto; Escena 3 (15-20s): Resumen visual y CTA.`}
            language="javascript"
            solutionExplanation="Planificar el guion visual primero da ritmo profesional."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Edición y Sistemas"
            question="¿Qué enfoque profesional debes seguir si necesitas fotografiar un envase o logo real de tu marca en un escenario nuevo?"
            options={[
              "Mantener intacta la fotografía real del producto y usar IA/edición solo para integrar el escenario alrededor",
              "Pedir al generador de imágenes que invente las letras del logo desde cero",
              "Subir un PNG de 6 MB sin comprimir",
              "Usar Lorem ipsum en la etiqueta"
            ]}
            correctIndex={0}
            explanation="Correcto: protege la fidelidad exacta del producto real y su tipografía original."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-10" accentColor="violet" objective="Planificas piezas de audio/video con storyboards precisos por toma." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Producción, Automatización y Criterio Legal</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: integración Figma/Blender, lotes, licencias y QA visual.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="flujos-figma-blender" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 11. Integración real en Figma, Photoshop, Blender y desarrollo web
          </h2>
          <p>
            <strong>Introducción:</strong> Las piezas sueltas sirven poco si no aterrizan limpias en tu herramienta principal: limpiar fondos y rematar bordes en <strong>Photoshop</strong>, maquetar con auto-layout y variables en <strong>Figma</strong>, o generar texturas seamless (<em>tileables</em>) para modelos <strong>Blender</strong>.
          </p>
          <CodeBlock
            code={`// Flujo limpio de texturas para Blender y entornos 3D web:
// 1. Generar textura cenital uniforme ("seamless concrete texture, top-down, even flat lighting")
// 2. Evitar sombras duras direccionales en el albedo para que el motor 3D ilumine correctamente`}
            language="javascript"
            title="texturas_pbr_blender.js"
          />
          <MistakeCard
            title="Pegar un mockup entero generado como imagen plana sin recrear componentes reales en Figma"
            language="bash"
            wrongCode={`// Entregar una imagen PNG de app móvil generada como si fuera diseño UI editable`}
            errorText="Desarrollo no puede inspeccionar espaciados, fuentes ni estados interactivos."
            fixedCode={`// Usa las ideas visuales como inspiración e implementa componentes reales con Auto Layout y tokens en Figma`}
            explanation="El entregable de UI son siempre componentes vivos, accesibles y medibles."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "¿Por qué una textura 3D generada para Blender debe pedirse con iluminación plana y sin sombras fuertes?"
            ]}
            solutionCode={`// Porque las luces reales de la escena en Blender proyectarán las sombras dinámicas; si la textura trae sombras pintadas se verán falsas al rotar la luz.`}
            language="javascript"
            solutionExplanation="En PBR el mapa Albedo representa solo el color puro del material."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-11" accentColor="violet" objective="Aterrizas recursos IA dentro de Figma, Photoshop, Blender y código." />

          {/* CAP 12 */}
          <h2 id="automatizacion-lotes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-violet-600 shrink-0" /> 12. Automatización creativa por lotes: variantes de banners y assets
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando lanzas 12 artículos o campañas en 3 idiomas, puedes cruzar un CSV/JSON con plantillas fijas para generar borradores consistentes de portadas, textos alt SEO y copys adaptados en pocos minutos, revisando siempre antes de publicar.
          </p>
          <CodeBlock
            code={`// Generar prompts coherentes por lote desde los datos reales de artículos
const articulos = [
  { slug: 'python', tema: 'automatización con scripts claros en escritorio minimalista' },
  { slug: 'sql', tema: 'diagramas limpios de tablas conectadas sobre fondo azul pizarra' }
];

const lotePrompts = articulos.map((a) => ({
  archivo: \`\${a.slug}.webp\`,
  prompt: \`Ilustración editorial geométrica de \${a.tema}, paleta azul y crema, sin texto.\`
}));
console.log(lotePrompts);`}
            language="javascript"
            title="lote_prompts_articulos.js"
          />
          <CodeBlock
            code={`// Generar automáticamente texto alternativo (alt) descriptivo y conciso para accesibilidad
const crearAlt = (titulo) => \`Ilustración conceptual de \${titulo}\`;`}
            language="javascript"
            title="alt_accesible_lote.js"
          />
          <MistakeCard
            title="Publicar automáticamente 50 piezas generadas por lote sin revisión visual humana"
            language="javascript"
            wrongCode={`await generar50ImagenesYSubirDirectoAProduccion();`}
            errorText="Siempre se cuela algún artefacto extraño o contraste roto en un lote grande."
            fixedCode={`// Genera el lote en carpeta de revisión, audita 100% en cuadrícula y publica las aprobadas`}
            explanation="Automatiza la producción repetitiva, conserva siempre el control final humano."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Adapta lotePrompts para añadir un campo 'aspectRatio: 16:9' a cada registro."
            ]}
            solutionCode={`const conRatio = articulos.map((a) => ({ archivo: \`\${a.slug}.webp\`, aspectRatio: '16:9', tema: a.tema }));`}
            language="javascript"
            solutionExplanation="Estructurar metadata junto al prompt evita errores al ensamblar después."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-12" accentColor="violet" objective="Automatizas variaciones por lotes manteniendo control editorial." />

          {/* CAP 13 */}
          <h2 id="licencias-etica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 13. Derechos de autor, licencias comerciales y transparencia
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de usar un asset en un proyecto pagado necesitas revisar tres cosas prácticas: qué licencia ofrece tu plan de herramienta, evitar logos o personajes protegidos de terceros y documentar tu autoría humana sobre la composición final.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Práctica</th>
                  <th className="px-4 py-3 font-bold">Recomendación comercial</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Plan de pago vs gratuito</td>
                  <td className="px-4 py-3 text-slate-700">Verifica términos comerciales vigentes en tu plan antes de entregar a clientes</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Marcas y celebridades</td>
                  <td className="px-4 py-3 text-slate-700">Nunca generes rostros reales reconocibles ni logotipos registrados</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Valor añadido real</td>
                  <td className="px-4 py-3 text-slate-700">Edición, composición tipográfica, vectorización y dirección artística humana</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Nota breve recomendada en propuestas creativas profesionales:
// "Se emplearán herramientas generativas licenciadas únicamente en fase de exploración/fondos;
// toda identidad, tipografía, montaje y arte final se entrega en archivos editables originales."`}
            language="javascript"
            title="clausula_transparencia_cliente.js"
          />
          <MistakeCard
            title="Registrar o vender ilustraciones crudas generadas como si fueran logos únicos exclusivos sin intervenir"
            language="bash"
            wrongCode={`// Entregar un PNG directo como logotipo oficial para registro de marca`}
            errorText="Las salidas puras sin autoría humana significativa tienen protección legal muy limitada o nula en varios países."
            fixedCode={`// Diseña logotipos como vectores geométricos originales trazados y refinados por ti en Illustrator/Figma`}
            explanation="La identidad central de marca merece trazo vectorial propio e inequívoco."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Enumera 2 elementos que nunca debes incluir en prompts comerciales aunque el modelo sea capaz de dibujarlos."
            ]}
            solutionCode={`// 1. Marcas registradas o personajes con copyright (ej. mascotas famosas).
// 2. Retratos de personas reales reconocibles sin consentimiento expreso.`}
            language="javascript"
            solutionExplanation="Prevenir infracciones obvias protege tanto a tu cliente como a tu estudio."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Producción y Criterio Legal"
            question="¿Por qué nunca debes entregar un PNG generado sin edición vectorial propia como logotipo oficial para registro de marca?"
            options={[
              "Porque carece de escalabilidad vectorial limpia y las piezas sin autoría humana sustancial tienen protección legal limitada",
              "Porque Figma no abre archivos PNG",
              "Porque CSS prohíbe logotipos",
              "Porque WebP solo soporta blanco y negro"
            ]}
            correctIndex={0}
            explanation="Correcto: los logotipos reales requieren diseño vectorial propio escalable y trazabilidad autoral clara."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-13" accentColor="violet" objective="Trabajas con claridad contractual, respeto a terceros y transparencia." />

          {/* CAP 14 */}
          <h2 id="qa-visual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 14. Control de calidad visual: artefactos, texto, contraste y peso
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de publicar una imagen revisa cinco puntos al 100 % de zoom: extremidades y manos limpias, simetría lógica de objetos (gafas, cables, teclas), ausencia de letras garabateadas en carteles de fondo, contraste detrás del texto y peso WebP optimizado.
          </p>
          <CodeBlock
            code={`// Checklist automatizable de entrega visual en proyecto web
const verificarAssetWeb = (pesoKB, anchoPx, tieneAlt) => {
  return pesoKB <= 250 && anchoPx >= 800 && Boolean(tieneAlt);
};
console.log("Asset aprobado:", verificarAssetWeb(140, 1200, true));`}
            language="javascript"
            title="qa_asset_web.js"
            output="Asset aprobado: true"
          />
          <MistakeCard
            title="No mirar los fondos desenfocados donde se esconden letreros deformes o perspectivas torcidas"
            language="bash"
            wrongCode={`// Aprobar mirando solo la miniatura pequeña de 200px`}
            errorText="Al abrirla en pantalla grande de escritorio saltan errores evidentes en el fondo."
            fixedCode={`// Inspecciona al 100% de zoom y elimina carteles raros con tampón de clonar o inpainting`}
            explanation="Un minuto de limpieza final eleva muchísimo la percepción de calidad."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "¿Cuál es el peso máximo aproximado recomendable para un banner hero optimizado en WebP?"
            ]}
            solutionCode={`// Idealmente por debajo de 150-250 KB según complejidad de la fotografía.`}
            language="javascript"
            solutionExplanation="Mantiene carga rápida tanto en fibra como en redes móviles."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-14" accentColor="violet" objective="Aplicas QA visual riguroso en detalle, accesibilidad y rendimiento." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Portafolio y Herramientas</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: documentar tu proceso creativo y stack sólido.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="portafolio-creativo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 15. Portafolio híbrido y caja de herramientas creativa 2026
          </h2>
          <p>
            <strong>Introducción:</strong> Los clientes y estudios ya no buscan solo imágenes bonitas sueltas sino casos completos: problema de negocio, exploración visual, montaje tipográfico, tokens de interfaz y resultado final optimizado. Documentar el <em>antes y después</em> muestra tu criterio real.
          </p>
          <CodeBlock
            code={`// Estructura ganadora de caso de estudio en portafolio:
// 1. Reto del cliente y restricciones (público + canales)
// 2. Exploración de moodboard y descarte razonado
// 3. Arte final editado + Design Tokens / UI en Figma
// 4. Impacto medido (CTR, velocidad web o tiempo ahorrado)`}
            language="javascript"
            title="caso_estudio_portafolio.js"
          />
          <MistakeCard
            title="Llenar tu portafolio con 40 retratos aleatorios sin contexto ni problema resuelto"
            language="bash"
            wrongCode={`// Galería interminable de experimentos desconectados`}
            errorText="No demuestra si sabes resolver necesidades reales de producto o campaña."
            fixedCode={`// Muestra 4-6 proyectos completos aplicando identidad, layout, copy y entregables reales`}
            explanation="El criterio editorial diferencia al profesional del mero operador de botones."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Escoge uno de los 6 proyectos prácticos siguientes y arma una mini campaña visual completa siguiendo sus pasos."
            ]}
            solutionCode={`// Empieza por el Proyecto 1 (Sistema de tokens y portada editorial) o el Proyecto 4 (Kit completo de redes 16:9 / 4:5 / 9:16).`}
            language="javascript"
            solutionExplanation="Construir piezas completas de punta a punta construye portafolio real."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Qué distingue principalmente el portafolio de un diseñador profesional que usa IA frente a alguien que solo pega resultados crudos?"
            options={[
              "Muestra el brief, decisiones de paleta/tipografía, limpieza manual, accesibilidad WCAG y entregables reales en Figma/web",
              "Sube archivos PNG de 6 MB sin editar",
              "Usa 30 adjetivos vacíos como '8k epic'",
              "Evita documentar sus decisiones de diseño"
            ]}
            correctIndex={0}
            explanation="Correcto: el diseño sigue siendo resolver comunicación visual con intención y rigor de producción."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-15" accentColor="violet" objective="Integras IA con criterio profesional en tu portafolio y flujo diario." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 6 Proyectos Prácticos de Diseño Creativo con IA
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Portada editorial limpia con zona de lectura tipográfica</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`Formato: 16:9 (Web Hero / OpenGraph)
Sujeto: Lámpara minimalista de latón y libreta abierta a la derecha del encuadre.
Composición: Dos tercios izquierdos con muro liso en tono azul pizarra oscuro para título blanco.
Iluminación: Luz cálida direccional solo sobre la mesa derecha. Sin texto generado.`}
              language="bash"
              title="proyecto_1_portada_editorial.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Sistema de Design Tokens accesibles en CSS y JSON</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "color": {
    "bg": "#faf8f5",
    "surface": "#ffffff",
    "ink": "#0f172a",
    "accent": "#6d28d9"
  },
  "typography": { "heading": "Outfit", "body": "Inter" }
}`}
              language="json"
              title="proyecto_2_design_tokens.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Serie consistente de 4 ilustraciones de onboarding</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const baseEstilo = 'Ilustración plana editorial en 3 colores (salvia, arena, grafito), trazo fino constante';
const pantallas = [
  \`\${baseEstilo}: persona organizando carpetas en escritorio limpio\`,
  \`\${baseEstilo}: gráfica ascendente simple junto a planta verde\`,
  \`\${baseEstilo}: sobre enviado volando sobre fondo arena limpio\`
];`}
              language="javascript"
              title="proyecto_3_serie_onboarding.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Kit multicanal de campaña (16:9, 4:5 y 9:16 con safe area)</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`const kit = {
  bannerWeb: { ratio: '16:9', foco: 'Derecha', archivo: 'campana_hero.webp' },
  postFeed:  { ratio: '4:5',  foco: 'Centro',  archivo: 'campana_feed.webp' },
  reelCover: { ratio: '9:16', foco: 'Centro-bajo dejando margen superior libre', archivo: 'campana_story.webp' }
};`}
              language="javascript"
              title="proyecto_4_kit_multicanal.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Librería de microcopy UX para flujo de checkout</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "ctaPrincipal": "Confirmar y pagar USD 29",
  "errorTarjeta": "Tu banco rechazó el cargo. Prueba otra tarjeta o verifica el límite.",
  "estadoVacio": "Tu carrito aún está vacío. Explora nuestras guías prácticas."
}`}
              language="json"
              title="proyecto_5_microcopy_checkout.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Pipeline por lotes para portadas de blog en WebP</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`// Preparar especificaciones estandarizadas para convertir y validar portadas del CMS
function validarPortada({ pesoKB, formato, alt }) {
  return formato === 'webp' && pesoKB <= 220 && alt.length >= 15;
}
console.log(validarPortada({ pesoKB: 135, formato: 'webp', alt: 'Ilustración de diseño modular limpio' }));`}
              language="javascript"
              title="proyecto_6_pipeline_portadas.js"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario Creativo de IA y Diseño (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-violet-600 shrink-0" /> Preguntas Frecuentes sobre IA y Diseño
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y lecturas recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://www.w3.org/WAI/WCAG22/quickref/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">W3C WCAG 2.2 Quick Reference — Contraste y Accesibilidad Visual <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://help.figma.com/hc/en-us" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Figma Help Center — Variables, Design Tokens y Auto Layout <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://web.dev/explore/fast" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">web.dev — Optimización de Imágenes WebP/AVIF y LCP <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Editando tus Design Tokens JSON antes de importarlos a Figma o CSS?</span>
              <Link href="/herramientas/formateador-json" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Formateador y Validador JSON
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="ia-para-creativos" />

          <div className="bg-violet-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Perfecciona Tus Prompts y Tu Flujo en Código
              </h2>
              <p className="text-violet-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Lleva tus sistemas visuales a componentes reales de React o domina estructuras de prompts avanzados paso a paso.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/ingenieria-prompts" className="no-underline bg-white text-violet-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-violet-50 transition-all shadow-lg flex items-center gap-2">
                  Ingeniería de Prompts <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/react-19-rsc" className="no-underline bg-violet-700 text-white border border-violet-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-violet-800 transition-all shadow-lg flex items-center gap-2">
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
