import Link from 'next/link';
import Image from 'next/image';
import {
  Shield, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Smartphone, Lock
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
  { term: "Gestor de Contraseñas", definition: "Bóveda cifrada (ej. Bitwarden) que genera y recuerda una clave distinta e imposible de adivinar por sitio.", example: "1 clave maestra -> 150 cuentas únicas" },
  { term: "Credential Stuffing", definition: "Ataque automatizado que prueba contraseñas filtradas de una web vieja en tu correo, banco y redes.", example: "Motivo #1 para nunca repetir claves" },
  { term: "2FA / MFA", definition: "Autenticación multifactor: exigir además de tu contraseña un código temporal TOTP o llave física.", example: "Clave + código app de 6 dígitos" },
  { term: "TOTP", definition: "Time-based One-Time Password: código de 6 dígitos generado cada 30 segundos offline en tu app autenticadora.", example: "Ente Auth, Aegis o Google Auth" },
  { term: "SIM Swapping", definition: "Estafa en la que engañan a la operadora telefónica para clonar tu número en otra SIM y recibir tus SMS bancarios.", example: "Evitar 2FA por SMS cuando exista app" },
  { term: "Passkey", definition: "Credencial criptográfica guardada en tu móvil u ordenador que desbloqueas con huella o rostro y solo funciona en el dominio real.", example: "Inmune a páginas falsas parecidas" },
  { term: "Phishing", definition: "Mensaje falso que imita a un banco, mensajería o servicio para robar credenciales o códigos urgentes.", example: "Revisar siempre dominio exacto tras https://" },
  { term: "Smishing y Vishing", definition: "Variantes de phishing realizadas por SMS (smishing) o llamada telefónica urgente (vishing).", example: "'Su cuenta será bloqueada en 2 horas'" },
  { term: "Typosquatting (Dominio Falso)", definition: "Registrar dominios casi idénticos (b4nco.com o banco-soporte.net) para engañar a simple vista.", example: "Leer de derecha a izquierda antes del primer /" },
  { term: "DoH (DNS over HTTPS)", definition: "Cifrar las consultas de nombres de dominio en navegador/router para evitar espionaje o redirecciones en redes locales.", example: "Cloudflare 1.1.1.1 o Quad9 9.9.9.9" },
  { term: "WPA3", definition: "Estándar actual más seguro para cifrar tu red Wi-Fi doméstica frente a descifrado offline.", example: "Activar WPA3 o WPA2/WPA3 en el router" },
  { term: "VPN", definition: "Túnel cifrado entre tu dispositivo y un servidor; protege tu tráfico frente a redes Wi-Fi públicas abiertas.", example: "Útil en hoteles/aeropuertos" },
  { term: "Cifrado de Disco Completo", definition: "Proteger todo el almacenamiento de tu portátil (BitLocker/FileVault) para que nadie lea tus archivos si lo roban.", example: "Guardar clave de recuperación fuera del PC" },
  { term: "Ransomware", definition: "Software malicioso que cifra tus fotos y documentos exigiendo rescate económico para liberarlos.", example: "La única vacuna garantizada es copia offline" },
  { term: "Regla 3-2-1", definition: "3 copias de tus datos importantes, en 2 medios distintos, con al menos 1 copia desconectada o en nube cifrada.", example: "PC + disco externo guardado + nube" },
  { term: "Tarjeta Virtual Desechable", definition: "Número temporal de un solo uso o con límite mensual bajo emitido por tu banco para compras online.", example: "Tope de USD 50 en tienda nueva" },
  { term: "PIN de Bloqueo SIM", definition: "Código de 4-8 dígitos que bloquea la tarjeta SIM física si te roban el móvil para impedir usar tu número en otro teléfono.", example: "Ajustes > Seguridad > Bloqueo SIM" },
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
    dateModified: '2026-12-02',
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
            Sin jerga intimidante ni teorías complicadas: 15 capítulos prácticos con pasos exactos para blindar tu correo, dinero, móvil, Wi-Fi y recuerdos familiares contra phishing, robo de cuentas y ransomware.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-red-600" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Smartphone className="w-4 h-4 text-red-600" /> Móvil + Banca + PC</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-red-600" /> 6 planes + Glosario</span>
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
            <strong>Introducción:</strong> A un usuario promedio no le atacan con películas de espías: entran por contraseñas repetidas filtradas en páginas viejas (<em>Credential Stuffing</em>), enlaces falsos por WhatsApp/correo y descargas piratas cargadas de troyanos robainfo (<em>Infostealers</em>).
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
                  <td className="px-4 py-3 text-slate-700">Filtración en foro viejo → prueban en tu correo</td>
                  <td className="px-4 py-3 text-slate-600">Gestor + 1 clave distinta por sitio</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Phishing / Smishing</td>
                  <td className="px-4 py-3 text-slate-700">SMS o correo urgente pidiendo verificar tarjeta</td>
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
          <CodeBlock
            code={`// Orden de prioridad para proteger tus cuentas hoy mismo:
// 1. Correo principal (Gmail / Outlook / iCloud) -> máxima prioridad
// 2. Bancos, billeteras y apps de pago
// 3. Línea telefónica / Operadora móvil
// 4. Redes sociales y tiendas frecuentes`}
            language="javascript"
            title="orden_prioridad_cuentas.js"
          />
          <CodeBlock
            code={`// Regla de oro personal: "Si no pedí ese código o aviso, NO pulso ese enlace."`}
            language="javascript"
            title="regla_cero_urgencia.js"
          />
          <MistakeCard
            title="Pensar 'no tengo millones en el banco, nadie va a hackearme'"
            language="bash"
            wrongCode={`# Usar '123456' o fecha de nacimiento en decenas de cuentas`}
            errorText="Los bots automáticos prueban millones de cuentas al azar para robar redes sociales, cuentas de juegos o pedir préstamos en tu nombre."
            fixedCode={`# Dedica 20 minutos una sola vez a asegurar tu correo principal y tu banco`}
            explanation="Los ataques actuales son masivos y automatizados, no personales."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "Anota cuál es tu cuenta de correo principal donde llegan tus recuperaciones de clave y revisa si hoy tiene 2FA activo."
            ]}
            solutionCode={`// En Gmail: myaccount.google.com/security
// En Microsoft/Outlook: account.microsoft.com/security`}
            language="bash"
            solutionExplanation="Blindar el correo raíz protege automáticamente la puerta trasera de todas tus demás cuentas."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-01" accentColor="red" objective="Conoces las amenazas reales actuales y priorizas tu correo raíz." />

          {/* CAP 2 */}
          <h2 id="gestores-contrasenas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-red-600 shrink-0" /> 2. Contraseñas únicas largas y gestores (Bitwarden, KeePassXC)
          </h2>
          <p>
            <strong>Introducción:</strong> Es imposible memorizar 100 contraseñas distintas y fuertes. Un <strong>gestor de contraseñas</strong> (como <em>Bitwarden</em> o <em>KeePassXC</em>) guarda todas bajo una sola frase maestra larga que solo tú conoces y rellena automáticamente solo cuando el dominio web coincide de verdad.
          </p>
          <CodeBlock
            code={`// Frase maestra memorable para abrir tu gestor (4 palabras aleatorias + número)
// Ejemplo didáctico (inventa la tuya propia):
"bicicleta-trueno-84-alfombra-naranja"`}
            language="bash"
            title="ejemplo_frase_maestra.txt"
          />
          <CodeBlock
            code={`// Contraseña generada por el gestor para cualquier web individual (20 chars aleatorios)
// V9#kP2!mQx8@zL4$rT7n`}
            language="bash"
            title="ejemplo_clave_generada.txt"
          />
          <MistakeCard
            title="Usar la misma contraseña ligeramente cambiada (MiClave2024!, MiClave2025!)"
            language="bash"
            wrongCode={`Netflix: Verano2025!  |  Banco: Verano2026!`}
            errorText="Si filtran Netflix, el atacante prueba variaciones triviales y entra en minutos."
            fixedCode={`# Cada servicio recibe una cadena aleatoria de 16-20 caracteres distinta generada por Bitwarden`}
            explanation="Ni siquiera tú necesitas memorizar las claves individuales; solo tu frase maestra."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "Crea una frase maestra propia de al menos 4 palabras inconexas (mínimo 22 caracteres) sin datos tuyos ni fechas de nacimiento."
            ]}
            solutionCode={`// Ejemplo estructura: <objeto>-<clima>-<animal>-<verbo> (nunca nombres de hijos/mascotas ni fechas).`}
            language="bash"
            solutionExplanation="La longitud en palabras independientes supera con creces a contraseñas cortas con símbolos predecibles."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-02" accentColor="red" objective="Usas un gestor para tener claves largas y únicas en cada sitio." />

          {/* CAP 3 */}
          <h2 id="autenticacion-2fa" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 3. Autenticación en dos factores (2FA): TOTP frente a SMS
          </h2>
          <p>
            <strong>Introducción:</strong> Con <strong>2FA activado</strong>, aunque alguien robe tu contraseña no puede entrar sin el segundo código de 6 dígitos en tu teléfono. Prefiere aplicaciones autenticadoras <strong>TOTP</strong> (<em>Ente Auth</em>, <em>Aegis</em>) sobre mensajes SMS y guarda siempre los códigos de respaldo en papel o lugar seguro.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Método 2FA</th>
                  <th className="px-4 py-3 font-bold">Seguridad</th>
                  <th className="px-4 py-3 font-bold">Recomendación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">SMS</td>
                  <td className="px-4 py-3 text-slate-700">Baja-Media (riesgo SIM Swapping)</td>
                  <td className="px-4 py-3 text-slate-600">Solo si el banco no da otra opción</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">App TOTP (Ente / Aegis / Authy)</td>
                  <td className="px-4 py-3 text-slate-700">Alta (funciona offline cada 30s)</td>
                  <td className="px-4 py-3 text-slate-600">Estándar ideal diario gratuito</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Passkey / Llave Física FIDO2</td>
                  <td className="px-4 py-3 text-slate-700">Muy Alta (resistente a phishing)</td>
                  <td className="px-4 py-3 text-slate-600">Excelente para correo principal y bancos</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Al activar 2FA en cualquier cuenta:
// 1. Escanea el QR con tu app autenticadora
// 2. Descarga o anota los 8-10 códigos de recuperación de emergencia (Recovery Codes)
// 3. Guárdalos fuera del teléfono (ej. caja física o bóveda respaldada)`}
            language="javascript"
            title="checklist_activar_2fa.js"
          />
          <CodeBlock
            code={`// Comparar apps TOTP recomendadas que permiten exportar bóveda cifrada:
// - Ente Auth (código abierto, sync E2EE gratis)
// - Aegis Authenticator (Android local + backups cifrados)`}
            language="javascript"
            title="apps_totp_recomendadas.js"
          />
          <MistakeCard
            title="Activar 2FA en todas tus cuentas sin guardar los códigos de recuperación"
            language="bash"
            wrongCode={`# Perder o romper el móvil con 2FA sin backup -> semanas bloqueado fuera de tu correo`}
            errorText="Quedas bloqueado de tus propias cuentas si pierdes el teléfono."
            fixedCode={`# Usa una app con backup cifrado (ej. Ente Auth) y guarda los códigos impresos en casa`}
            explanation="Prevenir perder el segundo factor es tan importante como activarlo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Activa 2FA con app autenticadora en tu correo principal y guarda sus códigos de emergencia."
            ]}
            solutionCode={`// Verifica entrando en ventana privada si pide tu código de 6 dígitos tras la clave.`}
            language="bash"
            solutionExplanation="Confirmar el flujo completo antes de cerrar sesión da tranquilidad total."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-03" accentColor="red" objective="Proteges cuentas críticas con 2FA TOTP y códigos de respaldo guardados." />

          {/* CAP 4 */}
          <h2 id="passkeys-practico" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 4. Passkeys: iniciar sesión sin contraseñas ni phishing clásico
          </h2>
          <p>
            <strong>Introducción:</strong> Una <strong>Passkey</strong> reemplaza contraseña + código 2FA por tu huella o Face ID vinculados criptográficamente al sitio oficial. Aunque alguien te mande un clon exacto llamado <code>g00gle-login.com</code>, tu teléfono se niega a entregar la firma porque el dominio real no coincide.
          </p>
          <CodeBlock
            code={`// Cómo protege Passkey frente a páginas falsas:
// Sitio real: https://google.com       -> Passkey firma y entra con 1 toque
// Clon falso: https://google-sec.info  -> El navegador detecta dominio distinto y NO envía nada`}
            language="javascript"
            title="passkey_antiphishing.js"
          />
          <CodeBlock
            code={`// Recomendación práctica: configura Passkey en al menos 2 dispositivos (móvil + PC/gestor)
// así si pierdes tu celular aún entras desde tu laptop o gestor Bitwarden.`}
            language="javascript"
            title="passkey_respaldo_multi.js"
          />
          <MistakeCard
            title="Crear una Passkey ligada únicamente a un dispositivo viejo sin método de respaldo"
            language="bash"
            wrongCode={`# Passkey única solo en un teléfono que cambias mañana sin sincronización`}
            errorText="Complica recuperar cuentas rápidamente al cambiar de equipo."
            fixedCode={`# Sincroniza Passkeys en iCloud Keychain, Google Password Manager o Bitwarden y conserva Recovery Codes`}
            explanation="Tener respaldo multi-dispositivo combina máxima seguridad con comodidad diaria."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Revisa en los ajustes de seguridad de Google, Apple o GitHub si ya puedes añadir una Passkey."
            ]}
            solutionCode={`// Busca "Llaves de acceso / Passkeys" en Ajustes > Seguridad y prueba iniciar sesión con huella.`}
            language="bash"
            solutionExplanation="Tarda menos de 2 minutos y es la defensa anti-phishing más fuerte disponible."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-04" accentColor="red" objective="Adoptas Passkeys para eliminar el riesgo de teclear claves en clones." />

          {/* CAP 5 */}
          <h2 id="detectar-phishing" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-red-600 shrink-0" /> 5. Detectar phishing en correos, SMS (smishing) y WhatsApp
          </h2>
          <p>
            <strong>Introducción:</strong> Casi todo phishing comparte tres señales juntas: <strong>prisa artificial</strong> ("tienes 24 horas antes del cierre"), <strong>remitente o enlace engañoso</strong> y petición de iniciar sesión o pagar un micro-monto desde ese link. Aprender a leer el <strong>dominio raíz real</strong> te vuelve prácticamente invulnerable.
          </p>
          <CodeBlock
            code={`// Cómo leer cualquier URL para saber de quién es REALMENTE (de derecha a izquierda hasta la primera /):
// https://mibanco.com.verificacion-segura.xyz/login  -> El dueño real es "verificacion-segura.xyz" (FALSO)
// https://clientes.mibanco.com/login               -> El dueño real es "mibanco.com" (OFICIAL)`}
            language="javascript"
            title="anatomia_url_phishing.js"
          />
          <CodeBlock
            code={`// Señales rápidas de alerta roja en SMS y WhatsApp:
// - Paquete retenido en aduana pidiendo USD 1.99 por enlace corto
// - Mensaje de 'soporte técnico' pidiéndote el código de 6 dígitos que acaba de llegar`}
            language="bash"
            title="senales_smishing.txt"
          />
          <MistakeCard
            title="Fijarse solo en el 'Nombre Visible' del remitente en lugar del dominio real completo"
            language="bash"
            wrongCode={`Remitente visual: "Soporte Banco <alerta@clientes-verificacion-rapida.net>"`}
            errorText="Cualquiera puede poner el nombre de tu banco como alias de pantalla."
            fixedCode={`# Haz clic en la flecha del remitente para leer la dirección completa detrás del @`}
            explanation="El nombre visible se falsifica en un segundo; el dominio oficial autenticado no."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "Analiza esta URL: https://paypal.com.soporte-cuenta.info/iniciar — ¿es oficial de PayPal?"
            ]}
            solutionCode={`// Falsa: el dominio real antes de la primera barra / es 'soporte-cuenta.info', no 'paypal.com'.`}
            language="javascript"
            solutionExplanation="Solo manda la parte inmediata a la izquierda del primer '/'."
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
            <strong>Introducción:</strong> Hoy los estafadores pueden falsificar el identificador de llamada para que en tu pantalla aparezca el nombre o teléfono del banco, o usar audio clonado de un familiar en apuros. La defensa infalible no es tecnológica sino de procedimiento: <strong>cuelga y verifica por otro canal</strong>.
          </p>
          <CodeBlock
            code={`// Regla ante cualquier llamada supuesta de tu banco o soporte:
// 1. NUNCA compartas un código SMS/app ni instales apps de acceso remoto (AnyDesk/TeamViewer)
// 2. Cuelga cortésmente sin discutir
// 3. Llama tú mismo al teléfono impreso detrás de tu tarjeta física`}
            language="javascript"
            title="protocolo_llamada_banco.js"
          />
          <CodeBlock
            code={`// Para estafas de 'familiar en apuros' por voz o WhatsApp:
// Acuerda una palabra clave familiar offline y llama siempre al número antiguo habitual del familiar.`}
            language="bash"
            title="palabra_clave_familiar.txt"
          />
          <MistakeCard
            title="Instalar una app de 'soporte técnico' para que 'el asesor del banco revise tu cuenta'"
            language="bash"
            wrongCode={`# Aceptar instalar AnyDesk / TeamViewer durante llamada entrante`}
            errorText="Entrega el control total de tu pantalla y sesión bancaria abierta al estafador."
            fixedCode={`# Ningún banco legítimo pide control remoto de tu teléfono ni claves completas por llamada`}
            explanation="Colgar y marcar directamente el número oficial corta el ataque al instante."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Si recibes un SMS con código 'No compartas este código: 482910' mientras hablas con un supuesto agente, ¿para qué intenta usarlo?"
            ]}
            solutionCode={`// Él mismo está intentando entrar a tu cuenta o autorizar una transferencia suya usando tu sesión.`}
            language="javascript"
            solutionExplanation="Un agente real jamás necesita tu código de autorización de un solo uso."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-06" accentColor="red" objective="Neutralizas ingeniería social bancaria colgando y verificando por canal oficial." />

          {/* CAP 7 */}
          <h2 id="seguridad-movil" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Smartphone className="w-8 h-8 text-red-600 shrink-0" /> 7. Seguridad real en tu móvil: bloqueo SIM, PIN y actualizaciones
          </h2>
          <p>
            <strong>Introducción:</strong> Si pierdes el móvil desbloqueado en la calle o sacan la SIM para meterla en otro teléfono, pueden recibir códigos bancarios SMS y entrar en WhatsApp. Tres ajustes de 3 minutos cierran esas puertas: <strong>PIN numérico de 6 dígitos (no 4)</strong>, <strong>PIN de tarjeta SIM</strong> y desactivar vista previa de códigos en pantalla bloqueada.
          </p>
          <CodeBlock
            code={`// 4 ajustes esenciales en Android / iPhone (3 minutos):
// 1. Código de bloqueo de pantalla de al menos 6 dígitos (desactivar patrón visible)
// 2. Activar PIN de tarjeta SIM (cuidado: no fallar 3 veces -> guardar código PUK en casa)
// 3. Ocultar notificaciones sensibles en pantalla bloqueada
// 4. Activar 'Encontrar mi dispositivo / Buscar mi iPhone' para bloqueo remoto`}
            language="javascript"
            title="blindaje_smartphone_4_pasos.js"
          />
          <CodeBlock
            code={`// Limpieza rápida de permisos en apps móviles:
// Ajustes > Privacidad > Gestor de permisos -> Ubicar apps que piden Micrófono, Contactos o Ubicación sin necesitarlo`}
            language="bash"
            title="revisar_permisos_apps.txt"
          />
          <MistakeCard
            title="Mostrar notificaciones completas de SMS y WhatsApp en la pantalla bloqueada"
            language="bash"
            wrongCode={`# Pantalla bloqueada mostrando: "Tu código de banco es 883920"`}
            errorText="Alguien que tome tu teléfono unos segundos lee códigos de recuperación sin siquiera desbloquearlo."
            fixedCode={`# Configurar: Ajustes > Notificaciones > En pantalla bloqueada -> "Mostrar solo al desbloquear"`}
            explanation="Un ajuste rápido impide filtraciones físicas inmediatas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "¿Para qué sirve activar el PIN propio de la tarjeta SIM además del bloqueo de pantalla del teléfono?"
            ]}
            solutionCode={`// Impide que si sacan tu SIM física y la meten en otro móvil puedan recibir llamadas o SMS bancarios de tu línea.`}
            language="javascript"
            solutionExplanation="Combina bloqueo del teléfono + bloqueo de línea."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-07" accentColor="red" objective="Aseguras tu smartphone contra pérdida física y abuso de tu tarjeta SIM." />

          {/* CAP 8 */}
          <h2 id="navegador-dns" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-red-600 shrink-0" /> 8. Navegador seguro, DNS cifrado (DoH) y extensiones mínimas
          </h2>
          <p>
            <strong>Introducción:</strong> Cada extensión que instalas en Chrome o Edge suele tener permiso para leer casi todas las páginas que visitas. Mantén instaladas solo 2 o 3 imprescindibles (tu gestor de contraseñas y un bloqueador confiable como uBlock Origin) y activa <strong>DNS seguro (DoH)</strong> con Quad9 o Cloudflare.
          </p>
          <CodeBlock
            code={`// Proveedores DNS seguros con bloqueo de dominios maliciosos conocidos:
// Quad9 (privacidad + bloqueo phishing/malware): https://dns.quad9.net/dns-query
// Cloudflare Seguridad:                         https://security.cloudflare-dns.com/dns-query`}
            language="bash"
            title="dns_cifrado_doh.sh"
          />
          <CodeBlock
            code={`// Ruta directa en navegadores Chromium (Chrome / Brave / Edge):
// Configuración > Privacidad y seguridad > Seguridad > Usar DNS seguro -> Seleccionar Quad9`}
            language="bash"
            title="activar_doh_navegador.txt"
          />
          <MistakeCard
            title="Instalar 15 extensiones gratuitas aleatorias ('Descargador de PDF', 'Lector de cupones')"
            language="bash"
            wrongCode={`# Extensiones con permiso 'Leer y cambiar todos tus datos en todos los sitios'`}
            errorText="Muchas extensiones gratuitas populares son compradas luego por terceros para inyectar anuncios o robar sesiones."
            fixedCode={`# Audita hoy chrome://extensions y borra todo lo que no uses ni sea de fuente reconocida`}
            explanation="Menos extensiones = navegador más rápido y mucho más seguro."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "¿Qué beneficio aporta activar DNS Seguro (DoH) con Quad9 en los ajustes de privacidad del navegador?"
            ]}
            solutionCode={`// Cifra tus búsquedas de dominio frente a redes Wi-Fi locales y bloquea automáticamente dominios conocidos de malware/phishing.`}
            language="javascript"
            solutionExplanation="Añade una capa automática invisible contra enlaces falsos."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-08" accentColor="red" objective="Limpias tu navegador y activas DNS cifrado con filtrado." />

          {/* CAP 9 */}
          <h2 id="wifi-y-vpn" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 9. Wi-Fi doméstico con WPA3 y cuándo tiene sentido usar VPN
          </h2>
          <p>
            <strong>Introducción:</strong> Tu red Wi-Fi de casa debe usar clave distinta a la pegatina de fábrica bajo el router, cifrado WPA2/WPA3 y nunca contraseña administrativa por defecto (<code>admin/admin</code>). Fuera de casa, usa tus datos móviles 4G/5G para banca o activa una VPN fiable si dependes de Wi-Fi abierto.
          </p>
          <CodeBlock
            code={`// Checklist del router doméstico en 4 pasos:
// 1. Cambiar usuario/contraseña de administración del panel del router
// 2. Seleccionar seguridad WPA3-Personal (o WPA2/WPA3 AES si hay equipos antiguos)
// 3. Desactivar WPS (botón de emparejamiento débil)
// 4. Usar red 'Invitados' separada para visitas y dispositivos IoT baratos`}
            language="javascript"
            title="hardening_router_hogar.js"
          />
          <MistakeCard
            title="Instalar aplicaciones 'VPN Gratis Ilimitada' desconocidas en el móvil"
            language="bash"
            wrongCode={`# Descargar la primera 'VPN 100% gratis sin registro'`}
            errorText="Si no pagas por servidores ni ancho de banda, muchas venden tu historial de navegación o usan tu IP como nodo proxy ajeno."
            fixedCode={`# Usa únicamente VPN auditadas transparentes (ej. Mullvad o ProtonVPN) cuando uses Wi-Fi público`}
            explanation="En tu Wi-Fi privado de casa o datos 5G con HTTPS ya tienes cifrado sólido sin VPNs dudosas."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "Si estás en un aeropuerto sin datos móviles y necesitas revisar correo o trabajo, ¿qué dos opciones son las más seguras?"
            ]}
            solutionCode={`// Compartir Internet 4G/5G desde tu teléfono (hotspot) o activar una VPN confiable antes de abrir sesiones.`}
            language="javascript"
            solutionExplanation="Los datos móviles evitan por completo redes locales compartidas con desconocidos."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-09" accentColor="red" objective="Aseguras el router de casa y distingues usos reales de VPN." />

          {/* CAP 10 */}
          <h2 id="cifrado-equipo" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-red-600 shrink-0" /> 10. Cifrado completo de disco (BitLocker/FileVault) y firewall
          </h2>
          <p>
            <strong>Introducción:</strong> Sin cifrado de disco, cualquiera que robe tu portátil o saque el SSD puede leer tus documentos, fotos y sesiones guardadas en 2 minutos aunque Windows o Mac tengan contraseña de inicio. Activar <strong>FileVault</strong> (Mac) o <strong>BitLocker</strong> (Windows) vuelve ilegible el disco apagado sin tu clave.
          </p>
          <CodeBlock
            code={`# Comprobar estado de cifrado en Windows PowerShell o Terminal macOS
# macOS:   fdesetup status
# Windows: manage-bde -status C:`}
            language="bash"
            title="verificar_cifrado_disco.sh"
            output="FileVault is On. / Protection Status: Protection On"
          />
          <CodeBlock
            code={`# Comprobar firewall activo del sistema operativo:
# macOS: /usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate
# Windows: netsh advfirewall show allprofiles state`}
            language="bash"
            title="comprobar_firewall_pc.sh"
          />
          <MistakeCard
            title="Activar BitLocker sin guardar la clave de recuperación de 48 dígitos fuera del propio ordenador"
            language="bash"
            wrongCode={`# Guardar el archivo de recuperación BitLocker dentro del Escritorio del mismo PC`}
            errorText="Si una actualización de BIOS pide la clave de recuperación al arrancar, no podrás leer el Escritorio cifrado."
            fixedCode={`# Guarda la clave de recuperación en tu cuenta Microsoft/Apple o impresa en papel seguro`}
            explanation="Tener la clave de rescate a mano convierte el cifrado en protección libre de sustos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "Ejecuta hoy fdesetup status (Mac) o busca 'Cifrado de dispositivo / BitLocker' en Windows para confirmar que tu portátil está cifrado."
            ]}
            solutionCode={`// En Windows Inicio > Configuración > Privacidad y seguridad > Cifrado de dispositivo -> Activado.`}
            language="bash"
            solutionExplanation="Es el seguro más efectivo ante robo físico o envío de equipo a reparación."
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
            <strong>Introducción:</strong> Ningún antivirus ni precaución te salva al 100 % si mañana cae un disco duro o entra un ransomware. Solo la regla <strong>3-2-1</strong> garantiza recuperar 10 años de fotos, tesis y facturas en horas sin pagar jamás rescates: <strong>3 copias, en 2 soportes distintos, con 1 fuera/desconectada</strong>.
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
                  <td className="px-4 py-3 text-slate-700">Tu PC o Mac principal</td>
                  <td className="px-4 py-3 text-slate-600">Acceso instantáneo</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">2. Soporte local desconectado</td>
                  <td className="px-4 py-3 text-slate-700">Disco USB guardado en cajón (desenchufado)</td>
                  <td className="px-4 py-3 text-slate-600">Ransomware o borrado sincronizado en nube</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">3. Copia fuera de casa</td>
                  <td className="px-4 py-3 text-slate-700">Nube con historial de versiones</td>
                  <td className="px-4 py-3 text-slate-600">Robo simultáneo de PC y disco o incendio</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Verificar una copia al menos cada trimestre:
// ¿Realmente puedo abrir el PDF o foto desde el disco externo / nube?
// Una copia que nunca probaste restaurar puede estar corrupta o incompleta.`}
            language="javascript"
            title="probar_restauracion_backup.js"
          />
          <MistakeCard
            title="Confundir sincronización automática en nube (OneDrive/Google Drive) con un respaldo desconectado"
            language="bash"
            wrongCode={`# Confiar solo en carpeta sincronizada sin historial ni disco desconectado`}
            errorText="Si un ransomware cifra tus archivos en el PC, la nube sincroniza inmediatamente los archivos cifrados."
            fixedCode={`# Mantén además un disco externo desconectado (copias mensuales) y revisa historial de versiones en nube`}
            explanation="El disco desconectado (air-gapped) es físicamente inalcanzable para cualquier malware activo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "Identifica hoy qué carpeta contiene tus archivos irreemplazables y haz copia hacia un USB externo desconectado + nube."
            ]}
            solutionCode={`// Documentos fiscales, fotos familiares y bóveda de contraseñas exportada cifrada.`}
            language="bash"
            solutionExplanation="Dormir tranquilo frente a fallos de disco cuesta apenas 15 minutos al mes."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-11" accentColor="red" objective="Aplicas respaldos 3-2-1 con copias desconectadas verificadas." />

          {/* CAP 12 */}
          <h2 id="compras-online" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600 shrink-0" /> 12. Compras online seguras: tarjetas virtuales y límites diarios
          </h2>
          <p>
            <strong>Introducción:</strong> Evita teclear tu tarjeta principal donde guardas ahorros dentro de tiendas nuevas o suscripciones. Hoy casi toda app bancaria permite generar en 10 segundos una <strong>tarjeta virtual prepago o desechable</strong> con límite justo para esa compra y alertas en tiempo real.
          </p>
          <CodeBlock
            code={`// Configuración financiera segura para pagos en línea:
// 1. Cuenta principal de ahorros SIN tarjeta vinculada a compras por internet
// 2. Tarjeta virtual con saldo acotado o de un solo uso para comercios nuevos
// 3. Notificaciones push instantáneas por cualquier cobro >= 1 USD`}
            language="javascript"
            title="higiene_tarjetas_online.js"
          />
          <CodeBlock
            code={`// Verificar antes de pagar en web desconocida:
// 1. Candado HTTPS válido y dominio exacto (sin letras cambiadas)
// 2. Evitar transferencias directas sin pasarela si el comercio no es de plena confianza`}
            language="javascript"
            title="checklist_tienda_segura.js"
          />
          <MistakeCard
            title="Comprar con tarjeta de débito vinculada directamente a todos tus ahorros desde Wi-Fi público"
            language="bash"
            wrongCode={`# Guardar tarjeta de débito principal en 40 sitios desconocidos`}
            errorText="Si comprometen la tienda, drenan directamente saldo real y recuperarlo tarda semanas."
            fixedCode={`# Usa tarjeta virtual acotada o tarjeta de crédito con protección antifraude`}
            explanation="Acotar el saldo máximo disponible reduce el riesgo de golpe a casi cero."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "Revisa en tu app bancaria si puedes activar hoy notificaciones instantáneas de cada movimiento y apagar compras internacionales cuando no viajas."
            ]}
            solutionCode={`// Ajustes de tarjeta > Control de uso > Apagar 'Pagos en el extranjero / cajeros' salvo en fechas de viaje.`}
            language="bash"
            solutionExplanation="Apagar funciones que no usas bloquea cargos automáticos extraños."
          />
          <ChapterCompleteButton guideSlug="ciberseguridad-personal" chapterId="cp-12" accentColor="red" objective="Aíslas tus ahorros usando tarjetas virtuales y límites en pagos web." />

          {/* CAP 13 */}
          <h2 id="respuesta-incidente" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-red-600 shrink-0" /> 13. Primeros 15 minutos si te roban una cuenta o caes en engaño
          </h2>
          <p>
            <strong>Introducción:</strong> Si alguna vez pulsaste un enlace equivocado o ves sesiones raras, la velocidad importa más que el pánico. Seguir este orden exacto corta el acceso al atacante antes de que bloquee tu correo o vacíe cuentas conectadas.
          </p>
          <CodeBlock
            code={`// Protocolo de emergencia en 5 pasos ordenados:
// 1. Desconecta/cierra sesiones activas desde un dispositivo limpio diferente
// 2. Cambia primero la contraseña del CORREO principal + activa/revisa 2FA
// 3. Revisa reglas de reenvío ocultas en tu correo (Filtros -> Reenvío automático)
// 4. Cambia la clave de la cuenta afectada y congela tarjetas si diste datos bancarios
// 5. Llama al banco y avisa a contactos si tomaron WhatsApp/Instagram`}
            language="javascript"
            title="protocolo_emergencia_15min.js"
          />
          <MistakeCard
            title="Cambiar la contraseña del servicio afectado sin revisar reglas de reenvío automático en tu correo"
            language="bash"
            wrongCode={`# Cambiar clave de Instagram pero dejar en Gmail un filtro que reenvía copias a atacante@mail`}
            errorText="El atacante sigue leyendo todos los correos de recuperación nuevos que llegan."
            fixedCode={`# Entra en Configuración de Gmail/Outlook > Reenvío y Filtros > elimina cualquier regla extraña`}
            explanation="Revisar filtros y aplicaciones conectadas cierra puertas traseras persistentes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Localiza hoy dónde ves 'Tus dispositivos y sesiones activas' en tu cuenta de correo para saber cerrar todas de golpe si hiciera falta."
            ]}
            solutionCode={`// En Google: Cuenta > Seguridad > Tus dispositivos > Gestionar todos los dispositivos.`}
            language="bash"
            solutionExplanation="Saber dónde está el botón antes de una emergencia ahorra minutos críticos."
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
            <strong>Introducción:</strong> La cadena de seguridad de casa incluye a padres, abuelos e hijos. En lugar de sermones técnicos, instala directamente en sus equipos tres ayudas sencillas: navegador con bloqueador y DNS seguro, 2FA configurado sin SMS y la regla familiar sin vergüenza de consultar ante cualquier mensaje urgente o premio.
          </p>
          <CodeBlock
            code={`// 3 ajustes prácticos para configurar en 10 minutos a familiares:
// 1. Guardar su clave de correo y 2FA de respaldo en hoja segura en casa
// 2. Activar bloqueo de compras in-app / tiendas con contraseña en tabletas de niños
// 3. Crear grupo o acuerdo claro: "Si piden dinero o código con prisa, llamamos primero"`}
            language="javascript"
            title="seguridad_hogar_3_reglas.js"
          />
          <MistakeCard
            title="Regañar a un familiar cuando cae en un engaño en lugar de darle un protocolo sin miedo"
            language="bash"
            wrongCode={`# Hacer que la persona oculte que pulsó un link por vergüenza durante horas`}
            errorText="Cada hora en silencio da tiempo al atacante para cambiar claves y contactar amigos."
            fixedCode={`# Deja claro en casa que avisar al minuto 1 permite bloquear tarjetas y recuperar cuentas a tiempo`}
            explanation="La confianza familiar detecta y frena incidentes en los primeros minutos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "Revisa qué navegador usan tus padres o abuelos y actívales DNS Quad9 + uBlock Origin esta semana."
            ]}
            solutionCode={`// Quita anuncios falsos engañosos ('Tu PC tiene virus, haz clic aquí') reduciendo riesgos casi sin esfuerzo suyo.`}
            language="bash"
            solutionExplanation="Eliminar enlaces falsos patrocinados evita el grueso de engaños cotidianos."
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
            <strong>Introducción:</strong> No hace falta cambiar toda tu vida en una semana. Bloquee treinta minutos hoy mismo con cronómetro siguiendo estos pasos y alcanza un nivel de protección personal muy por encima del 95 % de usuarios.
          </p>
          <CodeBlock
            code={`// Cronograma real de 30 minutos para ejecutar hoy:
// Min 0-10: Instalar Bitwarden + crear frase maestra + cambiar clave de correo principal
// Min 10-18: Activar 2FA TOTP o Passkey en correo y banco + guardar códigos de rescate
// Min 18-24: Poner PIN a la SIM del móvil + ocultar códigos en pantalla bloqueada
// Min 24-30: Comprobar cifrado BitLocker/FileVault y planear primer backup 3-2-1`}
            language="javascript"
            title="plan_blindaje_30_min.js"
          />
          <MistakeCard
            title="Querer cambiar todas las 150 contraseñas viejas de golpe el primer día y rendirse a la mitad"
            language="bash"
            wrongCode={`# Agotarse cambiando sitios sin importancia el lunes y dejar el gestor abandonado`}
            errorText="Dejas a medias lo más importante y vuelves a hábitos anteriores."
            fixedCode={`# Cambia hoy SOLO top 5 cuentas (correo, banco, trabajo, redes) y actualiza el resto conforme inicias sesión cada mes`}
            explanation="El enfoque incremental se sostiene para siempre sin agotarte."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Elige uno de los 6 planes prácticos siguientes para empezar tu puesta a punto hoy mismo."
            ]}
            solutionCode={`// Empieza por el Plan 1 (Generar claves únicas para tu Top 5 de cuentas) con nuestro generador local.`}
            language="bash"
            solutionExplanation="Pasar de lectura a acción en una sola cuenta hoy ya mejora tu seguridad real."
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

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-red-600 shrink-0" /> 6 Planes y Listas de Verificación Prácticas
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Plan de migración Top-5 cuentas a gestor de contraseñas</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`1. Correo principal (Passkey o clave 20 chars + 2FA TOTP)
2. Banco / billetera digital (clave única + tarjeta virtual)
3. Apple ID / Cuenta Google del teléfono
4. Red social principal o cuenta laboral
5. Portal de la operadora de telefonía móvil`}
              language="bash"
              title="proyecto_1_top5_cuentas.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Tarjeta de emergencia impresa (códigos 2FA y bloqueo)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`{
  "correoPrincipal": "Guardar en papel fuera del PC los 8 códigos de recuperación 2FA",
  "cifradoDisco": "Clave recuperación BitLocker/FileVault anotada en lugar seguro",
  "telefonoBanco": "Número oficial de bloqueo de tarjeta copiado de la tarjeta física"
}`}
              language="json"
              title="proyecto_2_tarjeta_emergencia.json"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Auditoría de 5 minutos en tu smartphone Android / iOS</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`[ ] PIN de pantalla >= 6 dígitos
[ ] PIN propio de tarjeta SIM activado
[ ] Vista previa de SMS oculta con móvil bloqueado
[ ] Sistema operativo y apps actualizadas automáticamente
[ ] Localizar dispositivo remoto activado`}
              language="bash"
              title="proyecto_3_audit_movil.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Script de verificación rápida de cifrado de disco y red</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`# Comprueba si tu equipo tiene cifrado activo (macOS / Windows)
# macOS:
fdesetup status
# Windows PowerShell:
# manage-bde -status C:`}
              language="bash"
              title="proyecto_4_verificar_equipo.sh"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Diseño personal de estrategia de copias 3-2-1</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`{
  "datosCriticos": ["Documentos_Legales", "Fotos_Familia", "Export_Gestor_Cifrado"],
  "copia1": "SSD portátil del equipo",
  "copia2": "Disco duro externo guardado desconectado (copia primer domingo de mes)",
  "copia3": "Nube cifrada con historial de versiones >= 30 días"
}`}
              language="json"
              title="proyecto_5_plan_backups_321.json"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Rutina trimestral de higiene digital (15 minutos cada 3 meses)</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`1. Revisar dispositivos conectados en correo principal y cerrar los viejos
2. Hacer copia mensual al disco desconectado y probar abrir 1 archivo aleatorio
3. Borrar extensiones de navegador y apps móviles que ya no uses
4. Exportar respaldo cifrado actualizado de tu bóveda Bitwarden`}
              language="bash"
              title="proyecto_6_rutina_trimestral.txt"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-red-600 shrink-0" /> Glosario de Ciberseguridad Personal (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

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

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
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
