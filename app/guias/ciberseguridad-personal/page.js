import Link from 'next/link';
import Image from 'next/image';
import {
  Shield, ChevronLeft, BookOpen, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Smartphone, Lock, AlertTriangle, Wifi
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import AuthorBox from '@/components/AuthorBox';
import CodeBlock from '@/components/guias/CodeBlock';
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
  title: "Ciberseguridad Personal desde Cero: Contraseñas, 2FA y Protección Diaria (2026)",
  description: "Protege tus cuentas, dinero y dispositivos sin jerga técnica en 15 capítulos: gestores de contraseñas, 2FA TOTP, Passkeys, anti-phishing, estafas bancarias, Wi-Fi/VPN, cifrado de disco, copias 3-2-1 y 6 planes prácticos.",
  openGraph: {
    title: "Ciberseguridad Personal desde Cero: Contraseñas, 2FA y Protección Diaria (2026)",
    description: "Guía práctica en 4 niveles para blindar tu correo, banco, móvil y copias de seguridad en 30 minutos.",
    url: "https://aldiadetodo.com/guias/ciberseguridad-personal",
    type: "article",
    images: [{ url: '/images/guias/seguridad.png' }]
  },
  alternates: { canonical: '/guias/ciberseguridad-personal' },
};

const chapters = [
  { id: "01", label: "Mapa real de amenazas personales: robo de cuentas y phishing", href: "#amenazas-personales" },
  { id: "02", label: "Contraseñas únicas largas y gestores (Bitwarden, KeePassXC)", href: "#gestores-contrasenas" },
  { id: "03", label: "Autenticación en dos factores (2FA): TOTP frente a SMS", href: "#autenticacion-2fa" },
  { id: "04", label: "Passkeys: iniciar sesión sin contraseñas ni phishing clásico", href: "#passkeys-practico" },
  { id: "05", label: "Detectar phishing en correos, SMS (smishing) y WhatsApp", href: "#detectar-phishing" },
  { id: "06", label: "Defensa ante estafas bancarias, suplantación de voz y códigos", href: "#estafas-bancarias" },
  { id: "07", label: "Seguridad real en tu móvil: bloqueo SIM, PIN y actualizaciones", href: "#seguridad-movil" },
  { id: "08", label: "Navegador seguro, DNS cifrado (DoH) y extensiones mínimas", href: "#navegador-dns" },
  { id: "09", label: "Wi-Fi doméstico con WPA3 y cuándo tiene sentido usar VPN", href: "#wifi-y-vpn" },
  { id: "10", label: "Cifrado completo de disco (BitLocker/FileVault) y firewall", href: "#cifrado-equipo" },
  { id: "11", label: "Regla de respaldos 3-2-1 contra ransomware y pérdida del equipo", href: "#respaldos-321" },
  { id: "12", label: "Compras online seguras: tarjetas virtuales y límites diarios", href: "#compras-online" },
  { id: "13", label: "Primeros 15 minutos si te roban una cuenta o caes en engaño", href: "#respuesta-incidente" },
  { id: "14", label: "Seguridad digital en familia: menores y adultos mayores", href: "#seguridad-familia" },
  { id: "15", label: "Plan de blindaje en 30 minutos y mantenimiento trimestral", href: "#plan-30-minutos" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Cuentas, Claves y Anti-Phishing",
    subtitle: "Gestores de contraseñas, 2FA real, Passkeys y detección de fraudes",
    chapters: [
      { id: "cp-01", num: "01", label: "Amenazas reales 2026", href: "#amenazas-personales" },
      { id: "cp-02", num: "02", label: "Gestores de contraseñas", href: "#gestores-contrasenas" },
      { id: "cp-03", num: "03", label: "2FA con app y llave", href: "#autenticacion-2fa" },
      { id: "cp-04", num: "04", label: "Passkeys sin clave", href: "#passkeys-practico" },
      { id: "cp-05", num: "05", label: "Detectar phishing y SMS", href: "#detectar-phishing" },
    ],
  },
  {
    levelNumber: 2,
    title: "Móvil, Navegador y Redes",
    subtitle: "Estafas telefónicas, PIN de SIM, DNS cifrado, Wi-Fi y cifrado de disco",
    chapters: [
      { id: "cp-06", num: "06", label: "Estafas bancarias y voz", href: "#estafas-bancarias" },
      { id: "cp-07", num: "07", label: "Blindar tu smartphone", href: "#seguridad-movil" },
      { id: "cp-08", num: "08", label: "Navegador y DNS cifrado", href: "#navegador-dns" },
      { id: "cp-09", num: "09", label: "Wi-Fi seguro y VPN", href: "#wifi-y-vpn" },
      { id: "cp-10", num: "10", label: "Cifrado de disco", href: "#cifrado-equipo" },
    ],
  },
  {
    levelNumber: 3,
    title: "Respaldos, Pagos y Respuesta Rápida",
    subtitle: "Copias 3-2-1, tarjetas virtuales, protocolo de emergencia y familia",
    chapters: [
      { id: "cp-11", num: "11", label: "Copias 3-2-1 anti-ransomware", href: "#respaldos-321" },
      { id: "cp-12", num: "12", label: "Compras y tarjetas virtuales", href: "#compras-online" },
      { id: "cp-13", num: "13", label: "Protocolo robo de cuenta", href: "#respuesta-incidente" },
      { id: "cp-14", num: "14", label: "Protección familiar", href: "#seguridad-familia" },
    ],
  },
  {
    levelNumber: 4,
    title: "Plan de Acción Completo",
    subtitle: "Ruta en 30 minutos y hábito trimestral sencillo",
    chapters: [
      { id: "cp-15", num: "15", label: "Plan de 30 minutos", href: "#plan-30-minutos" },
    ],
  },
];

const glossaryTerms = [
  { term: "Gestor de Contraseñas", definition: "Bóveda cifrada (ej. Bitwarden) que genera y recuerda una clave distinta e imposible de adivinar por sitio.", example: "1 frase maestra → 150 cuentas únicas" },
  { term: "Credential Stuffing", definition: "Ataque automatizado que prueba contraseñas filtradas de una web vieja en tu correo, banco y redes.", example: "Motivo #1 para nunca repetir claves" },
  { term: "2FA / MFA", definition: "Autenticación multifactor: exigir además de tu contraseña un código temporal TOTP o llave física.", example: "Clave + código app de 6 dígitos" },
  { term: "TOTP", definition: "Time-based One-Time Password: código de 6 dígitos generado cada 30 segundos offline en tu app autenticadora.", example: "Ente Auth, Aegis o Apple Passwords" },
  { term: "SIM Swapping", definition: "Estafa en la que engañan a la operadora telefónica para clonar tu número en otra SIM y recibir tus SMS bancarios.", example: "Evitar 2FA por SMS cuando exista app" },
  { term: "Passkey", definition: "Credencial criptográfica guardada en tu móvil u ordenador que desbloqueas con huella o rostro y solo funciona en el dominio real.", example: "Inmune a páginas falsas parecidas" },
  { term: "Phishing", definition: "Mensaje falso que imita a un banco, mensajería o servicio para robar credenciales o códigos urgentes.", example: "Revisar siempre dominio exacto antes del primer /" },
  { term: "Smishing y Vishing", definition: "Variantes de phishing realizadas por SMS (smishing) o llamada telefónica urgente (vishing).", example: "«Su cuenta será bloqueada en 2 horas»" },
  { term: "Typosquatting (Dominio Falso)", definition: "Registrar dominios casi idénticos (b4nco.com o banco-soporte.net) para engañar a simple vista.", example: "Leer de derecha a izquierda antes del primer /" },
  { term: "DoH (DNS over HTTPS)", definition: "Cifrar las consultas de nombres de dominio en navegador/router para evitar espionaje o redirecciones en redes locales.", example: "Cloudflare 1.1.1.1 o Quad9 9.9.9.9" },
  { term: "WPA3", definition: "Estándar actual más seguro para cifrar tu red Wi-Fi doméstica frente a descifrado offline.", example: "Activar WPA3 o WPA2/WPA3 en el router" },
  { term: "VPN", definition: "Túnel cifrado entre tu dispositivo y un servidor; protege tu tráfico frente a redes Wi-Fi públicas abiertas.", example: "Útil en hoteles y aeropuertos" },
  { term: "Cifrado de Disco Completo", definition: "Proteger todo el almacenamiento de tu portátil (BitLocker/FileVault) para que nadie lea tus archivos si lo roban.", example: "Guardar clave de recuperación fuera del PC" },
  { term: "Ransomware", definition: "Software malicioso que cifra tus fotos y documentos exigiendo rescate económico para liberarlos.", example: "La única vacuna garantizada es copia offline" },
  { term: "Regla 3-2-1", definition: "3 copias de tus datos importantes, en 2 medios distintos, con al menos 1 copia desconectada o en nube cifrada.", example: "PC + disco externo guardado + nube" },
  { term: "Tarjeta Virtual Desechable", definition: "Número temporal de un solo uso o con límite mensual bajo emitido por tu banco para compras online.", example: "Tope de USD 50 en tienda nueva" },
  { term: "PIN de Bloqueo SIM", definition: "Código de 4-8 dígitos que bloquea la tarjeta SIM física si te roban el móvil para impedir usar tu número en otro teléfono.", example: "Ajustes → Seguridad → Bloqueo SIM" },
  { term: "Ingeniería Social", definition: "Manipulación psicológica basada en prisa, miedo o autoridad para que la propia víctima entregue accesos.", example: "Colgar y llamar al número oficial del banco" },
];

const faqs = [
  {
    q: "¿Es seguro guardar todas mis contraseñas en un gestor como Bitwarden o KeePassXC?",
    a: "Sí, es muchísimo más seguro que usar la misma clave fácil en todas partes o anotarlas en notas sin cifrar. Tu bóveda está cifrada localmente antes de sincronizarse, y si la base de una web se filtra un día solo compromete una clave aleatoria que cambias en 10 segundos."
  },
  {
    q: "¿Qué contraseña maestra debería crear para mi gestor de contraseñas?",
    a: "Una frase larga de 4 o 5 palabras aleatorias sin relación obvia contigo (por ejemplo: 'cafetera-nube-relampago-42-puente'). Es fácil de teclear, larga para resistencia matemática y única para tu gestor."
  },
  {
    q: "¿Por qué conviene abandonar los códigos SMS como segundo factor (2FA)?",
    a: "Porque los SMS viajan sin cifrado fuerte y son vulnerables a SIM Swapping (duplicado fraudulento de línea). Usa siempre apps autenticadoras TOTP (Ente Auth, Aegis, Apple Passwords) o mejor aún, Passkeys."
  },
  {
    q: "¿Realmente necesito un antivirus caro adicional en Windows o macOS?",
    a: "En la mayoría de casos domésticos basta Windows Defender (que ya viene integrado, gratuito y muy bien puntuado) o XProtect en Mac junto a mantener el sistema actualizado, usar cuenta estándar y no instalar software pirateado ni extensiones dudosas."
  },
  {
    q: "¿Cómo sé si un correo que dice ser de mi banco es phishing?",
    a: "Nunca hagas clic en el botón del correo cuando pidan urgencia o datos. Abre una pestaña nueva tú mismo, entra tecleando la dirección oficial o abriendo la app del banco y verifica ahí si existe alguna notificación real."
  },
  {
    q: "¿Debo usar VPN todo el día en casa también?",
    a: "No es obligatorio en tu casa si ya usas HTTPS en la web y DNS cifrado. Donde realmente aporta valor práctico una VPN confiable (ProtonVPN, Mullvad) es cuando te conectas a redes Wi-Fi públicas desconocidas de cafés, hoteles o aeropuertos."
  },
  {
    q: "¿Qué pasa si una web pequeña solo acepta contraseñas cortas y sin 2FA?",
    a: "Usa un correo alias distinto o tu cuenta normal junto a una contraseña única aleatoria de tu gestor y nunca pagues allí con tu tarjeta principal ni recicles esa clave en tu correo principal."
  },
  {
    q: "¿Cuál es la única cuenta que debes proteger con mayor celo que ninguna otra?",
    a: "Tu correo electrónico principal (Gmail, Outlook, iCloud). Quien controla tu correo puede pulsar 'Olvidé mi contraseña' en casi todos tus demás servicios, bancos y redes."
  }
];

export default function GuiaCiberseguridadPersonalCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Ciberseguridad Personal desde Cero: Contraseñas, 2FA y Protección Diaria (2026)',
    description: 'Guía práctica en 15 capítulos para proteger cuentas, correo, banca, smartphone y respaldos 3-2-1 sin tecnicismos complejos.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-05-18',
    dateModified: '2026-12-07',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/ciberseguridad-personal',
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
            <div className="w-20 h-20 bg-red-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-red-200 rotate-3 border-4 border-white">
              <Shield className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Ciberseguridad Personal desde Cero: <span className="text-red-600">Protege tu Vida Digital</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Sin jerga intimidante ni teorías complicadas: 15 capítulos prácticos con checklists interactivos y protocolos claros para blindar tu correo, dinero, móvil, Wi-Fi y recuerdos familiares contra phishing, robo de cuentas y ransomware.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-red-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Smartphone className="w-4 h-4 text-red-600" /> Móvil + Banca + PC</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-red-600" /> Auditorías interactivas + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Lock className="w-4 h-4 text-red-600" /> Actualizada 2026</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Ciberseguridad Personal desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/seguridad.png" alt="Guía práctica de ciberseguridad personal para usuarios" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-red-500 pl-6 bg-red-50/70 py-6 rounded-r-3xl pr-6">
            No necesitas ser programador ni instalar herramientas complejas para estar a salvo: el 95 % de los incidentes domésticos se detienen con cuatro hábitos simples —claves únicas en gestor, 2FA/Passkeys en tu correo y banco, desconfiar de urgencias por enlace y copias 3-2-1.
          </p>

          <GuideProgressIndex guideSlug="ciberseguridad-personal" levels={levels} accentColor="red" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Cuentas, Claves y Anti-Phishing</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: proteger tu identidad y detectar fraudes desde el minuto uno.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="amenazas-personales" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-600 shrink-0" /> 1. Mapa real de amenazas personales: robo de cuentas y phishing
          </h2>
          <p>
            A una persona común rara vez la atacan con técnicas de espionaje sofisticado. Casi todos los robos reales de dinero y cuentas ocurren por tres puertas repetidas: contraseñas recicladas filtradas en páginas antiguas (<em>Credential Stuffing</em>), mensajes urgentes falsos por correo, SMS o WhatsApp (<em>phishing</em>), y descargas de programas pirateados o activadores que roban en silencio las sesiones abiertas de tu navegador (<em>Infostealers</em>).
          </p>
          <p>
            La defensa más rentable consiste en proteger tus cuentas siguiendo su orden real de impacto, empezando por la llave maestra de toda tu vida digital: tu <strong>correo electrónico principal</strong>. Quien controla tu bandeja de Gmail, Outlook o iCloud puede restablecer las contraseñas de casi todo lo demás. Asegurar primero correo, banca, línea telefónica y redes principales corta el riesgo de efecto dominó en una sola tarde.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Amenaza real</th>
                  <th className="px-4 py-3 font-bold">Cómo ocurre</th>
                  <th className="px-4 py-3 font-bold">Vacuna simple</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Claves repetidas</td>
                  <td className="px-4 py-3 text-slate-700">Filtración en foro viejo → prueban en tu correo y banco</td>
                  <td className="px-4 py-3 text-slate-600">Gestor + 1 clave distinta por sitio</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Phishing / Smishing</td>
                  <td className="px-4 py-3 text-slate-700">SMS o correo urgente pidiendo verificar tarjeta o clave</td>
                  <td className="px-4 py-3 text-slate-600">Entrar solo por app oficial + Passkeys</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Software pirata / cracks</td>
                  <td className="px-4 py-3 text-slate-700">Roban cookies abiertas del navegador al instante</td>
                  <td className="px-4 py-3 text-slate-600">Usar solo tiendas oficiales y alternativas libres</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Orden de prioridad para blindar tus cuentas sin agobiarte"
            subtitle="Empieza siempre por el nivel 1: protege la puerta de recuperación de todas las demás cuentas."
            duration="15 min"
            intensity="Prioridad máxima"
            accentColor="rose"
            steps={[
              {
                label: "1. Correo electrónico principal (Gmail, Outlook o iCloud)",
                detail: "Asigna una clave única de ≥ 16 caracteres y activa 2FA con app o Passkey antes de tocar cualquier otro servicio.",
                cue: "Quien domina tu correo puede pedir «Olvidé mi contraseña» en el resto de plataformas."
              },
              {
                label: "2. Bancos, billeteras digitales y apps de pago",
                detail: "Verifica alertas instantáneas por movimiento, activa biometría y desactiva compras internacionales cuando no viajes.",
                cue: "Aplica la regla cero urgencia: si no pediste un código o aviso, nunca pulses ese enlace."
              },
              {
                label: "3. Operadora móvil y cuenta del teléfono (Apple ID / Google)",
                detail: "Protege el portal de tu línea telefónica y activa el bloqueo de tarjeta SIM para frenar ataques de SIM Swapping.",
                cue: "Tu línea recibe avisos bancarios y controla el bloqueo remoto si pierdes el móvil."
              },
              {
                label: "4. Redes sociales, trabajo y tiendas con tarjeta guardada",
                detail: "Migra sus claves a tu gestor poco a poco y borra tarjetas guardadas en comercios donde compras una vez al año.",
                cue: "Una cuenta social robada suele usarse para estafar directamente a tus amigos."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Pensar «no tengo millones en el banco, nadie va a hackearme»"
            mythLabel="Mito frecuente"
            myth="Usar claves cortas como 123456 o fechas de nacimiento creyendo que los atacantes solo buscan a personas ricas o empresas grandes."
            consequence="Los programas automáticos prueban millones de cuentas filtradas sin mirar quién eres para robar redes sociales, secuestrar fotos o pedir créditos a tu nombre."
            evidenceLabel="Práctica recomendada"
            evidence="Dedica una sola sesión de 30 minutos a blindar tu correo raíz, tu banco y tu móvil con claves únicas y 2FA."
            explanation="Los ataques domésticos actuales son masivos y automatizados: basta dejar de ser un objetivo fácil para que el bot pase de largo."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Identifica cuál es tu correo electrónico raíz (donde llegan recuperaciones de banco y redes) y entra hoy a su panel de Seguridad.",
              "Comprueba en Have I Been Pwned si esa dirección apareció en alguna filtración histórica."
            ]}
            solutionText={`Accesos directos de seguridad:\n• Google / Gmail: myaccount.google.com/security\n• Microsoft / Outlook: account.microsoft.com/security\n• Apple / iCloud: account.apple.com → Inicio de sesión y seguridad\n\nSi el correo aparece en brechas antiguas y aún usas la misma clave en otro sitio, cámbiala hoy mismo usando un gestor.`}
            solutionExplanation="Conocer tu punto único de fallo y comprobar su estado actual te da el mapa exacto de por dónde empezar."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-01" accentColor="red" objective="Conoces las amenazas reales actuales y priorizas tu correo raíz." />

          {/* CAP 2 */}
          <h2 id="gestores-contrasenas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-red-600 shrink-0" /> 2. Contraseñas únicas largas y gestores (Bitwarden, KeePassXC)
          </h2>
          <p>
            La memoria humana no está diseñada para recordar ciento cincuenta contraseñas distintas y aleatorias. Cuando intentamos hacerlo, terminamos repitiendo la misma clave con pequeñas variaciones previsibles que cualquier atacante prueba en segundos. Un <strong>gestor de contraseñas</strong> (como <em>Bitwarden</em> en nube cifrada o <em>KeePassXC</em> en bóveda local) resuelve ese problema de raíz: tú memorizas una única <strong>frase maestra larga</strong> y el gestor genera y rellena una clave aleatoria irrepetible para cada web.
          </p>
          <p>
            Además de comodidad, un gestor aporta una capa silenciosa contra el phishing: al autocompletar solo cuando el dominio web coincide exactamente con el guardado, se niega a escribir tu contraseña si caíste por error en un clon visual como <code>b4nco-acceso.net</code>. Para la frase maestra, combina cuatro o cinco palabras cotidianas sin relación entre sí (por ejemplo, <em>bicicleta-trueno-84-alfombra-naranja</em>): es muy fácil de teclear y matemáticamente resistente.
          </p>
          <InteractiveChecklistCard
            storageKey="ciberseguridad-personal:gestor-contrasenas"
            title="Checklist de puesta en marcha de tu gestor de contraseñas"
            subtitle="Configura una bóveda cifrada y migra tus cinco cuentas críticas sin saturarte."
            accentColor="rose"
            items={[
              {
                id: "gestor-elegir",
                label: "Elegir e instalar un gestor auditado (Bitwarden, 1Password o KeePassXC)",
                detail: "Instala la extensión oficial en tu navegador y la app en tu móvil para sincronizar con comodidad.",
                tag: "Paso 1"
              },
              {
                id: "gestor-frase",
                label: "Crear una frase maestra única de ≥ 4 palabras inconexas (≥ 22 caracteres)",
                detail: "Sin fechas de nacimiento, nombres de familiares ni frases célebres; guárdala también en papel dentro de un sobre en casa por si sufres un olvido.",
                tag: "Clave maestra"
              },
              {
                id: "gestor-2fa",
                label: "Activar 2FA en la propia cuenta del gestor de contraseñas",
                detail: "Protege el acceso a tu bóveda con una app TOTP y guarda su código de recuperación fuera del teléfono.",
                tag: "Seguridad"
              },
              {
                id: "gestor-top5",
                label: "Generar claves aleatorias de 16–20 caracteres para tu Top 5 de cuentas",
                detail: "Empieza solo por: correo principal, banco, cuenta móvil (Google/Apple), operadora y red social principal.",
                tag: "Top 5"
              },
              {
                id: "gestor-navegador",
                label: "Desactivar el guardado de contraseñas sin clave maestra en el navegador",
                detail: "Evita que tus contraseñas queden duplicadas y accesibles a cualquiera que use tu ordenador desbloqueado.",
                tag: "Limpieza"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Reciclar la misma clave cambiando solo el año o un símbolo"
            mythLabel="Error frecuente"
            myth="Usar «Verano2025!» en una tienda, «Verano2026!» en el correo y «Verano2026#» en el banco."
            consequence="Cuando se filtra la tienda pequeña, los scripts automáticos prueban decenas de variaciones numéricas y de símbolos sobre tu correo y banco en cuestión de minutos."
            evidenceLabel="Práctica recomendada"
            evidence="Deja que el gestor genere una cadena completamente aleatoria de 16 a 20 caracteres distinta para cada servicio; solo memorizas tu frase maestra."
            explanation="Una filtración en una web secundaria queda completamente aislada y jamás compromete tus cuentas importantes."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Inventa ahora mismo (sin escribirla en internet) una frase maestra personal con 4 o 5 palabras aleatorias separadas por guiones y al menos 22 caracteres.",
              "Instala Bitwarden (o KeePassXC) y migra hoy únicamente la contraseña de tu correo principal."
            ]}
            solutionText={`Estructura recomendada para tu frase maestra:\n<objeto>-<clima>-<número>-<animal>-<color>\nEjemplo puramente ilustrativo (inventa el tuyo): cafetera-relampago-73-tortuga-cobalto\n\nPara cada servicio individual dentro del gestor, usa el generador automático (18–20 caracteres con mayúsculas, minúsculas, números y símbolos).`}
            solutionExplanation="La longitud en palabras independientes supera ampliamente en resistencia a las contraseñas cortas con sustituciones obvias como «@» por «a»."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-02" accentColor="red" objective="Usas un gestor para tener claves largas y únicas en cada sitio." />

          {/* CAP 3 */}
          <h2 id="autenticacion-2fa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 3. Autenticación en dos factores (2FA): TOTP frente a SMS
          </h2>
          <p>
            Con la <strong>autenticación en dos factores (2FA)</strong> activa, robar tu contraseña deja de ser suficiente para entrar en tu cuenta: el sistema exige una segunda prueba que solo existe en tu dispositivo. Sin embargo, no todos los métodos 2FA ofrecen el mismo nivel de protección. Recibir códigos por <strong>SMS</strong> es mejor que no tener nada, pero queda expuesto a duplicados fraudulentos de línea (<em>SIM Swapping</em>) y a miradas en la pantalla bloqueada.
          </p>
          <p>
            El estándar diario gratuito más sólido son las <strong>apps autenticadoras TOTP</strong> (como <em>Ente Auth</em> con copia cifrada multiplataforma o <em>Aegis</em> en Android), que generan códigos de 6 dígitos cada 30 segundos sin depender de cobertura móvil. El detalle que marca la diferencia entre tranquilidad y susto ocurre al activar 2FA: guardar siempre los <strong>8 o 10 códigos de recuperación de emergencia</strong> fuera del teléfono para no quedar bloqueado si pierdes o rompes el móvil.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Método 2FA</th>
                  <th className="px-4 py-3 font-bold">Seguridad</th>
                  <th className="px-4 py-3 font-bold">Recomendación práctica</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">SMS</td>
                  <td className="px-4 py-3 text-slate-700">Baja-Media (riesgo SIM Swapping)</td>
                  <td className="px-4 py-3 text-slate-600">Usar solo si el banco no ofrece otra opción</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">App TOTP (Ente Auth / Aegis)</td>
                  <td className="px-4 py-3 text-slate-700">Alta (funciona offline cada 30 s)</td>
                  <td className="px-4 py-3 text-slate-600">Estándar ideal gratuito para todas tus cuentas</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Passkey / Llave Física FIDO2</td>
                  <td className="px-4 py-3 text-slate-700">Muy Alta (resistente a phishing)</td>
                  <td className="px-4 py-3 text-slate-600">Mejor opción para correo principal, gestor y banca</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ProtocolCard
            title="Protocolo seguro al activar 2FA en cualquier cuenta"
            subtitle="Asegura tus cuentas sin correr el riesgo de quedarte fuera si cambias de teléfono."
            duration="5 min"
            intensity="Imprescindible"
            accentColor="rose"
            steps={[
              {
                label: "Elige una app TOTP con copia de seguridad cifrada",
                detail: "Usa Ente Auth (código abierto, sincronización cifrada gratis en móvil y PC) o Aegis (Android con exportación cifrada).",
                cue: "Evita apps que atan todos tus códigos a un solo teléfono sin respaldo."
              },
              {
                label: "Escanea el código QR desde Seguridad de la cuenta",
                detail: "Activa «Aplicación autenticadora» y confirma introduciendo el primer código temporal de 6 dígitos.",
                cue: "Cuando ya funcione la app, retira el SMS como método preferente si el servicio lo permite."
              },
              {
                label: "Guarda los códigos de recuperación fuera del móvil",
                detail: "Imprime o anota en tu tarjeta física de emergencia en casa los 8–10 códigos de un solo uso.",
                cue: "Son tu llave de repuesto si el teléfono cae al agua o sufre un robo."
              },
              {
                label: "Prueba un inicio de sesión en ventana privada",
                detail: "Verifica hoy que la cuenta pide tu nuevo código de 6 dígitos antes de cerrar la configuración.",
                cue: "Confirmar el flujo completo elimina sorpresas meses después."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Activar 2FA sin guardar los códigos de recuperación de emergencia"
            mythLabel="Error frecuente"
            myth="Escanear el QR rápido y pulsar «Siguiente» saltándose la pantalla donde aparecen los 10 códigos de respaldo."
            consequence="Si pierdes el móvil o se daña la pantalla sin respaldo cifrado de la app, puedes pasar semanas bloqueado fuera de tu correo principal."
            evidenceLabel="Práctica recomendada"
            evidence="Utiliza una app autenticadora con respaldo cifrado y conserva los códigos de recuperación impresos en un lugar seguro en casa."
            explanation="Prevenir la pérdida del segundo factor es tan importante como bloquear a los atacantes."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Activa 2FA con app autenticadora TOTP en tu correo electrónico principal.",
              "Anota o imprime sus códigos de recuperación de emergencia y guárdalos fuera del teléfono."
            ]}
            solutionText={`Lista de comprobación tras activar 2FA:\n1. La app muestra el código rotativo cada 30 segundos.\n2. Al iniciar sesión en una ventana privada, la cuenta solicita ese código.\n3. Los 8–10 códigos de respaldo están guardados en papel seguro en casa o en una bóveda respaldada fuera del móvil.`}
            solutionExplanation="Esta única configuración frena la inmensa mayoría de intentos automáticos de toma de control de cuentas."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-03" accentColor="red" objective="Proteges cuentas críticas con 2FA TOTP y códigos de respaldo guardados." />

          {/* CAP 4 */}
          <h2 id="passkeys-practico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 4. Passkeys: iniciar sesión sin contraseñas ni phishing clásico
          </h2>
          <p>
            Una <strong>Passkey</strong> (llave de acceso) sustituye la pareja contraseña + código temporal por una credencial criptográfica ligada a tu huella o rostro y al dominio exacto del servicio oficial. Cuando entras en un sitio real compatible —como Google, Apple, Microsoft, PayPal o GitHub—, tu dispositivo firma el acceso en un segundo sin enviar ningún secreto que alguien pueda interceptar o copiar.
          </p>
          <p>
            Su ventaja más potente frente al 2FA clásico es la <strong>inmunidad ante páginas clonadas</strong>. Incluso si haces clic distraído en un enlace casi idéntico como <code>g00gle-verificacion.info</code>, el navegador comprueba el dominio criptográficamente, detecta que no corresponde al propietario real y se niega a entregar la firma. Para usarlas sin sustos, guárdalas en un gestor sincronizado en al menos dos dispositivos (móvil + ordenador o Bitwarden) manteniendo tus códigos de rescate.
          </p>
          <InteractiveChecklistCard
            storageKey="ciberseguridad-personal:auditoria-2fa-passkeys"
            title="Auditoría personal de Passkeys, 2FA y respaldo de acceso"
            subtitle="Marca cada capa de autenticación a medida que la dejas operativa en tus cuentas clave."
            accentColor="rose"
            items={[
              {
                id: "pk-correo",
                label: "Correo principal protegido con Passkey y/o 2FA TOTP",
                detail: "Añade una Passkey en Google, Apple o Microsoft y confirma que puedes iniciar sesión con biometría.",
                tag: "Correo"
              },
              {
                id: "pk-multidispositivo",
                label: "Passkeys sincronizadas en ≥ 2 dispositivos o en tu gestor (Bitwarden / iCloud / Google)",
                detail: "Evita depender de un único teléfono viejo; comprueba que también puedes aprobar acceso desde tu portátil o gestor.",
                tag: "Respaldo"
              },
              {
                id: "pk-codigos-papel",
                label: "Códigos de recuperación guardados fuera del teléfono y del ordenador",
                detail: "Mantén tu hoja física de rescate en un sobre seguro en casa con los códigos de tu correo y de tu gestor.",
                tag: "Emergencia"
              },
              {
                id: "pk-sin-sms",
                label: "SMS retirado como método principal donde exista app TOTP o Passkey",
                detail: "Mantén el teléfono solo si el servicio lo exige como respaldo, nunca como único escudo.",
                tag: "Anti-SIM Swap"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Crear una Passkey atada a un solo móvil sin respaldo multi-dispositivo"
            mythLabel="Error frecuente"
            myth="Activar una Passkey local en un teléfono antiguo y desactivar el resto de vías de recuperación."
            consequence="Si cambias de teléfono, lo pierdes o se daña la placa base, recuperar el acceso se vuelve lento y frustrante."
            evidenceLabel="Práctica recomendada"
            evidence="Sincroniza tus Passkeys en Bitwarden, iCloud Keychain o Google Password Manager (o registra dos dispositivos distintos) y conserva siempre códigos de recuperación."
            explanation="El respaldo multi-dispositivo combina la mayor resistencia anti-phishing con cero fricción al cambiar de equipo."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Entra en los ajustes de seguridad de Google, Apple, Microsoft o GitHub y comprueba la sección «Llaves de acceso / Passkeys».",
              "Crea tu primera Passkey sincronizada y prueba cerrar e iniciar sesión para verificar cómo funciona en un solo toque."
            ]}
            solutionText={`Dónde encontrar el ajuste:\n• Google: myaccount.google.com/security → Llaves de acceso y llaves de seguridad → Crear una llave de acceso.\n• Microsoft: account.microsoft.com/security → Opciones avanzadas de seguridad → Añadir una nueva forma de iniciar sesión → Usar rostro, huella o PIN.\n• Apple: activo automáticamente en cuentas con iCloud Keychain y 2FA.`}
            solutionExplanation="Dar el salto a Passkeys tarda menos de dos minutos y neutraliza los clones de pantalla más convincentes."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-04" accentColor="red" objective="Adoptas Passkeys para eliminar el riesgo de teclear claves en clones." />

          {/* CAP 5 */}
          <h2 id="detectar-phishing" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-red-600 shrink-0" /> 5. Detectar phishing en correos, SMS (smishing) y WhatsApp
          </h2>
          <p>
            Aunque el diseño visual de los correos y mensajes falsos ha mejorado mucho gracias a plantillas automatizadas, casi todo ataque de phishing y smishing sigue delatándose por la misma combinación de tres piezas: <strong>prisa artificial</strong> («tu cuenta se suspenderá en 2 horas»), una <strong>dirección o dominio raíz distinto al oficial</strong> y un <strong>botón urgente</strong> para introducir claves o pagar un cargo diminuto de aduanas o mensajería.
          </p>
          <p>
            Dominar una sola técnica visual te vuelve casi inmune: leer cualquier enlace web <strong>de derecha a izquierda justo antes de la primera barra <code>/</code></strong>. En una dirección falsa como <code>https://mibanco.com.verificacion-segura.xyz/login</code>, todo lo que está a la izquierda sirve para distraer; el propietario real es siempre <code>verificacion-segura.xyz</code>. Y ante la más mínima duda, jamás pulses el botón del mensaje: abre tú mismo la app oficial del banco o correo.
          </p>
          <DialogueCompareCard
            title="Correo phishing bancario urgente vs. señales de verificación real"
            context="Recibes un aviso de «bloqueo inmediato de tarjeta» por correo o SMS mientras estás ocupado."
            beforeLabel="Correo phishing (señales de trampa)"
            beforeText={`Remitente visible: «Soporte Banco» <alerta@clientes-verificacion-rapida.net>\nAsunto: URGENTE: Su cuenta será suspendida en 2 horas\nTexto: «Detectamos un cargo inusual de USD 490. Confirme su identidad ahora para cancelarlo: https://mibanco.com.acceso-urgente.xyz/verificar»`}
            afterLabel="Protocolo de verificación en 15 segundos"
            afterText={`1. Despliega la dirección real tras el «@»: clientes-verificacion-rapida.net NO es el dominio del banco.\n2. Lee la URL antes del primer «/»: el dueño real es acceso-urgente.xyz (falso).\n3. NO hagas clic. Cierra el mensaje, abre la app oficial del banco desde tu móvil y revisa tus movimientos reales ahí.`}
            whyItWorks="Ignorar el enlace del mensaje y entrar siempre por tu marcador guardado o app oficial rompe el 100 % de los correos y SMS falsos, por bien escritos que estén."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Confiar en el «Nombre Visible» del remitente en la bandeja"
            mythLabel="Error frecuente"
            myth="Leer solo «Soporte PayPal» o «Correos Oficial» en la lista del móvil sin tocar la flecha para ver la dirección completa."
            consequence="Cualquier persona puede escribir el nombre exacto de tu banco o mensajería en el campo de nombre visible mientras envía desde un dominio externo."
            evidenceLabel="Práctica recomendada"
            evidence="Despliega siempre el remitente completo detrás del «@», inspecciona el dominio raíz antes de la primera «/» y verifica avisos entrando manualmente por la app oficial."
            explanation="El nombre visible es texto libre cosmético; el dominio oficial autenticado y tu acceso directo a la app son la única verificación fiable."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Analiza esta dirección: https://paypal.com.soporte-cuenta.info/iniciar — indica cuál es el dominio propietario real y si es legítima.",
              "Anota qué harías si recibes un SMS diciendo «Tu paquete está retenido en aduana, paga USD 1,99 en este enlace corto»."
            ]}
            solutionText={`1. En https://paypal.com.soporte-cuenta.info/iniciar el dominio real inmediatamente a la izquierda de la primera «/» es «soporte-cuenta.info». Es un enlace fraudulento que usa «paypal.com» como subdominio engañoso.\n2. Ante el SMS de aduana: no pulsar el enlace ni introducir tarjeta; si de verdad esperas un envío, consulta el número de seguimiento directamente en la web oficial de la tienda o transportista.`}
            solutionExplanation="Entrenar el ojo para mirar el tramo justo antes de la primera barra «/» detecta engaños en menos de dos segundos."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Cuentas y Phishing"
            question="¿Cuál es el dominio propietario real del enlace https://banco.com.ayuda-urgente.net/acceso?"
            options={[
              "ayuda-urgente.net (enlace fraudulento)",
              "banco.com (enlace oficial)",
              "/acceso",
              "https://"
            ]}
            correctIndex={0}
            explanation="Correcto: los subdominios a la izquierda engañan; el dominio raíz siempre está pegado a la izquierda de la primera '/'."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-05" accentColor="red" objective="Inspeccionas enlaces reales antes de actuar frente a mensajes urgentes." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Móvil, Navegador y Redes</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: estafas telefónicas, móvil blindado, DNS cifrado, Wi-Fi y cifrado.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="estafas-bancarias" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-600 shrink-0" /> 6. Defensa ante estafas bancarias, suplantación de voz y códigos
          </h2>
          <p>
            Hoy los estafadores ya no dependen de llamadas con acentos raros ni números ocultos. Mediante técnicas de suplantación de identificador (<em>caller ID spoofing</em>) pueden hacer que en tu pantalla aparezca el teléfono exacto de tu banco, o emplear audios breves clonados con voz sintética imitando a un familiar que pide dinero urgente tras un supuesto accidente.
          </p>
          <p>
            Frente a la ingeniería social en tiempo real, el mejor antivirus no es una aplicación sino un guion de comportamiento automático: <strong>jamás dictar un código de un solo uso</strong>, <strong>jamás instalar apps de control remoto</strong> (AnyDesk, TeamViewer) durante una llamada entrante, <strong>colgar sin miedo a parecer descortés</strong> y devolver tú mismo la llamada al teléfono impreso en el reverso físico de tu tarjeta o al número habitual de tu familiar.
          </p>
          <DialogueCompareCard
            title="Llamada fraudulenta de «asesor bancario» vs. protocolo de verificación"
            context="Recibes una llamada del supuesto departamento antifraude advirtiendo de una transferencia en curso."
            beforeLabel="Guion típico de vishing (engaño telefónico)"
            beforeText={`«Buenas tardes, le llamamos de Seguridad del Banco porque intentan hacer una transferencia de USD 1.200 desde su cuenta. Para bloquearla ahora mismo, dícteme el código de 6 dígitos que le acaba de llegar por SMS o instale esta app de soporte remoto.»`}
            afterLabel="Respuesta firme que neutraliza el ataque"
            afterText={`«Gracias por avisar. Por norma personal nunca doy códigos ni instalo soporte remoto en llamadas entrantes. Voy a colgar ahora y llamaré directamente al teléfono impreso detrás de mi tarjeta.»\n\nCuelgas, esperas 10 segundos y marcas tú el número oficial (o revisas la app del banco).`}
            whyItWorks="El código SMS que acaba de llegarte lo disparó el propio estafador intentando entrar a tu cuenta o firmar su transferencia. Colgar y marcar tú el número oficial corta por completo la manipulación."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Instalar una app de soporte remoto para que «el asesor revise tu cuenta»"
            mythLabel="Error frecuente"
            myth="Descargar AnyDesk, TeamViewer o QuickSupport mientras hablas con alguien que llamó diciendo ser soporte bancario o de telefonía."
            consequence="Entrega el control total de tu pantalla y tu sesión bancaria ya desbloqueada directamente al estafador en vivo."
            evidenceLabel="Práctica recomendada"
            evidence="Recuerda esta regla absoluta: ningún banco ni entidad oficial legítima te pedirá jamás instalar control remoto, compartir códigos de autorización ni transferir tu saldo a una «cuenta segura»."
            explanation="Colgar y comprobar por el canal oficial elimina la presión psicológica en cinco segundos."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Si recibes un SMS que dice «No compartas este código: 482910» mientras hablas con un supuesto agente bancario, explica qué está ocurriendo exactamente.",
              "Acuerda hoy con tus familiares cercanos una palabra clave sencilla offline para verificar llamadas urgentes sospechosas."
            ]}
            solutionText={`Qué ocurre con ese código:\nEl supuesto agente está introduciendo tus datos en su ordenador o móvil en ese instante; el banco te envía el código de autorización a ti porque cree que eres tú quien aprueba la entrada o transferencia. Si lo dictas, le firmas el robo tú mismo.`}
            solutionExplanation="Entender el mecanismo técnico detrás del código de 6 dígitos hace imposible que te convenzan con argumentos de urgencia."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-06" accentColor="red" objective="Neutralizas ingeniería social bancaria colgando y verificando por canal oficial." />

          {/* CAP 7 */}
          <h2 id="seguridad-movil" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Smartphone className="w-8 h-8 text-red-600 shrink-0" /> 7. Seguridad real en tu móvil: bloqueo SIM, PIN y actualizaciones
          </h2>
          <p>
            Tu smartphone concentra hoy tu correo, tus apps bancarias, tus códigos 2FA y tus chats privados. Si te lo arrebatan en la calle o lo olvidas en un transporte, un ladrón suele intentar dos maniobras inmediatas: leer los códigos de recuperación que aparecen en la <strong>pantalla bloqueada</strong>, o sacar la tarjeta SIM física para meterla en otro teléfono libre y recibir tus SMS bancarios y de WhatsApp.
          </p>
          <p>
            Cerrar esas puertas lleva menos de cuatro minutos y no añade ninguna incomodidad diaria: sustituir el PIN corto de 4 dígitos o el patrón dibujado por un <strong>código de al menos 6 dígitos</strong>, activar el <strong>PIN propio de la tarjeta SIM</strong> (guardando el código PUK en casa), ocultar el contenido de notificaciones en pantalla bloqueada y mantener activado el rastreo y borrado remoto de Android o iPhone.
          </p>
          <InteractiveChecklistCard
            storageKey="ciberseguridad-personal:blindaje-movil"
            title="Auditoría de blindaje de smartphone (Android e iPhone)"
            subtitle="Cinco ajustes rápidos que protegen tu móvil y tu línea telefónica ante pérdida o robo físico."
            accentColor="rose"
            items={[
              {
                id: "movil-pin6",
                label: "Código de desbloqueo de pantalla de ≥ 6 dígitos (o alfanumérico)",
                detail: "Sustituye patrones deslizables visibles en la grasa de la pantalla y códigos de 4 dígitos fáciles de espiar por encima del hombro.",
                tag: "Pantalla"
              },
              {
                id: "movil-sim",
                label: "Activar PIN de bloqueo de la tarjeta SIM física (y guardar el PUK en casa)",
                detail: "Ajustes → Seguridad / Datos móviles → Bloqueo de SIM. Impide que usen tu línea en otro teléfono si extraen la SIM.",
                tag: "Tarjeta SIM"
              },
              {
                id: "movil-notifs",
                label: "Ocultar contenido sensible de notificaciones en pantalla bloqueada",
                detail: "Configura «Mostrar previsualizaciones solo al desbloquear» para que SMS bancarios y WhatsApp no se lean con el móvil cerrado.",
                tag: "Notificaciones"
              },
              {
                id: "movil-find",
                label: "Activar «Encontrar mi dispositivo / Buscar mi iPhone» y actualizaciones automáticas",
                detail: "Permite localizar, bloquear o borrar el teléfono a distancia y garantiza parches mensuales de seguridad.",
                tag: "Remoto"
              },
              {
                id: "movil-permisos",
                label: "Revisar Gestor de permisos (Micrófono, Contactos y Ubicación)",
                detail: "Retira permisos innecesarios a juegos, linternas, editores o tiendas que no necesitan tu ubicación ni agenda.",
                tag: "Permisos"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Mostrar SMS y WhatsApp completos en la pantalla bloqueada"
            mythLabel="Error frecuente"
            myth="Dejar el ajuste predeterminado que muestra el texto entero del SMS («Tu código bancario es 883920») sobre el fondo de pantalla bloqueado."
            consequence="Cualquiera que tome tu teléfono diez segundos en una mesa o tras un robo lee códigos de recuperación y toma tus cuentas sin siquiera saber tu PIN."
            evidenceLabel="Práctica recomendada"
            evidence="Activa «Ocultar contenido sensible en pantalla bloqueada» (Android) o «Previsualizaciones: Si está desbloqueado» (iPhone)."
            explanation="Sigues viendo que llegó un mensaje, pero su texto solo aparece cuando reconoce tu rostro o huella."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "Explica qué protege el PIN propio de la tarjeta SIM que no protege el bloqueo de pantalla del teléfono.",
              "Verifica hoy mismo en Ajustes → Notificaciones que los SMS no muestren su contenido con el móvil bloqueado."
            ]}
            solutionText={`Diferencia clave:\nEl bloqueo de pantalla protege el teléfono en sí, pero si alguien extrae la bandeja SIM con un clip y mete tu tarjeta en otro móvil libre, puede recibir tus llamadas y SMS de recuperación al instante. El PIN de SIM bloquea la tarjeta física en cuanto se apaga o se inserta en otro dispositivo.`}
            solutionExplanation="Combinar bloqueo de pantalla, PIN de SIM y previsualizaciones ocultas cubre los tres vectores físicos más comunes tras un robo."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-07" accentColor="red" objective="Aseguras tu smartphone contra pérdida física y abuso de tu tarjeta SIM." />

          {/* CAP 8 */}
          <h2 id="navegador-dns" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-red-600 shrink-0" /> 8. Navegador seguro, DNS cifrado (DoH) y extensiones mínimas
          </h2>
          <p>
            El navegador es el programa donde pasas más horas y donde viven casi todas tus sesiones abiertas. Sin embargo, mucha gente lo convierte en un colador instalando quince extensiones gratuitas para bajar videos, buscar cupones o cambiar colores de pestañas. Muchas de esas extensiones piden permiso para «leer y modificar todos los datos en los sitios que visitas» y, cuando cambian de dueño, pueden inyectar anuncios falsos o robar cookies de sesión.
          </p>
          <p>
            Dejar tu navegador limpio y protegido requiere dos acciones rápidas: conservar únicamente dos o tres extensiones auditadas e imprescindibles (tu gestor de contraseñas y un bloqueador confiable como uBlock Origin) y activar <strong>DNS seguro cifrado (DoH)</strong> con un proveedor que filtre dominios maliciosos conocidos como <strong>Quad9</strong> o <strong>Cloudflare Seguridad</strong>. Esa capa invisible bloquea miles de páginas de phishing antes siquiera de que carguen.
          </p>
          <ProtocolCard
            title="Puesta a punto del navegador y DNS cifrado en 4 pasos"
            subtitle="Reduce superficie de ataque en Chrome, Brave, Edge o Firefox sin instalar software extra."
            duration="5 min"
            intensity="Mantenimiento base"
            accentColor="rose"
            steps={[
              {
                label: "Audita tus extensiones instaladas y borra las prescindibles",
                detail: "Abre el menú de Extensiones y elimina lectores PDF aleatorios, buscadores de cupones o herramientas que no hayas usado este mes.",
                cue: "Quédate solo con tu gestor de contraseñas y un bloqueador fiable de código abierto."
              },
              {
                label: "Activa «Usar DNS seguro (DoH)» en los ajustes de Seguridad",
                detail: "En Configuración → Privacidad y seguridad → Seguridad → Usar DNS seguro → elige «Quad9» (https://dns.quad9.net/dns-query) o «Cloudflare Seguridad» (https://security.cloudflare-dns.com/dns-query).",
                cue: "Quad9 cifra tus consultas DNS y bloquea dominios conocidos de malware y phishing."
              },
              {
                label: "Activa el modo «Solo HTTPS» y protección de navegación segura",
                detail: "Fuerza conexiones cifradas en cada sitio y muestra alerta clara ante descargas o dominios reportados como peligrosos.",
                cue: "Evita que redes locales intercepten o modifiquen páginas sin cifrado."
              },
              {
                label: "Mantén el navegador actualizado al día",
                detail: "Reinicia el navegador cuando aparezca el aviso de actualización pendiente para aplicar parches críticos de seguridad.",
                cue: "La mayoría de fallos graves del navegador se parchean en días, pero solo si reinicias la app."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Instalar extensiones gratuitas aleatorias con permisos totales"
            mythLabel="Error frecuente"
            myth="Añadir diez extensiones pequeñas («Descargador de video», «Cupones automáticos», «Conversor PDF») aceptando todos los permisos."
            consequence="Extensiones populares gratuitas son compradas con frecuencia por terceros para insertar enlaces afiliados ocultos, mostrar publicidad falsa o capturar sesiones activas."
            evidenceLabel="Práctica recomendada"
            evidence="Audita hoy tu lista de extensiones, elimina todo lo que no provenga de proyectos transparentes y limita los permisos de las restantes a «Al hacer clic» cuando sea posible."
            explanation="Un navegador ligero con 2 o 3 extensiones auditadas es a la vez más rápido y mucho menos vulnerable."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Abre el panel de extensiones de tu navegador principal y desinstala hoy al menos 2 extensiones que no reconozcas o no uses.",
              "Activa DNS Seguro (DoH) con Quad9 o Cloudflare en los ajustes de privacidad y seguridad del navegador."
            ]}
            solutionText={`Rutas rápidas:\n• Chrome / Brave / Edge: Configuración → Privacidad y seguridad → Seguridad → Usar DNS seguro → seleccionar Quad9 o Cloudflare.\n• Firefox: Ajustes → Privacidad y seguridad → DNS sobre HTTPS → Protección incrementada o máxima (Cloudflare / NextDNS / Quad9).`}
            solutionExplanation="Cifrar el DNS y filtrar dominios maliciosos protege todas las pestañas de forma silenciosa sin frenar la navegación."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-08" accentColor="red" objective="Limpias tu navegador y activas DNS cifrado con filtrado." />

          {/* CAP 9 */}
          <h2 id="wifi-y-vpn" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wifi className="w-8 h-8 text-red-600 shrink-0" /> 9. Wi-Fi doméstico con WPA3 y cuándo tiene sentido usar VPN
          </h2>
          <p>
            Muchos hogares mantienen el router exactamente igual que el día que lo instaló el técnico: con la contraseña de fábrica impresa en la pegatina inferior, el acceso de administración sin cambiar y el botón <strong>WPS</strong> activo. Actualizar cuatro parámetros del router de casa —cambiar la clave administrativa, activar cifrado <strong>WPA3</strong> (o WPA2/WPA3 AES), apagar WPS y crear una red «Invitados» separada para visitas y aparatos inteligentes— deja blindada toda tu red doméstica.
          </p>
          <p>
            Respecto a las <strong>VPN</strong>, conviene separar el marketing agresivo de su utilidad real. En tu casa, donde ya navegas sobre HTTPS y DNS cifrado, no necesitas pagar una VPN encendida todo el día. Donde sí aporta protección real una VPN transparente y auditada (como Mullvad o ProtonVPN) es cuando te conectas a redes Wi-Fi abiertas de hoteles, cafés o aeropuertos —aunque, siempre que tengas cobertura, compartir tus propios datos móviles 4G/5G suele ser incluso más limpio y directo.
          </p>
          <ScenarioCompareCard
            title="Cuándo usar datos móviles, Wi-Fi doméstico o VPN"
            subtitle="Elige la protección adecuada al entorno real sin pagar ni instalar herramientas dudosas."
            accentColor="rose"
            scenarios={[
              {
                label: "En casa (Wi-Fi propio)",
                badge: "Router bien ajustado",
                tone: "emerald",
                metrics: [
                  { label: "Cifrado Wi-Fi", value: "WPA3 o WPA2/WPA3" },
                  { label: "Navegación", value: "HTTPS + DNS DoH" },
                  { label: "¿VPN obligatoria?", value: "No imprescindible" },
                ],
                summary: "Cambia la clave de administración del router, desactiva WPS y aísla visitas/IoT en red de invitados.",
              },
              {
                label: "Fuera de casa (cafés / hoteles)",
                badge: "Red desconocida",
                tone: "amber",
                metrics: [
                  { label: "Mejor opción banca", value: "Datos móviles 4G/5G" },
                  { label: "Si usas Wi-Fi público", value: "VPN auditada activa" },
                  { label: "Qué evitar", value: "«VPN gratis» opacas" },
                ],
                summary: "Una VPN confiable cifra el túnel frente al propietario o vecinos de una red Wi-Fi pública abierta.",
              },
            ]}
            takeaway="Nunca uses aplicaciones de «VPN 100 % gratis ilimitada» de origen desconocido: suelen financiarse vendiendo tu tráfico o usando tu conexión como proxy ajeno."
          />
          <ProtocolCard
            title="Hardening del router de casa en 4 pasos"
            subtitle="Revisión única desde el panel web del router (habitualmente 192.168.1.1 o 192.168.0.1)."
            duration="10 min"
            intensity="Configuración hogar"
            accentColor="rose"
            steps={[
              {
                label: "Cambia la contraseña de administración del router",
                detail: "Sustituye cualquier clave predeterminada de fábrica por una contraseña larga guardada en tu gestor.",
                cue: "Impide que alguien en tu red modifique el DNS del router sin permiso."
              },
              {
                label: "Activa seguridad WPA3-Personal (o modo mixto WPA2/WPA3 AES)",
                detail: "Evita protocolos obsoletos como WEP o TKIP y usa una clave Wi-Fi de ≥ 16 caracteres distinta a la pegatina.",
                cue: "El modo mixto WPA2/WPA3 mantiene compatibilidad con impresoras y equipos antiguos."
              },
              {
                label: "Desactiva WPS y la administración remota desde internet",
                detail: "Apaga el emparejamiento por PIN WPS y asegúrate de que el panel del router solo sea accesible desde dentro de casa.",
                cue: "Cierra dos de los vectores más explotados en routers domésticos."
              },
              {
                label: "Habilita una red «Invitados» para visitas y dispositivos IoT",
                detail: "Conecta bombillas inteligentes, cámaras baratas y teléfonos de visitas a la red aislada de invitados.",
                cue: "Si un aparato doméstico antiguo tiene un fallo, no ve tu ordenador ni tus respaldos."
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Instalar la primera «VPN Gratis Ilimitada» que aparece en la tienda"
            mythLabel="Error frecuente"
            myth="Descargar apps VPN gratuitas sin modelo de negocio claro creyendo que ocultan todo tu tráfico gratis."
            consequence="Mantener servidores rápidos cuesta dinero: muchas VPN gratuitas opacas registran tu historial, inyectan anuncios o enrutan tráfico ajeno a través de tu IP."
            evidenceLabel="Práctica recomendada"
            evidence="Usa tus datos móviles 4G/5G para trámites sensibles fuera de casa y, si necesitas VPN en Wi-Fi público, elige servicios auditados y transparentes como ProtonVPN o Mullvad."
            explanation="Confiar tu tráfico a una VPN dudosa simplemente cambia un riesgo potencial por una fuga segura."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Si estás en un aeropuerto sin datos móviles y necesitas revisar correo laboral, ¿qué dos opciones son las más seguras?",
              "Comprueba esta semana si tu router doméstico tiene activada una red de Invitados separada para visitas y aparatos inteligentes."
            ]}
            solutionText={`Opciones seguras de viaje:\n1. Compartir internet desde tu propio teléfono (hotspot 4G/5G) cuando tengas cobertura.\n2. Si dependes del Wi-Fi del aeropuerto u hotel, activar una VPN auditada antes de abrir correo o sesiones de trabajo, y dejar la banca para tu conexión móvil.`}
            solutionExplanation="Separar tráfico sensible de redes públicas abiertas evita ataques de red local y portales cautivos fraudulentos."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-09" accentColor="red" objective="Aseguras el router de casa y distingues usos reales de VPN." />

          {/* CAP 10 */}
          <h2 id="cifrado-equipo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-red-600 shrink-0" /> 10. Cifrado completo de disco (BitLocker/FileVault) y firewall
          </h2>
          <p>
            La contraseña de inicio de sesión de Windows o macOS por sí sola no protege tus archivos frente a un robo físico. Si alguien se lleva tu portátil, extrae el disco SSD o arranca desde un USB externo, puede leer tus fotos, declaraciones fiscales y documentos en menos de dos minutos si el almacenamiento no está cifrado. Activar <strong>BitLocker / Cifrado de dispositivo</strong> en Windows o <strong>FileVault</strong> en Mac vuelve completamente ilegible el contenido del disco apagado sin tu clave.
          </p>
          <p>
            Junto al cifrado de disco, mantener activo el <strong>firewall integrado del sistema operativo</strong> bloquea conexiones entrantes no solicitadas cuando te conectas fuera de casa. Aquí sí resulta útil abrir un instante la terminal o PowerShell para verificar con certeza técnica el estado real del cifrado y del cortafuegos en tu equipo: son los dos únicos comandos de comprobación directa de toda esta guía.
          </p>
          <CodeBlock
            code={`# Comprobar estado de cifrado de disco completo
# macOS (Terminal):
fdesetup status

# Windows (PowerShell como administrador):
manage-bde -status C:`}
            language="bash"
            title="verificar_cifrado_disco.sh"
            output="FileVault is On. / Protection Status: Protection On"
          />
          <CodeBlock
            code={`# Comprobar que el firewall integrado del sistema operativo está activo
# macOS (Terminal):
/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate

# Windows (PowerShell):
netsh advfirewall show allprofiles state`}
            language="bash"
            title="verificar_firewall_sistema.sh"
            output="Firewall is enabled / Estado: ACTIVADO"
          />
          <MythVsEvidenceCard
            title="Activar BitLocker y guardar la clave de recuperación dentro del mismo PC"
            mythLabel="Error frecuente"
            myth="Guardar el archivo .txt con la clave de recuperación de 48 dígitos en el Escritorio o en la carpeta Documentos del propio portátil cifrado."
            consequence="Si una actualización de BIOS o cambio de placa solicita la clave al arrancar, no podrás entrar al sistema para leer el archivo que guardaste dentro."
            evidenceLabel="Práctica recomendada"
            evidence="Respalda la clave de recuperación de BitLocker o FileVault en tu cuenta Microsoft/Apple protegida con 2FA, dentro de tu gestor de contraseñas y en papel en tu tarjeta de emergencia en casa."
            explanation="Guardar la clave fuera del equipo convierte el cifrado de disco en protección total sin riesgo de bloquearte."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Comprueba hoy en Windows (Configuración → Privacidad y seguridad → Cifrado de dispositivo / BitLocker) o en Mac (Ajustes del Sistema → Privacidad y seguridad → FileVault) si el cifrado está activado.",
              "Confirma dónde tienes guardada la clave de recuperación de emergencia (fuera del disco de ese ordenador)."
            ]}
            solutionText={`Verificación rápida sin terminal:\n• Windows: Inicio → Configuración → Privacidad y seguridad → Cifrado de dispositivo → comprobar que aparece «Activado» y verificar tu clave en account.microsoft.com/devices/recoverykey.\n• macOS: Ajustes del Sistema → Privacidad y seguridad → FileVault → «Activado».`}
            solutionExplanation="Cifrar el disco protege toda tu información privada tanto ante robo físico como al enviar el ordenador a un servicio técnico."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Móvil y Dispositivos"
            question="¿Por qué es tan riesgoso usar una extensión gratuita desconocida o una 'VPN gratis aleatoria'?"
            options={[
              "Pueden leer cookies de sesión o registrar todo el tráfico web que pasa por ellas",
              "Porque desactivan el protocolo WPA3 del router",
              "Porque borran las copias 3-2-1",
              "Porque impiden usar frases largas"
            ]}
            correctIndex={0}
            explanation="Correcto: los permisos amplios en navegadores y proxies gratuitos suelen monetizar con tus datos."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-10" accentColor="red" objective="Aseguras almacenamiento físico mediante cifrado de disco y firewall." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Respaldos, Pagos y Respuesta Rápida</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: copias 3-2-1, pagos online, emergencia ante robos y familia.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="respaldos-321" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-red-600 shrink-0" /> 11. Regla de respaldos 3-2-1 contra ransomware y pérdida del equipo
          </h2>
          <p>
            Ningún antivirus ni precaución humana garantiza riesgo cero frente a un disco duro que muere sin avisar, un portátil robado o un ataque de <strong>ransomware</strong> que cifra tus documentos pidiendo rescate. Lo único que convierte una catástrofe en un simple contratiempo de dos horas es aplicar la <strong>regla 3-2-1</strong>: mantener <strong>3 copias</strong> de tus archivos irreemplazables, en <strong>2 soportes distintos</strong>, con al menos <strong>1 copia fuera de casa o desconectada físicamente</strong>.
          </p>
          <p>
            El matiz que mucha gente pasa por alto es que una carpeta sincronizada en Google Drive o OneDrive no basta por sí sola: si un malware cifra los archivos locales, la sincronización instantánea puede sobrescribir la nube en segundos. Combinar un disco externo que permanezca <strong>desenchufado</strong> en un cajón tras la copia mensual con una nube que conserve historial de versiones ≥ 30 días —y probar una vez al trimestre que los archivos realmente se abren— te blinda por completo.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Copia</th>
                  <th className="px-4 py-3 font-bold">Dónde vive</th>
                  <th className="px-4 py-3 font-bold">De qué te protege</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">1. Trabajo diario</td>
                  <td className="px-4 py-3 text-slate-700">Tu PC o Mac principal (disco cifrado)</td>
                  <td className="px-4 py-3 text-slate-600">Acceso instantáneo cotidiano</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">2. Soporte local desconectado</td>
                  <td className="px-4 py-3 text-slate-700">Disco USB externo guardado desenchufado</td>
                  <td className="px-4 py-3 text-slate-600">Ransomware, fallo del PC o borrado sincronizado en nube</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">3. Copia fuera de casa</td>
                  <td className="px-4 py-3 text-slate-700">Nube con historial de versiones ≥ 30 días</td>
                  <td className="px-4 py-3 text-slate-600">Robo simultáneo de PC y disco externo, o incendio/inundación</td>
                </tr>
              </tbody>
            </table>
          </div>
          <InteractiveChecklistCard
            storageKey="ciberseguridad-personal:respaldos-321"
            title="Auditoría de tu sistema de respaldos 3-2-1"
            subtitle="Asegura tus fotos familiares, documentos legales y bóveda cifrada contra pérdidas y ransomware."
            accentColor="rose"
            items={[
              {
                id: "bkp-inventario",
                label: "Definir qué carpetas son irreemplazables (fotos, fiscalidad, trabajo, bóveda cifrada)",
                detail: "No hace falta respaldar juegos ni descargas temporales; concentra tus copias en lo que no podrías volver a descargar.",
                tag: "Inventario"
              },
              {
                id: "bkp-usb-offline",
                label: "Copia mensual en disco externo USB cifrado y desconectado tras terminar",
                detail: "Mientras el disco está desenchufado en un cajón, ningún ransomware ni virus puede tocarlo.",
                tag: "Copia offline"
              },
              {
                id: "bkp-nube-versiones",
                label: "Copia en la nube con historial de versiones activo (≥ 30 días)",
                detail: "Comprueba que tu nube permite restaurar versiones anteriores en caso de borrado o cifrado accidental.",
                tag: "Fuera de casa"
              },
              {
                id: "bkp-prueba",
                label: "Prueba trimestral de restauración real (abrir 2 archivos desde el respaldo)",
                detail: "Un respaldo que nunca probaste abrir puede estar incompleto o corrupto el día que lo necesites.",
                tag: "Verificación"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Confundir sincronización en la nube con un respaldo anti-ransomware"
            mythLabel="Error frecuente"
            myth="Confiar únicamente en que tus documentos están dentro de la carpeta sincronizada de OneDrive, Dropbox o Google Drive."
            consequence="Si un ransomware cifra tu disco o borras una carpeta por error, la sincronización replica el daño hacia la nube casi de inmediato."
            evidenceLabel="Práctica recomendada"
            evidence="Mantén siempre un disco externo desconectado (air-gapped) para copias mensuales y verifica que tu nube conserve historial de versiones recuperable."
            explanation="Un disco desconectado físicamente es inalcanzable para cualquier programa malicioso que corra en tu equipo."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Haz una lista breve con tus 3 carpetas realmente irreemplazables (por ejemplo: Fotos familiares, Documentos legales y Exportación cifrada del gestor).",
              "Realiza hoy una copia de esas 3 carpetas a un disco externo o USB cifrado y desconéctalo al terminar."
            ]}
            solutionText={`Estructura sugerida en tu disco de respaldo:\n/Respaldos_2026/\n  ├── Fotos_Familia/\n  ├── Documentos_Legales_Fiscales/\n  └── Export_Bitwarden_Cifrado/\n\nUna vez copiado, expulsa el disco de forma segura y guárdalo desconectado hasta la copia del mes siguiente.`}
            solutionExplanation="Respaldar lo irreemplazable cuesta apenas quince minutos al mes y elimina para siempre el poder de chantaje del ransomware."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-11" accentColor="red" objective="Aplicas respaldos 3-2-1 con copias desconectadas verificadas." />

          {/* CAP 12 */}
          <h2 id="compras-online" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 12. Compras online seguras: tarjetas virtuales y límites diarios
          </h2>
          <p>
            Introducir los números de la tarjeta de débito vinculada directamente a tu cuenta principal de ahorros en tiendas nuevas, pruebas gratuitas o comercios pequeños multiplica el impacto de cualquier brecha. Si esa tienda sufre un robo de datos, un cargo fraudulento puede vaciar tu saldo líquido al instante y tardar semanas en devolverse.
          </p>
          <p>
            Hoy casi todas las aplicaciones bancarias incluyen herramientas gratuitas que aíslan tus ahorros en segundos: crear una <strong>tarjeta virtual desechable o con límite mensual bajo</strong> exclusivamente para compras por internet, activar notificaciones push por cada cargo ≥ 1 USD y mantener apagados los pagos en el extranjero o en cajeros salvo los días exactos en que viajas.
          </p>
          <ScenarioCompareCard
            title="Débito principal vs. tarjeta virtual acotada en compras online"
            subtitle="Limitar el saldo expuesto reduce el impacto de una tienda comprometida prácticamente a cero."
            accentColor="rose"
            scenarios={[
              {
                label: "Tarjeta de débito principal",
                badge: "Alto riesgo online",
                tone: "rose",
                metrics: [
                  { label: "Saldo expuesto", value: "Todos tus ahorros" },
                  { label: "Si hackean la tienda", value: "Drenan dinero líquido" },
                  { label: "Cancelación", value: "Afecta recibos y nómina" },
                ],
                summary: "Déjala reservada para tu cuenta de ahorros sin teclearla en comercios desconocidos ni suscripciones.",
              },
              {
                label: "Tarjeta virtual con tope o un solo uso",
                badge: "Práctica segura",
                tone: "emerald",
                metrics: [
                  { label: "Saldo expuesto", value: "Solo el tope fijado" },
                  { label: "Si hackean la tienda", value: "Cargo rechazado / acotado" },
                  { label: "Reemplazo", value: "Se apaga y regenera en 10 s" },
                ],
                summary: "Aíslas cada compra nueva o suscripción sin tocar tu cuenta principal ni esperar un plástico físico.",
              },
            ]}
            takeaway="Antes de pagar en una web nueva, comprueba el dominio exacto en HTTPS y evita transferencias bancarias directas a particulares sin pasarela de protección."
          />
          <MythVsEvidenceCard
            title="Guardar tu tarjeta de débito principal en decenas de webs"
            mythLabel="Error frecuente"
            myth="Aceptar «Guardar tarjeta para futuras compras» usando la tarjeta de tu cuenta principal de ahorros."
            consequence="Cualquier cobro recurrente olvidado o brecha en una tienda menor compromete directamente tu liquidez mensual."
            evidenceLabel="Práctica recomendada"
            evidence="Usa tarjeta virtual con límite ajustado (o tarjeta de crédito con protección antifraude), activa alertas instantáneas por movimiento y apaga pagos internacionales cuando no estés de viaje."
            explanation="Acotar el límite y congelar funciones ociosas bloquea cargos no autorizados antes de que pasen."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Entra hoy a tu app bancaria y comprueba si puedes activar notificaciones push instantáneas por cualquier cobro ≥ 1 USD.",
              "Revisa en «Control de tarjeta» si tienes opción de generar una tarjeta virtual o apagar pagos internacionales cuando no viajas."
            ]}
            solutionText={`Ajustes recomendados en tu app bancaria:\n1. Alertas → activar notificación push inmediata para compras online y presenciales.\n2. Seguridad de tarjeta → apagar «Compras en el extranjero» y «Retiradas en cajero» mientras no los utilices.\n3. Crear 1 tarjeta virtual con límite bajo para suscripciones y tiendas nuevas.`}
            solutionExplanation="Los controles granulares de tu app bancaria detienen intentos de cargo fuera de tu país en tiempo real."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-12" accentColor="red" objective="Aíslas tus ahorros usando tarjetas virtuales y límites en pagos web." />

          {/* CAP 13 */}
          <h2 id="respuesta-incidente" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-red-600 shrink-0" /> 13. Primeros 15 minutos si te roban una cuenta o caes en engaño
          </h2>
          <p>
            Incluso con buenas defensas, un día de cansancio o prisa puedes hacer clic donde no debías, ver un aviso de sesión desconocida o sufrir el robo del móvil. En esos momentos el pánico hace perder minutos valiosos; seguir un <strong>protocolo ordenado en cinco pasos</strong> cierra el acceso al atacante antes de que cambie los correos de recuperación o contacte a tus familiares.
          </p>
          <p>
            El detalle crítico que la mayoría olvida al recuperar una cuenta comprometida son las <strong>reglas ocultas de reenvío y filtros de correo</strong>. Un atacante hábil suele configurar en Gmail u Outlook un reenvío silencioso hacia su propia casilla y borrar tus alertas bancarias de la bandeja de entrada: si solo cambias la contraseña sin revisar Filtros y Reenvío, el intruso sigue leyendo tus nuevos mensajes de recuperación.
          </p>
          <ProtocolCard
            title="Protocolo de emergencia en los primeros 15 minutos"
            subtitle="Actúa en este orden exacto desde un dispositivo limpio diferente al afectado."
            duration="15 min"
            intensity="Emergencia"
            accentColor="rose"
            steps={[
              {
                label: "1. Cambia la contraseña del CORREO principal y cierra todas las sesiones",
                detail: "Hazlo desde un equipo limpio, asigna una clave nueva del gestor y pulsa «Cerrar sesión en todos los dispositivos».",
                cue: "Si el problema fue robo físico del móvil, bloquea también el equipo y la SIM con tu operadora."
              },
              {
                label: "2. Revisa Reenvío automático, Filtros y Apps conectadas en tu correo",
                detail: "En Configuración de Gmail/Outlook comprueba que no hayan añadido direcciones de reenvío ni reglas que archiven avisos de bancos.",
                cue: "Eliminar puertas traseras persistentes impide que vuelvan a robarte horas después."
              },
              {
                label: "3. Cambia claves de la cuenta afectada y activa/renueva 2FA",
                detail: "Aplica clave única nueva en la cuenta vulnerada y en cualquier otro servicio donde hubieras repetido la contraseña antigua.",
                cue: "Revoca sesiones activas y códigos de respaldo viejos."
              },
              {
                label: "4. Congela tarjetas y llama al banco si introdujiste datos financieros",
                detail: "Bloquea la tarjeta al instante desde la app oficial y llama al número impreso detrás del plástico para reportar posible fraude.",
                cue: "No esperes a ver el cargo liquidado: bloquear en los primeros minutos frena cobros encadenados."
              },
              {
                label: "5. Avisa a tus contactos si tomaron tu WhatsApp o red social",
                detail: "Informa rápido por otro canal para que nadie transfiera dinero ni entregue códigos si el atacante les escribe en tu nombre.",
                cue: "Un aviso a tiempo protege a toda tu familia y agenda."
              }
            ]}
          />
          <EditorialTemplateCard
            title="Plan de respuesta rápida ante robo de móvil o cuenta (para imprimir)"
            category="Hoja de emergencia"
            accentColor="rose"
            template={`HOJA DE EMERGENCIA — GUARDAR EN CASA (NUNCA DENTRO DEL MÓVIL)

1. Bloqueo de tarjeta y banco:
   - Teléfono oficial (copiado detrás de la tarjeta): [________________]
   - Acción inmediata: congelar tarjeta desde app o llamada oficial.

2. Bloqueo de línea móvil (SIM):
   - Operadora y teléfono de emergencias: [________________]
   - Código PUK guardado en sobre seguro: [En sobre físico / caja]

3. Bloqueo remoto del teléfono:
   - iPhone: icloud.com/find  |  Android: android.com/find

4. Rescate de correo principal:
   - Panel sesiones: myaccount.google.com/security / account.microsoft.com/security
   - Revisar siempre: Dispositivos activos + Reglas de reenvío + Filtros ocultos.
   - Códigos de recuperación 2FA guardados en: [Ubicación física en casa]`}
            usageTip="Rellena los teléfonos oficiales en papel y guárdalo en un cajón seguro en casa para no buscar números en Google bajo nervios si pierdes el teléfono."
          />
          <MythVsEvidenceCard
            title="Cambiar la clave sin revisar reglas ocultas de reenvío en el correo"
            mythLabel="Error frecuente"
            myth="Recuperar una cuenta vulnerada cambiando solo la contraseña y dar el incidente por cerrado."
            consequence="Si el intruso dejó un filtro oculto reenviando correos bancarios o códigos de recuperación a su dirección, conserva visibilidad total aunque cambies la clave."
            evidenceLabel="Práctica recomendada"
            evidence="Después de cambiar la contraseña y cerrar sesiones, entra siempre en Configuración del correo → Reenvío y Filtros → borra cualquier regla desconocida y revisa aplicaciones conectadas."
            explanation="Limpiar filtros y sesiones persistentes cierra el incidente de forma definitiva."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Localiza hoy dónde aparece «Tus dispositivos / Sesiones activas» y «Reenvío y filtros» en tu cuenta de correo principal.",
              "Anota el teléfono oficial de bloqueo de tu banco (copiado del reverso de tu tarjeta física) en una nota fuera de tu teléfono."
            ]}
            solutionText={`Dónde mirar en Gmail / Outlook:\n• Sesiones activas: myaccount.google.com/security → Tus dispositivos → Gestionar todos los dispositivos.\n• Reenvío y filtros: Gmail web → Engranaje → Ver todos los ajustes → pestañas «Filtros y direcciones bloqueadas» y «Reenvío y correo POP/IMAP».`}
            solutionExplanation="Conocer la ubicación exacta de esos menús en calma te ahorra minutos decisivos si alguna vez ocurre una emergencia."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Respaldos y Emergencia"
            question="¿Por qué copiar archivos a Google Drive o OneDrive por sí solo NO basta contra un ransomware en tu computadora?"
            options={[
              "Porque la sincronización automática puede propagar rápidamente archivos cifrados a la nube; necesitas también copia desconectada o historial seguro",
              "Porque la nube no guarda fotos",
              "Porque BitLocker borra Google Drive",
              "Porque DoH bloquea respaldos"
            ]}
            correctIndex={0}
            explanation="Correcto: combinar respaldo desconectado físico y versiones históricas en nube cumple la regla 3-2-1."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-13" accentColor="red" objective="Sabes responder ordenadamente si detectas un acceso no autorizado." />

          {/* CAP 14 */}
          <h2 id="seguridad-familia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-600 shrink-0" /> 14. Seguridad digital en familia: menores y adultos mayores
          </h2>
          <p>
            La seguridad personal rara vez termina en tus propios dispositivos: si padres, abuelos o hijos menores caen en un anuncio falso de soporte técnico, instalan un juego con compras abiertas o reenvían un código por WhatsApp, el problema afecta a toda la casa. Sin embargo, dar charlas técnicas largas suele abrumar y lograr el efecto contrario.
          </p>
          <p>
            La ayuda verdaderamente efectiva combina <strong>protecciones silenciosas ya configuradas</strong> —DNS Quad9 y bloqueador de anuncios falsos en sus navegadores, control de compras con contraseña en tabletas de niños y copias de recuperación ordenadas— con una <strong>cultura familiar sin vergüenza</strong>: dejar clarísimo que si alguien pulsa un enlace dudoso o entrega un dato por error, avisar en el minuto uno es lo mejor que puede hacer para frenar el daño a tiempo.
          </p>
          <DialogueCompareCard
            title="Reacción con regaño en casa vs. respuesta de contención rápida"
            context="Un familiar mayor confiesa con miedo que pulsó un SMS falso de mensajería y escribió su tarjeta hace cinco minutos."
            beforeLabel="Reacción que empeora futuros incidentes"
            beforeText={`«¡Pero cómo caíste en eso, ya te dije mil veces que no toques nada!»\n\nResultado: la próxima vez que dude o pulse algo raro, lo ocultará durante horas por vergüenza mientras los estafadores vacían la cuenta.`}
            afterLabel="Respuesta útil que protege a la familia"
            afterText={`«Qué bien que me avisaste enseguida, así lo cortamos ahora mismo. Vamos a congelar la tarjeta en la app del banco en 30 segundos y pedimos una nueva. Lo importante es avisar rápido, nunca pasa nada por preguntar antes o después.»`}
            whyItWorks="Un entorno de confianza reduce el tiempo de detección de horas a minutos: casi todas las estafas bancarias se detienen si se bloquea la tarjeta de inmediato."
            accentColor="rose"
          />
          <MythVsEvidenceCard
            title="Regañar a un familiar cuando cae en un engaño"
            mythLabel="Error frecuente"
            myth="Culpar o ridiculizar a padres, abuelos o hijos cuando pulsan un enlace de phishing bien diseñado."
            consequence="El miedo al regaño hace que oculten el incidente durante horas o días, regalando al atacante tiempo de sobra para robar fondos y cuentas."
            evidenceLabel="Práctica recomendada"
            evidence="Acuerda en casa la regla sin vergüenza: ante cualquier mensaje con prisa, premio o petición de dinero, se pregunta primero y, si ya se pulsó, se avisa al instante para bloquear a tiempo."
            explanation="La confianza familiar es la alerta temprana más rápida que existe."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Configura esta semana en el ordenador o móvil de tus padres o abuelos DNS seguro (Quad9) y un bloqueador confiable como uBlock Origin.",
              "Comprueba que en las tabletas usadas por menores esté activada la solicitud de contraseña para cualquier compra o instalación de apps."
            ]}
            solutionText={`Tres ayudas de 10 minutos para tu familia:\n1. Instalar uBlock Origin + activar DNS Quad9 en su navegador (elimina botones falsos gigantes de «Tu PC tiene virus»).\n2. Activar solicitud de contraseña para compras dentro de aplicaciones en iOS/Android.\n3. Anotar su clave de correo y recuperación en una hoja segura en casa y recordarles: «Si piden dinero o código con prisa, llamamos primero».`}
            solutionExplanation="Eliminar anuncios engañosos de raíz evita la gran mayoría de estafas cotidianas sin exigir conocimientos técnicos a tus familiares."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-14" accentColor="red" objective="Extiendes protecciones prácticas y simples al entorno familiar." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Plan de Acción Completo</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: rutina práctica de 30 minutos hoy y repaso trimestral.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="plan-30-minutos" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-red-600 shrink-0" /> 15. Plan de blindaje en 30 minutos y mantenimiento trimestral
          </h2>
          <p>
            El mayor enemigo de la ciberseguridad personal no es la falta de herramientas, sino intentar cambiar ciento cincuenta contraseñas en una sola noche y abandonar agotado a mitad de camino. Un enfoque por bloques breves funciona muchísimo mejor: bloquear <strong>treinta minutos hoy con cronómetro</strong> para cerrar las cinco puertas críticas te coloca de inmediato por encima del 95 % de los usuarios.
          </p>
          <p>
            Una vez completado ese primer blindaje, el mantenimiento apenas te robará quince minutos cada trimestre: revisar dispositivos conectados en tu correo principal, hacer la copia al disco desconectado probando abrir un archivo, podar extensiones o apps que ya no uses y exportar un respaldo cifrado actualizado de tu bóveda de contraseñas. Marca cada bloque abajo a medida que lo ejecutes hoy.
          </p>
          <InteractiveChecklistCard
            storageKey="ciberseguridad-personal:plan-30-minutos"
            title="Plan de blindaje personal en 30 minutos"
            subtitle="Cuatro bloques cronometrados para ejecutar hoy mismo y dejar protegida tu vida digital."
            accentColor="rose"
            items={[
              {
                id: "plan-01",
                label: "Min 0–10: Instalar gestor de contraseñas, crear frase maestra y cambiar clave del correo raíz",
                detail: "Asegura primero el gestor y tu correo principal con una contraseña aleatoria nueva de ≥ 18 caracteres.",
                tag: "10 min"
              },
              {
                id: "plan-02",
                label: "Min 10–18: Activar 2FA TOTP o Passkey en correo y banco + guardar códigos de rescate",
                detail: "Usa Ente Auth o Passkey sincronizada y anota los códigos de emergencia en papel en casa.",
                tag: "8 min"
              },
              {
                id: "plan-03",
                label: "Min 18–24: Activar PIN de SIM en el móvil y ocultar notificaciones en pantalla bloqueada",
                detail: "Verifica también PIN de pantalla de 6 dígitos y «Encontrar mi dispositivo / Buscar mi iPhone».",
                tag: "6 min"
              },
              {
                id: "plan-04",
                label: "Min 24–30: Verificar cifrado BitLocker/FileVault, activar DNS Quad9 y agendar respaldo 3-2-1",
                detail: "Comprueba el cifrado de disco, limpia extensiones sobrantes y pon recordatorio mensual para tu disco externo.",
                tag: "6 min"
              }
            ]}
          />
          <MythVsEvidenceCard
            title="Intentar cambiar 150 contraseñas viejas de golpe el primer día"
            mythLabel="Error frecuente"
            myth="Empezar por tiendas antiguas sin importancia el lunes por la noche, cansarte a la vigésima cuenta y dejar el gestor abandonado."
            consequence="Dejas sin proteger tu correo y tu banco y terminas volviendo a repetir contraseñas cortas."
            evidenceLabel="Práctica recomendada"
            evidence="Cambia hoy únicamente tu Top 5 (correo raíz, banco, Apple/Google del móvil, operadora y red principal) y actualiza el resto poco a poco conforme inicies sesión cada mes."
            explanation="El progreso incremental cubre el 90 % del riesgo el primer día y se mantiene sin fricción toda la vida."
          />
          <ExerciseBox
            variant="editorial"
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Completa hoy el primer bloque (Min 0–10) del checklist de 30 minutos.",
              "Copia una de las 6 plantillas prácticas siguientes para imprimir tu tarjeta de emergencia o programar tu rutina trimestral."
            ]}
            solutionText={`Secuencia inmediata recomendada:\n1. Ejecuta hoy la Plantilla 1 (Migración Top-5 cuentas a gestor).\n2. Imprime o anota este fin de semana la Plantilla 2 (Tarjeta de emergencia en casa) y programa un recordatorio trimestral de 15 minutos en tu calendario.`}
            solutionExplanation="Pasar de leer a proteger hoy aunque sea tu correo principal ya transforma por completo tu nivel de seguridad."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Qué dos acciones son tu máxima prioridad durante los primeros 5 minutos si sospechas robo en tu cuenta principal?"
            options={[
              "Cambiar clave del correo raíz desde dispositivo limpio, cerrar sesiones activas y revisar filtros ocultos de reenvío",
              "Apagar el router Wi-Fi durante una semana",
              "Desinstalar el antivirus del teléfono",
              "Compartir el código SMS con soporte telefónico"
            ]}
            correctIndex={0}
            explanation="Correcto: retomar el control del correo raíz y limpiar filtros evita que vuelvan a recuperar tus cuentas."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-15" accentColor="red" objective="Dispones de un plan ejecutable en 30 minutos para blindar tu vida digital." />

          {/* 6 PROYECTOS / PLANES */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-red-600 shrink-0" /> 6 Planes y Plantillas Prácticas de Blindaje Personal
          </h2>
          <p>
            Copia y personaliza estas seis fichas editables para migrar tus cuentas críticas, preparar tu tarjeta física de emergencia en casa y mantener tus respaldos y dispositivos al día cada trimestre.
          </p>

          <EditorialTemplateCard
            title="1. Plan de migración Top-5 cuentas a gestor de contraseñas"
            category="Nivel: Principiante"
            accentColor="rose"
            template={`PLAN DE MIGRACIÓN TOP-5 CUENTAS (15 MINUTOS)
Gestor elegido: [Bitwarden / 1Password / KeePassXC]

[ ] 1. Correo principal (clave aleatoria 20 caracteres + Passkey o 2FA TOTP)
[ ] 2. Banco y billetera digital (clave única + tarjeta virtual + alertas push)
[ ] 3. Cuenta del teléfono (Apple ID / Google Account + localizar activo)
[ ] 4. Red social principal o cuenta de trabajo (clave única + 2FA TOTP)
[ ] 5. Portal de la operadora telefónica (clave única para evitar SIM Swapping)

Regla para el resto de cuentas: migrar cada web poco a poco la próxima vez que inicies sesión.`}
            usageTip="No intentes migrar 100 sitios hoy: cerrar primero estas cinco cuentas elimina la mayor parte del riesgo real."
          />

          <EditorialTemplateCard
            title="2. Tarjeta física de emergencia (códigos 2FA y bloqueo)"
            category="Nivel: Principiante"
            accentColor="rose"
            template={`TARJETA DE EMERGENCIA — GUARDAR EN SOBRE SEGURO EN CASA

• Gestor de contraseñas:
  - Correo de acceso: [tu_correo_gestor]
  - Pista personal (no la clave completa) o copia sellada de frase maestra.
  - Código de recuperación 2FA del gestor: [________________]

• Correo electrónico principal:
  - 8–10 códigos de respaldo 2FA impresos y adjuntos en este sobre.

• Cifrado de disco del portátil (BitLocker / FileVault):
  - Clave de recuperación de 48 dígitos / alfanumérica: [________________]

• Teléfonos oficiales de bloqueo (copiados de tarjetas y facturas):
  - Banco principal: [________________]
  - Operadora móvil (bloqueo SIM): [________________]`}
            usageTip="Guarda esta hoja en papel dentro de un cajón o carpeta física segura en casa, nunca como foto en la galería del móvil ni en el Escritorio del portátil."
          />

          <EditorialTemplateCard
            title="3. Auditoría de 5 minutos para tu smartphone Android / iOS"
            category="Nivel: Intermedio"
            accentColor="rose"
            template={`AUDITORÍA RÁPIDA DE SMARTPHONE (5 MINUTOS)

[ ] PIN de desbloqueo de pantalla ≥ 6 dígitos (patrón visible desactivado)
[ ] PIN propio de tarjeta SIM activado (y código PUK guardado en casa)
[ ] Previsualización de SMS y WhatsApp oculta en pantalla bloqueada
[ ] Actualizaciones automáticas del sistema y aplicaciones encendidas
[ ] «Encontrar mi dispositivo / Buscar mi iPhone» comprobado y activo
[ ] Permisos de Micrófono, Contactos y Ubicación revisados y recortados`}
            usageTip="Aplica esta misma ficha al móvil de tus padres o pareja la próxima vez que cambien de teléfono."
          />

          <EditorialTemplateCard
            title="4. Ficha de verificación de equipo, navegador y router doméstico"
            category="Nivel: Intermedio"
            accentColor="rose"
            template={`CHECKLIST DE EQUIPO Y RED DOMÉSTICA

A) Ordenador personal:
[ ] Cifrado de disco activo (BitLocker en Windows / FileVault en macOS)
[ ] Firewall integrado del sistema operativo encendido
[ ] Cuenta de uso diario protegida y sistema operativo actualizado

B) Navegador principal:
[ ] Extensiones reducidas solo a gestor de contraseñas + bloqueador fiable
[ ] DNS seguro cifrado (DoH) configurado con Quad9 o Cloudflare Seguridad

C) Router Wi-Fi de casa:
[ ] Contraseña de administración cambiada (no la pegatina de fábrica)
[ ] Seguridad WPA3 o WPA2/WPA3 AES activa y botón WPS desactivado
[ ] Red de «Invitados» activa para visitas y aparatos inteligentes`}
            usageTip="Revisa esta ficha cada vez que estrenes ordenador, formatees el sistema o cambies de compañía de fibra en casa."
          />

          <EditorialTemplateCard
            title="5. Diseño personal de estrategia de copias 3-2-1"
            category="Nivel: Intermedio"
            accentColor="rose"
            template={`ESTRATEGIA PERSONAL DE RESPALDOS 3-2-1

Carpetas irreemplazables incluidas:
- Documentos legales, contratos y declaraciones fiscales
- Fotos y videos familiares
- Exportación cifrada del gestor de contraseñas y códigos de trabajo

Las 3 copias:
1. Copia de trabajo: SSD cifrado del ordenador principal.
2. Copia local desconectada (air-gapped): Disco externo USB cifrado guardado en cajón (actualizado el primer domingo de cada mes).
3. Copia fuera de casa: Nube cifrada con historial de versiones ≥ 30 días.

Prueba de restauración: abrir 2 archivos al azar cada trimestre para confirmar integridad.`}
            usageTip="Pon una alarma mensual de 15 minutos para enchufar tu disco externo, copiar cambios nuevos y volver a guardarlo desconectado."
          />

          <EditorialTemplateCard
            title="6. Rutina trimestral de higiene digital (15 minutos cada 3 meses)"
            category="Nivel: Intermedio-Avanzado"
            accentColor="rose"
            template={`RUTINA TRIMESTRAL DE SEGURIDAD (15 MINUTOS)
Fechas sugeridas: 1.º de enero, abril, julio y octubre

1. [ ] Revisar «Dispositivos y sesiones activas» en correo principal y cerrar equipos antiguos.
2. [ ] Confirmar que no existen reglas de reenvío ni apps conectadas extrañas en el correo.
3. [ ] Actualizar copia en disco externo desconectado y probar abrir 1 PDF y 1 foto de muestra.
4. [ ] Borrar extensiones de navegador y aplicaciones móviles que ya no uses.
5. [ ] Exportar respaldo cifrado actualizado de tu gestor de contraseñas hacia el disco offline.`}
            usageTip="Quince minutos cuatro veces al año mantienen toda tu seguridad al día sin saturarte."
          />

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-red-600 shrink-0" /> Glosario de Ciberseguridad Personal (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} variant="editorial" accentColor="rose" />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-red-600 shrink-0" /> Preguntas Frecuentes sobre Seguridad Personal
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
              <li><a href="https://haveibeenpwned.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Have I Been Pwned — Comprueba si tu correo apareció en filtraciones públicas <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://bitwarden.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">Bitwarden — Gestor de contraseñas open-source multiplataforma <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://www.cisa.gov/secure-our-world" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">CISA Secure Our World — Recomendaciones prácticas de protección <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Creando ahora mismo tus nuevas contraseñas fuertes únicas?</span>
              <Link href="/herramientas/generador-contrasenas" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Generador de Contraseñas Seguras
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="2026-12-07" />
          <RelatedGuides currentSlug="ciberseguridad-personal" />

          <div className="bg-red-600 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Reduce También Tu Exposición en Redes Sociales
              </h2>
              <p className="text-red-50 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Complementa la seguridad de tus cuentas auditando permisos, metadatos EXIF y rastreadores en tus perfiles sociales o profundiza en AppSec.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/privacidad-redes-sociales" className="no-underline bg-white text-red-700 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-50 transition-all shadow-lg flex items-center gap-2">
                  Privacidad en Redes Sociales <ArrowRight className="w-4 h-4" />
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
