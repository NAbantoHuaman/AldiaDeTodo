import Link from 'next/link';
import Image from 'next/image';
import {
  EyeOff, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Lock, UserX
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
  title: "Privacidad en Redes Sociales desde Cero: Auditoría y Protección Digital (2026)",
  description: "Audita y reduce tu exposición en redes sociales en 15 capítulos: auto-auditoría OSINT, permisos Instagram/TikTok/Facebook/X, LinkedIn, WhatsApp/Signal, metadatos EXIF, apps OAuth, alias, datos biométricos, derechos ARCO/GDPR y 6 checklists prácticos.",
  openGraph: {
    title: "Privacidad en Redes Sociales desde Cero: Auditoría y Protección Digital (2026)",
    description: "Manual práctico en 4 niveles para limitar rastreadores, limpiar metadatos EXIF, revisar apps OAuth y proteger tu identidad digital.",
    url: "https://aldiadetodo.com/guias/privacidad-redes-sociales",
    type: "article",
    images: [{ url: '/images/guias/privacidad-social.png' }]
  },
  alternates: { canonical: '/guias/privacidad-redes-sociales' },
};

const chapters = [
  { id: "01", label: "Qué datos recopilan las redes sociales y por qué importa tu huella", href: "#huella-digital" },
  { id: "02", label: "Auto-auditoría rápida: descubre qué sabe internet de ti hoy", href: "#auto-auditoria" },
  { id: "03", label: "Permisos clave en Instagram, TikTok, Facebook y X", href: "#permisos-redes" },
  { id: "04", label: "Privacidad profesional en LinkedIn sin perder oportunidades", href: "#privacidad-linkedin" },
  { id: "05", label: "WhatsApp, Telegram y Signal: cifrado, grupos y copias en nube", href: "#mensajeria-cifrada" },
  { id: "06", label: "Metadatos EXIF ocultos en fotos y ubicación GPS antes de subir", href: "#metadatos-exif" },
  { id: "07", label: "Rastreadores web, píxeles ocultos y limpieza de parámetros URL", href: "#rastreadores-urls" },
  { id: "08", label: "Apps conectadas ('Iniciar sesión con...') y limpieza OAuth", href: "#limpieza-oauth" },
  { id: "09", label: "Separación de identidades: alias de correo y cuentas compartimentadas", href: "#alias-identidades" },
  { id: "10", label: "Datos biométricos, etiquetado facial y entrenamiento de IA", href: "#biometria-e-ia" },
  { id: "11", label: "Desactivar seguimiento publicitario en Google, Meta y Apple", href: "#desactivar-anuncios" },
  { id: "12", label: "Qué compartir (y qué omitir) sobre viajes, trabajo y familia", href: "#criterio-publicacion" },
  { id: "13", label: "Cerrar cuentas antiguas y ejercer derechos de borrado (ARCO/GDPR)", href: "#borrado-cuentas" },
  { id: "14", label: "Mensajería privada y prevención de suplantación de identidad", href: "#anti-suplantacion" },
  { id: "15", label: "Rutina semestral de higiene digital y privacidad sostenible", href: "#rutina-semestral" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Diagnóstico y Redes Principales",
    subtitle: "Huella digital, auto-auditoría, Instagram/TikTok/X, LinkedIn y chats",
    chapters: [
      { id: "pr-01", num: "01", label: "Tu huella digital", href: "#huella-digital" },
      { id: "pr-02", num: "02", label: "Auto-auditoría OSINT", href: "#auto-auditoria" },
      { id: "pr-03", num: "03", label: "Instagram, TikTok y X", href: "#permisos-redes" },
      { id: "pr-04", num: "04", label: "Privacidad en LinkedIn", href: "#privacidad-linkedin" },
      { id: "pr-05", num: "05", label: "WhatsApp, Telegram, Signal", href: "#mensajeria-cifrada" },
    ],
  },
  {
    levelNumber: 2,
    title: "Metadatos, Rastreadores y OAuth",
    subtitle: "Fotos EXIF, limpieza de links, accesos OAuth, alias y biometría/IA",
    chapters: [
      { id: "pr-06", num: "06", label: "Metadatos EXIF y GPS", href: "#metadatos-exif" },
      { id: "pr-07", num: "07", label: "Rastreadores y enlaces", href: "#rastreadores-urls" },
      { id: "pr-08", num: "08", label: "Limpiar accesos OAuth", href: "#limpieza-oauth" },
      { id: "pr-09", num: "09", label: "Alias de correo", href: "#alias-identidades" },
      { id: "pr-10", num: "10", label: "Biometría y uso en IA", href: "#biometria-e-ia" },
    ],
  },
  {
    levelNumber: 3,
    title: "Publicidad, Criterio y Borrado Legal",
    subtitle: "Apagar tracking, publicar con cabeza, derechos ARCO y anti-clones",
    chapters: [
      { id: "pr-11", num: "11", label: "Limitar anuncios y tracking", href: "#desactivar-anuncios" },
      { id: "pr-12", num: "12", label: "Qué no publicar nunca", href: "#criterio-publicacion" },
      { id: "pr-13", num: "13", label: "Cerrar cuentas y ARCO", href: "#borrado-cuentas" },
      { id: "pr-14", num: "14", label: "Evitar suplantaciones", href: "#anti-suplantacion" },
    ],
  },
  {
    levelNumber: 4,
    title: "Higiene Digital Sostenible",
    subtitle: "Rutina de 20 minutos cada 6 meses sin volverte ermitaño",
    chapters: [
      { id: "pr-15", num: "15", label: "Rutina semestral", href: "#rutina-semestral" },
    ],
  },
];

const glossaryTerms = [
  { term: "Huella Digital", definition: "Rastro completo de publicaciones, fotos, likes, comentarios y registros públicos asociados a tu nombre.", example: "Buscar \"Tu Nombre\" en buscadores" },
  { term: "Metadatos EXIF", definition: "Información oculta dentro de archivos JPG/HEIC/PNG con modelo de cámara, fecha exacta y coordenadas GPS.", example: "exiftool -all= foto.jpg" },
  { term: "E2EE (Cifrado de Extremo a Extremo)", definition: "Cifrado donde solo emisor y receptor tienen las llaves; ni el servidor ni terceros pueden leer los mensajes.", example: "Signal y chats por defecto de WhatsApp" },
  { term: "Copia en la Nube sin Cifrar", definition: "Respaldo automático de chats (Drive/iCloud) que puede anular el cifrado E2EE si no activas copia cifrada con clave.", example: "Activar 'Copia de seguridad cifrada' en WhatsApp" },
  { term: "Píxel de Rastreo (Tracker)", definition: "Imagen invisible o script en webs externas que avisa a redes publicitarias exactamente qué páginas visitas.", example: "Bloqueado con Firefox ETP o uBlock" },
  { term: "Parámetros UTM / fbclid", definition: "Etiquetas añadidas al final de enlaces compartidos (?igsh=..., ?fbclid=...) para cruzar quién compartió qué link con quién.", example: "Compartir URL limpia hasta antes del ?" },
  { term: "Permiso OAuth ('Entrar con...')", definition: "Token persistente que permite a una app de terceros leer datos de tu perfil Google/Facebook hasta que lo revoques.", example: "Borrar juegos o quizzes viejos conectados" },
  { term: "Alias de Correo", definition: "Dirección secundaria que reenvía mensajes a tu bandeja principal permitiendo filtrar o apagar spam de una tienda.", example: "SimpleLogin, DuckDuckGo Email o +etiqueta" },
  { term: "Data Broker", definition: "Empresa que recopila y vende bases con domicilios, teléfonos, edades e historial público entre bases de datos.", example: "Solicitar opt-out en directorios públicos" },
  { term: "Doxing", definition: "Publicación maliciosa de dirección física, teléfono o lugar de trabajo de una persona cruzando pistas sueltas.", example: "Evitar fotos de fachada o placa vehicular" },
  { term: "Compartimentación", definition: "Separar correos, alias o perfiles entre trabajo, banca y ocio para que una filtración no conecte toda tu vida.", example: "Correo bancos != correo redes sociales" },
  { term: "Opt-Out", definition: "Opción legal o ajuste de plataforma para excluir tus publicaciones del entrenamiento de IA o anuncios personalizados.", example: "Ajustes de privacidad > Uso de datos IA" },
  { term: "Derechos ARCO / GDPR", definition: "Derechos legales de Acceso, Rectificación, Cancelación/Supresión y Oposición sobre tus datos personales en empresas.", example: "Enviar solicitud formal de borrado de cuenta" },
  { term: "Activity Off-Platform (Actividad fuera de Meta)", definition: "Registro que bancos, apps o tiendas comparten con redes sobre tus visitas o compras fuera de la propia app.", example: "Desconectar historial futuro en Centro de Cuentas" },
  { term: "Sharenting", definition: "Publicación excesiva de fotos, rutinas escolares y datos de menores por parte de familiares en perfiles abiertos.", example: "Proteger rostro y evitar uniformes escolares" },
  { term: "OSINT Personal", definition: "Revisión ordenada con fuentes abiertas para descubrir qué datos tuyos siguen indexados en Google o directorios.", example: "site:linkedin.com \"Tu Nombre\"" },
  { term: "Verificación de Identidad (Badge)", definition: "Marca o canal secundario oficial para demostrar autenticidad y denunciar rápidamente cuentas clonadas.", example: "Reportar suplantación desde el perfil original" },
  { term: "Navegación en Contenedores", definition: "Aislar cookies de redes sociales en una pestaña dedicada (ej. Firefox Multi-Account Containers) para frenar seguimiento cruzado.", example: "Contenedor exclusivo para Meta/TikTok" },
];

const faqs = [
  {
    q: "¿Tengo que borrar todas mis redes sociales para tener privacidad?",
    a: "En absoluto. Tener privacidad significa decidir conscientemente qué datos compartes, con quién y bajo qué controles: cerrar perfiles públicos por defecto, quitar tu teléfono/correo de la búsqueda pública, limpiar permisos OAuth y evitar publicar ubicaciones en tiempo real."
  },
  {
    q: "¿Las redes sociales eliminan la ubicación GPS (EXIF) cuando subo una foto?",
    a: "Plataformas grandes como Instagram suelen borrar metadatos EXIF al recomprimir la imagen pública, pero blogs, foros, envíos por correo o WhatsApp enviados como 'Documento' sí conservan intactas coordenadas GPS exactas y modelo de cámara. Limpiar EXIF por costumbre antes de compartir te protege siempre."
  },
  {
    q: "¿Cuál es la diferencia de privacidad entre WhatsApp, Telegram y Signal?",
    a: "Signal cifra extremo a extremo absolutamente todo por defecto y recopila metadatos mínimos. WhatsApp cifra mensajes E2EE por defecto pero recopila metadatos de contactos y requiere activar 'Copia cifrada' para Drive/iCloud. Los chats normales de Telegram NO son extremo a extremo (solo los 'Chats Secretos')."
  },
  {
    q: "¿Qué peligro real tiene haber usado 'Iniciar sesión con Facebook/Google' en 40 páginas viejas?",
    a: "Si alguna de esas webs olvidadas sufre una brecha o cambia de dueño, conserva acceso a tu perfil básico, foto o correo vigente. Revisar y revocar conexiones OAuth una vez al semestre corta ese goteo al instante."
  },
  {
    q: "¿Por qué conviene quitar el parámetro ?igsh= o ?fbclid= al reenviar enlaces a amigos?",
    a: "Esos códigos largos permiten a las plataformas construir un grafo social exacto sabiendo qué usuario concreto generó el enlace y quién lo abrió después."
  },
  {
    q: "¿Cómo evito que me agreguen desconocidos a grupos de estafas cripto en WhatsApp o Telegram?",
    a: "En Ajustes > Privacidad > Grupos cambia de 'Todos' a 'Mis contactos'. Con ese único cambio de 10 segundos desaparece el spam automático de grupos."
  },
  {
    q: "¿Sirve eliminar mi número de teléfono de la visibilidad pública aunque lo pida la red por seguridad?",
    a: "Sí: mantén tu número solo para seguridad interna (mejor aún usa app 2FA en vez de SMS) y desactiva la opción 'Permitir que me encuentren mediante mi número o correo'."
  },
  {
    q: "¿Qué hago si alguien crea un perfil falso copiando mis fotos para pedir dinero a mis amigos?",
    a: "Avisa inmediatamente a tus contactos por tu canal habitual, pide a 3-5 amigos que denuncien la cuenta falsa por suplantación y envía el reporte oficial adjuntando enlace al perfil clonado desde tu cuenta original."
  }
];

export default function GuiaPrivacidadRedesCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Privacidad en Redes Sociales desde Cero: Auditoría y Protección Digital (2026)',
    description: 'Manual práctico en 15 capítulos para auditar huella digital, ajustar privacidad en Instagram/TikTok/LinkedIn, limpiar metadatos EXIF, revocar apps OAuth y ejercer derechos de borrado.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-18',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/privacidad-redes-sociales',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-red-50 to-white py-20 md:py-24 border-b border-red-100">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-red-700 hover:text-red-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-red-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-red-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-red-200 -rotate-3 border-4 border-white">
              <EyeOff className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Privacidad en Redes Sociales: <span className="text-red-600">Auditoría y Protección</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Recupera el control de lo que compartes sin desaparecer de internet: 15 capítulos prácticos para auditar tu huella digital, cerrar permisos ocultos, borrar metadatos EXIF y evitar rastreo y suplantaciones.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-red-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><UserX className="w-4 h-4 text-red-600" /> Redes + Mensajería</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-red-600" /> 6 checklists + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Lock className="w-4 h-4 text-red-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Privacidad en Redes Sociales desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/privacidad-social.png" alt="Guía práctica de privacidad digital y redes sociales" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-red-500 pl-6 bg-red-50/70 py-6 rounded-r-3xl pr-6">
            Una foto inocente desde tu balcón, un correo viejo conectado a treinta apps olvidadas y la lista pública de contactos bastan para armar un perfil completo de tu rutina; ajustar cinco controles clave corta esa exposición sin dejar de usar tus redes.
          </p>

          <GuideProgressIndex guideSlug="privacidad-redes-sociales" levels={levels} accentColor="red" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Diagnóstico y Redes Principales</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: huella digital, auto-auditoría y permisos base en redes y chats.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="huella-digital" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <EyeOff className="w-8 h-8 text-red-600 shrink-0" /> 1. Qué datos recopilan las redes sociales y por qué importa tu huella
          </h2>
          <p>
            <strong>Introducción:</strong> Lo que ves en pantalla (tus fotos y biografía) es solo la parte visible. Detrás viajan señales continuas: ubicación aproximada por IP/Wi-Fi, lista de contactos subidos, qué webs visitas con botones sociales integrados y horarios exactos de conexión.
          </p>
          <CodeBlock
            code={`// Datos visibles vs telemetría silenciosa:
// Visible: nombre, foto de perfil, comentarios públicos, seguidores
// Silenciosa: contactos sincronizados, clics fuera de la app, tiempo en pantalla, modelo del teléfono`}
            language="javascript"
            title="datos_visibles_vs_ocultos.js"
          />
          <CodeBlock
            code={`// Acciones inmediatas de telemetría:
// - Usar redes desde navegador con contenedor separado en vez de la app instalada cuando no subas fotos
// - Denegar ubicación continua ("Nunca" o "Solo al usar") en ajustes del sistema`}
            language="javascript"
            title="reducir_telemetria_movil.js"
          />
          <MistakeCard
            title="Aceptar 'Sincronizar libreta de contactos' al instalar una red social nueva"
            language="bash"
            wrongCode={`# Pulsar 'Permitir acceso a contactos' en TikTok/Instagram para buscar amigos`}
            errorText="Sube todos los teléfonos y correos de tus familiares, clientes y médicos a servidores externos."
            fixedCode={`# Rechaza la sincronización de agenda y busca manualmente solo a quien quieras seguir`}
            explanation="Tu agenda telefónica contiene datos personales de terceros que no dieron permiso."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Revisa hoy en los ajustes de Instagram/TikTok si dejaste activa la opción 'Sincronizar contactos' y desactívala."
            ]}
            solutionCode={`// Centro de cuentas / Privacidad -> Desconectar carga continua de contactos.`}
            language="bash"
            solutionExplanation="Corta la subida periódica de números nuevos de tu agenda."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-01" accentColor="red" objective="Comprendes la diferencia entre lo que publicas y la telemetría de fondo." />

          {/* CAP 2 */}
          <h2 id="auto-auditoria" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-red-600 shrink-0" /> 2. Auto-auditoría rápida: descubre qué sabe internet de ti hoy
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de cerrar puertas necesitas saber cuáles están abiertas. Hacer cinco búsquedas específicas sobre ti mismo en una ventana incógnita revela cuentas olvidadas de hace diez años, correos filtrados o teléfonos expuestos en buscadores.
          </p>
          <CodeBlock
            code={`// Búsquedas de auto-auditoría en buscador (en ventana privada):
"Tu Nombre Completo"
"Tu Nombre Completo" filetype:pdf
"tu_alias_frecuente"
"tu_correo@ejemplo.com"`}
            language="bash"
            title="busquedas_auto_auditoria.txt"
          />
          <CodeBlock
            code={`// También revisa cómo ven tus perfiles visitantes no conectados (sin sesión iniciada):
// Abre tu perfil público de Instagram, LinkedIn o X desde ventana incógnita.`}
            language="javascript"
            title="vista_incognito_perfil.js"
          />
          <MistakeCard
            title="Usar exactamente el mismo @alias en redes anónimas, foros técnicos, juegos y perfil laboral"
            language="bash"
            wrongCode={`@carlos_dev89 en LinkedIn, GitHub, Reddit, Discord y cuentas antiguas`}
            errorText="Permite unir en 30 segundos todas tus opiniones, horario real y perfiles en una sola búsqueda."
            fixedCode={`# Usa identificadores separados entre tu presencia profesional pública y tus hobbies privados`}
            explanation="Romper el enlace por alias único es la base de la compartimentación práctica."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Ejecuta hoy tu auto-auditoría en ventana privada buscando tu nombre completo entre comillas y anota 2 resultados antiguos que quieras cerrar o actualizar."
            ]}
            solutionCode={`// Perfiles olvidados en redes viejas, PDFs antiguos de eventos o currículums desactualizados con teléfono público.`}
            language="bash"
            solutionExplanation="Descubrir tu exposición actual te da un mapa claro de limpieza."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-02" accentColor="red" objective="Auditas tu propia huella pública desde la perspectiva de un extraño." />

          {/* CAP 3 */}
          <h2 id="permisos-redes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-red-600 shrink-0" /> 3. Permisos clave en Instagram, TikTok, Facebook y X
          </h2>
          <p>
            <strong>Introducción:</strong> Por defecto, la mayoría de redes configuran tus publicaciones como visibles para cualquiera y permiten encontrarte por teléfono o etiquetarte sin aprobación. Tres minutos de ajuste dejan tus perfiles personales bajo control.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Ajuste de Privacidad</th>
                  <th className="px-4 py-3 font-bold">Configuración recomendada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Búsqueda por teléfono/correo</td>
                  <td className="px-4 py-3 text-slate-700">Desactivada en todas las redes personales</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Etiquetado y menciones</td>
                  <td className="px-4 py-3 text-slate-700">Revisión manual antes de aparecer en tu perfil</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Estado de actividad / En línea</td>
                  <td className="px-4 py-3 text-slate-700">Apagado para evitar monitoreo de horarios reales</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Ajustes mínimos compartidos en Instagram / TikTok / X:
// 1. Perfil personal privado (si no eres creador público)
// 2. Desactivar "Mostrar estado de actividad"
// 3. Mensajes directos (DM): restringir a "Solo personas que sigues"`}
            language="javascript"
            title="ajustes_base_redes.js"
          />
          <CodeBlock
            code={`// En Facebook: usa "Limitar publicaciones pasadas" para pasar a Solo Amigos
// todo el historial público publicado años atrás con un único clic.`}
            language="javascript"
            title="limitar_historial_pasado.js"
          />
          <MistakeCard
            title="Creer que borrar el teléfono visible de tu biografía basta mientras 'Buscar por teléfono' sigue activo"
            language="bash"
            wrongCode={`# Dejar activado: "¿Quién puede encontrarte por tu número?" -> Todos`}
            errorText="Alguien que solo tenga tu número de WhatsApp encuentra al instante tus cuentas personales ocultas."
            fixedCode={`# Entra en Privacidad > Descubrimiento -> Desmarcar correo y teléfono`}
            explanation="Desconectar búsqueda por teléfono y correo protege tu identidad transversal."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Revisa en tu red social más usada quién puede enviarte mensajes directos y quién puede etiquetarte en fotos."
            ]}
            solutionCode={`// Mensajes: Solo seguidores mutuos/contactos. Etiquetas: Aprobación manual activada.`}
            language="bash"
            solutionExplanation="Frena de raíz spam, phishing por DM y etiquetas embarazosas."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-03" accentColor="red" objective="Cierras descubrimiento por teléfono, spam en DM y etiquetas automáticas." />

          {/* CAP 4 */}
          <h2 id="privacidad-linkedin" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 4. Privacidad profesional en LinkedIn sin perder oportunidades
          </h2>
          <p>
            <strong>Introducción:</strong> LinkedIn es necesario para empleo y negocio, por lo que no quieres esconderlo todo, pero sí evitar regalar tu teléfono directo o permitir que desconocidos copien tu árbol de contactos para ingeniería social corporativa.
          </p>
          <CodeBlock
            code={`// Balance profesional saludable en LinkedIn:
// Visible para reclutadores: experiencia, logros, habilidades, foto clara
// Oculto al público: lista de contactos, correo personal (usa correo dedicado/alias), teléfono`}
            language="javascript"
            title="perfil_linkedin_equilibrado.js"
          />
          <MistakeCard
            title="Subir tu CV en PDF con tu dirección física exacta de domicilio y documento nacional público"
            language="bash"
            wrongCode={`# CV adjunto público con: Calle Falsa 123, DNI, fecha completa de nacimiento`}
            errorText="Entrega gratis los datos exactos que bancos y servicios usan para verificar identidad."
            fixedCode={`# En CV público pon solo Ciudad/País y un correo profesional de contacto (envía datos legales solo al contratar)`}
            explanation="Ningún proceso inicial de selección necesita la dirección de tu casa."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Ajusta en LinkedIn Visibilidad > Quién puede ver tus conexiones a 'Solo tú'."
            ]}
            solutionCode={`// Configuración > Visibilidad > Conexiones -> Desactivado para terceros.`}
            language="bash"
            solutionExplanation="Protege tanto tu red de contactos como a tus propios clientes o colegas."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-04" accentColor="red" objective="Mantienes presencia profesional visible protegiendo datos sensibles." />

          {/* CAP 5 */}
          <h2 id="mensajeria-cifrada" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-red-600 shrink-0" /> 5. WhatsApp, Telegram y Signal: cifrado, grupos y copias en nube
          </h2>
          <p>
            <strong>Introducción:</strong> Aunque una app prometa cifrado, un ajuste descuidado puede dejar expuestos tus chats: por ejemplo copias sin cifrar en Google Drive o permitir que cualquier desconocido te agregue a grupos falsos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Mensajería</th>
                  <th className="px-4 py-3 font-bold">Cifrado E2EE por defecto</th>
                  <th className="px-4 py-3 font-bold">Ajuste clave necesario</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Signal</td>
                  <td className="px-4 py-3 text-slate-700">Sí (todo chat y llamada)</td>
                  <td className="px-4 py-3 text-slate-600">Activar bloqueo de registro PIN y nombre de usuario</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">WhatsApp</td>
                  <td className="px-4 py-3 text-slate-700">Sí en tránsito</td>
                  <td className="px-4 py-3 text-slate-600">Activar Copia cifrada E2EE + Grupos solo contactos + Verificación 2 pasos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Telegram</td>
                  <td className="px-4 py-3 text-slate-700">No (solo Chats Secretos)</td>
                  <td className="px-4 py-3 text-slate-600">Ocultar número telefónico a Todos y usar alias</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// 3 ajustes en 2 minutos para WhatsApp hoy mismo:
// 1. Ajustes > Cuenta > Verificación en dos pasos (PIN de 6 dígitos)
// 2. Ajustes > Privacidad > Grupos -> "Mis contactos"
// 3. Ajustes > Chats > Copia de seguridad > Copia cifrada de extremo a extremo -> Activar`}
            language="javascript"
            title="hardening_whatsapp.js"
          />
          <MistakeCard
            title="No activar el PIN de verificación en dos pasos en WhatsApp o Signal"
            language="bash"
            wrongCode={`# Confiar únicamente en el SMS de activación`}
            errorText="Si sufren SIM Swapping o leen tu código SMS en pantalla bloqueada, registran tu WhatsApp al instante."
            fixedCode={`# Configura PIN de verificación en dos pasos (distinto al de pantalla) con correo de recuperación`}
            explanation="Aunque intercepten tu SMS, sin ese PIN no pueden activar tu cuenta en otro teléfono."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Activa hoy mismo en WhatsApp/Telegram que solo 'Mis contactos' puedan añadirte a grupos."
            ]}
            solutionCode={`// Ajustes > Privacidad > Grupos -> Mis contactos.`}
            language="bash"
            solutionExplanation="Elimina invitaciones automáticas a estafas y grupos spam."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Diagnóstico y Chats"
            question="¿Por qué los chats normales diarios de Telegram requieren cuidado especial si tratas información confidencial?"
            options={[
              "Porque no usan cifrado extremo a extremo (E2EE) por defecto; solo los 'Chats Secretos' tienen E2EE",
              "Porque Telegram borra fotos cada minuto",
              "Porque WhatsApp bloquea a Telegram",
              "Porque los metadatos EXIF impiden enviar mensajes"
            ]}
            correctIndex={0}
            explanation="Correcto: los mensajes normales en Telegram se guardan en su nube; usa Chats Secretos o Signal para máxima confidencialidad."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-05" accentColor="red" objective="Aseguras tus plataformas de mensajería y copias de seguridad." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Metadatos, Rastreadores y OAuth</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: limpieza EXIF, links sin tracking, OAuth, alias e IA.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="metadatos-exif" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-red-600 shrink-0" /> 6. Metadatos EXIF ocultos en fotos y ubicación GPS antes de subir
          </h2>
          <p>
            <strong>Introducción:</strong> Cada foto tomada con tu smartphone incrusta de fábrica una ficha invisible (<strong>EXIF</strong>) con modelo exacto de teléfono, hora al segundo y coordenadas GPS de metros de precisión. Limpiar esos metadatos antes de enviar archivos o subirlos a foros elimina esa fuga silenciosa.
          </p>
          <CodeBlock
            code={`# Ver metadatos ocultos de una imagen y borrarlos de forma segura con ExifTool
exiftool foto_original.jpg | grep -i gps
exiftool -all= -overwrite_original foto_limpia.jpg`}
            language="bash"
            title="limpiar_metadatos_exif.sh"
            output="1 image files updated"
          />
          <CodeBlock
            code={`// Alternativa rápida en móvil antes de enviar una foto sensible:
// Desactiva "Etiquetas de ubicación" en ajustes de la cámara o limpia metadatos al compartir`}
            language="javascript"
            title="desactivar_gps_camara.js"
          />
          <MistakeCard
            title="Enviar fotos por WhatsApp usando opción 'Enviar como Documento' creyendo que solo mejora calidad"
            language="bash"
            wrongCode={`# Enviar foto de documento personal o vivienda como Archivo/Documento`}
            errorText="Como no recomprime la foto, entrega intactas las coordenadas GPS exactas de tu casa."
            fixedCode={`# Ejecuta exiftool -all= o desactiva ubicación en la app de cámara antes de enviar archivos originales`}
            explanation="Conocer qué rutas conservan EXIF te evita filtrar direcciones privadas por error."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Revisa los ajustes de tu app Cámara en el teléfono y verifica si 'Guardar ubicación' está encendido por defecto."
            ]}
            solutionCode={`// Si no necesitas mapa en tu galería, apaga 'Etiqueta de ubicación / GPS' en cámara y usa galería sin ubicación en archivos compartidos.`}
            language="bash"
            solutionExplanation="Corta la generación de coordenadas desde el origen."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-06" accentColor="red" objective="Inspeccionas y limpias metadatos EXIF antes de compartir fotos." />

          {/* CAP 7 */}
          <h2 id="rastreadores-urls" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-red-600 shrink-0" /> 7. Rastreadores web, píxeles ocultos y limpieza de parámetros URL
          </h2>
          <p>
            <strong>Introducción:</strong> Al pulsar "Compartir enlace" desde Instagram, TikTok o X se añade una cola larga como <code>?igsh=MzRlOD...</code>. Esa etiqueta conecta directamente tu perfil con la persona que abre tu enlace. Limpiar la URL y navegar en contenedores aísla ese cruce.
          </p>
          <CodeBlock
            code={`// Limpiador rápido en JavaScript para quitar parámetros de seguimiento al compartir URLs
function limpiarUrlTracking(urlStr) {
  const u = new URL(urlStr);
  ['fbclid', 'gclid', 'igsh', 'si', 'utm_source', 'utm_medium'].forEach((p) => u.searchParams.delete(p));
  return u.toString();
}
console.log(limpiarUrlTracking('https://ejemplo.com/guia?utm_source=ig&fbclid=123'));`}
            language="javascript"
            title="limpiar_tracking_urls.js"
            output="https://ejemplo.com/guia"
          />
          <CodeBlock
            code={`// En navegadores modernos: clic derecho -> "Copiar enlace sin rastreo" (Firefox / Brave)`}
            language="bash"
            title="copiar_enlace_limpio.txt"
          />
          <MistakeCard
            title="Abrir enlaces de redes usando el navegador integrado dentro de Instagram o TikTok"
            language="bash"
            wrongCode={`# Navegar por tiendas o bancos dentro del WebView integrado de una red social`}
            errorText="La app controla el contenedor web integrado y puede registrar pulsaciones e interacciones."
            fixedCode={`# Pulsa siempre los tres puntos > "Abrir en navegador del sistema" (Chrome/Safari/Firefox)`}
            explanation="Tu navegador externo aplica bloqueadores, gestor de contraseñas y protección anti-rastreo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Limpia manualmente esta URL antes de reenviarla a un grupo: https://noticias.com/articulo?utm_source=x&fbclid=ABC123."
            ]}
            solutionCode={`// https://noticias.com/articulo`}
            language="javascript"
            solutionExplanation="Eliminar todo parámetro de campaña protege tanto a quien envía como a quien abre."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-07" accentColor="red" objective="Limpias enlaces compartidos y evitas navegadores internos integrados." />

          {/* CAP 8 */}
          <h2 id="limpieza-oauth" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-red-600 shrink-0" /> 8. Apps conectadas ('Iniciar sesión con...') y limpieza OAuth
          </h2>
          <p>
            <strong>Introducción:</strong> Cada test divertido, editor de fotos online o web temporal donde pulsaste <em>"Continuar con Google/Facebook"</em> conserva un token OAuth activo. Auditar y revocar apps viejas tarda dos minutos y cierra docenas de accesos olvidados.
          </p>
          <CodeBlock
            code={`// Dónde revocar aplicaciones conectadas hoy:
// Google:    myaccount.google.com/permissions
// Meta/FB:   Configuración > Apps y sitios web
// X/Twitter: Configuración > Seguridad > Aplicaciones y sesiones > Apps conectadas`}
            language="bash"
            title="rutas_revocar_oauth.txt"
          />
          <CodeBlock
            code={`// Criterio simple de limpieza: si no reconoces la app o no la usas en 6 meses -> Revocar acceso`}
            language="javascript"
            title="regla_6_meses_oauth.js"
          />
          <MistakeCard
            title="Conectar aplicaciones gratuitas pidiendo permiso 'Ver, editar o enviar correos / publicaciones'"
            language="bash"
            wrongCode={`# Aceptar todos los permisos OAuth sin leer las casillas seleccionadas`}
            errorText="Puede dar permiso permanente de lectura a tu bandeja o agenda."
            fixedCode={`# Lee qué casillas pide la pantalla OAuth y desmarca permisos que la app no necesita`}
            explanation="Para webs puntuales usa un alias de correo con contraseña del gestor en vez de OAuth."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Entra hoy en myaccount.google.com/permissions (o equivalente en Apple/Meta) y revoca al menos 3 apps que ya no uses."
            ]}
            solutionCode={`// Clic en cada aplicación vieja > "Eliminar todas las conexiones que tienes con...".`}
            language="bash"
            solutionExplanation="Reduce tu superficie de exposición en terceros sin afectar tu uso diario."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-08" accentColor="red" objective="Auditas y revocas integraciones OAuth obsoletas periódicamente." />

          {/* CAP 9 */}
          <h2 id="alias-identidades" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-red-600 shrink-0" /> 9. Separación de identidades: alias de correo y cuentas compartimentadas
          </h2>
          <p>
            <strong>Introducción:</strong> Dar tu mismo correo principal en tiendas, redes sociales, newsletters y bancos permite que cualquier base filtrada conecte toda tu vida y llene de phishing tu bandeja importante. Usar <strong>alias de correo</strong> (<em>SimpleLogin</em>, <em>iCloud Hide My Email</em>, <em>DuckDuckGo Email</em>) resuelve esto limpiamente.
          </p>
          <CodeBlock
            code={`// Compartimentación en 3 correos o alias separados:
// - Correo Raíz (privado): SOLO bancos y servicios críticos, jamás en perfiles públicos
// - Correo Profesional:    CV, LinkedIn y clientes
// - Alias por servicio:    tiendaropa.x82k@alias.me (si manda spam, apagas solo ese alias)`}
            language="javascript"
            title="esquema_alias_3_niveles.js"
          />
          <CodeBlock
            code={`// Ventaja extra de detección temprana: si llega phishing al alias exclusivo de 'tiendaX',
// sabes al instante exactamente qué empresa filtró o vendió tu correo.`}
            language="javascript"
            title="trazabilidad_alias.js"
          />
          <MistakeCard
            title="Usar únicamente trucos tipo nombre+tienda@gmail.com esperando privacidad anónima"
            language="bash"
            wrongCode={`# Creer que carlos+foro@gmail.com oculta tu correo real`}
            errorText="Quitar '+foro' trivialmente revela carlos@gmail.com a cualquiera; solo sirve para filtros locales."
            fixedCode={`# Usa alias aleatorios reales independientes (ej. Apple Ocultar mi correo o SimpleLogin)`}
            explanation="Un alias aleatorio no revela tu dirección raíz subyacente."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Prueba generar 1 alias gratuito (con DuckDuckGo Email Protection, SimpleLogin o iCloud+) para tu próxima suscripción."
            ]}
            solutionCode={`// Todos los mensajes reenviados siguen llegando a tu bandeja pero con el botón 'Desactivar alias' disponible.`}
            language="bash"
            solutionExplanation="Desactivas spam o cuentas molestas en un clic."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-09" accentColor="red" objective="Compartimentas registros usando alias de correo reales." />

          {/* CAP 10 */}
          <h2 id="biometria-e-ia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 10. Datos biométricos, etiquetado facial y entrenamiento de IA
          </h2>
          <p>
            <strong>Introducción:</strong> Muchas plataformas activan por defecto opciones para usar tus publicaciones públicas, fotos y chats no cifrados en entrenamiento de modelos generativos o reconocimiento facial. Revisar los interruptores de <strong>Opt-Out de IA</strong> y limitar fotos de alta resolución de tu rostro protege tu imagen a largo plazo.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Dato sensible</th>
                  <th className="px-4 py-3 font-bold">Riesgo principal</th>
                  <th className="px-4 py-3 font-bold">Medida recomendada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Rostro frontal HD</td>
                  <td className="px-4 py-3 text-slate-700">Reconocimiento facial o suplantación</td>
                  <td className="px-4 py-3 text-slate-600">Limitar etiquetas y usar perfil privado</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Audios largos públicos</td>
                  <td className="px-4 py-3 text-slate-700">Síntesis/clonación de voz para engaños</td>
                  <td className="px-4 py-3 text-slate-600">Acordar palabra clave familiar offline</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Historial chats IA</td>
                  <td className="px-4 py-3 text-slate-700">Retención en entrenamiento futuro</td>
                  <td className="px-4 py-3 text-slate-600">Desactivar entrenamiento y omitir DNI/contratos</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Controles clave de privacidad biométrica y datos para IA:
// 1. Apagar sugerencias automáticas de etiquetado facial en fotos de amigos
// 2. Revisar en Meta / X / LinkedIn la casilla "Uso de mis datos para entrenar IA generativa" -> Opt-out
// 3. Evitar subir audios largos o retratos públicos si no deseas exposición biométrica`}
            language="javascript"
            title="controles_biometria_ia.js"
          />
          <CodeBlock
            code={`// Regla práctica al usar asistentes de IA: sustituye siempre nombres reales, DNI o cuentas bancarias
// por marcadores neutros como [CLIENTE_A] o [EMPRESA_X] antes de copiar el texto.`}
            language="javascript"
            title="anonimizar_antes_de_ia.js"
          />
          <MistakeCard
            title="Subir documentos oficiales o notas de voz largas a chats gratuitos públicos de IA sin revisar políticas"
            language="bash"
            wrongCode={`# Pegar contratos médicos, DNI o datos de clientes en chats sin opt-out ni plan privado`}
            errorText="Muchas versiones gratuitas retienen conversaciones para revisión o entrenamiento."
            fixedCode={`# Activa "No entrenar con mis chats" / Chats Temporales y anonimiza siempre nombres/documentos`}
            explanation="Una vez que los datos salen a historiales públicos o terceros es difícil retirarlos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Revisa en Configuración de privacidad de tu red principal si existe formulario o interruptor de oposición (Opt-Out) para uso en IA."
            ]}
            solutionCode={`// Busca "Privacidad > Datos para entrenamiento de IA" u "Oposición al uso de información".`}
            language="bash"
            solutionExplanation="Ejercer el opt-out formal toma menos de 2 minutos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Metadatos y OAuth"
            question="¿Por qué es mejor usar un alias aleatorio (SimpleLogin / Hide My Email) que el truco nombre+tienda@gmail.com cuando quieres privacidad real?"
            options={[
              "Porque nombre+etiqueta revela fácilmente tu dirección base al borrar lo que sigue al '+', mientras que un alias aleatorio no",
              "Porque +etiqueta borra las fotos EXIF",
              "Porque Google prohíbe los alias aleatorios",
              "Porque OAuth no usa correos"
            ]}
            correctIndex={0}
            explanation="Correcto: los alias aleatorios ocultan por completo tu bandeja real."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-10" accentColor="red" objective="Controlas datos biométricos, apps OAuth y opciones de entrenamiento IA." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Publicidad, Criterio y Borrado Legal</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: desactivar seguimiento, qué no publicar, derechos ARCO y anti-clones.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="desactivar-anuncios" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <EyeOff className="w-8 h-8 text-red-600 shrink-0" /> 11. Desactivar seguimiento publicitario en Google, Meta y Apple
          </h2>
          <p>
            <strong>Introducción:</strong> Aunque apagues la publicidad personalizada seguirás viendo anuncios, pero dejarán de perfilar tus intereses médicos, compras externas o ubicaciones recientes. En iOS/Android puedes además reiniciar y restringir el <strong>ID publicitario del dispositivo</strong>.
          </p>
          <CodeBlock
            code={`// Controles concretos de publicidad y seguimiento fuera de la app:
// 1. Meta (Centro de Cuentas > Tu información > Actividad fuera de las tecnologías de Meta -> Desconectar)
// 2. Google (myadcenter.google.com -> Personalización de anuncios: Desactivada)
// 3. Teléfono móvil: iOS "Solicitar a las apps que no rastreen" / Android "Eliminar ID de publicidad"`}
            language="javascript"
            title="desactivar_tracking_anuncios.js"
          />
          <MistakeCard
            title="Limpiar cookies una vez y dejar activo 'Actividad fuera de Meta' o el ID publicitario del teléfono"
            language="bash"
            wrongCode={`# Borrar historial local mientras las apps comparten eventos por identificador publicitario`}
            errorText="El cruce entre apps móviles sigue vinculando tus compras al perfil social."
            fixedCode={`# Borra el ID publicitario en Ajustes del teléfono y desconecta la actividad futura fuera de Meta`}
            explanation="Cortar la sincronización server-to-server es clave además de bloquear cookies."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Desactiva hoy 'Solicitar no rastrear' / 'Eliminar ID de publicidad' dentro de Privacidad de tu smartphone."
            ]}
            solutionCode={`// Android: Ajustes > Privacidad > Anuncios > Eliminar ID. iPhone: Privacidad > Rastreo > Desactivar.`}
            language="bash"
            solutionExplanation="Impide que distintas apps crucen tu comportamiento entre sí."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-11" accentColor="red" objective="Limitas perfilado publicitario tanto en navegador como en tu teléfono." />

          {/* CAP 12 */}
          <h2 id="criterio-publicacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <UserX className="w-8 h-8 text-red-600 shrink-0" /> 12. Qué compartir (y qué omitir) sobre viajes, trabajo y familia
          </h2>
          <p>
            <strong>Introducción:</strong> El mayor fallo de privacidad no es técnico sino de contexto: subir la foto de tu tarjeta de embarque (el código de barras contiene tus datos de reserva), anunciar que tu casa está vacía dos semanas o mostrar fachadas, placas vehiculares y escudos de colegios de menores.
          </p>
          <CodeBlock
            code={`// Lista roja de cosas que NUNCA publicar en redes abiertas (ni en Stories temporales):
// - Códigos QR / barras de boletos de avión o entradas a eventos
// - Llaves físicas en primer plano o credenciales laborales colgadas al cuello
// - Ubicación en tiempo real ("Solo en casa..." / check-in directo) -> publica tras regresar
// - Uniformes escolares con nombre del colegio o placas de automóvil`}
            language="javascript"
            title="criterio_que_no_publicar.js"
          />
          <CodeBlock
            code={`// Regla simple para menores de edad en redes familiares:
// Nunca publicar uniforme con nombre del colegio, ubicación en vivo ni horarios fijos de rutina.`}
            language="javascript"
            title="proteccion_menores_red.js"
          />
          <MistakeCard
            title="Subir historias 'Saliendo 15 días de viaje por Europa!' con perfil abierto"
            language="bash"
            wrongCode={`# Transmitir ubicación en tiempo real dejando claro que la vivienda queda vacía`}
            errorText="Informa al instante a cualquiera que vigile tu perfil público."
            fixedCode={`# Comparte las fotos del viaje al volver a casa o únicamente en lista privada de mejores amigos`}
            explanation="Publicar en diferido (al regresar) te da exactamente el mismo recuerdo con cero riesgo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "¿Por qué no debes subir nunca una foto celebrando tu boleto de avión mostrando el código de barras o el código PNR?"
            ]}
            solutionCode={`// Con apellido + código PNR o lector del código de barras cualquiera entra a la web de la aerolínea y puede ver pasaporte o cancelar tu vuelo.`}
            language="javascript"
            solutionExplanation="Ese código de 6 letras junto a tu apellido actúa como contraseña de tu reserva."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-12" accentColor="red" objective="Aplicas criterio práctico evitando exponer reservas, rutinas y menores." />

          {/* CAP 13 */}
          <h2 id="borrado-cuentas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-red-600 shrink-0" /> 13. Cerrar cuentas antiguas y ejercer derechos de borrado (ARCO/GDPR)
          </h2>
          <p>
            <strong>Introducción:</strong> Cada cuenta vieja que dejaste abandonada en 2016 con contraseña reutilizada sigue expuesta a futuras filtraciones. Descarga primero una copia si conservas fotos allí y luego ejecuta <strong>eliminación permanente</strong> (no solo "desactivar temporalmente") o solicita borrado legal.
          </p>
          <CodeBlock
            code={`// Modelo breve de solicitud de supresión de datos personales (GDPR / Leyes ARCO):
"Asunto: Solicitud de supresión de cuenta y datos personales
Por medio de la presente solicito la eliminación definitiva de la cuenta asociada a [tu_alias_o_correo]
y la supresión de los datos personales conservados que ya no sean necesarios por obligación legal."`}
            language="bash"
            title="plantilla_solicitud_borrado.txt"
          />
          <MistakeCard
            title="Elegir 'Desactivar cuenta temporalmente' pensando que la borra de los servidores"
            language="bash"
            wrongCode={`# Pulsar "Desactivar cuenta" en lugar de "Eliminar cuenta permanentemente"`}
            errorText="Desactivar solo oculta el perfil; tus datos y riesgos siguen intactos en la base de datos."
            fixedCode={`# Busca siempre 'Eliminar cuenta de forma permanente' tras descargar tu archivo de respaldo`}
            explanation="Solo la eliminación definitiva cumple la limpieza real de tu huella."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Localiza 2 cuentas viejas de servicios que no usas desde hace más de 2 años y solicita su cierre definitivo."
            ]}
            solutionCode={`// Descarga tus datos si los necesitas -> Borrar permisos OAuth -> Eliminar cuenta permanentemente.`}
            language="bash"
            solutionExplanation="Menos cuentas activas = menos probabilidades de caer en futuras brechas."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Publicidad y Borrado"
            question="¿Por qué debes elegir 'Eliminar cuenta permanentemente' en vez de 'Desactivar cuenta' cuando cierras una red social vieja?"
            options={[
              "Porque desactivar solo oculta el perfil mientras tus datos siguen guardados y expuestos a futuras filtraciones de esa plataforma",
              "Porque desactivar borra los metadatos EXIF de tu PC",
              "Porque desactivar impide usar alias de correo",
              "Porque GDPR prohíbe desactivar cuentas"
            ]}
            correctIndex={0}
            explanation="Correcto: solo la supresión definitiva reduce tu huella y superficie histórica."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-13" accentColor="red" objective="Eliminas cuentas olvidadas y ejerces solicitudes formales de borrado." />

          {/* CAP 14 */}
          <h2 id="anti-suplantacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 14. Mensajería privada y prevención de suplantación de identidad
          </h2>
          <p>
            <strong>Introducción:</strong> Una estafa habitual en Instagram, Telegram o LinkedIn consiste en copiar tu foto de perfil pública y crear un usuario casi idéntico (<code>@ana.gomez_</code>) para escribir a tus seguidores ofreciendo inversiones falsas o pidiendo dinero urgente.
          </p>
          <CodeBlock
            code={`// Cómo reaccionar rápido si alguien clona tu perfil para estafar a tus amigos:
// 1. Publica aviso visible en tu historia/estado: "Cuidado, esta cuenta clonada NO soy yo"
// 2. Oculta temporalmente la lista visible de tus seguidores si es perfil personal
// 3. Reporta en la plataforma por "Suplantación de identidad" con enlace directo al perfil real`}
            language="javascript"
            title="respuesta_perfil_clonado.js"
          />
          <CodeBlock
            code={`// Verificación cruzada en familia: si un contacto pide dinero por DM o cambio de número,
// haz una llamada de voz corta a su teléfono antiguo guardado antes de responder.`}
            language="javascript"
            title="verificacion_cruzada_clon.js"
          />
          <MistakeCard
            title="Mantener tu lista completa de seguidores y seguidos pública si recibes intentos de clonación"
            language="bash"
            wrongCode={`# Dejar lista de amigos/familiares abierta -> el estafador elige a tus contactos uno por uno`}
            errorText="Facilita que el perfil falso envíe mensajes personalizados directamente a tu círculo cercano."
            fixedCode={`# Pasar cuentas personales a privadas y limitar visibilidad de amigos (en Facebook 'Solo yo')`}
            explanation="Ocultar tu grafo de contactos impide que un clonador sepa a quién escribir en tu nombre."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Verifica en Facebook quién puede ver tu lista de amigos y cámbialo a 'Solo yo'."
            ]}
            solutionCode={`// Configuración y privacidad > Cómo pueden encontrarte y contactarte > ¿Quién puede ver tu lista de amigos? -> Solo yo.`}
            language="bash"
            solutionExplanation="Es una de las protecciones más eficaces frente a estafas a tus familiares."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-14" accentColor="red" objective="Cierras listas de contactos y sabes responder ante clones." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Higiene Digital Sostenible</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: rutina semestral de 20 minutos para mantener todo bajo control.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="rutina-semestral" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-red-600 shrink-0" /> 15. Rutina semestral de higiene digital y privacidad sostenible
          </h2>
          <p>
            <strong>Introducción:</strong> Las plataformas añaden funciones y cambian valores predeterminados cada pocos meses. Dedicar veinte minutos cada seis meses mantiene tu privacidad social al día sin estrés ni paranoia.
          </p>
          <CodeBlock
            code={`// Agenda cada 6 meses (20 minutos):
// Min 0-5:   Auto-auditoría de nombre en incógnito + Have I Been Pwned
// Min 5-10:  Revocar apps OAuth sin uso en Google / Meta / Apple / X
// Min 10-15: Revisar privacidad de nuevas funciones e IA en ajustes de cada red
// Min 15-20: Borrar 1 o 2 cuentas antiguas innecesarias`}
            language="javascript"
            title="rutina_semestral_privacidad.js"
          />
          <MistakeCard
            title="Configurar la privacidad una vez hace 4 años y nunca volver a mirar cambios de política"
            language="bash"
            wrongCode={`# No revisar ajustes tras lanzamientos nuevos de la red social`}
            errorText="Muchas funciones nuevas (mapas de ubicación en vivo, opt-in de IA, hilos públicos) se activan automáticamente."
            fixedCode={`# Repaso rápido de 20 minutos en enero y julio mirando solo Seguridad y Privacidad`}
            explanation="Un hábito semestral en calendario mantiene bajo control cualquier cambio silencioso."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige uno de los 6 checklists siguientes y aplícalo hoy sobre tu red social principal."
            ]}
            solutionCode={`// Empieza por el Checklist 1 (Auditoría de 10 minutos en redes) y el Checklist 3 (Limpiar apps OAuth).`}
            language="bash"
            solutionExplanation="Pequeños ajustes concretos hoy ofrecen protección real inmediata."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Qué medida simple frena inmediatamente el riesgo de que perfiles clonados escriban en tu nombre a familiares y amigos?"
            options={[
              "Poner tu lista de amigos/seguidores en privada ('Solo yo') y activar aprobación manual de etiquetas",
              "Enviar fotos sin borrar metadatos EXIF",
              "Usar el mismo @alias en todos los sitios de internet",
              "Aceptar todas las apps conectadas OAuth"
            ]}
            correctIndex={0}
            explanation="Correcto: ocultar tu grafo de contactos dificulta enormemente los ataques de suplantación dirigida."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-15" accentColor="red" objective="Mantienes tu huella social limpia con una rutina semestral ligera." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-red-600 shrink-0" /> 6 Checklists y Herramientas Prácticas de Privacidad
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Auditoría express de privacidad en 10 minutos para tus redes</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`[ ] Apagar búsqueda por teléfono y correo
[ ] Apagar sincronización continua de agenda de contactos
[ ] Pasar lista de amigos/conexiones a privada
[ ] Activar revisión manual de etiquetas
[ ] Restringir quién te añade a grupos a 'Mis contactos'`}
              language="bash"
              title="proyecto_1_auditoria_redes.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Script/comando para limpiar EXIF antes de compartir carpetas de fotos</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`# Elimina coordenadas GPS, número de serie y cámara de todas las JPG de una carpeta
exiftool -all= -overwrite_original ./fotos_para_compartir/*.jpg`}
              language="bash"
              title="proyecto_2_limpiar_carpeta_exif.sh"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Plan de limpieza OAuth ("Iniciar sesión con...")</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "revisar": ["Google Permissions", "Apple ID Apps", "Meta Apps y Sitios", "X Connected Apps"],
  "regla": "Revocar toda integración sin uso en los últimos 6 meses o que pida permisos de correo/agenda."
}`}
              language="json"
              title="proyecto_3_limpieza_oauth.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Mapa de compartimentación de correos y alias</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "nivel1_banca_gobierno": "correo_raiz_secreto@ejemplo.com (jamás público)",
  "nivel2_trabajo": "nombre.apellido@trabajo.com (CV y LinkedIn)",
  "nivel3_redes_y_tiendas": "alias_unico_aleatorio por servicio"
}`}
              language="json"
              title="proyecto_4_mapa_alias.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Función limpia para compartir URLs sin parámetros de seguimiento</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`function urlLimpiaParaCompartir(raw) {
  const u = new URL(raw);
  for (const k of [...u.searchParams.keys()]) {
    if (k.startsWith('utm_') || ['fbclid', 'gclid', 'igsh', 'si'].includes(k)) u.searchParams.delete(k);
  }
  return u.toString();
}`}
              language="javascript"
              title="proyecto_5_limpiador_links.js"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Plantilla de solicitud formal de borrado de datos (ARCO / GDPR)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`Asunto: Ejercicio del derecho de supresión / cancelación de datos personales
Estimado equipo de Privacidad:
Solicito la eliminación permanente de mi cuenta vinculada al identificador [correo/usuario]
y confirmación escrita del borrado conforme a la normativa de protección de datos aplicable.`}
              language="bash"
              title="proyecto_6_solicitud_arco.txt"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-red-600 shrink-0" /> Glosario de Privacidad y Huella Digital (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-red-600 shrink-0" /> Preguntas Frecuentes sobre Privacidad Social
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-red-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
            <h2 className="text-xl font-black text-slate-900 font-outfit mb-3 mt-0">Fuentes y herramientas recomendadas</h2>
            <ul className="space-y-2.5 text-sm text-slate-700 list-disc pl-5 mb-6">
              <li><a href="https://ssd.eff.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">EFF Surveillance Self-Defense — Guías claras de privacidad digital <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.privacyguides.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Privacy Guides — Herramientas auditadas independientes <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://haveibeenpwned.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Have I Been Pwned — Revisar exposiciones históricas de correos <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Renovando las claves de tus cuentas sociales mientras limpias tus perfiles?</span>
              <Link href="/herramientas/generador-contrasenas" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Generador de Contraseñas Seguras
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="privacidad-redes-sociales" />

          <div className="bg-red-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Completa Tu Defensa con Ciberseguridad Personal
              </h2>
              <p className="text-red-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Refuerza gestores de contraseñas, Passkeys, copias 3-2-1 y defensa anti-phishing en nuestra guía práctica paso a paso.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/ciberseguridad-personal" className="no-underline bg-white text-red-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-50 transition-all shadow-lg flex items-center gap-2">
                  Ciberseguridad Personal <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/seguridad-desarrolladores" className="no-underline bg-red-700 text-white border border-red-400/50 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-800 transition-all shadow-lg flex items-center gap-2">
                  Seguridad para Devs <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
