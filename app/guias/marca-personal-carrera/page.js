import Link from 'next/link';
import Image from 'next/image';
import {
  Briefcase, ChevronLeft, BookOpen, Award, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Rocket, ExternalLink, Compass, Users, MessageSquare
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import { GuideProgressIndex, ChapterCompleteButton } from '@/components/guias/GuideProgress';
import DialogueCompareCard from '@/components/guias/DialogueCompareCard';
import EditorialTemplateCard from '@/components/guias/EditorialTemplateCard';
import InteractiveChecklistCard from '@/components/guias/InteractiveChecklistCard';
import ProtocolCard from '@/components/guias/ProtocolCard';
import ScenarioCompareCard from '@/components/guias/ScenarioCompareCard';
import MythVsEvidenceCard from '@/components/guias/MythVsEvidenceCard';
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
            Muchos profesionales competentes rechazan la idea de trabajar su marca personal porque la asocian con postureo diario, fotos motivacionales o exagerar logros en redes sociales. En realidad, tu reputación ya existe tanto si la cuidas como si la ignoras: es la frase concreta que pronuncian dos antiguos colegas cuando alguien les pregunta si conocen a alguien fiable para resolver un problema específico.
          </p>
          <p>
            Construir <strong>autoridad verificable</strong> consiste en sacar tu mejor criterio de carpetas internas invisibles y convertirlo en piezas públicas comprensibles —casos documentados, análisis honestos y relaciones profesionales activas— mientras sigues trabajando con tranquilidad. Cuando combinas competencia demostrada, claridad de mensaje y coherencia sostenida en el tiempo, reduces drásticamente la percepción de riesgo de quien evalúa contratarte o invitarte a un proyecto.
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

          <ScenarioCompareCard
            title="Búsqueda reactiva desde cero vs. Reputación construida en activo"
            subtitle="Diferencia real entre abrir tu portafolio el día después de un despido y documentar tu criterio trimestre a trimestre."
            accentColor="violet"
            scenarios={[
              {
                label: "Arrancar solo al necesitar empleo",
                badge: "Baja palanca",
                tone: "rose",
                metrics: [
                  { label: "Canal principal", value: "Portales masivos" },
                  { label: "Pruebas listas para enseñar", value: "0–1 desactualizada" },
                  { label: "Contactos activos", value: "Enfriados hace años" },
                  { label: "Posición al negociar", value: "Defensiva / prisa" },
                ],
                summary: "Compites contra cientos de CVs similares bajo presión de calendario y sin recuerdos frescos de métricas reales.",
              },
              {
                label: "Visibilidad acumulada mientras trabajas",
                badge: "Alta opcionalidad",
                tone: "violet",
                metrics: [
                  { label: "Canal principal", value: "Referencias + búsqueda" },
                  { label: "Pruebas listas para enseñar", value: "3–4 casos vigentes" },
                  { label: "Contactos activos", value: "Red cuidada cada mes" },
                  { label: "Posición al negociar", value: "Selectiva y serena" },
                ],
                summary: "Las oportunidades llegan antes de necesitarlas y cada entrevista empieza con confianza previa ganada.",
              },
            ]}
            takeaway="La prueba del pasillo resume tu marca personal: cuando alguien pregunta '¿conoces a alguien sólido para resolver X?', tu meta es que dos antiguos colegas digan tu nombre sin dudar."
          />

          <MythVsEvidenceCard
            title="Esperar a un despido o cambio urgente para actualizar perfil y portafolio"
            mythLabel="Error frecuente"
            myth="Acordarse de abrir LinkedIn, recuperar enlaces y escribir a antiguos contactos el lunes siguiente tras quedarse sin proyecto."
            consequence="La urgencia se percibe al instante y construir confianza real en el mercado requiere meses de coherencia, nunca un fin de semana de prisas."
            evidenceLabel="Práctica recomendada"
            evidence="Documentar mientras trabajas en activo tus mejores hallazgos, guardar métricas antes de cerrar cada proyecto y cultivar relaciones cuando no necesitas pedir nada."
            explanation="Construir reputación con tranquilidad multiplica tus opciones y te permite elegir proyectos por encaje en lugar de por apuro."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            variant="editorial"
            tasks={[
              "Pregunta a dos personas de confianza con las que trabajaste durante el último año qué es lo primero que les viene a la cabeza sobre tu forma de resolver problemas.",
              "Anota sus palabras textuales y compáralas con cómo te describes hoy en tu perfil público."
            ]}
            solutionText={`Cómo formular la pregunta por mensaje breve:\n"Hola [Nombre], estoy ordenando mi portafolio profesional este mes y valoro mucho tu criterio. Si tuvieras que recomendarme en una frase a alguien que no me conoce, ¿para qué tipo de reto dirías que soy más útil?"\nLas respuestas suelen revelar fortalezas concretas que tú dabas por sentadas.`}
            solutionExplanation="Contrastar percepción externa real frente a tu autoimagen elimina adjetivos vagos y ancla tu narrativa en valor observable."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-01" accentColor="violet" objective="Entiendes la marca personal como evidencia pública de criterio y fiabilidad." />

          {/* CAP 2 */}
          <h2 id="posicionamiento-claro" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Compass className="w-8 h-8 text-violet-600 shrink-0" /> 2. Definir tu intersección profesional y público objetivo concreto
          </h2>
          <p>
            Presentarte como alguien que «hace de todo un poco para cualquier tipo de empresa» te vuelve invisible justo cuando un responsable busca una solución concreta. A nadie le tranquiliza contratar a un generalista difuso para resolver un cuello de botella costoso; en cambio, combinar tu especialidad principal con un contexto o industria específica te saca de la comparación por precio y fija tu nombre en la memoria.
          </p>
          <p>
            Un <strong>posicionamiento nítido</strong> no te encierra para siempre ni te impide aceptar encargos adyacentes. Funciona como una puerta de entrada memorable: es muchísimo más fácil recomendar a «especialista en automatización operativa para equipos de logística» que a «consultor de tecnología». Tu mezcla biográfica previa —por ejemplo finanzas con SQL, o docencia con diseño de producto— suele ser la intersección exacta que nadie más puede clonar.
          </p>

          <DialogueCompareCard
            title="Perfil genérico intercambiable vs. Intersección profesional nítida"
            context="Un profesional con cinco años de experiencia en diseño digital redefine su presentación antes de buscar roles senior o clientes B2B."
            beforeLabel="Presentación genérica (invisible)"
            beforeText={`"Diseñador UX/UI y Frontend. Hago webs, apps, branding y estrategia digital para startups, comercios y todo tipo de empresas."`}
            afterLabel="Intersección clara y memorable"
            afterText={`"Diseño y optimización de flujos de alta y checkout para SaaS B2B y productos de suscripción. Combino investigación con usuarios y prototipado en código para reducir abandonos en el registro."`}
            whyItWorks="Quien dirige un SaaS con fugas en su proceso de alta siente al instante que esa persona entiende su problema específico, mientras el perfil genérico compite contra miles de opciones indiferenciadas."
            accentColor="violet"
          />

          <ProtocolCard
            title="Filtro en 3 preguntas para acotar tu intersección profesional"
            subtitle="Ejercicio estructurado de 15 minutos para detectar dónde aportas mayor valor diferencial."
            duration="15 minutos"
            intensity="Claridad estratégica"
            accentColor="violet"
            steps={[
              {
                label: "Identifica qué problemas resuelves más rápido que la media",
                detail: "Repasa tus últimos tres empleos o clientes y subraya las tareas por las que tus compañeros solían pedirte ayuda sin dudar.",
                cue: "Tu ventaja suele estar donde disfrutas poner orden."
              },
              {
                label: "Define quién sufre ese problema con urgencia o presupuesto",
                detail: "Concreta el tipo de equipo, etapa de empresa o sector donde ese obstáculo cuesta dinero, horas o clientes cada mes.",
                cue: "Sin un destinatario claro, el mensaje suena abstracto."
              },
              {
                label: "Verifica qué prueba física ya tienes (o puedes construir en 2 semanas)",
                detail: "Conecta esa intersección con al menos un proyecto ejecutado, mejora medida o análisis propio que respalde tu postura.",
                cue: "Posicionamiento sin evidencia se queda en promesa."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Copiar exactamente el titular y el tono del profesional más famoso del sector"
            mythLabel="Error frecuente"
            myth="Replicar palabra por palabra la bio, el estilo de publicaciones y los temas de un referente conocido perdiendo tu experiencia real."
            consequence="Compites en total desventaja intentando ser la segunda versión de alguien que ya lleva años ocupando ese espacio."
            evidenceLabel="Práctica recomendada"
            evidence="Apoyarte en tu combinación particular de habilidades y contexto previo (por ejemplo contabilidad + automatización, o soporte técnico + producto) para ocupar una intersección propia."
            explanation="Tu trayectoria combinada es un activo irrepetible que genera afinidad inmediata con los equipos adecuados."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            variant="editorial"
            tasks={[
              "Escribe en dos líneas la intersección entre tu habilidad técnica principal y el tipo de equipo o problema donde produces mayor impacto.",
              "Comprueba si podrías citar dos proyectos o casos reales que demuestren esa intersección."
            ]}
            solutionText={`Ejemplo de intersección bien acotada:\n"Especialista en automatización operativa y calidad de datos para equipos de operaciones en logística y comercio electrónico."\nPrueba asociada: reducción de 12 horas semanales en conciliación manual de pedidos entre ERP y almacén.`}
            solutionExplanation="Definir un foco claro no cierra puertas: al contrario, te convierte en la primera opción recordada cuando surge ese problema."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-02" accentColor="violet" objective="Acotas un posicionamiento claro combinando habilidades e industria." />

          {/* CAP 3 */}
          <h2 id="propuesta-valor" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-violet-600 shrink-0" /> 3. Propuesta de valor en una sola frase clara sin palabras vacías
          </h2>
          <p>
            Cuando un director de equipo o un potencial cliente abre tu perfil, dispones de unos cinco segundos para despejar dos preguntas básicas: a qué te dedicas exactamente y qué problema concreto sabes resolver. Si esa primera franja está llena de clichés inflados como «apasionado innovador disruptivo 360» o «creador de sinergias», obligas al lector a descifrar un acertijo que casi nadie tiene tiempo de resolver.
          </p>
          <p>
            La <strong>propuesta de valor directa</strong> sustituye adjetivos subjetivos por sustantivos de oficio, audiencia y resultado tangible. Un buen titular combina las palabras clave exactas del rol por las que buscan quienes contratan con una frase llana que cualquier persona ajena a tu oficina entiende a la primera lectura, sin siglas crípticas ni grandilocuencia.
          </p>

          <DialogueCompareCard
            title="Titular con clichés vacíos vs. Propuesta orientada a búsqueda"
            context="Comparativa entre una cabecera plagada de etiquetas subjetivas y un titular pensado para ser encontrado y comprendido en cinco segundos."
            beforeLabel="Clichés que nadie busca"
            beforeText={`"Líder visionario | Pensador estratégico | Apasionado por la transformación digital integral y la creación de valor 360 🚀"`}
            afterLabel="Rol buscable + resultado concreto"
            afterText={`"Product Analyst SQL & Looker | Ayudo a equipos fintech y SaaS a reducir el abandono de clientes con tableros claros de retención"`}
            whyItWorks="Incluye el nombre exacto del puesto y herramientas reales para aparecer en búsquedas, seguido de un beneficio de negocio comprensible para cualquier dirección."
            accentColor="violet"
          />

          <EditorialTemplateCard
            title="Fórmula editable de propuesta de valor y titular profesional"
            category="Posicionamiento"
            accentColor="violet"
            template={`FÓRMULA EN 1 FRASE (≤ 180 caracteres):
[Rol / Especialidad buscable] | Ayudo a [tipo de equipo o empresa] a [lograr resultado tangible] mediante [mecanismo o herramienta], sin [fricción habitual].

EJEMPLOS ADAPTADOS POR PERFIL:
• Datos / Finanzas: "Analista BI (SQL & Power BI) | Ayudo a pymes industriales a automatizar reportes financieros diarios conectando su ERP sin hojas manuales rotas."
• Ingeniería: "Backend Node.js & PostgreSQL | Diseño APIs estables y migraciones de datos para productos B2B en crecimiento."
• Operaciones / Producto: "Operations Manager | Estandarizo procesos de onboarding y soporte en equipos remotos para escalar clientes sin multiplicar tickets."`}
            usageTip="Léela en voz alta a alguien que no trabaje en tu misma empresa. Si te pregunta '¿y eso qué significa exactamente?', sustituye la palabra abstracta por un verbo concreto."
          />

          <MythVsEvidenceCard
            title="Llenar la cabecera de adjetivos subjetivos sin ningún sustantivo de oficio"
            mythLabel="Error frecuente"
            myth="Escribir 'Emprendedor apasionado | Solucionador creativo | Agente de cambio' sin mencionar el rol, las herramientas ni el área real."
            consequence="Ningún reclutador ni cliente escribe 'visionario' o 'apasionado' en un buscador cuando necesita cubrir una necesidad real."
            evidenceLabel="Práctica recomendada"
            evidence="Abrir siempre con el nombre claro del oficio y dos o tres competencias troncales, rematando con el tipo de resultado concreto que entregas."
            explanation="La claridad en lenguaje llano transmite seguridad profesional; los adornos excesivos suelen ocultar falta de foco."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            variant="editorial"
            tasks={[
              "Redacta tu cabecera en ≤ 180 caracteres siguiendo la estructura 'Rol + Ayudo a X a lograr Y mediante Z'.",
              "Elimina cualquier adjetivo autoproclamado (experto, apasionado, gurú, disruptivo) y sustitúyelo por un dato o especialidad verificable."
            ]}
            solutionText={`Prueba rápida de contraste:\n• Borrador débil: "Consultor apasionado por el marketing y el crecimiento digital."\n• Versión sólida: "Especialista SEO Técnico & Analítica | Ayudo a tiendas online y medios a escalar tráfico orgánico limpiando arquitectura y velocidad."`}
            solutionExplanation="Cuando tu frase describe un resultado concreto sin inflarlo, atrae conversaciones mucho mejor cualificadas."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-03" accentColor="violet" objective="Comunicas tu valor en lenguaje concreto, comprensible y buscable." />

          {/* CAP 4 */}
          <h2 id="proof-of-work" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-violet-600 shrink-0" /> 4. Pruebas de trabajo (Proof of Work) frente al currículum pasivo
          </h2>
          <p>
            Escribir «nivel avanzado de SQL» o «gestión de proyectos complejos» dentro de una lista de viñetas no demuestra absolutamente nada por sí solo, porque cualquier candidato puede teclear exactamente las mismas palabras. En cambio, enlazar una <strong>prueba de trabajo (Proof of Work)</strong> inspeccionable —un análisis real, una demo viva, una plantilla auditable o el desglose de cómo bajaste una consulta de nueve segundos a cuarenta milisegundos— despeja la incertidumbre del evaluador en el primer minuto.
          </p>
          <p>
            Quien revisa una prueba de trabajo no busca perfección cinematográfica ni secretos confidenciales de tu empresa anterior. Busca tres señales de madurez: que comprendiste las restricciones reales del problema (tiempo, presupuesto, legado técnico), que explicaste qué alternativas descartaste (<em>trade-offs</em>) y que entregaste un acabado ordenado y limpio. Si trabajas bajo acuerdo de confidencialidad (NDA), puedes anonimizar nombres y cifras absolutas mostrando metodología y porcentajes de mejora, o construir dos piezas demostrativas propias con datos públicos que prueben exactamente esa misma capacidad sin vulnerar ningún contrato.
          </p>

          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Perfil profesional</th>
                  <th className="px-4 py-3 font-bold">Artefacto de Proof of Work</th>
                  <th className="px-4 py-3 font-bold">Qué valida al evaluador</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Tecnología / Datos</td>
                  <td className="px-4 py-3 text-slate-700">Repositorio documentado + demo viva + diagrama de decisiones</td>
                  <td className="px-4 py-3 text-slate-600">Calidad de arquitectura, criterio técnico y limpieza</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Producto / Diseño UX</td>
                  <td className="px-4 py-3 text-slate-700">Análisis (teardown) de un flujo real con rediseño justificado</td>
                  <td className="px-4 py-3 text-slate-600">Diagnóstico de fricción y priorización basada en usuario</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Finanzas / Operaciones</td>
                  <td className="px-4 py-3 text-slate-700">Modelo financiero auditable o flujo automatizado con datos ficticios</td>
                  <td className="px-4 py-3 text-slate-600">Rigor analítico, orden operativo y control de errores</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Marketing / Ventas</td>
                  <td className="px-4 py-3 text-slate-700">Auditoría breve de embudo, secuencias o estudio de campaña</td>
                  <td className="px-4 py-3 text-slate-600">Pensamiento comercial y orientación a métricas reales</td>
                </tr>
              </tbody>
            </table>
          </div>

          <MythVsEvidenceCard
            title="Listar 25 logos de herramientas probadas un fin de semana como experiencia real"
            mythLabel="Error frecuente"
            myth="Rellenar el perfil con una sopa interminable de siglas ('Python, Rust, Docker, Figma, SAP, SEO, C++, Excel, Kubernetes') para intentar encajar en todo."
            consequence="Diluye la credibilidad sobre tus fortalezas verdaderas y provoca preguntas incómodas en entrevista cuando no dominas alguna."
            evidenceLabel="Práctica recomendada"
            evidence="Destacar tus 4 o 5 competencias centrales respaldadas directamente por enlaces a proyectos ejecutados, demos o análisis propios."
            explanation="Una sola prueba verificable con contexto honesto genera mucha más confianza que treinta insignias sin evidencia detrás."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            variant="editorial"
            tasks={[
              "Define una prueba de trabajo pública que puedas construir y publicar en los próximos 14 días sin necesitar permiso ni datos privados de terceros.",
              "Incluye un apartado breve explicando qué restricciones asumiste y qué alternativa descartaste."
            ]}
            solutionText={`Ejemplo realizable en un fin de semana:\n• Elige una web pública lenta, un flujo de registro confuso o un conjunto abierto de datos de tu sector.\n• Documenta en una sola página limpia: 1) Diagnóstico con capturas, 2) Tres cambios prioritarios ordenados por impacto/esfuerzo, 3) Prototipo o cálculo de mejora esperada.`}
            solutionExplanation="Las auditorías y demos proactivas demuestran criterio real antes incluso de sentarte en la primera entrevista."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-04" accentColor="violet" objective="Respaldas tus afirmaciones con artefactos verificables de trabajo real." />

          {/* CAP 5 */}
          <h2 id="estudios-de-caso" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> 5. Documentar proyectos con el método Problema → Acción → Impacto
          </h2>
          <p>
            Un estudio de caso eficaz no es un informe académico de quince páginas que nadie termina de leer. Es un relato estructurado de unas <strong>trescientas palabras</strong> que conecta tres piezas limpias: qué problema costoso existía al principio (<em>Problema</em>), qué decisiones concretas tomaste tú y qué sacrificaste (<em>Acción</em>), y qué mejoró de forma verificable después (<em>Impacto</em>).
          </p>
          <p>
            No siempre dispondrás de cifras confidenciales de facturación para medir el resultado, y nunca conviene inventar porcentajes redondos poco creíbles. Cuando no existan métricas monetarias públicas, apóyate en <strong>métricas operativas honestas</strong> igual de convincentes: horas ahorradas cada semana, pasos eliminados del flujo, reducción de latencia, porcentaje de errores evitados o descenso en tickets repetitivos de soporte.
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
                  <td className="px-4 py-3 font-bold text-slate-900">Automaticé extracción semanal ahorrando 5h y cero erratas manuales</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-slate-600">Atención a consultas de clientes</td>
                  <td className="px-4 py-3 font-bold text-slate-900">Reorganicé guías de ayuda bajando tickets repetidos un 42 % en Q3</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-slate-600">Gestión diaria del CRM comercial</td>
                  <td className="px-4 py-3 font-bold text-slate-900">Estandaricé etiquetas y avisos reduciendo la primera respuesta de 6h a 45 min</td>
                </tr>
              </tbody>
            </table>
          </div>

          <EditorialTemplateCard
            title="Modelo de estudio de caso PAI (≈ 300 palabras)"
            category="Portafolio • Método PAI"
            accentColor="violet"
            template={`TÍTULO CON RESULTADO: Reducción del 68 % en tickets manuales de facturación mediante validación previa

1. PROBLEMA Y RESTRICCIONES
El equipo de soporte recibía 140 tickets semanales repetidos por errores en facturas emitidas a mano. Teníamos tres semanas y cero presupuesto para cambiar el ERP actual.

2. ACCIÓN Y DECISIONES TOMADAS (TRADE-OFFS)
Diseñé un flujo automatizado con validación previa de campos fiscales y conciliación nocturna en PostgreSQL. Descartamos reescribir el módulo completo de facturación para entregar alivio en 14 días sin riesgo en cierre de mes.

3. IMPACTO VERIFICADO
• Descenso del 68 % en tickets manuales durante los siguientes 60 días.
• Ahorro estimado de 11 horas semanales en tareas repetitivas de administración.
• Plantilla y guía interna documentadas para que cualquier persona del área mantenga las reglas.`}
            usageTip="Acompaña cada estudio de caso con una sola imagen limpia (esquema antes/después, captura recortada o tabla comparativa) para que pueda entenderse en un vistazo rápido."
          />

          <MythVsEvidenceCard
            title="Describir únicamente funciones genéricas copiadas de la oferta de empleo"
            mythLabel="Error frecuente"
            myth="Resumir un año entero de trabajo con frases pasivas como 'Responsable de gestionar CRM y responder consultas de clientes todos los días'."
            consequence="Te hace sonar idéntico a otras doscientas candidaturas y oculta completamente si dejaste el área mejor de como la encontraste."
            evidenceLabel="Práctica recomendada"
            evidence="Reescribir cada logro clave con la fórmula Verbo de Acción + Contexto concreto + Resultado medible (tiempo, calidad, coste o satisfacción)."
            explanation="Los verbos de transformación anclados a hechos concretos permanecen en la memoria de quien entrevista y facilitan preguntas técnicas ricas."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            variant="editorial"
            tasks={[
              "Toma tu experiencia laboral más reciente y reescribe tres viñetas aplicando el esquema Problema → Acción → Impacto.",
              "Asegúrate de usar métricas honestas (tiempo ahorrado, incidencias evitadas, volumen procesado) en lugar de adjetivos genéricos."
            ]}
            solutionText={`Ejemplo de transformación lista para CV y LinkedIn:\n• Antes: "Apoyo en el alta de nuevas cuentas y seguimiento."\n• Después: "Estandaricé la lista de verificación de alta de cuentas nuevas, reduciendo errores de configuración inicial en un 40 % durante el Q2 y acortando el arranque de 5 a 2 días."`}
            solutionExplanation="Usar la misma claridad PAI en tu CV, tu perfil de LinkedIn y tus casos web crea una narrativa coherente en todos los puntos de contacto."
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
            Uno de los frenos más frecuentes es pasar cuatro meses retocando animaciones o eligiendo tipografías para una web personal que nunca llega a publicarse. Un <strong>portafolio mínimo efectivo</strong> cabe en una sola página clara —sea dominio propio sencillo, Notion público ordenado o perfil curado de GitHub— con tres elementos esenciales: propuesta de valor arriba, entre tres y cuatro estudios de caso bien elegidos, y contacto directo sin formularios laberínticos.
          </p>
          <p>
            En perfiles técnicos, fijar tus cuatro mejores repositorios en GitHub y redactar un <em>README</em> cuidado (qué problema resuelve, captura o GIF corto, decisiones de arquitectura y pasos de prueba) eleva de golpe tu credibilidad. En perfiles de negocio, producto o finanzas funciona igual de bien una página sobria con tres fichas limpias descargables y un resumen breve de cómo trabajas con equipos. En cualquier formato conviene comprobar la vista desde el teléfono móvil y auditar enlaces cada trimestre, porque una demo caída con error 503 resta más confianza que no enlazarla.
          </p>

          <InteractiveChecklistCard
            storageKey="marca-personal-auditoria-portafolio"
            title="Auditoría práctica de tu portafolio mínimo (Web / GitHub / Notion)"
            subtitle="Revisa estos siete puntos abriendo tu enlace principal en ventana privada desde el móvil."
            accentColor="violet"
            items={[
              {
                id: "port-titular",
                label: "Propuesta de valor visible sin hacer scroll en móvil y escritorio",
                detail: "Nombre, especialidad y tipo de problema que resuelves comprensibles en ≤ 5 segundos.",
                tag: "Portada"
              },
              {
                id: "port-casos",
                label: "Entre 3 y 4 estudios de caso destacados (sin relleno antiguo)",
                detail: "Retira prácticas escolares desfasadas; ordena los casos según el rol que buscas hoy.",
                tag: "Casos"
              },
              {
                id: "port-pai",
                label: "Cada caso incluye Problema, Decisiones tomadas e Impacto",
                detail: "Evita galerías solo de capturas mudas sin explicar tu criterio ni tu papel exacto.",
                tag: "Casos"
              },
              {
                id: "port-enlaces",
                label: "Cero enlaces rotos ni demos suspendidas (Error 404 / 503)",
                detail: "Si un proyecto dependía de un servidor temporal, muestra capturas limpias o vídeo breve de 45 s.",
                tag: "Higiene"
              },
              {
                id: "port-readme",
                label: "Repositorios fijados con README claro (si aplica perfil técnico)",
                detail: "Incluye objetivo, esquema de arquitectura, capturas y cómo probarlo en local.",
                tag: "GitHub"
              },
              {
                id: "port-contacto",
                label: "Correo directo y enlace a LinkedIn visibles arriba y al final",
                detail: "Facilita escribirte en un clic sin obligar a rellenar diez campos obligatorios.",
                tag: "Contacto"
              },
              {
                id: "port-carga",
                label: "Carga rápida y lectura cómoda en pantalla pequeña",
                detail: "Casi la mitad de enlaces compartidos por chat o correo se revisan primero desde el móvil.",
                tag: "Móvil"
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Mantener demos caídas, enlaces rotos o diez certificados sin proyectos en portada"
            mythLabel="Error frecuente"
            myth="Enlazar un botón 'Ver Demo' que lleva a un servidor gratuito suspendido hace meses y llenar la portada con diplomas de cursos introductorios."
            consequence="Un evaluador ocupado asume descuido operativo y cierra la pestaña en cuatro segundos antes de leer tu experiencia real."
            evidenceLabel="Práctica recomendada"
            evidence="Revisar todos tus enlaces cada trimestre, respaldar demos externas con capturas o vídeo corto y priorizar tres casos vivos impecables por encima de listas largas de diplomas."
            explanation="La calidad curada de tres piezas sólidas comunica criterio senior mucho mejor que acumular volumen sin mantenimiento."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            variant="editorial"
            tasks={[
              "Abre tu portafolio, Notion o perfil de GitHub en modo incógnito desde tu teléfono móvil y cronometra 15 segundos.",
              "Anota qué tres cosas se entienden de inmediato y corrige hoy mismo cualquier enlace roto o proyecto que ya no represente tu nivel actual."
            ]}
            solutionText={`Prueba de los 15 segundos en móvil:\n1. ¿Aparece claro a qué te dedicas sin ampliar pantalla?\n2. ¿Se puede abrir tu mejor estudio de caso con un solo toque?\n3. ¿Hay un correo o enlace visible para contactarte sin buscar en menús ocultos?`}
            solutionExplanation="Eliminar pequeñas fricciones en tu página personal convierte visitas silenciosas en mensajes y entrevistas reales."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-06" accentColor="violet" objective="Publicas una vitrina limpia, rápida y verificable con tus 3 mejores casos." />

          {/* CAP 7 */}
          <h2 id="linkedin-busquedas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-violet-600 shrink-0" /> 7. Optimizar LinkedIn para búsquedas reales de reclutadores y clientes
          </h2>
          <p>
            Antes que una red social de opinión, LinkedIn funciona como un motor de búsqueda profesional donde equipos de selección y clientes filtran mediante consultas booleanas por cargo exacto, herramientas dominadas, sector e idioma. Si tu perfil emplea títulos internos raros de tu antigua empresa en lugar del vocabulario estándar del mercado, quedas fuera de resultados donde encajarías perfectamente.
          </p>
          <p>
            El peso en esas búsquedas se concentra en tres zonas prioritarias: el <strong>titular profesional</strong>, los títulos de tus dos puestos más recientes y la coherencia entre tu apartado «Acerca de» y tus viñetas de experiencia. Acompañar eso con una URL personalizada limpia (sin números aleatorios al final) y una sección <strong>Destacado (Featured)</strong> con dos estudios de caso reales convierte tu perfil en una página de aterrizaje que trabaja para ti incluso cuando no publicas.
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

          <InteractiveChecklistCard
            storageKey="marca-personal-auditoria-linkedin"
            title="Checklist de optimización SEO para tu perfil de LinkedIn"
            subtitle="Completa estos siete ajustes para aparecer en búsquedas relevantes y convertir visitas en contactos."
            accentColor="violet"
            items={[
              {
                id: "li-url",
                label: "URL personalizada limpia (linkedin.com/in/nombre-apellido)",
                detail: "Elimina sufijos numéricos aleatorios para que luzca profesional en firmas, CV y portafolio.",
                tag: "URL"
              },
              {
                id: "li-titular",
                label: "Titular con cargo estándar + 2–3 palabras clave reales del sector",
                detail: "Usa los mismos términos que aparecen en las ofertas o proyectos que deseas atraer.",
                tag: "Titular"
              },
              {
                id: "li-foto",
                label: "Foto natural nítida con buena luz y cabecera sobria contextual",
                detail: "No necesitas estudio fotográfico; basta encuadre limpio, expresión cercana y fondo despejado.",
                tag: "Imagen"
              },
              {
                id: "li-destacado",
                label: "Sección Destacado (Featured) con 2 casos propios y enlace web",
                detail: "Es el escaparate visual más prominente del perfil; evita dejarlo vacío o con certificados sueltos.",
                tag: "Destacado"
              },
              {
                id: "li-acerca",
                label: "Extracto 'Acerca de' en 3 bloques (enfoque, 3 logros, contacto)",
                detail: "Primera persona directa y escaneable, con cifras honestas en lugar de párrafos densos.",
                tag: "Acerca de"
              },
              {
                id: "li-experiencia",
                label: "Experiencia reciente redactada con logros PAI (3–4 viñetas por rol)",
                detail: "Traduce nombres internos crípticos de cargos al estándar entendible del mercado.",
                tag: "Experiencia"
              },
              {
                id: "li-aptitudes",
                label: "Aptitudes principales ordenadas (5–8 competencias núcleo arriba)",
                detail: "Alinea las aptitudes destacadas con las palabras clave de tu titular y tus casos reales.",
                tag: "SEO"
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Dejar el apartado «Destacado» vacío teniendo proyectos o artículos propios"
            mythLabel="Error frecuente"
            myth="Mantener el perfil como una hoja de texto plano sin fijar ningún enlace visual ni caso de estudio en la zona destacada."
            consequence="Obliga a quien te visita a deslizar tres pantallas para adivinar qué sabes hacer realmente, perdiendo atención en segundos."
            evidenceLabel="Práctica recomendada"
            evidence="Fijar en Destacado tus dos estudios de caso más relevantes junto al enlace principal de tu portafolio o repositorio."
            explanation="Mostrar pruebas visuales en el primer tercio del perfil acelera la confianza y multiplica los mensajes entrantes."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            variant="editorial"
            tasks={[
              "Revisa cinco ofertas reales o peticiones de proyecto que te interesen hoy y anota las seis palabras clave técnicas o funcionales que se repiten en casi todas.",
              "Comprueba si esas palabras aparecen de forma natural en tu titular, extracto y experiencia reciente (siempre que las domines de verdad)."
            ]}
            solutionText={`Ejemplo de cruce de vocabulario real:\n• Si tu cargo interno decía "Coordinador Junior de Sistemas", pero las ofertas buscan "Administrador Linux & Automatización Ansible", añade la equivalencia clara junto al rol.\n• Personaliza también tu URL pública desde 'Editar perfil público y URL' en menos de 60 segundos.`}
            solutionExplanation="Hablar con el vocabulario exacto de la demanda hace que las búsquedas orgánicas trabajen a tu favor."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-07" accentColor="violet" objective="Optimizas tu perfil profesional para ser encontrado orgánicamente." />

          {/* CAP 8 */}
          <h2 id="contenido-con-sustancia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-violet-600 shrink-0" /> 8. Compartir aprendizajes de trabajo real sin sonar repetitivo ni artificial
          </h2>
          <p>
            El síndrome del impostor bloquea a muchísimos profesionales cuando piensan que publicar significa sentar cátedra como experto absoluto. El enfoque <strong>Learn in Public</strong> quita esa presión: en lugar de actuar como gurú, adoptas el papel de cronista honesto que documenta qué obstáculo resolvió esta semana, qué hipótesis probó y qué aprendizaje concreto se lleva para la próxima vez.
          </p>
          <p>
            No hace falta publicar todos los días para construir autoridad. Dos piezas útiles al mes apoyadas en evidencia real —un diagrama antes/después, una comparativa honesta de tres enfoques que probaste o un fallo depurado con su prevención— superan por amplio margen a veinte listas motivacionales recicladas. La regla editorial es sencilla: muestra siempre un detalle concreto de tu mesa de trabajo y huye del humo abstracto.
          </p>

          <ProtocolCard
            title="Tres formatos sostenibles para compartir trabajo real sin postureo"
            subtitle="Elige un formato cada dos semanas extrayendo material directamente de problemas que ya resolviste."
            duration="25 min / publicación"
            intensity="Quincenal"
            accentColor="violet"
            steps={[
              {
                label: "Formato 1: Esquema Antes → Después de un problema resuelto",
                detail: "Explica en 120–180 palabras qué cuello de botella había, qué ajuste aplicaste y qué métrica o flujo mejoró, acompañado de una captura limpia anonimizada.",
                cue: "Enseña criterio práctico sin presumir."
              },
              {
                label: "Formato 2: Comparativa probada de 2 o 3 opciones",
                detail: "Resume cuándo conviene elegir cada herramienta, método o estructura basándote en pruebas reales que ejecutaste tú.",
                cue: "Ahorra horas de investigación a colegas de tu sector."
              },
              {
                label: "Formato 3: Error real que te costó tiempo y cómo prevenirlo",
                detail: "Comparte con humildad un fallo común que sufriste esta semana, cómo lo diagnosticaste y la lista o regla exacta que evita repetirlo.",
                cue: "La vulnerabilidad técnica honesta genera enorme respeto."
              }
            ]}
            note="Nunca publiques datos sensibles de clientes o empleadores: cambia nombres, muestra solo principios, proporciones o ejemplos recreados."
          />

          <MythVsEvidenceCard
            title="Publicar decálogos genéricos reciclados sin experiencia propia detrás"
            mythLabel="Error frecuente"
            myth="Escribir hilos repetitivos tipo '10 claves imprescindibles para el éxito profesional' reempaquetando consejos vistos cien veces."
            consequence="Satura el feed de tus contactos y te asocia con contenido superficial intercambiable."
            evidenceLabel="Práctica recomendada"
            evidence="Publicar menos veces, pero siempre desde experiencia de primera mano mostrando un caso concreto, una cifra verificada o una decisión difícil real."
            explanation="Una sola publicación honesta y útil al mes construye más memoria profesional que treinta frases genéricas."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            variant="editorial"
            tasks={[
              "Redacta un borrador de 120 a 150 palabras sobre el último obstáculo técnico, analítico o de coordinación que resolviste en los últimos 15 días.",
              "Estructura el borrador en tres bloques breves: qué fallaba, cómo lo diagnosticaste y qué cambió tras resolverlo."
            ]}
            solutionText={`Estructura de 3 párrafos cortos listos para publicar:\n1. "Esta semana un informe de conciliación tardaba 25 minutos en abrirse cada lunes."\n2. "Al revisar el origen vimos que cruzaba tres tablas históricas sin filtro de fecha; aislamos los últimos 90 días y precalculamos el resumen."\n3. "Pasó a cargar en 8 segundos. Lección: antes de cambiar de herramienta, revisa qué datos sobran en la consulta."`}
            solutionExplanation="Los tropiezos cotidianos bien explicados son exactamente el contenido que otros profesionales guardan y comparten."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-08" accentColor="violet" objective="Compartes aprendizaje útil y verificable sin postureo ni ritmo agotador." />

          {/* CAP 9 */}
          <h2 id="networking-genuino" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Users className="w-8 h-8 text-violet-600 shrink-0" /> 9. Networking genuino basado en aportar contexto antes de pedir favores
          </h2>
          <p>
            La palabra <em>networking</em> incomoda a mucha gente porque evoca salones ruidosos repartiendo tarjetas y conversaciones forzadas donde todo el mundo intenta vender algo. En la práctica, las mejores relaciones profesionales —especialmente para perfiles reservados o introvertidos— se construyen uno a uno por escrito, desde la curiosidad genuina sobre problemas compartidos y la actitud de <strong>aportar primero</strong> (<em>Give First</em>).
          </p>
          <p>
            Tampoco hace falta conocer a mil desconocidos nuevos cada año. Una enorme proporción de las mejores oportunidades laborales y colaboraciones llega a través de <strong>lazos débiles</strong>: antiguos compañeros, clientes pasados o colegas de comunidad con quienes trabajaste bien pero hace meses que no intercambias un mensaje. Mantener viva esa red saludando cada trimestre a cuatro o cinco personas que respetas —sin pedir nada a cambio— construye un capital humano sólido y natural.
          </p>

          <ProtocolCard
            title="Tres micro-acciones semanales de networking para perfiles reservados"
            subtitle="Menos de 25 minutos a la semana para tejer relaciones profesionales auténticas sin eventos masivos."
            duration="25 min / semana"
            intensity="Baja fricción"
            accentColor="violet"
            steps={[
              {
                label: "Dejar 2 comentarios con sustancia en publicaciones de pares",
                detail: "En lugar de un 'gran post', aporta un matiz de 3 líneas basado en tu experiencia, una pregunta inteligente o un ejemplo complementario.",
                cue: "Muchos diálogos valiosos nacen en la sección de comentarios."
              },
              {
                label: "Enviar 1 nota de agradecimiento específico por un recurso útil",
                detail: "Cuando una guía, librería o artículo te ayude a resolver algo, escribe a su autor contando exactamente qué aplicaste y qué resultado dio.",
                cue: "Casi nadie recibe feedback concreto; te recordarán al instante."
              },
              {
                label: "Reactivar 1 vínculo cercano o conectar a dos colegas",
                detail: "Saluda brevemente a un excompañero comentando un logro suyo reciente, o presenta a dos personas que se beneficiarían mutuamente de conocerse.",
                cue: "Aportar contexto sin agenda comercial genera confianza duradera."
              }
            ]}
          />

          <MythVsEvidenceCard
            title="Conectar en LinkedIn y lanzar un bloque comercial de cuatro párrafos al minuto"
            mythLabel="Error frecuente"
            myth="Enviar invitación vacía y, apenas la persona acepta, disparar un texto automático larguísimo vendiendo servicios o pidiendo una reunión de 30 minutos."
            consequence="Provoca rechazo instantáneo, mensajes ignorados y bloqueos que queman relaciones antes de empezar."
            evidenceLabel="Práctica recomendada"
            evidence="Construir contexto primero comentando trabajo mutuo o aportando una observación útil; proponer una charla breve de 15 minutos solo cuando exista motivo concreto e interés recíproco."
            explanation="Las relaciones profesionales de alto valor maduran desde el respeto al tiempo ajeno y la ayuda desinteresada."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            variant="editorial"
            tasks={[
              "Elige a tres antiguos compañeros o colegas cuyo criterio respetes y con quienes lleves más de seis meses sin hablar.",
              "Envíales hoy una nota breve, humana y específica comentando algo reciente suyo sin pedir ningún favor."
            ]}
            solutionText={`Ejemplo natural de reactivación (3 líneas):\n"Hola Marta, vi la semana pasada el lanzamiento de la nueva versión de vuestro panel y me gustó mucho cómo simplificasteis los filtros. ¡Enhorabuena al equipo! Espero que vaya todo genial por allí."`}
            solutionExplanation="Cuidar los vínculos existentes con naturalidad resulta mucho más cómodo y efectivo que intentar impresionar a desconocidos en frío."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-09" accentColor="violet" objective="Construyes red humana auténtica basada en ayuda previa y respeto." />

          {/* CAP 10 */}
          <h2 id="mensajes-frios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-violet-600 shrink-0" /> 10. Mensajes fríos bien estructurados que sí reciben respuesta humana
          </h2>
          <p>
            Escribir directamente a un líder de equipo, fundador o responsable de área que no te conoce abre oportunidades que nunca aparecen publicadas en portales de empleo. Sin embargo, tu mensaje compite con decenas de correos diarios y se lee a menudo en diez segundos desde el móvil. Si empieza con una presentación larga sobre tu biografía y un archivo adjunto sin contexto, termina archivado de inmediato.
          </p>
          <p>
            El contacto frío que sí obtiene respuesta respeta cuatro principios estrictos: <strong>brevedad (60 a 90 palabras)</strong>, una primera línea que demuestra investigación específica sobre su equipo o producto, una sola prueba verificable pertinente a su necesidad y una salida elegante sin presión. Si no obtienes respuesta, aplica la regla de respeto temporal: un único seguimiento cordial a los siete días y cierre amable sin insistir.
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
                  <td className="px-4 py-3 text-slate-700">&quot;Estimado equipo, adjunto mi CV por si hay vacantes...&quot;</td>
                  <td className="px-4 py-3 text-slate-600">Referencia específica a su producto, reto o publicación reciente</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Extensión y prueba</td>
                  <td className="px-4 py-3 text-slate-700">400 palabras hablando solo de ti sin evidencia</td>
                  <td className="px-4 py-3 text-slate-600">60 a 90 palabras con 1 enlace a caso o muestra relevante</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Cierre</td>
                  <td className="px-4 py-3 text-slate-700">&quot;¿Agendamos una reunión de 1 hora mañana?&quot;</td>
                  <td className="px-4 py-3 text-slate-600">Salida ligera sin presión dejando el recurso útil a mano</td>
                </tr>
              </tbody>
            </table>
          </div>

          <DialogueCompareCard
            title="Mensaje frío ignorado vs. Nota directa de 4 líneas que responde"
            context="Un especialista en datos escribe al director de operaciones de una empresa en crecimiento que acaba de anunciar expansión internacional."
            beforeLabel="Mensaje genérico (archivado en 3 s)"
            beforeText={`"Estimado responsable, me pongo en contacto porque estoy en búsqueda activa de empleo. Soy una persona proactiva con 4 años de experiencia en múltiples herramientas. Adjunto mi CV completo por si tienen alguna vacante disponible en su empresa. Quedo atento para agendar entrevista."`}
            afterLabel="Nota de 4 líneas con contexto y valor (76 palabras)"
            afterText={`"Hola Javier, leí tu nota sobre la apertura de operaciones en Colombia y el reto de unificar reportes entre almacenes.\n\nTrabajo justo automatizando conciliaciones en SQL y Power BI; en mi último proyecto recortamos 11h semanales de reportes manuales.\n\nPreparé una ficha de 1 página con un esquema aplicable a multidepósito por si le sirve a tu equipo: [Enlace].\n\nSin compromiso alguno; si en algún momento revisan este frente, encantado de charlar 10 minutos."`}
            whyItWorks="Demuestra interés real, ahorra al receptor adivinar dónde encaja el remitente, entrega prueba verificable al instante y elimina toda presión agresiva de venta."
            accentColor="violet"
          />

          <EditorialTemplateCard
            title="Guion de contacto directo en 4 líneas + seguimiento a 7 días"
            category="Outreach respetuoso"
            accentColor="violet"
            template={`PRIMER MENSAJE (60–90 palabras):
Hola [Nombre], leí/vi [detalle concreto y reciente de su producto, artículo o equipo].
Trabajo optimizando [área específica relacionada], donde logramos [1 resultado medible real].
Te dejo una nota corta con [recurso útil o enlace a caso relevante]: [Enlace].
Sin ningún compromiso; si algún día revisan este frente, encantado de intercambiar ideas 10 minutos. ¡Un saludo!

SEGUIMIENTO ÚNICO (a los 7 días hábiles si no hubo respuesta):
Hola [Nombre], subo este hilo una sola vez por si se quedó enterrado en una semana movida. Si ahora no es prioridad, ni te preocupes en responder y mucho éxito con [proyecto mencionado]. ¡Un abrazo!`}
            usageTip="Dedica tres minutos reales a investigar antes de escribir. Si el mensaje podría enviarse tal cual a veinte empresas distintas cambiando solo el nombre, personaliza la primera línea antes de pulsar enviar."
          />

          <MythVsEvidenceCard
            title="Enviar «te dejo mi CV por si tienes algo disponible» sin explicar dónde aportas"
            mythLabel="Error frecuente"
            myth="Escribir 'Hola, busco trabajo de lo que sea en tu empresa, aquí va mi currículum' a responsables ocupados."
            consequence="Traslada al destinatario todo el esfuerzo mental de leer tu historial y adivinar qué problema podrías resolverle."
            evidenceLabel="Práctica recomendada"
            evidence="Conectar explícitamente una necesidad real de ese equipo con un logro comprobable tuyo en cuatro frases limpias y respetar la regla de máximo un seguimiento."
            explanation="Personalizar tres minutos antes de escribir multiplica drásticamente la tasa de respuesta y abre conversaciones de igual a igual."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            variant="editorial"
            tasks={[
              "Elige un equipo o empresa en la que te encantaría colaborar y busca un lanzamiento, artículo o reto público reciente suyo.",
              "Redacta un mensaje de ≤ 80 palabras con la estructura de 4 líneas enlazando una prueba de trabajo relevante tuya."
            ]}
            solutionText={`Lista rápida antes de enviar:\n• ¿Cita un detalle real que solo alguien que leyó su trabajo conocería?\n• ¿Cabe completo en la pantalla del móvil sin hacer scroll?\n• ¿Incluye un enlace directo limpio en lugar de un adjunto pesado sin contexto?`}
            solutionExplanation="La brevedad bien investigada demuestra respeto y criterio operativo desde el primer segundo."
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
            Cualquier afirmación que haces sobre tu propio trabajo carga un descuento natural de credibilidad; lo mismo dicho por un antiguo responsable técnico, compañero de proyecto o cliente satisfecho multiplica su peso al instante. Sin embargo, la mayoría de recomendaciones en perfiles profesionales son intercambiables porque se piden años después, cuando la otra persona apenas recuerda un elogio amable y genérico.
          </p>
          <p>
            El momento óptimo para solicitar <strong>prueba social específica</strong> es dentro de los catorce días posteriores a cerrar un hito exitoso, mientras los detalles están frescos. Facilitar el trabajo a tu colega indicándole en una frase sobre qué entregable concreto te gustaría que opinara produce testimonios breves, honestos y anclados a resultados que convencen a cualquier evaluador.
          </p>

          <DialogueCompareCard
            title="Elogio genérico olvidable vs. Recomendación específica con evidencia"
            context="Dos recomendaciones distintas visibles en la ficha de LinkedIn y en la página principal del portafolio."
            beforeLabel="Elogio genérico sin contexto"
            beforeText={`"Trabajé con Carlos dos años. Es una gran persona, muy puntual, trabajador incansable y siempre dispuesto a ayudar al equipo. 100 % recomendable."`}
            afterLabel="Testimonio anclado a entregable y resultado"
            afterText={`"Carlos lideró la migración de nuestro módulo de cobros durante el Q3 sin ninguna caída en producción. Destacó por documentar cada decisión para finanzas y reducir los fallos de conciliación en un 45 % desde el primer mes."`}
            whyItWorks="El primer texto solo confirma buen trato; el segundo aporta evidencia independiente de fiabilidad bajo presión, comunicación entre áreas e impacto medible."
            accentColor="violet"
          />

          <MythVsEvidenceCard
            title="Acumular elogios genéricos tipo «gran persona» sin mencionar proyectos"
            mythLabel="Error frecuente"
            myth="Intercambiar recomendaciones de cortesía entre amigos diciendo únicamente que alguien es simpático y comprometido."
            consequence="Aporta calidez humana, pero cero seguridad sobre capacidad técnica, criterio o fiabilidad en entregas complejas."
            evidenceLabel="Práctica recomendada"
            evidence="Pedir referencias en las dos semanas siguientes a un proyecto cerrado orientando suavemente al colega hacia el reto concreto que resolvieron juntos."
            explanation="Dos testimonios específicos con contexto real persuaden más que veinte cumplidos vagos."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            variant="editorial"
            tasks={[
              "Identifica dos colaboraciones recientes que terminaron con buen resultado y escribe hoy una solicitud breve y sin presión.",
              "Ofrece también dejar primero una recomendación específica y honesta a un compañero cuyo trabajo admires."
            ]}
            solutionText={`Mensaje directo que facilita una gran respuesta:\n"Hola Elena, qué gusto cerrar la migración sin incidencias. Si tienes 3 minutos esta semana, ¿te importaría dejarme unas líneas en LinkedIn sobre cómo viviste trabajar juntos en el bloque de pagos y documentación? Te lo agradezco mucho."`}
            solutionExplanation="Indicar el proyecto exacto elimina el bloqueo de página en blanco para quien te recomienda."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-11" accentColor="violet" objective="Recoges prueba social específica centrada en entregables." />

          {/* CAP 12 */}
          <h2 id="criterio-sobre-ia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Award className="w-8 h-8 text-violet-600 shrink-0" /> 12. Diferenciarte frente a textos genéricos generados en masa por IA
          </h2>
          <p>
            Cuando cualquiera puede producir diez artículos impecables en gramática en menos de un minuto, la corrección formal ha dejado de ser una ventaja competitiva. De hecho, los lectores y reclutadores detectan casi al instante la prosa sintética: aperturas solemnes sobre «un panorama en constante evolución», listas simétricas sin aristas y consejos abstractos que jamás nombran una herramienta, una restricción o un tropiezo real.
          </p>
          <p>
            En 2026 tu mayor diferenciador es tu <strong>voz editorial con criterio propio</strong>: las cicatrices de experiencia que solo tiene quien ha ejecutado el trabajo. Puedes usar herramientas de IA para ordenar notas desordenadas o revisar erratas, pero las opiniones fundamentadas, los detalles concretos de tu entorno, lo que falló el martes pasado y las decisiones difíciles que descartaste deben salir siempre de tu propia vivencia.
          </p>

          <DialogueCompareCard
            title="Borrador genérico automatizado vs. Voz editorial con criterio propio"
            context="Publicación breve explicando aprendizajes tras mejorar el rendimiento de una plataforma interna."
            beforeLabel="Prosa sintética intercambiable"
            beforeText={`"En el panorama tecnológico actual en constante evolución, la excelencia y la optimización continua son pilares fundamentales. Al alinear innovación, sinergia y mejora constante, logramos potenciar resultados extraordinarios para nuestros usuarios. 🚀✨"`}
            afterLabel="Experiencia concreta con decisiones reales"
            afterText={`"Al auditar nuestros 120 endpoints de facturación descartamos migrar a GraphQL porque el equipo necesitaba entregar en tres semanas. En su lugar añadimos dos índices compuestos y caché de 60 segundos en las consultas de catálogo: la latencia cayó un 62 % sin tocar el frontend."`}
            whyItWorks="Los números concretos, la alternativa descartada y la restricción de plazo son imposibles de inventar en automático y prueban de inmediato experiencia real."
            accentColor="violet"
          />

          <MythVsEvidenceCard
            title="Delegar tu voz profesional completa a prompts automáticos idénticos a los de todos"
            mythLabel="Error frecuente"
            myth="Copiar y pegar íntegros borradores generados por IA con tono artificialmente entusiasta en tu perfil, portafolio y mensajes de contacto."
            consequence="Destruye el único diferenciador humano que justifica contratarte por encima de una herramienta automática."
            evidenceLabel="Práctica recomendada"
            evidence="Aplicar siempre el filtro anti-cliché antes de publicar: si la frase podría haberla firmado cualquiera sin haber hecho el proyecto, sustitúyela por un hecho concreto, un dato real o un ejemplo vivido."
            explanation="La claridad directa y ligeramente imperfecta de alguien con criterio real conecta mucho más que la perfección vacía."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            variant="editorial"
            tasks={[
              "Relee tu sección 'Acerca de' o tu última publicación profesional y subraya cualquier frase que podría aplicar a diez mil personas distintas.",
              "Sustituye al menos dos frases generales por hechos concretos, cifras honestas o decisiones técnicas tomadas por ti."
            ]}
            solutionText={`Ejemplo de limpieza anti-cliché:\n• Quitar: "Orientado a la excelencia operativa y soluciones innovadoras de alto impacto."\n• Poner: "Rediseñé el flujo de devoluciones para 3 almacenes recortando el tiempo de reembolso de 9 días a 48 horas."`}
            solutionExplanation="Cada detalle concreto funciona como una huella dactilar que verifica experiencia real."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-12" accentColor="violet" objective="Proteges tu voz profesional aportando experiencia real frente al ruido sintético." />

          {/* CAP 13 */}
          <h2 id="canales-propios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 13. Charlas breves, boletines o comunidad: escalar visibilidad a ritmo sostenible
          </h2>
          <p>
            Depender al cien por cien del alcance de una red social expone tu visibilidad a cambios de algoritmo que no controlas. Construir <strong>activos propios duraderos</strong> —un dominio web personal con tus casos y notas técnicas, un boletín sencillo de ritmo mensual o una charla relámpago de diez minutos en una comunidad local— crea piezas que siguen indexándose y generando contactos meses o años después de haberlas creado una sola vez.
          </p>
          <p>
            La clave para sostener ese crecimiento junto a un empleo exigente es elegir un único formato afín a tu temperamento y escalar sin prisa. Durante el primer año bastan tres estudios de caso bien cuidados y participación honesta en una red o comunidad; el segundo año puedes sumar dos guías de fondo o una charla breve compartiendo un caso real. La constancia serena vence siempre a las maratones de treinta días seguidas de silencio.
          </p>

          <ScenarioCompareCard
            title="Dispersión en 4 redes diarias vs. Un activo propio + 1 canal principal"
            subtitle="Resultados reales al cabo de 12 meses compaginando visibilidad profesional con trabajo a tiempo completo."
            accentColor="violet"
            scenarios={[
              {
                label: "Abrir 4 canales a la vez desde el día 0",
                badge: "Abandono rápido",
                tone: "rose",
                metrics: [
                  { label: "Dedicación exigida", value: "8–12 h / semana" },
                  { label: "Riesgo de abandono", value: "Alto (semana 6)" },
                  { label: "Profundidad de piezas", value: "Superficial" },
                  { label: "Control de audiencia", value: "Dependiente de feed" },
                ],
                summary: "Agota tardes y fines de semana, baja la calidad del trabajo principal y termina en perfiles abandonados.",
              },
              {
                label: "Web propia + 1 canal afín a tu estilo",
                badge: "Interés compuesto",
                tone: "violet",
                metrics: [
                  { label: "Dedicación exigida", value: "90 min / semana" },
                  { label: "Continuidad a 12 meses", value: "Sostenible" },
                  { label: "Activos evergreen", value: "4 casos + 4 guías" },
                  { label: "Efecto compuesto", value: "Tráfico y referencias" },
                ],
                summary: "Cada pieza trabajada una vez sigue demostrando tu criterio en búsquedas y entrevistas durante años.",
              },
            ]}
            takeaway="Domina un solo canal de conversación junto a tu web o repositorio de archivo antes de añadir ningún formato adicional."
          />

          <MythVsEvidenceCard
            title="Lanzar YouTube, pódcast semanal, boletín y redes diarias a la vez"
            mythLabel="Error frecuente"
            myth="Prometer contenido semanal en cuatro plataformas simultáneas mientras mantienes una jornada laboral completa."
            consequence="Garantiza agotamiento antes del segundo mes y deja varios canales vacíos que dan peor impresión que no haberlos abierto."
            evidenceLabel="Práctica recomendada"
            evidence="Elegir el único formato donde piensas con naturalidad (escritura breve, diagramas, demos de 2 minutos o charlas puntuales) y archivar lo mejor en un espacio propio."
            explanation="Un ritmo moderado sostenido durante veinticuatro meses construye una ventaja asimétrica difícil de igualar."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            variant="editorial"
            tasks={[
              "Elige tu único formato natural para los próximos seis meses (texto estructurado, capturas con esquema, vídeo corto de pantalla o charla local).",
              "Anota un tema concreto de tu trabajo real que podrías explicar en una charla relámpago de 10 minutos o en un artículo breve de archivo."
            ]}
            solutionText={`Ejemplo de hoja de ruta realista a 12 meses:\n• Trimestres 1 y 2: Web/portafolio con 3 casos PAI + 2 publicaciones útiles al mes en LinkedIn.\n• Trimestres 3 y 4: 2 artículos largos de referencia en tu web + 1 charla corta de 15 minutos en meetup o comunidad del sector.`}
            solutionExplanation="Alinear el formato con tu temperamento elimina la fricción psicológica y mejora la calidad de cada pieza."
          />
          <ChapterCompleteButton guideSlug="marca-personal-carrera" chapterId="mar-13" accentColor="violet" objective="Construyes activos duraderos propios en tu formato natural sin quemarte." />

          {/* CAP 14 */}
          <h2 id="autoridad-negociacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-violet-600 shrink-0" /> 14. Negociar mejores roles, proyectos y tarifas desde posición de autoridad
          </h2>
          <p>
            El retorno económico más tangible de cuidar tu marca personal ocurre en la mesa de negociación. Cuando quien te entrevista o pide un presupuesto ya revisó tus estudios de caso, leyó tu forma de razonar o recibió una referencia específica sobre ti, la conversación cambia por completo: ya no compites como un recurso intercambiable intentando justificar una tarifa baja, sino como un especialista evaluado con quien se acuerda alcance e impacto.
          </p>
          <p>
            Esta autoridad también aporta serenidad en revisiones salariales internas. Llegar a la evaluación anual con una ficha limpia de tres logros cuantificados, mejoras documentadas y referencias de áreas vecinas saca la negociación del terreno emocional («siento que merezco más») y la sitúa en hechos objetivos sobre el valor real que generas y las bandas vigentes del mercado. Además, recibir conversaciones entrantes cada trimestre te da una referencia real de tu valor actual fuera de tu empresa y te quita el miedo a pedir condiciones justas.
          </p>

          <ScenarioCompareCard
            title="Negociación sin pruebas visibles vs. Negociación con autoridad documentada"
            subtitle="Cómo cambia la conversación salarial o de honorarios cuando tu reputación te precede."
            accentColor="violet"
            scenarios={[
              {
                label: "Sin portafolio ni evidencias previas",
                badge: "Presión a la baja",
                tone: "rose",
                metrics: [
                  { label: "Marco inicial", value: "Coste / tarifa hora" },
                  { label: "Banda ofertada", value: "Tercio inferior" },
                  { label: "Opciones en paralelo", value: "Limitadas" },
                  { label: "Tono de negociación", value: "Justificarse" },
                ],
                summary: "El evaluador asume mayor incertidumbre y compensa ese riesgo ofreciendo menos margen o condiciones más rígidas.",
              },
              {
                label: "Con casos verificables y referencias",
                badge: "Palanca objetiva",
                tone: "violet",
                metrics: [
                  { label: "Marco inicial", value: "Impacto y alcance" },
                  { label: "Banda ofertada", value: "Tercio medio-alto" },
                  { label: "Opciones en paralelo", value: "Contactos entrantes" },
                  { label: "Tono de negociación", value: "Acuerdo entre pares" },
                ],
                summary: "Las pruebas documentadas respaldan tu rango con serenidad y te permiten decir no a proyectos mal encajados.",
              },
            ]}
            takeaway="Investiga bandas salariales o tarifas reales antes de negociar y vincula siempre tu expectativa a tres resultados medibles recientes."
          />

          <MythVsEvidenceCard
            title="Aceptar siempre la primera cifra por miedo teniendo señales claras de demanda"
            mythLabel="Error frecuente"
            myth="Decir que sí en el primer minuto a una oferta por debajo de mercado aunque recibas entrevistas y contactos proactivos con regularidad."
            consequence="Arrastras una base salarial baja durante años dentro de la empresa, afectando también tus revisiones porcentuales futuras."
            evidenceLabel="Práctica recomendada"
            evidence="Pedir 24 a 48 horas para revisar la propuesta completa, contrastar bandas del mercado y responder con serenidad apoyando tu rango en tus casos de impacto documentados."
            explanation="Negociar con datos y respeto es una práctica profesional normal que rara vez perjudica una oferta sólida y mejora enormemente tus condiciones."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            variant="editorial"
            tasks={[
              "Prepara una ficha de una sola cara con tus tres logros cuantificados más relevantes del último año para tu próxima revisión anual o negociación.",
              "Anota tu rango objetivo (mínimo aceptable, ideal y argumentos de respaldo) antes de sentarte a hablar de cifras."
            ]}
            solutionText={`Guion breve y sereno para abrir una contrapropuesta:\n"Me ilusiona mucho el alcance del rol y el equipo. Por los resultados que aporto en [área concreta — citar 2 métricas previas] y las bandas actuales del mercado para este perfil, me gustaría explorar acercarnos al rango de [X–Y]. ¿Qué margen tenemos para estudiarlo?"`}
            solutionExplanation="Llevar los hechos preparados por escrito quita tensión emocional y eleva el nivel profesional de la conversación."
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
            Construir una marca personal sólida no requiere sacrificar tus noches ni descuidar las entregas que pagan tus facturas. Lo que marca la diferencia al cabo de un año es un <strong>bloque protegido de noventa minutos cada viernes</strong> —por ejemplo de 11:00 a 12:30— dedicado en orden a tres tareas pequeñas: registrar lo que lograste esa semana en tu <em>Brag Document</em>, avanzar una pieza de portafolio o nota útil, y mantener viva tu red cercana.
          </p>
          <p>
            El <strong>Brag Document</strong> (diario vivo de logros) es el hábito más rentable de toda esta guía. Anotar tres líneas cada viernes con el problema desbloqueado, un enlace interno o cifra honesta y un reconocimiento recibido te evita la amnesia profesional de fin de año. En doce meses tendrás un dosier impecable para evaluaciones de desempeño, ascensos, propuestas comerciales y nuevos estudios de caso sin empezar nunca desde cero.
          </p>

          <ProtocolCard
            title="Ritual profesional de 90 minutos cada viernes"
            subtitle="Sistema compacto y realista para acumular reputación y red semana a semana."
            duration="90 minutos / semana"
            intensity="Hábito compuesto"
            accentColor="violet"
            steps={[
              {
                label: "Min 0–25: Actualizar tu Brag Document semanal",
                detail: "Anota problemas resueltos esta semana, métricas verificadas, ayuda a otros equipos y enlaces o capturas antes de olvidarlos.",
                cue: "Dos minutos de memoria fresca valen más que horas en diciembre."
              },
              {
                label: "Min 25–60: Avanzar 1 estudio de caso o borrador útil",
                detail: "Dedica 35 minutos sin distracciones a pulir un caso PAI de tu portafolio o redactar una nota práctica sobre un aprendizaje real.",
                cue: "En dos viernes seguidos terminas una pieza completa de alto valor."
              },
              {
                label: "Min 60–90: Cuidar red y visibilidad orgánica",
                detail: "Deja dos comentarios con criterio en debates de tu industria y envía dos saludos sinceros o notas de seguimiento a contactos clave.",
                cue: "Terminas la semana con carrera y relaciones en movimiento."
              }
            ]}
            note="Cada 90 días dedica una de estas sesiones a tu auditoría trimestral: retira proyectos desfasados, actualiza tus dos casos fijados y revisa enlaces."
          />

          <EditorialTemplateCard
            title="Plantilla semanal de Brag Document (diario vivo de logros)"
            category="Seguimiento de carrera"
            accentColor="violet"
            template={`BRAG DOCUMENT — SEMANA DEL [DD/MM/2026]

1. PROBLEMA O PROYECTO DESBLOQUEADO
• Qué estaba atascado y cuál fue mi aporte exacto:

2. MÉTRICA, RESULTADO O FEEDBACK RECIBIDO
• Cifra verificable (tiempo, coste, errores, conversión) o cita textual de colega/cliente:

3. TRABAJO INVISIBLE / APOYO AL EQUIPO
• Documentación actualizada, mentoría, mejoras de proceso o ayudas a otras áreas:

4. SEMILLA DE APRENDIZAJE PUBLICABLE (≤ 3 líneas)
• Qué idea anónima de esta semana podría ayudar a otros profesionales de mi sector:`}
            usageTip="Guarda este registro en una nota privada fija en tu ordenador o nube personal. Al llegar una revisión salarial o entrevista, filtra tus 5 mejores entradas del último semestre."
          />

          <MythVsEvidenceCard
            title="Intentar recordar en diciembre todo lo valioso que lograste entre febrero y octubre"
            mythLabel="Error frecuente"
            myth="Afrontar una revisión anual o una actualización de CV desde una hoja en blanco tratando de reconstruir fechas y métricas de memoria."
            consequence="Olvidas alrededor del 70 % de los detalles específicos, decisiones difíciles y cifras que te diferenciaban."
            evidenceLabel="Práctica recomendada"
            evidence="Dedicar quince minutos cada viernes a registrar hechos frescos en tu Brag Document privado y hacer una breve auditoría trimestral de tu perfil público."
            explanation="Acumular pequeños registros semanales convierte tu carrera en un proyecto gestionado con datos en vez de a golpes de improvisación."
          />

          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            variant="editorial"
            tasks={[
              "Crea hoy mismo tu documento privado 'Logros 2026' con la plantilla de Brag Document y registra los primeros tres resultados útiles de este trimestre.",
              "Bloquea en tu calendario un espacio recurrente de 90 minutos los viernes durante las próximas cuatro semanas."
            ]}
            solutionText={`Primer registro en 5 minutos:\n• Proyecto 1: [Fecha] — Problema atendido + decisión tomada + mejora obtenida.\n• Proyecto 2: [Fecha] — Proceso documentado o incidencia evitada.\n• Proyecto 3: [Fecha] — Reconocimiento escrito de cliente o responsable.`}
            solutionExplanation="Ese archivo privado se vuelve el insumo más valioso tanto para negociar condiciones como para nutrir tu portafolio sin estrés."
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
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-4 border-b-2 border-violet-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-violet-600 shrink-0" /> 6 Plantillas Prácticas Listas para Personalizar
          </h2>
          <p className="text-slate-600 mb-8">
            Seis hojas editables listas para copiar en tu perfil de LinkedIn, tu página de portafolio, tus correos de contacto y tu registro semanal de logros sin depender de fórmulas rígidas ni jerga artificial.
          </p>

          <EditorialTemplateCard
            title="1. Titular profesional orientable a búsqueda en LinkedIn y portafolio"
            category="Plantilla 1 • Posicionamiento"
            accentColor="violet"
            template={`ESTRUCTURA BASE (≤ 180 caracteres):
[Rol Principal Buscable] | [2–3 Competencias Clave] | Ayudo a [Audiencia/Empresa] a [Resultado Medible]

EJEMPLO LISTO PARA ADAPTAR:
Product Analyst (SQL, Looker, Python) | Ayudo a equipos SaaS y Fintech a reducir churn convirtiendo datos de uso en decisiones claras de retención`}
            usageTip="Asegúrate de que las primeras 55 letras contengan tu cargo exacto y especialidad principal, ya que es lo primero que se ve en comentarios y búsquedas móviles."
          />

          <EditorialTemplateCard
            title="2. Extracto «Acerca de» en 3 bloques escaneables"
            category="Plantilla 2 • Perfil LinkedIn"
            accentColor="violet"
            template={`BLOQUE 1 — QUÉ PROBLEMA RESUELVO HOY
Ayudo a equipos de [tipo de empresa o sector] a [resultado concreto] combinando [habilidad A] y [habilidad B]. Me desenvuelvo mejor en entornos donde hacen falta criterio práctico, documentación clara y entregas medibles.

BLOQUE 2 — TRES LOGROS VERIFICABLES RECIENTES
• [Proyecto/Área 1]: [Acción concreta] logrando [métrica verificable].
• [Proyecto/Área 2]: [Acción concreta] logrando [métrica verificable].
• [Proyecto/Área 3]: [Acción concreta] logrando [métrica verificable].

BLOQUE 3 — DÓNDE VER MI TRABAJO Y CONTACTO
Puedes revisar mis estudios de caso en [tudominio.com] o escribirme directamente a [tu@correo.com] si trabajas en retos similares.`}
            usageTip="Mantén cada bloque corto y separado por líneas en blanco; nadie lee muros de texto de veinte líneas seguidas desde el teléfono."
          />

          <EditorialTemplateCard
            title="3. Ficha PAI completa para Estudio de Caso en Portafolio"
            category="Plantilla 3 • Portafolio"
            accentColor="violet"
            template={`# [Título orientado al resultado medible obtenido]
Rol: [Tu papel exacto] | Duración: [Semanas/Meses] | Contexto: [Tipo de equipo]

1. CONTEXTO Y RESTRICCIONES
Qué problema dolía al inicio, qué datos mostraban la fricción y qué límites reales teníamos (plazo, presupuesto, legado técnico).

2. QUÉ DECIDÍ HACER (Y QUÉ DESCARTÉ)
• Decisión 1: [Enfoque elegido y por qué].
• Decisión 2: [Alternativa descartada y el trade-off asumido].

3. IMPACTO MEDIDO DESPUÉS
• Métrica principal antes → después: [dato honesto verificable].
• Aprendizaje clave que replicaría o ajustaría en el próximo proyecto.`}
            usageTip="Publica entre 3 y 4 fichas como esta en tu portada y enlaza las dos mejores en la sección Destacado de LinkedIn."
          />

          <EditorialTemplateCard
            title="4. Mensaje breve de contacto directo con valor (≤ 90 palabras)"
            category="Plantilla 4 • Cold Outreach"
            accentColor="violet"
            template={`Hola [Nombre], leí tu análisis / vi vuestro lanzamiento sobre [Tema específico].

Trabajo justo optimizando [Área relacionada], donde ayudamos a lograr [1 resultado concreto verificable].

Te dejo por aquí una nota breve con 2 ideas aplicadas a vuestro caso por si le sirve al equipo: [Enlace limpio].

Sin ningún compromiso; si más adelante revisan este frente, encantado de charlar 10 minutos. ¡Un saludo!`}
            usageTip="Si no recibes respuesta, envía un único recordatorio cordial a los 7 días hábiles y cierra el hilo con elegancia."
          />

          <EditorialTemplateCard
            title="5. Solicitud elegante de recomendación enfocada en resultados"
            category="Plantilla 5 • Prueba social"
            accentColor="violet"
            template={`Hola [Nombre], fue un verdadero placer colaborar contigo en [Nombre del proyecto].

Estoy actualizando mis referencias profesionales este mes. Si tienes 3 minutos esta semana, ¿podrías escribir unas líneas en LinkedIn contando cómo viviste trabajar juntos en [Entregable o reto concreto] y el resultado que logramos?

Por supuesto, encantado de devolverte una recomendación detallada también. ¡Muchísimas gracias!`}
            usageTip="Envíala dentro de los 14 días posteriores a cerrar el proyecto, cuando los logros todavía están frescos en la memoria."
          />

          <EditorialTemplateCard
            title="6. Hoja semanal y trimestral de Brag Document"
            category="Plantilla 6 • Sistema de 90 min"
            accentColor="violet"
            template={`## Registro semanal — Semana del [DD/MM/2026]
• Problema desbloqueado o entrega cerrada:
• Cifra verificable o feedback positivo recibido:
• Apoyo dado a compañeros / mejora de documentación:
• Aprendizaje publicable en 4 líneas (anonimizado):

## Revisión trimestral (cada 90 días)
• Mis 2 mayores logros del trimestre para subir al CV y LinkedIn:
• Proyecto o enlace obsoleto que retiro del portafolio:
• 3 contactos clave a los que saludar este mes:`}
            usageTip="Reserva 20 minutos cada viernes antes de cerrar el portátil para rellenar la sección semanal; al terminar el trimestre tendrás tu dossier prácticamente escrito."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-violet-600 shrink-0" /> Glosario de Marca Personal y Carrera (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="violet" />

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
