import Link from 'next/link';
import Image from 'next/image';
import {
  Briefcase, ChevronLeft, BookOpen, Award, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Rocket, ExternalLink, Compass, Users, MessageSquare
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
  title: "Marca Personal y Visibilidad Profesional desde Cero: Portafolio y Networking (2026)",
  description: "Construye autoridad profesional verificable en 15 capítulos: posicionamiento, pruebas de trabajo (Proof of Work), estudios de caso con impacto medible, LinkedIn estratégico, networking sin incomodidad, reputación frente a IA y 6 plantillas accionables.",
  openGraph: {
    title: "Marca Personal y Visibilidad Profesional desde Cero: Portafolio y Networking (2026)",
    description: "Curso en 4 niveles para pasar de currículum genérico a portafolio demostrable que atrae entrevistas, clientes y mejores proyectos profesionales.",
    url: "https://aldiadetodo.com/guias/marca-personal-carrera",
    type: "article",
    images: [{ url: '/images/guias/marca-personal.png' }]
  },
  alternates: { canonical: '/guias/marca-personal-carrera' },
};

const chapters = [
  { id: "01", label: "Qué es realmente marca personal: reputación verificable más allá del ego", href: "#marca-reputacion" },
  { id: "02", label: "Definir tu intersección profesional y público objetivo concreto", href: "#posicionamiento-claro" },
  { id: "03", label: "Propuesta de valor en una sola frase clara sin palabras vacías", href: "#propuesta-valor" },
  { id: "04", label: "Pruebas de trabajo (Proof of Work) frente al currículum pasivo", href: "#proof-of-work" },
  { id: "05", label: "Documentar proyectos con el método Problema → Acción → Impacto", href: "#estudios-de-caso" },
  { id: "06", label: "Diseñar un portafolio mínimo en web propia o GitHub sin complicarse", href: "#portafolio-minimo" },
  { id: "07", label: "Optimizar LinkedIn para búsquedas reales de reclutadores y clientes", href: "#linkedin-busquedas" },
  { id: "08", label: "Compartir aprendizajes de trabajo real sin sonar repetitivo ni artificial", href: "#contenido-con-sustancia" },
  { id: "09", label: "Networking genuino basado en aportar contexto antes de pedir favores", href: "#networking-genuino" },
  { id: "10", label: "Mensajes fríos bien estructurados que sí reciben respuesta humana", href: "#mensajes-frios" },
  { id: "11", label: "Testimonios, recomendaciones específicas y prueba social real", href: "#prueba-social" },
  { id: "12", label: "Diferenciarte frente a textos genéricos generados en masa por IA", href: "#criterio-sobre-ia" },
  { id: "13", label: "Charlas breves, boletines o comunidad: escalar visibilidad a ritmo sostenible", href: "#canales-propios" },
  { id: "14", label: "Negociar mejores roles, proyectos y tarifas desde posición de autoridad", href: "#autoridad-negociacion" },
  { id: "15", label: "Sistema semanal de 90 minutos para mantener tu carrera siempre visible", href: "#sistema-semanal" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Posicionamiento y Pruebas de Trabajo",
    subtitle: "Reputación real, nicho, propuesta de valor y casos con impacto verificable",
    chapters: [
      { id: "mar-01", num: "01", label: "Reputación verificable", href: "#marca-reputacion" },
      { id: "mar-02", num: "02", label: "Intersección y público", href: "#posicionamiento-claro" },
      { id: "mar-03", num: "03", label: "Propuesta en 1 frase", href: "#propuesta-valor" },
      { id: "mar-04", num: "04", label: "Proof of Work real", href: "#proof-of-work" },
      { id: "mar-05", num: "05", label: "Casos Problema-Impacto", href: "#estudios-de-caso" },
    ],
  },
  {
    levelNumber: 2,
    title: "Portafolio, LinkedIn y Conexiones",
    subtitle: "Vitrina mínima, SEO en perfiles, publicaciones útiles y mensajes en frío",
    chapters: [
      { id: "mar-06", num: "06", label: "Portafolio web / GitHub", href: "#portafolio-minimo" },
      { id: "mar-07", num: "07", label: "LinkedIn orientable", href: "#linkedin-busquedas" },
      { id: "mar-08", num: "08", label: "Publicar lo aprendido", href: "#contenido-con-sustancia" },
      { id: "mar-09", num: "09", label: "Networking sin incomodidad", href: "#networking-genuino" },
      { id: "mar-10", num: "10", label: "Mensajes breves efectivos", href: "#mensajes-frios" },
    ],
  },
  {
    levelNumber: 3,
    title: "Confianza y Diferenciación",
    subtitle: "Prueba social específica, voz humana frente a IA, charlas y palanca salarial",
    chapters: [
      { id: "mar-11", num: "11", label: "Recomendaciones con datos", href: "#prueba-social" },
      { id: "mar-12", num: "12", label: "Criterio frente a ruido IA", href: "#criterio-sobre-ia" },
      { id: "mar-13", num: "13", label: "Charlas y activos propios", href: "#canales-propios" },
      { id: "mar-14", num: "14", label: "Palanca al negociar", href: "#autoridad-negociacion" },
    ],
  },
  {
    levelNumber: 4,
    title: "Cadencia Profesional",
    subtitle: "Ritual de 90 minutos semanales y 6 plantillas listas para personalizar",
    chapters: [
      { id: "mar-15", num: "15", label: "Ritual de 90 minutos", href: "#sistema-semanal" },
    ],
  },
];

const glossaryTerms = [
  { term: "Marca Personal", definition: "Lo que profesionales de tu sector dicen y recuerdan de tu criterio cuando resuelven un problema específico.", example: "Reconocimiento por entregas fiables en datos" },
  { term: "Posicionamiento", definition: "Elección deliberada de para qué tipo de problema y audiencia deseas ser la primera referencia mental.", example: "Automatización operativa para pymes SaaS" },
  { term: "Propuesta de Valor", definition: "Declaración directa de a quién ayudas, qué obstáculo resuelves y cómo mejoras su resultado.", example: "Titular claro sin adjetivos vacíos" },
  { term: "Proof of Work", definition: "Evidencia pública inspeccionable de lo que sabes hacer: repositorios, casos reales, demos o auditorías.", example: "Enlace vivo + métricas antes/después" },
  { term: "Estudio de Caso", definition: "Relato técnico compacto que conecta contexto inicial, decisiones difíciles tomadas y resultado final medible.", example: "De 40s de carga a 1.2s con caché" },
  { term: "Método STAR / PAI", definition: "Estructura narrativa Problema → Acción → Impacto para contar logros sin inflar responsabilidades.", example: "Redujo errores de facturación en 35 %" },
  { term: "Learn in Public", definition: "Estrategia de compartir notas honestas, errores depurados y aprendizajes mientras construyes proyectos reales.", example: "Hilo técnico explicando un bug resuelto" },
  { term: "Curación", definition: "Seleccionar, sintetizar y comentar con criterio propio los mejores hallazgos dentro de un océano de información.", example: "Comparativa de 3 herramientas probadas" },
  { term: "Serendipia Asistida", definition: "Aumentar la probabilidad de que lleguen ofertas y socios adecuados publicando artefactos útiles accesibles por búsqueda.", example: "Recruiter te contacta por artículo técnico" },
  { term: "SEO de Perfil", definition: "Incluir en titular, extracto y experiencia las palabras clave exactas por las que buscan quienes contratan.", example: "Backend Node.js | PostgreSQL | APIs" },
  { term: "Warm Intro", definition: "Presentación realizada por un contacto mutuo que ya confía en ti, elevando enormemente la tasa de respuesta.", example: "Recomendación directa entre colegas" },
  { term: "Cold Outreach", definition: "Primer contacto escrito hacia alguien desconocido basado en investigación previa y mensaje breve de alto valor.", example: "Nota de 4 líneas comentando su lanzamiento" },
  { term: "Give First", definition: "Acercamiento relacional donde aportas un recurso, hallazgo o contacto útil antes de esperar nada a cambio.", example: "Reportar enlace roto con solución lista" },
  { term: "Activo Propio", definition: "Espacio que controlas fuera de algoritmos sociales cambiantes, como dominio web personal o lista de correo.", example: "tudominio.com + newsletter quincenal" },
  { term: "Prueba Social Específica", definition: "Testimonio concreto de exjefe o cliente detallando el reto superado en lugar de elogios genéricos.", example: "'Rediseñó checkout subiendo conversión +14 %'" },
  { term: "Asimetría de Oportunidades", definition: "Desequilibrio positivo donde una pieza trabajada una sola vez sigue generando invitaciones y contactos meses después.", example: "Guía evergreen enlazada en comunidad" },
  { term: "Voz Editorial Propia", definition: "Postura honesta, ejemplos de primera mano y criterio propio imposibles de imitar mediante texto genérico automático.", example: "Contar qué falló en producción y por qué" },
  { term: "Auditoría Trimestral", definition: "Revisión cada 90 días para retirar proyectos caducados y destacar tus dos logros más recientes y relevantes.", example: "Actualizar bio y casos fijados" },
];

const faqs = [
  {
    q: "¿Necesito hacer videos diarios o convertirme en influencer para tener marca personal?",
    a: "En absoluto. Para la inmensa mayoría de profesiones técnicas, financieras o de gestión basta un perfil claro, 3 estudios de caso muy bien documentados y una presencia quincenal honesta compartiendo aprendizajes concretos de tu trabajo real."
  },
  {
    q: "¿Por qué está perdiendo efectividad enviar el mismo CV PDF genérico a cien ofertas?",
    a: "Porque decenas de candidatos aplican en minutos asistidos por herramientas automáticas diciendo casi exactamente lo mismo. Cuando tu postulación enlaza una prueba verificable de trabajo (demo, caso documentado, auditoría corta), reduces la incertidumbre del evaluador desde el primer minuto."
  },
  {
    q: "¿Qué publico en mi portafolio si por confidencialidad (NDA) no puedo enseñar proyectos internos de mi empresa?",
    a: "Puedes describir el problema de forma anónima centrándote en arquitectura, proceso mental y porcentajes de mejora sin mostrar datos sensibles, o crear 2 proyectos paralelos demostrativos propios usando datos públicos o ficticios que prueben exactamente esa competencia."
  },
  {
    q: "¿Cuántos proyectos debería destacar en la página principal de mi portafolio?",
    a: "Menos es más: entre 3 y 4 estudios de caso profundos ordenados por relevancia hacia el rol que buscas ahora. Quitar experimentos escolares antiguos eleva al instante la percepción de madurez profesional."
  },
  {
    q: "¿Cómo hago networking si soy introvertido y me incomodan los eventos masivos?",
    a: "Cambia la cantidad por profundidad escrita y conversaciones uno a uno: comenta con criterio una publicación de alguien que admiras, envía notas breves comentando un trabajo suyo o participa en comunidades nicho respondiendo dudas concretas."
  },
  {
    q: "¿En LinkedIn conviene escribir primero en primera persona sobre logros o usar estilo currículo?",
    a: "En el titular prioriza palabras clave claras del rol + especialidad para salir en búsquedas; en la sección 'Acerca de' combina un párrafo humano directo con tus 3 logros cuantificados más sólidos."
  },
  {
    q: "¿Qué ocurre si hoy en 2026 uso IA para redactar todas mis publicaciones y mensajes?",
    a: "Se nota de inmediato por adjetivos inflados, estructura simétrica repetitiva y falta de cicatrices de experiencia real. Úsala si quieres para ordenar tus ideas o pulir ortografía, pero deja tus anécdotas reales, opiniones concretas y decisiones difíciles."
  },
  {
    q: "¿Cuándo empieza a dar frutos construir visibilidad profesional?",
    a: "Los primeros contactos relevantes suelen aparecer entre los 3 y 6 meses de mantener activo un portafolio ordenado y participar de forma genuina en tu industria; su mayor valor se acumula después del primer año cuando ya no empiezas desde cero en cada búsqueda."
  }
];

export default function GuiaMarcaPersonalCarrera() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Marca Personal y Visibilidad Profesional desde Cero: Portafolio y Networking (2026)',
    description: 'Manual completo de 15 capítulos para construir marca personal creíble, documentar estudios de caso verificables y tejer red de contactos profesionales.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/marca-personal-carrera',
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
              <Briefcase className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Marca Personal y Carrera desde Cero: <span className="text-violet-600">Portafolio y Networking</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Deja de competir como una línea más en un PDF genérico: aprende en 15 capítulos a construir pruebas de trabajo verificables, posicionamiento nítido y conexiones reales sin postureo.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Award className="w-4 h-4 text-violet-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Compass className="w-4 h-4 text-violet-600" /> Proof of Work + Casos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Users className="w-4 h-4 text-violet-600" /> 6 plantillas + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-violet-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Marca Personal y Visibilidad Profesional desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/marca-personal.png" alt="Escritorio moderno profesional mostrando cuaderno de ideas, portafolio visual y herramientas creativas" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-violet-500 pl-6 bg-violet-50/70 py-6 rounded-r-3xl pr-6">
            Tu marca personal no se fabrica inventando frases inspiradoras en redes; nace de resolver problemas concretos, documentar con honestidad cómo piensas y hacer visible tu trabajo para quien necesita exactamente ese criterio.
          </p>

          <GuideProgressIndex guideSlug="marca-personal-carrera" levels={levels} accentColor="violet" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Posicionamiento y Pruebas de Trabajo</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: qué compran quienes contratan, propuesta clara y narrativa de casos.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="marca-reputacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Award className="w-8 h-8 text-violet-600 shrink-0" /> 1. Qué es realmente marca personal: reputación verificable más allá del ego
          </h2>
          <p>
            <strong>Introducción:</strong> Tu reputación ya existe, trabajes en ella o no: la diferencia es si la dejas oculta dentro de carpetas privadas de oficina o la traduces en piezas comprensibles fuera de tu empresa actual.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Dimensión</th>
                  <th className="px-4 py-3 font-bold">Autopromoción ruidosa</th>
                  <th className="px-4 py-3 font-bold">Autoridad verificable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Base del discurso</td>
                  <td className="px-4 py-3 text-slate-700">Frases motivacionales y etiquetas autoproclamadas</td>
                  <td className="px-4 py-3 text-slate-600">Proyectos reales, análisis propios y resultados medibles</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Efecto en reclutador</td>
                  <td className="px-4 py-3 text-slate-700">Desconfianza o indiferencia rápida</td>
                  <td className="px-4 py-3 text-slate-600">Reduce percepción de riesgo al contratarte</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cadencia requerida</td>
                  <td className="px-4 py-3 text-slate-700">Publicar cada día para no desaparecer</td>
                  <td className="px-4 py-3 text-slate-600">Activos duraderos + presencia selectiva sostenible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Ecuación básica de confianza profesional:
// Visibilidad = (Competencia Demostrada × Claridad de Mensaje) + Coherencia en el Tiempo`}
            language="text"
            title="ecuacion_visibilidad.txt"
          />
          <CodeBlock
            code={`// Test del pasillo: cuando alguien pregunta "¿Conoces a alguien bueno para X?",
// tu meta es que dos antiguos colegas mencionen tu nombre sin dudar.`}
            language="text"
            title="prueba_reputacion.txt"
          />
          <MistakeCard
            title="Esperar a ser despedido o querer cambiar de empleo para empezar a abrir perfil y proyectos"
            language="text"
            wrongCode={`Acordarse del portafolio y contactos el lunes siguiente tras quedarse sin proyecto`}
            errorText="La prisa se nota y construir confianza toma meses, no un fin de semana."
            fixedCode={`// Documenta hoy mientras trabajas en activo tus mejores hallazgos y contactos`}
            explanation="Construir reputación con tranquilidad da poder real de elección."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={["Pregunta a dos personas de confianza con las que trabajaste el último año qué es lo primero que les viene a la cabeza sobre tu forma de trabajar."]}
            solutionCode={`// Sus respuestas suelen revelar tus puntos fuertes reales mucho mejor que cualquier test genérico.`}
            language="text"
            solutionExplanation="Contrastar percepción externa frente a autoimagen alinea tu narrativa."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-01" accentColor="violet" objective="Entiendes la marca personal como evidencia pública de criterio y fiabilidad." />

          {/* CAP 2 */}
          <h2 id="posicionamiento-claro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-violet-600 shrink-0" /> 2. Definir tu intersección profesional y público objetivo concreto
          </h2>
          <p>
            <strong>Introducción:</strong> Quien dice hacer "de todo un poco para cualquier cliente" resulta invisible cuando alguien busca un perfil clave. Combinar dos habilidades complementarias con un tipo de problema o industria específica te saca al instante de la guerra de precios.
          </p>
          <CodeBlock
            code={`// Ejemplo de intersección poderosa frente a perfil genérico:
// Genérico: "Diseñador UX/UI y Frontend"
// Posicionado: "Diseño y optimización de flujos checkout para SaaS B2B y suscripciones"`}
            language="text"
            title="ejemplo_interseccion.txt"
          />
          <CodeBlock
            code={`// Tres preguntas filtro para acotar posicionamiento:
// 1. ¿Qué problemas disfrutas o resuelves más rápido que la media?
// 2. ¿Quién sufre ese problema con suficiente presupuesto o urgencia?
// 3. ¿Qué prueba física de ese problema ya resolviste antes?`}
            language="text"
            title="filtro_posicionamiento.txt"
          />
          <MistakeCard
            title="Copiar exactamente el titular y tono del profesional más famoso del sector"
            language="text"
            wrongCode={`Replicar frases hechas en primera línea perdiendo tu contexto auténtico`}
            errorText="Compites en desventaja intentando sonar igual a quien ya lleva ventaja en ese nicho."
            fixedCode={`// Apóyate en tu combinación única previa (ej. finanzas + Python, docencia + producto)`}
            explanation="Tu mezcla de experiencias anteriores es precisamente tu ventaja imposible de clonar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={["Escribe en dos líneas la intersección entre tu habilidad técnica principal y el sector o tipo de proyecto donde más aportas."]}
            solutionCode={`// Ej: "Especialista en automatización operativa con n8n y APIs para equipos de operaciones en logística."`}
            language="text"
            solutionExplanation="Una especialización clara no te impide aceptar otros proyectos, pero sí dispara tus menciones."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-02" accentColor="violet" objective="Acotas un posicionamiento claro combinando habilidades e industria." />

          {/* CAP 3 */}
          <h2 id="propuesta-valor" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-violet-600 shrink-0" /> 3. Propuesta de valor en una sola frase clara sin palabras vacías
          </h2>
          <p>
            <strong>Introducción:</strong> Tienes cinco segundos desde que alguien abre tu web o perfil para responder dos dudas humanas: qué haces y si puedes resolver su necesidad actual. Elimina clichés vacíos como "apasionado innovador disruptivo 360" y escribe en lenguaje llano.
          </p>
          <CodeBlock
            code={`// Plantilla directa que siempre funciona:
// "Ayudo a [tipo de equipo/cliente] a [lograr resultado tangible] mediante [mecanismo/especialidad], sin [fricción habitual]."`}
            language="text"
            title="plantilla_propuesta.txt"
          />
          <CodeBlock
            code={`// Comparación real:
// ANTES: "Consultor apasionado por la transformación digital integral."
// DESPUÉS: "Ayudo a pymes industriales a automatizar reportes financieros diarios conectando su ERP con paneles claros."`}
            language="text"
            title="antes_despues_bio.txt"
          />
          <MistakeCard
            title="Llenar la cabecera de LinkedIn de adjetivos subjetivos sin ningún sustantivo de oficio"
            language="text"
            wrongCode={`"Líder visionario | Pensador estratégico | Creador de valor"`}
            errorText="Ningún director de contratación escribe 'visionario' en el buscador de candidatos."
            fixedCode={`// Pon el rol claro al principio: "Product Analyst SQL & Looker | Fintech & Retención"`}
            explanation="La claridad vence siempre a la grandilocuencia."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={["Redacta tu propia cabecera con la fórmula 'Ayudo a X a Y mediante Z' en menos de 180 caracteres."]}
            solutionCode={`// Comprueba leyendo en voz alta si una persona ajena a tu oficina entiende exactamente a qué te dedicas.`}
            language="text"
            solutionExplanation="Si requiere explicar tres siglas raras, simplifica primero."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-03" accentColor="violet" objective="Comunicas tu valor en lenguaje concreto, comprensible y buscable." />

          {/* CAP 4 */}
          <h2 id="proof-of-work" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 4. Pruebas de trabajo (Proof of Work) frente al currículum pasivo
          </h2>
          <p>
            <strong>Introducción:</strong> Decir "nivel avanzado de SQL" en un listado de viñetas no demuestra nada; mostrar un repositorio o artículo donde optimizaste una consulta lenta de 9 segundos a 40 milisegundos explicando los índices elegidos cierra la duda al instante.
          </p>
          <CodeBlock
            code={`// Formatos válidos de Prueba de Trabajo según perfil:
// - Tecnología: repositorio bien documentado + demo viva + diagrama de decisiones
// - Producto / Negocio: teardown analizando flujo real de alta con mejoras justificadas
// - Finanzas / Ops: plantilla auditable limpia o estudio de caso con metodología`}
            language="text"
            title="tipos_proof_of_work.txt"
          />
          <CodeBlock
            code={`// Qué busca ver un evaluador en tu prueba de trabajo:
// 1) ¿Entendió las restricciones reales del problema?
// 2) ¿Justificó qué sacrificó al elegir su solución (trade-offs)?
// 3) ¿El acabado está limpio y ordenado sin errores descuidados?`}
            language="text"
            title="ojos_evaluador.txt"
          />
          <MistakeCard
            title="Listar 25 logos de herramientas aprendidas un fin de semana como experiencia real"
            language="text"
            wrongCode={`"Skills: Python, Rust, Docker, Kubernetes, Figma, SEO, SAP, Excel, C++"`}
            errorText="Diluye credibilidad sobre tus verdaderas fortalezas principales."
            fixedCode={`// Destaca tus 4-5 competencias centrales acompañadas de enlaces a proyectos ejecutados`}
            explanation="Una sola prueba sólida vale más que treinta insignias sueltas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={["Piensa en una pieza que puedas publicar este mes sin permiso de terceros (una auditoría breve, demo o caso de estudio propio)."]}
            solutionCode={`// Ejemplo: tomar una página pública lenta o formulario confuso y documentar en 1 página qué 3 cambios técnicos/UX propondrías.`}
            language="text"
            solutionExplanation="Las propuestas proactivas muestran criterio antes de entrar siquiera a entrevista."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-04" accentColor="violet" objective="Respaldas tus afirmaciones con artefactos verificables de trabajo real." />

          {/* CAP 5 */}
          <h2 id="estudios-de-caso" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 5. Documentar proyectos con el método Problema → Acción → Impacto
          </h2>
          <p>
            <strong>Introducción:</strong> Un estudio de caso bien escrito no aburre con cuarenta párrafos técnicos innecesarios: resume en tres bloques qué problema dolía, qué decisiones específicas tomaste tú y qué cambió después en tiempo, dinero, errores o satisfacción de usuario.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Viñeta débil (solo tarea)</th>
                  <th className="px-4 py-3 font-bold">Versión PAI (con impacto medible)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 text-slate-600">Encargado de reportes semanales</td>
                  <td className="px-4 py-3 font-bold text-slate-900">Automatizé extracción semanal ahorrando 5h y cero erratas manuales</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-slate-600">Atención a consultas de clientes</td>
                  <td className="px-4 py-3 font-bold text-slate-900">Reorganicé guías de ayuda bajando tickets repetidos un 42 % en Q3</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Estructura breve PAI (300 palabras):
// PROBLEMA: Soporte recibía 140 tickets semanales repetidos por errores en facturas manuales.
// ACCIÓN: Diseñé flujo automatizado con validación JSON previa y conciliación en PostgreSQL.
// IMPACTO: Baja del 68 % en tickets manuales y ahorro estimado de 11h semanales en administración.`}
            language="text"
            title="caso_pai.txt"
          />
          <CodeBlock
            code={`// Si no tienes métrica monetaria exacta, usa métricas operativas honestas:
// tiempo ahorrado, pasos eliminados, latencia reducida, tasa de errores evitados.`}
            language="text"
            title="metricas_honestas.txt"
          />
          <MistakeCard
            title="Describir solo tareas genéricas en lugar de explicar tu aporte e impacto concreto"
            language="text"
            wrongCode={`"Responsable de gestionar CRM y responder clientes todos los días"`}
            errorText="Suena exactamente igual a las otras 200 solicitudes del proceso."
            fixedCode={`"Reestructuré etiquetas y automatismos del CRM reduciendo el tiempo medio de primera respuesta de 6h a 45min"`}
            explanation="Las verbos de resultado anclados a números concretos permanecen en memoria."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={["Toma la experiencia más reciente de tu CV y reescribe dos viñetas usando la fórmula Verbo de Acción + Contexto + Métrica de Impacto."]}
            solutionCode={`// Ejemplo: "Estandaricé la plantilla de incorporación de cuentas nuevas reduciendo errores de alta en un 40 % durante el Q2."`}
            language="text"
            solutionExplanation="Aplica la misma limpieza tanto en LinkedIn como en tus casos de estudio."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Posicionamiento y Pruebas"
            question="¿Qué transforma un listado pasivo de tecnologías en un estudio de caso atractivo para quien contrata?"
            options={[
              "Explicar el problema real, las decisiones que tomaste tú (trade-offs) y el impacto medible obtenido",
              "Añadir la mayor cantidad posible de insignias coloridas y adjetivos inspiradores",
              "Ocultar completamente qué hiciste usando frases ambiguas",
              "Escribir una biografía de 4 páginas empezando por tus notas de secundaria"
            ]}
            correctIndex={0}
            explanation="El triángulo Problema → Acción → Impacto conecta tus habilidades técnicas con valor comprensible para negocio."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-05" accentColor="violet" objective="Narrar logros usando el marco claro Problema, Acción e Impacto." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Portafolio, LinkedIn y Conexiones</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: vitrina digital, perfil encontrable, publicaciones y contacto directo.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="portafolio-minimo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 6. Diseñar un portafolio mínimo en web propia o GitHub sin complicarse
          </h2>
          <p>
            <strong>Introducción:</strong> No pierdas cuatro meses perfeccionando animaciones 3D de un sitio personal antes de publicarlo. Una única página limpia (o un perfil de GitHub + Notion/web sencilla) con titular claro, 3 casos destacados y botón de contacto directo supera a un diseño complejo eternamente en construcción.
          </p>
          <CodeBlock
            code={`// Estructura mínima de una página personal de 1 pantalla efectiva:
// 1. Propuesta de valor + especialización en 2 líneas + foto natural reciente
// 2. Bloque de 3 casos destacados con Problema -> Impacto + enlace a detalle
// 3. Sección breve "Sobre cómo trabajo" + Email / LinkedIn visible arriba y abajo`}
            language="text"
            title="estructura_onepage.txt"
          />
          <CodeBlock
            code={`# En perfiles técnicos de GitHub: fija tus 4 mejores repositorios arriba y cuida cada README.md
# Incluye siempre: Qué resuelve + Captura/GIF breve + Arquitectura + Cómo ejecutarlo local`}
            language="bash"
            title="readme_portafolio.txt"
          />
          <MistakeCard
            title="Tener enlaces rotos, demos caídas o certificados sin proyecto real en la portada"
            language="text"
            wrongCode={`Botón "Ver Demo" apuntando a un servidor gratuito suspendido hace un año (Error 503)`}
            errorText="Un evaluador ocupado asume descuido técnico y cierra la pestaña en 4 segundos."
            fixedCode={`// Verifica tus enlaces trimestralmente y acompaña siempre capturas claras si el demo depende de API`}
            explanation="Tres enlaces vivos e impecables vencen a diez proyectos medio rotos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={["Abre tu perfil o web actual en modo incógnito de navegador móvil y comprueba en 15 segundos qué se entiende sin hacer scroll."]}
            solutionCode={`// Debe verse claramente tu nombre, a qué problema ayudas y acceso directo al primer proyecto o contacto.`}
            language="text"
            solutionExplanation="Casi la mitad de enlaces compartidos por chat se abren primero desde el móvil."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-06" accentColor="violet" objective="Publicas una vitrina limpia, rápida y verificable con tus 3 mejores casos." />

          {/* CAP 7 */}
          <h2 id="linkedin-busquedas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-violet-600 shrink-0" /> 7. Optimizar LinkedIn para búsquedas reales de reclutadores y clientes
          </h2>
          <p>
            <strong>Introducción:</strong> LinkedIn funciona ante todo como motor de búsqueda booleana: los equipos de selección filtran por título, habilidades exactas y ubicación/modalidad. Alinear tu titular, extracto y sección &apos;Destacado&apos; con términos reales multiplica impresiones pasivas.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Sección del perfil</th>
                  <th className="px-4 py-3 font-bold">Error frecuente</th>
                  <th className="px-4 py-3 font-bold">Optimización efectiva</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Titular (Headline)</td>
                  <td className="px-4 py-3 text-slate-700">Frases ambiguas sin rol claro</td>
                  <td className="px-4 py-3 text-slate-600">Rol buscado + especialidad + resultado concreto</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Destacado (Featured)</td>
                  <td className="px-4 py-3 text-slate-700">Vacío o solo diplomas viejos</td>
                  <td className="px-4 py-3 text-slate-600">2 estudios de caso reales + enlace a portafolio</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Experiencia</td>
                  <td className="px-4 py-3 text-slate-700">Lista pasiva de tareas copiadas</td>
                  <td className="px-4 py-3 text-slate-600">Viñetas Problema → Acción → Impacto medible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Orden de peso en búsquedas internas de perfiles:
// 1. Titular profesional (Headline) -> pon términos exactos de rol + stack/especialidad
// 2. Título del puesto más reciente y anterior
// 3. Sección Acerca de + Destacado (Featured con enlace directo a tus casos)`}
            language="text"
            title="seo_linkedin.txt"
          />
          <CodeBlock
            code={`// URL personalizada limpia (evita nombre-apellido-92837412b):
// linkedin.com/in/tu-nombre-especialidad -> queda profesional en firmas, CV y tarjetas`}
            language="text"
            title="url_limpia_perfil.txt"
          />
          <MistakeCard
            title="Dejar el apartado 'Destacado' (Featured) vacío teniendo proyectos o artículos propios"
            language="text"
            wrongCode={`Perfil sin enlaces visuales destacados al abrir la ficha`}
            errorText="Obligas al visitante a bajar tres pantallas buscando pruebas concretas."
            fixedCode={`// Fija ahí tus 2 estudios de caso clave o enlace al portafolio principal`}
            explanation="Es el escaparate con mayor visibilidad visual de todo tu perfil."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={["Revisa 5 ofertas reales del puesto que te interesa hoy y anota qué 6 palabras clave técnicas se repiten en casi todas."]}
            solutionCode={`// Asegúrate de que esas palabras aparezcan de forma natural en tu titular, extracto y experiencia si realmente las dominas.`}
            language="text"
            solutionExplanation="Hablar con el vocabulario real de la demanda facilita el cruce."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-07" accentColor="violet" objective="Optimizas tu perfil profesional para ser encontrado orgánicamente." />

          {/* CAP 8 */}
          <h2 id="contenido-con-sustancia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-violet-600 shrink-0" /> 8. Compartir aprendizajes de trabajo real sin sonar repetitivo ni artificial
          </h2>
          <p>
            <strong>Introducción:</strong> No intentes actuar como gurú sentando cátedra si estás aprendiendo un campo nuevo: adopta la postura de cronista que documenta con claridad qué probó esta semana, qué falló al principio y qué solución terminó funcionando.
          </p>
          <CodeBlock
            code={`// 3 formatos sostenibles que generan confianza real (sin inventar opiniones vacías):
// 1. "Esta semana resolvimos X problema reduciendo Y -> así quedó el esquema antes/después"
// 2. "Probé 3 formas distintas de hacer Z: cuándo conviene cada una"
// 3. "Error tonto que nos costó 2 horas ayer y la línea exacta para prevenirlo"`}
            language="text"
            title="formatos_learn_in_public.txt"
          />
          <CodeBlock
            code={`// Regla de oro editorial:
// Muestra siempre captura real, fragmento concreto o dato verificado; huye del humo abstracto.`}
            language="text"
            title="principio_sustancia.txt"
          />
          <MistakeCard
            title="Publicar resúmenes genéricos tipo decálogo reciclado sin haber trabajado el tema personalmente"
            language="text"
            wrongCode={`"10 claves para el éxito profesional (hilo imprescindible) 🚀🔥"`}
            errorText="Satura los feeds y te asocia con contenido superficial automatizado."
            fixedCode={`// Escribe menos veces, pero cuenta cosas verificadas en carne propia o en proyectos reales`}
            explanation="Una buena publicación honesta al mes construye más reputación que veinte listas vacías."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={["Escribe un borrador de 120 palabras sobre el último obstáculo técnico o de gestión que resolviste en los últimos 15 días."]}
            solutionCode={`// Incluye: qué parecía fallar -> cómo lo diagnosticaste -> qué cambió tras resolverlo.`}
            language="text"
            solutionExplanation="Tus tropiezos cotidianos son material de muchísimo valor para colegas en la misma situación."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-08" accentColor="violet" objective="Compartes aprendizaje útil y verificable sin postureo ni ritmo agotador." />

          {/* CAP 9 */}
          <h2 id="networking-genuino" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-violet-600 shrink-0" /> 9. Networking genuino basado en aportar contexto antes de pedir favores
          </h2>
          <p>
            <strong>Introducción:</strong> Hacer networking no consiste en repartir currículums como folletos ni enviar mensajes vacíos pidiendo trabajo en el primer saludo. Se basa en conversar con curiosidad genuina sobre problemas compartidos y ser útil antes de necesitar algo.
          </p>
          <CodeBlock
            code={`// 3 micro-acciones semanales para introvertidos que crean red real:
// 1. Dejar comentario técnico de valor (3-4 líneas) en un post de alguien de tu sector
// 2. Enviar una nota agradeciendo un recurso/guía contando qué aplicaste exactamente
// 3. Conectar a dos colegas que se beneficiarían mutuamente de conocerse`}
            language="text"
            title="networking_introvertidos.txt"
          />
          <CodeBlock
            code={`// Mantén viva tu agenda cercana:
// Saluda cada trimestre a 4-5 antiguos compañeros que respetas sin pedir absolutamente nada`}
            language="text"
            title="mantener_vinculos.txt"
          />
          <MistakeCard
            title="Conectar con desconocidos en LinkedIn y enviarles un bloque de venta de 4 párrafos al minuto siguiente"
            language="text"
            wrongCode={`"Gracias por aceptar. Somos líderes en soluciones... ¿agendamos llamada de 30 min?"`}
            errorText="Provoca rechazo instantáneo y bloqueos en la plataforma."
            fixedCode={`// Construye contexto primero; solo pide 15 minutos si existe motivo real y mutuo interés`}
            explanation="Las relaciones profesionales sólidas crecen a fuego lento desde respeto mutuo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={["Identifica a 3 excompañeros o colegas con los que hace tiempo no hablas pero valoras su criterio, y mándales una nota sincera sobre algo reciente."]}
            solutionCode={`// "Hola Marta, vi el lanzamiento de tu equipo la semana pasada, ¡enhorabuena por el enfoque en rendimiento! Un abrazo."`}
            language="text"
            solutionExplanation="Los lazos débiles reactivados con naturalidad suelen traer gran parte de las mejores vacantes."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-09" accentColor="violet" objective="Construyes red humana auténtica basada en ayuda previa y respeto." />

          {/* CAP 10 */}
          <h2 id="mensajes-frios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-violet-600 shrink-0" /> 10. Mensajes fríos bien estructurados que sí reciben respuesta humana
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando escribes directamente a un responsable de equipo o potencial cliente, tu mensaje compite contra sesenta correos diarios. Cuatro frases breves demostrando que investigaste su trabajo y aportando una mini muestra concreta abren puertas cerradas a portales genéricos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Elemento del mensaje</th>
                  <th className="px-4 py-3 font-bold">Contacto frío ignorado</th>
                  <th className="px-4 py-3 font-bold">Contacto frío que responde</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Apertura</td>
                  <td className="px-4 py-3 text-slate-700">&quot;Estimado señor, adjunto CV...&quot;</td>
                  <td className="px-4 py-3 text-slate-600">Referencia específica a su producto o publicación reciente</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Extensión</td>
                  <td className="px-4 py-3 text-slate-700">400 palabras hablando solo de ti</td>
                  <td className="px-4 py-3 text-slate-600">60 a 90 palabras con 1 enlace demostrable</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cierre</td>
                  <td className="px-4 py-3 text-slate-700">&quot;Agendemos 1 hora mañana&quot;</td>
                  <td className="px-4 py-3 text-slate-600">Salida amable sin presión dejando el recurso útil</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Aspecto del mensaje</th>
                  <th className="px-4 py-3 font-bold">Plantilla genérica masiva</th>
                  <th className="px-4 py-3 font-bold">Nota directa en 4 líneas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Apertura</td>
                  <td className="px-4 py-3 text-slate-600">&quot;Estimado equipo, adjunto CV...&quot;</td>
                  <td className="px-4 py-3 text-slate-700">Cita un reto concreto o artículo reciente suyo</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Evidencia</td>
                  <td className="px-4 py-3 text-slate-600">Lista extensa sin contexto</td>
                  <td className="px-4 py-3 text-slate-700">1 enlace directo a caso o muestra relevante</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Llamado final</td>
                  <td className="px-4 py-3 text-slate-600">Pide reunión larga sin motivo</td>
                  <td className="px-4 py-3 text-slate-700">Propuesta ligera de 10 minutos sin presión</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Estructura de 4 líneas (<= 90 palabras):
// 1. Gancho específico real ("Leí su nota sobre migración de datos en...")
// 2. Quién eres en 1 línea + 1 prueba medible relevante
// 3. Mini detalle útil gratuito o enlace directo a algo relevante para ellos
// 4. Salida sin presión ("Si algún día revisan este frente, encantado de charlar 10 min.")`}
            language="text"
            title="mensaje_frio_4_lineas.txt"
          />
          <CodeBlock
            code={`// Regla de respeto temporal: máximo 1 seguimiento amable a los 7 días; si no hay respuesta, cerrar con elegancia.`}
            language="text"
            title="regla_followup.txt"
          />
          <MistakeCard
            title="Mandar el clásico 'Hola, te dejo mi CV por si tienes alguna vacante disponible' en blanco"
            language="text"
            wrongCode={`"Hola, busco trabajo de lo que sea en tu empresa, adjunto archivo"`}
            errorText="Traslada al receptor todo el esfuerzo de adivinar dónde podrías encajar."
            fixedCode={`// Explica exactamente para qué problema de ese equipo concreto aportas solución`}
            explanation="Personalizar 3 minutos multiplica por cinco tus respuestas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={["Redacta un mensaje de máximo 80 palabras dirigido al líder de un equipo en el que te encantaría colaborar."]}
            solutionCode={`// Comprueba que menciona un detalle específico verificable de esa empresa y enlaza 1 prueba de trabajo relevante tuya.`}
            language="text"
            solutionExplanation="Brevedad y relevancia superan a cualquier carta formal de cinco párrafos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Visibilidad y Contactos"
            question="Al contactar en frío a un director de equipo que no te conoce, ¿qué elemento aumenta drásticamente la probabilidad de recibir respuesta?"
            options={[
              "Un mensaje breve (4 líneas) con un detalle específico que demuestra que leíste su trabajo y una prueba relevante tuya",
              "Un bloque de 6 párrafos copiando todo tu historial laboral",
              "Enviar el mismo mensaje automático todos los días hasta que responda",
              "Pedir directamente una reunión de 60 minutos en la primera frase sin explicar para qué"
            ]}
            correctIndex={0}
            explanation="Personalización genuina, brevedad y evidencia práctica respetan el tiempo del destinatario."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-10" accentColor="violet" objective="Escribes mensajes directos breves, respetuosos y con contexto." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Confianza y Diferenciación</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: prueba social, voz humana frente a ruido IA, activos propios y negociación.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="prueba-social" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-violet-600 shrink-0" /> 11. Testimonios, recomendaciones específicas y prueba social real
          </h2>
          <p>
            <strong>Introducción:</strong> Lo que tú afirmas sobre tu trabajo vale la mitad de lo que confirma un antiguo cliente o responsable técnico. Pedir recomendaciones en el momento exacto en que cierras con éxito una entrega facilita respuestas detalladas con hechos.
          </p>
          <CodeBlock
            code={`// Cómo pedir una recomendación útil sin poner en aprieto al colega:
// "Hola Carlos, qué satisfacción cerrar la migración sin incidencias. ¿Te importaría dejarme 3 líneas
// sobre cómo viviste trabajar juntos en el bloque de pagos y estabilidad? Me ayuda muchísimo."`}
            language="text"
            title="pedir_testimonio.txt"
          />
          <MistakeCard
            title="Acumular elogios genéricos tipo 'Gran persona y muy trabajador' sin mencionar proyectos"
            language="text"
            wrongCode={`"Muy simpático y puntual siempre" (sin explicar qué resolvió profesionalmente)`}
            errorText="Aporta calidez humana, pero cero confianza sobre habilidades complejas."
            fixedCode={`// Orienta suavemente al colega hacia el proyecto concreto donde colaboraron juntos`}
            explanation="Los testimonios anclados a entregables reales convencen a clientes y directores."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={["Elige 2 colaboraciones recientes cerradas con éxito y pide hoy una recomendación breve destacando el resultado alcanzado."]}
            solutionCode={`// Hacerlo dentro de las dos semanas siguientes al hito garantiza recuerdos frescos y mejor tasa de respuesta.`}
            language="text"
            solutionExplanation="Nunca esperes años después para solicitar referencias escritas."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-11" accentColor="violet" objective="Recoges prueba social específica centrada en entregables." />

          {/* CAP 12 */}
          <h2 id="criterio-sobre-ia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Award className="w-8 h-8 text-violet-600 shrink-0" /> 12. Diferenciarte frente a textos genéricos generados en masa por IA
          </h2>
          <p>
            <strong>Introducción:</strong> Cuando generar diez publicaciones pulidas toma cuatro segundos, la fluidez gramatical deja de diferenciar a nadie. Lo escaso y valioso hoy es tu <strong>criterio propio</strong>: qué descartaste, qué fallo viviste en producción, qué opinión fundamentada defiendes y qué ejemplo real traes de tu mesa de trabajo.
          </p>
          <CodeBlock
            code={`// Filtro rápido anti-cliché antes de publicar cualquier texto:
// - ¿Podría haberlo firmado cualquiera sin haber hecho el proyecto? -> Reescribe con ejemplos reales
// - ¿Tiene exceso de emojis de cohete y frases "en el panorama actual en constante evolución"? -> Elimínalo`}
            language="text"
            title="filtro_autenticidad.txt"
          />
          <MistakeCard
            title="Delegar tu voz personal completa a prompts automáticos que todos usan igual"
            language="text"
            wrongCode={`Copiar íntegros borradores robóticos con tono artificial entusiasta`}
            errorText="Destruye el único diferenciador humano que justifica contratarte por encima de una herramienta."
            fixedCode={`// Usa la IA si deseas corregir erratas o resumir notas, pero escribe desde tu vivencia y criterio`}
            explanation="La autenticidad imperfecta conecta muchísimo más que la perfección sintética."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={["Revisa tu última descripción profesional o publicación y marca si contiene frases cliché genéricas sustituibles por hechos concretos."]}
            solutionCode={`// Cambia frases generales ("buscamos la excelencia") por ejemplos ("revisamos los 120 endpoints antes del lanzamiento").`}
            language="text"
            solutionExplanation="Los detalles concretos son la huella dactilar de la experiencia real."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-12" accentColor="violet" objective="Proteges tu voz profesional aportando experiencia real frente al ruido sintético." />

          {/* CAP 13 */}
          <h2 id="canales-propios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 13. Charlas breves, boletines o comunidad: escalar visibilidad a ritmo sostenible
          </h2>
          <p>
            <strong>Introducción:</strong> Las plataformas sociales cambian su alcance cada temporada; conservar un blog técnico propio, un boletín ocasional o presentar charlas relámpago de 10 minutos en encuentros locales construye <strong>activos duraderos</strong> que siguen indexándose durante años.
          </p>
          <CodeBlock
            code={`// Escala natural sin agobios:
// Año 1: 3 casos en web propia + participación honesta en comunidades/LinkedIn
// Año 2: 2 artículos largos evergreen o 1 charla corta de 15 min compartiendo caso real`}
            language="text"
            title="activos_largo_plazo.txt"
          />
          <MistakeCard
            title="Abrir simultáneamente canal de YouTube, pódcast semanal, TikTok y boletín desde el día cero"
            language="text"
            wrongCode={`Prometer contenido semanal en cuatro redes mientras trabajas a tiempo completo`}
            errorText="Abandono casi garantizado antes de la sexta semana por agotamiento."
            fixedCode={`// Domina UN único canal de salida más tu web personal de archivo antes de sumar otro`}
            explanation="Consistencia moderada durante años vence a ráfagas intensas de un mes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={["Elige el único formato en el que te sientes más natural (texto largo, diagramas cortos, audio o demos de vídeo de 2 min) para tus próximos 6 meses."]}
            solutionCode={`// Mantener un formato cómodo reduce drásticamente el estrés y mejora tu estilo personal.`}
            language="text"
            solutionExplanation="Trabaja con tu temperamento natural en lugar de copiar estrategias ajenas."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-13" accentColor="violet" objective="Construyes activos duraderos propios en tu formato natural sin quemarte." />

          {/* CAP 14 */}
          <h2 id="autoridad-negociacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-violet-600 shrink-0" /> 14. Negociar mejores roles, proyectos y tarifas desde posición de autoridad
          </h2>
          <p>
            <strong>Introducción:</strong> El retorno económico real de tu visibilidad aparece en la mesa de negociación: cuando quien te entrevista ya leyó tus artículos o vio tus proyectos, entras como experto evaluado y no como un candidato intercambiable más negociando a la baja.
          </p>
          <CodeBlock
            code={`// Cambio de posición al negociar:
// Sin visibilidad -> Compites solo por tarifa horaria o banda baja
// Con prueba verificable + referencias -> Se conversa sobre alcance, impacto esperado y valor generado`}
            language="text"
            title="palanca_negociacion.txt"
          />
          <MistakeCard
            title="Aceptar siempre la primera cifra por miedo teniendo múltiples señales positivas de demanda"
            language="text"
            wrongCode={`Subestimar tu rango salarial aunque varias empresas te contactaron proactivamente`}
            errorText="Arrastras una base salarial baja durante años dentro de la organización."
            fixedCode={`// Investiga bandas del mercado y respalda tu expectativa con tus casos de impacto documentados`}
            explanation="La preparación con pruebas de impacto hace la conversación objetiva y serena."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={["Prepara una ficha corta con 3 logros tuyos cuantificados para llevarla como guion tranquilo en tu próxima revisión anual o proceso."]}
            solutionCode={`// Hablar sobre hechos documentados quita incomodidad emocional a negociar compensación.`}
            language="text"
            solutionExplanation="Conectar resultados con compensación beneficia a ambas partes."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Diferenciación"
            question="¿Qué convierte un activo digital (como un estudio de caso en tu web o charla grabada) en una inversión profesional superior a publicar frases sueltas diarias?"
            options={[
              "Que sigue demostrando tu criterio y atrayendo oportunidades mes tras mes fuera de algoritmos efímeros",
              "Que requiere estar conectado 4 horas cada noche respondiendo comentarios",
              "Que garantiza automáticamente el triple de sueldo al día siguiente sin entregar trabajo",
              "Que elimina por completo la necesidad de mantener buenas relaciones laborales"
            ]}
            correctIndex={0}
            explanation="Los activos profundos acumulan confianza compuesta con los meses sin depender de publicar todos los días."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-14" accentColor="violet" objective="Traduces autoridad visible en mejores condiciones y proyectos elegidos." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-violet-50 border border-violet-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-violet-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Cadencia Profesional</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15 + 6 plantillas listas para acelerar tu visibilidad esta semana.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="sistema-semanal" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 15. Sistema semanal de 90 minutos para mantener tu carrera siempre visible
          </h2>
          <p>
            <strong>Introducción:</strong> No necesitas sacrificar tus tardes ni fines de semana. Un único bloque de 90 minutos los viernes —por ejemplo de 11:00 a 12:30— basta para capturar un aprendizaje semanal en tu carpeta de logros, conversar con dos colegas clave y avanzar un estudio de caso vivo.
          </p>
          <CodeBlock
            code={`// Ritual del viernes en 90 minutos:
// - Min 0-25: Anotar en tu "Brag Document" logros y métricas cerradas esta semana
// - Min 25-60: Avanzar o redactar 1 estudio de caso o nota pública útil
// - Min 60-90: Comentar con criterio 2 debates y saludar a 2 contactos clave`}
            language="text"
            title="ritual_viernes_90min.txt"
          />
          <MistakeCard
            title="Intentar recordar en diciembre todo lo importante que lograste entre febrero y octubre"
            language="text"
            wrongCode={`Empezar el año o la búsqueda desde una página en blanco intentando reconstruir fechas`}
            errorText="Olvidas el 70 % de métricas y detalles específicos que te diferenciaban."
            fixedCode={`// Lleva un documento vivo semanal ("Brag Document") con enlace a capturas y cifras`}
            explanation="Dos líneas cada viernes construyen en un año el mejor dosier profesional imaginable."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={["Crea hoy un archivo llamado 'logros_2026.md' y apunta los primeros 3 resultados útiles de este trimestre."]}
            solutionCode={`// Incluye fecha, problema atendido, enlaces internos de referencia y mejora medible obtenida.`}
            language="text"
            solutionExplanation="Ese archivo privado se vuelve oro puro tanto en evaluaciones de desempeño como en cambios de rol."
          />

          <QuickCheckQuiz
            title="Comprobación Final — Carrera y Visibilidad"
            question="¿Cuál es la mejor rutina realista para construir visibilidad profesional sin descuidar tu trabajo diario?"
            options={[
              "Reservar ~90 minutos semanales fijos para documentar logros (Brag Document), pulir casos y cuidar contactos cercanos",
              "Pasar 3 horas diarias contestando encuestas virales en redes sociales",
              "Cambiar de titular cada 48 horas copiando tendencias populares",
              "No mostrar nunca nada público hasta tener 20 años de experiencia"
            ]}
            correctIndex={0}
            explanation="Un sistema pequeño y constante cada semana vence al ruido y protege tu rendimiento laboral principal."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-15" accentColor="violet" objective="Instalas un sistema semanal realista de progreso profesional continuo." />

          {/* SECCIÓN 6 PLANTILLAS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-8 border-b-2 border-violet-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 6 Plantillas Prácticas Listas para Personalizar
          </h2>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">1. Titular profesional orientable a búsqueda</h3>
            <CodeBlock
              code={`[Rol Principal] | Ayudo a [Audiencia/Empresa] a [Resultado Medible] mediante [Herramienta/Método]`}
              language="text"
              title="proyecto_1_titular_linkedin.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">2. Extracto 'Acerca de' en 3 bloques claros</h3>
            <CodeBlock
              code={`1. Qué problema resuelvo hoy y en qué entorno me desenvuelvo mejor.
2. Tres logros pasados cuantificados con cifras verificables.
3. Cómo contactarme o dónde explorar mis proyectos abiertos.`}
              language="text"
              title="proyecto_2_extracto_acerca.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">3. Ficha PAI para Estudio de Caso en Portafolio</h3>
            <CodeBlock
              code={`# Título orientado al resultado obtenido
- Contexto & Restricciones: [equipo, plazo, limitación técnica]
- Qué decidí hacer (y qué descarté): [2 decisiones concretas]
- Impacto medido después: [métrica comparada o evidencia visual]`}
              language="markdown"
              title="proyecto_3_caso_estudio_pai.md"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">4. Mensaje breve para contacto frío con valor</h3>
            <CodeBlock
              code={`Hola [Nombre], leí tu análisis sobre [Tema específico].
Trabajo justamente optimizando [Área relacionada], donde logramos [1 resultado concreto].
Dejo por aquí una nota corta con 2 ideas aplicadas al caso: [Enlace]. ¡Un saludo!`}
              language="text"
              title="proyecto_4_contacto_directo.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">5. Solicitud elegante de recomendación</h3>
            <CodeBlock
              code={`Hola [Nombre], un placer colaborar contigo en [Proyecto].
Si tienes 2 minutos esta semana, ¿podrías escribir unas líneas sobre mi aporte en [Entregable concreto]?
Te lo agradezco muchísimo.`}
              language="text"
              title="proyecto_5_pedir_recomendacion.txt"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h3 className="text-xl font-black text-slate-900 font-outfit mb-3">6. Registro semanal Brag Document</h3>
            <CodeBlock
              code={`## Semana del [Fecha]
- Problema desbloqueado: ...
- Cifra o retroalimentación positiva recibida: ...
- Aprendizaje publicable en 4 líneas: ...`}
              language="markdown"
              title="proyecto_6_brag_document.md"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario de Marca Personal y Carrera (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-violet-600 shrink-0" /> Preguntas Frecuentes sobre Visibilidad y Carrera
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
              <li><a href="https://jvns.ca/blog/brag-documents/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-violet-700 hover:underline font-medium">Julia Evans — Get your work recognized: write a brag document <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.swyx.io/learn-in-public" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-violet-700 hover:underline font-medium">Shawn Wang — Learn in Public: construir reputación documentando <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://docs.github.com/es/account-and-profile/setting-up-and-managing-your-github-profile" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-violet-700 hover:underline font-medium">GitHub Docs — Personalizar perfil y fijar proyectos destacados <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Calculando tus honorarios al posicionarte para proyectos independientes?</span>
              <Link href="/herramientas/calculadora-tarifa-freelance" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-violet-600 hover:bg-violet-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Calculadora Tarifa Freelance
              </Link>
            </div>
          </section>

          <AuthorBox category="crecimiento" datePublished="2026-12-07" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="marca-personal-carrera" />

          <div className="bg-violet-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Convierte tu Visibilidad en Mejores Acuerdos
              </h2>
              <p className="text-violet-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Complementa este curso practicando negociación salarial objetiva o profundizando en nuestro análisis sobre por qué las pruebas verificables superan hoy al currículum clásico.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/negociacion-salarial" className="no-underline bg-white text-violet-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-violet-50 transition-all shadow-lg flex items-center gap-2">
                  Negociación Salarial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/articulos/curriculum-tradicional-vs-pruebas-de-trabajo-verificables-2026" className="no-underline bg-violet-700 text-white border border-violet-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-violet-800 transition-all shadow-lg flex items-center gap-2">
                  Artículo: Pruebas de Trabajo 2026 <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
