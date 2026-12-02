import Link from 'next/link';
import Image from 'next/image';
import {
  Fingerprint, ChevronLeft, BookOpen, Code, Layers, ShieldCheck, HelpCircle,
  ArrowRight, Wrench, Rocket, ExternalLink, Shield, Lock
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
  title: "Hacking Ético y Pentesting Defensivo desde Cero: Metodología y Laboratorios (2026)",
  description: "Aprende hacking ético autorizado desde cero en 15 capítulos: marco legal y alcance (RoE), fases PTES/OWASP, laboratorio Docker OWASP Juice Shop, TCP/IP y HTTP, OSINT propio, inspección de sesiones, APIs, Linux, CVSS, reportes y 6 prácticas defensivas.",
  openGraph: {
    title: "Hacking Ético y Pentesting Defensivo desde Cero: Metodología y Laboratorios (2026)",
    description: "Curso práctico en 4 niveles sobre auditoría de seguridad autorizada en laboratorios propios, priorización CVSS y reportes de remediación.",
    url: "https://aldiadetodo.com/guias/hacking-etico",
    type: "article",
    images: [{ url: '/images/guias/hacking.png' }]
  },
  alternates: { canonical: '/guias/hacking-etico' },
};

const chapters = [
  { id: "01", label: "Qué es hacking ético, marco legal y reglas de alcance (RoE)", href: "#marco-legal-roe" },
  { id: "02", label: "Fases de una auditoría profesional: PTES y OWASP WSTG", href: "#fases-metodologia" },
  { id: "03", label: "Montar laboratorio legal en tu PC con Docker y OWASP Juice Shop", href: "#laboratorio-local" },
  { id: "04", label: "Fundamentos de TCP/IP, DNS y cabeceras HTTP para auditores", href: "#redes-http-base" },
  { id: "05", label: "Reconocimiento pasivo autorizado sobre dominios propios", href: "#osint-autorizado" },
  { id: "06", label: "Mapeo de superficie expuesta y revisión de puertos locales", href: "#mapeo-superficie" },
  { id: "07", label: "Inspección de tráfico HTTP, cookies y tokens en laboratorio", href: "#inspeccion-http" },
  { id: "08", label: "Auditoría de autenticación, sesiones y fallos de acceso (IDOR)", href: "#auditoria-acceso" },
  { id: "09", label: "Pruebas seguras de validación de entradas y configuración", href: "#pruebas-entradas" },
  { id: "10", label: "Revisión de APIs REST, esquemas expuestos y límites de tasa", href: "#auditoria-apis" },
  { id: "11", label: "Seguridad básica en sistemas Linux: usuarios, permisos y SSH", href: "#hardening-linux" },
  { id: "12", label: "Priorización de riesgos con CVSS y contexto real de negocio", href: "#priorizacion-cvss" },
  { id: "13", label: "Redacción de reportes técnicos reproducibles y remediación", href: "#reportes-remediacion" },
  { id: "14", label: "Retesting, colaboración Purple Team y Bug Bounty responsable", href: "#retesting-purple-team" },
  { id: "15", label: "Plataformas legales (TryHackMe, PortSwigger, HTB) y ruta profesional", href: "#ecosistema-pentesting" },
];

const levels = [
  {
    levelNumber: 1,
    title: "Ética, Alcance y Laboratorio Propio",
    subtitle: "Autorización legal, metodología OWASP, entorno Docker aislado y redes",
    chapters: [
      { id: "he-01", num: "01", label: "Marco legal y RoE", href: "#marco-legal-roe" },
      { id: "he-02", num: "02", label: "Fases PTES y OWASP", href: "#fases-metodologia" },
      { id: "he-03", num: "03", label: "Laboratorio OWASP local", href: "#laboratorio-local" },
      { id: "he-04", num: "04", label: "Redes TCP/IP y HTTP", href: "#redes-http-base" },
      { id: "he-05", num: "05", label: "Reconocimiento pasivo", href: "#osint-autorizado" },
    ],
  },
  {
    levelNumber: 2,
    title: "Auditoría Web y APIs en Laboratorio",
    subtitle: "Superficie expuesta, proxy HTTP, sesiones/IDOR, entradas y APIs",
    chapters: [
      { id: "he-06", num: "06", label: "Superficie y puertos", href: "#mapeo-superficie" },
      { id: "he-07", num: "07", label: "Inspección HTTP local", href: "#inspeccion-http" },
      { id: "he-08", num: "08", label: "Sesiones y acceso IDOR", href: "#auditoria-acceso" },
      { id: "he-09", num: "09", label: "Entradas y configuración", href: "#pruebas-entradas" },
      { id: "he-10", num: "10", label: "Auditoría de APIs REST", href: "#auditoria-apis" },
    ],
  },
  {
    levelNumber: 3,
    title: "Sistemas, Riesgo y Reportes",
    subtitle: "Hardening Linux, CVSS, redacción de informes y retesting colaborativo",
    chapters: [
      { id: "he-11", num: "11", label: "Hardening Linux básico", href: "#hardening-linux" },
      { id: "he-12", num: "12", label: "Evaluar riesgo con CVSS", href: "#priorizacion-cvss" },
      { id: "he-13", num: "13", label: "Reportes y remediación", href: "#reportes-remediacion" },
      { id: "he-14", num: "14", label: "Retesting y Purple Team", href: "#retesting-purple-team" },
    ],
  },
  {
    levelNumber: 4,
    title: "Entrenamiento Legal Continuo",
    subtitle: "Academias seguras y desarrollo de carrera",
    chapters: [
      { id: "he-15", num: "15", label: "Plataformas y ruta", href: "#ecosistema-pentesting" },
    ],
  },
];

const glossaryTerms = [
  { term: "Pentesting (Test de Intrusión)", definition: "Evaluación autorizada y controlada de un sistema para encontrar debilidades antes de un incidente real.", example: "Alcance firmado en contrato Scope" },
  { term: "Rules of Engagement (RoE)", definition: "Documento legal previo que fija qué dominios/IPs se prueban, en qué horario y qué acciones están prohibidas.", example: "Solo ambiente staging, sin pruebas DoS" },
  { term: "OWASP Juice Shop", definition: "Aplicación web deliberadamente vulnerable mantenida por OWASP para entrenar seguridad web de forma 100 % legal en local.", example: "docker run -p 3000:3000 bkimminich/juice-shop" },
  { term: "Caja Negra vs Caja Gris", definition: "En Caja Negra se audita sin credenciales internas; en Caja Gris se entregan cuentas de prueba y documentación para profundizar.", example: "Caja Gris rinde más hallazgos por hora" },
  { term: "OSINT", definition: "Open Source Intelligence: recopilar información pública accesible legítimamente (DNS, certificados, cabeceras).", example: "dig TXT midominio.com" },
  { term: "Superficie de Ataque", definition: "Conjunto total de puertos abiertos, subdominios, formularios y endpoints expuestos por una organización.", example: "Inventariar activos antes de asegurar" },
  { term: "Proxy Interceptor", definition: "Herramienta local (ej. OWASP ZAP o Caido/Burp) que permite inspeccionar tus propias peticiones HTTP hacia tu laboratorio.", example: "127.0.0.1:8080 en navegador de pruebas" },
  { term: "IDOR (Broken Access Control)", definition: "Fallo donde cambiar el identificador de un objeto en la URL permite ver recursos de otro usuario de prueba.", example: "GET /api/orden/2 con cookie del usuario 1" },
  { term: "Misconfiguration", definition: "Error de configuración como carpetas públicas abiertas, contraseñas por defecto o modos debug habilitados.", example: "Exponer /.env o /.git en servidor" },
  { term: "CVSS", definition: "Common Vulnerability Scoring System: escala estandarizada del 0.0 al 10.0 para estimar severidad técnica.", example: "CVSS 8.8 (Alta) por escalado autenticado" },
  { term: "PoC (Prueba de Concepto)", definition: "Evidencia mínima segura y reproducible dentro de un informe para demostrar un fallo sin causar daño.", example: "Captura curl en cuenta de prueba" },
  { term: "Retesting", definition: "Nueva verificación tras aplicar el equipo de desarrollo el parche para confirmar que el fallo quedó cerrado.", example: "Estado: Cerrado / Verificado" },
  { term: "Hardening", definition: "Proceso de reducir superficie de fallo cerrando puertos innecesarios, quitando permisos extra y actualizando servicios.", example: "Desactivar login root por SSH" },
  { term: "Blue Team vs Red Team", definition: "Blue Team defiende y monitoriza sistemas; Red Team simula ataques autorizados para medir detección y respuesta.", example: "Purple Team = colaboración directa" },
  { term: "Bug Bounty", definition: "Programas públicos o privados donde empresas autorizan pruebas bajo reglas estrictas y recompensan reportes válidos.", example: "HackerOne / Bugcrowd con scope exacto" },
  { term: "Responsible Disclosure", definition: "Comunicación privada y constructiva de un hallazgo al propietario con plazo razonable para corregirlo antes de divulgar.", example: "Archivo /.well-known/security.txt" },
  { term: "security.txt", definition: "Archivo estándar RFC 9161 que indica el canal oficial y clave PGP para reportar fallos de seguridad a un sitio.", example: "https://ejemplo.com/.well-known/security.txt" },
  { term: "Zero Trust", definition: "Modelo arquitectónico que exige autenticar, autorizar y verificar cada petición sin confiar por defecto en la red interna.", example: "Validar identidad en cada microservicio" },
];

const faqs = [
  {
    q: "¿Es legal probar herramientas de escaneo contra páginas de internet sin permiso para practicar?",
    a: "Rotundamente NO. Escanear o intentar explotar sistemas ajenos sin autorización escrita explícita es delito en prácticamente todo el mundo. Practica únicamente sobre tus propios servidores o máquinas locales (OWASP Juice Shop) y plataformas diseñadas para ello (TryHackMe, Hack The Box, PortSwigger Academy)."
  },
  {
    q: "¿Qué necesito para montar un laboratorio de práctica seguro en mi computadora?",
    a: "Solo Docker Desktop o una máquina virtual Linux aislada sin acceso a redes externas de producción. En 1 minuto levantas OWASP Juice Shop en localhost:3000 y practicas con cero riesgos."
  },
  {
    q: "¿Cuál es la diferencia entre un análisis automático de vulnerabilidades y un pentest?",
    a: "Un escáner automático detecta cabeceras faltantes o versiones desactualizadas conocidas, pero suele perder fallos lógicos de negocio (como IDOR entre cuentas o saltos en flujos de pago). Un pentester humano prueba exactamente esa lógica."
  },
  {
    q: "¿Por qué la mayoría de auditorías reales se hacen hoy en modalidad Caja Gris?",
    a: "Porque entregar documentación OpenAPI y dos cuentas de usuario de prueba (rol básico y rol editor) permite probar controles de autorización reales y profundidad en lugar de perder días adivinando nombres de rutas."
  },
  {
    q: "¿Qué hace realmente valioso a un profesional de hacking ético para una empresa?",
    a: "Saber explicar con claridad el impacto en el negocio y escribir pasos exactos de remediación para que el equipo de desarrollo cierre el problema en 15 minutos, no entregar un PDF gigante generado por una herramienta automática."
  },
  {
    q: "¿Necesito programar para dedicarme a seguridad ofensiva o pentesting?",
    a: "Sí. Entender JavaScript/HTTP, Python o Bash para automatizar comprobaciones repetitivas y saber leer el código que estás auditando marca la diferencia entre ejecutar scripts ajenos y encontrar fallos reales."
  },
  {
    q: "¿Por qué conviene tener un archivo security.txt en cualquier web en producción?",
    a: "Si un investigador encuentra un descuido de buena fe en tu sitio, /.well-known/security.txt le indica exactamente a qué correo o formulario reportarlo de forma segura en lugar de quedarse sin contacto."
  },
  {
    q: "¿Cómo empiezo legalmente si quiero obtener mi primer certificado o experiencia?",
    a: "Completa los caminos gratuitos de PortSwigger Web Security Academy (cubre todo OWASP web con laboratorios guiados en navegador) y las salas iniciales de TryHackMe antes de invertir en certificaciones prácticas."
  }
];

export default function GuiaHackingEticoCompleta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Hacking Ético y Pentesting Defensivo desde Cero: Metodología y Laboratorios (2026)',
    description: 'Curso práctico en 15 capítulos sobre pentesting autorizado, reglas RoE, laboratorios locales Docker OWASP, auditoría HTTP/API, hardening Linux, CVSS y reportes.',
    author: { '@type': 'Person', name: 'Néstor Abanto Huamán' },
    publisher: { '@type': 'Organization', name: 'AldiaDeTodo' },
    datePublished: '2026-03-10',
    dateModified: '2026-12-02',
    mainEntityOfPage: 'https://aldiadetodo.com/guias/hacking-etico',
  };

  return (
    <article className="min-h-screen bg-white font-inter text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero Header */}
      <div className="bg-gradient-to-b from-slate-100 to-white py-20 md:py-24 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Link href="/guias" className="no-underline inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-700 hover:text-slate-950 mb-10 transition-colors bg-white px-5 py-2.5 rounded-full shadow-sm border border-slate-200">
            <ChevronLeft className="w-4 h-4" /> Todas las Guías
          </Link>
          <div className="flex justify-center items-center gap-3 mb-8">
            <div className="w-20 h-20 bg-slate-900 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-slate-300 -rotate-3 border-4 border-white">
              <Fingerprint className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tight leading-[1.08] font-outfit mb-6">
            Hacking Ético desde Cero: <span className="text-slate-700">Metodología y Laboratorios</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
            Aprende auditoría de seguridad web y sistemas dentro de entornos legales autorizados: 15 capítulos progresivos desde montar tu laboratorio OWASP local hasta priorizar con CVSS y redactar reportes accionables.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 text-xs md:text-sm text-slate-700 font-semibold">
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><ShieldCheck className="w-4 h-4 text-slate-700" /> 15 capítulos prácticos</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Code className="w-4 h-4 text-slate-700" /> Laboratorios Docker</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Rocket className="w-4 h-4 text-slate-700" /> 6 prácticas + Glosario</span>
            <span className="flex items-center gap-2 bg-white shadow-sm border border-slate-200 px-4 py-2 rounded-xl"><Lock className="w-4 h-4 text-slate-700" /> Enfoque 100 % legal</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 md:py-16">
        <Breadcrumbs title="Hacking Ético y Pentesting desde Cero" />
        <div className="prose prose-lg prose-slate max-w-none">
          <div className="not-prose mb-10 rounded-3xl overflow-hidden shadow-lg border border-slate-100">
            <Image src="/images/guias/hacking.png" alt="Guía educativa de Hacking Ético y auditoría de seguridad autorizada" width={1200} height={630} priority className="w-full h-auto object-cover max-h-[440px]" />
          </div>

          <p className="text-xl text-slate-700 leading-relaxed mb-8 font-medium italic border-l-4 border-slate-700 pl-6 bg-slate-100/70 py-6 rounded-r-3xl pr-6">
            El hacking ético no trata de romper sistemas sino de auditar defensas con permiso expreso por escrito, descubrir puntos débiles en laboratorio o staging y ayudar al equipo de ingeniería a cerrarlos antes de que alguien abuse de ellos.
          </p>

          <GuideProgressIndex guideSlug="hacking-etico" levels={levels} accentColor="slate" />

          {/* NIVEL 1 */}
          <div className="not-prose mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-300 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-black uppercase tracking-wider">Nivel 1</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Ética, Alcance y Laboratorio Propio</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 1 al 5: legalidad, metodología, entorno Docker local y redes HTTP.</p>
            </div>
          </div>

          {/* CAP 1 */}
          <h2 id="marco-legal-roe" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-slate-800 shrink-0" /> 1. Qué es hacking ético, marco legal y reglas de alcance (RoE)
          </h2>
          <p>
            <strong>Introducción:</strong> La línea que separa una auditoría profesional de un delito informático se llama <strong>autorización explícita por escrito (Rules of Engagement / Scope)</strong>. Define qué dominios, IPs, horarios y tipos de prueba están permitidos.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Elemento del Scope / RoE</th>
                  <th className="px-4 py-3 font-bold">Ejemplo práctico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Objetivos incluidos (In-Scope)</td>
                  <td className="px-4 py-3 text-slate-700">staging.empresa-demo.com y cuentas demo_1, demo_2</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Exclusiones (Out-of-Scope)</td>
                  <td className="px-4 py-3 text-slate-700">Proveedores terceros, phishing a empleados, pruebas de denegación (DoS)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Contacto de emergencia</td>
                  <td className="px-4 py-3 text-slate-700">Responsable técnico disponible durante la ventana de pruebas</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Estructura mínima de un archivo de alcance autorizado (RoE) antes de auditar
{
  "cliente": "Proyecto Propio / Staging",
  "inScope": ["http://localhost:3000", "https://staging.midominio.com"],
  "prohibido": ["DoS", "ingenieria_social", "modificar_datos_reales"],
  "ventana": "2026-12-01 a 2026-12-05"
}`}
            language="json"
            title="alcance_roe.json"
          />
          <MistakeCard
            title="Probar herramientas contra cualquier dominio web sin contrato ni programa Bug Bounty"
            language="bash"
            wrongCode={`# Lanzar escáneres agresivos sobre sitios públicos de terceros por curiosidad`}
            errorText="Ilegal, genera alertas SOC y puede acarrear consecuencias penales graves."
            fixedCode={`# Audita ÚNICAMENTE localhost, tu staging autorizado o plataformas legales (TryHackMe/PortSwigger)`}
            explanation="Todo el aprendizaje técnico se domina al 100 % en entornos propios y academias diseñadas para ello."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 1"
            tasks={[
              "¿Qué significa que un activo figure como Out-of-Scope en un programa Bug Bounty?"
            ]}
            solutionCode={`// Está estrictamente prohibido probarlo; no tiene autorización legal ni recompensa.`}
            language="javascript"
            solutionExplanation="Respetar los límites del scope es la regla número uno de la ética profesional."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-01" accentColor="slate" objective="Trabajas exclusivamente bajo alcance autorizado y reglas claras RoE." />

          {/* CAP 2 */}
          <h2 id="fases-metodologia" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Layers className="w-8 h-8 text-slate-800 shrink-0" /> 2. Fases de una auditoría profesional: PTES y OWASP WSTG
          </h2>
          <p>
            <strong>Introducción:</strong> Improvisar clics al azar deja huecos enormes. Las metodologías estándar como <strong>PTES</strong> y la guía de pruebas web <strong>OWASP WSTG</strong> ordenan la evaluación en fases repetibles y auditables.
          </p>
          <CodeBlock
            code={`# Fases ordenadas de una auditoría técnica reproducible:
# 1. Pre-acuerdo y Scope -> 2. Reconocimiento y mapa de rutas -> 3. Análisis de autenticación/acceso
# -> 4. Revisión de entradas y lógica -> 5. Informe técnico + Retesting`}
            language="bash"
            title="fases_pentest_orden.sh"
          />
          <CodeBlock
            code={`// Modalidades estándar de evaluación
const modalidades = {
  cajaNegra: 'Sin documentación ni credenciales previas',
  cajaGris: 'Con cuentas de prueba y especificación OpenAPI (mayor profundidad)',
  cajaBlanca: 'Con acceso completo al código fuente para auditoría estática + dinámica'
};`}
            language="javascript"
            title="modalidades_auditoria.js"
          />
          <MistakeCard
            title="Saltar directo a lanzar herramientas automáticas sin mapear primero qué hace la app"
            language="bash"
            wrongCode={`# Abrir escáner genérico sin entender roles ni flujos de negocio`}
            errorText="Pierde el 80 % de fallos críticos de lógica de negocio y permisos."
            fixedCode={`# Navega primero toda la app con dos cuentas de prueba anotando cada endpoint y rol`}
            explanation="Entender cómo funciona normalmente una app revela de inmediato qué suposiciones pueden fallar."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 2"
            tasks={[
              "¿Cuál modalidad (Caja Negra, Gris o Blanca) ofrece mejor balance de costo/tiempo al auditar una app propia antes de lanzarla?"
            ]}
            solutionCode={`// Caja Gris (o Caja Blanca asistida por tests): entrega cuentas y código para encontrar más fallos reales en menos días.`}
            language="javascript"
            solutionExplanation="Ocultar el mapa al propio auditor solo consume horas revisando lo obvio."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-02" accentColor="slate" objective="Sigues metodologías estándar ordenadas en lugar de probar al azar." />

          {/* CAP 3 */}
          <h2 id="laboratorio-local" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-800 shrink-0" /> 3. Montar laboratorio legal en tu PC con Docker y OWASP Juice Shop
          </h2>
          <p>
            <strong>Introducción:</strong> Con Docker puedes levantar aplicaciones web intencionalmente vulnerables dentro de <code>127.0.0.1</code> sin tocar internet. <strong>OWASP Juice Shop</strong> cubre desde fallos de acceso hasta lógica API moderna en un entorno interactivo con tablero de retos.
          </p>
          <CodeBlock
            code={`# Levantar OWASP Juice Shop ligado ÚNICAMENTE a localhost (127.0.0.1)
docker run --rm -d --name juice-lab -p 127.0.0.1:3000:3000 bkimminich/juice-shop`}
            language="bash"
            title="iniciar_juice_shop_local.sh"
            output="Listening on 127.0.0.1:3000"
          />
          <CodeBlock
            code={`# Detener y limpiar el laboratorio cuando termines la sesión de estudio
docker stop juice-lab`}
            language="bash"
            title="detener_laboratorio.sh"
          />
          <MistakeCard
            title="Exponer un contenedor intencionalmente vulnerable en 0.0.0.0 dentro de un servidor público"
            language="bash"
            wrongCode={`docker run -p 3000:3000 bkimminich/juice-shop # en un VPS con IP pública`}
            errorText="Permite a cualquiera en internet interactuar con servicios vulnerables en tu máquina."
            fixedCode={`docker run -p 127.0.0.1:3000:3000 bkimminich/juice-shop # solo accesible en tu propio PC`}
            explanation="Anteponer 127.0.0.1: restringe el puerto exclusivamente a loopback local."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 3"
            tasks={[
              "Arranca juice-shop en 127.0.0.1:3000 y verifica con curl -I que responde HTTP 200."
            ]}
            solutionCode={`curl -sI http://127.0.0.1:3000 | head -n 1`}
            language="bash"
            solutionExplanation="Confirmas que tu laboratorio responde localmente aislado del exterior."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-03" accentColor="slate" objective="Creas laboratorios seguros aislados localmente para practicar sin riesgos." />

          {/* CAP 4 */}
          <h2 id="redes-http-base" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-slate-800 shrink-0" /> 4. Fundamentos de TCP/IP, DNS y cabeceras HTTP para auditores
          </h2>
          <p>
            <strong>Introducción:</strong> Comprender cómo viaja una petición HTTP —resolución DNS, handshake TLS, método, ruta, cabeceras, cookies y cuerpo— permite detectar errores de configuración sin depender de herramientas pesadas.
          </p>
          <CodeBlock
            code={`# Inspeccionar cabeceras reales devueltas por tu aplicación local o propia
curl -sI http://127.0.0.1:3000`}
            language="bash"
            title="inspeccionar_cabeceras_curl.sh"
            output={`HTTP/1.1 200 OK
Access-Control-Allow-Origin: *
X-Recruiting: /#/jobs`}
          />
          <CodeBlock
            code={`# Consultar registros DNS públicos de tu propio dominio (SPF/DMARC/A)
dig +short TXT midominio-propio.com`}
            language="bash"
            title="consulta_dns_propia.sh"
          />
          <MistakeCard
            title="Ignorar las cabeceras de respuesta HTTP (Server, X-Powered-By, CORS, Cookies)"
            language="bash"
            wrongCode={`# Mirar solo el HTML visual de la página`}
            errorText="Muchas pistas de versiones, políticas ausentes y CORS abierto viven en los headers HTTP."
            fixedCode={`curl -sI http://127.0.0.1:3000 | grep -iE 'x-powered|set-cookie|access-control|security'`}
            explanation="Una sola mirada a cabeceras revela en 5 segundos problemas comunes."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 4"
            tasks={[
              "Observando el ejemplo output anterior, ¿qué cabecera indica una política CORS demasiado abierta?"
            ]}
            solutionCode={`// Access-Control-Allow-Origin: * (debe revisarse si la API maneja datos no públicos).`}
            language="javascript"
            solutionExplanation="Aunque con * el navegador bloquea credenciales, en APIs internas conviene restringir orígenes."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-04" accentColor="slate" objective="Inspeccionas DNS y cabeceras HTTP entendiendo cada parte del protocolo." />

          {/* CAP 5 */}
          <h2 id="osint-autorizado" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-slate-800 shrink-0" /> 5. Reconocimiento pasivo autorizado sobre dominios propios
          </h2>
          <p>
            <strong>Introducción:</strong> Antes de probar nada activo, una organización audita qué información propia ya es pública en internet: archivos <code>robots.txt</code>, certificados TLS históricos, cabeceras filtradas o repositorios públicos con secretos accidentales.
          </p>
          <CodeBlock
            code={`# Verificar qué archivos estándar informativos expone tu sitio propio
curl -s http://127.0.0.1:3000/robots.txt | head -n 10
curl -s http://127.0.0.1:3000/.well-known/security.txt`}
            language="bash"
            title="auditar_archivos_publicos.sh"
          />
          <CodeBlock
            code={`# Revisar fecha de caducidad y nombres alternativos SAN del certificado TLS propio
echo | openssl s_client -connect ejemplo.com:443 2>/dev/null | openssl x509 -noout -dates`}
            language="bash"
            title="revisar_certificado_tls.sh"
          />
          <MistakeCard
            title="Poner rutas administrativas secretas dentro de robots.txt creyendo que las oculta"
            language="bash"
            wrongCode={`Disallow: /panel-oculto-finanzas-2026`}
            errorText="robots.txt es público y sirve de índice directo para cualquiera que lo lea."
            fixedCode={`# Protege rutas privadas con autenticación fuerte en servidor; nunca confíes en ocultar URLs`}
            explanation="Seguridad por oscuridad no protege; los controles reales siempre autentican."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 5"
            tasks={[
              "¿Qué archivo estándar recomienda el RFC 9161 publicar en /.well-known/ para recibir reportes de seguridad responsables?"
            ]}
            solutionCode={`// /.well-known/security.txt con campo Contact: mailto:seguridad@tudominio.com.`}
            language="bash"
            solutionExplanation="Facilita el contacto directo y ordenado ante cualquier hallazgo legítimo."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 1 — Alcance y Laboratorio"
            question="¿Por qué debes anteponer 127.0.0.1: al puerto de Docker al levantar OWASP Juice Shop para practicar?"
            options={[
              "Para que el laboratorio sea accesible únicamente desde tu propia máquina y nunca desde redes externas",
              "Porque 127.0.0.1 activa automáticamente TLS 1.3",
              "Para acelerar las consultas SQL",
              "Porque CVSS lo exige"
            ]}
            correctIndex={0}
            explanation="Correcto: evita exponer servicios intencionalmente vulnerables a tu Wi-Fi o internet."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-05" accentColor="slate" objective="Realizas inventario pasivo de activos públicos propios sin ruido." />

          {/* NIVEL 2 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-300 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-black uppercase tracking-wider">Nivel 2</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Auditoría Web y APIs en Laboratorio</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 6 al 10: puertos locales, inspección HTTP, sesiones, validación y APIs.</p>
            </div>
          </div>

          {/* CAP 6 */}
          <h2 id="mapeo-superficie" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Wrench className="w-8 h-8 text-slate-800 shrink-0" /> 6. Mapeo de superficie expuesta y revisión de puertos locales
          </h2>
          <p>
            <strong>Introducción:</strong> Administrar bien tus propios servidores significa verificar qué puertos están escuchando realmente y cerrar bases de datos (PostgreSQL 5432, Redis 6379, MongoDB 27017) que no deben asomarse al exterior.
          </p>
          <CodeBlock
            code={`# Auditar en tu propia máquina qué procesos y puertos TCP escuchan (Linux/Windows)
# Linux: ss -tulpn
# Windows PowerShell: Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort`}
            language="bash"
            title="auditar_puertos_propios.sh"
          />
          <CodeBlock
            code={`# En un servidor propio con Docker, liga puertos de BD únicamente a la red privada Compose o loopback`}
            language="bash"
            title="cerrar_puertos_bd.sh"
          />
          <MistakeCard
            title="Dejar puertos administrativos (22 SSH, 3306 MySQL, 6379 Redis) abiertos a 0.0.0.0 sin firewall"
            language="bash"
            wrongCode={`ports: ["6379:6379"] en servidor público sin red privada ni clave`}
            errorText="Miles de bots escanean esos puertos constantemente y acceden en minutos."
            fixedCode={`# Cierra todo salvo 80/443 en firewall cloud y accede a servicios internos vía VPN/túnel SSH`}
            explanation="Cada puerto innecesario cerrado elimina toda una clase entera de riesgos."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 6"
            tasks={[
              "Si una aplicación web corre detrás de Nginx en el puerto 443, ¿qué puertos deberían quedar abiertos públicamente en el firewall?"
            ]}
            solutionCode={`// Idealmente solo 443 (HTTPS) y 80 (redirección a HTTPS); tu app interna (3000) y BD (5432) quedan cerradas al exterior.`}
            language="bash"
            solutionExplanation="Principio de menor exposición de superficie."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-06" accentColor="slate" objective="Auditas puertos activos en tus servidores reduciendo superficie expuesta." />

          {/* CAP 7 */}
          <h2 id="inspeccion-http" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-slate-800 shrink-0" /> 7. Inspección de tráfico HTTP, cookies y tokens en laboratorio
          </h2>
          <p>
            <strong>Introducción:</strong> Las pestañas <strong>Network</strong> de Chrome DevTools o proxies locales como <strong>OWASP ZAP</strong> muestran exactamente qué viaja entre el navegador y tu servidor de pruebas: si las cookies llevan <code>HttpOnly</code>, qué JSON regresa el backend y si se exponen campos internos de usuario.
          </p>
          <CodeBlock
            code={`# Comprobar con curl qué cabeceras Set-Cookie entrega tu endpoint de login local
curl -sD - -o /dev/null http://127.0.0.1:3000/rest/user/login -X POST \\
  -H "Content-Type: application/json" -d '{"email":"test","password":"test"}'`}
            language="bash"
            title="auditar_cookies_login.sh"
          />
          <CodeBlock
            code={`// Qué revisar en cada respuesta JSON de tu propia API al auditar:
// 1. ¿Devuelve passwordHash o tokens de recuperación? -> Eliminar
// 2. ¿Devuelve solo los campos del usuario autenticado? -> Verificar
// 3. ¿Incluye cabeceras CSP / nosniff? -> Comprobar`}
            language="javascript"
            title="checklist_respuesta_api.js"
          />
          <MistakeCard
            title="Devolver el objeto completo de base de datos (SELECT *) hacia la respuesta JSON de la API"
            language="javascript"
            wrongCode={`return res.json(usuarioCompletoDB); // incluye resetToken, internalNotes, etc.`}
            errorText="Excessive Data Exposure: el frontend no lo pinta en pantalla, pero aparece en DevTools Network."
            fixedCode={`// Proyecta explícitamente DTO público seguro: { id, nombre, avatar }`}
            explanation="Los inspectores de red muestran al instante todo campo oculto en el JSON."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 7"
            tasks={[
              "¿Qué riesgo representa el fallo Excessive Data Exposure en una API REST?"
            ]}
            solutionCode={`// Aunque la UI oculte campos, la respuesta JSON cruda visible en Network entrega datos internos sensibles al cliente.`}
            language="javascript"
            solutionExplanation="Filtra siempre en servidor antes de serializar JSON."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-07" accentColor="slate" objective="Inspeccionas tráfico HTTP identificando excesos de datos y cookies débiles." />

          {/* CAP 8 */}
          <h2 id="auditoria-acceso" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-800 shrink-0" /> 8. Auditoría de autenticación, sesiones y fallos de acceso (IDOR)
          </h2>
          <p>
            <strong>Introducción:</strong> La técnica manual más útil en Caja Gris consiste en abrir dos navegadores en tu laboratorio (Usuario A y Usuario B), copiar el ID de un recurso de B (por ejemplo una cesta o pedido) e intentar consultarlo o editarlo enviando la cookie de sesión de A.
          </p>
          <CodeBlock
            code={`# Matriz de pruebas de autorización (ABAC/RBAC) con dos usuarios de prueba
# Cuenta A (rol: cliente) -> solicita recurso propio (/ordenes/10) -> Debe dar 200 OK
# Cuenta A (rol: cliente) -> solicita recurso de B (/ordenes/11) -> Debe dar 403 o 404
# Cuenta A (rol: cliente) -> llama ruta admin (/admin/usuarios)   -> Debe dar 403`}
            language="bash"
            title="matriz_pruebas_acceso.sh"
          />
          <CodeBlock
            code={`// Verificar que un cambio de sesión (re-login) genera un identificador nuevo (Session Fixation check)
console.log('Cookie antes de login !== Cookie tras login');`}
            language="javascript"
            title="rotacion_id_sesion.js"
          />
          <MistakeCard
            title="Auditar rutas solo con sesión de administrador sin probar qué ve una cuenta básica"
            language="bash"
            wrongCode={`// Probar únicamente la ruta feliz con usuario admin`}
            errorText="Nunca detectas rutas administrativas sin chequeo de rol ni fallos IDOR horizontales."
            fixedCode={`// Prueba cada endpoint con 3 perfiles: anónimo, usuario A básico y usuario B básico`}
            explanation="Probar el cruce horizontal entre A y B y vertical hacia Admin detecta A01 Broken Access Control."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 8"
            tasks={[
              "Diferencia entre escalada horizontal y vertical al probar permisos en laboratorio."
            ]}
            solutionCode={`// Horizontal: Usuario A accede a datos de Usuario B con mismo rol (ej. IDOR).
// Vertical: Usuario estándar accede a funciones reservadas a Administradores.`}
            language="javascript"
            solutionExplanation="Ambas se comprueban sistemáticamente endpoint por endpoint."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-08" accentColor="slate" objective="Evalúas matrices de acceso horizontales y verticales de forma metódica." />

          {/* CAP 9 */}
          <h2 id="pruebas-entradas" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Shield className="w-8 h-8 text-slate-800 shrink-0" /> 9. Pruebas seguras de validación de entradas y configuración
          </h2>
          <p>
            <strong>Introducción:</strong> Para comprobar si tu aplicación valida correctamente no hace falta lanzar destructores: en tu laboratorio basta probar marcadores inofensivos (comilla simple <code>&apos;</code>, valores negativos <code>-1</code> en cantidades, cadenas largas) observando si el servidor los rechaza con <code>400 Bad Request</code> limpio o devuelve un error 500 interno.
          </p>
          <CodeBlock
            code={`# Pruebas seguras de validación lógica en tienda de laboratorio
# 1. Enviar cantidad: -5 en carrito -> ¿El servidor rechaza con HTTP 400?
# 2. Enviar string muy largo (10,000 chars) -> ¿Lo corta/rechaza rápido?
# 3. Enviar archivo .txt renombrado -> ¿Valida tipo real antes de guardar?`}
            language="bash"
            title="pruebas_validacion_segura.sh"
          />
          <CodeBlock
            code={`# Probar con curl qué responde tu API local ante JSON con tipo incorrecto (ej. objeto en vez de string)
curl -s -X POST http://127.0.0.1:3000/api/login -H "Content-Type: application/json" -d '{"email":{"$ne":null}}'`}
            language="bash"
            title="prueba_tipos_estrictos.sh"
          />
          <MistakeCard
            title="Suponer que si el input HTML tiene type='number' min='1', nadie enviará -5 al servidor"
            language="bash"
            wrongCode={`// Confiar en validación HTML client-side`}
            errorText="Cualquier petición directa en terminal ignora el navegador."
            fixedCode={`// Verifica con curl enviando cantidad: -1 que tu API responde 400 Bad Request`}
            explanation="Toda validación real se comprueba directo contra la API saltando el HTML."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 9"
            tasks={[
              "¿Qué código HTTP debe responder tu servidor ante cantidad negativa o email malformado?"
            ]}
            solutionCode={`// HTTP 400 Bad Request (o 422 Unprocessable Entity), nunca HTTP 500 con stack trace ni aceptar el valor.`}
            language="javascript"
            solutionExplanation="Un 500 indica excepción no controlada y posible bug manipulable."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-09" accentColor="slate" objective="Compruebas validación de lógica de negocio directamente contra APIs." />

          {/* CAP 10 */}
          <h2 id="auditoria-apis" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Code className="w-8 h-8 text-slate-800 shrink-0" /> 10. Revisión de APIs REST, esquemas expuestos y límites de tasa
          </h2>
          <p>
            <strong>Introducción:</strong> Las APIs modernas suelen exponer accidentalmente especificaciones <code>/swagger.json</code> en producción o permitir enviar propiedades extra en JSON (<em>Mass Assignment</em>). Revisar el esquema OpenAPI y confirmar límites por IP cierra brechas rápidas.
          </p>
          <CodeBlock
            code={`# Verificar si tu entorno de producción expone documentación interna Swagger sin auth
curl -s -o /dev/null -w "%{http_code}\\n" http://127.0.0.1:3000/api-docs/`}
            language="bash"
            title="check_swagger_expuesto.sh"
          />
          <MistakeCard
            title="No probar envíos rápidos repetidos en endpoints de envío de códigos OTP o recuperación"
            language="bash"
            wrongCode={`# Permitir 10,000 verificaciones por minuto contra un PIN de 4 dígitos`}
            errorText="Un código de 4 dígitos solo tiene 10,000 combinaciones y cae en segundos sin Rate Limit."
            fixedCode={`# Audita que tras 5 intentos fallidos el código expire y responda HTTP 429 Too Many Requests`}
            explanation="Verificar límites de tasa en autenticación y OTP evita ataques automatizados triviales."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 10"
            tasks={[
              "¿Qué código HTTP indica que un endpoint aplicó correctamente Rate Limiting?"
            ]}
            solutionCode={`// HTTP 429 Too Many Requests (idealmente acompañado de cabecera Retry-After).`}
            language="javascript"
            solutionExplanation="Confirma que los límites de abuso protegen rutas sensibles."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 2 — Auditoría Web"
            question="¿Qué prueba sencilla detecta fallos IDOR horizontales en tu aplicación de laboratorio?"
            options={[
              "Intentar consultar o modificar un recurso propiedad del Usuario B enviando la sesión autenticada del Usuario A",
              "Cambiar los colores CSS en DevTools",
              "Correr npm run lint",
              "Reiniciar el contenedor Docker"
            ]}
            correctIndex={0}
            explanation="Correcto: cruzar sesiones entre dos cuentas del mismo nivel comprueba si el servidor verifica pertenencia."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-10" accentColor="slate" objective="Auditas endpoints REST verificando esquemas, datos expuestos y HTTP 429." />

          {/* NIVEL 3 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-300 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-black uppercase tracking-wider">Nivel 3</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Sistemas, Riesgo y Reportes</h3>
              <p className="text-xs text-slate-600 m-0">Capítulos 11 al 14: hardening Linux, CVSS, informes claros y retesting.</p>
            </div>
          </div>

          {/* CAP 11 */}
          <h2 id="hardening-linux" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Lock className="w-8 h-8 text-slate-800 shrink-0" /> 11. Seguridad básica en sistemas Linux: usuarios, permisos y SSH
          </h2>
          <p>
            <strong>Introducción:</strong> Tanto si auditas como si administras tu propio VPS, revisar permisos de archivos sensibles (<code>.env</code> con <code>chmod 600</code>) y asegurar acceso SSH solo por llave pública desactivando contraseña elimina el riesgo de fuerza bruta automatizada.
          </p>
          <CodeBlock
            code={`# Endurecimiento básico en tu servidor Linux propio
chmod 600 ~/.ssh/authorized_keys .env
# En /etc/ssh/sshd_config:
# PermitRootLogin no
# PasswordAuthentication no`}
            language="bash"
            title="hardening_ssh_linux.sh"
          />
          <CodeBlock
            code={`# Configurar firewall UFW básico en servidor Linux dejando solo SSH y HTTPS
ufw default deny incoming
ufw allow OpenSSH
ufw allow 443/tcp
ufw enable`}
            language="bash"
            title="firewall_ufw_basico.sh"
          />
          <MistakeCard
            title="Aplicar chmod 777 a toda la carpeta web para 'quitar errores de permisos'"
            language="bash"
            wrongCode={`chmod -R 777 /var/www/app`}
            errorText="Da permisos totales de lectura, escritura y ejecución a cualquier usuario o servicio del sistema."
            fixedCode={`# Asigna usuario propietario dedicado y usa 644 para archivos / 755 para directorios (600 para secretos)`}
            explanation="777 nunca es solución; identifica qué usuario de servicio necesita leer o escribir."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 11"
            tasks={[
              "¿Qué significa exactamente permiso 600 (rw-------) sobre un archivo .env?"
            ]}
            solutionCode={`// Solo el usuario dueño del archivo puede leerlo y escribirlo; grupo y demás usuarios no tienen ningún permiso.`}
            language="bash"
            solutionExplanation="Protege credenciales frente a otros procesos no privilegiados del servidor."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-11" accentColor="slate" objective="Aplicas endurecimiento básico de permisos y SSH en Linux." />

          {/* CAP 12 */}
          <h2 id="priorizacion-cvss" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-800 shrink-0" /> 12. Priorización de riesgos con CVSS y contexto real de negocio
          </h2>
          <p>
            <strong>Introducción:</strong> Un informe con 50 hallazgos sin orden paraliza a cualquier equipo. El estándar <strong>CVSS</strong> ayuda a estimar severidad técnica (alcance de red, si requiere login, impacto en confidencialidad/integridad), ajustada después al impacto real de negocio.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Severidad CVSS</th>
                  <th className="px-4 py-3 font-bold">Rango</th>
                  <th className="px-4 py-3 font-bold">Plazo típico de remediación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Crítica / Alta</td>
                  <td className="px-4 py-3 text-slate-700">7.0 - 10.0</td>
                  <td className="px-4 py-3 text-slate-600">Inmediata (24h a 7 días)</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Media</td>
                  <td className="px-4 py-3 text-slate-700">4.0 - 6.9</td>
                  <td className="px-4 py-3 text-slate-600">Próximo sprint planificado</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">Baja / Informativa</td>
                  <td className="px-4 py-3 text-slate-700">0.1 - 3.9</td>
                  <td className="px-4 py-3 text-slate-600">Mantenimiento general de plataforma</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Factores clave de riesgo = Severidad Técnica + Exposición + Sensibilidad del Dato
const prioridad = {
  hallazgo: 'IDOR en descarga de facturas PDF',
  cvssBase: 7.5,
  impactoNegocio: 'Exposición de datos fiscales de clientes -> Prioridad Crítica'
};`}
            language="javascript"
            title="matriz_riesgo_negocio.js"
          />
          <MistakeCard
            title="Inflar advertencias menores (como versión de banner HTTP) a Crítica para abultar el informe"
            language="javascript"
            wrongCode={`"Falta X-Powered-By oculto -> Severidad Crítica"`}
            errorText="Desacredita tu criterio y distrae al equipo de corregir fallos graves de verdad."
            fixedCode={`// Clasifica avisos menores como Informativa/Baja y enfoca atención en control de acceso e inyecciones`}
            explanation="La credibilidad del auditor se construye priorizando con honestidad técnica."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 12"
            tasks={[
              "¿Qué sube de Media a Crítica la severidad real cuando se encuentran dos fallos juntos en una auditoría?"
            ]}
            solutionCode={`// Encadenar hallazgos (Chaining): ej. una fuga menor de token interno + endpoint admin accesible convierten un aviso bajo en acceso completo.`}
            language="javascript"
            solutionExplanation="Pensar en rutas reales de ataque prioriza mejor que mirar cada fallo aislado."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-12" accentColor="slate" objective="Priorizas vulnerabilidades combinando CVSS y riesgo real del negocio." />

          {/* CAP 13 */}
          <h2 id="reportes-remediacion" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-800 shrink-0" /> 13. Redacción de reportes técnicos reproducibles y remediación
          </h2>
          <p>
            <strong>Introducción:</strong> El producto real de una auditoría es el informe. Cada hallazgo debe contener cinco piezas claras para que un desarrollador lo entienda y cierre rápido: <strong>Título + Severidad</strong>, <strong>Ubicación exacta</strong>, <strong>Pasos reproducibles</strong>, <strong>Impacto</strong> y <strong>Parche concreto recomendado</strong>.
          </p>
          <CodeBlock
            code={`// Plantilla estándar de reporte reproducible de vulnerabilidad
{
  "titulo": "IDOR en consulta de facturas",
  "severidad": "Alta (CVSS 7.5)",
  "endpoint": "GET /api/facturas/{id}",
  "reproduccion": [
    "1. Iniciar sesión con cuenta_prueba_A",
    "2. Solicitar ID perteneciente a cuenta_prueba_B -> Devuelve HTTP 200 con datos de B"
  ],
  "remediacion": "Agregar filtro AND usuario_id = req.user.id en la consulta SQL."
}`}
            language="json"
            title="plantilla_reporte_hallazgo.json"
          />
          <MistakeCard
            title="Escribir 'Arreglar el problema de seguridad de la API' sin pasos ni solución"
            language="bash"
            wrongCode={`"Endpoint vulnerable. Por favor corregir."`}
            errorText="Desarrollo pierde horas adivinando cómo reproducir el escenario."
            fixedCode={`# Incluye petición HTTP mínima en cuenta de prueba + fragmento exacto del parche recomendado`}
            explanation="Un buen reporte permite reproducir el fallo en 60 segundos y cerrarlo ese mismo día."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 13"
            tasks={[
              "Revisa la plantilla JSON anterior y enumera los 5 elementos mínimos de un hallazgo profesional."
            ]}
            solutionCode={`// Título/Severidad, Ubicación exacta, Pasos de reproducción, Impacto y Remediación técnica.`}
            language="javascript"
            solutionExplanation="Esa estructura universal sirve tanto en auditorías internas como en Bug Bounty."
          />

          <QuickCheckQuiz
            title="Comprobación Nivel 3 — Riesgo y Reportes"
            question="¿Qué convierte un reporte técnico de seguridad en un entregable realmente útil para el equipo de ingeniería?"
            options={[
              "Pasos mínimos reproducibles en cuenta de prueba, severidad honesta e instrucción exacta de remediación en código",
              "Poner todas las alertas informativas como Críticas",
              "Entregar un PDF sin pasos de reproducción",
              "Usar chmod 777 en el servidor"
            ]}
            correctIndex={0}
            explanation="Correcto: claridad reproducible y solución concreta aceleran el cierre de vulnerabilidades."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-13" accentColor="slate" objective="Redactas reportes técnicos reproducibles orientados a remediación." />

          {/* CAP 14 */}
          <h2 id="retesting-purple-team" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-slate-800 shrink-0" /> 14. Retesting, colaboración Purple Team y Bug Bounty responsable
          </h2>
          <p>
            <strong>Introducción:</strong> Reportar un fallo no lo cierra: en la fase de <strong>Retesting</strong> vuelves a ejecutar exactamente la prueba del informe tras el despliegue del parche —y mejor aún, desarrollo añade un test automatizado en CI para que jamás vuelva a abrirse en futuras versiones.
          </p>
          <CodeBlock
            code={`// Test de regresión de seguridad añadido por desarrollo tras un hallazgo IDOR
// expect(await api.getFacturaComo(userA, facturaDeB)).toBeStatus(403);`}
            language="javascript"
            title="test_regresion_retesting.js"
          />
          <CodeBlock
            code={`# Flujo corto de verificación tras cada parche aplicado en staging
git pull && npm test && echo "Listo para retesting manual"`}
            language="bash"
            title="checklist_retesting_ci.sh"
          />
          <MistakeCard
            title="Dar por cerrado un hallazgo leyendo solo el código sin probar el parche desplegado"
            language="bash"
            wrongCode={`# Marcar 'Fixed' sin re-ejecutar el caso de prueba en staging`}
            errorText="A veces el parche cubrió un endpoint pero olvidó otro endpoint equivalente (/v2/facturas)."
            fixedCode={`# Repite la prueba original en staging y revisa variantes hermanas antes de cerrar`}
            explanation="La cultura Purple Team une auditor y desarrollador hasta verificar el cierre completo."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 14"
            tasks={[
              "¿Por qué conviene agregar un test unitario o de integración por cada vulnerabilidad corregida?"
            ]}
            solutionCode={`// Evita regresiones futuras: si dentro de 6 meses otro cambio quita el filtro de dueño, CI falla al instante.`}
            language="javascript"
            solutionExplanation="Convierte cada hallazgo puntual en protección permanente."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-14" accentColor="slate" objective="Cieras ciclos completos de remediación con Retesting y pruebas CI." />

          {/* NIVEL 4 */}
          <div className="not-prose mt-16 mb-10 flex items-center gap-3 rounded-2xl bg-slate-100 border border-slate-300 px-5 py-4">
            <span className="px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-black uppercase tracking-wider">Nivel 4</span>
            <div>
              <h3 className="text-base font-black text-slate-900 font-outfit m-0">Entrenamiento Legal Continuo</h3>
              <p className="text-xs text-slate-600 m-0">Capítulo 15: academias legales, práctica segura y ruta profesional.</p>
            </div>
          </div>

          {/* CAP 15 */}
          <h2 id="ecosistema-pentesting" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-slate-800 shrink-0" /> 15. Plataformas legales (TryHackMe, PortSwigger, HTB) y ruta profesional
          </h2>
          <p>
            <strong>Introducción:</strong> El mejor gimnasio de seguridad es 100 % gratuito y legal: <strong>PortSwigger Web Security Academy</strong> ofrece cientos de laboratorios interactivos guiados sobre OWASP Web, mientras <strong>TryHackMe</strong> y <strong>Hack The Box</strong> cubren redes, Linux y defensa activa paso a paso.
          </p>
          <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3 font-bold">Plataforma legal</th>
                  <th className="px-4 py-3 font-bold">Fortaleza principal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">PortSwigger Web Academy</td>
                  <td className="px-4 py-3 text-slate-700">Gratuita y profunda en vulnerabilidades web y APIs</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">TryHackMe</td>
                  <td className="px-4 py-3 text-slate-700">Rutas guiadas desde cero en redes, Linux, Red y Blue Team</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-slate-900">OWASP Juice Shop</td>
                  <td className="px-4 py-3 text-slate-700">Contenedor local offline propio para practicar código real</td>
                </tr>
              </tbody>
            </table>
          </div>
          <CodeBlock
            code={`// Plan recomendado de primeras 4 semanas en entornos legales:
// Semana 1: Redes HTTP/Linux + Docker OWASP Juice Shop local
// Semana 2: Control de acceso, autenticación y validación en PortSwigger Academy
// Semana 3: Auditoría de APIs y redacción de reportes técnicos
// Semana 4: Arreglar fallos reales en un proyecto propio y añadir tests en CI`}
            language="javascript"
            title="ruta_aprendizaje_4_semanas.js"
          />
          <MistakeCard
            title="Descargar colecciones gigantes de herramientas aleatorias antes de entender HTTP y Linux"
            language="bash"
            wrongCode={`# Instalar 200 scripts sin saber qué cabeceras envía curl`}
            errorText="Solo crea ruido y frustración al no entender qué ocurre en la red."
            fixedCode={`# Domina DevTools, curl, HTTP, Linux y lectura de código antes de pasar a herramientas especializadas`}
            explanation="Los fundamentos sólidos hacen sencilla cualquier herramienta posterior."
          />
          <ExerciseBox
            title="Ejercicios prácticos — Capítulo 15"
            tasks={[
              "Escoge una de las 6 prácticas legales siguientes para ejercitar hoy en tu propio entorno local."
            ]}
            solutionCode={`// Empieza con la Práctica 1 (Archivo security.txt) y la Práctica 2 (Levantar laboratorio Juice Shop aislado en localhost).`}
            language="bash"
            solutionExplanation="Construir y auditar tus propias configuraciones te enseña defensa y detección al mismo tiempo."
          />
          <QuickCheckQuiz
            title="Comprobación Final — Nivel 4"
            question="¿Qué debes hacer inmediatamente después de que desarrollo parchea un fallo reportado?"
            options={[
              "Ejecutar Retesting reproduciendo exactamente el caso del informe en staging y verificar rutas similares",
              "Borrar el reporte sin comprobar",
              "Probar herramientas contra un servidor ajeno sin contrato",
              "Desactivar HTTPS para ver cabeceras más rápido"
            ]}
            correctIndex={0}
            explanation="Correcto: el Retesting confirma que la corrección realmente cerró el vector."
          />
          <ChapterCompleteButton guideSlug="hacking-etico" chapterId="he-15" accentColor="slate" objective="Cuentas con ruta clara y plataformas legales para crecer en ciberseguridad." />

          {/* 6 PROYECTOS */}
          <h2 id="proyectos" className="text-3xl font-black text-slate-950 font-outfit mt-20 mb-6 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <Rocket className="w-8 h-8 text-slate-800 shrink-0" /> 6 Prácticas Seguras en Laboratorio Propio
          </h2>

          <div className="not-prose mt-10 mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">1. Archivo estándar /.well-known/security.txt (RFC 9161)</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`Contact: mailto:seguridad@tudominio.com
Expires: 2027-12-31T23:59:59.000Z
Preferred-Languages: es, en
Canonical: https://tudominio.com/.well-known/security.txt`}
              language="bash"
              title="proyecto_1_security_txt.txt"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">2. Laboratorio offline aislado con Docker OWASP Juice Shop</h3>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">Nivel: Principiante</span>
            </div>
            <CodeBlock
              code={`docker run --rm -d --name owasp-lab -p 127.0.0.1:3000:3000 bkimminich/juice-shop
curl -sI http://127.0.0.1:3000 | head -n 5`}
              language="bash"
              title="proyecto_2_lab_juice_shop.sh"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">3. Script auditor de cabeceras HTTP sobre tu propio sitio</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`async function auditarCabeceras(url) {
  const res = await fetch(url);
  const requeridas = ['strict-transport-security', 'x-content-type-options', 'content-security-policy'];
  return requeridas.map((h) => ({ header: h, presente: res.headers.has(h) }));
}`}
              language="javascript"
              title="proyecto_3_auditor_headers.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">4. Prueba automatizada de permisos Anti-IDOR para tu CI</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`// Ejecutar contra tu API local en pruebas antes de cada merge
async function testAccesoCruzado(tokenUsuarioA, idRecursoDeB) {
  const r = await fetch(\`http://127.0.0.1:3000/api/ordenes/\${idRecursoDeB}\`, {
    headers: { Authorization: \`Bearer \${tokenUsuarioA}\` }
  });
  return r.status === 403 || r.status === 404 ? 'PASS' : 'FAIL_IDOR';
}`}
              language="javascript"
              title="proyecto_4_test_ci_idor.js"
            />
          </div>

          <div className="not-prose mb-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">5. Checklist de hardening rápido para servidor Linux propio</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">Nivel: Intermedio</span>
            </div>
            <CodeBlock
              code={`# Comprobar puertos escuchando, permisos de archivos clave y actualizaciones pendientes
ss -tulpn | grep LISTEN
stat -c "%a %n" ~/.ssh/authorized_keys`}
              language="bash"
              title="proyecto_5_audit_linux.sh"
            />
          </div>

          <div className="not-prose mb-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-xl font-black text-slate-900 font-outfit m-0">6. Plantilla de informe ejecutivo y técnico de auditoría</h3>
              <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-800 text-xs font-bold">Nivel: Intermedio-Avanzado</span>
            </div>
            <CodeBlock
              code={`{
  "auditoria": "Staging App v1.4",
  "alcance": ["http://localhost:3000"],
  "resumenEjecutivo": "Se verificaron 18 rutas; 1 hallazgo alto resuelto y retesteado.",
  "hallazgos": [{ "id": "H-01", "cvss": 7.5, "estado": "Cerrado tras retesting" }]
}`}
              language="json"
              title="proyecto_6_informe_auditoria.json"
            />
          </div>

          {/* GLOSARIO */}
          <h2 id="glosario" className="text-3xl font-black text-slate-950 font-outfit mt-16 mb-4 border-b-2 border-slate-100 pb-4 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-slate-800 shrink-0" /> Glosario de Hacking Ético y Auditoría (18 Términos)
          </h2>
          <GlossarySection terms={glossaryTerms} />

          {/* FAQ */}
          <h2 id="faq" className="mt-20 pt-12 border-t border-slate-200 flex items-center gap-3">
            <HelpCircle className="w-8 h-8 text-slate-800 shrink-0" /> Preguntas Frecuentes sobre Hacking Ético
          </h2>
          <div className="space-y-5 mt-8">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 [&_summary::-webkit-details-marker]:hidden transition-all hover:bg-slate-100">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-lg font-bold text-slate-900 m-0 pr-8">{faq.q}</h4>
                  <span className="transition-transform group-open:rotate-180 border border-slate-300 rounded-full p-1 bg-white shadow-sm shrink-0">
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
              <li><a href="https://portswigger.net/web-security" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">PortSwigger Web Security Academy — Laboratorios gratuitos de seguridad web <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://owasp.org/www-project-web-security-testing-guide/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OWASP Web Security Testing Guide (WSTG) — Metodología completa <ExternalLink className="w-3.5 h-3.5" /></a></li>
              <li><a href="https://owasp.org/www-project-juice-shop/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-indigo-600 hover:underline font-medium">OWASP Juice Shop — Aplicación local para entrenamiento legal <ExternalLink className="w-3.5 h-3.5" /></a></li>
            </ul>
            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-700">¿Preparando contraseñas robustas para tus cuentas y entornos de laboratorio?</span>
              <Link href="/herramientas/generador-contrasenas" className="inline-flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 rounded-xl no-underline transition shrink-0">
                Generador de Contraseñas Seguras
              </Link>
            </div>
          </section>

          <AuthorBox category="tecnologia" datePublished="2026" dateReviewed="Diciembre 2026" />
          <RelatedGuides currentSlug="hacking-etico" />

          <div className="bg-slate-900 rounded-[40px] p-10 md:p-14 mt-16 text-white relative shadow-2xl overflow-hidden">
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black font-outfit mt-0 mb-5 !text-white leading-tight">
                Pasa de Auditar a Construir Software Seguro
              </h2>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed mb-8 font-medium max-w-2xl">
                Complementa la perspectiva ofensiva aprendiendo cómo se corrigen esos fallos en backend o automatiza controles en CI/CD.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/guias/seguridad-desarrolladores" className="no-underline bg-white text-slate-900 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all shadow-lg flex items-center gap-2">
                  Seguridad para Devs <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/guias/devsecops-pipeline" className="no-underline bg-slate-800 text-white border border-slate-600 px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-700 transition-all shadow-lg flex items-center gap-2">
                  DevOps y DevSecOps <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
