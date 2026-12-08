import Link from 'next/link';
import Image from 'next/image';
import {
  EyeOff, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Lock, UserX, Search, MessageSquareLock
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
  { term: "Huella Digital", definition: "Rastro completo de publicaciones, fotos, likes, comentarios y registros públicos asociados a tu nombre.", example: "Buscar \"Tu Nombre\" en buscadores desde ventana privada" },
  { term: "Metadatos EXIF", definition: "Información oculta dentro de archivos JPG/HEIC/PNG con modelo de cámara, fecha exacta y coordenadas GPS.", example: "Desactivar etiquetas de ubicación en la app de cámara" },
  { term: "E2EE (Cifrado de Extremo a Extremo)", definition: "Cifrado donde solo emisor y receptor tienen las llaves; ni el servidor ni terceros pueden leer los mensajes.", example: "Signal y chats por defecto de WhatsApp" },
  { term: "Copia en la Nube sin Cifrar", definition: "Respaldo automático de chats (Drive/iCloud) que puede anular el cifrado E2EE si no activas copia cifrada con clave.", example: "Activar 'Copia de seguridad cifrada' en WhatsApp" },
  { term: "Píxel de Rastreo (Tracker)", definition: "Imagen invisible o script en webs externas que avisa a redes publicitarias exactamente qué páginas visitas.", example: "Bloqueado con Firefox ETP o uBlock Origin" },
  { term: "Parámetros UTM / fbclid", definition: "Etiquetas añadidas al final de enlaces compartidos (?igsh=..., ?fbclid=...) para cruzar quién compartió qué link con quién.", example: "Compartir URL limpia hasta antes del signo ?" },
  { term: "Permiso OAuth ('Entrar con...')", definition: "Token persistente que permite a una app de terceros leer datos de tu perfil Google/Facebook hasta que lo revoques.", example: "Borrar juegos o quizzes viejos conectados" },
  { term: "Alias de Correo", definition: "Dirección secundaria que reenvía mensajes a tu bandeja principal permitiendo filtrar o apagar spam de una tienda.", example: "SimpleLogin, DuckDuckGo Email o iCloud Ocultar mi correo" },
  { term: "Data Broker", definition: "Empresa que recopila y vende bases con domicilios, teléfonos, edades e historial público entre bases de datos.", example: "Solicitar exclusión (opt-out) en directorios públicos" },
  { term: "Doxing", definition: "Publicación maliciosa de dirección física, teléfono o lugar de trabajo de una persona cruzando pistas sueltas.", example: "Evitar fotos de fachada, buzón o placa vehicular" },
  { term: "Compartimentación", definition: "Separar correos, alias o perfiles entre trabajo, banca y ocio para que una filtración no conecte toda tu vida.", example: "Correo bancario distinto al correo de redes sociales" },
  { term: "Opt-Out", definition: "Opción legal o ajuste de plataforma para excluir tus publicaciones del entrenamiento de IA o anuncios personalizados.", example: "Ajustes de privacidad → Uso de datos para IA" },
  { term: "Derechos ARCO / GDPR", definition: "Derechos legales de Acceso, Rectificación, Cancelación/Supresión y Oposición sobre tus datos personales en empresas.", example: "Enviar solicitud formal de borrado definitivo de cuenta" },
  { term: "Activity Off-Platform (Actividad fuera de Meta)", definition: "Registro que bancos, apps o tiendas comparten con redes sobre tus visitas o compras fuera de la propia app.", example: "Desconectar historial futuro en Centro de Cuentas" },
  { term: "Sharenting", definition: "Publicación excesiva de fotos, rutinas escolares y datos de menores por parte de familiares en perfiles abiertos.", example: "Proteger rostro y evitar uniformes escolares visibles" },
  { term: "OSINT Personal", definition: "Revisión ordenada con fuentes abiertas para descubrir qué datos tuyos siguen indexados en Google o directorios.", example: "Buscar tu nombre y correo entre comillas en ventana privada" },
  { term: "Verificación de Identidad (Badge)", definition: "Marca o canal secundario oficial para demostrar autenticidad y denunciar rápidamente cuentas clonadas.", example: "Reportar suplantación desde el perfil original" },
  { term: "Navegación en Contenedores", definition: "Aislar cookies de redes sociales en una pestaña dedicada (ej. Firefox Multi-Account Containers) para frenar seguimiento cruzado.", example: "Contenedor exclusivo para Meta y TikTok" },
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
    a: "En Ajustes → Privacidad → Grupos cambia de 'Todos' a 'Mis contactos'. Con ese único cambio de 10 segundos desaparece el spam automático de grupos."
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
    dateModified: '2026-12-07',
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
            Recupera el control de lo que compartes sin desaparecer de internet: 15 capítulos prácticos con checklists interactivos por plataforma para auditar tu huella digital, cerrar permisos ocultos, limpiar metadatos EXIF y frenar rastreo y suplantaciones.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-red-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><UserX className="w-4 h-4 text-red-600" /> Redes + Mensajería</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-red-600" /> Checklists interactivos + Glosario</span>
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
            Lo que publicas conscientemente en pantalla —tu foto de perfil, biografía, historias o comentarios— representa apenas una fracción pequeña de lo que cada plataforma almacena sobre ti. En segundo plano viaja un flujo continuo de <strong>telemetría silenciosa</strong>: tu dirección IP aproximada, redes Wi-Fi cercanas, modelo exacto de teléfono, cuánto tiempo te detienes frente a un video y qué sitios externos visitas cuando esos portales incluyen botones sociales o píxeles publicitarios.
          </p>
          <p>
            Reducir esa huella no exige borrar tus cuentas ni aislarte de familia o clientes. El objetivo práctico es recortar los permisos que no aportan valor al uso diario: negar la carga continua de tu agenda telefónica, limitar el acceso a ubicación a «Solo al usar» o «Nunca», y abrir las redes que apenas consultas desde un navegador con protección anti-rastreo en lugar de mantener diez apps con permisos en segundo plano.
          </p>
          <ScenarioCompareCard
            title="Lo que ves vs. lo que registra la plataforma en segundo plano"
            subtitle="Separar exposición visible y telemetría silenciosa permite actuar donde realmente fuga información."
            accentColor="rose"
            scenarios={[
              {
                label: "Huella visible (lo que publicas)",
                badge: "Control directo",
                tone: "amber",
                metrics: [
                  { label: "Perfil y biografía", value: "Nombre, ciudad, enlaces" },
                  { label: "Contenido activo", value: "Fotos, videos, comentarios" },
                  { label: "Grafo social", value: "Seguidores y etiquetas" },
                ],
                summary: "Se corrige revisando visibilidad de perfil, limpiando publicaciones viejas y aprobando etiquetas manualmente.",
              },
              {
                label: "Telemetría silenciosa (en segundo plano)",
                badge: "Alto impacto oculto",
                tone: "rose",
                metrics: [
                  { label: "Agenda sincronizada", value: "Teléfonos de terceros" },
                  { label: "Sensores y red", value: "GPS, Wi-Fi, dispositivo" },
                  { label: "Actividad externa", value: "Píxeles en tiendas y webs" },
                ],
                summary: "Se recorta revocando permisos del sistema operativo, borrando agenda subida y bloqueando rastreo externo.",
              },
            ]}
            takeaway="Una cuenta privada con ubicación continua y agenda sincronizada sigue entregando tu red real de contactos y rutinas diarias."
          />
          <MythVsEvidenceCard
            title="Sincronizar la libreta de contactos al instalar una app"
            mythLabel="Error frecuente"
            myth="Pulsar «Permitir acceso a contactos» en Instagram, TikTok o Telegram para encontrar rápido a conocidos."
            consequence="Sube los teléfonos y correos de familiares, médicos, clientes y colegas a servidores externos para cruzar grafos sociales sin su consentimiento."
            evidenceLabel="Práctica recomendada"
            evidence="Rechaza la sincronización de agenda desde el primer aviso, elimina los contactos ya cargados en el centro de privacidad y busca manualmente solo a quien quieras seguir."
            explanation="Tu libreta telefónica contiene datos personales de terceros que no eligieron compartir su número con esa plataforma."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Abre los ajustes de tu red social más usada y comprueba si «Sincronizar contactos» sigue activado.",
              "Revisa en Ajustes del sistema operativo (iOS o Android) el permiso de Ubicación de Instagram, TikTok y Facebook y cámbialo a «Nunca» o «Solo al usar la app»."
            ]}
            solutionText={`1. En Instagram / Meta: Centro de cuentas → Tu información y permisos → Subir contactos → Desactivar en cada perfil.\n2. En TikTok: Perfil → Menú → Ajustes y privacidad → Privacidad → Sincronizar contactos y amigos de Facebook → Apagar y pulsar «Eliminar contactos sincronizados».\n3. En el teléfono: Ajustes → Privacidad → Localización → elegir «Nunca» para redes donde no necesitas mapa en vivo.`}
            solutionExplanation="Apagar la carga continua y revocar la ubicación en segundo plano corta las dos fugas automáticas más grandes en menos de dos minutos."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-01" accentColor="red" objective="Comprendes la diferencia entre lo que publicas y la telemetría de fondo." />

          {/* CAP 2 */}
          <h2 id="auto-auditoria" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Search className="w-8 h-8 text-red-600 shrink-0" /> 2. Auto-auditoría rápida: descubre qué sabe internet de ti hoy
          </h2>
          <p>
            Antes de cerrar puertas conviene ver qué ventanas siguen abiertas desde fuera. Si buscas tu nombre desde tu navegador habitual con la sesión iniciada, el buscador personaliza resultados y te da una visión distorsionada. Ejecutar una <strong>auto-auditoría OSINT personal</strong> en una ventana privada limpia muestra exactamente lo mismo que vería un reclutador, un desconocido o un estafador que investigue tu identidad durante cinco minutos.
          </p>
          <p>
            El ejercicio suele destapar sorpresas muy concretas: currículums en PDF subidos hace años con tu teléfono o domicilio visibles, perfiles olvidados en redes que ya no usas y resultados que enlazan un alias recreativo con tu nombre legal. Anotar cada hallazgo en una hoja sencilla te permite priorizar qué borrar primero en lugar de perder tiempo en ajustes secundarios.
          </p>
          <ProtocolCard
            title="Protocolo de auto-auditoría en 10 minutos (ventana privada)"
            subtitle="Ejecuta estas cinco comprobaciones sin iniciar sesión en ningún buscador ni red social."
            duration="10 min"
            intensity="Diagnóstico inicial"
            accentColor="rose"
            steps={[
              {
                label: "Busca tu nombre completo entre comillas exactas",
                detail: "Escribe \"Nombre Apellido\" y revisa las tres primeras páginas de resultados, incluyendo la pestaña de Imágenes.",
                cue: "Anota perfiles públicos, directorios y fotos que ya no deseas visibles."
              },
              {
                label: "Localiza documentos PDF públicos con tus datos",
                detail: "Prueba \"Nombre Apellido\" filetype:pdf para detectar currículums antiguos, actas universitarias o listados de eventos.",
                cue: "Comprueba si alguno expone teléfono, documento de identidad o dirección física."
              },
              {
                label: "Rastrea tu @alias más repetido",
                detail: "Busca tu nombre de usuario habitual entre comillas para ver si une tu perfil laboral con foros, reseñas o videojuegos antiguos.",
                cue: "Si un solo alias conecta dos mundos, planifica separarlo en el Capítulo 9."
              },
              {
                label: "Consulta tus correos y teléfonos frecuentes",
                detail: "Busca \"tu_correo@ejemplo.com\" entre comillas y revisa tu dirección en Have I Been Pwned para saber en qué brechas históricas apareció.",
                cue: "Prioriza cambiar claves y cerrar cuentas en los servicios filtrados."
              },
              {
                label: "Abre tus propios perfiles sin iniciar sesión",
                detail: "Visita las URLs públicas de tu Instagram, LinkedIn, Facebook y X desde incógnito para comprobar qué ve un visitante anónimo.",
                cue: "Lo que se ve sin login también lo indexan buscadores y raspadores automáticos."
              }
            ]}
            note="Repite esta comprobación cada seis meses: los índices de búsqueda cambian y reaparecen directorios antiguos."
          />
          <MythVsEvidenceCard
            title="Reutilizar el mismo @alias en toda tu vida digital"
            mythLabel="Error frecuente"
            myth="Usar el mismo identificador (@carlos_89) en LinkedIn, foros técnicos, juegos, reseñas de tiendas y cuentas personales."
            consequence="Cualquier persona une en treinta segundos tus opiniones informales, tu ciudad, tus horarios reales y tu empleador actual con una sola búsqueda."
            evidenceLabel="Práctica recomendada"
            evidence="Mantén un identificador claro para tu presencia profesional pública y usa nombres de usuario independientes en comunidades de ocio o foros."
            explanation="Romper el enlace por alias único es el paso más barato y eficaz de la compartimentación práctica."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Ejecuta hoy tu auto-auditoría en ventana privada buscando tu nombre completo entre comillas y tu alias más frecuente.",
              "Anota al menos 2 resultados antiguos (un perfil abandonado, un PDF con teléfono o una foto desactualizada) para cerrar o actualizar esta semana."
            ]}
            solutionText={`Lista de ejemplo tras 10 minutos de auditoría:\n• Hallazgo 1: Currículum PDF antiguo de 2021 indexado con número personal → solicitar retirada al portal o sustituir archivo sin teléfono.\n• Hallazgo 2: Perfil público olvidado en una red social vieja con la misma foto que LinkedIn → entrar, descargar recuerdos si hacen falta y eliminar cuenta definitivamente.`}
            solutionExplanation="Convertir la preocupación abstracta en una lista concreta de 2 o 3 elementos accionables elimina la parálisis y produce resultados hoy mismo."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-02" accentColor="red" objective="Auditas tu propia huella pública desde la perspectiva de un extraño." />

          {/* CAP 3 */}
          <h2 id="permisos-redes" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-red-600 shrink-0" /> 3. Permisos clave en Instagram, TikTok, Facebook y X
          </h2>
          <p>
            Por defecto, casi todas las redes sociales configuran la cuenta para maximizar alcance y descubrimiento: cualquiera puede encontrarte introduciendo tu número de teléfono, enviarte mensajes directos con enlaces dudosos, ver cuándo estás conectado o etiquetarte en fotografías sin pedir permiso. Ese diseño ayuda a las plataformas a retener atención, pero deja abiertas demasiadas puertas en perfiles personales.
          </p>
          <p>
            La buena noticia es que no necesitas memorizar menús distintos para cada empresa si aplicas una misma política base en todas: apagar el descubrimiento por teléfono y correo, exigir aprobación manual de etiquetas, restringir mensajes directos a seguidores mutuos y limitar publicaciones pasadas en cuentas con muchos años de historial. Usa el checklist interactivo de abajo para ir marcando cada plataforma a medida que cierras sus ajustes.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Ajuste de Privacidad</th>
                  <th className="px-4 py-3 font-bold">Configuración recomendada</th>
                  <th className="px-4 py-3 font-bold">Qué riesgo cierra</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Búsqueda por teléfono/correo</td>
                  <td className="px-4 py-3 text-slate-700">Desactivada en todas las redes personales</td>
                  <td className="px-4 py-3 text-slate-600">Evita que un contacto puntual encuentre tus perfiles privados</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Etiquetado y menciones</td>
                  <td className="px-4 py-3 text-slate-700">Revisión manual antes de aparecer en tu perfil</td>
                  <td className="px-4 py-3 text-slate-600">Frena etiquetas spam y fotos ajenas sin tu control</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Estado de actividad / En línea</td>
                  <td className="px-4 py-3 text-slate-700">Apagado en chats y perfiles sociales</td>
                  <td className="px-4 py-3 text-slate-600">Impide mapear tus horarios reales de sueño o trabajo</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Mensajes directos (DM)</td>
                  <td className="px-4 py-3 text-slate-700">Solo personas que sigues o solicitudes filtradas</td>
                  <td className="px-4 py-3 text-slate-600">Corta phishing masivo y estafas de cuentas bot</td>
                </tr>
              </tbody>
            </table>
          </div>
          <InteractiveChecklistCard
            storageKey="privacidad-redes-sociales:instagram-tiktok-meta"
            title="Checklist por plataforma: Instagram, TikTok, Facebook y X"
            subtitle="Marca cada ajuste cuando lo apliques; tu progreso queda guardado en este navegador."
            accentColor="rose"
            items={[
              {
                id: "ig-privacidad-dm",
                label: "Instagram: cuenta privada (si es personal), estado de actividad apagado y DM restringidos",
                detail: "Configuración y actividad → Privacidad de la cuenta, Mensajes y respuestas a historias → desactiva «Mostrar estado de actividad» y restringe mensajes de desconocidos.",
                tag: "Instagram"
              },
              {
                id: "ig-etiquetas",
                label: "Instagram: activar aprobación manual de etiquetas y limitar menciones",
                detail: "Etiquetas y menciones → activar «Aprobar etiquetas manualmente» y cambiar menciones a «Solo personas a las que sigues».",
                tag: "Instagram"
              },
              {
                id: "tiktok-descubrimiento",
                label: "TikTok: apagar sugerir cuenta por teléfono, correo y enlaces compartidos",
                detail: "Ajustes y privacidad → Privacidad → Sugerir tu cuenta a otros → desmarcar Contactos, Amigos de Facebook y «Personas que abren o envían enlaces».",
                tag: "TikTok"
              },
              {
                id: "fb-historial",
                label: "Facebook: usar «Limitar publicaciones pasadas» y ocultar lista de amigos",
                detail: "Configuración y privacidad → Publicaciones → Limitar el público de publicaciones anteriores a «Solo amigos», y lista de amigos en «Solo yo».",
                tag: "Facebook / Meta"
              },
              {
                id: "fb-buscadores",
                label: "Facebook: impedir que buscadores externos enlacen a tu perfil",
                detail: "Cómo pueden encontrarte y contactarte → desactivar «¿Quieres que los motores de búsqueda fuera de Facebook enlacen a tu perfil?».",
                tag: "Facebook / Meta"
              },
              {
                id: "x-descubrimiento",
                label: "X: desactivar descubrimiento por correo/teléfono y ubicación en posts",
                detail: "Privacidad y seguridad → Visibilidad y contactos → desmarcar búsqueda por correo y teléfono; en Información de ubicación desactivar añadir ubicación a publicaciones.",
                tag: "X"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Borrar tu teléfono de la biografía sin apagar «Buscar por teléfono»"
            mythLabel="Error frecuente"
            myth="Quitar el número visible de tu descripción y asumir que nadie podrá vincular tu teléfono con tu perfil."
            consequence="Cualquier persona que guarde tu número de WhatsApp (repartidores, compradores, antiguos colegas) recibe tu perfil personal como sugerencia automática."
            evidenceLabel="Práctica recomendada"
            evidence="Entra en Privacidad → Descubrimiento / Visibilidad y desmarca explícitamente la opción de encontrarte mediante correo electrónico o número de teléfono."
            explanation="El campo de seguridad interno para recuperar la cuenta funciona de forma independiente a la visibilidad pública para otros usuarios."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Revisa hoy en tu red social principal quién puede enviarte mensajes directos y quién puede etiquetarte en fotos.",
              "Completa al menos 3 casillas del checklist interactivo superior correspondientes a las redes que usas cada semana."
            ]}
            solutionText={`Ajuste mínimo recomendado:\n• Mensajes directos: «Solo personas que sigues» o solicitudes separadas sin confirmación de lectura.\n• Etiquetas: «Aprobar etiquetas manualmente» activado.\n• Descubrimiento: desactivar búsqueda por teléfono y correo en todas las plataformas personales.`}
            solutionExplanation="Bloquear el descubrimiento por número y las etiquetas automáticas frena de raíz el spam, el phishing por DM y la vinculación no deseada."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-03" accentColor="red" objective="Cierras descubrimiento por teléfono, spam en DM y etiquetas automáticas." />

          {/* CAP 4 */}
          <h2 id="privacidad-linkedin" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 4. Privacidad profesional en LinkedIn sin perder oportunidades
          </h2>
          <p>
            LinkedIn tiene una lógica distinta al resto de redes: aquí no buscas ser invisible, porque tu perfil trabaja a favor de tu carrera, clientes y visibilidad profesional. El error está en tratar esa visibilidad como un todo o nada y regalar datos que ningún reclutador legítimo necesita en una primera toma de contacto, como tu número móvil directo, tu dirección física dentro de un PDF adjunto o el árbol completo de tus contactos corporativos.
          </p>
          <p>
            Un perfil profesional bien configurado separa lo que genera oportunidades —experiencia verificable, logros cuantificables, habilidades y una vía de contacto dedicada— de los datos que facilitan ingeniería social contra ti o tu empresa. Ocultar tu lista de conexiones, desactivar avisos de visualización innecesarios al investigar clientes y usar un correo profesional o alias dedicado mantiene abiertas todas las oportunidades laborales sin exponer tu vida privada.
          </p>
          <ScenarioCompareCard
            title="Balance saludable en LinkedIn: qué dejar abierto y qué cerrar"
            subtitle="Protege a tu red laboral y tus datos personales sin restar alcance frente a reclutadores."
            accentColor="rose"
            scenarios={[
              {
                label: "Visible para oportunidades",
                badge: "Mantener público",
                tone: "emerald",
                metrics: [
                  { label: "Identidad laboral", value: "Nombre, titular, foto clara" },
                  { label: "Trayectoria", value: "Experiencia, logros, cartera" },
                  { label: "Contacto seguro", value: "Mensaje interno o correo pro" },
                ],
                summary: "Ofrece toda la información necesaria para entrevistas, clientes y propuestas reales.",
              },
              {
                label: "Restringido en ajustes",
                badge: "Cerrar hoy",
                tone: "rose",
                metrics: [
                  { label: "Lista de contactos", value: "Solo tú" },
                  { label: "Teléfono y correo personal", value: "Ocultos / no descargables" },
                  { label: "CV PDF adjunto", value: "Solo ciudad/país, sin DNI" },
                ],
                summary: "Impide que terceros copien tu red de clientes o extraigan datos personales para suplantación.",
              },
            ]}
            takeaway="Ningún proceso inicial de selección necesita la dirección exacta de tu casa, tu documento nacional ni tu correo bancario."
          />
          <MythVsEvidenceCard
            title="Subir tu CV completo con domicilio exacto y documento de identidad"
            mythLabel="Error frecuente"
            myth="Adjuntar en LinkedIn o portales abiertos un PDF con calle, número de piso, DNI y fecha de nacimiento completa."
            consequence="Entrega en bandeja los datos exactos que bancos, operadoras telefónicas y servicios públicos utilizan para verificar identidad."
            evidenceLabel="Práctica recomendada"
            evidence="Incluye en tu CV público únicamente ciudad y país, un correo profesional dedicado y tu enlace de portafolio; entrega datos legales solo al firmar contrato por canal privado."
            explanation="Minimizar los datos de un documento público evita robos de identidad sin restarte una sola entrevista."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Entra en LinkedIn → Configuración y privacidad → Visibilidad → ¿Quién puede ver tus contactos? y cámbialo a «Solo tú».",
              "Revisa si tienes algún CV en PDF adjunto en la sección Destacado y comprueba que no incluya tu dirección exacta ni tu teléfono personal."
            ]}
            solutionText={`Ruta directa en LinkedIn:\n1. Configuración y privacidad → Visibilidad → Visibilidad de tu perfil y tu red → Contactos → desactivar «Permitir que tus contactos vean tu lista de contactos».\n2. Privacidad de datos → Quién puede encontrarte por correo o teléfono → limitar a «Contactos de 1.er grado» o «Nadie».\n3. En tu CV público deja únicamente: Nombre, Ciudad/País, correo profesional y enlace a LinkedIn/portafolio.`}
            solutionExplanation="Cerrar tu árbol de contactos protege tanto tu privacidad como a tus propios clientes y compañeros frente a campañas de phishing dirigido."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-04" accentColor="red" objective="Mantienes presencia profesional visible protegiendo datos sensibles." />

          {/* CAP 5 */}
          <h2 id="mensajeria-cifrada" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <MessageSquareLock className="w-8 h-8 text-red-600 shrink-0" /> 5. WhatsApp, Telegram y Signal: cifrado, grupos y copias en nube
          </h2>
          <p>
            Muchas personas confían en sus aplicaciones de mensajería porque leen «cifrado de extremo a extremo» al abrir un chat, pero dejan abiertas tres grietas que anulan esa protección en la práctica: copias automáticas sin cifrar guardadas en Google Drive o iCloud, ausencia de PIN de verificación en dos pasos frente al robo de línea y permisos de grupos abiertos a «Todos» por donde entran estafas masivas.
          </p>
          <p>
            También conviene entender la diferencia arquitectónica real entre las tres grandes plataformas. <strong>Signal</strong> cifra todo por defecto (mensajes, llamadas y copias locales) y recopila el mínimo técnico de metadatos; <strong>WhatsApp</strong> cifra los chats en tránsito y en reposo solo si activas la copia cifrada con clave propia; y <strong>Telegram</strong> almacena los chats normales en su nube sin cifrado extremo a extremo salvo que abras expresamente un «Chat Secreto».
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
                  <td className="px-4 py-3 text-slate-600">Activar bloqueo de registro PIN y nombre de usuario sin exponer teléfono</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">WhatsApp</td>
                  <td className="px-4 py-3 text-slate-700">Sí en tránsito</td>
                  <td className="px-4 py-3 text-slate-600">Activar Copia cifrada E2EE + Grupos solo contactos + Verificación en dos pasos</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Telegram</td>
                  <td className="px-4 py-3 text-slate-700">No (solo Chats Secretos)</td>
                  <td className="px-4 py-3 text-slate-600">Ocultar número telefónico a «Nadie», usar alias y activar verificación en dos pasos</td>
                </tr>
              </tbody>
            </table>
          </div>
          <InteractiveChecklistCard
            storageKey="privacidad-redes-sociales:mensajeria-whatsapp-signal"
            title="Checklist de blindaje en WhatsApp, Telegram y Signal"
            subtitle="Cinco ajustes concretos que cierran robos de cuenta, spam de grupos y copias expuestas."
            accentColor="rose"
            items={[
              {
                id: "wa-pin-2pasos",
                label: "WhatsApp: activar Verificación en dos pasos (PIN de 6 dígitos)",
                detail: "Ajustes → Cuenta → Verificación en dos pasos → crea un PIN distinto al desbloqueo de pantalla y añade correo de recuperación.",
                tag: "WhatsApp"
              },
              {
                id: "wa-copia-cifrada",
                label: "WhatsApp: activar Copia de seguridad cifrada de extremo a extremo",
                detail: "Ajustes → Chats → Copia de seguridad → Copia de seguridad cifrada de extremo a extremo → guarda la clave en tu gestor de contraseñas.",
                tag: "WhatsApp"
              },
              {
                id: "wa-grupos-foto",
                label: "WhatsApp: restringir Grupos, Foto de perfil e Info a «Mis contactos»",
                detail: "Ajustes → Privacidad → Grupos → «Mis contactos» (y revisa también Llamadas → «Silenciar llamadas de desconocidos»).",
                tag: "WhatsApp"
              },
              {
                id: "tg-telefono-grupos",
                label: "Telegram: ocultar número telefónico a «Nadie» y limitar grupos",
                detail: "Ajustes → Privacidad y seguridad → Número de teléfono («Nadie»), Grupos y canales («Mis contactos») y Verificación en dos pasos activa.",
                tag: "Telegram"
              },
              {
                id: "signal-pin-alias",
                label: "Signal: configurar PIN de bloqueo de registro y nombre de usuario",
                detail: "Ajustes → Cuenta → Bloqueo de registro activado, y Privacidad → Número de teléfono → «Nadie» para conectar mediante alias.",
                tag: "Signal"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Confiar solo en el SMS de activación para proteger WhatsApp"
            mythLabel="Error frecuente"
            myth="Dejar sin activar el PIN de verificación en dos pasos porque el número de teléfono ya pide un código por SMS."
            consequence="Si sufren duplicado de SIM, leen el SMS en tu pantalla bloqueada o te engañan para dictar el código, registran tu WhatsApp en otro móvil al instante."
            evidenceLabel="Práctica recomendada"
            evidence="Activa la verificación en dos pasos con un PIN propio de 6 dígitos (distinto al de tu pantalla) y correo de recuperación protegido."
            explanation="Incluso si un atacante intercepta el código SMS, la app exige ese PIN secundario antes de entregar tu cuenta."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Activa hoy en WhatsApp y Telegram que solo «Mis contactos» puedan añadirte a grupos.",
              "Comprueba en WhatsApp → Chats → Copia de seguridad si tus respaldos en la nube ya están cifrados de extremo a extremo."
            ]}
            solutionText={`Pasos en menos de 2 minutos:\n1. WhatsApp → Ajustes → Privacidad → Grupos → seleccionar «Mis contactos».\n2. WhatsApp → Ajustes → Chats → Copia de seguridad → Copia cifrada de extremo a extremo → Activar con contraseña guardada en tu gestor.\n3. Telegram → Ajustes → Privacidad y seguridad → Número de teléfono → «Nadie».`}
            solutionExplanation="Con esos tres interruptores frenas invitaciones a estafas automáticas y evitas que tus chats cifrados queden legibles dentro de la nube."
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
            Cada fotografía tomada con un smartphone incrusta de fábrica una ficha invisible llamada <strong>EXIF</strong> con la fecha al segundo, el modelo exacto de teléfono, el lente utilizado y, si la cámara tiene permiso de localización, las coordenadas GPS con un margen de apenas unos metros. Cuando subes esa imagen a Instagram o X, el servidor suele recomprimirla y eliminar parte de esos datos, pero el archivo original sigue llevándolos consigo.
          </p>
          <p>
            El peligro aparece en los canales que no recomprimen el archivo: enviar una foto por correo electrónico, subirla a un foro, publicarla en un portal de anuncios de segunda mano o mandarla por WhatsApp eligiendo «Enviar como Documento». En todos esos casos el receptor puede leer la dirección exacta donde se tomó la fotografía. Cortar las etiquetas GPS desde los ajustes de la cámara y limpiar metadatos al compartir evita cualquier descuido.
          </p>
          <ProtocolCard
            title="Protocolo sin código para compartir fotos libres de GPS y EXIF"
            subtitle="Elimina coordenadas ocultas desde el móvil o el ordenador antes de enviar archivos originales."
            duration="2 min"
            intensity="Hábito preventivo"
            accentColor="rose"
            steps={[
              {
                label: "Desactiva la etiqueta de ubicación en la app de Cámara",
                detail: "En iPhone (Ajustes → Privacidad → Localización → Cámara → «Nunca») o en Android (Cámara → Ajustes → desactivar «Etiquetas de ubicación»).",
                cue: "Si no necesitas ver un mapa de tus fotos en la galería, cortas el problema de raíz."
              },
              {
                label: "Quita ubicación al compartir desde la galería del móvil",
                detail: "En iOS pulsa «Opciones» en la hoja de compartir y desactiva «Ubicación»; en Android/Samsung activa «Eliminar datos de ubicación» antes de enviar.",
                cue: "Imprescindible cuando subes fotos de artículos en venta tomados dentro de casa."
              },
              {
                label: "Limpia propiedades en Windows o macOS antes de adjuntar",
                detail: "En Windows: clic derecho sobre la imagen → Propiedades → Detalles → «Quitar propiedades e información personal». En Mac: abre con Vista Previa → Inspector (Cmd+I) → pestaña GPS → «Eliminar información de ubicación».",
                cue: "No necesitas instalar programas extra ni tocar la terminal para una foto puntual."
              },
              {
                label: "Aplica limpieza por lotes si publicas carpetas completas",
                detail: "Si compartes decenas de fotos para un blog o portafolio, usa una herramienta visual de limpieza EXIF (como Scrambled Exif en Android o ImageOptim en macOS) sobre una copia de la carpeta.",
                cue: "Comprueba una foto de muestra en Propiedades para confirmar que latitud y longitud desaparecieron."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Enviar fotos por WhatsApp como «Documento» pensando solo en la calidad"
            mythLabel="Error frecuente"
            myth="Elegir «Documento» en WhatsApp o Telegram para mandar la foto de una vivienda, un vehículo o un documento sin compresión."
            consequence="Al saltarse la compresión automática de imagen, el archivo llega con las coordenadas GPS exactas y la hora real de captura intactas."
            evidenceLabel="Práctica recomendada"
            evidence="Apaga las etiquetas de ubicación en la cámara o limpia los metadatos de la foto antes de enviarla como archivo original, por correo o en portales web."
            explanation="Conocer qué canales preservan EXIF impide revelar la ubicación de tu domicilio sin darte cuenta."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Revisa los ajustes de tu app de Cámara hoy mismo y comprueba si «Guardar ubicación / Etiquetas GPS» está encendido.",
              "Toma una foto de prueba, abre sus detalles en la galería y practica quitarle la ubicación desde el menú de compartir."
            ]}
            solutionText={`Verificación rápida:\n• Si ves un mapa pequeño al deslizar hacia arriba sobre una foto en tu galería, tu cámara está incrustando GPS.\n• Desactiva el permiso de localización para la app Cámara (o usa «Opciones → sin ubicación» al compartir) para que las nuevas capturas nazcan limpias.`}
            solutionExplanation="Desactivar el GPS en origen protege todas tus fotos futuras sin depender de acordarte cada vez que envías un archivo."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-06" accentColor="red" objective="Inspeccionas y limpias metadatos EXIF antes de compartir fotos." />

          {/* CAP 7 */}
          <h2 id="rastreadores-urls" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-red-600 shrink-0" /> 7. Rastreadores web, píxeles ocultos y limpieza de parámetros URL
          </h2>
          <p>
            Cuando pulsas «Compartir enlace» dentro de Instagram, TikTok, YouTube o X, la aplicación casi nunca te entrega la dirección limpia del contenido. En su lugar pega al final una cola larga de parámetros como <code>?igsh=...</code>, <code>?fbclid=...</code> o <code>?si=...</code>. Esos identificadores le indican a la plataforma qué cuenta exacta generó el enlace y qué cuenta lo abrió después, incluso si se envió por un chat privado externo.
          </p>
          <p>
            La otra gran fuga diaria ocurre al tocar enlaces dentro de las propias apps sociales: en lugar de abrir Chrome, Safari o Firefox, la red carga la página dentro de su <strong>navegador integrado (WebView)</strong>, donde no actúan tus bloqueadores ni tu gestor de contraseñas y donde la app puede observar la interacción. Limpiar el enlace antes de reenviarlo y abrir siempre webs externas en tu navegador del sistema cierra ambas fugas de un plumazo.
          </p>
          <DialogueCompareCard
            title="Enlace con cola de rastreo vs. enlace limpio compartido"
            context="Al reenviar una noticia, un video o un perfil por WhatsApp o correo a amigos y clientes."
            beforeLabel="Enlace copiado directo de la app (con rastreo)"
            beforeText={`https://ejemplo.com/guia-fotografia?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==&fbclid=IwAR3x9K2pQ\n\nAdemás, abrirlo dentro del navegador interno de Instagram o TikTok entrega la navegación a la propia app sin tu bloqueador de rastreadores.`}
            afterLabel="Enlace limpio y abierto en navegador propio"
            afterText={`https://ejemplo.com/guia-fotografia\n\nSe borra todo desde el signo «?» en adelante (o se usa clic derecho → «Copiar enlace sin rastreo» en Firefox/Brave) y los enlaces externos se abren siempre en el navegador del sistema con contenedores separados.`}
            whyItWorks="Cortar los parámetros de seguimiento impide que la plataforma vincule tu identidad con la de las personas a las que envías recomendaciones, y salir del WebView devuelve el control a tu navegador."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Iniciar sesión o comprar dentro del navegador integrado de Instagram o TikTok"
            mythLabel="Error frecuente"
            myth="Pulsar un anuncio o enlace en historias e introducir contraseñas o datos de tarjeta dentro del visor web interno de la red social."
            consequence="La aplicación anfitriona controla el contenedor web, puede inyectar scripts de seguimiento y te priva de las protecciones anti-phishing y del autocompletado seguro de tu navegador."
            evidenceLabel="Práctica recomendada"
            evidence="Toca siempre el menú de tres puntos y elige «Abrir en el navegador del sistema» (Firefox, Safari, Chrome o Brave) antes de navegar o comprar."
            explanation="Tu navegador externo aplica protección contra rastreo, aislamiento de cookies y verificación de dominio de tu gestor de contraseñas."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Limpia manualmente esta URL antes de reenviarla a un grupo: https://noticias.com/articulo?utm_source=x&fbclid=ABC123&igsh=9981.",
              "Comprueba en tu navegador habitual si tienes activada la protección estricta contra rastreo (o la opción «Copiar enlace sin rastreo»)."
            ]}
            solutionText={`URL limpia lista para compartir:\nhttps://noticias.com/articulo\n\nNota práctica: en videos de YouTube conserva únicamente el identificador del video (?v=CODIGO) y borra el parámetro &si=... que identifica tu cuenta.`}
            solutionExplanation="Distinguir los parámetros funcionales de los parámetros de seguimiento te permite compartir enlaces más cortos, limpios y privados."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-07" accentColor="red" objective="Limpias enlaces compartidos y evitas navegadores internos integrados." />

          {/* CAP 8 */}
          <h2 id="limpieza-oauth" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-red-600 shrink-0" /> 8. Apps conectadas («Iniciar sesión con...») y limpieza OAuth
          </h2>
          <p>
            Cada vez que pulsas «Continuar con Google», «Entrar con Facebook» o «Conectar con X» para probar un editor de imágenes, un test viral o una tienda puntual, entregas un permiso persistente llamado <strong>token OAuth</strong>. Aunque cierres la pestaña y no vuelvas a usar esa web en cinco años, la conexión sigue activa en silencio hasta que entres expresamente a revocarla.
          </p>
          <p>
            Cuando uno de esos servicios olvidados cambia de propietario o sufre una brecha de seguridad, conserva el enlace a tu cuenta principal, tu foto y los permisos que aprobaste sin leer. Dedicar cinco minutos a repasar el panel de aplicaciones conectadas en Google, Meta, Apple y X aplicando la <strong>regla de los 6 meses</strong> —si no la usaste en medio año o no la reconoces, se revoca— reduce drásticamente tu superficie de exposición.
          </p>
          <InteractiveChecklistCard
            storageKey="privacidad-redes-sociales:auditoria-oauth"
            title="Auditoría de apps conectadas (OAuth) en 4 plataformas"
            subtitle="Revoca cualquier aplicación que no reconozcas o que no hayas abierto en los últimos 6 meses."
            accentColor="rose"
            items={[
              {
                id: "oauth-google",
                label: "Google: revisar myaccount.google.com/connections",
                detail: "Abre cada app antigua y pulsa «Eliminar todas las conexiones que tienes con...», priorizando las que piden acceso a Gmail, Drive o Contactos.",
                tag: "Google"
              },
              {
                id: "oauth-meta",
                label: "Meta / Facebook / Instagram: limpiar «Apps y sitios web»",
                detail: "Configuración → Seguridad → Apps y sitios web → elimina juegos, quizzes, tiendas y editores caducados o inactivos.",
                tag: "Meta"
              },
              {
                id: "oauth-apple",
                label: "Apple ID: depurar «Iniciar sesión con Apple»",
                detail: "Ajustes → tu nombre → Inicio de sesión y seguridad → Apps que usan tu Apple ID → «Dejar de usar Apple ID» en servicios viejos.",
                tag: "Apple"
              },
              {
                id: "oauth-x",
                label: "X y LinkedIn: revocar «Aplicaciones conectadas / Servicios permitidos»",
                detail: "Retira herramientas antiguas de programación de hilos, analítica o portales de empleo que ya no emplees.",
                tag: "X / LinkedIn"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Aceptar todos los permisos OAuth sin leer las casillas"
            mythLabel="Error frecuente"
            myth="Pulsar «Permitir todo» cuando una web gratuita pide acceso a ver tu calendario, leer correos o publicar en tu nombre."
            consequence="Entrega permisos amplios y permanentes a servicios terceros que no los necesitan para funcionar."
            evidenceLabel="Práctica recomendada"
            evidence="Lee cada casilla de la pantalla de autorización, desmarca todo permiso innecesario y, para webs puntuales, regístrate con un alias de correo y contraseña generada en lugar de OAuth."
            explanation="Conceder solo el mínimo acceso necesario evita que una herramienta menor comprometa tu bandeja principal."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Entra hoy en el panel de conexiones de tu cuenta principal (Google, Apple o Meta) y revoca al menos 3 apps que ya no uses.",
              "Comprueba si alguna aplicación restante tiene permiso de lectura sobre tu correo o tu agenda y evalúa si realmente lo necesita."
            ]}
            solutionText={`Criterio rápido de decisión:\n• ¿La usé en los últimos 6 meses? No → Revocar.\n• ¿Pide acceso a Gmail, Drive o Contactos sin ser una herramienta imprescindible? → Revocar y cambiar a registro con alias independiente.`}
            solutionExplanation="Limpiar integraciones olvidadas no borra tus archivos locales y corta de golpe accesos silenciosos que llevaban años abiertos."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-08" accentColor="red" objective="Auditas y revocas integraciones OAuth obsoletas periódicamente." />

          {/* CAP 9 */}
          <h2 id="alias-identidades" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-red-600 shrink-0" /> 9. Separación de identidades: alias de correo y cuentas compartimentadas
          </h2>
          <p>
            Entregar tu misma dirección de correo principal en bancos, redes sociales, tiendas online, foros y boletines convierte esa dirección en el hilo dorado que une toda tu actividad. Cuando una tienda pequeña sufre una filtración o vende su base de clientes, ese mismo correo empieza a recibir intentos de phishing bancario y aparece vinculado a tus redes personales.
          </p>
          <p>
            La solución práctica es la <strong>compartimentación en tres niveles</strong> apoyada en <strong>alias de correo aleatorios</strong> (como SimpleLogin, iCloud «Ocultar mi correo» o DuckDuckGo Email Protection). Cada alias reenvía los mensajes a tu bandeja habitual sin revelar tu dirección real y te ofrece dos ventajas inmediatas: si empieza a llegar correo basura a un alias exclusivo de una tienda, sabes con certeza quién filtró tus datos y apagas esa dirección con un solo clic.
          </p>
          <ScenarioCompareCard
            title="Arquitectura de 3 niveles para compartimentar tu correo"
            subtitle="Separa tus cuentas críticas de tu huella pública y de los registros desechables."
            accentColor="rose"
            scenarios={[
              {
                label: "Nivel 1: Correo raíz privado",
                badge: "Nunca público",
                tone: "emerald",
                metrics: [
                  { label: "Uso exclusivo", value: "Banca, hacienda, salud" },
                  { label: "Exposición", value: "Cero en perfiles o webs" },
                  { label: "Protección", value: "Passkey / 2FA TOTP" },
                ],
                summary: "Tu identidad financiera y de recuperación permanece limpia de spam y fuera de bases filtradas.",
              },
              {
                label: "Nivel 2: Correo profesional",
                badge: "Público controlado",
                tone: "indigo",
                metrics: [
                  { label: "Uso exclusivo", value: "CV, LinkedIn, clientes" },
                  { label: "Exposición", value: "Controlada y laboral" },
                  { label: "Separación", value: "Sin acceso a banca" },
                ],
                summary: "Te permite ser contactable en el trabajo sin mezclar tu vida personal ni tus claves bancarias.",
              },
              {
                label: "Nivel 3: Alias únicos aleatorios",
                badge: "1 por servicio",
                tone: "amber",
                metrics: [
                  { label: "Uso exclusivo", value: "Redes, tiendas, newsletters" },
                  { label: "Control", value: "Botón de apagar en 1 clic" },
                  { label: "Trazabilidad", value: "Detecta qué web te filtró" },
                ],
                summary: "Si una tienda vende tu correo o sufre una brecha, desactivas solo ese alias sin cambiar el resto.",
              },
            ]}
            takeaway="No necesitas abrir diez bandejas distintas: todos los alias llegan a una sola bandeja ordenada y filtrable."
          />
          <MythVsEvidenceCard
            title="Confiar en el truco nombre+tienda@gmail.com como alias privado"
            mythLabel="Error frecuente"
            myth="Creer que añadir un signo «+» (por ejemplo, carlos+foro@gmail.com) oculta tu correo verdadero frente a rastreadores o estafadores."
            consequence="Cualquier base de datos elimina en milisegundos el texto desde «+» hasta «@» y recupera tu dirección real intacta."
            evidenceLabel="Práctica recomendada"
            evidence="Reserva el truco del «+» solo para crear filtros internos en tu bandeja y utiliza alias aleatorios reales independientes (SimpleLogin, iCloud+ o DuckDuckGo Email) para registros externos."
            explanation="Un alias aleatorio no contiene tu nombre ni permite deducir tu buzón de origen."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Crea hoy 1 alias aleatorio gratuito (con DuckDuckGo Email Protection, SimpleLogin o iCloud «Ocultar mi correo») y úsalo en tu próxima suscripción o tienda.",
              "Define qué dirección será tu «correo raíz privado» para bancos y verifica que no aparezca publicada en ninguna biografía social."
            ]}
            solutionText={`Prueba práctica de 3 minutos:\n1. Activa un proveedor de alias y genera una dirección como tienda-ropa.x82k@alias-ejemplo.com.\n2. Envía un correo de prueba a ese alias y verifica que llega a tu bandeja principal.\n3. Guarda el alias junto a su contraseña única dentro de tu gestor de contraseñas.`}
            solutionExplanation="Empezar con las cuentas nuevas y migrar poco a poco tus redes sociales crea una barrera duradera sin esfuerzo."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-09" accentColor="red" objective="Compartimentas registros usando alias de correo reales." />

          {/* CAP 10 */}
          <h2 id="biometria-e-ia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 10. Datos biométricos, etiquetado facial y entrenamiento de IA
          </h2>
          <p>
            A diferencia de una contraseña, que puedes cambiar en diez segundos si se filtra, tu rostro y tu voz no se pueden reemplazar. Hoy muchas redes sociales activan por defecto permisos para analizar fotografías públicas, sugerir etiquetado facial o utilizar publicaciones, comentarios e interacciones abiertas para entrenar modelos de inteligencia artificial generativa.
          </p>
          <p>
            Controlar tu huella biométrica requiere dos hábitos complementarios: ejercer el <strong>Opt-Out de entrenamiento de IA</strong> dentro de los ajustes de privacidad de tus plataformas principales y aplicar una regla estricta de anonimización cuando uses asistentes de IA en tu trabajo diario, sustituyendo nombres reales, documentos nacionales, teléfonos o datos médicos por marcadores neutros antes de pegar cualquier texto.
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
                  <td className="px-4 py-3 text-slate-600">Limitar etiquetas, apagar reconocimiento facial y usar perfil privado</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Audios largos públicos</td>
                  <td className="px-4 py-3 text-slate-700">Síntesis y clonación de voz para engaños</td>
                  <td className="px-4 py-3 text-slate-600">Acordar palabra clave familiar offline para urgencias</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Historial de chats con IA</td>
                  <td className="px-4 py-3 text-slate-700">Retención en entrenamiento futuro</td>
                  <td className="px-4 py-3 text-slate-600">Desactivar entrenamiento y omitir DNI, contratos y datos médicos</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Protocolo de control biométrico y opt-out de entrenamiento de IA"
            subtitle="Cuatro pasos concretos para limitar el uso de tu rostro, voz y textos en sistemas automatizados."
            duration="5 min"
            intensity="Configuración única"
            accentColor="rose"
            steps={[
              {
                label: "Desactiva sugerencias de reconocimiento y etiquetado facial",
                detail: "En redes sociales y galerías en nube, revisa las opciones de «Reconocimiento facial / Agrupar rostros» y apágalas en perfiles públicos.",
                cue: "Reduce el rastreo automático de tu imagen en fotos subidas por terceros."
              },
              {
                label: "Ejerce el Opt-Out de IA en LinkedIn, Meta y X",
                detail: "Entra en Privacidad de datos en cada plataforma y desmarca «Datos para mejorar la IA generativa» o envía el formulario de oposición cuando corresponda.",
                cue: "En LinkedIn está en Configuración → Privacidad de datos → Datos para mejorar la IA generativa."
              },
              {
                label: "Apaga el entrenamiento con chats en tus asistentes de IA",
                detail: "En los ajustes de controles de datos de tu asistente habitual, desactiva «Mejorar el modelo para todos» y usa modo de chat temporal para borradores sensibles.",
                cue: "Comprueba este ajuste en cada cuenta nueva que abras."
              },
              {
                label: "Anonimiza antes de pegar cualquier documento real",
                detail: "Sustituye nombres propios, direcciones, DNI y números de cuenta por etiquetas como [CLIENTE_A] o [EMPRESA_X] antes de pedir resúmenes o correcciones.",
                cue: "La calidad de la respuesta es idéntica y cero datos personales salen de tu equipo."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Subir contratos, diagnósticos médicos o DNI a chats públicos de IA"
            mythLabel="Error frecuente"
            myth="Copiar documentos oficiales completos o notas de voz privadas en versiones gratuitas de asistentes sin revisar si retienen el historial para entrenamiento."
            consequence="Información médica, legal o de clientes puede quedar almacenada para revisión humana o incorporarse a conjuntos de datos futuros."
            evidenceLabel="Práctica recomendada"
            evidence="Activa «No entrenar con mis chats», usa conversaciones temporales y reemplaza siempre identificadores reales por marcadores genéricos antes de enviar el texto."
            explanation="Una vez que un dato personal se envía a un servidor externo, pierdes el control directo sobre sus copias."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Revisa hoy en la configuración de privacidad de LinkedIn, X o Meta la opción de oposición (Opt-Out) para uso de tus datos en IA.",
              "Comprueba en los ajustes de tu asistente de IA si la casilla de entrenamiento con tus conversaciones está desactivada."
            ]}
            solutionText={`Rutas habituales:\n• LinkedIn: Configuración → Privacidad de datos → Datos para mejorar la IA generativa → Desactivar.\n• X: Privacidad y seguridad → Intercambio de datos y personalización → Grok y colaboradores externos → Desmarcar.\n• Asistentes de IA: Ajustes → Controles de datos → desactivar «Mejorar el modelo para todos».`}
            solutionExplanation="Ejercer el opt-out formal y apagar el entrenamiento en tus herramientas cotidianas lleva menos de tres minutos."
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
            Apagar la publicidad personalizada no hace desaparecer los anuncios, pero cambia radicalmente lo que ocurre detrás: en lugar de perfilar tus búsquedas de salud, tus compras en otras tiendas y los lugares físicos que visitas, las plataformas pasan a mostrarte anuncios genéricos basados en el contexto de la página.
          </p>
          <p>
            Para que el ajuste surta efecto real debes actuar en dos capas: primero en los <strong>paneles de cuenta</strong> (desconectando la «Actividad fuera de las tecnologías de Meta» y pausando la personalización en Mi Centro de Anuncios de Google), y después en el <strong>sistema operativo del móvil</strong>, eliminando o bloqueando el identificador publicitario compartido entre aplicaciones.
          </p>
          <InteractiveChecklistCard
            storageKey="privacidad-redes-sociales:tracking-google-meta-apple"
            title="Checklist anti-rastreo en Meta, Google, Apple y Android"
            subtitle="Corta la sincronización de actividad externa tanto en tus cuentas como en tu teléfono."
            accentColor="rose"
            items={[
              {
                id: "track-meta-off",
                label: "Meta: borrar y desconectar «Actividad fuera de las tecnologías de Meta»",
                detail: "Centro de cuentas → Tu información y permisos → Actividad fuera de las tecnologías de Meta → Borrar actividad anterior y «Desconectar actividad futura».",
                tag: "Meta"
              },
              {
                id: "track-google-ads",
                label: "Google: desactivar anuncios personalizados e historial innecesario",
                detail: "Entra en myadcenter.google.com → Personalización de anuncios → Desactivar, y revisa en myactivity.google.com el borrado automático cada 3 meses.",
                tag: "Google"
              },
              {
                id: "track-ios",
                label: "iPhone / iPad: desactivar «Permitir a las apps solicitar rastreo»",
                detail: "Ajustes → Privacidad y seguridad → Rastreo → apagar el interruptor principal y desactivar «Anuncios personalizados» en Publicidad de Apple.",
                tag: "Apple iOS"
              },
              {
                id: "track-android",
                label: "Android: eliminar el ID de publicidad del dispositivo",
                detail: "Ajustes → Privacidad (o Google) → Anuncios → pulsar «Eliminar ID de publicidad» y revisar Privacidad de anuncios.",
                tag: "Android"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Limpiar cookies una vez dejando activo el ID publicitario móvil"
            mythLabel="Error frecuente"
            myth="Borrar el historial del navegador de vez en cuando mientras «Actividad fuera de Meta» y el ID de publicidad del teléfono siguen activos."
            consequence="Las tiendas y aplicaciones siguen enviando tus eventos de compra servidor a servidor y cruzándolos mediante el identificador del móvil."
            evidenceLabel="Práctica recomendada"
            evidence="Elimina el ID publicitario en los ajustes del teléfono, desconecta la actividad futura fuera de Meta y navega en el ordenador con protección contra rastreo o contenedores separados."
            explanation="Combinar ajustes en el móvil con desconexión de eventos externos corta el perfilado donde las cookies ya ni siquiera intervienen."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Desactiva hoy el rastreo de apps en iOS o elimina tu ID de publicidad en Android.",
              "Abre Centro de cuentas de Meta o Mi Centro de Anuncios de Google y apaga al menos uno de los paneles de actividad externa."
            ]}
            solutionText={`Comprobación rápida:\n• iOS: Ajustes → Privacidad y seguridad → Rastreo → «Permitir a las apps solicitar rastreo» en OFF.\n• Android: Ajustes → Google → Anuncios → «Eliminar ID de publicidad».\n• Google web: myadcenter.google.com → interruptor superior en «Desactivado».`}
            solutionExplanation="Eliminar el identificador publicitario del teléfono bloquea el cruce silencioso entre decenas de apps instaladas."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-11" accentColor="red" objective="Limitas perfilado publicitario tanto en navegador como en tu teléfono." />

          {/* CAP 12 */}
          <h2 id="criterio-publicacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <UserX className="w-8 h-8 text-red-600 shrink-0" /> 12. Qué compartir (y qué omitir) sobre viajes, trabajo y familia
          </h2>
          <p>
            Ningún ajuste técnico compensa una publicación imprudente. Gran parte de los robos de identidad, estafas dirigidas y episodios de <em>doxing</em> se nutren de detalles que se escapan en el fondo de una fotografía cotidiana: el código de barras de una tarjeta de embarque, una credencial laboral colgada al cuello, la placa del coche, la fachada exacta de tu vivienda o el escudo del uniforme escolar de tus hijos.
          </p>
          <p>
            Adoptar una <strong>regla de pausa de cinco segundos</strong> antes de pulsar «Publicar» resuelve casi todos estos riesgos sin quitar naturalidad a tus recuerdos. Compartir las fotos de vacaciones al regresar a casa en lugar de anunciar en vivo que tu vivienda quedará vacía quince días, recortar fondos con documentos o pantallas de oficina y evitar rutinas fijas de menores mantiene intacto el disfrute social con exposición mínima.
          </p>
          <DialogueCompareCard
            title="Publicación impulsiva en tiempo real vs. publicación con criterio"
            context="Antes de subir historias de un viaje, un logro laboral o una foto familiar en redes sociales."
            beforeLabel="Publicación que regala pistas sensibles"
            beforeText={`«¡Nos vamos 15 días fuera de casa! Foto del billete de avión con el código QR/PNR visible, check-in en vivo desde el aeropuerto y foto despidiéndonos en la puerta del edificio con el número de la calle al fondo.»`}
            afterLabel="Mismo recuerdo sin exponer seguridad ni reservas"
            afterText={`«Al volver a casa: carrusel con los mejores paisajes del viaje (sin códigos de embarque, sin fachadas ni matrículas) compartido en perfil privado o lista de mejores amigos.»`}
            whyItWorks="Publicar en diferido y revisar el fondo durante cinco segundos ofrece exactamente el mismo recuerdo social mientras impide acceder a tu reserva aérea o anunciar una vivienda vacía."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Creer que las Historias de 24 horas son privadas o seguras"
            mythLabel="Error frecuente"
            myth="Subir tarjetas de embarque, ubicación en directo o rutinas de menores en Historias pensando que al desaparecer mañana no dejan rastro."
            consequence="Cualquier espectador o bot puede hacer captura de pantalla en un segundo y usar el código PNR del billete o el horario escolar de inmediato."
            evidenceLabel="Práctica recomendada"
            evidence="Trata cualquier Historia con el mismo filtro que una publicación permanente: cero códigos QR/PNR, cero llaves o credenciales, cero uniformes escolares y viajes siempre en diferido."
            explanation="La duración efímera de un formato no impide capturas ni protege datos que se explotan en cuestión de minutos."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Explica por qué una foto celebrando tu boleto de avión donde se ve el código de barras o el localizador PNR supone un riesgo inmediato.",
              "Revisa tus últimas 5 publicaciones o historias destacadas para comprobar que ninguna muestra dirección, matrícula, credencial laboral o rutina escolar."
            ]}
            solutionText={`Riesgo del boleto de avión:\nCon tu apellido y el código PNR de 6 letras (o escaneando el código de barras 2D), cualquier persona puede entrar en «Gestionar mi reserva» en la web de la aerolínea, ver datos personales, cambiar asientos o cancelar el vuelo de regreso.`}
            solutionExplanation="Ocultar el billete y publicar los recuerdos de viaje al regresar elimina por completo esa vulnerabilidad."
          />
          <ChapterCompleteButton guideSlug="privacidad-redes-sociales" chapterId="pr-12" accentColor="red" objective="Aplicas criterio práctico evitando exponer reservas, rutinas y menores." />

          {/* CAP 13 */}
          <h2 id="borrado-cuentas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-red-600 shrink-0" /> 13. Cerrar cuentas antiguas y ejercer derechos de borrado (ARCO/GDPR)
          </h2>
          <p>
            Cada cuenta olvidada que abriste hace ocho o diez años en una red extinta, un foro o una tienda puntual sigue viviendo en servidores que tal vez ya no reciben mantenimiento de seguridad. Cuando esa base antigua se filtra, reaparecen tu correo, tu contraseña reciclada de entonces y tus datos de perfil en listas públicas que alimentan ataques actuales.
          </p>
          <p>
            Cerrar tu huella histórica sigue un orden limpio: primero descarga una copia de tus fotos o documentos si quieres conservarlos; segundo revoca accesos OAuth y borra tu método de pago; tercero ejecuta la <strong>eliminación permanente</strong> (nunca la simple desactivación temporal). Si una empresa oculta el botón de cierre o se niega a borrar tus datos, puedes invocar tus derechos legales de supresión (<strong>ARCO / GDPR</strong>) enviando una solicitud formal escrita.
          </p>
          <EditorialTemplateCard
            title="Solicitud formal de supresión de cuenta y datos (ARCO / GDPR)"
            category="Plantilla legal copiable"
            accentColor="rose"
            template={`Asunto: Solicitud de supresión definitiva de cuenta y datos personales

Estimado equipo de Protección de Datos / Privacidad:

Por medio de la presente, en ejercicio de mi derecho de cancelación y supresión de datos personales conforme a la normativa de protección de datos aplicable (GDPR / derechos ARCO), solicito la eliminación permanente de la cuenta asociada al identificador:

- Correo electrónico / usuario: [tu_correo_o_alias]
- Servicio o plataforma: [nombre_del_servicio]

Asimismo, solicito la supresión de todos los datos personales, historiales y perfiles derivados que ya no resulten estrictamente necesarios por obligación legal vigente, así como confirmación por escrito una vez completado el borrado dentro del plazo legal establecido.

Atentamente,
[Tu Nombre]`}
            usageTip="Envía este correo desde la misma dirección registrada en el servicio hacia la casilla de privacidad o DPO indicada en su política de privacidad, y guarda el acuse de recibo."
          />
          <MythVsEvidenceCard
            title="Elegir «Desactivar cuenta temporalmente» pensando que borra tus datos"
            mythLabel="Error frecuente"
            myth="Pulsar la opción más visible («Desactivar cuenta») en lugar de buscar la ruta de eliminación definitiva."
            consequence="Desactivar solo oculta tu perfil al público; tus fotos, mensajes y datos personales siguen intactos en los servidores y expuestos a futuras brechas."
            evidenceLabel="Práctica recomendada"
            evidence="Descarga primero tu archivo de recuerdos si los necesitas y ejecuta siempre «Eliminar cuenta permanentemente», verificando el periodo de gracia (normalmente 14 a 30 días sin volver a iniciar sesión)."
            explanation="Solo la supresión definitiva reduce de verdad tu inventario de datos almacenados en terceros."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Localiza 2 cuentas viejas de servicios que no usas desde hace más de 2 años (puedes buscar «bienvenido» o «confirma tu cuenta» en tu correo).",
              "Inicia el cierre definitivo de al menos una de ellas siguiendo el orden: respaldo → revocar OAuth → eliminación permanente."
            ]}
            solutionText={`Secuencia ordenada de cierre:\n1. Descargar copia de datos (solo si conservas fotos o facturas).\n2. Desvincular tarjetas, teléfonos y conexiones OAuth.\n3. Seleccionar «Eliminar cuenta permanentemente» (o enviar la plantilla ARCO/GDPR al correo de privacidad si no existe botón directo).`}
            solutionExplanation="Borrar dos cuentas olvidadas cada semestre recorta de forma constante el riesgo de futuras filtraciones."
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
            Uno de los engaños más frecuentes en Instagram, Facebook, Telegram y LinkedIn ni siquiera requiere robarte la contraseña: basta con descargar tu foto de perfil pública, crear un usuario casi idéntico cambiando un guion o una letra (por ejemplo, <code>@ana.gomez_</code>) y escribir a tu lista visible de seguidores pidiendo una transferencia urgente o promoviendo una inversión fraudulenta.
          </p>
          <p>
            La mejor prevención es cerrar tu grafo de contactos: si tu lista de amigos en Facebook está en «Solo yo» y tus cuentas personales son privadas, el suplantador no sabe a quién escribir en tu nombre. Y si aun así ocurre una clonación en un perfil público profesional, responder con calma durante los primeros diez minutos —avisando a tu audiencia, documentando capturas y coordinando el reporte oficial por suplantación— corta el fraude antes de que afecte a nadie.
          </p>
          <DialogueCompareCard
            title="Mensaje de cuenta clonada pidiendo dinero vs. verificación cruzada"
            context="Cuando un amigo o familiar recibe un DM o WhatsApp desde un supuesto «número nuevo» o cuenta duplicada tuya."
            beforeLabel="Caer en la urgencia del perfil clonado"
            beforeText={`«Hola, cambié de cuenta/número porque se me rompió el móvil y no puedo entrar al banco. ¿Me prestas 200 USD por transferencia ahora y te los devuelvo a la tarde?»\n\nResponder por el mismo chat o transferir por compromiso entrega el dinero directamente al estafador.`}
            afterLabel="Verificación cruzada en 20 segundos"
            afterText={`No transfieras ni envíes códigos por chat. Haz una llamada corta al número antiguo guardado de esa persona (o pide la palabra clave familiar acordada offline) y avísale de inmediato para denunciar el perfil clonado.`}
            whyItWorks="Un suplantador controla la cuenta falsa que te escribe, pero nunca controla el canal telefónico previo ni la palabra clave familiar."
            accentColor="rose"
          />
          <ProtocolCard
            title="Protocolo rápido si clonan tu perfil en redes sociales"
            subtitle="Actúa en este orden durante los primeros 15 minutos para proteger a tus contactos y acelerar el cierre."
            duration="15 min"
            intensity="Respuesta a incidente"
            accentColor="rose"
            steps={[
              {
                label: "Publica un aviso claro y breve en tus canales oficiales",
                detail: "Sube una historia o estado indicando el @usuario exacto falso: «Cuidado, esta cuenta está suplantándome; no respondo ni pido dinero desde ahí».",
                cue: "Avisa también por WhatsApp a tus familiares directos si el clon usa tu nombre real."
              },
              {
                label: "Cierra temporalmente la visibilidad de tu lista de contactos",
                detail: "Si tu cuenta era abierta y no eres medio público, pásala a privada o restringe la visibilidad de seguidores y amigos para frenar nuevos mensajes.",
                cue: "Corta la fuente de víctimas del suplantador al instante."
              },
              {
                label: "Guarda capturas y copia la URL exacta del perfil falso",
                detail: "Anota el enlace directo del perfil clonado y capturas de los mensajes enviados a tus amigos antes de que el estafador te bloquee.",
                cue: "Muchos clonadores bloquean a la cuenta original para impedir que los veas."
              },
              {
                label: "Envía el reporte oficial de suplantación y pide apoyo a 3-5 contactos",
                detail: "Reporta desde la opción «Se hace pasar por mí» (y pide a 3-5 amigos cercanos que reporten «Se hace pasar por un amigo» apuntando a tu cuenta real).",
                cue: "Varios reportes coherentes aceleran la revisión automática de la plataforma."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Dejar pública tu lista completa de amigos y seguidores"
            mythLabel="Error frecuente"
            myth="Mantener visible para cualquiera tu lista de amigos en Facebook o contactos en perfiles personales."
            consequence="Permite a un clonador elegir exactamente a tus padres, pareja y amigos cercanos para enviarles mensajes creíbles usando tu foto."
            evidenceLabel="Práctica recomendada"
            evidence="Cambia la lista de amigos de Facebook a «Solo yo», mantén perfiles personales privados y establece con tu familia la regla de verificar por voz cualquier petición económica."
            explanation="Sin acceso a tu grafo de contactos, una cuenta falsa pierde casi toda su capacidad de engaño."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Verifica en Facebook quién puede ver tu lista de amigos y cámbialo a «Solo yo».",
              "Acuerda hoy con tus familiares cercanos una regla simple: jamás enviar dinero ni códigos por un mensaje de «número nuevo» sin llamada previa al teléfono habitual."
            ]}
            solutionText={`Ruta en Facebook:\nConfiguración y privacidad → Configuración → Cómo pueden encontrarte y contactarte → ¿Quién puede ver tu lista de amigos? → seleccionar «Solo yo».`}
            solutionExplanation="Ocultar tu lista de amigos cierra la fuente principal que usan los perfiles clonados para contactar a tu entorno."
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
            La privacidad digital no es un interruptor que se activa una tarde y queda resuelto para siempre. Cada pocos meses las plataformas lanzan funciones nuevas —mapas de ubicación compartida, integraciones de inteligencia artificial, hilos enlazados o nuevas opciones de descubrimiento— que suelen llegar encendidas por defecto tras una actualización.
          </p>
          <p>
            La manera sostenible de mantener tu huella bajo control sin obsesionarte es agendar un recordatorio de <strong>veinte minutos dos veces al año</strong> (por ejemplo, el primer fin de semana de enero y julio). Con ese breve mantenimiento revisas lo que apareció en buscadores, podas aplicaciones OAuth sin uso, compruebas nuevos interruptores de IA y borras un par de cuentas antiguas que ya no necesitas.
          </p>
          <InteractiveChecklistCard
            storageKey="privacidad-redes-sociales:rutina-semestral"
            title="Rutina semestral de higiene digital (20 minutos)"
            subtitle="Repite este repaso en enero y julio para mantener tus redes limpias sin estrés."
            accentColor="rose"
            items={[
              {
                id: "sem-01",
                label: "Min 0–5: Auto-auditoría en ventana privada + Have I Been Pwned",
                detail: "Busca tu nombre completo y alias principal en incógnito y comprueba si algún correo apareció en una filtración reciente.",
                tag: "5 min"
              },
              {
                id: "sem-02",
                label: "Min 5–10: Revocar apps OAuth sin uso en Google, Meta, Apple y X",
                detail: "Elimina toda integración que no hayas abierto en los últimos 6 meses o que solicite permisos innecesarios.",
                tag: "5 min"
              },
              {
                id: "sem-03",
                label: "Min 10–15: Revisar nuevos ajustes de privacidad, mapas e IA",
                detail: "Entra al panel de Privacidad de tus 2 redes principales y apaga cualquier función nueva activada tras actualizaciones.",
                tag: "5 min"
              },
              {
                id: "sem-04",
                label: "Min 15–20: Eliminar permanentemente 1 o 2 cuentas viejas y revisar alias",
                detail: "Cierra servicios abandonados y desactiva alias que hayan empezado a recibir correo basura.",
                tag: "5 min"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Configurar la privacidad una vez y olvidarla durante años"
            mythLabel="Error frecuente"
            myth="Ajustar tus redes hace tres años y asumir que las políticas y funciones nuevas respetan tu configuración original."
            consequence="Funciones nuevas como mapas en tiempo real, opciones de entrenamiento de IA o sugerencias cruzadas entre plataformas suelen activarse sin aviso destacado."
            evidenceLabel="Práctica recomendada"
            evidence="Programa dos recordatorios semestrales de 20 minutos en tu calendario para pasar revista a Seguridad, Privacidad y Apps conectadas."
            explanation="Una rutina ligera y predecible evita la fatiga digital y corrige a tiempo cualquier cambio silencioso."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Crea hoy un evento recurrente cada 6 meses en tu calendario titulado «Higiene digital (20 min)».",
              "Elige una de las 6 plantillas prácticas siguientes y aplícala hoy mismo sobre tu red social principal."
            ]}
            solutionText={`Punto de partida recomendado:\n1. Aplica hoy la Plantilla 1 (Auditoría express de 10 minutos en tus redes).\n2. Continúa mañana con la Plantilla 3 (Limpieza OAuth) y guarda tu recordatorio semestral en el calendario.`}
            solutionExplanation="Ejecutar un bloque pequeño hoy produce mejoras tangibles al instante y convierte la privacidad en un hábito fácil de sostener."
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

          {/* 6 PROYECTOS / PLANTILLAS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-red-600 shrink-0" /> 6 Checklists y Plantillas Prácticas de Privacidad
          </h2>
          <p>
            Copia y adapta estos seis modelos editables en tu gestor de notas o cuaderno de seguimiento para ejecutar tu limpieza de privacidad por fases sin depender de memoria.
          </p>

          <EditorialTemplateCard
            title="1. Auditoría express de privacidad en 10 minutos para tus redes"
            category="Nivel: Principiante"
            accentColor="rose"
            template={`HOJA DE AUDITORÍA EXPRESS (10 MINUTOS)
Plataforma revisada: [Instagram / TikTok / Facebook / X]
Fecha: [DD/MM/2026]

[ ] Descubrimiento por teléfono y correo → DESACTIVADO
[ ] Sincronización continua de agenda de contactos → DESACTIVADA y contactos borrados
[ ] Lista de amigos / seguidores / conexiones → PRIVADA («Solo yo»)
[ ] Etiquetas y menciones → APROBACIÓN MANUAL ACTIVADA
[ ] Mensajes directos (DM) → SOLO PERSONAS QUE SIGUES
[ ] Estado de actividad / «En línea» → APAGADO
[ ] Grupos en mensajería (WhatsApp / Telegram) → SOLO MIS CONTACTOS`}
            usageTip="Duplica esta ficha una vez por cada red que uses semanalmente y marca cada línea al verificar el ajuste en tu móvil."
          />

          <EditorialTemplateCard
            title="2. Protocolo limpio para revisar fotos y borrar GPS antes de publicar"
            category="Nivel: Principiante"
            accentColor="rose"
            template={`FILTRO DE 5 SEGUNDOS ANTES DE ENVIAR O PUBLICAR UNA FOTO

1. Origen limpio:
   - App Cámara del móvil con «Etiquetas de ubicación / GPS» desactivado.
2. Revisión visual del fondo:
   - ¿Aparece fachada con número, placa vehicular, documento, tarjeta de embarque o uniforme escolar? → Recortar o descartar.
3. Limpieza de metadatos al compartir:
   - iPhone: Hoja de compartir → Opciones → desactivar «Ubicación».
   - Android: Galería → Compartir → «Eliminar datos de ubicación».
   - PC / Mac: Quitar propiedades GPS antes de adjuntar en correo, foros o portales de venta.
4. Regla de viaje:
   - Publicar recuerdos al volver a casa (nunca en tiempo real anunciando vivienda vacía).`}
            usageTip="Guarda esta lista como nota fijada antes de subir fotos de venta de segunda mano, viajes o eventos familiares."
          />

          <EditorialTemplateCard
            title="3. Plan de limpieza OAuth («Iniciar sesión con...»)"
            category="Nivel: Intermedio"
            accentColor="rose"
            template={`REGISTRO DE LIMPIEZA DE APPS CONECTADAS (OAUTH)

Paneles a revisar cada 6 meses:
1. Google: myaccount.google.com/connections
2. Meta / Facebook / Instagram: Configuración → Seguridad → Apps y sitios web
3. Apple ID: Ajustes → Inicio de sesión y seguridad → Apps que usan tu Apple ID
4. X / LinkedIn: Seguridad → Aplicaciones conectadas / Servicios permitidos

Regla de decisión:
- ¿Usada en los últimos 6 meses? NO → Revocar acceso.
- ¿Pide leer correos, Drive o contactos sin necesidad esencial? → Revocar y migrar a registro con alias.

Apps revocadas hoy: [anota cantidad y fecha]`}
            usageTip="Si una web que sí necesitas deja de abrir tras revocar OAuth, regístrate de nuevo con un alias de correo y contraseña única en tu gestor."
          />

          <EditorialTemplateCard
            title="4. Mapa personal de compartimentación de correos y alias"
            category="Nivel: Intermedio"
            accentColor="rose"
            template={`MAPA DE COMPARTIMENTACIÓN DE IDENTIDADES (3 NIVELES)

NIVEL 1 — Correo raíz privado (jamás publicado en perfiles ni tiendas):
- Dirección: [correo_raiz_privado@ejemplo.com]
- Uso exclusivo: Bancos, impuestos, salud, gestor de contraseñas y recuperación crítica.

NIVEL 2 — Correo profesional (público controlado):
- Dirección: [nombre.apellido@trabajo.com]
- Uso exclusivo: CV, LinkedIn, clientes y portafolio.

NIVEL 3 — Alias únicos aleatorios (1 por servicio):
- Herramienta elegida: [SimpleLogin / iCloud Ocultar mi correo / DuckDuckGo Email]
- Uso exclusivo: Redes sociales, tiendas online, foros, entregas y boletines.
- Regla: si un alias recibe spam o phishing → desactivarlo en 1 clic.`}
            usageTip="Guarda este mapa únicamente en tu gestor de contraseñas o en una nota privada cifrada, nunca en un archivo compartido."
          />

          <EditorialTemplateCard
            title="5. Guía rápida para compartir enlaces limpios sin parámetros de rastreo"
            category="Nivel: Intermedio"
            accentColor="rose"
            template={`GUÍA RÁPIDA DE ENLACES LIMPIOS

1. Identifica el separador «?» al final del enlace copiado:
   - Con rastreo: https://sitio.com/articulo?utm_source=ig&igsh=Ab12&fbclid=Xy99
   - Limpio:      https://sitio.com/articulo

2. Excepción frecuente (YouTube):
   - Conserva ?v=ID_DEL_VIDEO y borra únicamente &si=... y &pp=...

3. Atajo automático en navegador:
   - Firefox / Brave: clic derecho sobre el enlace → «Copiar enlace sin seguimiento de sitios».

4. Al abrir enlaces desde redes sociales:
   - Pulsa los 3 puntos → «Abrir en navegador del sistema» para salir del visor integrado.`}
            usageTip="Compártela con tu equipo o familia: acorta los enlaces que se envían por chat y frena el rastreo cruzado entre contactos."
          />

          <EditorialTemplateCard
            title="6. Planilla de respuesta ante suplantación y borrado legal (ARCO / GDPR)"
            category="Nivel: Intermedio-Avanzado"
            accentColor="rose"
            template={`PROTOCOLO DE ACCIÓN: SUPLANTACIÓN O BORRADO DE DATOS

A) Si detectas una cuenta clonada:
1. Publicar aviso en historia/estado con el @usuario falso exacto.
2. Guardar capturas y URL del perfil clonado antes de que te bloquee.
3. Ocultar lista de amigos/seguidores en tus perfiles personales.
4. Reportar como «Suplantación de identidad» y pedir a 3–5 contactos que reporten también.

B) Si una empresa no ofrece botón de cierre definitivo:
- Asunto: Ejercicio del derecho de supresión / cancelación de datos personales
- Mensaje: «Solicito la eliminación permanente de mi cuenta vinculada a [correo/usuario] y la confirmación escrita del borrado conforme a la normativa de protección de datos aplicable.»`}
            usageTip="Tener este guion a mano ahorra improvisar bajo nervios cuando aparece un perfil falso o una empresa dificulta el cierre de cuenta."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-red-600 shrink-0" /> Glosario de Privacidad y Huella Digital (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="rose" />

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

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="2026-12-07" />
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
