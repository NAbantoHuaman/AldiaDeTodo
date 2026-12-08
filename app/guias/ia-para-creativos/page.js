import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Palette, Wand2, Film, Type
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
  { term: "Seed (Semilla)", definition: "Número inicial de ruido aleatorio que permite reproducir o iterar variaciones sobre una misma composición.", example: "Fijar la misma semilla para explorar variantes de luz" },
  { term: "Style Reference (sref)", definition: "Imagen o parámetro guía que transfiere textura, color y lenguaje visual a nuevas generaciones.", example: "Usar 2 ilustraciones base del sistema de marca" },
  { term: "Negative Prompt", definition: "Lista concisa de elementos visuales que deseas excluir explícitamente de la escena.", example: "Sin marcas de agua, sin texto legible ni brillos plásticos" },
  { term: "Inpainting", definition: "Regeneración selectiva únicamente dentro de una máscara dibujada conservando intacto el resto de la imagen.", example: "Cambiar color de chaqueta sin mover el rostro" },
  { term: "Outpainting", definition: "Extender los bordes de una fotografía existente para adaptarla de formato vertical a banner horizontal.", example: "Ampliar fondo para hero 16:9" },
  { term: "Upscaling", definition: "Aumentar resolución y nitidez de un borrador generado antes de enviarlo a web retina o impresión.", example: "Escalar 2x o 4x preservando textura natural" },
  { term: "ControlNet / Depth Map", definition: "Guía estructural (pose, contorno o mapa de profundidad) para que la IA respete una composición dibujada exacta.", example: "Boceto de silla → render fotorrealista" },
  { term: "Design Tokens", definition: "Variables reutilizables de color, tipografía y espaciado exportables entre Figma y CSS/JSON.", example: "Acento primario de marca #6d28d9 sobre superficie blanca" },
  { term: "Microcopy (UX Writing)", definition: "Textos breves de interfaz (botones, estados vacíos, mensajes de error) orientados a claridad y acción.", example: "«Guardar borrador» en vez de «Enviar»" },
  { term: "Contraste WCAG", definition: "Relación mínima de luminancia entre texto y fondo (4.5:1 en texto normal) para legibilidad real.", example: "Evitar gris claro sobre fondo pastel" },
  { term: "Storyboard", definition: "Secuencia cuadro a cuadro con plano visual y texto para planificar un video antes de generarlo o grabarlo.", example: "Escena 1 (3 s): plano detalle del producto" },
  { term: "LoRA (Low-Rank Adaptation)", definition: "Adaptador ligero entrenado con pocas imágenes para replicar consistentemente un estilo o producto.", example: "Estilo iconografía 3D mate de marca" },
  { term: "SVG Vectorial", definition: "Gráfico matemático escalable sin pixelación ideal para logos e iconos tras limpiar o vectorizar bocetos.", example: "Exportar iconos y logotipos en formato vectorial limpio" },
  { term: "Indemnización Comercial", definition: "Cobertura de licencia ofrecida por ciertas plataformas (ej. Adobe Firefly) sobre modelos entrenados con stock licenciado.", example: "Verificar términos vigentes del plan comercial" },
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
    dateModified: '2026-12-07',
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
            Convierte la IA en tu estudio de bocetado y producción sin perder tu identidad visual: 15 capítulos prácticos con comparativas de dirección de arte, protocolos visuales, hojas de estilo copiables y 6 proyectos aplicados.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Wand2 className="w-4 h-4 text-violet-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Layers className="w-4 h-4 text-violet-600" /> Dirección de arte + UI</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-violet-600" /> 6 plantillas + Glosario</span>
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
            Abrir un generador de imágenes antes de pensar el encargo produce siempre el mismo resultado: treinta variaciones llamativas que no resuelven el problema de comunicación del cliente. En un flujo profesional, la inteligencia artificial entra <strong>después del mini-brief</strong>, cuando ya decidiste qué emoción debe transmitir la pieza, en qué canal se publicará y qué zona del encuadre necesita espacio limpio para alojar tipografía real.
          </p>
          <p>
            Mirar la herramienta como un asistente de estudio —y no como el director creativo— conserva tu autoría intacta. Tú eliges las restricciones visuales (paleta, luz, textura, encuadre y espacio negativo), generas exploraciones en minutos y rematas la pieza en tus herramientas habituales de diseño. Ese filtro previo evita la estética plástica y repetitiva que delata a simple vista el contenido generado sin criterio.
          </p>
          <EditorialTemplateCard
            title="Hoja de Mini-Brief previo a cualquier prompt visual"
            category="Dirección de arte"
            accentColor="violet"
            template={`MINI-BRIEF CREATIVO (30 SEGUNDOS ANTES DE GENERAR)

• Objetivo de la pieza: [Ej. Portada editorial de artículo sobre energía solar doméstica]
• Canal y proporción final: [Ej. Banner web horizontal 16:9 / 1200x630 px]
• Espacio negativo para tipografía: [Ej. Tercio izquierdo limpio y oscuro para titular blanco]
• Dirección visual y medio: [Ej. Fotografía arquitectónica editorial minimalista, luz de mañana]
• Qué evitar explícitamente: [Ej. Brillos neón, paneles flotando imposibles, texto dentro de la foto]`}
            usageTip="Rellena estas cinco líneas antes de escribir tu primer prompt; te ahorrarán veinte intentos aleatorios sin composición útil."
          />
          <MythVsEvidenceCard
            title="Pedir «un diseño moderno bonito» sin definir canal ni espacio negativo"
            mythLabel="Error frecuente"
            myth="Escribir «fondo tecnológico increíble futurista 8k trending» esperando que sirva luego para un banner web o una portada."
            consequence="Produce composiciones saturadas en cada esquina donde ningún titular ni botón alcanza contraste legible."
            evidenceLabel="Práctica recomendada"
            evidence="Define primero la proporción de salida y reserva explícitamente un tercio o franja lisa de espacio negativo para superponer tu tipografía real en Figma o CSS."
            explanation="En diseño comercial, el espacio vacío intencional vale tanto como el sujeto protagonista."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Redacta un mini-brief de 4 líneas (objetivo, canal/proporción, paleta y espacio negativo) para la portada de un curso online.",
              "Anota dos elementos visuales que excluirías explícitamente para que la pieza no parezca una plantilla genérica."
            ]}
            solutionText={`Ejemplo resuelto:\n• Objetivo: Banner de curso práctico de diseño editorial.\n• Canal y proporción: Horizontal 16:9 (1200×630 px).\n• Paleta: Azul marino profundo, crema cálido y acento terracota.\n• Espacio negativo: Mitad izquierda lisa en tono marino para titular y botón blancos.\n• Evitar: Laptops flotando con rayos neón y texto ilegible generado en pantalla.`}
            solutionExplanation="Fijar el canal y el área de lectura antes de abrir el generador alinea la composición desde el primer boceto."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-01" accentColor="violet" objective="Empiezas cada pieza definiendo brief, canal y espacio compositivo." />

          {/* CAP 2 */}
          <h2 id="prompt-visual" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Palette className="w-8 h-8 text-violet-600 shrink-0" /> 2. Estructura de un prompt visual: sujeto, luz, óptica y composición
          </h2>
          <p>
            Muchos creativos frustrados llenan sus prompts de muletillas vacías como <em>«masterpiece, 8k, hyperdetailed, octane render, unreal engine»</em>. Lejos de mejorar la calidad, esas etiquetas compiten entre sí y empujan el resultado hacia un acabado brillante y artificial. Los modelos visuales responden con mucha mayor precisión al <strong>vocabulario real de fotografía, cine e ilustración</strong>.
          </p>
          <p>
            Organizar cada descripción en cinco capas ordenadas —<strong>sujeto + entorno + iluminación + encuadre/óptica + medio y textura</strong>— te devuelve el timón de director de arte. En lugar de pedir «una foto bonita de café», decides si la luz entra de lado por una ventana de mañana, si el fondo se desenfoca con un lente de 50 mm a f/2.8 y si la textura remite a fotografía analógica suave o a ilustración gouache mate.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Capa visual</th>
                  <th className="px-4 py-3 font-bold">Vocabulario útil de director de arte</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1. Sujeto y material</td>
                  <td className="px-4 py-3 text-slate-700">Taza artesanal de cerámica mate color arena sobre mesa de roble claro</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">2. Iluminación</td>
                  <td className="px-4 py-3 text-slate-700">Luz natural lateral de ventana matinal, sombras suaves y reflejos cálidos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">3. Óptica y plano</td>
                  <td className="px-4 py-3 text-slate-700">Plano tres cuartos a nivel de mesa, lente 50 mm f/2.8, espacio libre a la derecha</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">4. Estilo y textura</td>
                  <td className="px-4 py-3 text-slate-700">Fotografía editorial limpia con grano sutil de película, paleta crema y salvia</td>
                </tr>
              </tbody>
            </table>
          </div>
          <DialogueCompareCard
            title="Prompt genérico vs. Prompt director de arte"
            context="Mismo encargo comercial: fotografía hero para una cafetería artesanal con espacio para titular web."
            beforeLabel="Prompt genérico (resultado plástico e impredecible)"
            beforeText={`«Una taza de café increíble en una mesa moderna, 8k, ultrarealistic, masterpiece, unreal engine, cinematic epic lighting, bokeh, trending.»`}
            afterLabel="Prompt director de arte (luz, encuadre, textura y paleta)"
            afterText={`«Fotografía editorial de producto: taza artesanal de cerámica mate color arena con café recién servido sobre barra de roble claro y ramas sutiles de eucalipto desenfocadas. Luz natural lateral suave de mañana entrando por la izquierda, sombras delicadas. Plano tres cuartos a nivel de mesa con lente 50 mm f/2.8, tercio derecho despejado para texto. Paleta crema, madera clara y verde salvia, grano fino natural de película, sin texto ni marcas de agua.»`}
            whyItWorks="Sustituir adjetivos vacíos por decisiones concretas de iluminación, óptica, material, paleta y aire compositivo elimina la estética sintética y entrega una foto lista para maquetar."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Apilar 20 palabras de relleno («8k, masterpiece, octane render»)"
            mythLabel="Error frecuente"
            myth="Copiar listas largas de etiquetas populares mezclando renders 3D («cinema4d, unreal engine») con fotografía editorial en el mismo prompt."
            consequence="El modelo mezcla texturas de videojuego plásticas con iluminación exagerada y pierde control sobre la composición."
            evidenceLabel="Práctica recomendada"
            evidence="Describe con calma las 4 capas reales (sujeto/material, iluminación, plano/óptica y medio/paleta) en 3 o 4 frases claras sin contradicciones."
            explanation="El lenguaje fotográfico e ilustrativo preciso comunica mucha más dirección con la mitad de palabras."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Traduce un icono de aplicación (estilo 3D suave pastel) a las 4 capas de la tabla: sujeto/material, entorno, iluminación y estilo.",
              "Reescribe un prompt viejo tuyo eliminando todos los adjetivos vacíos («épico», «increíble», «8k») y sustituyéndolos por luz, lente y textura."
            ]}
            solutionText={`Ejemplo aplicado a un icono 3D mate:\n• Sujeto y material: Carpeta geométrica minimalista con bordes redondeados en acabado arcilla mate.\n• Entorno: Fondo liso color crema cálido sin ruido visual.\n• Iluminación: Luz difusa cenital de estudio con sombra de contacto suave.\n• Estilo y paleta: Render 3D táctil limpio en tonos lavanda suave y arena, sin brillos metálicos ni texto.`}
            solutionExplanation="Separar soporte, material e iluminación permite generar toda una familia coherente de iconos con aspecto de estudio."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-02" accentColor="violet" objective="Describes escenas visuales usando lenguaje real de luz, lente y estilo." />

          {/* CAP 3 */}
          <h2 id="aspecto-encuadres" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 3. Relación de aspecto, encuadres y planos cinematográficos
          </h2>
          <p>
            Generar una imagen cuadrada 1:1 para recortarla después en un banner panorámico 16:9 o en una historia vertical 9:16 es una de las fuentes más frecuentes de composiciones rotas. Los modelos generativos organizan los pesos visuales, el horizonte y los márgenes en función del lienzo que les pides desde el primer instante: componer nativamente en la proporción final conserva respiración alrededor del sujeto.
          </p>
          <p>
            A la relación de aspecto debes sumar dos decisiones de encuadre: el <strong>tipo de plano</strong> (cenital <em>flat lay</em> para mostrar objetos ordenados, plano detalle macro para textura, plano general abierto para narrativa) y las <strong>zonas seguras (<em>safe areas</em>)</strong> de cada red social, dejando libre el 20 % superior e inferior en vertical 9:16 donde Instagram y TikTok superponen avatares, botones y descripciones.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Formato / Ratio</th>
                  <th className="px-4 py-3 font-bold">Uso habitual</th>
                  <th className="px-4 py-3 font-bold">Regla de encuadre</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">16:9 / 1.91:1</td>
                  <td className="px-4 py-3 text-slate-700">Hero de landing page, OpenGraph social, YouTube</td>
                  <td className="px-4 py-3 text-slate-600">Sujeto en un tercio lateral y aire limpio opuesto para titular</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">4:5 / 1:1</td>
                  <td className="px-4 py-3 text-slate-700">Posts de feed, carruseles y tarjetas de e-commerce</td>
                  <td className="px-4 py-3 text-slate-600">Plano medio equilibrado con márgenes holgados</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">9:16</td>
                  <td className="px-4 py-3 text-slate-700">Stories, Reels, Shorts y portadas móviles</td>
                  <td className="px-4 py-3 text-slate-600">Concentrar el foco en el 60 % central respetando safe areas</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ScenarioCompareCard
            title="Planificación multicanal de un mismo lanzamiento sin recortes rotos"
            subtitle="Adapta el plano y la zona libre al canal destino en lugar de forzar una sola imagen cuadrada."
            accentColor="violet"
            scenarios={[
              {
                label: "Hero Web (16:9)",
                badge: "Panorámico",
                tone: "violet",
                metrics: [
                  { label: "Sujeto", value: "Tercio derecho" },
                  { label: "Aire tipográfico", value: "Tercio izquierdo liso" },
                  { label: "Plano", value: "Plano general abierto" },
                ],
                summary: "Deja espacio limpio para el titular H1 y el botón principal sin tapar el elemento protagonista.",
              },
              {
                label: "Feed Social (4:5)",
                badge: "Vertical corto",
                tone: "indigo",
                metrics: [
                  { label: "Sujeto", value: "Centrado limpio" },
                  { label: "Aire tipográfico", value: "Margen superior suave" },
                  { label: "Plano", value: "Plano medio cercano" },
                ],
                summary: "Aprovecha la máxima altura visible en pantalla móvil sin cortar bordes en la cuadrícula del perfil.",
              },
              {
                label: "Stories / Reels (9:16)",
                badge: "Pantalla completa",
                tone: "amber",
                metrics: [
                  { label: "Sujeto", value: "Franja central (60 %)" },
                  { label: "Zonas libres", value: "20 % arriba y abajo" },
                  { label: "Plano", value: "Vertical con aire arriba" },
                ],
                summary: "Evita que los iconos de me gusta, el usuario y el campo de respuesta tapen rostros o mensajes.",
              },
            ]}
            takeaway="Si ya aprobaste una imagen vertical pero necesitas versión panorámica, usa Outpainting lateral en lugar de recortar ni estirar."
          />
          <MythVsEvidenceCard
            title="Generar en 1:1 cuadrado y recortar o estirar luego para un banner 16:9"
            mythLabel="Error frecuente"
            myth="Producir todas las imágenes en formato cuadrado por defecto y forzarlas dentro de contenedores panorámicos."
            consequence="Amputa cabezas, corta manos o deforma la perspectiva del objeto al intentar encajarlo a la fuerza."
            evidenceLabel="Práctica recomendada"
            evidence="Genera nativamente en la relación de aspecto de destino (16:9, 4:5 o 9:16) o extiende los laterales de forma controlada mediante Outpainting."
            explanation="La composición debe diseñarse para el marco real donde vivirá la pieza desde el primer boceto."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Indica qué zonas conviene dejar despejadas en una creatividad 9:16 diseñada para Instagram Stories o TikTok.",
              "Define qué tipo de plano pedirías para: (a) una mesa de trabajo con accesorios de marca y (b) el tejido de una chaqueta."
            ]}
            solutionText={`1. En formato 9:16 conviene dejar libre aproximadamente el 20 % superior (foto de perfil y barra de progreso) y el 20 % inferior (texto, botones y barra de respuesta), concentrando el foco visual en el 60 % central.\n2. (a) Plano cenital (flat lay) para ordenar todos los objetos en una cuadrícula clara; (b) Primer plano macro con luz lateral rasante para resaltar la textura del tejido.`}
            solutionExplanation="Pensar en safe areas y tipo de plano convierte una imagen suelta en un recurso usable en campañas reales."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-03" accentColor="violet" objective="Planificas aspect ratios y zonas seguras según cada canal de entrega." />

          {/* CAP 4 */}
          <h2 id="estilo-paletas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wand2 className="w-8 h-8 text-violet-600 shrink-0" /> 4. Referencias de estilo, paletas cromáticas y dirección de arte
          </h2>
          <p>
            Uno de los retos más visibles cuando un equipo empieza a usar IA es la inconsistencia: la portada del lunes parece acuarela pastel, la ilustración del martes parece render 3D neón y el banner del jueves parece foto corporativa fría. Para construir una identidad reconocible necesitas una <strong>hoja de dirección de arte reutilizable</strong> de cuatro líneas que fijes como bloque constante en todas las piezas de la marca.
          </p>
          <p>
            Esa ficha define tres colores dominantes en lenguaje descriptivo (por ejemplo, <em>azul pizarra oscuro, verde salvia y crema cálido</em>), una técnica o medio específico (<em>ilustración editorial en tres tintas planas con textura suave de papel</em>) y una lista corta de <strong>exclusiones</strong>. Combinar esa hoja con una imagen guía de referencia de estilo (<em>Style Reference</em>) y un ajuste de color común al final en Lightroom o Photoshop unifica toda la campaña sin imitar a artistas vivos concretos.
          </p>
          <DialogueCompareCard
            title="Imitar a un artista vivo vs. construir tu propia hoja de estilo"
            context="Definir el lenguaje visual de una serie de artículos editoriales para un cliente comercial."
            beforeLabel="Prompt problemático y poco defendible"
            beforeText={`«Ilustración de una oficina moderna exactamente al estilo de [nombre de ilustrador contemporáneo], colores bonitos.»`}
            afterLabel="Dirección de arte original, ética y replicable"
            afterText={`«Ilustración editorial geométrica en tres tintas planas —azul pizarra oscuro, verde salvia y crema cálido— con trazo limpio constante, inspiración en cartelería suiza y risografía con grano suave de papel. Escena: dos diseñadores revisando bocetos en mesa luminosa. Sin neones morados, sin brillos 3D plásticos ni texto.»`}
            whyItWorks="Describir técnica, paleta, época gráfica y textura genera un sistema visual propio que puedes repetir en veinte piezas, defender ante el cliente y combinar con tu paleta web."
            accentColor="violet"
          />
          <EditorialTemplateCard
            title="Hoja maestra de Dirección de Arte (reutilizable por marca)"
            category="Identidad visual"
            accentColor="violet"
            template={`HOJA DE ESTILO VISUAL — [NOMBRE DE MARCA]

• Paleta principal (máx. 3 tonos):
  - Fondo / lienzo: Crema cálido (#faf8f5)
  - Tinta / estructura: Azul pizarra oscuro (#1e293b)
  - Acento editorial: Verde salvia (#4d7c6f)
• Técnica y acabado material:
  - Ilustración editorial plana de trazo limpio con grano sutil de papel mate.
• Iluminación y atmósfera:
  - Luz suave diurna, alto contraste limpio y composición aireada.
• Lista de exclusiones (NUNCA incluir):
  - Neones morados genéricos, brillos 3D plásticos, fondos sobrecargados ni texto generado.`}
            usageTip="Pega el bloque de técnica, paleta y exclusiones al final de cada prompt de la misma marca y cambia únicamente la escena protagonista."
          />
          <MythVsEvidenceCard
            title="Escribir nombres de artistas contemporáneos vivos para copiar su firma"
            mythLabel="Error frecuente"
            myth="Añadir «al estilo de [artista vivo]» en encargos comerciales para conseguir un acabado rápido."
            consequence="Expone a tu cliente y a tu estudio a conflictos éticos, reputacionales y legales, además de atar la marca a una estética ajena."
            evidenceLabel="Práctica recomendada"
            evidence="Describe materiales, técnica gráfica, paleta cromática y corrientes históricas amplias (por ejemplo, risografía, grabado editorial, fotografía documental de luz natural) para forjar tu propio sistema."
            explanation="El lenguaje técnico de oficio produce identidades originales y sostenibles."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Define una mini hoja de estilo de 3 líneas (paleta + técnica + qué evitar) para una fintech minimalista.",
              "Elige un ajuste final común (por ejemplo, un mismo perfil de color o nivel de grano en Photoshop/Lightroom) para cohesionar 4 imágenes generadas."
            ]}
            solutionText={`Mini hoja de estilo — Fintech minimalista:\n• Paleta: Blanco hueso, verde bosque y grafito suave.\n• Técnica: Fotografía documental cálida con luz natural y retratos cotidianos creíbles.\n• Qué evitar: Gráficos neón futuristas con candados flotantes, monedas doradas 3D brillantes y poses artificiales de banco de stock.`}
            solutionExplanation="Definir explícitamente qué queda fuera de la marca protege la coherencia visual tanto como lo que pides incluir."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-04" accentColor="violet" objective="Construyes guías de estilo replicables alineadas con tu marca." />

          {/* CAP 5 */}
          <h2 id="moodboards-concepto" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 5. Moodboards rápidos y exploración antes de abrir Figma
          </h2>
          <p>
            Antes, preparar tres propuestas de dirección visual distintas para alinear expectativas con un cliente requería horas buscando referencias dispersas en bancos de fotos que rara vez coincidían con el producto real. Hoy puedes construir un <strong>moodboard comparativo de tres rutas opuestas</strong> en quince minutos, mostrando exactamente cómo respiraría la marca en cada universo antes de diseñar una sola pantalla detallada en Figma.
          </p>
          <p>
            La clave profesional está en evaluar cada boceto <strong>en contexto real</strong>, nunca aislado a pantalla completa. Colocar tus exploraciones dentro de un wireframe sencillo junto al titular real, el logotipo y el botón principal revela en segundos qué dirección ayuda a leer el mensaje y cuál distrae con exceso de detalle.
          </p>
          <ScenarioCompareCard
            title="Tres rutas conceptuales de moodboard para validar con el cliente"
            subtitle="Presentar tres caminos claramente diferenciados acelera la aprobación y evita retrabajos en fase final."
            accentColor="violet"
            scenarios={[
              {
                label: "Ruta A: Editorial cálida",
                badge: "Cercana y humana",
                tone: "amber",
                metrics: [
                  { label: "Recurso visual", value: "Foto natural luz día" },
                  { label: "Tipografía pareja", value: "Serif ligera + Sans limpia" },
                  { label: "Sensación", value: "Confianza y oficio" },
                ],
                summary: "Ideal para marcas de bienestar, educación, arquitectura o servicios profesionales cercanos.",
              },
              {
                label: "Ruta B: Geométrica suiza",
                badge: "Directa y técnica",
                tone: "indigo",
                metrics: [
                  { label: "Recurso visual", value: "Bloques e iconos limpios" },
                  { label: "Tipografía pareja", value: "Sans geométrica firme" },
                  { label: "Sensación", value: "Claridad y precisión" },
                ],
                summary: "Funciona muy bien en software B2B, analítica, finanzas y productos informativos.",
              },
              {
                label: "Ruta C: 3D táctil mate",
                badge: "Moderna y amable",
                tone: "violet",
                metrics: [
                  { label: "Recurso visual", value: "Objetos mate suaves" },
                  { label: "Tipografía pareja", value: "Sans humanista redonda" },
                  { label: "Sensación", value: "Accesible y actual" },
                ],
                summary: "Destaca en apps de consumo, onboarding de producto y campañas digitales juveniles.",
              },
            ]}
            takeaway="Prueba siempre el boceto elegido dentro de una maqueta real con el titular del cliente antes de producir las piezas definitivas."
          />
          <MythVsEvidenceCard
            title="Enamorarse de la primera imagen llamativa aunque no comunique el mensaje"
            mythLabel="Error frecuente"
            myth="Presentar al cliente una única imagen espectacular fuera de contexto que no explica qué ofrece el servicio ni deja sitio al texto."
            consequence="El cliente aprueba fascinado por la estética, pero al montar la web el titular no se lee y hay que rehacer toda la dirección visual."
            evidenceLabel="Práctica recomendada"
            evidence="Genera 2 o 3 rutas contrastantes y pruébalas montadas sobre un boceto real del hero o tarjeta con el texto definitivo antes de pedir aprobación."
            explanation="El buen diseño comunica rápido en su soporte final, no solo como cuadro decorativo aislado."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Propón dos rutas visuales opuestas (Ruta A y Ruta B) para el lanzamiento de una app de meditación y descanso.",
              "Describe qué prueba de contexto harías en 5 minutos en Figma antes de presentarlas."
            ]}
            solutionText={`Dos rutas contrastantes:\n• Ruta A (Fotográfica orgánica): Amaneceres minimalistas con niebla, texturas de piedra y lino en tonos arena y azul grisáceo.\n• Ruta B (Ilustración sensorial): Acuarelas suaves abstractas en lavanda, salvia y crema con formas fluidas.\n\nPrueba rápida: colocar cada imagen detrás del titular real «Duerme mejor en 10 minutos» y un botón de descarga en tamaño móvil (390 px) para verificar legibilidad al instante.`}
            solutionExplanation="Contrastes claros y pruebas en soporte real convierten las reuniones con clientes en decisiones rápidas y objetivas."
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
            Conseguir una buena imagen aislada es sencillo; conseguir que un personaje, una mascota de onboarding o una familia de ilustraciones mantenga exactamente el mismo rostro, vestimenta y trazo a lo largo de seis escenas distintas exige método. El enfoque fiable combina un <strong>descriptor invariante</strong> —un bloque de texto idéntico en cada escena que fija rasgos, ropa y paleta— junto a referencias de personaje/estilo (<em>Character / Style Reference</em>).
          </p>
          <p>
            En el caso de <strong>productos físicos reales</strong> (envases, botellas, cajas o libros con logotipo), la regla de oro es todavía más estricta: nunca pidas a un modelo generativo que reinvente la etiqueta ni el logo desde cero. Conserva siempre la fotografía real o el render 3D limpio del producto recortado en una capa protegida y usa la IA únicamente para construir el escenario, la superficie y la iluminación envolvente alrededor.
          </p>
          <DialogueCompareCard
            title="Descripción vaga que deriva vs. descriptor invariante de campaña"
            context="Crear tres escenas distintas con la misma protagonista para un carrusel de marca."
            beforeLabel="Prompts desconectados (el personaje cambia en cada toma)"
            beforeText={`Escena 1: «Chica trabajando en cafetería con portátil.»\nEscena 2: «La misma chica caminando por el parque al atardecer.»\n\nResultado: distinto cabello, distinta edad, ropa diferente y luz incompatible entre tomas.`}
            afterLabel="Descriptor invariante + misma hoja de estilo + referencia"
            afterText={`Bloque fijo: «Mujer de 28 años, cabello corto oscuro ondulado, gafas redondas finas doradas y suéter de punto verde oliva; fotografía editorial natural 50 mm con paleta cálida.»\n\n• Escena 1: [Bloque fijo] + trabajando en cafetería luminosa, plano medio.\n• Escena 2: [Bloque fijo] + caminando por parque al atardecer, plano general.\n(Usando Escena 1 como imagen de referencia de personaje y estilo.)`}
            whyItWorks="Anclar rasgos concretos, vestimenta y óptica en un texto idéntico más una referencia visual mantiene continuidad reconocible en toda la serie."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Pedir a la IA que dibuje la etiqueta real o el logotipo de un producto físico"
            mythLabel="Error frecuente"
            myth="Escribir «genera una foto de nuestro frasco de crema con el texto 'Crema Pura 50 ml' en la etiqueta»."
            consequence="Altera la tipografía corporativa, deforma letras pequeñas y cambia las proporciones reales del envase, generando publicidad engañosa o inservible."
            evidenceLabel="Práctica recomendada"
            evidence="Parte siempre de la fotografía real del producto (o su render 3D oficial), protégelo con máscara en Photoshop y emplea IA generativa solo para el fondo, props y sombras coherentes."
            explanation="Los productos comerciales reales deben ser fieles al 100 %; la IA aporta velocidad al montaje de escenarios, no falsifica el envase."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Escribe un descriptor invariante de 2 líneas para mantener la misma mascota o personaje en 3 pantallas de bienvenida de una app.",
              "Anota qué parte de la composición congelarías con fotografía real si estuvieras creando una campaña para una botella de aceite artesanal."
            ]}
            solutionText={`1. Descriptor invariante de mascota:\n«Zorro geométrico minimalista en tonos terracota y crema con bufanda azul marino, ilustración vectorial plana de trazo fino constante sobre fondo blanco limpio.»\nLuego solo varía la acción: (a) abriendo una libreta, (b) señalando una gráfica simple, (c) enviando un sobre.\n\n2. En la botella de aceite: mantendrías intacta la foto real de la botella y su etiqueta original, generando alrededor la mesa de piedra, ramas de olivo y luz de cocina mediterránea.`}
            solutionExplanation="Fijar una constante descriptiva y respetar activos reales garantiza campañas limpias que aprueban clientes exigentes."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-06" accentColor="violet" objective="Mantienes consistencia visual entre escenas y respetas fotos reales." />

          {/* CAP 7 */}
          <h2 id="edicion-dirigida" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-violet-600 shrink-0" /> 7. Edición dirigida: Inpainting, Outpainting, Upscaling y limpieza
          </h2>
          <p>
            Uno de los hábitos que más tiempo desperdicia es regenerar toda la imagen desde cero veinte veces solo porque una taza del fondo salió torcida o sobra un cable en la mesa. Cuando el 90 % de la composición funciona, pasar a <strong>edición dirigida por zonas</strong> es mucho más rápido y preciso: enmascaras exclusivamente el rincón que quieres corregir mediante <strong>Inpainting</strong> dejando intacto el resto de píxeles.
          </p>
          <p>
            Al dominar la secuencia completa —composición base → <strong>Inpainting</strong> puntual → <strong>Outpainting</strong> para ganar margen tipográfico → <strong>Upscaling</strong> moderado → exportación optimizada en <strong>WebP o AVIF</strong>— conviertes un borrador generativo en un archivo profesional liviano. Recuerda que el rendimiento web es parte del diseño: subir un PNG de 5 MB directo desde un escalador arruina el tiempo de carga móvil.
          </p>
          <ProtocolCard
            title="Flujo de edición dirigida por capas (de borrador a entrega web)"
            subtitle="Sustituye el ensayo y error infinito por cuatro pasos quirúrgicos de acabado."
            duration="10 min"
            intensity="Flujo de estudio"
            accentColor="violet"
            steps={[
              {
                label: "1. Bloquea la composición base en resolución estándar",
                detail: "Elige el borrador con mejor iluminación, gesto y equilibrio general aunque tenga 1 o 2 detalles pequeños por pulir.",
                cue: "No descartes una gran composición por un objeto secundario fácil de borrar."
              },
              {
                label: "2. Limpia detalles concretos con Inpainting o relleno generativo",
                detail: "Dibuja una máscara estricta sobre el elemento que sobra (un cartel borroso, un cable, un reflejo raro) y pide una superficie limpia acorde al fondo.",
                cue: "Trabaja en capas separadas en Photoshop para poder comparar antes/después."
              },
              {
                label: "3. Amplía aire compositivo con Outpainting si falta margen",
                detail: "Extiende el lienzo hacia el lateral o arriba para crear zona despejada donde respirará tu titular o convertir un 4:5 en 16:9.",
                cue: "Mantén la misma dirección de luz y desenfoque en la franja ampliada."
              },
              {
                label: "4. Aplica Upscaling controlado y exporta en WebP / AVIF (≤ 220 KB)",
                detail: "Redimensiona al ancho real máximo que necesita tu layout (por ejemplo, 1600 px para hero web) y comprime con Squoosh o Photoshop en WebP calidad ~80–84.",
                cue: "Revisa al 100 % que el escalado no haya inventado texturas raras en piel o texto."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Subir archivos PNG crudos de 4–6 MB salidos del upscaler directo a la web"
            mythLabel="Error frecuente"
            myth="Exportar una imagen escalada 4x en PNG sin comprimir y colocarla tal cual como cabecera del sitio."
            consequence="Dispara el tiempo de carga (LCP), consume datos móviles innecesarios y degrada tanto la experiencia de usuario como el posicionamiento SEO."
            evidenceLabel="Práctica recomendada"
            evidence="Redimensiona al tamaño máximo real del contenedor (por ejemplo, 1200–1600 px de ancho para un hero) y convierte a WebP o AVIF por debajo de 150–250 KB."
            explanation="Un diseño visual impecable que tarda cinco segundos en aparecer pierde al lector antes de mostrar su trabajo."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Explica qué técnica elegirías para adaptar un retrato vertical 4:5 en un banner horizontal 16:9 manteniendo el rostro íntegro en el tercio derecho.",
              "Toma una imagen PNG pesada que hayas generado recientemente, comprímela a WebP en Squoosh (calidad 82) y compara el peso final frente al original."
            ]}
            solutionText={`1. Técnica adecuada: Outpainting hacia la izquierda, extendiendo el fondo desenfocado y la luz ambiente para generar aire limpio donde irá el titular sin recortar el retrato.\n2. Al convertir de PNG (habitualmente 2–5 MB) a WebP en ancho real 1600 px, el peso suele bajar a 120–220 KB (más de un 90 % de ahorro) sin pérdida apreciable en pantalla.`}
            solutionExplanation="Combinar Outpainting con compresión moderna une calidad editorial y velocidad web real."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-07" accentColor="violet" objective="Editas zonas concretas con Inpainting/Outpainting y optimizas pesos finales." />

          {/* CAP 8 */}
          <h2 id="tipografia-tokens" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Type className="w-8 h-8 text-violet-600 shrink-0" /> 8. Tipografía, sistemas de diseño y tokens CSS/JSON asistidos
          </h2>
          <p>
            En diseño de interfaces (UI), el valor real de los asistentes de IA no está en dibujar pantallas falsas ineditables, sino en acelerar la arquitectura del sistema visual: proponer parejas tipográficas equilibradas (titular + lectura), generar escalas de grises coherentes y organizar <strong>Design Tokens semánticos</strong> —variables nombradas por su función (<em>superficie, tinta principal, acento, estado de error</em>) listas para importar a Figma Variables o entregar al equipo de desarrollo.
          </p>
          <p>
            Aquí el criterio humano sigue siendo innegociable en un punto concreto: la <strong>accesibilidad de contraste WCAG</strong>. Los modelos proponen con facilidad tonos pastel muy estéticos pero ilegibles en pantallas bajo luz solar (ratios de 2.5:1 cuando el texto normal exige al menos <strong>≥ 4.5:1</strong>). Validar cada par texto/fondo antes de cerrar el sistema evita rediseños costosos en producción.
          </p>
          <ScenarioCompareCard
            title="Colores sueltos sin sistema vs. Design Tokens semánticos accesibles"
            subtitle="Nombrar por función y verificar contraste WCAG permite escalar un producto o activar modo oscuro sin romper pantallas."
            accentColor="violet"
            scenarios={[
              {
                label: "Colores literales sueltos",
                badge: "Frágil al escalar",
                tone: "rose",
                metrics: [
                  { label: "Nombres", value: "morado-claro, gris-3" },
                  { label: "Contraste", value: "Sin comprobar (~2.7:1)" },
                  { label: "Cambio de tema", value: "Manual pantalla a pantalla" },
                ],
                summary: "Cada componente elige tonos distintos y los textos secundarios se vuelven difíciles de leer en móvil.",
              },
              {
                label: "Tokens semánticos WCAG AA",
                badge: "Sistema sólido",
                tone: "emerald",
                metrics: [
                  { label: "Nombres", value: "surface, text-primary, accent" },
                  { label: "Contraste", value: "≥ 4.5:1 verificado" },
                  { label: "Cambio de tema", value: "1 ajuste en Figma/CSS" },
                ],
                summary: "Unifica diseño y código bajo el mismo vocabulario y garantiza lectura nítida para todos los usuarios.",
              },
            ]}
            takeaway="Pide a tu asistente una tabla de tokens semánticos con códigos hexadecimales y pasa cada pareja texto/fondo por un verificador WCAG real."
          />
          <EditorialTemplateCard
            title="Ficha base de Design Tokens accesibles (Figma Variables / Web)"
            category="Sistema de diseño"
            accentColor="violet"
            template={`SISTEMA BASE DE DESIGN TOKENS — TEMA CLARO (WCAG ≥ 4.5:1)

1. Superficies:
   - surface-canvas (fondo general): #ffffff
   - surface-subtle (tarjetas suaves): #f8fafc
   - border-default (divisores): #e2e8f0

2. Tipografía y tinta:
   - text-primary (lectura principal): #0f172a  (contraste > 15:1 sobre blanco)
   - text-muted (metadatos y apoyo): #475569    (contraste > 7:1 sobre blanco)

3. Acento y estados:
   - accent-primary (botón / enlace): #6d28d9   (contraste > 7:1 con texto blanco)
   - status-success-fg: #15803d  |  status-warning-fg: #b45309  |  status-error-fg: #b91c1c

4. Escala tipográfica sugerida:
   - Titulares: Outfit (700–900)  |  Cuerpo: Inter (400–600)  |  Radio tarjetas: 20 px`}
            usageTip="Usa esta tabla como punto de partida en Figma Variables y comprueba siempre el contraste de cualquier nuevo color de acento antes de aprobarlo."
          />
          <MythVsEvidenceCard
            title="Copiar una paleta sugerida por IA sin comprobar su contraste WCAG"
            mythLabel="Error frecuente"
            myth="Aceptar combinaciones suaves como texto lila claro (#a78bfa) sobre fondo blanco porque en el monitor del estudio se ven delicadas."
            consequence="Alcanza apenas un ratio de ~2.7:1, falla accesibilidad WCAG AA y resulta ilegible en móviles bajo luz exterior o para personas con baja visión."
            evidenceLabel="Práctica recomendada"
            evidence="Oscurece el color de texto o botón (por ejemplo, #5b21b6 sobre blanco alcanza > 7:1) y verifica cada pareja en un comprobador de contraste antes de cerrar el sistema."
            explanation="La legibilidad real es el primer requisito de cualquier interfaz profesional."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Propón nombres semánticos (por función, no por nombre de color) para 3 tokens de estado en un formulario (éxito, aviso y error).",
              "Comprueba en un verificador WCAG el contraste entre tu color principal de marca y texto blanco."
            ]}
            solutionText={`Nombres semánticos recomendados:\n• Éxito: status-success-fg (#15803d) y status-success-bg (#f0fdf4)\n• Aviso: status-warning-fg (#b45309) y status-warning-bg (#fffbeb)\n• Error: status-error-fg (#b91c1c) y status-error-bg (#fef2f2)\n\nLlamarlos por función permite ajustar tonos o introducir modo oscuro sin renombrar ningún componente.`}
            solutionExplanation="Los nombres semánticos crean un puente limpio entre tu archivo de Figma y el código final del producto."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-08" accentColor="violet" objective="Creas sistemas de Design Tokens accesibles listos para Figma y CSS." />

          {/* CAP 9 */}
          <h2 id="copywriting-ux" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 9. Copywriting, UX Writing y microcopy manteniendo voz de marca
          </h2>
          <p>
            Maquetar pantallas enteras con <em>Lorem ipsum</em> esconde problemas reales de diseño que solo estallan el día antes de lanzar: botones de dos líneas que se rompen en móvil, mensajes de error crípticos o pantallas vacías que dejan al usuario sin saber qué pulsar. Usar asistentes de texto con ejemplos reales de tu voz de marca permite poblar prototipos con <strong>UX Writing realista</strong> desde la primera hora.
          </p>
          <p>
            Para evitar el tono exagerado y robótico que generan los modelos por defecto («¡Descubre la mágica revolución innovadora!»), acompaña cada petición con dos reglas claras: <strong>límite exacto de palabras</strong> según el ancho del componente y <strong>dos o tres ejemplos de cómo sí habla tu marca</strong> (directa, concreta, orientada a la acción y sin signos de exclamación innecesarios).
          </p>
          <DialogueCompareCard
            title="Copy genérico de plantilla vs. UX Writing claro con voz de marca"
            context="Textos de interfaz en un producto digital: titular, botón principal, estado vacío y mensaje de error."
            beforeLabel="Texto vago o exagerado por defecto"
            beforeText={`Titular: «¡Potencia tu flujo creativo al máximo con nuestra mágica solución innovadora!»\nBotón: «Enviar»\nEstado vacío: «No hay elementos.»\nError: «Error 403.»`}
            afterLabel="Microcopy claro, humano y accionable"
            afterText={`Titular: «Organiza tus entregas semanales en un solo tablero sin hojas de cálculo.»\nBotón: «Guardar cambios»\nEstado vacío: «Aún no creaste ningún proyecto. Empieza con una plantilla o crea uno en blanco.» + Botón «Crear primer proyecto».\nError: «No tienes permiso para editar este proyecto. Pide acceso al administrador.»`}
            whyItWorks="Sustituir adjetivos vacíos y códigos crípticos por verbos específicos y soluciones concretas reduce dudas, aumenta conversión y hace que la interfaz se sienta diseñada por personas reales."
            accentColor="violet"
          />
          <MythVsEvidenceCard
            title="Publicar el primer borrador entusiasta lleno de palabras vacías"
            mythLabel="Error frecuente"
            myth="Copiar sin editar frases recargadas llenas de «revolucionario», «mágico», «potencia al máximo» y signos de exclamación dobles."
            consequence="El lector detecta inmediatamente texto automatizado sin criterio, lo que erosiona la credibilidad de tu marca o cliente."
            evidenceLabel="Práctica recomendada"
            evidence="Define una mini guía de tono (3 adjetivos positivos + 3 palabras prohibidas), pide 3 variantes cortas por componente y edita manualmente la versión final para decir exactamente qué gana el usuario."
            explanation="La precisión concreta genera mucha más confianza que el entusiasmo artificial."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Reescribe este estado vacío genérico («Sin resultados») para la pantalla de proyectos de una herramienta creativa, incluyendo un botón de acción claro.",
              "Sustituye el botón vago «Aceptar» por un verbo concreto en dos contextos: (a) confirmar pago y (b) borrar una carpeta."
            ]}
            solutionText={`1. Estado vacío mejorado:\n«Todavía no guardaste ningún proyecto. Crea tu primer tablero o importa una plantilla para empezar en 1 minuto.» + Botón: «Crear primer proyecto».\n\n2. Botones concretos:\n(a) «Confirmar y pagar USD 29» en lugar de «Aceptar».\n(b) «Eliminar carpeta permanentemente» en lugar de «Aceptar».`}
            solutionExplanation="Un botón que nombra la acción exacta elimina errores accidentales y da seguridad al usuario."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-09" accentColor="violet" objective="Sustituyes Lorem ipsum por UX Writing realista y alineado a marca." />

          {/* CAP 10 */}
          <h2 id="guiones-video-audio" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Film className="w-8 h-8 text-violet-600 shrink-0" /> 10. Guiones, storyboards y piezas audiovisuales para redes
          </h2>
          <p>
            Generar clips con herramientas de video IA sin un <strong>storyboard previo</strong> quema créditos y tiempo produciendo tomas desconectadas que no encajan en edición. Incluso en un Reel o Short de quince segundos, planificar cuadro a cuadro —gancho visual en los primeros 3 segundos, desarrollo concreto en los 8 segundos centrales y cierre claro— marca la diferencia entre retener atención o provocar abandono inmediato.
          </p>
          <p>
            Además, los modelos actuales de video funcionan mucho mejor cuando diriges <strong>una única acción simple y un movimiento de cámara suave</strong> por cada clip de 4 o 5 segundos (por ejemplo, un paneo lento horizontal sobre un escritorio iluminado) en lugar de pedir cinco acciones encadenadas. El ritmo final lo construyes tú en edición uniendo tomas limpias con música y locución clara en Premiere, CapCut o DaVinci Resolve.
          </p>
          <DialogueCompareCard
            title="Prompt saturado de video vs. toma única controlada"
            context="Generar un clip B-roll de 4 segundos para abrir un video tutorial de diseño."
            beforeLabel="Prompt sobrecargado (provoca deformaciones caóticas)"
            beforeText={`«Diseñadora entra corriendo a la oficina, abre el portátil, cambia la pantalla a un logo 3D, sale a la calle, toma un café y sube a un tren rápido en 4 segundos, cámara girando 360 grados.»`}
            afterLabel="Toma única con movimiento suave de cámara"
            afterText={`«Movimiento lento y estable de cámara horizontal (dolly lateral) sobre un escritorio minimalista de madera clara con libreta de bocetos abierta y taza de cerámica mate. Luz cálida de tarde entrando por ventana lateral, profundidad de campo suave, sin cortes bruscos ni texto en pantalla. Duración: 4 segundos.»`}
            whyItWorks="Aislar una sola acción y un único movimiento de cámara evita metamorfosis visuales y entrega un clip limpio fácil de montar con tus grabaciones reales."
            accentColor="violet"
          />
          <EditorialTemplateCard
            title="Plantilla de Storyboard de 15 segundos (Qué se ve vs. Qué se escucha)"
            category="Guion audiovisual"
            accentColor="violet"
            template={`STORYBOARD DE 15 SEGUNDOS — REEL / SHORT / ANUNCIO

• ESCENA 1 (0–3 s) — GANCHO VISUAL:
  - Qué se ve: Comparativa rápida antes/después de una portada saturada vs. portada limpia.
  - Qué se dice / texto: «¿Tus portadas de IA parecen todas iguales? Cambia estas dos cosas.»

• ESCENA 2 (3–11 s) — DEMOSTRACIÓN CONCRETA:
  - Qué se ve: Plano cercano ajustando luz lateral, paleta de 3 tonos y espacio negativo para el titular.
  - Qué se dice / texto: «Define primero dónde va el texto y describe luz real en vez de adjetivos vacíos.»

• ESCENA 3 (11–15 s) — RESULTADO Y CIERRE:
  - Qué se ve: Pieza final montada en Figma con tipografía nítida y contraste limpio.
  - Qué se dice / texto: «Guarda esta estructura para tu próxima campaña.»`}
            usageTip="Si usas video generativo, genera solo el B-roll ambiental de apoyo y graba en pantalla real las demostraciones de Figma, Photoshop o producto."
          />
          <MythVsEvidenceCard
            title="Meter cinco acciones y cambios de plano en un solo clip de 5 segundos"
            mythLabel="Error frecuente"
            myth="Describir una historia entera con varios escenarios y giros bruscos dentro de una única generación de video corto."
            consequence="El modelo derrite objetos, cambia el rostro del personaje entre fotogramas y entrega un clip inutilizable."
            evidenceLabel="Práctica recomendada"
            evidence="Divide el guion en tomas independientes de 3 a 5 segundos con una sola acción simple por plano y ensambla el ritmo final en tu editor de video."
            explanation="El montaje profesional siempre se construye combinando planos breves y estables."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Divide un video tutorial de 20 segundos sobre un truco de tu especialidad en 3 escenas especificando «Qué se ve» frente a «Qué se dice».",
              "Redacta un prompt de toma B-roll de 4 segundos con un único movimiento de cámara suave para acompañar tu introducción."
            ]}
            solutionText={`Estructura sugerida (20 segundos):\n• Escena 1 (0–4 s): Gancho visual mostrando el error común vs. resultado final.\n• Escena 2 (4–15 s): Demostración grabada de pantalla con el paso concreto.\n• Escena 3 (15–20 s): Resumen visual en una tarjeta limpia y llamada a guardar.\n\nPrompt B-roll de apoyo: «Acercamiento lento y estable sobre mesa de estudio con muestras de color impresas y lápiz grafito, luz natural difusa lateral, 4 segundos, sin texto.»`}
            solutionExplanation="Escribir el storyboard antes de grabar o generar ahorra horas de edición y eleva de inmediato la claridad del mensaje."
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
            Las imágenes sueltas descargadas en una carpeta apenas aportan valor hasta que aterrizan limpias dentro de tu entorno real de producción. En <strong>Photoshop</strong> las integras por capas, limpias bordes, igualas grano y ajustas color con curvas o LUTs; en <strong>Figma</strong> montas componentes reales con Auto Layout, variables y tipografía viva; y en <strong>Blender</strong> utilizas IA para acelerar texturas repetibles (<em>seamless</em>) y referencias de ambiente.
          </p>
          <p>
            Cada herramienta tiene su truco técnico para que el material encaje sin costuras. En 3D/Blender, por ejemplo, una textura de material (<em>Albedo</em>) debe generarse siempre desde vista cenital plana y con <strong>iluminación completamente uniforme sin sombras duras</strong>; si trae sombras pintadas de fábrica, se verán falsas en cuanto rotes la luz real de tu escena. En Figma, nunca entregues un PNG generado como si fuera una pantalla UI: recréalo siempre con componentes editables y accesibles.
          </p>
          <ProtocolCard
            title="Cómo aterrizar recursos de IA en Photoshop, Figma y Blender"
            subtitle="Respeta las reglas de cada herramienta para entregar archivos profesionales editables."
            duration="15 min"
            intensity="Integración real"
            accentColor="violet"
            steps={[
              {
                label: "Photoshop: fotocomposición, limpieza y color unificado",
                detail: "Mantén producto o sujeto real en capa protegida, corrige detalles con máscara no destructiva y aplica un mismo ajuste de color/grano al montaje completo.",
                cue: "Igualar temperatura de color y dirección de sombras delata al profesional frente al pegado rápido."
              },
              {
                label: "Figma: componentes vivos con Auto Layout y Variables",
                detail: "Usa bocetos generados solo como inspiración de layout o fotos de relleno; toda tipografía, botón, tarjeta e icono debe vivir en capas editables y SVG limpios.",
                cue: "Desarrollo necesita medir espaciados, estados hover y tokens reales, no imágenes planas."
              },
              {
                label: "Blender / 3D: texturas seamless planas (Albedo puro)",
                detail: "Pide texturas cenitales repetibles con iluminación difusa plana («top-down seamless texture, even flat lighting, no directional shadows»).",
                cue: "Deja que el motor de luces de Blender calcule las sombras y relieves reales."
              },
              {
                label: "Web: exportación ligera y texto alternativo (alt) descriptivo",
                detail: "Exporta en WebP/AVIF al tamaño exacto necesario y añade texto alt claro que describa el contenido visual para lectores de pantalla y SEO.",
                cue: "Los logotipos e iconos de interfaz van siempre en SVG vectorial, nunca en mapa de bits."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Entregar un mockup PNG generado como si fuera un diseño UI listo"
            mythLabel="Error frecuente"
            myth="Pegar una imagen plana de aplicación móvil salida de un generador dentro de Figma y enviarla al cliente o a desarrollo."
            consequence="El equipo técnico no puede inspeccionar fuentes, márgenes, estados interactivos ni accesibilidad, y el cliente no puede actualizar textos."
            evidenceLabel="Práctica recomendada"
            evidence="Usa la generación únicamente para explorar atmósfera o imágenes fotográficas de apoyo, y construye la interfaz en Figma con componentes reales, Auto Layout y Design Tokens."
            explanation="Un entregable UI profesional es siempre un sistema vivo, medible y mantenible."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Explica por qué una textura de hormigón o madera generada para un modelo 3D en Blender debe pedirse con iluminación plana y sin sombras fuertes.",
              "Anota qué elementos de una landing page deberían entregarse siempre en SVG/tipografía real en vez de incrustarse dentro de la imagen generada."
            ]}
            solutionText={`1. En flujos PBR de Blender, el mapa Albedo representa únicamente el color puro de la superficie. Si la textura ya trae sombras pintadas en una dirección, al iluminar o girar la cámara en 3D esas sombras contradicen la luz real de la escena.\n2. Siempre fuera de la imagen rasterizada: logotipos, iconos de interfaz, titulares H1/H2, botones CTA y etiquetas de precio.`}
            solutionExplanation="Separar fotografía/textura de tipografía y vectores mantiene nítido y editable todo tu proyecto."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-11" accentColor="violet" objective="Aterrizas recursos IA dentro de Figma, Photoshop, Blender y código." />

          {/* CAP 12 */}
          <h2 id="automatizacion-lotes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 12. Automatización creativa por lotes: variantes de banners y assets
          </h2>
          <p>
            Cuando gestionas una campaña con doce artículos, veinte productos o tres idiomas, escribir cada prompt a mano desde cero provoca derivas de estilo y errores de nomenclatura. Trabajar con una <strong>hoja de producción por lotes</strong> (una tabla ordenada en Notion, Google Sheets o CSV con columnas fijas para tema, relación de aspecto, estilo constante, nombre de archivo y texto alternativo) multiplica tu velocidad manteniendo coherencia total.
          </p>
          <p>
            La disciplina que protege la calidad al trabajar en serie es la <strong>cuadrícula de revisión humana obligatoria</strong>. Automatizar la preparación de borradores, nombres de archivo y conversiones a WebP ahorra horas de tarea mecánica, pero publicar cincuenta piezas sin mirarlas una por una en vista de galería garantiza que se cuele algún artefacto visual o un contraste roto en portada.
          </p>
          <ProtocolCard
            title="Flujo limpio para producir variantes por lotes sin perder calidad"
            subtitle="Estandariza la preparación repetitiva y reserva tu energía para curar y aprobar cada pieza."
            duration="20 min"
            intensity="Producción en serie"
            accentColor="violet"
            steps={[
              {
                label: "1. Crea una hoja maestra de lote con columnas fijas",
                detail: "Incluye: ID/slug de archivo, tema específico, bloque de estilo invariante, aspect ratio (16:9 / 4:5 / 9:16) y borrador de texto alt accesible.",
                cue: "Estandarizar los nombres de archivo desde el principio evita caos al subir al CMS."
              },
              {
                label: "2. Genera primero 2 piezas piloto para calibrar la fórmula",
                detail: "Antes de lanzar 20 imágenes, prueba tu plantilla con dos temas distintos y ajusta luz, paleta o exclusiones si algo se desvía.",
                cue: "Corregir la plantilla en el minuto 3 ahorra corregir veinte archivos después."
              },
              {
                label: "3. Revisa todo el lote en cuadrícula comparativa y al 100 %",
                detail: "Mira todas las piezas juntas para comprobar que parecen de la misma familia y descarta o retoca con Inpainting las que tengan fallos.",
                cue: "Si una imagen desentona en temperatura de color, iguala todo el lote con un ajuste común."
              },
              {
                label: "4. Convierte en bloque a WebP y verifica pesos y textos alt",
                detail: "Comprueba que ninguna portada supera los 220 KB y que cada archivo lleva su descripción alt lista para publicar.",
                cue: "Automatiza la conversión técnica; nunca automatices la aprobación estética final."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Publicar automáticamente 50 piezas generadas por lote sin revisión humana"
            mythLabel="Error frecuente"
            myth="Conectar un flujo automático que genera portadas o banners y los publica directamente en tu web o redes sin inspección visual."
            consequence="En lotes grandes siempre aparece alguna mano deforme, un cartel ilegible en el fondo o un tono fuera de marca que daña la imagen del proyecto."
            evidenceLabel="Práctica recomendada"
            evidence="Envía siempre los lotes a una carpeta de revisión intermedia, audítalos juntos en cuadrícula y aprueba manualmente solo las piezas limpias."
            explanation="La automatización elimina el trabajo repetitivo; el criterio editorial humano es lo que sostiene la calidad."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Diseña una tabla de 4 columnas (Archivo, Tema concreto, Aspect Ratio, Texto Alt) para planificar un mini-lote de 3 portadas de blog coherentes.",
              "Define qué 3 criterios mínimos de aprobación comprobarías antes de mover una pieza de «Borrador» a «Aprobado»."
            ]}
            solutionText={`Mini-lote de ejemplo (Estilo fijo: ilustración editorial plana en azul pizarra, salvia y crema):\n1. guia-productividad.webp | 16:9 | Cuaderno abierto y reloj minimalista | «Ilustración editorial de cuaderno de planificación y reloj»\n2. guia-finanzas.webp | 16:9 | Bloques de ahorro equilibrados | «Ilustración editorial de bloques de presupuesto familiar»\n3. guia-diseno.webp | 16:9 | Retícula modular y muestras de color | «Ilustración editorial de retícula de diseño y paleta»\n\nCriterios de aprobación: coherencia cromática en cuadrícula, cero artefactos al 100 % de zoom y peso ≤ 220 KB en WebP.`}
            solutionExplanation="Una tabla sencilla convierte una tarde entera de trabajo desordenado en un sistema repetible y fácil de delegar."
          />
          <ChapterCompleteButton guideSlug="ia-para-creativos" chapterId="cr-12" accentColor="violet" objective="Automatizas variaciones por lotes manteniendo control editorial." />

          {/* CAP 13 */}
          <h2 id="licencias-etica" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 13. Derechos de autor, licencias comerciales y transparencia
          </h2>
          <p>
            Trabajar con clientes reales exige claridad legal y transparencia desde el presupuesto. Antes de incluir un recurso asistido por IA en una entrega pagada debes comprobar tres aspectos concretos: si tu plan actual concede derechos de uso comercial claros, que la pieza no incluya marcas registradas, personajes con copyright ni rostros reconocibles de personas reales, y cuánta transformación y autoría humana aporta el arte final.
          </p>
          <p>
            En identidad central de marca —especialmente en <strong>logotipos que el cliente va a registrar legalmente</strong>— el criterio es rotundo: nunca entregues una imagen generada en bruto. En numerosos países, las salidas puras sin intervención creativa sustancial tienen protección de derechos de autor muy limitada o nula. Usa la IA si quieres para explorar conceptos o moodboards, pero traza y refina cada logotipo como vector original propio.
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
                  <td className="px-4 py-3 font-bold text-slate-900">Plan de pago vs. gratuito</td>
                  <td className="px-4 py-3 text-slate-700">Verifica términos comerciales vigentes e indemnización en tu plan antes de entregar</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Marcas y personas reales</td>
                  <td className="px-4 py-3 text-slate-700">Nunca generes rostros reales reconocibles sin permiso ni logotipos registrados</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Logotipos e identidad core</td>
                  <td className="px-4 py-3 text-slate-700">Trazo vectorial propio en Illustrator o Figma con autoría humana inequívoca</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Transparencia con el cliente</td>
                  <td className="px-4 py-3 text-slate-700">Indica en qué fase de boceto o fondo se usó IA y qué entregables son originales editables</td>
                </tr>
              </tbody>
            </table>
          </div>
          <InteractiveChecklistCard
            storageKey="ia-para-creativos:auditoria-licencias-etica"
            title="Checklist legal y de transparencia antes de entregar a cliente"
            subtitle="Cuatro comprobaciones rápidas para trabajar con tranquilidad contractual en proyectos pagados."
            accentColor="violet"
            items={[
              {
                id: "leg-plan",
                label: "Plan comercial verificado en las herramientas utilizadas",
                detail: "Confirma que los términos vigentes de tu suscripción autorizan uso comercial y confidencialidad de los prompts del cliente.",
                tag: "Licencia"
              },
              {
                id: "leg-terceros",
                label: "Cero marcas registradas, personajes con copyright ni rostros de personas reales",
                detail: "Revisa la pieza final para descartar logotipos accidentales en ropa, pantallas o mobiliario del fondo.",
                tag: "Terceros"
              },
              {
                id: "leg-autoria",
                label: "Intervención humana sustancial y vectores propios en logos e iconos",
                detail: "Toda identidad principal, composición tipográfica y arte final vive en archivos editables originales creados por ti.",
                tag: "Autoría"
              },
              {
                id: "leg-clausula",
                label: "Nota breve de transparencia incluida en la propuesta o entrega",
                detail: "Aclara en qué etapas se usaron herramientas generativas licenciadas para evitar malentendidos posteriores.",
                tag: "Transparencia"
              }
            ]}
          />
          <EditorialTemplateCard
            title="Cláusula breve de transparencia para propuestas creativas"
            category="Relación con clientes"
            accentColor="violet"
            template={`NOTA DE METODOLOGÍA Y HERRAMIENTAS CREATIVAS

«En este proyecto podrán emplearse herramientas generativas con licencia comercial vigente exclusivamente como apoyo en fases de exploración conceptual, moodboards o escenarios de fondo. Toda la dirección de arte, identidad visual, logotipos vectoriales, composición tipográfica, retoque y artes finales se desarrollan y entregan en archivos editables originales (Figma / SVG / Photoshop) con supervisión humana completa y sin incluir datos confidenciales del cliente en modelos públicos de entrenamiento.»`}
            usageTip="Incluye este párrafo en tus presupuestos o contratos: transmite rigor profesional y alinea expectativas antes de empezar."
          />
          <MythVsEvidenceCard
            title="Vender ilustraciones crudas generadas como logotipos registrables exclusivos"
            mythLabel="Error frecuente"
            myth="Entregar un archivo PNG salido directamente de un generador como logotipo oficial para registro de marca."
            consequence="Carece de trazado vectorial limpio y las salidas puras sin autoría humana sustancial enfrentan graves límites para registrarse y defenderse legalmente."
            evidenceLabel="Práctica recomendada"
            evidence="Traza, construye y refina los logotipos como geometría vectorial original en Illustrator o Figma, reservando la IA para explorar conceptos iniciales si hace falta."
            explanation="La marca central de una empresa necesita escalabilidad impecable y propiedad autoral clara."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Enumera dos elementos que nunca debes incluir en prompts comerciales aunque el modelo sea capaz de dibujarlos.",
              "Revisa hoy las condiciones de uso comercial del plan que utilizas actualmente en tu herramienta generativa principal."
            ]}
            solutionText={`Dos exclusiones obligatorias en proyectos comerciales:\n1. Marcas registradas, logotipos de terceros o personajes protegidos por derechos de autor.\n2. Retratos de personas reales reconocibles (celebridades o particulares) sin consentimiento expreso por escrito.`}
            solutionExplanation="Prevenir infracciones evidentes antes de generar protege la reputación y el presupuesto tanto de tu cliente como de tu estudio."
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
            El ojo entrenado detecta en dos segundos una pieza que se publicó sin revisión final: dedos fusionados, gafas asimétricas, cables que desaparecen en el aire, letreros con letras inventadas en el fondo desenfocado o reflejos que no coinciden con la ventana. Aprobar una imagen mirando solo la miniatura de 300 píxeles en el móvil es la causa número uno de estos descuidos.
          </p>
          <p>
            Dedicar sesenta segundos a pasar cada imagen final por un <strong>control de calidad visual al 100 % de zoom</strong> eleva de inmediato el acabado de cualquier campaña. Junto a la inspección anatómica y de perspectiva, comprueba siempre el contraste WCAG detrás de tu tipografía, la nitidez al tamaño real de pantalla y el peso del archivo WebP o AVIF junto a su texto alternativo accesible.
          </p>
          <InteractiveChecklistCard
            storageKey="ia-para-creativos:qa-visual-entrega"
            title="Checklist de QA visual antes de publicar o entregar"
            subtitle="Inspecciona cada pieza al 100 % de zoom y valida contraste, peso y accesibilidad."
            accentColor="violet"
            items={[
              {
                id: "qa-anatomia",
                label: "Zoom al 100 %: manos, ojos, dientes, gafas y joyería sin deformaciones",
                detail: "Revisa especialmente manos sujetando objetos, líneas rectas de gafas y simetría de pendientes o botones.",
                tag: "Detalle"
              },
              {
                id: "qa-fondo",
                label: "Fondo limpio: sin carteles con texto garabateado ni perspectivas rotas",
                detail: "Elimina letras falsas en tazas, carteles de calle, pantallas o estanterías con Inpainting o tampón de clonar.",
                tag: "Fondo"
              },
              {
                id: "qa-contraste",
                label: "Contraste WCAG ≥ 4.5:1 detrás de titulares y botones superpuestos",
                detail: "Si el fondo detrás del texto tiene brillo irregular, añade un degradado sutil o ajusta la luminosidad de la zona.",
                tag: "WCAG"
              },
              {
                id: "qa-peso-alt",
                label: "Formato WebP/AVIF, ancho exacto, peso ≤ 220 KB y texto alt redactado",
                detail: "Verifica que la imagen carga rápido en móvil y cuenta con descripción clara para lectores de pantalla.",
                tag: "Web"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Aprobar imágenes mirando solo la miniatura pequeña sin hacer zoom"
            mythLabel="Error frecuente"
            myth="Elegir y descargar la imagen desde la vista previa en cuadrícula pequeña y subirla directamente a la portada web."
            consequence="Al abrirla en un monitor de escritorio de 27 pulgadas saltan a la vista textos deformes, perspectivas imposibles o bordes borrosos."
            evidenceLabel="Práctica recomendada"
            evidence="Abre siempre la candidata final al 100 % de su tamaño real, recorre las cuatro esquinas durante treinta segundos y corrige cualquier artefacto antes de exportar."
            explanation="Un minuto de limpieza final multiplica la percepción de calidad artesanal de toda la pieza."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Indica cuál es el peso máximo recomendable para un banner hero optimizado en WebP y qué ratio mínimo de contraste exige WCAG AA para texto normal.",
              "Abre al 100 % de zoom la última imagen que diseñaste o generaste y busca al menos un pequeño detalle de fondo que podrías limpiar."
            ]}
            solutionText={`Referencias técnicas de QA web:\n• Peso objetivo para banner hero WebP/AVIF: ≤ 150–250 KB (con ancho ajustado al contenedor real, habitualmente 1200–1600 px).\n• Contraste mínimo WCAG AA: ≥ 4.5:1 para texto normal y ≥ 3:1 para titulares grandes (≥ 24 px o 18,6 px negrita).`}
            solutionExplanation="Tener umbrales numéricos claros elimina discusiones subjetivas antes de publicar."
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
            Los estudios y clientes ya no contratan a nadie por coleccionar cuarenta retratos espectaculares sin contexto: hoy cualquiera puede generar una imagen vistosa en diez segundos. Lo que realmente valoran —y pagan bien— son <strong>casos de estudio completos</strong> donde se vea tu pensamiento: el reto del cliente, las rutas de moodboard descartadas con criterio, la hoja de estilo, el montaje tipográfico en Figma y el resultado real publicado y optimizado.
          </p>
          <p>
            Documentar el <strong>antes y después</strong> de tu intervención humana —cómo pasaste de un borrador inicial a un sistema coherente con Design Tokens, microcopy propio y archivos editables— demuestra que dominas el oficio más allá de las modas de turno. Completa tu portafolio con cuatro a seis proyectos redondos y apóyate en un stack ágil de tres o cuatro herramientas que conozcas a fondo.
          </p>
          <InteractiveChecklistCard
            storageKey="ia-para-creativos:portafolio-caso-estudio"
            title="Checklist de caso de estudio para tu portafolio híbrido"
            subtitle="Convierte cada proyecto en una demostración clara de dirección de arte y criterio profesional."
            accentColor="violet"
            items={[
              {
                id: "port-brief",
                label: "1. Reto real, público objetivo y restricciones de canal bien explicados",
                detail: "Resume en 3 líneas qué problema resolvía la campaña o producto y en qué formatos debía vivir.",
                tag: "Contexto"
              },
              {
                id: "port-exploracion",
                label: "2. Moodboard comparativo y explicación breve de por qué elegiste esa ruta",
                detail: "Mostrar qué descartaste y por qué evidencia criterio estratégico frente a la generación al azar.",
                tag: "Dirección"
              },
              {
                id: "port-oficio",
                label: "3. Captura del antes/después: edición manual, tipografía y Design Tokens",
                detail: "Enseña capas de Photoshop, componentes en Figma, contraste WCAG y piezas multicanal (16:9, 4:5 y 9:16).",
                tag: "Oficio"
              },
              {
                id: "port-impacto",
                label: "4. Resultado final en contexto real e impacto medido",
                detail: "Presenta el proyecto montado en web o móvil con métricas reales (velocidad WebP, CTR o ahorro de producción).",
                tag: "Resultado"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Llenar tu portafolio con 40 imágenes sueltas sin problema ni contexto"
            mythLabel="Error frecuente"
            myth="Subir una galería interminable de experimentos visuales desconectados sin explicar para qué sirven ni mostrar tipografía ni producto real."
            consequence="No demuestra si sabes resolver un encargo comercial, trabajar en equipo ni entregar archivos editables a tiempo."
            evidenceLabel="Práctica recomendada"
            evidence="Selecciona 4 a 6 casos completos que recorran brief, hoja de estilo, montaje editorial/UI, limpieza manual y resultado optimizado."
            explanation="El criterio editorial y de producción es lo que distingue a un diseñador profesional de un simple operador de prompts."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Escoge una de las 6 plantillas de proyecto siguientes y arma esta semana un caso de estudio completo de principio a fin.",
              "Guarda capturas de tu borrador inicial, tu hoja de estilo y tu montaje final en Figma para documentar el proceso en tu portafolio."
            ]}
            solutionText={`Plan de 1 tarde para crear tu primer caso de estudio:\n1. Usa el Proyecto 1 (Portada editorial con zona tipográfica) + Proyecto 2 (Sistema de Design Tokens accesibles).\n2. Extiéndelo al Proyecto 4 (Kit multicanal 16:9, 4:5 y 9:16) y publica las 4 pantallas explicando tus decisiones de luz, paleta y contraste.`}
            solutionExplanation="Un solo proyecto completo y bien documentado abre más puertas laborales que cincuenta pruebas aisladas."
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

          {/* 6 PROYECTOS / PLANTILLAS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 6 Proyectos y Plantillas Prácticas de Diseño con IA
          </h2>
          <p>
            Copia y adapta estos seis modelos de dirección de arte, sistemas de diseño y producción en tus propios proyectos reales o en tu portafolio híbrido.
          </p>

          <EditorialTemplateCard
            title="1. Portada editorial limpia con zona de lectura tipográfica"
            category="Nivel: Principiante"
            accentColor="violet"
            template={`BRIEF Y PROMPT DIRECTOR DE ARTE — PORTADA EDITORIAL (16:9)

• Formato: Horizontal 16:9 (Web Hero / OpenGraph 1200×630 px)
• Sujeto: Lámpara minimalista de latón cepillado y libreta abierta sobre escritorio de madera oscura a la derecha del encuadre.
• Composición: Dos tercios izquierdos ocupados por muro liso mate en azul pizarra profundo reservado para titular blanco.
• Iluminación: Luz cálida direccional suave concentrada únicamente sobre la mesa derecha.
• Acabado: Fotografía editorial limpia con lente 50 mm f/2.8, grano fino natural, sin texto generado ni marcas de agua.`}
            usageTip="Monta después el titular H1 y el botón en Figma o HTML sobre la zona izquierda lisa verificando contraste ≥ 7:1."
          />

          <EditorialTemplateCard
            title="2. Sistema de Design Tokens accesibles (paleta y tipografía)"
            category="Nivel: Principiante"
            accentColor="violet"
            template={`SISTEMA DE DESIGN TOKENS — GUÍA DE MARCA EDITORIAL

• Paleta verificada WCAG AA (≥ 4.5:1):
  - bg (lienzo general): #faf8f5 (crema cálido)
  - surface (tarjetas): #ffffff (blanco puro)
  - ink (texto principal): #0f172a (pizarra oscuro)
  - ink-muted (apoyo): #475569 (pizarra medio)
  - accent (acción principal): #6d28d9 (violeta intenso, texto blanco)

• Tipografía emparejada:
  - Titulares (H1–H3): Outfit (Bold / Black, tracking ajustado)
  - Lectura (párrafos y UI): Inter (Regular / Medium, interlineado 1.65)

• Espaciado y radios:
  - Radio tarjetas: 20 px  |  Radio botones: 12 px  |  Borde sutil: #e2e8f0`}
            usageTip="Copia estos valores directamente en la colección de Variables de Figma y compártelos con desarrollo para evitar desviaciones visuales."
          />

          <EditorialTemplateCard
            title="3. Serie consistente de 4 ilustraciones de onboarding"
            category="Nivel: Intermedio"
            accentColor="violet"
            template={`SERIE DE ONBOARDING — DESCRIPTOR DE ESTILO INVARIANTE

Estilo fijo para las 4 pantallas:
«Ilustración editorial plana en 3 colores (verde salvia, arena cálida y grafito oscuro), trazo fino constante de grosor uniforme, fondo blanco limpio sin sombras duras ni texto.»

Variantes de escena (añadir tras el estilo fijo):
1. Bienvenida: Persona ordenando tres carpetas geométricas limpias sobre un escritorio.
2. Metas: Gráfica ascendente sencilla acompañada de una planta de interior minimalista.
3. Colaboración: Dos manos compartiendo una tarjeta de tarea sobre mesa despejada.
4. Confirmación: Sobre limpio enviándose con trazo curvo suave sobre fondo arena.`}
            usageTip="Usa la primera ilustración aprobada como Style Reference para generar las escenas 2, 3 y 4 con exactamente el mismo peso de línea."
          />

          <EditorialTemplateCard
            title="4. Kit multicanal de campaña (16:9, 4:5 y 9:16 con safe areas)"
            category="Nivel: Intermedio"
            accentColor="violet"
            template={`HOJA DE SALIDAS MULTICANAL — CAMPAÑA [NOMBRE]

1. Banner Web / OpenGraph (campana_hero.webp):
   - Proporción: 16:9 (1600×900 px) | Foco visual: tercio derecho | Aire izquierdo para titular y CTA.
2. Post Feed / Carrusel (campana_feed.webp):
   - Proporción: 4:5 (1080×1350 px) | Foco visual: centro equilibrado | Margen limpio superior.
3. Portada Story / Reel (campana_story.webp):
   - Proporción: 9:16 (1080×1920 px) | Foco visual: franja central (60 %) | Safe areas libres del 20 % arriba y abajo.

Control común: misma paleta de 3 tonos, mismo ajuste de color final y peso ≤ 220 KB en WebP.`}
            usageTip="Entrega siempre el kit completo en una sola carpeta ordenada con nombres consistentes: los clientes valoran muchísimo recibir cada formato listo para subir."
          />

          <EditorialTemplateCard
            title="5. Librería de microcopy UX para flujo de compra o registro"
            category="Nivel: Intermedio"
            accentColor="violet"
            template={`LIBRERÍA DE MICROCOPY UX — VOZ CLARA Y ACCIONABLE

• Botón CTA principal:
  «Confirmar y pagar USD 29» (especifica acción + importe exacto).
• Estado vacío de carrito:
  «Tu carrito aún está vacío. Explora nuestras guías prácticas para empezar.» + Botón: «Ver guías».
• Error de tarjeta rechazada:
  «Tu banco rechazó el cargo. Comprueba el límite de compras online o prueba otra tarjeta.»
• Confirmación tras envío:
  «Listo: enviamos tu recibo y enlace de acceso a [correo]. Revisa también Promociones si no llega en 2 minutos.»

Regla de voz: frases ≤ 18 palabras, verbos concretos, cero culpa al usuario y cero signos de exclamación dobles.`}
            usageTip="Reemplaza todo «Lorem ipsum» en tus prototipos de Figma con estas piezas para detectar antes si algún botón o aviso se desborda en móvil."
          />

          <EditorialTemplateCard
            title="6. Hoja de control y QA por lotes para portadas de blog en WebP"
            category="Nivel: Intermedio-Avanzado"
            accentColor="violet"
            template={`HOJA DE PRODUCCIÓN Y QA POR LOTES (PORTADAS CMS)

Especificación obligatoria por cada portada aprobada:
[ ] Proporción exacta: 16:9 (1200×630 px o 1600×900 px)
[ ] Formato final: WebP o AVIF (calidad 80–84)
[ ] Peso final en disco: ≤ 220 KB
[ ] Inspección al 100 % de zoom: cero manos rotas, cero texto inventado en el fondo
[ ] Coherencia de lote: paleta y temperatura de color alineadas en vista de cuadrícula
[ ] Accesibilidad: texto alternativo (alt) descriptivo de ≥ 15 caracteres redactado por artículo

Nomenclatura limpia: [slug-del-articulo].webp (todo minúsculas, sin tildes ni espacios).`}
            usageTip="Aplica esta ficha al publicar series de artículos o fichas de catálogo: asegura consistencia editorial y velocidad de carga rápida en todo el sitio."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario Creativo de IA y Diseño (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="violet" />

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

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="2026-12-07" />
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
